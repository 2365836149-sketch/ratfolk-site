var zf=0,xh=1,kf=2;var Qi=1,Vf=2,Rr=3,_s=0,Cn=1,Pn=2,Bs=0,ys=1,vh=2,_h=3,yh=4,Gf=5;var zs=100,Hf=101,Wf=102,Xf=103,qf=104,Yf=200,Zf=201,Jf=202,$f=203,Mh=204,Sh=205,Kf=206,Qf=207,jf=208,td=209,ed=210,nd=211,id=212,sd=213,rd=214,La=0,Na=1,Da=2,mr=3,Ua=4,Fa=5,Oa=6,Ba=7,bh=0,od=1,ad=2,Nn=0,wh=1,Ah=2,Th=3,Eh=4,Rh=5,Ch=6,Ph=7,lh="attached",So="detached",Ih=300,ji=301,Ms=302,bo=303,wo=304,fs=1e3,Ii=1001,za=1002,He=1003,ll=1004;var Lh=1005;var pn=1006,ld=1007;var xi=1008;var Dn=1009,Nh=1010,Dh=1011,Cr=1012,cl=1013,vi=1014,Wn=1015,_i=1016,hl=1017,ul=1018,ks=1020,Uh=35902,Fh=35899,Oh=1021,Bh=1022,Un=1023,Ni=1026,Fi=1027,zh=1028,fl=1029,Ss=1030,dl=1031;var pl=1033,Ao=33776,To=33777,Eo=33778,Ro=33779,ml=35840,gl=35841,xl=35842,vl=35843,_l=36196,yl=37492,Ml=37496,Sl=37488,bl=37489,Co=37490,wl=37491,Al=37808,Tl=37809,El=37810,Rl=37811,Cl=37812,Pl=37813,Il=37814,Ll=37815,Nl=37816,Dl=37817,Ul=37818,Fl=37819,Ol=37820,Bl=37821,zl=36492,kl=36494,Vl=36495,Gl=36283,Hl=36284,Po=36285,Wl=36286;var so=2300,ka=2301,Ca=2302,ch=2303,hh=2400,uh=2401,fh=2402;var cd=3200;var Xl=0,hd=1,Xn="",fn="srgb",ro="srgb-linear",oo="linear",Le="srgb";var Pa=7680;var ud=519,fd=512,dd=513,pd=514,kh=515,md=516,gd=517,Vh=518,Gh=519,xd=35044;var Io="300 es",ei=2e3,gr=2001;function t0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var e0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(e0.Float16Array=Float16Array);function n0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function xr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vd(){let n=xr("canvas");return n.style.display="block",n}var rf={},vr=null;function Hh(...n){let t="THREE."+n.shift();vr?vr("log",t,...n):console.log(t,...n)}function _d(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function te(...n){n=_d(n);let t="THREE."+n.shift();if(vr)vr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ne(...n){n=_d(n);let t="THREE."+n.shift();if(vr)vr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Li(...n){let t=n.join(" ");t in rf||(rf[t]=!0,te(...n))}function yd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Md={[La]:La,[Da]:Oa,[Ua]:Ua,[mr]:Fa,[Na]:Na,[Oa]:Da,[Ba]:Ba,[Fa]:mr},Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fc=Math.PI/180,Va=180/Math.PI;function Pr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function Se(n,t,e){return Math.max(t,Math.min(e,n))}function i0(n,t){return(n%t+t)%t}function Oc(n,t,e){return(1-e)*n+e*t}function ql(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Wh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function s0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Wh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function r0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Wh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var se=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(f!==v||c!==u||l!==d||h!==m){let p=c*u+l*d+h*m+f*v;p<0&&(u=-u,d=-d,m=-m,v=-v,p=-p);let g=1-a;if(p<.9995){let _=Math.acos(p),w=Math.sin(_);g=Math.sin(g*_)/w,a=Math.sin(a*_)/w,c=c*g+u*a,l=l*g+d*a,h=h*g+m*a,f=f*g+v*a}else{c=c*g+u*a,l=l*g+d*a,h=h*g+m*a,f=f*g+v*a;let _=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=_,l*=_,h*=_,f*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*f+c*d-l*u,t[e+1]=c*m+h*u+l*f-a*d,t[e+2]=l*m+h*d+a*u-c*f,t[e+3]=h*m-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),u=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"YZX":this._x=u*h*f+l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f-u*d*m;break;case"XZY":this._x=u*h*f-l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f+u*d*m;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(of.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Bc.copy(this).projectOnVector(t),this.sub(Bc)}reflect(t){return this.sub(Bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bc=new V,of=new Pe,ae=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],v=s[0],p=s[3],g=s[6],_=s[1],w=s[4],b=s[7],A=s[2],M=s[5],x=s[8];return r[0]=o*v+a*_+c*A,r[3]=o*p+a*w+c*M,r[6]=o*g+a*b+c*x,r[1]=l*v+h*_+f*A,r[4]=l*p+h*w+f*M,r[7]=l*g+h*b+f*x,r[2]=u*v+d*_+m*A,r[5]=u*p+d*w+m*M,r[8]=u*g+d*b+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,m=e*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(s*l-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=u*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zc.makeScale(t,e)),this}rotate(t){return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zc.makeRotation(-t)),this}translate(t,e){return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zc=new ae,af=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lf=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function o0(){let n={enabled:!0,workingColorSpace:ro,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ro]:{primaries:t,whitePoint:i,transfer:oo,toXYZ:af,fromXYZ:lf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:i,transfer:Le,toXYZ:af,fromXYZ:lf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),n}var Me=o0();function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var tr,Ga=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{tr===void 0&&(tr=xr("canvas")),tr.width=t.width,tr.height=t.height;let s=tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=tr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yi(e[i]/255)*255):e[i]=Yi(e[i]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},a0=0,_r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Pr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(kc(s[o].image)):r.push(kc(s[o]))}else r=kc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function kc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ga.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var l0=0,Vc=new V,En=class n extends Di{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ii,s=Ii,r=pn,o=xi,a=Un,c=Dn,l=n.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Pr(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vc).x}get height(){return this.source.getSize(Vc).y}get depth(){return this.source.getSize(Vc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fs:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fs:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Ih;En.DEFAULT_ANISOTROPY=1;var Ae=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],m=c[9],v=c[2],p=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,b=(d+1)/2,A=(g+1)/2,M=(h+u)/4,x=(f+v)/4,S=(m+p)/4;return w>b&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=M/i,r=x/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=S/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=S/r),this.set(i,s,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ha=class extends Di{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _r(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Ha{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ao=class extends En{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends En{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Gt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,l,h,f,u,d,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,u,d,m,v,p)}set(t,e,i,s,r,o,a,c,l,h,f,u,d,m,v,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),o=1/er.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,m=a*h,v=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+m*l,e[5]=u-v*l,e[9]=-a*c,e[2]=v-u*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,m=l*h,v=l*f;e[0]=u+v*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=v+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,m=l*h,v=l*f;e[0]=u-v*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*f,m=a*h,v=a*f;e[0]=c*h,e[4]=m*l-d,e[8]=u*l+v,e[1]=c*f,e[5]=v*l+u,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=v-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+m,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*c,d=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+v,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(c0,t,h0)}lookAt(t,e,i){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ls.crossVectors(i,zn),ls.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ls.crossVectors(i,zn)),ls.normalize(),ia.crossVectors(zn,ls),s[0]=ls.x,s[4]=ia.x,s[8]=zn.x,s[1]=ls.y,s[5]=ia.y,s[9]=zn.y,s[2]=ls.z,s[6]=ia.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],v=i[6],p=i[10],g=i[14],_=i[3],w=i[7],b=i[11],A=i[15],M=s[0],x=s[4],S=s[8],P=s[12],R=s[1],D=s[5],I=s[9],L=s[13],N=s[2],F=s[6],z=s[10],B=s[14],$=s[3],G=s[7],K=s[11],st=s[15];return r[0]=o*M+a*R+c*N+l*$,r[4]=o*x+a*D+c*F+l*G,r[8]=o*S+a*I+c*z+l*K,r[12]=o*P+a*L+c*B+l*st,r[1]=h*M+f*R+u*N+d*$,r[5]=h*x+f*D+u*F+d*G,r[9]=h*S+f*I+u*z+d*K,r[13]=h*P+f*L+u*B+d*st,r[2]=m*M+v*R+p*N+g*$,r[6]=m*x+v*D+p*F+g*G,r[10]=m*S+v*I+p*z+g*K,r[14]=m*P+v*L+p*B+g*st,r[3]=_*M+w*R+b*N+A*$,r[7]=_*x+w*D+b*F+A*G,r[11]=_*S+w*I+b*z+A*K,r[15]=_*P+w*L+b*B+A*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],v=t[7],p=t[11],g=t[15],_=c*d-l*u,w=a*d-l*f,b=a*u-c*f,A=o*d-l*h,M=o*u-c*h,x=o*f-a*h;return e*(v*_-p*w+g*b)-i*(m*_-p*A+g*M)+s*(m*w-v*A+g*x)-r*(m*b-v*M+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],v=t[13],p=t[14],g=t[15],_=e*a-i*o,w=e*c-s*o,b=e*l-r*o,A=i*c-s*a,M=i*l-r*a,x=s*l-r*c,S=h*v-f*m,P=h*p-u*m,R=h*g-d*m,D=f*p-u*v,I=f*g-d*v,L=u*g-d*p,N=_*L-w*I+b*D+A*R-M*P+x*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/N;return t[0]=(a*L-c*I+l*D)*F,t[1]=(s*I-i*L-r*D)*F,t[2]=(v*x-p*M+g*A)*F,t[3]=(u*M-f*x-d*A)*F,t[4]=(c*R-o*L-l*P)*F,t[5]=(e*L-s*R+r*P)*F,t[6]=(p*b-m*x-g*w)*F,t[7]=(h*x-u*b+d*w)*F,t[8]=(o*I-a*R+l*S)*F,t[9]=(i*R-e*I-r*S)*F,t[10]=(m*M-v*b+g*_)*F,t[11]=(f*b-h*M-d*_)*F,t[12]=(a*P-o*D-c*S)*F,t[13]=(e*D-i*P+s*S)*F,t[14]=(v*w-m*A-p*_)*F,t[15]=(h*A-f*w+u*_)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,m=r*f,v=o*h,p=o*f,g=a*f,_=c*l,w=c*h,b=c*f,A=i.x,M=i.y,x=i.z;return s[0]=(1-(v+g))*A,s[1]=(d+b)*A,s[2]=(m-w)*A,s[3]=0,s[4]=(d-b)*M,s[5]=(1-(u+g))*M,s[6]=(p+_)*M,s[7]=0,s[8]=(m+w)*x,s[9]=(p-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=er.set(s[0],s[1],s[2]).length(),a=er.set(s[4],s[5],s[6]).length(),c=er.set(s[8],s[9],s[10]).length();r<0&&(o=-o),fi.copy(this);let l=1/o,h=1/a,f=1/c;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=f,fi.elements[9]*=f,fi.elements[10]*=f,e.setFromRotationMatrix(fi),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=ei,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===ei)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===gr)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ei,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===ei)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===gr)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},er=new V,fi=new Gt,c0=new V(0,0,0),h0=new V(1,1,1),ls=new V,ia=new V,zn=new V,cf=new Gt,hf=new Pe,Gn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return cf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hf.setFromEuler(this),this.setFromQuaternion(hf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},u0=0,uf=new V,nr=new Pe,Gi=new Gt,sa=new V,Qr=new V,f0=new V,d0=new Pe,ff=new V(1,0,0),df=new V(0,1,0),pf=new V(0,0,1),mf={type:"added"},p0={type:"removed"},ir={type:"childadded",child:null},Gc={type:"childremoved",child:null},Hc=!0,Wc=!0,Rn=class n extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Gn,i=new Pe,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new ae}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Hc,this.matrixWorldAutoUpdate=Wc,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(ff,t)}rotateY(t){return this.rotateOnAxis(df,t)}rotateZ(t){return this.rotateOnAxis(pf,t)}translateOnAxis(t,e){return uf.copy(t).applyQuaternion(this.quaternion),this.position.add(uf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ff,t)}translateY(t){return this.translateOnAxis(df,t)}translateZ(t){return this.translateOnAxis(pf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sa.copy(t):sa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Qr,sa,this.up):Gi.lookAt(sa,Qr,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Gi),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mf),ir.child=t,this.dispatchEvent(ir),ir.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(p0),Gc.child=t,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mf),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,t,f0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,d0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc=t}};Rn.DEFAULT_UP=new V(0,1,0);var Sn=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},m0={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,i),g=this._getHandJoint(l,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(m0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Sn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function Xc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var me=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Me.workingColorSpace){if(t=i0(t,1),e=Se(e,0,1),i=Se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Xc(o,r,t+1/3),this.g=Xc(o,r,t),this.b=Xc(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=fn){function i(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let i=Sd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return Me.workingToColorSpace(Mn.copy(this),t),Math.round(Se(Mn.r*255,0,255))*65536+Math.round(Se(Mn.g*255,0,255))*256+Math.round(Se(Mn.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(Mn.copy(this),e);let i=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=fn){Me.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,i=Mn.g,s=Mn.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Cs),di.s===0&&(di.h=Cs.h),Cs.s===0&&(Cs.h=di.h);let i=Oc(di.h,Cs.h,e),s=Oc(di.s,Cs.s,e),r=Oc(di.l,Cs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new me;me.NAMES=Sd;var Ds=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},pi=new V,Hi=new V,qc=new V,Wi=new V,sr=new V,rr=new V,gf=new V,Yc=new V,Zc=new V,Jc=new V,$c=new Ae,Kc=new Ae,Qc=new Ae,lo=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),pi.subVectors(t,e),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){pi.subVectors(s,e),Hi.subVectors(i,e),qc.subVectors(t,e);let o=pi.dot(pi),a=pi.dot(Hi),c=pi.dot(qc),l=Hi.dot(Hi),h=Hi.dot(qc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,m=(o*h-a*c)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wi.x),c.addScaledVector(o,Wi.y),c.addScaledVector(a,Wi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return $c.setScalar(0),Kc.setScalar(0),Qc.setScalar(0),$c.fromBufferAttribute(t,e),Kc.fromBufferAttribute(t,i),Qc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($c,r.x),o.addScaledVector(Kc,r.y),o.addScaledVector(Qc,r.z),o}static isFrontFacing(t,e,i,s){return pi.subVectors(i,e),Hi.subVectors(t,e),pi.cross(Hi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),pi.cross(Hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;sr.subVectors(s,i),rr.subVectors(r,i),Yc.subVectors(t,i);let c=sr.dot(Yc),l=rr.dot(Yc);if(c<=0&&l<=0)return e.copy(i);Zc.subVectors(t,s);let h=sr.dot(Zc),f=rr.dot(Zc);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(i).addScaledVector(sr,o);Jc.subVectors(t,r);let d=sr.dot(Jc),m=rr.dot(Jc);if(m>=0&&d<=m)return e.copy(r);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(rr,a);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return gf.subVectors(r,s),a=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(gf,a);let g=1/(p+v+u);return o=v*g,a=u*g,e.copy(i).addScaledVector(sr,o).addScaledVector(rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ra.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ra.copy(i.boundingBox)),ra.applyMatrix4(t.matrixWorld),this.union(ra)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(jr),oa.subVectors(this.max,jr),or.subVectors(t.a,jr),ar.subVectors(t.b,jr),lr.subVectors(t.c,jr),!jc(g0,or,ar,lr,oa)))return!1;cs.subVectors(ar,or),hs.subVectors(lr,ar),Ps.subVectors(or,lr);let e=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Ps.z,Ps.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Ps.z,0,-Ps.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Ps.y,Ps.x,0];return jc(e,or,ar,lr,oa)?(aa.crossVectors(cs,hs),e=[aa.x,aa.y,aa.z],jc(e,or,ar,lr,oa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new V,new V,new V,new V,new V,new V,new V,new V],mi=new V,ra=new Zi,or=new V,ar=new V,lr=new V,cs=new V,hs=new V,Ps=new V,jr=new V,oa=new V,aa=new V,Is=new V,g0=[1,0,0,0,1,0,0,0,1];function jc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Is.fromArray(n,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),c=t.dot(Is),l=e.dot(Is),h=i.dot(Is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ke=new V,la=new se,x0=0,Ge=class extends Di{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xd,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=t!==void 0?Wh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)la.fromBufferAttribute(this,e),la.applyMatrix3(t),this.setXY(e,la.x,la.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):s0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):r0(t,this.array)}};var co=class extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ho=class extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ni=class extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},v0=new Zi,to=new V,th=new V,Ui=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):v0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;to.subVectors(t,this.center);let e=to.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(to,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(to.copy(t.center).add(th)),this.expandByPoint(to.copy(t.center).sub(th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_0=0,ti=new Gt,eh=new Rn,cr=new V,kn=new Zi,eo=new Zi,Ci=new V,ca=new V,ha=new V,ii=class n extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(t0(t)?ho:co)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,i){return ti.makeTranslation(t,e,i),this.applyMatrix4(ti),this}scale(t,e,i){return ti.makeScale(t,e,i),this.applyMatrix4(ti),this}lookAt(t){return eh.lookAt(t),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ni(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(ca.addVectors(this.boundingBox.min,kn.min),ha.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(ca),this.boundingBox.expandByPoint(ha)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(ca.addVectors(kn.min,eo.min),ha.addVectors(kn.max,eo.max),kn.expandByPoint(ca),kn.expandByPoint(ha)):(kn.expandByPoint(eo.min),kn.expandByPoint(eo.max))}kn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ci.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ci));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ci.fromBufferAttribute(a,l),c&&(cr.fromBufferAttribute(t,l),Ci.add(cr)),s=Math.max(s,i.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ge(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new V,c[P]=new V;let h=new V,f=new V,u=new V,d=new se,m=new se,v=new se,p=new V,g=new V;function _(P,R,D){l[P]=l[R]=l[D]=1,h.fromBufferAttribute(i,P),f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,D),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,D),f.sub(h),u.sub(h),m.sub(d),v.sub(d);let I=1/(m.x*v.y-v.x*m.y);isFinite(I)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(I),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(I),a[P].add(p),a[R].add(p),a[D].add(p),c[P].add(g),c[R].add(g),c[D].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,R=w.length;P<R;++P){let D=w[P],I=D.start,L=D.count;for(let N=I,F=Math.min(t.count,I+L);N<F;N+=3)_(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let b=new V,A=new V,M=new V,x=new V;function S(P){M.fromBufferAttribute(s,P),x.copy(M);let R=a[P];b.copy(R),b.sub(M.multiplyScalar(M.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),A.crossVectors(x,R);let I=A.dot(c[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,I)}for(let P=0,R=i.count;P<R;++P)l[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,h=new V,f=new V;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ci.fromBufferAttribute(t,e),Ci.normalize(),t.setXYZ(e,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,m=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let g=0;g<h;g++)u[m++]=l[d++]}return new Ge(u,h,f)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nh=new V,y0=new V,M0=new ae,gi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=nh.subVectors(i,e).cross(y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||M0.getNormalMatrix(t),s=this.coplanarPoint(nh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},S0=0,Ji=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=ys,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mh,this.blendDst=Sh,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new gi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new se().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var qi=new V,ih=new V,ua=new V,fa=new V,Sr=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ih.copy(t).add(e).multiplyScalar(.5),ua.copy(e).sub(t).normalize(),fa.copy(this.origin).sub(ih);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ua),a=fa.dot(this.direction),c=-fa.dot(ua),l=fa.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*c-a,u=o*a-c,m=r*h,f>=0)if(u>=-m)if(u<=m){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ih).addScaledVector(ua,u),d}intersectSphere(t,e){if(t.radius<0)return null;qi.subVectors(t.center,this.origin);let i=qi.dot(this.direction),s=qi.dot(qi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,m=e.x-o.x,v=e.y-o.y,p=e.z-o.z,g=i.x-o.x,_=i.y-o.y,w=i.z-o.z,b=Math.abs(c),A=Math.abs(l),M=Math.abs(h),x,S,P,R,D,I,L,N,F,z,B,$;if(b>=A&&b>=M?(P=c,I=f,F=m,$=g,c>=0?(x=l,S=h,R=u,D=d,L=v,N=p,z=_,B=w):(x=h,S=l,R=d,D=u,L=p,N=v,z=w,B=_)):A>=M?(P=l,I=u,F=v,$=_,l>=0?(x=h,S=c,R=d,D=f,L=p,N=m,z=w,B=g):(x=c,S=h,R=f,D=d,L=m,N=p,z=g,B=w)):(P=h,I=d,F=p,$=w,h>=0?(x=c,S=l,R=f,D=u,L=m,N=v,z=g,B=_):(x=l,S=c,R=u,D=f,L=v,N=m,z=_,B=g)),P===0)return null;let G=x/P,K=S/P,st=1/P,ht=R-G*I,Pt=D-K*I,Z=L-G*F,ot=N-K*F,ut=z-G*$,It=B-K*$,j=ut*ot-It*Z,vt=ht*It-Pt*ut,Xt=Z*Pt-ot*ht;if(s){if(j<0||vt<0||Xt<0)return null}else if((j<0||vt<0||Xt<0)&&(j>0||vt>0||Xt>0))return null;let Rt=j+vt+Xt;if(Rt===0)return null;let ee=st*(j*I+vt*F+Xt*$);return(Rt>0?ee<0:ee>0)?null:this.at(ee/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xa=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xf=new Gt,Ls=new Sr,da=new Ui,vf=new V,pa=new V,ma=new V,ga=new V,_f=new V,yf=new V,Mf=new V,xa=new se,va=new se,_a=new se,sh=new Ae,ya=new Ae,Sf=new V,Ma=new V,Ye=class extends Rn{constructor(t=new ii,e=new Xa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){ya.setScalar(0);for(let l=0,h=o.length;l<h;l++){let f=c[l];f!==0&&(sh.fromBufferAttribute(o[l],e),a?ya.addScaledVector(sh,f):ya.addScaledVector(sh.sub(i),f))}i.add(ya)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),da.copy(i.boundingSphere),da.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(da.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(da,vf)===null||Ls.origin.distanceToSquared(vf)>(t.far-t.near)**2))&&(xf.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(xf),!(i.boundingBox!==null&&Ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=o[p.materialIndex],_=Math.max(p.start,d.start),w=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let b=_,A=w;b<A;b+=3){let M=a.getX(b),x=a.getX(b+1),S=a.getX(b+2);s=Sa(this,g,t,i,l,h,f,M,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let _=a.getX(p),w=a.getX(p+1),b=a.getX(p+2);s=Sa(this,o,t,i,l,h,f,_,w,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=o[p.materialIndex],_=Math.max(p.start,d.start),w=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let b=_,A=w;b<A;b+=3){let M=b,x=b+1,S=b+2;s=Sa(this,g,t,i,l,h,f,M,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let _=p,w=p+1,b=p+2;s=Sa(this,o,t,i,l,h,f,_,w,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function b0(n,t,e,i,s,r,o,a){let c;if(t.side===Cn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===_s,a),c===null)return null;Ma.copy(a),Ma.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Ma);return l<e.near||l>e.far?null:{distance:l,point:Ma.clone(),object:n}}function Sa(n,t,e,i,s,r,o,a,c,l){n.getVertexAttribute("position",a,pa),n.getVertexAttribute("position",c,ma),n.getVertexAttribute("position",l,ga);let h=b0(n,t,e,i,pa,ma,ga,Sf);if(h){let f=new V;lo.getBarycoord(Sf,pa,ma,ga,f),s&&(n.getVertexAttribute("uv",a,xa),n.getVertexAttribute("uv",c,va),n.getVertexAttribute("uv",l,_a),h.uv=new se().addScaledVector(xa,f.x).addScaledVector(va,f.y).addScaledVector(_a,f.z)),r&&(n.getVertexAttribute("uv1",a,xa),n.getVertexAttribute("uv1",c,va),n.getVertexAttribute("uv1",l,_a),h.uv1=new se().addScaledVector(xa,f.x).addScaledVector(va,f.y).addScaledVector(_a,f.z)),o&&(n.getVertexAttribute("normal",a,_f),n.getVertexAttribute("normal",c,yf),n.getVertexAttribute("normal",l,Mf),h.normal=new V().addScaledVector(_f,f.x).addScaledVector(yf,f.y).addScaledVector(Mf,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new V,materialIndex:0};lo.getNormal(pa,ma,ga,u.normal),h.face=u,h.barycoord=f}return h}var no=new Ae,bf=new Ae,wf=new Ae,Af=new Ae,io=new Ae,ba=new V,rh=new Ui,Tf=new Gt,oh=new Sr,ds=class extends Ye{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lh,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ba),this.boundingBox.expandByPoint(ba)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ui),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ba),this.boundingSphere.expandByPoint(ba)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rh.copy(this.boundingSphere),rh.applyMatrix4(s),t.ray.intersectsSphere(rh)!==!1&&(Tf.copy(s).invert(),oh.copy(t.ray).applyMatrix4(Tf),!(this.boundingBox!==null&&oh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,oh)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(io.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,io),i.x=io.x,i.y=io.y,i.z=io.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ae,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===lh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===So?this.bindMatrixInverse.copy(this.bindMatrix).invert():te("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;bf.fromBufferAttribute(s.attributes.skinIndex,t),wf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(no.copy(e),e.set(0,0,0,0)):(no.set(e.x,e.y,e.z,1),e.set(0,0,0)),no.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=wf.getComponent(r);if(o!==0){let a=bf.getComponent(r);Af.copy(no).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),e.addScaledVector(Af,o)}}return e.isVector4&&(e.w=no.w),e.applyMatrix4(this.bindMatrixInverse)}},$i=class extends Rn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Us=class extends En{constructor(t=null,e=1,i=1,s,r,o,a,c,l=He,h=He,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ef=new Gt,w0=new Gt,ps=class n{constructor(t=[],e=[]){this.uuid=Pr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){te("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Gt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:w0;Ef.multiplyMatrices(a,e[r]),Ef.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Us(e,t,t,Un,Wn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(te("Skeleton: No bone found with UUID:",r),o=new $i),this.bones.push(o),this.boneInverses.push(new Gt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}};var Ns=new Ui,A0=new se(.5,.5),wa=new V,ms=class{constructor(t=new gi,e=new gi,i=new gi,s=new gi,r=new gi,o=new gi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ei,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],v=r[9],p=r[10],g=r[11],_=r[12],w=r[13],b=r[14],A=r[15];if(s[0].setComponents(l-o,d-h,g-m,A-_).normalize(),s[1].setComponents(l+o,d+h,g+m,A+_).normalize(),s[2].setComponents(l+a,d+f,g+v,A+w).normalize(),s[3].setComponents(l-a,d-f,g-v,A-w).normalize(),i)s[4].setComponents(c,u,p,b).normalize(),s[5].setComponents(l-c,d-u,g-p,A-b).normalize();else if(s[4].setComponents(l-c,d-u,g-p,A-b).normalize(),e===ei)s[5].setComponents(l+c,d+u,g+p,A+b).normalize();else if(e===gr)s[5].setComponents(c,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);let e=A0.distanceTo(t.center);return Ns.radius=.7071067811865476+e,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(wa.x=s.normal.x>0?t.max.x:t.min.x,wa.y=s.normal.y>0?t.max.y:t.min.y,wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rf=new Gt,qa=class n{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Rf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ms),i[s].setFromProjectionMatrix(Rf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ms),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var uo=class extends En{constructor(t=[],e=ji,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ki=class extends En{constructor(t,e,i=vi,s,r,o,a=He,c=He,l,h=Ni,f=1){if(h!==Ni&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fo=class extends Ki{constructor(t,e=vi,i=ji,s,r,o=He,a=He,c,l=Ni){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},po=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},br=class n extends ii{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ni(l,3)),this.setAttribute("normal",new ni(h,3)),this.setAttribute("uv",new ni(f,2));function m(v,p,g,_,w,b,A,M,x,S,P){let R=b/x,D=A/S,I=b/2,L=A/2,N=M/2,F=x+1,z=S+1,B=0,$=0,G=new V;for(let K=0;K<z;K++){let st=K*D-L;for(let ht=0;ht<F;ht++){let Pt=ht*R-I;G[v]=Pt*_,G[p]=st*w,G[g]=N,l.push(G.x,G.y,G.z),G[v]=0,G[p]=0,G[g]=M>0?1:-1,h.push(G.x,G.y,G.z),f.push(ht/x),f.push(1-K/S),B+=1}}for(let K=0;K<S;K++)for(let st=0;st<x;st++){let ht=u+st+F*K,Pt=u+st+F*(K+1),Z=u+(st+1)+F*(K+1),ot=u+(st+1)+F*K;c.push(ht,Pt,ot),c.push(Pt,Z,ot),$+=6}a.addGroup(d,$,P),d+=$,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fs=class n extends ii{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,d=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let _=g*u-o;for(let w=0;w<l;w++){let b=w*f-r;m.push(b,-_,0),v.push(0,0,1),p.push(w/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){let w=_+l*g,b=_+l*(g+1),A=_+1+l*(g+1),M=_+1+l*g;d.push(w,b,M),d.push(b,A,M)}this.setIndex(d),this.setAttribute("position",new ni(m,3)),this.setAttribute("normal",new ni(v,3)),this.setAttribute("uv",new ni(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var mo=class extends Ji{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new me(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Vs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Cf(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Cf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function bn(n){let t={};for(let e=0;e<n.length;e++){let i=Vs(n[e]);for(let s in i)t[s]=i[s]}return t}function Cf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function T0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Xh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var bd={clone:Vs,merge:bn},E0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E0,this.fragmentShader=R0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=T0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new me().setHex(s.value);break;case"v2":this.uniforms[i].value=new se().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ya=class extends si{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wr=class extends Ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Za=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ja=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Aa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var gs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends gs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uh:r=t,a=2*e-i;break;case fh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case uh:o=t,c=2*i-e;break;case fh:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),v=m*m,p=v*m,g=-u*p+2*u*v-u*m,_=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*m+1,w=(-1-d)*p+(1.5+d)*v+.5*m,b=d*p-d*v;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+_*o[l+A]+w*o[c+A]+b*o[f+A];return r}},Ka=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Qa=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ja=class extends gs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-e)/(s-e),v=1-m;for(let p=0;p!==a;++p)r[p]=o[l+p]*v+o[c+p]*m;return r}let u=a*2,d=t-1;for(let m=0;m!==a;++m){let v=o[l+m],p=o[c+m],g=d*u+m*2,_=f[g],w=f[g+1],b=t*u+m*2,A=h[b],M=h[b+1],x=P0(i,e,_,A,s);r[m]=wd(x,v,w,M,p)}return r}};function wd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function C0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function P0(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=wd(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=C0(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Hn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hr(e,this.TimeBufferType),this.values=hr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:hr(t.times,Array),values:hr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Aa(t.settings)&&(i.settings={inTangents:hr(t.settings.inTangents,Array),outTangents:hr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ja(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case so:e=this.InterpolantFactoryMethodDiscrete;break;case ka:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break;case ch:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return te("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return ch}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Aa(this.settings)&&(Pf(this.settings.inTangents,t),Pf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Aa(this.settings)&&(If(this.settings.inTangents,t),If(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){ne("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){ne("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&n0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ne("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ca,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let v=e[f+m];if(v!==e[u+m]||v!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function If(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=ka;var xs=class extends Hn{constructor(t,e,i){super(t,e,i)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=so;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Hn{constructor(t,e,i,s){super(t,e,i,s)}};tl.prototype.ValueTypeName="color";var el=class extends Hn{constructor(t,e,i,s){super(t,e,i,s)}};el.prototype.ValueTypeName="number";var nl=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Pe.slerpFlat(r,0,o,l-a,o,l,c);return r}},go=class extends Hn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Hn{constructor(t,e,i){super(t,e,i)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=so;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Hn{constructor(t,e,i,s){super(t,e,i,s)}};il.prototype.ValueTypeName="vector";var Ia={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Lf(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Lf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Lf(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var sl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ad=new sl,Ar=class{constructor(t){this.manager=t!==void 0?t:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ar.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=new WeakMap,rl=class extends Ar{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ia.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=ur.get(o);f===void 0&&(f=[],ur.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=xr("img");function c(){h(),e&&e(this);let f=ur.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}ur.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),Ia.remove(`image:${t}`);let u=ur.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(f)}ur.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ia.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Os=class extends Ar{constructor(t){super(t)}load(t,e,i,s){let r=new En,o=new rl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},xo=class extends Rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new me(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},vo=class extends xo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ah=new Gt,Nf=new V,Df=new V,ol=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Nf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nf),Df.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Df),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ah,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===gr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(ah)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ta=new V,Ea=new Pe,Pi=new V,_o=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ta,Ea,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ea,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ta,Ea,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ea,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},us=new V,Uf=new se,Ff=new se,dn=class extends _o{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Va*2*Math.atan(Math.tan(Fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,Uf,Ff),e.subVectors(Ff,Uf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var yo=class extends _o{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dh=class extends ol{constructor(){super(new yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tr=class extends xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new dh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var fr=-90,dr=1,Er=class extends Rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(fr,dr,t,e);s.layers=this.layers,this.add(s);let r=new dn(fr,dr,t,e);r.layers=this.layers,this.add(r);let o=new dn(fr,dr,t,e);o.layers=this.layers,this.add(o);let a=new dn(fr,dr,t,e);a.layers=this.layers,this.add(a);let c=new dn(fr,dr,t,e);c.layers=this.layers,this.add(c);let l=new dn(fr,dr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},al=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var qh="\\[\\]\\.:\\/",I0=new RegExp("["+qh+"]","g"),Yh="[^"+qh+"]",L0="[^"+qh.replace("\\.","")+"]",N0=/((?:WC+[\/:])*)/.source.replace("WC",Yh),D0=/(WCOD+)?/.source.replace("WCOD",L0),U0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),F0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),O0=new RegExp("^"+N0+D0+U0+F0+"$"),B0=["material","materials","bones","map"],Ra=["__proto__","constructor","prototype"],ph=class{constructor(t,e,i){let s=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(I0,"")}static parseTrackName(t){let e=O0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);B0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ra.includes(i)||Ra.includes(e.objectIndex)||Ra.includes(s)||Ra.includes(r)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=ph;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var HM=new Float32Array(1);var Of=new Gt,Mo=class{constructor(t,e,i=0,s=1/0){this.ray=new Sr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Of.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Of),this}intersectObject(t,e=!0,i=[]){return mh(t,this,i,e),i.sort(Bf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)mh(t[s],this,i,e);return i.sort(Bf),i}};function Bf(n,t){return n.distance-t.distance}function mh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)mh(r[o],t,e,!0)}}var gh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Zh(n,t,e,i){let s=z0(i);switch(e){case Oh:return n*t;case zh:return n*t/s.components*s.byteLength;case fl:return n*t/s.components*s.byteLength;case Ss:return n*t*2/s.components*s.byteLength;case dl:return n*t*2/s.components*s.byteLength;case Bh:return n*t*3/s.components*s.byteLength;case Un:return n*t*4/s.components*s.byteLength;case pl:return n*t*4/s.components*s.byteLength;case Ao:case To:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Eo:case Ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gl:case vl:return Math.max(n,16)*Math.max(t,8)/4;case ml:case xl:return Math.max(n,8)*Math.max(t,8)/2;case _l:case yl:case Sl:case bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ml:case Co:case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case El:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case zl:case kl:case Vl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Gl:case Hl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Po:case Wl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z0(n){switch(n){case Dn:case Nh:return{byteLength:1,components:1};case Cr:case Dh:case _i:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case vi:case cl:case Wn:return{byteLength:4,components:1};case Uh:case Fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yd(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function V0(n){let t=new WeakMap;function e(c,l){let h=c.array,f=c.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,f),c.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,l,h){let f=l.array,u=l.updateRanges;if(n.bindBuffer(h,c),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let v=u[d],p=u[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,v=u.length;m<v;m++){let p=u[m];n.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var G0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H0=`#ifdef USE_ALPHAHASH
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
#endif`,W0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,X0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z0=`#ifdef USE_AOMAP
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
#endif`,J0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$0=`#ifdef USE_BATCHING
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
#endif`,K0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eg=`#ifdef USE_IRIDESCENCE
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
#endif`,ng=`#ifdef USE_BUMPMAP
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ug=`#define PI 3.141592653589793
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
} // validated`,fg=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_g=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rg=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ng=`#ifdef USE_ANISOTROPY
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
#endif`,Dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bg=`PhysicalMaterial material;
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
#endif`,zg=`uniform sampler2D dfgLUT;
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
}`,kg=`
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kg=`#if defined( USE_POINTS_UV )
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
#endif`,Qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ex=`#if defined( USE_MORPHCOLORS )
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
#endif`,nx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ix=`#ifdef USE_MORPHTARGETS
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
#endif`,sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ox=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hx=`#ifdef USE_NORMALMAP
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
#endif`,ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,px=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tx=`float getShadowMask() {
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
}`,Ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Px=`#ifdef USE_SKINNING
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
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#ifdef USE_TRANSMISSION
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gx=`uniform sampler2D t2D;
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`uniform float backgroundBlurriness;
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`#include <common>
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
}`,Zx=`#if DEPTH_PACKING == 3200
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
}`,Jx=`#define DISTANCE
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
}`,$x=`#define DISTANCE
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`uniform float scale;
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
}`,tv=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define LAMBERT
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
}`,rv=`#define MATCAP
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
}`,ov=`#define MATCAP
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
}`,av=`#define NORMAL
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
}`,lv=`#define NORMAL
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
}`,cv=`#define PHONG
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
}`,hv=`#define PHONG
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
}`,uv=`#define STANDARD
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
}`,fv=`#define STANDARD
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
}`,dv=`#define TOON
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
}`,pv=`#define TOON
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
}`,mv=`uniform float size;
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
}`,gv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,vv=`uniform vec3 color;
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
}`,_v=`uniform float rotation;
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
}`,yv=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:G0,alphahash_pars_fragment:H0,alphamap_fragment:W0,alphamap_pars_fragment:X0,alphatest_fragment:q0,alphatest_pars_fragment:Y0,aomap_fragment:Z0,aomap_pars_fragment:J0,batching_pars_vertex:$0,batching_vertex:K0,begin_vertex:Q0,beginnormal_vertex:j0,bsdfs:tg,iridescence_fragment:eg,bumpmap_pars_fragment:ng,clipping_planes_fragment:ig,clipping_planes_pars_fragment:sg,clipping_planes_pars_vertex:rg,clipping_planes_vertex:og,color_fragment:ag,color_pars_fragment:lg,color_pars_vertex:cg,color_vertex:hg,common:ug,defaultnormal_vertex:fg,displacementmap_pars_vertex:dg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:xg,colorspace_pars_fragment:vg,envmap_fragment:_g,envmap_common_pars_fragment:yg,envmap_pars_fragment:Mg,envmap_pars_vertex:Sg,envmap_physical_pars_fragment:Ng,envmap_vertex:bg,fog_vertex:wg,fog_pars_vertex:Ag,fog_fragment:Tg,fog_pars_fragment:Eg,gradientmap_pars_fragment:Rg,lightmap_pars_fragment:Cg,lights_lambert_fragment:Pg,lights_lambert_pars_fragment:Ig,lights_pars_begin:Lg,lights_toon_fragment:Dg,lights_toon_pars_fragment:Ug,lights_phong_fragment:Fg,lights_phong_pars_fragment:Og,lights_physical_fragment:Bg,lights_physical_pars_fragment:zg,lights_fragment_begin:kg,lights_fragment_maps:Vg,lights_fragment_end:Gg,lightprobes_pars_fragment:Hg,logdepthbuf_fragment:Wg,logdepthbuf_pars_fragment:Xg,logdepthbuf_pars_vertex:qg,logdepthbuf_vertex:Yg,map_fragment:Zg,map_pars_fragment:Jg,map_particle_fragment:$g,map_particle_pars_fragment:Kg,metalnessmap_fragment:Qg,metalnessmap_pars_fragment:jg,morphinstance_vertex:tx,morphcolor_vertex:ex,morphnormal_vertex:nx,morphtarget_pars_vertex:ix,morphtarget_vertex:sx,normal_fragment_begin:rx,normal_fragment_maps:ox,normal_pars_fragment:ax,normal_pars_vertex:lx,normal_vertex:cx,normalmap_pars_fragment:hx,clearcoat_normal_fragment_begin:ux,clearcoat_normal_fragment_maps:fx,clearcoat_pars_fragment:dx,iridescence_pars_fragment:px,opaque_fragment:mx,packing:gx,premultiplied_alpha_fragment:xx,project_vertex:vx,dithering_fragment:_x,dithering_pars_fragment:yx,roughnessmap_fragment:Mx,roughnessmap_pars_fragment:Sx,shadowmap_pars_fragment:bx,shadowmap_pars_vertex:wx,shadowmap_vertex:Ax,shadowmask_pars_fragment:Tx,skinbase_vertex:Ex,skinning_pars_vertex:Rx,skinning_vertex:Cx,skinnormal_vertex:Px,specularmap_fragment:Ix,specularmap_pars_fragment:Lx,tonemapping_fragment:Nx,tonemapping_pars_fragment:Dx,transmission_fragment:Ux,transmission_pars_fragment:Fx,uv_pars_fragment:Ox,uv_pars_vertex:Bx,uv_vertex:zx,worldpos_vertex:kx,background_vert:Vx,background_frag:Gx,backgroundCube_vert:Hx,backgroundCube_frag:Wx,cube_vert:Xx,cube_frag:qx,depth_vert:Yx,depth_frag:Zx,distance_vert:Jx,distance_frag:$x,equirect_vert:Kx,equirect_frag:Qx,linedashed_vert:jx,linedashed_frag:tv,meshbasic_vert:ev,meshbasic_frag:nv,meshlambert_vert:iv,meshlambert_frag:sv,meshmatcap_vert:rv,meshmatcap_frag:ov,meshnormal_vert:av,meshnormal_frag:lv,meshphong_vert:cv,meshphong_frag:hv,meshphysical_vert:uv,meshphysical_frag:fv,meshtoon_vert:dv,meshtoon_frag:pv,points_vert:mv,points_frag:gv,shadow_vert:xv,shadow_frag:vv,sprite_vert:_v,sprite_frag:yv},Do=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new uo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new br(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:Vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Bs});r.uniforms.tEquirect.value=e;let o=new Ye(s,r),a=e.minFilter;return e.minFilter===xi&&(e.minFilter=pn),new Er(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Jl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Er(1,10,null),this._boxMesh=new Ye(new br(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ji||t.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Td(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $l(n,t,e){return new Do(n,{minFilter:xi,generateMipmaps:t,type:_i,colorSpace:ro,depthBuffer:e})}function Nr(n,t,e){return new si({name:n,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:Cn,blending:Bs,depthTest:!1,depthWrite:!1})}function Td(n){return Nr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ed(n){return Nr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Mv=256,Rd=256,Sv=512,Kh=class{constructor(t){this._cubeMapGenerator=new Jl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ql(6/r),16),Mv),a=Math.min(2*o,Rd),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=$l(o,!1,!1),i.texture.minFilter=pn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=bv());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ji||t.mapping===Ms?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ql(s),Rd),Sv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$l(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function bv(){return Nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Bi={basic:{uniforms:bn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:bn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:bn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:bn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:bn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new me(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:bn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:bn([Ct.points,Ct.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:bn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:bn([Ct.common,Ct.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:bn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:bn([Ct.sprite,Ct.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:bn([Ct.common,Ct.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:bn([Ct.lights,Ct.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Bi.physical={uniforms:bn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Yl={r:0,b:0,g:0},wv=new Gt,Zd=new ae;Zd.set(-1,0,0,0,1,0,0,0,1);function Av(n,t,e,i,s,r){let o=new me(0),a=s===!0?0:1,c,l,h=null,f=0,u=null,d=new WeakMap,m=null;function v(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let x=M.mapping;(x===ji||x===Ms||x===bo||x===wo)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(A):M=t.get(M)}return M}function p(A){let M=A.background,x=d.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(A,x));let S=A.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new Kh(n)),x.renderTarget=m.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(A){let M=!1,x=v(A);x===null?w(o,a):x&&x.isColor&&(w(x,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,M){let x=v(M);x&&x.isCubeTexture?(l===void 0&&(l=new Ye(new br(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Vs(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wv.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Zd),l.material.toneMapped=Me.getTransfer(x.colorSpace)!==Le,(h!==x||f!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ye(new Fs(2,2),new si({name:"BackgroundMaterial",uniforms:Vs(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Me.getTransfer(x.colorSpace)!==Le,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function w(A,M){A.getRGB(Yl,Xh(n)),e.buffers.color.setClear(Yl.r,Yl.g,Yl.b,M,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),a=M,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,w(o,a)},render:g,addToRenderList:_,dispose:b}}function Tv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(D,I,L,N,F){let z=!1,B=f(D,N,L,I);r!==B&&(r=B,l(r.object)),z=d(D,N,L,F),z&&m(D,N,L,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,b(D,I,L,N),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function f(D,I,L,N){let F=N.wireframe===!0,z=i[I.id];z===void 0&&(z={},i[I.id]=z);let B=D.isInstancedMesh===!0?D.id:0,$=z[B];$===void 0&&($={},z[B]=$);let G=$[L.id];G===void 0&&(G={},$[L.id]=G);let K=G[F];return K===void 0&&(K=u(c()),G[F]=K),K}function u(D){let I=[],L=[],N=[];for(let F=0;F<e;F++)I[F]=0,L[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:N,object:D,attributes:{},index:null}}function d(D,I,L,N){let F=r.attributes,z=I.attributes,B=0,$=L.getAttributes();for(let G in $)if($[G].location>=0){let st=F[G],ht=z[G];if(ht===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(ht=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(ht=D.instanceColor)),st===void 0||st.attribute!==ht||ht&&st.data!==ht.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function m(D,I,L,N){let F={},z=I.attributes,B=0,$=L.getAttributes();for(let G in $)if($[G].location>=0){let st=z[G];st===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(st=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(st=D.instanceColor));let ht={};ht.attribute=st,st&&st.data&&(ht.data=st.data),F[G]=ht,B++}r.attributes=F,r.attributesNum=B,r.index=N}function v(){let D=r.newAttributes;for(let I=0,L=D.length;I<L;I++)D[I]=0}function p(D){g(D,0)}function g(D,I){let L=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;L[D]=1,N[D]===0&&(n.enableVertexAttribArray(D),N[D]=1),F[D]!==I&&(n.vertexAttribDivisor(D,I),F[D]=I)}function _(){let D=r.newAttributes,I=r.enabledAttributes;for(let L=0,N=I.length;L<N;L++)I[L]!==D[L]&&(n.disableVertexAttribArray(L),I[L]=0)}function w(D,I,L,N,F,z,B){B===!0?n.vertexAttribIPointer(D,I,L,F,z):n.vertexAttribPointer(D,I,L,N,F,z)}function b(D,I,L,N){v();let F=N.attributes,z=L.getAttributes(),B=I.defaultAttributeValues;for(let $ in z){let G=z[$];if(G.location>=0){let K=F[$];if(K===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){let st=K.normalized,ht=K.itemSize,Pt=t.get(K);if(Pt===void 0)continue;let Z=Pt.buffer,ot=Pt.type,ut=Pt.bytesPerElement,It=ot===n.INT||ot===n.UNSIGNED_INT||K.gpuType===cl;if(K.isInterleavedBufferAttribute){let j=K.data,vt=j.isInterleavedBuffer===!0?j.stride:j.itemSize,Xt=K.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let Rt=0;Rt<G.locationSize;Rt++)g(G.location+Rt,j.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Rt=0;Rt<G.locationSize;Rt++)p(G.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Rt=0;Rt<G.locationSize;Rt++)w(G.location+Rt,ht/G.locationSize,ot,st,vt*ut,(Xt+ht/G.locationSize*Rt)*ut,It)}else{if(K.isInstancedBufferAttribute){for(let j=0;j<G.locationSize;j++)g(G.location+j,K.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let j=0;j<G.locationSize;j++)p(G.location+j);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let j=0;j<G.locationSize;j++)w(G.location+j,ht/G.locationSize,ot,st,ht*ut,ht/G.locationSize*j*ut,It)}}else if(B!==void 0){let st=B[$];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(G.location,st);break;case 3:n.vertexAttrib3fv(G.location,st);break;case 4:n.vertexAttrib4fv(G.location,st);break;default:n.vertexAttrib1fv(G.location,st)}}}}_()}function A(){P();for(let D in i){let I=i[D];for(let L in I){let N=I[L];for(let F in N){let z=N[F];for(let B in z)h(z[B].object),delete z[B];delete N[F]}}delete i[D]}}function M(D){if(i[D.id]===void 0)return;let I=i[D.id];for(let L in I){let N=I[L];for(let F in N){let z=N[F];for(let B in z)h(z[B].object),delete z[B];delete N[F]}}delete i[D.id]}function x(D){for(let I in i){let L=i[I];for(let N in L){let F=L[N];if(F[D.id]===void 0)continue;let z=F[D.id];for(let B in z)h(z[B].object),delete z[B];delete F[D.id]}}}function S(D){for(let I in i){let L=i[I],N=D.isInstancedMesh===!0?D.id:0,F=L[N];if(F!==void 0){for(let z in F){let B=F[z];for(let $ in B)h(B[$].object),delete B[$];delete F[z]}delete L[N],Object.keys(L).length===0&&delete i[I]}}}function P(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function Ev(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Rv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Un&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Dn&&x!==Wn&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(te("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,maxSamples:A,samples:M}}function Cv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new gi,a=new ae,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,g=n.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let _=r?0:i,w=_*4,b=g.clippingState||null;c.value=b,b=h(m,u,w,d);for(let A=0;A!==w;++A)b[A]=e[A];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,m){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=c.value,m!==!0||p===null){let g=d+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,b=d;w!==v;++w,b+=4)o.copy(f[w]).applyMatrix4(_,a),o.normal.toArray(p,b),p[b+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var Cd=256,Pv=3,Iv=20,Jd=256,$d=16,Lv=3,Nv=new V,Dv=new me,Kl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Nv}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Dv));let p=new Er(i,s,h);return p.position.copy(a),p.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Cd,ql(t))}_fromTexture(t,e){t.mapping===ji||t.mapping===Ms?this._setSize(t.image.length===0?Cd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=$l(t,!1,!1),i=Math.log2(t)-Pv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$l(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Uv(),this._integrationMaterial=Fv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$d);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Lv)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Jd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ov());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Uv(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jd}u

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
	`)}function Fv(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$d}},`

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
	`)}function Ov(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Iv}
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
	`)}function Bv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===bo||d===wo)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new Do(m.height);return v.fromEquirectangularTexture(n,u),t.set(u,v),u.addEventListener("dispose",l),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===bo||d===wo,v=d===ji||d===Ms;if(m||v){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Kl(n)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return m&&_&&_.height>0||v&&_&&c(_)?(i===null&&(i=new Kl(n)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===bo?u.mapping=ji:d===wo&&(u.mapping=Ms),u}function c(u){let d=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&d++;return d===m}function l(u){let d=u.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function zv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Li("WebGLRenderer: "+i+" extension not supported."),s}}}function kv(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)t.update(v[p],n.ARRAY_BUFFER)}function f(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=v!==null?v.count:p.count-1,w=p.count>=65535?ho:co,b=new w(Math.ceil(_/3)*6,1),A=b.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,P=0;S<_;S+=3){let R=x[S+0],D=x[S+1],I=x[S+2];A[P++]=R,A[P++]=D,A[P++]=D,A[P++]=I,A[P++]=I,A[P++]=R}}else{g=p.version;for(let x=0,S=0;x<_;x+=3){let P=x+0,R=x+1,D=x+2;A[S++]=P,A[S++]=R,A[S++]=R,A[S++]=D,A[S++]=D,A[S++]=P}}b.version=g;let M=r.get(m);M&&t.remove(M),r.set(m,b)}function u(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function Vv(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function l(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let v=0;for(let p=0;p<d;p++)v+=u[p];e.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Gv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Hv(n,t,e){let i=new WeakMap,s=new Ae;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let P=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),v===!0&&(w=3);let b=a.attributes.position.count*w,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*A*4*f),x=new ao(M,b,A,f);x.type=Wn,x.needsUpdate=!0;let S=w*4;for(let R=0;R<f;R++){let D=p[R],I=g[R],L=_[R],N=b*A*4*R;for(let F=0;F<D.count;F++){let z=F*S;d===!0&&(s.fromBufferAttribute(D,F),M[N+z+0]=s.x,M[N+z+1]=s.y,M[N+z+2]=s.z,M[N+z+3]=0),m===!0&&(s.fromBufferAttribute(I,F),M[N+z+4]=s.x,M[N+z+5]=s.y,M[N+z+6]=s.z,M[N+z+7]=0),v===!0&&(s.fromBufferAttribute(L,F),M[N+z+8]=s.x,M[N+z+9]=s.y,M[N+z+10]=s.z,M[N+z+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new se(b,A)},i.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Wv(n,t,e,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Xv={[wh]:"LINEAR_TONE_MAPPING",[Ah]:"REINHARD_TONE_MAPPING",[Th]:"CINEON_TONE_MAPPING",[Eh]:"ACES_FILMIC_TONE_MAPPING",[Ch]:"AGX_TONE_MAPPING",[Ph]:"NEUTRAL_TONE_MAPPING",[Rh]:"CUSTOM_TONE_MAPPING"};function qv(n,t,e,i,s,r){let o=new Vn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new ii;h.setAttribute("position",new ni([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ni([0,2,0,0,2,0],2));let f=new Ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ye(h,f),d=new yo(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,_=null,w=[],b=!1,A=performance.now();this.setSize=function(M,x){o.setSize(M,x),a!==null&&a.setSize(M,x),c!==null&&c.setSize(M,x);for(let S=0;S<w.length;S++){let P=w[S];P.setSize&&P.setSize(M,x)}},this.setEffects=function(M){w=M,b=w.length>0&&w[0].isRenderPass===!0;let x=o.width,S=o.height;w.length>0&&a===null&&(a=new Vn(x,S,{type:_i,depthBuffer:!1,stencilBuffer:!1}),c=new Vn(x,S,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(R=>R.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&l===null&&(l=new Ki(x,S),r===!0&&(l.format=Fi,l.type=ks)),o.dispose(),o.depthTexture=P?l:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let R=0;R<w.length;R++){let D=w[R];D.setSize&&D.setSize(x,S),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(M,x){if(p||M.toneMapping===Nn&&w.length===0)return!1;if(_=x,x!==null){let S=x.width,P=x.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return b===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Nn,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=g,p=!0;let x=performance.now(),S=(x-A)/1e3;A=x;let P=o,R=a;for(let D=0;D<w.length;D++){let I=w[D];I.enabled!==!1&&(I.render(M,R,P,S),I.needsSwap!==!1&&(P=R,R=R===a?c:a))}if(m!==M.outputColorSpace||v!==M.toneMapping){m=M.outputColorSpace,v=M.toneMapping,f.defines={},Me.getTransfer(m)===Le&&(f.defines.SRGB_TRANSFER="");let D=Xv[v];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(_),M.render(u,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Kd=new En,Qd=new Ki(1,1),jd=new fo(1),tp=new ao,ep=new Wa,np=new uo,Pd=[],Id=[],Ld=new Float32Array(16),Nd=new Float32Array(9),Dd=new Float32Array(4);function Dr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Pd[s];if(r===void 0&&(r=new Float32Array(s),Pd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function on(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function an(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ql(n,t){let e=Id[t];e===void 0&&(e=new Int32Array(t),Id[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Yv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2fv(this.addr,t),an(e,t)}}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;n.uniform3fv(this.addr,t),an(e,t)}}function $v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4fv(this.addr,t),an(e,t)}}function Kv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;Dd.set(i),n.uniformMatrix2fv(this.addr,!1,Dd),an(e,i)}}function Qv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;Nd.set(i),n.uniformMatrix3fv(this.addr,!1,Nd),an(e,i)}}function jv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;Ld.set(i),n.uniformMatrix4fv(this.addr,!1,Ld),an(e,i)}}function t_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2iv(this.addr,t),an(e,t)}}function n_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3iv(this.addr,t),an(e,t)}}function i_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4iv(this.addr,t),an(e,t)}}function s_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function r_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2uiv(this.addr,t),an(e,t)}}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3uiv(this.addr,t),an(e,t)}}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4uiv(this.addr,t),an(e,t)}}function jl(n){return n.version===0&&(n.compareFunction=Gh,n.needsUpdate=!0),n}function l_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=jl(Qd):r=Kd,e.setTexture2D(t||r,s)}function c_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ep,s)}function h_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=jl(jd):r=np,e.setTextureCube(t||r,s)}function u_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||tp,s)}function f_(n){switch(n){case 5126:return Yv;case 35664:return Zv;case 35665:return Jv;case 35666:return $v;case 35674:return Kv;case 35675:return Qv;case 35676:return jv;case 5124:case 35670:return t_;case 35667:case 35671:return e_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return o_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}function d_(n,t){n.uniform1fv(this.addr,t)}function p_(n,t){let e=Dr(t,this.size,2);n.uniform2fv(this.addr,e)}function m_(n,t){let e=Dr(t,this.size,3);n.uniform3fv(this.addr,e)}function g_(n,t){let e=Dr(t,this.size,4);n.uniform4fv(this.addr,e)}function x_(n,t){let e=Dr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function v_(n,t){let e=Dr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function __(n,t){let e=Dr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function y_(n,t){n.uniform1iv(this.addr,t)}function M_(n,t){n.uniform2iv(this.addr,t)}function S_(n,t){n.uniform3iv(this.addr,t)}function b_(n,t){n.uniform4iv(this.addr,t)}function w_(n,t){n.uniform1uiv(this.addr,t)}function A_(n,t){n.uniform2uiv(this.addr,t)}function T_(n,t){n.uniform3uiv(this.addr,t)}function E_(n,t){n.uniform4uiv(this.addr,t)}function R_(n,t,e){let i=this.cache,s=t.length,r=Ql(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=jl(Qd):o=Kd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function C_(n,t,e){let i=this.cache,s=t.length,r=Ql(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ep,r[o])}function P_(n,t,e){let i=this.cache,s=t.length,r=Ql(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=jl(jd):o=np;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function I_(n,t,e){let i=this.cache,s=t.length,r=Ql(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tp,r[o])}function L_(n){switch(n){case 5126:return d_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return x_;case 35675:return v_;case 35676:return __;case 5124:case 35670:return y_;case 35667:case 35671:return M_;case 35668:case 35672:return S_;case 35669:case 35673:return b_;case 5125:return w_;case 36294:return A_;case 36295:return T_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return I_}}var Qh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=f_(e.type)}},jh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L_(e.type)}},tu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Jh=/(\w+)(\])?(\[|\.)?/g;function Ud(n,t){n.seq.push(t),n.map[t.id]=t}function N_(n,t,e){let i=n.name,s=i.length;for(Jh.lastIndex=0;;){let r=Jh.exec(i),o=Jh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ud(e,l===void 0?new Qh(a,n,t):new jh(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new tu(a),Ud(e,f)),e=f}}}var Ir=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);N_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Fd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var D_=37297,U_=0;function F_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Od=new ae;function O_(n){Me._getMatrix(Od,Me.workingColorSpace,n);let t=`mat3( ${Od.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(n)){case oo:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Bd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+F_(n.getShaderSource(t),a)}else return r}function B_(n,t){let e=O_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var z_={[wh]:"Linear",[Ah]:"Reinhard",[Th]:"Cineon",[Eh]:"ACESFilmic",[Ch]:"AgX",[Ph]:"Neutral",[Rh]:"Custom"};function k_(n,t){let e=z_[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zl=new V;function V_(){Me.getLuminanceCoefficients(Zl);let n=Zl.x.toFixed(4),t=Zl.y.toFixed(4),e=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function H_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function W_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function No(n){return n!==""}function zd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function kd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var X_=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(n){return n.replace(X_,q_)}function q_(n,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return eu(e)}var Y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(n){return n.replace(Y_,Z_)}function Z_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var J_={[Qi]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function $_(n){return J_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var K_={[Ms]:"ENVMAP_MODE_REFRACTION"};function Q_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":K_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var j_={[bh]:"ENVMAP_BLENDING_MULTIPLY",[od]:"ENVMAP_BLENDING_MIX",[ad]:"ENVMAP_BLENDING_ADD"};function ty(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":j_[n.combine]||"ENVMAP_BLENDING_NONE"}function ey(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=$_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Q_(e),f=ty(e),u=G_(e),d=H_(r),m=s.createProgram(),v,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(No).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(No).join(`
`),p.length>0&&(p+=`
`)):(v=[Gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),p=[Gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?pe.tonemapping_pars_fragment:"",e.toneMapping!==Nn?k_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,B_("linearToOutputTexel",e.outputColorSpace),V_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(No).join(`
`)),o=eu(o),o=zd(o,e),o=kd(o,e),a=eu(a),a=zd(a,e),a=kd(a,e),o=Vd(o),a=Vd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Io?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Io?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+v+o,w=g+p+a,b=Fd(s,s.VERTEX_SHADER,_),A=Fd(s,s.FRAGMENT_SHADER,w);s.attachShader(m,b),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(A)||"",N=D.trim(),F=I.trim(),z=L.trim(),B=!0,$=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,A);else{let G=Bd(s,b,"vertex"),K=Bd(s,A,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+G+`
`+K)}else N!==""?te("WebGLProgram: Program Info Log:",N):(F===""||z==="")&&($=!1);$&&(R.diagnostics={runnable:B,programLog:N,vertexShader:{log:F,prefix:v},fragmentShader:{log:z,prefix:p}})}s.deleteShader(b),s.deleteShader(A),x=new Ir(s,m),S=W_(s,m)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,D_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=A,this}var ny=0,nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new iu(t),e.set(t,i)),i}},iu=class{constructor(t){this.id=ny++,this.code=t,this.usedTimes=0}};function iy(n){return n===Ss||n===Co||n===Po}function sy(n,t,e,i,s,r){let o=new yr,a=new nu,c=new Set,l=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,S,P,R,D,I){let L=R.fog,N=D.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||F,z),$=u[x.type],G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&te("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let K=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,st=K!==void 0?K.length:0,ht=0;N.morphAttributes.position!==void 0&&(ht=1),N.morphAttributes.normal!==void 0&&(ht=2),N.morphAttributes.color!==void 0&&(ht=3);let Pt,Z,ot,ut;if($){let wt=Bi[$];Pt=wt.vertexShader,Z=wt.fragmentShader}else{Pt=x.vertexShader,Z=x.fragmentShader;let wt=a.getVertexShaderStage(x),fe=a.getFragmentShaderStage(x);a.update(x,wt,fe),ot=wt.id,ut=fe.id}let It=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),vt=D.isInstancedMesh===!0,Xt=D.isBatchedMesh===!0,Rt=!!x.map,ee=!!x.matcap,ue=!!B,Qt=ue&&B.isPMREMTexture===!0,Ue=!!x.aoMap,ye=!!x.lightMap,be=!!x.bumpMap&&x.wireframe===!1,jt=!!x.normalMap,Ce=!!x.displacementMap,J=!!x.emissiveMap,At=!!x.metalnessMap,Jt=!!x.roughnessMap,Ee=x.anisotropy>0,U=x.clearcoat>0,Vt=x.diffuseRoughness>0,Ut=x.dispersion>0,Wt=x.retroreflectivity>0,Q=x.iridescence>0,re=x.sheen>0,Lt=x.transmission>0,Ft=Ee&&!!x.anisotropyMap,C=U&&!!x.clearcoatMap,T=U&&!!x.clearcoatNormalMap,Y=U&&!!x.clearcoatRoughnessMap,at=Vt&&!!x.diffuseRoughnessMap,nt=Q&&!!x.iridescenceMap,pt=Q&&!!x.iridescenceThicknessMap,rt=re&&!!x.sheenColorMap,tt=re&&!!x.sheenRoughnessMap,it=!!x.specularMap,_t=!!x.specularColorMap,Dt=!!x.specularIntensityMap,O=Lt&&!!x.transmissionMap,et=Lt&&!!x.thicknessMap,ct=!!x.gradientMap,ft=!!x.alphaMap,Mt=x.alphaTest>0,bt=!!x.alphaHash,$t=!!x.extensions,lt=Nn;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(lt=n.toneMapping);let le=Qt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,kt={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:Pt,fragmentShader:Z,defines:x.defines,customVertexShaderID:ot,customFragmentShaderID:ut,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Xt,batchingColor:Xt&&D._colorsTexture!==null,instancing:vt,instancingColor:vt&&D.instanceColor!==null,instancingMorph:vt&&D.morphTexture!==null,outputColorSpace:It===null?n.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Rt,matcap:ee,envMap:ue,envMapMode:ue&&B.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?le.length-1:null,envMapSize:Qt?le[0].width:null,aoMap:Ue,lightMap:ye,bumpMap:be,normalMap:jt,displacementMap:Ce,emissiveMap:J,normalMapObjectSpace:jt&&x.normalMapType===hd,normalMapTangentSpace:jt&&x.normalMapType===Xl,packedNormalMap:jt&&x.normalMapType===Xl&&iy(x.normalMap.format),metalnessMap:At,roughnessMap:Jt,anisotropy:Ee,anisotropyMap:Ft,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:Vt,diffuseRoughnessMap:at,dispersion:Ut,retroreflection:Wt,iridescence:Q,iridescenceMap:nt,iridescenceThicknessMap:pt,sheen:re,sheenColorMap:rt,sheenRoughnessMap:tt,specularMap:it,specularColorMap:_t,specularIntensityMap:Dt,transmission:Lt,transmissionMap:O,thicknessMap:et,gradientMap:ct,opaque:x.transparent===!1&&x.blending===ys&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:Mt,alphaHash:bt,combine:x.combine,mapUv:Rt&&d(x.map.channel),aoMapUv:Ue&&d(x.aoMap.channel),lightMapUv:ye&&d(x.lightMap.channel),bumpMapUv:be&&d(x.bumpMap.channel),normalMapUv:jt&&d(x.normalMap.channel),displacementMapUv:Ce&&d(x.displacementMap.channel),emissiveMapUv:J&&d(x.emissiveMap.channel),metalnessMapUv:At&&d(x.metalnessMap.channel),roughnessMapUv:Jt&&d(x.roughnessMap.channel),anisotropyMapUv:Ft&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(x.sheenRoughnessMap.channel),specularMapUv:it&&d(x.specularMap.channel),specularColorMapUv:_t&&d(x.specularColorMap.channel),specularIntensityMapUv:Dt&&d(x.specularIntensityMap.channel),transmissionMapUv:O&&d(x.transmissionMap.channel),thicknessMapUv:et&&d(x.thicknessMap.channel),alphaMapUv:ft&&d(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(jt||Ee),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Rt||ft),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&jt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:j,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ht,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:Rt&&x.map.isVideoTexture===!0&&Me.getTransfer(x.map.colorSpace)===Le,decodeVideoTextureEmissive:J&&x.emissiveMap.isVideoTexture===!0&&Me.getTransfer(x.emissiveMap.colorSpace)===Le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pn,flipSided:x.side===Cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||Xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(p(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let S=u[x.type],P;if(S){let R=Bi[S];P=bd.clone(R.uniforms)}else P=x.uniforms;return P}function w(x,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new ey(n,S,x,s),l.push(P),h.set(S,P)),P}function b(x){if(--x.usedTimes===0){let S=l.indexOf(x);l[S]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:A,programs:l,dispose:M}}function ry(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function oy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Hd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Wd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,v,p,g){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:g},n[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=m,_.materialVariant=o(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=p,_.group=g),t++,_}function c(u,d,m,v,p,g,_){_.reversedDepth===!0&&(p=-p);let w=a(u,d,m,v,p,g);m.transmission>0?i.push(w):m.transparent===!0?s.push(w):e.push(w)}function l(u,d,m,v,p,g){let _=a(u,d,m,v,p,g);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||oy),i.length>1&&i.sort(d||Hd),s.length>1&&s.sort(d||Hd)}function f(){for(let u=t,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function ay(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Wd,n.set(i,[o])):s>=r.length?(o=new Wd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ly(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new me};break;case"SpotLight":e={position:new V,direction:new V,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function cy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var hy=0;function uy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function fy(n){let t=new ly,e=cy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Gt,o=new Gt;function a(l){let h=0,f=0,u=0,d=0,m=0,v=0,p=0,g=0,_=0,w=0,b=0,A=0,M=0,x=0,S=0,P=0;l.sort(uy);for(let D=0,I=l.length;D<I;D++){let L=l[D],N=L.color,F=L.intensity,z=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ss?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=N.r*F,f+=N.g*F,u+=N.b*F;else if(L.isSunLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,K=e.get(L);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=K,i.sunShadowMap[m]=B;let st=G.getViewportCount();for(let ht=0;ht<st;ht++)i.sunShadowMatrix[v+ht]=G.getMatrix(ht),i.sunShadowCascade[v+ht]=G._cascadeData[ht];v+=st,m++}i.sun[d]=$,d++}else if(L.isDirectionalLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,K=e.get(L);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,i.directionalShadow[p]=K,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=L.shadow.matrix,A++}i.directional[p]=$,p++}else if(L.isSpotLight){let $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(N).multiplyScalar(F),$.distance=z,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,i.spot[_]=$;let G=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,G.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[_]=G.matrix,L.castShadow){let K=e.get(L);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,i.spotShadow[_]=K,i.spotShadowMap[_]=B,x++}_++}else if(L.isRectAreaLight){let $=t.get(L);$.color.copy(N).multiplyScalar(F),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),i.rectArea[w]=$,w++}else if(L.isPointLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let G=L.shadow,K=e.get(L);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,K.shadowCameraNear=G.camera.near,K.shadowCameraFar=G.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=L.shadow.matrix,M++}i.point[g]=$,g++}else if(L.isHemisphereLight){let $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(F),$.groundColor.copy(L.groundColor).multiplyScalar(F),i.hemi[b]=$,b++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let R=i.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==w||R.hemiLength!==b||R.numSunShadows!==m||R.numDirectionalShadows!==A||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=p,i.spot.length=_,i.rectArea.length=w,i.point.length=g,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=p,R.pointLength=g,R.spotLength=_,R.rectAreaLength=w,R.hemiLength=b,R.numSunShadows=m,R.numDirectionalShadows=A,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=S,i.version=hy++)}function c(l,h){let f=0,u=0,d=0,m=0,v=0,p=0,g=h.matrixWorldInverse;for(let _=0,w=l.length;_<w;_++){let b=l[_];if(b.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),f++}else if(b.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(b.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:i}}function Xd(n){let t=new fy(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function dy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xd(n),t.set(s,[a])):r>=o.length?(a=new Xd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,my=`uniform sampler2D shadow_pass;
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
}`,gy=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],xy=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],qd=new Gt,Lo=new V,$h=new V;function vy(n,t,e){let i=new ms,s=new se,r=new se,o=new Ae,a=new Za,c=new Ja,l={},h=e.maxTextureSize,f={[_s]:Cn,[Cn]:_s,[Pn]:Pn},u=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:py,fragmentShader:my}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new ii;m.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ye(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qi;let g=this.type;this.render=function(M,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Vf&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qi);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Bs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(F=>F.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,F=M.length;N<F;N++){let z=M[N],B=z.shadow;if(B===void 0){te("WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let $=B.getFrameExtents();s.multiply($),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,B.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Rr){if(z.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Vn(s.x,s.y,{format:Ss,type:_i,minFilter:pn,magFilter:pn,generateMipmaps:!1}),B.map.texture.name=z.name+".shadowMap",B.map.depthTexture=new Ki(s.x,s.y,Wn),B.map.depthTexture.name=z.name+".shadowMapDepth",B.map.depthTexture.format=Ni,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=He,B.map.depthTexture.magFilter=He}else z.isPointLight?(B.map=new Do(s.x),B.map.depthTexture=new fo(s.x,vi)):(B.map=new Vn(s.x,s.y),B.map.depthTexture=new Ki(s.x,s.y,vi)),B.map.depthTexture.name=z.name+".shadowMap",B.map.depthTexture.format=Ni,this.type===Qi?(B.map.depthTexture.compareFunction=G?Vh:kh,B.map.depthTexture.minFilter=pn,B.map.depthTexture.magFilter=pn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=He,B.map.depthTexture.magFilter=He);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();z.isPointLight!==!0&&B.updateMatrices(z,S);let st=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let ht=0;ht<K;ht++){let Pt=B.getCamera(ht);if(z.isPointLight){let Z=B.camera,ot=B.matrix,ut=z.distance||Z.far;ut!==Z.far&&(Z.far=ut,Z.updateProjectionMatrix()),Lo.setFromMatrixPosition(z.matrixWorld),Z.position.copy(Lo),$h.copy(Z.position),$h.add(gy[ht]),Z.up.copy(xy[ht]),Z.lookAt($h),Z.updateMatrixWorld(),ot.makeTranslation(-Lo.x,-Lo.y,-Lo.z),qd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(qd,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,ht),n.clear();else{ht===0&&(n.setRenderTarget(B.map),n.clear());let Z=B.getViewport(ht);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),I.viewport(o)}i=B.getFrustum(ht),b(x,S,Pt,z,st,this.type)}B.isPointLightShadow!==!0&&this.type===Rr&&_(B,S),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(P,R,D)};function _(M,x){let S=t.update(v);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Vn(s.x,s.y,{format:Ss,type:_i}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,S,u,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,S,d,v,null)}function w(M,x,S,P){let R=null,D=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)R=D;else if(R=S.isPointLight===!0?c:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=R.uuid,L=x.uuid,N=l[I];N===void 0&&(N={},l[I]=N);let F=N[L];F===void 0&&(F=R.clone(),N[L]=F,x.addEventListener("dispose",A)),R=F}if(R.visible=x.visible,R.wireframe=x.wireframe,P===Rr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let I=n.properties.get(R);I.light=S}return R}function b(M,x,S,P,R,D){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Rr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let N=t.update(M),F=M.material;if(Array.isArray(F)){let z=N.groups;for(let B=0,$=z.length;B<$;B++){let G=z[B],K=F[G.materialIndex];if(K&&K.visible){let st=w(M,K,P,D);M.onBeforeShadow(n,M,x,S,N,st,G),n.renderBufferDirect(S,null,N,st,M,G),M.onAfterShadow(n,M,x,S,N,st,G)}}}else if(F.visible){let z=w(M,F,P,D);M.onBeforeShadow(n,M,x,S,N,z,null),n.renderBufferDirect(S,null,N,z,M,null),M.onAfterShadow(n,M,x,S,N,z,null)}}let L=M.children;for(let N=0,F=L.length;N<F;N++)b(L[N],x,S,P,R,D)}function A(M){M.target.removeEventListener("dispose",A);for(let S in l){let P=l[S],R=M.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function _y(n,t){function e(){let O=!1,et=new Ae,ct=null,ft=new Ae(0,0,0,0);return{setMask:function(Mt){ct!==Mt&&!O&&(n.colorMask(Mt,Mt,Mt,Mt),ct=Mt)},setLocked:function(Mt){O=Mt},setClear:function(Mt,bt,$t,lt,le){le===!0&&(Mt*=lt,bt*=lt,$t*=lt),et.set(Mt,bt,$t,lt),ft.equals(et)===!1&&(n.clearColor(Mt,bt,$t,lt),ft.copy(et))},reset:function(){O=!1,ct=null,ft.set(-1,0,0,0)}}}function i(){let O=!1,et=!1,ct=null,ft=null,Mt=null;return{setReversed:function(bt){if(et!==bt){let $t=t.get("EXT_clip_control");bt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),et=bt;let lt=Mt;Mt=null,this.setClear(lt)}},getReversed:function(){return et},setTest:function(bt){bt?j(n.DEPTH_TEST):vt(n.DEPTH_TEST)},setMask:function(bt){ct!==bt&&!O&&(n.depthMask(bt),ct=bt)},setFunc:function(bt){if(et&&(bt=Md[bt]),ft!==bt){switch(bt){case La:n.depthFunc(n.NEVER);break;case Na:n.depthFunc(n.ALWAYS);break;case Da:n.depthFunc(n.LESS);break;case mr:n.depthFunc(n.LEQUAL);break;case Ua:n.depthFunc(n.EQUAL);break;case Fa:n.depthFunc(n.GEQUAL);break;case Oa:n.depthFunc(n.GREATER);break;case Ba:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=bt}},setLocked:function(bt){O=bt},setClear:function(bt){Mt!==bt&&(Mt=bt,et&&(bt=1-bt),n.clearDepth(bt))},reset:function(){O=!1,ct=null,ft=null,Mt=null,et=!1}}}function s(){let O=!1,et=null,ct=null,ft=null,Mt=null,bt=null,$t=null,lt=null,le=null;return{setTest:function(kt){O||(kt?j(n.STENCIL_TEST):vt(n.STENCIL_TEST))},setMask:function(kt){et!==kt&&!O&&(n.stencilMask(kt),et=kt)},setFunc:function(kt,wt,fe){(ct!==kt||ft!==wt||Mt!==fe)&&(n.stencilFunc(kt,wt,fe),ct=kt,ft=wt,Mt=fe)},setOp:function(kt,wt,fe){(bt!==kt||$t!==wt||lt!==fe)&&(n.stencilOp(kt,wt,fe),bt=kt,$t=wt,lt=fe)},setLocked:function(kt){O=kt},setClear:function(kt){le!==kt&&(n.clearStencil(kt),le=kt)},reset:function(){O=!1,et=null,ct=null,ft=null,Mt=null,bt=null,$t=null,lt=null,le=null}}}let r=new e,o=new i,a=new s,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],v=null,p=!1,g=null,_=null,w=null,b=null,A=null,M=null,x=null,S=new me(0,0,0),P=0,R=!1,D=null,I=null,L=null,N=null,F=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=$>=2);let K=null,st={},ht=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),Z=new Ae().fromArray(ht),ot=new Ae().fromArray(Pt);function ut(O,et,ct,ft){let Mt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(O,bt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<ct;$t++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(et+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return bt}let It={};It[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),It[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),It[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(mr),jt(!1),Ce(xh),j(n.CULL_FACE),ye(Bs);function j(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function vt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Xt(O,et){return O===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===et&&u[n.READ_FRAMEBUFFER]===et?!1:(n.bindFramebuffer(n.FRAMEBUFFER,et),u[n.DRAW_FRAMEBUFFER]=et,u[n.READ_FRAMEBUFFER]=et,!0):u[O]===et?!1:(n.bindFramebuffer(O,et),u[O]=et,!0)}function Rt(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),u[O]||null}function ee(O,et){let ct=m,ft=!1;if(O){ct=d.get(et),ct===void 0&&(ct=[],d.set(et,ct));let Mt=O.textures;if(ct.length!==Mt.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,$t=Mt.length;bt<$t;bt++)ct[bt]=n.COLOR_ATTACHMENT0+bt;ct.length=Mt.length,ft=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,ft=!0);ft&&n.drawBuffers(ct)}function ue(O){return v!==O?(n.useProgram(O),v=O,!0):!1}let Qt={[zs]:n.FUNC_ADD,[Hf]:n.FUNC_SUBTRACT,[Wf]:n.FUNC_REVERSE_SUBTRACT};Qt[Xf]=n.MIN,Qt[qf]=n.MAX;let Ue={[Yf]:n.ZERO,[Zf]:n.ONE,[Jf]:n.SRC_COLOR,[Mh]:n.SRC_ALPHA,[ed]:n.SRC_ALPHA_SATURATE,[jf]:n.DST_COLOR,[Kf]:n.DST_ALPHA,[$f]:n.ONE_MINUS_SRC_COLOR,[Sh]:n.ONE_MINUS_SRC_ALPHA,[td]:n.ONE_MINUS_DST_COLOR,[Qf]:n.ONE_MINUS_DST_ALPHA,[nd]:n.CONSTANT_COLOR,[id]:n.ONE_MINUS_CONSTANT_COLOR,[sd]:n.CONSTANT_ALPHA,[rd]:n.ONE_MINUS_CONSTANT_ALPHA};function ye(O,et,ct,ft,Mt,bt,$t,lt,le,kt){if(O===Bs){p===!0&&(vt(n.BLEND),p=!1);return}if(p===!1&&(j(n.BLEND),p=!0),O!==Gf){if(O!==g||kt!==R){if((_!==zs||A!==zs)&&(n.blendEquation(n.FUNC_ADD),_=zs,A=zs),kt)switch(O){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vh:n.blendFunc(n.ONE,n.ONE);break;case _h:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ne("WebGLState: Invalid blending: ",O);break}else switch(O){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _h:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",O);break}w=null,b=null,M=null,x=null,S.set(0,0,0),P=0,g=O,R=kt}return}Mt=Mt||et,bt=bt||ct,$t=$t||ft,(et!==_||Mt!==A)&&(n.blendEquationSeparate(Qt[et],Qt[Mt]),_=et,A=Mt),(ct!==w||ft!==b||bt!==M||$t!==x)&&(n.blendFuncSeparate(Ue[ct],Ue[ft],Ue[bt],Ue[$t]),w=ct,b=ft,M=bt,x=$t),(lt.equals(S)===!1||le!==P)&&(n.blendColor(lt.r,lt.g,lt.b,le),S.copy(lt),P=le),g=O,R=!1}function be(O,et){O.side===Pn?vt(n.CULL_FACE):j(n.CULL_FACE);let ct=O.side===Cn;et&&(ct=!ct),jt(ct),O.blending===ys&&O.transparent===!1?ye(Bs):ye(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let ft=O.stencilWrite;a.setTest(ft),ft&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),At(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function jt(O){D!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),D=O)}function Ce(O){O!==zf?(j(n.CULL_FACE),O!==I&&(O===xh?n.cullFace(n.BACK):O===kf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):vt(n.CULL_FACE),I=O}function J(O){O!==L&&(B&&n.lineWidth(O),L=O)}function At(O,et,ct){O?(j(n.POLYGON_OFFSET_FILL),(N!==et||F!==ct)&&(N=et,F=ct,o.getReversed()&&(et=-et,ct=-ct),n.polygonOffset(et,ct))):vt(n.POLYGON_OFFSET_FILL)}function Jt(O){O?j(n.SCISSOR_TEST):vt(n.SCISSOR_TEST)}function Ee(O){O===void 0&&(O=n.TEXTURE0+z-1),K!==O&&(n.activeTexture(O),K=O)}function U(O,et,ct){ct===void 0&&(K===null?ct=n.TEXTURE0+z-1:ct=K);let ft=st[ct];ft===void 0&&(ft={type:void 0,texture:void 0},st[ct]=ft),(ft.type!==O||ft.texture!==et)&&(K!==ct&&(n.activeTexture(ct),K=ct),n.bindTexture(O,et||It[O]),ft.type=O,ft.texture=et)}function Vt(){let O=st[K];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ut(){try{n.compressedTexImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function Wt(){try{n.compressedTexImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function Q(){try{n.texSubImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function re(){try{n.texSubImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function Lt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function Ft(){try{n.compressedTexSubImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function C(){try{n.texStorage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function T(){try{n.texStorage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function Y(){try{n.texImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function at(){try{n.texImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function nt(O){return f[O]!==void 0?f[O]:n.getParameter(O)}function pt(O,et){f[O]!==et&&(n.pixelStorei(O,et),f[O]=et)}function rt(O){Z.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Z.copy(O))}function tt(O){ot.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),ot.copy(O))}function it(O,et){let ct=l.get(et);ct===void 0&&(ct=new WeakMap,l.set(et,ct));let ft=ct.get(O);ft===void 0&&(ft=n.getUniformBlockIndex(et,O.name),n.uniformBlockBinding(et,ft,ft),ct.set(O,ft))}function _t(O,et,ct){let Mt=l.get(et).get(O);c[Mt]!==ct&&(n.bindBufferBase(n.UNIFORM_BUFFER,Mt,ct),c[Mt]=ct)}function Dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,st={},u={},c={},d=new WeakMap,m=[],v=null,p=!1,g=null,_=null,w=null,b=null,A=null,M=null,x=null,S=new me(0,0,0),P=0,R=!1,D=null,I=null,L=null,N=null,F=null,Z.set(0,0,n.canvas.width,n.canvas.height),ot.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:vt,bindFramebuffer:Xt,getBoundFramebuffer:Rt,drawBuffers:ee,useProgram:ue,setBlending:ye,setMaterial:be,setFlipSided:jt,setCullFace:Ce,setLineWidth:J,setPolygonOffset:At,setScissorTest:Jt,activeTexture:Ee,bindTexture:U,unbindTexture:Vt,compressedTexImage2D:Ut,compressedTexImage3D:Wt,texImage2D:Y,texImage3D:at,pixelStorei:pt,getParameter:nt,updateUBOMapping:it,uniformBlockBinding:_t,texStorage2D:C,texStorage3D:T,texSubImage2D:Q,texSubImage3D:re,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Ft,scissor:rt,viewport:tt,reset:Dt}}function yy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new se,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,v=new FinalizationRegistry(C=>m.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return p?new OffscreenCanvas(C,T):xr("canvas")}function _(C,T,Y){let at=1,nt=Ft(C);if((nt.width>Y||nt.height>Y)&&(at=Y/Math.max(nt.width,nt.height)),at<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let pt=Math.floor(at*nt.width),rt=Math.floor(at*nt.height);u===void 0&&(u=g(pt,rt));let tt=T?g(pt,rt):u;return tt.width=pt,tt.height=rt,tt.getContext("2d").drawImage(C,0,0,pt,rt),te("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+pt+"x"+rt+")."),tt}else return"data"in C&&te("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function w(C){return C.type===Wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,T,Y,at,nt,pt=!1){if(C!==null){if(n[C]!==void 0)return n[C];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let rt;at&&(rt=t.get("EXT_texture_norm16"),rt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=T;if(T===n.RED&&(Y===n.FLOAT&&(tt=n.R32F),Y===n.HALF_FLOAT&&(tt=n.R16F),Y===n.UNSIGNED_BYTE&&(tt=n.R8),Y===n.UNSIGNED_SHORT&&rt&&(tt=rt.R16_EXT),Y===n.SHORT&&rt&&(tt=rt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(tt=n.R8UI),Y===n.UNSIGNED_SHORT&&(tt=n.R16UI),Y===n.UNSIGNED_INT&&(tt=n.R32UI),Y===n.BYTE&&(tt=n.R8I),Y===n.SHORT&&(tt=n.R16I),Y===n.INT&&(tt=n.R32I)),T===n.RG&&(Y===n.FLOAT&&(tt=n.RG32F),Y===n.HALF_FLOAT&&(tt=n.RG16F),Y===n.UNSIGNED_BYTE&&(tt=n.RG8),Y===n.UNSIGNED_SHORT&&rt&&(tt=rt.RG16_EXT),Y===n.SHORT&&rt&&(tt=rt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(tt=n.RG8UI),Y===n.UNSIGNED_SHORT&&(tt=n.RG16UI),Y===n.UNSIGNED_INT&&(tt=n.RG32UI),Y===n.BYTE&&(tt=n.RG8I),Y===n.SHORT&&(tt=n.RG16I),Y===n.INT&&(tt=n.RG32I)),T===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),Y===n.UNSIGNED_INT&&(tt=n.RGB32UI),Y===n.BYTE&&(tt=n.RGB8I),Y===n.SHORT&&(tt=n.RGB16I),Y===n.INT&&(tt=n.RGB32I)),T===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),Y===n.UNSIGNED_INT&&(tt=n.RGBA32UI),Y===n.BYTE&&(tt=n.RGBA8I),Y===n.SHORT&&(tt=n.RGBA16I),Y===n.INT&&(tt=n.RGBA32I)),T===n.RGB&&(Y===n.UNSIGNED_SHORT&&rt&&(tt=rt.RGB16_EXT),Y===n.SHORT&&rt&&(tt=rt.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),T===n.RGBA){let it=pt?oo:Me.getTransfer(nt);Y===n.FLOAT&&(tt=n.RGBA32F),Y===n.HALF_FLOAT&&(tt=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(tt=it===Le?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&rt&&(tt=rt.RGBA16_EXT),Y===n.SHORT&&rt&&(tt=rt.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(C,T){let Y;return C?T===null||T===vi||T===ks?Y=n.DEPTH24_STENCIL8:T===Wn?Y=n.DEPTH32F_STENCIL8:T===Cr&&(Y=n.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===vi||T===ks?Y=n.DEPTH_COMPONENT24:T===Wn?Y=n.DEPTH_COMPONENT32F:T===Cr&&(Y=n.DEPTH_COMPONENT16),Y}function S(C,T){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==He&&C.minFilter!==pn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function P(C){let T=new WeakRef(C);i.get(C).__ref=T,m.add(T),v.register(C,T,T)}function R(C){let T=i.get(C).__ref;T!==void 0&&(m.delete(T),v.unregister(T))}function D(C){L(C.target)}function I(C){N(C.target)}function L(C){C.removeEventListener("dispose",D),R(C),z(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function N(C){C.removeEventListener("dispose",I),R(C),$(C)}function F(){for(let C of m){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):L(T))}m.clear(),f.clear()}function z(C){let T=i.get(C);if(T.__webglInit===void 0)return;let Y=C.source,at=d.get(Y);if(at){let nt=at[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&B(C),Object.keys(at).length===0&&d.delete(Y)}i.remove(C)}function B(C){let T=i.get(C);n.deleteTexture(T.__webglTexture);let Y=C.source,at=d.get(Y);delete at[T.__cacheKey],o.memory.textures--}function $(C){let T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=C.depthTexture;if(Y&&Y.renderTarget===C&&L(Y),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let pt=0;pt<T.__webglFramebuffer[nt].length;pt++)n.deleteFramebuffer(T.__webglFramebuffer[nt][pt]);else n.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)n.deleteFramebuffer(T.__webglFramebuffer[nt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let at=C.textures;for(let nt=0,pt=at.length;nt<pt;nt++){let rt=i.get(at[nt]);rt.__webglTexture&&(n.deleteTexture(rt.__webglTexture),o.memory.textures--),i.remove(at[nt])}i.remove(C)}let G=0;function K(){G=0}function st(){return G}function ht(C){G=C}function Pt(){let C=G;return C>=s.maxTextures&&te("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function Z(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ot(C,T){let Y=i.get(C);if(C.isVideoTexture&&re(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){let at=C.image;if(at===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(Y,C,T);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+T)}function ut(C,T){let Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){ye(Y,C,T);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+T)}function It(C,T){let Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){ye(Y,C,T);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+T)}function j(C,T){let Y=i.get(C);if(C.version>0&&Y.__version!==C.version){be(Y,C,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+T)}let vt={[fs]:n.REPEAT,[Ii]:n.CLAMP_TO_EDGE,[za]:n.MIRRORED_REPEAT},Xt={[He]:n.NEAREST,[ll]:n.NEAREST_MIPMAP_NEAREST,[Lh]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[ld]:n.LINEAR_MIPMAP_NEAREST,[xi]:n.LINEAR_MIPMAP_LINEAR},Rt={[fd]:n.NEVER,[Gh]:n.ALWAYS,[dd]:n.LESS,[kh]:n.LEQUAL,[pd]:n.EQUAL,[Vh]:n.GEQUAL,[md]:n.GREATER,[gd]:n.NOTEQUAL};function ee(C,T){let Y=T.magFilter,at=T.minFilter;if(T.type===Wn&&T.format!==Ni&&T.format!==Fi&&t.has("OES_texture_float_linear")===!1&&((Y!==He||at!==He&&at!==ll)&&Li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=He,at=at!==He&&at!==pn&&T.mipmaps.length>0?ll:He),n.texParameteri(C,n.TEXTURE_WRAP_S,vt[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,vt[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,vt[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Xt[Y]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Xt[at]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Rt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===He||T.minFilter!==Lh&&T.minFilter!==xi||T.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ue(C,T){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",D),P(T));let at=T.source,nt=d.get(at);nt===void 0&&(nt={},d.set(at,nt));let pt=Z(T);if(pt!==C.__cacheKey){nt[pt]===void 0&&(nt[pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),nt[pt].usedTimes++;let rt=nt[C.__cacheKey];rt!==void 0&&(nt[C.__cacheKey].usedTimes--,rt.usedTimes===0&&B(T)),C.__cacheKey=pt,C.__webglTexture=nt[pt].texture}return Y}function Qt(C,T,Y){return Math.floor(Math.floor(C/Y)/T)}function Ue(C,T,Y,at){let pt=C.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Y,at,T.data);else{pt.sort((Dt,O)=>Dt.start-O.start);let rt=0;for(let Dt=1;Dt<pt.length;Dt++){let O=pt[rt],et=pt[Dt],ct=O.start+O.count,ft=Qt(et.start,T.width,4),Mt=Qt(O.start,T.width,4);et.start<=ct+1&&ft===Mt&&Qt(et.start+et.count-1,T.width,4)===ft?O.count=Math.max(O.count,et.start+et.count-O.start):(++rt,pt[rt]=et)}pt.length=rt+1;let tt=e.getParameter(n.UNPACK_ROW_LENGTH),it=e.getParameter(n.UNPACK_SKIP_PIXELS),_t=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Dt=0,O=pt.length;Dt<O;Dt++){let et=pt[Dt],ct=Math.floor(et.start/4),ft=Math.ceil(et.count/4),Mt=ct%T.width,bt=Math.floor(ct/T.width),$t=ft,lt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(n.TEXTURE_2D,0,Mt,bt,$t,lt,Y,at,T.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function ye(C,T,Y){let at=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(at=n.TEXTURE_3D);let nt=ue(C,T),pt=T.source;e.bindTexture(at,C.__webglTexture,n.TEXTURE0+Y);let rt=i.get(pt);if(pt.version!==rt.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let lt=Me.getPrimaries(Me.workingColorSpace),le=T.colorSpace===Xn?null:Me.getPrimaries(T.colorSpace),kt=T.colorSpace===Xn||lt===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let it=_(T.image,!1,s.maxTextureSize);it=Lt(T,it);let _t=r.convert(T.format,T.colorSpace),Dt=r.convert(T.type),O=M(T.internalFormat,_t,Dt,T.normalized,T.colorSpace,T.isVideoTexture);ee(at,T);let et,ct=T.mipmaps,ft=T.isVideoTexture!==!0,Mt=rt.__version===void 0||nt===!0,bt=pt.dataReady,$t=S(T,it);if(T.isDepthTexture)O=x(T.format===Fi,T.type),Mt&&(ft?e.texStorage2D(n.TEXTURE_2D,1,O,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,O,it.width,it.height,0,_t,Dt,null));else if(T.isDataTexture)if(ct.length>0){ft&&Mt&&e.texStorage2D(n.TEXTURE_2D,$t,O,ct[0].width,ct[0].height);for(let lt=0,le=ct.length;lt<le;lt++)et=ct[lt],ft?bt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,et.width,et.height,_t,Dt,et.data):e.texImage2D(n.TEXTURE_2D,lt,O,et.width,et.height,0,_t,Dt,et.data);T.generateMipmaps=!1}else ft?(Mt&&e.texStorage2D(n.TEXTURE_2D,$t,O,it.width,it.height),bt&&Ue(T,it,_t,Dt)):e.texImage2D(n.TEXTURE_2D,0,O,it.width,it.height,0,_t,Dt,it.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ft&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,O,ct[0].width,ct[0].height,it.depth);for(let lt=0,le=ct.length;lt<le;lt++)if(et=ct[lt],T.format!==Un)if(_t!==null)if(ft){if(bt)if(T.layerUpdates.size>0){let kt=Zh(et.width,et.height,T.format,T.type);for(let wt of T.layerUpdates){let fe=et.data.subarray(wt*kt/et.data.BYTES_PER_ELEMENT,(wt+1)*kt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,wt,et.width,et.height,1,_t,fe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,et.width,et.height,it.depth,_t,et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,O,et.width,et.height,it.depth,0,et.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,et.width,et.height,it.depth,_t,Dt,et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,O,et.width,et.height,it.depth,0,_t,Dt,et.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ft&&Mt&&e.texStorage2D(n.TEXTURE_2D,$t,O,ct[0].width,ct[0].height);for(let lt=0,le=ct.length;lt<le;lt++)et=ct[lt],T.format!==Un?_t!==null?ft?bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,et.width,et.height,_t,et.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,O,et.width,et.height,0,et.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?bt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,et.width,et.height,_t,Dt,et.data):e.texImage2D(n.TEXTURE_2D,lt,O,et.width,et.height,0,_t,Dt,et.data)}else if(T.isDataArrayTexture)if(ft){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,O,it.width,it.height,it.depth),bt)if(T.layerUpdates.size>0){let lt=Zh(it.width,it.height,T.format,T.type);for(let le of T.layerUpdates){let kt=it.data.subarray(le*lt/it.data.BYTES_PER_ELEMENT,(le+1)*lt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,le,it.width,it.height,1,_t,Dt,kt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,_t,Dt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,it.width,it.height,it.depth,0,_t,Dt,it.data);else if(T.isData3DTexture)ft?(Mt&&e.texStorage3D(n.TEXTURE_3D,$t,O,it.width,it.height,it.depth),bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,_t,Dt,it.data)):e.texImage3D(n.TEXTURE_3D,0,O,it.width,it.height,it.depth,0,_t,Dt,it.data);else if(T.isFramebufferTexture){if(Mt)if(ft)e.texStorage2D(n.TEXTURE_2D,$t,O,it.width,it.height);else{let lt=it.width,le=it.height;for(let kt=0;kt<$t;kt++)e.texImage2D(n.TEXTURE_2D,kt,O,lt,le,0,_t,Dt,null),lt>>=1,le>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let lt=n.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==lt){lt.appendChild(it),f.add(T),lt.onpaint=fe=>{let Xe=fe.changedElements;for(let Tn of f)Xe.includes(Tn.image)&&(Tn.needsUpdate=!0)},lt.requestPaint();return}let le;try{le=lt.getElementImageDefaultSize(it)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;lt.requestPaint();return}let kt=Math.ceil(le.width),wt=Math.ceil(le.height);if(kt===0||wt===0)return;(Mt||C.__width!==kt||C.__height!==wt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,kt,wt,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=kt,C.__height=wt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,it,{width:kt,height:wt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ft&&Mt){let lt=Ft(ct[0]);e.texStorage2D(n.TEXTURE_2D,$t,O,lt.width,lt.height)}for(let lt=0,le=ct.length;lt<le;lt++)et=ct[lt],ft?bt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,_t,Dt,et):e.texImage2D(n.TEXTURE_2D,lt,O,_t,Dt,et);T.generateMipmaps=!1}else if(ft){if(Mt){let lt=Ft(it);e.texStorage2D(n.TEXTURE_2D,$t,O,lt.width,lt.height)}bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Dt,it)}else e.texImage2D(n.TEXTURE_2D,0,O,_t,Dt,it);w(T)&&T.mipmapsAutoUpdate===!0&&b(at),rt.__version=pt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function be(C,T,Y){if(T.image.length!==6)return;let at=ue(C,T),nt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+Y);let pt=i.get(nt);if(nt.version!==pt.__version||at===!0){e.activeTexture(n.TEXTURE0+Y);let rt=Me.getPrimaries(Me.workingColorSpace),tt=T.colorSpace===Xn?null:Me.getPrimaries(T.colorSpace),it=T.colorSpace===Xn||rt===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let _t=T.isCompressedTexture||T.image[0].isCompressedTexture,Dt=T.image[0]&&T.image[0].isDataTexture,O=[];for(let wt=0;wt<6;wt++)!_t&&!Dt?O[wt]=_(T.image[wt],!0,s.maxCubemapSize):O[wt]=Dt?T.image[wt].image:T.image[wt],O[wt]=Lt(T,O[wt]);let et=O[0],ct=r.convert(T.format,T.colorSpace),ft=r.convert(T.type),Mt=M(T.internalFormat,ct,ft,T.normalized,T.colorSpace),bt=T.isVideoTexture!==!0,$t=pt.__version===void 0||at===!0,lt=nt.dataReady,le=S(T,et);ee(n.TEXTURE_CUBE_MAP,T);let kt;if(T.isDepthTexture){if(Mt=x(T.format===Fi,T.type),$t)if(bt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Mt,et.width,et.height);else for(let wt=0;wt<6;wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,et.width,et.height,0,ct,ft,null)}else if(_t){bt&&$t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,le,Mt,et.width,et.height);for(let wt=0;wt<6;wt++){kt=O[wt].mipmaps;for(let fe=0;fe<kt.length;fe++){let Xe=kt[fe];T.format!==Un?ct!==null?bt?lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe,0,0,Xe.width,Xe.height,ct,Xe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe,Mt,Xe.width,Xe.height,0,Xe.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe,0,0,Xe.width,Xe.height,ct,ft,Xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe,Mt,Xe.width,Xe.height,0,ct,ft,Xe.data)}}}else{if(kt=T.mipmaps,bt&&$t){kt.length>0&&le++;let wt=Ft(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,le,Mt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Dt){bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,O[wt].width,O[wt].height,ct,ft,O[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,O[wt].width,O[wt].height,0,ct,ft,O[wt].data);for(let fe=0;fe<kt.length;fe++){let Tn=kt[fe].image[wt].image;bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe+1,0,0,Tn.width,Tn.height,ct,ft,Tn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe+1,Mt,Tn.width,Tn.height,0,ct,ft,Tn.data)}}else{bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ct,ft,O[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,ct,ft,O[wt]);for(let fe=0;fe<kt.length;fe++){let Xe=kt[fe];bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe+1,0,0,ct,ft,Xe.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,fe+1,Mt,ct,ft,Xe.image[wt])}}}w(T)&&T.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),pt.__version=nt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function jt(C,T,Y,at,nt,pt){let rt=r.convert(Y.format,Y.colorSpace),tt=r.convert(Y.type),it=M(Y.internalFormat,rt,tt,Y.normalized,Y.colorSpace),_t=i.get(T),Dt=i.get(Y);if(Dt.__renderTarget=T,!_t.__hasExternalTextures){let O=Math.max(1,T.width>>pt),et=Math.max(1,T.height>>pt);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,pt,it,O,et,T.depth,0,rt,tt,null):e.texImage2D(nt,pt,it,O,et,0,rt,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Q(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,nt,Dt.__webglTexture,0,Wt(T)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,nt,Dt.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(C,T,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){let at=T.depthTexture,nt=at&&at.isDepthTexture?at.type:null,pt=x(T.stencilBuffer,nt),rt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Q(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt(T),pt,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt(T),pt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,pt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,C)}else{let at=T.textures;for(let nt=0;nt<at.length;nt++){let pt=at[nt],rt=r.convert(pt.format,pt.colorSpace),tt=r.convert(pt.type),it=M(pt.internalFormat,rt,tt,pt.normalized,pt.colorSpace);Q(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt(T),it,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt(T),it,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,it,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function J(C,T,Y){let at=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(T.depthTexture);nt.__renderTarget=T;let pt=at?T.depthTexture.image[0]:T.depthTexture.image;(!nt.__webglTexture||pt.width!==T.width||pt.height!==T.height)&&(pt.width=T.width,pt.height=T.height,T.depthTexture.needsUpdate=!0),at?j(T.depthTexture,0):ot(T.depthTexture,0);let rt=nt.__webglTexture,tt=Wt(T),it=at?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,_t=T.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ni)Q(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,it,rt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,_t,it,rt,0);else if(T.depthTexture.format===Fi)Q(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,it,rt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,_t,it,rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function At(C){let T=i.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let at=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),at){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,at.removeEventListener("dispose",nt)};at.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=at}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let at=0;at<6;at++)J(T.__webglFramebuffer[at],C,at);else C.texture.mipmaps.length>0?J(T.__webglFramebuffer[0],C,0):J(T.__webglFramebuffer,C,0);else if(Y){T.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[at]),T.__webglDepthbuffer[at]===void 0)T.__webglDepthbuffer[at]=n.createRenderbuffer(),Ce(T.__webglDepthbuffer[at],C,!1);else{let nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,pt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ce(T.__webglDepthbuffer,C,!1);else{let nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(C,T,Y){let at=i.get(C);T!==void 0&&jt(at.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&At(C)}function Ee(C){let T=C.texture,Y=i.get(C),at=i.get(T);C.addEventListener("dispose",I),P(C);let nt=C.textures,pt=C.isWebGLCubeRenderTarget===!0,rt=nt.length>1;if(rt||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=T.version,o.memory.textures++),pt){Y.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(T.mipmaps.length>0){Y.__webglFramebuffer[tt]=[];for(let it=0;it<T.mipmaps.length;it++)Y.__webglFramebuffer[tt][it]=n.createFramebuffer()}else Y.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let tt=0;tt<T.mipmaps.length;tt++)Y.__webglFramebuffer[tt]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(rt)for(let tt=0,it=nt.length;tt<it;tt++){let _t=i.get(nt[tt]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&Q(C)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let tt=0;tt<nt.length;tt++){let it=nt[tt];Y.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[tt]);let _t=r.convert(it.format,it.colorSpace),Dt=r.convert(it.type),O=M(it.internalFormat,_t,Dt,it.normalized,it.colorSpace,C.isXRRenderTarget===!0),et=Wt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,O,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,Y.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Ce(Y.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),ee(n.TEXTURE_CUBE_MAP,T);for(let tt=0;tt<6;tt++)if(T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)jt(Y.__webglFramebuffer[tt][it],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,it);else jt(Y.__webglFramebuffer[tt],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);w(T)?b(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(rt){for(let tt=0,it=nt.length;tt<it;tt++){let _t=nt[tt],Dt=i.get(_t),O=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(O=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,Dt.__webglTexture),ee(O,_t),jt(Y.__webglFramebuffer,C,_t,n.COLOR_ATTACHMENT0+tt,O,0),w(_t)&&b(O)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,at.__webglTexture),ee(tt,T),T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)jt(Y.__webglFramebuffer[it],C,T,n.COLOR_ATTACHMENT0,tt,it);else jt(Y.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,tt,0);w(T)?b(tt):T.mipmaps.length>0&&n.texParameteri(tt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&At(C)}function U(C){let T=C.textures;for(let Y=0,at=T.length;Y<at;Y++){let nt=T[Y];if(w(nt)&&nt.mipmapsAutoUpdate===!0){let pt=A(C),rt=i.get(nt).__webglTexture;e.bindTexture(pt,rt),b(pt),e.unbindTexture()}}}let Vt=[];function Ut(C){if(C.samples>0){if(Q(C)===!1){let T=C.textures,Y=C.width,at=C.height,nt=n.COLOR_BUFFER_BIT,pt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=i.get(C),tt=T.length>1;if(tt)for(let _t=0;_t<T.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let _t=0;_t<T.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,rt.__webglColorRenderbuffer[_t]);let Dt=i.get(T[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Dt,0)}n.blitFramebuffer(0,0,Y,at,0,0,Y,at,nt,n.NEAREST),c===!0&&(Vt.length=0,Vt.push(n.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Vt.push(pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let _t=0;_t<T.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,rt.__webglColorRenderbuffer[_t]);let Dt=i.get(T[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,Dt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Wt(C){return Math.min(s.maxSamples,C.samples)}function Q(C){let T=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function re(C){let T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Lt(C,T){let Y=C.colorSpace,at=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==ro&&Y!==Xn&&(Me.getTransfer(Y)===Le?(at!==Un||nt!==Dn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",Y)),T}function Ft(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Pt,this.resetTextureUnits=K,this.getTextureUnits=st,this.setTextureUnits=ht,this.setTexture2D=ot,this.setTexture2DArray=ut,this.setTexture3D=It,this.setTextureCube=j,this.rebindTextures=Jt,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=jt,this.useMultisampledRTT=Q,this.dispose=F}function My(n,t){function e(i,s=Xn){let r,o=Me.getTransfer(s);if(i===Dn)return n.UNSIGNED_BYTE;if(i===hl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ul)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nh)return n.BYTE;if(i===Dh)return n.SHORT;if(i===Cr)return n.UNSIGNED_SHORT;if(i===cl)return n.INT;if(i===vi)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===_i)return n.HALF_FLOAT;if(i===Oh)return n.ALPHA;if(i===Bh)return n.RGB;if(i===Un)return n.RGBA;if(i===Ni)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===zh)return n.RED;if(i===fl)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===dl)return n.RG_INTEGER;if(i===pl)return n.RGBA_INTEGER;if(i===Ao||i===To||i===Eo||i===Ro)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ml||i===gl||i===xl||i===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_l||i===yl||i===Ml||i===Sl||i===bl||i===Co||i===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_l||i===yl)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ml)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sl)return r.COMPRESSED_R11_EAC;if(i===bl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Co)return r.COMPRESSED_RG11_EAC;if(i===wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Al||i===Tl||i===El||i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===Nl||i===Dl||i===Ul||i===Fl||i===Ol||i===Bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Al)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===El)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Il)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ll)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ul)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ol)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zl||i===kl||i===Vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===zl)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gl||i===Hl||i===Po||i===Wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,by=`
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

}`,su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new si({vertexShader:Sy,fragmentShader:by,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new Fs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ru=class extends Di{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,m=null,v=typeof XRWebGLBinding<"u",p=new su,g={},_=e.getContextAttributes(),w=null,b=null,A=[],M=[],x=new se,S=null,P=null,R=new dn;R.viewport=new Ae;let D=new dn;D.viewport=new Ae;let I=[R,D],L=new al,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ot=A[Z];return ot===void 0&&(ot=new Mr,A[Z]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Z){let ot=A[Z];return ot===void 0&&(ot=new Mr,A[Z]=ot),ot.getGripSpace()},this.getHand=function(Z){let ot=A[Z];return ot===void 0&&(ot=new Mr,A[Z]=ot),ot.getHandSpace()};function z(Z){let ot=M.indexOf(Z.inputSource);if(ot===-1)return;let ut=A[ot];ut!==void 0&&(ut.update(Z.inputSource,Z.frame,l||o),ut.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<A.length;Z++){let ot=M[Z];ot!==null&&(M[Z]=null,A[Z].disconnect(ot))}N=null,F=null,p.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(w),d=null,u=null,f=null,s=null,b=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",B),s.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,It=null,j=null;_.depth&&(j=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=_.stencil?Fi:Ni,It=_.stencil?ks:vi);let vt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Vn(u.textureWidth,u.textureHeight,{format:Un,type:Dn,depthTexture:new Ki(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ut={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Vn(d.framebufferWidth,d.framebufferHeight,{format:Un,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(Z){for(let ot=0;ot<Z.removed.length;ot++){let ut=Z.removed[ot],It=M.indexOf(ut);It>=0&&(M[It]=null,A[It].disconnect(ut))}for(let ot=0;ot<Z.added.length;ot++){let ut=Z.added[ot],It=M.indexOf(ut);if(It===-1){for(let vt=0;vt<A.length;vt++)if(vt>=M.length){M.push(ut),It=vt;break}else if(M[vt]===null){M[vt]=ut,It=vt;break}if(It===-1)break}let j=A[It];j&&j.connect(ut)}}function G(Z,ot){ot===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ot.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ot=Z.near,ut=Z.far;p.texture!==null&&(p.depthNear>0&&(ot=p.depthNear),p.depthFar>0&&(ut=p.depthFar)),L.near=D.near=R.near=ot,L.far=D.far=R.far=ut,(N!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,F=L.far),L.layers.mask=Z.layers.mask|6,R.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let It=Z.parent,j=L.cameras;G(L,It);for(let vt=0;vt<j.length;vt++)G(j[vt],It);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),K(Z,L,It)};function K(Z,ot,ut){ut===null?Z.matrix.copy(ot.matrixWorld):(Z.matrix.copy(ut.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ot.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ot.projectionMatrix),Z.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Va*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(Z){return g[Z]};let st=null;function ht(Z,ot){if(h=ot.getViewerPose(l||o),m=ot,h!==null){let ut=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let It=!1;ut.length!==L.cameras.length&&(L.cameras.length=0,It=!0);for(let Rt=0;Rt<ut.length;Rt++){let ee=ut[Rt],ue=null;if(d!==null)ue=d.getViewport(ee);else{let Ue=f.getViewSubImage(u,ee);ue=Ue.viewport,Rt===0&&(t.setRenderTargetTextures(b,Ue.colorTexture,Ue.depthStencilTexture),t.setRenderTarget(b))}let Qt=I[Rt];Qt===void 0&&(Qt=new dn,Qt.layers.enable(Rt),Qt.viewport=new Ae,I[Rt]=Qt),Qt.matrix.fromArray(ee.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(ee.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ue.x,ue.y,ue.width,ue.height),Rt===0&&(L.matrix.copy(Qt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),It===!0&&L.cameras.push(Qt)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let Rt=f.getDepthInformation(ut[0]);Rt&&Rt.isValid&&Rt.texture&&p.init(Rt,s.renderState)}if(j&&j.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let Rt=0;Rt<ut.length;Rt++){let ee=ut[Rt].camera;if(ee){let ue=g[ee];ue||(ue=new po,g[ee]=ue);let Qt=f.getCameraImage(ee);ue.sourceTexture=Qt}}}}for(let ut=0;ut<A.length;ut++){let It=M[ut],j=A[ut];It!==null&&j!==void 0&&j.update(It,ot,l||o)}st&&st(Z,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),m=null}let Pt=new Yd;Pt.setAnimationLoop(ht),this.setAnimationLoop=function(Z){st=Z},this.dispose=function(){}}},wy=new Gt,ip=new ae;ip.set(-1,0,0,0,1,0,0,0,1);function Ay(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Xh(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,w,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,_,w):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Cn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Cn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),w=_.envMap,b=_.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(wy.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ip),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,_,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=w*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Cn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ty(n,t,e,i){let s={},r={};function o(_,w){let b=w.program;i.uniformBlockBinding(_,b,s[_.id])}function a(_,w){let b=s[_.id];b===void 0&&(m(_),b=c(_),s[_.id]=b,_.addEventListener("dispose",p));let A=w.program;i.updateUBOMapping(_,A);let M=t.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function c(_){let w=n.createBuffer(),b=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(_){let w=s[_.id],b=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let M=0,x=b.length;M<x;M++){let S=b[M];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)h(S[P],M,P,A);else h(S,M,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,w,b,A){if(u(_,w,b,A)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let R=x[P],D=v(R,!0);f(R,_.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function f(_,w,b){typeof _=="number"||typeof _=="boolean"?w[b]=_:_.isMatrix3?(w[b]=_.elements[0],w[b+1]=_.elements[1],w[b+2]=_.elements[2],w[b+3]=0,w[b+4]=_.elements[3],w[b+5]=_.elements[4],w[b+6]=_.elements[5],w[b+7]=0,w[b+8]=_.elements[6],w[b+9]=_.elements[7],w[b+10]=_.elements[8],w[b+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-b),b):_.toArray(w,b)}function u(_,w,b,A){let M=_.value,x=w+"_"+b;if(Array.isArray(M)){A[x]===void 0&&(A[x]=[]);let S=A[x],P=!1;for(let R=0;R<M.length;R++)d(M[R],S,R)===!0&&(P=!0);return P}return d(M,A,x)}function d(_,w,b){if(w[b]===void 0)return typeof _=="number"||typeof _=="boolean"?w[b]=_:ArrayBuffer.isView(_)?w[b]=_.slice():w[b]=_.clone(),!0;{let A=w[b];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return w[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function m(_){let w=_.uniforms,b=0,A=16;for(let x=0,S=w.length;x<S;x++){let P=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,D=P.length;R<D;R++){let I=P[R],L=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(w[x])||Array.isArray(I.value),F=b;for(let B=0,$=L.length;B<$;B++){let G=L[B],K=v(G,N),st=b%A,ht=st%K.boundary,Pt=st+ht;b+=ht,Pt!==0&&A-Pt<K.storage&&(b+=A-Pt),B===0&&(F=b),b+=K.storage}let z=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new z((b-F)/Float32Array.BYTES_PER_ELEMENT),I.__offset=F}}let M=b%A;return M>0&&(b+=A-M),_.__size=b,_.__cache={},this}function v(_,w){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):te("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(_){let w=_.target;w.removeEventListener("dispose",p),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var Ey=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function Ry(){return Oi===null&&(Oi=new Us(Ey,16,16,Ss,_i),Oi.name="DFG_LUT",Oi.minFilter=pn,Oi.magFilter=pn,Oi.wrapS=Ii,Oi.wrapT=Ii,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Lr=class{constructor(t={}){let{canvas:e=vd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Dn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let v=d,p=new Set([pl,dl,fl]),g=new Set([Dn,vi,Cr,ks,hl,ul]),_=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,x=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,I=null,L=null,N=null,F=null;this._outputColorSpace=fn;let z=0,B=0,$=null,G=-1,K=null,st=new Ae,ht=new Ae,Pt=null,Z=new me(0),ot=0,ut=e.width,It=e.height,j=1,vt=null,Xt=null,Rt=new Ae(0,0,ut,It),ee=new Ae(0,0,ut,It),ue=!1,Qt=new ms,Ue=new qa,ye=!1,be=!1,jt=new Gt,Ce=new V,J=new Ae,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function Ee(){return $===null?j:1}let U=i;function Vt(E,k){return e.getContext(E,k)}let Ut,Wt,Q,re,Lt,Ft,C,T,Y,at,nt,pt,rt,tt,it,_t,Dt,O,et,ct,ft,Mt,bt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),U===null){let k="webgl2";if(U=Vt(k,E),U===null)throw Vt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(E){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),ne("WebGLRenderer: "+E.message),E}function $t(){Ut=new zv(U),Ut.init(),ft=new My(U,Ut),Wt=new Rv(U,Ut,t,ft),Q=new _y(U,Ut),Wt.reversedDepthBuffer&&u&&Q.buffers.depth.setReversed(!0),L=U.createFramebuffer(),N=U.createFramebuffer(),F=U.createFramebuffer(),re=new Gv(U),Lt=new ry,Ft=new yy(U,Ut,Q,Lt,Wt,ft,re),C=new Bv(R),T=new V0(U),Mt=new Tv(U,T),Y=new kv(U,T,re,Mt),at=new Wv(U,Y,T,Mt,re),O=new Hv(U,Wt,Ft),it=new Cv(Lt),nt=new sy(R,C,Ut,Wt,Mt,it),pt=new Ay(R,Lt),rt=new ay,tt=new dy(Ut),Dt=new Av(R,C,Q,at,m,c),_t=new vy(R,at,Wt),bt=new Ty(U,re,Wt,Q),et=new Ev(U,Ut,re),ct=new Vv(U,Ut,re),re.programs=nt.programs,R.capabilities=Wt,R.extensions=Ut,R.properties=Lt,R.renderLists=rt,R.shadowMap=_t,R.state=Q,R.info=re}v!==Dn&&(P=new qv(v,e.width,e.height,a,s,r));let lt=new ru(R,U);this.xr=lt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=Ut.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ut.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(E){E===void 0||E===j||(j=E,this.setSize(ut,It,!1))},this.getSize=function(E){return E.set(ut,It)},this.setSize=function(E,k,W=!0){if(lt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=E,It=k,e.width=Math.floor(E*j),e.height=Math.floor(k*j),W===!0&&(e.style.width=E+"px",e.style.height=k+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(ut*j,It*j).floor()},this.setDrawingBufferSize=function(E,k,W){ut=E,It=k,j=W,e.width=Math.floor(E*W),e.height=Math.floor(k*W),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(v===Dn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(st)},this.getViewport=function(E){return E.copy(Rt)},this.setViewport=function(E,k,W,X){E.isVector4?Rt.set(E.x,E.y,E.z,E.w):Rt.set(E,k,W,X),Q.viewport(st.copy(Rt).multiplyScalar(Ee()).round())},this.getScissor=function(E){return E.copy(ee)},this.setScissor=function(E,k,W,X){E.isVector4?ee.set(E.x,E.y,E.z,E.w):ee.set(E,k,W,X),Q.scissor(ht.copy(ee).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(E){Q.setScissorTest(ue=E)},this.setOpaqueSort=function(E){vt=E},this.setTransparentSort=function(E){Xt=E},this.getClearColor=function(E){return E.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,W=!0){let X=0;if(E){let q=!1;if($!==null){let gt=$.texture.format;q=p.has(gt)}if(q){let gt=$.texture.type,Et=g.has(gt),xt=Dt.getClearColor(),Tt=Dt.getClearAlpha(),Ht=xt.r,Kt=xt.g,de=xt.b;Et?(_[0]=Ht,_[1]=Kt,_[2]=de,_[3]=Tt,U.clearBufferuiv(U.COLOR,0,_)):(w[0]=Ht,w[1]=Kt,w[2]=de,w[3]=Tt,U.clearBufferiv(U.COLOR,0,w))}else X|=U.COLOR_BUFFER_BIT}k&&(X|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),P!==null&&P.dispose(),Dt.dispose(),rt.dispose(),tt.dispose(),Ft.dispose(),Lt.dispose(),C.dispose(),at.dispose(),Y.dispose(),Mt.dispose(),bt.dispose(),nt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",mt),lt.removeEventListener("sessionend",Ot),ce.stop()};function le(E){E.preventDefault(),Hh("WebGLRenderer: Context Lost."),D=!0}function kt(){Hh("WebGLRenderer: Context Restored."),D=!1;let E=re.autoReset,k=_t.enabled,W=_t.autoUpdate,X=_t.needsUpdate,q=_t.type;$t(),re.autoReset=E,_t.enabled=k,_t.autoUpdate=W,_t.needsUpdate=X,_t.type=q}function wt(E){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function fe(E){let k=E.target;k.removeEventListener("dispose",fe),Xe(k)}function Xe(E){Tn(E),Lt.remove(E)}function Tn(E){let k=Lt.get(E).programs;k!==void 0&&(k.forEach(function(W){nt.releaseProgram(W)}),(E.isShaderMaterial||E.isNodeMaterial)&&nt.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,W,X,q,gt){k===null&&(k=At);let Et=q.isMesh&&q.matrixWorld.determinantAffine()<0,xt=vn(E,k,W,X,q);Q.setMaterial(X,Et);let Tt=W.index,Ht=1;if(X.wireframe===!0){if(Tt=Y.getWireframeAttribute(W),Tt===void 0)return;Ht=2}let Kt=W.drawRange,de=W.attributes.position,zt=Kt.start*Ht,ge=(Kt.start+Kt.count)*Ht;gt!==null&&(zt=Math.max(zt,gt.start*Ht),ge=Math.min(ge,(gt.start+gt.count)*Ht)),Tt!==null?(zt=Math.max(zt,0),ge=Math.min(ge,Tt.count)):de!=null&&(zt=Math.max(zt,0),ge=Math.min(ge,de.count));let he=ge-zt;if(he<0||he===1/0)return;Mt.setup(q,X,xt,W,Tt);let ie,ve=et;if(Tt!==null&&(ie=T.get(Tt),ve=ct,ve.setIndex(ie)),q.isMesh)X.wireframe===!0?(Q.setLineWidth(X.wireframeLinewidth*Ee()),ve.setMode(U.LINES)):ve.setMode(U.TRIANGLES);else if(q.isLine){let qe=X.linewidth;qe===void 0&&(qe=1),Q.setLineWidth(qe*Ee()),q.isLineSegments?ve.setMode(U.LINES):q.isLineLoop?ve.setMode(U.LINE_LOOP):ve.setMode(U.LINE_STRIP)}else q.isPoints?ve.setMode(U.POINTS):q.isSprite&&ve.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))ve.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let qe=q._multiDrawStarts,Bt=q._multiDrawCounts,ln=q._multiDrawCount,oe=Tt?T.get(Tt).bytesPerElement:1,Vi=Lt.get(X).currentProgram.getUniforms();for(let $e=0;$e<ln;$e++)Vi.setValue(U,"_gl_DrawID",$e),ve.render(qe[$e]/oe,Bt[$e])}else if(q.isInstancedMesh)ve.renderInstances(zt,he,q.count);else if(W.isInstancedBufferGeometry){let qe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Bt=Math.min(W.instanceCount,qe);ve.renderInstances(zt,he,Bt)}else ve.render(zt,he)};function y(E,k,W,X){I!==null&&E.isNodeMaterial&&I.setObject(X,E),ye===!0&&it.setState(E,W,!1),E.transparent===!0&&E.side===Pn&&E.forceSinglePass===!1?(E.side=Cn,E.needsUpdate=!0,Ve(E,k,X),E.side=_s,E.needsUpdate=!0,Ve(E,k,X),E.side=Pn):Ve(E,k,X)}this.compile=function(E,k,W=null){W===null&&(W=E),I!==null&&I.renderStart(E,k,W),M=tt.get(W),M.init(k),S.push(M),W.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),E!==W&&E.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),be=this.localClippingEnabled,ye=it.init(this.clippingPlanes,be),ye===!0&&it.setGlobalState(this.clippingPlanes,k),I!==null&&_t.render(M.state.shadowsArray,W,k);let X=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let gt=q.material;if(gt)if(Array.isArray(gt))for(let Et=0;Et<gt.length;Et++){let xt=gt[Et];y(xt,W,k,q),X.add(xt)}else y(gt,W,k,q),X.add(gt)}),M=S.pop(),I!==null&&I.renderEnd(),X},this.compileAsync=function(E,k,W=null){let X=this.compile(E,k,W);return new Promise(q=>{function gt(){if(X.forEach(function(Et){let Tt=Lt.get(Et).currentProgram;(Tt===void 0||Tt.isReady())&&X.delete(Et)}),X.size===0){q(E);return}setTimeout(gt,10)}Ut.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let H=null;function dt(E){H&&H(E)}function mt(){ce.stop()}function Ot(){ce.start()}let ce=new Yd;ce.setAnimationLoop(dt),typeof self<"u"&&ce.setContext(self),this.setAnimationLoop=function(E){H=E,lt.setAnimationLoop(E),E===null?ce.stop():ce.start()},lt.addEventListener("sessionstart",mt),lt.addEventListener("sessionend",Ot),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;I!==null&&I.renderStart(E,k);let W=lt.enabled===!0&&lt.isPresenting===!0,X=P!==null&&($===null||W)&&P.begin(R,$);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(k),k=lt.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,k,$),M=tt.get(E,S.length),M.init(k),M.state.textureUnits=Ft.getTextureUnits(),S.push(M),jt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Ue.setFromArrayCamera(k):Qt.setFromProjectionMatrix(jt,ei,k.reversedDepth),be=this.localClippingEnabled,ye=it.init(this.clippingPlanes,be),A=rt.get(E,x.length),A.init(),x.push(A),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Et=R.xr.getDepthSensingMesh();Et!==null&&Yt(Et,k,-1/0,R.sortObjects)}Yt(E,k,0,R.sortObjects),A.finish(),I!==null&&I.updateLights(M.state.lightsArray),R.sortObjects===!0&&A.sort(vt,Xt),Jt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Jt&&Dt.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),ye===!0&&it.beginShadows();let q=M.state.shadowsArray;if(_t.render(q,E,k),ye===!0&&it.endShadows(),(X&&P.hasRenderPass())===!1){let Et=A.opaque,xt=A.transmissive;if(M.setupLights(),k.isArrayCamera){let Tt=k.cameras;if(xt.length>0)for(let Ht=0,Kt=Tt.length;Ht<Kt;Ht++){let de=Tt[Ht];Ne(Et,xt,E,de)}Jt&&Dt.render(E);for(let Ht=0,Kt=Tt.length;Ht<Kt;Ht++){let de=Tt[Ht];qt(A,E,de,de.viewport)}}else xt.length>0&&Ne(Et,xt,E,k),Jt&&Dt.render(E),qt(A,E,k)}$!==null&&B===0&&(Ft.updateMultisampleRenderTarget($),Ft.updateRenderTargetMipmap($)),X&&P.end(R),E.isScene===!0&&E.onAfterRender(R,E,k),Mt.resetDefaultState(),G=-1,K=null,S.pop(),S.length>0?(M=S[S.length-1],Ft.setTextureUnits(M.state.textureUnits),ye===!0&&it.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,I!==null&&I.renderEnd()};function Yt(E,k,W,X){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Et=k.isArrayCamera?Ue:Qt;if(!E.frustumCulled||E.intersectsFrustum(Et)){X&&J.setFromMatrixPosition(E.matrixWorld).applyMatrix4(jt);let xt=at.update(E),Tt=E.material;Tt.visible&&A.push(E,xt,Tt,W,J.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let Et=k.isArrayCamera?Ue:Qt;if(!E.frustumCulled||E.intersectsFrustum(Et)){let xt=at.update(E),Tt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),J.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),J.copy(xt.boundingSphere.center)),J.applyMatrix4(E.matrixWorld).applyMatrix4(jt)),Array.isArray(Tt)){let Ht=xt.groups;for(let Kt=0,de=Ht.length;Kt<de;Kt++){let zt=Ht[Kt],ge=Tt[zt.materialIndex];ge&&ge.visible&&A.push(E,xt,ge,W,J.z,zt,k)}}else Tt.visible&&A.push(E,xt,Tt,W,J.z,null,k)}}}let gt=E.children;for(let Et=0,xt=gt.length;Et<xt;Et++)Yt(gt[Et],k,W,X)}function qt(E,k,W,X){let{opaque:q,transmissive:gt,transparent:Et}=E;M.setupLightsView(W),ye===!0&&it.setGlobalState(R.clippingPlanes,W),X&&Q.viewport(st.copy(X)),q.length>0&&we(q,k,W),gt.length>0&&we(gt,k,W),Et.length>0&&we(Et,k,W),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Ne(E,k,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let zt=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new Vn(1,1,{generateMipmaps:!0,type:zt?_i:Dn,minFilter:xi,samples:Math.max(4,Wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let gt=M.state.transmissionRenderTarget[X.id],Et=X.viewport||st;gt.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);let xt=R.getRenderTarget(),Tt=R.getActiveCubeFace(),Ht=R.getActiveMipmapLevel();R.setRenderTarget(gt),R.getClearColor(Z),ot=R.getClearAlpha(),ot<1&&R.setClearColor(16777215,.5),R.clear(),Jt&&Dt.render(W);let Kt=R.toneMapping;R.toneMapping=Nn;let de=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),ye===!0&&it.setGlobalState(R.clippingPlanes,X),we(E,W,X),Ft.updateMultisampleRenderTarget(gt),Ft.updateRenderTargetMipmap(gt),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ge=0,he=k.length;ge<he;ge++){let ie=k[ge],{object:ve,geometry:qe,material:Bt,group:ln}=ie;if(Bt.side===Pn&&ve.layers.test(X.layers)){let oe=Bt.side;Bt.side=Cn,Bt.needsUpdate=!0,Bn(ve,W,X,qe,Bt,ln),Bt.side=oe,Bt.needsUpdate=!0,zt=!0}}zt===!0&&(Ft.updateMultisampleRenderTarget(gt),Ft.updateRenderTargetMipmap(gt))}R.setRenderTarget(xt,Tt,Ht),R.setClearColor(Z,ot),de!==void 0&&(X.viewport=de),R.toneMapping=Kt}function we(E,k,W){let X=k.isScene===!0?k.overrideMaterial:null;for(let q=0,gt=E.length;q<gt;q++){let Et=E[q],{object:xt,geometry:Tt,group:Ht}=Et,Kt=Et.material;Kt.allowOverride===!0&&X!==null&&(Kt=X),xt.layers.test(W.layers)&&Bn(xt,k,W,Tt,Kt,Ht)}}function Bn(E,k,W,X,q,gt){I!==null&&q.isNodeMaterial&&I.setObject(E,q),E.onBeforeRender(R,k,W,X,q,gt),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(R,k,W,X,E,gt),q.transparent===!0&&q.side===Pn&&q.forceSinglePass===!1?(q.side=Cn,q.needsUpdate=!0,R.renderBufferDirect(W,k,X,q,E,gt),q.side=_s,q.needsUpdate=!0,R.renderBufferDirect(W,k,X,q,E,gt),q.side=Pn):R.renderBufferDirect(W,k,X,q,E,gt),E.onAfterRender(R,k,W,X,q,gt)}function nn(E){let k=0;for(let W of E)W.texture!==null&&k++;return k}function Ve(E,k,W){k.isScene!==!0&&(k=At);let X=Lt.get(E),q=M.state.lights,gt=M.state.shadowsArray,Et=q.state.version,xt=nt.getParameters(E,q.state,gt,k,W,M.state.lightProbeGridArray),Tt=nt.getProgramCacheKey(xt),Ht=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,X.fog=k.fog;let Kt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=C.get(E.envMap||X.environment,Kt),X.envMapRotation=X.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Ht===void 0&&(E.addEventListener("dispose",fe),Ht=new Map,X.programs=Ht,X.programVariants=new Map);let de=Ht.get(Tt);if(de!==void 0){if(X.currentProgram===de&&X.lightsStateVersion===Et)return sn(E,xt),de}else xt.uniforms=nt.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,W,xt),E.onBeforeCompile(xt,R),de=nt.acquireProgram(xt,Tt),Ht.set(Tt,de),X.uniforms=xt.uniforms;let zt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(zt.clippingPlanes=it.uniform),sn(E,xt),X.needsLights=_n(E),X.lightsStateVersion=Et,X.needsLights&&(zt.ambientLightColor.value=q.state.ambient,zt.sunLights.value=q.state.sun,zt.sunLightShadows.value=q.state.sunShadow,zt.directionalLights.value=q.state.directional,zt.directionalLightShadows.value=q.state.directionalShadow,zt.spotLights.value=q.state.spot,zt.spotLightShadows.value=q.state.spotShadow,zt.rectAreaLights.value=q.state.rectArea,zt.ltc_1.value=q.state.rectAreaLTC1,zt.ltc_2.value=q.state.rectAreaLTC2,zt.pointLights.value=q.state.point,zt.pointLightShadows.value=q.state.pointShadow,zt.hemisphereLights.value=q.state.hemi,zt.sunShadowMatrix.value=q.state.sunShadowMatrix,zt.sunShadowCascade.value=q.state.sunShadowCascade,zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,zt.spotLightMatrix.value=q.state.spotLightMatrix,zt.spotLightMap.value=q.state.spotLightMap,zt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=nn(M.state.lightProbeGridArray),X.currentProgram=de,X.uniformsList=null,de}function De(E,k,W,X,q){let gt=Lt.get(E),Et=gt.currentProgram.id+","+X+","+q,xt=gt.programVariants.get(Et);return xt===void 0?(xt=Ve(E,k,W),gt.programVariants.set(Et,xt)):(gt.currentProgram=xt,gt.uniformsList=null,gt.outputColorSpace=X,gt.toneMapping=q),xt}function Fe(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Ir.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function sn(E,k){let W=Lt.get(E);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function vn(E,k,W,X,q){k.isScene!==!0&&(k=At),Ft.resetTextureUnits();let gt=k.fog,Et=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?k.environment:null,xt=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Me.workingColorSpace,Tt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ht=C.get(X.envMap||Et,Tt),Kt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,de=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),zt=!!W.morphAttributes.position,ge=!!W.morphAttributes.normal,he=!!W.morphAttributes.color,ie=Nn;X.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ie=R.toneMapping);let ve=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,qe=ve!==void 0?ve.length:0,Bt=Lt.get(X),ln=M.state.lights;if(ye===!0&&(be===!0||E!==K)){let Oe=E===K&&X.id===G;it.setState(X,E,Oe)}let oe=!1,Vi=!1;X.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==ln.state.version||q.isBatchedMesh&&Bt.batching===!1||!q.isBatchedMesh&&Bt.batching===!0||q.isBatchedMesh&&Bt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Bt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Bt.instancing===!1||!q.isInstancedMesh&&Bt.instancing===!0||q.isSkinnedMesh&&Bt.skinning===!1||!q.isSkinnedMesh&&Bt.skinning===!0||q.isInstancedMesh&&Bt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Bt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Bt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Bt.instancingMorph===!1&&q.morphTexture!==null||Bt.envMap!==Ht||X.fog===!0&&Bt.fog!==gt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==it.numPlanes||Bt.numIntersection!==it.numIntersection)||Bt.vertexAlphas!==Kt||Bt.vertexTangents!==de||Bt.morphTargets!==zt||Bt.morphNormals!==ge||Bt.morphColors!==he||Bt.morphTargetsCount!==qe||Bt.numLightProbeGrids!==nn(M.state.lightProbeGridArray)?oe=!0:(Bt.outputColorSpace!==xt||Bt.toneMapping!==ie)&&(Vi=!0):(oe=!0,Bt.__version=X.version);let $e=Bt.currentProgram;(oe===!0||Vi===!0)&&($e=Vi===!0?De(X,k,q,xt,ie):Ve(X,k,q),I&&X.isNodeMaterial&&I.onUpdateProgram(X,$e,Bt));let as=!1,hi=!1,Rs=!1,Re=$e.getUniforms(),cn=Bt.uniforms;if(Q.useProgram($e.program)&&(as=!0,hi=!0,Rs=!0),X.id!==G&&(G=X.id,hi=!0),as||K!==E){Q.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Re.setValue(U,"projectionMatrix",E.projectionMatrix),Re.setValue(U,"viewMatrix",E.matrixWorldInverse);let rn=Re.map.cameraPosition;rn!==void 0&&rn.setValue(U,Ce.setFromMatrixPosition(E.matrixWorld)),Wt.logarithmicDepthBuffer&&Re.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Re.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),K!==E&&(K=E,hi=!0,Rs=!0)}if(Bt.needsLights&&(ln.state.sunShadowMap.length>0&&Re.setValue(U,"sunShadowMap",ln.state.sunShadowMap,Ft),ln.state.directionalShadowMap.length>0&&Re.setValue(U,"directionalShadowMap",ln.state.directionalShadowMap,Ft),ln.state.spotShadowMap.length>0&&Re.setValue(U,"spotShadowMap",ln.state.spotShadowMap,Ft),ln.state.pointShadowMap.length>0&&Re.setValue(U,"pointShadowMap",ln.state.pointShadowMap,Ft)),q.isSkinnedMesh){Re.setOptional(U,q,"bindMatrix"),Re.setOptional(U,q,"bindMatrixInverse");let Oe=q.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Re.setValue(U,"boneTexture",Oe.boneTexture,Ft))}q.isBatchedMesh&&(Re.setOptional(U,q,"batchingTexture"),Re.setValue(U,"batchingTexture",q._matricesTexture,Ft),Re.setOptional(U,q,"batchingIdTexture"),Re.setValue(U,"batchingIdTexture",q._indirectTexture,Ft),Re.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&Re.setValue(U,"batchingColorTexture",q._colorsTexture,Ft));let ui=W.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&O.update(q,W,$e),(hi||Bt.receiveShadow!==q.receiveShadow)&&(Bt.receiveShadow=q.receiveShadow,Re.setValue(U,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&k.environment!==null&&(cn.envMapIntensity.value=k.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=Ry()),hi){if(Re.setValue(U,"toneMappingExposure",R.toneMappingExposure),Bt.needsLights&&Je(cn,Rs),gt&&X.fog===!0&&pt.refreshFogUniforms(cn,gt),pt.refreshMaterialUniforms(cn,X,j,It,M.state.transmissionRenderTarget[E.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Oe=b,rn=0;for(let Ri of M.state.lightProbeGridArray)Ri.texture!==null&&(Oe.textures[rn]=Ri.texture,Oe.min[rn]=Ri.boundingBox.min,Oe.max[rn]=Ri.boundingBox.max,Oe.resolution[rn]=Ri.resolution,Oe.intensity[rn]=Ri.intensity,rn++);for(let Ri in Oe)Oe[Ri].length=rn;cn.probesSH.value=Oe.textures,cn.probesMin.value=Oe.min,cn.probesMax.value=Oe.max,cn.probesResolution.value=Oe.resolution,cn.probesIntensity.value=Oe.intensity}Ir.upload(U,Fe(Bt),cn,Ft)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ir.upload(U,Fe(Bt),cn,Ft),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Re.setValue(U,"center",q.center),Re.setValue(U,"modelViewMatrix",q.modelViewMatrix),Re.setValue(U,"normalMatrix",q.normalMatrix),Re.setValue(U,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Oe=X.uniformsGroups;for(let rn=0,Ri=Oe.length;rn<Ri;rn++){let sf=Oe[rn];bt.update(sf,$e),bt.bind(sf,$e)}}return $e}function Je(E,k){E.ambientLightColor.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function _n(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(E,k,W){let X=Lt.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Lt.get(E.texture).__webglTexture=k,Lt.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let W=Lt.get(E);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,W=0){$=E,z=k,B=W;let X=null,q=!1,gt=!1;if(E){let xt=Lt.get(E);if(xt.__useDefaultFramebuffer!==void 0){Q.bindFramebuffer(U.FRAMEBUFFER,xt.__webglFramebuffer),st.copy(E.viewport),ht.copy(E.scissor),Pt=E.scissorTest,Q.viewport(st),Q.scissor(ht),Q.setScissorTest(Pt),G=-1;return}else if(xt.__webglFramebuffer===void 0)Ft.setupRenderTarget(E);else if(xt.__hasExternalTextures)Ft.rebindTextures(E,Lt.get(E.texture).__webglTexture,Lt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Kt=E.depthTexture;if(xt.__boundDepthTexture!==Kt){if(Kt!==null&&Lt.has(Kt)&&(E.width!==Kt.image.width||E.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(E)}}let Tt=E.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(gt=!0);let Ht=Lt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ht[k])?X=Ht[k][W]:X=Ht[k],q=!0):E.samples>0&&Ft.useMultisampledRTT(E)===!1?X=Lt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ht)?X=Ht[W]:X=Ht,st.copy(E.viewport),ht.copy(E.scissor),Pt=E.scissorTest}else st.copy(Rt).multiplyScalar(j).round(),ht.copy(ee).multiplyScalar(j).round(),Pt=ue;if(W!==0&&(X=L),Q.bindFramebuffer(U.FRAMEBUFFER,X)&&Q.drawBuffers(E,X),Q.viewport(st),Q.scissor(ht),Q.setScissorTest(Pt),q){let xt=Lt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,xt.__webglTexture,W)}else if(gt){let xt=k;for(let Tt=0;Tt<E.textures.length;Tt++){let Ht=Lt.get(E.textures[Tt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Tt,Ht.__webglTexture,W,xt)}}else if(E!==null&&W!==0){let xt=Lt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xt.__webglTexture,W)}G=-1};function jn(E){let k=Lt.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=Wt.textureFormatReadable(E.format),k.__typeReadable=Wt.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,W,X,q,gt,Et,xt=0){if(!(E&&E.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(Tt=Tt[Et]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Ht=Q.getBoundFramebuffer(U.READ_FRAMEBUFFER);Q.bindFramebuffer(U.READ_FRAMEBUFFER,Tt);try{let Kt=E.textures[xt],de=Kt.format,zt=Kt.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xt);let ge=jn(Kt);if(ge.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-X&&W>=0&&W<=E.height-q&&U.readPixels(k,W,X,q,ft.convert(de),ft.convert(zt),gt)}finally{Q.bindFramebuffer(U.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(E,k,W,X,q,gt,Et,xt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(Tt=Tt[Et]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(k>=0&&k<=E.width-X&&W>=0&&W<=E.height-q){let Ht=Q.getBoundFramebuffer(U.READ_FRAMEBUFFER);Q.bindFramebuffer(U.READ_FRAMEBUFFER,Tt);let Kt=E.textures[xt],de=Kt.format,zt=Kt.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xt);let ge=jn(Kt);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let he=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,he),U.bufferData(U.PIXEL_PACK_BUFFER,gt.byteLength,U.STREAM_READ),U.readPixels(k,W,X,q,ft.convert(de),ft.convert(zt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),Q.bindFramebuffer(U.READ_FRAMEBUFFER,Ht);let ie=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await yd(U,ie,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,he),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,gt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(he),U.deleteSync(ie),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,W=0){let X=Math.pow(2,-W),q=Math.floor(E.image.width*X),gt=Math.floor(E.image.height*X),Et=k!==null?k.x:0,xt=k!==null?k.y:0;Ft.setTexture2D(E,0),Q.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Et,xt,q,gt),Q.unbindTexture()},this.copyTextureToTexture=function(E,k,W=null,X=null,q=0,gt=0){let Et,xt,Tt,Ht,Kt,de,zt,ge,he,ie=E.isCompressedTexture?E.mipmaps[gt]:E.image;if(W!==null)Et=W.max.x-W.min.x,xt=W.max.y-W.min.y,Tt=W.isBox3?W.max.z-W.min.z:1,Ht=W.min.x,Kt=W.min.y,de=W.isBox3?W.min.z:0;else{let Re=Math.pow(2,-q);Et=Math.floor(E.width*Re),xt=Math.floor(E.height*Re),E.isDataArrayTexture?Tt=ie.depth:E.isData3DTexture?Tt=Math.floor(ie.depth*Re):Tt=1,Ht=0,Kt=0,de=0}X!==null?(zt=X.x,ge=X.y,he=X.z):(zt=0,ge=0,he=0);let ve=ft.convert(k.format),qe=ft.convert(k.type),Bt;k.isData3DTexture?(Ft.setTexture3D(k,0),Bt=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ft.setTexture2DArray(k,0),Bt=U.TEXTURE_2D_ARRAY):(Ft.setTexture2D(k,0),Bt=U.TEXTURE_2D),Q.activeTexture(U.TEXTURE0),Q.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),Q.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Q.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let ln=Q.getParameter(U.UNPACK_ROW_LENGTH),oe=Q.getParameter(U.UNPACK_IMAGE_HEIGHT),Vi=Q.getParameter(U.UNPACK_SKIP_PIXELS),$e=Q.getParameter(U.UNPACK_SKIP_ROWS),as=Q.getParameter(U.UNPACK_SKIP_IMAGES);Q.pixelStorei(U.UNPACK_ROW_LENGTH,ie.width),Q.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ie.height),Q.pixelStorei(U.UNPACK_SKIP_PIXELS,Ht),Q.pixelStorei(U.UNPACK_SKIP_ROWS,Kt),Q.pixelStorei(U.UNPACK_SKIP_IMAGES,de);let hi=E.isDataArrayTexture||E.isData3DTexture,Rs=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let Re=Lt.get(E),cn=Lt.get(k),ui=Lt.get(Re.__renderTarget),Oe=Lt.get(cn.__renderTarget);Q.bindFramebuffer(U.READ_FRAMEBUFFER,ui.__webglFramebuffer),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let rn=0;rn<Tt;rn++)hi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(E).__webglTexture,q,de+rn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(k).__webglTexture,gt,he+rn)),U.blitFramebuffer(Ht,Kt,Ht+Et,Kt+xt,zt,ge,zt+Et,ge+xt,U.DEPTH_BUFFER_BIT,U.NEAREST);Q.bindFramebuffer(U.READ_FRAMEBUFFER,null),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||Lt.has(E)){let Re=Lt.get(E),cn=Lt.get(k);Q.bindFramebuffer(U.READ_FRAMEBUFFER,N),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,F);for(let ui=0;ui<Tt;ui++)hi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Re.__webglTexture,q,de+ui):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Re.__webglTexture,q),Rs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,cn.__webglTexture,gt,he+ui):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,cn.__webglTexture,gt),q!==0?U.blitFramebuffer(Ht,Kt,Ht+Et,Kt+xt,zt,ge,zt+Et,ge+xt,U.COLOR_BUFFER_BIT,U.NEAREST):Rs?U.copyTexSubImage3D(Bt,gt,zt,ge,he+ui,Ht,Kt,Et,xt):U.copyTexSubImage2D(Bt,gt,zt,ge,Ht,Kt,Et,xt);Q.bindFramebuffer(U.READ_FRAMEBUFFER,null),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Rs?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Bt,gt,zt,ge,he,Et,xt,Tt,ve,qe,ie.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Bt,gt,zt,ge,he,ie.width,ie.height,Tt,ve,ie.data):U.texSubImage3D(Bt,gt,zt,ge,he,Et,xt,Tt,ve,qe,ie):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,gt,zt,ge,Et,xt,ve,qe,ie.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,gt,zt,ge,ie.width,ie.height,ve,ie.data):U.texSubImage2D(U.TEXTURE_2D,gt,zt,ge,Et,xt,ve,qe,ie);Q.pixelStorei(U.UNPACK_ROW_LENGTH,ln),Q.pixelStorei(U.UNPACK_IMAGE_HEIGHT,oe),Q.pixelStorei(U.UNPACK_SKIP_PIXELS,Vi),Q.pixelStorei(U.UNPACK_SKIP_ROWS,$e),Q.pixelStorei(U.UNPACK_SKIP_IMAGES,as),gt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&U.generateMipmap(Bt),Q.unbindTexture()},this.initRenderTarget=function(E){Lt.get(E).__webglFramebuffer===void 0&&Ft.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ft.setTextureCube(E,0):E.isData3DTexture?Ft.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ft.setTexture2DArray(E,0):Ft.setTexture2D(E,0),Q.unbindTexture()},this.resetState=function(){z=0,B=0,$=null,Q.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};function tc(n,{shadow:t=2048,half:e=[4.4,2.6]}={}){n.add(new vo(16774370,7166536,1.75));let i=new Tr(16773336,2.9);i.position.set(-3.2,5.2,4.6),i.castShadow=!0,i.shadow.mapSize.set(t,t),Object.assign(i.shadow.camera,{left:-e[0],right:e[0],top:e[1],bottom:-e[1],near:1,far:14}),i.shadow.radius=5,i.shadow.bias=-6e-4,i.shadow.normalBias=.012,n.add(i);let s=new Tr(12570879,1.5);s.position.set(3.5,3,-4),n.add(s);let r=new Ye(new Fs(40,20),new mo({color:1904648,opacity:.42}));return r.rotation.x=-Math.PI/2,r.receiveShadow=!0,n.add(r),i}var Uo=n=>({uEye:{value:new se},uLid:{value:0},uShut:{value:0},uMad:{value:0},uBL:{value:new V(...n[0])},uBR:{value:new V(...n[1])}}),sp=`{float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);outgoingLight+=diffuseColor.rgb*fr*.55;}
#include <opaque_fragment>`,rp="material.specularColor=vec3(uF0);material.specularColorBlended=mix(vec3(uF0),diffuseColor.rgb,metalnessFactor);material.specularF90=clamp(dot(material.specularColorBlended,vec3(16.5)),metalnessFactor,1.);",Cy="if(vP>5.5){vec2 q=vec2(vR.x/.135,(vR.y-.40)/(vR.y>.40?.25:.21));vec3 f=uCoat;col=pow(mix(mix(f,vec3(1.),.25),f,smoothstep(.45,1.,dot(q,q))),vec3(2.2));}else if(vP>4.5){";function Fo(n,{lid:t=".2,.15,.11",belly:e=null}={}){let i=new wr({side:Pn,roughness:1,metalness:1});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,n),s.vertexShader=`attribute vec4 aCol,aMat;uniform vec2 uEye;uniform float uMad,uShut;uniform vec3 uBL,uBR;varying vec3 vC,vR;varying vec2 vM;varying float vP,vF0;
`+s.vertexShader.replace("#include <beginnormal_vertex>",`vec3 objectNormal=normal.xyz;vec3 P=position;float part=floor(aMat.z*255./40.+.5);float sx=P.x<0.?-1.:1.;
        if(part==1.){vec3 c=vec3(sx*.0905,.871,.165);float a=uEye.x,b=uEye.y;mat3 R=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a))*mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));objectNormal=mix(R*objectNormal,normalize(P-c+vec3(0.,0.,.045)),uShut);P=c+R*(P-c);}
        if(part==2.||part==3.){vec3 c=part==2.?uBL:uBR;float t=(part==2.?-1.:1.)*uMad*.62;vec3 d=P-c;d.xy=mat2(cos(t),sin(t),-sin(t),cos(t))*d.xy;P=c+d*(1.+uMad*.25)+vec3(-sx*.006,-.024,.012)*uMad;}
        vR=P;vP=part;vC=pow(aCol.rgb,vec3(2.2));vM=aMat.xy;float sp=mod(floor(aMat.w*255.+.5),128.)/127.;vF0=.16*sp*sp;`).replace("#include <begin_vertex>","vec3 transformed=P;"),s.fragmentShader=`uniform float uLid,uMad;varying vec3 vC,vR;varying vec2 vM;varying float vP,vF0;
`+s.fragmentShader.replace("#include <color_fragment>",`vec3 col=vC;float cl=0.;
        if(vP>4.5){vec3 q=vR*520.;float f=1.-smoothstep(.5,1.6,length(fwidth(q)));col*=1.-.17*f*(.5+.5*sin(q.x+q.z)*sin(q.y));}
        if(vP>.5&&vP<1.5){float sx=vR.x<0.?-1.:1.;float top=.935-uLid*.135-uMad*(.030-(vR.x*sx-.0905)*.42);if(vR.y>top){col=LID;cl=1.;}else{if(vR.y>top-.005)col*=.35;if(dot(col,vec3(1.))<.35)col*=.12;}}
        if(!gl_FrontFacing&&(vP<.5||vP>4.5))col*=.3;
        diffuseColor.rgb=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vP>.5&&vP<1.5&&cl<.5?.3:clamp(vM.x,.25,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.y*.45;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+rp.replaceAll("uF0","vF0")).replace("#include <opaque_fragment>",sp).replace(/LID/g,t.isColor?"uFur":`vec3(${t})`),e&&(s.uniforms.uFur={value:t},s.uniforms.uCoat={value:e},s.fragmentShader=`uniform vec3 uFur,uCoat;
`+s.fragmentShader.replace("if(vP>4.5){",Cy))},i.customProgramCacheKey=()=>e?"belly":"rat"+t,i}var Py="vec3 tw=pow(abs(normalize(vN0)),vec3(uSharp));tw/=tw.x+tw.y+tw.z;vec3 tp=vR*uTs*vec3(1.,-1.,1.);col*=pow(texture2D(uTri,tp.xy).rgb,vec3(2.2))*tw.z+pow(texture2D(uTri,tp.xz).rgb,vec3(2.2))*tw.y+pow(texture2D(uTri,tp.zy*vec2(-1.,1.)).rgb,vec3(2.2))*tw.x;",Iy=`{vec3 w=pow(abs(normalize(vN0)),vec3(4.));w/=w.x+w.y+w.z;vec3 p=vR*uTs*vec3(1.,-1.,1.);float h=texture2D(uH,p.xy).r*w.z+texture2D(uH,p.xz).r*w.y+texture2D(uH,p.zy*vec2(-1.,1.)).r*w.x;
  vec3 V=-vViewPosition,dx=dFdx(V),dy=dFdy(V),r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);normal=normalize(abs(det)*normal-sign(det)*(dFdx(h)*r1+dFdy(h)*r2)*uBk);}`,Ly=`uniform sampler2D uD0,uD1,uD2,uD3,uD4;float t3(sampler2D t,vec3 p,vec3 w,float s,bool g){return texture2D(t,(g?p.yz:p.zy)*s).r*w.x+texture2D(t,p.xz*s).r*w.y+texture2D(t,(g?p.yx:p.xy)*s).r*w.z;}
  float grain(vec3 c,vec3 p,vec3 n){float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),sat=mx>.001?(mx-mn)/mx:0.,warm=step(c.b,c.g)*step(c.g,c.r+.02);
  float yel=warm*smoothstep(.74,.8,c.g/max(c.r,.001))*smoothstep(.47,.53,sat)*smoothstep(.55,.65,mx),grey=1.-smoothstep(.08,.2,sat);
  float wood=warm*(1.-yel)*smoothstep(.2,.3,sat)*(1.-smoothstep(.62,.75,mx))*smoothstep(.1,.18,mx),earth=warm*(1.-yel)*smoothstep(.15,.25,sat)*smoothstep(.62,.75,mx),straw=yel*smoothstep(.3,.4,sat)*smoothstep(.45,.6,mx),stone=grey*smoothstep(.22,.32,mx),iron=grey*(1.-smoothstep(.22,.32,mx))*smoothstep(.05,.1,mx);
  vec3 w=pow(abs(normalize(n)),vec3(4.));w/=w.x+w.y+w.z;
  return max(0.,1.+2.2*((t3(uD0,p,w,2.,true)-.5)*.36*wood+(t3(uD1,p,w,1.6,false)-.5)*.3*stone+(t3(uD2,p,w,2.,false)-.5)*.32*earth+(t3(uD3,p,w,3.,true)-.5)*.36*straw+(t3(uD4,p,w,3.,false)-.5)*.25*iron));}
`,Ny=`{vec3 sn=texture2D(uSn,vS).rgb;vec3 V=-vViewPosition,px=dFdx(V),py=dFdy(V);vec2 ux=dFdx(vS),uy=dFdy(vS);vec3 r1=cross(py,normal),r2=cross(normal,px),T=r1*ux.x+r2*uy.x,B=r1*ux.y+r2*uy.y;float k=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-30));
  vec3 t;t.xy=(sn.rg*2.-1.)*(uIron?.65:smoothstep(0.,.4,vA));t.z=sqrt(max(.05,1.-dot(t.xy,t.xy)));float side=sign(dot(px,r1));normal=normalize(T*k*t.x*side+B*k*t.y*side+normal*t.z);}`;function Gs(n,t,e){let i=new wr({side:Pn,roughness:1,metalness:1}),s={uRough:{value:Math.max(.25,n.r)},uMetal:{value:n.m},uF0:{value:.16*(n.sp??.5)**2},uTone:{value:n.m?new V(.95,1,1.07).multiplyScalar(1-.8*n.m):new V(1,1,1)}};n.uv!==void 0&&(i.map=t(n.uv)),n.uvn!==void 0&&(i.normalMap=t(n.uvn),i.normalScale=new se(1,-1)),n.tri!==void 0&&(s.uTri={value:t(n.tri)}),n.bump!==void 0&&(s.uH={value:t(n.bump)},s.uBk={value:n.bk}),n.ts&&(s.uTs={value:n.ts},s.uSharp={value:n.sharp});let r=n.surf!==void 0;return r&&Object.assign(s,{uSc:{value:t(`s${n.surf}c`)},uSn:{value:t(`s${n.surf}n`)},uSr:{value:new se(...n.sr)},uIron:{value:!!n.m}}),r&&(s.uTone.value.set(...n.m?[.72,.76,.85]:[1,1,1.05]),s.uAmb={value:n.m?new se(.3,.1):new se(.6,.3)}),n.det&&e.forEach((o,a)=>s["uD"+a]={value:t(o)}),i.onBeforeCompile=o=>{Object.assign(o.uniforms,s),o.vertexShader=`attribute vec4 aCol;varying vec3 vC,vR,vN0;varying vec2 vS;varying float vA;
`+o.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;vR=position;vN0=normal;vC=aCol.rgb;"+(r?"vS=uv;vA=aCol.a;":"vS=vec2(0.);vA=0.;")).replace("#include <shadowmap_vertex>",`if(dot(transformNormalByInverseViewMatrix(transformedNormal,viewMatrix),vec3(-3.2,5.2,4.6))<0.)transformedNormal=-transformedNormal;
#include <shadowmap_vertex>`),o.fragmentShader=`uniform float uRough,uMetal,uF0;uniform vec3 uTone;varying vec3 vC,vR,vN0;varying vec2 vS;varying float vA;
`+(r?"uniform vec2 uAmb;uniform sampler2D uSc,uSn;uniform vec2 uSr;uniform bool uIron;":"")+(n.ts?"uniform float uTs,uSharp;":"")+(n.tri!==void 0?"uniform sampler2D uTri;":"")+(n.bump!==void 0?"uniform sampler2D uH;uniform float uBk;":"")+(n.det?Ly:"")+`
`+o.fragmentShader.replace("#include <color_fragment>",`vec3 col=pow(vC,vec3(2.2));${n.uv!==void 0?"col*=pow(texture2D(map,vMapUv).rgb,vec3(2.2));":""}${n.tri!==void 0?Py:""}${n.det?"col*=grain(vC,vR,vN0);":""}${r?"col*=mix(vec3(1.),pow(texture2D(uSc,vS).rgb*2.,vec3(1.5)),vA);":""}diffuseColor.rgb=col*uTone;`).replace("#include <roughnessmap_fragment>",r?"float roughnessFactor=mix(uSr.x,uSr.y,texture2D(uSn,vS).b);":"float roughnessFactor=uRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor=uMetal;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+rp).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(n.bump!==void 0?Iy:r?Ny:"")).replace("#include <lights_fragment_begin>",r?pe.lights_fragment_begin.replace("directionalLight = directionalLights[ i ];",`directionalLight = directionalLights[ i ];
#if UNROLLED_LOOP_INDEX == 1
directionalLight.color*=uAmb.y;
#endif`):"#include <lights_fragment_begin>").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+(r?"reflectedLight.indirectDiffuse*=uAmb.x;":"")).replace("#include <opaque_fragment>",r?"#include <opaque_fragment>":sp)},i.customProgramCacheKey=()=>"gear"+["uv","tri","bump","det","surf"].map(o=>n[o]!==void 0?1:0).join(""),i}function Ur(n,t=4){let e=new Map,i=new Os,s=[];return{get(r){if(!e.has(r)){let o;s.push(new Promise(c=>o=c));let a=i.load(n(r),()=>o(),void 0,()=>o());a.wrapS=a.wrapT=fs,a.flipY=!1,a.colorSpace=Xn,a.anisotropy=t,a.minFilter=xi,e.set(r,a)}return e.get(r)},ready:()=>Promise.all(s),dispose(){for(let r of e.values())r.dispose()}}}var Fn={};Fn.supported=!0;Fn.ready=Promise.resolve();function qn(n){if(!n)throw new Error("Assertion failed")}function ec(n){return n>>>1^-(n&1)}Fn.decodeVertexBuffer=(n,t,e,i,s)=>{qn(i[0]===160||i[0]===161);let r=i[0]&15,o=Math.min(8192/e&-16,256),a=new Uint8Array(o*e),c=r===0?e:e+e/4,l=i.length-c,h=i.slice(l,l+e),f=r===0?null:i.slice(l+e,l+c),u=1,d=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let v=0;v<t;v+=o){let p=Math.min(t-v,o),g=(p+15&-16)>>>4,_=(g+3&-4)>>>2,w=u;u+=r===0?0:e/4,a.fill(0);for(let b=0;b<e;b++){let A=b*p,M=r===0?0:i[w+(b>>>2)]>>>((b&3)<<1)&3;if(M===2)continue;if(M===3){a.set(i.subarray(u,u+p),A),u+=p;continue}let x=u;u+=_;for(let S=0;S<g;S++){let P=i[x+(S>>>2)]>>>((S&3)<<1)&3,R=d[r===0?0:M+1][P],D=A+(S<<4);if(R!==0)if(R===1){let I=u;u+=2;for(let L=0;L<16;L++){let N=L&7,F=i[I+(L>>>3)]>>>N&1;F===1&&(F=i[u++]),a[D+L]=F}}else if(R===2){let I=u;u+=4;for(let L=0;L<16;L++){let N=6-((L&3)<<1),F=i[I+(L>>>2)]>>>N&3;F===3&&(F=i[u++]),a[D+L]=F}}else if(R===4){let I=u;u+=8;for(let L=0;L<16;L++){let N=4-((L&1)<<2),F=i[I+(L>>>1)]>>>N&15;F===15&&(F=i[u++]),a[D+L]=F}}else a.set(i.subarray(u,u+16),D),u+=16}}for(let b=0;b<p;b++){let A=v+b;for(let M=0;M<e;M+=4){let x=r===0?0:f[M>>>2]&3;if(qn(x!==3),x===0)for(let S=M;S<M+4;S++){let P=ec(a[S*p+b]),R=h[S]+P&255,D=A*e+S;n[D]=h[S]=R}else if(x===1)for(let S=M;S<M+4;S+=2){let P=ec(a[S*p+b]+(a[(S+1)*p+b]<<8)),R=h[S]+(h[S+1]<<8);R=R+P&65535;let D=A*e+S;n[D]=h[S]=R&255,n[D+1]=h[S+1]=R>>>8}else if(x===2){let S=M,P=a[S*p+b]+(a[(S+1)*p+b]<<8)+(a[(S+2)*p+b]<<16)+(a[(S+3)*p+b]<<24),R=h[S]+(h[S+1]<<8)+(h[S+2]<<16)+(h[S+3]<<24),D=f[M>>>2]>>>4;R=R^(P>>>D|P<<32-D);let I=A*e+S;n[I]=h[S]=R&255,n[I+1]=h[S+1]=R>>>8&255,n[I+2]=h[S+2]=R>>>16&255,n[I+3]=h[S+3]=R>>>24}}}}let m=Math.max(c,r===0?32:24);if(qn(u==i.length-m),s==="OCTAHEDRAL"){qn(e===4||e===8);let v=new(e===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,t*4),p=e===4?127:32767;for(let g=0;g<t*4;g+=4){let _=v[g+0],w=v[g+1],b=v[g+2];_/=b,w/=b;let A=1-Math.abs(_)-Math.abs(w),M=Math.max(-A,0);_-=_>=0?M:-M,w-=w>=0?M:-M;let x=p/Math.sqrt(_*_+w*w+A*A);v[g+0]=Math.round(_*x),v[g+1]=Math.round(w*x),v[g+2]=Math.round(A*x)}}else if(s==="QUATERNION"){qn(e===8);let v=new Int16Array(n.buffer,n.byteOffset,t*4);for(let p=0;p<t*4;p+=4){let g=v[p+3],_=g&3,w=Math.SQRT1_2/(g|3),b=v[p+0]*w,A=v[p+1]*w,M=v[p+2]*w,x=Math.sqrt(Math.max(0,1-b*b-A*A-M*M));v[p+(_+1)%4]=Math.round(b*32767),v[p+(_+2)%4]=Math.round(A*32767),v[p+(_+3)%4]=Math.round(M*32767),v[p+(_+0)%4]=Math.round(x*32767)}}else if(s==="EXPONENTIAL"){qn((e&3)===0);let v=new Uint32Array(1),p=new Float32Array(v.buffer),g=new Int32Array(n.buffer,n.byteOffset,t*(e/4)),_=new Float32Array(n.buffer,n.byteOffset,t*(e/4));for(let w=0;w<t*(e/4);w++){let b=g[w],A=b>>24,M=b<<8>>8;v[0]=A+127<<23,_[w]=p[0]*M}}else if(s==="COLOR"){qn(e===4||e===8);let v=(1<<e*2)-1,p=new(e===4?Uint8Array:Uint16Array)(n.buffer,n.byteOffset,t*4),g=new(e===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,t*4);for(let _=0;_<t*4;_+=4){let w=p[_+0],b=g[_+1],A=g[_+2],M=p[_+3],S=(1<<31-Math.clz32(M)+1)-1,P=w+b-A,R=w+A,D=w-b-A,I=M&S>>1;I=I<<1|I&1;let L=v/S;p[_+0]=Math.round(P*L),p[_+1]=Math.round(R*L),p[_+2]=Math.round(D*L),p[_+3]=Math.round(I*L)}}};function Hs(n,t){return n[n.offset-1-t&n.length-1]}function Qe(n,t){let e=n.offset;n[e]=t,n.offset=e+1&n.length-1}Fn.decodeIndexBuffer=(n,t,e,i)=>{qn(i[0]===225),qn(t%3===0),qn(e===2||e===4);let s;e===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=t/3,o=1,a=o+r,c=i.length-16;function l(){let p=0;for(let g=0;;g+=7){let _=i[a++];if(p|=(_&127)<<g,_<128)return p}}let h=0,f=0,u=new Uint32Array(32),d=new Uint32Array(16);u.offset=0,d.offset=0;function m(p){return f+=ec(p)}let v=0;for(let p=0;p<r;p++){let g=i[o++],_=g>>>4,w=g&15;if(_<15){let b=Hs(u,(_<<1)+0),A=Hs(u,(_<<1)+1),M=-1;if(w===0)M=h++,Qe(d,M);else if(w<13)M=Hs(d,w);else if(w===13)M=--f,Qe(d,M);else if(w===14)M=++f,Qe(d,M);else if(w===15){let x=l();M=m(x),Qe(d,M)}Qe(u,A),Qe(u,M),Qe(u,M),Qe(u,b),s[v++]=b,s[v++]=A,s[v++]=M}else{let b=-1,A=-1,M=-1;if(w<14){let x=i[c+w],S=x>>>4,P=x&15;b=h++,S===0?A=h++:A=Hs(d,S-1),P===0?M=h++:M=Hs(d,P-1),Qe(d,b),S===0&&Qe(d,A),P===0&&Qe(d,M)}else{let x=i[a++];x===0&&(h=0);let S=x>>>4,P=x&15;w===14?b=h++:b=m(l()),S===0?A=h++:S===15?A=m(l()):A=Hs(d,S-1),P===0?M=h++:P===15?M=m(l()):M=Hs(d,P-1),Qe(d,b),(S===0||S===15)&&Qe(d,A),(P===0||P===15)&&Qe(d,M)}Qe(u,b),Qe(u,A),Qe(u,A),Qe(u,M),Qe(u,M),Qe(u,b),s[v++]=b,s[v++]=A,s[v++]=M}}};Fn.decodeIndexSequence=(n,t,e,i)=>{qn(i[0]===209),qn(e===2||e===4);let s;e===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=1;function o(){let c=0;for(let l=0;;l+=7){let h=i[r++];if(c|=(h&127)<<l,h<128)return c}}let a=new Uint32Array(2);for(let c=0;c<t;c++){let l=o(),h=l&1,f=ec(l>>>1);s[c]=a[h]+=f}};Fn.decodeGltfBuffer=(n,t,e,i,s,r)=>{let o={ATTRIBUTES:Fn.decodeVertexBuffer,TRIANGLES:Fn.decodeIndexBuffer,INDICES:Fn.decodeIndexSequence};qn(o[s]!==void 0),o[s](n,t,e,i,r)};Fn.decodeGltfBufferAsync=(n,t,e,i,s)=>{let r=new Uint8Array(n*t);return Fn.decodeGltfBuffer(r,n,t,e,i,s),Promise.resolve(r)};var Yn=Uint8Array,Fr=Uint16Array,Dy=Int32Array,op=new Yn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ap=new Yn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Uy=new Yn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),lp=function(n,t){for(var e=new Fr(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new Dy(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},cp=lp(op,2),hp=cp.b,Fy=cp.r;hp[28]=258,Fy[258]=28;var up=lp(ap,0),Oy=up.b,SA=up.r,lu=new Fr(32768);for(Ie=0;Ie<32768;++Ie)ts=(Ie&43690)>>1|(Ie&21845)<<1,ts=(ts&52428)>>2|(ts&13107)<<2,ts=(ts&61680)>>4|(ts&3855)<<4,lu[Ie]=((ts&65280)>>8|(ts&255)<<8)>>1;var ts,Ie,Oo=(function(n,t,e){for(var i=n.length,s=0,r=new Fr(t);s<i;++s)n[s]&&++r[n[s]-1];var o=new Fr(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new Fr(1<<t);var c=15-t;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],h=t-n[s],f=o[n[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)a[lu[f]>>c]=l}else for(a=new Fr(i),s=0;s<i;++s)n[s]&&(a[s]=lu[o[n[s]-1]++]>>15-n[s]);return a}),Bo=new Yn(288);for(Ie=0;Ie<144;++Ie)Bo[Ie]=8;var Ie;for(Ie=144;Ie<256;++Ie)Bo[Ie]=9;var Ie;for(Ie=256;Ie<280;++Ie)Bo[Ie]=7;var Ie;for(Ie=280;Ie<288;++Ie)Bo[Ie]=8;var Ie,fp=new Yn(32);for(Ie=0;Ie<32;++Ie)fp[Ie]=5;var Ie;var By=Oo(Bo,9,1);var zy=Oo(fp,5,1),ou=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},yi=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},au=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},ky=function(n){return(n+7)/8|0},Vy=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new Yn(n.subarray(t,e))};var Gy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Mi=function(n,t,e){var i=new Error(t||Gy[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Mi),!e)throw i;return i},Hy=function(n,t,e,i){var s=n.length,r=i?i.length:0,o=s*8,a=!e,c=t.i,l=a||c!=2,h=t.f||0,f=t.p||0,u=t.b||0,d=t.l,m=t.d,v=t.m,p=t.n;if(!s||h&&!d)return a?new Yn(0):e.subarray(0,t.b||0);a&&(e=new Yn(s*3));var g=function(Rt){var ee=e.length;if(Rt>ee){var ue=new Yn(Math.max(ee*2,Rt));ue.set(e),e=ue}};do{if(!d){h=yi(n,f,1);var _=yi(n,f+1,3);if(f+=3,_)if(_==1)d=By,m=zy,v=9,p=5;else if(_==2){var M=yi(n,f,31)+257,x=yi(n,f+10,15)+4,S=M+yi(n,f+5,31)+1;f+=14;for(var P=new Yn(S),R=new Yn(19),D=0;D<x;++D)R[Uy[D]]=yi(n,f+D*3,7);f+=x*3;for(var I=ou(R),L=(1<<I)-1,N=Oo(R,I,1),D=0;D<S;){var F=N[yi(n,f,L)];f+=F&15;var w=F>>4;if(w<16)P[D++]=w;else{var z=0,B=0;for(w==16?(B=3+yi(n,f,3),f+=2,z=P[D-1]):w==17?(B=3+yi(n,f,7),f+=3):w==18&&(B=11+yi(n,f,127),f+=7);B--;)P[D++]=z}}var $=P.subarray(0,M),G=P.subarray(M);v=ou($),p=ou(G),d=Oo($,v,1),m=Oo(G,p,1)}else Mi(1);else{var w=ky(f)+4,b=n[w-4]|n[w-3]<<8,A=w+b;if(A>s){c&&Mi(0);break}l&&g(u+b),e.set(n.subarray(w,Math.min(A,w+e.length-u)),u),t.b=u+=b,t.p=f=A*8,t.f=h;continue}if(f>o){c&&Mi(0);break}}l&&g(u+131072);for(var K=(1<<v)-1,st=(1<<p)-1,ht=f;;ht=f){var z=d[au(n,f)&K],Pt=z>>4;if(f+=z&15,f>o){c&&Mi(0);break}if(z||Mi(2),Pt<256)e[u++]=Pt;else if(Pt==256){ht=f,d=null;break}else{var Z=Pt-254;if(Pt>264){var D=Pt-257,ot=op[D];Z=yi(n,f,(1<<ot)-1)+hp[D],f+=ot}var ut=m[au(n,f)&st],It=ut>>4;ut||Mi(3),f+=ut&15;var G=Oy[It];if(It>3){var ot=ap[It];G+=au(n,f)&(1<<ot)-1,f+=ot}if(f>o){c&&Mi(0);break}l&&g(u+131072);var j=u+Z;if(u<G){var vt=r-G,Xt=Math.min(G,j);for(vt+u<0&&Mi(3);u<Xt;++u)e[u]=i[vt+u]}for(;u<j;++u)e[u]=e[u-G]}}t.l=d,t.p=ht,t.b=u,t.f=h,d&&(h=1,t.m=v,t.d=m,t.n=p)}while(!h&&(l||u<e.length));return u!=e.length&&a?Vy(e,0,u):e.subarray(0,u)};var Wy=new Yn(0);var Xy=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Mi(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},qy=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0};function dp(n,t){var e=Xy(n),i=n.length-e-8,s=qy(n);return(i<0||s>i*1032)&&Mi(6,"invalid gzip data"),Hy(n.subarray(e,-8),{i:2},t&&t.out||new Yn(s),t&&t.dictionary)}var Yy=typeof TextDecoder<"u"&&new TextDecoder,Zy=0;try{Yy.decode(Wy,{stream:!0}),Zy=1}catch{}var cu=Math.PI*2,zo=Math.fround,Jy=zo(.08),$y=zo(.01),gp=(n,t,e)=>n<t?t:n>e?e:n,xp=(n,t)=>(n%t+t)%t,pp=n=>{let t=Math.floor(n),e=n-t;return e<.5?t:e>.5||t%2?t+1:t},nc=class{constructor(t){this.r=t}R(t,e){let i=this.r,s=gp((t-.08)/.01,0,76-1.001),r=xp(e,cu)/cu*48,o=s|0,a=r|0,c=s-o,l=r-a,h=(a+1)%48;a%=48;let f=o*48,u=i[f+a]+(i[f+h]-i[f+a])*l,d=i[f+48+a]+(i[f+48+h]-i[f+48+a])*l;return u+(d-u)*c}},mp=n=>n>=0&&n<=3;function hu(n,t,e,i=new Float32Array(3648),s=!1){let r=(o,a,c)=>{let l=pp(zo(zo(zo(a)-Jy)/$y));if(l<0||l>=76)return;let h=l*48+xp(pp(Math.atan2(o,c)/cu*48),48),f=Math.sqrt(o*o+c*c);f>i[h]&&(i[h]=f)};for(let o=0;o<e.length;o++)mp(e[o])&&r(n[o*3],n[o*3+1],n[o*3+2]);for(let o=0;o<t.length;o+=3)for(let a=0;a<3;a++){let c=t[o+(3-a)%3],l=t[o+2-a];if(s&&c>l)continue;let h=n[c*3],f=n[c*3+1],u=n[c*3+2],d=n[l*3]-h,m=n[l*3+1]-f,v=n[l*3+2]-u,p=Math.min(12,Math.sqrt(d*d+m*m+v*v)/(.01*.7)|0);for(let g=1;g<=p;g++)if(mp(e[g*2<=p?c:l])){let _=g/(p+1);r(h+d*_,f+m*_,u+v*_)}}return i}var vp=n=>{let t=new Float32Array(3648);for(let e of n)if(e)for(let i=0;i<t.length;i++)e[i]>t[i]&&(t[i]=e[i]);return t};function ic(n,t,e){let i=[],s=r=>[n[r*3],n[r*3+1],n[r*3+2]];for(let r=0;r<n.length/3;r++)(!e||e(r))&&i.push(s(r));for(let r=0;r<t.length;r+=3)for(let o=0;o<3;o++){let a=t[r+o],c=t[r+(o+1)%3];if(e&&!(e(a)&&e(c)))continue;let l=s(a),h=s(c),f=Math.min(12,Math.hypot(l[0]-h[0],l[1]-h[1],l[2]-h[2])/(.01*.7)|0);for(let u=1;u<=f;u++){let d=u/(f+1);i.push([l[0]+(h[0]-l[0])*d,l[1]+(h[1]-l[1])*d,l[2]+(h[2]-l[2])*d])}}return i}function _p(n,t=.2){for(let i=0;i<76;i++){let s=i*48,r=-1;for(let o=0;o<48;o++)if(n[s+o]>0){r=o;break}if(!(r<0))for(let o=1;o<=48;o++){let a=(r+o)%48;if(n[s+a]>0)continue;let c=a,l=a,h=0,f=0;for(;n[s+c]<=0;)c=(c+48-1)%48,h++;for(;n[s+l]<=0;)l=(l+1)%48,f++;n[s+a]=n[s+c]+(n[s+l]-n[s+c])*h/(h+f)}}for(let i=0;i<48;i++)for(let s=0;s<76;s++){if(n[s*48+i]>0)continue;let r=s-1,o=s+1;for(;r>=0&&n[r*48+i]<=0;)r--;for(;o<76&&n[o*48+i]<=0;)o++;n[s*48+i]=r<0?o<76?n[o*48+i]:t:o>=76?n[r*48+i]:n[r*48+i]+(n[o*48+i]-n[r*48+i])*(s-r)/(o-r)}let e=n.slice();for(let i=0;i<76;i++)for(let s=0;s<48;s++){let r=0;for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++)r+=e[gp(i+o,0,75)*48+(s+a+48)%48];n[i*48+s]=Math.max(e[i*48+s],r/9)}return n}var yp=(n,t)=>{let e=[];for(let i=0;i<n.length;i+=3)t.has(n[i])&&t.has(n[i+1])&&t.has(n[i+2])||e.push(n[i],n[i+1],n[i+2]);return e};var uu=Math.PI*2,{sqrt:fu,atan2:Mp,min:bs,max:wn,abs:du,floor:Go,ceil:Ho,sin:Ky,cos:Qy,hypot:Tp}=Math,Or=(n,t,e)=>n<t?t:n>e?e:n,Xs=n=>{let t=Go(n),e=n-t;return e<.5?t:e>.5||t%2?t+1:t},Ep=(n,t,e)=>(e=Or((e-n)/(t-n),0,1),e*e*(3-2*e)),ns={Body:1,Armour:2,Coat:3,Belt:4,Neck:5,Outer:6,Hand:7,Sleeve:8,Off:9},{Body:jy,Armour:Rp,Coat:xu,Belt:sc,Neck:vu,Outer:Si,Hand:_u,Sleeve:AA}=ns,pu=n=>{let t=Tp(...n)||1;return n.map(e=>e/t)},t1=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]];function ko(n,t,e,i,s){let r=pu(t),o=pu([-r[0]*r[2],-r[1]*r[2],1-r[2]*r[2]]),a=t1(o,r).map(l=>-l),c=Ho(e*Math.PI/2/.01-1e-6);return{O:n,D:r,X:a,Z:o,head:e,NA:s,Top:c,NS:c+Ho(i/.01-1e-6)+1}}var es=[ko([0,.55,0],[0,-1,0],.16,.53,72),ko([-.165,.64,.018],[-.353,-.934,.057],.07,.44,32),ko([.165,.64,.018],[.353,-.934,.057],.07,.44,32),ko([-.11,.22,.01],[0,-1,0],.08,.22,32),ko([.11,.22,.01],[0,-1,0],.08,.22,32)],Sp=25,e1=6,ws=(n,t)=>(t%n.NA+n.NA)%n.NA;function Vo(n,t,e,i,s,r){let o=t-n.O[0],a=e-n.O[1],c=i-n.O[2],l=o*n.D[0]+a*n.D[1]+c*n.D[2],h=o*n.X[0]+a*n.X[1]+c*n.X[2],f=o*n.Z[0]+a*n.Z[1]+c*n.Z[2],u=fu(h*h+f*f);l>=0?(s[r]=n.Top+l/.01,s[r+2]=u):(s[r]=n.Top-n.head*Mp(-l,u)/.01,s[r+2]=fu(o*o+a*a+c*c)),s[r+1]=Mp(h,f)/uu*n.NA}function bp(n,t,e,i,s){let r=t-n.O[0],o=e-n.O[1],a=i-n.O[2],c=r*n.D[0]+o*n.D[1]+a*n.D[2];c>0&&(r-=n.D[0]*c,o-=n.D[1]*c,a-=n.D[2]*c);let l=fu(r*r+o*o+a*a);l<1e-5?(s[0]=n.Z[0],s[1]=n.Z[1],s[2]=n.Z[2]):(s[0]=r/l,s[1]=o/l,s[2]=a/l)}var n1=0,Wo=n=>({id:++n1,s:n,maps:new Map}),mu=class{constructor(t){this.t=t.map(e=>e.elements)}pose(t){if(!t.bi)return t.P;let e=t.P.length/3,i=t.P.slice();for(let s=0;s<e;s++){let r=0,o=0,a=0,c=0,l=t.P[s*3],h=t.P[s*3+1],f=t.P[s*3+2];for(let u=s*4;u<s*4+4;u++){let d=t.bi[u];if(d<5||d>8||!t.bw[u])continue;let m=t.bw[u]/255,v=this.t[d-5];o+=(v[0]*l+v[4]*h+v[8]*f+v[12])*m,a+=(v[1]*l+v[5]*h+v[9]*f+v[13])*m,c+=(v[2]*l+v[6]*h+v[10]*f+v[14])*m,r+=m}r>0&&(i[s*3]=o+l*(1-r),i[s*3+1]=a+h*(1-r),i[s*3+2]=c+f*(1-r))}return i}},gu=(n,t,e)=>e-t>n.NA*.5?e-n.NA:t-e>n.NA*.5?e+n.NA:e;function Cp(n,t,e,i,s,r){let o=t[e],a=t[e+1],c=t[e+2],l=t[i],h=gu(n,a,t[i+1]),f=t[i+2],u=t[s],d=gu(n,a,t[s+1]),m=t[s+2],v=bs(a,h,d),p=wn(a,h,d);if(p-v>n.NA*.5)return;let g=wn(0,Ho(bs(o,l,u))),_=bs(n.NS-1,Go(wn(o,l,u)));if(_<g)return;let w=Ho(v),b=Go(p);if(b<w)return;let A=(l-o)*(d-a)-(u-o)*(h-a);if(!(du(A)<1e-6))for(let M=g;M<=_;M++)for(let x=w;x<=b;x++){let S=((M-o)*(d-a)-(u-o)*(x-a))/A,P=((l-o)*(x-a)-(M-o)*(h-a))/A,R=1-S-P;R>=-.001&&S>=-.001&&P>=-.001&&r(M*n.NA+ws(n,x),c*R+f*S+m*P)}}function Pp(n,t,e,i){let s=t|e<<4,r=i?(n.hm?.h===i?n.hm:n.hm={h:i,m:new Map}).m:n.maps,o=r.get(s);if(o)return o;let a=es[t],c=a.NA;o=new Float32Array(a.NS*c),r.set(s,o);let l=(h,f)=>{f>o[h]&&(o[h]=f)};for(let h of n.s){if(!h.R)continue;let f=h.R.length,u=new Float32Array(f*3),d=i?(n.hm.p??=new Map).get(h)??(()=>{let g=i.pose(h);return n.hm.p.set(h,g),g})():h.P,m=h.R,v=h.ix;for(let g=0;g<f;g++)e>>m[g]&1&&Vo(a,d[g*3],d[g*3+1],d[g*3+2],u,g*3);let p=(g,_)=>{let w=u[g+1],b=gu(a,w,u[_+1]),A=u[_]-u[g],M=b-w,x=u[_+2]-u[g+2],S=Ho(wn(du(A),du(M)));if(!(S>c/2))for(let P=0;P<=S;P++){let R=S?P/S:0,D=Xs(u[g]+A*R);D<0||D>=a.NS||l(D*c+ws(a,Xs(w+M*R)),u[g+2]+x*R)}};for(let g=0;g<v.length;g+=3){let _=v[g],w=v[g+1],b=v[g+2];e>>m[_]&e>>m[w]&e>>m[b]&1&&(Cp(a,u,_*3,w*3,b*3,l),p(_*3,w*3),p(w*3,b*3),p(b*3,_*3))}}return o}function rc(n,t,e,i){let s=null;for(let r of e){let o=Pp(r,n,t,i);if(o.some(a=>a>0)){if(!s){s=o.slice();continue}for(let a=0;a<o.length;a++)o[a]>s[a]&&(s[a]=o[a])}}return s}function Ws(n,t,e,i,s){e=Or(e,0,n.NS-1.001);let r=e|0,o=Go(i),a=e-r,c=i-o,l=0,h=0;for(let f=0;f<2;f++)for(let u=0;u<2;u++){let d=t[(r+f)*n.NA+ws(n,o+u)],m=(f?a:1-a)*(u?c:1-c);s&&d<=0||(l+=d*m,h+=m)}return h<.05?0:s?l/h:l}var i1={[sc]:-.004,[vu]:.001,[Si]:.011,[_u]:.003},wp=n=>.007*Ep(.22,.32,n);function s1(n,t,e){let i=n.geo,s=n.layer,r=s===Si,o=s===sc||s===vu,a=i1[s]??.004,c=r?.14:.075;r||(e=null);let l=0;for(let v of i.s)if(v.R)for(let p of v.R)l|=1<<p;let h=i.s.map(v=>v.R&&e?e.pose(v):v.P),f=[],u=[0,0,0],d=[0,0,0],m=!1;for(let v=0;v<es.length;v++){if(!(l>>v&1))continue;let p=es[v],g=p.NA,_=rc(v,v?1<<v:r?Sp|e1:Sp,t,e)??new Float32Array(p.NS*g),w=v===1||v===2?f[0]:null,b=new Float32Array(p.NS*g),A=v===0&&!o,M=!1;i.s.forEach((x,S)=>{if(!x.R)return;let P=h[S],R=x.N,D=x.R,I=x.ix,L=D.length,N=new Float32Array(L*3),F=new Float32Array(L),z=new Uint8Array(L);for(let G=0;G<L;G++){if(D[G]!==v)continue;let K=P[G*3],st=P[G*3+1],ht=P[G*3+2];Vo(p,K,st,ht,N,G*3);let Pt=(N[G*3]-p.Top)*.01;if(w&&Pt<.08&&(Vo(es[0],K,st,ht,d,0),F[G]=Ws(es[0],w,d[0],d[1],!1)*(1-Ep(.02,.08,Pt))),!o&&(bp(p,K,st,ht,u),R[G*3]*u[0]+R[G*3+1]*u[1]+R[G*3+2]*u[2]<.2))continue;z[G]=1;let Z=Ws(p,_,N[G*3],N[G*3+1],!0);Z>0&&(F[G]=wn(F[G],Z+a+(A?wp(Pt):0)-N[G*3+2]))}let B=0,$=(G,K)=>{_[G]>0&&(B=wn(B,_[G]+a+(A?wp(((G/g|0)-p.Top)*.01):0)-K))};for(let G=0;G<I.length;G+=3){let K=I[G],st=I[G+1],ht=I[G+2];D[K]!==v||D[st]!==v||D[ht]!==v||!(z[K]||z[st]||z[ht])||(B=0,Cp(p,N,K*3,st*3,ht*3,$),B>F[K]&&(F[K]=B),B>F[st]&&(F[st]=B),B>F[ht]&&(F[ht]=B))}for(let G=0;G<L;G++){if(F[G]<=5e-4)continue;let K=bs(F[G],c),st=Or(Math.trunc(N[G*3]),0,p.NS-2),ht=Go(N[G*3+1]);M=!0;for(let Pt=0;Pt<2;Pt++)for(let Z=0;Z<2;Z++){let ot=(st+Pt)*g+ws(p,ht+Z);K>b[ot]&&(b[ot]=K)}}}),M&&(s===sc?r1(p,b,Pp(i,v,1<<v)):Ip(p,b,s===xu||s===Si),f[v]=b,m=!0)}return m?Wo(i.s.map((v,p)=>{if(!v.R)return v;let g=v.P.slice(),_=v.N.slice(),w=h[p],b=[0,0,0];for(let A=0;A<v.R.length;A++){let M=f[v.R[A]];if(!M)continue;let x=es[v.R[A]],S=w[A*3],P=w[A*3+1],R=w[A*3+2];Vo(x,S,P,R,b,0);let D=b[0],I=b[1],L=Ws(x,M,D,I,!1),N=(Ws(x,M,D+1,I,!1)-Ws(x,M,D-1,I,!1))/(2*.01),F=(Ws(x,M,D,I+1,!1)-Ws(x,M,D,I-1,!1))/(2*uu/x.NA*wn(b[2],.03));if(bp(x,S,P,R,u),L>0)for(let z=0;z<3;z++)g[A*3+z]+=u[z]*L;if(N||F){let z=x.D[0]*u[0]+x.D[1]*u[1]+x.D[2]*u[2],B=pu([x.D[0]-u[0]*z,x.D[1]-u[1]*z,x.D[2]-u[2]*z]),$=I/x.NA*uu,G=Qy($),K=Ky($),st=_[A*3]*u[0]+_[A*3+1]*u[1]+_[A*3+2]*u[2],ht=[0,1,2].map(Z=>_[A*3+Z]-(B[Z]*N+(x.X[Z]*G-x.Z[Z]*K)*F)*st),Pt=Tp(...ht)||1;for(let Z=0;Z<3;Z++)_[A*3+Z]=ht[Z]/Pt}}return{...v,P:g,N:_}})):i}function Ip(n,t,e){let{NS:i,NA:s}=n,r=2;if(e)for(let a=s;a<t.length;a++)t[a]=wn(t[a],t[a-s]*.985);Lp(n,t,2);let o=new Float32Array(t.length);for(let a=0;a<i;a++)for(let c=0;c<s;c++){let l=0;for(let h=-r;h<=r;h++)l=wn(l,t[Or(a+h,0,i-1)*s+c]);o[a*s+c]=l}for(let a=0;a<i;a++)for(let c=0;c<s;c++){let l=0;for(let h=-r;h<=r;h++)l+=o[Or(a+h,0,i-1)*s+c];t[a*s+c]=l/(r*2+1)}}function Lp(n,t,e){let i=n.NA,s=new Float32Array(i);for(let r=0;r<n.NS;r++){let o=r*i;for(let a=0;a<i;a++){let c=0;for(let l=-e;l<=e;l++)c=wn(c,t[o+ws(n,a+l)]);s[a]=c}for(let a=0;a<i;a++){let c=0;for(let l=-e;l<=e;l++)c+=s[ws(n,a+l)];t[o+a]=c/(e*2+1)}}}function r1(n,t,e){let{NS:i,NA:s}=n,r=i,o=-1;for(let a=0;a<i;a++){let c=0;for(let l=0;l<s;l++)e[a*s+l]>0&&c++;c>s*.6&&(r=bs(r,a),o=a)}if(o<0){Ip(n,t,!1);return}r=wn(0,r-1),o=bs(i-1,o+1);for(let a=0;a<s;a++){let c=0;for(let l=r;l<=o;l++)c=wn(c,t[l*s+a]);for(let l=0;l<=o;l++)t[l*s+a]=c}Lp(n,t,3);for(let a=o+1;a<i;a++)for(let c=0;c<s;c++)t[a*s+c]=wn(t[a*s+c],t[(a-1)*s+c]-.003);for(let a=i-2;a>o;a--)for(let c=0;c<s;c++)t[a*s+c]=wn(t[a*s+c],t[(a+1)*s+c]-.006)}var oc=n=>n.layer===Si?100:n.rank;function o1(n,t){let e=n.geo;if(n.layer===sc||n.layer===vu||n.layer===Si)return e;let i=t.filter(f=>(f.layer===Rp||f.layer===xu||f.layer===_u||f.layer===Si)&&oc(f)>oc(n));if(!i.length)return e;let s=i.filter(f=>f.layer!==Si).map(f=>f.geo),r=i.filter(f=>f.layer===Si).map(f=>f.geo),o=es.map((f,u)=>{let d=null,m=rc(u,1<<u,s);m&&(d=Ap(f,m,9));let v=u===0&&rc(0,1,r);if(v){let p=Ap(f,v,.05);if(d)for(let g=0;g<p.length;g++)d[g]=wn(d[g],p[g]);else d=p}return d}),a=!1,c=[0,0,0],l=e.s.map(f=>{if(!f.R)return f;let u=f.R.length,d=new Uint8Array(u),m=!1;for(let g=0;g<u;g++){let _=o[f.R[g]];if(!_)continue;let w=es[f.R[g]];Vo(w,f.P[g*3],f.P[g*3+1],f.P[g*3+2],c,0),_[Or(Xs(c[0]),0,w.NS-1)*w.NA+ws(w,Xs(c[1]))]>c[2]+.001&&(d[g]=m=1)}if(!m)return f;let v=[],p=f.ix;for(let g=0;g<p.length;g+=3)d[p[g]]&&d[p[g+1]]&&d[p[g+2]]||v.push(p[g],p[g+1],p[g+2]);return v.length>p.length*.9?f:(a=!0,{...f,ix:Uint32Array.from(v)})});if(!a)return e;let h=Wo(l);return h.maps=e.maps,h}function Ap(n,t,e){let s=n.NA>40?2:3,r=new Float32Array(t.length),o=bs(n.NS-1,Xs(n.Top+e/.01));for(let a=3;a<n.NS-3&&a<=o;a++)for(let c=0;c<n.NA;c++){let l=1e9;for(let h=-3;h<=3&&l>0;h++)for(let f=-s;f<=s;f++)l=bs(l,t[(a+h)*n.NA+ws(n,c+f)]);l>0&&(r[a*n.NA+c]=t[a*n.NA+c])}return r}function Np(n){let t=[];for(let e of n){let i=e.pos.length/3,s=new Uint8Array(i),r=[];for(let o=0;o<i;o++){let a=0,c=0;for(let l=o*4;l<o*4+4;l++){let h=e.bi[l];h===5||h===6?a+=e.bw[l]:(h===7||h===8)&&(c+=e.bw[l])}s[o]=a>127.5?1:c>127.5?2:0}for(let o=0;o<e.idx.length;o+=3){let a=s[e.idx[o]];a&&s[e.idx[o+1]]===a&&s[e.idx[o+2]]===a&&r.push(e.idx[o],e.idx[o+1],e.idx[o+2])}r.length&&t.push({P:e.pos,N:e.nor,ix:r,bi:e.bi,bw:e.bw,R:s})}return Wo(t)}function Dp(n,t,e){let i=n.map((o,a)=>[o,a]).sort((o,a)=>oc(o[0])-oc(a[0])||o[1]-a[1]).map(o=>o[0]);if(!i.length||i.length===1&&i[0].layer!==Si)return;let s=null,r=[];for(let o of i)!s&&o.layer===Si&&(s=new mu(t()),r.unshift(e)),r.length&&(o.geo=s1(o,r,s)),r.push(o.geo);for(let o=0;o<i.length-1;o++)i[o].geo=o1(i[o],i.slice(o+1))}var Up=n=>n.some(t=>t.layer===Si&&t.geo.s.some(e=>{for(let i=1;i<e.P.length;i+=3)if(e.P[i]<.47)return!0;return!1})),Fp=n=>[1,2].map(t=>{let e=es[t],i=rc(t,1<<t,n.filter(r=>r.layer===jy||r.layer===Rp||r.layer===xu||r.layer===_u).map(r=>r.geo));if(!i)return 0;let s=0;for(let r=Xs(e.Top+19);r<=Xs(e.Top+36);r++){let o=0,a=0;for(let c=0;c<e.NA;c++)i[r*e.NA+c]>0&&(o+=i[r*e.NA+c],a++);a>e.NA/2&&(s=wn(s,o/a))}return s});var je=Math.fround,zr=je(.02),Op=je(-.36),yu=je(-.46),Mu=-9,Br=37,Su=44,Xo=.55,c1=[0,.27,0],{PI:h1,sin:Bp,cos:zp,sqrt:u1}=Math,bu=n=>{let t=Math.floor(n),e=n-t;return e<.5?t:e>.5||t%2?t+1:t},ac=(n,t)=>bu(je(je(je(n)-t)/zr)),lc=class{constructor(t,e){this.d=new Float32Array(Br*Su).fill(Mu);for(let i=yu;i<.08+.01*75-Xo;i=je(i+zr))for(let s=je(-1.4);s<=je(1.4);s=je(s+je(.03))){let r=e>0?s:h1-s,o=t.R(i+Xo,r);this.put(Bp(r)*o,i,zp(r)*o*e)}}put(t,e,i){let s=ac(t,Op),r=ac(e,yu);s>=0&&s<Br&&r>=0&&r<Su&&i>this.d[r*Br+s]&&(this.d[r*Br+s]=i)}ball(t,e){for(let i=-e;i<=e;i+=zr)for(let s=-e;s<=e;s+=zr){let r=e*e-i*i-s*s;r>0&&this.put(t[0]+i,t[1]+s,t[2]+u1(r))}}at(t,e){let i=ac(t,Op),s=ac(e,yu);return i>=0&&i<Br&&s>=0&&s<Su?this.d[s*Br+i]:Mu}fit(t,e,i,s){let r=[0,0],o=1e9;for(let a=je(-s);a<=s+.001;a=je(a+je(.02))){let c=zp(a),l=Bp(a),h=-1e9,f=0,u=0;for(let d of t){let m=d[1]-e,v=this.at(d[0],e+m*c+d[2]*l);if(v<=Mu)continue;let p=v+i-(d[2]*c-m*l);p>h&&(h=p),f+=p,u++}u&&h-f/u<o&&(o=h-f/u,r=[a,h])}return r}},kp=n=>{let t=new Map;for(let e of n){let i=bu(je(e[0]/zr))*1e3+bu(je(e[1]/zr)),s=t.get(i);(!s||e[2]<s[2])&&t.set(i,e)}return[...t.values()]},Vp=n=>{let t=[];for(let e of n)t.push(...ic(e.rest,e.idx));return t};function Gp(n,t,e){let s=new lc(n,-1);s.ball(c1,.185);for(let a of e)s.put(a[0],a[1]-Xo,-a[2]);let[r,o]=s.fit(kp(t.map(a=>[-a[0],a[1]+-.02,a[2]])),-.02,.012,.5);return{lean:r,off:o,y:-.02}}function Hp(n,t,e){let o=-9;for(let d of t)o=Math.max(o,d[1]);let a=.5-Math.max(0,.5+o-.72),c=-9,l=1e9,h=0;for(let d of t){let m=Math.hypot(d[0],d[1]-(.5-a));m<.07?c=Math.max(c,-d[2]):m<l&&(l=m,h=-d[2])}let f=(c>-9?c:h)+.052+.012,u=Math.max(.27+f,new lc(n,1).fit(kp([...t.map(d=>[je(d[0]+je(-.1)),je(d[1]+je(a-Xo)),d[2]]),[-.1,.5-Xo,-f-e]]),0,.012,0)[1]);return{paw:[-.1,.5,u-f],mid:[-.1,a,u]}}var ri=0,Ys=1,gn=2,Zs=3,In=4,On=5,kr=6,Zn=7,Vr=8,Gr=9,Wp=10,Xp=11,Hr=12,qp=13,Yp=14,hc=15,Zp=7,Ln=Math.PI,uc=Ln*2,tn=Ln/180,fc=[-1,0,1,2,3,2,5,2,7,0,9,10,0,12,13,0,15,16,17,18,19,20],Zt=[[0,.26,0],[0,.4,0],[0,.55,0],[0,.7,0],[0,.82,.04],[-.19,.62,.02],[-.235,.49,.03],[.19,.62,.02],[.235,.49,.03],[-.11,.26,0],[-.11,.15,.03],[-.11,.045,0],[.11,.26,0],[.11,.15,.03],[.11,.045,0],[0,.2,-.17],[0,.185,-.28],[0,.17,-.39],[0,.155,-.5],[0,.14,-.61],[0,.13,-.72],[0,.12,-.83]].map(n=>new V(...n)),{sin:PA,cos:IA,max:LA,min:NA,abs:f1,sign:d1}=Math,_e=(n,t,e)=>n<t?t:n>e?e:n,St=(n,t,e)=>n+(t-n)*e,ke=(n,t,e)=>f1(t-n)<=e?t:n+d1(t-n)*e,Nt=(n,t,e)=>(e=_e((e-n)/(t-n),0,1),e*e*(3-2*e)),p1=new Gn,yt=(n=0,t=0,e=0)=>new V(n,t,e),un=yt(0,1,0),qo=yt(0,0,1),xe=()=>new Gt,mn=()=>new Pe,An=(n,t=0,e=0,i=new Pe)=>i.setFromEuler(p1.set(n,t,e,"YXZ")),oi=n=>xe().makeRotationX(n),Yo=n=>xe().makeRotationY(n),dc=n=>xe().makeRotationZ(n),Jn=(n,t,e,i,s=1)=>xe().makeBasis(n.clone().multiplyScalar(s),t.clone().multiplyScalar(s),e.clone().multiplyScalar(s)).setPosition(i||yt()),bi=(n,t)=>mn().setFromUnitVectors(n,t),pc=(n,t,e)=>{let i=n.clone().cross(t),s=i.length(),r=n.length(),o=t.length();return!r||!o||!s?n.clone().lerp(t,e):n.clone().applyAxisAngle(i.divideScalar(s),n.angleTo(t)*e).multiplyScalar(St(r,o,e)/r)},$n=n=>{let t=n.elements,e=yt(t[0],t[1],t[2]).normalize(),i=yt(t[4],t[5],t[6]).normalize(),s=yt(t[8],t[9],t[10]).normalize();return mn().setFromRotationMatrix(xe().makeBasis(e,i,s))},ze=n=>yt().setFromMatrixPosition(n),hn=(n,t)=>yt().setFromMatrixColumn(n,t),As=n=>xe().set(n[0],n[3],n[6],n[9]||0,n[1],n[4],n[7],n[10]||0,n[2],n[5],n[8],n[11]||0,0,0,0,1),wu=(n,t,e)=>{let i=yt(),s=yt(),r=mn(),o=mn(),a=yt(),c=yt();return n.decompose(i,r,a),t.decompose(s,o,c),xe().compose(i.lerp(s,e),r.slerp(o,e),a.lerp(c,e))},qs=.025,mc=n=>n.sh??=(()=>{let t=n.hang,e=As(t.turn),i=t.lo.length,s=t.scale;return{...t,n:i,turn:e,m:e.clone().multiply(xe().makeScale(s,s,s)),U:r=>t.u0+(r+.5)*qs,top:t.u0,end:t.u0+i*qs,toU:r=>hn(e,2).z*r*s,toZ:r=>r/(hn(e,2).z*s)}})();var{sin:ai,cos:li,max:Ai,min:Pu,abs:$s,sqrt:zA,acos:Iu}=Math,m1=1.15,Jo=.9,Au=.15,gc=.7,g1=yt(0,-.1,.29),Kp=.13,x1=.32,Lu=2.6,Jp=[-.77,-1.43,-.17,-1.65],v1=[-1.93,.8,-.47,0],Tu=yt(0,-1,0),vc=1.45,Qs=n=>Zt[n?Vr:kr].clone().sub(Zt[n?Zn:On]),is=(n,t)=>Qs(n).applyQuaternion(t.qf).multiplyScalar(t.f??1).add(t.el);function Qp(n,t){n.aimBlend<=0&&(n.aimOn!==n.aimKind&&(n.strPhase=-1,n.loose=9,n.bowOut=0,n.push=0),n.aimOn=n.aimKind),n.aimBlend=ke(n.aimBlend,n.aimKind>0&&n.aimKind===n.aimOn?1:0,t*(n.aimKind===2||n.aimKind===4?8:6));let e=n.aimKind===1?n.aimDraw:0;e<n.drawWas-.1&&(n.loose=0),n.drawWas=e,n.loose+=t,n.pull=Nt(Au,1,e),n.nocked=e>=Au,n.push=e>0?ke(n.push,n.pull,t*6):n.loose<.18?n.push:ke(n.push,0,t*4)}var jp=n=>n.aimOn===1?m1:n.aimOn===2?n.spanT<0?Jo:St(Jo,nm(n.spanT,0,0).RootY,im(n)):0,Nu=n=>{let t=n.aimTwist*Nt(0,1,n.aimBlend);return[yt(-ai(t),0,li(t)),yt(li(t),0,ai(t))]};function Eu(n,t,e,i){if(i>=1)return e;let s=is(n,t).lerp(is(n,e),i),r=t.qf.clone().normalize().slerp(e.qf,i),o=St(t.f??1,e.f??1,i);return{sh:t.sh.clone().lerp(e.sh,i),el:s.addScaledVector(Qs(n).applyQuaternion(r),-o),qa:t.qa.clone().normalize().slerp(e.qa,i),qf:r,f:o}}function Ks(n,t,e,i,s){let r=t?Zn:On,o=Qs(t),a=o.length();o.divideScalar(a);let c=Zt[r].clone().sub(Zt[gn]).applyMatrix4(n.g[gn]);s&&c.add(s);let l=e.clone().sub(c),h=Ai(l.length(),.01),f=l.divideScalar(h),u=h/.985,d=_e(u/(2*a),1,vc),m=a*d,v=Ai(m,u-m),p=Ai(h,v-m+.01),g=Iu(_e((v*v+p*p-m*m)/(2*v*p),-1,1)),_=i.clone().addScaledVector(f,-i.dot(f));_.lengthSq()>1e-8?_.normalize():_.copy(Tu);let w=f.clone().multiplyScalar(li(g)).addScaledVector(_,ai(g)),b=f.clone().multiplyScalar(p).addScaledVector(w,-v).normalize(),A=bi(o,w.clone().normalize()),M=A.clone().multiply(bi(o,b.applyQuaternion(A.clone().invert()).normalize()));return{sh:c,el:c.clone().addScaledVector(w,v),qa:A,qf:M,f:d}}function tm(n,t){if(n.aimBlend<=.001||![1,2,4].includes(n.aimOn))return;n.torso();let e=Nt(0,1,n.aimBlend),[i,s]=n.aimOn===1?y1(n,t):n.aimOn===2?S1(n,t):M1(n);n.aimOn===2?[i,s]=A1(n,i,s):n.spanW=0,[i,s].forEach((r,o)=>n.setArm(o,Eu(o,n.armAt[o],r,e)))}var _1=n=>n.cheekPts??=n.headPts().map(t=>[t[0]-Zt[In].x,t[1]-Zt[In].y,t[2]-Zt[In].z]).filter(([t,e,i])=>t>.03&&e>-.25&&e<.45&&!(t>.08&&e<.02&&i>.19));function y1(n,t){let[e,i]=Nu(n),s=(_,w,b)=>i.clone().multiplyScalar(_).addScaledVector(un,w).addScaledVector(e,b),[r,o]=n.bowSpan,a=n.bowRest,c=.41,l=-.04+o-.185*(1-n.push),h=gc-.045*(1-n.push),f=.18,u=yt();for(let _ of _1(n)){u.set(..._).applyMatrix4(n.g[In]);let w=u.dot(i),b=u.y-gc-a[1],A=u.dot(e),M=(A+.04)/(l+.04);w<f-.06||$s(b)>c||($s(b)<.035&&A>-.1&&M<1&&(f=Ai(f,w+.012+a[0]*Ai(0,M))),$s(A-St(-.04,l-.28,$s(b)/c))<.04&&(f=Ai(f,w+.012)))}let d=(_,w,b)=>n.outward(s(_,w,b),.012).lengthSq()>0,m=_=>{let b=gc+a[1];for(let A=0;A<=6;A++){let M=A/6;if(d(_,b-.41*M,St(-.04,l-.28,M)))return!0}for(let A=0;A<=3;A++)if(d(_-a[0]*A/3,b,St(-.04-.04,l,A/3)))return!0;return!1};for(;f<.5&&m(f);)f+=.01;n.bowOut=n.bowOut<=0?f:ke(n.bowOut,f,t*.3);let v=n.bowOut,p=n.aimDraw>0&&n.aimKind===1?1:n.loose<.18?2:0;p!==n.strPhase&&(n.strFrom=n.strPhase<0?yt(v,h,l-r):n.strHand.clone(),n.strPhase=p);let g=n.strFrom.clone();return n.strHand=p===1?g.lerp(yt(v,h,l-St(r,o,n.pull)),Nt(0,1,n.aimDraw/Au)):p===2?g.lerp(yt(v+.035,gc+.015,-.13),Nt(0,1,n.loose/.05)):g.lerp(yt(v,h,l-r),Nt(0,1,(n.loose-.18)/.25)),[Ks(n,0,s(v,h,l),s(.6,-1,0),s(.01,0,.015)),Ks(n,1,s(n.strHand.x,n.strHand.y,n.strHand.z),s(1.1,.35,-1),i.clone().multiplyScalar(.02))]}function M1(n){let[t,e]=Nu(n),i=g1.clone().applyMatrix4(n.g[In]),s=t.clone().multiplyScalar(.02);return[Ks(n,0,i.clone().addScaledVector(t,x1),e.clone().multiplyScalar(-.8).add(Tu),s),Ks(n,1,i.clone().addScaledVector(t,Kp),e.clone().multiplyScalar(.8).add(Tu),s)]}function S1(n,t){let[e]=Nu(n),i=n.gq[gn],s=(c,l)=>{let h=Qs(c),f=Zt[c?Zn:On].clone().sub(Zt[gn]).applyMatrix4(n.g[gn]),u=i.clone().multiply(An(l[0],l[1],l[2])),d=h.clone().applyQuaternion(u).add(f);return{sh:f,el:d,hand:h.applyQuaternion(u.multiply(An(l[3]))).add(d)}},r=.1;if(n.gunSpan){let c=s(1,Jp).hand,l=n.gunSpan[0],h=f=>{for(let u=0;u<6;u++){let d=c.clone().addScaledVector(e,f+l*(u<3?1:.75));if(d.y+=.055-u%3*.05,d.dot(e)<.02&&n.outward(d,-.04).lengthSq()===0)return!0}return!1};for(;r<.22&&h(r);)r+=.01}n.gunFwd=n.gunFwd<=0?r:ke(n.gunFwd,r,t*.3);let o=yt();n.eye&&o.copy(n.eye).multiplyScalar(.1*Nt(-.45,0,n.eye.dot(e)));let a=(c,l)=>{let{sh:h,el:f,hand:u}=s(c,l),d=f.clone().addScaledVector(h.clone().add(u),-.5);return d.y-=.02,Ks(n,c,u.addScaledVector(e,n.gunFwd).add(o),d,c?e.clone().multiplyScalar(.045).sub(yt(h.x,0,h.z).multiplyScalar(.2)):e.clone().multiplyScalar(.03))};return[a(0,v1),a(1,Jp)]}var $p=.4615,em=.24,Js={Bow:[.18,.575,.33],Pitch:0,Spin:0,Lean:0,Chest:0,Neck:0,Head:0,HeadY:0,Drop:0,HipF:0,RootY:Jo,FootL:[-.068,.045,.086],FootR:[.068,.045,-.086],YawL:Jo,YawR:Jo,PitchR:0,HandL:[-.03,-.04,.17],HandR:[0,-.04,-.07],Free:[.27,.36,.05],FreeW:0,PoleL:[-.6,-1,.3],PoleR:[.5,-1,-.4],Sh:.03},b1=(n,t,e)=>{let i={};for(let s in n)i[s]=Array.isArray(n[s])?n[s].map((r,o)=>St(r,t[s][o],e)):St(n[s],t[s],e);return i},w1=(n,t)=>{let i=St(.2844,.2517,n),s=St(.1796,.1241,n)-.0085;return St(.1711,-.004+(s- -.004)*Ai(0,(t-.017)/(i-.017)),n)};function xc(n,t,e,i){let s=n*n*(3-2*n),r=em+i*.5,o=(t+6*e*n)*tn,a=w1(n,.056);return{...Js,Bow:[.07,$p*li(o),r+$p*ai(o)],Pitch:90+o/tn,Spin:180,RootY:0,HeadY:-.18,Lean:St(.46,.08,s),Chest:St(.12,0,s),Neck:St(-.1,.1,s),Head:St(.05,.2,s),Drop:St(.082+.018*e,.075*e,s),HipF:St(-.02-.012*e,-.03*e,s)-i*.5,FootR:[.07,.066,r-.085],YawR:0,FootL:[-.125,.045,-.015],YawL:-.25,HandL:[.056,.027,a],HandR:[-.056,.027,a],PoleL:[-1,.1,-.6],PoleR:[1,.1,-.6],Sh:.02}}var Zo=[0,.42,.56,.7,.92,1.02,1.62,1.72,1.92,2.08,2.22,2.44,Lu];function nm(n,t,e,i){let s={...Js,HeadY:-.9},r=xc(0,21,t,e),o=xc(1,15,t,e),a={...xc(0,14,t,e),Lean:.1,Chest:0,Drop:0,Neck:.15,Head:.25,HipF:-e*.5,HandL:[.045,-.005,-.1],HandR:[-.045,-.005,-.1],FootR:[.1,.045,0]},c={...a,FootR:[.07,.115,.12],PitchR:-.15,Lean:.14},l={...a,FootR:r.FootR,Lean:.18,Drop:.02},h={...Js,Bow:[.15,.5,.45+e*.6],Pitch:50,Spin:90,RootY:.45,HeadY:-.2,Lean:.08,FootR:[.1,.045,.03],FootL:[-.12,.045,-.01],YawR:.3,YawL:0,HandL:[-.02,-.035,.1],HandR:[0,-.035,-.09]},f={...Js,HeadY:-.8},u={...f,Free:[.315,.37,-.07],FreeW:1,PoleR:[1,-.3,-.6]},d={...f,HeadY:-.95,Free:[Js.Bow[0]+.005,Js.Bow[1]+.045,Js.Bow[2]+.12],FreeW:1,PoleR:[1,-.2,-.6]},m=[s,a,c,l,r,r,o,o,h,f,u,d,s],v=0;for(;v<Zo.length-2&&n>Zo[v+1];)v++;let p=_e((n-Zo[v])/(Zo[v+1]-Zo[v]),0,1),g=p*p*(3-2*p);return i&&(i.spanPull=v<5?0:v===5?g:1,i.spanHooked=n>=1.6,i.spanBolt=n<2.22?0:n<2.44?1:2),v===5?xc(g,21-6*g,t,e):b1(m[v],m[v+1],g)}var im=n=>n.spanT<0?0:Nt(0,1,Pu(n.spanT,Lu-n.spanT)/.15);function A1(n,t,e){let i=n.spanW=im(n);if(i<=0)return[t,e];let s=n.outer,r=_e((s.R(.4,0)-.29)/.05,0,1.2),o=0;for(let b=.16;b<.31;b+=.03)for(let A=-.8;A<=.81;A+=.2){let M=s.R(b,A);$s(M*ai(A)-.07)<.3&&(o=Ai(o,M*li(A)+.03-em-b*.25))}let a=nm(n.spanT,r,o,n),c=An(0,-n.aimTwist*Nt(0,1,n.aimBlend)),l=b=>yt(...b).applyQuaternion(c),h=a.Pitch*tn,f=yt(0,-ai(h),li(h)),u=yt(0,li(h),ai(h)),d=xe().makeRotationFromQuaternion(c).multiply(Jn(u.clone().cross(f),u,f)).multiply(xe().makeRotationZ(a.Spin*tn)).setPosition(l(a.Bow)),m=a.RootY,v=(b,A)=>n.q[b].slerp(A,i);n.hip.lerp(yt(0,-a.Drop,a.HipF).add(Zt[ri]),i),v(ri,mn()),v(Ys,An(a.Lean)),v(gn,An(a.Chest)),v(Zs,An(a.Neck,a.HeadY*.4)),v(In,An(a.Head,a.HeadY*.6)),n.fk();let p=(b,A,M,x)=>{let S=Zt[b+1].clone().sub(Zt[b]),P=Zt[b+2].clone().sub(Zt[b+1]),R=S.length(),D=P.length(),I=Zt[b].clone().sub(Zt[ri]).applyMatrix4(n.g[ri]),L=A.sub(I),N=Ai(L.length(),.01),F=_e(N,$s(R-D)+.01,(R+D)*.999),z=L.divideScalar(N),B=Iu(_e((R*R+F*F-D*D)/(2*R*F),-1,1)),$=yt(ai(M),.15,li(M)),G=$.addScaledVector(z,-$.dot(z)).normalize(),K=z.clone().multiplyScalar(li(B)).addScaledVector(G,ai(B)),st=z.multiplyScalar(F).addScaledVector(K,-R).normalize(),ht=bi(S.normalize(),K.normalize()),Pt=bi(P.normalize(),st);v(b,ht),v(b+1,ht.clone().invert().multiply(Pt).normalize()),v(b+2,Pt.clone().invert().multiply(An(x,M)).normalize())};p(Gr,l(a.FootL),a.YawL-m,0),p(Hr,l(a.FootR),a.YawR-m,a.PitchR),n.fk();let g=yt(...a.HandL).applyMatrix4(d),_=yt(...a.HandR).applyMatrix4(d).lerp(l(a.Free),a.FreeW),w=l([0,0,a.Sh]);return n.spanBow=n.root.clone().multiply(d),[Eu(0,t,Ks(n,0,g,l(a.PoleL),w),i),Eu(1,e,Ks(n,1,_,l(a.PoleR),w),i)]}var Ts=(n,t)=>n.m[t]??=As(n.marks[t]),wi=.68,Ru=(n,t)=>{let e=un.clone().cross(t).normalize();return e.addScaledVector(n,-e.dot(n)).normalize(),Jn(e,n.clone().cross(e),n)};function T1(n,t){let e=mc(n),i=ze(Ts(n,"grip")).x*e.scale,s=Ai(0,t-.03),r=.32;for(let o=0;o<e.n;o++){let a=e.U(o),c=e.lo[o]+i;if(a<=0)continue;let l=Math.hypot(a,c);l>t-.03&&(r=Ai(r,Iu(s/l)-Math.atan2(c,a)))}return Pu(r,1.45)}var Cu=(n,t,e,i)=>n.place==="bow"?(s=>un.clone().multiplyScalar(li(s)).addScaledVector(t,ai(s)))(T1(n,i)):n.place==="pistol"?t.clone().multiplyScalar(.5).addScaledVector(un,-.85).normalize():e.clone(),sm=n=>{let t=ze(Ts(n,n.place==="blow"?"mouth":"grip"));return n.place==="blow"&&(t.z+=Kp),t};function rm(n,t,e,i,s,r){let o=Cu(n,t,s,r),a=sm(n);if(n.place==="bow"){let l=t.clone().addScaledVector(o,-t.dot(o)).normalize();return Jn(l,o.clone().cross(l),o,e.clone().addScaledVector(l,-a.x*wi),wi)}let c=Ru(o,n.place==="xbow"?t.clone().cross(un).normalize():t);return c.setPosition(i.clone().sub(a.applyMatrix4(c)))}function om(n,t,e,i,s){let r=i.clone().cross(un).normalize(),o=()=>Nt(0,1,n.aimBlend);if(n.live=null,t.place==="bow"){let d=Ts(t,"nock"),m=Ts(t,"nock_drawn"),v=ze(Ts(t,"grip")).x,p=ze(d),g=ze(m);n.aimKind=e.aiming?1:0,n.aimDraw=e.draw,n.bowSpan=[(v-p.x)*wi,(v-g.x)*wi],n.bowRest=[-ze(Ts(t,"rest")).y*wi,p.z*wi];let _=o(),w=Cu(t,i,null,n.wrist(0).y).lerp(un,_).normalize(),b=i.clone().addScaledVector(w,-i.dot(w)).normalize();n.held.copy(Jn(b,w.clone().cross(b),w,n.wrist(0).addScaledVector(b,-v*wi),wi)),e.aiming&&n.nocked&&(n.live={shape:{Bow:n.pull,BowString:n.pull},at:{ArrowOne0:wu(d,m,n.pull).multiply(xe().makeScale(1/wi,1/wi,1/wi)).multiply(Ts(t,"arrow").clone().invert())}});return}if(t.place==="sling"){n.aimKind=e.aiming?3:0,n.aimDraw=e.draw,e.aiming&&(n.aimSpin+=s*(8+10*e.draw));let d=un.clone().multiplyScalar(li(1)).addScaledVector(r,ai(1)).normalize(),m=d.cross(i).normalize(),v=e.aiming?i.clone().multiplyScalar(li(n.aimSpin)).addScaledVector(m,ai(n.aimSpin)).normalize():yt(0,-1,0),p=$s(v.y)>.9?r:un.clone().cross(v).normalize();n.held.copy(Jn(p,v.clone().cross(p),v,n.wrist(1),1.4));return}let a=t.place==="blow",c=e.load??-1,l=sm(t);n.aimKind=e.aiming||c>=0&&!a?a?4:2:0,n.aimDraw=1,n.spanT=t.place==="xbow"&&c>=0?c*Lu:-1,t.place!=="pistol"&&(n.gunSpan=[t.bb[2]-l.z,t.bb[5]-l.z]);let h=o(),f=Ru(i,i);h<1&&(f=xe().makeRotationFromQuaternion($n(Ru(Cu(t,i,n.haft()),t.place==="xbow"?r:i)).slerp($n(f),h)));let u=f.clone().setPosition(n.wrist(1).sub(l.applyMatrix4(f)));n.spanT>=0&&n.spanW>0&&(u=wu(u,n.spanBow,n.spanW)),n.held.copy(u),E1(n,t,e)}function E1(n,t,e){let i=e.pull||0,s=e.load??-1;if(s<0&&i<=0){n.live=t.place==="xbow"&&e.loaded?{shape:{XbowProd:1,XbowString:1},show:{Bolt_haft:1,Bolt_head:1}}:t.place==="pistol"&&e.loaded?{turn:{Pistol_cock:-52}}:null;return}if(t.place==="xbow"){let r=s>=0,o=r?n.spanPull:e.loaded?1:0,a=r?n.spanBolt:e.loaded?2:0,c={Bolt_haft:a>0,Bolt_head:a>0},l=n.live={shape:{XbowProd:o,XbowString:o},turn:{XbowNut:(r?n.spanHooked:e.loaded)?0:75,XbowTrigger:13*i},show:c};if(a===1){let h=xe().setPosition(n.wrist(1).applyMatrix4(n.held.clone().invert()));l.at={Bolt_haft:h,Bolt_head:h}}return}if(t.place==="gun"){let r=-40*Nt(.25,1,i),o=s>=0?Nt(.02,.08,s)*(1-Nt(.88,.95,s)):Nt(0,.35,i),a=ze(t.rest.Matchlock_cock),c=ze(Ts(t,"cordtop")),l=c.clone().sub(a);n.live={turn:{Matchlock_trigger:8*Nt(0,.6,i),Matchlock_cock:r,Matchlock_match:r},spin:{Matchlock_pancover:80*o},slide:{Matchlock_cord:a.add(l.clone().applyMatrix4(oi(r*tn))).sub(c)}};return}t.place==="pistol"&&(n.live={turn:{Pistol_trigger:18*Nt(0,.6,i),Pistol_wheels:s>=0?270*Nt(.15,.8,s):270*(1-Nt(.4,1,i)),Pistol_cock:-52*(s>=0?Nt(.88,.98,s):e.loaded?1:Nt(0,1,i))},slide:{Pistol_pancover:yt(0,0,.018*(s>=0?1-Nt(.82,.88,s):Nt(.4,1,i)))}})}function Du(n,t,e){let i=n;if(!i)return e;if(i.at?.[t])return i.at[t];let s=e.clone();return i.turn?.[t]&&s.multiply(oi(i.turn[t]*tn)),i.spin?.[t]&&s.multiply(Yo(i.spin[t]*tn)),i.slide?.[t]&&s.setPosition(ze(s).add(i.slide[t])),s}function _c(n,t){if(!n.load){let i=t%(1.75+n.draw);return{draw:i<.6?0:i<.95+n.draw?Pu(1,(i-.6)/n.draw):0,aiming:!0}}let e=t%(1+n.reload);return e<.6?{draw:1,aiming:!0,loaded:!0,pull:_e((e-.48)/.12,0,1)}:e<1?{draw:1,aiming:!0,pull:_e(1-(e-.6)/.25,0,1)}:{draw:1,aiming:!0,load:(e-1)/n.reload}}var Uu=n=>n.load?1+n.reload:1.75+n.draw;var{sin:qr,cos:Yr,max:Ze,min:ci,abs:Wr,exp:R1,floor:jo,atan2:C1}=Math,en=Math.fround,Ti=0,bc=1,Kn=.4,zu=n=>n===Ti?.4:.8,Mc=.006,P1=.37,I1=.06,Ko=.05,L1=.9,Qo=.55,Fu=en(.03),N1=.17,dm=.8,D1=.22,U1=.95,F1=.66,O1=1.35,B1=34*tn,am=56*tn,z1=10*tn,k1=.63,pm=.05,ku=.28,V1=n=>n.place==="xbow"||n.place==="gun"||n.place==="blow",Sc=class{constructor(t){this.it=t,this.slot=t.hang.slot,this.sh=mc(t),this.span=t.heft,this.long=V1(t),this.drop=0;let e=St(.8,.5,Nt(.3,.6,this.sh.end-this.sh.toU(this.sh.cross)));this.n=yt(-Yr(e),0,qr(e)),this.at=xe(),this.turn=xe(),this.droop=0,this.foot=null,this.placed=!1}};function lm(n,t,e,i,s){let r=[];for(let o=en(t);o<=e;o=en(o+en(.0125)))for(let a=en(i);a<=s;a=en(a+en(.055))){let c=n.full.R(o,a);r.push([qr(a)*c,o,Yr(a)*c])}return r}function G1(n,t){let e=t.it.id+(n.shieldInHand?"\u4E3E":""),i=n.fits.get(e);if(i){t.off=i.off,t.back=i.back,t.foot=i.foot;return}if(t.slot===Ti){let s=[...lm(n,.1,.74,-Ln-.3,.5),...n.legPts()];t.off=[0,1,2,3].map(r=>H1(t,s,r*20*tn))}else{let s=lm(n,.1,.74,Ln-1.8,Ln+1.8),r=new Float32Array(40);for(let c of n.headPts()){let l=Math.trunc((c[1]-.6)/.025);l>=0&&l<40&&c[2]<.12&&(r[l]=Ze(r[l],Math.hypot(c[0],c[2])))}r.forEach((c,l)=>{if(c>0)for(let h=en(Ln-1.5);h<=Ln+1.5;h=en(h+en(.08)))s.push([qr(h)*(c+.01),.6125+l*.025,Yr(h)*(c+.01)])});for(let c of n.backPts())s.push(c);let[o,a]=W1(t);t.foot=a,t.back=X1(t,s,o)}n.fits.set(e,{off:t.off,back:t.back,foot:t.foot})}var mm=(n,t,e)=>{let i=n.clone().cross(t).normalize(),s=i.clone().multiplyScalar(Yr(e)).addScaledVector(n.clone().cross(i),qr(e));return Jn(n.clone().cross(s),n,s)},gm=n=>yt(0,P1,0).addScaledVector(n.n.clone().cross(un).normalize(),-I1);function H1(n,t,e){let i=n.sh,s=mm(n.n,un,e).elements,r=gm(n),o=i.toU(i.cross),a=0;for(let c of t){let l=c[0]-r.x,h=c[1]-r.y,f=c[2]-r.z,u=jo((l*s[8]+h*s[9]+f*s[10]+o-i.u0)/qs);if(u<0||u>=i.n)continue;let d=l*s[0]+h*s[1]+f*s[2];d<i.lo[u]-.01||d>i.hi[u]+.01||(a=Ze(a,l*s[4]+h*s[5]+f*s[6]+i.in[u]))}return a+Mc}function W1(n){let t=n.sh,e=t.end-t.top,i=Math.asin(ci(1,O1/e)),s=Math.acos(_e(t.up?(U1-Fu)/e:(F1-Fu)/(e-(n.span[3]-n.span[0])),0,1)),r=en(t.lean*tn),o=r,a=Ze(Fu,n.drop+Ko);r<=0&&(r=en(_e(ci(s,i),B1,am)),o=ci(r+z1,am));for(let c=r;c<=o;c=en(c+en(.02)))if(cm(n,c,a))return[c,a];for(let c=Ze(ku,a);a<c;a=en(a+en(.02)))if(cm(n,r,a))return[r,a];return[r,a]}function cm(n,t,e){let[i,,s,r]=vm(n,t,e),o=n.sh,a=Zt[hc].clone().sub(yt(xm(t),Qo,0)),c=a.dot(s)+r,l=a.dot(i);for(let h=0;h<o.n;h++)if(Math.hypot(Ze(0,o.lo[h]-l,l-o.hi[h]),Ze(0,Wr(o.U(h)-c)-qs*.5))<N1)return!1;return!0}var xm=n=>_e(D1-(dm-Qo)*Math.tan(n),0,.1);function vm(n,t,e){let i=n.sh,s=qr(t),r=Yr(t),o=Ze(L1,e+(i.end-i.top)*r);return i.up&&n.it.wield&&(o=Ze(o,k1+(i.toU(i.gripZ+n.span[3]-pm)-i.top)*r)),[yt(-r,s,0),yt(0,0,-1),yt(-s,-r,0),i.top+(o-Qo)/r]}function X1(n,t,e){let i=n.sh,[s,r,o,a]=vm(n,e,n.foot),c=xm(e),l=new Float32Array(i.n).fill(-9);for(let v of t){let p=v[0]-c,g=v[1]-Qo,_=v[2],w=jo((p*o.x+g*o.y+a-i.u0)/qs);if(w<0||w>=i.n)continue;let b=p*s.x+g*s.y;b<i.lo[w]-.01||b>i.hi[w]+.01||(l[w]=Ze(l[w],-_+i.in[w]))}let h=9,f=0;for(let v=en(-.4);v<=en(.4);v=en(v+en(.02))){let p=-9;for(let g=0;g<i.n;g++)l[g]>-8&&(p=Ze(p,l[g]-v*(i.U(g)-a)));p+Wr(v)*.03<h&&(h=p+Wr(v)*.03,f=v)}h-=Wr(f)*.03;let u=o.clone().addScaledVector(r,f).normalize(),d=r.clone().addScaledVector(o,-f).normalize(),m=yt(c,Qo,0).addScaledVector(r,h+Mc*2).sub(Zt[gn]).addScaledVector(u,-a);return Jn(s,d,u,m).multiply(i.m)}function _m(n,t){if(!(!n.hung[0]&&!n.hung[1])){j1(n);for(let e of n.hung)e&&(!e.off&&!e.back&&G1(n,e),e.slot===Ti?q1(n,e,t):Y1(n,e))}}var hm=(n,t)=>{let e=_e(t/tn/20,0,2.999),i=jo(e);return St(n.off[i],n.off[i+1],e-i)};function q1(n,t,e){let i=t.sh,s=i.toU(i.cross),r=n.g[ri],o=t.n.clone().applyQuaternion(n.gq[ri]),a=i.lean*tn,c=gm(t).sub(Zt[ri]).applyMatrix4(r),l=c.y+o.y*hm(t,a),h=d=>{let m=qr(d),v=Yr(d),p=9;for(let g=0;g<i.n;g++)p=ci(p,l-(i.U(g)-s)*m-Ze(i.hi[g]*v,i.lo[g]*v));return p},f=-.45,u=a;if(h(u)>=Ko)f=u;else for(let d=0;d<9;d++){let m=(f+u)*.5;h(m)>=Ko?f=m:u=m}t.droop=t.placed?ci(ke(t.droop,a,e*3),f):f,t.placed=!0,t.turn=mm(o,un,t.droop).setPosition(c.addScaledVector(o,hm(t,t.droop))),t.at=t.turn.clone().multiply(xe().makeTranslation(0,0,-s)).multiply(i.m)}function Y1(n,t){t.at=n.g[gn].clone().multiply(t.back),t.turn=t.at.clone().multiply(t.sh.m.clone().invert());let e=hn(t.turn,2).normalize(),i=-e.y;if(i>.3){let s=yt(0,0,t.sh.end).applyMatrix4(t.turn).y-t.drop;if(s<Ko){let r=e.multiplyScalar(-(Ko-s)/i);for(let o of[t.at,t.turn])o.setPosition(ze(o).add(r))}}}function Vu(n,t,e){let i=n.hung[Ti];if(!i||n.hangW<=0)return yt();let s=i.sh,r=t.clone().applyMatrix4(i.turn.clone().invert());r.z+=s.toU(s.cross);let o=9,a=0;for(let h=0;h<s.n;h++){let f=s.lo[h]+Wr(s.U(h)-r.z);f<o&&(o=f,a=r.y>0?s.out[h]:s.in[h])}let c=r.x-o+e,l=n.hangW*(1-Nt(a+e*.4,a+e,Wr(r.y)));return c<=0||l<=0?yt():hn(i.turn,0).multiplyScalar(-c*l)}var Es=(n,t=.15,e=.85,i=0,s=1)=>({via:n.map(([r,o])=>[yt(...r),yt(...o)]),a:t,b:e,lift:i,pass:s}),um=[[.34,.66,.26],[.3,.9,.3]],Z1={sword:Es([[[.06,.56,.4],[-.9,-.25,-.15]],[[.24,.58,.34],[-.55,0,.85]]]),swordUp:Es([[[.06,.56,.4],[-.9,-.25,-.15]],[[.24,.58,.34],[-.55,0,.85]],um]),pistol:Es([[[-.02,.6,.4],[-.35,-.8,.2]],[[.2,.58,.38],[-.2,-.5,.85]]]),axe:Es([[[.02,.7,.42],[.25,.95,-.2]],[[.24,.56,.36],[.35,.6,.7]]],.3,.75,1.1),axeUp:Es([[[.02,.7,.42],[.25,.95,-.2]],um],.3,.75,1.1),blade:Es([[[.4,.9,-.1],[-.25,-.72,-.65]],[[.42,.84,.12],[.05,.05,-1]]]),bow:Es([[[.6,.84,-.14],[-.1,.95,0]],[[.64,.74,.14],[.1,.95,-.1]],[[.08,.6,.3],[.83,.5,.2]]],.2,.9,0,.6),pole:Es([[[.42,.86,-.16],[-.2,.97,0]],[[.48,.74,.03],[-.05,.98,-.15]]],0,.65,.25)},J1=(n,t)=>Z1[t.slot===Ti?t.sh.up?n.shLong?"axeUp":"axe":t.sh.side?"pistol":n.shLong?"swordUp":"sword":t.sh.up?t.it.place==="bow"?"bow":"pole":"blade"];function $1(n){let t=n.sh,e=t.gripZ;if(n.slot===Ti)t.up&&(e=t.cross+.09);else{let i=t.toZ(t.top+.06),s=t.toZ(t.end-.1),r=hn(n.at,2).y;e=_e((dm-ze(n.at).y)/(r<0?ci(r,-.2):Ze(r,.2)),ci(i,s),Ze(i,s)),n.it.wield&&(e=ci(e,n.span[3]+t.gripZ-pm))}return ym(n,e)}var ym=(n,t)=>{let e=n.sh;return yt(n.it.place==="bow"?-e.lo[_e(jo((e.toU(t)-e.u0)/qs),0,e.n-1)]/e.scale:0,0,t)},K1=n=>yt(n.place==="bow"?n.marks.grip[9]:0,0,n.hang.gripZ),Bu=(n,t)=>is(t,n.armAt[t]);function Gu(n){let t=xe().makeRotationFromQuaternion(n.armAt[1].qf).multiply(oi(-75*tn+n.wrist0)).multiply(n.poleTurn());return t.setPosition(Bu(n,1).addScaledVector(hn(t,1),n.slide))}function Q1(n,t){let e=Gu(n),i=hn(e,1),s=t.it;if(s.place){let r=Bu(n,0);return rm(s,qo,r,Bu(n,1),i,r.y)}return Jn(hn(e,0),hn(e,2).negate(),i,ze(e).addScaledVector(i,-s.hang.gripZ)).multiply(dc(s.roll))}function j1(n){let t=n.drawSlot>=0&&n.hung[n.drawSlot];if(!t)return;let e=n.drawU,i=e<Kn?Nt(0,1,e/Kn):1-Nt(0,1,(e-Kn)/(1-Kn)*1.2);if(i<=.001)return;let s=t.slot===Ti,r=s?.3*i:0,o=(s?-.9:.12)*i-r,a=s?.1*i:0,c=s?.12*i:0,l=(h,f,u,d)=>n.q[h].premultiply(An(f,u,d));s&&(l(ri,0,r,0),l(Gr,0,-r,0),l(Hr,0,-r,0)),l(Ys,a*.4,o*.4,c*.5),l(gn,a*.6,o*.6,c*.5),l(Zs,-a*.5,-(o+r)*.5,-c*.5),l(In,-a*.5,-(o+r)*.35,-c*.5),n.fk()}var $o=(n,t)=>Zt[t?Zn:On].clone().sub(Zt[gn]).applyMatrix4(n.g[gn]),Mm=.06,tM=12;function yc(n,t,e,i,s,r){if(r<=0)return e;let o=Qs(t),a=o.length();i=i.clone(),i.add(n.outward(i,.03).multiplyScalar(r));let c=$o(n,t),l=i.clone().sub(c),h=l.length();h>a*2&&c.addScaledVector(l,ci(h-a*2,Mm)/h),c=e.sh.clone().lerp(c,r);let f=c.clone().add(i);f.y=0;let[u]=n.elbowBy(c,i,s.clone().addScaledVector(f.normalize(),2),t?1:-1,n.sleeve[t],a,a),d=pc(e.el.clone().sub(is(t,e)),u.sub(i),Nt(0,.4,r)).add(i),m=(g,_)=>(g=g.clone().normalize(),bi(o.clone().applyQuaternion(g).normalize(),_.clone().normalize()).multiply(g).normalize()),v=m(e.qa,d.clone().sub(c)).multiply(m(e.qa,e.el.clone().sub(e.sh)).invert()).multiply(e.qf),p=i.clone().sub(d);return{sh:c,el:d,qa:e.qa,qf:m(v,p),f:Ze(p.length(),.02)/a}}function eM(n,t,e){let i=(h,f)=>(jo(C1(h,f)/uc*24)%24+24)%24,s=n.headTab??=(()=>{let h=new Float32Array(864);for(let f of n.headPts()){let u=Math.trunc((f[1]-.6)/.025);if(u>=0&&u<36){let d=u*24+i(f[0],f[2]);h[d]=Ze(h[d],Math.hypot(f[0],f[2]))}}return h})(),r=n.g[In],o=t.clone().applyMatrix4(r.clone().invert()).add(Zt[In]),a=Math.trunc((o.y-.6)/.025);if(a<0||a>=36)return yt();let c=s[a*24+i(o.x,o.z)],l=Math.hypot(o.x,o.z);return c<=0||l>=c+e?yt():yt(o.x,0,o.z).multiplyScalar((c+e-l)/Ze(l,.01)).applyQuaternion(n.gq[In])}function nM(n,t,e,i,s,r){if(s<=0)return n.asideQ=mn(),n.asideP=yt(),e;let o=t.sh,a=o.m.clone().invert(),c=R1(-tM*r),l=o.toU(i.z),h=Ze(.1,l-o.top,o.end-l),f=i.clone().applyMatrix4(e),u=(v,p)=>ze(p).sub(f).applyQuaternion(v).add(f),d=mn().slerp(n.asideQ,c),m=xe().makeRotationFromQuaternion(d).multiply(e.clone().setPosition(0,0,0)).setPosition(u(d,e).addScaledVector(n.asideP,c));for(let v=0;v<10;v++){let p=m.clone().multiply(a),g=.001,_=null,w=null;for(let P=0;P<o.n;P+=P+2<o.n?2:1)for(let R=0;R<6;R++){let D=yt(R<2?o.lo[P]:R<4?o.hi[P]:(o.lo[P]+o.hi[P])*.5,R%2?o.out[P]:-o.in[P],o.U(P)).applyMatrix4(p),I=D.y>.7?eM(n,D,Mc):n.outward(D,Mc,n.full),L=I.length();L>g&&(g=L,_=I,w=D)}if(!_)break;let b=i.clone().applyMatrix4(m),A=w.clone().sub(b),M=A.clone().cross(_).multiplyScalar(.5/Ze(A.lengthSq(),.0025)),x=M.length(),S=ci(x,1.5*g/h);if(S>1e-5){let P=mn().setFromAxisAngle(M.divideScalar(x),S),R=ze(m).sub(b).applyQuaternion(P).add(b);m=xe().makeRotationFromQuaternion(P).multiply(m.setPosition(0,0,0)).setPosition(R),_.sub(A.clone().applyQuaternion(P).sub(A))}m.setPosition(ze(m).add(_))}return n.asideQ=$n(m).multiply($n(e).invert()).normalize(),n.asideP=i.clone().applyMatrix4(m).sub(f),s>=1?m:xe().compose(ze(e).lerp(ze(m),s),$n(e).slerp($n(m),s),yt(o.scale,o.scale,o.scale))}function Sm(n,t){let e=n.drawSlot>=0?n.hung[n.drawSlot]:null,i=n.drawU;if(n.drawn&&n.drawn!==e&&(n.drawn=null),n.hangW=ke(n.hangW,e&&e.slot===Ti&&i>Kn*.8?0:1,t*7),!e){n.armShown=n.armAt[1];return}n.drawn||(n.drawn=e,n.moveFrom=n.armShown??n.armAt[1]),n.torso();let s=e.slot===Ti,r=e.it.place==="bow",o=$1(e),a=e.at,c=$o(n,1),l=(...j)=>vt=>{let Xt=j.map(Rt=>Rt.clone());for(;Xt.length>1;)Xt=Xt.slice(1).map((Rt,ee)=>Xt[ee].clone().lerp(Rt,vt));return Xt[0]},h=j=>s?yt(.7,-.5,.35):yt(.8,St(.4,-.6,j),.45),f=j=>{j>.001&&n.setArm(0,yc(n,0,n.armAt[0],is(0,n.armAt[0]).lerp($o(n,0).add(yt(-.16,-.15,-.13)),j),yt(-.3,-.4,-1),j))};if(i<=Kn){let j=Nt(0,1,i/Kn),vt=n.stowing?n.armAt[1]:n.moveFrom;n.setArm(1,yc(n,1,vt,l(is(1,vt),s?yt(.2,.5,.46):c.add(yt(.3,.12,.06)),o.clone().applyMatrix4(a))(j),h(0),j)),s&&f(Nt(.5,1,j));return}let u=J1(n,e),d=_e((i-Kn)/(1-Kn),0,1),m=Nt(0,1,d/u.pass),v=u.pass<1?Nt(0,1,(d-u.pass)/(1-u.pass)):0,p=Q1(n,e),g=K1(e.it),_=e.sh.scale,w=r?ym(e,g.z+.12/_):g,b=$n(a),A=$n(p),M=o.clone().applyMatrix4(a),x=(j,vt)=>bi(qo.clone().applyQuaternion(j).normalize(),vt.clone().normalize()).multiply(j).normalize(),S=j=>{let vt=yt(j?.3:-.3,.5,.3);return vt.add(n.outward(vt,.1))},P=j=>Qs(j).length()*2.2+Mm,R=(j,vt,Xt)=>{let Rt=j.clone().sub(vt);return Rt.length()>Xt?Rt.setLength(Xt).add(vt):j.clone()},D=(j,vt)=>R(vt,$o(n,j),P(j)),I=(j,vt,Xt,Rt,ee)=>{let ue=$o(n,j),Qt=P(j);return R(vt,ue,St(St(Ze(Qt,Xt.distanceTo(ue)),Qt,Nt(0,.3,ee)),Ze(Qt,Rt.distanceTo(ue)),Nt(.7,1,ee)))},L=[M],N=[b.clone()],F=null;if(u.lift>0&&(L.push(M.clone().addScaledVector(hn(e.turn,2).normalize(),-u.lift*(e.sh.end-e.sh.toU(o.z)))),N.push(b.clone())),u.via.forEach(([j,vt],Xt)=>{L.push(j.clone().add(n.outward(j,.1))),N.push(x(r||Xt<u.via.length-1?b:A,vt))}),r){let j=N.at(-1),vt=g.clone().sub(w).multiplyScalar(_).applyQuaternion(j);F=D(0,D(1,L.at(-1)).add(vt)),L[L.length-1]=F.clone().sub(vt),v>0&&(L=[F.clone(),S(0),g.clone().applyMatrix4(p)],N=[j,j.clone().slerp(A,.5),A.clone()])}else L.push(g.clone().applyMatrix4(p)),N.push(A.clone());let z=L[0],B=L.at(-1),$=v>0?v:m;for(let j=L.length-1;j>0;j--)for(let vt=0;vt<j;vt++)L[vt]=L[vt].clone().lerp(L[vt+1],$),N[vt]=N[vt].clone().slerp(N[vt+1],$).normalize();let G=o.clone().lerp(w,Nt(u.a,u.b,m)),K=v>0?g:G,st=xe().compose(yt(),N[0],yt(_,_,_)),ht=nM(n,e,st.clone().setPosition(I(v>0?0:1,L[0],z,B,$).sub(K.clone().applyMatrix4(st))),K,Nt(0,.15,m)*(1-Nt(.92,1,r?v:m)),t);e.at=ht;let Pt=r?Nt(0,.85,v):Nt(.7,1,m),Z=is(1,n.armAt[1]),ot=is(0,n.armAt[0]),ut=G.applyMatrix4(ht),It=g.clone().applyMatrix4(ht);if(n.setArm(1,yc(n,1,n.armAt[1],(r?l(ut,S(1),Z):l(ut,Z))(Pt),h(m),1-Pt)),r){let j=Nt(.3,1,m),vt=Nt(.8,1,v),Xt=v>0?It.lerp(ot,vt):l(ot,S(0),F.clone().lerp(It,Nt(.6,1,m)))(j);n.setArm(0,yc(n,0,n.armAt[0],Xt,yt(-.6,-.8,-.2),j*(1-vt)))}s&&f(1-Nt(.55,1,m))}var iM=9.8,sM=2.2,fm=.065,Ou=5,rM=45,Xr=class{constructor(t){if(this.lash=t[0].name.endsWith("_lash"),this.fresh=!0,this.pin=ze(t[0].at),this.lash)this.len=Array(Ou).fill(t[0].end/Ou);else{let e=[];this.bits=t.map(s=>{let r=ze(s.at);return(!e.length||e.at(-1).distanceTo(r)>.004)&&e.push(r),{name:s.name,seg:e.length-1,rest:s.at.clone().setPosition(0,0,0)}});let i=Ze(...t.filter(s=>ze(s.at).distanceTo(e.at(-1))<.004).map(s=>s.end))*.62;this.len=e.map((s,r)=>r+1<e.length?s.distanceTo(e[r+1]):i)}this.drop=this.len.reduce((e,i)=>e+i,0)+(this.lash?0:this.len.at(-1)*.38/.62),this.p=Array.from({length:this.len.length+1},()=>yt()),this.was=this.p.map(()=>yt()),this.seg=this.len.map(()=>mn())}step(t,e){let i=$n(e),s=qo.clone().applyQuaternion(i),r=yt(1,0,0).applyQuaternion(i),o=this.pin.clone().applyMatrix4(e),a=this.p,c=this.was,l=this.len,h=v=>{a[0].copy(v);for(let A=0;A<l.length;A++){let M=a[A+1].clone().sub(a[A]),x=M.length();x<1e-6&&(M.set(0,-1,0),x=1),M.multiplyScalar(1-l[A]/x),A===0?a[1].sub(M):(a[A].addScaledVector(M,.35),a[A+1].addScaledVector(M,-.65))}if(this.lash)return;let p=a.at(-1),g=p.clone().sub(v),_=g.dot(s);if(_>0)return;let w=g.addScaledVector(s,-_),b=w.length();b<fm&&p.addScaledVector(b>1e-4?w.divideScalar(b):r,fm-b)};if(this.fresh||o.distanceTo(a[0])>1.2){a[0].copy(o),l.forEach((v,p)=>a[p+1].copy(a[p]).addScaledVector(un,-v)),a.forEach((v,p)=>c[p].copy(v)),this.fresh=!1;for(let v of this.seg)v.copy(i);for(let v=0;v<8;v++)h(o)}let f=ci(t,.1),u=a[0].clone(),d=f;for(;f>1e-5;){let v=ci(f,.011111111111111112);f-=v;let p=Math.exp(-sM*v);for(let _=1;_<a.length;_++){let w=a[_].clone().sub(c[_]).multiplyScalar(p);c[_].copy(a[_]),a[_].add(w),a[_].y-=iM*v*v}this.lash&&a[1].addScaledVector(a[0].clone().addScaledVector(s,l[0]).sub(a[1]),rM*v*v);let g=u.clone().lerp(o,1-f/d);for(let _=0;_<10;_++)h(g)}let m=this.seg[0];for(let v=0;v<this.seg.length;v++){let p=qo.clone().applyQuaternion(m),g=a[v+1].clone().sub(a[v]).normalize();m=p.dot(g)>.99999?m.clone():bi(p,g).multiply(m).normalize(),this.seg[v]=m}this.hb=i}places(){let t={};if(this.lash)return this.p.map((e,i)=>xe().makeRotationFromQuaternion(i===0?this.hb:i===Ou?this.seg.at(-1):this.seg[i-1].clone().slerp(this.seg[i],.5)).setPosition(e));for(let e of this.bits)t[e.name]=xe().makeRotationFromQuaternion(this.seg[e.seg]).multiply(e.rest).setPosition(this.p[e.seg]);return t}};var oM=Zt.map((n,t)=>fc[t]<0?n.clone():n.clone().sub(Zt[fc[t]])),{sin:zi,cos:js,max:Te,min:ss,abs:Zr,sqrt:ta,asin:wc,sign:aM,exp:Hu}=Math,bm=n=>(n=(n+Ln)%uc,n<0?n+Ln:n-Ln),wm=oi(113*tn),lM=-.45,cM=.45,hM=-.1,uM=-1.9,fM=.25,dM=.62,Pm=.02,Wu=.052,Am=.3,Im=.1,Lm=.22,Xu=.25,Tm=.46,Em=.17,pM=1.16,mM=.24,gM=.52,xM=.14,vM=.1,_M=.14,yM=.05,MM=.47,SM=.08,bM=.7,wM=1.3,AM=.61,TM=.98;function EM(n,t,e){let i=ss(mM,-t);if(!n)return[i,Nt(.5,1,e)];let s=n[1]-n[0],r=n[2]-n[0],o=n[3]-n[0],a=0,c=i;for(let l=0;l<3;l++){let h=St(AM,TM,a),f=xM/js(h);c=Te(i,ss(r-f-vM,gM,(MM-SM)/zi(h),(s-f)*.5,o>s*.5?o-f-_M:o-yM)),a=Nt(bM,wM,s-c-f)}return[c,a]}var Ac=n=>n===1?1.65:n===2?1:n===3?1.05:0,Rm=(n,t)=>n===2?St(2.26,2.88,t):St(2.15,1.98,t),Cm=(n,t)=>n===t||n&&t&&n[0]===t[0]&&n[1]===t[1],Tc=[-.5,1.1,-.4,-.7],Ec=[],Jr=class{constructor({seed:t=0,nerve:e=0,elder:i=!1,...s}={}){Object.assign(this,{seed:t,nerve:e,elder:i}),this.shield=xe(),this.q=Zt.map(()=>mn()),this.hip=Zt[0].clone(),this.g=Zt.map(r=>xe().makeTranslation(r.x,r.y,r.z)),this.gq=Zt.map(()=>mn()),this.gp=Zt.map(r=>r.clone()),this.root=xe(),this.hand=xe(),this.handL=xe(),this.held=xe(),this.item=null,this.hung=[null,null],this.armAt=[On,Zn].map(r=>({sh:Zt[r].clone(),el:Zt[r+1].clone(),qa:mn(),qf:mn()})),Object.assign(this,{time:0,yaw:0,yawTarget:0,roll:0,moving:0,lean:0,run:0,surge:0,lastSpeed:0,look:0,phase:0,windHeld:0,ready:0,tk:0,shK:0,shUp:0,shLong:!1,clearW:0,slide:0,slideShown:0,span:[0,0],spanDirty:!0,spanSeen:null,keepSh:0,heldSpan:null,gunSpan:null,holdGrip:0,holdHug:0,holdLug:0,hugC:null,hugHalf:0,shieldBlend:0,edgeTurn:0,wrist0:0,shieldUp:!1,shieldInHand:!1,fl:[0,0],flv:[0,0],lookYaw:null,ext:null,aimKind:0,aimOn:0,aimBlend:0,aimDraw:0,aimSpin:0,aimTwist:0,drawWas:0,loose:9,pull:0,push:0,nocked:!1,bowOut:0,strPhase:-1,bowSpan:[.11,.585],bowRest:[.03,.035],gunFwd:0,spanT:-1,spanW:0,eye:null,live:null,drawSlot:-1,drawU:0,stowing:!1,drawn:null,asideQ:mn(),asideP:yt(),armShown:null,hangW:1,beside:0,tailShy:0,dangles:new Map}),this.stretch=[1,1],this.dress(s),this.fk(),this.hands()}dress({outer:t=null,full:e=null,sleeve:i=[Wu,Wu],cloaked:s=!1,armoured:r=!1,guard:o=null,headPts:a=()=>Ec,legPts:c=()=>Ec,shieldPts:l=Ec}={}){this.gown={outer:t,full:e,sleeve:i,cloaked:s,armoured:r,guard:o,headPts:a,legPts:c,shieldPts:l},Object.assign(this,this.gown,{full:e??t,fits:new Map,cheekPts:null,headTab:null}),this.refit()}refit(){for(let t of this.hung)t&&(t.off=t.back=t.foot=null)}backPts(){return this.shieldInHand?Ec:this.shieldPts}take(t){if(t===this.item)return;let e=this.item;this.item=t,this.spanDirty=!0,this.heldSpan=null,(!t||!t.place)&&(this.gunSpan=null,this.live=null,e?.place&&(this.aimKind=0,this.spanT=-1)),t&&(t.m??={},t.parts&&(t.rest??=Object.fromEntries(t.parts.map(i=>[i.name,As(i.at)])))),t?.wield&&(this.inGrip=oi(-Ln/2).multiply(dc(t.roll||0)).setPosition(0,t.grip,0)),this.chains()}hang(t,e){let i=this.hung[t];(i?.it??null)!==e&&(i&&this.drawn===i&&(!this.stowing&&this.drawU>.9&&(this.keepSh=3),this.drawn=null),e&&(e.m??={}),this.hung[t]=e?new Sc(e):null,this.chains(),e&&!e.hang.up&&(this.hung[t].drop=this.dangles.get(e)?.drop??0))}chains(){let t=[this.item,...this.hung.map(e=>e?.it)].filter(e=>e?.parts?.some(i=>i.end));for(let e of this.dangles.keys())t.includes(e)||this.dangles.delete(e);for(let e of t)this.dangles.has(e)||this.dangles.set(e,new Xr(e.parts.filter(i=>i.end).map(i=>({name:i.name,at:As(i.at),end:i.end}))))}get mv(){let t=this.drawSlot>=0&&this.hung[this.drawSlot];return t&&(!this.stowing||this.drawU>.4)?t:null}spanNow(){let t=this.mv;return t?t.long||!t.it.wield?null:t.span:this.heldSpan}gunNow(){let t=this.mv;return t?t.long?t.span.slice(0,2):null:this.gunSpan}wieldNow(){let t=this.mv;return t?this.gunNow()?1:t.it.wield||0:this.item?.hold==="Fist"||this.gunSpan?1:this.item?.wield||0}rot(t,e,i=0,s=0){An(e,i,s,this.q[t])}fk(){for(let t=0;t<Zt.length;t++){let e=fc[t];e<0?(this.gq[t].copy(this.q[t]),this.gp[t].copy(this.hip)):(this.gq[t].copy(this.gq[e]).multiply(this.q[t]),this.gp[t].copy(oM[t]).applyQuaternion(this.gq[e]).add(this.gp[e])),this.g[t].makeRotationFromQuaternion(this.gq[t]).setPosition(this.gp[t])}}hands(){for(let[t,e]of[[1,this.hand],[0,this.handL]]){let i=t?Vr:kr;e.copy(this.root).multiply(xe().makeRotationFromQuaternion($n(this.g[i])).setPosition(Zt[i].clone().sub(Zt[i-1]).applyMatrix4(this.g[i]))).multiply(oi(-75*tn+(t?this.wrist0:0)))}}wrist(t){return ze(t?this.hand:this.handL)}poleTurn(){return wm.clone().multiply(Yo(Ln*this.edgeTurn))}gripAt(t){let e=this.poleTurn();return this.hand.clone().multiply(e.setPosition(hn(wm,1).multiplyScalar(t)))}haft(){return hn(this.gripAt(0),1).normalize()}clearGround(t,e,i){let s=this.item,r=this.keepSh>0;if(r&&this.keepSh--,this.spanDirty){this.spanDirty=!1;let R=0,D=0;if(s?.wield){let I=yt(),L=s.bare||s.bb;for(let N=0;N<8;N++)I.set(L[N&1?3:0],L[N&2?4:1],L[N&4?5:2]).applyMatrix4(this.inGrip),R=ss(R,I.y),D=Te(D,I.y)}this.span=[R,D],r||(this.shLong=!1)}let[o,a]=this.span,c=s?.wield?s.heft:null,l=this.spanNow(),h=this.gunNow();a-o<.05&&l&&([o,a]=l,c=l),h&&([o,a]=h,c=null);let f=h??l;Cm(this.spanSeen,f)||(this.spanSeen=f,r||(this.shLong=!1)),h&&this.shK<.01&&(this.shLong=!0);let[u,d]=EM(c,o,a);this.shUp=d;let m=R=>{this.slideShown=this.slide*R};if(e<=.001||a-o<.05){this.clearW=ke(this.clearW,0,t*6);let R=i>.5?-o-u:0;return this.slide!==R&&(this.slide=ke(this.slide,R,t*2),m(1)),-this.clearW*e}let v=this.mv,p=v?this.root.clone().multiply(Gu(this)):this.gripAt(this.slideShown),g=hn(p,1),_=p.elements[13]-.03,w=_e(g.y,-1,1),b=this.wieldNow();v?.slot===bc?this.shLong=!0:v&&!this.stowing&&this.drawU<Kn?this.shLong=!1:this.shK<.01&&(b===1||b===2)&&(this.shLong=s?.hold!=="Fist"&&a>(_+.03-g.y*this.slide)*1.1);let A=a>.001?-_/a:-1,M=-o>.001?_/-o:1;A>M&&(A=M=(A+M)*.5);let x=wc(_e(_e(w,A,M),-1,1))-wc(w),S=wc(w)-wc(_e(A,-1,1));if(g.y>.6&&w>M&&-o<a*.8)return this.slide=ke(this.slide,_e(this.slide+(-o*w-(_+.03))/Te(.3,w),0,.6),t*2),m(e),this.clearW=ke(this.clearW,0,t*6),-this.clearW*e;this.slide!==0&&g.y<=.6&&(this.slide=ke(this.slide,0,t*2),m(e));let P=x!==0?x*.5:-aM(this.clearW)*ss(Zr(this.clearW),ss(t*2,Te(0,this.clearW>0?S*.5:0)));return this.clearW=_e(this.clearW+P,-2.2,2.2),-this.clearW*e}flinch(t,e,i=1){let s=Math.hypot(t,e)||1;this.flv[0]+=t/s*14*i,this.flv[1]+=e/s*14*i}step(t,{speed:e=0,wind:i=0,punch:s=0,act:r=null}={}){let o=this.item,a=this;a.time+=t;let c=1-Hu(-t*10),l=bm(a.yawTarget-a.yaw),h=l*(1-Hu(-t*16));a.yaw+=h,a.roll=St(a.roll,_e(-h/Te(t,.001)*.03,-.3,.3)*_e(e/3,0,1),c),a.moving=St(a.moving,_e(e/2,0,1),c),a.lean=St(a.lean,_e(e/5,0,1),c),a.run=St(a.run,_e((e-2.4)/2.4,0,1),c),a.surge=St(a.surge,_e((e-a.lastSpeed)/Te(t,.001)*.012,-.22,.22),c*.6),a.lastSpeed=e,a.look=St(a.look,a.lookYaw!==null?_e(bm(a.lookYaw-a.yaw),-1.25,1.25):_e(l,-1,1),1-Hu(-t*12));for(let Q of[0,1])a.flv[Q]+=(-a.fl[Q]*90-a.flv[Q]*11)*t,a.fl[Q]+=a.flv[Q]*t;let f=a.moving,u=a.run,d=a.nerve,m=(1+d*.25)*(a.elder?.7:1);a.phase+=ss(e,6.5)*t*2.6/Te(.6,m)/(1+u*.05);let v=zi(a.phase),p=js(a.phase),g=zi(a.time*1.6+a.seed),_=.12-d*.14+(a.elder?.22:0)+a.lean*.3+g*.015+a.surge,w=_e(a.fl[1],-1,1)*.55,b=-_e(a.fl[0],-1,1)*.55,A=(Zr(v)*(.035+u*.03)-u*.012)*f,M=Te(0,-d)*.02,x=v*.022*f,S=a.aimKind===0?a.wieldNow():0,P=_e(s,0,1);i>.001?a.windHeld=Te(a.windHeld,i):P<=.001&&(a.windHeld=0),a.ready=ke(a.ready,0,t*4);let R=!!a.gunNow()&&(a.aimKind===2||a.aimKind===4),D=(S===1||S===2||R)&&a.shLong;a.shK=D&&a.mv?.slot===Ti?_e((a.drawU-Kn)/(1-Kn),0,1):ke(a.shK,D?1:0,t*3);let I=Nt(0,1,a.shK),L=a.spanNow(),N=a.span[1]-a.span[0]>=.05?a.span[1]-a.span[0]:L?L[1]-L[0]:1,F=St(fM,dM,a.shUp),z=S===2?St(St(N<cM?Ac(1):lM,F,I),Ac(2),a.ready):S===1||R?St(Ac(1),F,I):Ac(S),B=0,$=1,G=0,K=z;a.tk=ke(a.tk,S===2?1:0,t*7);let st=S===1||S===2?Nt(0,1,a.tk):0;S&&(B=Nt(0,.3,P)*(1-Nt(.85,1,P)),P>.85&&(B=Te(B,a.windHeld)),i>.001?(B=Te(B,Nt(0,1,i)),$=1):$=P>0?Nt(St(.5,.55,st),St(.88,.85,st),P):1,G=St(St(-.55,.65,$),St(-.3,.45,$),st),K=St(z,St(Rm(1,$),Rm(2,$),st),B)),a.edgeTurn=I*(1-Nt(0,.35,B)),K+=a.clearGround(t,S?(1-B)*(1-I):0,I*(1-B))-I*(1-B)*(_-.12)*1.3,a.wrist0=K;let ht=P>0?1-P:1,Pt=P>0?Nt(0,Am,ht)*(1-Nt(.45,1,ht)):0,Z=Te(i,P>0?a.windHeld*(1-Nt(0,Am,ht)):0),ot=S?0:Pt;a.hip.set(x,.26+A-M,.1*(1-$)*B*st);let ut=v*(.75-u*.2)*f*m,It=.75-u*.42,j=.15+M*6+Te(0,p)*It*f,vt=.15+M*6+Te(0,-p)*It*f,Xt=a.look;a.rot(ri,_*.3+w*.3,v*(.07+u*.05)*f,a.roll+b*.3-v*.04*f),a.rot(Ys,_*.5+w*.5,-v*.06*f+Xt*.12+G*.4*B,b*.4+v*.03*f),a.rot(gn,_*.5+w*.6-ot*.15,-v*(.12+u*.08)*f-ot*.5+Xt*.13+G*.8*B,b*.4),a.rot(Zs,-_*.5+w*.7-d*.08,ot*.25-G*B+Xt*.3,b*.5),a.rot(In,-_*.4+w*.5+Te(0,-d)*.25+g*.02+js(a.phase*2)*.035*f,zi(a.time*.7+a.seed)*.12*(1-f)*(a.lookYaw!==null?.35:1)+Xt*.45,0),a.rot(Gr,-_*.3-ut-j*.5,0,-.04),a.rot(Wp,j),a.rot(Xp,-j*.5+Te(0,-ut)*.5),a.rot(Hr,-_*.3+ut-vt*.5,0,.04),a.rot(qp,vt),a.rot(Yp,-vt*.5+Te(0,ut)*.5);let Rt=Im+(a.armoured?Lm:0)+Te(0,d)*.25+Zr(b)*.8+Zr(w)*.5,ee=-_*.9,ue=a.cloaked?.25:1,Qt=ut*(.8+u*.3)*ue,Ue=Xu+u*.7*ue,ye=ee+Qt,be=ee-Qt,jt=-Ue-Te(0,-ut)*.5*ue,Ce=-Ue-Te(0,ut)*.5*ue;a.beside=ke(a.beside,a.hung[0]&&a.drawSlot!==0?1:0,t*5),a.beside>0&&(ye-=Qt*.7*a.beside,jt=St(jt,-Xu,.7*a.beside));let J=S?0:Z;be=St(be,-1.7+_,ot)+J*.3,Ce=St(Ce,-.1,ot)-J*1.2;let At=Rt,Jt=-Rt,Ee=0;if(S){let Q=be*.6,re=-.35;S===3&&(Q=be*.2-.35,re=-1.25),I>0&&(Q=St(Q,hM,I),re=St(re,uM,I));let Lt=St(St(-.65,-2.6,$),St(-1.5,-.45,$),st),Ft=St(St(-.55,.75,$),St(.02,.3,$),st),C=St(St(-.12,-.9,$),St(-.08,-1.75,$),st);if(be=St(Q,Lt,B),At=St(Rt,Ft,B),Ce=St(re,C,B),st>0){let T=B*st;ye=St(ye,St(-1.45,-1,$),T),Jt=St(-Rt,.55,T),jt=St(jt,St(-.9,-1.4,$),T)}}let U=o&&!o.wield&&!o.place?o.hold:"";if(a.holdGrip=ke(a.holdGrip,U==="Grip"?1:0,t*6),a.holdHug=ke(a.holdHug,U==="Hug"?1:0,t*6),a.holdLug=ke(a.holdLug,U==="Lug"?1:0,t*6),a.holdLug>.001){let Q=Nt(0,1,a.holdLug);be=St(be,-.5+v*.06*f,Q),Ce=St(Ce,-1,Q),At=St(At,.3,Q)}if(a.holdGrip>.001){let Q=Nt(0,1,a.holdGrip);be=St(be,-.75,Q),Ce=St(Ce,-1.05,Q),At=St(At,.05,Q)}if(a.holdHug>.001){let Q=Nt(0,1,a.holdHug);ye=St(ye,-.5,Q),be=St(be,-.5,Q),jt=St(jt,-1,Q),Ce=St(Ce,-1,Q),Jt=St(Jt,.32,Q),At=St(At,-.32,Q)}if(a.shieldBlend=ke(a.shieldBlend,a.shieldUp&&a.guard&&a.aimKind===0?1:0,t*6),a.shieldBlend>.001){let Q=Nt(0,1,a.shieldBlend);ye=St(ye,Tc[0],Q),Ee=Tc[1]*Q,Jt=St(Jt,Tc[2],Q),jt=St(jt,Tc[3],Q)}if(a.shieldInHand=a.shieldBlend>.5,a.rot(On,ye,Ee,Jt),a.rot(kr,jt),a.rot(Zn,be,0,At),a.rot(Vr,Ce),Qp(a,t),a.aimBlend>.001&&(a.aimTwist=jp(a),a.aimOn===3)){let Q=Nt(0,1,a.aimBlend),re=a.aimDraw,Lt=a.aimSpin;a.rot(On,ye,0,-Rt),a.rot(Zn,St(be,-1.9+.15*zi(Lt)*re,Q),0,St(Rt,1+.15*js(Lt)*re,Q)),a.rot(Vr,St(Ce,-.2,Q))}let Vt=a.aimTwist*Nt(0,1,a.aimBlend),Ut=a.hung[bc],Wt=.12+d*.1+a.lean*.2;a.tailShy=ke(a.tailShy,Ut&&Ut.foot!==null&&Ut.foot<ku&&a.drawSlot!==bc?.4:0,t*2);for(let Q=0;Q<Zp;Q++){let re=zi(a.time*3+a.seed-Q*.7)*.16+zi(a.phase-Q*.6)*.2*f;a.rot(hc+Q,Q===0?Wt:Q<=3?-.09:.1,(re>0?re*(1-a.tailShy):re)-b*.5)}if(Zr(Vt)>.001){let Q=An(0,-Vt*.5);a.q[Zs].premultiply(Q),a.q[In].premultiply(Q)}a.ext?.(a),a.root.makeRotationY(a.yaw+Vt),a.fk(),_m(a,t),a.armsOut(),tm(a,t),Sm(a,t),a.hands(),a.place(t,r),this.dangleStep(t)}torso(){this.from=[0,1,2].map(t=>this.g[t].clone().multiply(xe().makeTranslation(-Zt[t].x,-Zt[t].y,-Zt[t].z))),this.to=this.from.map(t=>t.clone().invert())}outward(t,e,i){return i||this.outer?Cc(i||this.outer,this.from,this.to)(t,e):yt()}armsOut(){if(this.stretch[0]=this.stretch[1]=1,!this.outer||this.aimBlend>0&&(this.aimOn===3||this.aimBlend>=1))return;if(this.torso(),this.holdHug>.001&&this.hugC){let e=this.hugHalf,i=Nt(0,1,this.holdHug),s=r=>yt((r?1:-1)*(ss(e,Em)+.01),-.03,-e*.2-Te(0,e-Em)*.8).add(this.hugC);this.armOut(0,i,s(0)),this.armOut(1,i,s(1));return}let t=this.shieldBlend>.001&&this.guard;this.armOut(0,t?Nt(0,1,this.shieldBlend):0,t?yt(...this.guard.paw).applyMatrix4(this.from[2]):null),this.shieldInHand&&this.guard&&this.holdShield(),this.armOut(1,0,null)}holdShield(){let{paw:t,mid:e}=this.guard,i=this.gq[gn],s=Rc(On).u.clone();s.setLength(s.length()+Pm).applyMatrix4(this.g[kr]).add(yt(e[0]-t[0],e[1]-t[1],e[2]-t[2]).applyQuaternion(i)),this.shield.makeRotationFromQuaternion(i).setPosition(s)}armOut(t,e,i){let s=t?Zn:On,{l1:r,l2:o,axis:a}=Rc(s),c=this.sleeve[t],l=this.gq[s].clone(),h=this.gq[s+1].clone(),f=a.clone().applyQuaternion(h),u=this.gp[s].clone(),d=this.gp[s+1].clone(),m=d.clone().addScaledVector(f,o),v=d.clone(),p=m.clone();this.armAt[t]={sh:u,el:v,qa:l,qf:h,f:1},this.elbowOut(d,m,c,o,f,{w:e,goal:i});let g=1;if(t===0&&this.hung[0]&&this.hangW>0){let _=v.clone(),w=p.clone();this.elbowOut(_,w,c,o,f,{w:e,goal:i,hip:!0});let b=Nt(0,.03,Te(w.distanceTo(m),_.distanceTo(d)));if(b>0){let[A]=this.elbowBy(u,w,yt(-.25,-1,-.35),-1,c,r,o,!0);d.copy(pc(d.sub(m),A.sub(w),b).add(w)),m.copy(w),g=d.distanceTo(m)/o}}e<=0&&d.distanceToSquared(v)<1e-6&&m.distanceToSquared(p)<1e-6||(e>0&&u.addScaledVector(this.tuck(u,d.clone().sub(u).normalize()),e),this.setArm(t,this.armAt[t]={sh:u,el:d,qa:l,qf:bi(f.normalize(),m.sub(d).divideScalar(o*g)).multiply(h),f:g}))}tuck(t,e){let i=Nt(-.8,-.25,e.y);if(i<=0)return yt();let s=t.clone().addScaledVector(e,-.045).applyMatrix4(this.to[2]);s.y=ss(s.y,.72);let r=Math.hypot(s.x,s.z),o=r-(this.outer.R(s.y,Math.atan2(s.x,s.z))-Wu-.006);return o<=0||r<.01?yt():yt(-s.x,0,-s.z).transformDirection(this.from[2]).multiplyScalar(ss(o,.05)*i)}elbowBy(t,e,i,s,r,o,a,c=!1){let l=e.clone().sub(t),h=Te(l.length(),.03),f=Te(1,h/(o+a));l.divideScalar(h);let u=i.clone().addScaledVector(l,-i.dot(l)).normalize(),d=l.clone().cross(u);d.x*s<0&&d.negate();let m=Cc(this.outer,this.from,this.to),v=(x,S)=>{let P=m(x,S);return c?P.add(Vu(this,x.clone().add(P),S)):P},p=x=>{let S=u.clone().multiplyScalar(js(x)).addScaledVector(d,zi(x)),P=yt(),R=f,D=0,I=0;for(let L=0;D=h/2+R*R*(o*o-a*a)/(2*h),I=ta(Te(0,R*R*o*o-D*D)),P.copy(t).addScaledVector(l,D).addScaledVector(S,I),L!==3;L++){let N=v(P,r),F=v(P.clone().add(e).multiplyScalar(.5),r*.9).multiplyScalar(2);F.lengthSq()>N.lengthSq()&&(N=F);let z=N.length();if(z<.001)break;I+=z/Te(.4,S.dot(N)/z),R=Te(R,ta(D*D+I*I)/o)}return[P,R,.8*(R-1)+4*Te(0,R-pM)+.45*x*x]},g=8,_=[],w=0;for(let x=0;x<=g;x++)_.push(p(x*.2)[2]),_[x]<_[w]&&(w=x);let b=w;if(w>0&&w<g){let x=_[w-1]+_[w+1]-2*_[w];x>1e-6&&(b+=(_[w-1]-_[w+1])/(2*x))}let[A,M]=p(b*.2);return M>vc&&A.sub(e).setLength(a*vc).add(e),[A,M]}elbowOut(t,e,i,s,r,o){Nm(this.outer?Cc(this.outer,this.from,this.to):()=>yt(),t,e,i,s,r,o.hip&&this.hung[0]?{...o,hang:(a,c)=>Vu(this,a,c)}:o)}setArm(t,e){let i=t?Zn:On,{l1:s,axis:r}=Rc(i),o=e.el.clone().sub(e.sh),a=Te(o.length(),.02);this.stretch[t]=a/s,this.g[i].copy(qu(e.qa,r,o.divideScalar(a),a/s)).setPosition(e.sh);let c=e.qf.clone().normalize(),l=e.f??1;this.g[i+1].copy(qu(c,r,r.clone().applyQuaternion(c).normalize(),l,ta(l))).setPosition(e.el)}place(t,e){let i=this.item,s=this.held;if(!i)return;let r=yt(zi(this.yaw),0,js(this.yaw)),o=i.bb;if(i.wield){s.copy(this.gripAt(this.slideShown)).multiply(this.inGrip);return}if(i.place){om(this,i,e||{draw:0,aiming:!1},r,t);return}let a=Jn(un.clone().cross(r),un,r),c=(o[1]+o[4])/2,l=Te(0,-o[1]);if(i.hold==="Fist"){let f=this.gripAt(this.slide),u=hn(f,1),d=o[3]-o[0]>o[5]-o[2],m=Te(o[3]-o[0],o[5]-o[2])*.5,v=m<=.15?m:.06,p=Jn(hn(f,0),hn(f,2).negate(),u);d&&p.multiply(Yo(-Ln/2)),this.heldSpan=Cm(this.heldSpan,[v-m,v+m])?this.heldSpan:[v-m,v+m,v,v+m],s.copy(p).setPosition(ze(f).addScaledVector(u,v).sub(yt((o[0]+o[3])/2,c,(o[2]+o[5])/2).applyMatrix4(p)));return}if(i.hold==="Lug"){let f=this.wrist(1);f.y-=i.lug,s.copy(a).setPosition(f);return}if(i.hold==="Hug"){let f=Te(o[3]-o[0],o[5]-o[2])*.5,u=c+l,d=0;for(let v=-2;v<=2;v++){let p=Tm+u*.5*v;p>.2&&p<.72&&(d=Te(d,this.outer?.R(p,0)??.2))}this.hugHalf=f,this.hugC=yt(0,Tm,d+f+.005);let m=this.hugC.clone().applyMatrix4(this.root);m.y-=c,s.copy(a).setPosition(m);return}let h=this.wrist(1);h.y+=.05+l,s.copy(a).setPosition(h)}hungAt(t){let e=this.hung[t];return e?this.root.clone().multiply(e.at):null}dangleStep(t){for(let[e,i]of this.dangles)if(this.item===e)i.step(t,this.held);else{let s=this.hung.find(r=>r?.it===e);s&&i.step(t,this.hungAt(s.slot))}}carry(t,e,i){let s=t.hang.slot,r=e>=1;this.stowing=i,r?(this.take(t),this.hang(s,null)):(this.hang(s,t),this.take(null)),this.drawSlot=!r&&e>0?s:-1,this.drawU=_e(e,0,1)}},Rc=n=>{let t=Zt[n+1].clone().sub(Zt[n]),e=t.length();return{u:t,l1:e,l2:e+Pm,axis:t.clone().divideScalar(e)}};function Cc(n,t,e){let i=(s,r,o)=>{let a=r.clone().applyMatrix4(e[s]);if(a.y>.72)return yt();let c=Math.atan2(a.x,a.z),l=n.R(a.y,c)-ta(a.x*a.x+a.z*a.z)+o;if(l<=0)return yt();let h=zi(c)*l,f=js(c)*l,u=t[s].elements;return yt(u[0]*h+u[8]*f,u[1]*h+u[9]*f,u[2]*h+u[10]*f)};return(s,r)=>{let o=s.clone().applyMatrix4(e[1]).y,a=o>Zt[gn].y-.07?2:o>Zt[Ys].y-.07?1:0,c=i(a,s,r);return a===0?c:i(a-1,s,r).lerp(c,Nt(Zt[a].y-.07,Zt[a].y+.07,o))}}function Nm(n,t,e,i,s,r,{w:o=0,goal:a=null,hang:c=null}={}){let l=e.clone();e.add(n(e,i+.004)),c&&e.add(c(e,i)),o>0&&(e.lerp(a,o),t.add(e).sub(l));let h=()=>t.clone().add(e).multiplyScalar(.5);for(let f=0;f<4;f++){t.add(n(t,i)),t.addScaledVector(n(h(),i*.9),2),c&&(t.add(c(t,i)),t.addScaledVector(c(h(),i*.9),2));let u=t.clone().sub(e),d=u.length();d>.001?u.divideScalar(d):u.copy(r).negate(),t.copy(e).addScaledVector(u,s)}}function qu(n,t,e,i,s=1){let r=ta(Te(.05,i*i-s*s*(1-t.y*t.y)))/Zr(t.y),o=yt(t.x*s,t.y*r,t.z*s).normalize().applyQuaternion(n).normalize();return xe().makeRotationFromQuaternion(new Pe().setFromUnitVectors(o,e).multiply(n).normalize()).multiply(xe().makeScale(s,r,s))}function Dm(n,t,e){let i=[xe(),xe(),xe()],s=Cc(n,i,i),r=[],o=(a,c,l)=>l.setPosition(c.clone().sub(a.clone().applyMatrix4(l)));for(let a=0;a<2;a++){let c=a?Zn:On,l=Zt[c],{u:h,l1:f,l2:u,axis:d}=Rc(c),m=An(0,0,(a?1:-1)*(Im+(e?Lm:0))),v=m.clone().multiply(An(-Xu)),p=h.clone().applyQuaternion(m).add(l),g=d.clone().applyQuaternion(v),_=p.clone().addScaledVector(g,u);Nm(s,p,_,t[a],u,g);let w=p.clone().sub(l),b=w.length();r.push(o(l,l,qu(m,d,w.divideScalar(b),b/f)),o(Zt[c+1],p,xe().makeRotationFromQuaternion(new Pe().setFromUnitVectors(g,_.sub(p).divideScalar(u)).multiply(v))))}return r}var Yu=(n,t,e,i=.5)=>{let s=n%(t+e+i);return s<t?{wind:s/t,punch:0}:s<t+e?{wind:0,punch:1-(s-t)/e}:{wind:0,punch:0}};var Zu=["Body","Legs","Chest","Coat","Waist","Neck","Outer","Hands","Feet","Head","Band","Mark","Back"],RM=.052;var Om=4,Bm=(n,t,e)=>{let i=new Int8Array(e);for(let s=0;s<e;s++){let r=0;for(let o=1;o<4;o++)t[s*4+o]>t[s*4+r]&&(r=o);i[s]=n[s*4+r]}return i},Ju=n=>n.pieces??=n.parts.map((t,e)=>{let i=n.g.filter(s=>s.pt===e);return{w:n,g:i,layer:t.l,rank:t.r,soft:!!t.s,over:!!t.o,geo0:Wo(i.map(s=>({P:s.rest,N:s.nor0,ix:s.idx,bi:s.bi,bw:s.bw,R:s.reg,top:s.top})))}});function $u(n,t,e,i,s){for(let r=0;r<i.length;r++)s(i[r])&&n.push([t[r*3],t[r*3+1],t[r*3+2]]);for(let r=0;r<e.length;r+=3)for(let o=0;o<3;o++){let a=e[r+(3-o)%3],c=e[r+2-o];if(!s(i[a])&&!s(i[c]))continue;let l=t[a*3],h=t[a*3+1],f=t[a*3+2],u=t[c*3]-l,d=t[c*3+1]-h,m=t[c*3+2]-f,v=Math.min(12,Math.sqrt(u*u+d*d+m*m)/.007|0);for(let p=1;p<=v;p++)if(s(i[p*2<=v?a:c])){let g=p/(v+1);n.push([l+u*g,h+d*g,f+m*g])}}return n}var CM=n=>n===9||n===10||n===11,Fm=n=>n===Om;function zm(n,t){let e=[...t].filter(w=>!w.shield).sort((w,b)=>Zu.indexOf(w.slot)-Zu.indexOf(b.slot)),i=t.find(w=>w.shield),s=w=>Zu.indexOf(w.slot),r=n.skin.map((w,b)=>{let A=new Set;for(let M of e)if(M.cover?.[b])for(let x of M.cover[b])A.add(x);return A.size?yp(w.idx,A):w.idx}),o=(w,b,A)=>e.some(M=>s(M)<s(w)&&Ju(M).some(x=>x.soft&&!x.over&&b(x.layer)&&x.g.some(S=>S.reg.some(A)))),a=[];for(let w of e){let b=Ju(w).some(M=>M.over),A=b&&(w.slot==="Neck"?o(w,M=>M<=ns.Belt,M=>M===0):o(w,M=>M===ns.Body||M===ns.Sleeve,M=>M===1||M===2));for(let M of Ju(w)){let x=b&&M.over!==A;for(let S of M.g)S.off=x;x||(M.geo=M.geo0,a.push(M))}}let c=a.filter(w=>w.soft),l=e.some(w=>w.slot==="Chest"),h=(()=>{let w=new Float32Array(3648);return n.skin.forEach((b,A)=>hu(b.pos,r[A],b.top,w)),w})(),f=w=>{if(w.geo.tab)return w.geo.tab;let b=new Float32Array(3648);for(let A of w.geo.s)hu(A.P,A.ix,A.top,b,!0);return w.geo.tab=b},u=w=>new nc(_p(vp([h,...c.filter(b=>b.layer<w).map(f)]))),d=()=>Fp(c).map(w=>Math.max(RM,w));Dp(c,()=>Dm(u(ns.Neck),d(),l),n.arms??=Np(n.skin));for(let w of a)w.g.forEach((b,A)=>{let M=w.geo.s[A];M.P===b.rest?(b.pos.set(b.rest),b.nor.set(b.nor0)):(b.pos.set(M.P),b.nor.set(M.N)),b.draw=M.ix});let m={skin:r,outer:u(ns.Neck),sleeve:d(),cloaked:Up(c),armoured:l,back:null,guard:null,shieldPts:[]},v,p,g;Object.defineProperty(m,"full",{enumerable:!0,get:()=>v??=u(ns.Off)});let _=w=>{let b=[];if(n.skin.forEach((A,M)=>$u(b,A.pos,r[M],A.top,w)),w===Fm)for(let A of n.more||[])$u(b,A.pos,A.idx,A.top,()=>!0);for(let A of a)for(let M of A.geo.s)$u(b,M.P,M.ix,M.top,w);return b};if(m.headPts=()=>p??=_(Fm),m.legPts=()=>g??=_(CM),i){let w=i.pts??=Vp(i.g),b=a.flatMap(x=>x.geo.s.flatMap(S=>ic(S.P,S.ix,P=>S.top[P]===Om)));m.back=Gp(u(ns.Off),w,b),m.guard=Hp(m.outer,w,m.sleeve[0]);let A=new Gt().makeRotationX(m.back.lean).setPosition(0,m.back.y+.55,-m.back.off).multiply(new Gt().makeRotationY(Math.PI)),M=new V;m.shieldPts=w.map(x=>M.set(...x).applyMatrix4(A).toArray())}return m}var Ku=(n,t,e,i)=>{let s=new Float32Array(e*3);for(let r=0;r<e;r++)for(let o=0;o<3;o++)s[r*3+o]=n[r*t+o]/i;return s};function Pc(n,t){let e=n instanceof Uint8Array?n:new Uint8Array(n);e[0]===31&&e[1]===139&&(e=dp(e));let i=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(e.subarray(4,4+i))),r=4+i,o=([f,u])=>e.subarray(r+f,r+f+u),a=(f,u,d)=>{let m=new Uint8Array(u*d);return Fn.decodeVertexBuffer(m,u,d,o(f)),m},c=(f,u,d)=>new Int16Array(a(f,u,d).buffer),l=(f,u)=>Ku(new Int8Array(a(f,u,4).buffer),4,u,127),h=s.g.map(f=>{let u=f.n,d=new Uint8Array(f.ni*4);Fn.decodeIndexBuffer(d,f.ni,4,o(f.i));let m=new Uint32Array(d.buffer),v=t?16e3:8e3,p=Ku(c(f.p,u,8),4,u,v),g=l(f.q,u),_={n:u,name:f.name||"",mat:f.mat??0,pt:f.pt||0,idx:m,draw:m,rest:p,pos:p.slice(),nor0:g,nor:g.slice(),col:a(f.c,u,4)};if(t){if(f.b1!==void 0){_.bi=new Uint8Array(u*4),_.bw=new Uint8Array(u*4);for(let w=0;w<u;w++)_.bi[w*4]=f.b1,_.bw[w*4]=255}else _.bi=a(f.b,u,4),_.bw=a(f.w,u,4);if(_.top=Bm(_.bi,_.bw,u),s.parts?.[f.pt]?.s){let w=a(f.q,u,4);_.reg=new Uint8Array(u);for(let b=0;b<u;b++)_.reg[b]=w[b*4+3]}}if(f.t){let w=c(f.t,u,4);_.uv=new Float32Array(u*2);for(let b=0;b<u*2;b++)_.uv[b]=w[b]/f.tk}return f.mp&&(_.pos2=Ku(c(f.mp,u,8),4,u,v),_.nor2=l(f.mq,u)),f.fur&&(_.fur=[_.col,...f.fur.map(w=>a(w,u,4))]),_});return s.cover&&(s.cover=s.cover.map(f=>{let u=o(f),d=[];for(let m=0;m<u.length*8;m++)u[m>>3]>>(m&7)&1&&d.push(m);return d})),{h:s,g:h}}var Ic=(n,t)=>new Ge(t>65535?Uint32Array.from(n):Uint16Array.from(n),1);function ki(n,t){let e=new ii;return e.setAttribute("position",new Ge(n.pos,3)),e.setAttribute("normal",new Ge(n.nor,3)),e.setAttribute("aCol",new Ge(n.col,4,!0)),n.uv&&e.setAttribute("uv",new Ge(n.uv,2)),t&&(e.setAttribute("skinIndex",new Ge(n.bi,4)),e.setAttribute("skinWeight",new Ge(n.bw,4,!0))),e.setIndex(Ic(n.idx,n.n)),e}function ea(n){let t=ki(n,!0),e=n.n,i=new Uint8Array(e*4);for(let s=0;s<e;s++)i[s*4]=217,i[s*4+2]=n.col[s*4+3]*2,i[s*4+3]=64;return t.setAttribute("aMat",new Ge(i,4,!0)),t}function Lc(n){let t=new Uint8Array(n),e=new DataView(n).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),s=([r,o])=>t.subarray(4+e+r,4+e+r+o);return{mats:i.mats,tex:r=>{let o="";for(let a of s(i.tex[r]))o+=String.fromCharCode(a);return"data:image/webp;base64,"+btoa(o)},rat(r){let o=Pc(s(i.rats[r]),!0);return o.lid=o.h.fur.map(a=>((a*.9)**2.2).toFixed(3)).join(),o}}}var rs=null;function PM(){if(rs)return rs;let n=128,t=new Uint8Array(n*n*4),e=Math.imul,i=(a,c,l,h)=>{let f=e((a%l+l)%l,374761393)+e((c%l+l)%l,668265263)+e(h,1274126177)>>>0;return f=e(f^f>>>13,1274126177)>>>0,((f^f>>>16)&65535)/65535},s=(a,c,l)=>a+(c-a)*l,r=(a,c,l,h)=>{let f=Math.floor(a),u=Math.floor(c),d=a-f,m=c-u;return d=d*d*(3-2*d),m=m*m*(3-2*m),s(s(i(f,u,l,h),i(f+1,u,l,h),d),s(i(f,u+1,l,h),i(f+1,u+1,l,h),d),m)},o=(a,c,l,h)=>r(a*l,c*l,l,h)*.55+r(a*l*2,c*l*2,l*2,h+7)*.29+r(a*l*4,c*l*4,l*4,h+13)*.16;for(let a=0;a<n;a++)for(let c=0;c<n;c++){let l=(a*n+c)*4,h=c/n,f=a/n;t[l]=o(h,f,4,1)*255,t[l+1]=o(h,f,8,31)*255,t[l+3]=255}return rs=new Us(t,n,n,Un),rs.wrapS=rs.wrapT=fs,rs.minFilter=rs.magFilter=pn,rs.needsUpdate=!0,rs}var IM=`precision highp int;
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
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,LM=`precision highp float;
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
  a=clamp(a,0.,1.);O=vec4(max(show(rgb+(1.-a)*BACK)-(1.-a)*show(BACK),0.),a);}`,km=(n,t,e)=>Math.min(e,Math.max(t,Math.round(n)));function Vm(n,t,e){let i=.34+.56*e,s=.15+.2*e+.2*Math.min(t,.8),r=t*.62,o=(2*r+s*1.2)/(i*.8),a=km(1.5+o*o,3,9),c=km(4+6*e+3*r,5,26),l=[],h=[],f=[];for(let[A,M]of[[1,6],[a,2],[c,3]])for(let x=0;x<A;x++){let S=l.length/2;for(let P=0;P<4;P++)l.push(P&1,P>>1),h.push(x,M);f.push(S,S+1,S+3,S,S+3,S+2)}let u=new ii;u.setAttribute("position",new Ge(new Float32Array(l.length/2*3),3)),u.setAttribute("uv",new Ge(new Float32Array(l),2)),u.setAttribute("aId",new Ge(new Float32Array(h),2)),u.setIndex(f);let d=[],m=new Os,v=[0,1].map(A=>{let M;d.push(new Promise(S=>M=S));let x=m.load(n(A),()=>M(),void 0,()=>M());return x.flipY=!1,x.colorSpace=Xn,x.minFilter=xi,x}),p={fa:{value:new Ae(r,r,i,s)},fb:{value:new Ae(0,2718,0,0)},vel:{value:new V},cnt:{value:a},T:{value:0},H2:{value:800},noise:{value:PM()},f0:{value:v[0]},f1:{value:v[1]}},g=new Ye(u,new si({glslVersion:Io,vertexShader:IM,fragmentShader:LM,uniforms:p,transparent:!0,depthWrite:!1,side:Pn,blending:ys,premultipliedAlpha:!0,forceSinglePass:!0}));g.frustumCulled=!1,g.renderOrder=9,g.matrixAutoUpdate=g.matrixWorldAutoUpdate=!1;let _=new V(NaN),w=new V,b=new V;return{o:g,ready:Promise.all(d),step(A,M){p.T.value+=A,p.fb.value.x=Math.min(1,p.fb.value.x+A/.5),w.setFromMatrixPosition(g.matrixWorld),b.copy(w).sub(_).divideScalar(A||1),b.lengthSq()<900||b.set(0,0,0),_.copy(w),M&&b.add(M),p.vel.value.lerp(b,Math.min(1,A*8))},tall(A){p.H2.value=A},free(){g.removeFromParent(),u.dispose(),g.material.dispose();for(let A of v)A.dispose()}}}var Qn=(...n)=>new V(...n),NM=new Pe,os=Qn(),Qu=Qn(),$r=Qn(),DM=new Pe,Nc=[Qn(-.38,.06,-.17),Qn(0,.06,-.42),Qn(.38,.06,-.17)],ju=4.2,tf=1,Gm=Qn(0,-1,0),UM=n=>{let t=tf/ju,e=n.dot(Gm),i=t*e+Math.sqrt(1-t*t+t*t*e*e);return new Pe().setFromUnitVectors(n,n.clone().multiplyScalar(i).addScaledVector(Gm,-t).normalize())},na=class{constructor(t){this.J=[];let e=(s,r,o,a,c,l,h,f)=>{let u=t[s],d=o.clone().sub(u),m=d.length();d.divideScalar(m),this.J.push({bone:s,par:r,own:f,lean:f?UM(d):NM,loc:u.clone().sub(t[r]),axis:d,len:m,st:a,drag:c,gr:l,r:h,tail:o.clone(),prev:o.clone(),q:new Pe,p:u.clone()})};for(let s=0;s<3;s++){let r=t[23+s*2],o=r.clone().sub(Nc[s]).normalize(),a=Qn(Nc[s].x,0,Nc[s].z).normalize(),c=a.addScaledVector(o,-a.dot(o)).normalize(),l={o:r.clone().addScaledVector(c,-.045).sub(Zt[0]),n:c,w:Qn(),m:Qn()};e(22+s*2,2,r,ju,.6,tf,.035,l),e(23+s*2,22+s*2,Nc[s],ju,.6,tf,.035,l)}e(28,4,t[28].clone().add(Qn(0,-.24,0)),3,.5,.6,.02);let i=(s,r,o,a,c)=>({b:s,o:Qn(r,o,a),r:c,w:Qn()});this.balls=[i(0,0,.04,-.02,.2),i(1,0,.05,0,.19)];for(let[s,r]of[[9,10],[12,13]]){let o=Zt[r].clone().sub(Zt[s]).multiplyScalar(.5),a=Zt[r+1].clone().sub(Zt[r]).multiplyScalar(.5);this.balls.push(i(s,o.x,o.y,o.z,.085),i(r,a.x,a.y,a.z,.07))}this.byBone={},this.fresh=!0}step(t,e,i){let s=e.g;for(let r of this.balls)r.w.copy(r.o).applyMatrix4(s[r.b]);for(let{own:r}of this.J)r&&(r.w.copy(r.o).applyMatrix4(s[0]),r.m.copy(r.n).applyQuaternion(e.gq[0]));for(let r of this.J){let o=this.byBone[r.par],a=o?o.q:e.gq[r.par],c=o?o.p:e.gp[r.par];r.p.copy(r.loc).applyQuaternion(a).add(c);let l=DM.copy(a).multiply(r.lean);this.fresh&&(r.tail.copy(r.axis).applyQuaternion(l).multiplyScalar(r.len).add(r.p),r.prev.copy(r.tail)),r.tail.z-=i*t,r.prev.z-=i*t,Qu.copy(r.axis).applyQuaternion(l),os.copy(r.tail).addScaledVector($r.copy(r.tail).sub(r.prev),1-r.drag).addScaledVector(Qu,r.st*t),os.y-=r.gr*t;let h=()=>{os.sub(r.p).normalize().multiplyScalar(r.len).add(r.p)};h();for(let f of this.balls){$r.copy(os).sub(f.w);let u=f.r+r.r,d=$r.length();d<u&&d>1e-5&&(os.copy(f.w).addScaledVector($r,u/d),h())}if(r.own){let f=$r.copy(os).sub(r.own.w).dot(r.own.m)-r.r;f<0&&(os.addScaledVector(r.own.m,-f),h())}r.prev.copy(r.tail),r.tail.copy(os),r.q.setFromUnitVectors(Qu,$r.copy(os).sub(r.p).normalize()).multiply(l),this.byBone[r.bone]=r}this.fresh=!1}write(t,e){for(let i of this.J)t[i.bone].matrixWorld.makeRotationFromQuaternion(i.q).setPosition(i.p).premultiply(e)}};var Ei=(n,t,e)=>n<t?t:n>e?e:n,Wm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,Uc=new Gt,Hm=n=>Math.atan2(Math.sin(n),Math.cos(n)),Dc=new Map,Xm=(n,t)=>(Dc.has(n)||Dc.set(n,fetch(n+"/index.json"+(t?"?v="+t:"")).then(e=>{if(!e.ok)throw e.status;return e.json()}).catch(e=>{throw Dc.delete(n),e})),Dc.get(n)),ef=(n,t,e,i)=>fetch(`${n}/${e}.gz?v=${t.fp}`).then(s=>{if(!s.ok)throw s.status;return s.arrayBuffer()}).then(s=>Pc(s,i));function nf(n,{label:t,step:e,tilt:i=.1,tilts:s=[-.12,.75],click:r,yaw:o=0,floor:a=!0}){let c=document.createElement("canvas");c.tabIndex=0,c.setAttribute("role","img"),c.setAttribute("aria-label",t),c.style.touchAction="pan-y";let l=new Lr({canvas:c,alpha:!0,antialias:!0,powerPreference:"high-performance"});l.outputColorSpace=fn,l.toneMapping=Nn,l.shadowMap.enabled=!0,l.shadowMap.type=Qi;let h=new Ds,f=new dn(24,1,.1,60),u=tc(h,{shadow:1024,half:[2.2,2.2]}),d=new Sn;h.add(d),a||(h.children.find(F=>F.material?.type==="ShadowMaterial").visible=!1);let m={cv:c,gl:l,scene:h,cam:f,key:u,turn:d,yaw:o,tilt:i,vel:0,dead:!1,T:0,view:{y:.56,h:1.3,w:.55},want:{y:.56,h:1.3,w:.55}},v=0,p=0,g=!1,_=!0,w=!0,b=0,A=!1,M=null,x=F=>{let z=F?1-Math.exp(-F*7):1;for(let K in m.view)m.view[K]+=(m.want[K]-m.view[K])*z;let B=Math.tan(f.fov*Math.PI/360),$=m.view,G=Math.max($.h/2/B,$.w/B/f.aspect)+.35;f.position.set(0,$.y+Math.sin(m.tilt)*G,Math.cos(m.tilt)*G),f.lookAt(0,$.y,0),f.updateMatrixWorld()},S=()=>{d.rotation.y=m.yaw,d.updateMatrixWorld(),m.sync?.(),l.render(h,f)},P=()=>{let F=n.clientWidth||360,z=n.clientHeight||360;F===v&&z===p||(v=F,p=z,l.setPixelRatio(Math.min(devicePixelRatio||1,2)),l.setSize(F,z,!1),f.aspect=F/z,f.updateProjectionMatrix(),x(0),g||S())},R=F=>{m.T+=F,!M&&Math.abs(m.vel)>.001&&(m.yaw+=m.vel*F,m.vel*=Math.exp(-F*4)),e(F,m),x(F)},D=F=>{if(m.dead||!_||!w||A){g=!1;return}requestAnimationFrame(D);let z=Ei((F-b)/1e3,0,.05);b=F,R(z),S()};m.go=()=>{if(!(m.dead||g||!_||!w)){if(A){S();return}g=!0,b=performance.now(),requestAnimationFrame(D)}},m.pause=()=>(A=!A,m.go(),A),m.wakeUp=()=>{A=!1,m.go()},m.snap=()=>(S(),c.toDataURL("image/png")),m.redraw=()=>{g||S()},m.fit=()=>{x(0)},m.tick0=R,m.shot=()=>(S(),c.toDataURL("image/jpeg",.92)),m.hold=F=>{_=!F&&!document.hidden,m.go()};let I=[[c,"pointerdown",F=>{if(!F.button){M={x:F.clientX,y:F.clientY,go:0},m.vel=0;try{c.setPointerCapture(F.pointerId)}catch{}}}],[c,"pointermove",F=>{if(!M)return;let z=F.clientX-M.x,B=F.clientY-M.y;M.x=F.clientX,M.y=F.clientY,M.go+=Math.abs(z)+Math.abs(B),m.yaw+=z*.011,m.vel=m.vel*.6+z*.011*60*.4,F.pointerType!=="touch"&&(m.tilt=Ei(m.tilt+B*.006,...s)),g||(x(0),S())}],[c,"pointerup",F=>{let z=M;M=null,z&&z.go<6&&(m.vel=0,r?.(F))}],[c,"pointercancel",()=>{M=null}],[c,"webglcontextlost",()=>m.dispose()],[document,"visibilitychange",()=>{_=!document.hidden,m.go()}]];for(let[F,z,B]of I)F.addEventListener(z,B,{passive:!0});let L=new ResizeObserver(P);L.observe(n);let N=new IntersectionObserver(F=>{w=F[0].isIntersecting,m.go()});return N.observe(n),m.drag=()=>!!M,m.show=()=>{P(),R(.016),S(),n.append(c),m.go()},m.dispose=()=>{if(!m.dead){m.dead=!0,L.disconnect(),N.disconnect();for(let[F,z,B]of I)F.removeEventListener(z,B);m.free?.(),h.traverse(F=>{F.geometry?.dispose(),F.material?.dispose?.(),F.skeleton?.dispose()}),l.dispose(),c.remove()}},m}var Kr=n=>(n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,n);function qm(n){let t=[],e=n.map(([s,r,o,a],c)=>{let l=new V(r,o,a);s>=0&&l.add(t[s]),t.push(l);let h=new $i;return h.matrixAutoUpdate=h.matrixWorldAutoUpdate=!1,h.matrixWorld.makeTranslation(l.x,l.y,l.z),h}),i=new ps(e,t.map(s=>new Gt().makeTranslation(-s.x,-s.y,-s.z)));return{at:t,node:e,sk:i,skin:(s,r)=>{let o=Kr(new ds(s,r));return o.bindMode=So,o.bind(i,Uc),o.matrixAutoUpdate=o.matrixWorldAutoUpdate=!1,o}}}function Ym(n,t,e){let i=Wm(),s={mad:0,hit:9,hx:0,angry:!1},r=0,o=0,a=0,c=0,l=0,h=0,f=2,u=-1,d=-9,m=0,v=0,p=0,g=_=>{let w=n.cv.getBoundingClientRect();w.width&&(m=(_.clientX-w.left)/w.width*2-1,v=1-(_.clientY-w.top)/w.height*2,d=p)};return addEventListener("pointermove",g,{passive:!0}),s.off=()=>removeEventListener("pointermove",g),s.poke=()=>{s.hit=0;let _=Math.random()<.5?-1:1;s.hx=_,e.flinch(_*.8,-1,.8)},s.look=(_,w)=>{m=_,v=w,d=p},e.ext=()=>{let _=new Pe,w=(b,A,M)=>{e.q[b].multiply(_.setFromAxisAngle(Zm,A)).multiply(_.setFromAxisAngle(Jm,M))};w(3,c*.3,a*.3),w(4,c*.7,a*.6)},s.step=_=>{p+=_,s.hit+=_;let w=p-d>4,b,A;w?(b=Math.sin(p*.43)*.35,A=Math.sin(p*.31)*.1):(b=Math.atan2(m*1.1,1.5),A=-Math.atan2((v-.35)*.9,1.7));let M=Hm(n.yaw);b=Math.abs(M)<1.5||w?Ei(Hm(b-(w?0:M)),-1.1,1.1):0,A=Ei(A,-.4,.4);let x=Math.max(1,Math.ceil(_/.017)),S=_/x;for(let I=0;I<x;I++)r+=((b*.86-a)*46-r*9.5)*S,o+=((A*.8-c)*46-o*9.5)*S,a+=r*S,c+=o*S;let P=1-Math.exp(-_*22);l+=(Ei((b-a)*.9,-.42,.42)-l)*P,h+=(Ei((A-c)*.9,-.3,.3)-h)*P,t.uEye.value.set(l,h),(f-=_)<0&&(f=Math.random()<.15?.22:1.8+Math.random()*3.4,u=0);let R=0;u>=0&&(u+=_,R=Math.sin(Ei(u/.17,0,1)*Math.PI),u>.17&&(u=-1)),i&&(R=0),s.hit<.5&&(R=Math.max(R,1-Ei((s.hit-.28)/.22,0,1))),t.uLid.value=R,t.uShut.value=Ei((R-.3)*3,0,1);let D=s.hit<.35?0:s.angry?1:s.hit<2.4?.7:0;s.mad+=(D-s.mad)*Math.min(1,_*7),t.uMad.value=s.mad},s}var Zm=new V(1,0,0),Jm=new V(0,1,0);function $m(n,t,e){let i=n.h.it||{},s={};for(let l of i.parts||[])s[l.name]={rest:As(l.at),end:l.end};let r=n.g.map(l=>{let h={g:l,name:l.name,...s[l.name],k:0};if(l.name.endsWith("_lash")){let u=h.end/5;if(!l.bi){l.bi=new Uint8Array(l.n*4),l.bw=new Uint8Array(l.n*4);for(let d=0;d<l.n;d++){let m=Ei(l.pos[d*3+2]/u,0,5),v=Math.min(m|0,4),p=Math.round((m-v)*255);l.bi[d*4]=v,l.bi[d*4+1]=v+1,l.bw[d*4]=255-p,l.bw[d*4+1]=p}}h.bones=Array.from({length:6},()=>{let d=new $i;return d.matrixAutoUpdate=d.matrixWorldAutoUpdate=!1,d}),h.o=Kr(new ds(ki(l,!0),t(l))),h.o.bindMode=So,h.o.bind(new ps(h.bones,h.bones.map((d,m)=>new Gt().makeTranslation(0,0,-u*m))),Uc)}else h.o=Kr(new Ye(ki(l,!1),t(l)));return h.o.matrixAutoUpdate=h.o.matrixWorldAutoUpdate=!1,h}),o=(l,h)=>{if(!l.g.pos2||Math.abs(h-l.k)<.001)return;l.k=h;let f=l.o.geometry.attributes.position,u=l.o.geometry.attributes.normal,{rest:d,pos2:m,nor0:v,nor2:p}=l.g;for(let g=0;g<d.length;g++)f.array[g]=d[g]+(m[g]-d[g])*h,u.array[g]=v[g]+(p[g]-v[g])*h;f.needsUpdate=u.needsUpdate=!0},a=i.fire&&e?Vm(e,.15,.6):null,c=i.fire&&new Gt().makeTranslation(...i.fire);return{list:r,fire:a,head:c,put(l,h,{live:f=null,chain:u=null,aiming:d=!1,left:m=null}={}){let v=u?.places();a&&a.o.matrixWorld.multiplyMatrices(h,l).multiply(c);for(let p of r){let g=p.o.matrixWorld,_=p.name;if(p.bones){v&&p.bones.forEach((w,b)=>w.matrixWorld.multiplyMatrices(h,v[b]));continue}if(p.end!==void 0){g.multiplyMatrices(h,v?.[_]||p.rest);continue}if(_==="line"){p.o.visible=!!m,m&&g.multiplyMatrices(h,m);continue}_==="ground"?p.o.visible=!1:_==="drawn"?p.o.visible=d:!_&&r.some(w=>w.name==="drawn")?p.o.visible=!d:_==="ArrowOne0"?p.o.visible=!!f?.at?.[_]:_.startsWith("Bolt_")&&(p.o.visible=!!f?.show?.[_]),g.multiplyMatrices(h,l),p.rest&&g.multiply(Du(f,_,p.rest)),o(p,f?.shape?.[_]||0)}},still(l){let h=r.filter(m=>m.end!==void 0),f=h.length?new Xr(h.map(m=>({name:m.name,at:m.rest,end:m.end}))):null;if(f)for(let m=0;m<240;m++)f.step(1/60,l);let u=l.clone().invert(),d=r.some(m=>m.name==="ground");this.put(Uc,Uc,{chain:f});for(let m of r)if(m.o.matrixWorldAutoUpdate=!0,m.name==="line"&&(m.o.visible=!1),d&&(m.o.visible=m.name==="ground"),m.bones){for(let v of m.bones)v.matrixWorld.premultiply(u);m.o.matrix.identity(),FM(m)}else m.o.matrix.copy(m.end!==void 0?m.o.matrixWorld.premultiply(u):m.o.matrixWorld)},free(){a?.free();for(let l of r)l.o.removeFromParent(),l.o.geometry.dispose(),l.o.skeleton?.dispose()}}}var FM=n=>{let{g:t}=n,e=n.o.geometry.attributes,i=new V,s=new V,r=new V,o=new Gt,a=n.end/5,c=new Float32Array(t.n*3),l=new Float32Array(t.n*3);for(let h=0;h<t.n;h++){i.set(0,0,0),s.set(0,0,0);for(let f=0;f<2;f++){let u=t.bi[h*4+f],d=t.bw[h*4+f]/255;d&&(o.copy(n.bones[u].matrixWorld),i.addScaledVector(r.fromArray(t.pos,h*3).setZ(r.z-a*u).applyMatrix4(o),d),s.addScaledVector(r.fromArray(t.nor,h*3).transformDirection(o),d))}i.toArray(c,h*3),s.normalize().toArray(l,h*3)}n.o=Kr(new Ye(ki({...t,pos:c,nor:l},!1),n.o.material)),n.g={...t,pos:c,nor:l}};async function OM(n,{base:t="m3d",v:e,id:i}){let s=await Xm(t,e),r=s.items[i];if(!r)throw new Error("\u6CA1\u6709\u8FD9\u4EF6 "+i);let o=r.k==="wear",a=await ef(t,s,i,o&&!r.shield),c=!Wm(),l=null,h=nf(n,{label:`${r.name}\u7684 3D \u6A21\u578B\uFF0C\u62D6\u52A8\u65CB\u8F6C`,floor:!1,tilt:.2,tilts:[-1.3,1.3],yaw:.55,step(S,P){c&&!P.drag()&&(P.yaw+=S*.55),l?.step(S)}}),f=Ur(S=>`${t}/t${S}.webp?v=${s.fp}`,h.gl.capabilities.getMaxAnisotropy()),u=new V(9,9,9),d=new V(-9,-9,-9),m=new V,v=new Sn,p=o?null:$m(a,S=>Gs(s.mats[S.mat],f.get,s.det),S=>`${t}/fire${S}.webp?v=${s.fp}`),g=(S,P)=>{for(let R=0;R<P.n;R++)m.fromArray(P.pos,R*3),S&&m.applyMatrix4(S),u.min(m),d.max(m)};if(o)for(let S of a.g)a.h.parts?.[S.pt].o||(v.add(Kr(new Ye(ki(S,!1),Gs(s.mats[S.mat],f.get,s.det)))),g(null,S));let _=o?!1:(S=>S[5]-S[2]>Math.max(S[3]-S[0],S[4]-S[1])*1.6||(a.h.it?.place||a.h.it?.wield)&&S[4]-S[1]<.5*Math.min(S[3]-S[0],S[5]-S[2]))(a.h.it?.bb||[0,0,0,1,1,1]),w=_?new Gt().makeRotationZ(-.5).multiply(new Gt().makeRotationX(-Math.PI/2)):new Gt;if(p){p.still(w);for(let S of p.list)v.add(S.o),S.o.visible&&g(S.o.matrix,S.g);if(l=p.fire){l.o.matrix.copy(p.head),l.o.matrixWorldAutoUpdate=!0,v.add(l.o);let S=new V(0,.8,0).transformDirection(w.clone().invert()).multiplyScalar(.8);m.set(...a.h.it.fire).add(S),u.min(m),d.max(m),await l.ready}}let b=u.clone().add(d).multiplyScalar(-.5),A=d.clone().sub(u),M=1/Math.max(A.x,A.y,A.z,.08);v.position.copy(b);let x=new Sn;if(x.add(v),_){x.rotation.set(-Math.PI/2,0,0);let S=new Sn;S.add(x),S.rotation.z=-.5;let P=new Sn;P.add(S),P.scale.setScalar(M),h.turn.add(P)}else x.scale.setScalar(M),h.turn.add(x);if(h.want={y:0,h:1.16,w:.58},h.view={...h.want},h.free=()=>f.dispose(),await f.ready(),h.dead)throw 0;return h.show(),{cv:h.cv,toggleSpin(){return c=!c,h.wakeUp(),c},togglePause:h.pause,reset(){h.yaw=.55,h.tilt=.2,h.vel=0,h.fit(),h.redraw()},snap:h.snap,dispose:h.dispose,S:h}}var Km=(n,t)=>{let e=t<1.4?Math.exp(-t*4.2):0,i=1-e*.16*Math.cos(t*22),s=(2-i)**.5;return n.makeScale(s,i,s).setPosition(0,t<.42?Math.sin(t/.42*Math.PI)*.1:0,0)};async function BM(n,{url:t,id:e}){let i=Lc(await fetch(t).then(I=>{if(!I.ok)throw I.status;return I.arrayBuffer()})),{h:s,g:r,lid:o}=i.rat(e),a=qm(s.bones.map(I=>I.slice(0,4))),c=Uo(s.brow),l=new Jr({seed:2.4}),h={},f=new na(a.at),u="idle",d=0,m=0,v=nf(n,{label:"3D \u9F20\u4EBA\u6A21\u578B\uFF0C\u62D6\u52A8\u65CB\u8F6C\uFF0C\u70B9\u4E00\u4E0B\u6233\u5B83",yaw:.25,click:()=>D.setPose("poke"),step(I){m+=I;let L=0;for(;m>=1/60&&L++<4;)m-=1/60,d+=((u==="walk"?2:0)-d)*Math.min(1,1/60*8),d<.01&&(d=0),l.step(1/60,{speed:d}),f.step(1/60,l,d);L>4&&(m=0),h.step(I)}});Object.assign(h,Ym(v,c,l));let p=Fo(c,{lid:o}),g=Ur(i.tex,v.gl.capabilities.getMaxAnisotropy()),_=new Map,w=1.1,b=.5;for(let I of r){if(I.name.endsWith("0"))continue;let L=I.name.startsWith("fur");!L&&!_.has(I.mat)&&_.set(I.mat,Gs(i.mats[I.mat],g.get)),v.scene.add(a.skin(L?ea(I):ki(I,!0),L?p:_.get(I.mat)));for(let N=0;N<I.n;N+=5)w=Math.max(w,I.pos[N*3+1]+.04),b=Math.max(b,Math.abs(I.pos[N*3])+.1)}let A=I=>new Pe(...s.bones[I].slice(7)),M=[A(5),A(6)],x=l.ext,S=new Pe;l.ext=I=>{x(I);let L=Math.sin(I.phase)*I.moving*.6;for(let[N,F,z]of[[5,0,1],[7,0,-1],[6,1,1],[8,1,-1]]){let B=M[F];I.q[N].set(B.x,z*B.y,z*B.z,B.w),F||I.q[N].multiply(S.setFromAxisAngle(Zm,L*z))}},v.want={y:w/2,h:w*1.13,w:b},v.view={...v.want};let P=new Gt,R=new Gt;if(v.sync=()=>{Km(P,h.hit).premultiply(v.turn.matrixWorld),R.copy(P).multiply(l.root);for(let I=0;I<22;I++)a.node[I].matrixWorld.copy(R).multiply(l.g[I]);f.write(a.node,R)},v.free=()=>{h.off(),p.dispose();for(let I of _.values())I.dispose();g.dispose()},await g.ready(),v.dead)throw 0;let D={setPose(I){I==="poke"?h.poke():(u=I==="walk"?I:"idle",h.angry=I==="mad"),v.wakeUp()},togglePause:v.pause,snap:v.snap,cv:v.cv,dispose:v.dispose,S:v,mind:h};return v.show(),D}async function zM(n,{base:t="m3d",v:e}={}){let i=await Xm(t,e),s=await ef(t,i,"bare",!0),r=qm(i.bones),o=Uo(s.h.brow),a=new Jr({seed:2.4}),c={},l="idle",h=0,f=0,u=0,d=nf(n,{label:"3D \u9F20\u4EBA\u8BD5\u8863\u95F4\uFF0C\u62D6\u52A8\u65CB\u8F6C\uFF0C\u70B9\u4E00\u4E0B\u6233\u5B83",click:()=>Ce.setPose("poke"),yaw:.32,step(J){m+=J;let At=0;for(;m>=1/60&&At++<4;)m-=1/60,Xt(1/60);At>4&&(m=0),c.step(J),N?.P.fire&&(N.P.fire.tall(d.cv.height),N.P.fire.step(J,v.set(Math.sin(d.yaw),0,Math.cos(d.yaw)).multiplyScalar(f)))}}),m=0,v=new V,p=Ur(J=>`${t}/t${J}.webp?v=${i.fp}`,Math.min(8,d.gl.capabilities.getMaxAnisotropy())),g=new Map,_=J=>(g.has(J)||g.set(J,Gs(i.mats[J],p.get,i.det)),g.get(J));Object.assign(c,Ym(d,o,a));let w=new me,b=new me,A=Fo(o,{lid:w,belly:b}),M=s.g.map(J=>{let At=r.skin(ea(J),A);return d.scene.add(At),{g:J,s:At}}),x=M.filter(J=>J.g.name==="skin"),S={skin:x.map(J=>J.g),more:M.filter(J=>J.g.name!=="skin").map(J=>J.g)},P=M.filter(J=>J.g.name==="brow").map(J=>J.g),R=x.map(J=>J.s.geometry.index),D=J=>{let At=i.furs[J]||i.furs[0];w.setRGB(...At.rgb.map(Jt=>.8*Jt**2.2)),b.setRGB(...At.rgb);for(let{g:Jt,s:Ee}of M)if(Jt.fur){let U=Ee.geometry.attributes.aCol;U.array=Jt.fur[J]||Jt.fur[0],U.needsUpdate=!0}d.redraw()};D(0);let I=new Map,L=new Map,N=null,F=null,z=null,B=[null,null],$=new na(r.at),G=async(J,At)=>(L.has(J)||L.set(J,ef(t,i,J,At).catch(Jt=>{throw L.delete(J),Jt})),L.get(J));function K(){let J=[...I.values()].filter(U=>!U.shield),At=zm(S,[...I.values()]);x.forEach((U,Vt)=>{U.s.geometry.setIndex(At.skin[Vt]===U.g.idx?R[Vt]:Ic(At.skin[Vt],U.g.n))});for(let U of J)U.g.forEach((Vt,Ut)=>{let Wt=U.m[Ut];Wt.visible=!Vt.off,Wt.draw!==Vt.draw&&(Wt.draw=Vt.draw,Wt.geometry.setIndex(Vt.draw===Vt.idx?Wt.full:Ic(Vt.draw,Vt.n))),Wt.geometry.attributes.position.needsUpdate=!0,Wt.geometry.attributes.normal.needsUpdate=!0});let Jt=J.some(U=>U.it.ears),Ee=J.some(U=>U.it.mask);for(let{g:U,s:Vt}of M)U.name==="ear"?Vt.visible=!Jt:U.name==="whisk"?Vt.visible=!Ee:U.name==="brow"&&(Vt.visible=!Ee&&!J.some(Ut=>Ut.it.brow?.[U===P[0]?0:1]));a.dress(At),F=[...I.values()].find(U=>U.shield)||null,F&&(z=new Gt().makeRotationX(At.back.lean).setPosition(0,At.back.y,-At.back.off).multiply(new Gt().makeRotationY(Math.PI))),st()}function st(){let J=1.12,At=.5;for(let Vt of I.values())if(!Vt.it.shield){for(let Ut of Vt.g)if(!Ut.off)for(let Wt=0;Wt<Ut.n;Wt+=9)J=Math.max(J,Ut.pos[Wt*3+1]+.03),At=Math.max(At,Math.abs(Ut.pos[Wt*3])+.1)}let Jt=N?.to?N:null,Ee=[...B,N&&!N.to?N:null].filter(Boolean),U=Jt?[Jt,...Ee]:Ee;if(U.length){let Vt=new Jr({seed:2.4,...a.gown}),Ut=new V,Wt=new Gt,Q=Jt?.it||null,re=l==="swing"&&Q,Lt=re&&Q.place,Ft=Math.ceil(60*(Lt?Math.min(2.2,Uu(Q)):re?1.2:1.5));for(let T of Ee)Vt.hang(T.it.hang.slot,T.it);Vt.take(Q);let C=0;for(let T=0;T<Ft;T++)if(Vt.step(1/60,Lt?{act:_c(Q,T/60)}:re?Yu(T/60,...Pt(Q)):{}),!(T<Ft*(re?0:.8)||T%3))for(let Y of U){let at=Vt.item===Y.it?Vt.held:Vt.hungAt(Y.it.hang?.slot);if(!at)continue;let nt=Y.it.bb;for(let pt=0;pt<8;pt++)Ut.set(nt[pt&1?3:0],nt[pt&2?4:1],nt[pt&4?5:2]).applyMatrix4(at),J=Math.max(J,Ut.y+.04),C=Math.max(C,Math.hypot(Ut.x,Ut.z)+.05);Y.it.fire&&(Ut.set(...Y.it.fire).applyMatrix4(at),J=Math.max(J,Ut.y+(re?.5:.95)),C=Math.max(C,Math.hypot(Ut.x,Ut.z)+.2))}At=Math.max(At,Math.min(C,re?1.25:.95))}d.want={y:J/2,h:J*1.13,w:At}}let ht=()=>B.find(J=>J&&J===Z)||B.find(Boolean)||null,Pt=J=>J?.wield?[J.wind,J.swing]:[.12,.348],Z=null,ot=J=>{let At=I.get(J);if(At){for(let Jt of At.m)Jt.removeFromParent(),Jt.geometry.dispose();I.delete(J)}},ut=()=>{if(!N)return;let J=N;N=null,J.P.free(),a.drawSlot=-1,a.take(null),J.it.hang&&a.hung[J.it.hang.slot]?.it===J.it&&a.hang(J.it.hang.slot,null)},It=J=>{let At=B[J];At&&(B[J]=null,At.P.free(),a.hang(J,null))},j=new V,vt=new Pe;function Xt(J){h+=J,f+=((l==="walk"?2:0)-f)*Math.min(1,J*8),f<.01&&(f=0);let At={speed:f},Jt=N?.it;if(N&&N.u!==N.to){let Ee=Jt.hang.slot;N.u=Ei(N.u+(N.to?J:-J)/zu(Ee),0,1),N.to&&N.u>.9999&&(N.u=1),a.carry(Jt,N.u,!N.to),h=0,N.u===0&&(B[Ee]=Z=N,N=null)}l==="swing"&&(!N||N.u===1)&&(Jt?.place?At={speed:0,act:_c(Jt,h)}:At={speed:0,...Yu(h,...Pt(Jt))}),a.eye=j.copy(d.cam.position).setY(d.cam.position.y-.55).normalize().applyAxisAngle(Jm,-d.yaw).applyQuaternion(vt.setFromRotationMatrix(a.root).invert()),a.shieldUp=!!F&&l==="swing"&&(!Jt||Jt.wield===1||Jt.wield===3),a.step(J,At),$.step(J,a,f)}let Rt=new Gt,ee=new Gt,ue=new Gt,Qt=new Gt,Ue=oi(113*Math.PI/180).multiply(oi(-Math.PI/2));d.sync=()=>{Km(Rt,c.hit).premultiply(d.turn.matrixWorld),ee.copy(Rt).multiply(a.root);for(let J=0;J<22;J++)r.node[J].matrixWorld.copy(ee).multiply(a.g[J]);$.write(r.node,ee);for(let J of[N,...B])if(J){let At=a.item===J.it,Jt=At?a.held:a.hungAt(J.it.hang.slot);Jt&&J.P.put(Jt,Rt,{live:At?a.live:null,chain:a.dangles.get(J.it),aiming:At&&a.aimKind===3,left:Qt.multiplyMatrices(a.handL,Ue)})}if(F){a.shieldInHand?ue.copy(ee).multiply(a.shield):ue.copy(ee).multiply(a.g[2]).multiply(z);for(let J of F.m)J.matrixWorld.copy(ue)}};let ye=J=>(J.matrixAutoUpdate=J.matrixWorldAutoUpdate=!1,Kr(J)),be=0,jt=()=>Ce.onchange?.(),Ce={items:i.items,furs:i.furs,async equip(J){let At=i.items[J];if(!At||At.k==="wear_other")return!1;let Jt=++be;if(I.has(J))return ot(J),K(),d.redraw(),!1;if(N?.id===J)return ut(),st(),d.redraw(),jt(),!1;let Ee=B.findIndex(U=>U?.id===J);if(Ee>=0)return It(Ee),st(),d.redraw(),jt(),!1;if(At.k==="wear"){let U=await G(J,!At.shield);if(d.dead||I.has(J))return I.has(J);for(let[Ut,Wt]of[...I])Wt.it.slots.some(Q=>At.slots.includes(Q))&&ot(Ut);let Vt=U.w??={id:J.slice(5),slot:At.slot,it:At,shield:!!At.shield,cover:U.h.cover,parts:U.h.parts,g:U.g};if(Vt.m=U.g.map(Ut=>{let Wt=ki(Ut,!At.shield),Q=At.shield?ye(new Ye(Wt,_(Ut.mat))):r.skin(Wt,_(Ut.mat));return Q.visible=!1,Q.full=Wt.index,Q.draw=Ut.idx,d.scene.add(Q),Q}),I.set(J,Vt),await p.ready(),d.dead||!I.has(J))return!1;for(let Ut of Vt.m)Ut.visible=!0;K()}else{let U=await G(J,!1);if(d.dead||Jt!==be)return!1;let Vt=$m(U,Wt=>_(Wt.mat),Wt=>`${t}/fire${Wt}.webp?v=${i.fp}`);if(await Promise.all([p.ready(),Vt.fire?.ready]),d.dead||Jt!==be)return Vt.free(),!1;ut();let Ut=N={id:J,it:U.h.it,u:1,to:1,P:Vt};for(let Wt of Ut.P.list)d.scene.add(Wt.o);Vt.fire&&d.scene.add(Vt.fire.o),a.take(Ut.it),h=0;for(let Wt=0;Wt<40;Wt++)Xt(1/60);st()}return d.redraw(),jt(),!0},clearAll(){for(let J of[...I.keys()])ot(J);ut(),It(0),It(1),K(),d.redraw(),jt()},equipped:()=>[...I.keys(),...[N,...B].filter(Boolean).map(J=>J.id)],stow(){if(N&&N.to===0)N.to=1;else if(N){if(!N.it.hang)return;B[N.it.hang.slot]&&It(N.it.hang.slot),N.to=0,l==="swing"&&(l="idle")}else{let J=ht();if(!J)return;B[J.it.hang.slot]=null,N=J,J.to=1}h=0,st(),d.wakeUp(),jt()},pose:()=>c.angry?"mad":l,onchange:null,stowable:()=>N?N.to===0?"draw":N.it.hang?"stow":"":ht()?"draw":"",setFur:D,setPose(J){if(J==="poke"){c.poke(),d.wakeUp();return}J==="swing"&&!N&&ht()?Ce.stow():J==="swing"&&N&&(N.to=1),l=J==="walk"||J==="swing"?J:"idle",c.angry=J==="mad",h=0,st(),d.wakeUp(),jt()},togglePause:d.pause,snap:d.snap,cv:d.cv,dispose:d.dispose,S:d,mover:a,mind:c};return d.free=()=>{c.off(),p.dispose(),A.dispose();for(let J of g.values())J.dispose()},K(),d.view={...d.want},d.show(),Ce}var Qm={tenant0:"\u4F43\u519C",citizen0:"\u5E02\u6C11",tenant1:"\u6234\u515C\u5E3D\u7684\u4F43\u519C",guard:"\u536B\u5175",lord:"\u9886\u4E3B",noble1:"\u8D35\u65CF",merchant1:"\u5546\u4EBA",citizen1:"\u6234\u7EFF\u5E3D\u7684\u5E02\u6C11"},kM=["tenant0","citizen0","tenant1","guard","lord","noble1","merchant1","citizen1"],jm="ratfolk-grudge",xn=(n,t,e)=>n<t?t:n>e?e:n,We=(n,t)=>n+Math.random()*(t-n),VM=()=>{try{return JSON.parse(localStorage.getItem(jm))||{}}catch{return{}}},GM=n=>{try{localStorage.setItem(jm,JSON.stringify(n))}catch{}};async function IT(n,{url:t,say:e}){let i=matchMedia("(prefers-reduced-motion:reduce)").matches,s=matchMedia("(max-width:760px)").matches,r=document.createElement("canvas");r.setAttribute("aria-hidden","true");let o=new Lr({canvas:r,alpha:!0,antialias:!0,powerPreference:"high-performance"});o.outputColorSpace=fn,o.toneMapping=Nn,o.shadowMap.enabled=!0,o.shadowMap.type=Qi;let a=await fetch(t).then(y=>{if(!y.ok)throw y.status;return y.arrayBuffer()}),c=Lc(a),l=Ur(c.tex,s?2:4),h=new Map,f=y=>(h.has(y)||h.set(y,Gs(c.mats[y],l.get)),h.get(y)),u=new Ds,d=new dn(24,1,.1,30),m=tc(u,{shadow:s?1024:2048}),v=VM(),p=[],g=new V(0,.82,.04);for(let y of kM){let{h:H,g:dt,lid:mt}=c.rat(y),Ot=Uo(H.brow),ce=Fo(Ot,{lid:mt}),Yt=W=>(W.castShadow=W.receiveShadow=!0,W.frustumCulled=!1,W),qt=H.bones.map(()=>new $i),Ne=[],we=[];H.bones.forEach((W,X)=>{let q=new V(W[1],W[2],W[3]);W[0]>=0&&(q.add(we[W[0]]),qt[W[0]].add(qt[X])),we.push(q),Ne.push(new Gt().makeTranslation(-q.x,-q.y,-q.z))});let Bn=H.bones.map(W=>new Pe(W[7],W[8],W[9],W[10])),nn=new Sn,Ve=new ps(qt,Ne);nn.add(qt[0]),u.add(nn),H.bones.forEach((W,X)=>{qt[X].position.set(W[4],W[5],W[6]),qt[X].quaternion.copy(Bn[X])});let De=new V(9,9,9),Fe=new V(-9,-9,-9),sn=new V;for(let W of dt)if(W.name==="cap")for(let X=0;X<W.n;X++)sn.fromArray(W.pos,X*3),De.min(sn),Fe.max(sn);let vn=De.clone().add(Fe).multiplyScalar(.5),Je=new Sn,_n=[],jn=[];Je.position.copy(vn).sub(we[4]),qt[4].add(Je);for(let W of dt){let X=W.name.startsWith("fur"),q=X?ea(W):ki(W,!0),gt=X?ce:f(W.mat),Et=Yt(new ds(q,gt));if(Et.bind(Ve,new Gt),nn.add(Et),W.name.endsWith("0")&&jn.push(Et),W.name.endsWith("1")&&_n.push(Et),W.name==="cap"){_n.push(Et);let xt=Yt(new Ye(q,gt));xt.position.copy(vn).negate(),Je.add(xt)}}let E={m:Je,rest:Je.position.clone(),hh:(Fe.y-De.y)/2,on:!0,v:new V,w:new V,still:0,don:1,p0:new V,q0:new Pe,show(){let W=E.on&&E.don>=1;for(let X of _n)X.visible=W;for(let X of jn)X.visible=!W;Je.visible=!W&&nn.visible}};p.push({id:y,u:Ot,hat:E,mode:"stand",A:new V,B:new V,vA:new V,vB:new V,tw:0,vt:0,f:0,t:0,rest:0,think:0,walk:0,gait:0,combo:0,lastHit:-9,look:null,la:0,lb:0,glare:0,gl:0,gn:null,bones:qt,base:Bn,root:nn,s:1,ph:We(0,9),yaw:0,pit:0,vy:0,vp:0,ey:0,ep:0,gy:We(-.7,.7),gp:0,blink:We(1,4),bt:-1,mad:v[y]?.8:0,hit:9,hx:0,hz:0,alarm:0,wake:9e9,glance:0,tgt:new V,hd:new V})}let _=n.parentElement,w=0,b=0,A=0,M=0,x=!1,S=new V,P=new V,R={wide:[[-2.72,-.5],[-2.02,-.1],[-1.32,-.42],[-.66,.1],[.06,.4],[.82,.1],[1.5,-.38],[2.2,-.08]],tall:{lord:[.02,.5],guard:[-.7,.2],noble1:[.74,.16],tenant1:[-.38,-.55],merchant1:[.42,-.55],citizen0:[-1.1,-.6],citizen1:[1.14,-.6]}};function D(){let y=n.clientWidth,H=n.clientHeight,dt=Math.max(0,Math.round(n.getBoundingClientRect().top-_.getBoundingClientRect().top)),mt=Math.max(0,Math.round(_.getBoundingClientRect().bottom-n.getBoundingClientRect().bottom));if(!y||!H||y===w&&H===b&&dt+mt===A)return;w=y,b=H,A=dt+mt,r.style.cssText=`top:${-dt}px;height:${H+dt+mt}px`,o.setPixelRatio(M?1:Math.min(devicePixelRatio||1,s?1.75:2)),o.setSize(y,H+dt+mt,!1);let Ot=y/H;x=Ot<1.7,d.aspect=Ot,p.forEach((qt,Ne)=>{let we=x?R.tall[qt.id]:R.wide[Ne];qt.root.visible=!!we,qt.hat.show(),we&&(qt.ox=we[0],qt.oz=we[1],(qt.x===void 0||qt.mode==="stand"&&qt.hat.on)&&(qt.x=we[0],qt.z=we[1]))});let ce=x?1.5:1.36,Yt=Math.max(ce/2/Math.tan(d.fov*Math.PI/360),x?1.8/2/Math.tan(d.fov*Math.PI/360)/Ot:0);S.set(0,x?.6:.56,0),P.set(S.x,x?1.5:1.02,Yt+(x?.35:.3)),d.setViewOffset(y,H,0,-dt,y,H+dt+mt),d.updateProjectionMatrix()}{let y=new ResizeObserver(D);y.observe(n),y.observe(_)}D();let I=new se(0,.1),L=new V,N=new Mo,F=-9,z=0,B=new se,$=null,G=y=>{let H=r.getBoundingClientRect();I.set((y.clientX-H.left)/H.width*2-1,1-(y.clientY-H.top)/H.height*2),F=z};addEventListener("pointermove",G,{passive:!0}),addEventListener("pointerdown",G,{passive:!0});let K=()=>{N.setFromCamera(I,d);let y=null,H=9e9,dt=new Ui;for(let mt of p)if(mt.root.visible&&mt.mode!=="rush")for(let[Ot,ce]of[[1,.29],[0,.31]]){st(mt)?dt.center.copy(Ot?mt.B:mt.A):dt.center.set(mt.root.position.x,Ot?.9:.45,mt.root.position.z),dt.radius=ce;let Yt=N.ray.intersectSphere(dt,L);if(Yt){let qt=Yt.distanceTo(d.position);qt<H&&(H=qt,y={r:mt,head:!!Ot,x:Yt.x,y:Yt.y})}}return y},st=y=>y.mode==="held"||y.mode==="fly"||y.mode==="up",ht=!1,Pt=0,Z=0,ot=null,ut=null,It=0,j=y=>Qm[y.id],vt={lord:"\u738B\u51A0",guard:"\u5934\u76D4",tenant0:"\u8349\u5E3D",tenant1:"\u515C\u5E3D"},Xt=y=>{ht=!0,e(y)},Rt=y=>{for(let H of p){if(H===y)continue;let dt=Math.hypot(H.x-y.x,H.z-y.z);H.look=y,H.la=z+.08+dt*.07,H.lb=H.la+We(.7,1.2),H.glare=H.lb+2.6}},ee=y=>{let H=(v[y.id]||0)+1;return v[y.id]=H,GM(v),H},ue=(y,H,dt,mt)=>{let Ot=y.hat;Ot.on&&(Ot.on=!1,Ot.don=1,Ot.still=0,u.attach(Ot.m),Ot.v.set(H,dt,mt),Ot.w.set(We(-9,-3),We(-4,4),-H*3+We(-3,3)),y.think=z+We(1.6,2.6))},Qt=(y,H,dt,mt,Ot,ce,Yt)=>{if(!st(y)){let qt=y.root.position;y.A.set(qt.x,Math.max(.2,qt.y+.2),qt.z),y.B.set(qt.x,y.A.y+.64,qt.z+.02),y.tw=y.root.rotation.y,y.f=0}y.mode="fly",y.t=0,y.rest=0,y.vA.set(H,dt,mt),y.vB.set(Ot,ce,Yt),y.vt=We(-2,2)},Ue=y=>{Pt+=y,Pt>=10&&!Z&&!i&&Ee()};function ye(y){let H=y.r,dt=ee(H);H.combo=z-H.lastHit<2.6?H.combo+1:1,H.lastHit=z,H.hit=0,H.hx=xn((H.root.position.x-y.x)*3,-1,1),Rt(H);let mt=vt[H.id]||"\u5E3D\u5B50",Ot=H.hx*1.5||We(-.5,.5);st(H)?(Qt(H,Ot*.6,1.6,-.4,Ot,2.6,-.8),Xt(`${j(H)}\u90FD\u8EBA\u4E0B\u4E86\u4F60\u8FD8\u6253\uFF0C${dt} \u7B14\u4E86\u3002`)):y.head&&H.hat.on?(ue(H,Ot*1.3,We(3,3.8),We(-.7,.5)),Xt(`${j(H)}\u7684${mt}\u98DE\u4E86\u3002`)):H.combo>1||!H.hat.on?(Qt(H,Ot*.2,.9,.5,Ot,1.5,-3),Xt(dt<4?`${j(H)}\u88AB\u4F60\u6482\u5012\u4E86\u3002`:`${j(H)}\u53C8\u88AB\u6482\u5012\u4E86\uFF0C${dt} \u7B14\u90FD\u8BB0\u7740\u3002`)):Xt(dt===1?`${j(H)}\u8BB0\u4F4F\u4F60\u4E86\u3002`:`${j(H)}\uFF1A\u53C8\u662F\u4F60\u3002`),Ue(1.3)}let be=new V,jt=new V,Ce=()=>{let y=ut.h.r;ut.used=!0,!(y.mode==="rush"||Z)&&(Qt(y,0,0,0,0,0,0),y.mode="held",ot=y,y.hz=Math.max(y.B.z,.55),be.copy(y.B),jt.set(0,0,0),y.hit=9,ee(y),Rt(y),r.style.cursor="grabbing",Xt(`${j(y)}\u88AB\u4F60\u62CE\u8D77\u6765\u4E86\u3002`))},J=()=>{let y=ot;if(ot=null,!y)return;r.style.cursor="",jt.clampLength(0,6.5),y.mode="fly",y.t=0,y.rest=0;let H=jt.length();y.vB.set(jt.x,jt.y,H>1?-1.1:0),y.vA.set(jt.x*.65,jt.y*.7,H>1?-1:0),y.vt=jt.x*-1.2,It=0,y.thrown=H>1.6?z:-9,H>1.6?(Xt(`${j(y)}\u98DE\u51FA\u53BB\u4E86\u3002`),Ue(1.6)):Ue(.4)};r.addEventListener("pointermove",y=>{if(ot||ut){if(ut&&!ut.used){let H=Math.abs(y.clientX-ut.x),dt=Math.abs(y.clientY-ut.y);Math.hypot(H,dt)>8&&(y.pointerType==="touch"&&dt>H?ut=null:Ce())}return}y.pointerType==="mouse"&&(r.style.cursor=K()?"grab":"")},{passive:!0}),r.addEventListener("pointerdown",y=>{if(y.button||Z)return;G(y);let H=K();if(!H)return;ut={h:H,x:y.clientX,y:y.clientY,used:!1};try{r.setPointerCapture(y.pointerId)}catch{}let dt=ut;setTimeout(()=>{ut===dt&&!dt.used&&Ce()},190)}),r.addEventListener("pointerup",y=>{let H=ut;if(ut=null,ot)return J();H&&!H.used&&!Z&&ye(H.h)}),r.addEventListener("pointercancel",()=>{ut=null,J()}),r.addEventListener("touchmove",y=>{ot&&y.cancelable&&y.preventDefault()},{passive:!1}),r.addEventListener("contextmenu",y=>{(ot||ut)&&y.preventDefault()});let At=document.createElement("div");At.className="jail",At.setAttribute("aria-hidden","true"),_.append(At);let Jt={lord:[0,.98,0],guard:[-.5,1.08,0],noble1:[.52,1.1,.02],tenant1:[-.92,1.4,0],merchant1:[.94,1.42,0],citizen0:[-.27,1.62,.24],citizen1:[.3,1.66,.25],tenant0:[-.7,1.75,.3]};function Ee(){Z=z||.001,Pt=0,ut=null,J(),Xt(p.find(y=>y.id==="guard").mode==="stand"?"\u536B\u5175\uFF1A\u6309\u4F4F\u5B83\uFF01":"\u5168\u9547\uFF1A\u6309\u4F4F\u5B83\uFF01"),p.forEach(y=>{y.rd=y.id==="guard"?.45:.6+Math.abs(y.x)*.12+We(0,.12)})}let U=y=>{let H=z-Z,dt=U.n||0;if(H>2.5&&dt<1&&(U.n=1,At.textContent="\u4F60\u88AB\u6309\u4F4F\u4E86\u3002",At.classList.add("on")),H>4&&dt<2){U.n=2,At.textContent="\u5173\u4E09\u5929\u3002";for(let mt of p){mt.mode="stand",mt.x=mt.ox,mt.z=mt.oz,mt.f=0,mt.yaw=mt.pit=mt.vy=mt.vp=0,mt.hit=9,mt.combo=0;let Ot=mt.hat;Ot.on=!0,Ot.don=1,mt.bones[4].add(Ot.m),Ot.m.position.copy(Ot.rest),Ot.m.quaternion.identity(),Ot.m.scale.setScalar(1)}}H>5.5&&(U.n=0,Z=0,Pt=0,At.classList.remove("on"),Xt("\u653E\u4F60\u51FA\u6765\u4E86\u3002\u5B83\u4EEC\u53EF\u6CA1\u5FD8\u3002"))},Vt=0,Ut=p.filter(y=>v[y.id]),Wt=new Pe,Q=new Gn,re=new V,Lt=new V,Ft=(y,H,dt,mt,Ot)=>{Q.set(dt,mt,Ot),y.bones[H].quaternion.copy(y.base[H]).multiply(Wt.setFromEuler(Q))};function C(y){z+=y;let H=z-F;B.x+=((H<4?I.x:Math.sin(z*.13)*.5)-B.x)*Math.min(1,y*2),B.y+=((H<4?xn(I.y,-1,1.5):0)-B.y)*Math.min(1,y*2);let dt=xn(-n.getBoundingClientRect().top/innerHeight,-1,1);d.position.set(P.x+B.x*.34,P.y-B.y*.1+Math.max(0,dt)*.5,P.z),d.lookAt(S),d.updateMatrixWorld(),N.setFromCamera(I,d);let mt=(2.1-N.ray.origin.z)/N.ray.direction.z;re.copy(N.ray.direction).multiplyScalar(mt).add(N.ray.origin);let Ot=re.clone();if(H>6&&Ot.set(d.position.x,d.position.y-.15-Math.max(0,dt)*1.4,d.position.z),Z&&U(),Pt=Math.max(0,Pt-y*.22),Vt>.001&&(Vt*=Math.exp(-y*7),d.position.x+=Math.sin(z*71)*Vt,d.position.y+=Math.cos(z*83)*Vt,d.updateMatrixWorld()),ot){N.setFromCamera(I,d);let ce=(ot.hz-N.ray.origin.z)/N.ray.direction.z;re.copy(N.ray.direction).multiplyScalar(ce).add(N.ray.origin),re.y=Math.max(re.y,.3),Lt.copy(re).sub(be),y>0&&jt.lerp(Lt.divideScalar(y),1-Math.exp(-y*16)),be.copy(re)}for(let ce=Math.ceil(y/.0125),Yt=0;Yt<ce;Yt++)O(y/ce);for(let ce of p)ce.root.visible&&(et(ce,y),ct(ce,y,Ot,H))}let T=.2,Y=.25,at=.64,nt=new V,pt=new V,rt=new V,tt=new Pe,it=y=>(P.z-y)*Math.tan(d.fov*Math.PI/360)*d.aspect,_t=(y,H,dt)=>{let mt=Math.max(it(y.z)-dt,.5);y.x>mt&&(y.x=mt,H.x>0&&(H.x*=-.45)),y.x<-mt&&(y.x=-mt,H.x<0&&(H.x*=-.45)),y.z>1.25&&(y.z=1.25,H.z=Math.min(0,H.z)),y.z<-1.3&&(y.z=-1.3,H.z=Math.max(0,H.z))},Dt=(y,H,dt,mt,Ot)=>{if(H.y>=mt)return;H.y=mt;let ce=-dt.y;ce>0&&(dt.y=ce>.9?ce*.34:0);let Yt=Math.exp(-Ot*(ce>.9?14:7));dt.x*=Yt,dt.z*=Yt,y.vt*=Yt,ce>2.6&&(y.hit=Math.min(y.hit,.12),ce>3.2&&(Vt=Math.max(Vt,.012),ue(y,dt.x*.7+We(-.6,.6),We(1.6,2.6),dt.z*.6+We(-.3,.6))))};function O(y){for(let H of p){if(H.mode==="held"||H.mode==="fly"){let mt=H.mode==="held";nt.copy(H.A),pt.copy(H.B),H.vA.y-=8.5*y,mt||(H.vB.y-=8.5*y),mt&&(rt.copy(be).sub(H.B).multiplyScalar(18),rt.clampLength(0,11),H.vB.copy(rt),H.vA.multiplyScalar(Math.exp(-y*1.6))),H.A.addScaledVector(H.vA,y),H.B.addScaledVector(H.vB,y),rt.copy(H.B).sub(H.A);let Ot=rt.length()||1,ce=(Ot-at)/Ot;mt?H.A.addScaledVector(rt,ce):(H.A.addScaledVector(rt,ce*.5),H.B.addScaledVector(rt,-ce*.5)),y>0&&(H.vA.copy(H.A).sub(nt).divideScalar(y),H.vB.copy(H.B).sub(pt).divideScalar(y)),Dt(H,H.A,H.vA,T,y),mt||Dt(H,H.B,H.vB,Y,y),mt||(_t(H.A,H.vA,.2),_t(H.B,H.vB,.2)),H.tw+=H.vt*y;for(let Yt of p){if(Yt===H||!Yt.root.visible||Yt.mode==="rush"||Yt.mode==="held")continue;let qt=st(Yt);for(let[Ne,we,Bn]of[[H.A,H.vA,T],[H.B,H.vB,Y]])for(let nn of[0,1]){qt?rt.copy(nn?Yt.B:Yt.A):rt.set(Yt.root.position.x,nn?.84:.3,Yt.root.position.z),rt.subVectors(Ne,rt);let Ve=Bn+(nn?.22:.2),De=rt.length();if(De>Ve||De<1e-4)continue;rt.divideScalar(De);let Fe=we.length(),sn=-we.dot(rt);if(!qt&&!mt&&Fe>1.5&&sn>.6){Qt(Yt,we.x*.35,.7,we.z*.35-.2,we.x*.75,1.3,we.z*.75-.5),Yt.hit=0,Yt.hx=0,Yt.thrown=H.thrown,ee(Yt),Fe>2.6&&ue(Yt,we.x*.5,We(2,3),We(-.4,.6)),we.multiplyScalar(.72),z-H.thrown<3&&(It++,Ue(.8),Xt(It===1?`${j(H)}\u649E\u5012\u4E86${j(Yt)}\u3002`:`\u4E00\u4E0B\u6482\u5012 ${It} \u53EA\u3002`));break}qt&&Yt.mode==="fly"?((nn?Yt.B:Yt.A).addScaledVector(rt,-(Ve-De)*.5),mt||Ne.addScaledVector(rt,(Ve-De)*.5),sn>0&&((nn?Yt.vB:Yt.vA).addScaledVector(rt,-sn*.5),mt||we.addScaledVector(rt,sn*.5))):mt||(Ne.addScaledVector(rt,(Ve-De)*.5),sn>0&&we.addScaledVector(rt,sn))}}}let dt=H.hat;if(!dt.on){let mt=dt.m.position;dt.v.y-=8.5*y,mt.addScaledVector(dt.v,y),_t(mt,dt.v,.12);let Ot=dt.w.length();Ot>.01&&dt.m.quaternion.premultiply(tt.setFromAxisAngle(rt.copy(dt.w).divideScalar(Ot),Ot*y)),rt.set(0,1,0).applyQuaternion(dt.m.quaternion);let ce=1-Math.abs(rt.y),Yt=dt.hh+ce*.1;if(mt.y<Yt){mt.y=Yt;let qt=-dt.v.y;qt>0&&(dt.v.y=qt>.6?qt*.42:0);let Ne=Math.exp(-y*(qt>.6?8:3.5));dt.v.x*=Ne,dt.v.z*=Ne,dt.w.multiplyScalar(Math.exp(-y*5)),tt.setFromUnitVectors(rt,nt.set(0,rt.y<0?-1:1,0)).multiply(dt.m.quaternion),dt.m.quaternion.slerp(tt,1-Math.exp(-y*6))}dt.still=dt.v.length()<.25&&mt.y<Yt+.02?dt.still+y:0}}}function et(y,H){if(y.t+=H,Z&&!(U.n>1)&&z-Z>.35&&(y.mode==="stand"||y.mode==="walk"||y.mode==="pick")&&(y.mode="rush",y.t=0,y.sx=y.x,y.sz=y.z),y.mode==="fly")y.rest=y.vA.length()+y.vB.length()<.5&&y.A.y<.3?y.rest+H:0,(y.rest>(Z?.1:.75)||y.t>7)&&(y.mode="up",y.t=0,y.B0=(y.B0||new V).copy(y.B).sub(y.A).normalize(),y.tw=Mt(y.tw));else if(y.mode==="up"){let mt=ft(.1,.85,y.t);rt.copy(y.B0).lerp(nt.set(0,1,0),mt),rt.y<.02&&mt<.5&&(rt.y=.02),rt.normalize(),y.B.copy(y.A).addScaledVector(rt,at),y.A.y+=(T-y.A.y)*Math.min(1,H*8),y.t>.95&&(y.mode="stand",y.x=y.A.x,y.z=y.A.z,y.f=Mt(y.tw),y.think=z+We(.25,.7),y.combo=0,y.walk=0)}else if(y.mode==="stand"&&z>y.think&&!Z){let mt=Math.hypot(y.ox-y.x,y.oz-y.z)>.06;(!y.hat.on&&y.hat.still>.3||mt)&&(y.mode="walk",y.t=0)}if(y.mode==="walk"){let mt=y.hat,Ot=!mt.on&&mt.still>.1,ce=Ot?mt.m.position.x:y.ox,Yt=Ot?mt.m.position.z:y.oz,qt=ce-y.x,Ne=Yt-y.z,we=Math.hypot(qt,Ne);if(we<(Ot?.34:.03))Ot?(y.mode="pick",y.t=0):(y.x=ce,y.z=Yt,y.mode="stand",y.think=z+.4);else{if(qt/=we,Ne/=we,y.t<7)for(let Fe of p){if(Fe===y||!Fe.root.visible)continue;let sn=y.x-(st(Fe)?Fe.A.x:Fe.x),vn=y.z-(st(Fe)?Fe.A.z:Fe.z),Je=Math.hypot(sn,vn);if(Je<.62&&Je>.001&&we>.4){let _n=(.62-Je)/.62*2.2;qt+=sn/Je*_n-vn/Je*_n*.8,Ne+=vn/Je*_n+sn/Je*_n*.8}}let Bn=Math.hypot(qt,Ne)||1,nn=Math.atan2(qt,Ne),Ve=Mt(nn-y.f);y.f+=xn(Ve,-H*7,H*7);let De=Math.min(1,we*4+.25)*.95*Math.max(0,Math.cos(Ve));y.x+=qt/Bn*De*H,y.z+=Ne/Bn*De*H,y.walk+=(1-y.walk)*Math.min(1,H*8),y.gait+=H*11}}else if(y.mode==="pick"){let mt=y.hat;y.t>.42&&!mt.on&&(mt.on=!0,mt.don=0,y.bones[4].attach(mt.m),mt.p0.copy(mt.m.position),mt.q0.copy(mt.m.quaternion)),y.t>1&&(y.mode="stand",y.think=z+.25)}y.mode!=="walk"&&(y.walk*=Math.exp(-H*9),y.mode==="stand"&&Math.hypot(y.ox-y.x,y.oz-y.z)<.1&&(y.f+=Mt(-y.f)*Math.min(1,H*5)));let dt=y.hat;if(dt.show(),dt.on&&dt.don<1){dt.don=Math.min(1,dt.don+H/.5);let mt=ft(0,1,dt.don);dt.m.position.lerpVectors(dt.p0,dt.rest,mt),dt.m.position.y+=Math.sin(mt*Math.PI)*.16,dt.m.quaternion.copy(dt.q0).slerp(tt.identity(),mt)}}function ct(y,H,dt,mt){let Ot=st(y),ce=y.mode==="rush",Yt=ce?1:Ot?0:v[y.id]?Math.min(1,.78+.06*v[y.id]):0,qt,Ne;if(Ot?y.hd.copy(y.B):y.hd.set(y.x,.86*y.s,y.z+.1),Ot)qt=Math.sin(z*7+y.ph)*.5,Ne=Math.sin(z*5.3+y.ph)*.25;else if(z<y.wake&&!(F>0))qt=y.gy+Math.sin(z*.5+y.ph)*.12,Ne=Math.sin(z*.37+y.ph)*.08;else{let he=!ce&&(ot&&ot!==y?ot:y.look&&y.look!==y&&y.look.mode==="fly"&&z>y.la?y.look:null);ce?Lt.copy(d.position):!y.hat.on&&(y.mode==="walk"||y.mode==="pick")?Lt.copy(y.hat.m.position):he?Lt.copy(he.hd):y.look&&z>y.la&&z<y.lb?Lt.copy(y.look.hd):(Lt.copy(dt),!i&&mt>5&&(y.glance-=H)<0&&(y.glance=We(3,8),y.gl=z+We(.7,1.6),y.gn=p[Math.random()*p.length|0]),y.gl>z&&y.gn!==y&&y.gn.root.visible&&!Yt&&Lt.set(y.gn.x,.8,y.gn.z+.3));let ie=Lt.x-y.hd.x,ve=Lt.y-y.hd.y,qe=Lt.z-y.hd.z;qt=Mt(Math.atan2(ie,Math.abs(y.f)<.3?Math.max(.12,qe):qe)-y.f),Ne=-Math.atan2(ve,Math.hypot(ie,qe)+.35)}qt=xn(qt,-1.15,1.15),Ne=xn(Ne,-.42,.4);let we=i?60:46,Bn=i?16:9.5;y.vy+=((qt*.86-y.yaw)*we-y.vy*Bn)*H,y.vp+=((Ne*.8-y.pit)*we-y.vp*Bn)*H,y.yaw+=y.vy*H,y.pit+=y.vp*H;let nn=1-Math.exp(-H*22);y.ey+=(xn((qt-y.yaw)*.9,-.42,.42)-y.ey)*nn,y.ep+=(xn((Ne-y.pit)*.9,-.3,.3)-y.ep)*nn,y.u.uEye.value.set(y.ey,y.ep),(y.blink-=H)<0&&(y.blink=Math.random()<.15?.22:We(1.8,5.2),y.bt=0);let Ve=0;y.bt>=0&&(y.bt+=H,Ve=Math.sin(xn(y.bt/.17,0,1)*Math.PI),y.bt>.17&&(y.bt=-1)),y.hit+=H;let De=y.hit,Fe=De<1.4?Math.exp(-De*4.2):0;De<.5&&(Ve=Math.max(Ve,1-ft(.28,.5,De))),y.mode==="fly"&&y.rest>.05&&(Ve=1),y.mode==="up"&&(Ve=1-ft(.2,.5,y.t)),y.u.uLid.value=Ve,y.u.uShut.value=xn((Ve-.3)*3,0,1);let sn=z<y.glare&&z>y.lb?.55:0;y.mad+=(Math.max(De<.35||Ot?0:Yt,Ot?0:sn)-y.mad)*Math.min(1,H*7),y.u.uMad.value=y.mad;let vn=i?0:Math.sin(z*1.9+y.ph),Je=i?0:Math.sin(z*.7+y.ph*2),_n=Fe*Math.cos(De*19),jn=Math.sin(y.gait)*y.walk,E=Math.abs(Math.cos(y.gait))*y.walk,k=jn*.75,W=-jn*.75,X=Math.max(0,-jn)*.7,q=Math.max(0,jn)*.7,gt=0,Et=0,xt=0,Tt=0,Ht=jn*.07;if(Ot){rt.copy(y.B).sub(y.A).normalize(),y.root.quaternion.setFromUnitVectors(nt.set(0,1,0),rt).multiply(tt.setFromAxisAngle(nt.set(0,1,0),y.tw)),y.root.position.copy(y.A).addScaledVector(rt,-T),y.root.scale.setScalar(y.s);let he=y.mode==="held"?1:y.mode==="up"?.25:xn((y.vA.length()+y.vB.length())*.25,0,1),ie=z*(y.mode==="held"?13:17)+y.ph;k=Math.sin(ie)*.8*he-.15,W=-Math.sin(ie)*.8*he-.15,X=(.35+.35*Math.cos(ie))*he,q=(.35-.35*Math.cos(ie))*he,Et=-(.5+.5*Math.sin(ie*.9+1))*he,xt=.9*he+.25,gt=y.mode==="up"?Math.sin(xn(y.t/.95,0,1)*Math.PI)*.55:0,y.mode==="up"&&(k=W=-Math.sin(xn(y.t/.95,0,1)*Math.PI)*.9,X=q=-k*1.3)}else if(ce){let he=Jt[y.id],ie=xn((y.t-y.rd+.35)/.8,0,1),ve=Math.tan(d.fov*Math.PI/360),qe=P.x+he[0]*Math.min(1.25,he[1]*ve*d.aspect*.95),Bt=P.z-he[1],ln=ie*ie*(1.6-.6*ie),oe=ft(.55,1,ie),Vi=P.y-.9+he[2]-(x?.12:.02);ie>=1&&!y.slam&&(y.slam=1,y.st=z,Vt=Math.max(Vt,.03)),ie<1&&(y.slam=0);let $e=y.slam?Math.exp(-(z-y.st)*9)*Math.cos((z-y.st)*26):0;y.gait+=H*22*(1-oe),y.x=y.sx+(qe-y.sx)*ln,y.z=y.sz+(Bt-y.sz)*ln,y.f=Mt(y.f)*Math.exp(-H*9),y.root.position.set(y.x,Math.abs(Math.sin(y.gait))*.05*(1-oe)+Vi*oe+Math.sin(oe*Math.PI)*.12,y.z),y.root.rotation.set(.22*oe*(ie<1?1:.6),y.f,he[0]*-.18*oe+Math.sin(z*9+y.ph)*.03*oe),y.root.scale.set(1+$e*.14,1+$e*.1,1-$e*.35);let as=Math.sin(y.gait)*(1-oe),hi=y.id==="lord"||y.id==="noble1"?.6:1.1;k=as*hi-.3*oe,W=-as*hi-.3*oe,X=.5*oe,q=.5*oe,Et=-1.5*oe-.4+as*.4,xt=.75*oe}else{let he=De<.42?Math.sin(De/.42*Math.PI)*.13:0,ie=1-Fe*.16*Math.cos(De*22),ve=y.mode==="pick"?Math.sin(xn(y.t/1,0,1)*Math.PI)**.7:0;gt=ve*1.05,Et=-ve*1.1,k-=ve*.25,W-=ve*.25,X+=ve*.45,q+=ve*.45,y.root.position.set(y.x+y.hx*Fe*.1*(De<.05?De*20:1),he+E*.025-ve*.05,y.z-Fe*.12*(De<.05?De*20:1)),y.root.scale.set(y.s*(2-ie)**.5,y.s*ie,y.s*(2-ie)**.5),Tt=(1-y.walk)*xn(-y.x*.1,-.32,.32)*(Math.abs(y.f)<.3?1:0)+y.yaw*.16,y.root.rotation.set(0,y.f+Tt,Ht)}Ft(y,0,0,0,Je*.018),Ft(y,1,-_n*.2+vn*.008+gt*.3,0,-Je*.012+_n*y.hx*.12),Ft(y,2,vn*.016-_n*.16+y.mad*.05+gt*.4,y.yaw*.06,-Ht*.6),Ft(y,3,y.pit*.3-vn*.008+y.mad*.05+gt*.3,(y.yaw-Tt)*.32,0),Ft(y,4,y.pit*.7-_n*.35-vn*.008,(y.yaw-Tt)*.66,Je*.03-y.vy*.018+_n*y.hx*.35-Ht*.6);let Kt=1+vn*.012;y.bones[2].scale.set(Kt,1,Kt),y.bones[3].scale.set(1/Kt,1,1/Kt),y.bones[5].scale.copy(y.bones[3].scale),y.bones[7].scale.copy(y.bones[3].scale);let de=Fe*.9+y.mad*.1,zt=jn*.4;Ft(y,5,-vn*.03-de*.5+Et-zt,0,-de*.7-xt),Ft(y,7,-vn*.03-de*.5+Et+zt,0,de*.7+xt),Ft(y,6,-de*.6-y.mad*.22+Et*.4,0,0),Ft(y,8,-de*.6-y.mad*.22+Et*.4,0,0),Ft(y,9,k,0,0),Ft(y,12,W,0,0),Ft(y,10,X,0,0),Ft(y,13,q,0,0);let ge=Ot?1.6:1;for(let he=15;he<22;he++)Ft(y,he,Fe*.12,i?0:Math.sin(z*(1.5+y.mad*3.2+(Ot?5:0))+y.ph-(he-15)*.55)*(.1+y.mad*.07)*ge,0)}let ft=(y,H,dt)=>(dt=xn((dt-y)/(H-y),0,1),dt*dt*(3-2*dt)),Mt=y=>Math.atan2(Math.sin(y),Math.cos(y)),bt=!0,$t=!0,lt=0,le=!1,kt=y=>{if(!bt||!$t){le=!1;return}requestAnimationFrame(kt);let H=Math.max(0,Math.min(.05,(y-lt)/1e3));if(lt=y,C(H),C.n=(C.n||0)+1,o.render(u,d),wt+=H,++fe===45){let dt=wt/fe;wt=fe=0,Xe++&&dt>.034&&M<2&&(++M===1?(o.setPixelRatio(1),o.setSize(w,b+A,!1)):m.castShadow=!1)}},wt=0,fe=0,Xe=0,Tn=()=>{bt&&$t&&!le&&(le=!0,lt=performance.now(),requestAnimationFrame(kt))};return new IntersectionObserver(y=>{$t=y[0].isIntersecting,Tn()}).observe(n),document.addEventListener("visibilitychange",()=>{bt=!document.hidden,Tn()}),r.addEventListener("webglcontextlost",()=>{n.classList.remove("live"),r.remove()}),await l.ready(),C(.016),o.render(u,d),n.append(r),n.classList.add("live"),p.forEach(y=>{y.wake=z+1.1+Math.abs(y.x-.12)*.16+We(0,.06)}),setTimeout(()=>ht||e(Ut.length===p.length?"\u5168\u9547\u90FD\u8FD8\u8BB0\u7740\u4F60\u7684\u4EC7\u3002":Ut.length?`${Qm[Ut[0].id]}${Ut.length>1?`\u548C\u53E6\u5916 ${Ut.length-1} \u53EA`:""}\u8FD8\u8BB0\u7740\u4F60\u4E0A\u56DE\u5E72\u7684\u4E8B\u3002`:"\u70B9\u4E00\u4E0B\u662F\u63CD\uFF0C\u6309\u4F4F\u80FD\u62CE\u8D77\u6765\u6254\u3002\u5B83\u4EEC\u90FD\u8BB0\u4EC7\u3002"),Ut.length?1500:2600),Tn(),{hero:_,run:Ee,heat:()=>Pt,step:(y,H=1)=>{for(;H--;)C(y);o.render(u,d)},rats:p,cam:d,stop(){bt=!1},cv:r,mouse:(y,H)=>{I.set(y,H),F=z},frames:()=>C.n||0}}export{BM as preview,OM as previewItem,IT as start,zM as wardrobe};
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
