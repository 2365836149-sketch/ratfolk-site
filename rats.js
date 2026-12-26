var Xf=0,Sh=1,Yf=2;var is=1,Zf=2,Nr=3,zi=0,Ln=1,Nn=2,Hs=0,bs=1,bh=2,wh=3,Ah=4,Jf=5;var Gs=100,$f=101,Kf=102,Qf=103,jf=104,td=200,ed=201,nd=202,id=203,Th=204,Eh=205,sd=206,rd=207,od=208,ad=209,ld=210,cd=211,hd=212,ud=213,fd=214,Fa=0,Oa=1,Ba=2,_r=3,za=4,ka=5,Va=6,Ha=7,Rh=0,dd=1,pd=2,On=0,Ch=1,Ph=2,Ih=3,Lh=4,Nh=5,Dh=6,Uh=7,dh="attached",Eo="detached",Fh=300,ss=301,ws=302,Ro=303,Co=304,gs=1e3,Di=1001,Ga=1002,We=1003,ul=1004;var Oh=1005;var gn=1006,md=1007;var Si=1008;var Bn=1009,Bh=1010,zh=1011,Dr=1012,fl=1013,bi=1014,Zn=1015,wi=1016,dl=1017,pl=1018,Ws=1020,kh=35902,Vh=35899,Hh=1021,Gh=1022,zn=1023,Fi=1026,ki=1027,Wh=1028,ml=1029,As=1030,gl=1031;var xl=1033,Po=33776,Io=33777,Lo=33778,No=33779,vl=35840,_l=35841,yl=35842,Ml=35843,Sl=36196,bl=37492,wl=37496,Al=37488,Tl=37489,Do=37490,El=37491,Rl=37808,Cl=37809,Pl=37810,Il=37811,Ll=37812,Nl=37813,Dl=37814,Ul=37815,Fl=37816,Ol=37817,Bl=37818,zl=37819,kl=37820,Vl=37821,Hl=36492,Gl=36494,Wl=36495,ql=36283,Xl=36284,Uo=36285,Yl=36286;var co=2300,Wa=2301,Na=2302,ph=2303,mh=2400,gh=2401,xh=2402;var gd=3200;var Zl=0,xd=1,Jn="",pn="srgb",ho="srgb-linear",uo="linear",Le="srgb";var Da=7680;var vd=519,_d=512,yd=513,Md=514,qh=515,Sd=516,bd=517,Xh=518,Yh=519,wd=35044;var Fo="300 es",si=2e3,yr=2001;function p0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var m0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(m0.Float16Array=Float16Array);function g0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ad(){let n=Mr("canvas");return n.style.display="block",n}var ff={},Sr=null;function Zh(...n){let t="THREE."+n.shift();Sr?Sr("log",t,...n):console.log(t,...n)}function Td(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qt(...n){n=Td(n);let t="THREE."+n.shift();if(Sr)Sr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function jt(...n){n=Td(n);let t="THREE."+n.shift();if(Sr)Sr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ui(...n){let t=n.join(" ");t in ff||(ff[t]=!0,Qt(...n))}function Ed(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Rd={[Fa]:Fa,[Ba]:Va,[za]:za,[_r]:ka,[Oa]:Oa,[Va]:Ba,[Ha]:Ha,[ka]:_r},Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vc=Math.PI/180,qa=180/Math.PI;function Ur(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function be(n,t,e){return Math.max(t,Math.min(e,n))}function x0(n,t){return(n%t+t)%t}function Hc(n,t,e){return(1-e)*n+e*t}function Jl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Jh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function v0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function _0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ne=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Re=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*v;p<0&&(f=-f,d=-d,m=-m,v=-v,p=-p);let g=1-a;if(p<.9995){let _=Math.acos(p),w=Math.sin(_);g=Math.sin(g*_)/w,a=Math.sin(a*_)/w,l=l*g+f*a,c=c*g+d*a,h=h*g+m*a,u=u*g+v*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+m*a,u=u*g+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(df.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(df.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Gc.copy(this).projectOnVector(t),this.sub(Gc)}reflect(t){return this.sub(Gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new H,df=new Re,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],v=s[0],p=s[3],g=s[6],_=s[1],w=s[4],b=s[7],A=s[2],M=s[5],x=s[8];return r[0]=o*v+a*_+l*A,r[3]=o*p+a*w+l*M,r[6]=o*g+a*b+l*x,r[1]=c*v+h*_+u*A,r[4]=c*p+h*w+u*M,r[7]=c*g+h*b+u*x,r[2]=f*v+d*_+m*A,r[5]=f*p+d*w+m*M,r[8]=f*g+d*b+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(t,e)),this}rotate(t){return Ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-t)),this}translate(t,e){return Ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new re,pf=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mf=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function y0(){let n={enabled:!0,workingColorSpace:ho,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ho]:{primaries:t,whitePoint:i,transfer:uo,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:i,transfer:Le,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),n}var Se=y0();function Qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var sr,Xa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{sr===void 0&&(sr=Mr("canvas")),sr.width=t.width,sr.height=t.height;let s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=sr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qi(e[i]/255)*255):e[i]=Qi(e[i]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},M0=0,br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qc(s[o].image)):r.push(qc(s[o]))}else r=qc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function qc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var S0=0,Xc=new H,Pn=class n extends Oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Di,s=Di,r=gn,o=Si,a=zn,l=Bn,c=n.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Ur(),this.name="",this.source=new br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gs:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gs:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Fh;Pn.DEFAULT_ANISOTROPY=1;var ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=be(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(d+1)/2,A=(g+1)/2,M=(h+f)/4,x=(u+v)/4,S=(m+p)/4;return w>b&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=M/i,r=x/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=S/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=S/r),this.set(i,s,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends Oi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new br(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Ya{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},fo=class extends Pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends Pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Gt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,v,p)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,v,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),o=1/rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f+v*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(b0,t,w0)}lookAt(t,e,i){let s=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),fs.crossVectors(i,Gn),fs.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),fs.crossVectors(i,Gn)),fs.normalize(),aa.crossVectors(Gn,fs),s[0]=fs.x,s[4]=aa.x,s[8]=Gn.x,s[1]=fs.y,s[5]=aa.y,s[9]=Gn.y,s[2]=fs.z,s[6]=aa.z,s[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],v=i[6],p=i[10],g=i[14],_=i[3],w=i[7],b=i[11],A=i[15],M=s[0],x=s[4],S=s[8],C=s[12],R=s[1],D=s[5],N=s[9],L=s[13],B=s[2],U=s[6],I=s[10],z=s[14],J=s[3],k=s[7],K=s[11],rt=s[15];return r[0]=o*M+a*R+l*B+c*J,r[4]=o*x+a*D+l*U+c*k,r[8]=o*S+a*N+l*I+c*K,r[12]=o*C+a*L+l*z+c*rt,r[1]=h*M+u*R+f*B+d*J,r[5]=h*x+u*D+f*U+d*k,r[9]=h*S+u*N+f*I+d*K,r[13]=h*C+u*L+f*z+d*rt,r[2]=m*M+v*R+p*B+g*J,r[6]=m*x+v*D+p*U+g*k,r[10]=m*S+v*N+p*I+g*K,r[14]=m*C+v*L+p*z+g*rt,r[3]=_*M+w*R+b*B+A*J,r[7]=_*x+w*D+b*U+A*k,r[11]=_*S+w*N+b*I+A*K,r[15]=_*C+w*L+b*z+A*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],v=t[7],p=t[11],g=t[15],_=l*d-c*f,w=a*d-c*u,b=a*f-l*u,A=o*d-c*h,M=o*f-l*h,x=o*u-a*h;return e*(v*_-p*w+g*b)-i*(m*_-p*A+g*M)+s*(m*w-v*A+g*x)-r*(m*b-v*M+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],v=t[13],p=t[14],g=t[15],_=e*a-i*o,w=e*l-s*o,b=e*c-r*o,A=i*l-s*a,M=i*c-r*a,x=s*c-r*l,S=h*v-u*m,C=h*p-f*m,R=h*g-d*m,D=u*p-f*v,N=u*g-d*v,L=f*g-d*p,B=_*L-w*N+b*D+A*R-M*C+x*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/B;return t[0]=(a*L-l*N+c*D)*U,t[1]=(s*N-i*L-r*D)*U,t[2]=(v*x-p*M+g*A)*U,t[3]=(f*M-u*x-d*A)*U,t[4]=(l*R-o*L-c*C)*U,t[5]=(e*L-s*R+r*C)*U,t[6]=(p*b-m*x-g*w)*U,t[7]=(h*x-f*b+d*w)*U,t[8]=(o*N-a*R+c*S)*U,t[9]=(i*R-e*N-r*S)*U,t[10]=(m*M-v*b+g*_)*U,t[11]=(u*b-h*M-d*_)*U,t[12]=(a*C-o*D-l*S)*U,t[13]=(e*D-i*C+s*S)*U,t[14]=(v*w-m*A-p*_)*U,t[15]=(h*A-u*w+f*_)*U,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,v=o*h,p=o*u,g=a*u,_=l*c,w=l*h,b=l*u,A=i.x,M=i.y,x=i.z;return s[0]=(1-(v+g))*A,s[1]=(d+b)*A,s[2]=(m-w)*A,s[3]=0,s[4]=(d-b)*M,s[5]=(1-(f+g))*M,s[6]=(p+_)*M,s[7]=0,s[8]=(m+w)*x,s[9]=(p-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=rr.set(s[0],s[1],s[2]).length(),a=rr.set(s[4],s[5],s[6]).length(),l=rr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xi.copy(this);let c=1/o,h=1/a,u=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,e.setFromRotationMatrix(xi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=si,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===si)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===yr)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=si,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===si)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===yr)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},rr=new H,xi=new Gt,b0=new H(0,0,0),w0=new H(1,1,1),fs=new H,aa=new H,Gn=new H,gf=new Gt,xf=new Re,Xn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xf.setFromEuler(this),this.setFromQuaternion(xf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},A0=0,vf=new H,or=new Re,Yi=new Gt,la=new H,io=new H,T0=new H,E0=new Re,_f=new H(1,0,0),yf=new H(0,1,0),Mf=new H(0,0,1),Sf={type:"added"},R0={type:"removed"},ar={type:"childadded",child:null},Yc={type:"childremoved",child:null},Zc=!0,Jc=!0,In=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new Xn,i=new Re,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new re}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Zc,this.matrixWorldAutoUpdate=Jc,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(_f,t)}rotateY(t){return this.rotateOnAxis(yf,t)}rotateZ(t){return this.rotateOnAxis(Mf,t)}translateOnAxis(t,e){return vf.copy(t).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_f,t)}translateY(t){return this.translateOnAxis(yf,t)}translateZ(t){return this.translateOnAxis(Mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?la.copy(t):la.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(io,la,this.up):Yi.lookAt(la,io,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Yi),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sf),ar.child=t,this.dispatchEvent(ar),ar.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(R0),Yc.child=t,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sf),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,t,T0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,E0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc=t}};In.DEFAULT_UP=new H(0,1,0);var An=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},C0={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,i),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new An;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function $c(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var me=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Se.workingColorSpace){if(t=x0(t,1),e=be(e,0,1),i=be(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=$c(o,r,t+1/3),this.g=$c(o,r,t),this.b=$c(o,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function i(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let i=Cd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return Se.workingToColorSpace(wn.copy(this),t),Math.round(be(wn.r*255,0,255))*65536+Math.round(be(wn.g*255,0,255))*256+Math.round(be(wn.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(wn.copy(this),e);let i=wn.r,s=wn.g,r=wn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=pn){Se.workingToColorSpace(wn.copy(this),t);let e=wn.r,i=wn.g,s=wn.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Ns),vi.s===0&&(vi.h=Ns.h),Ns.s===0&&(Ns.h=vi.h);let i=Hc(vi.h,Ns.h,e),s=Hc(vi.s,Ns.s,e),r=Hc(vi.l,Ns.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new me;me.NAMES=Cd;var Bs=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new H,Zi=new H,Kc=new H,Ji=new H,lr=new H,cr=new H,bf=new H,Qc=new H,jc=new H,th=new H,eh=new ye,nh=new ye,ih=new ye,po=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){_i.subVectors(s,e),Zi.subVectors(i,e),Kc.subVectors(t,e);let o=_i.dot(_i),a=_i.dot(Zi),l=_i.dot(Kc),c=Zi.dot(Zi),h=Zi.dot(Kc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(o,Ji.y),l.addScaledVector(a,Ji.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return eh.setScalar(0),nh.setScalar(0),ih.setScalar(0),eh.fromBufferAttribute(t,e),nh.fromBufferAttribute(t,i),ih.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(eh,r.x),o.addScaledVector(nh,r.y),o.addScaledVector(ih,r.z),o}static isFrontFacing(t,e,i,s){return _i.subVectors(i,e),Zi.subVectors(t,e),_i.cross(Zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),_i.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,i),cr.subVectors(r,i),Qc.subVectors(t,i);let l=lr.dot(Qc),c=cr.dot(Qc);if(l<=0&&c<=0)return e.copy(i);jc.subVectors(t,s);let h=lr.dot(jc),u=cr.dot(jc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(lr,o);th.subVectors(t,r);let d=lr.dot(th),m=cr.dot(th);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(cr,a);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return bf.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(bf,a);let g=1/(p+v+f);return o=v*g,a=f*g,e.copy(i).addScaledVector(lr,o).addScaledVector(cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ji=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ca.copy(i.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(so),ha.subVectors(this.max,so),hr.subVectors(t.a,so),ur.subVectors(t.b,so),fr.subVectors(t.c,so),!sh(P0,hr,ur,fr,ha)))return!1;ds.subVectors(ur,hr),ps.subVectors(fr,ur),Ds.subVectors(hr,fr);let e=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Ds.z,Ds.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Ds.z,0,-Ds.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Ds.y,Ds.x,0];return sh(e,hr,ur,fr,ha)?(ua.crossVectors(ds,ps),e=[ua.x,ua.y,ua.z],sh(e,hr,ur,fr,ha)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$i=[new H,new H,new H,new H,new H,new H,new H,new H],yi=new H,ca=new ji,hr=new H,ur=new H,fr=new H,ds=new H,ps=new H,Ds=new H,so=new H,ha=new H,ua=new H,Us=new H,P0=[1,0,0,0,1,0,0,0,1];function sh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Us.fromArray(n,r);let a=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=t.dot(Us),c=e.dot(Us),h=i.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ke=new H,fa=new ne,I0=0,Ge=class extends Oi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=wd,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=t!==void 0?Jh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fa.fromBufferAttribute(this,e),fa.applyMatrix3(t),this.setXY(e,fa.x,fa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):v0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_0(t,this.array)}};var mo=class extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var go=class extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ri=class extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},L0=new ji,ro=new H,rh=new H,Bi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):L0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);let e=ro.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ro,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(rh)),this.expandByPoint(ro.copy(t.center).sub(rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},N0=0,ii=new Gt,oh=new In,dr=new H,Wn=new ji,oo=new ji,Li=new H,da=new H,pa=new H,oi=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(p0(t)?go:mo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return oh.lookAt(t),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ri(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(da.addVectors(this.boundingBox.min,Wn.min),pa.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(da),this.boundingBox.expandByPoint(pa)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];oo.setFromBufferAttribute(a),this.morphTargetsRelative?(da.addVectors(Wn.min,oo.min),pa.addVectors(Wn.max,oo.max),Wn.expandByPoint(da),Wn.expandByPoint(pa)):(Wn.expandByPoint(oo.min),Wn.expandByPoint(oo.max))}Wn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Li.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Li));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Li.fromBufferAttribute(a,c),l&&(dr.fromBufferAttribute(t,c),Li.add(dr)),s=Math.max(s,i.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ge(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new H,l[C]=new H;let h=new H,u=new H,f=new H,d=new ne,m=new ne,v=new ne,p=new H,g=new H;function _(C,R,D){c[C]=c[R]=c[D]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,D),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,D),u.sub(h),f.sub(h),m.sub(d),v.sub(d);let N=1/(m.x*v.y-v.x*m.y);isFinite(N)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(N),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(N),a[C].add(p),a[R].add(p),a[D].add(p),l[C].add(g),l[R].add(g),l[D].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,R=w.length;C<R;++C){let D=w[C],N=D.start,L=D.count;for(let B=N,U=Math.min(t.count,N+L);B<U;B+=3)_(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let b=new H,A=new H,M=new H,x=new H;function S(C){M.fromBufferAttribute(s,C),x.copy(M);let R=a[C];b.copy(R),b.sub(M.multiplyScalar(M.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),A.crossVectors(x,R);let N=A.dot(l[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,N)}for(let C=0,R=i.count;C<R;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Li.fromBufferAttribute(t,e),Li.normalize(),t.setXYZ(e,Li.x,Li.y,Li.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new Ge(f,h,u)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ah=new H,D0=new H,U0=new re,Mi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ah.subVectors(i,e).cross(D0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(ah),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||U0.getNormalMatrix(t),s=this.coplanarPoint(ah).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},F0=0,ts=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Ur(),this.name="",this.type="Material",this.blending=bs,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Th,this.blendDst=Eh,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Da,this.stencilZFail=Da,this.stencilZPass=Da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Mi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ne().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ki=new H,lh=new H,ma=new H,ga=new H,Tr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){lh.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),ga.copy(this.origin).sub(lh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ma),a=ga.dot(this.direction),l=-ga.dot(ma),c=ga.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lh).addScaledVector(ma,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ki.subVectors(t.center,this.origin);let i=Ki.dot(this.direction),s=Ki.dot(Ki)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,m=e.x-o.x,v=e.y-o.y,p=e.z-o.z,g=i.x-o.x,_=i.y-o.y,w=i.z-o.z,b=Math.abs(l),A=Math.abs(c),M=Math.abs(h),x,S,C,R,D,N,L,B,U,I,z,J;if(b>=A&&b>=M?(C=l,N=u,U=m,J=g,l>=0?(x=c,S=h,R=f,D=d,L=v,B=p,I=_,z=w):(x=h,S=c,R=d,D=f,L=p,B=v,I=w,z=_)):A>=M?(C=c,N=f,U=v,J=_,c>=0?(x=h,S=l,R=d,D=u,L=p,B=m,I=w,z=g):(x=l,S=h,R=u,D=d,L=m,B=p,I=g,z=w)):(C=h,N=d,U=p,J=w,h>=0?(x=l,S=c,R=u,D=f,L=m,B=v,I=g,z=_):(x=c,S=l,R=f,D=u,L=v,B=m,I=_,z=g)),C===0)return null;let k=x/C,K=S/C,rt=1/C,ct=R-k*N,wt=D-K*N,Z=L-k*U,at=B-K*U,ut=I-k*J,It=z-K*J,tt=ut*at-It*Z,mt=ct*It-wt*ut,Zt=Z*wt-at*ct;if(s){if(tt<0||mt<0||Zt<0)return null}else if((tt<0||mt<0||Zt<0)&&(tt>0||mt>0||Zt>0))return null;let Lt=tt+mt+Zt;if(Lt===0)return null;let te=rt*(tt*N+mt*U+Zt*J);return(Lt>0?te<0:te>0)?null:this.at(te/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ja=class extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wf=new Gt,Fs=new Tr,xa=new Bi,Af=new H,va=new H,_a=new H,ya=new H,Tf=new H,Ef=new H,Rf=new H,Ma=new ne,Sa=new ne,ba=new ne,ch=new ye,wa=new ye,Cf=new H,Aa=new H,Ze=class extends In{constructor(t=new oi,e=new Ja){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){wa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(ch.fromBufferAttribute(o[c],e),a?wa.addScaledVector(ch,u):wa.addScaledVector(ch.sub(i),u))}i.add(wa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(r),Fs.copy(t.ray).recast(t.near),!(xa.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(xa,Af)===null||Fs.origin.distanceToSquared(Af)>(t.far-t.near)**2))&&(wf.copy(r).invert(),Fs.copy(t.ray).applyMatrix4(wf),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let p=f[m],g=o[p.materialIndex],_=Math.max(p.start,d.start),w=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let b=_,A=w;b<A;b+=3){let M=a.getX(b),x=a.getX(b+1),S=a.getX(b+2);s=Ta(this,g,t,i,c,h,u,M,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let _=a.getX(p),w=a.getX(p+1),b=a.getX(p+2);s=Ta(this,o,t,i,c,h,u,_,w,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let p=f[m],g=o[p.materialIndex],_=Math.max(p.start,d.start),w=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=_,A=w;b<A;b+=3){let M=b,x=b+1,S=b+2;s=Ta(this,g,t,i,c,h,u,M,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let _=p,w=p+1,b=p+2;s=Ta(this,o,t,i,c,h,u,_,w,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function O0(n,t,e,i,s,r,o,a){let l;if(t.side===Ln?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===zi,a),l===null)return null;Aa.copy(a),Aa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Aa);return c<e.near||c>e.far?null:{distance:c,point:Aa.clone(),object:n}}function Ta(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,va),n.getVertexAttribute("position",l,_a),n.getVertexAttribute("position",c,ya);let h=O0(n,t,e,i,va,_a,ya,Cf);if(h){let u=new H;po.getBarycoord(Cf,va,_a,ya,u),s&&(n.getVertexAttribute("uv",a,Ma),n.getVertexAttribute("uv",l,Sa),n.getVertexAttribute("uv",c,ba),h.uv=new ne().addScaledVector(Ma,u.x).addScaledVector(Sa,u.y).addScaledVector(ba,u.z)),r&&(n.getVertexAttribute("uv1",a,Ma),n.getVertexAttribute("uv1",l,Sa),n.getVertexAttribute("uv1",c,ba),h.uv1=new ne().addScaledVector(Ma,u.x).addScaledVector(Sa,u.y).addScaledVector(ba,u.z)),o&&(n.getVertexAttribute("normal",a,Tf),n.getVertexAttribute("normal",l,Ef),n.getVertexAttribute("normal",c,Rf),h.normal=new H().addScaledVector(Tf,u.x).addScaledVector(Ef,u.y).addScaledVector(Rf,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new H,materialIndex:0};po.getNormal(va,_a,ya,f.normal),h.face=f,h.barycoord=u}return h}var ao=new ye,Pf=new ye,If=new ye,Lf=new ye,lo=new ye,Ea=new H,hh=new Bi,Nf=new Gt,uh=new Tr,xs=class extends Ze{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dh,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ji),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ea),this.boundingBox.expandByPoint(Ea)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ea),this.boundingSphere.expandByPoint(Ea)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hh.copy(this.boundingSphere),hh.applyMatrix4(s),t.ray.intersectsSphere(hh)!==!1&&(Nf.copy(s).invert(),uh.copy(t.ray).applyMatrix4(Nf),!(this.boundingBox!==null&&uh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,uh)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(lo.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,lo),i.x=lo.x,i.y=lo.y,i.z=lo.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ye,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Eo?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Pf.fromBufferAttribute(s.attributes.skinIndex,t),If.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ao.copy(e),e.set(0,0,0,0)):(ao.set(e.x,e.y,e.z,1),e.set(0,0,0)),ao.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=If.getComponent(r);if(o!==0){let a=Pf.getComponent(r);Lf.copy(ao).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),e.addScaledVector(Lf,o)}}return e.isVector4&&(e.w=ao.w),e.applyMatrix4(this.bindMatrixInverse)}},es=class extends In{constructor(){super(),this.isBone=!0,this.type="Bone"}},zs=class extends Pn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=We,h=We,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Df=new Gt,B0=new Gt,vs=class n{constructor(t=[],e=[]){this.uuid=Ur(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Gt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:B0;Df.multiplyMatrices(a,e[r]),Df.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new zs(e,t,t,zn,Zn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(Qt("Skeleton: No bone found with UUID:",r),o=new es),this.bones.push(o),this.boneInverses.push(new Gt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}};var Os=new Bi,z0=new ne(.5,.5),Ra=new H,_s=class{constructor(t=new Mi,e=new Mi,i=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=si,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],v=r[9],p=r[10],g=r[11],_=r[12],w=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-o,d-h,g-m,A-_).normalize(),s[1].setComponents(c+o,d+h,g+m,A+_).normalize(),s[2].setComponents(c+a,d+u,g+v,A+w).normalize(),s[3].setComponents(c-a,d-u,g-v,A-w).normalize(),i)s[4].setComponents(l,f,p,b).normalize(),s[5].setComponents(c-l,d-f,g-p,A-b).normalize();else if(s[4].setComponents(c-l,d-f,g-p,A-b).normalize(),e===si)s[5].setComponents(c+l,d+f,g+p,A+b).normalize();else if(e===yr)s[5].setComponents(l,f,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=z0.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ra.x=s.normal.x>0?t.max.x:t.min.x,Ra.y=s.normal.y>0?t.max.y:t.min.y,Ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uf=new Gt,$a=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Uf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new _s),i[s].setFromProjectionMatrix(Uf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new _s),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var xo=class extends Pn{constructor(t=[],e=ss,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ns=class extends Pn{constructor(t,e,i=bi,s,r,o,a=We,l=We,c,h=Fi,u=1){if(h!==Fi&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},vo=class extends ns{constructor(t,e=bi,i=ss,s,r,o=We,a=We,l,c=Fi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_o=class extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Er=class n extends oi{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ri(c,3)),this.setAttribute("normal",new ri(h,3)),this.setAttribute("uv",new ri(u,2));function m(v,p,g,_,w,b,A,M,x,S,C){let R=b/x,D=A/S,N=b/2,L=A/2,B=M/2,U=x+1,I=S+1,z=0,J=0,k=new H;for(let K=0;K<I;K++){let rt=K*D-L;for(let ct=0;ct<U;ct++){let wt=ct*R-N;k[v]=wt*_,k[p]=rt*w,k[g]=B,c.push(k.x,k.y,k.z),k[v]=0,k[p]=0,k[g]=M>0?1:-1,h.push(k.x,k.y,k.z),u.push(ct/x),u.push(1-K/S),z+=1}}for(let K=0;K<S;K++)for(let rt=0;rt<x;rt++){let ct=f+rt+U*K,wt=f+rt+U*(K+1),Z=f+(rt+1)+U*(K+1),at=f+(rt+1)+U*K;l.push(ct,wt,at),l.push(wt,Z,at),J+=6}a.addGroup(d,J,C),d+=J,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ks=class n extends oi{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let _=g*f-o;for(let w=0;w<c;w++){let b=w*u-r;m.push(b,-_,0),v.push(0,0,1),p.push(w/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let w=_+c*g,b=_+c*(g+1),A=_+1+c*(g+1),M=_+1+c*g;d.push(w,b,M),d.push(b,A,M)}this.setIndex(d),this.setAttribute("position",new ri(m,3)),this.setAttribute("normal",new ri(v,3)),this.setAttribute("uv",new ri(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var yo=class extends ts{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new me(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function qs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Ff(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ff(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Tn(n){let t={};for(let e=0;e<n.length;e++){let i=qs(n[e]);for(let s in i)t[s]=i[s]}return t}function Ff(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function k0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function $h(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var Pd={clone:qs,merge:Tn},V0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V0,this.fragmentShader=H0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=k0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new me().setHex(s.value);break;case"v2":this.uniforms[i].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new re().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ka=class extends ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rr=class extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Cr=class extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qa=class extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function pr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ca(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ys=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ja=class extends ys{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gh:r=t,a=2*e-i;break;case xh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gh:o=t,l=2*i-e;break;case xh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),v=m*m,p=v*m,g=-f*p+2*f*v-f*m,_=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*m+1,w=(-1-d)*p+(1.5+d)*v+.5*m,b=d*p-d*v;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+_*o[c+A]+w*o[l+A]+b*o[u+A];return r}},tl=class extends ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},el=class extends ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nl=class extends ys{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),v=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*m;return r}let f=a*2,d=t-1;for(let m=0;m!==a;++m){let v=o[c+m],p=o[l+m],g=d*f+m*2,_=u[g],w=u[g+1],b=t*f+m*2,A=h[b],M=h[b+1],x=W0(i,e,_,A,s);r[m]=Id(x,v,w,M,p)}return r}};function Id(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function G0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function W0(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Id(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=G0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Yn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pr(e,this.TimeBufferType),this.values=pr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:pr(t.times,Array),values:pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ca(t.settings)&&(i.settings={inTangents:pr(t.settings.inTangents,Array),outTangents:pr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case co:e=this.InterpolantFactoryMethodDiscrete;break;case Wa:e=this.InterpolantFactoryMethodLinear;break;case Na:e=this.InterpolantFactoryMethodSmooth;break;case ph:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Na;case this.InterpolantFactoryMethodBezier:return ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ca(this.settings)&&(Of(this.settings.inTangents,t),Of(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ca(this.settings)&&(Bf(this.settings.inTangents,t),Bf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){jt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&g0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Na,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let v=e[u+m];if(v!==e[f+m]||v!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Of(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Bf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Wa;var Ms=class extends Yn{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=co;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}};il.prototype.ValueTypeName="color";var sl=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}};sl.prototype.ValueTypeName="number";var rl=class extends ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Re.slerpFlat(r,0,o,c-a,o,c,l);return r}},Mo=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends Yn{constructor(t,e,i){super(t,e,i)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=co;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}};ol.prototype.ValueTypeName="vector";var Ua={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(zf(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!zf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function zf(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var al=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ld=new al,Pr=class{constructor(t){this.manager=t!==void 0?t:Ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr=new WeakMap,ll=class extends Pr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ua.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=mr.get(o);u===void 0&&(u=[],mr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Mr("img");function l(){h(),e&&e(this);let u=mr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}mr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ua.remove(`image:${t}`);let f=mr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}mr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ua.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Vs=class extends Pr{constructor(t){super(t)}load(t,e,i,s){let r=new Pn,o=new ll(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},So=class extends In{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new me(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},bo=class extends So{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fh=new Gt,kf=new H,Vf=new H,cl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;kf.setFromMatrixPosition(t.matrixWorld),e.position.copy(kf),Vf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(fh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===yr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pa=new H,Ia=new Re,Ni=new H,wo=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pa,Ia,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Pa,Ia,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,Ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ms=new H,Hf=new ne,Gf=new ne,mn=class extends wo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(Vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,Hf,Gf),e.subVectors(Gf,Hf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ao=class extends wo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vh=class extends cl{constructor(){super(new Ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ir=class extends So{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new vh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var gr=-90,xr=1,Lr=class extends In{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(gr,xr,t,e);s.layers=this.layers,this.add(s);let r=new mn(gr,xr,t,e);r.layers=this.layers,this.add(r);let o=new mn(gr,xr,t,e);o.layers=this.layers,this.add(o);let a=new mn(gr,xr,t,e);a.layers=this.layers,this.add(a);let l=new mn(gr,xr,t,e);l.layers=this.layers,this.add(l);let c=new mn(gr,xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},hl=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Kh="\\[\\]\\.:\\/",q0=new RegExp("["+Kh+"]","g"),Qh="[^"+Kh+"]",X0="[^"+Kh.replace("\\.","")+"]",Y0=/((?:WC+[\/:])*)/.source.replace("WC",Qh),Z0=/(WCOD+)?/.source.replace("WCOD",X0),J0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),$0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),K0=new RegExp("^"+Y0+Z0+J0+$0+"$"),Q0=["material","materials","bones","map"],La=["__proto__","constructor","prototype"],_h=class{constructor(t,e,i){let s=i||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(q0,"")}static parseTrackName(t){let e=K0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Q0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(La.includes(i)||La.includes(e.objectIndex)||La.includes(s)||La.includes(r)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=_h;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cS=new Float32Array(1);var Wf=new Gt,To=class{constructor(t,e,i=0,s=1/0){this.ray=new Tr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wf),this}intersectObject(t,e=!0,i=[]){return yh(t,this,i,e),i.sort(qf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)yh(t[s],this,i,e);return i.sort(qf),i}};function qf(n,t){return n.distance-t.distance}function yh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)yh(r[o],t,e,!0)}}var Mh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function jh(n,t,e,i){let s=j0(i);switch(e){case Hh:return n*t;case Wh:return n*t/s.components*s.byteLength;case ml:return n*t/s.components*s.byteLength;case As:return n*t*2/s.components*s.byteLength;case gl:return n*t*2/s.components*s.byteLength;case Gh:return n*t*3/s.components*s.byteLength;case zn:return n*t*4/s.components*s.byteLength;case xl:return n*t*4/s.components*s.byteLength;case Po:case Io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lo:case No:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _l:case Ml:return Math.max(n,16)*Math.max(t,8)/4;case vl:case yl:return Math.max(n,8)*Math.max(t,8)/2;case Sl:case bl:case Al:case Tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wl:case Do:case El:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Il:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Hl:case Gl:case Wl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ql:case Xl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Uo:case Yl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function j0(n){switch(n){case Bn:case Bh:return{byteLength:1,components:1};case Dr:case zh:case wi:return{byteLength:2,components:1};case dl:case pl:return{byteLength:2,components:4};case bi:case fl:case Zn:return{byteLength:4,components:1};case kh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function tp(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function eg(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let v=f[d],p=f[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,v=f.length;m<v;m++){let p=f[m];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ig=`#ifdef USE_ALPHAHASH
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
#endif`,sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lg=`#ifdef USE_AOMAP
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
#endif`,cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hg=`#ifdef USE_BATCHING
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
#endif`,ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mg=`#ifdef USE_IRIDESCENCE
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
#endif`,gg=`#ifdef USE_BUMPMAP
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ag=`#define PI 3.141592653589793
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
} // validated`,Tg=`vec3 transformedNormal = objectNormal;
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
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hg=`#ifdef USE_GRADIENTMAP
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
}`,Gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yg=`#ifdef USE_ANISOTROPY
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
#endif`,Zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qg=`PhysicalMaterial material;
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
#endif`,jg=`uniform sampler2D dfgLUT;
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
}`,tx=`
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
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
#endif`,nx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ix=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ux=`#if defined( USE_POINTS_UV )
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
#endif`,fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,px=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mx=`#if defined( USE_MORPHCOLORS )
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
#endif`,gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`#ifdef USE_MORPHTARGETS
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
#endif`,vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wx=`#ifdef USE_NORMALMAP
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
#endif`,Ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Px=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kx=`float getShadowMask() {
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
}`,Vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wx=`#ifdef USE_SKINNING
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
#endif`,qx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#ifdef USE_TRANSMISSION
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ev=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nv=`uniform sampler2D t2D;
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`uniform float backgroundBlurriness;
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`#include <common>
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
}`,lv=`#if DEPTH_PACKING == 3200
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
}`,cv=`#define DISTANCE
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
}`,hv=`#define DISTANCE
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`uniform float scale;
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
}`,pv=`uniform vec3 diffuse;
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
}`,mv=`#include <common>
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
}`,gv=`uniform vec3 diffuse;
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
}`,xv=`#define LAMBERT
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
}`,vv=`#define LAMBERT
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
}`,_v=`#define MATCAP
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
}`,yv=`#define MATCAP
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
}`,Mv=`#define NORMAL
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
}`,Sv=`#define NORMAL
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
}`,bv=`#define PHONG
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
}`,wv=`#define PHONG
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
}`,Av=`#define STANDARD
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
}`,Tv=`#define STANDARD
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
}`,Ev=`#define TOON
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
}`,Rv=`#define TOON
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
}`,Cv=`uniform float size;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Iv=`#include <common>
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
}`,Lv=`uniform vec3 color;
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
}`,Nv=`uniform float rotation;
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
}`,Dv=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:ng,alphahash_pars_fragment:ig,alphamap_fragment:sg,alphamap_pars_fragment:rg,alphatest_fragment:og,alphatest_pars_fragment:ag,aomap_fragment:lg,aomap_pars_fragment:cg,batching_pars_vertex:hg,batching_vertex:ug,begin_vertex:fg,beginnormal_vertex:dg,bsdfs:pg,iridescence_fragment:mg,bumpmap_pars_fragment:gg,clipping_planes_fragment:xg,clipping_planes_pars_fragment:vg,clipping_planes_pars_vertex:_g,clipping_planes_vertex:yg,color_fragment:Mg,color_pars_fragment:Sg,color_pars_vertex:bg,color_vertex:wg,common:Ag,defaultnormal_vertex:Tg,displacementmap_pars_vertex:Eg,displacementmap_vertex:Rg,emissivemap_fragment:Cg,emissivemap_pars_fragment:Pg,colorspace_fragment:Ig,colorspace_pars_fragment:Lg,envmap_fragment:Ng,envmap_common_pars_fragment:Dg,envmap_pars_fragment:Ug,envmap_pars_vertex:Fg,envmap_physical_pars_fragment:Yg,envmap_vertex:Og,fog_vertex:Bg,fog_pars_vertex:zg,fog_fragment:kg,fog_pars_fragment:Vg,gradientmap_pars_fragment:Hg,lightmap_pars_fragment:Gg,lights_lambert_fragment:Wg,lights_lambert_pars_fragment:qg,lights_pars_begin:Xg,lights_toon_fragment:Zg,lights_toon_pars_fragment:Jg,lights_phong_fragment:$g,lights_phong_pars_fragment:Kg,lights_physical_fragment:Qg,lights_physical_pars_fragment:jg,lights_fragment_begin:tx,lights_fragment_maps:ex,lights_fragment_end:nx,lightprobes_pars_fragment:ix,logdepthbuf_fragment:sx,logdepthbuf_pars_fragment:rx,logdepthbuf_pars_vertex:ox,logdepthbuf_vertex:ax,map_fragment:lx,map_pars_fragment:cx,map_particle_fragment:hx,map_particle_pars_fragment:ux,metalnessmap_fragment:fx,metalnessmap_pars_fragment:dx,morphinstance_vertex:px,morphcolor_vertex:mx,morphnormal_vertex:gx,morphtarget_pars_vertex:xx,morphtarget_vertex:vx,normal_fragment_begin:_x,normal_fragment_maps:yx,normal_pars_fragment:Mx,normal_pars_vertex:Sx,normal_vertex:bx,normalmap_pars_fragment:wx,clearcoat_normal_fragment_begin:Ax,clearcoat_normal_fragment_maps:Tx,clearcoat_pars_fragment:Ex,iridescence_pars_fragment:Rx,opaque_fragment:Cx,packing:Px,premultiplied_alpha_fragment:Ix,project_vertex:Lx,dithering_fragment:Nx,dithering_pars_fragment:Dx,roughnessmap_fragment:Ux,roughnessmap_pars_fragment:Fx,shadowmap_pars_fragment:Ox,shadowmap_pars_vertex:Bx,shadowmap_vertex:zx,shadowmask_pars_fragment:kx,skinbase_vertex:Vx,skinning_pars_vertex:Hx,skinning_vertex:Gx,skinnormal_vertex:Wx,specularmap_fragment:qx,specularmap_pars_fragment:Xx,tonemapping_fragment:Yx,tonemapping_pars_fragment:Zx,transmission_fragment:Jx,transmission_pars_fragment:$x,uv_pars_fragment:Kx,uv_pars_vertex:Qx,uv_vertex:jx,worldpos_vertex:tv,background_vert:ev,background_frag:nv,backgroundCube_vert:iv,backgroundCube_frag:sv,cube_vert:rv,cube_frag:ov,depth_vert:av,depth_frag:lv,distance_vert:cv,distance_frag:hv,equirect_vert:uv,equirect_frag:fv,linedashed_vert:dv,linedashed_frag:pv,meshbasic_vert:mv,meshbasic_frag:gv,meshlambert_vert:xv,meshlambert_frag:vv,meshmatcap_vert:_v,meshmatcap_frag:yv,meshnormal_vert:Mv,meshnormal_frag:Sv,meshphong_vert:bv,meshphong_frag:wv,meshphysical_vert:Av,meshphysical_frag:Tv,meshtoon_vert:Ev,meshtoon_frag:Rv,points_vert:Cv,points_frag:Pv,shadow_vert:Iv,shadow_frag:Lv,sprite_vert:Nv,sprite_frag:Dv},zo=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new xo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Er(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:Hs});r.uniforms.tEquirect.value=e;let o=new Ze(s,r),a=e.minFilter;return e.minFilter===Si&&(e.minFilter=gn),new Lr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ql=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new Ze(new Er(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ss||t.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jl(n,t,e){return new zo(n,{minFilter:Si,generateMipmaps:t,type:wi,colorSpace:ho,depthBuffer:e})}function Br(n,t,e){return new ai({name:n,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:Ln,blending:Hs,depthTest:!1,depthWrite:!1})}function Nd(n){return Br(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dd(n){return Br(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Uv=256,Ud=256,Fv=512,nu=class{constructor(t){this._cubeMapGenerator=new Ql(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Jl(6/r),16),Uv),a=Math.min(2*o,Ud),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=jl(o,!1,!1),i.texture.minFilter=gn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ov());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ss||t.mapping===ws?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Jl(s),Ud),Fv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ov(){return Br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Hi={basic:{uniforms:Tn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Tn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Tn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Tn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Tn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new me(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Tn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Tn([Ct.points,Ct.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Tn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Tn([Ct.common,Ct.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Tn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Tn([Ct.sprite,Ct.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:Tn([Ct.common,Ct.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:Tn([Ct.lights,Ct.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Hi.physical={uniforms:Tn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var $l={r:0,b:0,g:0},Bv=new Gt,ep=new re;ep.set(-1,0,0,0,1,0,0,0,1);function zv(n,t,e,i,s,r){let o=new me(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function v(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let x=M.mapping;(x===ss||x===ws||x===Ro||x===Co)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(A):M=t.get(M)}return M}function p(A){let M=A.background,x=d.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(A,x));let S=A.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new nu(n)),x.renderTarget=m.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(A){let M=!1,x=v(A);x===null?w(o,a):x&&x.isColor&&(w(x,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,M){let x=v(M);x&&x.isCubeTexture?(c===void 0&&(c=new Ze(new Er(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:qs(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ep),c.material.toneMapped=Se.getTransfer(x.colorSpace)!==Le,(h!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ze(new ks(2,2),new ai({name:"BackgroundMaterial",uniforms:qs(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Se.getTransfer(x.colorSpace)!==Le,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,M){A.getRGB($l,$h(n)),e.buffers.color.setClear($l.r,$l.g,$l.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),a=M,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,w(o,a)},render:g,addToRenderList:_,dispose:b}}function kv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(D,N,L,B,U){let I=!1,z=u(D,B,L,N);r!==z&&(r=z,c(r.object)),I=d(D,B,L,U),I&&m(D,B,L,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,b(D,N,L,B),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,N,L,B){let U=B.wireframe===!0,I=i[N.id];I===void 0&&(I={},i[N.id]=I);let z=D.isInstancedMesh===!0?D.id:0,J=I[z];J===void 0&&(J={},I[z]=J);let k=J[L.id];k===void 0&&(k={},J[L.id]=k);let K=k[U];return K===void 0&&(K=f(l()),k[U]=K),K}function f(D){let N=[],L=[],B=[];for(let U=0;U<e;U++)N[U]=0,L[U]=0,B[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:B,object:D,attributes:{},index:null}}function d(D,N,L,B){let U=r.attributes,I=N.attributes,z=0,J=L.getAttributes();for(let k in J)if(J[k].location>=0){let rt=U[k],ct=I[k];if(ct===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(ct=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(ct=D.instanceColor)),rt===void 0||rt.attribute!==ct||ct&&rt.data!==ct.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function m(D,N,L,B){let U={},I=N.attributes,z=0,J=L.getAttributes();for(let k in J)if(J[k].location>=0){let rt=I[k];rt===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(rt=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(rt=D.instanceColor));let ct={};ct.attribute=rt,rt&&rt.data&&(ct.data=rt.data),U[k]=ct,z++}r.attributes=U,r.attributesNum=z,r.index=B}function v(){let D=r.newAttributes;for(let N=0,L=D.length;N<L;N++)D[N]=0}function p(D){g(D,0)}function g(D,N){let L=r.newAttributes,B=r.enabledAttributes,U=r.attributeDivisors;L[D]=1,B[D]===0&&(n.enableVertexAttribArray(D),B[D]=1),U[D]!==N&&(n.vertexAttribDivisor(D,N),U[D]=N)}function _(){let D=r.newAttributes,N=r.enabledAttributes;for(let L=0,B=N.length;L<B;L++)N[L]!==D[L]&&(n.disableVertexAttribArray(L),N[L]=0)}function w(D,N,L,B,U,I,z){z===!0?n.vertexAttribIPointer(D,N,L,U,I):n.vertexAttribPointer(D,N,L,B,U,I)}function b(D,N,L,B){v();let U=B.attributes,I=L.getAttributes(),z=N.defaultAttributeValues;for(let J in I){let k=I[J];if(k.location>=0){let K=U[J];if(K===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){let rt=K.normalized,ct=K.itemSize,wt=t.get(K);if(wt===void 0)continue;let Z=wt.buffer,at=wt.type,ut=wt.bytesPerElement,It=at===n.INT||at===n.UNSIGNED_INT||K.gpuType===fl;if(K.isInterleavedBufferAttribute){let tt=K.data,mt=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,Zt=K.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let Lt=0;Lt<k.locationSize;Lt++)g(k.location+Lt,tt.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Lt=0;Lt<k.locationSize;Lt++)p(k.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Lt=0;Lt<k.locationSize;Lt++)w(k.location+Lt,ct/k.locationSize,at,rt,mt*ut,(Zt+ct/k.locationSize*Lt)*ut,It)}else{if(K.isInstancedBufferAttribute){for(let tt=0;tt<k.locationSize;tt++)g(k.location+tt,K.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let tt=0;tt<k.locationSize;tt++)p(k.location+tt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let tt=0;tt<k.locationSize;tt++)w(k.location+tt,ct/k.locationSize,at,rt,ct*ut,ct/k.locationSize*tt*ut,It)}}else if(z!==void 0){let rt=z[J];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(k.location,rt);break;case 3:n.vertexAttrib3fv(k.location,rt);break;case 4:n.vertexAttrib4fv(k.location,rt);break;default:n.vertexAttrib1fv(k.location,rt)}}}}_()}function A(){C();for(let D in i){let N=i[D];for(let L in N){let B=N[L];for(let U in B){let I=B[U];for(let z in I)h(I[z].object),delete I[z];delete B[U]}}delete i[D]}}function M(D){if(i[D.id]===void 0)return;let N=i[D.id];for(let L in N){let B=N[L];for(let U in B){let I=B[U];for(let z in I)h(I[z].object),delete I[z];delete B[U]}}delete i[D.id]}function x(D){for(let N in i){let L=i[N];for(let B in L){let U=L[B];if(U[D.id]===void 0)continue;let I=U[D.id];for(let z in I)h(I[z].object),delete I[z];delete U[D.id]}}}function S(D){for(let N in i){let L=i[N],B=D.isInstancedMesh===!0?D.id:0,U=L[B];if(U!==void 0){for(let I in U){let z=U[I];for(let J in z)h(z[J].object),delete z[J];delete U[I]}delete L[B],Object.keys(L).length===0&&delete i[N]}}}function C(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function Vv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Hv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==zn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Bn&&x!==Zn&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,maxSamples:A,samples:M}}function Gv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Mi,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let _=r?0:i,w=_*4,b=g.clippingState||null;l.value=b,b=h(m,f,w,d);for(let A=0;A!==w;++A)b[A]=e[A];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let g=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,b=d;w!==v;++w,b+=4)o.copy(u[w]).applyMatrix4(_,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var Fd=256,Wv=3,qv=20,np=256,ip=16,Xv=3,Yv=new H,Zv=new me,tc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ql(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Yv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Zv));let p=new Lr(i,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fd,Jl(t))}_fromTexture(t,e){t.mapping===ss||t.mapping===ws?this._setSize(t.image.length===0?Fd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=jl(t,!1,!1),i=Math.log2(t)-Wv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=jl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Jv(),this._integrationMaterial=$v());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ip);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Xv)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(np*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Kv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Jv(){return Br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${np}u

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
	`)}function $v(){return Br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ip}},`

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
	`)}function Kv(){return Br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qv}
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
	`)}function Qv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ro||d===Co)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let v=new zo(m.height);return v.fromEquirectangularTexture(n,f),t.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Ro||d===Co,v=d===ss||d===ws;if(m||v){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new tc(n)),p=m?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return m&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new tc(n)),p=m?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===Ro?f.mapping=ss:d===Co&&(f.mapping=ws),f}function l(f){let d=0,m=6;for(let v=0;v<m;v++)f[v]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function jv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ui("WebGLRenderer: "+i+" extension not supported."),s}}}function t_(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)t.update(v[p],n.ARRAY_BUFFER)}function u(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=v!==null?v.count:p.count-1,w=p.count>=65535?go:mo,b=new w(Math.ceil(_/3)*6,1),A=b.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,C=0;S<_;S+=3){let R=x[S+0],D=x[S+1],N=x[S+2];A[C++]=R,A[C++]=D,A[C++]=D,A[C++]=N,A[C++]=N,A[C++]=R}}else{g=p.version;for(let x=0,S=0;x<_;x+=3){let C=x+0,R=x+1,D=x+2;A[S++]=C,A[S++]=R,A[S++]=R,A[S++]=D,A[S++]=D,A[S++]=C}}b.version=g;let M=r.get(m);M&&t.remove(M),r.set(m,b)}function f(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function e_(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let v=0;for(let p=0;p<d;p++)v+=f[p];e.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function n_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function i_(n,t,e){let i=new WeakMap,s=new ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let C=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),v===!0&&(w=3);let b=a.attributes.position.count*w,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*A*4*u),x=new fo(M,b,A,u);x.type=Zn,x.needsUpdate=!0;let S=w*4;for(let R=0;R<u;R++){let D=p[R],N=g[R],L=_[R],B=b*A*4*R;for(let U=0;U<D.count;U++){let I=U*S;d===!0&&(s.fromBufferAttribute(D,U),M[B+I+0]=s.x,M[B+I+1]=s.y,M[B+I+2]=s.z,M[B+I+3]=0),m===!0&&(s.fromBufferAttribute(N,U),M[B+I+4]=s.x,M[B+I+5]=s.y,M[B+I+6]=s.z,M[B+I+7]=0),v===!0&&(s.fromBufferAttribute(L,U),M[B+I+8]=s.x,M[B+I+9]=s.y,M[B+I+10]=s.z,M[B+I+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new ne(b,A)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function s_(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var r_={[Ch]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Ih]:"CINEON_TONE_MAPPING",[Lh]:"ACES_FILMIC_TONE_MAPPING",[Dh]:"AGX_TONE_MAPPING",[Uh]:"NEUTRAL_TONE_MAPPING",[Nh]:"CUSTOM_TONE_MAPPING"};function o_(n,t,e,i,s,r){let o=new qn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new oi;h.setAttribute("position",new ri([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ri([0,2,0,0,2,0],2));let u=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ze(h,u),d=new Ao(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,_=null,w=[],b=!1,A=performance.now();this.setSize=function(M,x){o.setSize(M,x),a!==null&&a.setSize(M,x),l!==null&&l.setSize(M,x);for(let S=0;S<w.length;S++){let C=w[S];C.setSize&&C.setSize(M,x)}},this.setEffects=function(M){w=M,b=w.length>0&&w[0].isRenderPass===!0;let x=o.width,S=o.height;w.length>0&&a===null&&(a=new qn(x,S,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new qn(x,S,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&w.some(R=>R.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new ns(x,S),r===!0&&(c.format=ki,c.type=Ws)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let R=0;R<w.length;R++){let D=w[R];D.setSize&&D.setSize(x,S),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(M,x){if(p||M.toneMapping===On&&w.length===0)return!1;if(_=x,x!==null){let S=x.width,C=x.height;(o.width!==S||o.height!==C)&&this.setSize(S,C)}return b===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=On,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=g,p=!0;let x=performance.now(),S=(x-A)/1e3;A=x;let C=o,R=a;for(let D=0;D<w.length;D++){let N=w[D];N.enabled!==!1&&(N.render(M,R,C,S),N.needsSwap!==!1&&(C=R,R=R===a?l:a))}if(m!==M.outputColorSpace||v!==M.toneMapping){m=M.outputColorSpace,v=M.toneMapping,u.defines={},Se.getTransfer(m)===Le&&(u.defines.SRGB_TRANSFER="");let D=r_[v];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(_),M.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var sp=new Pn,rp=new ns(1,1),op=new vo(1),ap=new fo,lp=new Za,cp=new xo,Od=[],Bd=[],zd=new Float32Array(16),kd=new Float32Array(9),Vd=new Float32Array(4);function zr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Od[s];if(r===void 0&&(r=new Float32Array(s),Od[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function on(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function an(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ec(n,t){let e=Bd[t];e===void 0&&(e=new Int32Array(t),Bd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function a_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2fv(this.addr,t),an(e,t)}}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;n.uniform3fv(this.addr,t),an(e,t)}}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4fv(this.addr,t),an(e,t)}}function u_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;Vd.set(i),n.uniformMatrix2fv(this.addr,!1,Vd),an(e,i)}}function f_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;kd.set(i),n.uniformMatrix3fv(this.addr,!1,kd),an(e,i)}}function d_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;zd.set(i),n.uniformMatrix4fv(this.addr,!1,zd),an(e,i)}}function p_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function m_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2iv(this.addr,t),an(e,t)}}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3iv(this.addr,t),an(e,t)}}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4iv(this.addr,t),an(e,t)}}function v_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2uiv(this.addr,t),an(e,t)}}function y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3uiv(this.addr,t),an(e,t)}}function M_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4uiv(this.addr,t),an(e,t)}}function nc(n){return n.version===0&&(n.compareFunction=Yh,n.needsUpdate=!0),n}function S_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nc(rp):r=sp,e.setTexture2D(t||r,s)}function b_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||lp,s)}function w_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nc(op):r=cp,e.setTextureCube(t||r,s)}function A_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ap,s)}function T_(n){switch(n){case 5126:return a_;case 35664:return l_;case 35665:return c_;case 35666:return h_;case 35674:return u_;case 35675:return f_;case 35676:return d_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return x_;case 5125:return v_;case 36294:return __;case 36295:return y_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return A_}}function E_(n,t){n.uniform1fv(this.addr,t)}function R_(n,t){let e=zr(t,this.size,2);n.uniform2fv(this.addr,e)}function C_(n,t){let e=zr(t,this.size,3);n.uniform3fv(this.addr,e)}function P_(n,t){let e=zr(t,this.size,4);n.uniform4fv(this.addr,e)}function I_(n,t){let e=zr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function L_(n,t){let e=zr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function N_(n,t){let e=zr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function D_(n,t){n.uniform1iv(this.addr,t)}function U_(n,t){n.uniform2iv(this.addr,t)}function F_(n,t){n.uniform3iv(this.addr,t)}function O_(n,t){n.uniform4iv(this.addr,t)}function B_(n,t){n.uniform1uiv(this.addr,t)}function z_(n,t){n.uniform2uiv(this.addr,t)}function k_(n,t){n.uniform3uiv(this.addr,t)}function V_(n,t){n.uniform4uiv(this.addr,t)}function H_(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=nc(rp):o=sp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function G_(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||lp,r[o])}function W_(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=nc(op):o=cp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function q_(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ap,r[o])}function X_(n){switch(n){case 5126:return E_;case 35664:return R_;case 35665:return C_;case 35666:return P_;case 35674:return I_;case 35675:return L_;case 35676:return N_;case 5124:case 35670:return D_;case 35667:case 35671:return U_;case 35668:case 35672:return F_;case 35669:case 35673:return O_;case 5125:return B_;case 36294:return z_;case 36295:return k_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return q_}}var iu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=T_(e.type)}},su=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=X_(e.type)}},ru=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},tu=/(\w+)(\])?(\[|\.)?/g;function Hd(n,t){n.seq.push(t),n.map[t.id]=t}function Y_(n,t,e){let i=n.name,s=i.length;for(tu.lastIndex=0;;){let r=tu.exec(i),o=tu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hd(e,c===void 0?new iu(a,n,t):new su(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new ru(a),Hd(e,u)),e=u}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Y_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Gd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Z_=37297,J_=0;function $_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Wd=new re;function K_(n){Se._getMatrix(Wd,Se.workingColorSpace,n);let t=`mat3( ${Wd.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(n)){case uo:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function qd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+$_(n.getShaderSource(t),a)}else return r}function Q_(n,t){let e=K_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var j_={[Ch]:"Linear",[Ph]:"Reinhard",[Ih]:"Cineon",[Lh]:"ACESFilmic",[Dh]:"AgX",[Uh]:"Neutral",[Nh]:"Custom"};function ty(n,t){let e=j_[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kl=new H;function ey(){Se.getLuminanceCoefficients(Kl);let n=Kl.x.toFixed(4),t=Kl.y.toFixed(4),e=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ny(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function iy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function sy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Bo(n){return n!==""}function Xd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ry=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(n){return n.replace(ry,oy)}function oy(n,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ou(e)}var ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zd(n){return n.replace(ay,ly)}function ly(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var cy={[is]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function hy(n){return cy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uy={[ws]:"ENVMAP_MODE_REFRACTION"};function fy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":uy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dy={[Rh]:"ENVMAP_BLENDING_MULTIPLY",[dd]:"ENVMAP_BLENDING_MIX",[pd]:"ENVMAP_BLENDING_ADD"};function py(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":dy[n.combine]||"ENVMAP_BLENDING_NONE"}function my(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=hy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fy(e),u=py(e),f=ny(e),d=iy(r),m=s.createProgram(),v,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Bo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Bo).join(`
`),p.length>0&&(p+=`
`)):(v=[Jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),p=[Jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?pe.tonemapping_pars_fragment:"",e.toneMapping!==On?ty("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Q_("linearToOutputTexel",e.outputColorSpace),ey(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bo).join(`
`)),o=ou(o),o=Xd(o,e),o=Yd(o,e),a=ou(a),a=Xd(a,e),a=Yd(a,e),o=Zd(o),a=Zd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Fo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+v+o,w=g+p+a,b=Gd(s,s.VERTEX_SHADER,_),A=Gd(s,s.FRAGMENT_SHADER,w);s.attachShader(m,b),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(A)||"",B=D.trim(),U=N.trim(),I=L.trim(),z=!0,J=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,A);else{let k=qd(s,b,"vertex"),K=qd(s,A,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+k+`
`+K)}else B!==""?Qt("WebGLProgram: Program Info Log:",B):(U===""||I==="")&&(J=!1);J&&(R.diagnostics={runnable:z,programLog:B,vertexShader:{log:U,prefix:v},fragmentShader:{log:I,prefix:p}})}s.deleteShader(b),s.deleteShader(A),x=new Fr(s,m),S=sy(s,m)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,Z_)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=A,this}var gy=0,au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new lu(t),e.set(t,i)),i}},lu=class{constructor(t){this.id=gy++,this.code=t,this.usedTimes=0}};function xy(n){return n===As||n===Do||n===Uo}function vy(n,t,e,i,s,r){let o=new wr,a=new au,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,S,C,R,D,N){let L=R.fog,B=D.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||U,I),J=f[x.type],k=i.precision;x.precision!==null&&(k=i.getMaxPrecision(x.precision),k!==x.precision&&Qt("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let K=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,rt=K!==void 0?K.length:0,ct=0;B.morphAttributes.position!==void 0&&(ct=1),B.morphAttributes.normal!==void 0&&(ct=2),B.morphAttributes.color!==void 0&&(ct=3);let wt,Z,at,ut;if(J){let At=Hi[J];wt=At.vertexShader,Z=At.fragmentShader}else{wt=x.vertexShader,Z=x.fragmentShader;let At=a.getVertexShaderStage(x),he=a.getFragmentShaderStage(x);a.update(x,At,he),at=At.id,ut=he.id}let It=n.getRenderTarget(),tt=n.state.buffers.depth.getReversed(),mt=D.isInstancedMesh===!0,Zt=D.isBatchedMesh===!0,Lt=!!x.map,te=!!x.matcap,ce=!!z,Xt=ce&&z.isPMREMTexture===!0,Ne=!!x.aoMap,Me=!!x.lightMap,Te=!!x.bumpMap&&x.wireframe===!1,ie=!!x.normalMap,Ie=!!x.displacementMap,Ce=!!x.emissiveMap,we=!!x.metalnessMap,Q=!!x.roughnessMap,Ut=x.anisotropy>0,F=x.clearcoat>0,fe=x.diffuseRoughness>0,Nt=x.dispersion>0,kt=x.retroreflectivity>0,$=x.iridescence>0,Dt=x.sheen>0,Rt=x.transmission>0,Ft=Ut&&!!x.anisotropyMap,P=F&&!!x.clearcoatMap,T=F&&!!x.clearcoatNormalMap,Y=F&&!!x.clearcoatRoughnessMap,ot=fe&&!!x.diffuseRoughnessMap,nt=$&&!!x.iridescenceMap,gt=$&&!!x.iridescenceThicknessMap,st=Dt&&!!x.sheenColorMap,j=Dt&&!!x.sheenRoughnessMap,it=!!x.specularMap,yt=!!x.specularColorMap,Ot=!!x.specularIntensityMap,O=Rt&&!!x.transmissionMap,et=Rt&&!!x.thicknessMap,ht=!!x.gradientMap,ft=!!x.alphaMap,St=x.alphaTest>0,bt=!!x.alphaHash,$t=!!x.extensions,lt=On;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(lt=n.toneMapping);let oe=Xt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ht={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:wt,fragmentShader:Z,defines:x.defines,customVertexShaderID:at,customFragmentShaderID:ut,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:Zt,batchingColor:Zt&&D._colorsTexture!==null,instancing:mt,instancingColor:mt&&D.instanceColor!==null,instancingMorph:mt&&D.morphTexture!==null,outputColorSpace:It===null?n.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Lt,matcap:te,envMap:ce,envMapMode:ce&&z.mapping,envMapPMREM:Xt,envMapMaxLod:Xt?oe.length-1:null,envMapSize:Xt?oe[0].width:null,aoMap:Ne,lightMap:Me,bumpMap:Te,normalMap:ie,displacementMap:Ie,emissiveMap:Ce,normalMapObjectSpace:ie&&x.normalMapType===xd,normalMapTangentSpace:ie&&x.normalMapType===Zl,packedNormalMap:ie&&x.normalMapType===Zl&&xy(x.normalMap.format),metalnessMap:we,roughnessMap:Q,anisotropy:Ut,anisotropyMap:Ft,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:fe,diffuseRoughnessMap:ot,dispersion:Nt,retroreflection:kt,iridescence:$,iridescenceMap:nt,iridescenceThicknessMap:gt,sheen:Dt,sheenColorMap:st,sheenRoughnessMap:j,specularMap:it,specularColorMap:yt,specularIntensityMap:Ot,transmission:Rt,transmissionMap:O,thicknessMap:et,gradientMap:ht,opaque:x.transparent===!1&&x.blending===bs&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:St,alphaHash:bt,combine:x.combine,mapUv:Lt&&d(x.map.channel),aoMapUv:Ne&&d(x.aoMap.channel),lightMapUv:Me&&d(x.lightMap.channel),bumpMapUv:Te&&d(x.bumpMap.channel),normalMapUv:ie&&d(x.normalMap.channel),displacementMapUv:Ie&&d(x.displacementMap.channel),emissiveMapUv:Ce&&d(x.emissiveMap.channel),metalnessMapUv:we&&d(x.metalnessMap.channel),roughnessMapUv:Q&&d(x.roughnessMap.channel),anisotropyMapUv:Ft&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:st&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(x.sheenRoughnessMap.channel),specularMapUv:it&&d(x.specularMap.channel),specularColorMapUv:yt&&d(x.specularColorMap.channel),specularIntensityMapUv:Ot&&d(x.specularIntensityMap.channel),transmissionMapUv:O&&d(x.transmissionMap.channel),thicknessMapUv:et&&d(x.thicknessMap.channel),alphaMapUv:ft&&d(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ie||Ut),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Lt||ft),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&ie===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:tt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:ct,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:Lt&&x.map.isVideoTexture===!0&&Se.getTransfer(x.map.colorSpace)===Le,decodeVideoTextureEmissive:Ce&&x.emissiveMap.isVideoTexture===!0&&Se.getTransfer(x.emissiveMap.colorSpace)===Le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Nn,flipSided:x.side===Ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||Zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)S.push(C),S.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let S=f[x.type],C;if(S){let R=Hi[S];C=Pd.clone(R.uniforms)}else C=x.uniforms;return C}function w(x,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new my(n,S,x,s),c.push(C),h.set(S,C)),C}function b(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:M}}function _y(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function yy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function $d(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Kd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,v,p,g){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:g},n[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=o(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=p,_.group=g),t++,_}function l(f,d,m,v,p,g,_){_.reversedDepth===!0&&(p=-p);let w=a(f,d,m,v,p,g);m.transmission>0?i.push(w):m.transparent===!0?s.push(w):e.push(w)}function c(f,d,m,v,p,g){let _=a(f,d,m,v,p,g);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||yy),i.length>1&&i.sort(d||$d),s.length>1&&s.sort(d||$d)}function u(){for(let f=t,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function My(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Kd,n.set(i,[o])):s>=r.length?(o=new Kd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Sy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new me};break;case"SpotLight":e={position:new H,direction:new H,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function by(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var wy=0;function Ay(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ty(n){let t=new Sy,e=by(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Gt,o=new Gt;function a(c){let h=0,u=0,f=0,d=0,m=0,v=0,p=0,g=0,_=0,w=0,b=0,A=0,M=0,x=0,S=0,C=0;c.sort(Ay);for(let D=0,N=c.length;D<N;D++){let L=c[D],B=L.color,U=L.intensity,I=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===As?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*U,u+=B.g*U,f+=B.b*U;else if(L.isSunLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,K=e.get(L);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[m]=K,i.sunShadowMap[m]=z;let rt=k.getViewportCount();for(let ct=0;ct<rt;ct++)i.sunShadowMatrix[v+ct]=k.getMatrix(ct),i.sunShadowCascade[v+ct]=k._cascadeData[ct];v+=rt,m++}i.sun[d]=J,d++}else if(L.isDirectionalLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,K=e.get(L);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,i.directionalShadow[p]=K,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=L.shadow.matrix,A++}i.directional[p]=J,p++}else if(L.isSpotLight){let J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(B).multiplyScalar(U),J.distance=I,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,i.spot[_]=J;let k=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,k.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[_]=k.matrix,L.castShadow){let K=e.get(L);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,i.spotShadow[_]=K,i.spotShadowMap[_]=z,x++}_++}else if(L.isRectAreaLight){let J=t.get(L);J.color.copy(B).multiplyScalar(U),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),i.rectArea[w]=J,w++}else if(L.isPointLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let k=L.shadow,K=e.get(L);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,K.shadowCameraNear=k.camera.near,K.shadowCameraFar=k.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=L.shadow.matrix,M++}i.point[g]=J,g++}else if(L.isHemisphereLight){let J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(U),J.groundColor.copy(L.groundColor).multiplyScalar(U),i.hemi[b]=J,b++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==w||R.hemiLength!==b||R.numSunShadows!==m||R.numDirectionalShadows!==A||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=p,i.spot.length=_,i.rectArea.length=w,i.point.length=g,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,R.sunLength=d,R.directionalLength=p,R.pointLength=g,R.spotLength=_,R.rectAreaLength=w,R.hemiLength=b,R.numSunShadows=m,R.numDirectionalShadows=A,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=S,i.version=wy++)}function l(c,h){let u=0,f=0,d=0,m=0,v=0,p=0,g=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let b=c[_];if(b.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(b.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function Qd(n){let t=new Ty(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ey(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Qd(n),t.set(s,[a])):r>=o.length?(a=new Qd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cy=`uniform sampler2D shadow_pass;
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
}`,Py=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Iy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],jd=new Gt,Oo=new H,eu=new H;function Ly(n,t,e){let i=new _s,s=new ne,r=new ne,o=new ye,a=new Cr,l=new Qa,c={},h=e.maxTextureSize,u={[zi]:Ln,[Ln]:zi,[Nn]:Nn},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:Ry,fragmentShader:Cy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new oi;m.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ze(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=is;let g=this.type;this.render=function(M,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Zf&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=is);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Hs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(U=>U.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,U=M.length;B<U;B++){let I=M[B],z=I.shadow;if(z===void 0){Qt("WebGLShadowMap:",I,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let J=z.getFrameExtents();s.multiply(J),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,z.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=k,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Nr){if(I.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new qn(s.x,s.y,{format:As,type:wi,minFilter:gn,magFilter:gn,generateMipmaps:!1}),z.map.texture.name=I.name+".shadowMap",z.map.depthTexture=new ns(s.x,s.y,Zn),z.map.depthTexture.name=I.name+".shadowMapDepth",z.map.depthTexture.format=Fi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=We,z.map.depthTexture.magFilter=We}else I.isPointLight?(z.map=new zo(s.x),z.map.depthTexture=new vo(s.x,bi)):(z.map=new qn(s.x,s.y),z.map.depthTexture=new ns(s.x,s.y,bi)),z.map.depthTexture.name=I.name+".shadowMap",z.map.depthTexture.format=Fi,this.type===is?(z.map.depthTexture.compareFunction=k?Xh:qh,z.map.depthTexture.minFilter=gn,z.map.depthTexture.magFilter=gn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=We,z.map.depthTexture.magFilter=We);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();I.isPointLight!==!0&&z.updateMatrices(I,S);let rt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let ct=0;ct<K;ct++){let wt=z.getCamera(ct);if(I.isPointLight){let Z=z.camera,at=z.matrix,ut=I.distance||Z.far;ut!==Z.far&&(Z.far=ut,Z.updateProjectionMatrix()),Oo.setFromMatrixPosition(I.matrixWorld),Z.position.copy(Oo),eu.copy(Z.position),eu.add(Py[ct]),Z.up.copy(Iy[ct]),Z.lookAt(eu),Z.updateMatrixWorld(),at.makeTranslation(-Oo.x,-Oo.y,-Oo.z),jd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(jd,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,ct),n.clear();else{ct===0&&(n.setRenderTarget(z.map),n.clear());let Z=z.getViewport(ct);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(o)}i=z.getFrustum(ct),b(x,S,wt,I,rt,this.type)}z.isPointLightShadow!==!0&&this.type===Nr&&_(z,S),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(C,R,D)};function _(M,x){let S=t.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new qn(s.x,s.y,{format:As,type:wi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,S,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,S,d,v,null)}function w(M,x,S,C){let R=null,D=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)R=D;else if(R=S.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=R.uuid,L=x.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let U=B[L];U===void 0&&(U=R.clone(),B[L]=U,x.addEventListener("dispose",A)),R=U}if(R.visible=x.visible,R.wireframe=x.wireframe,C===Nr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=n.properties.get(R);N.light=S}return R}function b(M,x,S,C,R,D){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Nr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let B=t.update(M),U=M.material;if(Array.isArray(U)){let I=B.groups;for(let z=0,J=I.length;z<J;z++){let k=I[z],K=U[k.materialIndex];if(K&&K.visible){let rt=w(M,K,C,D);M.onBeforeShadow(n,M,x,S,B,rt,k),n.renderBufferDirect(S,null,B,rt,M,k),M.onAfterShadow(n,M,x,S,B,rt,k)}}}else if(U.visible){let I=w(M,U,C,D);M.onBeforeShadow(n,M,x,S,B,I,null),n.renderBufferDirect(S,null,B,I,M,null),M.onAfterShadow(n,M,x,S,B,I,null)}}let L=M.children;for(let B=0,U=L.length;B<U;B++)b(L[B],x,S,C,R,D)}function A(M){M.target.removeEventListener("dispose",A);for(let S in c){let C=c[S],R=M.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Ny(n,t){function e(){let O=!1,et=new ye,ht=null,ft=new ye(0,0,0,0);return{setMask:function(St){ht!==St&&!O&&(n.colorMask(St,St,St,St),ht=St)},setLocked:function(St){O=St},setClear:function(St,bt,$t,lt,oe){oe===!0&&(St*=lt,bt*=lt,$t*=lt),et.set(St,bt,$t,lt),ft.equals(et)===!1&&(n.clearColor(St,bt,$t,lt),ft.copy(et))},reset:function(){O=!1,ht=null,ft.set(-1,0,0,0)}}}function i(){let O=!1,et=!1,ht=null,ft=null,St=null;return{setReversed:function(bt){if(et!==bt){let $t=t.get("EXT_clip_control");bt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),et=bt;let lt=St;St=null,this.setClear(lt)}},getReversed:function(){return et},setTest:function(bt){bt?tt(n.DEPTH_TEST):mt(n.DEPTH_TEST)},setMask:function(bt){ht!==bt&&!O&&(n.depthMask(bt),ht=bt)},setFunc:function(bt){if(et&&(bt=Rd[bt]),ft!==bt){switch(bt){case Fa:n.depthFunc(n.NEVER);break;case Oa:n.depthFunc(n.ALWAYS);break;case Ba:n.depthFunc(n.LESS);break;case _r:n.depthFunc(n.LEQUAL);break;case za:n.depthFunc(n.EQUAL);break;case ka:n.depthFunc(n.GEQUAL);break;case Va:n.depthFunc(n.GREATER);break;case Ha:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=bt}},setLocked:function(bt){O=bt},setClear:function(bt){St!==bt&&(St=bt,et&&(bt=1-bt),n.clearDepth(bt))},reset:function(){O=!1,ht=null,ft=null,St=null,et=!1}}}function s(){let O=!1,et=null,ht=null,ft=null,St=null,bt=null,$t=null,lt=null,oe=null;return{setTest:function(Ht){O||(Ht?tt(n.STENCIL_TEST):mt(n.STENCIL_TEST))},setMask:function(Ht){et!==Ht&&!O&&(n.stencilMask(Ht),et=Ht)},setFunc:function(Ht,At,he){(ht!==Ht||ft!==At||St!==he)&&(n.stencilFunc(Ht,At,he),ht=Ht,ft=At,St=he)},setOp:function(Ht,At,he){(bt!==Ht||$t!==At||lt!==he)&&(n.stencilOp(Ht,At,he),bt=Ht,$t=At,lt=he)},setLocked:function(Ht){O=Ht},setClear:function(Ht){oe!==Ht&&(n.clearStencil(Ht),oe=Ht)},reset:function(){O=!1,et=null,ht=null,ft=null,St=null,bt=null,$t=null,lt=null,oe=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],v=null,p=!1,g=null,_=null,w=null,b=null,A=null,M=null,x=null,S=new me(0,0,0),C=0,R=!1,D=null,N=null,L=null,B=null,U=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=J>=1):k.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=J>=2);let K=null,rt={},ct=n.getParameter(n.SCISSOR_BOX),wt=n.getParameter(n.VIEWPORT),Z=new ye().fromArray(ct),at=new ye().fromArray(wt);function ut(O,et,ht,ft){let St=new Uint8Array(4),bt=n.createTexture();n.bindTexture(O,bt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<ht;$t++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(et+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return bt}let It={};It[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),It[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),It[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(_r),ie(!1),Ie(Sh),tt(n.CULL_FACE),Me(Hs);function tt(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function mt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Zt(O,et){return O===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===et&&f[n.READ_FRAMEBUFFER]===et?!1:(n.bindFramebuffer(n.FRAMEBUFFER,et),f[n.DRAW_FRAMEBUFFER]=et,f[n.READ_FRAMEBUFFER]=et,!0):f[O]===et?!1:(n.bindFramebuffer(O,et),f[O]=et,!0)}function Lt(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),f[O]||null}function te(O,et){let ht=m,ft=!1;if(O){ht=d.get(et),ht===void 0&&(ht=[],d.set(et,ht));let St=O.textures;if(ht.length!==St.length||ht[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,$t=St.length;bt<$t;bt++)ht[bt]=n.COLOR_ATTACHMENT0+bt;ht.length=St.length,ft=!0}}else ht[0]!==n.BACK&&(ht[0]=n.BACK,ft=!0);ft&&n.drawBuffers(ht)}function ce(O){return v!==O?(n.useProgram(O),v=O,!0):!1}let Xt={[Gs]:n.FUNC_ADD,[$f]:n.FUNC_SUBTRACT,[Kf]:n.FUNC_REVERSE_SUBTRACT};Xt[Qf]=n.MIN,Xt[jf]=n.MAX;let Ne={[td]:n.ZERO,[ed]:n.ONE,[nd]:n.SRC_COLOR,[Th]:n.SRC_ALPHA,[ld]:n.SRC_ALPHA_SATURATE,[od]:n.DST_COLOR,[sd]:n.DST_ALPHA,[id]:n.ONE_MINUS_SRC_COLOR,[Eh]:n.ONE_MINUS_SRC_ALPHA,[ad]:n.ONE_MINUS_DST_COLOR,[rd]:n.ONE_MINUS_DST_ALPHA,[cd]:n.CONSTANT_COLOR,[hd]:n.ONE_MINUS_CONSTANT_COLOR,[ud]:n.CONSTANT_ALPHA,[fd]:n.ONE_MINUS_CONSTANT_ALPHA};function Me(O,et,ht,ft,St,bt,$t,lt,oe,Ht){if(O===Hs){p===!0&&(mt(n.BLEND),p=!1);return}if(p===!1&&(tt(n.BLEND),p=!0),O!==Jf){if(O!==g||Ht!==R){if((_!==Gs||A!==Gs)&&(n.blendEquation(n.FUNC_ADD),_=Gs,A=Gs),Ht)switch(O){case bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bh:n.blendFunc(n.ONE,n.ONE);break;case wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ah:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:jt("WebGLState: Invalid blending: ",O);break}else switch(O){case bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wh:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",O);break}w=null,b=null,M=null,x=null,S.set(0,0,0),C=0,g=O,R=Ht}return}St=St||et,bt=bt||ht,$t=$t||ft,(et!==_||St!==A)&&(n.blendEquationSeparate(Xt[et],Xt[St]),_=et,A=St),(ht!==w||ft!==b||bt!==M||$t!==x)&&(n.blendFuncSeparate(Ne[ht],Ne[ft],Ne[bt],Ne[$t]),w=ht,b=ft,M=bt,x=$t),(lt.equals(S)===!1||oe!==C)&&(n.blendColor(lt.r,lt.g,lt.b,oe),S.copy(lt),C=oe),g=O,R=!1}function Te(O,et){O.side===Nn?mt(n.CULL_FACE):tt(n.CULL_FACE);let ht=O.side===Ln;et&&(ht=!ht),ie(ht),O.blending===bs&&O.transparent===!1?Me(Hs):Me(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let ft=O.stencilWrite;a.setTest(ft),ft&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),we(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie(O){D!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),D=O)}function Ie(O){O!==Xf?(tt(n.CULL_FACE),O!==N&&(O===Sh?n.cullFace(n.BACK):O===Yf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):mt(n.CULL_FACE),N=O}function Ce(O){O!==L&&(z&&n.lineWidth(O),L=O)}function we(O,et,ht){O?(tt(n.POLYGON_OFFSET_FILL),(B!==et||U!==ht)&&(B=et,U=ht,o.getReversed()&&(et=-et,ht=-ht),n.polygonOffset(et,ht))):mt(n.POLYGON_OFFSET_FILL)}function Q(O){O?tt(n.SCISSOR_TEST):mt(n.SCISSOR_TEST)}function Ut(O){O===void 0&&(O=n.TEXTURE0+I-1),K!==O&&(n.activeTexture(O),K=O)}function F(O,et,ht){ht===void 0&&(K===null?ht=n.TEXTURE0+I-1:ht=K);let ft=rt[ht];ft===void 0&&(ft={type:void 0,texture:void 0},rt[ht]=ft),(ft.type!==O||ft.texture!==et)&&(K!==ht&&(n.activeTexture(ht),K=ht),n.bindTexture(O,et||It[O]),ft.type=O,ft.texture=et)}function fe(){let O=rt[K];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Nt(){try{n.compressedTexImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function kt(){try{n.compressedTexImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function $(){try{n.texSubImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function Dt(){try{n.texSubImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function Rt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function Ft(){try{n.compressedTexSubImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function P(){try{n.texStorage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function T(){try{n.texStorage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function Y(){try{n.texImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function ot(){try{n.texImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function nt(O){return u[O]!==void 0?u[O]:n.getParameter(O)}function gt(O,et){u[O]!==et&&(n.pixelStorei(O,et),u[O]=et)}function st(O){Z.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Z.copy(O))}function j(O){at.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),at.copy(O))}function it(O,et){let ht=c.get(et);ht===void 0&&(ht=new WeakMap,c.set(et,ht));let ft=ht.get(O);ft===void 0&&(ft=n.getUniformBlockIndex(et,O.name),n.uniformBlockBinding(et,ft,ft),ht.set(O,ft))}function yt(O,et,ht){let St=c.get(et).get(O);l[St]!==ht&&(n.bindBufferBase(n.UNIFORM_BUFFER,St,ht),l[St]=ht)}function Ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,rt={},f={},l={},d=new WeakMap,m=[],v=null,p=!1,g=null,_=null,w=null,b=null,A=null,M=null,x=null,S=new me(0,0,0),C=0,R=!1,D=null,N=null,L=null,B=null,U=null,Z.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:mt,bindFramebuffer:Zt,getBoundFramebuffer:Lt,drawBuffers:te,useProgram:ce,setBlending:Me,setMaterial:Te,setFlipSided:ie,setCullFace:Ie,setLineWidth:Ce,setPolygonOffset:we,setScissorTest:Q,activeTexture:Ut,bindTexture:F,unbindTexture:fe,compressedTexImage2D:Nt,compressedTexImage3D:kt,texImage2D:Y,texImage3D:ot,pixelStorei:gt,getParameter:nt,updateUBOMapping:it,uniformBlockBinding:yt,texStorage2D:P,texStorage3D:T,texSubImage2D:$,texSubImage3D:Dt,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Ft,scissor:st,viewport:j,reset:Ot}}function Dy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,v=new FinalizationRegistry(P=>m.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return p?new OffscreenCanvas(P,T):Mr("canvas")}function _(P,T,Y){let ot=1,nt=Ft(P);if((nt.width>Y||nt.height>Y)&&(ot=Y/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let gt=Math.floor(ot*nt.width),st=Math.floor(ot*nt.height);f===void 0&&(f=g(gt,st));let j=T?g(gt,st):f;return j.width=gt,j.height=st,j.getContext("2d").drawImage(P,0,0,gt,st),Qt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+gt+"x"+st+")."),j}else return"data"in P&&Qt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function w(P){return P.type===Zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function b(P){n.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,T,Y,ot,nt,gt=!1){if(P!==null){if(n[P]!==void 0)return n[P];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let st;ot&&(st=t.get("EXT_texture_norm16"),st||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===n.RED&&(Y===n.FLOAT&&(j=n.R32F),Y===n.HALF_FLOAT&&(j=n.R16F),Y===n.UNSIGNED_BYTE&&(j=n.R8),Y===n.UNSIGNED_SHORT&&st&&(j=st.R16_EXT),Y===n.SHORT&&st&&(j=st.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.R8UI),Y===n.UNSIGNED_SHORT&&(j=n.R16UI),Y===n.UNSIGNED_INT&&(j=n.R32UI),Y===n.BYTE&&(j=n.R8I),Y===n.SHORT&&(j=n.R16I),Y===n.INT&&(j=n.R32I)),T===n.RG&&(Y===n.FLOAT&&(j=n.RG32F),Y===n.HALF_FLOAT&&(j=n.RG16F),Y===n.UNSIGNED_BYTE&&(j=n.RG8),Y===n.UNSIGNED_SHORT&&st&&(j=st.RG16_EXT),Y===n.SHORT&&st&&(j=st.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.RG8UI),Y===n.UNSIGNED_SHORT&&(j=n.RG16UI),Y===n.UNSIGNED_INT&&(j=n.RG32UI),Y===n.BYTE&&(j=n.RG8I),Y===n.SHORT&&(j=n.RG16I),Y===n.INT&&(j=n.RG32I)),T===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(j=n.RGB16UI),Y===n.UNSIGNED_INT&&(j=n.RGB32UI),Y===n.BYTE&&(j=n.RGB8I),Y===n.SHORT&&(j=n.RGB16I),Y===n.INT&&(j=n.RGB32I)),T===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),Y===n.UNSIGNED_INT&&(j=n.RGBA32UI),Y===n.BYTE&&(j=n.RGBA8I),Y===n.SHORT&&(j=n.RGBA16I),Y===n.INT&&(j=n.RGBA32I)),T===n.RGB&&(Y===n.UNSIGNED_SHORT&&st&&(j=st.RGB16_EXT),Y===n.SHORT&&st&&(j=st.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),T===n.RGBA){let it=gt?uo:Se.getTransfer(nt);Y===n.FLOAT&&(j=n.RGBA32F),Y===n.HALF_FLOAT&&(j=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(j=it===Le?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&st&&(j=st.RGBA16_EXT),Y===n.SHORT&&st&&(j=st.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(P,T){let Y;return P?T===null||T===bi||T===Ws?Y=n.DEPTH24_STENCIL8:T===Zn?Y=n.DEPTH32F_STENCIL8:T===Dr&&(Y=n.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===bi||T===Ws?Y=n.DEPTH_COMPONENT24:T===Zn?Y=n.DEPTH_COMPONENT32F:T===Dr&&(Y=n.DEPTH_COMPONENT16),Y}function S(P,T){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==We&&P.minFilter!==gn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=new WeakRef(P);i.get(P).__ref=T,m.add(T),v.register(P,T,T)}function R(P){let T=i.get(P).__ref;T!==void 0&&(m.delete(T),v.unregister(T))}function D(P){L(P.target)}function N(P){B(P.target)}function L(P){P.removeEventListener("dispose",D),R(P),I(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function B(P){P.removeEventListener("dispose",N),R(P),J(P)}function U(){for(let P of m){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):L(T))}m.clear(),u.clear()}function I(P){let T=i.get(P);if(T.__webglInit===void 0)return;let Y=P.source,ot=d.get(Y);if(ot){let nt=ot[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&z(P),Object.keys(ot).length===0&&d.delete(Y)}i.remove(P)}function z(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let Y=P.source,ot=d.get(Y);delete ot[T.__cacheKey],o.memory.textures--}function J(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&L(Y),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let gt=0;gt<T.__webglFramebuffer[nt].length;gt++)n.deleteFramebuffer(T.__webglFramebuffer[nt][gt]);else n.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)n.deleteFramebuffer(T.__webglFramebuffer[nt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ot=P.textures;for(let nt=0,gt=ot.length;nt<gt;nt++){let st=i.get(ot[nt]);st.__webglTexture&&(n.deleteTexture(st.__webglTexture),o.memory.textures--),i.remove(ot[nt])}i.remove(P)}let k=0;function K(){k=0}function rt(){return k}function ct(P){k=P}function wt(){let P=k;return P>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,P}function Z(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function at(P,T){let Y=i.get(P);if(P.isVideoTexture&&Dt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let ot=P.image;if(ot===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(Y,P,T);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+T)}function ut(P,T){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Me(Y,P,T);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+T)}function It(P,T){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Me(Y,P,T);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+T)}function tt(P,T){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){Te(Y,P,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+T)}let mt={[gs]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[Ga]:n.MIRRORED_REPEAT},Zt={[We]:n.NEAREST,[ul]:n.NEAREST_MIPMAP_NEAREST,[Oh]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[md]:n.LINEAR_MIPMAP_NEAREST,[Si]:n.LINEAR_MIPMAP_LINEAR},Lt={[_d]:n.NEVER,[Yh]:n.ALWAYS,[yd]:n.LESS,[qh]:n.LEQUAL,[Md]:n.EQUAL,[Xh]:n.GEQUAL,[Sd]:n.GREATER,[bd]:n.NOTEQUAL};function te(P,T){let Y=T.magFilter,ot=T.minFilter;if(T.type===Zn&&T.format!==Fi&&T.format!==ki&&t.has("OES_texture_float_linear")===!1&&((Y!==We||ot!==We&&ot!==ul)&&Ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=We,ot=ot!==We&&ot!==gn&&T.mipmaps.length>0?ul:We),n.texParameteri(P,n.TEXTURE_WRAP_S,mt[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,mt[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,mt[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Zt[Y]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Zt[ot]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Lt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===We||T.minFilter!==Oh&&T.minFilter!==Si||T.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ce(P,T){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",D),C(T));let ot=T.source,nt=d.get(ot);nt===void 0&&(nt={},d.set(ot,nt));let gt=Z(T);if(gt!==P.__cacheKey){nt[gt]===void 0&&(nt[gt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),nt[gt].usedTimes++;let st=nt[P.__cacheKey];st!==void 0&&(nt[P.__cacheKey].usedTimes--,st.usedTimes===0&&z(T)),P.__cacheKey=gt,P.__webglTexture=nt[gt].texture}return Y}function Xt(P,T,Y){return Math.floor(Math.floor(P/Y)/T)}function Ne(P,T,Y,ot){let gt=P.updateRanges;if(gt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Y,ot,T.data);else{gt.sort((Ot,O)=>Ot.start-O.start);let st=0;for(let Ot=1;Ot<gt.length;Ot++){let O=gt[st],et=gt[Ot],ht=O.start+O.count,ft=Xt(et.start,T.width,4),St=Xt(O.start,T.width,4);et.start<=ht+1&&ft===St&&Xt(et.start+et.count-1,T.width,4)===ft?O.count=Math.max(O.count,et.start+et.count-O.start):(++st,gt[st]=et)}gt.length=st+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),it=e.getParameter(n.UNPACK_SKIP_PIXELS),yt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Ot=0,O=gt.length;Ot<O;Ot++){let et=gt[Ot],ht=Math.floor(et.start/4),ft=Math.ceil(et.count/4),St=ht%T.width,bt=Math.floor(ht/T.width),$t=ft,lt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,St),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(n.TEXTURE_2D,0,St,bt,$t,lt,Y,ot,T.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt)}}function Me(P,T,Y){let ot=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ot=n.TEXTURE_3D);let nt=ce(P,T),gt=T.source;e.bindTexture(ot,P.__webglTexture,n.TEXTURE0+Y);let st=i.get(gt);if(gt.version!==st.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let lt=Se.getPrimaries(Se.workingColorSpace),oe=T.colorSpace===Jn?null:Se.getPrimaries(T.colorSpace),Ht=T.colorSpace===Jn||lt===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let it=_(T.image,!1,s.maxTextureSize);it=Rt(T,it);let yt=r.convert(T.format,T.colorSpace),Ot=r.convert(T.type),O=M(T.internalFormat,yt,Ot,T.normalized,T.colorSpace,T.isVideoTexture);te(ot,T);let et,ht=T.mipmaps,ft=T.isVideoTexture!==!0,St=st.__version===void 0||nt===!0,bt=gt.dataReady,$t=S(T,it);if(T.isDepthTexture)O=x(T.format===ki,T.type),St&&(ft?e.texStorage2D(n.TEXTURE_2D,1,O,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,O,it.width,it.height,0,yt,Ot,null));else if(T.isDataTexture)if(ht.length>0){ft&&St&&e.texStorage2D(n.TEXTURE_2D,$t,O,ht[0].width,ht[0].height);for(let lt=0,oe=ht.length;lt<oe;lt++)et=ht[lt],ft?bt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,et.width,et.height,yt,Ot,et.data):e.texImage2D(n.TEXTURE_2D,lt,O,et.width,et.height,0,yt,Ot,et.data);T.generateMipmaps=!1}else ft?(St&&e.texStorage2D(n.TEXTURE_2D,$t,O,it.width,it.height),bt&&Ne(T,it,yt,Ot)):e.texImage2D(n.TEXTURE_2D,0,O,it.width,it.height,0,yt,Ot,it.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ft&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,O,ht[0].width,ht[0].height,it.depth);for(let lt=0,oe=ht.length;lt<oe;lt++)if(et=ht[lt],T.format!==zn)if(yt!==null)if(ft){if(bt)if(T.layerUpdates.size>0){let Ht=jh(et.width,et.height,T.format,T.type);for(let At of T.layerUpdates){let he=et.data.subarray(At*Ht/et.data.BYTES_PER_ELEMENT,(At+1)*Ht/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,At,et.width,et.height,1,yt,he)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,et.width,et.height,it.depth,yt,et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,O,et.width,et.height,it.depth,0,et.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,et.width,et.height,it.depth,yt,Ot,et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,O,et.width,et.height,it.depth,0,yt,Ot,et.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ft&&St&&e.texStorage2D(n.TEXTURE_2D,$t,O,ht[0].width,ht[0].height);for(let lt=0,oe=ht.length;lt<oe;lt++)et=ht[lt],T.format!==zn?yt!==null?ft?bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,et.width,et.height,yt,et.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,O,et.width,et.height,0,et.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?bt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,et.width,et.height,yt,Ot,et.data):e.texImage2D(n.TEXTURE_2D,lt,O,et.width,et.height,0,yt,Ot,et.data)}else if(T.isDataArrayTexture)if(ft){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,O,it.width,it.height,it.depth),bt)if(T.layerUpdates.size>0){let lt=jh(it.width,it.height,T.format,T.type);for(let oe of T.layerUpdates){let Ht=it.data.subarray(oe*lt/it.data.BYTES_PER_ELEMENT,(oe+1)*lt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,it.width,it.height,1,yt,Ot,Ht)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,yt,Ot,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,it.width,it.height,it.depth,0,yt,Ot,it.data);else if(T.isData3DTexture)ft?(St&&e.texStorage3D(n.TEXTURE_3D,$t,O,it.width,it.height,it.depth),bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,yt,Ot,it.data)):e.texImage3D(n.TEXTURE_3D,0,O,it.width,it.height,it.depth,0,yt,Ot,it.data);else if(T.isFramebufferTexture){if(St)if(ft)e.texStorage2D(n.TEXTURE_2D,$t,O,it.width,it.height);else{let lt=it.width,oe=it.height;for(let Ht=0;Ht<$t;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,O,lt,oe,0,yt,Ot,null),lt>>=1,oe>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let lt=n.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==lt){lt.appendChild(it),u.add(T),lt.onpaint=he=>{let Xe=he.changedElements;for(let Cn of u)Xe.includes(Cn.image)&&(Cn.needsUpdate=!0)},lt.requestPaint();return}let oe;try{oe=lt.getElementImageDefaultSize(it)}catch(he){if(he.name!=="InvalidStateError")throw he;lt.requestPaint();return}let Ht=Math.ceil(oe.width),At=Math.ceil(oe.height);if(Ht===0||At===0)return;(St||P.__width!==Ht||P.__height!==At)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ht,At,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Ht,P.__height=At),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,it,{width:Ht,height:At}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ht.length>0){if(ft&&St){let lt=Ft(ht[0]);e.texStorage2D(n.TEXTURE_2D,$t,O,lt.width,lt.height)}for(let lt=0,oe=ht.length;lt<oe;lt++)et=ht[lt],ft?bt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,yt,Ot,et):e.texImage2D(n.TEXTURE_2D,lt,O,yt,Ot,et);T.generateMipmaps=!1}else if(ft){if(St){let lt=Ft(it);e.texStorage2D(n.TEXTURE_2D,$t,O,lt.width,lt.height)}bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Ot,it)}else e.texImage2D(n.TEXTURE_2D,0,O,yt,Ot,it);w(T)&&T.mipmapsAutoUpdate===!0&&b(ot),st.__version=gt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Te(P,T,Y){if(T.image.length!==6)return;let ot=ce(P,T),nt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let gt=i.get(nt);if(nt.version!==gt.__version||ot===!0){e.activeTexture(n.TEXTURE0+Y);let st=Se.getPrimaries(Se.workingColorSpace),j=T.colorSpace===Jn?null:Se.getPrimaries(T.colorSpace),it=T.colorSpace===Jn||st===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let yt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ot=T.image[0]&&T.image[0].isDataTexture,O=[];for(let At=0;At<6;At++)!yt&&!Ot?O[At]=_(T.image[At],!0,s.maxCubemapSize):O[At]=Ot?T.image[At].image:T.image[At],O[At]=Rt(T,O[At]);let et=O[0],ht=r.convert(T.format,T.colorSpace),ft=r.convert(T.type),St=M(T.internalFormat,ht,ft,T.normalized,T.colorSpace),bt=T.isVideoTexture!==!0,$t=gt.__version===void 0||ot===!0,lt=nt.dataReady,oe=S(T,et);te(n.TEXTURE_CUBE_MAP,T);let Ht;if(T.isDepthTexture){if(St=x(T.format===ki,T.type),$t)if(bt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,St,et.width,et.height);else for(let At=0;At<6;At++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,St,et.width,et.height,0,ht,ft,null)}else if(yt){bt&&$t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,oe,St,et.width,et.height);for(let At=0;At<6;At++){Ht=O[At].mipmaps;for(let he=0;he<Ht.length;he++){let Xe=Ht[he];T.format!==zn?ht!==null?bt?lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,he,0,0,Xe.width,Xe.height,ht,Xe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,he,St,Xe.width,Xe.height,0,Xe.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,he,0,0,Xe.width,Xe.height,ht,ft,Xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,he,St,Xe.width,Xe.height,0,ht,ft,Xe.data)}}}else{if(Ht=T.mipmaps,bt&&$t){Ht.length>0&&oe++;let At=Ft(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,oe,St,At.width,At.height)}for(let At=0;At<6;At++)if(Ot){bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,O[At].width,O[At].height,ht,ft,O[At].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,St,O[At].width,O[At].height,0,ht,ft,O[At].data);for(let he=0;he<Ht.length;he++){let Cn=Ht[he].image[At].image;bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,he+1,0,0,Cn.width,Cn.height,ht,ft,Cn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,he+1,St,Cn.width,Cn.height,0,ht,ft,Cn.data)}}else{bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ht,ft,O[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,St,ht,ft,O[At]);for(let he=0;he<Ht.length;he++){let Xe=Ht[he];bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,he+1,0,0,ht,ft,Xe.image[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,he+1,St,ht,ft,Xe.image[At])}}}w(T)&&T.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),gt.__version=nt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ie(P,T,Y,ot,nt,gt){let st=r.convert(Y.format,Y.colorSpace),j=r.convert(Y.type),it=M(Y.internalFormat,st,j,Y.normalized,Y.colorSpace),yt=i.get(T),Ot=i.get(Y);if(Ot.__renderTarget=T,!yt.__hasExternalTextures){let O=Math.max(1,T.width>>gt),et=Math.max(1,T.height>>gt);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,gt,it,O,et,T.depth,0,st,j,null):e.texImage2D(nt,gt,it,O,et,0,st,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),$(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,nt,Ot.__webglTexture,0,kt(T)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,nt,Ot.__webglTexture,gt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(P,T,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let ot=T.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,gt=x(T.stencilBuffer,nt),st=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;$(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(T),gt,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(T),gt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,gt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,P)}else{let ot=T.textures;for(let nt=0;nt<ot.length;nt++){let gt=ot[nt],st=r.convert(gt.format,gt.colorSpace),j=r.convert(gt.type),it=M(gt.internalFormat,st,j,gt.normalized,gt.colorSpace);$(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(T),it,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(T),it,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,it,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(P,T,Y){let ot=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(T.depthTexture);nt.__renderTarget=T;let gt=ot?T.depthTexture.image[0]:T.depthTexture.image;(!nt.__webglTexture||gt.width!==T.width||gt.height!==T.height)&&(gt.width=T.width,gt.height=T.height,T.depthTexture.needsUpdate=!0),ot?tt(T.depthTexture,0):at(T.depthTexture,0);let st=nt.__webglTexture,j=kt(T),it=ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,yt=T.depthTexture.format===ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Fi)$(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,it,st,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,yt,it,st,0);else if(T.depthTexture.format===ki)$(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,it,st,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,yt,it,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(P){let T=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ot=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ot){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=ot}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let ot=0;ot<6;ot++)Ce(T.__webglFramebuffer[ot],P,ot);else P.texture.mipmaps.length>0?Ce(T.__webglFramebuffer[0],P,0):Ce(T.__webglFramebuffer,P,0);else if(Y){T.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ot]),T.__webglDepthbuffer[ot]===void 0)T.__webglDepthbuffer[ot]=n.createRenderbuffer(),Ie(T.__webglDepthbuffer[ot],P,!1);else{let nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,gt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ie(T.__webglDepthbuffer,P,!1);else{let nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,gt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(P,T,Y){let ot=i.get(P);T!==void 0&&ie(ot.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&we(P)}function Ut(P){let T=P.texture,Y=i.get(P),ot=i.get(T);P.addEventListener("dispose",N),C(P);let nt=P.textures,gt=P.isWebGLCubeRenderTarget===!0,st=nt.length>1;if(st||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=T.version,o.memory.textures++),gt){Y.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){Y.__webglFramebuffer[j]=[];for(let it=0;it<T.mipmaps.length;it++)Y.__webglFramebuffer[j][it]=n.createFramebuffer()}else Y.__webglFramebuffer[j]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)Y.__webglFramebuffer[j]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(st)for(let j=0,it=nt.length;j<it;j++){let yt=i.get(nt[j]);yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&$(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let j=0;j<nt.length;j++){let it=nt[j];Y.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[j]);let yt=r.convert(it.format,it.colorSpace),Ot=r.convert(it.type),O=M(it.internalFormat,yt,Ot,it.normalized,it.colorSpace,P.isXRRenderTarget===!0),et=kt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,O,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,Y.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Ie(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(gt){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),te(n.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)ie(Y.__webglFramebuffer[j][it],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,it);else ie(Y.__webglFramebuffer[j],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);w(T)?b(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(st){for(let j=0,it=nt.length;j<it;j++){let yt=nt[j],Ot=i.get(yt),O=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(O=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,Ot.__webglTexture),te(O,yt),ie(Y.__webglFramebuffer,P,yt,n.COLOR_ATTACHMENT0+j,O,0),w(yt)&&b(O)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,ot.__webglTexture),te(j,T),T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)ie(Y.__webglFramebuffer[it],P,T,n.COLOR_ATTACHMENT0,j,it);else ie(Y.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,j,0);w(T)?b(j):T.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&we(P)}function F(P){let T=P.textures;for(let Y=0,ot=T.length;Y<ot;Y++){let nt=T[Y];if(w(nt)&&nt.mipmapsAutoUpdate===!0){let gt=A(P),st=i.get(nt).__webglTexture;e.bindTexture(gt,st),b(gt),e.unbindTexture()}}}let fe=[];function Nt(P){if(P.samples>0){if($(P)===!1){let T=P.textures,Y=P.width,ot=P.height,nt=n.COLOR_BUFFER_BIT,gt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=i.get(P),j=T.length>1;if(j)for(let yt=0;yt<T.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,st.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let yt=0;yt<T.length;yt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,st.__webglColorRenderbuffer[yt]);let Ot=i.get(T[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ot,0)}n.blitFramebuffer(0,0,Y,ot,0,0,Y,ot,nt,n.NEAREST),l===!0&&(fe.length=0,fe.push(n.COLOR_ATTACHMENT0+yt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&fe.push(gt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let yt=0;yt<T.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,st.__webglColorRenderbuffer[yt]);let Ot=i.get(T[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,st.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,Ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function kt(P){return Math.min(s.maxSamples,P.samples)}function $(P){let T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Dt(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Rt(P,T){let Y=P.colorSpace,ot=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==ho&&Y!==Jn&&(Se.getTransfer(Y)===Le?(ot!==zn||nt!==Bn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",Y)),T}function Ft(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=K,this.getTextureUnits=rt,this.setTextureUnits=ct,this.setTexture2D=at,this.setTexture2DArray=ut,this.setTexture3D=It,this.setTextureCube=tt,this.rebindTextures=Q,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=$,this.dispose=U}function Uy(n,t){function e(i,s=Jn){let r,o=Se.getTransfer(s);if(i===Bn)return n.UNSIGNED_BYTE;if(i===dl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bh)return n.BYTE;if(i===zh)return n.SHORT;if(i===Dr)return n.UNSIGNED_SHORT;if(i===fl)return n.INT;if(i===bi)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===wi)return n.HALF_FLOAT;if(i===Hh)return n.ALPHA;if(i===Gh)return n.RGB;if(i===zn)return n.RGBA;if(i===Fi)return n.DEPTH_COMPONENT;if(i===ki)return n.DEPTH_STENCIL;if(i===Wh)return n.RED;if(i===ml)return n.RED_INTEGER;if(i===As)return n.RG;if(i===gl)return n.RG_INTEGER;if(i===xl)return n.RGBA_INTEGER;if(i===Po||i===Io||i===Lo||i===No)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vl||i===_l||i===yl||i===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sl||i===bl||i===wl||i===Al||i===Tl||i===Do||i===El)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Sl||i===bl)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Al)return r.COMPRESSED_R11_EAC;if(i===Tl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Do)return r.COMPRESSED_RG11_EAC;if(i===El)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===Nl||i===Dl||i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===kl||i===Vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Rl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Il)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ll)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ul)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ol)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hl||i===Gl||i===Wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Hl)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ql||i===Xl||i===Uo||i===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Oy=`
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

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new _o(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ai({vertexShader:Fy,fragmentShader:Oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ze(new ks(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends Oi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",p=new cu,g={},_=e.getContextAttributes(),w=null,b=null,A=[],M=[],x=new ne,S=null,C=null,R=new mn;R.viewport=new ye;let D=new mn;D.viewport=new ye;let N=[R,D],L=new hl,B=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let at=A[Z];return at===void 0&&(at=new Ar,A[Z]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Z){let at=A[Z];return at===void 0&&(at=new Ar,A[Z]=at),at.getGripSpace()},this.getHand=function(Z){let at=A[Z];return at===void 0&&(at=new Ar,A[Z]=at),at.getHandSpace()};function I(Z){let at=M.indexOf(Z.inputSource);if(at===-1)return;let ut=A[at];ut!==void 0&&(ut.update(Z.inputSource,Z.frame,c||o),ut.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let Z=0;Z<A.length;Z++){let at=M[Z];at!==null&&(M[Z]=null,A[Z].disconnect(at))}B=null,U=null,p.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(w),d=null,f=null,u=null,s=null,b=null,wt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,It=null,tt=null;_.depth&&(tt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=_.stencil?ki:Fi,It=_.stencil?Ws:bi);let mt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(mt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new qn(f.textureWidth,f.textureHeight,{format:zn,type:Bn,depthTexture:new ns(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ut={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new qn(d.framebufferWidth,d.framebufferHeight,{format:zn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),wt.setContext(s),wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(Z){for(let at=0;at<Z.removed.length;at++){let ut=Z.removed[at],It=M.indexOf(ut);It>=0&&(M[It]=null,A[It].disconnect(ut))}for(let at=0;at<Z.added.length;at++){let ut=Z.added[at],It=M.indexOf(ut);if(It===-1){for(let mt=0;mt<A.length;mt++)if(mt>=M.length){M.push(ut),It=mt;break}else if(M[mt]===null){M[mt]=ut,It=mt;break}if(It===-1)break}let tt=A[It];tt&&tt.connect(ut)}}function k(Z,at){at===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(at.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let at=Z.near,ut=Z.far;p.texture!==null&&(p.depthNear>0&&(at=p.depthNear),p.depthFar>0&&(ut=p.depthFar)),L.near=D.near=R.near=at,L.far=D.far=R.far=ut,(B!==L.near||U!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,U=L.far),L.layers.mask=Z.layers.mask|6,R.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let It=Z.parent,tt=L.cameras;k(L,It);for(let mt=0;mt<tt.length;mt++)k(tt[mt],It);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),K(Z,L,It)};function K(Z,at,ut){ut===null?Z.matrix.copy(at.matrixWorld):(Z.matrix.copy(ut.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(at.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(at.projectionMatrix),Z.projectionMatrixInverse.copy(at.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=qa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(Z){return g[Z]};let rt=null;function ct(Z,at){if(h=at.getViewerPose(c||o),m=at,h!==null){let ut=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let It=!1;ut.length!==L.cameras.length&&(L.cameras.length=0,It=!0);for(let Lt=0;Lt<ut.length;Lt++){let te=ut[Lt],ce=null;if(d!==null)ce=d.getViewport(te);else{let Ne=u.getViewSubImage(f,te);ce=Ne.viewport,Lt===0&&(t.setRenderTargetTextures(b,Ne.colorTexture,Ne.depthStencilTexture),t.setRenderTarget(b))}let Xt=N[Lt];Xt===void 0&&(Xt=new mn,Xt.layers.enable(Lt),Xt.viewport=new ye,N[Lt]=Xt),Xt.matrix.fromArray(te.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(te.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(ce.x,ce.y,ce.width,ce.height),Lt===0&&(L.matrix.copy(Xt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),It===!0&&L.cameras.push(Xt)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Lt=u.getDepthInformation(ut[0]);Lt&&Lt.isValid&&Lt.texture&&p.init(Lt,s.renderState)}if(tt&&tt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Lt=0;Lt<ut.length;Lt++){let te=ut[Lt].camera;if(te){let ce=g[te];ce||(ce=new _o,g[te]=ce);let Xt=u.getCameraImage(te);ce.sourceTexture=Xt}}}}for(let ut=0;ut<A.length;ut++){let It=M[ut],tt=A[ut];It!==null&&tt!==void 0&&tt.update(It,at,c||o)}rt&&rt(Z,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),m=null}let wt=new tp;wt.setAnimationLoop(ct),this.setAnimationLoop=function(Z){rt=Z},this.dispose=function(){}}},By=new Gt,hp=new re;hp.set(-1,0,0,0,1,0,0,0,1);function zy(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,$h(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,w,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,_,w):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ln&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ln&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),w=_.envMap,b=_.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(By.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(hp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=w*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ln&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ky(n,t,e,i){let s={},r={};function o(_,w){let b=w.program;i.uniformBlockBinding(_,b,s[_.id])}function a(_,w){let b=s[_.id];b===void 0&&(m(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",p));let A=w.program;i.updateUBOMapping(_,A);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let w=n.createBuffer(),b=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],b=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let M=0,x=b.length;M<x;M++){let S=b[M];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)h(S[C],M,C,A);else h(S,M,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,w,b,A){if(f(_,w,b,A)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let C=0;C<x.length;C++){let R=x[C],D=v(R,!0);u(R,_.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function u(_,w,b){typeof _=="number"||typeof _=="boolean"?w[b]=_:_.isMatrix3?(w[b]=_.elements[0],w[b+1]=_.elements[1],w[b+2]=_.elements[2],w[b+3]=0,w[b+4]=_.elements[3],w[b+5]=_.elements[4],w[b+6]=_.elements[5],w[b+7]=0,w[b+8]=_.elements[6],w[b+9]=_.elements[7],w[b+10]=_.elements[8],w[b+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-b),b):_.toArray(w,b)}function f(_,w,b,A){let M=_.value,x=w+"_"+b;if(Array.isArray(M)){A[x]===void 0&&(A[x]=[]);let S=A[x],C=!1;for(let R=0;R<M.length;R++)d(M[R],S,R)===!0&&(C=!0);return C}return d(M,A,x)}function d(_,w,b){if(w[b]===void 0)return typeof _=="number"||typeof _=="boolean"?w[b]=_:ArrayBuffer.isView(_)?w[b]=_.slice():w[b]=_.clone(),!0;{let A=w[b];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return w[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function m(_){let w=_.uniforms,b=0,A=16;for(let x=0,S=w.length;x<S;x++){let C=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,D=C.length;R<D;R++){let N=C[R],L=Array.isArray(N.value)?N.value:[N.value],B=Array.isArray(w[x])||Array.isArray(N.value),U=b;for(let z=0,J=L.length;z<J;z++){let k=L[z],K=v(k,B),rt=b%A,ct=rt%K.boundary,wt=rt+ct;b+=ct,wt!==0&&A-wt<K.storage&&(b+=A-wt),z===0&&(U=b),b+=K.storage}let I=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new I((b-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}let M=b%A;return M>0&&(b+=A-M),_.__size=b,_.__cache={},this}function v(_,w){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(_){let w=_.target;w.removeEventListener("dispose",p),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var Vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function Hy(){return Vi===null&&(Vi=new zs(Vy,16,16,As,wi),Vi.name="DFG_LUT",Vi.minFilter=gn,Vi.magFilter=gn,Vi.wrapS=Di,Vi.wrapT=Di,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var Or=class{constructor(t={}){let{canvas:e=Ad(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Bn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let v=d,p=new Set([xl,gl,ml]),g=new Set([Bn,bi,Dr,Ws,dl,pl]),_=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,x=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,N=null,L=null,B=null,U=null;this._outputColorSpace=pn;let I=0,z=0,J=null,k=-1,K=null,rt=new ye,ct=new ye,wt=null,Z=new me(0),at=0,ut=e.width,It=e.height,tt=1,mt=null,Zt=null,Lt=new ye(0,0,ut,It),te=new ye(0,0,ut,It),ce=!1,Xt=new _s,Ne=new $a,Me=!1,Te=!1,ie=new Gt,Ie=new H,Ce=new ye,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function Ut(){return J===null?tt:1}let F=i;function fe(E,V){return e.getContext(E,V)}let Nt,kt,$,Dt,Rt,Ft,P,T,Y,ot,nt,gt,st,j,it,yt,Ot,O,et,ht,ft,St,bt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",oe,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",At,!1),F===null){let V="webgl2";if(F=fe(V,E),F===null)throw fe(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(E){throw e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",At,!1),jt("WebGLRenderer: "+E.message),E}function $t(){Nt=new jv(F),Nt.init(),ft=new Uy(F,Nt),kt=new Hv(F,Nt,t,ft),$=new Ny(F,Nt),kt.reversedDepthBuffer&&f&&$.buffers.depth.setReversed(!0),L=F.createFramebuffer(),B=F.createFramebuffer(),U=F.createFramebuffer(),Dt=new n_(F),Rt=new _y,Ft=new Dy(F,Nt,$,Rt,kt,ft,Dt),P=new Qv(R),T=new eg(F),St=new kv(F,T),Y=new t_(F,T,Dt,St),ot=new s_(F,Y,T,St,Dt),O=new i_(F,kt,Ft),it=new Gv(Rt),nt=new vy(R,P,Nt,kt,St,it),gt=new zy(R,Rt),st=new My,j=new Ey(Nt),Ot=new zv(R,P,$,ot,m,l),yt=new Ly(R,ot,kt),bt=new ky(F,Dt,kt,$),et=new Vv(F,Nt,Dt),ht=new e_(F,Nt,Dt),Dt.programs=nt.programs,R.capabilities=kt,R.extensions=Nt,R.properties=Rt,R.renderLists=st,R.shadowMap=yt,R.state=$,R.info=Dt}v!==Bn&&(C=new o_(v,e.width,e.height,a,s,r));let lt=new hu(R,F);this.xr=lt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=Nt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Nt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(E){E===void 0||E===tt||(tt=E,this.setSize(ut,It,!1))},this.getSize=function(E){return E.set(ut,It)},this.setSize=function(E,V,W=!0){if(lt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=E,It=V,e.width=Math.floor(E*tt),e.height=Math.floor(V*tt),W===!0&&(e.style.width=E+"px",e.style.height=V+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(ut*tt,It*tt).floor()},this.setDrawingBufferSize=function(E,V,W){ut=E,It=V,tt=W,e.width=Math.floor(E*W),e.height=Math.floor(V*W),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,V)},this.setEffects=function(E){if(v===Bn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let V=0;V<E.length;V++)if(E[V].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(rt)},this.getViewport=function(E){return E.copy(Lt)},this.setViewport=function(E,V,W,q){E.isVector4?Lt.set(E.x,E.y,E.z,E.w):Lt.set(E,V,W,q),$.viewport(rt.copy(Lt).multiplyScalar(Ut()).round())},this.getScissor=function(E){return E.copy(te)},this.setScissor=function(E,V,W,q){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,V,W,q),$.scissor(ct.copy(te).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(E){$.setScissorTest(ce=E)},this.setOpaqueSort=function(E){mt=E},this.setTransparentSort=function(E){Zt=E},this.getClearColor=function(E){return E.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,W=!0){let q=0;if(E){let X=!1;if(J!==null){let xt=J.texture.format;X=p.has(xt)}if(X){let xt=J.texture.type,Et=g.has(xt),_t=Ot.getClearColor(),Tt=Ot.getClearAlpha(),Wt=_t.r,Kt=_t.g,de=_t.b;Et?(_[0]=Wt,_[1]=Kt,_[2]=de,_[3]=Tt,F.clearBufferuiv(F.COLOR,0,_)):(w[0]=Wt,w[1]=Kt,w[2]=de,w[3]=Tt,F.clearBufferiv(F.COLOR,0,w))}else q|=F.COLOR_BUFFER_BIT}V&&(q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",At,!1),C!==null&&C.dispose(),Ot.dispose(),st.dispose(),j.dispose(),Ft.dispose(),Rt.dispose(),P.dispose(),ot.dispose(),Y.dispose(),St.dispose(),bt.dispose(),nt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",pt),lt.removeEventListener("sessionend",Bt),ae.stop()};function oe(E){E.preventDefault(),Zh("WebGLRenderer: Context Lost."),D=!0}function Ht(){Zh("WebGLRenderer: Context Restored."),D=!1;let E=Dt.autoReset,V=yt.enabled,W=yt.autoUpdate,q=yt.needsUpdate,X=yt.type;$t(),Dt.autoReset=E,yt.enabled=V,yt.autoUpdate=W,yt.needsUpdate=q,yt.type=X}function At(E){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function he(E){let V=E.target;V.removeEventListener("dispose",he),Xe(V)}function Xe(E){Cn(E),Rt.remove(E)}function Cn(E){let V=Rt.get(E).programs;V!==void 0&&(V.forEach(function(W){nt.releaseProgram(W)}),(E.isShaderMaterial||E.isNodeMaterial)&&nt.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,W,q,X,xt){V===null&&(V=we);let Et=X.isMesh&&X.matrixWorld.determinantAffine()<0,_t=Mn(E,V,W,q,X);$.setMaterial(q,Et);let Tt=W.index,Wt=1;if(q.wireframe===!0){if(Tt=Y.getWireframeAttribute(W),Tt===void 0)return;Wt=2}let Kt=W.drawRange,de=W.attributes.position,Vt=Kt.start*Wt,ge=(Kt.start+Kt.count)*Wt;xt!==null&&(Vt=Math.max(Vt,xt.start*Wt),ge=Math.min(ge,(xt.start+xt.count)*Wt)),Tt!==null?(Vt=Math.max(Vt,0),ge=Math.min(ge,Tt.count)):de!=null&&(Vt=Math.max(Vt,0),ge=Math.min(ge,de.count));let le=ge-Vt;if(le<0||le===1/0)return;St.setup(X,q,_t,W,Tt);let ee,ve=et;if(Tt!==null&&(ee=T.get(Tt),ve=ht,ve.setIndex(ee)),X.isMesh)q.wireframe===!0?($.setLineWidth(q.wireframeLinewidth*Ut()),ve.setMode(F.LINES)):ve.setMode(F.TRIANGLES);else if(X.isLine){let Ye=q.linewidth;Ye===void 0&&(Ye=1),$.setLineWidth(Ye*Ut()),X.isLineSegments?ve.setMode(F.LINES):X.isLineLoop?ve.setMode(F.LINE_LOOP):ve.setMode(F.LINE_STRIP)}else X.isPoints?ve.setMode(F.POINTS):X.isSprite&&ve.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))ve.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ye=X._multiDrawStarts,zt=X._multiDrawCounts,cn=X._multiDrawCount,se=Tt?T.get(Tt).bytesPerElement:1,Xi=Rt.get(q).currentProgram.getUniforms();for(let $e=0;$e<cn;$e++)Xi.setValue(F,"_gl_DrawID",$e),ve.render(Ye[$e]/se,zt[$e])}else if(X.isInstancedMesh)ve.renderInstances(Vt,le,X.count);else if(W.isInstancedBufferGeometry){let Ye=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,zt=Math.min(W.instanceCount,Ye);ve.renderInstances(Vt,le,zt)}else ve.render(Vt,le)};function y(E,V,W,q){N!==null&&E.isNodeMaterial&&N.setObject(q,E),Me===!0&&it.setState(E,W,!1),E.transparent===!0&&E.side===Nn&&E.forceSinglePass===!1?(E.side=Ln,E.needsUpdate=!0,He(E,V,q),E.side=zi,E.needsUpdate=!0,He(E,V,q),E.side=Nn):He(E,V,q)}this.compile=function(E,V,W=null){W===null&&(W=E),N!==null&&N.renderStart(E,V,W),M=j.get(W),M.init(V),S.push(M),W.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),E!==W&&E.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Te=this.localClippingEnabled,Me=it.init(this.clippingPlanes,Te),Me===!0&&it.setGlobalState(this.clippingPlanes,V),N!==null&&yt.render(M.state.shadowsArray,W,V);let q=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xt=X.material;if(xt)if(Array.isArray(xt))for(let Et=0;Et<xt.length;Et++){let _t=xt[Et];y(_t,W,V,X),q.add(_t)}else y(xt,W,V,X),q.add(xt)}),M=S.pop(),N!==null&&N.renderEnd(),q},this.compileAsync=function(E,V,W=null){let q=this.compile(E,V,W);return new Promise(X=>{function xt(){if(q.forEach(function(Et){let Tt=Rt.get(Et).currentProgram;(Tt===void 0||Tt.isReady())&&q.delete(Et)}),q.size===0){X(E);return}setTimeout(xt,10)}Nt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let G=null;function dt(E){G&&G(E)}function pt(){ae.stop()}function Bt(){ae.start()}let ae=new tp;ae.setAnimationLoop(dt),typeof self<"u"&&ae.setContext(self),this.setAnimationLoop=function(E){G=E,lt.setAnimationLoop(E),E===null?ae.stop():ae.start()},lt.addEventListener("sessionstart",pt),lt.addEventListener("sessionend",Bt),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(E,V);let W=lt.enabled===!0&&lt.isPresenting===!0,q=C!==null&&(J===null||W)&&C.begin(R,J);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(V),V=lt.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,V,J),M=j.get(E,S.length),M.init(V),M.state.textureUnits=Ft.getTextureUnits(),S.push(M),ie.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Ne.setFromArrayCamera(V):Xt.setFromProjectionMatrix(ie,si,V.reversedDepth),Te=this.localClippingEnabled,Me=it.init(this.clippingPlanes,Te),A=st.get(E,x.length),A.init(),x.push(A),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Et=R.xr.getDepthSensingMesh();Et!==null&&Jt(Et,V,-1/0,R.sortObjects)}Jt(E,V,0,R.sortObjects),A.finish(),N!==null&&N.updateLights(M.state.lightsArray),R.sortObjects===!0&&A.sort(mt,Zt),Q=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Q&&Ot.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),Me===!0&&it.beginShadows();let X=M.state.shadowsArray;if(yt.render(X,E,V),Me===!0&&it.endShadows(),(q&&C.hasRenderPass())===!1){let Et=A.opaque,_t=A.transmissive;if(M.setupLights(),V.isArrayCamera){let Tt=V.cameras;if(_t.length>0)for(let Wt=0,Kt=Tt.length;Wt<Kt;Wt++){let de=Tt[Wt];De(Et,_t,E,de)}Q&&Ot.render(E);for(let Wt=0,Kt=Tt.length;Wt<Kt;Wt++){let de=Tt[Wt];Yt(A,E,de,de.viewport)}}else _t.length>0&&De(Et,_t,E,V),Q&&Ot.render(E),Yt(A,E,V)}J!==null&&z===0&&(Ft.updateMultisampleRenderTarget(J),Ft.updateRenderTargetMipmap(J)),q&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,V),St.resetDefaultState(),k=-1,K=null,S.pop(),S.length>0?(M=S[S.length-1],Ft.setTextureUnits(M.state.textureUnits),Me===!0&&it.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,N!==null&&N.renderEnd()};function Jt(E,V,W,q){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Et=V.isArrayCamera?Ne:Xt;if(!E.frustumCulled||E.intersectsFrustum(Et)){q&&Ce.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ie);let _t=ot.update(E),Tt=E.material;Tt.visible&&A.push(E,_t,Tt,W,Ce.z,null,V)}}else if(E.isMesh||E.isLine||E.isPoints){let Et=V.isArrayCamera?Ne:Xt;if(!E.frustumCulled||E.intersectsFrustum(Et)){let _t=ot.update(E),Tt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ce.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ce.copy(_t.boundingSphere.center)),Ce.applyMatrix4(E.matrixWorld).applyMatrix4(ie)),Array.isArray(Tt)){let Wt=_t.groups;for(let Kt=0,de=Wt.length;Kt<de;Kt++){let Vt=Wt[Kt],ge=Tt[Vt.materialIndex];ge&&ge.visible&&A.push(E,_t,ge,W,Ce.z,Vt,V)}}else Tt.visible&&A.push(E,_t,Tt,W,Ce.z,null,V)}}}let xt=E.children;for(let Et=0,_t=xt.length;Et<_t;Et++)Jt(xt[Et],V,W,q)}function Yt(E,V,W,q){let{opaque:X,transmissive:xt,transparent:Et}=E;M.setupLightsView(W),Me===!0&&it.setGlobalState(R.clippingPlanes,W),q&&$.viewport(rt.copy(q)),X.length>0&&Ae(X,V,W),xt.length>0&&Ae(xt,V,W),Et.length>0&&Ae(Et,V,W),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function De(E,V,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let Vt=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new qn(1,1,{generateMipmaps:!0,type:Vt?wi:Bn,minFilter:Si,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let xt=M.state.transmissionRenderTarget[q.id],Et=q.viewport||rt;xt.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);let _t=R.getRenderTarget(),Tt=R.getActiveCubeFace(),Wt=R.getActiveMipmapLevel();R.setRenderTarget(xt),R.getClearColor(Z),at=R.getClearAlpha(),at<1&&R.setClearColor(16777215,.5),R.clear(),Q&&Ot.render(W);let Kt=R.toneMapping;R.toneMapping=On;let de=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),Me===!0&&it.setGlobalState(R.clippingPlanes,q),Ae(E,W,q),Ft.updateMultisampleRenderTarget(xt),Ft.updateRenderTargetMipmap(xt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let ge=0,le=V.length;ge<le;ge++){let ee=V[ge],{object:ve,geometry:Ye,material:zt,group:cn}=ee;if(zt.side===Nn&&ve.layers.test(q.layers)){let se=zt.side;zt.side=Ln,zt.needsUpdate=!0,Hn(ve,W,q,Ye,zt,cn),zt.side=se,zt.needsUpdate=!0,Vt=!0}}Vt===!0&&(Ft.updateMultisampleRenderTarget(xt),Ft.updateRenderTargetMipmap(xt))}R.setRenderTarget(_t,Tt,Wt),R.setClearColor(Z,at),de!==void 0&&(q.viewport=de),R.toneMapping=Kt}function Ae(E,V,W){let q=V.isScene===!0?V.overrideMaterial:null;for(let X=0,xt=E.length;X<xt;X++){let Et=E[X],{object:_t,geometry:Tt,group:Wt}=Et,Kt=Et.material;Kt.allowOverride===!0&&q!==null&&(Kt=q),_t.layers.test(W.layers)&&Hn(_t,V,W,Tt,Kt,Wt)}}function Hn(E,V,W,q,X,xt){N!==null&&X.isNodeMaterial&&N.setObject(E,X),E.onBeforeRender(R,V,W,q,X,xt),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(R,V,W,q,E,xt),X.transparent===!0&&X.side===Nn&&X.forceSinglePass===!1?(X.side=Ln,X.needsUpdate=!0,R.renderBufferDirect(W,V,q,X,E,xt),X.side=zi,X.needsUpdate=!0,R.renderBufferDirect(W,V,q,X,E,xt),X.side=Nn):R.renderBufferDirect(W,V,q,X,E,xt),E.onAfterRender(R,V,W,q,X,xt)}function nn(E){let V=0;for(let W of E)W.texture!==null&&V++;return V}function He(E,V,W){V.isScene!==!0&&(V=we);let q=Rt.get(E),X=M.state.lights,xt=M.state.shadowsArray,Et=X.state.version,_t=nt.getParameters(E,X.state,xt,V,W,M.state.lightProbeGridArray),Tt=nt.getProgramCacheKey(_t),Wt=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?V.environment:null,q.fog=V.fog;let Kt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=P.get(E.envMap||q.environment,Kt),q.envMapRotation=q.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,Wt===void 0&&(E.addEventListener("dispose",he),Wt=new Map,q.programs=Wt,q.programVariants=new Map);let de=Wt.get(Tt);if(de!==void 0){if(q.currentProgram===de&&q.lightsStateVersion===Et)return sn(E,_t),de}else _t.uniforms=nt.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,W,_t),E.onBeforeCompile(_t,R),de=nt.acquireProgram(_t,Tt),Wt.set(Tt,de),q.uniforms=_t.uniforms;let Vt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Vt.clippingPlanes=it.uniform),sn(E,_t),q.needsLights=Sn(E),q.lightsStateVersion=Et,q.needsLights&&(Vt.ambientLightColor.value=X.state.ambient,Vt.sunLights.value=X.state.sun,Vt.sunLightShadows.value=X.state.sunShadow,Vt.directionalLights.value=X.state.directional,Vt.directionalLightShadows.value=X.state.directionalShadow,Vt.spotLights.value=X.state.spot,Vt.spotLightShadows.value=X.state.spotShadow,Vt.rectAreaLights.value=X.state.rectArea,Vt.ltc_1.value=X.state.rectAreaLTC1,Vt.ltc_2.value=X.state.rectAreaLTC2,Vt.pointLights.value=X.state.point,Vt.pointLightShadows.value=X.state.pointShadow,Vt.hemisphereLights.value=X.state.hemi,Vt.sunShadowMatrix.value=X.state.sunShadowMatrix,Vt.sunShadowCascade.value=X.state.sunShadowCascade,Vt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Vt.spotLightMatrix.value=X.state.spotLightMatrix,Vt.spotLightMap.value=X.state.spotLightMap,Vt.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=nn(M.state.lightProbeGridArray),q.currentProgram=de,q.uniformsList=null,de}function Ue(E,V,W,q,X){let xt=Rt.get(E),Et=xt.currentProgram.id+","+q+","+X,_t=xt.programVariants.get(Et);return _t===void 0?(_t=He(E,V,W),xt.programVariants.set(Et,_t)):(xt.currentProgram=_t,xt.uniformsList=null,xt.outputColorSpace=q,xt.toneMapping=X),_t}function Be(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=Fr.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function sn(E,V){let W=Rt.get(E);W.outputColorSpace=V.outputColorSpace,W.batching=V.batching,W.batchingColor=V.batchingColor,W.instancing=V.instancing,W.instancingColor=V.instancingColor,W.instancingMorph=V.instancingMorph,W.skinning=V.skinning,W.morphTargets=V.morphTargets,W.morphNormals=V.morphNormals,W.morphColors=V.morphColors,W.morphTargetsCount=V.morphTargetsCount,W.numClippingPlanes=V.numClippingPlanes,W.numIntersection=V.numClipIntersection,W.vertexAlphas=V.vertexAlphas,W.vertexTangents=V.vertexTangents,W.toneMapping=V.toneMapping}function Mn(E,V,W,q,X){V.isScene!==!0&&(V=we),Ft.resetTextureUnits();let xt=V.fog,Et=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?V.environment:null,_t=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Se.workingColorSpace,Tt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Wt=P.get(q.envMap||Et,Tt),Kt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,de=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Vt=!!W.morphAttributes.position,ge=!!W.morphAttributes.normal,le=!!W.morphAttributes.color,ee=On;q.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ee=R.toneMapping);let ve=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ye=ve!==void 0?ve.length:0,zt=Rt.get(q),cn=M.state.lights;if(Me===!0&&(Te===!0||E!==K)){let ze=E===K&&q.id===k;it.setState(q,E,ze)}let se=!1,Xi=!1;q.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==cn.state.version||X.isBatchedMesh&&zt.batching===!1||!X.isBatchedMesh&&zt.batching===!0||X.isBatchedMesh&&zt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&zt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&zt.instancing===!1||!X.isInstancedMesh&&zt.instancing===!0||X.isSkinnedMesh&&zt.skinning===!1||!X.isSkinnedMesh&&zt.skinning===!0||X.isInstancedMesh&&zt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&zt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&zt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&zt.instancingMorph===!1&&X.morphTexture!==null||zt.envMap!==Wt||q.fog===!0&&zt.fog!==xt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==it.numPlanes||zt.numIntersection!==it.numIntersection)||zt.vertexAlphas!==Kt||zt.vertexTangents!==de||zt.morphTargets!==Vt||zt.morphNormals!==ge||zt.morphColors!==le||zt.morphTargetsCount!==Ye||zt.numLightProbeGrids!==nn(M.state.lightProbeGridArray)?se=!0:(zt.outputColorSpace!==_t||zt.toneMapping!==ee)&&(Xi=!0):(se=!0,zt.__version=q.version);let $e=zt.currentProgram;(se===!0||Xi===!0)&&($e=Xi===!0?Ue(q,V,X,_t,ee):He(q,V,X),N&&q.isNodeMaterial&&N.onUpdateProgram(q,$e,zt));let us=!1,mi=!1,Ls=!1,Ee=$e.getUniforms(),hn=zt.uniforms;if($.useProgram($e.program)&&(us=!0,mi=!0,Ls=!0),q.id!==k&&(k=q.id,mi=!0),us||K!==E){$.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ee.setValue(F,"projectionMatrix",E.projectionMatrix),Ee.setValue(F,"viewMatrix",E.matrixWorldInverse);let rn=Ee.map.cameraPosition;rn!==void 0&&rn.setValue(F,Ie.setFromMatrixPosition(E.matrixWorld)),kt.logarithmicDepthBuffer&&Ee.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ee.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),K!==E&&(K=E,mi=!0,Ls=!0)}if(zt.needsLights&&(cn.state.sunShadowMap.length>0&&Ee.setValue(F,"sunShadowMap",cn.state.sunShadowMap,Ft),cn.state.directionalShadowMap.length>0&&Ee.setValue(F,"directionalShadowMap",cn.state.directionalShadowMap,Ft),cn.state.spotShadowMap.length>0&&Ee.setValue(F,"spotShadowMap",cn.state.spotShadowMap,Ft),cn.state.pointShadowMap.length>0&&Ee.setValue(F,"pointShadowMap",cn.state.pointShadowMap,Ft)),X.isSkinnedMesh){Ee.setOptional(F,X,"bindMatrix"),Ee.setOptional(F,X,"bindMatrixInverse");let ze=X.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Ee.setValue(F,"boneTexture",ze.boneTexture,Ft))}X.isBatchedMesh&&(Ee.setOptional(F,X,"batchingTexture"),Ee.setValue(F,"batchingTexture",X._matricesTexture,Ft),Ee.setOptional(F,X,"batchingIdTexture"),Ee.setValue(F,"batchingIdTexture",X._indirectTexture,Ft),Ee.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&Ee.setValue(F,"batchingColorTexture",X._colorsTexture,Ft));let gi=W.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&O.update(X,W,$e),(mi||zt.receiveShadow!==X.receiveShadow)&&(zt.receiveShadow=X.receiveShadow,Ee.setValue(F,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&V.environment!==null&&(hn.envMapIntensity.value=V.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=Hy()),mi){if(Ee.setValue(F,"toneMappingExposure",R.toneMappingExposure),zt.needsLights&&Je(hn,Ls),xt&&q.fog===!0&&gt.refreshFogUniforms(hn,xt),gt.refreshMaterialUniforms(hn,q,tt,It,M.state.transmissionRenderTarget[E.id]),zt.needsLights&&zt.numLightProbeGrids>0){let ze=b,rn=0;for(let Ii of M.state.lightProbeGridArray)Ii.texture!==null&&(ze.textures[rn]=Ii.texture,ze.min[rn]=Ii.boundingBox.min,ze.max[rn]=Ii.boundingBox.max,ze.resolution[rn]=Ii.resolution,ze.intensity[rn]=Ii.intensity,rn++);for(let Ii in ze)ze[Ii].length=rn;hn.probesSH.value=ze.textures,hn.probesMin.value=ze.min,hn.probesMax.value=ze.max,hn.probesResolution.value=ze.resolution,hn.probesIntensity.value=ze.intensity}Fr.upload(F,Be(zt),hn,Ft)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Fr.upload(F,Be(zt),hn,Ft),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ee.setValue(F,"center",X.center),Ee.setValue(F,"modelViewMatrix",X.modelViewMatrix),Ee.setValue(F,"normalMatrix",X.normalMatrix),Ee.setValue(F,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let ze=q.uniformsGroups;for(let rn=0,Ii=ze.length;rn<Ii;rn++){let uf=ze[rn];bt.update(uf,$e),bt.bind(uf,$e)}}return $e}function Je(E,V){E.ambientLightColor.needsUpdate=V,E.sunLights.needsUpdate=V,E.sunLightShadows.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function Sn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(E,V,W){let q=Rt.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Rt.get(E.texture).__webglTexture=V,Rt.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){let W=Rt.get(E);W.__webglFramebuffer=V,W.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,W=0){J=E,I=V,z=W;let q=null,X=!1,xt=!1;if(E){let _t=Rt.get(E);if(_t.__useDefaultFramebuffer!==void 0){$.bindFramebuffer(F.FRAMEBUFFER,_t.__webglFramebuffer),rt.copy(E.viewport),ct.copy(E.scissor),wt=E.scissorTest,$.viewport(rt),$.scissor(ct),$.setScissorTest(wt),k=-1;return}else if(_t.__webglFramebuffer===void 0)Ft.setupRenderTarget(E);else if(_t.__hasExternalTextures)Ft.rebindTextures(E,Rt.get(E.texture).__webglTexture,Rt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Kt=E.depthTexture;if(_t.__boundDepthTexture!==Kt){if(Kt!==null&&Rt.has(Kt)&&(E.width!==Kt.image.width||E.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(E)}}let Tt=E.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(xt=!0);let Wt=Rt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[V])?q=Wt[V][W]:q=Wt[V],X=!0):E.samples>0&&Ft.useMultisampledRTT(E)===!1?q=Rt.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?q=Wt[W]:q=Wt,rt.copy(E.viewport),ct.copy(E.scissor),wt=E.scissorTest}else rt.copy(Lt).multiplyScalar(tt).round(),ct.copy(te).multiplyScalar(tt).round(),wt=ce;if(W!==0&&(q=L),$.bindFramebuffer(F.FRAMEBUFFER,q)&&$.drawBuffers(E,q),$.viewport(rt),$.scissor(ct),$.setScissorTest(wt),X){let _t=Rt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,_t.__webglTexture,W)}else if(xt){let _t=V;for(let Tt=0;Tt<E.textures.length;Tt++){let Wt=Rt.get(E.textures[Tt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Tt,Wt.__webglTexture,W,_t)}}else if(E!==null&&W!==0){let _t=Rt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_t.__webglTexture,W)}k=-1};function ni(E){let V=Rt.get(E);return(V.__readFormat!==E.format||V.__readType!==E.type)&&(V.__readFormat=E.format,V.__readType=E.type,V.__formatReadable=kt.textureFormatReadable(E.format),V.__typeReadable=kt.textureTypeReadable(E.type)),V}this.readRenderTargetPixels=function(E,V,W,q,X,xt,Et,_t=0){if(!(E&&E.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(Tt=Tt[Et]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Wt=$.getBoundFramebuffer(F.READ_FRAMEBUFFER);$.bindFramebuffer(F.READ_FRAMEBUFFER,Tt);try{let Kt=E.textures[_t],de=Kt.format,Vt=Kt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);let ge=ni(Kt);if(ge.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-q&&W>=0&&W<=E.height-X&&F.readPixels(V,W,q,X,ft.convert(de),ft.convert(Vt),xt)}finally{$.bindFramebuffer(F.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(E,V,W,q,X,xt,Et,_t=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(Tt=Tt[Et]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(V>=0&&V<=E.width-q&&W>=0&&W<=E.height-X){let Wt=$.getBoundFramebuffer(F.READ_FRAMEBUFFER);$.bindFramebuffer(F.READ_FRAMEBUFFER,Tt);let Kt=E.textures[_t],de=Kt.format,Vt=Kt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);let ge=ni(Kt);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,le),F.bufferData(F.PIXEL_PACK_BUFFER,xt.byteLength,F.STREAM_READ),F.readPixels(V,W,q,X,ft.convert(de),ft.convert(Vt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),$.bindFramebuffer(F.READ_FRAMEBUFFER,Wt);let ee=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ed(F,ee,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,le),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,xt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(le),F.deleteSync(ee),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,W=0){let q=Math.pow(2,-W),X=Math.floor(E.image.width*q),xt=Math.floor(E.image.height*q),Et=V!==null?V.x:0,_t=V!==null?V.y:0;Ft.setTexture2D(E,0),$.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Et,_t,X,xt),$.unbindTexture()},this.copyTextureToTexture=function(E,V,W=null,q=null,X=0,xt=0){let Et,_t,Tt,Wt,Kt,de,Vt,ge,le,ee=E.isCompressedTexture?E.mipmaps[xt]:E.image;if(W!==null)Et=W.max.x-W.min.x,_t=W.max.y-W.min.y,Tt=W.isBox3?W.max.z-W.min.z:1,Wt=W.min.x,Kt=W.min.y,de=W.isBox3?W.min.z:0;else{let Ee=Math.pow(2,-X);Et=Math.floor(E.width*Ee),_t=Math.floor(E.height*Ee),E.isDataArrayTexture?Tt=ee.depth:E.isData3DTexture?Tt=Math.floor(ee.depth*Ee):Tt=1,Wt=0,Kt=0,de=0}q!==null?(Vt=q.x,ge=q.y,le=q.z):(Vt=0,ge=0,le=0);let ve=ft.convert(V.format),Ye=ft.convert(V.type),zt;V.isData3DTexture?(Ft.setTexture3D(V,0),zt=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ft.setTexture2DArray(V,0),zt=F.TEXTURE_2D_ARRAY):(Ft.setTexture2D(V,0),zt=F.TEXTURE_2D),$.activeTexture(F.TEXTURE0),$.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),$.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),$.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);let cn=$.getParameter(F.UNPACK_ROW_LENGTH),se=$.getParameter(F.UNPACK_IMAGE_HEIGHT),Xi=$.getParameter(F.UNPACK_SKIP_PIXELS),$e=$.getParameter(F.UNPACK_SKIP_ROWS),us=$.getParameter(F.UNPACK_SKIP_IMAGES);$.pixelStorei(F.UNPACK_ROW_LENGTH,ee.width),$.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ee.height),$.pixelStorei(F.UNPACK_SKIP_PIXELS,Wt),$.pixelStorei(F.UNPACK_SKIP_ROWS,Kt),$.pixelStorei(F.UNPACK_SKIP_IMAGES,de);let mi=E.isDataArrayTexture||E.isData3DTexture,Ls=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let Ee=Rt.get(E),hn=Rt.get(V),gi=Rt.get(Ee.__renderTarget),ze=Rt.get(hn.__renderTarget);$.bindFramebuffer(F.READ_FRAMEBUFFER,gi.__webglFramebuffer),$.bindFramebuffer(F.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let rn=0;rn<Tt;rn++)mi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(E).__webglTexture,X,de+rn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(V).__webglTexture,xt,le+rn)),F.blitFramebuffer(Wt,Kt,Wt+Et,Kt+_t,Vt,ge,Vt+Et,ge+_t,F.DEPTH_BUFFER_BIT,F.NEAREST);$.bindFramebuffer(F.READ_FRAMEBUFFER,null),$.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Rt.has(E)){let Ee=Rt.get(E),hn=Rt.get(V);$.bindFramebuffer(F.READ_FRAMEBUFFER,B),$.bindFramebuffer(F.DRAW_FRAMEBUFFER,U);for(let gi=0;gi<Tt;gi++)mi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.__webglTexture,X,de+gi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ee.__webglTexture,X),Ls?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,hn.__webglTexture,xt,le+gi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,hn.__webglTexture,xt),X!==0?F.blitFramebuffer(Wt,Kt,Wt+Et,Kt+_t,Vt,ge,Vt+Et,ge+_t,F.COLOR_BUFFER_BIT,F.NEAREST):Ls?F.copyTexSubImage3D(zt,xt,Vt,ge,le+gi,Wt,Kt,Et,_t):F.copyTexSubImage2D(zt,xt,Vt,ge,Wt,Kt,Et,_t);$.bindFramebuffer(F.READ_FRAMEBUFFER,null),$.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ls?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(zt,xt,Vt,ge,le,Et,_t,Tt,ve,Ye,ee.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(zt,xt,Vt,ge,le,ee.width,ee.height,Tt,ve,ee.data):F.texSubImage3D(zt,xt,Vt,ge,le,Et,_t,Tt,ve,Ye,ee):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,xt,Vt,ge,Et,_t,ve,Ye,ee.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,xt,Vt,ge,ee.width,ee.height,ve,ee.data):F.texSubImage2D(F.TEXTURE_2D,xt,Vt,ge,Et,_t,ve,Ye,ee);$.pixelStorei(F.UNPACK_ROW_LENGTH,cn),$.pixelStorei(F.UNPACK_IMAGE_HEIGHT,se),$.pixelStorei(F.UNPACK_SKIP_PIXELS,Xi),$.pixelStorei(F.UNPACK_SKIP_ROWS,$e),$.pixelStorei(F.UNPACK_SKIP_IMAGES,us),xt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&F.generateMipmap(zt),$.unbindTexture()},this.initRenderTarget=function(E){Rt.get(E).__webglFramebuffer===void 0&&Ft.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ft.setTextureCube(E,0):E.isData3DTexture?Ft.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ft.setTexture2DArray(E,0):Ft.setTexture2D(E,0),$.unbindTexture()},this.resetState=function(){I=0,z=0,J=null,$.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};function ic(n,{shadow:t=2048,half:e=[4.4,2.6]}={}){n.add(new bo(16774370,7166536,1.75));let i=new Ir(16773336,2.9);i.position.set(-3.2,5.2,4.6),i.castShadow=!0,i.shadow.mapSize.set(t,t),Object.assign(i.shadow.camera,{left:-e[0],right:e[0],top:e[1],bottom:-e[1],near:1,far:14}),i.shadow.radius=5,i.shadow.bias=-6e-4,i.shadow.normalBias=.012,n.add(i);let s=new Ir(12570879,1.5);s.position.set(3.5,3,-4),n.add(s);let r=new Ze(new ks(40,20),new yo({color:1904648,opacity:.42}));return r.rotation.x=-Math.PI/2,r.receiveShadow=!0,n.add(r),i}var ko=n=>({uEye:{value:new ne},uLid:{value:0},uShut:{value:0},uMad:{value:0},uBL:{value:new H(...n[0])},uBR:{value:new H(...n[1])}}),up=`{float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);outgoingLight+=diffuseColor.rgb*fr*.55;}
#include <opaque_fragment>`,fp="material.specularColor=vec3(uF0);material.specularColorBlended=mix(vec3(uF0),diffuseColor.rgb,metalnessFactor);material.specularF90=clamp(dot(material.specularColorBlended,vec3(16.5)),metalnessFactor,1.);",Gy="if(vP>5.5){vec2 q=vec2(vR.x/.135,(vR.y-.40)/(vR.y>.40?.25:.21));vec3 f=uCoat;col=pow(mix(mix(f,vec3(1.),.25),f,smoothstep(.45,1.,dot(q,q))),vec3(2.2));}else if(vP>4.5){";function Vo(n,{lid:t=".2,.15,.11",belly:e=null}={}){let i=new Rr({side:Nn,roughness:1,metalness:1});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,n),s.vertexShader=`attribute vec4 aCol,aMat;uniform vec2 uEye;uniform float uMad,uShut;uniform vec3 uBL,uBR;varying vec3 vC,vR;varying vec2 vM;varying float vP,vF0;
`+s.vertexShader.replace("#include <beginnormal_vertex>",`vec3 objectNormal=normal.xyz;vec3 P=position;float part=floor(aMat.z*255./40.+.5);float sx=P.x<0.?-1.:1.;
        if(part==1.){vec3 c=vec3(sx*.0905,.871,.165);float a=uEye.x,b=uEye.y;mat3 R=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a))*mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));objectNormal=mix(R*objectNormal,normalize(P-c+vec3(0.,0.,.045)),uShut);P=c+R*(P-c);}
        if(part==2.||part==3.){vec3 c=part==2.?uBL:uBR;float t=(part==2.?-1.:1.)*uMad*.62;vec3 d=P-c;d.xy=mat2(cos(t),sin(t),-sin(t),cos(t))*d.xy;P=c+d*(1.+uMad*.25)+vec3(-sx*.006,-.024,.012)*uMad;}
        vR=P;vP=part;vC=pow(aCol.rgb,vec3(2.2));vM=aMat.xy;float sp=mod(floor(aMat.w*255.+.5),128.)/127.;vF0=.16*sp*sp;`).replace("#include <begin_vertex>","vec3 transformed=P;"),s.fragmentShader=`uniform float uLid,uMad;varying vec3 vC,vR;varying vec2 vM;varying float vP,vF0;
`+s.fragmentShader.replace("#include <color_fragment>",`vec3 col=vC;float cl=0.;
        if(vP>4.5){vec3 q=vR*520.;float f=1.-smoothstep(.5,1.6,length(fwidth(q)));col*=1.-.17*f*(.5+.5*sin(q.x+q.z)*sin(q.y));}
        if(vP>.5&&vP<1.5){float sx=vR.x<0.?-1.:1.;float top=.935-uLid*.135-uMad*(.030-(vR.x*sx-.0905)*.42);if(vR.y>top){col=LID;cl=1.;}else{if(vR.y>top-.005)col*=.35;if(dot(col,vec3(1.))<.35)col*=.12;}}
        if(!gl_FrontFacing&&(vP<.5||vP>4.5))col*=.3;
        diffuseColor.rgb=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vP>.5&&vP<1.5&&cl<.5?.3:clamp(vM.x,.25,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.y*.45;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+fp.replaceAll("uF0","vF0")).replace("#include <opaque_fragment>",up).replace(/LID/g,t.isColor?"uFur":`vec3(${t})`),e&&(s.uniforms.uFur={value:t},s.uniforms.uCoat={value:e},s.fragmentShader=`uniform vec3 uFur,uCoat;
`+s.fragmentShader.replace("if(vP>4.5){",Gy))},i.customProgramCacheKey=()=>e?"belly":"rat"+t,i}var Wy="vec3 tw=pow(abs(normalize(vN0)),vec3(uSharp));tw/=tw.x+tw.y+tw.z;vec3 tp=vR*uTs*vec3(1.,-1.,1.);col*=pow(texture2D(uTri,tp.xy).rgb,vec3(2.2))*tw.z+pow(texture2D(uTri,tp.xz).rgb,vec3(2.2))*tw.y+pow(texture2D(uTri,tp.zy*vec2(-1.,1.)).rgb,vec3(2.2))*tw.x;",qy=`{vec3 w=pow(abs(normalize(vN0)),vec3(4.));w/=w.x+w.y+w.z;vec3 p=vR*uTs*vec3(1.,-1.,1.);float h=texture2D(uH,p.xy).r*w.z+texture2D(uH,p.xz).r*w.y+texture2D(uH,p.zy*vec2(-1.,1.)).r*w.x;
  vec3 V=-vViewPosition,dx=dFdx(V),dy=dFdy(V),r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);normal=normalize(abs(det)*normal-sign(det)*(dFdx(h)*r1+dFdy(h)*r2)*uBk);}`,Xy=`uniform sampler2D uD0,uD1,uD2,uD3,uD4;float t3(sampler2D t,vec3 p,vec3 w,float s,bool g){return texture2D(t,(g?p.yz:p.zy)*s).r*w.x+texture2D(t,p.xz*s).r*w.y+texture2D(t,(g?p.yx:p.xy)*s).r*w.z;}
  float grain(vec3 c,vec3 p,vec3 n){float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),sat=mx>.001?(mx-mn)/mx:0.,warm=step(c.b,c.g)*step(c.g,c.r+.02);
  float yel=warm*smoothstep(.74,.8,c.g/max(c.r,.001))*smoothstep(.47,.53,sat)*smoothstep(.55,.65,mx),grey=1.-smoothstep(.08,.2,sat);
  float wood=warm*(1.-yel)*smoothstep(.2,.3,sat)*(1.-smoothstep(.62,.75,mx))*smoothstep(.1,.18,mx),earth=warm*(1.-yel)*smoothstep(.15,.25,sat)*smoothstep(.62,.75,mx),straw=yel*smoothstep(.3,.4,sat)*smoothstep(.45,.6,mx),stone=grey*smoothstep(.22,.32,mx),iron=grey*(1.-smoothstep(.22,.32,mx))*smoothstep(.05,.1,mx);
  vec3 w=pow(abs(normalize(n)),vec3(4.));w/=w.x+w.y+w.z;
  return max(0.,1.+2.2*((t3(uD0,p,w,2.,true)-.5)*.36*wood+(t3(uD1,p,w,1.6,false)-.5)*.3*stone+(t3(uD2,p,w,2.,false)-.5)*.32*earth+(t3(uD3,p,w,3.,true)-.5)*.36*straw+(t3(uD4,p,w,3.,false)-.5)*.25*iron));}
`,Yy=`{vec3 sn=texture2D(uSn,vS).rgb;vec3 V=-vViewPosition,px=dFdx(V),py=dFdy(V);vec2 ux=dFdx(vS),uy=dFdy(vS);vec3 r1=cross(py,normal),r2=cross(normal,px),T=r1*ux.x+r2*uy.x,B=r1*ux.y+r2*uy.y;float k=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-30));
  vec3 t;t.xy=(sn.rg*2.-1.)*(uIron?.65:smoothstep(0.,.4,vA));t.z=sqrt(max(.05,1.-dot(t.xy,t.xy)));float side=sign(dot(px,r1));normal=normalize(T*k*t.x*side+B*k*t.y*side+normal*t.z);}`,Zy=`uniform vec4 uHa,uHb,uHn,uHc,uHe,uHp,uHf,uHq;uniform vec3 uHk;uniform float uDeep;uniform mat4 uQ,uQi;
vec3 hang_arm(vec3 p,vec4 el,vec4 pw,float k){vec3 arm=pw.xyz-el.xyz;float t=clamp(dot(p-el.xyz,arm)/max(dot(arm,arm),.0001),0.,1.),r=mix(el.w,pw.w,t);
  vec3 c=el.xyz+arm*t,off=normalize(vec3(c.x,0.,c.z)),d=p-c;float h=dot(d,off);d-=off*h;d.y*=d.y>0.?1.8:1.;
  float want=r-uDeep-max(length(d)-r*.6,0.)*.7;return p+off*(h<want?(want-h-.006*(1.-exp((h-want)*12.)))*smoothstep(-.20,-.12,h)*k:0.);}
vec3 hang_gear(vec3 p){vec3 ax=uHb.xyz-uHa.xyz;float len=length(ax);ax/=len;
  vec3 n=uHn.xyz,up=normalize(cross(ax,n)),d=p-uHa.xyz;up*=up.y<0.?-1.:1.;
  float s=dot(d,ax),h=dot(d,n),e=dot(d,up),past=max(max(-s,s-len),0.);
  float g=1.-smoothstep(uHc.y,uHc.y+.03,abs(s-uHc.x)),top=mix(uHa.w,uHc.z,g),low=mix(uHb.w,uHc.w,g);
  float rear=(1.-smoothstep(-.07,-.03,h))*smoothstep(-.32,-.17,h)*(1.-smoothstep(0.,.05,past))*smoothstep(.35,.5,s/len)*smoothstep(.35,.75,up.y);
  float lift=max(top+.012-e,0.)*.9*rear*uHk.x;e+=lift;
  float want=uHn.w-uDeep-max(e-top,0.)*.45-max(-low-e,0.)*.08-past*.6;
  float side=h<want?(want-h-.006*(1.-exp((h-want)*12.)))*smoothstep(-.17,-.10,h)*uHk.x:0.;
  return p+n*side+up*lift;}
vec3 hang_push(vec3 p){if(uHk.x>0.)p=hang_gear(p);if(uHk.y>0.)p=hang_arm(p,uHe,uHp,uHk.y);if(uHk.z>0.)p=hang_arm(p,uHf,uHq,uHk.z);return p;}
`,Jy=`#include <skinning_vertex>
if(uHk.x+uHk.y+uHk.z>0.){vec3 q=(uQi*vec4(transformed,1.)).xyz,o=hang_push(q);
#ifdef STANDARD
vec3 n=normalize(mat3(uQi)*objectNormal),t1=normalize(cross(n,abs(n.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.))),t2=cross(n,t1);
objectNormal=normalize(mat3(uQ)*cross(hang_push(q+t1*.01)-o,hang_push(q+t2*.01)-o));transformedNormal=normalMatrix*objectNormal;vNormal=normalize(transformedNormal);
#endif
transformed=(uQ*vec4(o,1.)).xyz;}`;function dp(){let n=()=>({value:new ye}),t={uHa:n(),uHb:n(),uHn:n(),uHc:n(),uHe:n(),uHp:n(),uHf:n(),uHq:n(),uHk:{value:new H},uQ:{value:new Gt},uQi:{value:new Gt}},e=(s,r)=>{Object.assign(s.uniforms,t,{uDeep:{value:r}}),s.vertexShader=Zy+s.vertexShader.replace("#include <skinning_vertex>",Jy)},i=[0,.007].map(s=>{let r=new Cr;return r.onBeforeCompile=o=>e(o,s),r.customProgramCacheKey=()=>"drape",r});return{put:e,depth:s=>i[s?1:0],set(s,r){if(!s){t.uHk.value.set(0,0,0);return}t.uHk.value.set(...s.k),t.uHa.value.set(...s.a),t.uHb.value.set(...s.b),t.uHn.value.set(...s.o),t.uHc.value.set(...s.w),t.uHe.value.set(...s.e),t.uHp.value.set(...s.p),t.uHf.value.set(...s.f),t.uHq.value.set(...s.q),t.uQ.value.copy(r),t.uQi.value.copy(r).invert()},free(){for(let s of i)s.dispose()}}}function Ts(n,t,e,i){let s=new Rr({side:i?zi:Nn,roughness:1,metalness:1}),r={uRough:{value:Math.max(.25,n.r)},uMetal:{value:n.m},uF0:{value:.16*(n.sp??.5)**2},uTone:{value:n.m?new H(.95,1,1.07).multiplyScalar(1-.8*n.m):new H(1,1,1)}};n.uv!==void 0&&(s.map=t(n.uv)),n.uvn!==void 0&&(s.normalMap=t(n.uvn),s.normalScale=new ne(1,-1)),n.tri!==void 0&&(r.uTri={value:t(n.tri)}),n.bump!==void 0&&(r.uH={value:t(n.bump)},r.uBk={value:n.bk}),n.ts&&(r.uTs={value:n.ts},r.uSharp={value:n.sharp});let o=n.surf!==void 0;return o&&Object.assign(r,{uSc:{value:t(`s${n.surf}c`)},uSn:{value:t(`s${n.surf}n`)},uSr:{value:new ne(...n.sr)},uIron:{value:!!n.m}}),o&&(r.uTone.value.set(...n.m?[.72,.76,.85]:[1,1,1.05]),r.uAmb={value:n.m?new ne(.3,.1):new ne(.6,.3)}),n.det&&e.forEach((a,l)=>r["uD"+l]={value:t(a)}),s.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.vertexShader=`attribute vec4 aCol;varying vec3 vC,vR,vN0;varying vec2 vS;varying float vA;
`+a.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;vR=position;vN0=normal;vC=aCol.rgb;"+(o?"vS=uv;vA=aCol.a;":"vS=vec2(0.);vA=0.;")).replace("#include <shadowmap_vertex>",`if(dot(transformNormalByInverseViewMatrix(transformedNormal,viewMatrix),vec3(-3.2,5.2,4.6))<0.)transformedNormal=-transformedNormal;
#include <shadowmap_vertex>`),a.fragmentShader=`uniform float uRough,uMetal,uF0;uniform vec3 uTone;varying vec3 vC,vR,vN0;varying vec2 vS;varying float vA;
`+(o?"uniform vec2 uAmb;uniform sampler2D uSc,uSn;uniform vec2 uSr;uniform bool uIron;":"")+(n.ts?"uniform float uTs,uSharp;":"")+(n.tri!==void 0?"uniform sampler2D uTri;":"")+(n.bump!==void 0?"uniform sampler2D uH;uniform float uBk;":"")+(n.det?Xy:"")+`
`+a.fragmentShader.replace("#include <color_fragment>",`vec3 col=pow(vC,vec3(2.2));${n.uv!==void 0?"col*=pow(texture2D(map,vMapUv).rgb,vec3(2.2));":""}${n.tri!==void 0?Wy:""}${n.det?"col*=grain(vC,vR,vN0);":""}${o?"col*=mix(vec3(1.),pow(texture2D(uSc,vS).rgb*2.,vec3(1.5)),vA);":""}diffuseColor.rgb=col*uTone;`).replace("#include <roughnessmap_fragment>",o?"float roughnessFactor=mix(uSr.x,uSr.y,texture2D(uSn,vS).b);":"float roughnessFactor=uRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor=uMetal;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+fp).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(n.bump!==void 0?qy:o?Yy:"")).replace("#include <lights_fragment_begin>",o?pe.lights_fragment_begin.replace("directionalLight = directionalLights[ i ];",`directionalLight = directionalLights[ i ];
#if UNROLLED_LOOP_INDEX == 1
directionalLight.color*=uAmb.y;
#endif`):"#include <lights_fragment_begin>").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+(o?"reflectedLight.indirectDiffuse*=uAmb.x;":"")).replace("#include <opaque_fragment>",o?"#include <opaque_fragment>":up),i&&i.D.put(a,i.deep)},s.customProgramCacheKey=()=>"gear"+["uv","tri","bump","det","surf"].map(a=>n[a]!==void 0?1:0).join("")+(i?"cape":""),s}function kr(n,t=4){let e=new Map,i=new Vs,s=[];return{get(r){if(!e.has(r)){let o;s.push(new Promise(l=>o=l));let a=i.load(n(r),()=>o(),void 0,()=>o());a.wrapS=a.wrapT=gs,a.flipY=!1,a.colorSpace=Jn,a.anisotropy=t,a.minFilter=Si,e.set(r,a)}return e.get(r)},ready:()=>Promise.all(s),dispose(){for(let r of e.values())r.dispose()}}}var kn={};kn.supported=!0;kn.ready=Promise.resolve();function $n(n){if(!n)throw new Error("Assertion failed")}function sc(n){return n>>>1^-(n&1)}kn.decodeVertexBuffer=(n,t,e,i,s)=>{$n(i[0]===160||i[0]===161);let r=i[0]&15,o=Math.min(8192/e&-16,256),a=new Uint8Array(o*e),l=r===0?e:e+e/4,c=i.length-l,h=i.slice(c,c+e),u=r===0?null:i.slice(c+e,c+l),f=1,d=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let v=0;v<t;v+=o){let p=Math.min(t-v,o),g=(p+15&-16)>>>4,_=(g+3&-4)>>>2,w=f;f+=r===0?0:e/4,a.fill(0);for(let b=0;b<e;b++){let A=b*p,M=r===0?0:i[w+(b>>>2)]>>>((b&3)<<1)&3;if(M===2)continue;if(M===3){a.set(i.subarray(f,f+p),A),f+=p;continue}let x=f;f+=_;for(let S=0;S<g;S++){let C=i[x+(S>>>2)]>>>((S&3)<<1)&3,R=d[r===0?0:M+1][C],D=A+(S<<4);if(R!==0)if(R===1){let N=f;f+=2;for(let L=0;L<16;L++){let B=L&7,U=i[N+(L>>>3)]>>>B&1;U===1&&(U=i[f++]),a[D+L]=U}}else if(R===2){let N=f;f+=4;for(let L=0;L<16;L++){let B=6-((L&3)<<1),U=i[N+(L>>>2)]>>>B&3;U===3&&(U=i[f++]),a[D+L]=U}}else if(R===4){let N=f;f+=8;for(let L=0;L<16;L++){let B=4-((L&1)<<2),U=i[N+(L>>>1)]>>>B&15;U===15&&(U=i[f++]),a[D+L]=U}}else a.set(i.subarray(f,f+16),D),f+=16}}for(let b=0;b<p;b++){let A=v+b;for(let M=0;M<e;M+=4){let x=r===0?0:u[M>>>2]&3;if($n(x!==3),x===0)for(let S=M;S<M+4;S++){let C=sc(a[S*p+b]),R=h[S]+C&255,D=A*e+S;n[D]=h[S]=R}else if(x===1)for(let S=M;S<M+4;S+=2){let C=sc(a[S*p+b]+(a[(S+1)*p+b]<<8)),R=h[S]+(h[S+1]<<8);R=R+C&65535;let D=A*e+S;n[D]=h[S]=R&255,n[D+1]=h[S+1]=R>>>8}else if(x===2){let S=M,C=a[S*p+b]+(a[(S+1)*p+b]<<8)+(a[(S+2)*p+b]<<16)+(a[(S+3)*p+b]<<24),R=h[S]+(h[S+1]<<8)+(h[S+2]<<16)+(h[S+3]<<24),D=u[M>>>2]>>>4;R=R^(C>>>D|C<<32-D);let N=A*e+S;n[N]=h[S]=R&255,n[N+1]=h[S+1]=R>>>8&255,n[N+2]=h[S+2]=R>>>16&255,n[N+3]=h[S+3]=R>>>24}}}}let m=Math.max(l,r===0?32:24);if($n(f==i.length-m),s==="OCTAHEDRAL"){$n(e===4||e===8);let v=new(e===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,t*4),p=e===4?127:32767;for(let g=0;g<t*4;g+=4){let _=v[g+0],w=v[g+1],b=v[g+2];_/=b,w/=b;let A=1-Math.abs(_)-Math.abs(w),M=Math.max(-A,0);_-=_>=0?M:-M,w-=w>=0?M:-M;let x=p/Math.sqrt(_*_+w*w+A*A);v[g+0]=Math.round(_*x),v[g+1]=Math.round(w*x),v[g+2]=Math.round(A*x)}}else if(s==="QUATERNION"){$n(e===8);let v=new Int16Array(n.buffer,n.byteOffset,t*4);for(let p=0;p<t*4;p+=4){let g=v[p+3],_=g&3,w=Math.SQRT1_2/(g|3),b=v[p+0]*w,A=v[p+1]*w,M=v[p+2]*w,x=Math.sqrt(Math.max(0,1-b*b-A*A-M*M));v[p+(_+1)%4]=Math.round(b*32767),v[p+(_+2)%4]=Math.round(A*32767),v[p+(_+3)%4]=Math.round(M*32767),v[p+(_+0)%4]=Math.round(x*32767)}}else if(s==="EXPONENTIAL"){$n((e&3)===0);let v=new Uint32Array(1),p=new Float32Array(v.buffer),g=new Int32Array(n.buffer,n.byteOffset,t*(e/4)),_=new Float32Array(n.buffer,n.byteOffset,t*(e/4));for(let w=0;w<t*(e/4);w++){let b=g[w],A=b>>24,M=b<<8>>8;v[0]=A+127<<23,_[w]=p[0]*M}}else if(s==="COLOR"){$n(e===4||e===8);let v=(1<<e*2)-1,p=new(e===4?Uint8Array:Uint16Array)(n.buffer,n.byteOffset,t*4),g=new(e===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,t*4);for(let _=0;_<t*4;_+=4){let w=p[_+0],b=g[_+1],A=g[_+2],M=p[_+3],S=(1<<31-Math.clz32(M)+1)-1,C=w+b-A,R=w+A,D=w-b-A,N=M&S>>1;N=N<<1|N&1;let L=v/S;p[_+0]=Math.round(C*L),p[_+1]=Math.round(R*L),p[_+2]=Math.round(D*L),p[_+3]=Math.round(N*L)}}};function Xs(n,t){return n[n.offset-1-t&n.length-1]}function Qe(n,t){let e=n.offset;n[e]=t,n.offset=e+1&n.length-1}kn.decodeIndexBuffer=(n,t,e,i)=>{$n(i[0]===225),$n(t%3===0),$n(e===2||e===4);let s;e===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=t/3,o=1,a=o+r,l=i.length-16;function c(){let p=0;for(let g=0;;g+=7){let _=i[a++];if(p|=(_&127)<<g,_<128)return p}}let h=0,u=0,f=new Uint32Array(32),d=new Uint32Array(16);f.offset=0,d.offset=0;function m(p){return u+=sc(p)}let v=0;for(let p=0;p<r;p++){let g=i[o++],_=g>>>4,w=g&15;if(_<15){let b=Xs(f,(_<<1)+0),A=Xs(f,(_<<1)+1),M=-1;if(w===0)M=h++,Qe(d,M);else if(w<13)M=Xs(d,w);else if(w===13)M=--u,Qe(d,M);else if(w===14)M=++u,Qe(d,M);else if(w===15){let x=c();M=m(x),Qe(d,M)}Qe(f,A),Qe(f,M),Qe(f,M),Qe(f,b),s[v++]=b,s[v++]=A,s[v++]=M}else{let b=-1,A=-1,M=-1;if(w<14){let x=i[l+w],S=x>>>4,C=x&15;b=h++,S===0?A=h++:A=Xs(d,S-1),C===0?M=h++:M=Xs(d,C-1),Qe(d,b),S===0&&Qe(d,A),C===0&&Qe(d,M)}else{let x=i[a++];x===0&&(h=0);let S=x>>>4,C=x&15;w===14?b=h++:b=m(c()),S===0?A=h++:S===15?A=m(c()):A=Xs(d,S-1),C===0?M=h++:C===15?M=m(c()):M=Xs(d,C-1),Qe(d,b),(S===0||S===15)&&Qe(d,A),(C===0||C===15)&&Qe(d,M)}Qe(f,b),Qe(f,A),Qe(f,A),Qe(f,M),Qe(f,M),Qe(f,b),s[v++]=b,s[v++]=A,s[v++]=M}}};kn.decodeIndexSequence=(n,t,e,i)=>{$n(i[0]===209),$n(e===2||e===4);let s;e===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=1;function o(){let l=0;for(let c=0;;c+=7){let h=i[r++];if(l|=(h&127)<<c,h<128)return l}}let a=new Uint32Array(2);for(let l=0;l<t;l++){let c=o(),h=c&1,u=sc(c>>>1);s[l]=a[h]+=u}};kn.decodeGltfBuffer=(n,t,e,i,s,r)=>{let o={ATTRIBUTES:kn.decodeVertexBuffer,TRIANGLES:kn.decodeIndexBuffer,INDICES:kn.decodeIndexSequence};$n(o[s]!==void 0),o[s](n,t,e,i,r)};kn.decodeGltfBufferAsync=(n,t,e,i,s)=>{let r=new Uint8Array(n*t);return kn.decodeGltfBuffer(r,n,t,e,i,s),Promise.resolve(r)};var Kn=Uint8Array,Vr=Uint16Array,$y=Int32Array,pp=new Kn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),mp=new Kn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ky=new Kn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),gp=function(n,t){for(var e=new Vr(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new $y(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},xp=gp(pp,2),vp=xp.b,Qy=xp.r;vp[28]=258,Qy[258]=28;var _p=gp(mp,0),jy=_p.b,HA=_p.r,du=new Vr(32768);for(Pe=0;Pe<32768;++Pe)rs=(Pe&43690)>>1|(Pe&21845)<<1,rs=(rs&52428)>>2|(rs&13107)<<2,rs=(rs&61680)>>4|(rs&3855)<<4,du[Pe]=((rs&65280)>>8|(rs&255)<<8)>>1;var rs,Pe,Ho=(function(n,t,e){for(var i=n.length,s=0,r=new Vr(t);s<i;++s)n[s]&&++r[n[s]-1];var o=new Vr(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new Vr(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=t-n[s],u=o[n[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[du[u]>>l]=c}else for(a=new Vr(i),s=0;s<i;++s)n[s]&&(a[s]=du[o[n[s]-1]++]>>15-n[s]);return a}),Go=new Kn(288);for(Pe=0;Pe<144;++Pe)Go[Pe]=8;var Pe;for(Pe=144;Pe<256;++Pe)Go[Pe]=9;var Pe;for(Pe=256;Pe<280;++Pe)Go[Pe]=7;var Pe;for(Pe=280;Pe<288;++Pe)Go[Pe]=8;var Pe,yp=new Kn(32);for(Pe=0;Pe<32;++Pe)yp[Pe]=5;var Pe;var t1=Ho(Go,9,1);var e1=Ho(yp,5,1),uu=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},Ai=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},fu=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},n1=function(n){return(n+7)/8|0},i1=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new Kn(n.subarray(t,e))};var s1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Ti=function(n,t,e){var i=new Error(t||s1[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Ti),!e)throw i;return i},r1=function(n,t,e,i){var s=n.length,r=i?i.length:0,o=s*8,a=!e,l=t.i,c=a||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,m=t.d,v=t.m,p=t.n;if(!s||h&&!d)return a?new Kn(0):e.subarray(0,t.b||0);a&&(e=new Kn(s*3));var g=function(Lt){var te=e.length;if(Lt>te){var ce=new Kn(Math.max(te*2,Lt));ce.set(e),e=ce}};do{if(!d){h=Ai(n,u,1);var _=Ai(n,u+1,3);if(u+=3,_)if(_==1)d=t1,m=e1,v=9,p=5;else if(_==2){var M=Ai(n,u,31)+257,x=Ai(n,u+10,15)+4,S=M+Ai(n,u+5,31)+1;u+=14;for(var C=new Kn(S),R=new Kn(19),D=0;D<x;++D)R[Ky[D]]=Ai(n,u+D*3,7);u+=x*3;for(var N=uu(R),L=(1<<N)-1,B=Ho(R,N,1),D=0;D<S;){var U=B[Ai(n,u,L)];u+=U&15;var w=U>>4;if(w<16)C[D++]=w;else{var I=0,z=0;for(w==16?(z=3+Ai(n,u,3),u+=2,I=C[D-1]):w==17?(z=3+Ai(n,u,7),u+=3):w==18&&(z=11+Ai(n,u,127),u+=7);z--;)C[D++]=I}}var J=C.subarray(0,M),k=C.subarray(M);v=uu(J),p=uu(k),d=Ho(J,v,1),m=Ho(k,p,1)}else Ti(1);else{var w=n1(u)+4,b=n[w-4]|n[w-3]<<8,A=w+b;if(A>s){l&&Ti(0);break}c&&g(f+b),e.set(n.subarray(w,Math.min(A,w+e.length-f)),f),t.b=f+=b,t.p=u=A*8,t.f=h;continue}if(u>o){l&&Ti(0);break}}c&&g(f+131072);for(var K=(1<<v)-1,rt=(1<<p)-1,ct=u;;ct=u){var I=d[fu(n,u)&K],wt=I>>4;if(u+=I&15,u>o){l&&Ti(0);break}if(I||Ti(2),wt<256)e[f++]=wt;else if(wt==256){ct=u,d=null;break}else{var Z=wt-254;if(wt>264){var D=wt-257,at=pp[D];Z=Ai(n,u,(1<<at)-1)+vp[D],u+=at}var ut=m[fu(n,u)&rt],It=ut>>4;ut||Ti(3),u+=ut&15;var k=jy[It];if(It>3){var at=mp[It];k+=fu(n,u)&(1<<at)-1,u+=at}if(u>o){l&&Ti(0);break}c&&g(f+131072);var tt=f+Z;if(f<k){var mt=r-k,Zt=Math.min(k,tt);for(mt+f<0&&Ti(3);f<Zt;++f)e[f]=i[mt+f]}for(;f<tt;++f)e[f]=e[f-k]}}t.l=d,t.p=ct,t.b=f,t.f=h,d&&(h=1,t.m=v,t.d=m,t.n=p)}while(!h&&(c||f<e.length));return f!=e.length&&a?i1(e,0,f):e.subarray(0,f)};var o1=new Kn(0);var a1=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Ti(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},l1=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0};function Mp(n,t){var e=a1(n),i=n.length-e-8,s=l1(n);return(i<0||s>i*1032)&&Ti(6,"invalid gzip data"),r1(n.subarray(e,-8),{i:2},t&&t.out||new Kn(s),t&&t.dictionary)}var c1=typeof TextDecoder<"u"&&new TextDecoder,h1=0;try{c1.decode(o1,{stream:!0}),h1=1}catch{}var pu=Math.PI*2,Wo=Math.fround,u1=Wo(.08),f1=Wo(.01),wp=(n,t,e)=>n<t?t:n>e?e:n,Ap=(n,t)=>(n%t+t)%t,Sp=n=>{let t=Math.floor(n),e=n-t;return e<.5?t:e>.5||t%2?t+1:t},rc=class{constructor(t){this.r=t}R(t,e){let i=this.r,s=wp((t-.08)/.01,0,76-1.001),r=Ap(e,pu)/pu*48,o=s|0,a=r|0,l=s-o,c=r-a,h=(a+1)%48;a%=48;let u=o*48,f=i[u+a]+(i[u+h]-i[u+a])*c,d=i[u+48+a]+(i[u+48+h]-i[u+48+a])*c;return f+(d-f)*l}},bp=n=>n>=0&&n<=3;function mu(n,t,e,i=new Float32Array(3648),s=!1){let r=(o,a,l)=>{let c=Sp(Wo(Wo(Wo(a)-u1)/f1));if(c<0||c>=76)return;let h=c*48+Ap(Sp(Math.atan2(o,l)/pu*48),48),u=Math.sqrt(o*o+l*l);u>i[h]&&(i[h]=u)};for(let o=0;o<e.length;o++)bp(e[o])&&r(n[o*3],n[o*3+1],n[o*3+2]);for(let o=0;o<t.length;o+=3)for(let a=0;a<3;a++){let l=t[o+(3-a)%3],c=t[o+2-a];if(s&&l>c)continue;let h=n[l*3],u=n[l*3+1],f=n[l*3+2],d=n[c*3]-h,m=n[c*3+1]-u,v=n[c*3+2]-f,p=Math.min(12,Math.sqrt(d*d+m*m+v*v)/(.01*.7)|0);for(let g=1;g<=p;g++)if(bp(e[g*2<=p?l:c])){let _=g/(p+1);r(h+d*_,u+m*_,f+v*_)}}return i}var Tp=n=>{let t=new Float32Array(3648);for(let e of n)if(e)for(let i=0;i<t.length;i++)e[i]>t[i]&&(t[i]=e[i]);return t};function oc(n,t,e){let i=[],s=r=>[n[r*3],n[r*3+1],n[r*3+2]];for(let r=0;r<n.length/3;r++)(!e||e(r))&&i.push(s(r));for(let r=0;r<t.length;r+=3)for(let o=0;o<3;o++){let a=t[r+o],l=t[r+(o+1)%3];if(e&&!(e(a)&&e(l)))continue;let c=s(a),h=s(l),u=Math.min(12,Math.hypot(c[0]-h[0],c[1]-h[1],c[2]-h[2])/(.01*.7)|0);for(let f=1;f<=u;f++){let d=f/(u+1);i.push([c[0]+(h[0]-c[0])*d,c[1]+(h[1]-c[1])*d,c[2]+(h[2]-c[2])*d])}}return i}function Ep(n,t=.2){for(let i=0;i<76;i++){let s=i*48,r=-1;for(let o=0;o<48;o++)if(n[s+o]>0){r=o;break}if(!(r<0))for(let o=1;o<=48;o++){let a=(r+o)%48;if(n[s+a]>0)continue;let l=a,c=a,h=0,u=0;for(;n[s+l]<=0;)l=(l+48-1)%48,h++;for(;n[s+c]<=0;)c=(c+1)%48,u++;n[s+a]=n[s+l]+(n[s+c]-n[s+l])*h/(h+u)}}for(let i=0;i<48;i++)for(let s=0;s<76;s++){if(n[s*48+i]>0)continue;let r=s-1,o=s+1;for(;r>=0&&n[r*48+i]<=0;)r--;for(;o<76&&n[o*48+i]<=0;)o++;n[s*48+i]=r<0?o<76?n[o*48+i]:t:o>=76?n[r*48+i]:n[r*48+i]+(n[o*48+i]-n[r*48+i])*(s-r)/(o-r)}let e=n.slice();for(let i=0;i<76;i++)for(let s=0;s<48;s++){let r=0;for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++)r+=e[wp(i+o,0,75)*48+(s+a+48)%48];n[i*48+s]=Math.max(e[i*48+s],r/9)}return n}var Rp=(n,t)=>{let e=[];for(let i=0;i<n.length;i+=3)t.has(n[i])&&t.has(n[i+1])&&t.has(n[i+2])||e.push(n[i],n[i+1],n[i+2]);return e};var gu=Math.PI*2,{sqrt:xu,atan2:Cp,min:Es,max:En,abs:vu,floor:Yo,ceil:Zo,sin:d1,cos:p1,hypot:Dp}=Math,Hr=(n,t,e)=>n<t?t:n>e?e:n,Zs=n=>{let t=Yo(n),e=n-t;return e<.5?t:e>.5||t%2?t+1:t},Up=(n,t,e)=>(e=Hr((e-n)/(t-n),0,1),e*e*(3-2*e)),Gi={Body:1,Armour:2,Coat:3,Belt:4,Neck:5,Outer:6,Hand:7,Sleeve:8,Off:9},{Body:m1,Armour:Fp,Coat:Su,Belt:ac,Neck:bu,Outer:Ei,Hand:wu,Sleeve:qA}=Gi,_u=n=>{let t=Dp(...n)||1;return n.map(e=>e/t)},g1=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]];function qo(n,t,e,i,s){let r=_u(t),o=_u([-r[0]*r[2],-r[1]*r[2],1-r[2]*r[2]]),a=g1(o,r).map(c=>-c),l=Zo(e*Math.PI/2/.01-1e-6);return{O:n,D:r,X:a,Z:o,head:e,NA:s,Top:l,NS:l+Zo(i/.01-1e-6)+1}}var os=[qo([0,.55,0],[0,-1,0],.16,.53,72),qo([-.165,.64,.018],[-.353,-.934,.057],.07,.44,32),qo([.165,.64,.018],[.353,-.934,.057],.07,.44,32),qo([-.11,.22,.01],[0,-1,0],.08,.22,32),qo([.11,.22,.01],[0,-1,0],.08,.22,32)],Pp=25,x1=6,Rs=(n,t)=>(t%n.NA+n.NA)%n.NA;function Xo(n,t,e,i,s,r){let o=t-n.O[0],a=e-n.O[1],l=i-n.O[2],c=o*n.D[0]+a*n.D[1]+l*n.D[2],h=o*n.X[0]+a*n.X[1]+l*n.X[2],u=o*n.Z[0]+a*n.Z[1]+l*n.Z[2],f=xu(h*h+u*u);c>=0?(s[r]=n.Top+c/.01,s[r+2]=f):(s[r]=n.Top-n.head*Cp(-c,f)/.01,s[r+2]=xu(o*o+a*a+l*l)),s[r+1]=Cp(h,u)/gu*n.NA}function Ip(n,t,e,i,s){let r=t-n.O[0],o=e-n.O[1],a=i-n.O[2],l=r*n.D[0]+o*n.D[1]+a*n.D[2];l>0&&(r-=n.D[0]*l,o-=n.D[1]*l,a-=n.D[2]*l);let c=xu(r*r+o*o+a*a);c<1e-5?(s[0]=n.Z[0],s[1]=n.Z[1],s[2]=n.Z[2]):(s[0]=r/c,s[1]=o/c,s[2]=a/c)}var v1=0,Jo=n=>({id:++v1,s:n,maps:new Map}),yu=class{constructor(t){this.t=t.map(e=>e.elements)}pose(t){if(!t.bi)return t.P;let e=t.P.length/3,i=t.P.slice();for(let s=0;s<e;s++){let r=0,o=0,a=0,l=0,c=t.P[s*3],h=t.P[s*3+1],u=t.P[s*3+2];for(let f=s*4;f<s*4+4;f++){let d=t.bi[f];if(d<5||d>8||!t.bw[f])continue;let m=t.bw[f]/255,v=this.t[d-5];o+=(v[0]*c+v[4]*h+v[8]*u+v[12])*m,a+=(v[1]*c+v[5]*h+v[9]*u+v[13])*m,l+=(v[2]*c+v[6]*h+v[10]*u+v[14])*m,r+=m}r>0&&(i[s*3]=o+c*(1-r),i[s*3+1]=a+h*(1-r),i[s*3+2]=l+u*(1-r))}return i}},Mu=(n,t,e)=>e-t>n.NA*.5?e-n.NA:t-e>n.NA*.5?e+n.NA:e;function Op(n,t,e,i,s,r){let o=t[e],a=t[e+1],l=t[e+2],c=t[i],h=Mu(n,a,t[i+1]),u=t[i+2],f=t[s],d=Mu(n,a,t[s+1]),m=t[s+2],v=Es(a,h,d),p=En(a,h,d);if(p-v>n.NA*.5)return;let g=En(0,Zo(Es(o,c,f))),_=Es(n.NS-1,Yo(En(o,c,f)));if(_<g)return;let w=Zo(v),b=Yo(p);if(b<w)return;let A=(c-o)*(d-a)-(f-o)*(h-a);if(!(vu(A)<1e-6))for(let M=g;M<=_;M++)for(let x=w;x<=b;x++){let S=((M-o)*(d-a)-(f-o)*(x-a))/A,C=((c-o)*(x-a)-(M-o)*(h-a))/A,R=1-S-C;R>=-.001&&S>=-.001&&C>=-.001&&r(M*n.NA+Rs(n,x),l*R+u*S+m*C)}}function Bp(n,t,e,i){let s=t|e<<4,r=i?(n.hm?.h===i?n.hm:n.hm={h:i,m:new Map}).m:n.maps,o=r.get(s);if(o)return o;let a=os[t],l=a.NA;o=new Float32Array(a.NS*l),r.set(s,o);let c=(h,u)=>{u>o[h]&&(o[h]=u)};for(let h of n.s){if(!h.R)continue;let u=h.R.length,f=new Float32Array(u*3),d=i?(n.hm.p??=new Map).get(h)??(()=>{let g=i.pose(h);return n.hm.p.set(h,g),g})():h.P,m=h.R,v=h.ix;for(let g=0;g<u;g++)e>>m[g]&1&&Xo(a,d[g*3],d[g*3+1],d[g*3+2],f,g*3);let p=(g,_)=>{let w=f[g+1],b=Mu(a,w,f[_+1]),A=f[_]-f[g],M=b-w,x=f[_+2]-f[g+2],S=Zo(En(vu(A),vu(M)));if(!(S>l/2))for(let C=0;C<=S;C++){let R=S?C/S:0,D=Zs(f[g]+A*R);D<0||D>=a.NS||c(D*l+Rs(a,Zs(w+M*R)),f[g+2]+x*R)}};for(let g=0;g<v.length;g+=3){let _=v[g],w=v[g+1],b=v[g+2];e>>m[_]&e>>m[w]&e>>m[b]&1&&(Op(a,f,_*3,w*3,b*3,c),p(_*3,w*3),p(w*3,b*3),p(b*3,_*3))}}return o}function lc(n,t,e,i){let s=null;for(let r of e){let o=Bp(r,n,t,i);if(o.some(a=>a>0)){if(!s){s=o.slice();continue}for(let a=0;a<o.length;a++)o[a]>s[a]&&(s[a]=o[a])}}return s}function Ys(n,t,e,i,s){e=Hr(e,0,n.NS-1.001);let r=e|0,o=Yo(i),a=e-r,l=i-o,c=0,h=0;for(let u=0;u<2;u++)for(let f=0;f<2;f++){let d=t[(r+u)*n.NA+Rs(n,o+f)],m=(u?a:1-a)*(f?l:1-l);s&&d<=0||(c+=d*m,h+=m)}return h<.05?0:s?c/h:c}var _1={[ac]:-.004,[bu]:.001,[Ei]:.011,[wu]:.003},Lp=n=>.007*Up(.22,.32,n);function y1(n,t,e){let i=n.geo,s=n.layer,r=s===Ei,o=s===ac||s===bu,a=_1[s]??.004,l=r?.14:.075;r||(e=null);let c=0;for(let v of i.s)if(v.R)for(let p of v.R)c|=1<<p;let h=i.s.map(v=>v.R&&e?e.pose(v):v.P),u=[],f=[0,0,0],d=[0,0,0],m=!1;for(let v=0;v<os.length;v++){if(!(c>>v&1))continue;let p=os[v],g=p.NA,_=lc(v,v?1<<v:r?Pp|x1:Pp,t,e)??new Float32Array(p.NS*g),w=v===1||v===2?u[0]:null,b=new Float32Array(p.NS*g),A=v===0&&!o,M=!1;i.s.forEach((x,S)=>{if(!x.R)return;let C=h[S],R=x.N,D=x.R,N=x.ix,L=D.length,B=new Float32Array(L*3),U=new Float32Array(L),I=new Uint8Array(L);for(let k=0;k<L;k++){if(D[k]!==v)continue;let K=C[k*3],rt=C[k*3+1],ct=C[k*3+2];Xo(p,K,rt,ct,B,k*3);let wt=(B[k*3]-p.Top)*.01;if(w&&wt<.08&&(Xo(os[0],K,rt,ct,d,0),U[k]=Ys(os[0],w,d[0],d[1],!1)*(1-Up(.02,.08,wt))),!o&&(Ip(p,K,rt,ct,f),R[k*3]*f[0]+R[k*3+1]*f[1]+R[k*3+2]*f[2]<.2))continue;I[k]=1;let Z=Ys(p,_,B[k*3],B[k*3+1],!0);Z>0&&(U[k]=En(U[k],Z+a+(A?Lp(wt):0)-B[k*3+2]))}let z=0,J=(k,K)=>{_[k]>0&&(z=En(z,_[k]+a+(A?Lp(((k/g|0)-p.Top)*.01):0)-K))};for(let k=0;k<N.length;k+=3){let K=N[k],rt=N[k+1],ct=N[k+2];D[K]!==v||D[rt]!==v||D[ct]!==v||!(I[K]||I[rt]||I[ct])||(z=0,Op(p,B,K*3,rt*3,ct*3,J),z>U[K]&&(U[K]=z),z>U[rt]&&(U[rt]=z),z>U[ct]&&(U[ct]=z))}for(let k=0;k<L;k++){if(U[k]<=5e-4)continue;let K=Es(U[k],l),rt=Hr(Math.trunc(B[k*3]),0,p.NS-2),ct=Yo(B[k*3+1]);M=!0;for(let wt=0;wt<2;wt++)for(let Z=0;Z<2;Z++){let at=(rt+wt)*g+Rs(p,ct+Z);K>b[at]&&(b[at]=K)}}}),M&&(s===ac?M1(p,b,Bp(i,v,1<<v)):zp(p,b,s===Su||s===Ei),u[v]=b,m=!0)}return m?Jo(i.s.map((v,p)=>{if(!v.R)return v;let g=v.P.slice(),_=v.N.slice(),w=h[p],b=[0,0,0];for(let A=0;A<v.R.length;A++){let M=u[v.R[A]];if(!M)continue;let x=os[v.R[A]],S=w[A*3],C=w[A*3+1],R=w[A*3+2];Xo(x,S,C,R,b,0);let D=b[0],N=b[1],L=Ys(x,M,D,N,!1),B=(Ys(x,M,D+1,N,!1)-Ys(x,M,D-1,N,!1))/(2*.01),U=(Ys(x,M,D,N+1,!1)-Ys(x,M,D,N-1,!1))/(2*gu/x.NA*En(b[2],.03));if(Ip(x,S,C,R,f),L>0)for(let I=0;I<3;I++)g[A*3+I]+=f[I]*L;if(B||U){let I=x.D[0]*f[0]+x.D[1]*f[1]+x.D[2]*f[2],z=_u([x.D[0]-f[0]*I,x.D[1]-f[1]*I,x.D[2]-f[2]*I]),J=N/x.NA*gu,k=p1(J),K=d1(J),rt=_[A*3]*f[0]+_[A*3+1]*f[1]+_[A*3+2]*f[2],ct=[0,1,2].map(Z=>_[A*3+Z]-(z[Z]*B+(x.X[Z]*k-x.Z[Z]*K)*U)*rt),wt=Dp(...ct)||1;for(let Z=0;Z<3;Z++)_[A*3+Z]=ct[Z]/wt}}return{...v,P:g,N:_}})):i}function zp(n,t,e){let{NS:i,NA:s}=n,r=2;if(e)for(let a=s;a<t.length;a++)t[a]=En(t[a],t[a-s]*.985);kp(n,t,2);let o=new Float32Array(t.length);for(let a=0;a<i;a++)for(let l=0;l<s;l++){let c=0;for(let h=-r;h<=r;h++)c=En(c,t[Hr(a+h,0,i-1)*s+l]);o[a*s+l]=c}for(let a=0;a<i;a++)for(let l=0;l<s;l++){let c=0;for(let h=-r;h<=r;h++)c+=o[Hr(a+h,0,i-1)*s+l];t[a*s+l]=c/(r*2+1)}}function kp(n,t,e){let i=n.NA,s=new Float32Array(i);for(let r=0;r<n.NS;r++){let o=r*i;for(let a=0;a<i;a++){let l=0;for(let c=-e;c<=e;c++)l=En(l,t[o+Rs(n,a+c)]);s[a]=l}for(let a=0;a<i;a++){let l=0;for(let c=-e;c<=e;c++)l+=s[Rs(n,a+c)];t[o+a]=l/(e*2+1)}}}function M1(n,t,e){let{NS:i,NA:s}=n,r=i,o=-1;for(let a=0;a<i;a++){let l=0;for(let c=0;c<s;c++)e[a*s+c]>0&&l++;l>s*.6&&(r=Es(r,a),o=a)}if(o<0){zp(n,t,!1);return}r=En(0,r-1),o=Es(i-1,o+1);for(let a=0;a<s;a++){let l=0;for(let c=r;c<=o;c++)l=En(l,t[c*s+a]);for(let c=0;c<=o;c++)t[c*s+a]=l}kp(n,t,3);for(let a=o+1;a<i;a++)for(let l=0;l<s;l++)t[a*s+l]=En(t[a*s+l],t[(a-1)*s+l]-.003);for(let a=i-2;a>o;a--)for(let l=0;l<s;l++)t[a*s+l]=En(t[a*s+l],t[(a+1)*s+l]-.006)}var cc=n=>n.layer===Ei?100:n.rank;function S1(n,t){let e=n.geo;if(n.layer===ac||n.layer===bu||n.layer===Ei)return e;let i=t.filter(u=>(u.layer===Fp||u.layer===Su||u.layer===wu||u.layer===Ei)&&cc(u)>cc(n));if(!i.length)return e;let s=i.filter(u=>u.layer!==Ei).map(u=>u.geo),r=i.filter(u=>u.layer===Ei).map(u=>u.geo),o=os.map((u,f)=>{let d=null,m=lc(f,1<<f,s);m&&(d=Np(u,m,9));let v=f===0&&lc(0,1,r);if(v){let p=Np(u,v,.05);if(d)for(let g=0;g<p.length;g++)d[g]=En(d[g],p[g]);else d=p}return d}),a=!1,l=[0,0,0],c=e.s.map(u=>{if(!u.R)return u;let f=u.R.length,d=new Uint8Array(f),m=!1;for(let g=0;g<f;g++){let _=o[u.R[g]];if(!_)continue;let w=os[u.R[g]];Xo(w,u.P[g*3],u.P[g*3+1],u.P[g*3+2],l,0),_[Hr(Zs(l[0]),0,w.NS-1)*w.NA+Rs(w,Zs(l[1]))]>l[2]+.001&&(d[g]=m=1)}if(!m)return u;let v=[],p=u.ix;for(let g=0;g<p.length;g+=3)d[p[g]]&&d[p[g+1]]&&d[p[g+2]]||v.push(p[g],p[g+1],p[g+2]);return v.length>p.length*.9?u:(a=!0,{...u,ix:Uint32Array.from(v)})});if(!a)return e;let h=Jo(c);return h.maps=e.maps,h}function Np(n,t,e){let s=n.NA>40?2:3,r=new Float32Array(t.length),o=Es(n.NS-1,Zs(n.Top+e/.01));for(let a=3;a<n.NS-3&&a<=o;a++)for(let l=0;l<n.NA;l++){let c=1e9;for(let h=-3;h<=3&&c>0;h++)for(let u=-s;u<=s;u++)c=Es(c,t[(a+h)*n.NA+Rs(n,l+u)]);c>0&&(r[a*n.NA+l]=t[a*n.NA+l])}return r}function Vp(n){let t=[];for(let e of n){let i=e.pos.length/3,s=new Uint8Array(i),r=[];for(let o=0;o<i;o++){let a=0,l=0;for(let c=o*4;c<o*4+4;c++){let h=e.bi[c];h===5||h===6?a+=e.bw[c]:(h===7||h===8)&&(l+=e.bw[c])}s[o]=a>127.5?1:l>127.5?2:0}for(let o=0;o<e.idx.length;o+=3){let a=s[e.idx[o]];a&&s[e.idx[o+1]]===a&&s[e.idx[o+2]]===a&&r.push(e.idx[o],e.idx[o+1],e.idx[o+2])}r.length&&t.push({P:e.pos,N:e.nor,ix:r,bi:e.bi,bw:e.bw,R:s})}return Jo(t)}function Hp(n,t,e){let i=n.map((o,a)=>[o,a]).sort((o,a)=>cc(o[0])-cc(a[0])||o[1]-a[1]).map(o=>o[0]);if(!i.length||i.length===1&&i[0].layer!==Ei)return;let s=null,r=[];for(let o of i)!s&&o.layer===Ei&&(s=new yu(t()),r.unshift(e)),r.length&&(o.geo=y1(o,r,s)),r.push(o.geo);for(let o=0;o<i.length-1;o++)i[o].geo=S1(i[o],i.slice(o+1))}var Gp=n=>n.some(t=>t.layer===Ei&&t.geo.s.some(e=>{for(let i=1;i<e.P.length;i+=3)if(e.P[i]<.47)return!0;return!1})),Wp=n=>[1,2].map(t=>{let e=os[t],i=lc(t,1<<t,n.filter(r=>r.layer===m1||r.layer===Fp||r.layer===Su||r.layer===wu).map(r=>r.geo));if(!i)return 0;let s=0;for(let r=Zs(e.Top+19);r<=Zs(e.Top+36);r++){let o=0,a=0;for(let l=0;l<e.NA;l++)i[r*e.NA+l]>0&&(o+=i[r*e.NA+l],a++);a>e.NA/2&&(s=En(s,o/a))}return s});var je=Math.fround,Wr=je(.02),qp=je(-.36),Au=je(-.46),Tu=-9,Gr=37,Eu=44,$o=.55,A1=[0,.27,0],{PI:T1,sin:Xp,cos:Yp,sqrt:E1}=Math,Ru=n=>{let t=Math.floor(n),e=n-t;return e<.5?t:e>.5||t%2?t+1:t},hc=(n,t)=>Ru(je(je(je(n)-t)/Wr)),uc=class{constructor(t,e){this.d=new Float32Array(Gr*Eu).fill(Tu);for(let i=Au;i<.08+.01*75-$o;i=je(i+Wr))for(let s=je(-1.4);s<=je(1.4);s=je(s+je(.03))){let r=e>0?s:T1-s,o=t.R(i+$o,r);this.put(Xp(r)*o,i,Yp(r)*o*e)}}put(t,e,i){let s=hc(t,qp),r=hc(e,Au);s>=0&&s<Gr&&r>=0&&r<Eu&&i>this.d[r*Gr+s]&&(this.d[r*Gr+s]=i)}ball(t,e){for(let i=-e;i<=e;i+=Wr)for(let s=-e;s<=e;s+=Wr){let r=e*e-i*i-s*s;r>0&&this.put(t[0]+i,t[1]+s,t[2]+E1(r))}}at(t,e){let i=hc(t,qp),s=hc(e,Au);return i>=0&&i<Gr&&s>=0&&s<Eu?this.d[s*Gr+i]:Tu}fit(t,e,i,s){let r=[0,0],o=1e9;for(let a=je(-s);a<=s+.001;a=je(a+je(.02))){let l=Yp(a),c=Xp(a),h=-1e9,u=0,f=0;for(let d of t){let m=d[1]-e,v=this.at(d[0],e+m*l+d[2]*c);if(v<=Tu)continue;let p=v+i-(d[2]*l-m*c);p>h&&(h=p),u+=p,f++}f&&h-u/f<o&&(o=h-u/f,r=[a,h])}return r}},Zp=n=>{let t=new Map;for(let e of n){let i=Ru(je(e[0]/Wr))*1e3+Ru(je(e[1]/Wr)),s=t.get(i);(!s||e[2]<s[2])&&t.set(i,e)}return[...t.values()]},Jp=n=>{let t=[];for(let e of n)t.push(...oc(e.rest,e.idx));return t};function $p(n,t,e){let s=new uc(n,-1);s.ball(A1,.185);for(let a of e)s.put(a[0],a[1]-$o,-a[2]);let[r,o]=s.fit(Zp(t.map(a=>[-a[0],a[1]+-.02,a[2]])),-.02,.012,.5);return{lean:r,off:o,y:-.02}}function Kp(n,t,e){let o=-9;for(let d of t)o=Math.max(o,d[1]);let a=.5-Math.max(0,.5+o-.72),l=-9,c=1e9,h=0;for(let d of t){let m=Math.hypot(d[0],d[1]-(.5-a));m<.07?l=Math.max(l,-d[2]):m<c&&(c=m,h=-d[2])}let u=(l>-9?l:h)+.052+.012,f=Math.max(.27+u,new uc(n,1).fit(Zp([...t.map(d=>[je(d[0]+je(-.1)),je(d[1]+je(a-$o)),d[2]]),[-.1,.5-$o,-u-e]]),0,.012,0)[1]);return{paw:[-.1,.5,f-u],mid:[-.1,a,f]}}var li=0,$s=1,xn=2,Ks=3,Dn=4,Rn=5,qr=6,vn=7,Cs=8,Xr=9,Qp=10,jp=11,Yr=12,tm=13,em=14,dc=15,nm=7,_n=Math.PI,pc=_n*2,tn=_n/180,mc=[-1,0,1,2,3,2,5,2,7,0,9,10,0,12,13,0,15,16,17,18,19,20],qt=[[0,.26,0],[0,.4,0],[0,.55,0],[0,.7,0],[0,.82,.04],[-.19,.62,.02],[-.235,.49,.03],[.19,.62,.02],[.235,.49,.03],[-.11,.26,0],[-.11,.15,.03],[-.11,.045,0],[.11,.26,0],[.11,.15,.03],[.11,.045,0],[0,.2,-.17],[0,.185,-.28],[0,.17,-.39],[0,.155,-.5],[0,.14,-.61],[0,.13,-.72],[0,.12,-.83]].map(n=>new H(...n)),{sin:$A,cos:KA,max:QA,min:jA,abs:R1,sign:C1}=Math,_e=(n,t,e)=>n<t?t:n>e?e:n,Mt=(n,t,e)=>n+(t-n)*e,Oe=(n,t,e)=>R1(t-n)<=e?t:n+C1(t-n)*e,Pt=(n,t,e)=>(e=_e((e-n)/(t-n),0,1),e*e*(3-2*e)),P1=new Xn,vt=(n=0,t=0,e=0)=>new H(n,t,e),fn=vt(0,1,0),Ko=vt(0,0,1),xe=()=>new Gt,un=()=>new Re,dn=(n,t=0,e=0,i=new Re)=>i.setFromEuler(P1.set(n,t,e,"YXZ")),ci=n=>xe().makeRotationX(n),Zr=n=>xe().makeRotationY(n),gc=n=>xe().makeRotationZ(n),Qn=(n,t,e,i,s=1)=>xe().makeBasis(n.clone().multiplyScalar(s),t.clone().multiplyScalar(s),e.clone().multiplyScalar(s)).setPosition(i||vt()),hi=(n,t)=>un().setFromUnitVectors(n,t),xc=(n,t,e)=>{let i=n.clone().cross(t),s=i.length(),r=n.length(),o=t.length();return!r||!o||!s?n.clone().lerp(t,e):n.clone().applyAxisAngle(i.divideScalar(s),n.angleTo(t)*e).multiplyScalar(Mt(r,o,e)/r)},jn=n=>{let t=n.elements,e=vt(t[0],t[1],t[2]).normalize(),i=vt(t[4],t[5],t[6]).normalize(),s=vt(t[8],t[9],t[10]).normalize();return un().setFromRotationMatrix(xe().makeBasis(e,i,s))},Fe=n=>vt().setFromMatrixPosition(n),ln=(n,t)=>vt().setFromMatrixColumn(n,t),Ps=n=>xe().set(n[0],n[3],n[6],n[9]||0,n[1],n[4],n[7],n[10]||0,n[2],n[5],n[8],n[11]||0,0,0,0,1),Cu=(n,t,e)=>{let i=vt(),s=vt(),r=un(),o=un(),a=vt(),l=vt();return n.decompose(i,r,a),t.decompose(s,o,l),xe().compose(i.lerp(s,e),r.slerp(o,e),a.lerp(l,e))},Js=.025,vc=n=>n.sh??=(()=>{let t=n.hang,e=Ps(t.turn),i=t.lo.length,s=t.scale;return{...t,n:i,turn:e,m:e.clone().multiply(xe().makeScale(s,s,s)),U:r=>t.u0+(r+.5)*Js,top:t.u0,end:t.u0+i*Js,toU:r=>ln(e,2).z*r*s,toZ:r=>r/(ln(e,2).z*s)}})();var{sin:fi,cos:ti,max:Ri,min:Mc,abs:js,sqrt:rT,acos:Uu,asin:I1}=Math,L1=1.15,jo=.9,Pu=.15,_c=.7,N1=vt(0,-.1,.29),rm=.13,D1=.32,Fu=2.6,im=[-.77,-1.43,-.17,-1.65],U1=[-1.93,.8,-.47,0],Iu=vt(0,-1,0),Jr=1.45,er=n=>qt[n?Cs:qr].clone().sub(qt[n?vn:Rn]),as=(n,t)=>er(n).applyQuaternion(t.qf).multiplyScalar(t.f??1).add(t.el);function om(n,t){n.aimBlend<=0&&(n.aimOn!==n.aimKind&&(n.strPhase=-1,n.loose=9,n.bowOut=0,n.push=0),n.aimOn=n.aimKind),n.aimBlend=Oe(n.aimBlend,n.aimKind>0&&n.aimKind===n.aimOn?1:0,t*(n.aimKind===2||n.aimKind===4?8:6));let e=n.aimKind===1?n.aimDraw:0;e<n.drawWas-.1&&(n.loose=0),n.drawWas=e,n.loose+=t,n.pull=Pt(Pu,1,e),n.nocked=e>=Pu,n.push=e>0?Oe(n.push,n.pull,t*6):n.loose<.18?n.push:Oe(n.push,0,t*4)}var am=n=>n.aimOn===1?L1:n.aimOn===2?n.spanT<0?jo:Mt(jo,hm(n.spanT,0,0).RootY,um(n)):0,Ou=n=>{let t=n.aimTwist*Pt(0,1,n.aimBlend);return[vt(-fi(t),0,ti(t)),vt(ti(t),0,fi(t))]};function Lu(n,t,e,i){if(i>=1)return e;let s=as(n,t).lerp(as(n,e),i),r=t.qf.clone().normalize().slerp(e.qf,i),o=Mt(t.f??1,e.f??1,i);return{sh:t.sh.clone().lerp(e.sh,i),el:s.addScaledVector(er(n).applyQuaternion(r),-o),qa:t.qa.clone().normalize().slerp(e.qa,i),qf:r,f:o}}function tr(n,t,e,i,s){let r=t?vn:Rn,o=er(t),a=o.length();o.divideScalar(a);let l=qt[r].clone().sub(qt[xn]).applyMatrix4(n.g[xn]);s&&l.add(s);let c=e.clone().sub(l),h=Ri(c.length(),.01),u=c.divideScalar(h),f=h/.985,d=_e(f/(2*a),1,Jr),m=a*d,v=Ri(m,f-m),p=Ri(h,v-m+.01),g=Uu(_e((v*v+p*p-m*m)/(2*v*p),-1,1)),_=i.clone().addScaledVector(u,-i.dot(u));_.lengthSq()>1e-8?_.normalize():_.copy(Iu);let w=u.clone().multiplyScalar(ti(g)).addScaledVector(_,fi(g)),b=u.clone().multiplyScalar(p).addScaledVector(w,-v).normalize(),A=hi(o,w.clone().normalize()),M=A.clone().multiply(hi(o,b.applyQuaternion(A.clone().invert()).normalize()));return{sh:l,el:l.clone().addScaledVector(w,v),qa:A,qf:M,f:d}}function lm(n,t){if(n.aimBlend<=.001||![1,2,4].includes(n.aimOn))return;n.torso();let e=Pt(0,1,n.aimBlend),[i,s]=n.aimOn===1?O1(n,t):n.aimOn===2?z1(n,t):B1(n);n.aimOn===2?[i,s]=H1(n,i,s):n.spanW=0,[i,s].forEach((r,o)=>n.setArm(o,Lu(o,n.armAt[o],r,e)))}var F1=n=>n.cheekPts??=n.headPts().map(t=>[t[0]-qt[Dn].x,t[1]-qt[Dn].y,t[2]-qt[Dn].z]).filter(([t,e,i])=>t>.03&&e>-.25&&e<.45&&!(t>.08&&e<.02&&i>.19));function O1(n,t){let[e,i]=Ou(n),s=(_,w,b)=>i.clone().multiplyScalar(_).addScaledVector(fn,w).addScaledVector(e,b),[r,o]=n.bowSpan,a=n.bowRest,l=.41,c=-.04+o-.185*(1-n.push),h=_c-.045*(1-n.push),u=.18,f=vt();for(let _ of F1(n)){f.set(..._).applyMatrix4(n.g[Dn]);let w=f.dot(i),b=f.y-_c-a[1],A=f.dot(e),M=(A+.04)/(c+.04);w<u-.06||js(b)>l||(js(b)<.035&&A>-.1&&M<1&&(u=Ri(u,w+.012+a[0]*Ri(0,M))),js(A-Mt(-.04,c-.28,js(b)/l))<.04&&(u=Ri(u,w+.012)))}let d=(_,w,b)=>n.outward(s(_,w,b),.012).lengthSq()>0,m=_=>{let b=_c+a[1];for(let A=0;A<=6;A++){let M=A/6;if(d(_,b-.41*M,Mt(-.04,c-.28,M)))return!0}for(let A=0;A<=3;A++)if(d(_-a[0]*A/3,b,Mt(-.04-.04,c,A/3)))return!0;return!1};for(;u<.5&&m(u);)u+=.01;n.bowOut=n.bowOut<=0?u:Oe(n.bowOut,u,t*.3);let v=n.bowOut,p=n.aimDraw>0&&n.aimKind===1?1:n.loose<.18?2:0;p!==n.strPhase&&(n.strFrom=n.strPhase<0?vt(v,h,c-r):n.strHand.clone(),n.strPhase=p);let g=n.strFrom.clone();return n.strHand=p===1?g.lerp(vt(v,h,c-Mt(r,o,n.pull)),Pt(0,1,n.aimDraw/Pu)):p===2?g.lerp(vt(v+.035,_c+.015,-.13),Pt(0,1,n.loose/.05)):g.lerp(vt(v,h,c-r),Pt(0,1,(n.loose-.18)/.25)),[tr(n,0,s(v,h,c),s(.6,-1,0),s(.01,0,.015)),tr(n,1,s(n.strHand.x,n.strHand.y,n.strHand.z),s(1.1,.35,-1),i.clone().multiplyScalar(.02))]}function B1(n){let[t,e]=Ou(n),i=N1.clone().applyMatrix4(n.g[Dn]),s=t.clone().multiplyScalar(.02);return[tr(n,0,i.clone().addScaledVector(t,D1),e.clone().multiplyScalar(-.8).add(Iu),s),tr(n,1,i.clone().addScaledVector(t,rm),e.clone().multiplyScalar(.8).add(Iu),s)]}function z1(n,t){let[e]=Ou(n),i=n.gq[xn],s=(l,c)=>{let h=er(l),u=qt[l?vn:Rn].clone().sub(qt[xn]).applyMatrix4(n.g[xn]),f=i.clone().multiply(dn(c[0],c[1],c[2])),d=h.clone().applyQuaternion(f).add(u);return{sh:u,el:d,hand:h.applyQuaternion(f.multiply(dn(c[3]))).add(d)}},r=.1;if(n.gunSpan){let l=s(1,im).hand,c=n.gunSpan[0],h=u=>{for(let f=0;f<6;f++){let d=l.clone().addScaledVector(e,u+c*(f<3?1:.75));if(d.y+=.055-f%3*.05,d.dot(e)<.02&&n.outward(d,-.04).lengthSq()===0)return!0}return!1};for(;r<.22&&h(r);)r+=.01}n.gunFwd=n.gunFwd<=0?r:Oe(n.gunFwd,r,t*.3);let o=vt();n.eye&&o.copy(n.eye).multiplyScalar(.1*Pt(-.45,0,n.eye.dot(e)));let a=(l,c)=>{let{sh:h,el:u,hand:f}=s(l,c),d=u.clone().addScaledVector(h.clone().add(f),-.5);return d.y-=.02,tr(n,l,f.addScaledVector(e,n.gunFwd).add(o),d,l?e.clone().multiplyScalar(.045).sub(vt(h.x,0,h.z).multiplyScalar(.2)):e.clone().multiplyScalar(.03))};return[a(0,U1),a(1,im)]}var sm=.4615,cm=.24,Qs={Bow:[.18,.575,.33],Pitch:0,Spin:0,Lean:0,Chest:0,Neck:0,Head:0,HeadY:0,Drop:0,HipF:0,RootY:jo,FootL:[-.068,.045,.086],FootR:[.068,.045,-.086],YawL:jo,YawR:jo,PitchR:0,HandL:[-.03,-.04,.17],HandR:[0,-.04,-.07],Free:[.27,.36,.05],FreeW:0,PoleL:[-.6,-1,.3],PoleR:[.5,-1,-.4],Sh:.03},k1=(n,t,e)=>{let i={};for(let s in n)i[s]=Array.isArray(n[s])?n[s].map((r,o)=>Mt(r,t[s][o],e)):Mt(n[s],t[s],e);return i},V1=(n,t)=>{let i=Mt(.2844,.2517,n),s=Mt(.1796,.1241,n)-.0085;return Mt(.1711,-.004+(s- -.004)*Ri(0,(t-.017)/(i-.017)),n)};function yc(n,t,e,i){let s=n*n*(3-2*n),r=cm+i*.5,o=(t+6*e*n)*tn,a=V1(n,.056);return{...Qs,Bow:[.07,sm*ti(o),r+sm*fi(o)],Pitch:90+o/tn,Spin:180,RootY:0,HeadY:-.18,Lean:Mt(.46,.08,s),Chest:Mt(.12,0,s),Neck:Mt(-.1,.1,s),Head:Mt(.05,.2,s),Drop:Mt(.082+.018*e,.075*e,s),HipF:Mt(-.02-.012*e,-.03*e,s)-i*.5,FootR:[.07,.066,r-.085],YawR:0,FootL:[-.125,.045,-.015],YawL:-.25,HandL:[.056,.027,a],HandR:[-.056,.027,a],PoleL:[-1,.1,-.6],PoleR:[1,.1,-.6],Sh:.02}}var Qo=[0,.42,.56,.7,.92,1.02,1.62,1.72,1.92,2.08,2.22,2.44,Fu];function hm(n,t,e,i){let s={...Qs,HeadY:-.9},r=yc(0,21,t,e),o=yc(1,15,t,e),a={...yc(0,14,t,e),Lean:.1,Chest:0,Drop:0,Neck:.15,Head:.25,HipF:-e*.5,HandL:[.045,-.005,-.1],HandR:[-.045,-.005,-.1],FootR:[.1,.045,0]},l={...a,FootR:[.07,.115,.12],PitchR:-.15,Lean:.14},c={...a,FootR:r.FootR,Lean:.18,Drop:.02},h={...Qs,Bow:[.15,.5,.45+e*.6],Pitch:50,Spin:90,RootY:.45,HeadY:-.2,Lean:.08,FootR:[.1,.045,.03],FootL:[-.12,.045,-.01],YawR:.3,YawL:0,HandL:[-.02,-.035,.1],HandR:[0,-.035,-.09]},u={...Qs,HeadY:-.8},f={...u,Free:[.315,.37,-.07],FreeW:1,PoleR:[1,-.3,-.6]},d={...u,HeadY:-.95,Free:[Qs.Bow[0]+.005,Qs.Bow[1]+.045,Qs.Bow[2]+.12],FreeW:1,PoleR:[1,-.2,-.6]},m=[s,a,l,c,r,r,o,o,h,u,f,d,s],v=0;for(;v<Qo.length-2&&n>Qo[v+1];)v++;let p=_e((n-Qo[v])/(Qo[v+1]-Qo[v]),0,1),g=p*p*(3-2*p);return i&&(i.spanPull=v<5?0:v===5?g:1,i.spanHooked=n>=1.6,i.spanBolt=n<2.22?0:n<2.44?1:2),v===5?yc(g,21-6*g,t,e):k1(m[v],m[v+1],g)}var um=n=>n.spanT<0?0:Pt(0,1,Mc(n.spanT,Fu-n.spanT)/.15);function H1(n,t,e){let i=n.spanW=um(n);if(i<=0)return[t,e];let s=n.outer,r=_e((s.R(.4,0)-.29)/.05,0,1.2),o=0;for(let b=.16;b<.31;b+=.03)for(let A=-.8;A<=.81;A+=.2){let M=s.R(b,A);js(M*fi(A)-.07)<.3&&(o=Ri(o,M*ti(A)+.03-cm-b*.25))}let a=hm(n.spanT,r,o,n),l=dn(0,-n.aimTwist*Pt(0,1,n.aimBlend)),c=b=>vt(...b).applyQuaternion(l),h=a.Pitch*tn,u=vt(0,-fi(h),ti(h)),f=vt(0,ti(h),fi(h)),d=xe().makeRotationFromQuaternion(l).multiply(Qn(f.clone().cross(u),f,u)).multiply(xe().makeRotationZ(a.Spin*tn)).setPosition(c(a.Bow)),m=a.RootY,v=(b,A)=>n.q[b].slerp(A,i);n.hip.lerp(vt(0,-a.Drop,a.HipF).add(qt[li]),i),v(li,un()),v($s,dn(a.Lean)),v(xn,dn(a.Chest)),v(Ks,dn(a.Neck,a.HeadY*.4)),v(Dn,dn(a.Head,a.HeadY*.6)),n.fk();let p=(b,A,M,x)=>{let S=qt[b+1].clone().sub(qt[b]),C=qt[b+2].clone().sub(qt[b+1]),R=S.length(),D=C.length(),N=qt[b].clone().sub(qt[li]).applyMatrix4(n.g[li]),L=A.sub(N),B=Ri(L.length(),.01),U=_e(B,js(R-D)+.01,(R+D)*.999),I=L.divideScalar(B),z=Uu(_e((R*R+U*U-D*D)/(2*R*U),-1,1)),J=vt(fi(M),.15,ti(M)),k=J.addScaledVector(I,-J.dot(I)).normalize(),K=I.clone().multiplyScalar(ti(z)).addScaledVector(k,fi(z)),rt=I.multiplyScalar(U).addScaledVector(K,-R).normalize(),ct=hi(S.normalize(),K.normalize()),wt=hi(C.normalize(),rt);v(b,ct),v(b+1,ct.clone().invert().multiply(wt).normalize()),v(b+2,wt.clone().invert().multiply(dn(x,M)).normalize())};p(Xr,c(a.FootL),a.YawL-m,0),p(Yr,c(a.FootR),a.YawR-m,a.PitchR),n.fk();let g=vt(...a.HandL).applyMatrix4(d),_=vt(...a.HandR).applyMatrix4(d).lerp(c(a.Free),a.FreeW),w=c([0,0,a.Sh]);return n.spanBow=n.root.clone().multiply(d),[Lu(0,t,tr(n,0,g,c(a.PoleL),w),i),Lu(1,e,tr(n,1,_,c(a.PoleR),w),i)]}var Wi=(n,t)=>n.m[t]??=Ps(n.marks[t]),ui=.68,Nu=(n,t)=>{let e=fn.clone().cross(t).normalize();return e.addScaledVector(n,-e.dot(n)).normalize(),Qn(e,n.clone().cross(e),n)},fm=(n,t)=>I1(Mc(.95,(t+.02)/((Fe(Wi(n,"grip")).x-Fe(Wi(n,"nock")).x)*ui)));function G1(n,t,e){let i=vc(n),s=Fe(Wi(n,"grip")).x*i.scale,r=Ri(0,t-.03),o=.32;for(let a=0;a<i.n;a++){let l=i.U(a),c=(i.lo[a]+s)*ti(e);if(l<=0)continue;let h=Math.hypot(l,c);h>t-.03&&(o=Ri(o,Uu(r/h)-Math.atan2(c,l)))}return Mc(o,1.45)}var Du=(n,t,e,i,s=0)=>n.place==="bow"?(r=>fn.clone().multiplyScalar(ti(r)).addScaledVector(t,fi(r)))(G1(n,i,s)):n.place==="pistol"?t.clone().multiplyScalar(.5).addScaledVector(fn,-.85).normalize():e.clone(),dm=n=>{let t=Fe(Wi(n,n.place==="blow"?"mouth":"grip"));return n.place==="blow"&&(t.z+=rm),t};function pm(n,t,e,i,s,r,o){let a=n.place==="bow"?fm(n,o):0,l=Du(n,t,s,r,a),c=dm(n);if(n.place==="bow"){let u=t.clone().addScaledVector(l,-t.dot(l)).normalize().applyAxisAngle(l,a);return Qn(u,l.clone().cross(u),l,e.clone().addScaledVector(u,-c.x*ui),ui)}let h=Nu(l,n.place==="xbow"?t.clone().cross(fn).normalize():t);return h.setPosition(i.clone().sub(c.applyMatrix4(h)))}function mm(n,t,e,i,s){let r=i.clone().cross(fn).normalize(),o=()=>Pt(0,1,n.aimBlend);if(n.live=null,t.place==="bow"){let d=Wi(t,"nock"),m=Wi(t,"nock_drawn"),v=Fe(Wi(t,"grip")).x,p=Fe(d),g=Fe(m);n.aimKind=e.aiming?1:0,n.aimDraw=e.draw,n.bowSpan=[(v-p.x)*ui,(v-g.x)*ui],n.bowRest=[-Fe(Wi(t,"rest")).y*ui,p.z*ui];let _=o(),w=fm(t,n.sleeve[0]),b=Du(t,i,null,n.wrist(0).y,w).lerp(fn,_).normalize(),A=i.clone().addScaledVector(b,-i.dot(b)).normalize().applyAxisAngle(b,w*(1-_));n.held.copy(Qn(A,b.clone().cross(A),b,n.wrist(0).addScaledVector(A,-v*ui),ui)),e.aiming&&n.nocked&&(n.live={shape:{Bow:n.pull,BowString:n.pull},at:{ArrowOne0:Cu(d,m,n.pull).multiply(xe().makeScale(1/ui,1/ui,1/ui)).multiply(Wi(t,"arrow").clone().invert())}});return}if(t.place==="sling"){n.aimKind=e.aiming?3:0,n.aimDraw=e.draw,e.aiming&&(n.aimSpin+=s*(8+10*e.draw));let d=fn.clone().multiplyScalar(ti(1)).addScaledVector(r,fi(1)).normalize(),m=d.cross(i).normalize(),v=e.aiming?i.clone().multiplyScalar(ti(n.aimSpin)).addScaledVector(m,fi(n.aimSpin)).normalize():vt(0,-1,0),p=js(v.y)>.9?r:fn.clone().cross(v).normalize();n.held.copy(Qn(p,v.clone().cross(p),v,n.wrist(1),1.4));return}let a=t.place==="blow",l=e.load??-1,c=dm(t);n.aimKind=e.aiming||l>=0&&!a?a?4:2:0,n.aimDraw=1,n.spanT=t.place==="xbow"&&l>=0?l*Fu:-1,t.place!=="pistol"&&(n.gunSpan=[t.bb[2]-c.z,t.bb[5]-c.z]);let h=o(),u=Nu(i,i);h<1&&(u=xe().makeRotationFromQuaternion(jn(Nu(Du(t,i,n.haft()),t.place==="xbow"?r:i)).slerp(jn(u),h)));let f=u.clone().setPosition(n.wrist(1).sub(c.applyMatrix4(u)));n.spanT>=0&&n.spanW>0&&(f=Cu(f,n.spanBow,n.spanW)),n.held.copy(f),W1(n,t,e)}function W1(n,t,e){let i=e.pull||0,s=e.load??-1;if(s<0&&i<=0){n.live=t.place==="xbow"&&e.loaded?{shape:{XbowProd:1,XbowString:1},show:{Bolt_haft:1,Bolt_head:1}}:t.place==="pistol"&&e.loaded?{turn:{Pistol_cock:-52}}:null;return}if(t.place==="xbow"){let r=s>=0,o=r?n.spanPull:e.loaded?1:0,a=r?n.spanBolt:e.loaded?2:0,l={Bolt_haft:a>0,Bolt_head:a>0},c=n.live={shape:{XbowProd:o,XbowString:o},turn:{XbowNut:(r?n.spanHooked:e.loaded)?0:75,XbowTrigger:13*i},show:l};if(a===1){let h=xe().setPosition(n.wrist(1).applyMatrix4(n.held.clone().invert()));c.at={Bolt_haft:h,Bolt_head:h}}return}if(t.place==="gun"){let r=-40*Pt(.25,1,i),o=s>=0?Pt(.02,.08,s)*(1-Pt(.88,.95,s)):Pt(0,.35,i),a=Fe(t.rest.Matchlock_cock),l=Fe(Wi(t,"cordtop")),c=l.clone().sub(a);n.live={turn:{Matchlock_trigger:8*Pt(0,.6,i),Matchlock_cock:r,Matchlock_match:r},spin:{Matchlock_pancover:80*o},slide:{Matchlock_cord:a.add(c.clone().applyMatrix4(ci(r*tn))).sub(l)}};return}t.place==="pistol"&&(n.live={turn:{Pistol_trigger:18*Pt(0,.6,i),Pistol_wheels:s>=0?270*Pt(.15,.8,s):270*(1-Pt(.4,1,i)),Pistol_cock:-52*(s>=0?Pt(.88,.98,s):e.loaded?1:Pt(0,1,i))},slide:{Pistol_pancover:vt(0,0,.018*(s>=0?1-Pt(.82,.88,s):Pt(.4,1,i)))}})}function Bu(n,t,e){let i=n;if(!i)return e;if(i.at?.[t])return i.at[t];let s=e.clone();return i.turn?.[t]&&s.multiply(ci(i.turn[t]*tn)),i.spin?.[t]&&s.multiply(Zr(i.spin[t]*tn)),i.slide?.[t]&&s.setPosition(Fe(s).add(i.slide[t])),s}function Sc(n,t){if(!n.load){let i=t%(1.75+n.draw);return{draw:i<.6?0:i<.95+n.draw?Mc(1,(i-.6)/n.draw):0,aiming:!0}}let e=t%(1+n.reload);return e<.6?{draw:1,aiming:!0,loaded:!0,pull:_e((e-.48)/.12,0,1)}:e<1?{draw:1,aiming:!0,pull:_e(1-(e-.6)/.25,0,1)}:{draw:1,aiming:!0,load:(e-1)/n.reload}}var zu=n=>n.load?1+n.reload:1.75+n.draw;var{sin:Kr,cos:Qr,max:Ve,min:Vn,abs:nr,exp:q1,floor:ia,atan2:X1}=Math,en=Math.fround,Fn=0,Ec=1,Un=.4,qu=n=>n===Fn?.4:.8,wc=.006,Y1=.37,Z1=.06,ea=.05,J1=.9,na=.55,ku=en(.03),$1=.17,Sm=.8,K1=.22,Q1=.95,j1=.66,tM=1.35,eM=34*tn,gm=56*tn,nM=10*tn,iM=.63,bm=.05,Xu=.28,Vu=.008,sM=n=>n.place==="xbow"||n.place==="gun"||n.place==="blow",Ac=class{constructor(t){this.it=t,this.slot=t.hang.slot,this.sh=vc(t),this.span=t.heft,this.long=sM(t),this.drop=0;let e=Mt(.8,.5,Pt(.3,.6,this.sh.end-this.sh.toU(this.sh.cross)));this.n=vt(-Qr(e),0,Kr(e)),this.at=xe(),this.turn=xe(),this.droop=0,this.foot=null,this.placed=!1}};function xm(n,t,e,i,s){let r=[];for(let o=en(t);o<=e;o=en(o+en(.0125)))for(let a=en(i);a<=s;a=en(a+en(.055))){let l=n.R(o,a);r.push([Kr(a)*l,o,Qr(a)*l])}return r}function rM(n,t){let e=t.it.id+(n.shieldInHand?"\u4E3E":""),i=n.fits.get(e);if(i){t.off=i.off,t.back=i.back,t.foot=i.foot;return}if(t.slot===Fn){let s=[...xm(n.outer,.1,.74,-_n-.3,.5),...n.legPts()];t.off=[0,1,2,3].map(r=>oM(t,s,r*20*tn))}else{let s=xm(n.full,.1,.74,_n-1.8,_n+1.8),r=new Float32Array(40);for(let l of n.headPts()){let c=Math.trunc((l[1]-.6)/.025);c>=0&&c<40&&l[2]<.12&&(r[c]=Ve(r[c],Math.hypot(l[0],l[2])))}r.forEach((l,c)=>{if(l>0)for(let h=en(_n-1.5);h<=_n+1.5;h=en(h+en(.08)))s.push([Kr(h)*(l+.01),.6125+c*.025,Qr(h)*(l+.01)])});for(let l of n.backPts())s.push(l);let[o,a]=aM(t);t.foot=a,t.back=lM(t,s,o)}n.fits.set(e,{off:t.off,back:t.back,foot:t.foot})}var wm=(n,t,e)=>{let i=n.clone().cross(t).normalize(),s=i.clone().multiplyScalar(Qr(e)).addScaledVector(n.clone().cross(i),Kr(e));return Qn(n.clone().cross(s),n,s)},Am=n=>vt(0,Y1,0).addScaledVector(n.n.clone().cross(fn).normalize(),-Z1);function oM(n,t,e){let i=n.sh,s=wm(n.n,fn,e).elements,r=Am(n),o=i.toU(i.cross),a=0;for(let l of t){let c=l[0]-r.x,h=l[1]-r.y,u=l[2]-r.z,f=ia((c*s[8]+h*s[9]+u*s[10]+o-i.u0)/Js);if(f<0||f>=i.n)continue;let d=c*s[0]+h*s[1]+u*s[2];d<i.lo[f]-.01||d>i.hi[f]+.01||(a=Ve(a,c*s[4]+h*s[5]+u*s[6]+i.in[f]))}return a+wc}function aM(n){let t=n.sh,e=t.end-t.top,i=Math.asin(Vn(1,tM/e)),s=Math.acos(_e(t.up?(Q1-ku)/e:(j1-ku)/(e-(n.span[3]-n.span[0])),0,1)),r=en(t.lean*tn),o=r,a=Ve(ku,n.drop+ea);r<=0&&(r=en(_e(Vn(s,i),eM,gm)),o=Vn(r+nM,gm));for(let l=r;l<=o;l=en(l+en(.02)))if(vm(n,l,a))return[l,a];for(let l=Ve(Xu,a);a<l;a=en(a+en(.02)))if(vm(n,r,a))return[r,a];return[r,a]}function vm(n,t,e){let[i,,s,r]=Em(n,t,e),o=n.sh,a=qt[dc].clone().sub(vt(Tm(t),na,0)),l=a.dot(s)+r,c=a.dot(i);for(let h=0;h<o.n;h++)if(Math.hypot(Ve(0,o.lo[h]-c,c-o.hi[h]),Ve(0,nr(o.U(h)-l)-Js*.5))<$1)return!1;return!0}var Tm=n=>_e(K1-(Sm-na)*Math.tan(n),0,.1);function Em(n,t,e){let i=n.sh,s=Kr(t),r=Qr(t),o=Ve(J1,e+(i.end-i.top)*r);return i.up&&n.it.wield&&(o=Ve(o,iM+(i.toU(i.gripZ+n.span[3]-bm)-i.top)*r)),[vt(-r,s,0),vt(0,0,-1),vt(-s,-r,0),i.top+(o-na)/r]}function lM(n,t,e){let i=n.sh,[s,r,o,a]=Em(n,e,n.foot),l=Tm(e),c=new Float32Array(i.n).fill(-9);for(let v of t){let p=v[0]-l,g=v[1]-na,_=v[2],w=ia((p*o.x+g*o.y+a-i.u0)/Js);if(w<0||w>=i.n)continue;let b=p*s.x+g*s.y;b<i.lo[w]-.01||b>i.hi[w]+.01||(c[w]=Ve(c[w],-_+i.in[w]))}let h=9,u=0;for(let v=en(-.4);v<=en(.4);v=en(v+en(.02))){let p=-9;for(let g=0;g<i.n;g++)c[g]>-8&&(p=Ve(p,c[g]-v*(i.U(g)-a)));p+nr(v)*.03<h&&(h=p+nr(v)*.03,u=v)}h-=nr(u)*.03;let f=o.clone().addScaledVector(r,u).normalize(),d=r.clone().addScaledVector(o,-u).normalize(),m=vt(l,na,0).addScaledVector(r,h+wc*2).sub(qt[xn]).addScaledVector(f,-a);return Qn(s,d,f,m).multiply(i.m)}function Rm(n,t){if(!(!n.hung[0]&&!n.hung[1])){gM(n);for(let e of n.hung)e&&(!e.off&&!e.back&&rM(n,e),e.slot===Fn?cM(n,e,t):hM(n,e))}}var _m=(n,t)=>{let e=_e(t/tn/20,0,2.999),i=ia(e);return Mt(n.off[i],n.off[i+1],e-i)};function cM(n,t,e){let i=t.sh,s=i.toU(i.cross),r=n.g[li],o=t.n.clone().applyQuaternion(n.gq[li]),a=i.lean*tn,l=Am(t).sub(qt[li]).applyMatrix4(r),c=l.y+o.y*_m(t,a),h=d=>{let m=Kr(d),v=Qr(d),p=9;for(let g=0;g<i.n;g++)p=Vn(p,c-(i.U(g)-s)*m-Ve(i.hi[g]*v,i.lo[g]*v));return p},u=-.45,f=a;if(h(f)>=ea)u=f;else for(let d=0;d<9;d++){let m=(u+f)*.5;h(m)>=ea?u=m:f=m}t.droop=t.placed?Vn(Oe(t.droop,a,e*3),u):u,t.placed=!0,t.turn=wm(o,fn,t.droop).setPosition(l.addScaledVector(o,_m(t,t.droop))),t.at=t.turn.clone().multiply(xe().makeTranslation(0,0,-s)).multiply(i.m)}function hM(n,t){t.at=n.g[xn].clone().multiply(t.back),t.turn=t.at.clone().multiply(t.sh.m.clone().invert());let e=ln(t.turn,2).normalize(),i=-e.y;if(i>.3){let s=vt(0,0,t.sh.end).applyMatrix4(t.turn).y-t.drop;if(s<ea){let r=e.multiplyScalar(-(ea-s)/i);for(let o of[t.at,t.turn])o.setPosition(Fe(o).add(r))}}}function Rc(n,t,e){let i=n.hung[Fn];if(!i||n.hangW<=0)return vt();let s=i.sh,r=Tc(i,t),o=0;for(let a=0;a<s.n;a++){let l=nr(s.U(a)-r.z),c,h;if(n.cloaked){if(c=s.out[a]+e-r.y,c<=o)continue;h=Pt(0,e,Math.hypot(Ve(0,s.lo[a]-r.x,r.x-s.hi[a]),l))}else{if(c=r.x-s.lo[a]-l+e,c<=o)continue;let u=r.y>0?s.out[a]:s.in[a];h=Pt(u+e*.4,u+e,nr(r.y))}o=Ve(o,c*(1-h))}return o<=0?vt():ln(i.turn,n.cloaked?1:0).multiplyScalar((n.cloaked?1:-1)*o*n.hangW)}var Tc=(n,t)=>{let e=t.clone().applyMatrix4(n.turn.clone().invert());return e.z+=n.sh.toU(n.sh.cross),e},Yu=.12,Zu=.3;function Ju(n,t){let e=n.hung[Fn],i=Tc(e,t);return i.z=Ve(0,e.sh.top-i.z,i.z-e.sh.end),i.length()}function Cm(n,t,e,i){let s=n.hung[Fn],r=.03;if(!s||n.hangW<=0)return 0;let o=s.sh;if(o.wide[0]>o.toU(o.cross)+.1)return 0;let a=Tc(s,e).z,l=o.wide[0]+o.wide[1]+i-a;if(l<=-r)return 0;l<r&&(l=(l+r)**2/(4*r));let c=(Tc(s,e.clone().sub(t).applyQuaternion(dn(.1)).add(t)).z-a)/.1;return c<.05?0:Vn(l/c,1)*n.hangW*(1-Pt(Yu,Zu,Ju(n,e)))}var Is=(n,t=.15,e=.85,i=0,s=1)=>({via:n.map(([r,o])=>[vt(...r),vt(...o)]),a:t,b:e,lift:i,pass:s}),ym=[[.34,.66,.26],[.3,.9,.3]],uM={sword:Is([[[.06,.56,.4],[-.9,-.25,-.15]],[[.24,.58,.34],[-.55,0,.85]]]),swordUp:Is([[[.06,.56,.4],[-.9,-.25,-.15]],[[.24,.58,.34],[-.55,0,.85]],ym]),pistol:Is([[[-.02,.6,.4],[-.35,-.8,.2]],[[.2,.58,.38],[-.2,-.5,.85]]]),axe:Is([[[.02,.7,.42],[.25,.95,-.2]],[[.24,.56,.36],[.35,.6,.7]]],.3,.75,1.1),axeUp:Is([[[.02,.7,.42],[.25,.95,-.2]],ym],.3,.75,1.1),blade:Is([[[.4,.9,-.1],[-.25,-.72,-.65]],[[.42,.84,.12],[.05,.05,-1]]]),bow:Is([[[.6,.84,-.14],[-.1,.95,0]],[[.64,.74,.14],[.1,.95,-.1]],[[.08,.6,.3],[.83,.5,.2]]],.2,.9,0,.6),pole:Is([[[.42,.86,-.16],[-.2,.97,0]],[[.48,.74,.03],[-.05,.98,-.15]]],0,.65,.25)},fM=(n,t)=>uM[t.slot===Fn?t.sh.up?n.shLong?"axeUp":"axe":t.sh.side?"pistol":n.shLong?"swordUp":"sword":t.sh.up?t.it.place==="bow"?"bow":"pole":"blade"];function dM(n){let t=n.sh,e=t.gripZ;if(n.slot===Fn)t.up&&(e=t.cross+.09);else{let i=t.toZ(t.top+.06),s=t.toZ(t.end-.1),r=ln(n.at,2).y;e=_e((Sm-Fe(n.at).y)/(r<0?Vn(r,-.2):Ve(r,.2)),Vn(i,s),Ve(i,s)),n.it.wield&&(e=Vn(e,n.span[3]+t.gripZ-bm))}return Pm(n,e)}var Pm=(n,t)=>{let e=n.sh;return vt(n.it.place==="bow"?-e.lo[_e(ia((e.toU(t)-e.u0)/Js),0,e.n-1)]/e.scale:0,0,t)},pM=n=>vt(n.place==="bow"?n.marks.grip[9]:0,0,n.hang.gripZ),Gu=(n,t)=>as(t,n.armAt[t]);function $u(n){let t=xe().makeRotationFromQuaternion(n.armAt[1].qf).multiply(ci(-75*tn+n.wrist0)).multiply(n.poleTurn());return t.setPosition(Gu(n,1).addScaledVector(ln(t,1),n.slide))}function mM(n,t){let e=$u(n),i=ln(e,1),s=t.it;if(s.place){let r=Gu(n,0);return pm(s,Ko,r,Gu(n,1),i,r.y,n.sleeve[0])}return Qn(ln(e,0),ln(e,2).negate(),i,Fe(e).addScaledVector(i,-s.hang.gripZ)).multiply(gc(s.roll))}function gM(n){let t=n.drawSlot>=0&&n.hung[n.drawSlot];if(!t)return;let e=n.drawU,i=e<Un?Pt(0,1,e/Un):1-Pt(0,1,(e-Un)/(1-Un)*1.2);if(i<=.001)return;let s=t.slot===Fn,r=s?.3*i:0,o=(s?-.9:.12)*i-r,a=s?.1*i:0,l=s?.12*i:0,c=(h,u,f,d)=>n.q[h].premultiply(dn(u,f,d));s&&(c(li,0,r,0),c(Xr,0,-r,0),c(Yr,0,-r,0)),c($s,a*.4,o*.4,l*.5),c(xn,a*.6,o*.6,l*.5),c(Ks,-a*.5,-(o+r)*.5,-l*.5),c(Dn,-a*.5,-(o+r)*.35,-l*.5),n.fk()}var ta=(n,t)=>qt[t?vn:Rn].clone().sub(qt[xn]).applyMatrix4(n.g[xn]),Im=.06,xM=12;function bc(n,t,e,i,s,r){if(r<=0)return e;let o=er(t),a=o.length();i=i.clone(),i.add(n.outward(i,.03).multiplyScalar(r));let l=ta(n,t),c=i.clone().sub(l),h=c.length();h>a*2&&l.addScaledVector(c,Vn(h-a*2,Im)/h),l=e.sh.clone().lerp(l,r);let u=l.clone().add(i);u.y=0;let[f]=n.elbowBy(l,i,s.clone().addScaledVector(u.normalize(),2),t?1:-1,n.sleeve[t],a,a),d=xc(e.el.clone().sub(as(t,e)),f.sub(i),Pt(0,.4,r)).add(i),m=(g,_)=>(g=g.clone().normalize(),hi(o.clone().applyQuaternion(g).normalize(),_.clone().normalize()).multiply(g).normalize()),v=m(e.qa,d.clone().sub(l)).multiply(m(e.qa,e.el.clone().sub(e.sh)).invert()).multiply(e.qf),p=i.clone().sub(d);return{sh:l,el:d,qa:e.qa,qf:m(v,p),f:Ve(p.length(),.02)/a}}function vM(n,t,e){let i=(h,u)=>(ia(X1(h,u)/pc*24)%24+24)%24,s=n.headTab??=(()=>{let h=new Float32Array(864);for(let u of n.headPts()){let f=Math.trunc((u[1]-.6)/.025);if(f>=0&&f<36){let d=f*24+i(u[0],u[2]);h[d]=Ve(h[d],Math.hypot(u[0],u[2]))}}return h})(),r=n.g[Dn],o=t.clone().applyMatrix4(r.clone().invert()).add(qt[Dn]),a=Math.trunc((o.y-.6)/.025);if(a<0||a>=36)return vt();let l=s[a*24+i(o.x,o.z)],c=Math.hypot(o.x,o.z);return l<=0||c>=l+e?vt():vt(o.x,0,o.z).multiplyScalar((l+e-c)/Ve(c,.01)).applyQuaternion(n.gq[Dn])}function _M(n,t,e,i,s,r){if(s<=0)return n.asideQ=un(),n.asideP=vt(),e;let o=t.sh,a=o.m.clone().invert(),l=q1(-xM*r),c=o.toU(i.z),h=Ve(.1,c-o.top,o.end-c),u=i.clone().applyMatrix4(e),f=(v,p)=>Fe(p).sub(u).applyQuaternion(v).add(u),d=un().slerp(n.asideQ,l),m=xe().makeRotationFromQuaternion(d).multiply(e.clone().setPosition(0,0,0)).setPosition(f(d,e).addScaledVector(n.asideP,l));for(let v=0;v<10;v++){let p=m.clone().multiply(a),g=.001,_=null,w=null;for(let C=0;C<o.n;C+=C+2<o.n?2:1)for(let R=0;R<6;R++){let D=vt(R<2?o.lo[C]:R<4?o.hi[C]:(o.lo[C]+o.hi[C])*.5,R%2?o.out[C]:-o.in[C],o.U(C)).applyMatrix4(p),N=D.y>.7?vM(n,D,wc):n.outward(D,wc,t.slot===Fn?n.outer:n.full),L=N.length();L>g&&(g=L,_=N,w=D)}if(!_)break;let b=i.clone().applyMatrix4(m),A=w.clone().sub(b),M=A.clone().cross(_).multiplyScalar(.5/Ve(A.lengthSq(),.0025)),x=M.length(),S=Vn(x,1.5*g/h);if(S>1e-5){let C=un().setFromAxisAngle(M.divideScalar(x),S),R=Fe(m).sub(b).applyQuaternion(C).add(b);m=xe().makeRotationFromQuaternion(C).multiply(m.setPosition(0,0,0)).setPosition(R),_.sub(A.clone().applyQuaternion(C).sub(A))}m.setPosition(Fe(m).add(_))}return n.asideQ=jn(m).multiply(jn(e).invert()).normalize(),n.asideP=i.clone().applyMatrix4(m).sub(u),s>=1?m:xe().compose(Fe(e).lerp(Fe(m),s),jn(e).slerp(jn(m),s),vt(o.scale,o.scale,o.scale))}function Lm(n,t){let e=n.drawSlot>=0?n.hung[n.drawSlot]:null,i=n.drawU;if(n.drawn&&n.drawn!==e&&(n.drawn=null),n.hangW=Oe(n.hangW,e&&e.slot===Fn&&i>Un*.8?0:1,t*7),!e){n.armShown=n.armAt[1];return}n.drawn||(n.drawn=e,n.moveFrom=n.armShown??n.armAt[1]),n.torso();let s=e.slot===Fn,r=e.it.place==="bow",o=dM(e),a=e.at,l=ta(n,1),c=(...tt)=>mt=>{let Zt=tt.map(Lt=>Lt.clone());for(;Zt.length>1;)Zt=Zt.slice(1).map((Lt,te)=>Zt[te].clone().lerp(Lt,mt));return Zt[0]},h=tt=>s?vt(.7,-.5,.35):vt(.8,Mt(.4,-.6,tt),.45),u=tt=>{tt>.001&&!n.cloaked&&n.setArm(0,bc(n,0,n.armAt[0],as(0,n.armAt[0]).lerp(ta(n,0).add(vt(-.16,-.15,-.13)),tt),vt(-.3,-.4,-1),tt))};if(i<=Un){let tt=Pt(0,1,i/Un),mt=n.stowing?n.armAt[1]:n.moveFrom;n.setArm(1,bc(n,1,mt,c(as(1,mt),s?vt(.2,.5,.46):l.add(vt(.3,.12,.06)),o.clone().applyMatrix4(a))(tt),h(0),tt)),s&&u(Pt(.5,1,tt));return}let f=fM(n,e),d=_e((i-Un)/(1-Un),0,1),m=Pt(0,1,d/f.pass),v=f.pass<1?Pt(0,1,(d-f.pass)/(1-f.pass)):0,p=mM(n,e),g=pM(e.it),_=e.sh.scale,w=r?Pm(e,g.z+.12/_):g,b=jn(a),A=jn(p),M=o.clone().applyMatrix4(a),x=(tt,mt)=>hi(Ko.clone().applyQuaternion(tt).normalize(),mt.clone().normalize()).multiply(tt).normalize(),S=tt=>{let mt=vt(tt?.3:-.3,.5,.3);return mt.add(n.outward(mt,.1))},C=tt=>er(tt).length()*2.2+Im,R=(tt,mt,Zt)=>{let Lt=tt.clone().sub(mt);return Lt.length()>Zt?Lt.setLength(Zt).add(mt):tt.clone()},D=(tt,mt)=>R(mt,ta(n,tt),C(tt)),N=(tt,mt,Zt,Lt,te)=>{let ce=ta(n,tt),Xt=C(tt);return R(mt,ce,Mt(Mt(Ve(Xt,Zt.distanceTo(ce)),Xt,Pt(0,.3,te)),Ve(Xt,Lt.distanceTo(ce)),Pt(.7,1,te)))},L=[M],B=[b.clone()],U=null;if(f.lift>0&&(L.push(M.clone().addScaledVector(ln(e.turn,2).normalize(),-f.lift*(e.sh.end-e.sh.toU(o.z)))),B.push(b.clone())),f.via.forEach(([tt,mt],Zt)=>{L.push(tt.clone().add(n.outward(tt,.1))),B.push(x(r||Zt<f.via.length-1?b:A,mt))}),r){let tt=B.at(-1),mt=g.clone().sub(w).multiplyScalar(_).applyQuaternion(tt);U=D(0,D(1,L.at(-1)).add(mt)),L[L.length-1]=U.clone().sub(mt),v>0&&(L=[U.clone(),S(0),g.clone().applyMatrix4(p)],B=[tt,tt.clone().slerp(A,.5),A.clone()])}else L.push(g.clone().applyMatrix4(p)),B.push(A.clone());let I=L[0],z=L.at(-1),J=v>0?v:m;for(let tt=L.length-1;tt>0;tt--)for(let mt=0;mt<tt;mt++)L[mt]=L[mt].clone().lerp(L[mt+1],J),B[mt]=B[mt].clone().slerp(B[mt+1],J).normalize();let k=o.clone().lerp(w,Pt(f.a,f.b,m)),K=v>0?g:k,rt=xe().compose(vt(),B[0],vt(_,_,_)),ct=_M(n,e,rt.clone().setPosition(N(v>0?0:1,L[0],I,z,J).sub(K.clone().applyMatrix4(rt))),K,Pt(0,.15,m)*(1-Pt(.92,1,r?v:m)),t);e.at=ct;let wt=r?Pt(0,.85,v):Pt(.7,1,m),Z=as(1,n.armAt[1]),at=as(0,n.armAt[0]),ut=k.applyMatrix4(ct),It=g.clone().applyMatrix4(ct);if(n.setArm(1,bc(n,1,n.armAt[1],(r?c(ut,S(1),Z):c(ut,Z))(wt),h(m),1-wt)),r){let tt=Pt(.3,1,m),mt=Pt(.8,1,v),Zt=v>0?It.lerp(at,mt):c(at,S(0),U.clone().lerp(It,Pt(.6,1,m)))(tt);n.setArm(0,bc(n,0,n.armAt[0],Zt,vt(-.6,-.8,-.2),tt*(1-mt)))}s&&u(1-Pt(.55,1,m))}function Nm(n){let t=n.hung[Fn],e=t?.placed?n.drawn===t?1-Pt(Un,Un+.25,n.drawU):1:0,i=[e,Ve(e,Wu(n,0)[1]),Wu(n,1)[1]];if(!i.some(o=>o>0))return null;let s={a:[0,0,0,0],b:[0,0,0,0],o:[0,0,0,0],w:[0,0,0,0],k:i};if(e>0){let o=t.sh,a=o.toU(o.cross),l=c=>vt(0,0,c-a).applyMatrix4(t.turn).toArray();s.a=[...l(o.top),o.upper],s.b=[...l(o.end),o.lower],s.o=[...ln(t.turn,1).normalize().toArray(),o.thick+Vu],s.w=[o.wide[0]-o.top,...o.wide.slice(1)]}let r=o=>{let a=o?vn:Rn,l=n.g[a+1],c=qt[a+1].clone().sub(qt[a]),h=n.sleeve[o];return[[...Fe(l).toArray(),h*1.25+Vu],[...c.setLength(c.length()+.02).applyMatrix4(l).toArray(),h+Vu]]};return[s.e,s.p]=r(0),[s.f,s.q]=r(1),s}function Wu(n,t){let e=t?vn:Rn,i=qt[e+1].clone().sub(qt[e]),s=hi(i.clone().normalize(),i.clone().applyQuaternion(n.q[e+1]).add(i).applyQuaternion(n.q[e]).normalize());return[s,n.cloaked?1-Pt(.7,1.3,2*Math.acos(Vn(1,nr(s.w)))):0]}function Dm(n,t){let[e,i]=Wu(n,t);return un().slerp(e,i)}var yM=9.8,MM=2.2,Mm=.065,Hu=5,SM=45,$r=class{constructor(t){if(this.lash=t[0].name.endsWith("_lash"),this.fresh=!0,this.pin=Fe(t[0].at),this.lash)this.len=Array(Hu).fill(t[0].end/Hu);else{let e=[];this.bits=t.map(s=>{let r=Fe(s.at);return(!e.length||e.at(-1).distanceTo(r)>.004)&&e.push(r),{name:s.name,seg:e.length-1,rest:s.at.clone().setPosition(0,0,0)}});let i=Ve(...t.filter(s=>Fe(s.at).distanceTo(e.at(-1))<.004).map(s=>s.end))*.62;this.len=e.map((s,r)=>r+1<e.length?s.distanceTo(e[r+1]):i)}this.drop=this.len.reduce((e,i)=>e+i,0)+(this.lash?0:this.len.at(-1)*.38/.62),this.p=Array.from({length:this.len.length+1},()=>vt()),this.was=this.p.map(()=>vt()),this.seg=this.len.map(()=>un())}step(t,e){let i=jn(e),s=Ko.clone().applyQuaternion(i),r=vt(1,0,0).applyQuaternion(i),o=this.pin.clone().applyMatrix4(e),a=this.p,l=this.was,c=this.len,h=v=>{a[0].copy(v);for(let A=0;A<c.length;A++){let M=a[A+1].clone().sub(a[A]),x=M.length();x<1e-6&&(M.set(0,-1,0),x=1),M.multiplyScalar(1-c[A]/x),A===0?a[1].sub(M):(a[A].addScaledVector(M,.35),a[A+1].addScaledVector(M,-.65))}if(this.lash)return;let p=a.at(-1),g=p.clone().sub(v),_=g.dot(s);if(_>0)return;let w=g.addScaledVector(s,-_),b=w.length();b<Mm&&p.addScaledVector(b>1e-4?w.divideScalar(b):r,Mm-b)};if(this.fresh||o.distanceTo(a[0])>1.2){a[0].copy(o),c.forEach((v,p)=>a[p+1].copy(a[p]).addScaledVector(fn,-v)),a.forEach((v,p)=>l[p].copy(v)),this.fresh=!1;for(let v of this.seg)v.copy(i);for(let v=0;v<8;v++)h(o)}let u=Vn(t,.1),f=a[0].clone(),d=u;for(;u>1e-5;){let v=Vn(u,.011111111111111112);u-=v;let p=Math.exp(-MM*v);for(let _=1;_<a.length;_++){let w=a[_].clone().sub(l[_]).multiplyScalar(p);l[_].copy(a[_]),a[_].add(w),a[_].y-=yM*v*v}this.lash&&a[1].addScaledVector(a[0].clone().addScaledVector(s,c[0]).sub(a[1]),SM*v*v);let g=f.clone().lerp(o,1-u/d);for(let _=0;_<10;_++)h(g)}let m=this.seg[0];for(let v=0;v<this.seg.length;v++){let p=Ko.clone().applyQuaternion(m),g=a[v+1].clone().sub(a[v]).normalize();m=p.dot(g)>.99999?m.clone():hi(p,g).multiply(m).normalize(),this.seg[v]=m}this.hb=i}places(){let t={};if(this.lash)return this.p.map((e,i)=>xe().makeRotationFromQuaternion(i===0?this.hb:i===Hu?this.seg.at(-1):this.seg[i-1].clone().slerp(this.seg[i],.5)).setPosition(e));for(let e of this.bits)t[e.name]=xe().makeRotationFromQuaternion(this.seg[e.seg]).multiply(e.rest).setPosition(this.p[e.seg]);return t}};var bM=qt.map((n,t)=>mc[t]<0?n.clone():n.clone().sub(qt[mc[t]])),{sin:di,cos:ls,max:ue,min:Ci,abs:ir,sqrt:qi,asin:Cc,sign:wM,exp:Pc}=Math,Um=n=>(n=(n+_n)%pc,n<0?n+_n:n-_n),Fm=ci(113*tn),AM=-.45,TM=.45,EM=-.1,RM=-1.9,CM=.25,PM=.62,Dc=.02,Ku=.052,Om=.3,Wm=.1,qm=.22,Qu=.25,Bm=.46,zm=.17,km=1.16,IM=.24,LM=.52,NM=.14,DM=.1,UM=.14,FM=.05,OM=.47,BM=.08,zM=.7,kM=1.3,VM=.61,HM=.98,GM=.182,WM=.03,qM=.06,XM=1,YM=.5,Vm=vt(-.35,-.3,-1);function ZM(n,t,e){let i=Ci(IM,-t);if(!n)return[i,Pt(.5,1,e)];let s=n[1]-n[0],r=n[2]-n[0],o=n[3]-n[0],a=0,l=i;for(let c=0;c<3;c++){let h=Mt(VM,HM,a),u=NM/ls(h);l=ue(i,Ci(r-u-DM,LM,(OM-BM)/di(h),(s-u)*.5,o>s*.5?o-u-UM:o-FM)),a=Pt(zM,kM,s-l-u)}return[l,a]}var Ic=n=>n===1?1.65:n===2?1:n===3?1.05:0,Hm=(n,t)=>n===2?Mt(2.26,2.88,t):Mt(2.15,1.98,t),Gm=(n,t)=>n===t||n&&t&&n[0]===t[0]&&n[1]===t[1],Lc=[-.5,1.1,-.4,-.7],Nc=[],to=class{constructor({seed:t=0,nerve:e=0,elder:i=!1,...s}={}){Object.assign(this,{seed:t,nerve:e,elder:i}),this.shield=xe(),this.q=qt.map(()=>un()),this.hip=qt[0].clone(),this.g=qt.map(r=>xe().makeTranslation(r.x,r.y,r.z)),this.gq=qt.map(()=>un()),this.gp=qt.map(r=>r.clone()),this.root=xe(),this.hand=xe(),this.handL=xe(),this.held=xe(),this.item=null,this.hung=[null,null],this.armAt=[Rn,vn].map(r=>({sh:qt[r].clone(),el:qt[r+1].clone(),qa:un(),qf:un()})),Object.assign(this,{time:0,yaw:0,yawTarget:0,roll:0,moving:0,lean:0,run:0,surge:0,lastSpeed:0,look:0,phase:0,windHeld:0,ready:0,tk:0,shK:0,shUp:0,shLong:!1,clearW:0,slide:0,slideShown:0,span:[0,0],spanDirty:!0,spanSeen:null,keepSh:0,heldSpan:null,gunSpan:null,holdGrip:0,holdHug:0,holdLug:0,hugC:null,hugHalf:0,shieldBlend:0,edgeTurn:0,wrist0:0,shieldUp:!1,shieldInHand:!1,fl:[0,0],flv:[0,0],lookYaw:null,ext:null,aimKind:0,aimOn:0,aimBlend:0,aimDraw:0,aimSpin:0,aimTwist:0,drawWas:0,loose:9,pull:0,push:0,nocked:!1,bowOut:0,strPhase:-1,bowSpan:[.11,.585],bowRest:[.03,.035],gunFwd:0,spanT:-1,spanW:0,eye:null,live:null,drawSlot:-1,drawU:0,stowing:!1,drawn:null,asideQ:un(),asideP:vt(),armShown:null,hangW:1,beside:0,restTurn:-1,restOut:0,restBad:null,restNext:0,dt:1/60,tailShy:0,dangles:new Map}),this.stretch=[1,1],this.dress(s),this.fk(),this.hands()}dress({outer:t=null,full:e=null,sleeve:i=[Ku,Ku],cloaked:s=!1,armoured:r=!1,guard:o=null,headPts:a=()=>Nc,legPts:l=()=>Nc,shieldPts:c=Nc}={}){this.gown={outer:t,full:e,sleeve:i,cloaked:s,armoured:r,guard:o,headPts:a,legPts:l,shieldPts:c},Object.assign(this,this.gown,{full:e??t,fits:new Map,cheekPts:null,headTab:null}),this.refit()}refit(){for(let t of this.hung)t&&(t.off=t.back=t.foot=null)}backPts(){return this.shieldInHand?Nc:this.shieldPts}take(t){if(t===this.item)return;let e=this.item;this.item=t,this.spanDirty=!0,this.heldSpan=null,(!t||!t.place)&&(this.gunSpan=null,this.live=null,e?.place&&(this.aimKind=0,this.spanT=-1)),t&&(t.m??={},t.parts&&(t.rest??=Object.fromEntries(t.parts.map(i=>[i.name,Ps(i.at)])))),t?.wield&&(this.inGrip=ci(-_n/2).multiply(gc(t.roll||0)).setPosition(0,t.grip,0)),this.chains()}hang(t,e){let i=this.hung[t];(i?.it??null)!==e&&(i&&this.drawn===i&&(!this.stowing&&this.drawU>.9&&(this.keepSh=3),this.drawn=null),e&&(e.m??={}),this.hung[t]=e?new Ac(e):null,this.chains(),e&&!e.hang.up&&(this.hung[t].drop=this.dangles.get(e)?.drop??0))}chains(){let t=[this.item,...this.hung.map(e=>e?.it)].filter(e=>e?.parts?.some(i=>i.end));for(let e of this.dangles.keys())t.includes(e)||this.dangles.delete(e);for(let e of t)this.dangles.has(e)||this.dangles.set(e,new $r(e.parts.filter(i=>i.end).map(i=>({name:i.name,at:Ps(i.at),end:i.end}))))}get mv(){let t=this.drawSlot>=0&&this.hung[this.drawSlot];return t&&(!this.stowing||this.drawU>.4)?t:null}spanNow(){let t=this.mv;return t?t.long||!t.it.wield?null:t.span:this.heldSpan}gunNow(){let t=this.mv;return t?t.long?t.span.slice(0,2):null:this.gunSpan}wieldNow(){let t=this.mv;return t?this.gunNow()?1:t.it.wield||0:this.item?.hold==="Fist"||this.gunSpan?1:this.item?.wield||0}rot(t,e,i=0,s=0){dn(e,i,s,this.q[t])}fk(){for(let t=0;t<qt.length;t++){let e=mc[t];e<0?(this.gq[t].copy(this.q[t]),this.gp[t].copy(this.hip)):(this.gq[t].copy(this.gq[e]).multiply(this.q[t]),this.gp[t].copy(bM[t]).applyQuaternion(this.gq[e]).add(this.gp[e])),this.g[t].makeRotationFromQuaternion(this.gq[t]).setPosition(this.gp[t])}}hands(){for(let[t,e]of[[1,this.hand],[0,this.handL]]){let i=t?Cs:qr;e.copy(this.root).multiply(xe().makeRotationFromQuaternion(jn(this.g[i])).setPosition(qt[i].clone().sub(qt[i-1]).applyMatrix4(this.g[i]))).multiply(ci(-75*tn+(t?this.wrist0:0)))}}wrist(t){return Fe(t?this.hand:this.handL)}poleTurn(){return Fm.clone().multiply(Zr(_n*this.edgeTurn))}gripAt(t){let e=this.poleTurn();return this.hand.clone().multiply(e.setPosition(ln(Fm,1).multiplyScalar(t)))}haft(){return ln(this.gripAt(0),1).normalize()}clearGround(t,e,i){let s=this.item,r=this.keepSh>0;if(r&&this.keepSh--,this.spanDirty){this.spanDirty=!1;let R=0,D=0;if(s?.wield){let N=vt(),L=s.bare||s.bb;for(let B=0;B<8;B++)N.set(L[B&1?3:0],L[B&2?4:1],L[B&4?5:2]).applyMatrix4(this.inGrip),R=Ci(R,N.y),D=ue(D,N.y)}this.span=[R,D],r||(this.shLong=!1)}let[o,a]=this.span,l=s?.wield?s.heft:null,c=this.spanNow(),h=this.gunNow();a-o<.05&&c&&([o,a]=c,l=c),h&&([o,a]=h,l=null);let u=h??c;Gm(this.spanSeen,u)||(this.spanSeen=u,r||(this.shLong=!1)),h&&this.shK<.01&&(this.shLong=!0);let[f,d]=ZM(l,o,a);this.shUp=d;let m=R=>{this.slideShown=this.slide*R};if(e<=.001||a-o<.05){this.clearW=Oe(this.clearW,0,t*6);let R=i>.5?-o-f:0;return this.slide!==R&&(this.slide=Oe(this.slide,R,t*2),m(1)),-this.clearW*e}let v=this.mv,p=v?this.root.clone().multiply($u(this)):this.gripAt(this.slideShown),g=ln(p,1),_=p.elements[13]-.03,w=_e(g.y,-1,1),b=this.wieldNow();v?.slot===Ec?this.shLong=!0:v&&!this.stowing&&this.drawU<Un?this.shLong=!1:this.shK<.01&&(b===1||b===2)&&(this.shLong=s?.hold!=="Fist"&&(!!l?.[4]||a>(_+.03-g.y*this.slide)*1.1));let A=a>.001?-_/a:-1,M=-o>.001?_/-o:1;A>M&&(A=M=(A+M)*.5);let x=Cc(_e(_e(w,A,M),-1,1))-Cc(w),S=Cc(w)-Cc(_e(A,-1,1));if(g.y>.6&&w>M&&-o<a*.8)return this.slide=Oe(this.slide,_e(this.slide+(-o*w-(_+.03))/ue(.3,w),0,.6),t*2),m(e),this.clearW=Oe(this.clearW,0,t*6),-this.clearW*e;this.slide!==0&&g.y<=.6&&(this.slide=Oe(this.slide,0,t*2),m(e));let C=x!==0?x*.5:-wM(this.clearW)*Ci(ir(this.clearW),Ci(t*2,ue(0,this.clearW>0?S*.5:0)));return this.clearW=_e(this.clearW+C,-2.2,2.2),-this.clearW*e}flinch(t,e,i=1){let s=Math.hypot(t,e)||1;this.flv[0]+=t/s*14*i,this.flv[1]+=e/s*14*i}step(t,{speed:e=0,wind:i=0,punch:s=0,act:r=null}={}){let o=this.item,a=this;a.time+=t,a.dt=t;let l=1-Pc(-t*10),c=Um(a.yawTarget-a.yaw),h=c*(1-Pc(-t*16));a.yaw+=h,a.roll=Mt(a.roll,_e(-h/ue(t,.001)*.03,-.3,.3)*_e(e/3,0,1),l),a.moving=Mt(a.moving,_e(e/2,0,1),l),a.lean=Mt(a.lean,_e(e/5,0,1),l),a.run=Mt(a.run,_e((e-2.4)/2.4,0,1),l),a.surge=Mt(a.surge,_e((e-a.lastSpeed)/ue(t,.001)*.012,-.22,.22),l*.6),a.lastSpeed=e,a.look=Mt(a.look,a.lookYaw!==null?_e(Um(a.lookYaw-a.yaw),-1.25,1.25):_e(c,-1,1),1-Pc(-t*12));for(let $ of[0,1])a.flv[$]+=(-a.fl[$]*90-a.flv[$]*11)*t,a.fl[$]+=a.flv[$]*t;let u=a.moving,f=a.run,d=a.nerve,m=(1+d*.25)*(a.elder?.7:1);a.phase+=Ci(e,6.5)*t*2.6/ue(.6,m)/(1+f*.05);let v=di(a.phase),p=ls(a.phase),g=di(a.time*1.6+a.seed),_=.12-d*.14+(a.elder?.22:0)+a.lean*.3+g*.015+a.surge,w=_e(a.fl[1],-1,1)*.55,b=-_e(a.fl[0],-1,1)*.55,A=(ir(v)*(.035+f*.03)-f*.012)*u,M=ue(0,-d)*.02,x=v*.022*u,S=a.aimKind===0?a.wieldNow():0,C=_e(s,0,1);i>.001?a.windHeld=ue(a.windHeld,i):C<=.001&&(a.windHeld=0),a.ready=Oe(a.ready,0,t*4);let R=!!a.gunNow()&&(a.aimKind===2||a.aimKind===4),D=(S===1||S===2||R)&&a.shLong;a.shK=D&&a.mv?.slot===Fn?_e((a.drawU-Un)/(1-Un),0,1):Oe(a.shK,D?1:0,t*3);let N=Pt(0,1,a.shK),L=a.spanNow(),B=a.span[1]-a.span[0]>=.05?a.span[1]-a.span[0]:L?L[1]-L[0]:1,U=Mt(CM,PM,a.shUp),I=S===2?Mt(Mt(B<TM?Ic(1):AM,U,N),Ic(2),a.ready):S===1||R?Mt(Ic(1),U,N):Ic(S),z=0,J=1,k=0,K=I;a.tk=Oe(a.tk,S===2?1:0,t*7);let rt=S===1||S===2?Pt(0,1,a.tk):0;S&&(z=Pt(0,.3,C)*(1-Pt(.85,1,C)),C>.85&&(z=ue(z,a.windHeld)),i>.001?(z=ue(z,Pt(0,1,i)),J=1):J=C>0?Pt(Mt(.5,.55,rt),Mt(.88,.85,rt),C):1,k=Mt(Mt(-.55,.65,J),Mt(-.3,.45,J),rt),K=Mt(I,Mt(Hm(1,J),Hm(2,J),rt),z)),a.edgeTurn=N*(1-Pt(0,.35,z)),K+=a.clearGround(t,S?(1-z)*(1-N):0,N*(1-z))-N*(1-z)*(_-.12)*1.3,a.wrist0=K;let ct=C>0?1-C:1,wt=C>0?Pt(0,Om,ct)*(1-Pt(.45,1,ct)):0,Z=ue(i,C>0?a.windHeld*(1-Pt(0,Om,ct)):0),at=S?0:wt;a.hip.set(x,.26+A-M,.1*(1-J)*z*rt);let ut=v*(.75-f*.2)*u*m,It=.75-f*.42,tt=.15+M*6+ue(0,p)*It*u,mt=.15+M*6+ue(0,-p)*It*u,Zt=a.look;a.rot(li,_*.3+w*.3,v*(.07+f*.05)*u,a.roll+b*.3-v*.04*u),a.rot($s,_*.5+w*.5,-v*.06*u+Zt*.12+k*.4*z,b*.4+v*.03*u),a.rot(xn,_*.5+w*.6-at*.15,-v*(.12+f*.08)*u-at*.5+Zt*.13+k*.8*z,b*.4),a.rot(Ks,-_*.5+w*.7-d*.08,at*.25-k*z+Zt*.3,b*.5),a.rot(Dn,-_*.4+w*.5+ue(0,-d)*.25+g*.02+ls(a.phase*2)*.035*u,di(a.time*.7+a.seed)*.12*(1-u)*(a.lookYaw!==null?.35:1)+Zt*.45,0),a.rot(Xr,-_*.3-ut-tt*.5,0,-.04),a.rot(Qp,tt),a.rot(jp,-tt*.5+ue(0,-ut)*.5),a.rot(Yr,-_*.3+ut-mt*.5,0,.04),a.rot(tm,mt),a.rot(em,-mt*.5+ue(0,ut)*.5);let Lt=Wm+(a.armoured?qm:0)+ue(0,d)*.25+ir(b)*.8+ir(w)*.5,te=-_*.9,ce=a.cloaked?.25:1,Xt=ut*(.8+f*.3)*ce,Ne=Qu+f*.7*ce,Me=te+Xt,Te=te-Xt,ie=-Ne-ue(0,-ut)*.5*ce,Ie=-Ne-ue(0,ut)*.5*ce;a.beside=Oe(a.beside,a.hung[0]&&a.drawSlot!==0?1:0,t*5),a.beside>0&&(Me-=Xt*a.beside,ie=Mt(ie,-Qu,a.beside));let Ce=S?0:Z;Te=Mt(Te,-1.7+_,at)+Ce*.3,Ie=Mt(Ie,-.1,at)-Ce*1.2;let we=Lt,Q=-Lt,Ut=0;if(S){let $=Te*.6,Dt=-.35;S===3&&($=Te*.2-.35,Dt=-1.25),N>0&&($=Mt($,EM,N),Dt=Mt(Dt,RM,N));let Rt=Mt(Mt(-.65,-2.6,J),Mt(-1.5,-.45,J),rt),Ft=Mt(Mt(-.55,.75,J),Mt(.02,.3,J),rt),P=Mt(Mt(-.12,-.9,J),Mt(-.08,-1.75,J),rt);if(Te=Mt($,Rt,z),we=Mt(Lt,Ft,z),Ie=Mt(Dt,P,z),rt>0){let T=z*rt;Me=Mt(Me,Mt(-1.45,-1,J),T),Q=Mt(-Lt,.55,T),ie=Mt(ie,Mt(-.9,-1.4,J),T)}}let F=o&&!o.wield&&!o.place?o.hold:"";if(a.holdGrip=Oe(a.holdGrip,F==="Grip"?1:0,t*6),a.holdHug=Oe(a.holdHug,F==="Hug"?1:0,t*6),a.holdLug=Oe(a.holdLug,F==="Lug"?1:0,t*6),a.holdLug>.001){let $=Pt(0,1,a.holdLug);Te=Mt(Te,-.5+v*.06*u,$),Ie=Mt(Ie,-1,$),we=Mt(we,.3,$)}if(a.holdGrip>.001){let $=Pt(0,1,a.holdGrip);Te=Mt(Te,-.75,$),Ie=Mt(Ie,-1.05,$),we=Mt(we,.05,$)}if(a.holdHug>.001){let $=Pt(0,1,a.holdHug);Me=Mt(Me,-.5,$),Te=Mt(Te,-.5,$),ie=Mt(ie,-1,$),Ie=Mt(Ie,-1,$),Q=Mt(Q,.32,$),we=Mt(we,-.32,$)}if(a.shieldBlend=Oe(a.shieldBlend,a.shieldUp&&a.guard&&a.aimKind===0?1:0,t*6),a.shieldBlend>.001){let $=Pt(0,1,a.shieldBlend);Me=Mt(Me,Lc[0],$),Ut=Lc[1]*$,Q=Mt(Q,Lc[2],$),ie=Mt(ie,Lc[3],$)}if(a.shieldInHand=a.shieldBlend>.5,a.rot(Rn,Me,Ut,Q),a.rot(qr,ie),a.rot(vn,Te,0,we),a.rot(Cs,Ie),om(a,t),a.aimBlend>.001&&(a.aimTwist=am(a),a.aimOn===3)){let $=Pt(0,1,a.aimBlend),Dt=a.aimDraw,Rt=a.aimSpin;a.rot(Rn,Me,0,-Lt),a.rot(vn,Mt(Te,-1.9+.15*di(Rt)*Dt,$),0,Mt(Lt,1+.15*ls(Rt)*Dt,$)),a.rot(Cs,Mt(Ie,-.2,$))}let fe=a.aimTwist*Pt(0,1,a.aimBlend),Nt=a.hung[Ec],kt=.12+d*.1+a.lean*.2;a.tailShy=Oe(a.tailShy,Nt&&Nt.foot!==null&&Nt.foot<Xu&&a.drawSlot!==Ec?.4:0,t*2);for(let $=0;$<nm;$++){let Dt=di(a.time*3+a.seed-$*.7)*.16+di(a.phase-$*.6)*.2*u;a.rot(dc+$,$===0?kt:$<=3?-.09:.1,(Dt>0?Dt*(1-a.tailShy):Dt)-b*.5)}if(ir(fe)>.001){let $=dn(0,-fe*.5);a.q[Ks].premultiply($),a.q[Dn].premultiply($)}a.ext?.(a),a.root.makeRotationY(a.yaw+fe),a.fk(),Rm(a,t),a.armsOut(),lm(a,t),Lm(a,t),a.hands(),a.place(t,r),this.dangleStep(t)}torso(){this.from=[0,1,2].map(t=>this.g[t].clone().multiply(xe().makeTranslation(-qt[t].x,-qt[t].y,-qt[t].z))),this.to=this.from.map(t=>t.clone().invert())}outward(t,e,i){return i||this.outer?sa(i||this.outer,this.from,this.to)(t,e):vt()}armsOut(){if(this.stretch[0]=this.stretch[1]=1,!this.outer||this.aimBlend>0&&(this.aimOn===3||this.aimBlend>=1))return;if(this.torso(),this.holdHug>.001&&this.hugC){let e=this.hugHalf,i=Pt(0,1,this.holdHug),s=r=>vt((r?1:-1)*(Ci(e,zm)+.01),-.03,-e*.2-ue(0,e-zm)*.8).add(this.hugC);this.armOut(0,i,s(0)),this.armOut(1,i,s(1));return}if(this.holdLug>.001&&this.item?.hold==="Lug"){this.armOut(0,0,null),this.armOut(1,Pt(0,1,this.holdLug),this.lugPaw(),1);return}let t=this.shieldBlend>.001&&this.guard;this.armOut(0,t?Pt(0,1,this.shieldBlend):0,t?vt(...this.guard.paw).applyMatrix4(this.from[2]):null),this.shieldInHand&&this.guard&&this.holdShield(),this.armOut(1,0,null)}lugPaw(){let t=this.item.lug,e=GM+.012,i=jr(vn).u.clone(),s=i.setLength(i.length()+Dc).applyMatrix4(this.g[Cs]);s.y=ue(s.y,t+WM);let r=s.x,o=s.y-.13,a=s.y-t;for(let l=0;l<=4;l++){let c=Mt(a,o,l/4);if(!(c<.1))for(let h=3;h<=15;h++){let u=h*_n/18,f=this.outer.R(c,u),d=f*ls(u)-s.z;ir(d)<e&&(r=ue(r,f*di(u)+qi(e*e-d*d)))}}return s.x=r,s}holdShield(){let{paw:t,mid:e}=this.guard,i=this.gq[xn],s=jr(Rn).u.clone();s.setLength(s.length()+Dc).applyMatrix4(this.g[qr]).add(vt(e[0]-t[0],e[1]-t[1],e[2]-t[2]).applyQuaternion(i)),this.shield.makeRotationFromQuaternion(i).setPosition(s)}armOut(t,e,i,s=0){let r=t?vn:Rn,{l1:o,l2:a,axis:l}=jr(r),c=this.sleeve[t],h=this.gq[r].clone(),u=this.gq[r+1].clone(),f=l.clone().applyQuaternion(u),d=this.gp[r].clone(),m=this.gp[r+1].clone(),v=m.clone().addScaledVector(f,a),p=m.clone(),g=v.clone();this.armAt[t]={sh:d,el:p.clone(),qa:h.clone(),qf:u.clone(),f:1};let _=t===0&&!(s>0)&&!!this.hung[0]&&this.hangW>0,w=_&&e<=0,b=w?Cm(this,d,g,c):0;if(t===0&&!w&&(this.restTurn=-1),b>0){let M=dn(b);for(let x of[p,g])x.sub(d).applyQuaternion(M).add(d);m.copy(p),v.copy(g),h.premultiply(M),u.premultiply(M),f.applyQuaternion(M)}this.elbowOut(m,v,c,a,f,{w:e,goal:i,elbow:s>0?m.clone().lerp(i.clone().sub(d).multiplyScalar(o/(o+a)).add(d).add(vt(0,-.015,0)),s):null});let A=1;if(_){let M=p.clone(),x=g.clone();this.elbowOut(M,x,c,a,f,{w:e,goal:i,hip:!0});let S=w?this.hangW*(1-Pt(Yu,Zu,Ju(this,g))):Pt(0,.03,ue(x.distanceTo(v),M.distanceTo(m)));if(S>0){let[C]=w?this.elbowRest(d,x,c,o,a):this.elbowBy(d,x,vt(-.25,-1,-.35),-1,c,o,a,!0);m.copy(xc(m.sub(v),C.sub(x),S).add(x)),v.copy(x),A=m.distanceTo(v)/a}}e<=0&&b<=0&&m.distanceToSquared(p)<1e-6&&v.distanceToSquared(g)<1e-6||(e>0&&d.addScaledVector(this.tuck(d,m.clone().sub(d).normalize()),e),this.setArm(t,this.armAt[t]={sh:d,el:m,qa:h,qf:hi(f.normalize(),v.sub(m).divideScalar(a*A)).multiply(u),f:A}))}tuck(t,e){let i=Pt(-.8,-.25,e.y);if(i<=0)return vt();let s=t.clone().addScaledVector(e,-.045).applyMatrix4(this.to[2]);s.y=Ci(s.y,.72);let r=Math.hypot(s.x,s.z),o=r-(this.outer.R(s.y,Math.atan2(s.x,s.z))-Ku-.006);return o<=0||r<.01?vt():vt(-s.x,0,-s.z).transformDirection(this.from[2]).multiplyScalar(Ci(o,.05)*i)}elbowBy(t,e,i,s,r,o,a,l=!1){let c=e.clone().sub(t),h=ue(c.length(),.03),u=ue(1,h/(o+a));c.divideScalar(h);let f=i.clone().addScaledVector(c,-i.dot(c)).normalize(),d=c.clone().cross(f);d.x*s<0&&d.negate();let m=sa(this.outer,this.from,this.to),v=(x,S)=>{let C=m(x,S);return l?C.add(Rc(this,x.clone().add(C),S)):C},p=x=>{let S=f.clone().multiplyScalar(ls(x)).addScaledVector(d,di(x)),C=vt(),R=u,D=0,N=0;for(let L=0;D=h/2+R*R*(o*o-a*a)/(2*h),N=qi(ue(0,R*R*o*o-D*D)),C.copy(t).addScaledVector(c,D).addScaledVector(S,N),L!==3;L++){let B=v(C,r),U=v(C.clone().add(e).multiplyScalar(.5),r*.9).multiplyScalar(2);U.lengthSq()>B.lengthSq()&&(B=U);let I=B.length();if(I<.001)break;N+=I/ue(.4,S.dot(B)/I),R=ue(R,qi(D*D+N*N)/o)}return[C,R,.8*(R-1)+4*ue(0,R-km)+.45*x*x]},g=8,_=[],w=0;for(let x=0;x<=g;x++)_.push(p(x*.2)[2]),_[x]<_[w]&&(w=x);let b=w;if(w>0&&w<g){let x=_[w-1]+_[w+1]-2*_[w];x>1e-6&&(b+=(_[w-1]-_[w+1])/(2*x))}let[A,M]=p(b*.2);return M>Jr&&A.sub(e).setLength(a*Jr).add(e),[A,M]}elbowRest(t,e,i,s,r){let o=this,a=e.clone().sub(t),l=ue(a.length(),.03),c=ue(1,l/(s+r)),h=(s*s+r*r)/2,u=(s*s-r*r)/(2*l);a.divideScalar(l);let f=Vm.clone().addScaledVector(a,-Vm.dot(a)).normalize(),d=f.clone().cross(a),m=qi(ue(0,c*c*s*s-(l/2+u*c*c)**2)),v=ue(m,.2),p=sa(o.outer,o.from,o.to),g=I=>{let z=l*l/4+I*I;return 2*z/(h+qi(ue(0,h*h-4*u*u*z)))},_=(I,z)=>t.clone().addScaledVector(a,l/2+u*g(z)).addScaledVector(I,z),w=I=>f.clone().multiplyScalar(ls(I)).addScaledVector(d,di(I)),b=(I,z,J)=>{let k=p(I,z);k.add(Rc(o,I.clone().add(k),z));let K=k.length();return K<1e-5?0:K/ue(.4,J.dot(k)/K)},A=(I,z)=>{let J=_(I,z);return ue(b(J,i,I),b(J.clone().add(e).multiplyScalar(.5),i*.9,I)*2)},M=I=>{let z=w(I),J=m,k=v,K=A(z,J),rt=0;if(K>0){let Z=A(z,k);if(Z>0)J=k,K=0,rt=Z;else for(let at=0;at<6;at++){let ut=(J+k)/2,It=A(z,ut);It>0?(J=ut,K=It):k=ut}}let ct=Ci(k,J+K),wt=qi(g(ct));return[ct,.8*(wt-1)+4*ue(0,wt-km)+.45*I*I+4*rt]},x=9,S=1.6/(x-1),C=o.restTurn<0;C?o.restBad=Array.from({length:x},(I,z)=>M(z*S)[1]):(o.restNext=(o.restNext+1)%x,o.restBad[o.restNext]=M(o.restNext*S)[1]);let R=Ci(...o.restBad),D=0,N=0;o.restBad.forEach((I,z)=>{let J=Pc((R-I)/qM);D+=J,N+=J*z*S}),N/=D,o.restTurn=C?N:Oe(o.restTurn,N,XM*o.dt);let L=M(o.restTurn)[0];o.restOut=C?L:Oe(o.restOut,L,YM*o.dt);let B=qi(g(o.restOut)),U=_(w(o.restTurn),o.restOut);return B>Jr&&U.sub(e).setLength(r*Jr).add(e),[U,B]}elbowOut(t,e,i,s,r,o){Xm(this.outer?sa(this.outer,this.from,this.to):()=>vt(),t,e,i,s,r,o.hip&&this.hung[0]?{...o,hang:(a,l)=>Rc(this,a,l)}:o)}setArm(t,e){let i=t?vn:Rn,{l1:s,axis:r}=jr(i),o=e.el.clone().sub(e.sh),a=ue(o.length(),.02);this.stretch[t]=a/s,this.g[i].copy(ju(e.qa,r,o.divideScalar(a),a/s)).setPosition(e.sh);let l=e.qf.clone().normalize(),c=e.f??1;this.g[i+1].copy(ju(l,r,r.clone().applyQuaternion(l).normalize(),c,qi(c))).setPosition(e.el)}place(t,e){let i=this.item,s=this.held;if(!i)return;let r=vt(di(this.yaw),0,ls(this.yaw)),o=i.bb;if(i.wield){s.copy(this.gripAt(this.slideShown)).multiply(this.inGrip);return}if(i.place){mm(this,i,e||{draw:0,aiming:!1},r,t);return}let a=Qn(fn.clone().cross(r),fn,r),l=(o[1]+o[4])/2,c=ue(0,-o[1]);if(i.hold==="Fist"){let u=this.gripAt(this.slide),f=ln(u,1),d=o[3]-o[0]>o[5]-o[2],m=ue(o[3]-o[0],o[5]-o[2])*.5,v=m<=.15?m:.06,p=Qn(ln(u,0),ln(u,2).negate(),f);d&&p.multiply(Zr(-_n/2)),this.heldSpan=Gm(this.heldSpan,[v-m,v+m])?this.heldSpan:[v-m,v+m,v,v+m,0],s.copy(p).setPosition(Fe(u).addScaledVector(f,v).sub(vt((o[0]+o[3])/2,l,(o[2]+o[5])/2).applyMatrix4(p)));return}if(i.hold==="Lug"){let u=jr(vn).u.clone(),f=u.setLength(u.length()+Dc).applyMatrix4(this.g[Cs]).applyMatrix4(this.root);f.y-=i.lug,s.copy(i.side?Zr(this.yaw+_n/2):a).setPosition(f);return}if(i.hold==="Hug"){let u=ue(o[3]-o[0],o[5]-o[2])*.5,f=l+c,d=0;for(let v=-2;v<=2;v++){let p=Bm+f*.5*v;p>.2&&p<.72&&(d=ue(d,this.outer?.R(p,0)??.2))}this.hugHalf=u,this.hugC=vt(0,Bm,d+u+.005);let m=this.hugC.clone().applyMatrix4(this.root);m.y-=l,s.copy(a).setPosition(m);return}let h=this.wrist(1);h.y+=.05+c,s.copy(a).setPosition(h)}hungAt(t){let e=this.hung[t];return e?this.root.clone().multiply(e.at):null}dangleStep(t){for(let[e,i]of this.dangles)if(this.item===e)i.step(t,this.held);else{let s=this.hung.find(r=>r?.it===e);s&&i.step(t,this.hungAt(s.slot))}}carry(t,e,i){let s=t.hang.slot,r=e>=1;this.stowing=i,r?(this.take(t),this.hang(s,null)):(this.hang(s,t),this.take(null)),this.drawSlot=!r&&e>0?s:-1,this.drawU=_e(e,0,1)}},jr=n=>{let t=qt[n+1].clone().sub(qt[n]),e=t.length();return{u:t,l1:e,l2:e+Dc,axis:t.clone().divideScalar(e)}};function sa(n,t,e){let i=(s,r,o)=>{let a=r.clone().applyMatrix4(e[s]);if(a.y>.72)return vt();let l=Math.atan2(a.x,a.z),c=n.R(a.y,l)-qi(a.x*a.x+a.z*a.z)+o;if(c<=0)return vt();let h=di(l)*c,u=ls(l)*c,f=t[s].elements;return vt(f[0]*h+f[8]*u,f[1]*h+f[9]*u,f[2]*h+f[10]*u)};return(s,r)=>{let o=s.clone().applyMatrix4(e[1]).y,a=o>qt[xn].y-.07?2:o>qt[$s].y-.07?1:0,l=i(a,s,r);return a===0?l:i(a-1,s,r).lerp(l,Pt(qt[a].y-.07,qt[a].y+.07,o))}}function Xm(n,t,e,i,s,r,{w:o=0,goal:a=null,hang:l=null,elbow:c=null}={}){let h=e.clone();e.add(n(e,i+.004)),l&&e.add(l(e,i)),o>0&&(e.lerp(a,o),t.add(e).sub(h)),c&&t.lerp(c,o);let u=()=>t.clone().add(e).multiplyScalar(.5);for(let f=0;f<4;f++){t.add(n(t,i)),t.addScaledVector(n(u(),i*.9),2),l&&(t.add(l(t,i)),t.addScaledVector(l(u(),i*.9),2));let d=t.clone().sub(e),m=d.length();m>.001?d.divideScalar(m):d.copy(r).negate(),t.copy(e).addScaledVector(d,s)}}function ju(n,t,e,i,s=1){let r=qi(ue(.05,i*i-s*s*(1-t.y*t.y)))/ir(t.y),o=vt(t.x*s,t.y*r,t.z*s).normalize().applyQuaternion(n).normalize();return xe().makeRotationFromQuaternion(new Re().setFromUnitVectors(o,e).multiply(n).normalize()).multiply(xe().makeScale(s,r,s))}function Ym(n,t,e){let i=[xe(),xe(),xe()],s=sa(n,i,i),r=[],o=(a,l,c)=>c.setPosition(l.clone().sub(a.clone().applyMatrix4(c)));for(let a=0;a<2;a++){let l=a?vn:Rn,c=qt[l],{u:h,l1:u,l2:f,axis:d}=jr(l),m=dn(0,0,(a?1:-1)*(Wm+(e?qm:0))),v=m.clone().multiply(dn(-Qu)),p=h.clone().applyQuaternion(m).add(c),g=d.clone().applyQuaternion(v),_=p.clone().addScaledVector(g,f);Xm(s,p,_,t[a],f,g);let w=p.clone().sub(c),b=w.length();r.push(o(c,c,ju(m,d,w.divideScalar(b),b/u)),o(qt[l+1],p,xe().makeRotationFromQuaternion(new Re().setFromUnitVectors(g,_.sub(p).divideScalar(f)).multiply(v))))}return r}var tf=(n,t,e,i=.5)=>{let s=n%(t+e+i);return s<t?{wind:s/t,punch:0}:s<t+e?{wind:0,punch:1-(s-t)/e}:{wind:0,punch:0}};var ef=["Body","Legs","Chest","Coat","Waist","Neck","Outer","Hands","Feet","Head","Band","Mark","Back"],JM=.052;var Km=4,Qm=(n,t,e)=>{let i=new Int8Array(e);for(let s=0;s<e;s++){let r=0;for(let o=1;o<4;o++)t[s*4+o]>t[s*4+r]&&(r=o);i[s]=n[s*4+r]}return i},nf=n=>n.pieces??=n.parts.map((t,e)=>{let i=n.g.filter(s=>s.pt===e);return{w:n,g:i,layer:t.l,rank:t.r,soft:!!t.s,over:!!t.o,geo0:Jo(i.map(s=>({P:s.rest,N:s.nor0,ix:s.idx,bi:s.bi,bw:s.bw,R:s.reg,top:s.top})))}});function sf(n,t,e,i,s){for(let r=0;r<i.length;r++)s(i[r])&&n.push([t[r*3],t[r*3+1],t[r*3+2]]);for(let r=0;r<e.length;r+=3)for(let o=0;o<3;o++){let a=e[r+(3-o)%3],l=e[r+2-o];if(!s(i[a])&&!s(i[l]))continue;let c=t[a*3],h=t[a*3+1],u=t[a*3+2],f=t[l*3]-c,d=t[l*3+1]-h,m=t[l*3+2]-u,v=Math.min(12,Math.sqrt(f*f+d*d+m*m)/.007|0);for(let p=1;p<=v;p++)if(s(i[p*2<=v?a:l])){let g=p/(v+1);n.push([c+f*g,h+d*g,u+m*g])}}return n}var Jm=n=>n===9||n===10||n===11,$m=n=>n===Km;function jm(n,t){let e=[...t].filter(w=>!w.shield).sort((w,b)=>ef.indexOf(w.slot)-ef.indexOf(b.slot)),i=t.find(w=>w.shield),s=w=>ef.indexOf(w.slot),r=n.skin.map((w,b)=>{let A=new Set;for(let M of e)if(M.cover?.[b])for(let x of M.cover[b])A.add(x);return A.size?Rp(w.idx,A):w.idx}),o=(w,b,A)=>e.some(M=>s(M)<s(w)&&nf(M).some(x=>x.soft&&!x.over&&b(x.layer)&&x.g.some(S=>S.reg.some(A)))),a=[];for(let w of e){let b=nf(w).some(M=>M.over),A=b&&(w.slot==="Neck"?o(w,M=>M<=Gi.Belt,M=>M===0):o(w,M=>M===Gi.Body||M===Gi.Sleeve,M=>M===1||M===2));for(let M of nf(w)){let x=b&&M.over!==A;for(let S of M.g)S.off=x;x||(M.geo=M.geo0,a.push(M))}}let l=a.filter(w=>w.soft),c=e.some(w=>w.slot==="Chest"),h=(()=>{let w=new Float32Array(3648);return n.skin.forEach((b,A)=>mu(b.pos,r[A],b.top,w)),w})(),u=w=>{if(w.geo.tab)return w.geo.tab;let b=new Float32Array(3648);for(let A of w.geo.s)mu(A.P,A.ix,A.top,b,!0);return w.geo.tab=b},f=w=>new rc(Ep(Tp([h,...l.filter(b=>b.layer<w).map(u)]))),d=()=>Wp(l).map(w=>Math.max(JM,w));Hp(l,()=>Ym(f(Gi.Neck),d(),c),n.arms??=Vp(n.skin));for(let w of a)w.g.forEach((b,A)=>{let M=w.geo.s[A];M.P===b.rest?(b.pos.set(b.rest),b.nor.set(b.nor0)):(b.pos.set(M.P),b.nor.set(M.N)),b.draw=M.ix});let m={skin:r,outer:f(Gi.Neck),sleeve:d(),cloaked:Gp(l),armoured:c,back:null,guard:null,shieldPts:[]},v,p,g;Object.defineProperty(m,"full",{enumerable:!0,get:()=>v??=f(Gi.Off)});let _=w=>{let b=[];if(n.skin.forEach((A,M)=>sf(b,A.pos,r[M],A.top,w)),w===$m)for(let A of n.more||[])sf(b,A.pos,A.idx,A.top,()=>!0);for(let A of a)if(w!==Jm||A.layer<Gi.Neck)for(let M of A.geo.s)sf(b,M.P,M.ix,M.top,w);return b};if(m.headPts=()=>p??=_($m),m.legPts=()=>g??=_(Jm),i){let w=i.pts??=Jp(i.g),b=a.flatMap(x=>x.geo.s.flatMap(S=>oc(S.P,S.ix,C=>S.top[C]===Km)));m.back=$p(f(Gi.Off),w,b),m.guard=Kp(m.outer,w,m.sleeve[0]);let A=new Gt().makeRotationX(m.back.lean).setPosition(0,m.back.y+.55,-m.back.off).multiply(new Gt().makeRotationY(Math.PI)),M=new H;m.shieldPts=w.map(x=>M.set(...x).applyMatrix4(A).toArray())}return m}var rf=(n,t,e,i)=>{let s=new Float32Array(e*3);for(let r=0;r<e;r++)for(let o=0;o<3;o++)s[r*3+o]=n[r*t+o]/i;return s};function Uc(n,t){let e=n instanceof Uint8Array?n:new Uint8Array(n);e[0]===31&&e[1]===139&&(e=Mp(e));let i=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(e.subarray(4,4+i))),r=4+i,o=([u,f])=>e.subarray(r+u,r+u+f),a=(u,f,d)=>{let m=new Uint8Array(f*d);return kn.decodeVertexBuffer(m,f,d,o(u)),m},l=(u,f,d)=>new Int16Array(a(u,f,d).buffer),c=(u,f)=>rf(new Int8Array(a(u,f,4).buffer),4,f,127),h=s.g.map(u=>{let f=u.n,d=new Uint8Array(u.ni*4);kn.decodeIndexBuffer(d,u.ni,4,o(u.i));let m=new Uint32Array(d.buffer),v=t?16e3:8e3,p=rf(l(u.p,f,8),4,f,v),g=c(u.q,f),_={n:f,name:u.name||"",mat:u.mat??0,pt:u.pt||0,cape:u.cape||0,idx:m,draw:m,rest:p,pos:p.slice(),nor0:g,nor:g.slice(),col:a(u.c,f,4)};if(t){if(u.b1!==void 0){_.bi=new Uint8Array(f*4),_.bw=new Uint8Array(f*4);for(let w=0;w<f;w++)_.bi[w*4]=u.b1,_.bw[w*4]=255}else _.bi=a(u.b,f,4),_.bw=a(u.w,f,4);if(_.top=Qm(_.bi,_.bw,f),s.parts?.[u.pt]?.s){let w=a(u.q,f,4);_.reg=new Uint8Array(f);for(let b=0;b<f;b++)_.reg[b]=w[b*4+3]}}if(u.t){let w=l(u.t,f,4);_.uv=new Float32Array(f*2);for(let b=0;b<f*2;b++)_.uv[b]=w[b]/u.tk}return u.mp&&(_.pos2=rf(l(u.mp,f,8),4,f,v),_.nor2=c(u.mq,f)),u.fur&&(_.fur=[_.col,...u.fur.map(w=>a(w,f,4))]),_});return s.cover&&(s.cover=s.cover.map(u=>{let f=o(u),d=[];for(let m=0;m<f.length*8;m++)f[m>>3]>>(m&7)&1&&d.push(m);return d})),{h:s,g:h}}var Fc=(n,t)=>new Ge(t>65535?Uint32Array.from(n):Uint16Array.from(n),1);function pi(n,t){let e=new oi;return e.setAttribute("position",new Ge(n.pos,3)),e.setAttribute("normal",new Ge(n.nor,3)),e.setAttribute("aCol",new Ge(n.col,4,!0)),n.uv&&e.setAttribute("uv",new Ge(n.uv,2)),t&&(e.setAttribute("skinIndex",new Ge(n.bi,4)),e.setAttribute("skinWeight",new Ge(n.bw,4,!0))),e.setIndex(Fc(n.idx,n.n)),e}function ra(n){let t=pi(n,!0),e=n.n,i=new Uint8Array(e*4);for(let s=0;s<e;s++)i[s*4]=217,i[s*4+2]=n.col[s*4+3]*2,i[s*4+3]=64;return t.setAttribute("aMat",new Ge(i,4,!0)),t}function Oc(n){let t=new Uint8Array(n),e=new DataView(n).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),s=([r,o])=>t.subarray(4+e+r,4+e+r+o);return{mats:i.mats,tex:r=>{let o="";for(let a of s(i.tex[r]))o+=String.fromCharCode(a);return"data:image/webp;base64,"+btoa(o)},rat(r){let o=Uc(s(i.rats[r]),!0);return o.lid=o.h.fur.map(a=>((a*.9)**2.2).toFixed(3)).join(),o}}}var cs=null;function $M(){if(cs)return cs;let n=128,t=new Uint8Array(n*n*4),e=Math.imul,i=(a,l,c,h)=>{let u=e((a%c+c)%c,374761393)+e((l%c+c)%c,668265263)+e(h,1274126177)>>>0;return u=e(u^u>>>13,1274126177)>>>0,((u^u>>>16)&65535)/65535},s=(a,l,c)=>a+(l-a)*c,r=(a,l,c,h)=>{let u=Math.floor(a),f=Math.floor(l),d=a-u,m=l-f;return d=d*d*(3-2*d),m=m*m*(3-2*m),s(s(i(u,f,c,h),i(u+1,f,c,h),d),s(i(u,f+1,c,h),i(u+1,f+1,c,h),d),m)},o=(a,l,c,h)=>r(a*c,l*c,c,h)*.55+r(a*c*2,l*c*2,c*2,h+7)*.29+r(a*c*4,l*c*4,c*4,h+13)*.16;for(let a=0;a<n;a++)for(let l=0;l<n;l++){let c=(a*n+l)*4,h=l/n,u=a/n;t[c]=o(h,u,4,1)*255,t[c+1]=o(h,u,8,31)*255,t[c+3]=255}return cs=new zs(t,n,n,zn),cs.wrapS=cs.wrapT=gs,cs.minFilter=cs.magFilter=gn,cs.needsUpdate=!0,cs}var KM=`precision highp int;
in vec2 aId;uniform vec4 fa,fb;uniform vec3 vel;uniform float cnt,T,H2;
out vec2 v_q;out vec3 v_s;out float v_a,v_h;flat out int v_k;flat out vec2 v_c;
uint pcg(uint v){uint s=v*747796405u+2891336453u;uint w=((s>>((s>>28u)+4u))^s)*277803737u;return(w>>22u)^w;}
float rnd(uint n){return float(pcg(n)>>8u)/16777215.;}
vec4 rnd4(uint i,uint sd,uint st){uint h=pcg(i^pcg(sd+st*9973u));return vec4(rnd(h),rnd(h+1u),rnd(h+2u),rnd(h+3u));}
vec3 swirl(vec3 p){return vec3(sin(p.y*1.7+p.z),sin(p.z*1.3+p.x*.7)*.4,cos(p.y*1.9+p.x));}
void main(){
  uint idx=uint(aId.x+.5);int kind=int(aId.y+.5);uint sd=uint(fb.y);
  vec4 r=rnd4(idx,sd+uint(kind)*131u,0u),r2=rnd4(idx,sd+uint(kind)*131u,1u);
  float s=length(modelMatrix[1].xyz),level=fb.x,H0=fa.z*s,W0=fa.w*s;vec3 o=modelMatrix[3].xyz;mat3 B=mat3(modelMatrix);
  mat4 IV=inverse(viewMatrix);vec3 cr=IV[0].xyz,cu=IV[1].xyz,cb=IV[2].xyz,eye=IV[3].xyz;
  vec2 c=uv*2.-1.;vec3 wp;v_k=kind;v_h=1.;v_s=vec3(0.);v_c=vec2(0.,1.);
  if(kind==6){float R=max(max(fa.x,fa.y)*s+W0,H0*.6)*1.25;wp=o+vec3(0.,H0*.42,0.)+(cr*c.x+cu*c.y)*R+cb*R*.5;v_q=c;v_a=level*(.9+.1*sin(T*9.+fb.y));}
  else if(kind==2){
    float on=smoothstep(r.w*.8,r.w*.8+.2,level),core=H0*.8,spread=max(max(fa.x,fa.y)*s+W0*.6-core*.5,0.)/max(max(fa.x,fa.y)*s,.01);
    float a=float(idx)*2.39996+fb.y,q=sqrt((float(idx)+.25+.3*r.x)/cnt);
    vec3 b=o+B*vec3(cos(a)*fa.x*q,0.,sin(a)*fa.y*q)*clamp(spread,.15,1.3);
    float big=mix(1.-q,r2.x,.4),k=mix(.72,1.12,big)*mix(.25,1.,on),H=H0*(mix(2.5,3.4,smoothstep(.66,.85,H0))-.45*smoothstep(.9,1.5,H0))*k,W=H*.5*mix(.88,1.08,r2.y);
    vec3 tip=vec3(0.,H,0.)-vel*H*.13,ax=normalize(tip),tc=normalize(eye-b),side=normalize(cross(ax,tc));
    wp=b-ax*H*.10+tip*uv.y-vel*.05*uv.y*uv.y*H+side*(uv.x-.5)*W+tc*.02;
    v_q=vec2(r.z>.5?uv.x:1.-uv.x,uv.y);v_s=vec3(r.zw*41.,r2.w*23.);v_a=on;
    v_c=vec2(mod(T*30.*clamp(sqrt(2.6/max(H,.1)),.8,1.9)+r2.w*64.,64.),.85+.3*r2.z);}
  else{
    float life=1.5*(1.+(r.x*2.-1.)*.35),ph=T/life+r.y,f=fract(ph),t=f*life;uint key=idx*7919u+uint(int(mod(floor(ph),65536.)));
    vec4 h=rnd4(key,sd,2u),h2=rnd4(key,sd,3u),hc=rnd4(key,sd,5u);float alive=smoothstep(hc.w-.08,hc.w+.02,level),a=h.y*6.2831853,q=sqrt(h.x)*.8;
    vec3 p=o+B*vec3(cos(a)*fa.x*q,0.,sin(a)*fa.y*q),dirn=vec3(h2.x*2.-1.,0.,h2.y*2.-1.);
    float eh=H0*1.3+.5;vec3 sw=swirl(p*2.+r2.xyz*11.+vec3(0.,f*4.,T*.5));
    p+=vec3(0.,H0*.15+eh*(.7*f+.4*f*f),0.)+dirn*eh*.28*f+sw*.16*eh*f-vel*t*.8;
    vec3 vd=normalize(vec3(dirn.x*.28,.9,dirn.z*.28)+sw*.3);
    float px=2.*length(eye-p)/(abs(projectionMatrix[1][1])*H2),w0=(.004+W0*.004)*(.6+.8*r2.z),w=max(w0,px*.7);
    vec3 al=normalize(vd-cb*dot(vd,cb)),s2=normalize(cross(al,cb));wp=p+al*c.y*max(w*2.,eh*.022*(1.2-f))+s2*c.x*w;v_q=c;
    v_h=(.95+.25*r2.w-.75*f)*(.75+.25*sin(T*(6.+6.*r.z)+r.w*30.));v_a=alive*(1.-smoothstep(.6,1.,f))*clamp(w0/w*1.3,.35,1.);if(v_a<=.001)wp=o;}
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,QM=`precision highp float;
in vec2 v_q;in vec3 v_s;in float v_a,v_h;flat in int v_k;flat in vec2 v_c;out vec4 O;
uniform sampler2D noise,f0,f1;uniform float T;
vec2 cell(float k,vec2 q){q=clamp(vec2(q.x,1.-q.y),vec2(.005),vec2(.995));return(vec2(mod(k,8.),floor(k/8.))+q)*.125;}
vec3 burn(float h){vec3 c=mix(vec3(.34,.016,0.),vec3(1.35,.17,.003),smoothstep(0.,.35,h));c=mix(c,vec3(2.6,.80,.03),smoothstep(.3,.72,h));return mix(c,vec3(3.9,1.9,.22),smoothstep(.8,1.14,h));}
vec3 ramp(float h){vec3 k=vec3(.6038,.0039,0.),t=vec3(2.9465,.0637,0.),e=vec3(12.8298,2.5372,.0732);vec3 c=mix(k*.35,k,smoothstep(0.,.3,h));c=mix(c,t,smoothstep(.25,.65,h));c=mix(c,e,smoothstep(.65,1.,h));return c*smoothstep(0.,.18,h);}
vec3 show(vec3 c){c=clamp(c,0.,1.);return mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}
const vec3 BACK=vec3(.319,.275,.212);
void main(){vec3 rgb;float a;
  if(v_k==2){
    vec2 n=textureLod(noise,v_q*vec2(.55,.8)+v_s.xy*.13-vec2(0.,T*.9),0.).rg-.5,q=v_q+n*vec2(.035,.02)*smoothstep(.05,.4,v_q.y);
    float k0=floor(v_c.x),t=v_c.x-k0,k1=mod(k0+1.,64.);
    vec2 m0=(texture(f1,cell(k0,q)).gb-.502)*.2,m1=(texture(f1,cell(k1,q)).gb-.502)*.2,u0=cell(k0,q-m0*t),u1=cell(k1,q+m1*(1.-t));
    float A=texture(f0,u0).r,C=texture(f0,u1).r,ia=A*A,ic=C*C,I=mix(ia,ic,t)*1.6,hot=mix(ia*texture(f1,u0).r,ic*texture(f1,u1).r,t)*1.6/max(I,1e-4);
    I=max(I-.02,0.)*v_c.y*smoothstep(.08,.17,v_q.y);
    float d=textureLod(noise,vec2(q.x*1.5,q.y*1.1-T*.75)+n*.10+v_s.zy*.17,0.).g;I*=mix(1.,smoothstep(.18,.66,d)*1.8,.55);
    a=1.-exp(-I*3.3);rgb=burn(a*.82+hot*.32)*a*v_a;a*=v_a*.9;
  }else if(v_k==3){float d=length(v_q),e=exp(-d*d*2.5)*(1.-smoothstep(.8,1.,d));rgb=ramp(clamp(v_h,0.,1.2))*1.5*e*v_a;a=e*.45*v_a;}
  else{float d=length(v_q);a=0.;rgb=vec3(1.,.16,.01)*pow(max(1.-d,0.),2.4)*smoothstep(-.75,-.1,v_q.y)*v_a*.05;}
  a=clamp(a,0.,1.);O=vec4(max(show(rgb+(1.-a)*BACK)-(1.-a)*show(BACK),0.),a);}`,t0=(n,t,e)=>Math.min(e,Math.max(t,Math.round(n)));function e0(n,t,e){let i=.34+.56*e,s=.15+.2*e+.2*Math.min(t,.8),r=t*.62,o=(2*r+s*1.2)/(i*.8),a=t0(1.5+o*o,3,9),l=t0(4+6*e+3*r,5,26),c=[],h=[],u=[];for(let[A,M]of[[1,6],[a,2],[l,3]])for(let x=0;x<A;x++){let S=c.length/2;for(let C=0;C<4;C++)c.push(C&1,C>>1),h.push(x,M);u.push(S,S+1,S+3,S,S+3,S+2)}let f=new oi;f.setAttribute("position",new Ge(new Float32Array(c.length/2*3),3)),f.setAttribute("uv",new Ge(new Float32Array(c),2)),f.setAttribute("aId",new Ge(new Float32Array(h),2)),f.setIndex(u);let d=[],m=new Vs,v=[0,1].map(A=>{let M;d.push(new Promise(S=>M=S));let x=m.load(n(A),()=>M(),void 0,()=>M());return x.flipY=!1,x.colorSpace=Jn,x.minFilter=Si,x}),p={fa:{value:new ye(r,r,i,s)},fb:{value:new ye(0,2718,0,0)},vel:{value:new H},cnt:{value:a},T:{value:0},H2:{value:800},noise:{value:$M()},f0:{value:v[0]},f1:{value:v[1]}},g=new Ze(f,new ai({glslVersion:Fo,vertexShader:KM,fragmentShader:QM,uniforms:p,transparent:!0,depthWrite:!1,side:Nn,blending:bs,premultipliedAlpha:!0,forceSinglePass:!0}));g.frustumCulled=!1,g.renderOrder=9,g.matrixAutoUpdate=g.matrixWorldAutoUpdate=!1;let _=new H(NaN),w=new H,b=new H;return{o:g,ready:Promise.all(d),step(A,M){p.T.value+=A,p.fb.value.x=Math.min(1,p.fb.value.x+A/.5),w.setFromMatrixPosition(g.matrixWorld),b.copy(w).sub(_).divideScalar(A||1),b.lengthSq()<900||b.set(0,0,0),_.copy(w),M&&b.add(M),p.vel.value.lerp(b,Math.min(1,A*8))},tall(A){p.H2.value=A},free(){g.removeFromParent(),f.dispose(),g.material.dispose();for(let A of v)A.dispose()}}}var ei=(...n)=>new H(...n),jM=new Re,hs=ei(),of=ei(),eo=ei(),tS=new Re,Bc=[ei(-.38,.06,-.17),ei(0,.06,-.42),ei(.38,.06,-.17)],af=4.2,lf=1,n0=ei(0,-1,0),eS=n=>{let t=lf/af,e=n.dot(n0),i=t*e+Math.sqrt(1-t*t+t*t*e*e);return new Re().setFromUnitVectors(n,n.clone().multiplyScalar(i).addScaledVector(n0,-t).normalize())},oa=class{constructor(t,{arms:e=!1}={}){this.J=[],this.A=e?[0,1].map(r=>({k:r,bone:22+r*4,loc:t[22+r*4].clone().sub(t[2]),q:new Re,p:new H})):[];let i=(r,o,a,l,c,h,u,f)=>{let d=t[r],m=a.clone().sub(d),v=m.length();m.divideScalar(v),this.J.push({bone:r,par:o,own:f,lean:f?eS(m):jM,loc:d.clone().sub(t[o]),axis:m,len:v,st:l,drag:c,gr:h,r:u,tail:a.clone(),prev:a.clone(),q:new Re,p:d.clone()})};for(let r=0;r<3;r++){let o=t[23+r*2],a=o.clone().sub(Bc[r]).normalize(),l=ei(Bc[r].x,0,Bc[r].z).normalize(),c=l.addScaledVector(a,-l.dot(a)).normalize(),h={o:o.clone().addScaledVector(c,-.045).sub(qt[0]),n:c,w:ei(),m:ei()};(!e||r===1)&&i(22+r*2,2,o,af,.6,lf,.035,h),i(23+r*2,22+r*2,Bc[r],af,.6,lf,.035,h)}i(28,4,t[28].clone().add(ei(0,-.24,0)),3,.5,.6,.02);let s=(r,o,a,l,c)=>({b:r,o:ei(o,a,l),r:c,w:ei()});this.balls=[s(0,0,.04,-.02,.2),s(1,0,.05,0,.19)];for(let[r,o]of[[9,10],[12,13]]){let a=qt[o].clone().sub(qt[r]).multiplyScalar(.5),l=qt[o+1].clone().sub(qt[o]).multiplyScalar(.5);this.balls.push(s(r,a.x,a.y,a.z,.085),s(o,l.x,l.y,l.z,.07))}this.byBone={};for(let r of this.A)this.byBone[r.bone]=r;this.fresh=!0}step(t,e,i){let s=e.g;for(let r of this.balls)r.w.copy(r.o).applyMatrix4(s[r.b]);for(let{own:r}of this.J)r&&(r.w.copy(r.o).applyMatrix4(s[0]),r.m.copy(r.n).applyQuaternion(e.gq[0]));for(let r of this.A)r.p.copy(r.loc).applyQuaternion(e.gq[2]).add(e.gp[2]),r.q.copy(e.gq[2]).multiply(Dm(e,r.k));for(let r of this.J){let o=this.byBone[r.par],a=o?o.q:e.gq[r.par],l=o?o.p:e.gp[r.par];r.p.copy(r.loc).applyQuaternion(a).add(l);let c=tS.copy(a).multiply(r.lean);this.fresh&&(r.tail.copy(r.axis).applyQuaternion(c).multiplyScalar(r.len).add(r.p),r.prev.copy(r.tail)),r.tail.z-=i*t,r.prev.z-=i*t,of.copy(r.axis).applyQuaternion(c),hs.copy(r.tail).addScaledVector(eo.copy(r.tail).sub(r.prev),1-r.drag).addScaledVector(of,r.st*t),hs.y-=r.gr*t;let h=()=>{hs.sub(r.p).normalize().multiplyScalar(r.len).add(r.p)};h();for(let u of this.balls){eo.copy(hs).sub(u.w);let f=u.r+r.r,d=eo.length();d<f&&d>1e-5&&(hs.copy(u.w).addScaledVector(eo,f/d),h())}if(r.own){let u=eo.copy(hs).sub(r.own.w).dot(r.own.m)-r.r;u<0&&(hs.addScaledVector(r.own.m,-u),h())}r.prev.copy(r.tail),r.tail.copy(hs),r.q.setFromUnitVectors(of,eo.copy(hs).sub(r.p).normalize()).multiply(c),this.byBone[r.bone]=r}this.fresh=!1}write(t,e){for(let i of[...this.A,...this.J])t[i.bone].matrixWorld.makeRotationFromQuaternion(i.q).setPosition(i.p).premultiply(e)}};var Pi=(n,t,e)=>n<t?t:n>e?e:n,s0=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,kc=new Gt,i0=n=>Math.atan2(Math.sin(n),Math.cos(n)),zc=new Map,r0=(n,t)=>(zc.has(n)||zc.set(n,fetch(n+"/index.json"+(t?"?v="+t:"")).then(e=>{if(!e.ok)throw e.status;return e.json()}).catch(e=>{throw zc.delete(n),e})),zc.get(n)),cf=(n,t,e,i)=>fetch(`${n}/${e}.gz?v=${t.fp}`).then(s=>{if(!s.ok)throw s.status;return s.arrayBuffer()}).then(s=>Uc(s,i));function hf(n,{label:t,step:e,tilt:i=.1,tilts:s=[-.12,.75],click:r,yaw:o=0,floor:a=!0}){let l=document.createElement("canvas");l.tabIndex=0,l.setAttribute("role","img"),l.setAttribute("aria-label",t),l.style.touchAction="pan-y";let c=new Or({canvas:l,alpha:!0,antialias:!0,powerPreference:"high-performance"});c.outputColorSpace=pn,c.toneMapping=On,c.shadowMap.enabled=!0,c.shadowMap.type=is;let h=new Bs,u=new mn(24,1,.1,60),f=ic(h,{shadow:1024,half:[2.2,2.2]}),d=new An;h.add(d),a||(h.children.find(U=>U.material?.type==="ShadowMaterial").visible=!1);let m={cv:l,gl:c,scene:h,cam:u,key:f,turn:d,yaw:o,tilt:i,vel:0,dead:!1,T:0,view:{y:.56,h:1.3,w:.55},want:{y:.56,h:1.3,w:.55}},v=0,p=0,g=!1,_=!0,w=!0,b=0,A=!1,M=null,x=U=>{let I=U?1-Math.exp(-U*7):1;for(let K in m.view)m.view[K]+=(m.want[K]-m.view[K])*I;let z=Math.tan(u.fov*Math.PI/360),J=m.view,k=Math.max(J.h/2/z,J.w/z/u.aspect)+.35;u.position.set(0,J.y+Math.sin(m.tilt)*k,Math.cos(m.tilt)*k),u.lookAt(0,J.y,0),u.updateMatrixWorld()},S=()=>{d.rotation.y=m.yaw,d.updateMatrixWorld(),m.sync?.(),c.render(h,u)},C=()=>{let U=n.clientWidth||360,I=n.clientHeight||360;U===v&&I===p||(v=U,p=I,c.setPixelRatio(Math.min(devicePixelRatio||1,2)),c.setSize(U,I,!1),u.aspect=U/I,u.updateProjectionMatrix(),x(0),g||S())},R=U=>{m.T+=U,!M&&Math.abs(m.vel)>.001&&(m.yaw+=m.vel*U,m.vel*=Math.exp(-U*4)),e(U,m),x(U)},D=U=>{if(m.dead||!_||!w||A){g=!1;return}requestAnimationFrame(D);let I=Pi((U-b)/1e3,0,.05);b=U,R(I),S()};m.go=()=>{if(!(m.dead||g||!_||!w)){if(A){S();return}g=!0,b=performance.now(),requestAnimationFrame(D)}},m.pause=()=>(A=!A,m.go(),A),m.wakeUp=()=>{A=!1,m.go()},m.snap=()=>(S(),l.toDataURL("image/png")),m.redraw=()=>{g||S()},m.fit=()=>{x(0)},m.tick0=R,m.shot=()=>(S(),l.toDataURL("image/jpeg",.92)),m.hold=U=>{_=!U&&!document.hidden,m.go()};let N=[[l,"pointerdown",U=>{if(!U.button){M={x:U.clientX,y:U.clientY,go:0},m.vel=0;try{l.setPointerCapture(U.pointerId)}catch{}}}],[l,"pointermove",U=>{if(!M)return;let I=U.clientX-M.x,z=U.clientY-M.y;M.x=U.clientX,M.y=U.clientY,M.go+=Math.abs(I)+Math.abs(z),m.yaw+=I*.011,m.vel=m.vel*.6+I*.011*60*.4,U.pointerType!=="touch"&&(m.tilt=Pi(m.tilt+z*.006,...s)),g||(x(0),S())}],[l,"pointerup",U=>{let I=M;M=null,I&&I.go<6&&(m.vel=0,r?.(U))}],[l,"pointercancel",()=>{M=null}],[l,"webglcontextlost",()=>m.dispose()],[document,"visibilitychange",()=>{_=!document.hidden,m.go()}]];for(let[U,I,z]of N)U.addEventListener(I,z,{passive:!0});let L=new ResizeObserver(C);L.observe(n);let B=new IntersectionObserver(U=>{w=U[0].isIntersecting,m.go()});return B.observe(n),m.drag=()=>!!M,m.show=()=>{C(),R(.016),S(),n.append(l),m.go()},m.dispose=()=>{if(!m.dead){m.dead=!0,L.disconnect(),B.disconnect();for(let[U,I,z]of N)U.removeEventListener(I,z);m.free?.(),h.traverse(U=>{U.geometry?.dispose(),U.material?.dispose?.(),U.skeleton?.dispose()}),c.dispose(),l.remove()}},m}var no=n=>(n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,n);function o0(n){let t=[],e=n.map(([s,r,o,a],l)=>{let c=new H(r,o,a);s>=0&&c.add(t[s]),t.push(c);let h=new es;return h.matrixAutoUpdate=h.matrixWorldAutoUpdate=!1,h.matrixWorld.makeTranslation(c.x,c.y,c.z),h}),i=new vs(e,t.map(s=>new Gt().makeTranslation(-s.x,-s.y,-s.z)));return{at:t,node:e,sk:i,skin:(s,r)=>{let o=no(new xs(s,r));return o.bindMode=Eo,o.bind(i,kc),o.matrixAutoUpdate=o.matrixWorldAutoUpdate=!1,o}}}function a0(n,t,e){let i=s0(),s={mad:0,hit:9,hx:0,angry:!1},r=0,o=0,a=0,l=0,c=0,h=0,u=2,f=-1,d=-9,m=0,v=0,p=0,g=_=>{let w=n.cv.getBoundingClientRect();w.width&&(m=(_.clientX-w.left)/w.width*2-1,v=1-(_.clientY-w.top)/w.height*2,d=p)};return addEventListener("pointermove",g,{passive:!0}),s.off=()=>removeEventListener("pointermove",g),s.poke=()=>{s.hit=0;let _=Math.random()<.5?-1:1;s.hx=_,e.flinch(_*.8,-1,.8)},s.look=(_,w)=>{m=_,v=w,d=p},e.ext=()=>{let _=new Re,w=(b,A,M)=>{e.q[b].multiply(_.setFromAxisAngle(l0,A)).multiply(_.setFromAxisAngle(c0,M))};w(3,l*.3,a*.3),w(4,l*.7,a*.6)},s.step=_=>{p+=_,s.hit+=_;let w=p-d>4,b,A;w?(b=Math.sin(p*.43)*.35,A=Math.sin(p*.31)*.1):(b=Math.atan2(m*1.1,1.5),A=-Math.atan2((v-.35)*.9,1.7));let M=i0(n.yaw);b=Math.abs(M)<1.5||w?Pi(i0(b-(w?0:M)),-1.1,1.1):0,A=Pi(A,-.4,.4);let x=Math.max(1,Math.ceil(_/.017)),S=_/x;for(let N=0;N<x;N++)r+=((b*.86-a)*46-r*9.5)*S,o+=((A*.8-l)*46-o*9.5)*S,a+=r*S,l+=o*S;let C=1-Math.exp(-_*22);c+=(Pi((b-a)*.9,-.42,.42)-c)*C,h+=(Pi((A-l)*.9,-.3,.3)-h)*C,t.uEye.value.set(c,h),(u-=_)<0&&(u=Math.random()<.15?.22:1.8+Math.random()*3.4,f=0);let R=0;f>=0&&(f+=_,R=Math.sin(Pi(f/.17,0,1)*Math.PI),f>.17&&(f=-1)),i&&(R=0),s.hit<.5&&(R=Math.max(R,1-Pi((s.hit-.28)/.22,0,1))),t.uLid.value=R,t.uShut.value=Pi((R-.3)*3,0,1);let D=s.hit<.35?0:s.angry?1:s.hit<2.4?.7:0;s.mad+=(D-s.mad)*Math.min(1,_*7),t.uMad.value=s.mad},s}var l0=new H(1,0,0),c0=new H(0,1,0);function h0(n,t,e){let i=n.h.it||{},s={};for(let c of i.parts||[])s[c.name]={rest:Ps(c.at),end:c.end};let r=n.g.map(c=>{let h={g:c,name:c.name,...s[c.name],k:0};if(c.name.endsWith("_lash")){let f=h.end/5;if(!c.bi){c.bi=new Uint8Array(c.n*4),c.bw=new Uint8Array(c.n*4);for(let d=0;d<c.n;d++){let m=Pi(c.pos[d*3+2]/f,0,5),v=Math.min(m|0,4),p=Math.round((m-v)*255);c.bi[d*4]=v,c.bi[d*4+1]=v+1,c.bw[d*4]=255-p,c.bw[d*4+1]=p}}h.bones=Array.from({length:6},()=>{let d=new es;return d.matrixAutoUpdate=d.matrixWorldAutoUpdate=!1,d}),h.o=no(new xs(pi(c,!0),t(c))),h.o.bindMode=Eo,h.o.bind(new vs(h.bones,h.bones.map((d,m)=>new Gt().makeTranslation(0,0,-f*m))),kc)}else h.o=no(new Ze(pi(c,!1),t(c)));return h.o.matrixAutoUpdate=h.o.matrixWorldAutoUpdate=!1,h}),o=(c,h)=>{if(!c.g.pos2||Math.abs(h-c.k)<.001)return;c.k=h;let u=c.o.geometry.attributes.position,f=c.o.geometry.attributes.normal,{rest:d,pos2:m,nor0:v,nor2:p}=c.g;for(let g=0;g<d.length;g++)u.array[g]=d[g]+(m[g]-d[g])*h,f.array[g]=v[g]+(p[g]-v[g])*h;u.needsUpdate=f.needsUpdate=!0},a=i.fire&&e?e0(e,.15,.6):null,l=i.fire&&new Gt().makeTranslation(...i.fire);return{list:r,fire:a,head:l,put(c,h,{live:u=null,chain:f=null,aiming:d=!1,left:m=null}={}){let v=f?.places();a&&a.o.matrixWorld.multiplyMatrices(h,c).multiply(l);for(let p of r){let g=p.o.matrixWorld,_=p.name;if(p.bones){v&&p.bones.forEach((w,b)=>w.matrixWorld.multiplyMatrices(h,v[b]));continue}if(p.end!==void 0){g.multiplyMatrices(h,v?.[_]||p.rest);continue}if(_==="line"){p.o.visible=!!m,m&&g.multiplyMatrices(h,m);continue}_==="ground"?p.o.visible=!1:_==="drawn"?p.o.visible=d:!_&&r.some(w=>w.name==="drawn")?p.o.visible=!d:_==="ArrowOne0"?p.o.visible=!!u?.at?.[_]:_.startsWith("Bolt_")&&(p.o.visible=!!u?.show?.[_]),g.multiplyMatrices(h,c),p.rest&&g.multiply(Bu(u,_,p.rest)),o(p,u?.shape?.[_]||0)}},still(c){let h=r.filter(m=>m.end!==void 0),u=h.length?new $r(h.map(m=>({name:m.name,at:m.rest,end:m.end}))):null;if(u)for(let m=0;m<240;m++)u.step(1/60,c);let f=c.clone().invert(),d=r.some(m=>m.name==="ground");this.put(kc,kc,{chain:u});for(let m of r)if(m.o.matrixWorldAutoUpdate=!0,m.name==="line"&&(m.o.visible=!1),d&&(m.o.visible=m.name==="ground"),m.bones){for(let v of m.bones)v.matrixWorld.premultiply(f);m.o.matrix.identity(),nS(m)}else m.o.matrix.copy(m.end!==void 0?m.o.matrixWorld.premultiply(f):m.o.matrixWorld)},free(){a?.free();for(let c of r)c.o.removeFromParent(),c.o.geometry.dispose(),c.o.skeleton?.dispose()}}}var nS=n=>{let{g:t}=n,e=n.o.geometry.attributes,i=new H,s=new H,r=new H,o=new Gt,a=n.end/5,l=new Float32Array(t.n*3),c=new Float32Array(t.n*3);for(let h=0;h<t.n;h++){i.set(0,0,0),s.set(0,0,0);for(let u=0;u<2;u++){let f=t.bi[h*4+u],d=t.bw[h*4+u]/255;d&&(o.copy(n.bones[f].matrixWorld),i.addScaledVector(r.fromArray(t.pos,h*3).setZ(r.z-a*f).applyMatrix4(o),d),s.addScaledVector(r.fromArray(t.nor,h*3).transformDirection(o),d))}i.toArray(l,h*3),s.normalize().toArray(c,h*3)}n.o=no(new Ze(pi({...t,pos:l,nor:c},!1),n.o.material)),n.g={...t,pos:l,nor:c}};async function iS(n,{base:t="m3d",v:e,id:i}){let s=await r0(t,e),r=s.items[i];if(!r)throw new Error("\u6CA1\u6709\u8FD9\u4EF6 "+i);let o=r.k==="wear",a=await cf(t,s,i,o&&!r.shield),l=!s0(),c=null,h=hf(n,{label:`${r.name}\u7684 3D \u6A21\u578B\uFF0C\u62D6\u52A8\u65CB\u8F6C`,floor:!1,tilt:.2,tilts:[-1.3,1.3],yaw:.55,step(S,C){l&&!C.drag()&&(C.yaw+=S*.55),c?.step(S)}}),u=kr(S=>`${t}/t${S}.webp?v=${s.fp}`,h.gl.capabilities.getMaxAnisotropy()),f=new H(9,9,9),d=new H(-9,-9,-9),m=new H,v=new An,p=o?null:h0(a,S=>Ts(s.mats[S.mat],u.get,s.det),S=>`${t}/fire${S}.webp?v=${s.fp}`),g=(S,C)=>{for(let R=0;R<C.n;R++)m.fromArray(C.pos,R*3),S&&m.applyMatrix4(S),f.min(m),d.max(m)};if(o)for(let S of a.g)a.h.parts?.[S.pt].o||(v.add(no(new Ze(pi(S,!1),Ts(s.mats[S.mat],u.get,s.det)))),g(null,S));let _=o?!1:(S=>S[5]-S[2]>Math.max(S[3]-S[0],S[4]-S[1])*1.6||(a.h.it?.place||a.h.it?.wield)&&S[4]-S[1]<.5*Math.min(S[3]-S[0],S[5]-S[2]))(a.h.it?.bb||[0,0,0,1,1,1]),w=_?new Gt().makeRotationZ(-.5).multiply(new Gt().makeRotationX(-Math.PI/2)):new Gt;if(p){p.still(w);for(let S of p.list)v.add(S.o),S.o.visible&&g(S.o.matrix,S.g);if(c=p.fire){c.o.matrix.copy(p.head),c.o.matrixWorldAutoUpdate=!0,v.add(c.o);let S=new H(0,.8,0).transformDirection(w.clone().invert()).multiplyScalar(.8);m.set(...a.h.it.fire).add(S),f.min(m),d.max(m),await c.ready}}let b=f.clone().add(d).multiplyScalar(-.5),A=d.clone().sub(f),M=1/Math.max(A.x,A.y,A.z,.08);v.position.copy(b);let x=new An;if(x.add(v),_){x.rotation.set(-Math.PI/2,0,0);let S=new An;S.add(x),S.rotation.z=-.5;let C=new An;C.add(S),C.scale.setScalar(M),h.turn.add(C)}else x.scale.setScalar(M),h.turn.add(x);if(h.want={y:0,h:1.16,w:.58},h.view={...h.want},h.free=()=>u.dispose(),await u.ready(),h.dead)throw 0;return h.show(),{cv:h.cv,toggleSpin(){return l=!l,h.wakeUp(),l},togglePause:h.pause,reset(){h.yaw=.55,h.tilt=.2,h.vel=0,h.fit(),h.redraw()},snap:h.snap,dispose:h.dispose,S:h}}var u0=(n,t)=>{let e=t<1.4?Math.exp(-t*4.2):0,i=1-e*.16*Math.cos(t*22),s=(2-i)**.5;return n.makeScale(s,i,s).setPosition(0,t<.42?Math.sin(t/.42*Math.PI)*.1:0,0)};async function sS(n,{url:t,id:e}){let i=Oc(await fetch(t).then(N=>{if(!N.ok)throw N.status;return N.arrayBuffer()})),{h:s,g:r,lid:o}=i.rat(e),a=o0(s.bones.map(N=>N.slice(0,4))),l=ko(s.brow),c=new to({seed:2.4}),h={},u=new oa(a.at),f="idle",d=0,m=0,v=hf(n,{label:"3D \u9F20\u4EBA\u6A21\u578B\uFF0C\u62D6\u52A8\u65CB\u8F6C\uFF0C\u70B9\u4E00\u4E0B\u6233\u5B83",yaw:.25,click:()=>D.setPose("poke"),step(N){m+=N;let L=0;for(;m>=1/60&&L++<4;)m-=1/60,d+=((f==="walk"?2:0)-d)*Math.min(1,1/60*8),d<.01&&(d=0),c.step(1/60,{speed:d}),u.step(1/60,c,d);L>4&&(m=0),h.step(N)}});Object.assign(h,a0(v,l,c));let p=Vo(l,{lid:o}),g=kr(i.tex,v.gl.capabilities.getMaxAnisotropy()),_=new Map,w=1.1,b=.5;for(let N of r){if(N.name.endsWith("0"))continue;let L=N.name.startsWith("fur");!L&&!_.has(N.mat)&&_.set(N.mat,Ts(i.mats[N.mat],g.get)),v.scene.add(a.skin(L?ra(N):pi(N,!0),L?p:_.get(N.mat)));for(let B=0;B<N.n;B+=5)w=Math.max(w,N.pos[B*3+1]+.04),b=Math.max(b,Math.abs(N.pos[B*3])+.1)}let A=N=>new Re(...s.bones[N].slice(7)),M=[A(5),A(6)],x=c.ext,S=new Re;c.ext=N=>{x(N);let L=Math.sin(N.phase)*N.moving*.6;for(let[B,U,I]of[[5,0,1],[7,0,-1],[6,1,1],[8,1,-1]]){let z=M[U];N.q[B].set(z.x,I*z.y,I*z.z,z.w),U||N.q[B].multiply(S.setFromAxisAngle(l0,L*I))}},v.want={y:w/2,h:w*1.13,w:b},v.view={...v.want};let C=new Gt,R=new Gt;if(v.sync=()=>{u0(C,h.hit).premultiply(v.turn.matrixWorld),R.copy(C).multiply(c.root);for(let N=0;N<22;N++)a.node[N].matrixWorld.copy(R).multiply(c.g[N]);u.write(a.node,R)},v.free=()=>{h.off(),p.dispose();for(let N of _.values())N.dispose();g.dispose()},await g.ready(),v.dead)throw 0;let D={setPose(N){N==="poke"?h.poke():(f=N==="walk"?N:"idle",h.angry=N==="mad"),v.wakeUp()},togglePause:v.pause,snap:v.snap,cv:v.cv,dispose:v.dispose,S:v,mind:h};return v.show(),D}async function rS(n,{base:t="m3d",v:e}={}){let i=await r0(t,e),s=await cf(t,i,"bare",!0),r=o0(i.bones),o=ko(s.h.brow),a=new to({seed:2.4}),l={},c="idle",h=0,u=0,f=0,d=hf(n,{label:"3D \u9F20\u4EBA\u8BD5\u8863\u95F4\uFF0C\u62D6\u52A8\u65CB\u8F6C\uFF0C\u70B9\u4E00\u4E0B\u6233\u5B83",click:()=>we.setPose("poke"),yaw:.32,step(Q){m+=Q;let Ut=0;for(;m>=1/60&&Ut++<4;)m-=1/60,te(1/60);Ut>4&&(m=0),l.step(Q),I?.P.fire&&(I.P.fire.tall(d.cv.height),I.P.fire.step(Q,v.set(Math.sin(d.yaw),0,Math.cos(d.yaw)).multiplyScalar(u)))}}),m=0,v=new H,p=kr(Q=>`${t}/t${Q}.webp?v=${i.fp}`,Math.min(8,d.gl.capabilities.getMaxAnisotropy())),g=new Map,_=Q=>(g.has(Q)||g.set(Q,Ts(i.mats[Q],p.get,i.det)),g.get(Q)),w=dp(),b=Q=>{let Ut=Q.mat+"/"+Q.cape,F=Q.cape>1?.007:0;g.has(Ut)||g.set(Ut,Ts(i.mats[Q.mat],p.get,i.det,{D:w,deep:F}));let fe=r.skin(pi(Q,!0),g.get(Ut));return fe.customDepthMaterial=w.depth(F),fe};Object.assign(l,a0(d,o,a));let A=new me,M=new me,x=Vo(o,{lid:A,belly:M}),S=s.g.map(Q=>{let Ut=r.skin(ra(Q),x);return d.scene.add(Ut),{g:Q,s:Ut}}),C=S.filter(Q=>Q.g.name==="skin"),R={skin:C.map(Q=>Q.g),more:S.filter(Q=>Q.g.name!=="skin").map(Q=>Q.g)},D=S.filter(Q=>Q.g.name==="brow").map(Q=>Q.g),N=C.map(Q=>Q.s.geometry.index),L=Q=>{let Ut=i.furs[Q]||i.furs[0];A.setRGB(...Ut.rgb.map(F=>.8*F**2.2)),M.setRGB(...Ut.rgb);for(let{g:F,s:fe}of S)if(F.fur){let Nt=fe.geometry.attributes.aCol;Nt.array=F.fur[Q]||F.fur[0],Nt.needsUpdate=!0}d.redraw()};L(0);let B=new Map,U=new Map,I=null,z=null,J=null,k=[null,null],K=new oa(r.at,{arms:!0}),rt=async(Q,Ut)=>(U.has(Q)||U.set(Q,cf(t,i,Q,Ut).catch(F=>{throw U.delete(Q),F})),U.get(Q));function ct(){let Q=[...B.values()].filter(Nt=>!Nt.shield),Ut=jm(R,[...B.values()]);C.forEach((Nt,kt)=>{Nt.s.geometry.setIndex(Ut.skin[kt]===Nt.g.idx?N[kt]:Fc(Ut.skin[kt],Nt.g.n))});for(let Nt of Q)Nt.g.forEach((kt,$)=>{let Dt=Nt.m[$];Dt.visible=!kt.off,Dt.draw!==kt.draw&&(Dt.draw=kt.draw,Dt.geometry.setIndex(kt.draw===kt.idx?Dt.full:Fc(kt.draw,kt.n))),Dt.geometry.attributes.position.needsUpdate=!0,Dt.geometry.attributes.normal.needsUpdate=!0});let F=Q.some(Nt=>Nt.it.ears),fe=Q.some(Nt=>Nt.it.mask);for(let{g:Nt,s:kt}of S)Nt.name==="ear"?kt.visible=!F:Nt.name==="whisk"?kt.visible=!fe:Nt.name==="brow"&&(kt.visible=!fe&&!Q.some($=>$.it.brow?.[Nt===D[0]?0:1]));a.dress(Ut),z=[...B.values()].find(Nt=>Nt.shield)||null,z&&(J=new Gt().makeRotationX(Ut.back.lean).setPosition(0,Ut.back.y,-Ut.back.off).multiply(new Gt().makeRotationY(Math.PI))),wt()}function wt(){let Q=1.12,Ut=.5;for(let kt of B.values())if(!kt.it.shield){for(let $ of kt.g)if(!$.off)for(let Dt=0;Dt<$.n;Dt+=9)Q=Math.max(Q,$.pos[Dt*3+1]+.03),Ut=Math.max(Ut,Math.abs($.pos[Dt*3])+.1)}let F=I?.to?I:null,fe=[...k,I&&!I.to?I:null].filter(Boolean),Nt=F?[F,...fe]:fe;if(Nt.length){let kt=new to({seed:2.4,...a.gown}),$=new H,Dt=new Gt,Rt=F?.it||null,Ft=c==="swing"&&Rt,P=Ft&&Rt.place,T=Math.ceil(60*(P?Math.min(2.2,zu(Rt)):Ft?1.2:1.5));for(let ot of fe)kt.hang(ot.it.hang.slot,ot.it);kt.take(Rt);let Y=0;for(let ot=0;ot<T;ot++)if(kt.step(1/60,P?{act:Sc(Rt,ot/60)}:Ft?tf(ot/60,...at(Rt)):{}),!(ot<T*(Ft?0:.8)||ot%3))for(let nt of Nt){let gt=kt.item===nt.it?kt.held:kt.hungAt(nt.it.hang?.slot);if(!gt)continue;let st=nt.it.bb;for(let j=0;j<8;j++)$.set(st[j&1?3:0],st[j&2?4:1],st[j&4?5:2]).applyMatrix4(gt),Q=Math.max(Q,$.y+.04),Y=Math.max(Y,Math.hypot($.x,$.z)+.05);nt.it.fire&&($.set(...nt.it.fire).applyMatrix4(gt),Q=Math.max(Q,$.y+(Ft?.5:.95)),Y=Math.max(Y,Math.hypot($.x,$.z)+.2))}Ut=Math.max(Ut,Math.min(Y,Ft?1.25:.95))}d.want={y:Q/2,h:Q*1.13,w:Ut}}let Z=()=>k.find(Q=>Q&&Q===ut)||k.find(Boolean)||null,at=Q=>Q?.wield?[Q.wind,Q.swing]:[.12,.348],ut=null,It=Q=>{let Ut=B.get(Q);if(Ut){for(let F of Ut.m)F.removeFromParent(),F.geometry.dispose();B.delete(Q)}},tt=()=>{if(!I)return;let Q=I;I=null,Q.P.free(),a.drawSlot=-1,a.take(null),Q.it.hang&&a.hung[Q.it.hang.slot]?.it===Q.it&&a.hang(Q.it.hang.slot,null)},mt=Q=>{let Ut=k[Q];Ut&&(k[Q]=null,Ut.P.free(),a.hang(Q,null))},Zt=new H,Lt=new Re;function te(Q){h+=Q,u+=((c==="walk"?2:0)-u)*Math.min(1,Q*8),u<.01&&(u=0);let Ut={speed:u},F=I?.it;if(I&&I.u!==I.to){let fe=F.hang.slot;I.u=Pi(I.u+(I.to?Q:-Q)/qu(fe),0,1),I.to&&I.u>.9999&&(I.u=1),a.carry(F,I.u,!I.to),h=0,I.u===0&&(k[fe]=ut=I,I=null)}c==="swing"&&(!I||I.u===1)&&(F?.place?Ut={speed:0,act:Sc(F,h)}:Ut={speed:0,...tf(h,...at(F))}),a.eye=Zt.copy(d.cam.position).setY(d.cam.position.y-.55).normalize().applyAxisAngle(c0,-d.yaw).applyQuaternion(Lt.setFromRotationMatrix(a.root).invert()),a.shieldUp=!!z&&c==="swing"&&(!F||F.wield===1||F.wield===3),a.step(Q,Ut),K.step(Q,a,u)}let ce=new Gt,Xt=new Gt,Ne=new Gt,Me=new Gt,Te=ci(113*Math.PI/180).multiply(ci(-Math.PI/2));d.sync=()=>{u0(ce,l.hit).premultiply(d.turn.matrixWorld),Xt.copy(ce).multiply(a.root);for(let Q=0;Q<22;Q++)r.node[Q].matrixWorld.copy(Xt).multiply(a.g[Q]);K.write(r.node,Xt),w.set(Nm(a),Xt);for(let Q of[I,...k])if(Q){let Ut=a.item===Q.it,F=Ut?a.held:a.hungAt(Q.it.hang.slot);F&&Q.P.put(F,ce,{live:Ut?a.live:null,chain:a.dangles.get(Q.it),aiming:Ut&&a.aimKind===3,left:Me.multiplyMatrices(a.handL,Te)})}if(z){a.shieldInHand?Ne.copy(Xt).multiply(a.shield):Ne.copy(Xt).multiply(a.g[2]).multiply(J);for(let Q of z.m)Q.matrixWorld.copy(Ne)}};let ie=Q=>(Q.matrixAutoUpdate=Q.matrixWorldAutoUpdate=!1,no(Q)),Ie=0,Ce=()=>we.onchange?.(),we={items:i.items,furs:i.furs,async equip(Q){let Ut=i.items[Q];if(!Ut||Ut.k==="wear_other")return!1;let F=++Ie;if(B.has(Q))return It(Q),ct(),d.redraw(),!1;if(I?.id===Q)return tt(),wt(),d.redraw(),Ce(),!1;let fe=k.findIndex(Nt=>Nt?.id===Q);if(fe>=0)return mt(fe),wt(),d.redraw(),Ce(),!1;if(Ut.k==="wear"){let Nt=await rt(Q,!Ut.shield);if(d.dead||B.has(Q))return B.has(Q);for(let[$,Dt]of[...B])Dt.it.slots.some(Rt=>Ut.slots.includes(Rt))&&It($);let kt=Nt.w??={id:Q.slice(5),slot:Ut.slot,it:Ut,shield:!!Ut.shield,cover:Nt.h.cover,parts:Nt.h.parts,g:Nt.g};if(kt.m=Nt.g.map($=>{let Dt=Ut.shield?ie(new Ze(pi($,!1),_($.mat))):$.cape?b($):r.skin(pi($,!0),_($.mat));return Dt.visible=!1,Dt.full=Dt.geometry.index,Dt.draw=$.idx,d.scene.add(Dt),Dt}),B.set(Q,kt),await p.ready(),d.dead||!B.has(Q))return!1;for(let $ of kt.m)$.visible=!0;ct()}else{let Nt=await rt(Q,!1);if(d.dead||F!==Ie)return!1;let kt=h0(Nt,Dt=>_(Dt.mat),Dt=>`${t}/fire${Dt}.webp?v=${i.fp}`);if(await Promise.all([p.ready(),kt.fire?.ready]),d.dead||F!==Ie)return kt.free(),!1;tt();let $=I={id:Q,it:Nt.h.it,u:1,to:1,P:kt};for(let Dt of $.P.list)d.scene.add(Dt.o);kt.fire&&d.scene.add(kt.fire.o),a.take($.it),h=0;for(let Dt=0;Dt<40;Dt++)te(1/60);wt()}return d.redraw(),Ce(),!0},clearAll(){for(let Q of[...B.keys()])It(Q);tt(),mt(0),mt(1),ct(),d.redraw(),Ce()},equipped:()=>[...B.keys(),...[I,...k].filter(Boolean).map(Q=>Q.id)],stow(){if(I&&I.to===0)I.to=1;else if(I){if(!I.it.hang)return;k[I.it.hang.slot]&&mt(I.it.hang.slot),I.to=0,c==="swing"&&(c="idle")}else{let Q=Z();if(!Q)return;k[Q.it.hang.slot]=null,I=Q,Q.to=1}h=0,wt(),d.wakeUp(),Ce()},pose:()=>l.angry?"mad":c,onchange:null,stowable:()=>I?I.to===0?"draw":I.it.hang?"stow":"":Z()?"draw":"",setFur:L,setPose(Q){if(Q==="poke"){l.poke(),d.wakeUp();return}Q==="swing"&&!I&&Z()?we.stow():Q==="swing"&&I&&(I.to=1),c=Q==="walk"||Q==="swing"?Q:"idle",l.angry=Q==="mad",h=0,wt(),d.wakeUp(),Ce()},togglePause:d.pause,snap:d.snap,cv:d.cv,dispose:d.dispose,S:d,mover:a,mind:l};return d.free=()=>{l.off(),p.dispose(),x.dispose(),w.free();for(let Q of g.values())Q.dispose()},ct(),d.view={...d.want},d.show(),we}var f0={tenant0:"\u4F43\u519C",citizen0:"\u5E02\u6C11",tenant1:"\u6234\u515C\u5E3D\u7684\u4F43\u519C",guard:"\u536B\u5175",lord:"\u9886\u4E3B",noble1:"\u8D35\u65CF",merchant1:"\u5546\u4EBA",citizen1:"\u6234\u7EFF\u5E3D\u7684\u5E02\u6C11"},oS=["tenant0","citizen0","tenant1","guard","lord","noble1","merchant1","citizen1"],d0="ratfolk-grudge",yn=(n,t,e)=>n<t?t:n>e?e:n,qe=(n,t)=>n+Math.random()*(t-n),aS=()=>{try{return JSON.parse(localStorage.getItem(d0))||{}}catch{return{}}},lS=n=>{try{localStorage.setItem(d0,JSON.stringify(n))}catch{}};async function QT(n,{url:t,say:e}){let i=matchMedia("(prefers-reduced-motion:reduce)").matches,s=matchMedia("(max-width:760px)").matches,r=document.createElement("canvas");r.setAttribute("aria-hidden","true");let o=new Or({canvas:r,alpha:!0,antialias:!0,powerPreference:"high-performance"});o.outputColorSpace=pn,o.toneMapping=On,o.shadowMap.enabled=!0,o.shadowMap.type=is;let a=await fetch(t).then(y=>{if(!y.ok)throw y.status;return y.arrayBuffer()}),l=Oc(a),c=kr(l.tex,s?2:4),h=new Map,u=y=>(h.has(y)||h.set(y,Ts(l.mats[y],c.get)),h.get(y)),f=new Bs,d=new mn(24,1,.1,30),m=ic(f,{shadow:s?1024:2048}),v=aS(),p=[],g=new H(0,.82,.04);for(let y of oS){let{h:G,g:dt,lid:pt}=l.rat(y),Bt=ko(G.brow),ae=Vo(Bt,{lid:pt}),Jt=W=>(W.castShadow=W.receiveShadow=!0,W.frustumCulled=!1,W),Yt=G.bones.map(()=>new es),De=[],Ae=[];G.bones.forEach((W,q)=>{let X=new H(W[1],W[2],W[3]);W[0]>=0&&(X.add(Ae[W[0]]),Yt[W[0]].add(Yt[q])),Ae.push(X),De.push(new Gt().makeTranslation(-X.x,-X.y,-X.z))});let Hn=G.bones.map(W=>new Re(W[7],W[8],W[9],W[10])),nn=new An,He=new vs(Yt,De);nn.add(Yt[0]),f.add(nn),G.bones.forEach((W,q)=>{Yt[q].position.set(W[4],W[5],W[6]),Yt[q].quaternion.copy(Hn[q])});let Ue=new H(9,9,9),Be=new H(-9,-9,-9),sn=new H;for(let W of dt)if(W.name==="cap")for(let q=0;q<W.n;q++)sn.fromArray(W.pos,q*3),Ue.min(sn),Be.max(sn);let Mn=Ue.clone().add(Be).multiplyScalar(.5),Je=new An,Sn=[],ni=[];Je.position.copy(Mn).sub(Ae[4]),Yt[4].add(Je);for(let W of dt){let q=W.name.startsWith("fur"),X=q?ra(W):pi(W,!0),xt=q?ae:u(W.mat),Et=Jt(new xs(X,xt));if(Et.bind(He,new Gt),nn.add(Et),W.name.endsWith("0")&&ni.push(Et),W.name.endsWith("1")&&Sn.push(Et),W.name==="cap"){Sn.push(Et);let _t=Jt(new Ze(X,xt));_t.position.copy(Mn).negate(),Je.add(_t)}}let E={m:Je,rest:Je.position.clone(),hh:(Be.y-Ue.y)/2,on:!0,v:new H,w:new H,still:0,don:1,p0:new H,q0:new Re,show(){let W=E.on&&E.don>=1;for(let q of Sn)q.visible=W;for(let q of ni)q.visible=!W;Je.visible=!W&&nn.visible}};p.push({id:y,u:Bt,hat:E,mode:"stand",A:new H,B:new H,vA:new H,vB:new H,tw:0,vt:0,f:0,t:0,rest:0,think:0,walk:0,gait:0,combo:0,lastHit:-9,look:null,la:0,lb:0,glare:0,gl:0,gn:null,bones:Yt,base:Hn,root:nn,s:1,ph:qe(0,9),yaw:0,pit:0,vy:0,vp:0,ey:0,ep:0,gy:qe(-.7,.7),gp:0,blink:qe(1,4),bt:-1,mad:v[y]?.8:0,hit:9,hx:0,hz:0,alarm:0,wake:9e9,glance:0,tgt:new H,hd:new H})}let _=n.parentElement,w=0,b=0,A=0,M=0,x=!1,S=new H,C=new H,R={wide:[[-2.72,-.5],[-2.02,-.1],[-1.32,-.42],[-.66,.1],[.06,.4],[.82,.1],[1.5,-.38],[2.2,-.08]],tall:{lord:[.02,.5],guard:[-.7,.2],noble1:[.74,.16],tenant1:[-.38,-.55],merchant1:[.42,-.55],citizen0:[-1.1,-.6],citizen1:[1.14,-.6]}};function D(){let y=n.clientWidth,G=n.clientHeight,dt=Math.max(0,Math.round(n.getBoundingClientRect().top-_.getBoundingClientRect().top)),pt=Math.max(0,Math.round(_.getBoundingClientRect().bottom-n.getBoundingClientRect().bottom));if(!y||!G||y===w&&G===b&&dt+pt===A)return;w=y,b=G,A=dt+pt,r.style.cssText=`top:${-dt}px;height:${G+dt+pt}px`,o.setPixelRatio(M?1:Math.min(devicePixelRatio||1,s?1.75:2)),o.setSize(y,G+dt+pt,!1);let Bt=y/G;x=Bt<1.7,d.aspect=Bt,p.forEach((Yt,De)=>{let Ae=x?R.tall[Yt.id]:R.wide[De];Yt.root.visible=!!Ae,Yt.hat.show(),Ae&&(Yt.ox=Ae[0],Yt.oz=Ae[1],(Yt.x===void 0||Yt.mode==="stand"&&Yt.hat.on)&&(Yt.x=Ae[0],Yt.z=Ae[1]))});let ae=x?1.5:1.36,Jt=Math.max(ae/2/Math.tan(d.fov*Math.PI/360),x?1.8/2/Math.tan(d.fov*Math.PI/360)/Bt:0);S.set(0,x?.6:.56,0),C.set(S.x,x?1.5:1.02,Jt+(x?.35:.3)),d.setViewOffset(y,G,0,-dt,y,G+dt+pt),d.updateProjectionMatrix()}{let y=new ResizeObserver(D);y.observe(n),y.observe(_)}D();let N=new ne(0,.1),L=new H,B=new To,U=-9,I=0,z=new ne,J=null,k=y=>{let G=r.getBoundingClientRect();N.set((y.clientX-G.left)/G.width*2-1,1-(y.clientY-G.top)/G.height*2),U=I};addEventListener("pointermove",k,{passive:!0}),addEventListener("pointerdown",k,{passive:!0});let K=()=>{B.setFromCamera(N,d);let y=null,G=9e9,dt=new Bi;for(let pt of p)if(pt.root.visible&&pt.mode!=="rush")for(let[Bt,ae]of[[1,.29],[0,.31]]){rt(pt)?dt.center.copy(Bt?pt.B:pt.A):dt.center.set(pt.root.position.x,Bt?.9:.45,pt.root.position.z),dt.radius=ae;let Jt=B.ray.intersectSphere(dt,L);if(Jt){let Yt=Jt.distanceTo(d.position);Yt<G&&(G=Yt,y={r:pt,head:!!Bt,x:Jt.x,y:Jt.y})}}return y},rt=y=>y.mode==="held"||y.mode==="fly"||y.mode==="up",ct=!1,wt=0,Z=0,at=null,ut=null,It=0,tt=y=>f0[y.id],mt={lord:"\u738B\u51A0",guard:"\u5934\u76D4",tenant0:"\u8349\u5E3D",tenant1:"\u515C\u5E3D"},Zt=y=>{ct=!0,e(y)},Lt=y=>{for(let G of p){if(G===y)continue;let dt=Math.hypot(G.x-y.x,G.z-y.z);G.look=y,G.la=I+.08+dt*.07,G.lb=G.la+qe(.7,1.2),G.glare=G.lb+2.6}},te=y=>{let G=(v[y.id]||0)+1;return v[y.id]=G,lS(v),G},ce=(y,G,dt,pt)=>{let Bt=y.hat;Bt.on&&(Bt.on=!1,Bt.don=1,Bt.still=0,f.attach(Bt.m),Bt.v.set(G,dt,pt),Bt.w.set(qe(-9,-3),qe(-4,4),-G*3+qe(-3,3)),y.think=I+qe(1.6,2.6))},Xt=(y,G,dt,pt,Bt,ae,Jt)=>{if(!rt(y)){let Yt=y.root.position;y.A.set(Yt.x,Math.max(.2,Yt.y+.2),Yt.z),y.B.set(Yt.x,y.A.y+.64,Yt.z+.02),y.tw=y.root.rotation.y,y.f=0}y.mode="fly",y.t=0,y.rest=0,y.vA.set(G,dt,pt),y.vB.set(Bt,ae,Jt),y.vt=qe(-2,2)},Ne=y=>{wt+=y,wt>=10&&!Z&&!i&&Ut()};function Me(y){let G=y.r,dt=te(G);G.combo=I-G.lastHit<2.6?G.combo+1:1,G.lastHit=I,G.hit=0,G.hx=yn((G.root.position.x-y.x)*3,-1,1),Lt(G);let pt=mt[G.id]||"\u5E3D\u5B50",Bt=G.hx*1.5||qe(-.5,.5);rt(G)?(Xt(G,Bt*.6,1.6,-.4,Bt,2.6,-.8),Zt(`${tt(G)}\u90FD\u8EBA\u4E0B\u4E86\u4F60\u8FD8\u6253\uFF0C${dt} \u7B14\u4E86\u3002`)):y.head&&G.hat.on?(ce(G,Bt*1.3,qe(3,3.8),qe(-.7,.5)),Zt(`${tt(G)}\u7684${pt}\u98DE\u4E86\u3002`)):G.combo>1||!G.hat.on?(Xt(G,Bt*.2,.9,.5,Bt,1.5,-3),Zt(dt<4?`${tt(G)}\u88AB\u4F60\u6482\u5012\u4E86\u3002`:`${tt(G)}\u53C8\u88AB\u6482\u5012\u4E86\uFF0C${dt} \u7B14\u90FD\u8BB0\u7740\u3002`)):Zt(dt===1?`${tt(G)}\u8BB0\u4F4F\u4F60\u4E86\u3002`:`${tt(G)}\uFF1A\u53C8\u662F\u4F60\u3002`),Ne(1.3)}let Te=new H,ie=new H,Ie=()=>{let y=ut.h.r;ut.used=!0,!(y.mode==="rush"||Z)&&(Xt(y,0,0,0,0,0,0),y.mode="held",at=y,y.hz=Math.max(y.B.z,.55),Te.copy(y.B),ie.set(0,0,0),y.hit=9,te(y),Lt(y),r.style.cursor="grabbing",Zt(`${tt(y)}\u88AB\u4F60\u62CE\u8D77\u6765\u4E86\u3002`))},Ce=()=>{let y=at;if(at=null,!y)return;r.style.cursor="",ie.clampLength(0,6.5),y.mode="fly",y.t=0,y.rest=0;let G=ie.length();y.vB.set(ie.x,ie.y,G>1?-1.1:0),y.vA.set(ie.x*.65,ie.y*.7,G>1?-1:0),y.vt=ie.x*-1.2,It=0,y.thrown=G>1.6?I:-9,G>1.6?(Zt(`${tt(y)}\u98DE\u51FA\u53BB\u4E86\u3002`),Ne(1.6)):Ne(.4)};r.addEventListener("pointermove",y=>{if(at||ut){if(ut&&!ut.used){let G=Math.abs(y.clientX-ut.x),dt=Math.abs(y.clientY-ut.y);Math.hypot(G,dt)>8&&(y.pointerType==="touch"&&dt>G?ut=null:Ie())}return}y.pointerType==="mouse"&&(r.style.cursor=K()?"grab":"")},{passive:!0}),r.addEventListener("pointerdown",y=>{if(y.button||Z)return;k(y);let G=K();if(!G)return;ut={h:G,x:y.clientX,y:y.clientY,used:!1};try{r.setPointerCapture(y.pointerId)}catch{}let dt=ut;setTimeout(()=>{ut===dt&&!dt.used&&Ie()},190)}),r.addEventListener("pointerup",y=>{let G=ut;if(ut=null,at)return Ce();G&&!G.used&&!Z&&Me(G.h)}),r.addEventListener("pointercancel",()=>{ut=null,Ce()}),r.addEventListener("touchmove",y=>{at&&y.cancelable&&y.preventDefault()},{passive:!1}),r.addEventListener("contextmenu",y=>{(at||ut)&&y.preventDefault()});let we=document.createElement("div");we.className="jail",we.setAttribute("aria-hidden","true"),_.append(we);let Q={lord:[0,.98,0],guard:[-.5,1.08,0],noble1:[.52,1.1,.02],tenant1:[-.92,1.4,0],merchant1:[.94,1.42,0],citizen0:[-.27,1.62,.24],citizen1:[.3,1.66,.25],tenant0:[-.7,1.75,.3]};function Ut(){Z=I||.001,wt=0,ut=null,Ce(),Zt(p.find(y=>y.id==="guard").mode==="stand"?"\u536B\u5175\uFF1A\u6309\u4F4F\u5B83\uFF01":"\u5168\u9547\uFF1A\u6309\u4F4F\u5B83\uFF01"),p.forEach(y=>{y.rd=y.id==="guard"?.45:.6+Math.abs(y.x)*.12+qe(0,.12)})}let F=y=>{let G=I-Z,dt=F.n||0;if(G>2.5&&dt<1&&(F.n=1,we.textContent="\u4F60\u88AB\u6309\u4F4F\u4E86\u3002",we.classList.add("on")),G>4&&dt<2){F.n=2,we.textContent="\u5173\u4E09\u5929\u3002";for(let pt of p){pt.mode="stand",pt.x=pt.ox,pt.z=pt.oz,pt.f=0,pt.yaw=pt.pit=pt.vy=pt.vp=0,pt.hit=9,pt.combo=0;let Bt=pt.hat;Bt.on=!0,Bt.don=1,pt.bones[4].add(Bt.m),Bt.m.position.copy(Bt.rest),Bt.m.quaternion.identity(),Bt.m.scale.setScalar(1)}}G>5.5&&(F.n=0,Z=0,wt=0,we.classList.remove("on"),Zt("\u653E\u4F60\u51FA\u6765\u4E86\u3002\u5B83\u4EEC\u53EF\u6CA1\u5FD8\u3002"))},fe=0,Nt=p.filter(y=>v[y.id]),kt=new Re,$=new Xn,Dt=new H,Rt=new H,Ft=(y,G,dt,pt,Bt)=>{$.set(dt,pt,Bt),y.bones[G].quaternion.copy(y.base[G]).multiply(kt.setFromEuler($))};function P(y){I+=y;let G=I-U;z.x+=((G<4?N.x:Math.sin(I*.13)*.5)-z.x)*Math.min(1,y*2),z.y+=((G<4?yn(N.y,-1,1.5):0)-z.y)*Math.min(1,y*2);let dt=yn(-n.getBoundingClientRect().top/innerHeight,-1,1);d.position.set(C.x+z.x*.34,C.y-z.y*.1+Math.max(0,dt)*.5,C.z),d.lookAt(S),d.updateMatrixWorld(),B.setFromCamera(N,d);let pt=(2.1-B.ray.origin.z)/B.ray.direction.z;Dt.copy(B.ray.direction).multiplyScalar(pt).add(B.ray.origin);let Bt=Dt.clone();if(G>6&&Bt.set(d.position.x,d.position.y-.15-Math.max(0,dt)*1.4,d.position.z),Z&&F(),wt=Math.max(0,wt-y*.22),fe>.001&&(fe*=Math.exp(-y*7),d.position.x+=Math.sin(I*71)*fe,d.position.y+=Math.cos(I*83)*fe,d.updateMatrixWorld()),at){B.setFromCamera(N,d);let ae=(at.hz-B.ray.origin.z)/B.ray.direction.z;Dt.copy(B.ray.direction).multiplyScalar(ae).add(B.ray.origin),Dt.y=Math.max(Dt.y,.3),Rt.copy(Dt).sub(Te),y>0&&ie.lerp(Rt.divideScalar(y),1-Math.exp(-y*16)),Te.copy(Dt)}for(let ae=Math.ceil(y/.0125),Jt=0;Jt<ae;Jt++)O(y/ae);for(let ae of p)ae.root.visible&&(et(ae,y),ht(ae,y,Bt,G))}let T=.2,Y=.25,ot=.64,nt=new H,gt=new H,st=new H,j=new Re,it=y=>(C.z-y)*Math.tan(d.fov*Math.PI/360)*d.aspect,yt=(y,G,dt)=>{let pt=Math.max(it(y.z)-dt,.5);y.x>pt&&(y.x=pt,G.x>0&&(G.x*=-.45)),y.x<-pt&&(y.x=-pt,G.x<0&&(G.x*=-.45)),y.z>1.25&&(y.z=1.25,G.z=Math.min(0,G.z)),y.z<-1.3&&(y.z=-1.3,G.z=Math.max(0,G.z))},Ot=(y,G,dt,pt,Bt)=>{if(G.y>=pt)return;G.y=pt;let ae=-dt.y;ae>0&&(dt.y=ae>.9?ae*.34:0);let Jt=Math.exp(-Bt*(ae>.9?14:7));dt.x*=Jt,dt.z*=Jt,y.vt*=Jt,ae>2.6&&(y.hit=Math.min(y.hit,.12),ae>3.2&&(fe=Math.max(fe,.012),ce(y,dt.x*.7+qe(-.6,.6),qe(1.6,2.6),dt.z*.6+qe(-.3,.6))))};function O(y){for(let G of p){if(G.mode==="held"||G.mode==="fly"){let pt=G.mode==="held";nt.copy(G.A),gt.copy(G.B),G.vA.y-=8.5*y,pt||(G.vB.y-=8.5*y),pt&&(st.copy(Te).sub(G.B).multiplyScalar(18),st.clampLength(0,11),G.vB.copy(st),G.vA.multiplyScalar(Math.exp(-y*1.6))),G.A.addScaledVector(G.vA,y),G.B.addScaledVector(G.vB,y),st.copy(G.B).sub(G.A);let Bt=st.length()||1,ae=(Bt-ot)/Bt;pt?G.A.addScaledVector(st,ae):(G.A.addScaledVector(st,ae*.5),G.B.addScaledVector(st,-ae*.5)),y>0&&(G.vA.copy(G.A).sub(nt).divideScalar(y),G.vB.copy(G.B).sub(gt).divideScalar(y)),Ot(G,G.A,G.vA,T,y),pt||Ot(G,G.B,G.vB,Y,y),pt||(yt(G.A,G.vA,.2),yt(G.B,G.vB,.2)),G.tw+=G.vt*y;for(let Jt of p){if(Jt===G||!Jt.root.visible||Jt.mode==="rush"||Jt.mode==="held")continue;let Yt=rt(Jt);for(let[De,Ae,Hn]of[[G.A,G.vA,T],[G.B,G.vB,Y]])for(let nn of[0,1]){Yt?st.copy(nn?Jt.B:Jt.A):st.set(Jt.root.position.x,nn?.84:.3,Jt.root.position.z),st.subVectors(De,st);let He=Hn+(nn?.22:.2),Ue=st.length();if(Ue>He||Ue<1e-4)continue;st.divideScalar(Ue);let Be=Ae.length(),sn=-Ae.dot(st);if(!Yt&&!pt&&Be>1.5&&sn>.6){Xt(Jt,Ae.x*.35,.7,Ae.z*.35-.2,Ae.x*.75,1.3,Ae.z*.75-.5),Jt.hit=0,Jt.hx=0,Jt.thrown=G.thrown,te(Jt),Be>2.6&&ce(Jt,Ae.x*.5,qe(2,3),qe(-.4,.6)),Ae.multiplyScalar(.72),I-G.thrown<3&&(It++,Ne(.8),Zt(It===1?`${tt(G)}\u649E\u5012\u4E86${tt(Jt)}\u3002`:`\u4E00\u4E0B\u6482\u5012 ${It} \u53EA\u3002`));break}Yt&&Jt.mode==="fly"?((nn?Jt.B:Jt.A).addScaledVector(st,-(He-Ue)*.5),pt||De.addScaledVector(st,(He-Ue)*.5),sn>0&&((nn?Jt.vB:Jt.vA).addScaledVector(st,-sn*.5),pt||Ae.addScaledVector(st,sn*.5))):pt||(De.addScaledVector(st,(He-Ue)*.5),sn>0&&Ae.addScaledVector(st,sn))}}}let dt=G.hat;if(!dt.on){let pt=dt.m.position;dt.v.y-=8.5*y,pt.addScaledVector(dt.v,y),yt(pt,dt.v,.12);let Bt=dt.w.length();Bt>.01&&dt.m.quaternion.premultiply(j.setFromAxisAngle(st.copy(dt.w).divideScalar(Bt),Bt*y)),st.set(0,1,0).applyQuaternion(dt.m.quaternion);let ae=1-Math.abs(st.y),Jt=dt.hh+ae*.1;if(pt.y<Jt){pt.y=Jt;let Yt=-dt.v.y;Yt>0&&(dt.v.y=Yt>.6?Yt*.42:0);let De=Math.exp(-y*(Yt>.6?8:3.5));dt.v.x*=De,dt.v.z*=De,dt.w.multiplyScalar(Math.exp(-y*5)),j.setFromUnitVectors(st,nt.set(0,st.y<0?-1:1,0)).multiply(dt.m.quaternion),dt.m.quaternion.slerp(j,1-Math.exp(-y*6))}dt.still=dt.v.length()<.25&&pt.y<Jt+.02?dt.still+y:0}}}function et(y,G){if(y.t+=G,Z&&!(F.n>1)&&I-Z>.35&&(y.mode==="stand"||y.mode==="walk"||y.mode==="pick")&&(y.mode="rush",y.t=0,y.sx=y.x,y.sz=y.z),y.mode==="fly")y.rest=y.vA.length()+y.vB.length()<.5&&y.A.y<.3?y.rest+G:0,(y.rest>(Z?.1:.75)||y.t>7)&&(y.mode="up",y.t=0,y.B0=(y.B0||new H).copy(y.B).sub(y.A).normalize(),y.tw=St(y.tw));else if(y.mode==="up"){let pt=ft(.1,.85,y.t);st.copy(y.B0).lerp(nt.set(0,1,0),pt),st.y<.02&&pt<.5&&(st.y=.02),st.normalize(),y.B.copy(y.A).addScaledVector(st,ot),y.A.y+=(T-y.A.y)*Math.min(1,G*8),y.t>.95&&(y.mode="stand",y.x=y.A.x,y.z=y.A.z,y.f=St(y.tw),y.think=I+qe(.25,.7),y.combo=0,y.walk=0)}else if(y.mode==="stand"&&I>y.think&&!Z){let pt=Math.hypot(y.ox-y.x,y.oz-y.z)>.06;(!y.hat.on&&y.hat.still>.3||pt)&&(y.mode="walk",y.t=0)}if(y.mode==="walk"){let pt=y.hat,Bt=!pt.on&&pt.still>.1,ae=Bt?pt.m.position.x:y.ox,Jt=Bt?pt.m.position.z:y.oz,Yt=ae-y.x,De=Jt-y.z,Ae=Math.hypot(Yt,De);if(Ae<(Bt?.34:.03))Bt?(y.mode="pick",y.t=0):(y.x=ae,y.z=Jt,y.mode="stand",y.think=I+.4);else{if(Yt/=Ae,De/=Ae,y.t<7)for(let Be of p){if(Be===y||!Be.root.visible)continue;let sn=y.x-(rt(Be)?Be.A.x:Be.x),Mn=y.z-(rt(Be)?Be.A.z:Be.z),Je=Math.hypot(sn,Mn);if(Je<.62&&Je>.001&&Ae>.4){let Sn=(.62-Je)/.62*2.2;Yt+=sn/Je*Sn-Mn/Je*Sn*.8,De+=Mn/Je*Sn+sn/Je*Sn*.8}}let Hn=Math.hypot(Yt,De)||1,nn=Math.atan2(Yt,De),He=St(nn-y.f);y.f+=yn(He,-G*7,G*7);let Ue=Math.min(1,Ae*4+.25)*.95*Math.max(0,Math.cos(He));y.x+=Yt/Hn*Ue*G,y.z+=De/Hn*Ue*G,y.walk+=(1-y.walk)*Math.min(1,G*8),y.gait+=G*11}}else if(y.mode==="pick"){let pt=y.hat;y.t>.42&&!pt.on&&(pt.on=!0,pt.don=0,y.bones[4].attach(pt.m),pt.p0.copy(pt.m.position),pt.q0.copy(pt.m.quaternion)),y.t>1&&(y.mode="stand",y.think=I+.25)}y.mode!=="walk"&&(y.walk*=Math.exp(-G*9),y.mode==="stand"&&Math.hypot(y.ox-y.x,y.oz-y.z)<.1&&(y.f+=St(-y.f)*Math.min(1,G*5)));let dt=y.hat;if(dt.show(),dt.on&&dt.don<1){dt.don=Math.min(1,dt.don+G/.5);let pt=ft(0,1,dt.don);dt.m.position.lerpVectors(dt.p0,dt.rest,pt),dt.m.position.y+=Math.sin(pt*Math.PI)*.16,dt.m.quaternion.copy(dt.q0).slerp(j.identity(),pt)}}function ht(y,G,dt,pt){let Bt=rt(y),ae=y.mode==="rush",Jt=ae?1:Bt?0:v[y.id]?Math.min(1,.78+.06*v[y.id]):0,Yt,De;if(Bt?y.hd.copy(y.B):y.hd.set(y.x,.86*y.s,y.z+.1),Bt)Yt=Math.sin(I*7+y.ph)*.5,De=Math.sin(I*5.3+y.ph)*.25;else if(I<y.wake&&!(U>0))Yt=y.gy+Math.sin(I*.5+y.ph)*.12,De=Math.sin(I*.37+y.ph)*.08;else{let le=!ae&&(at&&at!==y?at:y.look&&y.look!==y&&y.look.mode==="fly"&&I>y.la?y.look:null);ae?Rt.copy(d.position):!y.hat.on&&(y.mode==="walk"||y.mode==="pick")?Rt.copy(y.hat.m.position):le?Rt.copy(le.hd):y.look&&I>y.la&&I<y.lb?Rt.copy(y.look.hd):(Rt.copy(dt),!i&&pt>5&&(y.glance-=G)<0&&(y.glance=qe(3,8),y.gl=I+qe(.7,1.6),y.gn=p[Math.random()*p.length|0]),y.gl>I&&y.gn!==y&&y.gn.root.visible&&!Jt&&Rt.set(y.gn.x,.8,y.gn.z+.3));let ee=Rt.x-y.hd.x,ve=Rt.y-y.hd.y,Ye=Rt.z-y.hd.z;Yt=St(Math.atan2(ee,Math.abs(y.f)<.3?Math.max(.12,Ye):Ye)-y.f),De=-Math.atan2(ve,Math.hypot(ee,Ye)+.35)}Yt=yn(Yt,-1.15,1.15),De=yn(De,-.42,.4);let Ae=i?60:46,Hn=i?16:9.5;y.vy+=((Yt*.86-y.yaw)*Ae-y.vy*Hn)*G,y.vp+=((De*.8-y.pit)*Ae-y.vp*Hn)*G,y.yaw+=y.vy*G,y.pit+=y.vp*G;let nn=1-Math.exp(-G*22);y.ey+=(yn((Yt-y.yaw)*.9,-.42,.42)-y.ey)*nn,y.ep+=(yn((De-y.pit)*.9,-.3,.3)-y.ep)*nn,y.u.uEye.value.set(y.ey,y.ep),(y.blink-=G)<0&&(y.blink=Math.random()<.15?.22:qe(1.8,5.2),y.bt=0);let He=0;y.bt>=0&&(y.bt+=G,He=Math.sin(yn(y.bt/.17,0,1)*Math.PI),y.bt>.17&&(y.bt=-1)),y.hit+=G;let Ue=y.hit,Be=Ue<1.4?Math.exp(-Ue*4.2):0;Ue<.5&&(He=Math.max(He,1-ft(.28,.5,Ue))),y.mode==="fly"&&y.rest>.05&&(He=1),y.mode==="up"&&(He=1-ft(.2,.5,y.t)),y.u.uLid.value=He,y.u.uShut.value=yn((He-.3)*3,0,1);let sn=I<y.glare&&I>y.lb?.55:0;y.mad+=(Math.max(Ue<.35||Bt?0:Jt,Bt?0:sn)-y.mad)*Math.min(1,G*7),y.u.uMad.value=y.mad;let Mn=i?0:Math.sin(I*1.9+y.ph),Je=i?0:Math.sin(I*.7+y.ph*2),Sn=Be*Math.cos(Ue*19),ni=Math.sin(y.gait)*y.walk,E=Math.abs(Math.cos(y.gait))*y.walk,V=ni*.75,W=-ni*.75,q=Math.max(0,-ni)*.7,X=Math.max(0,ni)*.7,xt=0,Et=0,_t=0,Tt=0,Wt=ni*.07;if(Bt){st.copy(y.B).sub(y.A).normalize(),y.root.quaternion.setFromUnitVectors(nt.set(0,1,0),st).multiply(j.setFromAxisAngle(nt.set(0,1,0),y.tw)),y.root.position.copy(y.A).addScaledVector(st,-T),y.root.scale.setScalar(y.s);let le=y.mode==="held"?1:y.mode==="up"?.25:yn((y.vA.length()+y.vB.length())*.25,0,1),ee=I*(y.mode==="held"?13:17)+y.ph;V=Math.sin(ee)*.8*le-.15,W=-Math.sin(ee)*.8*le-.15,q=(.35+.35*Math.cos(ee))*le,X=(.35-.35*Math.cos(ee))*le,Et=-(.5+.5*Math.sin(ee*.9+1))*le,_t=.9*le+.25,xt=y.mode==="up"?Math.sin(yn(y.t/.95,0,1)*Math.PI)*.55:0,y.mode==="up"&&(V=W=-Math.sin(yn(y.t/.95,0,1)*Math.PI)*.9,q=X=-V*1.3)}else if(ae){let le=Q[y.id],ee=yn((y.t-y.rd+.35)/.8,0,1),ve=Math.tan(d.fov*Math.PI/360),Ye=C.x+le[0]*Math.min(1.25,le[1]*ve*d.aspect*.95),zt=C.z-le[1],cn=ee*ee*(1.6-.6*ee),se=ft(.55,1,ee),Xi=C.y-.9+le[2]-(x?.12:.02);ee>=1&&!y.slam&&(y.slam=1,y.st=I,fe=Math.max(fe,.03)),ee<1&&(y.slam=0);let $e=y.slam?Math.exp(-(I-y.st)*9)*Math.cos((I-y.st)*26):0;y.gait+=G*22*(1-se),y.x=y.sx+(Ye-y.sx)*cn,y.z=y.sz+(zt-y.sz)*cn,y.f=St(y.f)*Math.exp(-G*9),y.root.position.set(y.x,Math.abs(Math.sin(y.gait))*.05*(1-se)+Xi*se+Math.sin(se*Math.PI)*.12,y.z),y.root.rotation.set(.22*se*(ee<1?1:.6),y.f,le[0]*-.18*se+Math.sin(I*9+y.ph)*.03*se),y.root.scale.set(1+$e*.14,1+$e*.1,1-$e*.35);let us=Math.sin(y.gait)*(1-se),mi=y.id==="lord"||y.id==="noble1"?.6:1.1;V=us*mi-.3*se,W=-us*mi-.3*se,q=.5*se,X=.5*se,Et=-1.5*se-.4+us*.4,_t=.75*se}else{let le=Ue<.42?Math.sin(Ue/.42*Math.PI)*.13:0,ee=1-Be*.16*Math.cos(Ue*22),ve=y.mode==="pick"?Math.sin(yn(y.t/1,0,1)*Math.PI)**.7:0;xt=ve*1.05,Et=-ve*1.1,V-=ve*.25,W-=ve*.25,q+=ve*.45,X+=ve*.45,y.root.position.set(y.x+y.hx*Be*.1*(Ue<.05?Ue*20:1),le+E*.025-ve*.05,y.z-Be*.12*(Ue<.05?Ue*20:1)),y.root.scale.set(y.s*(2-ee)**.5,y.s*ee,y.s*(2-ee)**.5),Tt=(1-y.walk)*yn(-y.x*.1,-.32,.32)*(Math.abs(y.f)<.3?1:0)+y.yaw*.16,y.root.rotation.set(0,y.f+Tt,Wt)}Ft(y,0,0,0,Je*.018),Ft(y,1,-Sn*.2+Mn*.008+xt*.3,0,-Je*.012+Sn*y.hx*.12),Ft(y,2,Mn*.016-Sn*.16+y.mad*.05+xt*.4,y.yaw*.06,-Wt*.6),Ft(y,3,y.pit*.3-Mn*.008+y.mad*.05+xt*.3,(y.yaw-Tt)*.32,0),Ft(y,4,y.pit*.7-Sn*.35-Mn*.008,(y.yaw-Tt)*.66,Je*.03-y.vy*.018+Sn*y.hx*.35-Wt*.6);let Kt=1+Mn*.012;y.bones[2].scale.set(Kt,1,Kt),y.bones[3].scale.set(1/Kt,1,1/Kt),y.bones[5].scale.copy(y.bones[3].scale),y.bones[7].scale.copy(y.bones[3].scale);let de=Be*.9+y.mad*.1,Vt=ni*.4;Ft(y,5,-Mn*.03-de*.5+Et-Vt,0,-de*.7-_t),Ft(y,7,-Mn*.03-de*.5+Et+Vt,0,de*.7+_t),Ft(y,6,-de*.6-y.mad*.22+Et*.4,0,0),Ft(y,8,-de*.6-y.mad*.22+Et*.4,0,0),Ft(y,9,V,0,0),Ft(y,12,W,0,0),Ft(y,10,q,0,0),Ft(y,13,X,0,0);let ge=Bt?1.6:1;for(let le=15;le<22;le++)Ft(y,le,Be*.12,i?0:Math.sin(I*(1.5+y.mad*3.2+(Bt?5:0))+y.ph-(le-15)*.55)*(.1+y.mad*.07)*ge,0)}let ft=(y,G,dt)=>(dt=yn((dt-y)/(G-y),0,1),dt*dt*(3-2*dt)),St=y=>Math.atan2(Math.sin(y),Math.cos(y)),bt=!0,$t=!0,lt=0,oe=!1,Ht=y=>{if(!bt||!$t){oe=!1;return}requestAnimationFrame(Ht);let G=Math.max(0,Math.min(.05,(y-lt)/1e3));if(lt=y,P(G),P.n=(P.n||0)+1,o.render(f,d),At+=G,++he===45){let dt=At/he;At=he=0,Xe++&&dt>.034&&M<2&&(++M===1?(o.setPixelRatio(1),o.setSize(w,b+A,!1)):m.castShadow=!1)}},At=0,he=0,Xe=0,Cn=()=>{bt&&$t&&!oe&&(oe=!0,lt=performance.now(),requestAnimationFrame(Ht))};return new IntersectionObserver(y=>{$t=y[0].isIntersecting,Cn()}).observe(n),document.addEventListener("visibilitychange",()=>{bt=!document.hidden,Cn()}),r.addEventListener("webglcontextlost",()=>{n.classList.remove("live"),r.remove()}),await c.ready(),P(.016),o.render(f,d),n.append(r),n.classList.add("live"),p.forEach(y=>{y.wake=I+1.1+Math.abs(y.x-.12)*.16+qe(0,.06)}),setTimeout(()=>ct||e(Nt.length===p.length?"\u5168\u9547\u90FD\u8FD8\u8BB0\u7740\u4F60\u7684\u4EC7\u3002":Nt.length?`${f0[Nt[0].id]}${Nt.length>1?`\u548C\u53E6\u5916 ${Nt.length-1} \u53EA`:""}\u8FD8\u8BB0\u7740\u4F60\u4E0A\u56DE\u5E72\u7684\u4E8B\u3002`:"\u70B9\u4E00\u4E0B\u662F\u63CD\uFF0C\u6309\u4F4F\u80FD\u62CE\u8D77\u6765\u6254\u3002\u5B83\u4EEC\u90FD\u8BB0\u4EC7\u3002"),Nt.length?1500:2600),Cn(),{hero:_,run:Ut,heat:()=>wt,step:(y,G=1)=>{for(;G--;)P(y);o.render(f,d)},rats:p,cam:d,stop(){bt=!1},cv:r,mouse:(y,G)=>{N.set(y,G),U=I},frames:()=>P.n||0}}export{sS as preview,iS as previewItem,QT as start,rS as wardrobe};
/*! Sparks adapted from PYROLUX Lite, Copyright (c) 2026 gennai, MIT License, https://github.com/kai777123/godot-4-free-vfx */
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
