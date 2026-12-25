var Vf=0,vh=1,Hf=2;var ts=1,Gf=2,Lr=3,Bi=0,Ln=1,Nn=2,Vs=0,ys=1,_h=2,yh=3,Mh=4,Wf=5;var Hs=100,qf=101,Xf=102,Yf=103,Zf=104,Jf=200,$f=201,Kf=202,Qf=203,Sh=204,bh=205,jf=206,td=207,ed=208,nd=209,id=210,sd=211,rd=212,od=213,ad=214,Da=0,Ua=1,Fa=2,vr=3,Oa=4,Ba=5,za=6,ka=7,wh=0,ld=1,cd=2,Fn=0,Ah=1,Th=2,Eh=3,Rh=4,Ch=5,Ph=6,Ih=7,ch="attached",To="detached",Lh=300,es=301,Ms=302,Eo=303,Ro=304,ds=1e3,Ni=1001,Va=1002,Ge=1003,cl=1004;var Nh=1005;var gn=1006,hd=1007;var yi=1008;var On=1009,Dh=1010,Uh=1011,Nr=1012,hl=1013,Mi=1014,Xn=1015,Si=1016,ul=1017,fl=1018,Gs=1020,Fh=35902,Oh=35899,Bh=1021,zh=1022,Bn=1023,Ui=1026,zi=1027,kh=1028,dl=1029,Ss=1030,pl=1031;var ml=1033,Co=33776,Po=33777,Io=33778,Lo=33779,gl=35840,xl=35841,vl=35842,_l=35843,yl=36196,Ml=37492,Sl=37496,bl=37488,wl=37489,No=37490,Al=37491,Tl=37808,El=37809,Rl=37810,Cl=37811,Pl=37812,Il=37813,Ll=37814,Nl=37815,Dl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,zl=37821,kl=36492,Vl=36494,Hl=36495,Gl=36283,Wl=36284,Do=36285,ql=36286;var lo=2300,Ha=2301,Ia=2302,hh=2303,uh=2400,fh=2401,dh=2402;var ud=3200;var Xl=0,fd=1,Yn="",pn="srgb",co="srgb-linear",ho="linear",Le="srgb";var La=7680;var dd=519,pd=512,md=513,gd=514,Vh=515,xd=516,vd=517,Hh=518,Gh=519,_d=35044;var Uo="300 es",ii=2e3,_r=2001;function r0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var o0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(o0.Float16Array=Float16Array);function a0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function yr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yd(){let n=yr("canvas");return n.style.display="block",n}var af={},Mr=null;function Wh(...n){let t="THREE."+n.shift();Mr?Mr("log",t,...n):console.log(t,...n)}function Md(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qt(...n){n=Md(n);let t="THREE."+n.shift();if(Mr)Mr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function jt(...n){n=Md(n);let t="THREE."+n.shift();if(Mr)Mr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Di(...n){let t=n.join(" ");t in af||(af[t]=!0,Qt(...n))}function Sd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var bd={[Da]:Da,[Fa]:za,[Oa]:Oa,[vr]:Ba,[Ua]:Ua,[za]:Fa,[ka]:ka,[Ba]:vr},Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oc=Math.PI/180,Ga=180/Math.PI;function Dr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function Se(n,t,e){return Math.max(t,Math.min(e,n))}function l0(n,t){return(n%t+t)%t}function Bc(n,t,e){return(1-e)*n+e*t}function Yl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function qh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function c0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function h0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ne=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Re=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(f!==x||c!==u||l!==d||h!==m){let p=c*u+l*d+h*m+f*x;p<0&&(u=-u,d=-d,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),w=Math.sin(_);g=Math.sin(g*_)/w,o=Math.sin(o*_)/w,c=c*g+u*o,l=l*g+d*o,h=h*g+m*o,f=f*g+x*o}else{c=c*g+u*o,l=l*g+d*o,h=h*g+m*o,f=f*g+x*o;let _=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=_,l*=_,h*=_,f*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*f+c*d-l*u,t[e+1]=c*m+h*u+l*f-o*d,t[e+2]=l*m+h*d+o*u-c*f,t[e+3]=h*m-o*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),f=o(r/2),u=c(i/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"YZX":this._x=u*h*f+l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f-u*d*m;break;case"XZY":this._x=u*h*f-l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f+u*d*m;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return zc.copy(this).projectOnVector(t),this.sub(zc)}reflect(t){return this.sub(zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zc=new H,lf=new Re,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],x=s[0],p=s[3],g=s[6],_=s[1],w=s[4],b=s[7],A=s[2],M=s[5],v=s[8];return r[0]=a*x+o*_+c*A,r[3]=a*p+o*w+c*M,r[6]=a*g+o*b+c*v,r[1]=l*x+h*_+f*A,r[4]=l*p+h*w+f*M,r[7]=l*g+h*b+f*v,r[2]=u*x+d*_+m*A,r[5]=u*p+d*w+m*M,r[8]=u*g+d*b+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,m=e*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*l-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kc.makeScale(t,e)),this}rotate(t){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kc.makeRotation(-t)),this}translate(t,e){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kc=new re,cf=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function u0(){let n={enabled:!0,workingColorSpace:co,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Le&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Le&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[co]:{primaries:t,whitePoint:i,transfer:ho,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:i,transfer:Le,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),n}var Me=u0();function Ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ir,Wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ir===void 0&&(ir=yr("canvas")),ir.width=t.width,ir.height=t.height;let s=ir.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ir}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ji(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ji(e[i]/255)*255):e[i]=Ji(e[i]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},f0=0,Sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vc(s[a].image)):r.push(Vc(s[a]))}else r=Vc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Vc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var d0=0,Hc=new H,Pn=class n extends Fi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ni,s=Ni,r=gn,a=yi,o=Bn,c=On,l=n.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Dr(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hc).x}get height(){return this.source.getSize(Hc).y}get depth(){return this.source.getSize(Hc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ds:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ds:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Lh;Pn.DEFAULT_ANISOTROPY=1;var _e=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,b=(d+1)/2,A=(g+1)/2,M=(h+u)/4,v=(f+x)/4,S=(m+p)/4;return w>b&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=M/i,r=v/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=S/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=v/r,s=S/r),this.set(i,s,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qa=class extends Fi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends qa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},uo=class extends Pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xa=class extends Pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Gt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,c,l,h,f,u,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,f,u,d,m,x,p)}set(t,e,i,s,r,a,o,c,l,h,f,u,d,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/sr.setFromMatrixColumn(t,0).length(),r=1/sr.setFromMatrixColumn(t,1).length(),a=1/sr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,m=o*h,x=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+m*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=m+d*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,m=l*h,x=l*f;e[0]=u+x*o,e[4]=m*o-d,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,m=l*h,x=l*f;e[0]=u-x*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,d=a*f,m=o*h,x=o*f;e[0]=c*h,e[4]=m*l-d,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=d*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,d=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=x-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*f+m,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*c,d=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(p0,t,m0)}lookAt(t,e,i){let s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),cs.crossVectors(i,Vn),cs.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),cs.crossVectors(i,Vn)),cs.normalize(),ra.crossVectors(Vn,cs),s[0]=cs.x,s[4]=ra.x,s[8]=Vn.x,s[1]=cs.y,s[5]=ra.y,s[9]=Vn.y,s[2]=cs.z,s[6]=ra.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],x=i[6],p=i[10],g=i[14],_=i[3],w=i[7],b=i[11],A=i[15],M=s[0],v=s[4],S=s[8],P=s[12],R=s[1],D=s[5],N=s[9],I=s[13],B=s[2],U=s[6],L=s[10],k=s[14],K=s[3],V=s[7],Q=s[11],rt=s[15];return r[0]=a*M+o*R+c*B+l*K,r[4]=a*v+o*D+c*U+l*V,r[8]=a*S+o*N+c*L+l*Q,r[12]=a*P+o*I+c*k+l*rt,r[1]=h*M+f*R+u*B+d*K,r[5]=h*v+f*D+u*U+d*V,r[9]=h*S+f*N+u*L+d*Q,r[13]=h*P+f*I+u*k+d*rt,r[2]=m*M+x*R+p*B+g*K,r[6]=m*v+x*D+p*U+g*V,r[10]=m*S+x*N+p*L+g*Q,r[14]=m*P+x*I+p*k+g*rt,r[3]=_*M+w*R+b*B+A*K,r[7]=_*v+w*D+b*U+A*V,r[11]=_*S+w*N+b*L+A*Q,r[15]=_*P+w*I+b*k+A*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15],_=c*d-l*u,w=o*d-l*f,b=o*u-c*f,A=a*d-l*h,M=a*u-c*h,v=a*f-o*h;return e*(x*_-p*w+g*b)-i*(m*_-p*A+g*M)+s*(m*w-x*A+g*v)-r*(m*b-x*M+p*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],_=e*o-i*a,w=e*c-s*a,b=e*l-r*a,A=i*c-s*o,M=i*l-r*o,v=s*l-r*c,S=h*x-f*m,P=h*p-u*m,R=h*g-d*m,D=f*p-u*x,N=f*g-d*x,I=u*g-d*p,B=_*I-w*N+b*D+A*R-M*P+v*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/B;return t[0]=(o*I-c*N+l*D)*U,t[1]=(s*N-i*I-r*D)*U,t[2]=(x*v-p*M+g*A)*U,t[3]=(u*M-f*v-d*A)*U,t[4]=(c*R-a*I-l*P)*U,t[5]=(e*I-s*R+r*P)*U,t[6]=(p*b-m*v-g*w)*U,t[7]=(h*v-u*b+d*w)*U,t[8]=(a*N-o*R+l*S)*U,t[9]=(i*R-e*N-r*S)*U,t[10]=(m*M-x*b+g*_)*U,t[11]=(f*b-h*M-d*_)*U,t[12]=(o*P-a*D-c*S)*U,t[13]=(e*D-i*P+s*S)*U,t[14]=(x*w-m*A-p*_)*U,t[15]=(h*A-f*w+u*_)*U,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,m=r*f,x=a*h,p=a*f,g=o*f,_=c*l,w=c*h,b=c*f,A=i.x,M=i.y,v=i.z;return s[0]=(1-(x+g))*A,s[1]=(d+b)*A,s[2]=(m-w)*A,s[3]=0,s[4]=(d-b)*M,s[5]=(1-(u+g))*M,s[6]=(p+_)*M,s[7]=0,s[8]=(m+w)*v,s[9]=(p-_)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),c=sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mi.copy(this);let l=1/a,h=1/o,f=1/c;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,e.setFromRotationMatrix(mi),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=ii,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===ii)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===_r)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ii,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===ii)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===_r)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},sr=new H,mi=new Gt,p0=new H(0,0,0),m0=new H(1,1,1),cs=new H,ra=new H,Vn=new H,uf=new Gt,ff=new Re,Wn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return uf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ff.setFromEuler(this),this.setFromQuaternion(ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},g0=0,df=new H,rr=new Re,Wi=new Gt,oa=new H,no=new H,x0=new H,v0=new Re,pf=new H(1,0,0),mf=new H(0,1,0),gf=new H(0,0,1),xf={type:"added"},_0={type:"removed"},or={type:"childadded",child:null},Gc={type:"childremoved",child:null},Wc=!0,qc=!0,In=class n extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new Wn,i=new Re,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new re}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Wc,this.matrixWorldAutoUpdate=qc,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(pf,t)}rotateY(t){return this.rotateOnAxis(mf,t)}rotateZ(t){return this.rotateOnAxis(gf,t)}translateOnAxis(t,e){return df.copy(t).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pf,t)}translateY(t){return this.translateOnAxis(mf,t)}translateZ(t){return this.translateOnAxis(gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?oa.copy(t):oa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(no,oa,this.up):Wi.lookAt(oa,no,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Wi),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xf),or.child=t,this.dispatchEvent(or),or.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_0),Gc.child=t,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xf),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,t,x0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,v0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qc=t}};In.DEFAULT_UP=new H(0,1,0);var wn=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},y0={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(y0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new wn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function Xc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var pe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Me.workingColorSpace){if(t=l0(t,1),e=Se(e,0,1),i=Se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Xc(a,r,t+1/3),this.g=Xc(a,r,t),this.b=Xc(a,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function i(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let i=wd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return Me.workingToColorSpace(bn.copy(this),t),Math.round(Se(bn.r*255,0,255))*65536+Math.round(Se(bn.g*255,0,255))*256+Math.round(Se(bn.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(bn.copy(this),e);let i=bn.r,s=bn.g,r=bn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=pn){Me.workingToColorSpace(bn.copy(this),t);let e=bn.r,i=bn.g,s=bn.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Ls),gi.s===0&&(gi.h=Ls.h),Ls.s===0&&(Ls.h=gi.h);let i=Bc(gi.h,Ls.h,e),s=Bc(gi.s,Ls.s,e),r=Bc(gi.l,Ls.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new pe;pe.NAMES=wd;var Os=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xi=new H,qi=new H,Yc=new H,Xi=new H,ar=new H,lr=new H,vf=new H,Zc=new H,Jc=new H,$c=new H,Kc=new _e,Qc=new _e,jc=new _e,fo=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),xi.subVectors(t,e),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){xi.subVectors(s,e),qi.subVectors(i,e),Yc.subVectors(t,e);let a=xi.dot(xi),o=xi.dot(qi),c=xi.dot(Yc),l=qi.dot(qi),h=qi.dot(Yc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xi.x),c.addScaledVector(a,Xi.y),c.addScaledVector(o,Xi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return Kc.setScalar(0),Qc.setScalar(0),jc.setScalar(0),Kc.fromBufferAttribute(t,e),Qc.fromBufferAttribute(t,i),jc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Kc,r.x),a.addScaledVector(Qc,r.y),a.addScaledVector(jc,r.z),a}static isFrontFacing(t,e,i,s){return xi.subVectors(i,e),qi.subVectors(t,e),xi.cross(qi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),xi.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ar.subVectors(s,i),lr.subVectors(r,i),Zc.subVectors(t,i);let c=ar.dot(Zc),l=lr.dot(Zc);if(c<=0&&l<=0)return e.copy(i);Jc.subVectors(t,s);let h=ar.dot(Jc),f=lr.dot(Jc);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(ar,a);$c.subVectors(t,r);let d=ar.dot($c),m=lr.dot($c);if(m>=0&&d<=m)return e.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(i).addScaledVector(lr,o);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return vf.subVectors(r,s),o=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(vf,o);let g=1/(p+x+u);return a=x*g,o=u*g,e.copy(i).addScaledVector(ar,a).addScaledVector(lr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$i=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),aa.copy(i.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(io),la.subVectors(this.max,io),cr.subVectors(t.a,io),hr.subVectors(t.b,io),ur.subVectors(t.c,io),!th(M0,cr,hr,ur,la)))return!1;hs.subVectors(hr,cr),us.subVectors(ur,hr),Ns.subVectors(cr,ur);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Ns.z,Ns.y,hs.z,0,-hs.x,us.z,0,-us.x,Ns.z,0,-Ns.x,-hs.y,hs.x,0,-us.y,us.x,0,-Ns.y,Ns.x,0];return th(e,cr,hr,ur,la)?(ca.crossVectors(hs,us),e=[ca.x,ca.y,ca.z],th(e,cr,hr,ur,la)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new H,new H,new H,new H,new H,new H,new H,new H],vi=new H,aa=new $i,cr=new H,hr=new H,ur=new H,hs=new H,us=new H,Ns=new H,io=new H,la=new H,ca=new H,Ds=new H,M0=[1,0,0,0,1,0,0,0,1];function th(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ds.fromArray(n,r);let o=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),c=t.dot(Ds),l=e.dot(Ds),h=i.dot(Ds);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ke=new H,ha=new ne,S0=0,He=class extends Fi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_d,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=t!==void 0?qh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):c0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):h0(t,this.array)}};var po=class extends He{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var mo=class extends He{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var si=class extends He{constructor(t,e,i){super(new Float32Array(t),e,i)}},b0=new $i,so=new H,eh=new H,Oi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):b0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;so.subVectors(t,this.center);let e=so.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(so,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(so.copy(t.center).add(eh)),this.expandByPoint(so.copy(t.center).sub(eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},w0=0,ni=new Gt,nh=new In,fr=new H,Hn=new $i,ro=new $i,Ii=new H,ua=new H,fa=new H,ri=class n extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(r0(t)?mo:po)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,i){return ni.makeTranslation(t,e,i),this.applyMatrix4(ni),this}scale(t,e,i){return ni.makeScale(t,e,i),this.applyMatrix4(ni),this}lookAt(t){return nh.lookAt(t),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new si(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(ua.addVectors(this.boundingBox.min,Hn.min),fa.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(ua),this.boundingBox.expandByPoint(fa)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ro.setFromBufferAttribute(o),this.morphTargetsRelative?(ua.addVectors(Hn.min,ro.min),fa.addVectors(Hn.max,ro.max),Hn.expandByPoint(ua),Hn.expandByPoint(fa)):(Hn.expandByPoint(ro.min),Hn.expandByPoint(ro.max))}Hn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ii.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ii));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ii.fromBufferAttribute(o,l),c&&(fr.fromBufferAttribute(t,l),Ii.add(fr)),s=Math.max(s,i.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new He(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new H,c[P]=new H;let h=new H,f=new H,u=new H,d=new ne,m=new ne,x=new ne,p=new H,g=new H;function _(P,R,D){l[P]=l[R]=l[D]=1,h.fromBufferAttribute(i,P),f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,D),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,D),f.sub(h),u.sub(h),m.sub(d),x.sub(d);let N=1/(m.x*x.y-x.x*m.y);isFinite(N)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(N),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(N),o[P].add(p),o[R].add(p),o[D].add(p),c[P].add(g),c[R].add(g),c[D].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,R=w.length;P<R;++P){let D=w[P],N=D.start,I=D.count;for(let B=N,U=Math.min(t.count,N+I);B<U;B+=3)_(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let b=new H,A=new H,M=new H,v=new H;function S(P){M.fromBufferAttribute(s,P),v.copy(M);let R=o[P];b.copy(R),b.sub(M.multiplyScalar(M.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),A.crossVectors(v,R);let N=A.dot(c[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,N)}for(let P=0,R=i.count;P<R;++P)l[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,h=new H,f=new H;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ii.fromBufferAttribute(t,e),Ii.normalize(),t.setXYZ(e,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,m=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let g=0;g<h;g++)u[m++]=l[d++]}return new He(u,h,f)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ih=new H,A0=new H,T0=new re,_i=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ih.subVectors(i,e).cross(A0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||T0.getNormalMatrix(t),s=this.coplanarPoint(ih).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},E0=0,Ki=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=ys,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=bh,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=La,this.stencilZFail=La,this.stencilZPass=La,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new _i().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ne().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Zi=new H,sh=new H,da=new H,pa=new H,Ar=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){sh.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),pa.copy(this.origin).sub(sh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(da),o=pa.dot(this.direction),c=-pa.dot(da),l=pa.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*c-o,u=a*o-c,m=r*h,f>=0)if(u>=-m)if(u<=m){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(sh).addScaledVector(da,u),d}intersectSphere(t,e){if(t.radius<0)return null;Zi.subVectors(t.center,this.origin);let i=Zi.dot(this.direction),s=Zi.dot(Zi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=i.x-a.x,_=i.y-a.y,w=i.z-a.z,b=Math.abs(c),A=Math.abs(l),M=Math.abs(h),v,S,P,R,D,N,I,B,U,L,k,K;if(b>=A&&b>=M?(P=c,N=f,U=m,K=g,c>=0?(v=l,S=h,R=u,D=d,I=x,B=p,L=_,k=w):(v=h,S=l,R=d,D=u,I=p,B=x,L=w,k=_)):A>=M?(P=l,N=u,U=x,K=_,l>=0?(v=h,S=c,R=d,D=f,I=p,B=m,L=w,k=g):(v=c,S=h,R=f,D=d,I=m,B=p,L=g,k=w)):(P=h,N=d,U=p,K=w,h>=0?(v=c,S=l,R=f,D=u,I=m,B=x,L=g,k=_):(v=l,S=c,R=u,D=f,I=x,B=m,L=_,k=g)),P===0)return null;let V=v/P,Q=S/P,rt=1/P,ht=R-V*N,Tt=D-Q*N,Z=I-V*U,at=B-Q*U,ut=L-V*K,Dt=k-Q*K,tt=ut*at-Dt*Z,mt=ht*Dt-Tt*ut,Zt=Z*Tt-at*ht;if(s){if(tt<0||mt<0||Zt<0)return null}else if((tt<0||mt<0||Zt<0)&&(tt>0||mt>0||Zt>0))return null;let Pt=tt+mt+Zt;if(Pt===0)return null;let te=rt*(tt*N+mt*U+Zt*K);return(Pt>0?te<0:te>0)?null:this.at(te/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ya=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_f=new Gt,Us=new Ar,ma=new Oi,yf=new H,ga=new H,xa=new H,va=new H,Mf=new H,Sf=new H,bf=new H,_a=new ne,ya=new ne,Ma=new ne,rh=new _e,Sa=new _e,wf=new H,ba=new H,Ye=class extends In{constructor(t=new ri,e=new Ya){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Sa.setScalar(0);for(let l=0,h=a.length;l<h;l++){let f=c[l];f!==0&&(rh.fromBufferAttribute(a[l],e),o?Sa.addScaledVector(rh,f):Sa.addScaledVector(rh.sub(i),f))}i.add(Sa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(ma.containsPoint(Us.origin)===!1&&(Us.intersectSphere(ma,yf)===null||Us.origin.distanceToSquared(yf)>(t.far-t.near)**2))&&(_f.copy(r).invert(),Us.copy(t.ray).applyMatrix4(_f),!(i.boundingBox!==null&&Us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),w=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let b=_,A=w;b<A;b+=3){let M=o.getX(b),v=o.getX(b+1),S=o.getX(b+2);s=wa(this,g,t,i,l,h,f,M,v,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=o.getX(p),w=o.getX(p+1),b=o.getX(p+2);s=wa(this,a,t,i,l,h,f,_,w,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),w=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let b=_,A=w;b<A;b+=3){let M=b,v=b+1,S=b+2;s=wa(this,g,t,i,l,h,f,M,v,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=p,w=p+1,b=p+2;s=wa(this,a,t,i,l,h,f,_,w,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function R0(n,t,e,i,s,r,a,o){let c;if(t.side===Ln?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Bi,o),c===null)return null;ba.copy(o),ba.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ba);return l<e.near||l>e.far?null:{distance:l,point:ba.clone(),object:n}}function wa(n,t,e,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,ga),n.getVertexAttribute("position",c,xa),n.getVertexAttribute("position",l,va);let h=R0(n,t,e,i,ga,xa,va,wf);if(h){let f=new H;fo.getBarycoord(wf,ga,xa,va,f),s&&(n.getVertexAttribute("uv",o,_a),n.getVertexAttribute("uv",c,ya),n.getVertexAttribute("uv",l,Ma),h.uv=new ne().addScaledVector(_a,f.x).addScaledVector(ya,f.y).addScaledVector(Ma,f.z)),r&&(n.getVertexAttribute("uv1",o,_a),n.getVertexAttribute("uv1",c,ya),n.getVertexAttribute("uv1",l,Ma),h.uv1=new ne().addScaledVector(_a,f.x).addScaledVector(ya,f.y).addScaledVector(Ma,f.z)),a&&(n.getVertexAttribute("normal",o,Mf),n.getVertexAttribute("normal",c,Sf),n.getVertexAttribute("normal",l,bf),h.normal=new H().addScaledVector(Mf,f.x).addScaledVector(Sf,f.y).addScaledVector(bf,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new H,materialIndex:0};fo.getNormal(ga,xa,va,u.normal),h.face=u,h.barycoord=f}return h}var oo=new _e,Af=new _e,Tf=new _e,Ef=new _e,ao=new _e,Aa=new H,oh=new Oi,Rf=new Gt,ah=new Ar,ps=class extends Ye{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ch,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new $i),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Aa),this.boundingBox.expandByPoint(Aa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Oi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Aa),this.boundingSphere.expandByPoint(Aa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oh.copy(this.boundingSphere),oh.applyMatrix4(s),t.ray.intersectsSphere(oh)!==!1&&(Rf.copy(s).invert(),ah.copy(t.ray).applyMatrix4(Rf),!(this.boundingBox!==null&&ah.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ah)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(ao.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,ao),i.x=ao.x,i.y=ao.y,i.z=ao.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new _e,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ch?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===To?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Af.fromBufferAttribute(s.attributes.skinIndex,t),Tf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(oo.copy(e),e.set(0,0,0,0)):(oo.set(e.x,e.y,e.z,1),e.set(0,0,0)),oo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Tf.getComponent(r);if(a!==0){let o=Af.getComponent(r);Ef.copy(oo).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(Ef,a)}}return e.isVector4&&(e.w=oo.w),e.applyMatrix4(this.bindMatrixInverse)}},Qi=class extends In{constructor(){super(),this.isBone=!0,this.type="Bone"}},Bs=class extends Pn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Ge,h=Ge,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cf=new Gt,C0=new Gt,ms=class n{constructor(t=[],e=[]){this.uuid=Dr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Gt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:C0;Cf.multiplyMatrices(o,e[r]),Cf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Bs(e,t,t,Bn,Xn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(Qt("Skeleton: No bone found with UUID:",r),a=new Qi),this.bones.push(a),this.boneInverses.push(new Gt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}};var Fs=new Oi,P0=new ne(.5,.5),Ta=new H,gs=class{constructor(t=new _i,e=new _i,i=new _i,s=new _i,r=new _i,a=new _i){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ii,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],_=r[12],w=r[13],b=r[14],A=r[15];if(s[0].setComponents(l-a,d-h,g-m,A-_).normalize(),s[1].setComponents(l+a,d+h,g+m,A+_).normalize(),s[2].setComponents(l+o,d+f,g+x,A+w).normalize(),s[3].setComponents(l-o,d-f,g-x,A-w).normalize(),i)s[4].setComponents(c,u,p,b).normalize(),s[5].setComponents(l-c,d-u,g-p,A-b).normalize();else if(s[4].setComponents(l-c,d-u,g-p,A-b).normalize(),e===ii)s[5].setComponents(l+c,d+u,g+p,A+b).normalize();else if(e===_r)s[5].setComponents(c,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);let e=P0.distanceTo(t.center);return Fs.radius=.7071067811865476+e,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ta.x=s.normal.x>0?t.max.x:t.min.x,Ta.y=s.normal.y>0?t.max.y:t.min.y,Ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pf=new Gt,Za=class n{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new gs),i[s].setFromProjectionMatrix(Pf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new gs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var go=class extends Pn{constructor(t=[],e=es,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ji=class extends Pn{constructor(t,e,i=Mi,s,r,a,o=Ge,c=Ge,l,h=Ui,f=1){if(h!==Ui&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xo=class extends ji{constructor(t,e=Mi,i=es,s,r,a=Ge,o=Ge,c,l=Ui){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},vo=class extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Tr=class n extends ri{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new si(l,3)),this.setAttribute("normal",new si(h,3)),this.setAttribute("uv",new si(f,2));function m(x,p,g,_,w,b,A,M,v,S,P){let R=b/v,D=A/S,N=b/2,I=A/2,B=M/2,U=v+1,L=S+1,k=0,K=0,V=new H;for(let Q=0;Q<L;Q++){let rt=Q*D-I;for(let ht=0;ht<U;ht++){let Tt=ht*R-N;V[x]=Tt*_,V[p]=rt*w,V[g]=B,l.push(V.x,V.y,V.z),V[x]=0,V[p]=0,V[g]=M>0?1:-1,h.push(V.x,V.y,V.z),f.push(ht/v),f.push(1-Q/S),k+=1}}for(let Q=0;Q<S;Q++)for(let rt=0;rt<v;rt++){let ht=u+rt+U*Q,Tt=u+rt+U*(Q+1),Z=u+(rt+1)+U*(Q+1),at=u+(rt+1)+U*Q;c.push(ht,Tt,at),c.push(Tt,Z,at),K+=6}o.addGroup(d,K,P),d+=K,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var zs=class n extends ri{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let _=g*u-a;for(let w=0;w<l;w++){let b=w*f-r;m.push(b,-_,0),x.push(0,0,1),p.push(w/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let w=_+l*g,b=_+l*(g+1),A=_+1+l*(g+1),M=_+1+l*g;d.push(w,b,M),d.push(b,A,M)}this.setIndex(d),this.setAttribute("position",new si(m,3)),this.setAttribute("normal",new si(x,3)),this.setAttribute("uv",new si(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var _o=class extends Ki{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new pe(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Ws(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(If(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(If(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function An(n){let t={};for(let e=0;e<n.length;e++){let i=Ws(n[e]);for(let s in i)t[s]=i[s]}return t}function If(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function I0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Xh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var Ad={clone:Ws,merge:An},L0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L0,this.fragmentShader=N0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=I0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new pe().setHex(s.value);break;case"v2":this.uniforms[i].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[i].value=new re().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ja=class extends oi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Er=class extends Ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Rr=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$a=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function dr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ea(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var xs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ka=class extends xs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fh:r=t,o=2*e-i;break;case dh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case fh:a=t,c=2*i-e;break;case dh:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),x=m*m,p=x*m,g=-u*p+2*u*x-u*m,_=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*m+1,w=(-1-d)*p+(1.5+d)*x+.5*m,b=d*p-d*x;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+_*a[l+A]+w*a[c+A]+b*a[f+A];return r}},Qa=class extends xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},ja=class extends xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},tl=class extends xs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-e)/(s-e),x=1-m;for(let p=0;p!==o;++p)r[p]=a[l+p]*x+a[c+p]*m;return r}let u=o*2,d=t-1;for(let m=0;m!==o;++m){let x=a[l+m],p=a[c+m],g=d*u+m*2,_=f[g],w=f[g+1],b=t*u+m*2,A=h[b],M=h[b+1],v=U0(i,e,_,A,s);r[m]=Td(v,x,w,M,p)}return r}};function Td(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function D0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function U0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Td(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=D0(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var qn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=dr(e,this.TimeBufferType),this.values=dr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:dr(t.times,Array),values:dr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ea(t.settings)&&(i.settings={inTangents:dr(t.settings.inTangents,Array),outTangents:dr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lo:e=this.InterpolantFactoryMethodDiscrete;break;case Ha:e=this.InterpolantFactoryMethodLinear;break;case Ia:e=this.InterpolantFactoryMethodSmooth;break;case hh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Ia;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ea(this.settings)&&(Lf(this.settings.inTangents,t),Lf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ea(this.settings)&&(Nf(this.settings.inTangents,t),Nf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){jt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){jt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&a0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){jt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ia,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let x=e[f+m];if(x!==e[u+m]||x!==e[d+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Nf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Ha;var vs=class extends qn{constructor(t,e,i){super(t,e,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=lo;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}};el.prototype.ValueTypeName="color";var nl=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}};nl.prototype.ValueTypeName="number";var il=class extends xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Re.slerpFlat(r,0,a,l-o,a,l,c);return r}},yo=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends qn{constructor(t,e,i){super(t,e,i)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=lo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}};sl.prototype.ValueTypeName="vector";var Na={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Df(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Df(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Df(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var rl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ed=new rl,Cr=class{constructor(t){this.manager=t!==void 0?t:Ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=new WeakMap,ol=class extends Cr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Na.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=pr.get(a);f===void 0&&(f=[],pr.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=yr("img");function c(){h(),e&&e(this);let f=pr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}pr.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),Na.remove(`image:${t}`);let u=pr.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(f)}pr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Na.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ks=class extends Cr{constructor(t){super(t)}load(t,e,i,s){let r=new Pn,a=new ol(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Mo=class extends In{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},So=class extends Mo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},lh=new Gt,Uf=new H,Ff=new H,al=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Uf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uf),Ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ff),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(lh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===_r||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(lh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ra=new H,Ca=new Re,Li=new H,bo=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ra,Ca,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Ca,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ra,Ca,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Ca,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fs=new H,Of=new ne,Bf=new ne,mn=class extends bo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(Oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,Of,Bf),e.subVectors(Bf,Of)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var wo=class extends bo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ph=class extends al{constructor(){super(new wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends Mo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new ph}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var mr=-90,gr=1,Ir=class extends In{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(mr,gr,t,e);s.layers=this.layers,this.add(s);let r=new mn(mr,gr,t,e);r.layers=this.layers,this.add(r);let a=new mn(mr,gr,t,e);a.layers=this.layers,this.add(a);let o=new mn(mr,gr,t,e);o.layers=this.layers,this.add(o);let c=new mn(mr,gr,t,e);c.layers=this.layers,this.add(c);let l=new mn(mr,gr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ll=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yh="\\[\\]\\.:\\/",F0=new RegExp("["+Yh+"]","g"),Zh="[^"+Yh+"]",O0="[^"+Yh.replace("\\.","")+"]",B0=/((?:WC+[\/:])*)/.source.replace("WC",Zh),z0=/(WCOD+)?/.source.replace("WCOD",O0),k0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),V0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),H0=new RegExp("^"+B0+z0+k0+V0+"$"),G0=["material","materials","bones","map"],Pa=["__proto__","constructor","prototype"],mh=class{constructor(t,e,i){let s=i||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(F0,"")}static parseTrackName(t){let e=H0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);G0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pa.includes(i)||Pa.includes(e.objectIndex)||Pa.includes(s)||Pa.includes(r)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=mh;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var KM=new Float32Array(1);var zf=new Gt,Ao=class{constructor(t,e,i=0,s=1/0){this.ray=new Ar(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zf),this}intersectObject(t,e=!0,i=[]){return gh(t,this,i,e),i.sort(kf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)gh(t[s],this,i,e);return i.sort(kf),i}};function kf(n,t){return n.distance-t.distance}function gh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)gh(r[a],t,e,!0)}}var xh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Jh(n,t,e,i){let s=W0(i);switch(e){case Bh:return n*t;case kh:return n*t/s.components*s.byteLength;case dl:return n*t/s.components*s.byteLength;case Ss:return n*t*2/s.components*s.byteLength;case pl:return n*t*2/s.components*s.byteLength;case zh:return n*t*3/s.components*s.byteLength;case Bn:return n*t*4/s.components*s.byteLength;case ml:return n*t*4/s.components*s.byteLength;case Co:case Po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Io:case Lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xl:case _l:return Math.max(n,16)*Math.max(t,8)/4;case gl:case vl:return Math.max(n,8)*Math.max(t,8)/2;case yl:case Ml:case bl:case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sl:case No:case Al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case zl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case kl:case Vl:case Hl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Gl:case Wl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Do:case ql:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function W0(n){switch(n){case On:case Dh:return{byteLength:1,components:1};case Nr:case Uh:case Si:return{byteLength:2,components:1};case ul:case fl:return{byteLength:2,components:4};case Mi:case hl:case Xn:return{byteLength:4,components:1};case Fh:case Oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function X0(n){let t=new WeakMap;function e(c,l){let h=c.array,f=c.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,f),c.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,l,h){let f=l.array,u=l.updateRanges;if(n.bindBuffer(h,c),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let x=u[d],p=u[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,x=u.length;m<x;m++){let p=u[m];n.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z0=`#ifdef USE_ALPHAHASH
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
#endif`,J0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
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
#endif`,tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eg=`#ifdef USE_BATCHING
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
#endif`,ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,og=`#ifdef USE_IRIDESCENCE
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
#endif`,ag=`#ifdef USE_BUMPMAP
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gg=`#define PI 3.141592653589793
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
} // validated`,xg=`vec3 transformedNormal = objectNormal;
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
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ng=`#ifdef USE_GRADIENTMAP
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
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Og=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bg=`#ifdef USE_ANISOTROPY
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
#endif`,zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gg=`PhysicalMaterial material;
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
#endif`,Wg=`uniform sampler2D dfgLUT;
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
}`,qg=`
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
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nx=`#if defined( USE_POINTS_UV )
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
#endif`,ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ox=`#if defined( USE_MORPHCOLORS )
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
#endif`,ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lx=`#ifdef USE_MORPHTARGETS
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
#endif`,cx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mx=`#ifdef USE_NORMALMAP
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
#endif`,gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ix=`float getShadowMask() {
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
}`,Lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yx=`uniform sampler2D t2D;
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform float backgroundBlurriness;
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`#include <common>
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
}`,jx=`#if DEPTH_PACKING == 3200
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
}`,tv=`#define DISTANCE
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
}`,ev=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`uniform float scale;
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
}`,rv=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,av=`uniform vec3 diffuse;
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
}`,lv=`#define LAMBERT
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
}`,cv=`#define LAMBERT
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
}`,hv=`#define MATCAP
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
}`,uv=`#define MATCAP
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
}`,fv=`#define NORMAL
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
}`,dv=`#define NORMAL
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
}`,pv=`#define PHONG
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
}`,mv=`#define PHONG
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
}`,gv=`#define STANDARD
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
}`,xv=`#define STANDARD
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
}`,vv=`#define TOON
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
}`,_v=`#define TOON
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
}`,yv=`uniform float size;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,bv=`uniform vec3 color;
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
}`,wv=`uniform float rotation;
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
}`,Av=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Y0,alphahash_pars_fragment:Z0,alphamap_fragment:J0,alphamap_pars_fragment:$0,alphatest_fragment:K0,alphatest_pars_fragment:Q0,aomap_fragment:j0,aomap_pars_fragment:tg,batching_pars_vertex:eg,batching_vertex:ng,begin_vertex:ig,beginnormal_vertex:sg,bsdfs:rg,iridescence_fragment:og,bumpmap_pars_fragment:ag,clipping_planes_fragment:lg,clipping_planes_pars_fragment:cg,clipping_planes_pars_vertex:hg,clipping_planes_vertex:ug,color_fragment:fg,color_pars_fragment:dg,color_pars_vertex:pg,color_vertex:mg,common:gg,defaultnormal_vertex:xg,displacementmap_pars_vertex:vg,displacementmap_vertex:_g,emissivemap_fragment:yg,emissivemap_pars_fragment:Mg,colorspace_fragment:Sg,colorspace_pars_fragment:bg,envmap_fragment:wg,envmap_common_pars_fragment:Ag,envmap_pars_fragment:Tg,envmap_pars_vertex:Eg,envmap_physical_pars_fragment:Bg,envmap_vertex:Rg,fog_vertex:Cg,fog_pars_vertex:Pg,fog_fragment:Ig,fog_pars_fragment:Lg,gradientmap_pars_fragment:Ng,lightmap_pars_fragment:Dg,lights_lambert_fragment:Ug,lights_lambert_pars_fragment:Fg,lights_pars_begin:Og,lights_toon_fragment:zg,lights_toon_pars_fragment:kg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Hg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Wg,lights_fragment_begin:qg,lights_fragment_maps:Xg,lights_fragment_end:Yg,lightprobes_pars_fragment:Zg,logdepthbuf_fragment:Jg,logdepthbuf_pars_fragment:$g,logdepthbuf_pars_vertex:Kg,logdepthbuf_vertex:Qg,map_fragment:jg,map_pars_fragment:tx,map_particle_fragment:ex,map_particle_pars_fragment:nx,metalnessmap_fragment:ix,metalnessmap_pars_fragment:sx,morphinstance_vertex:rx,morphcolor_vertex:ox,morphnormal_vertex:ax,morphtarget_pars_vertex:lx,morphtarget_vertex:cx,normal_fragment_begin:hx,normal_fragment_maps:ux,normal_pars_fragment:fx,normal_pars_vertex:dx,normal_vertex:px,normalmap_pars_fragment:mx,clearcoat_normal_fragment_begin:gx,clearcoat_normal_fragment_maps:xx,clearcoat_pars_fragment:vx,iridescence_pars_fragment:_x,opaque_fragment:yx,packing:Mx,premultiplied_alpha_fragment:Sx,project_vertex:bx,dithering_fragment:wx,dithering_pars_fragment:Ax,roughnessmap_fragment:Tx,roughnessmap_pars_fragment:Ex,shadowmap_pars_fragment:Rx,shadowmap_pars_vertex:Cx,shadowmap_vertex:Px,shadowmask_pars_fragment:Ix,skinbase_vertex:Lx,skinning_pars_vertex:Nx,skinning_vertex:Dx,skinnormal_vertex:Ux,specularmap_fragment:Fx,specularmap_pars_fragment:Ox,tonemapping_fragment:Bx,tonemapping_pars_fragment:zx,transmission_fragment:kx,transmission_pars_fragment:Vx,uv_pars_fragment:Hx,uv_pars_vertex:Gx,uv_vertex:Wx,worldpos_vertex:qx,background_vert:Xx,background_frag:Yx,backgroundCube_vert:Zx,backgroundCube_frag:Jx,cube_vert:$x,cube_frag:Kx,depth_vert:Qx,depth_frag:jx,distance_vert:tv,distance_frag:ev,equirect_vert:nv,equirect_frag:iv,linedashed_vert:sv,linedashed_frag:rv,meshbasic_vert:ov,meshbasic_frag:av,meshlambert_vert:lv,meshlambert_frag:cv,meshmatcap_vert:hv,meshmatcap_frag:uv,meshnormal_vert:fv,meshnormal_frag:dv,meshphong_vert:pv,meshphong_frag:mv,meshphysical_vert:gv,meshphysical_frag:xv,meshtoon_vert:vv,meshtoon_frag:_v,points_vert:yv,points_frag:Mv,shadow_vert:Sv,shadow_frag:bv,sprite_vert:wv,sprite_frag:Av},Bo=class extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new go(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tr(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:Vs});r.uniforms.tEquirect.value=e;let a=new Ye(s,r),o=e.minFilter;return e.minFilter===yi&&(e.minFilter=gn),new Ir(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},$l=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ir(1,10,null),this._boxMesh=new Ye(new Tr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===es||t.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Kl(n,t,e){return new Bo(n,{minFilter:yi,generateMipmaps:t,type:Si,colorSpace:co,depthBuffer:e})}function Or(n,t,e){return new oi({name:n,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:Ln,blending:Vs,depthTest:!1,depthWrite:!1})}function Rd(n){return Or(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cd(n){return Or(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tv=256,Pd=256,Ev=512,Qh=class{constructor(t){this._cubeMapGenerator=new $l(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Yl(6/r),16),Tv),o=Math.min(2*a,Pd),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Kl(a,!1,!1),i.texture.minFilter=gn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Rv());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===es||t.mapping===Ms?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Yl(s),Pd),Ev);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Rv(){return Or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Vi={basic:{uniforms:An([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:An([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:An([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:An([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:An([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new pe(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:An([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:An([Ct.points,Ct.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:An([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:An([Ct.common,Ct.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:An([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:An([Ct.sprite,Ct.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:An([Ct.common,Ct.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:An([Ct.lights,Ct.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Vi.physical={uniforms:An([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Zl={r:0,b:0,g:0},Cv=new Gt,$d=new re;$d.set(-1,0,0,0,1,0,0,0,1);function Pv(n,t,e,i,s,r){let a=new pe(0),o=s===!0?0:1,c,l,h=null,f=0,u=null,d=new WeakMap,m=null;function x(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let v=M.mapping;(v===es||v===Ms||v===Eo||v===Ro)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(A):M=t.get(M)}return M}function p(A){let M=A.background,v=d.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(A,v));let S=A.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==S){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new Qh(n)),v.renderTarget=m.fromTexture(M,S,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(A){let M=!1,v=x(A);v===null?w(a,o):v&&v.isColor&&(w(v,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,M){let v=x(M);v&&v.isCubeTexture?(l===void 0&&(l=new Ye(new Tr(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Ws(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply($d),l.material.toneMapped=Me.getTransfer(v.colorSpace)!==Le,(h!==v||f!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ye(new zs(2,2),new oi({name:"BackgroundMaterial",uniforms:Ws(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Me.getTransfer(v.colorSpace)!==Le,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function w(A,M){A.getRGB(Zl,Xh(n)),e.buffers.color.setClear(Zl.r,Zl.g,Zl.b,M,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,M=1){a.set(A),o=M,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(a,o)},render:g,addToRenderList:_,dispose:b}}function Iv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(D,N,I,B,U){let L=!1,k=f(D,B,I,N);r!==k&&(r=k,l(r.object)),L=d(D,B,I,U),L&&m(D,B,I,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,b(D,N,I,B),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function f(D,N,I,B){let U=B.wireframe===!0,L=i[N.id];L===void 0&&(L={},i[N.id]=L);let k=D.isInstancedMesh===!0?D.id:0,K=L[k];K===void 0&&(K={},L[k]=K);let V=K[I.id];V===void 0&&(V={},K[I.id]=V);let Q=V[U];return Q===void 0&&(Q=u(c()),V[U]=Q),Q}function u(D){let N=[],I=[],B=[];for(let U=0;U<e;U++)N[U]=0,I[U]=0,B[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:B,object:D,attributes:{},index:null}}function d(D,N,I,B){let U=r.attributes,L=N.attributes,k=0,K=I.getAttributes();for(let V in K)if(K[V].location>=0){let rt=U[V],ht=L[V];if(ht===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(ht=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(ht=D.instanceColor)),rt===void 0||rt.attribute!==ht||ht&&rt.data!==ht.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function m(D,N,I,B){let U={},L=N.attributes,k=0,K=I.getAttributes();for(let V in K)if(K[V].location>=0){let rt=L[V];rt===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(rt=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(rt=D.instanceColor));let ht={};ht.attribute=rt,rt&&rt.data&&(ht.data=rt.data),U[V]=ht,k++}r.attributes=U,r.attributesNum=k,r.index=B}function x(){let D=r.newAttributes;for(let N=0,I=D.length;N<I;N++)D[N]=0}function p(D){g(D,0)}function g(D,N){let I=r.newAttributes,B=r.enabledAttributes,U=r.attributeDivisors;I[D]=1,B[D]===0&&(n.enableVertexAttribArray(D),B[D]=1),U[D]!==N&&(n.vertexAttribDivisor(D,N),U[D]=N)}function _(){let D=r.newAttributes,N=r.enabledAttributes;for(let I=0,B=N.length;I<B;I++)N[I]!==D[I]&&(n.disableVertexAttribArray(I),N[I]=0)}function w(D,N,I,B,U,L,k){k===!0?n.vertexAttribIPointer(D,N,I,U,L):n.vertexAttribPointer(D,N,I,B,U,L)}function b(D,N,I,B){x();let U=B.attributes,L=I.getAttributes(),k=N.defaultAttributeValues;for(let K in L){let V=L[K];if(V.location>=0){let Q=U[K];if(Q===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){let rt=Q.normalized,ht=Q.itemSize,Tt=t.get(Q);if(Tt===void 0)continue;let Z=Tt.buffer,at=Tt.type,ut=Tt.bytesPerElement,Dt=at===n.INT||at===n.UNSIGNED_INT||Q.gpuType===hl;if(Q.isInterleavedBufferAttribute){let tt=Q.data,mt=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,Zt=Q.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let Pt=0;Pt<V.locationSize;Pt++)g(V.location+Pt,tt.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Pt=0;Pt<V.locationSize;Pt++)p(V.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Pt=0;Pt<V.locationSize;Pt++)w(V.location+Pt,ht/V.locationSize,at,rt,mt*ut,(Zt+ht/V.locationSize*Pt)*ut,Dt)}else{if(Q.isInstancedBufferAttribute){for(let tt=0;tt<V.locationSize;tt++)g(V.location+tt,Q.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let tt=0;tt<V.locationSize;tt++)p(V.location+tt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let tt=0;tt<V.locationSize;tt++)w(V.location+tt,ht/V.locationSize,at,rt,ht*ut,ht/V.locationSize*tt*ut,Dt)}}else if(k!==void 0){let rt=k[K];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(V.location,rt);break;case 3:n.vertexAttrib3fv(V.location,rt);break;case 4:n.vertexAttrib4fv(V.location,rt);break;default:n.vertexAttrib1fv(V.location,rt)}}}}_()}function A(){P();for(let D in i){let N=i[D];for(let I in N){let B=N[I];for(let U in B){let L=B[U];for(let k in L)h(L[k].object),delete L[k];delete B[U]}}delete i[D]}}function M(D){if(i[D.id]===void 0)return;let N=i[D.id];for(let I in N){let B=N[I];for(let U in B){let L=B[U];for(let k in L)h(L[k].object),delete L[k];delete B[U]}}delete i[D.id]}function v(D){for(let N in i){let I=i[N];for(let B in I){let U=I[B];if(U[D.id]===void 0)continue;let L=U[D.id];for(let k in L)h(L[k].object),delete L[k];delete U[D.id]}}}function S(D){for(let N in i){let I=i[N],B=D.isInstancedMesh===!0?D.id:0,U=I[B];if(U!==void 0){for(let L in U){let k=U[L];for(let K in k)h(k[K].object),delete k[K];delete U[L]}delete I[B],Object.keys(I).length===0&&delete i[N]}}}function P(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function Lv(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Nv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Bn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==On&&v!==Xn&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Qt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,maxSamples:A,samples:M}}function Dv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new _i,o=new re,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=n.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let _=r?0:i,w=_*4,b=g.clippingState||null;c.value=b,b=h(m,u,w,d);for(let A=0;A!==w;++A)b[A]=e[A];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,m){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=c.value,m!==!0||p===null){let g=d+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,b=d;w!==x;++w,b+=4)a.copy(f[w]).applyMatrix4(_,o),a.normal.toArray(p,b),p[b+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Id=256,Uv=3,Fv=20,Kd=256,Qd=16,Ov=3,Bv=new H,zv=new pe,Ql=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $l(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Bv}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(zv));let p=new Ir(i,s,h);return p.position.copy(o),p.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Id,Yl(t))}_fromTexture(t,e){t.mapping===es||t.mapping===Ms?this._setSize(t.image.length===0?Id:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Kl(t,!1,!1),i=Math.log2(t)-Uv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=kv(),this._integrationMaterial=Vv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Ov)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Kd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function kv(){return Or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kd}u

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
	`)}function Vv(){return Or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qd}},`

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
	`)}function Hv(){return Or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fv}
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
	`)}function Gv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Eo||d===Ro)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new Bo(m.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Eo||d===Ro,x=d===es||d===Ms;if(m||x){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Ql(n)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return m&&_&&_.height>0||x&&_&&c(_)?(i===null&&(i=new Ql(n)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===Eo?u.mapping=es:d===Ro&&(u.mapping=Ms),u}function c(u){let d=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&d++;return d===m}function l(u){let d=u.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Wv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Di("WebGLRenderer: "+i+" extension not supported."),s}}}function qv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function f(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=x!==null?x.count:p.count-1,w=p.count>=65535?mo:po,b=new w(Math.ceil(_/3)*6,1),A=b.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,P=0;S<_;S+=3){let R=v[S+0],D=v[S+1],N=v[S+2];A[P++]=R,A[P++]=D,A[P++]=D,A[P++]=N,A[P++]=N,A[P++]=R}}else{g=p.version;for(let v=0,S=0;v<_;v+=3){let P=v+0,R=v+1,D=v+2;A[S++]=P,A[S++]=R,A[S++]=R,A[S++]=D,A[S++]=D,A[S++]=P}}b.version=g;let M=r.get(m);M&&t.remove(M),r.set(m,b)}function u(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function Xv(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function l(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let x=0;for(let p=0;p<d;p++)x+=u[p];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Yv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Zv(n,t,e){let i=new WeakMap,s=new _e;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let P=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let b=o.attributes.position.count*w,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*A*4*f),v=new uo(M,b,A,f);v.type=Xn,v.needsUpdate=!0;let S=w*4;for(let R=0;R<f;R++){let D=p[R],N=g[R],I=_[R],B=b*A*4*R;for(let U=0;U<D.count;U++){let L=U*S;d===!0&&(s.fromBufferAttribute(D,U),M[B+L+0]=s.x,M[B+L+1]=s.y,M[B+L+2]=s.z,M[B+L+3]=0),m===!0&&(s.fromBufferAttribute(N,U),M[B+L+4]=s.x,M[B+L+5]=s.y,M[B+L+6]=s.z,M[B+L+7]=0),x===!0&&(s.fromBufferAttribute(I,U),M[B+L+8]=s.x,M[B+L+9]=s.y,M[B+L+10]=s.z,M[B+L+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new ne(b,A)},i.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Jv(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var $v={[Ah]:"LINEAR_TONE_MAPPING",[Th]:"REINHARD_TONE_MAPPING",[Eh]:"CINEON_TONE_MAPPING",[Rh]:"ACES_FILMIC_TONE_MAPPING",[Ph]:"AGX_TONE_MAPPING",[Ih]:"NEUTRAL_TONE_MAPPING",[Ch]:"CUSTOM_TONE_MAPPING"};function Kv(n,t,e,i,s,r){let a=new Gn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new ri;h.setAttribute("position",new si([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new si([0,2,0,0,2,0],2));let f=new Ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ye(h,f),d=new wo(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,_=null,w=[],b=!1,A=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),c!==null&&c.setSize(M,v);for(let S=0;S<w.length;S++){let P=w[S];P.setSize&&P.setSize(M,v)}},this.setEffects=function(M){w=M,b=w.length>0&&w[0].isRenderPass===!0;let v=a.width,S=a.height;w.length>0&&o===null&&(o=new Gn(v,S,{type:Si,depthBuffer:!1,stencilBuffer:!1}),c=new Gn(v,S,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&l===null&&(l=new ji(v,S),r===!0&&(l.format=zi,l.type=Gs)),a.dispose(),a.depthTexture=P?l:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<w.length;R++){let D=w[R];D.setSize&&D.setSize(v,S),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(M,v){if(p||M.toneMapping===Fn&&w.length===0)return!1;if(_=v,v!==null){let S=v.width,P=v.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return b===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Fn,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=g,p=!0;let v=performance.now(),S=(v-A)/1e3;A=v;let P=a,R=o;for(let D=0;D<w.length;D++){let N=w[D];N.enabled!==!1&&(N.render(M,R,P,S),N.needsSwap!==!1&&(P=R,R=R===o?c:o))}if(m!==M.outputColorSpace||x!==M.toneMapping){m=M.outputColorSpace,x=M.toneMapping,f.defines={},Me.getTransfer(m)===Le&&(f.defines.SRGB_TRANSFER="");let D=$v[x];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(_),M.render(u,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var jd=new Pn,tp=new ji(1,1),ep=new xo(1),np=new uo,ip=new Xa,sp=new go,Ld=[],Nd=[],Dd=new Float32Array(16),Ud=new Float32Array(9),Fd=new Float32Array(4);function Br(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ld[s];if(r===void 0&&(r=new Float32Array(s),Ld[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function an(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ln(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function jl(n,t){let e=Nd[t];e===void 0&&(e=new Int32Array(t),Nd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Qv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;n.uniform2fv(this.addr,t),ln(e,t)}}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;n.uniform3fv(this.addr,t),ln(e,t)}}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;n.uniform4fv(this.addr,t),ln(e,t)}}function n_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(an(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(an(e,i))return;Fd.set(i),n.uniformMatrix2fv(this.addr,!1,Fd),ln(e,i)}}function i_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(an(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(an(e,i))return;Ud.set(i),n.uniformMatrix3fv(this.addr,!1,Ud),ln(e,i)}}function s_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(an(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(an(e,i))return;Dd.set(i),n.uniformMatrix4fv(this.addr,!1,Dd),ln(e,i)}}function r_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;n.uniform2iv(this.addr,t),ln(e,t)}}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;n.uniform3iv(this.addr,t),ln(e,t)}}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;n.uniform4iv(this.addr,t),ln(e,t)}}function c_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;n.uniform2uiv(this.addr,t),ln(e,t)}}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;n.uniform3uiv(this.addr,t),ln(e,t)}}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;n.uniform4uiv(this.addr,t),ln(e,t)}}function tc(n){return n.version===0&&(n.compareFunction=Gh,n.needsUpdate=!0),n}function d_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=tc(tp):r=jd,e.setTexture2D(t||r,s)}function p_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ip,s)}function m_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=tc(ep):r=sp,e.setTextureCube(t||r,s)}function g_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||np,s)}function x_(n){switch(n){case 5126:return Qv;case 35664:return jv;case 35665:return t_;case 35666:return e_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return o_;case 35668:case 35672:return a_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function v_(n,t){n.uniform1fv(this.addr,t)}function __(n,t){let e=Br(t,this.size,2);n.uniform2fv(this.addr,e)}function y_(n,t){let e=Br(t,this.size,3);n.uniform3fv(this.addr,e)}function M_(n,t){let e=Br(t,this.size,4);n.uniform4fv(this.addr,e)}function S_(n,t){let e=Br(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function b_(n,t){let e=Br(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function w_(n,t){let e=Br(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function A_(n,t){n.uniform1iv(this.addr,t)}function T_(n,t){n.uniform2iv(this.addr,t)}function E_(n,t){n.uniform3iv(this.addr,t)}function R_(n,t){n.uniform4iv(this.addr,t)}function C_(n,t){n.uniform1uiv(this.addr,t)}function P_(n,t){n.uniform2uiv(this.addr,t)}function I_(n,t){n.uniform3uiv(this.addr,t)}function L_(n,t){n.uniform4uiv(this.addr,t)}function N_(n,t,e){let i=this.cache,s=t.length,r=jl(e,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=tc(tp):a=jd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function D_(n,t,e){let i=this.cache,s=t.length,r=jl(e,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ip,r[a])}function U_(n,t,e){let i=this.cache,s=t.length,r=jl(e,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=tc(ep):a=sp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function F_(n,t,e){let i=this.cache,s=t.length,r=jl(e,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||np,r[a])}function O_(n){switch(n){case 5126:return v_;case 35664:return __;case 35665:return y_;case 35666:return M_;case 35674:return S_;case 35675:return b_;case 35676:return w_;case 5124:case 35670:return A_;case 35667:case 35671:return T_;case 35668:case 35672:return E_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return P_;case 36295:return I_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return F_}}var jh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=x_(e.type)}},tu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O_(e.type)}},eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},$h=/(\w+)(\])?(\[|\.)?/g;function Od(n,t){n.seq.push(t),n.map[t.id]=t}function B_(n,t,e){let i=n.name,s=i.length;for($h.lastIndex=0;;){let r=$h.exec(i),a=$h.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Od(e,l===void 0?new jh(o,n,t):new tu(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new eu(o),Od(e,f)),e=f}}}var Ur=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);B_(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Bd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var z_=37297,k_=0;function V_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var zd=new re;function H_(n){Me._getMatrix(zd,Me.workingColorSpace,n);let t=`mat3( ${zd.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(n)){case ho:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function kd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+V_(n.getShaderSource(t),o)}else return r}function G_(n,t){let e=H_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W_={[Ah]:"Linear",[Th]:"Reinhard",[Eh]:"Cineon",[Rh]:"ACESFilmic",[Ph]:"AgX",[Ih]:"Neutral",[Ch]:"Custom"};function q_(n,t){let e=W_[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jl=new H;function X_(){Me.getLuminanceCoefficients(Jl);let n=Jl.x.toFixed(4),t=Jl.y.toFixed(4),e=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function Z_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function J_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Oo(n){return n!==""}function Vd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $_=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(n){return n.replace($_,K_)}function K_(n,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nu(e)}var Q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gd(n){return n.replace(Q_,j_)}function j_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var ty={[ts]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function ey(n){return ty[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ny={[Ms]:"ENVMAP_MODE_REFRACTION"};function iy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ny[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sy={[wh]:"ENVMAP_BLENDING_MULTIPLY",[ld]:"ENVMAP_BLENDING_MIX",[cd]:"ENVMAP_BLENDING_ADD"};function ry(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":sy[n.combine]||"ENVMAP_BLENDING_NONE"}function oy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=ey(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=iy(e),f=ry(e),u=Y_(e),d=Z_(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oo).join(`
`),p.length>0&&(p+=`
`)):(x=[Wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),p=[Wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?de.tonemapping_pars_fragment:"",e.toneMapping!==Fn?q_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,G_("linearToOutputTexel",e.outputColorSpace),X_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oo).join(`
`)),a=nu(a),a=Vd(a,e),a=Hd(a,e),o=nu(o),o=Vd(o,e),o=Hd(o,e),a=Gd(a),o=Gd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Uo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+x+a,w=g+p+o,b=Bd(s,s.VERTEX_SHADER,_),A=Bd(s,s.FRAGMENT_SHADER,w);s.attachShader(m,b),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(b)||"",I=s.getShaderInfoLog(A)||"",B=D.trim(),U=N.trim(),L=I.trim(),k=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,A);else{let V=kd(s,b,"vertex"),Q=kd(s,A,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+V+`
`+Q)}else B!==""?Qt("WebGLProgram: Program Info Log:",B):(U===""||L==="")&&(K=!1);K&&(R.diagnostics={runnable:k,programLog:B,vertexShader:{log:U,prefix:x},fragmentShader:{log:L,prefix:p}})}s.deleteShader(b),s.deleteShader(A),v=new Ur(s,m),S=J_(s,m)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,z_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=A,this}var ay=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new su(t),e.set(t,i)),i}},su=class{constructor(t){this.id=ay++,this.code=t,this.usedTimes=0}};function ly(n){return n===Ss||n===No||n===Do}function cy(n,t,e,i,s,r){let a=new br,o=new iu,c=new Set,l=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,S,P,R,D,N){let I=R.fog,B=D.geometry,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=t.get(v.envMap||U,L),K=u[v.type],V=i.precision;v.precision!==null&&(V=i.getMaxPrecision(v.precision),V!==v.precision&&Qt("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let Q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,rt=Q!==void 0?Q.length:0,ht=0;B.morphAttributes.position!==void 0&&(ht=1),B.morphAttributes.normal!==void 0&&(ht=2),B.morphAttributes.color!==void 0&&(ht=3);let Tt,Z,at,ut;if(K){let wt=Vi[K];Tt=wt.vertexShader,Z=wt.fragmentShader}else{Tt=v.vertexShader,Z=v.fragmentShader;let wt=o.getVertexShaderStage(v),he=o.getFragmentShaderStage(v);o.update(v,wt,he),at=wt.id,ut=he.id}let Dt=n.getRenderTarget(),tt=n.state.buffers.depth.getReversed(),mt=D.isInstancedMesh===!0,Zt=D.isBatchedMesh===!0,Pt=!!v.map,te=!!v.matcap,ce=!!k,Xt=ce&&k.isPMREMTexture===!0,Ne=!!v.aoMap,ye=!!v.lightMap,Te=!!v.bumpMap&&v.wireframe===!1,ie=!!v.normalMap,Ie=!!v.displacementMap,Ce=!!v.emissiveMap,we=!!v.metalnessMap,$=!!v.roughnessMap,Ut=v.anisotropy>0,F=v.clearcoat>0,ue=v.diffuseRoughness>0,It=v.dispersion>0,kt=v.retroreflectivity>0,J=v.iridescence>0,Nt=v.sheen>0,Rt=v.transmission>0,Ft=Ut&&!!v.anisotropyMap,C=F&&!!v.clearcoatMap,T=F&&!!v.clearcoatNormalMap,Y=F&&!!v.clearcoatRoughnessMap,ot=ue&&!!v.diffuseRoughnessMap,nt=J&&!!v.iridescenceMap,gt=J&&!!v.iridescenceThicknessMap,st=Nt&&!!v.sheenColorMap,j=Nt&&!!v.sheenRoughnessMap,it=!!v.specularMap,yt=!!v.specularColorMap,Ot=!!v.specularIntensityMap,O=Rt&&!!v.transmissionMap,et=Rt&&!!v.thicknessMap,ct=!!v.gradientMap,ft=!!v.alphaMap,St=v.alphaTest>0,bt=!!v.alphaHash,$t=!!v.extensions,lt=Fn;v.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(lt=n.toneMapping);let oe=Xt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ht={shaderID:K,shaderType:v.type,shaderName:v.name,vertexShader:Tt,fragmentShader:Z,defines:v.defines,customVertexShaderID:at,customFragmentShaderID:ut,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:Zt,batchingColor:Zt&&D._colorsTexture!==null,instancing:mt,instancingColor:mt&&D.instanceColor!==null,instancingMorph:mt&&D.morphTexture!==null,outputColorSpace:Dt===null?n.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pt,matcap:te,envMap:ce,envMapMode:ce&&k.mapping,envMapPMREM:Xt,envMapMaxLod:Xt?oe.length-1:null,envMapSize:Xt?oe[0].width:null,aoMap:Ne,lightMap:ye,bumpMap:Te,normalMap:ie,displacementMap:Ie,emissiveMap:Ce,normalMapObjectSpace:ie&&v.normalMapType===fd,normalMapTangentSpace:ie&&v.normalMapType===Xl,packedNormalMap:ie&&v.normalMapType===Xl&&ly(v.normalMap.format),metalnessMap:we,roughnessMap:$,anisotropy:Ut,anisotropyMap:Ft,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:ue,diffuseRoughnessMap:ot,dispersion:It,retroreflection:kt,iridescence:J,iridescenceMap:nt,iridescenceThicknessMap:gt,sheen:Nt,sheenColorMap:st,sheenRoughnessMap:j,specularMap:it,specularColorMap:yt,specularIntensityMap:Ot,transmission:Rt,transmissionMap:O,thicknessMap:et,gradientMap:ct,opaque:v.transparent===!1&&v.blending===ys&&v.alphaToCoverage===!1,alphaMap:ft,alphaTest:St,alphaHash:bt,combine:v.combine,mapUv:Pt&&d(v.map.channel),aoMapUv:Ne&&d(v.aoMap.channel),lightMapUv:ye&&d(v.lightMap.channel),bumpMapUv:Te&&d(v.bumpMap.channel),normalMapUv:ie&&d(v.normalMap.channel),displacementMapUv:Ie&&d(v.displacementMap.channel),emissiveMapUv:Ce&&d(v.emissiveMap.channel),metalnessMapUv:we&&d(v.metalnessMap.channel),roughnessMapUv:$&&d(v.roughnessMap.channel),anisotropyMapUv:Ft&&d(v.anisotropyMap.channel),clearcoatMapUv:C&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:st&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(v.sheenRoughnessMap.channel),specularMapUv:it&&d(v.specularMap.channel),specularColorMapUv:yt&&d(v.specularColorMap.channel),specularIntensityMapUv:Ot&&d(v.specularIntensityMap.channel),transmissionMapUv:O&&d(v.transmissionMap.channel),thicknessMapUv:et&&d(v.thicknessMap.channel),alphaMapUv:ft&&d(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ie||Ut),vertexNormals:!!B.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Pt||ft),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||B.attributes.normal===void 0&&ie===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:tt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:ht,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:Pt&&v.map.isVideoTexture===!0&&Me.getTransfer(v.map.colorSpace)===Le,decodeVideoTextureEmissive:Ce&&v.emissiveMap.isVideoTexture===!0&&Me.getTransfer(v.emissiveMap.colorSpace)===Le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Nn,flipSided:v.side===Ln,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$t&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&v.extensions.multiDraw===!0||Zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)S.push(P),S.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(p(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let S=u[v.type],P;if(S){let R=Vi[S];P=Ad.clone(R.uniforms)}else P=v.uniforms;return P}function w(v,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new oy(n,S,v,s),l.push(P),h.set(S,P)),P}function b(v){if(--v.usedTimes===0){let S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:A,programs:l,dispose:M}}function hy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function uy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function qd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,x,p,g){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},n[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=m,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=p,_.group=g),t++,_}function c(u,d,m,x,p,g,_){_.reversedDepth===!0&&(p=-p);let w=o(u,d,m,x,p,g);m.transmission>0?i.push(w):m.transparent===!0?s.push(w):e.push(w)}function l(u,d,m,x,p,g){let _=o(u,d,m,x,p,g);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||uy),i.length>1&&i.sort(d||qd),s.length>1&&s.sort(d||qd)}function f(){for(let u=t,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function fy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Xd,n.set(i,[a])):s>=r.length?(a=new Xd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function dy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new pe};break;case"SpotLight":e={position:new H,direction:new H,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function py(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var my=0;function gy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function xy(n){let t=new dy,e=py(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Gt,a=new Gt;function o(l){let h=0,f=0,u=0,d=0,m=0,x=0,p=0,g=0,_=0,w=0,b=0,A=0,M=0,v=0,S=0,P=0;l.sort(gy);for(let D=0,N=l.length;D<N;D++){let I=l[D],B=I.color,U=I.intensity,L=I.distance,k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ss?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=B.r*U,f+=B.g*U,u+=B.b*U;else if(I.isSunLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,Q=e.get(I);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[m]=Q,i.sunShadowMap[m]=k;let rt=V.getViewportCount();for(let ht=0;ht<rt;ht++)i.sunShadowMatrix[x+ht]=V.getMatrix(ht),i.sunShadowCascade[x+ht]=V._cascadeData[ht];x+=rt,m++}i.sun[d]=K,d++}else if(I.isDirectionalLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,Q=e.get(I);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,i.directionalShadow[p]=Q,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=I.shadow.matrix,A++}i.directional[p]=K,p++}else if(I.isSpotLight){let K=t.get(I);K.position.setFromMatrixPosition(I.matrixWorld),K.color.copy(B).multiplyScalar(U),K.distance=L,K.coneCos=Math.cos(I.angle),K.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),K.decay=I.decay,i.spot[_]=K;let V=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,V.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[_]=V.matrix,I.castShadow){let Q=e.get(I);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,i.spotShadow[_]=Q,i.spotShadowMap[_]=k,v++}_++}else if(I.isRectAreaLight){let K=t.get(I);K.color.copy(B).multiplyScalar(U),K.halfWidth.set(I.width*.5,0,0),K.halfHeight.set(0,I.height*.5,0),i.rectArea[w]=K,w++}else if(I.isPointLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),K.distance=I.distance,K.decay=I.decay,I.castShadow){let V=I.shadow,Q=e.get(I);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,Q.shadowCameraNear=V.camera.near,Q.shadowCameraFar=V.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=I.shadow.matrix,M++}i.point[g]=K,g++}else if(I.isHemisphereLight){let K=t.get(I);K.skyColor.copy(I.color).multiplyScalar(U),K.groundColor.copy(I.groundColor).multiplyScalar(U),i.hemi[b]=K,b++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let R=i.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==w||R.hemiLength!==b||R.numSunShadows!==m||R.numDirectionalShadows!==A||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=p,i.spot.length=_,i.rectArea.length=w,i.point.length=g,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=p,R.pointLength=g,R.spotLength=_,R.rectAreaLength=w,R.hemiLength=b,R.numSunShadows=m,R.numDirectionalShadows=A,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=S,i.version=my++)}function c(l,h){let f=0,u=0,d=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let _=0,w=l.length;_<w;_++){let b=l[_];if(b.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),f++}else if(b.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(b.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:i}}function Yd(n){let t=new xy(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function vy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yd(n),t.set(s,[o])):r>=a.length?(o=new Yd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var _y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yy=`uniform sampler2D shadow_pass;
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
}`,My=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Sy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Zd=new Gt,Fo=new H,Kh=new H;function by(n,t,e){let i=new gs,s=new ne,r=new ne,a=new _e,o=new Rr,c=new $a,l={},h=e.maxTextureSize,f={[Bi]:Ln,[Ln]:Bi,[Nn]:Nn},u=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:_y,fragmentShader:yy}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new ri;m.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ye(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ts;let g=this.type;this.render=function(M,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Gf&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ts);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Vs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=g!==this.type;I&&v.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(U=>U.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,U=M.length;B<U;B++){let L=M[B],k=L.shadow;if(k===void 0){Qt("WebGLShadowMap:",L,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let K=k.getFrameExtents();s.multiply(K),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,k.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Lr){if(L.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Gn(s.x,s.y,{format:Ss,type:Si,minFilter:gn,magFilter:gn,generateMipmaps:!1}),k.map.texture.name=L.name+".shadowMap",k.map.depthTexture=new ji(s.x,s.y,Xn),k.map.depthTexture.name=L.name+".shadowMapDepth",k.map.depthTexture.format=Ui,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ge,k.map.depthTexture.magFilter=Ge}else L.isPointLight?(k.map=new Bo(s.x),k.map.depthTexture=new xo(s.x,Mi)):(k.map=new Gn(s.x,s.y),k.map.depthTexture=new ji(s.x,s.y,Mi)),k.map.depthTexture.name=L.name+".shadowMap",k.map.depthTexture.format=Ui,this.type===ts?(k.map.depthTexture.compareFunction=V?Hh:Vh,k.map.depthTexture.minFilter=gn,k.map.depthTexture.magFilter=gn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ge,k.map.depthTexture.magFilter=Ge);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();L.isPointLight!==!0&&k.updateMatrices(L,S);let rt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let ht=0;ht<Q;ht++){let Tt=k.getCamera(ht);if(L.isPointLight){let Z=k.camera,at=k.matrix,ut=L.distance||Z.far;ut!==Z.far&&(Z.far=ut,Z.updateProjectionMatrix()),Fo.setFromMatrixPosition(L.matrixWorld),Z.position.copy(Fo),Kh.copy(Z.position),Kh.add(My[ht]),Z.up.copy(Sy[ht]),Z.lookAt(Kh),Z.updateMatrixWorld(),at.makeTranslation(-Fo.x,-Fo.y,-Fo.z),Zd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Zd,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,ht),n.clear();else{ht===0&&(n.setRenderTarget(k.map),n.clear());let Z=k.getViewport(ht);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(a)}i=k.getFrustum(ht),b(v,S,Tt,L,rt,this.type)}k.isPointLightShadow!==!0&&this.type===Lr&&_(k,S),k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(P,R,D)};function _(M,v){let S=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Gn(s.x,s.y,{format:Ss,type:Si}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(v,null,S,u,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(v,null,S,d,x,null)}function w(M,v,S,P){let R=null,D=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)R=D;else if(R=S.isPointLight===!0?c:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=R.uuid,I=v.uuid,B=l[N];B===void 0&&(B={},l[N]=B);let U=B[I];U===void 0&&(U=R.clone(),B[I]=U,v.addEventListener("dispose",A)),R=U}if(R.visible=v.visible,R.wireframe=v.wireframe,P===Lr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:f[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=n.properties.get(R);N.light=S}return R}function b(M,v,S,P,R,D){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Lr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let B=t.update(M),U=M.material;if(Array.isArray(U)){let L=B.groups;for(let k=0,K=L.length;k<K;k++){let V=L[k],Q=U[V.materialIndex];if(Q&&Q.visible){let rt=w(M,Q,P,D);M.onBeforeShadow(n,M,v,S,B,rt,V),n.renderBufferDirect(S,null,B,rt,M,V),M.onAfterShadow(n,M,v,S,B,rt,V)}}}else if(U.visible){let L=w(M,U,P,D);M.onBeforeShadow(n,M,v,S,B,L,null),n.renderBufferDirect(S,null,B,L,M,null),M.onAfterShadow(n,M,v,S,B,L,null)}}let I=M.children;for(let B=0,U=I.length;B<U;B++)b(I[B],v,S,P,R,D)}function A(M){M.target.removeEventListener("dispose",A);for(let S in l){let P=l[S],R=M.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function wy(n,t){function e(){let O=!1,et=new _e,ct=null,ft=new _e(0,0,0,0);return{setMask:function(St){ct!==St&&!O&&(n.colorMask(St,St,St,St),ct=St)},setLocked:function(St){O=St},setClear:function(St,bt,$t,lt,oe){oe===!0&&(St*=lt,bt*=lt,$t*=lt),et.set(St,bt,$t,lt),ft.equals(et)===!1&&(n.clearColor(St,bt,$t,lt),ft.copy(et))},reset:function(){O=!1,ct=null,ft.set(-1,0,0,0)}}}function i(){let O=!1,et=!1,ct=null,ft=null,St=null;return{setReversed:function(bt){if(et!==bt){let $t=t.get("EXT_clip_control");bt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),et=bt;let lt=St;St=null,this.setClear(lt)}},getReversed:function(){return et},setTest:function(bt){bt?tt(n.DEPTH_TEST):mt(n.DEPTH_TEST)},setMask:function(bt){ct!==bt&&!O&&(n.depthMask(bt),ct=bt)},setFunc:function(bt){if(et&&(bt=bd[bt]),ft!==bt){switch(bt){case Da:n.depthFunc(n.NEVER);break;case Ua:n.depthFunc(n.ALWAYS);break;case Fa:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case Oa:n.depthFunc(n.EQUAL);break;case Ba:n.depthFunc(n.GEQUAL);break;case za:n.depthFunc(n.GREATER);break;case ka:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=bt}},setLocked:function(bt){O=bt},setClear:function(bt){St!==bt&&(St=bt,et&&(bt=1-bt),n.clearDepth(bt))},reset:function(){O=!1,ct=null,ft=null,St=null,et=!1}}}function s(){let O=!1,et=null,ct=null,ft=null,St=null,bt=null,$t=null,lt=null,oe=null;return{setTest:function(Ht){O||(Ht?tt(n.STENCIL_TEST):mt(n.STENCIL_TEST))},setMask:function(Ht){et!==Ht&&!O&&(n.stencilMask(Ht),et=Ht)},setFunc:function(Ht,wt,he){(ct!==Ht||ft!==wt||St!==he)&&(n.stencilFunc(Ht,wt,he),ct=Ht,ft=wt,St=he)},setOp:function(Ht,wt,he){(bt!==Ht||$t!==wt||lt!==he)&&(n.stencilOp(Ht,wt,he),bt=Ht,$t=wt,lt=he)},setLocked:function(Ht){O=Ht},setClear:function(Ht){oe!==Ht&&(n.clearStencil(Ht),oe=Ht)},reset:function(){O=!1,et=null,ct=null,ft=null,St=null,bt=null,$t=null,lt=null,oe=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,w=null,b=null,A=null,M=null,v=null,S=new pe(0,0,0),P=0,R=!1,D=null,N=null,I=null,B=null,U=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=K>=2);let Q=null,rt={},ht=n.getParameter(n.SCISSOR_BOX),Tt=n.getParameter(n.VIEWPORT),Z=new _e().fromArray(ht),at=new _e().fromArray(Tt);function ut(O,et,ct,ft){let St=new Uint8Array(4),bt=n.createTexture();n.bindTexture(O,bt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<ct;$t++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(et+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return bt}let Dt={};Dt[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),Dt[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Dt[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(n.DEPTH_TEST),a.setFunc(vr),ie(!1),Ie(vh),tt(n.CULL_FACE),ye(Vs);function tt(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function mt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Zt(O,et){return O===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===et&&u[n.READ_FRAMEBUFFER]===et?!1:(n.bindFramebuffer(n.FRAMEBUFFER,et),u[n.DRAW_FRAMEBUFFER]=et,u[n.READ_FRAMEBUFFER]=et,!0):u[O]===et?!1:(n.bindFramebuffer(O,et),u[O]=et,!0)}function Pt(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),u[O]||null}function te(O,et){let ct=m,ft=!1;if(O){ct=d.get(et),ct===void 0&&(ct=[],d.set(et,ct));let St=O.textures;if(ct.length!==St.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,$t=St.length;bt<$t;bt++)ct[bt]=n.COLOR_ATTACHMENT0+bt;ct.length=St.length,ft=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,ft=!0);ft&&n.drawBuffers(ct)}function ce(O){return x!==O?(n.useProgram(O),x=O,!0):!1}let Xt={[Hs]:n.FUNC_ADD,[qf]:n.FUNC_SUBTRACT,[Xf]:n.FUNC_REVERSE_SUBTRACT};Xt[Yf]=n.MIN,Xt[Zf]=n.MAX;let Ne={[Jf]:n.ZERO,[$f]:n.ONE,[Kf]:n.SRC_COLOR,[Sh]:n.SRC_ALPHA,[id]:n.SRC_ALPHA_SATURATE,[ed]:n.DST_COLOR,[jf]:n.DST_ALPHA,[Qf]:n.ONE_MINUS_SRC_COLOR,[bh]:n.ONE_MINUS_SRC_ALPHA,[nd]:n.ONE_MINUS_DST_COLOR,[td]:n.ONE_MINUS_DST_ALPHA,[sd]:n.CONSTANT_COLOR,[rd]:n.ONE_MINUS_CONSTANT_COLOR,[od]:n.CONSTANT_ALPHA,[ad]:n.ONE_MINUS_CONSTANT_ALPHA};function ye(O,et,ct,ft,St,bt,$t,lt,oe,Ht){if(O===Vs){p===!0&&(mt(n.BLEND),p=!1);return}if(p===!1&&(tt(n.BLEND),p=!0),O!==Wf){if(O!==g||Ht!==R){if((_!==Hs||A!==Hs)&&(n.blendEquation(n.FUNC_ADD),_=Hs,A=Hs),Ht)switch(O){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _h:n.blendFunc(n.ONE,n.ONE);break;case yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:jt("WebGLState: Invalid blending: ",O);break}else switch(O){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _h:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yh:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",O);break}w=null,b=null,M=null,v=null,S.set(0,0,0),P=0,g=O,R=Ht}return}St=St||et,bt=bt||ct,$t=$t||ft,(et!==_||St!==A)&&(n.blendEquationSeparate(Xt[et],Xt[St]),_=et,A=St),(ct!==w||ft!==b||bt!==M||$t!==v)&&(n.blendFuncSeparate(Ne[ct],Ne[ft],Ne[bt],Ne[$t]),w=ct,b=ft,M=bt,v=$t),(lt.equals(S)===!1||oe!==P)&&(n.blendColor(lt.r,lt.g,lt.b,oe),S.copy(lt),P=oe),g=O,R=!1}function Te(O,et){O.side===Nn?mt(n.CULL_FACE):tt(n.CULL_FACE);let ct=O.side===Ln;et&&(ct=!ct),ie(ct),O.blending===ys&&O.transparent===!1?ye(Vs):ye(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let ft=O.stencilWrite;o.setTest(ft),ft&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),we(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie(O){D!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),D=O)}function Ie(O){O!==Vf?(tt(n.CULL_FACE),O!==N&&(O===vh?n.cullFace(n.BACK):O===Hf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):mt(n.CULL_FACE),N=O}function Ce(O){O!==I&&(k&&n.lineWidth(O),I=O)}function we(O,et,ct){O?(tt(n.POLYGON_OFFSET_FILL),(B!==et||U!==ct)&&(B=et,U=ct,a.getReversed()&&(et=-et,ct=-ct),n.polygonOffset(et,ct))):mt(n.POLYGON_OFFSET_FILL)}function $(O){O?tt(n.SCISSOR_TEST):mt(n.SCISSOR_TEST)}function Ut(O){O===void 0&&(O=n.TEXTURE0+L-1),Q!==O&&(n.activeTexture(O),Q=O)}function F(O,et,ct){ct===void 0&&(Q===null?ct=n.TEXTURE0+L-1:ct=Q);let ft=rt[ct];ft===void 0&&(ft={type:void 0,texture:void 0},rt[ct]=ft),(ft.type!==O||ft.texture!==et)&&(Q!==ct&&(n.activeTexture(ct),Q=ct),n.bindTexture(O,et||Dt[O]),ft.type=O,ft.texture=et)}function ue(){let O=rt[Q];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function It(){try{n.compressedTexImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function kt(){try{n.compressedTexImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function J(){try{n.texSubImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function Nt(){try{n.texSubImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function Rt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function Ft(){try{n.compressedTexSubImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function C(){try{n.texStorage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function T(){try{n.texStorage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function Y(){try{n.texImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function ot(){try{n.texImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function nt(O){return f[O]!==void 0?f[O]:n.getParameter(O)}function gt(O,et){f[O]!==et&&(n.pixelStorei(O,et),f[O]=et)}function st(O){Z.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Z.copy(O))}function j(O){at.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),at.copy(O))}function it(O,et){let ct=l.get(et);ct===void 0&&(ct=new WeakMap,l.set(et,ct));let ft=ct.get(O);ft===void 0&&(ft=n.getUniformBlockIndex(et,O.name),n.uniformBlockBinding(et,ft,ft),ct.set(O,ft))}function yt(O,et,ct){let St=l.get(et).get(O);c[St]!==ct&&(n.bindBufferBase(n.UNIFORM_BUFFER,St,ct),c[St]=ct)}function Ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,rt={},u={},c={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,w=null,b=null,A=null,M=null,v=null,S=new pe(0,0,0),P=0,R=!1,D=null,N=null,I=null,B=null,U=null,Z.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:mt,bindFramebuffer:Zt,getBoundFramebuffer:Pt,drawBuffers:te,useProgram:ce,setBlending:ye,setMaterial:Te,setFlipSided:ie,setCullFace:Ie,setLineWidth:Ce,setPolygonOffset:we,setScissorTest:$,activeTexture:Ut,bindTexture:F,unbindTexture:ue,compressedTexImage2D:It,compressedTexImage3D:kt,texImage2D:Y,texImage3D:ot,pixelStorei:gt,getParameter:nt,updateUBOMapping:it,uniformBlockBinding:yt,texStorage2D:C,texStorage3D:T,texSubImage2D:J,texSubImage3D:Nt,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Ft,scissor:st,viewport:j,reset:Ot}}function Ay(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ne,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,x=new FinalizationRegistry(C=>m.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return p?new OffscreenCanvas(C,T):yr("canvas")}function _(C,T,Y){let ot=1,nt=Ft(C);if((nt.width>Y||nt.height>Y)&&(ot=Y/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let gt=Math.floor(ot*nt.width),st=Math.floor(ot*nt.height);u===void 0&&(u=g(gt,st));let j=T?g(gt,st):u;return j.width=gt,j.height=st,j.getContext("2d").drawImage(C,0,0,gt,st),Qt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+gt+"x"+st+")."),j}else return"data"in C&&Qt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function w(C){return C.type===Xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,T,Y,ot,nt,gt=!1){if(C!==null){if(n[C]!==void 0)return n[C];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let st;ot&&(st=t.get("EXT_texture_norm16"),st||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===n.RED&&(Y===n.FLOAT&&(j=n.R32F),Y===n.HALF_FLOAT&&(j=n.R16F),Y===n.UNSIGNED_BYTE&&(j=n.R8),Y===n.UNSIGNED_SHORT&&st&&(j=st.R16_EXT),Y===n.SHORT&&st&&(j=st.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.R8UI),Y===n.UNSIGNED_SHORT&&(j=n.R16UI),Y===n.UNSIGNED_INT&&(j=n.R32UI),Y===n.BYTE&&(j=n.R8I),Y===n.SHORT&&(j=n.R16I),Y===n.INT&&(j=n.R32I)),T===n.RG&&(Y===n.FLOAT&&(j=n.RG32F),Y===n.HALF_FLOAT&&(j=n.RG16F),Y===n.UNSIGNED_BYTE&&(j=n.RG8),Y===n.UNSIGNED_SHORT&&st&&(j=st.RG16_EXT),Y===n.SHORT&&st&&(j=st.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.RG8UI),Y===n.UNSIGNED_SHORT&&(j=n.RG16UI),Y===n.UNSIGNED_INT&&(j=n.RG32UI),Y===n.BYTE&&(j=n.RG8I),Y===n.SHORT&&(j=n.RG16I),Y===n.INT&&(j=n.RG32I)),T===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(j=n.RGB16UI),Y===n.UNSIGNED_INT&&(j=n.RGB32UI),Y===n.BYTE&&(j=n.RGB8I),Y===n.SHORT&&(j=n.RGB16I),Y===n.INT&&(j=n.RGB32I)),T===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),Y===n.UNSIGNED_INT&&(j=n.RGBA32UI),Y===n.BYTE&&(j=n.RGBA8I),Y===n.SHORT&&(j=n.RGBA16I),Y===n.INT&&(j=n.RGBA32I)),T===n.RGB&&(Y===n.UNSIGNED_SHORT&&st&&(j=st.RGB16_EXT),Y===n.SHORT&&st&&(j=st.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),T===n.RGBA){let it=gt?ho:Me.getTransfer(nt);Y===n.FLOAT&&(j=n.RGBA32F),Y===n.HALF_FLOAT&&(j=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(j=it===Le?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&st&&(j=st.RGBA16_EXT),Y===n.SHORT&&st&&(j=st.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(C,T){let Y;return C?T===null||T===Mi||T===Gs?Y=n.DEPTH24_STENCIL8:T===Xn?Y=n.DEPTH32F_STENCIL8:T===Nr&&(Y=n.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Mi||T===Gs?Y=n.DEPTH_COMPONENT24:T===Xn?Y=n.DEPTH_COMPONENT32F:T===Nr&&(Y=n.DEPTH_COMPONENT16),Y}function S(C,T){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ge&&C.minFilter!==gn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function P(C){let T=new WeakRef(C);i.get(C).__ref=T,m.add(T),x.register(C,T,T)}function R(C){let T=i.get(C).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function D(C){I(C.target)}function N(C){B(C.target)}function I(C){C.removeEventListener("dispose",D),R(C),L(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function B(C){C.removeEventListener("dispose",N),R(C),K(C)}function U(){for(let C of m){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):I(T))}m.clear(),f.clear()}function L(C){let T=i.get(C);if(T.__webglInit===void 0)return;let Y=C.source,ot=d.get(Y);if(ot){let nt=ot[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&k(C),Object.keys(ot).length===0&&d.delete(Y)}i.remove(C)}function k(C){let T=i.get(C);n.deleteTexture(T.__webglTexture);let Y=C.source,ot=d.get(Y);delete ot[T.__cacheKey],a.memory.textures--}function K(C){let T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=C.depthTexture;if(Y&&Y.renderTarget===C&&I(Y),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let gt=0;gt<T.__webglFramebuffer[nt].length;gt++)n.deleteFramebuffer(T.__webglFramebuffer[nt][gt]);else n.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)n.deleteFramebuffer(T.__webglFramebuffer[nt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ot=C.textures;for(let nt=0,gt=ot.length;nt<gt;nt++){let st=i.get(ot[nt]);st.__webglTexture&&(n.deleteTexture(st.__webglTexture),a.memory.textures--),i.remove(ot[nt])}i.remove(C)}let V=0;function Q(){V=0}function rt(){return V}function ht(C){V=C}function Tt(){let C=V;return C>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function Z(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function at(C,T){let Y=i.get(C);if(C.isVideoTexture&&Nt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){let ot=C.image;if(ot===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(Y,C,T);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+T)}function ut(C,T){let Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){ye(Y,C,T);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+T)}function Dt(C,T){let Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){ye(Y,C,T);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+T)}function tt(C,T){let Y=i.get(C);if(C.version>0&&Y.__version!==C.version){Te(Y,C,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+T)}let mt={[ds]:n.REPEAT,[Ni]:n.CLAMP_TO_EDGE,[Va]:n.MIRRORED_REPEAT},Zt={[Ge]:n.NEAREST,[cl]:n.NEAREST_MIPMAP_NEAREST,[Nh]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[hd]:n.LINEAR_MIPMAP_NEAREST,[yi]:n.LINEAR_MIPMAP_LINEAR},Pt={[pd]:n.NEVER,[Gh]:n.ALWAYS,[md]:n.LESS,[Vh]:n.LEQUAL,[gd]:n.EQUAL,[Hh]:n.GEQUAL,[xd]:n.GREATER,[vd]:n.NOTEQUAL};function te(C,T){let Y=T.magFilter,ot=T.minFilter;if(T.type===Xn&&T.format!==Ui&&T.format!==zi&&t.has("OES_texture_float_linear")===!1&&((Y!==Ge||ot!==Ge&&ot!==cl)&&Di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Ge,ot=ot!==Ge&&ot!==gn&&T.mipmaps.length>0?cl:Ge),n.texParameteri(C,n.TEXTURE_WRAP_S,mt[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,mt[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,mt[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Zt[Y]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Zt[ot]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Pt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ge||T.minFilter!==Nh&&T.minFilter!==yi||T.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ce(C,T){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",D),P(T));let ot=T.source,nt=d.get(ot);nt===void 0&&(nt={},d.set(ot,nt));let gt=Z(T);if(gt!==C.__cacheKey){nt[gt]===void 0&&(nt[gt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),nt[gt].usedTimes++;let st=nt[C.__cacheKey];st!==void 0&&(nt[C.__cacheKey].usedTimes--,st.usedTimes===0&&k(T)),C.__cacheKey=gt,C.__webglTexture=nt[gt].texture}return Y}function Xt(C,T,Y){return Math.floor(Math.floor(C/Y)/T)}function Ne(C,T,Y,ot){let gt=C.updateRanges;if(gt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Y,ot,T.data);else{gt.sort((Ot,O)=>Ot.start-O.start);let st=0;for(let Ot=1;Ot<gt.length;Ot++){let O=gt[st],et=gt[Ot],ct=O.start+O.count,ft=Xt(et.start,T.width,4),St=Xt(O.start,T.width,4);et.start<=ct+1&&ft===St&&Xt(et.start+et.count-1,T.width,4)===ft?O.count=Math.max(O.count,et.start+et.count-O.start):(++st,gt[st]=et)}gt.length=st+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),it=e.getParameter(n.UNPACK_SKIP_PIXELS),yt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Ot=0,O=gt.length;Ot<O;Ot++){let et=gt[Ot],ct=Math.floor(et.start/4),ft=Math.ceil(et.count/4),St=ct%T.width,bt=Math.floor(ct/T.width),$t=ft,lt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,St),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(n.TEXTURE_2D,0,St,bt,$t,lt,Y,ot,T.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt)}}function ye(C,T,Y){let ot=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ot=n.TEXTURE_3D);let nt=ce(C,T),gt=T.source;e.bindTexture(ot,C.__webglTexture,n.TEXTURE0+Y);let st=i.get(gt);if(gt.version!==st.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let lt=Me.getPrimaries(Me.workingColorSpace),oe=T.colorSpace===Yn?null:Me.getPrimaries(T.colorSpace),Ht=T.colorSpace===Yn||lt===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let it=_(T.image,!1,s.maxTextureSize);it=Rt(T,it);let yt=r.convert(T.format,T.colorSpace),Ot=r.convert(T.type),O=M(T.internalFormat,yt,Ot,T.normalized,T.colorSpace,T.isVideoTexture);te(ot,T);let et,ct=T.mipmaps,ft=T.isVideoTexture!==!0,St=st.__version===void 0||nt===!0,bt=gt.dataReady,$t=S(T,it);if(T.isDepthTexture)O=v(T.format===zi,T.type),St&&(ft?e.texStorage2D(n.TEXTURE_2D,1,O,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,O,it.width,it.height,0,yt,Ot,null));else if(T.isDataTexture)if(ct.length>0){ft&&St&&e.texStorage2D(n.TEXTURE_2D,$t,O,ct[0].width,ct[0].height);for(let lt=0,oe=ct.length;lt<oe;lt++)et=ct[lt],ft?bt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,et.width,et.height,yt,Ot,et.data):e.texImage2D(n.TEXTURE_2D,lt,O,et.width,et.height,0,yt,Ot,et.data);T.generateMipmaps=!1}else ft?(St&&e.texStorage2D(n.TEXTURE_2D,$t,O,it.width,it.height),bt&&Ne(T,it,yt,Ot)):e.texImage2D(n.TEXTURE_2D,0,O,it.width,it.height,0,yt,Ot,it.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ft&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,O,ct[0].width,ct[0].height,it.depth);for(let lt=0,oe=ct.length;lt<oe;lt++)if(et=ct[lt],T.format!==Bn)if(yt!==null)if(ft){if(bt)if(T.layerUpdates.size>0){let Ht=Jh(et.width,et.height,T.format,T.type);for(let wt of T.layerUpdates){let he=et.data.subarray(wt*Ht/et.data.BYTES_PER_ELEMENT,(wt+1)*Ht/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,wt,et.width,et.height,1,yt,he)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,et.width,et.height,it.depth,yt,et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,O,et.width,et.height,it.depth,0,et.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,et.width,et.height,it.depth,yt,Ot,et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,O,et.width,et.height,it.depth,0,yt,Ot,et.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ft&&St&&e.texStorage2D(n.TEXTURE_2D,$t,O,ct[0].width,ct[0].height);for(let lt=0,oe=ct.length;lt<oe;lt++)et=ct[lt],T.format!==Bn?yt!==null?ft?bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,et.width,et.height,yt,et.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,O,et.width,et.height,0,et.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?bt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,et.width,et.height,yt,Ot,et.data):e.texImage2D(n.TEXTURE_2D,lt,O,et.width,et.height,0,yt,Ot,et.data)}else if(T.isDataArrayTexture)if(ft){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,O,it.width,it.height,it.depth),bt)if(T.layerUpdates.size>0){let lt=Jh(it.width,it.height,T.format,T.type);for(let oe of T.layerUpdates){let Ht=it.data.subarray(oe*lt/it.data.BYTES_PER_ELEMENT,(oe+1)*lt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,it.width,it.height,1,yt,Ot,Ht)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,yt,Ot,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,it.width,it.height,it.depth,0,yt,Ot,it.data);else if(T.isData3DTexture)ft?(St&&e.texStorage3D(n.TEXTURE_3D,$t,O,it.width,it.height,it.depth),bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,yt,Ot,it.data)):e.texImage3D(n.TEXTURE_3D,0,O,it.width,it.height,it.depth,0,yt,Ot,it.data);else if(T.isFramebufferTexture){if(St)if(ft)e.texStorage2D(n.TEXTURE_2D,$t,O,it.width,it.height);else{let lt=it.width,oe=it.height;for(let Ht=0;Ht<$t;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,O,lt,oe,0,yt,Ot,null),lt>>=1,oe>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let lt=n.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==lt){lt.appendChild(it),f.add(T),lt.onpaint=he=>{let qe=he.changedElements;for(let Cn of f)qe.includes(Cn.image)&&(Cn.needsUpdate=!0)},lt.requestPaint();return}let oe;try{oe=lt.getElementImageDefaultSize(it)}catch(he){if(he.name!=="InvalidStateError")throw he;lt.requestPaint();return}let Ht=Math.ceil(oe.width),wt=Math.ceil(oe.height);if(Ht===0||wt===0)return;(St||C.__width!==Ht||C.__height!==wt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ht,wt,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Ht,C.__height=wt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,it,{width:Ht,height:wt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ft&&St){let lt=Ft(ct[0]);e.texStorage2D(n.TEXTURE_2D,$t,O,lt.width,lt.height)}for(let lt=0,oe=ct.length;lt<oe;lt++)et=ct[lt],ft?bt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,yt,Ot,et):e.texImage2D(n.TEXTURE_2D,lt,O,yt,Ot,et);T.generateMipmaps=!1}else if(ft){if(St){let lt=Ft(it);e.texStorage2D(n.TEXTURE_2D,$t,O,lt.width,lt.height)}bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Ot,it)}else e.texImage2D(n.TEXTURE_2D,0,O,yt,Ot,it);w(T)&&T.mipmapsAutoUpdate===!0&&b(ot),st.__version=gt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Te(C,T,Y){if(T.image.length!==6)return;let ot=ce(C,T),nt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+Y);let gt=i.get(nt);if(nt.version!==gt.__version||ot===!0){e.activeTexture(n.TEXTURE0+Y);let st=Me.getPrimaries(Me.workingColorSpace),j=T.colorSpace===Yn?null:Me.getPrimaries(T.colorSpace),it=T.colorSpace===Yn||st===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let yt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ot=T.image[0]&&T.image[0].isDataTexture,O=[];for(let wt=0;wt<6;wt++)!yt&&!Ot?O[wt]=_(T.image[wt],!0,s.maxCubemapSize):O[wt]=Ot?T.image[wt].image:T.image[wt],O[wt]=Rt(T,O[wt]);let et=O[0],ct=r.convert(T.format,T.colorSpace),ft=r.convert(T.type),St=M(T.internalFormat,ct,ft,T.normalized,T.colorSpace),bt=T.isVideoTexture!==!0,$t=gt.__version===void 0||ot===!0,lt=nt.dataReady,oe=S(T,et);te(n.TEXTURE_CUBE_MAP,T);let Ht;if(T.isDepthTexture){if(St=v(T.format===zi,T.type),$t)if(bt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,St,et.width,et.height);else for(let wt=0;wt<6;wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,St,et.width,et.height,0,ct,ft,null)}else if(yt){bt&&$t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,oe,St,et.width,et.height);for(let wt=0;wt<6;wt++){Ht=O[wt].mipmaps;for(let he=0;he<Ht.length;he++){let qe=Ht[he];T.format!==Bn?ct!==null?bt?lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he,0,0,qe.width,qe.height,ct,qe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he,St,qe.width,qe.height,0,qe.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he,0,0,qe.width,qe.height,ct,ft,qe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he,St,qe.width,qe.height,0,ct,ft,qe.data)}}}else{if(Ht=T.mipmaps,bt&&$t){Ht.length>0&&oe++;let wt=Ft(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,oe,St,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Ot){bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,O[wt].width,O[wt].height,ct,ft,O[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,St,O[wt].width,O[wt].height,0,ct,ft,O[wt].data);for(let he=0;he<Ht.length;he++){let Cn=Ht[he].image[wt].image;bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he+1,0,0,Cn.width,Cn.height,ct,ft,Cn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he+1,St,Cn.width,Cn.height,0,ct,ft,Cn.data)}}else{bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ct,ft,O[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,St,ct,ft,O[wt]);for(let he=0;he<Ht.length;he++){let qe=Ht[he];bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he+1,0,0,ct,ft,qe.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he+1,St,ct,ft,qe.image[wt])}}}w(T)&&T.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),gt.__version=nt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ie(C,T,Y,ot,nt,gt){let st=r.convert(Y.format,Y.colorSpace),j=r.convert(Y.type),it=M(Y.internalFormat,st,j,Y.normalized,Y.colorSpace),yt=i.get(T),Ot=i.get(Y);if(Ot.__renderTarget=T,!yt.__hasExternalTextures){let O=Math.max(1,T.width>>gt),et=Math.max(1,T.height>>gt);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,gt,it,O,et,T.depth,0,st,j,null):e.texImage2D(nt,gt,it,O,et,0,st,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),J(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,nt,Ot.__webglTexture,0,kt(T)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,nt,Ot.__webglTexture,gt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(C,T,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){let ot=T.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,gt=v(T.stencilBuffer,nt),st=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;J(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(T),gt,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(T),gt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,gt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,C)}else{let ot=T.textures;for(let nt=0;nt<ot.length;nt++){let gt=ot[nt],st=r.convert(gt.format,gt.colorSpace),j=r.convert(gt.type),it=M(gt.internalFormat,st,j,gt.normalized,gt.colorSpace);J(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(T),it,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(T),it,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,it,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(C,T,Y){let ot=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(T.depthTexture);nt.__renderTarget=T;let gt=ot?T.depthTexture.image[0]:T.depthTexture.image;(!nt.__webglTexture||gt.width!==T.width||gt.height!==T.height)&&(gt.width=T.width,gt.height=T.height,T.depthTexture.needsUpdate=!0),ot?tt(T.depthTexture,0):at(T.depthTexture,0);let st=nt.__webglTexture,j=kt(T),it=ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,yt=T.depthTexture.format===zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ui)J(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,it,st,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,yt,it,st,0);else if(T.depthTexture.format===zi)J(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,it,st,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,yt,it,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(C){let T=i.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ot=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ot){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=ot}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let ot=0;ot<6;ot++)Ce(T.__webglFramebuffer[ot],C,ot);else C.texture.mipmaps.length>0?Ce(T.__webglFramebuffer[0],C,0):Ce(T.__webglFramebuffer,C,0);else if(Y){T.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ot]),T.__webglDepthbuffer[ot]===void 0)T.__webglDepthbuffer[ot]=n.createRenderbuffer(),Ie(T.__webglDepthbuffer[ot],C,!1);else{let nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,gt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ie(T.__webglDepthbuffer,C,!1);else{let nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,gt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function $(C,T,Y){let ot=i.get(C);T!==void 0&&ie(ot.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&we(C)}function Ut(C){let T=C.texture,Y=i.get(C),ot=i.get(T);C.addEventListener("dispose",N),P(C);let nt=C.textures,gt=C.isWebGLCubeRenderTarget===!0,st=nt.length>1;if(st||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=T.version,a.memory.textures++),gt){Y.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){Y.__webglFramebuffer[j]=[];for(let it=0;it<T.mipmaps.length;it++)Y.__webglFramebuffer[j][it]=n.createFramebuffer()}else Y.__webglFramebuffer[j]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)Y.__webglFramebuffer[j]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(st)for(let j=0,it=nt.length;j<it;j++){let yt=i.get(nt[j]);yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&J(C)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let j=0;j<nt.length;j++){let it=nt[j];Y.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[j]);let yt=r.convert(it.format,it.colorSpace),Ot=r.convert(it.type),O=M(it.internalFormat,yt,Ot,it.normalized,it.colorSpace,C.isXRRenderTarget===!0),et=kt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,O,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,Y.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Ie(Y.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(gt){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),te(n.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)ie(Y.__webglFramebuffer[j][it],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,it);else ie(Y.__webglFramebuffer[j],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);w(T)?b(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(st){for(let j=0,it=nt.length;j<it;j++){let yt=nt[j],Ot=i.get(yt),O=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(O=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,Ot.__webglTexture),te(O,yt),ie(Y.__webglFramebuffer,C,yt,n.COLOR_ATTACHMENT0+j,O,0),w(yt)&&b(O)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,ot.__webglTexture),te(j,T),T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)ie(Y.__webglFramebuffer[it],C,T,n.COLOR_ATTACHMENT0,j,it);else ie(Y.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,j,0);w(T)?b(j):T.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&we(C)}function F(C){let T=C.textures;for(let Y=0,ot=T.length;Y<ot;Y++){let nt=T[Y];if(w(nt)&&nt.mipmapsAutoUpdate===!0){let gt=A(C),st=i.get(nt).__webglTexture;e.bindTexture(gt,st),b(gt),e.unbindTexture()}}}let ue=[];function It(C){if(C.samples>0){if(J(C)===!1){let T=C.textures,Y=C.width,ot=C.height,nt=n.COLOR_BUFFER_BIT,gt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=i.get(C),j=T.length>1;if(j)for(let yt=0;yt<T.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,st.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let yt=0;yt<T.length;yt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,st.__webglColorRenderbuffer[yt]);let Ot=i.get(T[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ot,0)}n.blitFramebuffer(0,0,Y,ot,0,0,Y,ot,nt,n.NEAREST),c===!0&&(ue.length=0,ue.push(n.COLOR_ATTACHMENT0+yt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ue.push(gt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let yt=0;yt<T.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,st.__webglColorRenderbuffer[yt]);let Ot=i.get(T[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,st.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,Ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function kt(C){return Math.min(s.maxSamples,C.samples)}function J(C){let T=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Nt(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Rt(C,T){let Y=C.colorSpace,ot=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==co&&Y!==Yn&&(Me.getTransfer(Y)===Le?(ot!==Bn||nt!==On)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",Y)),T}function Ft(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Tt,this.resetTextureUnits=Q,this.getTextureUnits=rt,this.setTextureUnits=ht,this.setTexture2D=at,this.setTexture2DArray=ut,this.setTexture3D=Dt,this.setTextureCube=tt,this.rebindTextures=$,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=J,this.dispose=U}function Ty(n,t){function e(i,s=Yn){let r,a=Me.getTransfer(s);if(i===On)return n.UNSIGNED_BYTE;if(i===ul)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Oh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dh)return n.BYTE;if(i===Uh)return n.SHORT;if(i===Nr)return n.UNSIGNED_SHORT;if(i===hl)return n.INT;if(i===Mi)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===Si)return n.HALF_FLOAT;if(i===Bh)return n.ALPHA;if(i===zh)return n.RGB;if(i===Bn)return n.RGBA;if(i===Ui)return n.DEPTH_COMPONENT;if(i===zi)return n.DEPTH_STENCIL;if(i===kh)return n.RED;if(i===dl)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===pl)return n.RG_INTEGER;if(i===ml)return n.RGBA_INTEGER;if(i===Co||i===Po||i===Io||i===Lo)if(a===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gl||i===xl||i===vl||i===_l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yl||i===Ml||i===Sl||i===bl||i===wl||i===No||i===Al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yl||i===Ml)return a===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===bl)return r.COMPRESSED_R11_EAC;if(i===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===No)return r.COMPRESSED_RG11_EAC;if(i===Al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Tl||i===El||i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===Nl||i===Dl||i===Ul||i===Fl||i===Ol||i===Bl||i===zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===El)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Il)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ll)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ul)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ol)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kl||i===Vl||i===Hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===kl)return a===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gl||i===Wl||i===Do||i===ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ry=`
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

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new vo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new oi({vertexShader:Ey,fragmentShader:Ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new zs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ou=class extends Fi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new ru,g={},_=e.getContextAttributes(),w=null,b=null,A=[],M=[],v=new ne,S=null,P=null,R=new mn;R.viewport=new _e;let D=new mn;D.viewport=new _e;let N=[R,D],I=new ll,B=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let at=A[Z];return at===void 0&&(at=new wr,A[Z]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Z){let at=A[Z];return at===void 0&&(at=new wr,A[Z]=at),at.getGripSpace()},this.getHand=function(Z){let at=A[Z];return at===void 0&&(at=new wr,A[Z]=at),at.getHandSpace()};function L(Z){let at=M.indexOf(Z.inputSource);if(at===-1)return;let ut=A[at];ut!==void 0&&(ut.update(Z.inputSource,Z.frame,l||a),ut.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<A.length;Z++){let at=M[Z];at!==null&&(M[Z]=null,A[Z].disconnect(at))}B=null,U=null,p.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(w),d=null,u=null,f=null,s=null,b=null,Tt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",k),s.addEventListener("inputsourceschange",K),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,Dt=null,tt=null;_.depth&&(tt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=_.stencil?zi:Ui,Dt=_.stencil?Gs:Mi);let mt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(mt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Gn(u.textureWidth,u.textureHeight,{format:Bn,type:On,depthTexture:new ji(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ut={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Gn(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(Z){for(let at=0;at<Z.removed.length;at++){let ut=Z.removed[at],Dt=M.indexOf(ut);Dt>=0&&(M[Dt]=null,A[Dt].disconnect(ut))}for(let at=0;at<Z.added.length;at++){let ut=Z.added[at],Dt=M.indexOf(ut);if(Dt===-1){for(let mt=0;mt<A.length;mt++)if(mt>=M.length){M.push(ut),Dt=mt;break}else if(M[mt]===null){M[mt]=ut,Dt=mt;break}if(Dt===-1)break}let tt=A[Dt];tt&&tt.connect(ut)}}function V(Z,at){at===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(at.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let at=Z.near,ut=Z.far;p.texture!==null&&(p.depthNear>0&&(at=p.depthNear),p.depthFar>0&&(ut=p.depthFar)),I.near=D.near=R.near=at,I.far=D.far=R.far=ut,(B!==I.near||U!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,U=I.far),I.layers.mask=Z.layers.mask|6,R.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let Dt=Z.parent,tt=I.cameras;V(I,Dt);for(let mt=0;mt<tt.length;mt++)V(tt[mt],Dt);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,I,Dt)};function Q(Z,at,ut){ut===null?Z.matrix.copy(at.matrixWorld):(Z.matrix.copy(ut.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(at.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(at.projectionMatrix),Z.projectionMatrixInverse.copy(at.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ga*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(Z){return g[Z]};let rt=null;function ht(Z,at){if(h=at.getViewerPose(l||a),m=at,h!==null){let ut=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Dt=!1;ut.length!==I.cameras.length&&(I.cameras.length=0,Dt=!0);for(let Pt=0;Pt<ut.length;Pt++){let te=ut[Pt],ce=null;if(d!==null)ce=d.getViewport(te);else{let Ne=f.getViewSubImage(u,te);ce=Ne.viewport,Pt===0&&(t.setRenderTargetTextures(b,Ne.colorTexture,Ne.depthStencilTexture),t.setRenderTarget(b))}let Xt=N[Pt];Xt===void 0&&(Xt=new mn,Xt.layers.enable(Pt),Xt.viewport=new _e,N[Pt]=Xt),Xt.matrix.fromArray(te.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(te.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(ce.x,ce.y,ce.width,ce.height),Pt===0&&(I.matrix.copy(Xt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Dt===!0&&I.cameras.push(Xt)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let Pt=f.getDepthInformation(ut[0]);Pt&&Pt.isValid&&Pt.texture&&p.init(Pt,s.renderState)}if(tt&&tt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let Pt=0;Pt<ut.length;Pt++){let te=ut[Pt].camera;if(te){let ce=g[te];ce||(ce=new vo,g[te]=ce);let Xt=f.getCameraImage(te);ce.sourceTexture=Xt}}}}for(let ut=0;ut<A.length;ut++){let Dt=M[ut],tt=A[ut];Dt!==null&&tt!==void 0&&tt.update(Dt,at,l||a)}rt&&rt(Z,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),m=null}let Tt=new Jd;Tt.setAnimationLoop(ht),this.setAnimationLoop=function(Z){rt=Z},this.dispose=function(){}}},Cy=new Gt,rp=new re;rp.set(-1,0,0,0,1,0,0,0,1);function Py(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Xh(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,w,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,_,w):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ln&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ln&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),w=_.envMap,b=_.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(rp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,_,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=w*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ln&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Iy(n,t,e,i){let s={},r={};function a(_,w){let b=w.program;i.uniformBlockBinding(_,b,s[_.id])}function o(_,w){let b=s[_.id];b===void 0&&(m(_),b=c(_),s[_.id]=b,_.addEventListener("dispose",p));let A=w.program;i.updateUBOMapping(_,A);let M=t.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function c(_){let w=n.createBuffer(),b=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(_){let w=s[_.id],b=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let M=0,v=b.length;M<v;M++){let S=b[M];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)h(S[P],M,P,A);else h(S,M,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,w,b,A){if(u(_,w,b,A)===!0){let M=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let P=0;P<v.length;P++){let R=v[P],D=x(R,!0);f(R,_.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function f(_,w,b){typeof _=="number"||typeof _=="boolean"?w[b]=_:_.isMatrix3?(w[b]=_.elements[0],w[b+1]=_.elements[1],w[b+2]=_.elements[2],w[b+3]=0,w[b+4]=_.elements[3],w[b+5]=_.elements[4],w[b+6]=_.elements[5],w[b+7]=0,w[b+8]=_.elements[6],w[b+9]=_.elements[7],w[b+10]=_.elements[8],w[b+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-b),b):_.toArray(w,b)}function u(_,w,b,A){let M=_.value,v=w+"_"+b;if(Array.isArray(M)){A[v]===void 0&&(A[v]=[]);let S=A[v],P=!1;for(let R=0;R<M.length;R++)d(M[R],S,R)===!0&&(P=!0);return P}return d(M,A,v)}function d(_,w,b){if(w[b]===void 0)return typeof _=="number"||typeof _=="boolean"?w[b]=_:ArrayBuffer.isView(_)?w[b]=_.slice():w[b]=_.clone(),!0;{let A=w[b];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return w[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function m(_){let w=_.uniforms,b=0,A=16;for(let v=0,S=w.length;v<S;v++){let P=Array.isArray(w[v])?w[v]:[w[v]];for(let R=0,D=P.length;R<D;R++){let N=P[R],I=Array.isArray(N.value)?N.value:[N.value],B=Array.isArray(w[v])||Array.isArray(N.value),U=b;for(let k=0,K=I.length;k<K;k++){let V=I[k],Q=x(V,B),rt=b%A,ht=rt%Q.boundary,Tt=rt+ht;b+=ht,Tt!==0&&A-Tt<Q.storage&&(b+=A-Tt),k===0&&(U=b),b+=Q.storage}let L=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new L((b-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}let M=b%A;return M>0&&(b+=A-M),_.__size=b,_.__cache={},this}function x(_,w){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(_){let w=_.target;w.removeEventListener("dispose",p),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var Ly=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function Ny(){return ki===null&&(ki=new Bs(Ly,16,16,Ss,Si),ki.name="DFG_LUT",ki.minFilter=gn,ki.magFilter=gn,ki.wrapS=Ni,ki.wrapT=Ni,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var Fr=class{constructor(t={}){let{canvas:e=yd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=On}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=d,p=new Set([ml,pl,dl]),g=new Set([On,Mi,Nr,Gs,ul,fl]),_=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,v=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,N=null,I=null,B=null,U=null;this._outputColorSpace=pn;let L=0,k=0,K=null,V=-1,Q=null,rt=new _e,ht=new _e,Tt=null,Z=new pe(0),at=0,ut=e.width,Dt=e.height,tt=1,mt=null,Zt=null,Pt=new _e(0,0,ut,Dt),te=new _e(0,0,ut,Dt),ce=!1,Xt=new gs,Ne=new Za,ye=!1,Te=!1,ie=new Gt,Ie=new H,Ce=new _e,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function Ut(){return K===null?tt:1}let F=i;function ue(E,z){return e.getContext(E,z)}let It,kt,J,Nt,Rt,Ft,C,T,Y,ot,nt,gt,st,j,it,yt,Ot,O,et,ct,ft,St,bt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",oe,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",wt,!1),F===null){let z="webgl2";if(F=ue(z,E),F===null)throw ue(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(E){throw e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),jt("WebGLRenderer: "+E.message),E}function $t(){It=new Wv(F),It.init(),ft=new Ty(F,It),kt=new Nv(F,It,t,ft),J=new wy(F,It),kt.reversedDepthBuffer&&u&&J.buffers.depth.setReversed(!0),I=F.createFramebuffer(),B=F.createFramebuffer(),U=F.createFramebuffer(),Nt=new Yv(F),Rt=new hy,Ft=new Ay(F,It,J,Rt,kt,ft,Nt),C=new Gv(R),T=new X0(F),St=new Iv(F,T),Y=new qv(F,T,Nt,St),ot=new Jv(F,Y,T,St,Nt),O=new Zv(F,kt,Ft),it=new Dv(Rt),nt=new cy(R,C,It,kt,St,it),gt=new Py(R,Rt),st=new fy,j=new vy(It),Ot=new Pv(R,C,J,ot,m,c),yt=new by(R,ot,kt),bt=new Iy(F,Nt,kt,J),et=new Lv(F,It,Nt),ct=new Xv(F,It,Nt),Nt.programs=nt.programs,R.capabilities=kt,R.extensions=It,R.properties=Rt,R.renderLists=st,R.shadowMap=yt,R.state=J,R.info=Nt}x!==On&&(P=new Kv(x,e.width,e.height,o,s,r));let lt=new ou(R,F);this.xr=lt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=It.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=It.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(E){E===void 0||E===tt||(tt=E,this.setSize(ut,Dt,!1))},this.getSize=function(E){return E.set(ut,Dt)},this.setSize=function(E,z,W=!0){if(lt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=E,Dt=z,e.width=Math.floor(E*tt),e.height=Math.floor(z*tt),W===!0&&(e.style.width=E+"px",e.style.height=z+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(ut*tt,Dt*tt).floor()},this.setDrawingBufferSize=function(E,z,W){ut=E,Dt=z,tt=W,e.width=Math.floor(E*W),e.height=Math.floor(z*W),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(x===On){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(rt)},this.getViewport=function(E){return E.copy(Pt)},this.setViewport=function(E,z,W,q){E.isVector4?Pt.set(E.x,E.y,E.z,E.w):Pt.set(E,z,W,q),J.viewport(rt.copy(Pt).multiplyScalar(Ut()).round())},this.getScissor=function(E){return E.copy(te)},this.setScissor=function(E,z,W,q){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,z,W,q),J.scissor(ht.copy(te).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(E){J.setScissorTest(ce=E)},this.setOpaqueSort=function(E){mt=E},this.setTransparentSort=function(E){Zt=E},this.getClearColor=function(E){return E.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,W=!0){let q=0;if(E){let X=!1;if(K!==null){let xt=K.texture.format;X=p.has(xt)}if(X){let xt=K.texture.type,Et=g.has(xt),_t=Ot.getClearColor(),At=Ot.getClearAlpha(),Wt=_t.r,Kt=_t.g,fe=_t.b;Et?(_[0]=Wt,_[1]=Kt,_[2]=fe,_[3]=At,F.clearBufferuiv(F.COLOR,0,_)):(w[0]=Wt,w[1]=Kt,w[2]=fe,w[3]=At,F.clearBufferiv(F.COLOR,0,w))}else q|=F.COLOR_BUFFER_BIT}z&&(q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),P!==null&&P.dispose(),Ot.dispose(),st.dispose(),j.dispose(),Ft.dispose(),Rt.dispose(),C.dispose(),ot.dispose(),Y.dispose(),St.dispose(),bt.dispose(),nt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",pt),lt.removeEventListener("sessionend",Bt),ae.stop()};function oe(E){E.preventDefault(),Wh("WebGLRenderer: Context Lost."),D=!0}function Ht(){Wh("WebGLRenderer: Context Restored."),D=!1;let E=Nt.autoReset,z=yt.enabled,W=yt.autoUpdate,q=yt.needsUpdate,X=yt.type;$t(),Nt.autoReset=E,yt.enabled=z,yt.autoUpdate=W,yt.needsUpdate=q,yt.type=X}function wt(E){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function he(E){let z=E.target;z.removeEventListener("dispose",he),qe(z)}function qe(E){Cn(E),Rt.remove(E)}function Cn(E){let z=Rt.get(E).programs;z!==void 0&&(z.forEach(function(W){nt.releaseProgram(W)}),(E.isShaderMaterial||E.isNodeMaterial)&&nt.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,W,q,X,xt){z===null&&(z=we);let Et=X.isMesh&&X.matrixWorld.determinantAffine()<0,_t=yn(E,z,W,q,X);J.setMaterial(q,Et);let At=W.index,Wt=1;if(q.wireframe===!0){if(At=Y.getWireframeAttribute(W),At===void 0)return;Wt=2}let Kt=W.drawRange,fe=W.attributes.position,Vt=Kt.start*Wt,me=(Kt.start+Kt.count)*Wt;xt!==null&&(Vt=Math.max(Vt,xt.start*Wt),me=Math.min(me,(xt.start+xt.count)*Wt)),At!==null?(Vt=Math.max(Vt,0),me=Math.min(me,At.count)):fe!=null&&(Vt=Math.max(Vt,0),me=Math.min(me,fe.count));let le=me-Vt;if(le<0||le===1/0)return;St.setup(X,q,_t,W,At);let ee,xe=et;if(At!==null&&(ee=T.get(At),xe=ct,xe.setIndex(ee)),X.isMesh)q.wireframe===!0?(J.setLineWidth(q.wireframeLinewidth*Ut()),xe.setMode(F.LINES)):xe.setMode(F.TRIANGLES);else if(X.isLine){let Xe=q.linewidth;Xe===void 0&&(Xe=1),J.setLineWidth(Xe*Ut()),X.isLineSegments?xe.setMode(F.LINES):X.isLineLoop?xe.setMode(F.LINE_LOOP):xe.setMode(F.LINE_STRIP)}else X.isPoints?xe.setMode(F.POINTS):X.isSprite&&xe.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(It.get("WEBGL_multi_draw"))xe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Xe=X._multiDrawStarts,zt=X._multiDrawCounts,cn=X._multiDrawCount,se=At?T.get(At).bytesPerElement:1,Gi=Rt.get(q).currentProgram.getUniforms();for(let $e=0;$e<cn;$e++)Gi.setValue(F,"_gl_DrawID",$e),xe.render(Xe[$e]/se,zt[$e])}else if(X.isInstancedMesh)xe.renderInstances(Vt,le,X.count);else if(W.isInstancedBufferGeometry){let Xe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,zt=Math.min(W.instanceCount,Xe);xe.renderInstances(Vt,le,zt)}else xe.render(Vt,le)};function y(E,z,W,q){N!==null&&E.isNodeMaterial&&N.setObject(q,E),ye===!0&&it.setState(E,W,!1),E.transparent===!0&&E.side===Nn&&E.forceSinglePass===!1?(E.side=Ln,E.needsUpdate=!0,Ve(E,z,q),E.side=Bi,E.needsUpdate=!0,Ve(E,z,q),E.side=Nn):Ve(E,z,q)}this.compile=function(E,z,W=null){W===null&&(W=E),N!==null&&N.renderStart(E,z,W),M=j.get(W),M.init(z),S.push(M),W.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),E!==W&&E.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Te=this.localClippingEnabled,ye=it.init(this.clippingPlanes,Te),ye===!0&&it.setGlobalState(this.clippingPlanes,z),N!==null&&yt.render(M.state.shadowsArray,W,z);let q=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xt=X.material;if(xt)if(Array.isArray(xt))for(let Et=0;Et<xt.length;Et++){let _t=xt[Et];y(_t,W,z,X),q.add(_t)}else y(xt,W,z,X),q.add(xt)}),M=S.pop(),N!==null&&N.renderEnd(),q},this.compileAsync=function(E,z,W=null){let q=this.compile(E,z,W);return new Promise(X=>{function xt(){if(q.forEach(function(Et){let At=Rt.get(Et).currentProgram;(At===void 0||At.isReady())&&q.delete(Et)}),q.size===0){X(E);return}setTimeout(xt,10)}It.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let G=null;function dt(E){G&&G(E)}function pt(){ae.stop()}function Bt(){ae.start()}let ae=new Jd;ae.setAnimationLoop(dt),typeof self<"u"&&ae.setContext(self),this.setAnimationLoop=function(E){G=E,lt.setAnimationLoop(E),E===null?ae.stop():ae.start()},lt.addEventListener("sessionstart",pt),lt.addEventListener("sessionend",Bt),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(E,z);let W=lt.enabled===!0&&lt.isPresenting===!0,q=P!==null&&(K===null||W)&&P.begin(R,K);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(z),z=lt.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,z,K),M=j.get(E,S.length),M.init(z),M.state.textureUnits=Ft.getTextureUnits(),S.push(M),ie.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ne.setFromArrayCamera(z):Xt.setFromProjectionMatrix(ie,ii,z.reversedDepth),Te=this.localClippingEnabled,ye=it.init(this.clippingPlanes,Te),A=st.get(E,v.length),A.init(),v.push(A),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Et=R.xr.getDepthSensingMesh();Et!==null&&Jt(Et,z,-1/0,R.sortObjects)}Jt(E,z,0,R.sortObjects),A.finish(),N!==null&&N.updateLights(M.state.lightsArray),R.sortObjects===!0&&A.sort(mt,Zt),$=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,$&&Ot.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),ye===!0&&it.beginShadows();let X=M.state.shadowsArray;if(yt.render(X,E,z),ye===!0&&it.endShadows(),(q&&P.hasRenderPass())===!1){let Et=A.opaque,_t=A.transmissive;if(M.setupLights(),z.isArrayCamera){let At=z.cameras;if(_t.length>0)for(let Wt=0,Kt=At.length;Wt<Kt;Wt++){let fe=At[Wt];De(Et,_t,E,fe)}$&&Ot.render(E);for(let Wt=0,Kt=At.length;Wt<Kt;Wt++){let fe=At[Wt];Yt(A,E,fe,fe.viewport)}}else _t.length>0&&De(Et,_t,E,z),$&&Ot.render(E),Yt(A,E,z)}K!==null&&k===0&&(Ft.updateMultisampleRenderTarget(K),Ft.updateRenderTargetMipmap(K)),q&&P.end(R),E.isScene===!0&&E.onAfterRender(R,E,z),St.resetDefaultState(),V=-1,Q=null,S.pop(),S.length>0?(M=S[S.length-1],Ft.setTextureUnits(M.state.textureUnits),ye===!0&&it.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,N!==null&&N.renderEnd()};function Jt(E,z,W,q){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Et=z.isArrayCamera?Ne:Xt;if(!E.frustumCulled||E.intersectsFrustum(Et)){q&&Ce.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ie);let _t=ot.update(E),At=E.material;At.visible&&A.push(E,_t,At,W,Ce.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Et=z.isArrayCamera?Ne:Xt;if(!E.frustumCulled||E.intersectsFrustum(Et)){let _t=ot.update(E),At=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ce.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ce.copy(_t.boundingSphere.center)),Ce.applyMatrix4(E.matrixWorld).applyMatrix4(ie)),Array.isArray(At)){let Wt=_t.groups;for(let Kt=0,fe=Wt.length;Kt<fe;Kt++){let Vt=Wt[Kt],me=At[Vt.materialIndex];me&&me.visible&&A.push(E,_t,me,W,Ce.z,Vt,z)}}else At.visible&&A.push(E,_t,At,W,Ce.z,null,z)}}}let xt=E.children;for(let Et=0,_t=xt.length;Et<_t;Et++)Jt(xt[Et],z,W,q)}function Yt(E,z,W,q){let{opaque:X,transmissive:xt,transparent:Et}=E;M.setupLightsView(W),ye===!0&&it.setGlobalState(R.clippingPlanes,W),q&&J.viewport(rt.copy(q)),X.length>0&&Ae(X,z,W),xt.length>0&&Ae(xt,z,W),Et.length>0&&Ae(Et,z,W),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function De(E,z,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let Vt=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new Gn(1,1,{generateMipmaps:!0,type:Vt?Si:On,minFilter:yi,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let xt=M.state.transmissionRenderTarget[q.id],Et=q.viewport||rt;xt.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);let _t=R.getRenderTarget(),At=R.getActiveCubeFace(),Wt=R.getActiveMipmapLevel();R.setRenderTarget(xt),R.getClearColor(Z),at=R.getClearAlpha(),at<1&&R.setClearColor(16777215,.5),R.clear(),$&&Ot.render(W);let Kt=R.toneMapping;R.toneMapping=Fn;let fe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),ye===!0&&it.setGlobalState(R.clippingPlanes,q),Ae(E,W,q),Ft.updateMultisampleRenderTarget(xt),Ft.updateRenderTargetMipmap(xt),It.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let me=0,le=z.length;me<le;me++){let ee=z[me],{object:xe,geometry:Xe,material:zt,group:cn}=ee;if(zt.side===Nn&&xe.layers.test(q.layers)){let se=zt.side;zt.side=Ln,zt.needsUpdate=!0,kn(xe,W,q,Xe,zt,cn),zt.side=se,zt.needsUpdate=!0,Vt=!0}}Vt===!0&&(Ft.updateMultisampleRenderTarget(xt),Ft.updateRenderTargetMipmap(xt))}R.setRenderTarget(_t,At,Wt),R.setClearColor(Z,at),fe!==void 0&&(q.viewport=fe),R.toneMapping=Kt}function Ae(E,z,W){let q=z.isScene===!0?z.overrideMaterial:null;for(let X=0,xt=E.length;X<xt;X++){let Et=E[X],{object:_t,geometry:At,group:Wt}=Et,Kt=Et.material;Kt.allowOverride===!0&&q!==null&&(Kt=q),_t.layers.test(W.layers)&&kn(_t,z,W,At,Kt,Wt)}}function kn(E,z,W,q,X,xt){N!==null&&X.isNodeMaterial&&N.setObject(E,X),E.onBeforeRender(R,z,W,q,X,xt),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(R,z,W,q,E,xt),X.transparent===!0&&X.side===Nn&&X.forceSinglePass===!1?(X.side=Ln,X.needsUpdate=!0,R.renderBufferDirect(W,z,q,X,E,xt),X.side=Bi,X.needsUpdate=!0,R.renderBufferDirect(W,z,q,X,E,xt),X.side=Nn):R.renderBufferDirect(W,z,q,X,E,xt),E.onAfterRender(R,z,W,q,X,xt)}function sn(E){let z=0;for(let W of E)W.texture!==null&&z++;return z}function Ve(E,z,W){z.isScene!==!0&&(z=we);let q=Rt.get(E),X=M.state.lights,xt=M.state.shadowsArray,Et=X.state.version,_t=nt.getParameters(E,X.state,xt,z,W,M.state.lightProbeGridArray),At=nt.getProgramCacheKey(_t),Wt=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let Kt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=C.get(E.envMap||q.environment,Kt),q.envMapRotation=q.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Wt===void 0&&(E.addEventListener("dispose",he),Wt=new Map,q.programs=Wt,q.programVariants=new Map);let fe=Wt.get(At);if(fe!==void 0){if(q.currentProgram===fe&&q.lightsStateVersion===Et)return rn(E,_t),fe}else _t.uniforms=nt.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,W,_t),E.onBeforeCompile(_t,R),fe=nt.acquireProgram(_t,At),Wt.set(At,fe),q.uniforms=_t.uniforms;let Vt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Vt.clippingPlanes=it.uniform),rn(E,_t),q.needsLights=Mn(E),q.lightsStateVersion=Et,q.needsLights&&(Vt.ambientLightColor.value=X.state.ambient,Vt.sunLights.value=X.state.sun,Vt.sunLightShadows.value=X.state.sunShadow,Vt.directionalLights.value=X.state.directional,Vt.directionalLightShadows.value=X.state.directionalShadow,Vt.spotLights.value=X.state.spot,Vt.spotLightShadows.value=X.state.spotShadow,Vt.rectAreaLights.value=X.state.rectArea,Vt.ltc_1.value=X.state.rectAreaLTC1,Vt.ltc_2.value=X.state.rectAreaLTC2,Vt.pointLights.value=X.state.point,Vt.pointLightShadows.value=X.state.pointShadow,Vt.hemisphereLights.value=X.state.hemi,Vt.sunShadowMatrix.value=X.state.sunShadowMatrix,Vt.sunShadowCascade.value=X.state.sunShadowCascade,Vt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Vt.spotLightMatrix.value=X.state.spotLightMatrix,Vt.spotLightMap.value=X.state.spotLightMap,Vt.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=sn(M.state.lightProbeGridArray),q.currentProgram=fe,q.uniformsList=null,fe}function Ue(E,z,W,q,X){let xt=Rt.get(E),Et=xt.currentProgram.id+","+q+","+X,_t=xt.programVariants.get(Et);return _t===void 0?(_t=Ve(E,z,W),xt.programVariants.set(Et,_t)):(xt.currentProgram=_t,xt.uniformsList=null,xt.outputColorSpace=q,xt.toneMapping=X),_t}function Oe(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Ur.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function rn(E,z){let W=Rt.get(E);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function yn(E,z,W,q,X){z.isScene!==!0&&(z=we),Ft.resetTextureUnits();let xt=z.fog,Et=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,_t=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Me.workingColorSpace,At=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Wt=C.get(q.envMap||Et,At),Kt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,fe=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Vt=!!W.morphAttributes.position,me=!!W.morphAttributes.normal,le=!!W.morphAttributes.color,ee=Fn;q.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ee=R.toneMapping);let xe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Xe=xe!==void 0?xe.length:0,zt=Rt.get(q),cn=M.state.lights;if(ye===!0&&(Te===!0||E!==Q)){let Be=E===Q&&q.id===V;it.setState(q,E,Be)}let se=!1,Gi=!1;q.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==cn.state.version||X.isBatchedMesh&&zt.batching===!1||!X.isBatchedMesh&&zt.batching===!0||X.isBatchedMesh&&zt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&zt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&zt.instancing===!1||!X.isInstancedMesh&&zt.instancing===!0||X.isSkinnedMesh&&zt.skinning===!1||!X.isSkinnedMesh&&zt.skinning===!0||X.isInstancedMesh&&zt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&zt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&zt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&zt.instancingMorph===!1&&X.morphTexture!==null||zt.envMap!==Wt||q.fog===!0&&zt.fog!==xt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==it.numPlanes||zt.numIntersection!==it.numIntersection)||zt.vertexAlphas!==Kt||zt.vertexTangents!==fe||zt.morphTargets!==Vt||zt.morphNormals!==me||zt.morphColors!==le||zt.morphTargetsCount!==Xe||zt.numLightProbeGrids!==sn(M.state.lightProbeGridArray)?se=!0:(zt.outputColorSpace!==_t||zt.toneMapping!==ee)&&(Gi=!0):(se=!0,zt.__version=q.version);let $e=zt.currentProgram;(se===!0||Gi===!0)&&($e=Gi===!0?Ue(q,z,X,_t,ee):Ve(q,z,X),N&&q.isNodeMaterial&&N.onUpdateProgram(q,$e,zt));let ls=!1,di=!1,Is=!1,Ee=$e.getUniforms(),hn=zt.uniforms;if(J.useProgram($e.program)&&(ls=!0,di=!0,Is=!0),q.id!==V&&(V=q.id,di=!0),ls||Q!==E){J.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ee.setValue(F,"projectionMatrix",E.projectionMatrix),Ee.setValue(F,"viewMatrix",E.matrixWorldInverse);let on=Ee.map.cameraPosition;on!==void 0&&on.setValue(F,Ie.setFromMatrixPosition(E.matrixWorld)),kt.logarithmicDepthBuffer&&Ee.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ee.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,di=!0,Is=!0)}if(zt.needsLights&&(cn.state.sunShadowMap.length>0&&Ee.setValue(F,"sunShadowMap",cn.state.sunShadowMap,Ft),cn.state.directionalShadowMap.length>0&&Ee.setValue(F,"directionalShadowMap",cn.state.directionalShadowMap,Ft),cn.state.spotShadowMap.length>0&&Ee.setValue(F,"spotShadowMap",cn.state.spotShadowMap,Ft),cn.state.pointShadowMap.length>0&&Ee.setValue(F,"pointShadowMap",cn.state.pointShadowMap,Ft)),X.isSkinnedMesh){Ee.setOptional(F,X,"bindMatrix"),Ee.setOptional(F,X,"bindMatrixInverse");let Be=X.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),Ee.setValue(F,"boneTexture",Be.boneTexture,Ft))}X.isBatchedMesh&&(Ee.setOptional(F,X,"batchingTexture"),Ee.setValue(F,"batchingTexture",X._matricesTexture,Ft),Ee.setOptional(F,X,"batchingIdTexture"),Ee.setValue(F,"batchingIdTexture",X._indirectTexture,Ft),Ee.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&Ee.setValue(F,"batchingColorTexture",X._colorsTexture,Ft));let pi=W.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&O.update(X,W,$e),(di||zt.receiveShadow!==X.receiveShadow)&&(zt.receiveShadow=X.receiveShadow,Ee.setValue(F,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(hn.envMapIntensity.value=z.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=Ny()),di){if(Ee.setValue(F,"toneMappingExposure",R.toneMappingExposure),zt.needsLights&&Je(hn,Is),xt&&q.fog===!0&&gt.refreshFogUniforms(hn,xt),gt.refreshMaterialUniforms(hn,q,tt,Dt,M.state.transmissionRenderTarget[E.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Be=b,on=0;for(let Pi of M.state.lightProbeGridArray)Pi.texture!==null&&(Be.textures[on]=Pi.texture,Be.min[on]=Pi.boundingBox.min,Be.max[on]=Pi.boundingBox.max,Be.resolution[on]=Pi.resolution,Be.intensity[on]=Pi.intensity,on++);for(let Pi in Be)Be[Pi].length=on;hn.probesSH.value=Be.textures,hn.probesMin.value=Be.min,hn.probesMax.value=Be.max,hn.probesResolution.value=Be.resolution,hn.probesIntensity.value=Be.intensity}Ur.upload(F,Oe(zt),hn,Ft)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ur.upload(F,Oe(zt),hn,Ft),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ee.setValue(F,"center",X.center),Ee.setValue(F,"modelViewMatrix",X.modelViewMatrix),Ee.setValue(F,"normalMatrix",X.normalMatrix),Ee.setValue(F,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let Be=q.uniformsGroups;for(let on=0,Pi=Be.length;on<Pi;on++){let of=Be[on];bt.update(of,$e),bt.bind(of,$e)}}return $e}function Je(E,z){E.ambientLightColor.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Mn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(E,z,W){let q=Rt.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Rt.get(E.texture).__webglTexture=z,Rt.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let W=Rt.get(E);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,W=0){K=E,L=z,k=W;let q=null,X=!1,xt=!1;if(E){let _t=Rt.get(E);if(_t.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(F.FRAMEBUFFER,_t.__webglFramebuffer),rt.copy(E.viewport),ht.copy(E.scissor),Tt=E.scissorTest,J.viewport(rt),J.scissor(ht),J.setScissorTest(Tt),V=-1;return}else if(_t.__webglFramebuffer===void 0)Ft.setupRenderTarget(E);else if(_t.__hasExternalTextures)Ft.rebindTextures(E,Rt.get(E.texture).__webglTexture,Rt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Kt=E.depthTexture;if(_t.__boundDepthTexture!==Kt){if(Kt!==null&&Rt.has(Kt)&&(E.width!==Kt.image.width||E.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(E)}}let At=E.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(xt=!0);let Wt=Rt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[z])?q=Wt[z][W]:q=Wt[z],X=!0):E.samples>0&&Ft.useMultisampledRTT(E)===!1?q=Rt.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?q=Wt[W]:q=Wt,rt.copy(E.viewport),ht.copy(E.scissor),Tt=E.scissorTest}else rt.copy(Pt).multiplyScalar(tt).round(),ht.copy(te).multiplyScalar(tt).round(),Tt=ce;if(W!==0&&(q=I),J.bindFramebuffer(F.FRAMEBUFFER,q)&&J.drawBuffers(E,q),J.viewport(rt),J.scissor(ht),J.setScissorTest(Tt),X){let _t=Rt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+z,_t.__webglTexture,W)}else if(xt){let _t=z;for(let At=0;At<E.textures.length;At++){let Wt=Rt.get(E.textures[At]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+At,Wt.__webglTexture,W,_t)}}else if(E!==null&&W!==0){let _t=Rt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_t.__webglTexture,W)}V=-1};function ei(E){let z=Rt.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=kt.textureFormatReadable(E.format),z.__typeReadable=kt.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,W,q,X,xt,Et,_t=0){if(!(E&&E.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(At=At[Et]),Array.isArray(At)&&(At=At[0]),At){let Wt=J.getBoundFramebuffer(F.READ_FRAMEBUFFER);J.bindFramebuffer(F.READ_FRAMEBUFFER,At);try{let Kt=E.textures[_t],fe=Kt.format,Vt=Kt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);let me=ei(Kt);if(me.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-q&&W>=0&&W<=E.height-X&&F.readPixels(z,W,q,X,ft.convert(fe),ft.convert(Vt),xt)}finally{J.bindFramebuffer(F.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(E,z,W,q,X,xt,Et,_t=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(At=At[Et]),Array.isArray(At)&&(At=At[0]),At)if(z>=0&&z<=E.width-q&&W>=0&&W<=E.height-X){let Wt=J.getBoundFramebuffer(F.READ_FRAMEBUFFER);J.bindFramebuffer(F.READ_FRAMEBUFFER,At);let Kt=E.textures[_t],fe=Kt.format,Vt=Kt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);let me=ei(Kt);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,le),F.bufferData(F.PIXEL_PACK_BUFFER,xt.byteLength,F.STREAM_READ),F.readPixels(z,W,q,X,ft.convert(fe),ft.convert(Vt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),J.bindFramebuffer(F.READ_FRAMEBUFFER,Wt);let ee=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Sd(F,ee,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,le),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,xt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(le),F.deleteSync(ee),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,W=0){let q=Math.pow(2,-W),X=Math.floor(E.image.width*q),xt=Math.floor(E.image.height*q),Et=z!==null?z.x:0,_t=z!==null?z.y:0;Ft.setTexture2D(E,0),J.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Et,_t,X,xt),J.unbindTexture()},this.copyTextureToTexture=function(E,z,W=null,q=null,X=0,xt=0){let Et,_t,At,Wt,Kt,fe,Vt,me,le,ee=E.isCompressedTexture?E.mipmaps[xt]:E.image;if(W!==null)Et=W.max.x-W.min.x,_t=W.max.y-W.min.y,At=W.isBox3?W.max.z-W.min.z:1,Wt=W.min.x,Kt=W.min.y,fe=W.isBox3?W.min.z:0;else{let Ee=Math.pow(2,-X);Et=Math.floor(E.width*Ee),_t=Math.floor(E.height*Ee),E.isDataArrayTexture?At=ee.depth:E.isData3DTexture?At=Math.floor(ee.depth*Ee):At=1,Wt=0,Kt=0,fe=0}q!==null?(Vt=q.x,me=q.y,le=q.z):(Vt=0,me=0,le=0);let xe=ft.convert(z.format),Xe=ft.convert(z.type),zt;z.isData3DTexture?(Ft.setTexture3D(z,0),zt=F.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ft.setTexture2DArray(z,0),zt=F.TEXTURE_2D_ARRAY):(Ft.setTexture2D(z,0),zt=F.TEXTURE_2D),J.activeTexture(F.TEXTURE0),J.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),J.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),J.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment);let cn=J.getParameter(F.UNPACK_ROW_LENGTH),se=J.getParameter(F.UNPACK_IMAGE_HEIGHT),Gi=J.getParameter(F.UNPACK_SKIP_PIXELS),$e=J.getParameter(F.UNPACK_SKIP_ROWS),ls=J.getParameter(F.UNPACK_SKIP_IMAGES);J.pixelStorei(F.UNPACK_ROW_LENGTH,ee.width),J.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ee.height),J.pixelStorei(F.UNPACK_SKIP_PIXELS,Wt),J.pixelStorei(F.UNPACK_SKIP_ROWS,Kt),J.pixelStorei(F.UNPACK_SKIP_IMAGES,fe);let di=E.isDataArrayTexture||E.isData3DTexture,Is=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Ee=Rt.get(E),hn=Rt.get(z),pi=Rt.get(Ee.__renderTarget),Be=Rt.get(hn.__renderTarget);J.bindFramebuffer(F.READ_FRAMEBUFFER,pi.__webglFramebuffer),J.bindFramebuffer(F.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let on=0;on<At;on++)di&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(E).__webglTexture,X,fe+on),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(z).__webglTexture,xt,le+on)),F.blitFramebuffer(Wt,Kt,Wt+Et,Kt+_t,Vt,me,Vt+Et,me+_t,F.DEPTH_BUFFER_BIT,F.NEAREST);J.bindFramebuffer(F.READ_FRAMEBUFFER,null),J.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Rt.has(E)){let Ee=Rt.get(E),hn=Rt.get(z);J.bindFramebuffer(F.READ_FRAMEBUFFER,B),J.bindFramebuffer(F.DRAW_FRAMEBUFFER,U);for(let pi=0;pi<At;pi++)di?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.__webglTexture,X,fe+pi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ee.__webglTexture,X),Is?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,hn.__webglTexture,xt,le+pi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,hn.__webglTexture,xt),X!==0?F.blitFramebuffer(Wt,Kt,Wt+Et,Kt+_t,Vt,me,Vt+Et,me+_t,F.COLOR_BUFFER_BIT,F.NEAREST):Is?F.copyTexSubImage3D(zt,xt,Vt,me,le+pi,Wt,Kt,Et,_t):F.copyTexSubImage2D(zt,xt,Vt,me,Wt,Kt,Et,_t);J.bindFramebuffer(F.READ_FRAMEBUFFER,null),J.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Is?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(zt,xt,Vt,me,le,Et,_t,At,xe,Xe,ee.data):z.isCompressedArrayTexture?F.compressedTexSubImage3D(zt,xt,Vt,me,le,ee.width,ee.height,At,xe,ee.data):F.texSubImage3D(zt,xt,Vt,me,le,Et,_t,At,xe,Xe,ee):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,xt,Vt,me,Et,_t,xe,Xe,ee.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,xt,Vt,me,ee.width,ee.height,xe,ee.data):F.texSubImage2D(F.TEXTURE_2D,xt,Vt,me,Et,_t,xe,Xe,ee);J.pixelStorei(F.UNPACK_ROW_LENGTH,cn),J.pixelStorei(F.UNPACK_IMAGE_HEIGHT,se),J.pixelStorei(F.UNPACK_SKIP_PIXELS,Gi),J.pixelStorei(F.UNPACK_SKIP_ROWS,$e),J.pixelStorei(F.UNPACK_SKIP_IMAGES,ls),xt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&F.generateMipmap(zt),J.unbindTexture()},this.initRenderTarget=function(E){Rt.get(E).__webglFramebuffer===void 0&&Ft.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ft.setTextureCube(E,0):E.isData3DTexture?Ft.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ft.setTexture2DArray(E,0):Ft.setTexture2D(E,0),J.unbindTexture()},this.resetState=function(){L=0,k=0,K=null,J.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};function ec(n,{shadow:t=2048,half:e=[4.4,2.6]}={}){n.add(new So(16774370,7166536,1.75));let i=new Pr(16773336,2.9);i.position.set(-3.2,5.2,4.6),i.castShadow=!0,i.shadow.mapSize.set(t,t),Object.assign(i.shadow.camera,{left:-e[0],right:e[0],top:e[1],bottom:-e[1],near:1,far:14}),i.shadow.radius=5,i.shadow.bias=-6e-4,i.shadow.normalBias=.012,n.add(i);let s=new Pr(12570879,1.5);s.position.set(3.5,3,-4),n.add(s);let r=new Ye(new zs(40,20),new _o({color:1904648,opacity:.42}));return r.rotation.x=-Math.PI/2,r.receiveShadow=!0,n.add(r),i}var zo=n=>({uEye:{value:new ne},uLid:{value:0},uShut:{value:0},uMad:{value:0},uBL:{value:new H(...n[0])},uBR:{value:new H(...n[1])}}),op=`{float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);outgoingLight+=diffuseColor.rgb*fr*.55;}
#include <opaque_fragment>`,ap="material.specularColor=vec3(uF0);material.specularColorBlended=mix(vec3(uF0),diffuseColor.rgb,metalnessFactor);material.specularF90=clamp(dot(material.specularColorBlended,vec3(16.5)),metalnessFactor,1.);",Dy="if(vP>5.5){vec2 q=vec2(vR.x/.135,(vR.y-.40)/(vR.y>.40?.25:.21));vec3 f=uCoat;col=pow(mix(mix(f,vec3(1.),.25),f,smoothstep(.45,1.,dot(q,q))),vec3(2.2));}else if(vP>4.5){";function ko(n,{lid:t=".2,.15,.11",belly:e=null}={}){let i=new Er({side:Nn,roughness:1,metalness:1});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,n),s.vertexShader=`attribute vec4 aCol,aMat;uniform vec2 uEye;uniform float uMad,uShut;uniform vec3 uBL,uBR;varying vec3 vC,vR;varying vec2 vM;varying float vP,vF0;
`+s.vertexShader.replace("#include <beginnormal_vertex>",`vec3 objectNormal=normal.xyz;vec3 P=position;float part=floor(aMat.z*255./40.+.5);float sx=P.x<0.?-1.:1.;
        if(part==1.){vec3 c=vec3(sx*.0905,.871,.165);float a=uEye.x,b=uEye.y;mat3 R=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a))*mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));objectNormal=mix(R*objectNormal,normalize(P-c+vec3(0.,0.,.045)),uShut);P=c+R*(P-c);}
        if(part==2.||part==3.){vec3 c=part==2.?uBL:uBR;float t=(part==2.?-1.:1.)*uMad*.62;vec3 d=P-c;d.xy=mat2(cos(t),sin(t),-sin(t),cos(t))*d.xy;P=c+d*(1.+uMad*.25)+vec3(-sx*.006,-.024,.012)*uMad;}
        vR=P;vP=part;vC=pow(aCol.rgb,vec3(2.2));vM=aMat.xy;float sp=mod(floor(aMat.w*255.+.5),128.)/127.;vF0=.16*sp*sp;`).replace("#include <begin_vertex>","vec3 transformed=P;"),s.fragmentShader=`uniform float uLid,uMad;varying vec3 vC,vR;varying vec2 vM;varying float vP,vF0;
`+s.fragmentShader.replace("#include <color_fragment>",`vec3 col=vC;float cl=0.;
        if(vP>4.5){vec3 q=vR*520.;float f=1.-smoothstep(.5,1.6,length(fwidth(q)));col*=1.-.17*f*(.5+.5*sin(q.x+q.z)*sin(q.y));}
        if(vP>.5&&vP<1.5){float sx=vR.x<0.?-1.:1.;float top=.935-uLid*.135-uMad*(.030-(vR.x*sx-.0905)*.42);if(vR.y>top){col=LID;cl=1.;}else{if(vR.y>top-.005)col*=.35;if(dot(col,vec3(1.))<.35)col*=.12;}}
        if(!gl_FrontFacing&&(vP<.5||vP>4.5))col*=.3;
        diffuseColor.rgb=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vP>.5&&vP<1.5&&cl<.5?.3:clamp(vM.x,.25,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.y*.45;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+ap.replaceAll("uF0","vF0")).replace("#include <opaque_fragment>",op).replace(/LID/g,t.isColor?"uFur":`vec3(${t})`),e&&(s.uniforms.uFur={value:t},s.uniforms.uCoat={value:e},s.fragmentShader=`uniform vec3 uFur,uCoat;
`+s.fragmentShader.replace("if(vP>4.5){",Dy))},i.customProgramCacheKey=()=>e?"belly":"rat"+t,i}var Uy="vec3 tw=pow(abs(normalize(vN0)),vec3(uSharp));tw/=tw.x+tw.y+tw.z;vec3 tp=vR*uTs*vec3(1.,-1.,1.);col*=pow(texture2D(uTri,tp.xy).rgb,vec3(2.2))*tw.z+pow(texture2D(uTri,tp.xz).rgb,vec3(2.2))*tw.y+pow(texture2D(uTri,tp.zy*vec2(-1.,1.)).rgb,vec3(2.2))*tw.x;",Fy=`{vec3 w=pow(abs(normalize(vN0)),vec3(4.));w/=w.x+w.y+w.z;vec3 p=vR*uTs*vec3(1.,-1.,1.);float h=texture2D(uH,p.xy).r*w.z+texture2D(uH,p.xz).r*w.y+texture2D(uH,p.zy*vec2(-1.,1.)).r*w.x;
  vec3 V=-vViewPosition,dx=dFdx(V),dy=dFdy(V),r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);normal=normalize(abs(det)*normal-sign(det)*(dFdx(h)*r1+dFdy(h)*r2)*uBk);}`,Oy=`uniform sampler2D uD0,uD1,uD2,uD3,uD4;float t3(sampler2D t,vec3 p,vec3 w,float s,bool g){return texture2D(t,(g?p.yz:p.zy)*s).r*w.x+texture2D(t,p.xz*s).r*w.y+texture2D(t,(g?p.yx:p.xy)*s).r*w.z;}
  float grain(vec3 c,vec3 p,vec3 n){float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),sat=mx>.001?(mx-mn)/mx:0.,warm=step(c.b,c.g)*step(c.g,c.r+.02);
  float yel=warm*smoothstep(.74,.8,c.g/max(c.r,.001))*smoothstep(.47,.53,sat)*smoothstep(.55,.65,mx),grey=1.-smoothstep(.08,.2,sat);
  float wood=warm*(1.-yel)*smoothstep(.2,.3,sat)*(1.-smoothstep(.62,.75,mx))*smoothstep(.1,.18,mx),earth=warm*(1.-yel)*smoothstep(.15,.25,sat)*smoothstep(.62,.75,mx),straw=yel*smoothstep(.3,.4,sat)*smoothstep(.45,.6,mx),stone=grey*smoothstep(.22,.32,mx),iron=grey*(1.-smoothstep(.22,.32,mx))*smoothstep(.05,.1,mx);
  vec3 w=pow(abs(normalize(n)),vec3(4.));w/=w.x+w.y+w.z;
  return max(0.,1.+2.2*((t3(uD0,p,w,2.,true)-.5)*.36*wood+(t3(uD1,p,w,1.6,false)-.5)*.3*stone+(t3(uD2,p,w,2.,false)-.5)*.32*earth+(t3(uD3,p,w,3.,true)-.5)*.36*straw+(t3(uD4,p,w,3.,false)-.5)*.25*iron));}
`,By=`{vec3 sn=texture2D(uSn,vS).rgb;vec3 V=-vViewPosition,px=dFdx(V),py=dFdy(V);vec2 ux=dFdx(vS),uy=dFdy(vS);vec3 r1=cross(py,normal),r2=cross(normal,px),T=r1*ux.x+r2*uy.x,B=r1*ux.y+r2*uy.y;float k=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-30));
  vec3 t;t.xy=(sn.rg*2.-1.)*(uIron?.65:smoothstep(0.,.4,vA));t.z=sqrt(max(.05,1.-dot(t.xy,t.xy)));float side=sign(dot(px,r1));normal=normalize(T*k*t.x*side+B*k*t.y*side+normal*t.z);}`,zy=`uniform vec4 uHa,uHb,uHn,uHc,uHe,uHp;uniform float uHk,uDeep;uniform mat4 uQ,uQi;
vec3 hang_push(vec3 p){vec3 ax=uHb.xyz-uHa.xyz;float len=length(ax);ax/=len;
  vec3 n=uHn.xyz,up=normalize(cross(ax,n)),d=p-uHa.xyz;up*=up.y<0.?-1.:1.;
  float s=dot(d,ax),h=dot(d,n),e=dot(d,up),past=max(max(-s,s-len),0.);
  float g=1.-smoothstep(uHc.y,uHc.y+.03,abs(s-uHc.x)),top=mix(uHa.w,uHc.z,g),low=mix(uHb.w,uHc.w,g);
  float rear=(1.-smoothstep(-.07,-.03,h))*smoothstep(-.32,-.17,h)*(1.-smoothstep(0.,.05,past))*smoothstep(.35,.5,s/len)*smoothstep(.35,.75,up.y);
  float lift=max(top+.012-e,0.)*.9*rear*uHk;e+=lift;
  float want=uHn.w-uDeep-max(e-top,0.)*.45-max(-low-e,0.)*.08-past*.6;
  float side=h<want?(want-h-.006*(1.-exp((h-want)*12.)))*smoothstep(-.17,-.10,h)*uHk:0.;
  p+=n*side+up*lift;
  vec3 arm=uHp.xyz-uHe.xyz;float t=clamp(dot(p-uHe.xyz,arm)/max(dot(arm,arm),.0001),0.,1.),r=mix(uHe.w,uHp.w,t);
  vec3 c=uHe.xyz+arm*t,off=normalize(vec3(c.x,0.,c.z));d=p-c;h=dot(d,off);want=r-uDeep-max(length(d-off*h)-r*.6,0.)*.7;
  return p+off*(h<want?(want-h-.006*(1.-exp((h-want)*12.)))*smoothstep(-.20,-.12,h)*uHk:0.);}
`,ky=`#include <skinning_vertex>
if(uHk>0.){vec3 q=(uQi*vec4(transformed,1.)).xyz,o=hang_push(q);
#ifdef STANDARD
vec3 n=normalize(mat3(uQi)*objectNormal),t1=normalize(cross(n,abs(n.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.))),t2=cross(n,t1);
objectNormal=normalize(mat3(uQ)*cross(hang_push(q+t1*.01)-o,hang_push(q+t2*.01)-o));transformedNormal=normalMatrix*objectNormal;vNormal=normalize(transformedNormal);
#endif
transformed=(uQ*vec4(o,1.)).xyz;}`;function lp(){let n=()=>({value:new _e}),t={uHa:n(),uHb:n(),uHn:n(),uHc:n(),uHe:n(),uHp:n(),uHk:{value:0},uQ:{value:new Gt},uQi:{value:new Gt}},e=(s,r)=>{Object.assign(s.uniforms,t,{uDeep:{value:r}}),s.vertexShader=zy+s.vertexShader.replace("#include <skinning_vertex>",ky)},i=[0,.007].map(s=>{let r=new Rr;return r.onBeforeCompile=a=>e(a,s),r.customProgramCacheKey=()=>"drape",r});return{put:e,depth:s=>i[s?1:0],set(s,r){t.uHk.value=s?.k||0,s&&(t.uHa.value.set(...s.a),t.uHb.value.set(...s.b),t.uHn.value.set(...s.o),t.uHc.value.set(...s.w),t.uHe.value.set(...s.e),t.uHp.value.set(...s.f),t.uQ.value.copy(r),t.uQi.value.copy(r).invert())},free(){for(let s of i)s.dispose()}}}function bs(n,t,e,i){let s=new Er({side:i?Bi:Nn,roughness:1,metalness:1}),r={uRough:{value:Math.max(.25,n.r)},uMetal:{value:n.m},uF0:{value:.16*(n.sp??.5)**2},uTone:{value:n.m?new H(.95,1,1.07).multiplyScalar(1-.8*n.m):new H(1,1,1)}};n.uv!==void 0&&(s.map=t(n.uv)),n.uvn!==void 0&&(s.normalMap=t(n.uvn),s.normalScale=new ne(1,-1)),n.tri!==void 0&&(r.uTri={value:t(n.tri)}),n.bump!==void 0&&(r.uH={value:t(n.bump)},r.uBk={value:n.bk}),n.ts&&(r.uTs={value:n.ts},r.uSharp={value:n.sharp});let a=n.surf!==void 0;return a&&Object.assign(r,{uSc:{value:t(`s${n.surf}c`)},uSn:{value:t(`s${n.surf}n`)},uSr:{value:new ne(...n.sr)},uIron:{value:!!n.m}}),a&&(r.uTone.value.set(...n.m?[.72,.76,.85]:[1,1,1.05]),r.uAmb={value:n.m?new ne(.3,.1):new ne(.6,.3)}),n.det&&e.forEach((o,c)=>r["uD"+c]={value:t(o)}),s.onBeforeCompile=o=>{Object.assign(o.uniforms,r),o.vertexShader=`attribute vec4 aCol;varying vec3 vC,vR,vN0;varying vec2 vS;varying float vA;
`+o.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;vR=position;vN0=normal;vC=aCol.rgb;"+(a?"vS=uv;vA=aCol.a;":"vS=vec2(0.);vA=0.;")).replace("#include <shadowmap_vertex>",`if(dot(transformNormalByInverseViewMatrix(transformedNormal,viewMatrix),vec3(-3.2,5.2,4.6))<0.)transformedNormal=-transformedNormal;
#include <shadowmap_vertex>`),o.fragmentShader=`uniform float uRough,uMetal,uF0;uniform vec3 uTone;varying vec3 vC,vR,vN0;varying vec2 vS;varying float vA;
`+(a?"uniform vec2 uAmb;uniform sampler2D uSc,uSn;uniform vec2 uSr;uniform bool uIron;":"")+(n.ts?"uniform float uTs,uSharp;":"")+(n.tri!==void 0?"uniform sampler2D uTri;":"")+(n.bump!==void 0?"uniform sampler2D uH;uniform float uBk;":"")+(n.det?Oy:"")+`
`+o.fragmentShader.replace("#include <color_fragment>",`vec3 col=pow(vC,vec3(2.2));${n.uv!==void 0?"col*=pow(texture2D(map,vMapUv).rgb,vec3(2.2));":""}${n.tri!==void 0?Uy:""}${n.det?"col*=grain(vC,vR,vN0);":""}${a?"col*=mix(vec3(1.),pow(texture2D(uSc,vS).rgb*2.,vec3(1.5)),vA);":""}diffuseColor.rgb=col*uTone;`).replace("#include <roughnessmap_fragment>",a?"float roughnessFactor=mix(uSr.x,uSr.y,texture2D(uSn,vS).b);":"float roughnessFactor=uRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor=uMetal;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+ap).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(n.bump!==void 0?Fy:a?By:"")).replace("#include <lights_fragment_begin>",a?de.lights_fragment_begin.replace("directionalLight = directionalLights[ i ];",`directionalLight = directionalLights[ i ];
#if UNROLLED_LOOP_INDEX == 1
directionalLight.color*=uAmb.y;
#endif`):"#include <lights_fragment_begin>").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+(a?"reflectedLight.indirectDiffuse*=uAmb.x;":"")).replace("#include <opaque_fragment>",a?"#include <opaque_fragment>":op),i&&i.D.put(o,i.deep)},s.customProgramCacheKey=()=>"gear"+["uv","tri","bump","det","surf"].map(o=>n[o]!==void 0?1:0).join("")+(i?"cape":""),s}function zr(n,t=4){let e=new Map,i=new ks,s=[];return{get(r){if(!e.has(r)){let a;s.push(new Promise(c=>a=c));let o=i.load(n(r),()=>a(),void 0,()=>a());o.wrapS=o.wrapT=ds,o.flipY=!1,o.colorSpace=Yn,o.anisotropy=t,o.minFilter=yi,e.set(r,o)}return e.get(r)},ready:()=>Promise.all(s),dispose(){for(let r of e.values())r.dispose()}}}var zn={};zn.supported=!0;zn.ready=Promise.resolve();function Zn(n){if(!n)throw new Error("Assertion failed")}function nc(n){return n>>>1^-(n&1)}zn.decodeVertexBuffer=(n,t,e,i,s)=>{Zn(i[0]===160||i[0]===161);let r=i[0]&15,a=Math.min(8192/e&-16,256),o=new Uint8Array(a*e),c=r===0?e:e+e/4,l=i.length-c,h=i.slice(l,l+e),f=r===0?null:i.slice(l+e,l+c),u=1,d=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let x=0;x<t;x+=a){let p=Math.min(t-x,a),g=(p+15&-16)>>>4,_=(g+3&-4)>>>2,w=u;u+=r===0?0:e/4,o.fill(0);for(let b=0;b<e;b++){let A=b*p,M=r===0?0:i[w+(b>>>2)]>>>((b&3)<<1)&3;if(M===2)continue;if(M===3){o.set(i.subarray(u,u+p),A),u+=p;continue}let v=u;u+=_;for(let S=0;S<g;S++){let P=i[v+(S>>>2)]>>>((S&3)<<1)&3,R=d[r===0?0:M+1][P],D=A+(S<<4);if(R!==0)if(R===1){let N=u;u+=2;for(let I=0;I<16;I++){let B=I&7,U=i[N+(I>>>3)]>>>B&1;U===1&&(U=i[u++]),o[D+I]=U}}else if(R===2){let N=u;u+=4;for(let I=0;I<16;I++){let B=6-((I&3)<<1),U=i[N+(I>>>2)]>>>B&3;U===3&&(U=i[u++]),o[D+I]=U}}else if(R===4){let N=u;u+=8;for(let I=0;I<16;I++){let B=4-((I&1)<<2),U=i[N+(I>>>1)]>>>B&15;U===15&&(U=i[u++]),o[D+I]=U}}else o.set(i.subarray(u,u+16),D),u+=16}}for(let b=0;b<p;b++){let A=x+b;for(let M=0;M<e;M+=4){let v=r===0?0:f[M>>>2]&3;if(Zn(v!==3),v===0)for(let S=M;S<M+4;S++){let P=nc(o[S*p+b]),R=h[S]+P&255,D=A*e+S;n[D]=h[S]=R}else if(v===1)for(let S=M;S<M+4;S+=2){let P=nc(o[S*p+b]+(o[(S+1)*p+b]<<8)),R=h[S]+(h[S+1]<<8);R=R+P&65535;let D=A*e+S;n[D]=h[S]=R&255,n[D+1]=h[S+1]=R>>>8}else if(v===2){let S=M,P=o[S*p+b]+(o[(S+1)*p+b]<<8)+(o[(S+2)*p+b]<<16)+(o[(S+3)*p+b]<<24),R=h[S]+(h[S+1]<<8)+(h[S+2]<<16)+(h[S+3]<<24),D=f[M>>>2]>>>4;R=R^(P>>>D|P<<32-D);let N=A*e+S;n[N]=h[S]=R&255,n[N+1]=h[S+1]=R>>>8&255,n[N+2]=h[S+2]=R>>>16&255,n[N+3]=h[S+3]=R>>>24}}}}let m=Math.max(c,r===0?32:24);if(Zn(u==i.length-m),s==="OCTAHEDRAL"){Zn(e===4||e===8);let x=new(e===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,t*4),p=e===4?127:32767;for(let g=0;g<t*4;g+=4){let _=x[g+0],w=x[g+1],b=x[g+2];_/=b,w/=b;let A=1-Math.abs(_)-Math.abs(w),M=Math.max(-A,0);_-=_>=0?M:-M,w-=w>=0?M:-M;let v=p/Math.sqrt(_*_+w*w+A*A);x[g+0]=Math.round(_*v),x[g+1]=Math.round(w*v),x[g+2]=Math.round(A*v)}}else if(s==="QUATERNION"){Zn(e===8);let x=new Int16Array(n.buffer,n.byteOffset,t*4);for(let p=0;p<t*4;p+=4){let g=x[p+3],_=g&3,w=Math.SQRT1_2/(g|3),b=x[p+0]*w,A=x[p+1]*w,M=x[p+2]*w,v=Math.sqrt(Math.max(0,1-b*b-A*A-M*M));x[p+(_+1)%4]=Math.round(b*32767),x[p+(_+2)%4]=Math.round(A*32767),x[p+(_+3)%4]=Math.round(M*32767),x[p+(_+0)%4]=Math.round(v*32767)}}else if(s==="EXPONENTIAL"){Zn((e&3)===0);let x=new Uint32Array(1),p=new Float32Array(x.buffer),g=new Int32Array(n.buffer,n.byteOffset,t*(e/4)),_=new Float32Array(n.buffer,n.byteOffset,t*(e/4));for(let w=0;w<t*(e/4);w++){let b=g[w],A=b>>24,M=b<<8>>8;x[0]=A+127<<23,_[w]=p[0]*M}}else if(s==="COLOR"){Zn(e===4||e===8);let x=(1<<e*2)-1,p=new(e===4?Uint8Array:Uint16Array)(n.buffer,n.byteOffset,t*4),g=new(e===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,t*4);for(let _=0;_<t*4;_+=4){let w=p[_+0],b=g[_+1],A=g[_+2],M=p[_+3],S=(1<<31-Math.clz32(M)+1)-1,P=w+b-A,R=w+A,D=w-b-A,N=M&S>>1;N=N<<1|N&1;let I=x/S;p[_+0]=Math.round(P*I),p[_+1]=Math.round(R*I),p[_+2]=Math.round(D*I),p[_+3]=Math.round(N*I)}}};function qs(n,t){return n[n.offset-1-t&n.length-1]}function Qe(n,t){let e=n.offset;n[e]=t,n.offset=e+1&n.length-1}zn.decodeIndexBuffer=(n,t,e,i)=>{Zn(i[0]===225),Zn(t%3===0),Zn(e===2||e===4);let s;e===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=t/3,a=1,o=a+r,c=i.length-16;function l(){let p=0;for(let g=0;;g+=7){let _=i[o++];if(p|=(_&127)<<g,_<128)return p}}let h=0,f=0,u=new Uint32Array(32),d=new Uint32Array(16);u.offset=0,d.offset=0;function m(p){return f+=nc(p)}let x=0;for(let p=0;p<r;p++){let g=i[a++],_=g>>>4,w=g&15;if(_<15){let b=qs(u,(_<<1)+0),A=qs(u,(_<<1)+1),M=-1;if(w===0)M=h++,Qe(d,M);else if(w<13)M=qs(d,w);else if(w===13)M=--f,Qe(d,M);else if(w===14)M=++f,Qe(d,M);else if(w===15){let v=l();M=m(v),Qe(d,M)}Qe(u,A),Qe(u,M),Qe(u,M),Qe(u,b),s[x++]=b,s[x++]=A,s[x++]=M}else{let b=-1,A=-1,M=-1;if(w<14){let v=i[c+w],S=v>>>4,P=v&15;b=h++,S===0?A=h++:A=qs(d,S-1),P===0?M=h++:M=qs(d,P-1),Qe(d,b),S===0&&Qe(d,A),P===0&&Qe(d,M)}else{let v=i[o++];v===0&&(h=0);let S=v>>>4,P=v&15;w===14?b=h++:b=m(l()),S===0?A=h++:S===15?A=m(l()):A=qs(d,S-1),P===0?M=h++:P===15?M=m(l()):M=qs(d,P-1),Qe(d,b),(S===0||S===15)&&Qe(d,A),(P===0||P===15)&&Qe(d,M)}Qe(u,b),Qe(u,A),Qe(u,A),Qe(u,M),Qe(u,M),Qe(u,b),s[x++]=b,s[x++]=A,s[x++]=M}}};zn.decodeIndexSequence=(n,t,e,i)=>{Zn(i[0]===209),Zn(e===2||e===4);let s;e===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=1;function a(){let c=0;for(let l=0;;l+=7){let h=i[r++];if(c|=(h&127)<<l,h<128)return c}}let o=new Uint32Array(2);for(let c=0;c<t;c++){let l=a(),h=l&1,f=nc(l>>>1);s[c]=o[h]+=f}};zn.decodeGltfBuffer=(n,t,e,i,s,r)=>{let a={ATTRIBUTES:zn.decodeVertexBuffer,TRIANGLES:zn.decodeIndexBuffer,INDICES:zn.decodeIndexSequence};Zn(a[s]!==void 0),a[s](n,t,e,i,r)};zn.decodeGltfBufferAsync=(n,t,e,i,s)=>{let r=new Uint8Array(n*t);return zn.decodeGltfBuffer(r,n,t,e,i,s),Promise.resolve(r)};var Jn=Uint8Array,kr=Uint16Array,Vy=Int32Array,cp=new Jn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),hp=new Jn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Hy=new Jn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),up=function(n,t){for(var e=new kr(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new Vy(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},fp=up(cp,2),dp=fp.b,Gy=fp.r;dp[28]=258,Gy[258]=28;var pp=up(hp,0),Wy=pp.b,PA=pp.r,cu=new kr(32768);for(Pe=0;Pe<32768;++Pe)ns=(Pe&43690)>>1|(Pe&21845)<<1,ns=(ns&52428)>>2|(ns&13107)<<2,ns=(ns&61680)>>4|(ns&3855)<<4,cu[Pe]=((ns&65280)>>8|(ns&255)<<8)>>1;var ns,Pe,Vo=(function(n,t,e){for(var i=n.length,s=0,r=new kr(t);s<i;++s)n[s]&&++r[n[s]-1];var a=new kr(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new kr(1<<t);var c=15-t;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],h=t-n[s],f=a[n[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[cu[f]>>c]=l}else for(o=new kr(i),s=0;s<i;++s)n[s]&&(o[s]=cu[a[n[s]-1]++]>>15-n[s]);return o}),Ho=new Jn(288);for(Pe=0;Pe<144;++Pe)Ho[Pe]=8;var Pe;for(Pe=144;Pe<256;++Pe)Ho[Pe]=9;var Pe;for(Pe=256;Pe<280;++Pe)Ho[Pe]=7;var Pe;for(Pe=280;Pe<288;++Pe)Ho[Pe]=8;var Pe,mp=new Jn(32);for(Pe=0;Pe<32;++Pe)mp[Pe]=5;var Pe;var qy=Vo(Ho,9,1);var Xy=Vo(mp,5,1),au=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},bi=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},lu=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},Yy=function(n){return(n+7)/8|0},Zy=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new Jn(n.subarray(t,e))};var Jy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],wi=function(n,t,e){var i=new Error(t||Jy[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,wi),!e)throw i;return i},$y=function(n,t,e,i){var s=n.length,r=i?i.length:0,a=s*8,o=!e,c=t.i,l=o||c!=2,h=t.f||0,f=t.p||0,u=t.b||0,d=t.l,m=t.d,x=t.m,p=t.n;if(!s||h&&!d)return o?new Jn(0):e.subarray(0,t.b||0);o&&(e=new Jn(s*3));var g=function(Pt){var te=e.length;if(Pt>te){var ce=new Jn(Math.max(te*2,Pt));ce.set(e),e=ce}};do{if(!d){h=bi(n,f,1);var _=bi(n,f+1,3);if(f+=3,_)if(_==1)d=qy,m=Xy,x=9,p=5;else if(_==2){var M=bi(n,f,31)+257,v=bi(n,f+10,15)+4,S=M+bi(n,f+5,31)+1;f+=14;for(var P=new Jn(S),R=new Jn(19),D=0;D<v;++D)R[Hy[D]]=bi(n,f+D*3,7);f+=v*3;for(var N=au(R),I=(1<<N)-1,B=Vo(R,N,1),D=0;D<S;){var U=B[bi(n,f,I)];f+=U&15;var w=U>>4;if(w<16)P[D++]=w;else{var L=0,k=0;for(w==16?(k=3+bi(n,f,3),f+=2,L=P[D-1]):w==17?(k=3+bi(n,f,7),f+=3):w==18&&(k=11+bi(n,f,127),f+=7);k--;)P[D++]=L}}var K=P.subarray(0,M),V=P.subarray(M);x=au(K),p=au(V),d=Vo(K,x,1),m=Vo(V,p,1)}else wi(1);else{var w=Yy(f)+4,b=n[w-4]|n[w-3]<<8,A=w+b;if(A>s){c&&wi(0);break}l&&g(u+b),e.set(n.subarray(w,Math.min(A,w+e.length-u)),u),t.b=u+=b,t.p=f=A*8,t.f=h;continue}if(f>a){c&&wi(0);break}}l&&g(u+131072);for(var Q=(1<<x)-1,rt=(1<<p)-1,ht=f;;ht=f){var L=d[lu(n,f)&Q],Tt=L>>4;if(f+=L&15,f>a){c&&wi(0);break}if(L||wi(2),Tt<256)e[u++]=Tt;else if(Tt==256){ht=f,d=null;break}else{var Z=Tt-254;if(Tt>264){var D=Tt-257,at=cp[D];Z=bi(n,f,(1<<at)-1)+dp[D],f+=at}var ut=m[lu(n,f)&rt],Dt=ut>>4;ut||wi(3),f+=ut&15;var V=Wy[Dt];if(Dt>3){var at=hp[Dt];V+=lu(n,f)&(1<<at)-1,f+=at}if(f>a){c&&wi(0);break}l&&g(u+131072);var tt=u+Z;if(u<V){var mt=r-V,Zt=Math.min(V,tt);for(mt+u<0&&wi(3);u<Zt;++u)e[u]=i[mt+u]}for(;u<tt;++u)e[u]=e[u-V]}}t.l=d,t.p=ht,t.b=u,t.f=h,d&&(h=1,t.m=x,t.d=m,t.n=p)}while(!h&&(l||u<e.length));return u!=e.length&&o?Zy(e,0,u):e.subarray(0,u)};var Ky=new Jn(0);var Qy=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&wi(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},jy=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0};function gp(n,t){var e=Qy(n),i=n.length-e-8,s=jy(n);return(i<0||s>i*1032)&&wi(6,"invalid gzip data"),$y(n.subarray(e,-8),{i:2},t&&t.out||new Jn(s),t&&t.dictionary)}var t1=typeof TextDecoder<"u"&&new TextDecoder,e1=0;try{t1.decode(Ky,{stream:!0}),e1=1}catch{}var hu=Math.PI*2,Go=Math.fround,n1=Go(.08),i1=Go(.01),_p=(n,t,e)=>n<t?t:n>e?e:n,yp=(n,t)=>(n%t+t)%t,xp=n=>{let t=Math.floor(n),e=n-t;return e<.5?t:e>.5||t%2?t+1:t},ic=class{constructor(t){this.r=t}R(t,e){let i=this.r,s=_p((t-.08)/.01,0,76-1.001),r=yp(e,hu)/hu*48,a=s|0,o=r|0,c=s-a,l=r-o,h=(o+1)%48;o%=48;let f=a*48,u=i[f+o]+(i[f+h]-i[f+o])*l,d=i[f+48+o]+(i[f+48+h]-i[f+48+o])*l;return u+(d-u)*c}},vp=n=>n>=0&&n<=3;function uu(n,t,e,i=new Float32Array(3648),s=!1){let r=(a,o,c)=>{let l=xp(Go(Go(Go(o)-n1)/i1));if(l<0||l>=76)return;let h=l*48+yp(xp(Math.atan2(a,c)/hu*48),48),f=Math.sqrt(a*a+c*c);f>i[h]&&(i[h]=f)};for(let a=0;a<e.length;a++)vp(e[a])&&r(n[a*3],n[a*3+1],n[a*3+2]);for(let a=0;a<t.length;a+=3)for(let o=0;o<3;o++){let c=t[a+(3-o)%3],l=t[a+2-o];if(s&&c>l)continue;let h=n[c*3],f=n[c*3+1],u=n[c*3+2],d=n[l*3]-h,m=n[l*3+1]-f,x=n[l*3+2]-u,p=Math.min(12,Math.sqrt(d*d+m*m+x*x)/(.01*.7)|0);for(let g=1;g<=p;g++)if(vp(e[g*2<=p?c:l])){let _=g/(p+1);r(h+d*_,f+m*_,u+x*_)}}return i}var Mp=n=>{let t=new Float32Array(3648);for(let e of n)if(e)for(let i=0;i<t.length;i++)e[i]>t[i]&&(t[i]=e[i]);return t};function sc(n,t,e){let i=[],s=r=>[n[r*3],n[r*3+1],n[r*3+2]];for(let r=0;r<n.length/3;r++)(!e||e(r))&&i.push(s(r));for(let r=0;r<t.length;r+=3)for(let a=0;a<3;a++){let o=t[r+a],c=t[r+(a+1)%3];if(e&&!(e(o)&&e(c)))continue;let l=s(o),h=s(c),f=Math.min(12,Math.hypot(l[0]-h[0],l[1]-h[1],l[2]-h[2])/(.01*.7)|0);for(let u=1;u<=f;u++){let d=u/(f+1);i.push([l[0]+(h[0]-l[0])*d,l[1]+(h[1]-l[1])*d,l[2]+(h[2]-l[2])*d])}}return i}function Sp(n,t=.2){for(let i=0;i<76;i++){let s=i*48,r=-1;for(let a=0;a<48;a++)if(n[s+a]>0){r=a;break}if(!(r<0))for(let a=1;a<=48;a++){let o=(r+a)%48;if(n[s+o]>0)continue;let c=o,l=o,h=0,f=0;for(;n[s+c]<=0;)c=(c+48-1)%48,h++;for(;n[s+l]<=0;)l=(l+1)%48,f++;n[s+o]=n[s+c]+(n[s+l]-n[s+c])*h/(h+f)}}for(let i=0;i<48;i++)for(let s=0;s<76;s++){if(n[s*48+i]>0)continue;let r=s-1,a=s+1;for(;r>=0&&n[r*48+i]<=0;)r--;for(;a<76&&n[a*48+i]<=0;)a++;n[s*48+i]=r<0?a<76?n[a*48+i]:t:a>=76?n[r*48+i]:n[r*48+i]+(n[a*48+i]-n[r*48+i])*(s-r)/(a-r)}let e=n.slice();for(let i=0;i<76;i++)for(let s=0;s<48;s++){let r=0;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)r+=e[_p(i+a,0,75)*48+(s+o+48)%48];n[i*48+s]=Math.max(e[i*48+s],r/9)}return n}var bp=(n,t)=>{let e=[];for(let i=0;i<n.length;i+=3)t.has(n[i])&&t.has(n[i+1])&&t.has(n[i+2])||e.push(n[i],n[i+1],n[i+2]);return e};var fu=Math.PI*2,{sqrt:du,atan2:wp,min:ws,max:Tn,abs:pu,floor:Xo,ceil:Yo,sin:s1,cos:r1,hypot:Cp}=Math,Vr=(n,t,e)=>n<t?t:n>e?e:n,Ys=n=>{let t=Xo(n),e=n-t;return e<.5?t:e>.5||t%2?t+1:t},Pp=(n,t,e)=>(e=Vr((e-n)/(t-n),0,1),e*e*(3-2*e)),Hi={Body:1,Armour:2,Coat:3,Belt:4,Neck:5,Outer:6,Hand:7,Sleeve:8,Off:9},{Body:o1,Armour:Ip,Coat:vu,Belt:rc,Neck:_u,Outer:Ai,Hand:yu,Sleeve:NA}=Hi,mu=n=>{let t=Cp(...n)||1;return n.map(e=>e/t)},a1=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]];function Wo(n,t,e,i,s){let r=mu(t),a=mu([-r[0]*r[2],-r[1]*r[2],1-r[2]*r[2]]),o=a1(a,r).map(l=>-l),c=Yo(e*Math.PI/2/.01-1e-6);return{O:n,D:r,X:o,Z:a,head:e,NA:s,Top:c,NS:c+Yo(i/.01-1e-6)+1}}var is=[Wo([0,.55,0],[0,-1,0],.16,.53,72),Wo([-.165,.64,.018],[-.353,-.934,.057],.07,.44,32),Wo([.165,.64,.018],[.353,-.934,.057],.07,.44,32),Wo([-.11,.22,.01],[0,-1,0],.08,.22,32),Wo([.11,.22,.01],[0,-1,0],.08,.22,32)],Ap=25,l1=6,As=(n,t)=>(t%n.NA+n.NA)%n.NA;function qo(n,t,e,i,s,r){let a=t-n.O[0],o=e-n.O[1],c=i-n.O[2],l=a*n.D[0]+o*n.D[1]+c*n.D[2],h=a*n.X[0]+o*n.X[1]+c*n.X[2],f=a*n.Z[0]+o*n.Z[1]+c*n.Z[2],u=du(h*h+f*f);l>=0?(s[r]=n.Top+l/.01,s[r+2]=u):(s[r]=n.Top-n.head*wp(-l,u)/.01,s[r+2]=du(a*a+o*o+c*c)),s[r+1]=wp(h,f)/fu*n.NA}function Tp(n,t,e,i,s){let r=t-n.O[0],a=e-n.O[1],o=i-n.O[2],c=r*n.D[0]+a*n.D[1]+o*n.D[2];c>0&&(r-=n.D[0]*c,a-=n.D[1]*c,o-=n.D[2]*c);let l=du(r*r+a*a+o*o);l<1e-5?(s[0]=n.Z[0],s[1]=n.Z[1],s[2]=n.Z[2]):(s[0]=r/l,s[1]=a/l,s[2]=o/l)}var c1=0,Zo=n=>({id:++c1,s:n,maps:new Map}),gu=class{constructor(t){this.t=t.map(e=>e.elements)}pose(t){if(!t.bi)return t.P;let e=t.P.length/3,i=t.P.slice();for(let s=0;s<e;s++){let r=0,a=0,o=0,c=0,l=t.P[s*3],h=t.P[s*3+1],f=t.P[s*3+2];for(let u=s*4;u<s*4+4;u++){let d=t.bi[u];if(d<5||d>8||!t.bw[u])continue;let m=t.bw[u]/255,x=this.t[d-5];a+=(x[0]*l+x[4]*h+x[8]*f+x[12])*m,o+=(x[1]*l+x[5]*h+x[9]*f+x[13])*m,c+=(x[2]*l+x[6]*h+x[10]*f+x[14])*m,r+=m}r>0&&(i[s*3]=a+l*(1-r),i[s*3+1]=o+h*(1-r),i[s*3+2]=c+f*(1-r))}return i}},xu=(n,t,e)=>e-t>n.NA*.5?e-n.NA:t-e>n.NA*.5?e+n.NA:e;function Lp(n,t,e,i,s,r){let a=t[e],o=t[e+1],c=t[e+2],l=t[i],h=xu(n,o,t[i+1]),f=t[i+2],u=t[s],d=xu(n,o,t[s+1]),m=t[s+2],x=ws(o,h,d),p=Tn(o,h,d);if(p-x>n.NA*.5)return;let g=Tn(0,Yo(ws(a,l,u))),_=ws(n.NS-1,Xo(Tn(a,l,u)));if(_<g)return;let w=Yo(x),b=Xo(p);if(b<w)return;let A=(l-a)*(d-o)-(u-a)*(h-o);if(!(pu(A)<1e-6))for(let M=g;M<=_;M++)for(let v=w;v<=b;v++){let S=((M-a)*(d-o)-(u-a)*(v-o))/A,P=((l-a)*(v-o)-(M-a)*(h-o))/A,R=1-S-P;R>=-.001&&S>=-.001&&P>=-.001&&r(M*n.NA+As(n,v),c*R+f*S+m*P)}}function Np(n,t,e,i){let s=t|e<<4,r=i?(n.hm?.h===i?n.hm:n.hm={h:i,m:new Map}).m:n.maps,a=r.get(s);if(a)return a;let o=is[t],c=o.NA;a=new Float32Array(o.NS*c),r.set(s,a);let l=(h,f)=>{f>a[h]&&(a[h]=f)};for(let h of n.s){if(!h.R)continue;let f=h.R.length,u=new Float32Array(f*3),d=i?(n.hm.p??=new Map).get(h)??(()=>{let g=i.pose(h);return n.hm.p.set(h,g),g})():h.P,m=h.R,x=h.ix;for(let g=0;g<f;g++)e>>m[g]&1&&qo(o,d[g*3],d[g*3+1],d[g*3+2],u,g*3);let p=(g,_)=>{let w=u[g+1],b=xu(o,w,u[_+1]),A=u[_]-u[g],M=b-w,v=u[_+2]-u[g+2],S=Yo(Tn(pu(A),pu(M)));if(!(S>c/2))for(let P=0;P<=S;P++){let R=S?P/S:0,D=Ys(u[g]+A*R);D<0||D>=o.NS||l(D*c+As(o,Ys(w+M*R)),u[g+2]+v*R)}};for(let g=0;g<x.length;g+=3){let _=x[g],w=x[g+1],b=x[g+2];e>>m[_]&e>>m[w]&e>>m[b]&1&&(Lp(o,u,_*3,w*3,b*3,l),p(_*3,w*3),p(w*3,b*3),p(b*3,_*3))}}return a}function oc(n,t,e,i){let s=null;for(let r of e){let a=Np(r,n,t,i);if(a.some(o=>o>0)){if(!s){s=a.slice();continue}for(let o=0;o<a.length;o++)a[o]>s[o]&&(s[o]=a[o])}}return s}function Xs(n,t,e,i,s){e=Vr(e,0,n.NS-1.001);let r=e|0,a=Xo(i),o=e-r,c=i-a,l=0,h=0;for(let f=0;f<2;f++)for(let u=0;u<2;u++){let d=t[(r+f)*n.NA+As(n,a+u)],m=(f?o:1-o)*(u?c:1-c);s&&d<=0||(l+=d*m,h+=m)}return h<.05?0:s?l/h:l}var h1={[rc]:-.004,[_u]:.001,[Ai]:.011,[yu]:.003},Ep=n=>.007*Pp(.22,.32,n);function u1(n,t,e){let i=n.geo,s=n.layer,r=s===Ai,a=s===rc||s===_u,o=h1[s]??.004,c=r?.14:.075;r||(e=null);let l=0;for(let x of i.s)if(x.R)for(let p of x.R)l|=1<<p;let h=i.s.map(x=>x.R&&e?e.pose(x):x.P),f=[],u=[0,0,0],d=[0,0,0],m=!1;for(let x=0;x<is.length;x++){if(!(l>>x&1))continue;let p=is[x],g=p.NA,_=oc(x,x?1<<x:r?Ap|l1:Ap,t,e)??new Float32Array(p.NS*g),w=x===1||x===2?f[0]:null,b=new Float32Array(p.NS*g),A=x===0&&!a,M=!1;i.s.forEach((v,S)=>{if(!v.R)return;let P=h[S],R=v.N,D=v.R,N=v.ix,I=D.length,B=new Float32Array(I*3),U=new Float32Array(I),L=new Uint8Array(I);for(let V=0;V<I;V++){if(D[V]!==x)continue;let Q=P[V*3],rt=P[V*3+1],ht=P[V*3+2];qo(p,Q,rt,ht,B,V*3);let Tt=(B[V*3]-p.Top)*.01;if(w&&Tt<.08&&(qo(is[0],Q,rt,ht,d,0),U[V]=Xs(is[0],w,d[0],d[1],!1)*(1-Pp(.02,.08,Tt))),!a&&(Tp(p,Q,rt,ht,u),R[V*3]*u[0]+R[V*3+1]*u[1]+R[V*3+2]*u[2]<.2))continue;L[V]=1;let Z=Xs(p,_,B[V*3],B[V*3+1],!0);Z>0&&(U[V]=Tn(U[V],Z+o+(A?Ep(Tt):0)-B[V*3+2]))}let k=0,K=(V,Q)=>{_[V]>0&&(k=Tn(k,_[V]+o+(A?Ep(((V/g|0)-p.Top)*.01):0)-Q))};for(let V=0;V<N.length;V+=3){let Q=N[V],rt=N[V+1],ht=N[V+2];D[Q]!==x||D[rt]!==x||D[ht]!==x||!(L[Q]||L[rt]||L[ht])||(k=0,Lp(p,B,Q*3,rt*3,ht*3,K),k>U[Q]&&(U[Q]=k),k>U[rt]&&(U[rt]=k),k>U[ht]&&(U[ht]=k))}for(let V=0;V<I;V++){if(U[V]<=5e-4)continue;let Q=ws(U[V],c),rt=Vr(Math.trunc(B[V*3]),0,p.NS-2),ht=Xo(B[V*3+1]);M=!0;for(let Tt=0;Tt<2;Tt++)for(let Z=0;Z<2;Z++){let at=(rt+Tt)*g+As(p,ht+Z);Q>b[at]&&(b[at]=Q)}}}),M&&(s===rc?f1(p,b,Np(i,x,1<<x)):Dp(p,b,s===vu||s===Ai),f[x]=b,m=!0)}return m?Zo(i.s.map((x,p)=>{if(!x.R)return x;let g=x.P.slice(),_=x.N.slice(),w=h[p],b=[0,0,0];for(let A=0;A<x.R.length;A++){let M=f[x.R[A]];if(!M)continue;let v=is[x.R[A]],S=w[A*3],P=w[A*3+1],R=w[A*3+2];qo(v,S,P,R,b,0);let D=b[0],N=b[1],I=Xs(v,M,D,N,!1),B=(Xs(v,M,D+1,N,!1)-Xs(v,M,D-1,N,!1))/(2*.01),U=(Xs(v,M,D,N+1,!1)-Xs(v,M,D,N-1,!1))/(2*fu/v.NA*Tn(b[2],.03));if(Tp(v,S,P,R,u),I>0)for(let L=0;L<3;L++)g[A*3+L]+=u[L]*I;if(B||U){let L=v.D[0]*u[0]+v.D[1]*u[1]+v.D[2]*u[2],k=mu([v.D[0]-u[0]*L,v.D[1]-u[1]*L,v.D[2]-u[2]*L]),K=N/v.NA*fu,V=r1(K),Q=s1(K),rt=_[A*3]*u[0]+_[A*3+1]*u[1]+_[A*3+2]*u[2],ht=[0,1,2].map(Z=>_[A*3+Z]-(k[Z]*B+(v.X[Z]*V-v.Z[Z]*Q)*U)*rt),Tt=Cp(...ht)||1;for(let Z=0;Z<3;Z++)_[A*3+Z]=ht[Z]/Tt}}return{...x,P:g,N:_}})):i}function Dp(n,t,e){let{NS:i,NA:s}=n,r=2;if(e)for(let o=s;o<t.length;o++)t[o]=Tn(t[o],t[o-s]*.985);Up(n,t,2);let a=new Float32Array(t.length);for(let o=0;o<i;o++)for(let c=0;c<s;c++){let l=0;for(let h=-r;h<=r;h++)l=Tn(l,t[Vr(o+h,0,i-1)*s+c]);a[o*s+c]=l}for(let o=0;o<i;o++)for(let c=0;c<s;c++){let l=0;for(let h=-r;h<=r;h++)l+=a[Vr(o+h,0,i-1)*s+c];t[o*s+c]=l/(r*2+1)}}function Up(n,t,e){let i=n.NA,s=new Float32Array(i);for(let r=0;r<n.NS;r++){let a=r*i;for(let o=0;o<i;o++){let c=0;for(let l=-e;l<=e;l++)c=Tn(c,t[a+As(n,o+l)]);s[o]=c}for(let o=0;o<i;o++){let c=0;for(let l=-e;l<=e;l++)c+=s[As(n,o+l)];t[a+o]=c/(e*2+1)}}}function f1(n,t,e){let{NS:i,NA:s}=n,r=i,a=-1;for(let o=0;o<i;o++){let c=0;for(let l=0;l<s;l++)e[o*s+l]>0&&c++;c>s*.6&&(r=ws(r,o),a=o)}if(a<0){Dp(n,t,!1);return}r=Tn(0,r-1),a=ws(i-1,a+1);for(let o=0;o<s;o++){let c=0;for(let l=r;l<=a;l++)c=Tn(c,t[l*s+o]);for(let l=0;l<=a;l++)t[l*s+o]=c}Up(n,t,3);for(let o=a+1;o<i;o++)for(let c=0;c<s;c++)t[o*s+c]=Tn(t[o*s+c],t[(o-1)*s+c]-.003);for(let o=i-2;o>a;o--)for(let c=0;c<s;c++)t[o*s+c]=Tn(t[o*s+c],t[(o+1)*s+c]-.006)}var ac=n=>n.layer===Ai?100:n.rank;function d1(n,t){let e=n.geo;if(n.layer===rc||n.layer===_u||n.layer===Ai)return e;let i=t.filter(f=>(f.layer===Ip||f.layer===vu||f.layer===yu||f.layer===Ai)&&ac(f)>ac(n));if(!i.length)return e;let s=i.filter(f=>f.layer!==Ai).map(f=>f.geo),r=i.filter(f=>f.layer===Ai).map(f=>f.geo),a=is.map((f,u)=>{let d=null,m=oc(u,1<<u,s);m&&(d=Rp(f,m,9));let x=u===0&&oc(0,1,r);if(x){let p=Rp(f,x,.05);if(d)for(let g=0;g<p.length;g++)d[g]=Tn(d[g],p[g]);else d=p}return d}),o=!1,c=[0,0,0],l=e.s.map(f=>{if(!f.R)return f;let u=f.R.length,d=new Uint8Array(u),m=!1;for(let g=0;g<u;g++){let _=a[f.R[g]];if(!_)continue;let w=is[f.R[g]];qo(w,f.P[g*3],f.P[g*3+1],f.P[g*3+2],c,0),_[Vr(Ys(c[0]),0,w.NS-1)*w.NA+As(w,Ys(c[1]))]>c[2]+.001&&(d[g]=m=1)}if(!m)return f;let x=[],p=f.ix;for(let g=0;g<p.length;g+=3)d[p[g]]&&d[p[g+1]]&&d[p[g+2]]||x.push(p[g],p[g+1],p[g+2]);return x.length>p.length*.9?f:(o=!0,{...f,ix:Uint32Array.from(x)})});if(!o)return e;let h=Zo(l);return h.maps=e.maps,h}function Rp(n,t,e){let s=n.NA>40?2:3,r=new Float32Array(t.length),a=ws(n.NS-1,Ys(n.Top+e/.01));for(let o=3;o<n.NS-3&&o<=a;o++)for(let c=0;c<n.NA;c++){let l=1e9;for(let h=-3;h<=3&&l>0;h++)for(let f=-s;f<=s;f++)l=ws(l,t[(o+h)*n.NA+As(n,c+f)]);l>0&&(r[o*n.NA+c]=t[o*n.NA+c])}return r}function Fp(n){let t=[];for(let e of n){let i=e.pos.length/3,s=new Uint8Array(i),r=[];for(let a=0;a<i;a++){let o=0,c=0;for(let l=a*4;l<a*4+4;l++){let h=e.bi[l];h===5||h===6?o+=e.bw[l]:(h===7||h===8)&&(c+=e.bw[l])}s[a]=o>127.5?1:c>127.5?2:0}for(let a=0;a<e.idx.length;a+=3){let o=s[e.idx[a]];o&&s[e.idx[a+1]]===o&&s[e.idx[a+2]]===o&&r.push(e.idx[a],e.idx[a+1],e.idx[a+2])}r.length&&t.push({P:e.pos,N:e.nor,ix:r,bi:e.bi,bw:e.bw,R:s})}return Zo(t)}function Op(n,t,e){let i=n.map((a,o)=>[a,o]).sort((a,o)=>ac(a[0])-ac(o[0])||a[1]-o[1]).map(a=>a[0]);if(!i.length||i.length===1&&i[0].layer!==Ai)return;let s=null,r=[];for(let a of i)!s&&a.layer===Ai&&(s=new gu(t()),r.unshift(e)),r.length&&(a.geo=u1(a,r,s)),r.push(a.geo);for(let a=0;a<i.length-1;a++)i[a].geo=d1(i[a],i.slice(a+1))}var Bp=n=>n.some(t=>t.layer===Ai&&t.geo.s.some(e=>{for(let i=1;i<e.P.length;i+=3)if(e.P[i]<.47)return!0;return!1})),zp=n=>[1,2].map(t=>{let e=is[t],i=oc(t,1<<t,n.filter(r=>r.layer===o1||r.layer===Ip||r.layer===vu||r.layer===yu).map(r=>r.geo));if(!i)return 0;let s=0;for(let r=Ys(e.Top+19);r<=Ys(e.Top+36);r++){let a=0,o=0;for(let c=0;c<e.NA;c++)i[r*e.NA+c]>0&&(a+=i[r*e.NA+c],o++);o>e.NA/2&&(s=Tn(s,a/o))}return s});var je=Math.fround,Gr=je(.02),kp=je(-.36),Mu=je(-.46),Su=-9,Hr=37,bu=44,Jo=.55,g1=[0,.27,0],{PI:x1,sin:Vp,cos:Hp,sqrt:v1}=Math,wu=n=>{let t=Math.floor(n),e=n-t;return e<.5?t:e>.5||t%2?t+1:t},lc=(n,t)=>wu(je(je(je(n)-t)/Gr)),cc=class{constructor(t,e){this.d=new Float32Array(Hr*bu).fill(Su);for(let i=Mu;i<.08+.01*75-Jo;i=je(i+Gr))for(let s=je(-1.4);s<=je(1.4);s=je(s+je(.03))){let r=e>0?s:x1-s,a=t.R(i+Jo,r);this.put(Vp(r)*a,i,Hp(r)*a*e)}}put(t,e,i){let s=lc(t,kp),r=lc(e,Mu);s>=0&&s<Hr&&r>=0&&r<bu&&i>this.d[r*Hr+s]&&(this.d[r*Hr+s]=i)}ball(t,e){for(let i=-e;i<=e;i+=Gr)for(let s=-e;s<=e;s+=Gr){let r=e*e-i*i-s*s;r>0&&this.put(t[0]+i,t[1]+s,t[2]+v1(r))}}at(t,e){let i=lc(t,kp),s=lc(e,Mu);return i>=0&&i<Hr&&s>=0&&s<bu?this.d[s*Hr+i]:Su}fit(t,e,i,s){let r=[0,0],a=1e9;for(let o=je(-s);o<=s+.001;o=je(o+je(.02))){let c=Hp(o),l=Vp(o),h=-1e9,f=0,u=0;for(let d of t){let m=d[1]-e,x=this.at(d[0],e+m*c+d[2]*l);if(x<=Su)continue;let p=x+i-(d[2]*c-m*l);p>h&&(h=p),f+=p,u++}u&&h-f/u<a&&(a=h-f/u,r=[o,h])}return r}},Gp=n=>{let t=new Map;for(let e of n){let i=wu(je(e[0]/Gr))*1e3+wu(je(e[1]/Gr)),s=t.get(i);(!s||e[2]<s[2])&&t.set(i,e)}return[...t.values()]},Wp=n=>{let t=[];for(let e of n)t.push(...sc(e.rest,e.idx));return t};function qp(n,t,e){let s=new cc(n,-1);s.ball(g1,.185);for(let o of e)s.put(o[0],o[1]-Jo,-o[2]);let[r,a]=s.fit(Gp(t.map(o=>[-o[0],o[1]+-.02,o[2]])),-.02,.012,.5);return{lean:r,off:a,y:-.02}}function Xp(n,t,e){let a=-9;for(let d of t)a=Math.max(a,d[1]);let o=.5-Math.max(0,.5+a-.72),c=-9,l=1e9,h=0;for(let d of t){let m=Math.hypot(d[0],d[1]-(.5-o));m<.07?c=Math.max(c,-d[2]):m<l&&(l=m,h=-d[2])}let f=(c>-9?c:h)+.052+.012,u=Math.max(.27+f,new cc(n,1).fit(Gp([...t.map(d=>[je(d[0]+je(-.1)),je(d[1]+je(o-Jo)),d[2]]),[-.1,.5-Jo,-f-e]]),0,.012,0)[1]);return{paw:[-.1,.5,u-f],mid:[-.1,o,u]}}var ai=0,Js=1,xn=2,$s=3,Dn=4,fn=5,Wr=6,En=7,Ts=8,qr=9,Yp=10,Zp=11,Xr=12,Jp=13,$p=14,uc=15,Kp=7,vn=Math.PI,fc=vn*2,en=vn/180,dc=[-1,0,1,2,3,2,5,2,7,0,9,10,0,12,13,0,15,16,17,18,19,20],qt=[[0,.26,0],[0,.4,0],[0,.55,0],[0,.7,0],[0,.82,.04],[-.19,.62,.02],[-.235,.49,.03],[.19,.62,.02],[.235,.49,.03],[-.11,.26,0],[-.11,.15,.03],[-.11,.045,0],[.11,.26,0],[.11,.15,.03],[.11,.045,0],[0,.2,-.17],[0,.185,-.28],[0,.17,-.39],[0,.155,-.5],[0,.14,-.61],[0,.13,-.72],[0,.12,-.83]].map(n=>new H(...n)),{sin:BA,cos:zA,max:kA,min:VA,abs:_1,sign:y1}=Math,ve=(n,t,e)=>n<t?t:n>e?e:n,Mt=(n,t,e)=>n+(t-n)*e,ke=(n,t,e)=>_1(t-n)<=e?t:n+y1(t-n)*e,Lt=(n,t,e)=>(e=ve((e-n)/(t-n),0,1),e*e*(3-2*e)),M1=new Wn,vt=(n=0,t=0,e=0)=>new H(n,t,e),dn=vt(0,1,0),$o=vt(0,0,1),ge=()=>new Gt,un=()=>new Re,Rn=(n,t=0,e=0,i=new Re)=>i.setFromEuler(M1.set(n,t,e,"YXZ")),li=n=>ge().makeRotationX(n),Yr=n=>ge().makeRotationY(n),pc=n=>ge().makeRotationZ(n),$n=(n,t,e,i,s=1)=>ge().makeBasis(n.clone().multiplyScalar(s),t.clone().multiplyScalar(s),e.clone().multiplyScalar(s)).setPosition(i||vt()),ci=(n,t)=>un().setFromUnitVectors(n,t),mc=(n,t,e)=>{let i=n.clone().cross(t),s=i.length(),r=n.length(),a=t.length();return!r||!a||!s?n.clone().lerp(t,e):n.clone().applyAxisAngle(i.divideScalar(s),n.angleTo(t)*e).multiplyScalar(Mt(r,a,e)/r)},Kn=n=>{let t=n.elements,e=vt(t[0],t[1],t[2]).normalize(),i=vt(t[4],t[5],t[6]).normalize(),s=vt(t[8],t[9],t[10]).normalize();return un().setFromRotationMatrix(ge().makeBasis(e,i,s))},Fe=n=>vt().setFromMatrixPosition(n),tn=(n,t)=>vt().setFromMatrixColumn(n,t),Es=n=>ge().set(n[0],n[3],n[6],n[9]||0,n[1],n[4],n[7],n[10]||0,n[2],n[5],n[8],n[11]||0,0,0,0,1),Au=(n,t,e)=>{let i=vt(),s=vt(),r=un(),a=un(),o=vt(),c=vt();return n.decompose(i,r,o),t.decompose(s,a,c),ge().compose(i.lerp(s,e),r.slerp(a,e),o.lerp(c,e))},Zs=.025,gc=n=>n.sh??=(()=>{let t=n.hang,e=Es(t.turn),i=t.lo.length,s=t.scale;return{...t,n:i,turn:e,m:e.clone().multiply(ge().makeScale(s,s,s)),U:r=>t.u0+(r+.5)*Zs,top:t.u0,end:t.u0+i*Zs,toU:r=>tn(e,2).z*r*s,toZ:r=>r/(tn(e,2).z*s)}})();var{sin:hi,cos:ui,max:Ei,min:Iu,abs:Qs,sqrt:YA,acos:Lu}=Math,S1=1.15,Qo=.9,Tu=.15,xc=.7,b1=vt(0,-.1,.29),tm=.13,w1=.32,Nu=2.6,Qp=[-.77,-1.43,-.17,-1.65],A1=[-1.93,.8,-.47,0],Eu=vt(0,-1,0),_c=1.45,tr=n=>qt[n?Ts:Wr].clone().sub(qt[n?En:fn]),ss=(n,t)=>tr(n).applyQuaternion(t.qf).multiplyScalar(t.f??1).add(t.el);function em(n,t){n.aimBlend<=0&&(n.aimOn!==n.aimKind&&(n.strPhase=-1,n.loose=9,n.bowOut=0,n.push=0),n.aimOn=n.aimKind),n.aimBlend=ke(n.aimBlend,n.aimKind>0&&n.aimKind===n.aimOn?1:0,t*(n.aimKind===2||n.aimKind===4?8:6));let e=n.aimKind===1?n.aimDraw:0;e<n.drawWas-.1&&(n.loose=0),n.drawWas=e,n.loose+=t,n.pull=Lt(Tu,1,e),n.nocked=e>=Tu,n.push=e>0?ke(n.push,n.pull,t*6):n.loose<.18?n.push:ke(n.push,0,t*4)}var nm=n=>n.aimOn===1?S1:n.aimOn===2?n.spanT<0?Qo:Mt(Qo,rm(n.spanT,0,0).RootY,om(n)):0,Du=n=>{let t=n.aimTwist*Lt(0,1,n.aimBlend);return[vt(-hi(t),0,ui(t)),vt(ui(t),0,hi(t))]};function Ru(n,t,e,i){if(i>=1)return e;let s=ss(n,t).lerp(ss(n,e),i),r=t.qf.clone().normalize().slerp(e.qf,i),a=Mt(t.f??1,e.f??1,i);return{sh:t.sh.clone().lerp(e.sh,i),el:s.addScaledVector(tr(n).applyQuaternion(r),-a),qa:t.qa.clone().normalize().slerp(e.qa,i),qf:r,f:a}}function js(n,t,e,i,s){let r=t?En:fn,a=tr(t),o=a.length();a.divideScalar(o);let c=qt[r].clone().sub(qt[xn]).applyMatrix4(n.g[xn]);s&&c.add(s);let l=e.clone().sub(c),h=Ei(l.length(),.01),f=l.divideScalar(h),u=h/.985,d=ve(u/(2*o),1,_c),m=o*d,x=Ei(m,u-m),p=Ei(h,x-m+.01),g=Lu(ve((x*x+p*p-m*m)/(2*x*p),-1,1)),_=i.clone().addScaledVector(f,-i.dot(f));_.lengthSq()>1e-8?_.normalize():_.copy(Eu);let w=f.clone().multiplyScalar(ui(g)).addScaledVector(_,hi(g)),b=f.clone().multiplyScalar(p).addScaledVector(w,-x).normalize(),A=ci(a,w.clone().normalize()),M=A.clone().multiply(ci(a,b.applyQuaternion(A.clone().invert()).normalize()));return{sh:c,el:c.clone().addScaledVector(w,x),qa:A,qf:M,f:d}}function im(n,t){if(n.aimBlend<=.001||![1,2,4].includes(n.aimOn))return;n.torso();let e=Lt(0,1,n.aimBlend),[i,s]=n.aimOn===1?E1(n,t):n.aimOn===2?C1(n,t):R1(n);n.aimOn===2?[i,s]=L1(n,i,s):n.spanW=0,[i,s].forEach((r,a)=>n.setArm(a,Ru(a,n.armAt[a],r,e)))}var T1=n=>n.cheekPts??=n.headPts().map(t=>[t[0]-qt[Dn].x,t[1]-qt[Dn].y,t[2]-qt[Dn].z]).filter(([t,e,i])=>t>.03&&e>-.25&&e<.45&&!(t>.08&&e<.02&&i>.19));function E1(n,t){let[e,i]=Du(n),s=(_,w,b)=>i.clone().multiplyScalar(_).addScaledVector(dn,w).addScaledVector(e,b),[r,a]=n.bowSpan,o=n.bowRest,c=.41,l=-.04+a-.185*(1-n.push),h=xc-.045*(1-n.push),f=.18,u=vt();for(let _ of T1(n)){u.set(..._).applyMatrix4(n.g[Dn]);let w=u.dot(i),b=u.y-xc-o[1],A=u.dot(e),M=(A+.04)/(l+.04);w<f-.06||Qs(b)>c||(Qs(b)<.035&&A>-.1&&M<1&&(f=Ei(f,w+.012+o[0]*Ei(0,M))),Qs(A-Mt(-.04,l-.28,Qs(b)/c))<.04&&(f=Ei(f,w+.012)))}let d=(_,w,b)=>n.outward(s(_,w,b),.012).lengthSq()>0,m=_=>{let b=xc+o[1];for(let A=0;A<=6;A++){let M=A/6;if(d(_,b-.41*M,Mt(-.04,l-.28,M)))return!0}for(let A=0;A<=3;A++)if(d(_-o[0]*A/3,b,Mt(-.04-.04,l,A/3)))return!0;return!1};for(;f<.5&&m(f);)f+=.01;n.bowOut=n.bowOut<=0?f:ke(n.bowOut,f,t*.3);let x=n.bowOut,p=n.aimDraw>0&&n.aimKind===1?1:n.loose<.18?2:0;p!==n.strPhase&&(n.strFrom=n.strPhase<0?vt(x,h,l-r):n.strHand.clone(),n.strPhase=p);let g=n.strFrom.clone();return n.strHand=p===1?g.lerp(vt(x,h,l-Mt(r,a,n.pull)),Lt(0,1,n.aimDraw/Tu)):p===2?g.lerp(vt(x+.035,xc+.015,-.13),Lt(0,1,n.loose/.05)):g.lerp(vt(x,h,l-r),Lt(0,1,(n.loose-.18)/.25)),[js(n,0,s(x,h,l),s(.6,-1,0),s(.01,0,.015)),js(n,1,s(n.strHand.x,n.strHand.y,n.strHand.z),s(1.1,.35,-1),i.clone().multiplyScalar(.02))]}function R1(n){let[t,e]=Du(n),i=b1.clone().applyMatrix4(n.g[Dn]),s=t.clone().multiplyScalar(.02);return[js(n,0,i.clone().addScaledVector(t,w1),e.clone().multiplyScalar(-.8).add(Eu),s),js(n,1,i.clone().addScaledVector(t,tm),e.clone().multiplyScalar(.8).add(Eu),s)]}function C1(n,t){let[e]=Du(n),i=n.gq[xn],s=(c,l)=>{let h=tr(c),f=qt[c?En:fn].clone().sub(qt[xn]).applyMatrix4(n.g[xn]),u=i.clone().multiply(Rn(l[0],l[1],l[2])),d=h.clone().applyQuaternion(u).add(f);return{sh:f,el:d,hand:h.applyQuaternion(u.multiply(Rn(l[3]))).add(d)}},r=.1;if(n.gunSpan){let c=s(1,Qp).hand,l=n.gunSpan[0],h=f=>{for(let u=0;u<6;u++){let d=c.clone().addScaledVector(e,f+l*(u<3?1:.75));if(d.y+=.055-u%3*.05,d.dot(e)<.02&&n.outward(d,-.04).lengthSq()===0)return!0}return!1};for(;r<.22&&h(r);)r+=.01}n.gunFwd=n.gunFwd<=0?r:ke(n.gunFwd,r,t*.3);let a=vt();n.eye&&a.copy(n.eye).multiplyScalar(.1*Lt(-.45,0,n.eye.dot(e)));let o=(c,l)=>{let{sh:h,el:f,hand:u}=s(c,l),d=f.clone().addScaledVector(h.clone().add(u),-.5);return d.y-=.02,js(n,c,u.addScaledVector(e,n.gunFwd).add(a),d,c?e.clone().multiplyScalar(.045).sub(vt(h.x,0,h.z).multiplyScalar(.2)):e.clone().multiplyScalar(.03))};return[o(0,A1),o(1,Qp)]}var jp=.4615,sm=.24,Ks={Bow:[.18,.575,.33],Pitch:0,Spin:0,Lean:0,Chest:0,Neck:0,Head:0,HeadY:0,Drop:0,HipF:0,RootY:Qo,FootL:[-.068,.045,.086],FootR:[.068,.045,-.086],YawL:Qo,YawR:Qo,PitchR:0,HandL:[-.03,-.04,.17],HandR:[0,-.04,-.07],Free:[.27,.36,.05],FreeW:0,PoleL:[-.6,-1,.3],PoleR:[.5,-1,-.4],Sh:.03},P1=(n,t,e)=>{let i={};for(let s in n)i[s]=Array.isArray(n[s])?n[s].map((r,a)=>Mt(r,t[s][a],e)):Mt(n[s],t[s],e);return i},I1=(n,t)=>{let i=Mt(.2844,.2517,n),s=Mt(.1796,.1241,n)-.0085;return Mt(.1711,-.004+(s- -.004)*Ei(0,(t-.017)/(i-.017)),n)};function vc(n,t,e,i){let s=n*n*(3-2*n),r=sm+i*.5,a=(t+6*e*n)*en,o=I1(n,.056);return{...Ks,Bow:[.07,jp*ui(a),r+jp*hi(a)],Pitch:90+a/en,Spin:180,RootY:0,HeadY:-.18,Lean:Mt(.46,.08,s),Chest:Mt(.12,0,s),Neck:Mt(-.1,.1,s),Head:Mt(.05,.2,s),Drop:Mt(.082+.018*e,.075*e,s),HipF:Mt(-.02-.012*e,-.03*e,s)-i*.5,FootR:[.07,.066,r-.085],YawR:0,FootL:[-.125,.045,-.015],YawL:-.25,HandL:[.056,.027,o],HandR:[-.056,.027,o],PoleL:[-1,.1,-.6],PoleR:[1,.1,-.6],Sh:.02}}var Ko=[0,.42,.56,.7,.92,1.02,1.62,1.72,1.92,2.08,2.22,2.44,Nu];function rm(n,t,e,i){let s={...Ks,HeadY:-.9},r=vc(0,21,t,e),a=vc(1,15,t,e),o={...vc(0,14,t,e),Lean:.1,Chest:0,Drop:0,Neck:.15,Head:.25,HipF:-e*.5,HandL:[.045,-.005,-.1],HandR:[-.045,-.005,-.1],FootR:[.1,.045,0]},c={...o,FootR:[.07,.115,.12],PitchR:-.15,Lean:.14},l={...o,FootR:r.FootR,Lean:.18,Drop:.02},h={...Ks,Bow:[.15,.5,.45+e*.6],Pitch:50,Spin:90,RootY:.45,HeadY:-.2,Lean:.08,FootR:[.1,.045,.03],FootL:[-.12,.045,-.01],YawR:.3,YawL:0,HandL:[-.02,-.035,.1],HandR:[0,-.035,-.09]},f={...Ks,HeadY:-.8},u={...f,Free:[.315,.37,-.07],FreeW:1,PoleR:[1,-.3,-.6]},d={...f,HeadY:-.95,Free:[Ks.Bow[0]+.005,Ks.Bow[1]+.045,Ks.Bow[2]+.12],FreeW:1,PoleR:[1,-.2,-.6]},m=[s,o,c,l,r,r,a,a,h,f,u,d,s],x=0;for(;x<Ko.length-2&&n>Ko[x+1];)x++;let p=ve((n-Ko[x])/(Ko[x+1]-Ko[x]),0,1),g=p*p*(3-2*p);return i&&(i.spanPull=x<5?0:x===5?g:1,i.spanHooked=n>=1.6,i.spanBolt=n<2.22?0:n<2.44?1:2),x===5?vc(g,21-6*g,t,e):P1(m[x],m[x+1],g)}var om=n=>n.spanT<0?0:Lt(0,1,Iu(n.spanT,Nu-n.spanT)/.15);function L1(n,t,e){let i=n.spanW=om(n);if(i<=0)return[t,e];let s=n.outer,r=ve((s.R(.4,0)-.29)/.05,0,1.2),a=0;for(let b=.16;b<.31;b+=.03)for(let A=-.8;A<=.81;A+=.2){let M=s.R(b,A);Qs(M*hi(A)-.07)<.3&&(a=Ei(a,M*ui(A)+.03-sm-b*.25))}let o=rm(n.spanT,r,a,n),c=Rn(0,-n.aimTwist*Lt(0,1,n.aimBlend)),l=b=>vt(...b).applyQuaternion(c),h=o.Pitch*en,f=vt(0,-hi(h),ui(h)),u=vt(0,ui(h),hi(h)),d=ge().makeRotationFromQuaternion(c).multiply($n(u.clone().cross(f),u,f)).multiply(ge().makeRotationZ(o.Spin*en)).setPosition(l(o.Bow)),m=o.RootY,x=(b,A)=>n.q[b].slerp(A,i);n.hip.lerp(vt(0,-o.Drop,o.HipF).add(qt[ai]),i),x(ai,un()),x(Js,Rn(o.Lean)),x(xn,Rn(o.Chest)),x($s,Rn(o.Neck,o.HeadY*.4)),x(Dn,Rn(o.Head,o.HeadY*.6)),n.fk();let p=(b,A,M,v)=>{let S=qt[b+1].clone().sub(qt[b]),P=qt[b+2].clone().sub(qt[b+1]),R=S.length(),D=P.length(),N=qt[b].clone().sub(qt[ai]).applyMatrix4(n.g[ai]),I=A.sub(N),B=Ei(I.length(),.01),U=ve(B,Qs(R-D)+.01,(R+D)*.999),L=I.divideScalar(B),k=Lu(ve((R*R+U*U-D*D)/(2*R*U),-1,1)),K=vt(hi(M),.15,ui(M)),V=K.addScaledVector(L,-K.dot(L)).normalize(),Q=L.clone().multiplyScalar(ui(k)).addScaledVector(V,hi(k)),rt=L.multiplyScalar(U).addScaledVector(Q,-R).normalize(),ht=ci(S.normalize(),Q.normalize()),Tt=ci(P.normalize(),rt);x(b,ht),x(b+1,ht.clone().invert().multiply(Tt).normalize()),x(b+2,Tt.clone().invert().multiply(Rn(v,M)).normalize())};p(qr,l(o.FootL),o.YawL-m,0),p(Xr,l(o.FootR),o.YawR-m,o.PitchR),n.fk();let g=vt(...o.HandL).applyMatrix4(d),_=vt(...o.HandR).applyMatrix4(d).lerp(l(o.Free),o.FreeW),w=l([0,0,o.Sh]);return n.spanBow=n.root.clone().multiply(d),[Ru(0,t,js(n,0,g,l(o.PoleL),w),i),Ru(1,e,js(n,1,_,l(o.PoleR),w),i)]}var Rs=(n,t)=>n.m[t]??=Es(n.marks[t]),Ti=.68,Cu=(n,t)=>{let e=dn.clone().cross(t).normalize();return e.addScaledVector(n,-e.dot(n)).normalize(),$n(e,n.clone().cross(e),n)};function N1(n,t){let e=gc(n),i=Fe(Rs(n,"grip")).x*e.scale,s=Ei(0,t-.03),r=.32;for(let a=0;a<e.n;a++){let o=e.U(a),c=e.lo[a]+i;if(o<=0)continue;let l=Math.hypot(o,c);l>t-.03&&(r=Ei(r,Lu(s/l)-Math.atan2(c,o)))}return Iu(r,1.45)}var Pu=(n,t,e,i)=>n.place==="bow"?(s=>dn.clone().multiplyScalar(ui(s)).addScaledVector(t,hi(s)))(N1(n,i)):n.place==="pistol"?t.clone().multiplyScalar(.5).addScaledVector(dn,-.85).normalize():e.clone(),am=n=>{let t=Fe(Rs(n,n.place==="blow"?"mouth":"grip"));return n.place==="blow"&&(t.z+=tm),t};function lm(n,t,e,i,s,r){let a=Pu(n,t,s,r),o=am(n);if(n.place==="bow"){let l=t.clone().addScaledVector(a,-t.dot(a)).normalize();return $n(l,a.clone().cross(l),a,e.clone().addScaledVector(l,-o.x*Ti),Ti)}let c=Cu(a,n.place==="xbow"?t.clone().cross(dn).normalize():t);return c.setPosition(i.clone().sub(o.applyMatrix4(c)))}function cm(n,t,e,i,s){let r=i.clone().cross(dn).normalize(),a=()=>Lt(0,1,n.aimBlend);if(n.live=null,t.place==="bow"){let d=Rs(t,"nock"),m=Rs(t,"nock_drawn"),x=Fe(Rs(t,"grip")).x,p=Fe(d),g=Fe(m);n.aimKind=e.aiming?1:0,n.aimDraw=e.draw,n.bowSpan=[(x-p.x)*Ti,(x-g.x)*Ti],n.bowRest=[-Fe(Rs(t,"rest")).y*Ti,p.z*Ti];let _=a(),w=Pu(t,i,null,n.wrist(0).y).lerp(dn,_).normalize(),b=i.clone().addScaledVector(w,-i.dot(w)).normalize();n.held.copy($n(b,w.clone().cross(b),w,n.wrist(0).addScaledVector(b,-x*Ti),Ti)),e.aiming&&n.nocked&&(n.live={shape:{Bow:n.pull,BowString:n.pull},at:{ArrowOne0:Au(d,m,n.pull).multiply(ge().makeScale(1/Ti,1/Ti,1/Ti)).multiply(Rs(t,"arrow").clone().invert())}});return}if(t.place==="sling"){n.aimKind=e.aiming?3:0,n.aimDraw=e.draw,e.aiming&&(n.aimSpin+=s*(8+10*e.draw));let d=dn.clone().multiplyScalar(ui(1)).addScaledVector(r,hi(1)).normalize(),m=d.cross(i).normalize(),x=e.aiming?i.clone().multiplyScalar(ui(n.aimSpin)).addScaledVector(m,hi(n.aimSpin)).normalize():vt(0,-1,0),p=Qs(x.y)>.9?r:dn.clone().cross(x).normalize();n.held.copy($n(p,x.clone().cross(p),x,n.wrist(1),1.4));return}let o=t.place==="blow",c=e.load??-1,l=am(t);n.aimKind=e.aiming||c>=0&&!o?o?4:2:0,n.aimDraw=1,n.spanT=t.place==="xbow"&&c>=0?c*Nu:-1,t.place!=="pistol"&&(n.gunSpan=[t.bb[2]-l.z,t.bb[5]-l.z]);let h=a(),f=Cu(i,i);h<1&&(f=ge().makeRotationFromQuaternion(Kn(Cu(Pu(t,i,n.haft()),t.place==="xbow"?r:i)).slerp(Kn(f),h)));let u=f.clone().setPosition(n.wrist(1).sub(l.applyMatrix4(f)));n.spanT>=0&&n.spanW>0&&(u=Au(u,n.spanBow,n.spanW)),n.held.copy(u),D1(n,t,e)}function D1(n,t,e){let i=e.pull||0,s=e.load??-1;if(s<0&&i<=0){n.live=t.place==="xbow"&&e.loaded?{shape:{XbowProd:1,XbowString:1},show:{Bolt_haft:1,Bolt_head:1}}:t.place==="pistol"&&e.loaded?{turn:{Pistol_cock:-52}}:null;return}if(t.place==="xbow"){let r=s>=0,a=r?n.spanPull:e.loaded?1:0,o=r?n.spanBolt:e.loaded?2:0,c={Bolt_haft:o>0,Bolt_head:o>0},l=n.live={shape:{XbowProd:a,XbowString:a},turn:{XbowNut:(r?n.spanHooked:e.loaded)?0:75,XbowTrigger:13*i},show:c};if(o===1){let h=ge().setPosition(n.wrist(1).applyMatrix4(n.held.clone().invert()));l.at={Bolt_haft:h,Bolt_head:h}}return}if(t.place==="gun"){let r=-40*Lt(.25,1,i),a=s>=0?Lt(.02,.08,s)*(1-Lt(.88,.95,s)):Lt(0,.35,i),o=Fe(t.rest.Matchlock_cock),c=Fe(Rs(t,"cordtop")),l=c.clone().sub(o);n.live={turn:{Matchlock_trigger:8*Lt(0,.6,i),Matchlock_cock:r,Matchlock_match:r},spin:{Matchlock_pancover:80*a},slide:{Matchlock_cord:o.add(l.clone().applyMatrix4(li(r*en))).sub(c)}};return}t.place==="pistol"&&(n.live={turn:{Pistol_trigger:18*Lt(0,.6,i),Pistol_wheels:s>=0?270*Lt(.15,.8,s):270*(1-Lt(.4,1,i)),Pistol_cock:-52*(s>=0?Lt(.88,.98,s):e.loaded?1:Lt(0,1,i))},slide:{Pistol_pancover:vt(0,0,.018*(s>=0?1-Lt(.82,.88,s):Lt(.4,1,i)))}})}function Uu(n,t,e){let i=n;if(!i)return e;if(i.at?.[t])return i.at[t];let s=e.clone();return i.turn?.[t]&&s.multiply(li(i.turn[t]*en)),i.spin?.[t]&&s.multiply(Yr(i.spin[t]*en)),i.slide?.[t]&&s.setPosition(Fe(s).add(i.slide[t])),s}function yc(n,t){if(!n.load){let i=t%(1.75+n.draw);return{draw:i<.6?0:i<.95+n.draw?Iu(1,(i-.6)/n.draw):0,aiming:!0}}let e=t%(1+n.reload);return e<.6?{draw:1,aiming:!0,loaded:!0,pull:ve((e-.48)/.12,0,1)}:e<1?{draw:1,aiming:!0,pull:ve(1-(e-.6)/.25,0,1)}:{draw:1,aiming:!0,load:(e-1)/n.reload}}var Fu=n=>n.load?1+n.reload:1.75+n.draw;var{sin:Jr,cos:$r,max:Ze,min:Qn,abs:er,exp:U1,floor:na,atan2:F1}=Math,nn=Math.fround,jn=0,wc=1,Un=.4,Vu=n=>n===jn?.4:.8,Sc=.006,O1=.37,B1=.06,ta=.05,z1=.9,ea=.55,Ou=nn(.03),k1=.17,gm=.8,V1=.22,H1=.95,G1=.66,W1=1.35,q1=34*en,hm=56*en,X1=10*en,Y1=.63,xm=.05,Hu=.28,Bu=.008,Z1=n=>n.place==="xbow"||n.place==="gun"||n.place==="blow",bc=class{constructor(t){this.it=t,this.slot=t.hang.slot,this.sh=gc(t),this.span=t.heft,this.long=Z1(t),this.drop=0;let e=Mt(.8,.5,Lt(.3,.6,this.sh.end-this.sh.toU(this.sh.cross)));this.n=vt(-$r(e),0,Jr(e)),this.at=ge(),this.turn=ge(),this.droop=0,this.foot=null,this.placed=!1}};function um(n,t,e,i,s){let r=[];for(let a=nn(t);a<=e;a=nn(a+nn(.0125)))for(let o=nn(i);o<=s;o=nn(o+nn(.055))){let c=n.R(a,o);r.push([Jr(o)*c,a,$r(o)*c])}return r}function J1(n,t){let e=t.it.id+(n.shieldInHand?"\u4E3E":""),i=n.fits.get(e);if(i){t.off=i.off,t.back=i.back,t.foot=i.foot;return}if(t.slot===jn){let s=[...um(n.outer,.1,.74,-vn-.3,.5),...n.legPts()];t.off=[0,1,2,3].map(r=>$1(t,s,r*20*en))}else{let s=um(n.full,.1,.74,vn-1.8,vn+1.8),r=new Float32Array(40);for(let c of n.headPts()){let l=Math.trunc((c[1]-.6)/.025);l>=0&&l<40&&c[2]<.12&&(r[l]=Ze(r[l],Math.hypot(c[0],c[2])))}r.forEach((c,l)=>{if(c>0)for(let h=nn(vn-1.5);h<=vn+1.5;h=nn(h+nn(.08)))s.push([Jr(h)*(c+.01),.6125+l*.025,$r(h)*(c+.01)])});for(let c of n.backPts())s.push(c);let[a,o]=K1(t);t.foot=o,t.back=Q1(t,s,a)}n.fits.set(e,{off:t.off,back:t.back,foot:t.foot})}var vm=(n,t,e)=>{let i=n.clone().cross(t).normalize(),s=i.clone().multiplyScalar($r(e)).addScaledVector(n.clone().cross(i),Jr(e));return $n(n.clone().cross(s),n,s)},_m=n=>vt(0,O1,0).addScaledVector(n.n.clone().cross(dn).normalize(),-B1);function $1(n,t,e){let i=n.sh,s=vm(n.n,dn,e).elements,r=_m(n),a=i.toU(i.cross),o=0;for(let c of t){let l=c[0]-r.x,h=c[1]-r.y,f=c[2]-r.z,u=na((l*s[8]+h*s[9]+f*s[10]+a-i.u0)/Zs);if(u<0||u>=i.n)continue;let d=l*s[0]+h*s[1]+f*s[2];d<i.lo[u]-.01||d>i.hi[u]+.01||(o=Ze(o,l*s[4]+h*s[5]+f*s[6]+i.in[u]))}return o+Sc}function K1(n){let t=n.sh,e=t.end-t.top,i=Math.asin(Qn(1,W1/e)),s=Math.acos(ve(t.up?(H1-Ou)/e:(G1-Ou)/(e-(n.span[3]-n.span[0])),0,1)),r=nn(t.lean*en),a=r,o=Ze(Ou,n.drop+ta);r<=0&&(r=nn(ve(Qn(s,i),q1,hm)),a=Qn(r+X1,hm));for(let c=r;c<=a;c=nn(c+nn(.02)))if(fm(n,c,o))return[c,o];for(let c=Ze(Hu,o);o<c;o=nn(o+nn(.02)))if(fm(n,r,o))return[r,o];return[r,o]}function fm(n,t,e){let[i,,s,r]=Mm(n,t,e),a=n.sh,o=qt[uc].clone().sub(vt(ym(t),ea,0)),c=o.dot(s)+r,l=o.dot(i);for(let h=0;h<a.n;h++)if(Math.hypot(Ze(0,a.lo[h]-l,l-a.hi[h]),Ze(0,er(a.U(h)-c)-Zs*.5))<k1)return!1;return!0}var ym=n=>ve(V1-(gm-ea)*Math.tan(n),0,.1);function Mm(n,t,e){let i=n.sh,s=Jr(t),r=$r(t),a=Ze(z1,e+(i.end-i.top)*r);return i.up&&n.it.wield&&(a=Ze(a,Y1+(i.toU(i.gripZ+n.span[3]-xm)-i.top)*r)),[vt(-r,s,0),vt(0,0,-1),vt(-s,-r,0),i.top+(a-ea)/r]}function Q1(n,t,e){let i=n.sh,[s,r,a,o]=Mm(n,e,n.foot),c=ym(e),l=new Float32Array(i.n).fill(-9);for(let x of t){let p=x[0]-c,g=x[1]-ea,_=x[2],w=na((p*a.x+g*a.y+o-i.u0)/Zs);if(w<0||w>=i.n)continue;let b=p*s.x+g*s.y;b<i.lo[w]-.01||b>i.hi[w]+.01||(l[w]=Ze(l[w],-_+i.in[w]))}let h=9,f=0;for(let x=nn(-.4);x<=nn(.4);x=nn(x+nn(.02))){let p=-9;for(let g=0;g<i.n;g++)l[g]>-8&&(p=Ze(p,l[g]-x*(i.U(g)-o)));p+er(x)*.03<h&&(h=p+er(x)*.03,f=x)}h-=er(f)*.03;let u=a.clone().addScaledVector(r,f).normalize(),d=r.clone().addScaledVector(a,-f).normalize(),m=vt(c,ea,0).addScaledVector(r,h+Sc*2).sub(qt[xn]).addScaledVector(u,-o);return $n(s,d,u,m).multiply(i.m)}function Sm(n,t){if(!(!n.hung[0]&&!n.hung[1])){oM(n);for(let e of n.hung)e&&(!e.off&&!e.back&&J1(n,e),e.slot===jn?j1(n,e,t):tM(n,e))}}var dm=(n,t)=>{let e=ve(t/en/20,0,2.999),i=na(e);return Mt(n.off[i],n.off[i+1],e-i)};function j1(n,t,e){let i=t.sh,s=i.toU(i.cross),r=n.g[ai],a=t.n.clone().applyQuaternion(n.gq[ai]),o=i.lean*en,c=_m(t).sub(qt[ai]).applyMatrix4(r),l=c.y+a.y*dm(t,o),h=d=>{let m=Jr(d),x=$r(d),p=9;for(let g=0;g<i.n;g++)p=Qn(p,l-(i.U(g)-s)*m-Ze(i.hi[g]*x,i.lo[g]*x));return p},f=-.45,u=o;if(h(u)>=ta)f=u;else for(let d=0;d<9;d++){let m=(f+u)*.5;h(m)>=ta?f=m:u=m}t.droop=t.placed?Qn(ke(t.droop,o,e*3),f):f,t.placed=!0,t.turn=vm(a,dn,t.droop).setPosition(c.addScaledVector(a,dm(t,t.droop))),t.at=t.turn.clone().multiply(ge().makeTranslation(0,0,-s)).multiply(i.m)}function tM(n,t){t.at=n.g[xn].clone().multiply(t.back),t.turn=t.at.clone().multiply(t.sh.m.clone().invert());let e=tn(t.turn,2).normalize(),i=-e.y;if(i>.3){let s=vt(0,0,t.sh.end).applyMatrix4(t.turn).y-t.drop;if(s<ta){let r=e.multiplyScalar(-(ta-s)/i);for(let a of[t.at,t.turn])a.setPosition(Fe(a).add(r))}}}function Gu(n,t,e){let i=n.hung[jn];if(!i||n.hangW<=0)return vt();let s=i.sh,r=t.clone().applyMatrix4(i.turn.clone().invert());r.z+=s.toU(s.cross);let a=9,o=0;if(n.cloaked){for(let u=0;u<s.n;u++){let d=s.U(u)-r.z,m=Ze(0,s.lo[u]-r.x,r.x-s.hi[u]),x=m*m+d*d;x<a&&(a=x,o=s.out[u])}let h=o+e-r.y,f=n.hangW*(1-Lt(0,e,Math.sqrt(a)));return h<=0||f<=0?vt():tn(i.turn,1).multiplyScalar(h*f)}for(let h=0;h<s.n;h++){let f=s.lo[h]+er(s.U(h)-r.z);f<a&&(a=f,o=r.y>0?s.out[h]:s.in[h])}let c=r.x-a+e,l=n.hangW*(1-Lt(o+e*.4,o+e,er(r.y)));return c<=0||l<=0?vt():tn(i.turn,0).multiplyScalar(-c*l)}var Cs=(n,t=.15,e=.85,i=0,s=1)=>({via:n.map(([r,a])=>[vt(...r),vt(...a)]),a:t,b:e,lift:i,pass:s}),pm=[[.34,.66,.26],[.3,.9,.3]],eM={sword:Cs([[[.06,.56,.4],[-.9,-.25,-.15]],[[.24,.58,.34],[-.55,0,.85]]]),swordUp:Cs([[[.06,.56,.4],[-.9,-.25,-.15]],[[.24,.58,.34],[-.55,0,.85]],pm]),pistol:Cs([[[-.02,.6,.4],[-.35,-.8,.2]],[[.2,.58,.38],[-.2,-.5,.85]]]),axe:Cs([[[.02,.7,.42],[.25,.95,-.2]],[[.24,.56,.36],[.35,.6,.7]]],.3,.75,1.1),axeUp:Cs([[[.02,.7,.42],[.25,.95,-.2]],pm],.3,.75,1.1),blade:Cs([[[.4,.9,-.1],[-.25,-.72,-.65]],[[.42,.84,.12],[.05,.05,-1]]]),bow:Cs([[[.6,.84,-.14],[-.1,.95,0]],[[.64,.74,.14],[.1,.95,-.1]],[[.08,.6,.3],[.83,.5,.2]]],.2,.9,0,.6),pole:Cs([[[.42,.86,-.16],[-.2,.97,0]],[[.48,.74,.03],[-.05,.98,-.15]]],0,.65,.25)},nM=(n,t)=>eM[t.slot===jn?t.sh.up?n.shLong?"axeUp":"axe":t.sh.side?"pistol":n.shLong?"swordUp":"sword":t.sh.up?t.it.place==="bow"?"bow":"pole":"blade"];function iM(n){let t=n.sh,e=t.gripZ;if(n.slot===jn)t.up&&(e=t.cross+.09);else{let i=t.toZ(t.top+.06),s=t.toZ(t.end-.1),r=tn(n.at,2).y;e=ve((gm-Fe(n.at).y)/(r<0?Qn(r,-.2):Ze(r,.2)),Qn(i,s),Ze(i,s)),n.it.wield&&(e=Qn(e,n.span[3]+t.gripZ-xm))}return bm(n,e)}var bm=(n,t)=>{let e=n.sh;return vt(n.it.place==="bow"?-e.lo[ve(na((e.toU(t)-e.u0)/Zs),0,e.n-1)]/e.scale:0,0,t)},sM=n=>vt(n.place==="bow"?n.marks.grip[9]:0,0,n.hang.gripZ),ku=(n,t)=>ss(t,n.armAt[t]);function Wu(n){let t=ge().makeRotationFromQuaternion(n.armAt[1].qf).multiply(li(-75*en+n.wrist0)).multiply(n.poleTurn());return t.setPosition(ku(n,1).addScaledVector(tn(t,1),n.slide))}function rM(n,t){let e=Wu(n),i=tn(e,1),s=t.it;if(s.place){let r=ku(n,0);return lm(s,$o,r,ku(n,1),i,r.y)}return $n(tn(e,0),tn(e,2).negate(),i,Fe(e).addScaledVector(i,-s.hang.gripZ)).multiply(pc(s.roll))}function oM(n){let t=n.drawSlot>=0&&n.hung[n.drawSlot];if(!t)return;let e=n.drawU,i=e<Un?Lt(0,1,e/Un):1-Lt(0,1,(e-Un)/(1-Un)*1.2);if(i<=.001)return;let s=t.slot===jn,r=s?.3*i:0,a=(s?-.9:.12)*i-r,o=s?.1*i:0,c=s?.12*i:0,l=(h,f,u,d)=>n.q[h].premultiply(Rn(f,u,d));s&&(l(ai,0,r,0),l(qr,0,-r,0),l(Xr,0,-r,0)),l(Js,o*.4,a*.4,c*.5),l(xn,o*.6,a*.6,c*.5),l($s,-o*.5,-(a+r)*.5,-c*.5),l(Dn,-o*.5,-(a+r)*.35,-c*.5),n.fk()}var jo=(n,t)=>qt[t?En:fn].clone().sub(qt[xn]).applyMatrix4(n.g[xn]),wm=.06,aM=12;function Mc(n,t,e,i,s,r){if(r<=0)return e;let a=tr(t),o=a.length();i=i.clone(),i.add(n.outward(i,.03).multiplyScalar(r));let c=jo(n,t),l=i.clone().sub(c),h=l.length();h>o*2&&c.addScaledVector(l,Qn(h-o*2,wm)/h),c=e.sh.clone().lerp(c,r);let f=c.clone().add(i);f.y=0;let[u]=n.elbowBy(c,i,s.clone().addScaledVector(f.normalize(),2),t?1:-1,n.sleeve[t],o,o),d=mc(e.el.clone().sub(ss(t,e)),u.sub(i),Lt(0,.4,r)).add(i),m=(g,_)=>(g=g.clone().normalize(),ci(a.clone().applyQuaternion(g).normalize(),_.clone().normalize()).multiply(g).normalize()),x=m(e.qa,d.clone().sub(c)).multiply(m(e.qa,e.el.clone().sub(e.sh)).invert()).multiply(e.qf),p=i.clone().sub(d);return{sh:c,el:d,qa:e.qa,qf:m(x,p),f:Ze(p.length(),.02)/o}}function lM(n,t,e){let i=(h,f)=>(na(F1(h,f)/fc*24)%24+24)%24,s=n.headTab??=(()=>{let h=new Float32Array(864);for(let f of n.headPts()){let u=Math.trunc((f[1]-.6)/.025);if(u>=0&&u<36){let d=u*24+i(f[0],f[2]);h[d]=Ze(h[d],Math.hypot(f[0],f[2]))}}return h})(),r=n.g[Dn],a=t.clone().applyMatrix4(r.clone().invert()).add(qt[Dn]),o=Math.trunc((a.y-.6)/.025);if(o<0||o>=36)return vt();let c=s[o*24+i(a.x,a.z)],l=Math.hypot(a.x,a.z);return c<=0||l>=c+e?vt():vt(a.x,0,a.z).multiplyScalar((c+e-l)/Ze(l,.01)).applyQuaternion(n.gq[Dn])}function cM(n,t,e,i,s,r){if(s<=0)return n.asideQ=un(),n.asideP=vt(),e;let a=t.sh,o=a.m.clone().invert(),c=U1(-aM*r),l=a.toU(i.z),h=Ze(.1,l-a.top,a.end-l),f=i.clone().applyMatrix4(e),u=(x,p)=>Fe(p).sub(f).applyQuaternion(x).add(f),d=un().slerp(n.asideQ,c),m=ge().makeRotationFromQuaternion(d).multiply(e.clone().setPosition(0,0,0)).setPosition(u(d,e).addScaledVector(n.asideP,c));for(let x=0;x<10;x++){let p=m.clone().multiply(o),g=.001,_=null,w=null;for(let P=0;P<a.n;P+=P+2<a.n?2:1)for(let R=0;R<6;R++){let D=vt(R<2?a.lo[P]:R<4?a.hi[P]:(a.lo[P]+a.hi[P])*.5,R%2?a.out[P]:-a.in[P],a.U(P)).applyMatrix4(p),N=D.y>.7?lM(n,D,Sc):n.outward(D,Sc,t.slot===jn?n.outer:n.full),I=N.length();I>g&&(g=I,_=N,w=D)}if(!_)break;let b=i.clone().applyMatrix4(m),A=w.clone().sub(b),M=A.clone().cross(_).multiplyScalar(.5/Ze(A.lengthSq(),.0025)),v=M.length(),S=Qn(v,1.5*g/h);if(S>1e-5){let P=un().setFromAxisAngle(M.divideScalar(v),S),R=Fe(m).sub(b).applyQuaternion(P).add(b);m=ge().makeRotationFromQuaternion(P).multiply(m.setPosition(0,0,0)).setPosition(R),_.sub(A.clone().applyQuaternion(P).sub(A))}m.setPosition(Fe(m).add(_))}return n.asideQ=Kn(m).multiply(Kn(e).invert()).normalize(),n.asideP=i.clone().applyMatrix4(m).sub(f),s>=1?m:ge().compose(Fe(e).lerp(Fe(m),s),Kn(e).slerp(Kn(m),s),vt(a.scale,a.scale,a.scale))}function Am(n,t){let e=n.drawSlot>=0?n.hung[n.drawSlot]:null,i=n.drawU;if(n.drawn&&n.drawn!==e&&(n.drawn=null),n.hangW=ke(n.hangW,e&&e.slot===jn&&i>Un*.8?0:1,t*7),!e){n.armShown=n.armAt[1];return}n.drawn||(n.drawn=e,n.moveFrom=n.armShown??n.armAt[1]),n.torso();let s=e.slot===jn,r=e.it.place==="bow",a=iM(e),o=e.at,c=jo(n,1),l=(...tt)=>mt=>{let Zt=tt.map(Pt=>Pt.clone());for(;Zt.length>1;)Zt=Zt.slice(1).map((Pt,te)=>Zt[te].clone().lerp(Pt,mt));return Zt[0]},h=tt=>s?vt(.7,-.5,.35):vt(.8,Mt(.4,-.6,tt),.45),f=tt=>{tt>.001&&!n.cloaked&&n.setArm(0,Mc(n,0,n.armAt[0],ss(0,n.armAt[0]).lerp(jo(n,0).add(vt(-.16,-.15,-.13)),tt),vt(-.3,-.4,-1),tt))};if(i<=Un){let tt=Lt(0,1,i/Un),mt=n.stowing?n.armAt[1]:n.moveFrom;n.setArm(1,Mc(n,1,mt,l(ss(1,mt),s?vt(.2,.5,.46):c.add(vt(.3,.12,.06)),a.clone().applyMatrix4(o))(tt),h(0),tt)),s&&f(Lt(.5,1,tt));return}let u=nM(n,e),d=ve((i-Un)/(1-Un),0,1),m=Lt(0,1,d/u.pass),x=u.pass<1?Lt(0,1,(d-u.pass)/(1-u.pass)):0,p=rM(n,e),g=sM(e.it),_=e.sh.scale,w=r?bm(e,g.z+.12/_):g,b=Kn(o),A=Kn(p),M=a.clone().applyMatrix4(o),v=(tt,mt)=>ci($o.clone().applyQuaternion(tt).normalize(),mt.clone().normalize()).multiply(tt).normalize(),S=tt=>{let mt=vt(tt?.3:-.3,.5,.3);return mt.add(n.outward(mt,.1))},P=tt=>tr(tt).length()*2.2+wm,R=(tt,mt,Zt)=>{let Pt=tt.clone().sub(mt);return Pt.length()>Zt?Pt.setLength(Zt).add(mt):tt.clone()},D=(tt,mt)=>R(mt,jo(n,tt),P(tt)),N=(tt,mt,Zt,Pt,te)=>{let ce=jo(n,tt),Xt=P(tt);return R(mt,ce,Mt(Mt(Ze(Xt,Zt.distanceTo(ce)),Xt,Lt(0,.3,te)),Ze(Xt,Pt.distanceTo(ce)),Lt(.7,1,te)))},I=[M],B=[b.clone()],U=null;if(u.lift>0&&(I.push(M.clone().addScaledVector(tn(e.turn,2).normalize(),-u.lift*(e.sh.end-e.sh.toU(a.z)))),B.push(b.clone())),u.via.forEach(([tt,mt],Zt)=>{I.push(tt.clone().add(n.outward(tt,.1))),B.push(v(r||Zt<u.via.length-1?b:A,mt))}),r){let tt=B.at(-1),mt=g.clone().sub(w).multiplyScalar(_).applyQuaternion(tt);U=D(0,D(1,I.at(-1)).add(mt)),I[I.length-1]=U.clone().sub(mt),x>0&&(I=[U.clone(),S(0),g.clone().applyMatrix4(p)],B=[tt,tt.clone().slerp(A,.5),A.clone()])}else I.push(g.clone().applyMatrix4(p)),B.push(A.clone());let L=I[0],k=I.at(-1),K=x>0?x:m;for(let tt=I.length-1;tt>0;tt--)for(let mt=0;mt<tt;mt++)I[mt]=I[mt].clone().lerp(I[mt+1],K),B[mt]=B[mt].clone().slerp(B[mt+1],K).normalize();let V=a.clone().lerp(w,Lt(u.a,u.b,m)),Q=x>0?g:V,rt=ge().compose(vt(),B[0],vt(_,_,_)),ht=cM(n,e,rt.clone().setPosition(N(x>0?0:1,I[0],L,k,K).sub(Q.clone().applyMatrix4(rt))),Q,Lt(0,.15,m)*(1-Lt(.92,1,r?x:m)),t);e.at=ht;let Tt=r?Lt(0,.85,x):Lt(.7,1,m),Z=ss(1,n.armAt[1]),at=ss(0,n.armAt[0]),ut=V.applyMatrix4(ht),Dt=g.clone().applyMatrix4(ht);if(n.setArm(1,Mc(n,1,n.armAt[1],(r?l(ut,S(1),Z):l(ut,Z))(Tt),h(m),1-Tt)),r){let tt=Lt(.3,1,m),mt=Lt(.8,1,x),Zt=x>0?Dt.lerp(at,mt):l(at,S(0),U.clone().lerp(Dt,Lt(.6,1,m)))(tt);n.setArm(0,Mc(n,0,n.armAt[0],Zt,vt(-.6,-.8,-.2),tt*(1-mt)))}s&&f(1-Lt(.55,1,m))}function Tm(n){let t=n.hung[jn],e=t?.placed?n.drawn===t?1-Lt(Un,Un+.25,n.drawU):1:0;if(e<=0)return null;let i=t.sh,s=i.toU(i.cross),r=h=>vt(0,0,h-s).applyMatrix4(t.turn).toArray(),a=n.g[fn+1],o=qt[fn+1].clone().sub(qt[fn]),c=o.setLength(o.length()+.02).applyMatrix4(a),l=n.sleeve[0];return{a:[...r(i.top),i.upper],b:[...r(i.end),i.lower],o:[...tn(t.turn,1).normalize().toArray(),i.thick+Bu],w:[i.wide[0]-i.top,...i.wide.slice(1)],e:[...Fe(a).toArray(),l*1.25+Bu],f:[...c.toArray(),l+Bu],k:e}}function Em(n,t){let e=t?En:fn,i=qt[e+1].clone().sub(qt[e]),s=ci(i.clone().normalize(),i.clone().applyQuaternion(n.q[e+1]).add(i).applyQuaternion(n.q[e]).normalize());return un().slerp(s,n.cloaked?1-Lt(.7,1.3,2*Math.acos(Qn(1,er(s.w)))):0)}var hM=9.8,uM=2.2,mm=.065,zu=5,fM=45,Zr=class{constructor(t){if(this.lash=t[0].name.endsWith("_lash"),this.fresh=!0,this.pin=Fe(t[0].at),this.lash)this.len=Array(zu).fill(t[0].end/zu);else{let e=[];this.bits=t.map(s=>{let r=Fe(s.at);return(!e.length||e.at(-1).distanceTo(r)>.004)&&e.push(r),{name:s.name,seg:e.length-1,rest:s.at.clone().setPosition(0,0,0)}});let i=Ze(...t.filter(s=>Fe(s.at).distanceTo(e.at(-1))<.004).map(s=>s.end))*.62;this.len=e.map((s,r)=>r+1<e.length?s.distanceTo(e[r+1]):i)}this.drop=this.len.reduce((e,i)=>e+i,0)+(this.lash?0:this.len.at(-1)*.38/.62),this.p=Array.from({length:this.len.length+1},()=>vt()),this.was=this.p.map(()=>vt()),this.seg=this.len.map(()=>un())}step(t,e){let i=Kn(e),s=$o.clone().applyQuaternion(i),r=vt(1,0,0).applyQuaternion(i),a=this.pin.clone().applyMatrix4(e),o=this.p,c=this.was,l=this.len,h=x=>{o[0].copy(x);for(let A=0;A<l.length;A++){let M=o[A+1].clone().sub(o[A]),v=M.length();v<1e-6&&(M.set(0,-1,0),v=1),M.multiplyScalar(1-l[A]/v),A===0?o[1].sub(M):(o[A].addScaledVector(M,.35),o[A+1].addScaledVector(M,-.65))}if(this.lash)return;let p=o.at(-1),g=p.clone().sub(x),_=g.dot(s);if(_>0)return;let w=g.addScaledVector(s,-_),b=w.length();b<mm&&p.addScaledVector(b>1e-4?w.divideScalar(b):r,mm-b)};if(this.fresh||a.distanceTo(o[0])>1.2){o[0].copy(a),l.forEach((x,p)=>o[p+1].copy(o[p]).addScaledVector(dn,-x)),o.forEach((x,p)=>c[p].copy(x)),this.fresh=!1;for(let x of this.seg)x.copy(i);for(let x=0;x<8;x++)h(a)}let f=Qn(t,.1),u=o[0].clone(),d=f;for(;f>1e-5;){let x=Qn(f,.011111111111111112);f-=x;let p=Math.exp(-uM*x);for(let _=1;_<o.length;_++){let w=o[_].clone().sub(c[_]).multiplyScalar(p);c[_].copy(o[_]),o[_].add(w),o[_].y-=hM*x*x}this.lash&&o[1].addScaledVector(o[0].clone().addScaledVector(s,l[0]).sub(o[1]),fM*x*x);let g=u.clone().lerp(a,1-f/d);for(let _=0;_<10;_++)h(g)}let m=this.seg[0];for(let x=0;x<this.seg.length;x++){let p=$o.clone().applyQuaternion(m),g=o[x+1].clone().sub(o[x]).normalize();m=p.dot(g)>.99999?m.clone():ci(p,g).multiply(m).normalize(),this.seg[x]=m}this.hb=i}places(){let t={};if(this.lash)return this.p.map((e,i)=>ge().makeRotationFromQuaternion(i===0?this.hb:i===zu?this.seg.at(-1):this.seg[i-1].clone().slerp(this.seg[i],.5)).setPosition(e));for(let e of this.bits)t[e.name]=ge().makeRotationFromQuaternion(this.seg[e.seg]).multiply(e.rest).setPosition(this.p[e.seg]);return t}};var dM=qt.map((n,t)=>dc[t]<0?n.clone():n.clone().sub(qt[dc[t]])),{sin:Ri,cos:Ps,max:be,min:rs,abs:nr,sqrt:Qr,asin:Ac,sign:pM,exp:qu}=Math,Rm=n=>(n=(n+vn)%fc,n<0?n+vn:n-vn),Cm=li(113*en),mM=-.45,gM=.45,xM=-.1,vM=-1.9,_M=.25,yM=.62,Cc=.02,Xu=.052,Pm=.3,Um=.1,Fm=.22,Yu=.25,Im=.46,Lm=.17,MM=1.16,SM=.24,bM=.52,wM=.14,AM=.1,TM=.14,EM=.05,RM=.47,CM=.08,PM=.7,IM=1.3,LM=.61,NM=.98,DM=.182,UM=.03;function FM(n,t,e){let i=rs(SM,-t);if(!n)return[i,Lt(.5,1,e)];let s=n[1]-n[0],r=n[2]-n[0],a=n[3]-n[0],o=0,c=i;for(let l=0;l<3;l++){let h=Mt(LM,NM,o),f=wM/Ps(h);c=be(i,rs(r-f-AM,bM,(RM-CM)/Ri(h),(s-f)*.5,a>s*.5?a-f-TM:a-EM)),o=Lt(PM,IM,s-c-f)}return[c,o]}var Tc=n=>n===1?1.65:n===2?1:n===3?1.05:0,Nm=(n,t)=>n===2?Mt(2.26,2.88,t):Mt(2.15,1.98,t),Dm=(n,t)=>n===t||n&&t&&n[0]===t[0]&&n[1]===t[1],Ec=[-.5,1.1,-.4,-.7],Rc=[],jr=class{constructor({seed:t=0,nerve:e=0,elder:i=!1,...s}={}){Object.assign(this,{seed:t,nerve:e,elder:i}),this.shield=ge(),this.q=qt.map(()=>un()),this.hip=qt[0].clone(),this.g=qt.map(r=>ge().makeTranslation(r.x,r.y,r.z)),this.gq=qt.map(()=>un()),this.gp=qt.map(r=>r.clone()),this.root=ge(),this.hand=ge(),this.handL=ge(),this.held=ge(),this.item=null,this.hung=[null,null],this.armAt=[fn,En].map(r=>({sh:qt[r].clone(),el:qt[r+1].clone(),qa:un(),qf:un()})),Object.assign(this,{time:0,yaw:0,yawTarget:0,roll:0,moving:0,lean:0,run:0,surge:0,lastSpeed:0,look:0,phase:0,windHeld:0,ready:0,tk:0,shK:0,shUp:0,shLong:!1,clearW:0,slide:0,slideShown:0,span:[0,0],spanDirty:!0,spanSeen:null,keepSh:0,heldSpan:null,gunSpan:null,holdGrip:0,holdHug:0,holdLug:0,hugC:null,hugHalf:0,shieldBlend:0,edgeTurn:0,wrist0:0,shieldUp:!1,shieldInHand:!1,fl:[0,0],flv:[0,0],lookYaw:null,ext:null,aimKind:0,aimOn:0,aimBlend:0,aimDraw:0,aimSpin:0,aimTwist:0,drawWas:0,loose:9,pull:0,push:0,nocked:!1,bowOut:0,strPhase:-1,bowSpan:[.11,.585],bowRest:[.03,.035],gunFwd:0,spanT:-1,spanW:0,eye:null,live:null,drawSlot:-1,drawU:0,stowing:!1,drawn:null,asideQ:un(),asideP:vt(),armShown:null,hangW:1,beside:0,tailShy:0,dangles:new Map}),this.stretch=[1,1],this.dress(s),this.fk(),this.hands()}dress({outer:t=null,full:e=null,sleeve:i=[Xu,Xu],cloaked:s=!1,armoured:r=!1,guard:a=null,headPts:o=()=>Rc,legPts:c=()=>Rc,shieldPts:l=Rc}={}){this.gown={outer:t,full:e,sleeve:i,cloaked:s,armoured:r,guard:a,headPts:o,legPts:c,shieldPts:l},Object.assign(this,this.gown,{full:e??t,fits:new Map,cheekPts:null,headTab:null}),this.refit()}refit(){for(let t of this.hung)t&&(t.off=t.back=t.foot=null)}backPts(){return this.shieldInHand?Rc:this.shieldPts}take(t){if(t===this.item)return;let e=this.item;this.item=t,this.spanDirty=!0,this.heldSpan=null,(!t||!t.place)&&(this.gunSpan=null,this.live=null,e?.place&&(this.aimKind=0,this.spanT=-1)),t&&(t.m??={},t.parts&&(t.rest??=Object.fromEntries(t.parts.map(i=>[i.name,Es(i.at)])))),t?.wield&&(this.inGrip=li(-vn/2).multiply(pc(t.roll||0)).setPosition(0,t.grip,0)),this.chains()}hang(t,e){let i=this.hung[t];(i?.it??null)!==e&&(i&&this.drawn===i&&(!this.stowing&&this.drawU>.9&&(this.keepSh=3),this.drawn=null),e&&(e.m??={}),this.hung[t]=e?new bc(e):null,this.chains(),e&&!e.hang.up&&(this.hung[t].drop=this.dangles.get(e)?.drop??0))}chains(){let t=[this.item,...this.hung.map(e=>e?.it)].filter(e=>e?.parts?.some(i=>i.end));for(let e of this.dangles.keys())t.includes(e)||this.dangles.delete(e);for(let e of t)this.dangles.has(e)||this.dangles.set(e,new Zr(e.parts.filter(i=>i.end).map(i=>({name:i.name,at:Es(i.at),end:i.end}))))}get mv(){let t=this.drawSlot>=0&&this.hung[this.drawSlot];return t&&(!this.stowing||this.drawU>.4)?t:null}spanNow(){let t=this.mv;return t?t.long||!t.it.wield?null:t.span:this.heldSpan}gunNow(){let t=this.mv;return t?t.long?t.span.slice(0,2):null:this.gunSpan}wieldNow(){let t=this.mv;return t?this.gunNow()?1:t.it.wield||0:this.item?.hold==="Fist"||this.gunSpan?1:this.item?.wield||0}rot(t,e,i=0,s=0){Rn(e,i,s,this.q[t])}fk(){for(let t=0;t<qt.length;t++){let e=dc[t];e<0?(this.gq[t].copy(this.q[t]),this.gp[t].copy(this.hip)):(this.gq[t].copy(this.gq[e]).multiply(this.q[t]),this.gp[t].copy(dM[t]).applyQuaternion(this.gq[e]).add(this.gp[e])),this.g[t].makeRotationFromQuaternion(this.gq[t]).setPosition(this.gp[t])}}hands(){for(let[t,e]of[[1,this.hand],[0,this.handL]]){let i=t?Ts:Wr;e.copy(this.root).multiply(ge().makeRotationFromQuaternion(Kn(this.g[i])).setPosition(qt[i].clone().sub(qt[i-1]).applyMatrix4(this.g[i]))).multiply(li(-75*en+(t?this.wrist0:0)))}}wrist(t){return Fe(t?this.hand:this.handL)}poleTurn(){return Cm.clone().multiply(Yr(vn*this.edgeTurn))}gripAt(t){let e=this.poleTurn();return this.hand.clone().multiply(e.setPosition(tn(Cm,1).multiplyScalar(t)))}haft(){return tn(this.gripAt(0),1).normalize()}clearGround(t,e,i){let s=this.item,r=this.keepSh>0;if(r&&this.keepSh--,this.spanDirty){this.spanDirty=!1;let R=0,D=0;if(s?.wield){let N=vt(),I=s.bare||s.bb;for(let B=0;B<8;B++)N.set(I[B&1?3:0],I[B&2?4:1],I[B&4?5:2]).applyMatrix4(this.inGrip),R=rs(R,N.y),D=be(D,N.y)}this.span=[R,D],r||(this.shLong=!1)}let[a,o]=this.span,c=s?.wield?s.heft:null,l=this.spanNow(),h=this.gunNow();o-a<.05&&l&&([a,o]=l,c=l),h&&([a,o]=h,c=null);let f=h??l;Dm(this.spanSeen,f)||(this.spanSeen=f,r||(this.shLong=!1)),h&&this.shK<.01&&(this.shLong=!0);let[u,d]=FM(c,a,o);this.shUp=d;let m=R=>{this.slideShown=this.slide*R};if(e<=.001||o-a<.05){this.clearW=ke(this.clearW,0,t*6);let R=i>.5?-a-u:0;return this.slide!==R&&(this.slide=ke(this.slide,R,t*2),m(1)),-this.clearW*e}let x=this.mv,p=x?this.root.clone().multiply(Wu(this)):this.gripAt(this.slideShown),g=tn(p,1),_=p.elements[13]-.03,w=ve(g.y,-1,1),b=this.wieldNow();x?.slot===wc?this.shLong=!0:x&&!this.stowing&&this.drawU<Un?this.shLong=!1:this.shK<.01&&(b===1||b===2)&&(this.shLong=s?.hold!=="Fist"&&(!!c?.[4]||o>(_+.03-g.y*this.slide)*1.1));let A=o>.001?-_/o:-1,M=-a>.001?_/-a:1;A>M&&(A=M=(A+M)*.5);let v=Ac(ve(ve(w,A,M),-1,1))-Ac(w),S=Ac(w)-Ac(ve(A,-1,1));if(g.y>.6&&w>M&&-a<o*.8)return this.slide=ke(this.slide,ve(this.slide+(-a*w-(_+.03))/be(.3,w),0,.6),t*2),m(e),this.clearW=ke(this.clearW,0,t*6),-this.clearW*e;this.slide!==0&&g.y<=.6&&(this.slide=ke(this.slide,0,t*2),m(e));let P=v!==0?v*.5:-pM(this.clearW)*rs(nr(this.clearW),rs(t*2,be(0,this.clearW>0?S*.5:0)));return this.clearW=ve(this.clearW+P,-2.2,2.2),-this.clearW*e}flinch(t,e,i=1){let s=Math.hypot(t,e)||1;this.flv[0]+=t/s*14*i,this.flv[1]+=e/s*14*i}step(t,{speed:e=0,wind:i=0,punch:s=0,act:r=null}={}){let a=this.item,o=this;o.time+=t;let c=1-qu(-t*10),l=Rm(o.yawTarget-o.yaw),h=l*(1-qu(-t*16));o.yaw+=h,o.roll=Mt(o.roll,ve(-h/be(t,.001)*.03,-.3,.3)*ve(e/3,0,1),c),o.moving=Mt(o.moving,ve(e/2,0,1),c),o.lean=Mt(o.lean,ve(e/5,0,1),c),o.run=Mt(o.run,ve((e-2.4)/2.4,0,1),c),o.surge=Mt(o.surge,ve((e-o.lastSpeed)/be(t,.001)*.012,-.22,.22),c*.6),o.lastSpeed=e,o.look=Mt(o.look,o.lookYaw!==null?ve(Rm(o.lookYaw-o.yaw),-1.25,1.25):ve(l,-1,1),1-qu(-t*12));for(let J of[0,1])o.flv[J]+=(-o.fl[J]*90-o.flv[J]*11)*t,o.fl[J]+=o.flv[J]*t;let f=o.moving,u=o.run,d=o.nerve,m=(1+d*.25)*(o.elder?.7:1);o.phase+=rs(e,6.5)*t*2.6/be(.6,m)/(1+u*.05);let x=Ri(o.phase),p=Ps(o.phase),g=Ri(o.time*1.6+o.seed),_=.12-d*.14+(o.elder?.22:0)+o.lean*.3+g*.015+o.surge,w=ve(o.fl[1],-1,1)*.55,b=-ve(o.fl[0],-1,1)*.55,A=(nr(x)*(.035+u*.03)-u*.012)*f,M=be(0,-d)*.02,v=x*.022*f,S=o.aimKind===0?o.wieldNow():0,P=ve(s,0,1);i>.001?o.windHeld=be(o.windHeld,i):P<=.001&&(o.windHeld=0),o.ready=ke(o.ready,0,t*4);let R=!!o.gunNow()&&(o.aimKind===2||o.aimKind===4),D=(S===1||S===2||R)&&o.shLong;o.shK=D&&o.mv?.slot===jn?ve((o.drawU-Un)/(1-Un),0,1):ke(o.shK,D?1:0,t*3);let N=Lt(0,1,o.shK),I=o.spanNow(),B=o.span[1]-o.span[0]>=.05?o.span[1]-o.span[0]:I?I[1]-I[0]:1,U=Mt(_M,yM,o.shUp),L=S===2?Mt(Mt(B<gM?Tc(1):mM,U,N),Tc(2),o.ready):S===1||R?Mt(Tc(1),U,N):Tc(S),k=0,K=1,V=0,Q=L;o.tk=ke(o.tk,S===2?1:0,t*7);let rt=S===1||S===2?Lt(0,1,o.tk):0;S&&(k=Lt(0,.3,P)*(1-Lt(.85,1,P)),P>.85&&(k=be(k,o.windHeld)),i>.001?(k=be(k,Lt(0,1,i)),K=1):K=P>0?Lt(Mt(.5,.55,rt),Mt(.88,.85,rt),P):1,V=Mt(Mt(-.55,.65,K),Mt(-.3,.45,K),rt),Q=Mt(L,Mt(Nm(1,K),Nm(2,K),rt),k)),o.edgeTurn=N*(1-Lt(0,.35,k)),Q+=o.clearGround(t,S?(1-k)*(1-N):0,N*(1-k))-N*(1-k)*(_-.12)*1.3,o.wrist0=Q;let ht=P>0?1-P:1,Tt=P>0?Lt(0,Pm,ht)*(1-Lt(.45,1,ht)):0,Z=be(i,P>0?o.windHeld*(1-Lt(0,Pm,ht)):0),at=S?0:Tt;o.hip.set(v,.26+A-M,.1*(1-K)*k*rt);let ut=x*(.75-u*.2)*f*m,Dt=.75-u*.42,tt=.15+M*6+be(0,p)*Dt*f,mt=.15+M*6+be(0,-p)*Dt*f,Zt=o.look;o.rot(ai,_*.3+w*.3,x*(.07+u*.05)*f,o.roll+b*.3-x*.04*f),o.rot(Js,_*.5+w*.5,-x*.06*f+Zt*.12+V*.4*k,b*.4+x*.03*f),o.rot(xn,_*.5+w*.6-at*.15,-x*(.12+u*.08)*f-at*.5+Zt*.13+V*.8*k,b*.4),o.rot($s,-_*.5+w*.7-d*.08,at*.25-V*k+Zt*.3,b*.5),o.rot(Dn,-_*.4+w*.5+be(0,-d)*.25+g*.02+Ps(o.phase*2)*.035*f,Ri(o.time*.7+o.seed)*.12*(1-f)*(o.lookYaw!==null?.35:1)+Zt*.45,0),o.rot(qr,-_*.3-ut-tt*.5,0,-.04),o.rot(Yp,tt),o.rot(Zp,-tt*.5+be(0,-ut)*.5),o.rot(Xr,-_*.3+ut-mt*.5,0,.04),o.rot(Jp,mt),o.rot($p,-mt*.5+be(0,ut)*.5);let Pt=Um+(o.armoured?Fm:0)+be(0,d)*.25+nr(b)*.8+nr(w)*.5,te=-_*.9,ce=o.cloaked?.25:1,Xt=ut*(.8+u*.3)*ce,Ne=Yu+u*.7*ce,ye=te+Xt,Te=te-Xt,ie=-Ne-be(0,-ut)*.5*ce,Ie=-Ne-be(0,ut)*.5*ce;o.beside=ke(o.beside,o.hung[0]&&o.drawSlot!==0?1:0,t*5),o.beside>0&&(ye-=Xt*.7*o.beside,ie=Mt(ie,-Yu,.7*o.beside));let Ce=S?0:Z;Te=Mt(Te,-1.7+_,at)+Ce*.3,Ie=Mt(Ie,-.1,at)-Ce*1.2;let we=Pt,$=-Pt,Ut=0;if(S){let J=Te*.6,Nt=-.35;S===3&&(J=Te*.2-.35,Nt=-1.25),N>0&&(J=Mt(J,xM,N),Nt=Mt(Nt,vM,N));let Rt=Mt(Mt(-.65,-2.6,K),Mt(-1.5,-.45,K),rt),Ft=Mt(Mt(-.55,.75,K),Mt(.02,.3,K),rt),C=Mt(Mt(-.12,-.9,K),Mt(-.08,-1.75,K),rt);if(Te=Mt(J,Rt,k),we=Mt(Pt,Ft,k),Ie=Mt(Nt,C,k),rt>0){let T=k*rt;ye=Mt(ye,Mt(-1.45,-1,K),T),$=Mt(-Pt,.55,T),ie=Mt(ie,Mt(-.9,-1.4,K),T)}}let F=a&&!a.wield&&!a.place?a.hold:"";if(o.holdGrip=ke(o.holdGrip,F==="Grip"?1:0,t*6),o.holdHug=ke(o.holdHug,F==="Hug"?1:0,t*6),o.holdLug=ke(o.holdLug,F==="Lug"?1:0,t*6),o.holdLug>.001){let J=Lt(0,1,o.holdLug);Te=Mt(Te,-.5+x*.06*f,J),Ie=Mt(Ie,-1,J),we=Mt(we,.3,J)}if(o.holdGrip>.001){let J=Lt(0,1,o.holdGrip);Te=Mt(Te,-.75,J),Ie=Mt(Ie,-1.05,J),we=Mt(we,.05,J)}if(o.holdHug>.001){let J=Lt(0,1,o.holdHug);ye=Mt(ye,-.5,J),Te=Mt(Te,-.5,J),ie=Mt(ie,-1,J),Ie=Mt(Ie,-1,J),$=Mt($,.32,J),we=Mt(we,-.32,J)}if(o.shieldBlend=ke(o.shieldBlend,o.shieldUp&&o.guard&&o.aimKind===0?1:0,t*6),o.shieldBlend>.001){let J=Lt(0,1,o.shieldBlend);ye=Mt(ye,Ec[0],J),Ut=Ec[1]*J,$=Mt($,Ec[2],J),ie=Mt(ie,Ec[3],J)}if(o.shieldInHand=o.shieldBlend>.5,o.rot(fn,ye,Ut,$),o.rot(Wr,ie),o.rot(En,Te,0,we),o.rot(Ts,Ie),em(o,t),o.aimBlend>.001&&(o.aimTwist=nm(o),o.aimOn===3)){let J=Lt(0,1,o.aimBlend),Nt=o.aimDraw,Rt=o.aimSpin;o.rot(fn,ye,0,-Pt),o.rot(En,Mt(Te,-1.9+.15*Ri(Rt)*Nt,J),0,Mt(Pt,1+.15*Ps(Rt)*Nt,J)),o.rot(Ts,Mt(Ie,-.2,J))}let ue=o.aimTwist*Lt(0,1,o.aimBlend),It=o.hung[wc],kt=.12+d*.1+o.lean*.2;o.tailShy=ke(o.tailShy,It&&It.foot!==null&&It.foot<Hu&&o.drawSlot!==wc?.4:0,t*2);for(let J=0;J<Kp;J++){let Nt=Ri(o.time*3+o.seed-J*.7)*.16+Ri(o.phase-J*.6)*.2*f;o.rot(uc+J,J===0?kt:J<=3?-.09:.1,(Nt>0?Nt*(1-o.tailShy):Nt)-b*.5)}if(nr(ue)>.001){let J=Rn(0,-ue*.5);o.q[$s].premultiply(J),o.q[Dn].premultiply(J)}o.ext?.(o),o.root.makeRotationY(o.yaw+ue),o.fk(),Sm(o,t),o.armsOut(),im(o,t),Am(o,t),o.hands(),o.place(t,r),this.dangleStep(t)}torso(){this.from=[0,1,2].map(t=>this.g[t].clone().multiply(ge().makeTranslation(-qt[t].x,-qt[t].y,-qt[t].z))),this.to=this.from.map(t=>t.clone().invert())}outward(t,e,i){return i||this.outer?Pc(i||this.outer,this.from,this.to)(t,e):vt()}armsOut(){if(this.stretch[0]=this.stretch[1]=1,!this.outer||this.aimBlend>0&&(this.aimOn===3||this.aimBlend>=1))return;if(this.torso(),this.holdHug>.001&&this.hugC){let e=this.hugHalf,i=Lt(0,1,this.holdHug),s=r=>vt((r?1:-1)*(rs(e,Lm)+.01),-.03,-e*.2-be(0,e-Lm)*.8).add(this.hugC);this.armOut(0,i,s(0)),this.armOut(1,i,s(1));return}if(this.holdLug>.001&&this.item?.hold==="Lug"){this.armOut(0,0,null),this.armOut(1,Lt(0,1,this.holdLug),this.lugPaw(),1);return}let t=this.shieldBlend>.001&&this.guard;this.armOut(0,t?Lt(0,1,this.shieldBlend):0,t?vt(...this.guard.paw).applyMatrix4(this.from[2]):null),this.shieldInHand&&this.guard&&this.holdShield(),this.armOut(1,0,null)}lugPaw(){let t=this.item.lug,e=DM+.012,i=Kr(En).u.clone(),s=i.setLength(i.length()+Cc).applyMatrix4(this.g[Ts]);s.y=be(s.y,t+UM);let r=s.x,a=s.y-.13,o=s.y-t;for(let c=0;c<=4;c++){let l=Mt(o,a,c/4);if(!(l<.1))for(let h=3;h<=15;h++){let f=h*vn/18,u=this.outer.R(l,f),d=u*Ps(f)-s.z;nr(d)<e&&(r=be(r,u*Ri(f)+Qr(e*e-d*d)))}}return s.x=r,s}holdShield(){let{paw:t,mid:e}=this.guard,i=this.gq[xn],s=Kr(fn).u.clone();s.setLength(s.length()+Cc).applyMatrix4(this.g[Wr]).add(vt(e[0]-t[0],e[1]-t[1],e[2]-t[2]).applyQuaternion(i)),this.shield.makeRotationFromQuaternion(i).setPosition(s)}armOut(t,e,i,s=0){let r=t?En:fn,{l1:a,l2:o,axis:c}=Kr(r),l=this.sleeve[t],h=this.gq[r].clone(),f=this.gq[r+1].clone(),u=c.clone().applyQuaternion(f),d=this.gp[r].clone(),m=this.gp[r+1].clone(),x=m.clone().addScaledVector(u,o),p=m.clone(),g=x.clone();this.armAt[t]={sh:d,el:p,qa:h,qf:f,f:1},this.elbowOut(m,x,l,o,u,{w:e,goal:i,elbow:s>0?m.clone().lerp(i.clone().sub(d).multiplyScalar(a/(a+o)).add(d).add(vt(0,-.015,0)),s):null});let _=1;if(t===0&&this.hung[0]&&this.hangW>0){let w=p.clone(),b=g.clone();this.elbowOut(w,b,l,o,u,{w:e,goal:i,hip:!0});let A=Lt(0,.03,be(b.distanceTo(x),w.distanceTo(m)));if(A>0){let[M]=this.elbowBy(d,b,vt(-.25,-1,-.35),-1,l,a,o,!0);m.copy(mc(m.sub(x),M.sub(b),A).add(b)),x.copy(b),_=m.distanceTo(x)/o}}e<=0&&m.distanceToSquared(p)<1e-6&&x.distanceToSquared(g)<1e-6||(e>0&&d.addScaledVector(this.tuck(d,m.clone().sub(d).normalize()),e),this.setArm(t,this.armAt[t]={sh:d,el:m,qa:h,qf:ci(u.normalize(),x.sub(m).divideScalar(o*_)).multiply(f),f:_}))}tuck(t,e){let i=Lt(-.8,-.25,e.y);if(i<=0)return vt();let s=t.clone().addScaledVector(e,-.045).applyMatrix4(this.to[2]);s.y=rs(s.y,.72);let r=Math.hypot(s.x,s.z),a=r-(this.outer.R(s.y,Math.atan2(s.x,s.z))-Xu-.006);return a<=0||r<.01?vt():vt(-s.x,0,-s.z).transformDirection(this.from[2]).multiplyScalar(rs(a,.05)*i)}elbowBy(t,e,i,s,r,a,o,c=!1){let l=e.clone().sub(t),h=be(l.length(),.03),f=be(1,h/(a+o));l.divideScalar(h);let u=i.clone().addScaledVector(l,-i.dot(l)).normalize(),d=l.clone().cross(u);d.x*s<0&&d.negate();let m=Pc(this.outer,this.from,this.to),x=(v,S)=>{let P=m(v,S);return c?P.add(Gu(this,v.clone().add(P),S)):P},p=v=>{let S=u.clone().multiplyScalar(Ps(v)).addScaledVector(d,Ri(v)),P=vt(),R=f,D=0,N=0;for(let I=0;D=h/2+R*R*(a*a-o*o)/(2*h),N=Qr(be(0,R*R*a*a-D*D)),P.copy(t).addScaledVector(l,D).addScaledVector(S,N),I!==3;I++){let B=x(P,r),U=x(P.clone().add(e).multiplyScalar(.5),r*.9).multiplyScalar(2);U.lengthSq()>B.lengthSq()&&(B=U);let L=B.length();if(L<.001)break;N+=L/be(.4,S.dot(B)/L),R=be(R,Qr(D*D+N*N)/a)}return[P,R,.8*(R-1)+4*be(0,R-MM)+.45*v*v]},g=8,_=[],w=0;for(let v=0;v<=g;v++)_.push(p(v*.2)[2]),_[v]<_[w]&&(w=v);let b=w;if(w>0&&w<g){let v=_[w-1]+_[w+1]-2*_[w];v>1e-6&&(b+=(_[w-1]-_[w+1])/(2*v))}let[A,M]=p(b*.2);return M>_c&&A.sub(e).setLength(o*_c).add(e),[A,M]}elbowOut(t,e,i,s,r,a){Om(this.outer?Pc(this.outer,this.from,this.to):()=>vt(),t,e,i,s,r,a.hip&&this.hung[0]?{...a,hang:(o,c)=>Gu(this,o,c)}:a)}setArm(t,e){let i=t?En:fn,{l1:s,axis:r}=Kr(i),a=e.el.clone().sub(e.sh),o=be(a.length(),.02);this.stretch[t]=o/s,this.g[i].copy(Zu(e.qa,r,a.divideScalar(o),o/s)).setPosition(e.sh);let c=e.qf.clone().normalize(),l=e.f??1;this.g[i+1].copy(Zu(c,r,r.clone().applyQuaternion(c).normalize(),l,Qr(l))).setPosition(e.el)}place(t,e){let i=this.item,s=this.held;if(!i)return;let r=vt(Ri(this.yaw),0,Ps(this.yaw)),a=i.bb;if(i.wield){s.copy(this.gripAt(this.slideShown)).multiply(this.inGrip);return}if(i.place){cm(this,i,e||{draw:0,aiming:!1},r,t);return}let o=$n(dn.clone().cross(r),dn,r),c=(a[1]+a[4])/2,l=be(0,-a[1]);if(i.hold==="Fist"){let f=this.gripAt(this.slide),u=tn(f,1),d=a[3]-a[0]>a[5]-a[2],m=be(a[3]-a[0],a[5]-a[2])*.5,x=m<=.15?m:.06,p=$n(tn(f,0),tn(f,2).negate(),u);d&&p.multiply(Yr(-vn/2)),this.heldSpan=Dm(this.heldSpan,[x-m,x+m])?this.heldSpan:[x-m,x+m,x,x+m,0],s.copy(p).setPosition(Fe(f).addScaledVector(u,x).sub(vt((a[0]+a[3])/2,c,(a[2]+a[5])/2).applyMatrix4(p)));return}if(i.hold==="Lug"){let f=Kr(En).u.clone(),u=f.setLength(f.length()+Cc).applyMatrix4(this.g[Ts]).applyMatrix4(this.root);u.y-=i.lug,s.copy(i.side?Yr(this.yaw+vn/2):o).setPosition(u);return}if(i.hold==="Hug"){let f=be(a[3]-a[0],a[5]-a[2])*.5,u=c+l,d=0;for(let x=-2;x<=2;x++){let p=Im+u*.5*x;p>.2&&p<.72&&(d=be(d,this.outer?.R(p,0)??.2))}this.hugHalf=f,this.hugC=vt(0,Im,d+f+.005);let m=this.hugC.clone().applyMatrix4(this.root);m.y-=c,s.copy(o).setPosition(m);return}let h=this.wrist(1);h.y+=.05+l,s.copy(o).setPosition(h)}hungAt(t){let e=this.hung[t];return e?this.root.clone().multiply(e.at):null}dangleStep(t){for(let[e,i]of this.dangles)if(this.item===e)i.step(t,this.held);else{let s=this.hung.find(r=>r?.it===e);s&&i.step(t,this.hungAt(s.slot))}}carry(t,e,i){let s=t.hang.slot,r=e>=1;this.stowing=i,r?(this.take(t),this.hang(s,null)):(this.hang(s,t),this.take(null)),this.drawSlot=!r&&e>0?s:-1,this.drawU=ve(e,0,1)}},Kr=n=>{let t=qt[n+1].clone().sub(qt[n]),e=t.length();return{u:t,l1:e,l2:e+Cc,axis:t.clone().divideScalar(e)}};function Pc(n,t,e){let i=(s,r,a)=>{let o=r.clone().applyMatrix4(e[s]);if(o.y>.72)return vt();let c=Math.atan2(o.x,o.z),l=n.R(o.y,c)-Qr(o.x*o.x+o.z*o.z)+a;if(l<=0)return vt();let h=Ri(c)*l,f=Ps(c)*l,u=t[s].elements;return vt(u[0]*h+u[8]*f,u[1]*h+u[9]*f,u[2]*h+u[10]*f)};return(s,r)=>{let a=s.clone().applyMatrix4(e[1]).y,o=a>qt[xn].y-.07?2:a>qt[Js].y-.07?1:0,c=i(o,s,r);return o===0?c:i(o-1,s,r).lerp(c,Lt(qt[o].y-.07,qt[o].y+.07,a))}}function Om(n,t,e,i,s,r,{w:a=0,goal:o=null,hang:c=null,elbow:l=null}={}){let h=e.clone();e.add(n(e,i+.004)),c&&e.add(c(e,i)),a>0&&(e.lerp(o,a),t.add(e).sub(h)),l&&t.lerp(l,a);let f=()=>t.clone().add(e).multiplyScalar(.5);for(let u=0;u<4;u++){t.add(n(t,i)),t.addScaledVector(n(f(),i*.9),2),c&&(t.add(c(t,i)),t.addScaledVector(c(f(),i*.9),2));let d=t.clone().sub(e),m=d.length();m>.001?d.divideScalar(m):d.copy(r).negate(),t.copy(e).addScaledVector(d,s)}}function Zu(n,t,e,i,s=1){let r=Qr(be(.05,i*i-s*s*(1-t.y*t.y)))/nr(t.y),a=vt(t.x*s,t.y*r,t.z*s).normalize().applyQuaternion(n).normalize();return ge().makeRotationFromQuaternion(new Re().setFromUnitVectors(a,e).multiply(n).normalize()).multiply(ge().makeScale(s,r,s))}function Bm(n,t,e){let i=[ge(),ge(),ge()],s=Pc(n,i,i),r=[],a=(o,c,l)=>l.setPosition(c.clone().sub(o.clone().applyMatrix4(l)));for(let o=0;o<2;o++){let c=o?En:fn,l=qt[c],{u:h,l1:f,l2:u,axis:d}=Kr(c),m=Rn(0,0,(o?1:-1)*(Um+(e?Fm:0))),x=m.clone().multiply(Rn(-Yu)),p=h.clone().applyQuaternion(m).add(l),g=d.clone().applyQuaternion(x),_=p.clone().addScaledVector(g,u);Om(s,p,_,t[o],u,g);let w=p.clone().sub(l),b=w.length();r.push(a(l,l,Zu(m,d,w.divideScalar(b),b/f)),a(qt[c+1],p,ge().makeRotationFromQuaternion(new Re().setFromUnitVectors(g,_.sub(p).divideScalar(u)).multiply(x))))}return r}var Ju=(n,t,e,i=.5)=>{let s=n%(t+e+i);return s<t?{wind:s/t,punch:0}:s<t+e?{wind:0,punch:1-(s-t)/e}:{wind:0,punch:0}};var $u=["Body","Legs","Chest","Coat","Waist","Neck","Outer","Hands","Feet","Head","Band","Mark","Back"],OM=.052;var Hm=4,Gm=(n,t,e)=>{let i=new Int8Array(e);for(let s=0;s<e;s++){let r=0;for(let a=1;a<4;a++)t[s*4+a]>t[s*4+r]&&(r=a);i[s]=n[s*4+r]}return i},Ku=n=>n.pieces??=n.parts.map((t,e)=>{let i=n.g.filter(s=>s.pt===e);return{w:n,g:i,layer:t.l,rank:t.r,soft:!!t.s,over:!!t.o,geo0:Zo(i.map(s=>({P:s.rest,N:s.nor0,ix:s.idx,bi:s.bi,bw:s.bw,R:s.reg,top:s.top})))}});function Qu(n,t,e,i,s){for(let r=0;r<i.length;r++)s(i[r])&&n.push([t[r*3],t[r*3+1],t[r*3+2]]);for(let r=0;r<e.length;r+=3)for(let a=0;a<3;a++){let o=e[r+(3-a)%3],c=e[r+2-a];if(!s(i[o])&&!s(i[c]))continue;let l=t[o*3],h=t[o*3+1],f=t[o*3+2],u=t[c*3]-l,d=t[c*3+1]-h,m=t[c*3+2]-f,x=Math.min(12,Math.sqrt(u*u+d*d+m*m)/.007|0);for(let p=1;p<=x;p++)if(s(i[p*2<=x?o:c])){let g=p/(x+1);n.push([l+u*g,h+d*g,f+m*g])}}return n}var km=n=>n===9||n===10||n===11,Vm=n=>n===Hm;function Wm(n,t){let e=[...t].filter(w=>!w.shield).sort((w,b)=>$u.indexOf(w.slot)-$u.indexOf(b.slot)),i=t.find(w=>w.shield),s=w=>$u.indexOf(w.slot),r=n.skin.map((w,b)=>{let A=new Set;for(let M of e)if(M.cover?.[b])for(let v of M.cover[b])A.add(v);return A.size?bp(w.idx,A):w.idx}),a=(w,b,A)=>e.some(M=>s(M)<s(w)&&Ku(M).some(v=>v.soft&&!v.over&&b(v.layer)&&v.g.some(S=>S.reg.some(A)))),o=[];for(let w of e){let b=Ku(w).some(M=>M.over),A=b&&(w.slot==="Neck"?a(w,M=>M<=Hi.Belt,M=>M===0):a(w,M=>M===Hi.Body||M===Hi.Sleeve,M=>M===1||M===2));for(let M of Ku(w)){let v=b&&M.over!==A;for(let S of M.g)S.off=v;v||(M.geo=M.geo0,o.push(M))}}let c=o.filter(w=>w.soft),l=e.some(w=>w.slot==="Chest"),h=(()=>{let w=new Float32Array(3648);return n.skin.forEach((b,A)=>uu(b.pos,r[A],b.top,w)),w})(),f=w=>{if(w.geo.tab)return w.geo.tab;let b=new Float32Array(3648);for(let A of w.geo.s)uu(A.P,A.ix,A.top,b,!0);return w.geo.tab=b},u=w=>new ic(Sp(Mp([h,...c.filter(b=>b.layer<w).map(f)]))),d=()=>zp(c).map(w=>Math.max(OM,w));Op(c,()=>Bm(u(Hi.Neck),d(),l),n.arms??=Fp(n.skin));for(let w of o)w.g.forEach((b,A)=>{let M=w.geo.s[A];M.P===b.rest?(b.pos.set(b.rest),b.nor.set(b.nor0)):(b.pos.set(M.P),b.nor.set(M.N)),b.draw=M.ix});let m={skin:r,outer:u(Hi.Neck),sleeve:d(),cloaked:Bp(c),armoured:l,back:null,guard:null,shieldPts:[]},x,p,g;Object.defineProperty(m,"full",{enumerable:!0,get:()=>x??=u(Hi.Off)});let _=w=>{let b=[];if(n.skin.forEach((A,M)=>Qu(b,A.pos,r[M],A.top,w)),w===Vm)for(let A of n.more||[])Qu(b,A.pos,A.idx,A.top,()=>!0);for(let A of o)if(w!==km||A.layer<Hi.Neck)for(let M of A.geo.s)Qu(b,M.P,M.ix,M.top,w);return b};if(m.headPts=()=>p??=_(Vm),m.legPts=()=>g??=_(km),i){let w=i.pts??=Wp(i.g),b=o.flatMap(v=>v.geo.s.flatMap(S=>sc(S.P,S.ix,P=>S.top[P]===Hm)));m.back=qp(u(Hi.Off),w,b),m.guard=Xp(m.outer,w,m.sleeve[0]);let A=new Gt().makeRotationX(m.back.lean).setPosition(0,m.back.y+.55,-m.back.off).multiply(new Gt().makeRotationY(Math.PI)),M=new H;m.shieldPts=w.map(v=>M.set(...v).applyMatrix4(A).toArray())}return m}var ju=(n,t,e,i)=>{let s=new Float32Array(e*3);for(let r=0;r<e;r++)for(let a=0;a<3;a++)s[r*3+a]=n[r*t+a]/i;return s};function Ic(n,t){let e=n instanceof Uint8Array?n:new Uint8Array(n);e[0]===31&&e[1]===139&&(e=gp(e));let i=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(e.subarray(4,4+i))),r=4+i,a=([f,u])=>e.subarray(r+f,r+f+u),o=(f,u,d)=>{let m=new Uint8Array(u*d);return zn.decodeVertexBuffer(m,u,d,a(f)),m},c=(f,u,d)=>new Int16Array(o(f,u,d).buffer),l=(f,u)=>ju(new Int8Array(o(f,u,4).buffer),4,u,127),h=s.g.map(f=>{let u=f.n,d=new Uint8Array(f.ni*4);zn.decodeIndexBuffer(d,f.ni,4,a(f.i));let m=new Uint32Array(d.buffer),x=t?16e3:8e3,p=ju(c(f.p,u,8),4,u,x),g=l(f.q,u),_={n:u,name:f.name||"",mat:f.mat??0,pt:f.pt||0,cape:f.cape||0,idx:m,draw:m,rest:p,pos:p.slice(),nor0:g,nor:g.slice(),col:o(f.c,u,4)};if(t){if(f.b1!==void 0){_.bi=new Uint8Array(u*4),_.bw=new Uint8Array(u*4);for(let w=0;w<u;w++)_.bi[w*4]=f.b1,_.bw[w*4]=255}else _.bi=o(f.b,u,4),_.bw=o(f.w,u,4);if(_.top=Gm(_.bi,_.bw,u),s.parts?.[f.pt]?.s){let w=o(f.q,u,4);_.reg=new Uint8Array(u);for(let b=0;b<u;b++)_.reg[b]=w[b*4+3]}}if(f.t){let w=c(f.t,u,4);_.uv=new Float32Array(u*2);for(let b=0;b<u*2;b++)_.uv[b]=w[b]/f.tk}return f.mp&&(_.pos2=ju(c(f.mp,u,8),4,u,x),_.nor2=l(f.mq,u)),f.fur&&(_.fur=[_.col,...f.fur.map(w=>o(w,u,4))]),_});return s.cover&&(s.cover=s.cover.map(f=>{let u=a(f),d=[];for(let m=0;m<u.length*8;m++)u[m>>3]>>(m&7)&1&&d.push(m);return d})),{h:s,g:h}}var Lc=(n,t)=>new He(t>65535?Uint32Array.from(n):Uint16Array.from(n),1);function fi(n,t){let e=new ri;return e.setAttribute("position",new He(n.pos,3)),e.setAttribute("normal",new He(n.nor,3)),e.setAttribute("aCol",new He(n.col,4,!0)),n.uv&&e.setAttribute("uv",new He(n.uv,2)),t&&(e.setAttribute("skinIndex",new He(n.bi,4)),e.setAttribute("skinWeight",new He(n.bw,4,!0))),e.setIndex(Lc(n.idx,n.n)),e}function ia(n){let t=fi(n,!0),e=n.n,i=new Uint8Array(e*4);for(let s=0;s<e;s++)i[s*4]=217,i[s*4+2]=n.col[s*4+3]*2,i[s*4+3]=64;return t.setAttribute("aMat",new He(i,4,!0)),t}function Nc(n){let t=new Uint8Array(n),e=new DataView(n).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),s=([r,a])=>t.subarray(4+e+r,4+e+r+a);return{mats:i.mats,tex:r=>{let a="";for(let o of s(i.tex[r]))a+=String.fromCharCode(o);return"data:image/webp;base64,"+btoa(a)},rat(r){let a=Ic(s(i.rats[r]),!0);return a.lid=a.h.fur.map(o=>((o*.9)**2.2).toFixed(3)).join(),a}}}var os=null;function BM(){if(os)return os;let n=128,t=new Uint8Array(n*n*4),e=Math.imul,i=(o,c,l,h)=>{let f=e((o%l+l)%l,374761393)+e((c%l+l)%l,668265263)+e(h,1274126177)>>>0;return f=e(f^f>>>13,1274126177)>>>0,((f^f>>>16)&65535)/65535},s=(o,c,l)=>o+(c-o)*l,r=(o,c,l,h)=>{let f=Math.floor(o),u=Math.floor(c),d=o-f,m=c-u;return d=d*d*(3-2*d),m=m*m*(3-2*m),s(s(i(f,u,l,h),i(f+1,u,l,h),d),s(i(f,u+1,l,h),i(f+1,u+1,l,h),d),m)},a=(o,c,l,h)=>r(o*l,c*l,l,h)*.55+r(o*l*2,c*l*2,l*2,h+7)*.29+r(o*l*4,c*l*4,l*4,h+13)*.16;for(let o=0;o<n;o++)for(let c=0;c<n;c++){let l=(o*n+c)*4,h=c/n,f=o/n;t[l]=a(h,f,4,1)*255,t[l+1]=a(h,f,8,31)*255,t[l+3]=255}return os=new Bs(t,n,n,Bn),os.wrapS=os.wrapT=ds,os.minFilter=os.magFilter=gn,os.needsUpdate=!0,os}var zM=`precision highp int;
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
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,kM=`precision highp float;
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
  a=clamp(a,0.,1.);O=vec4(max(show(rgb+(1.-a)*BACK)-(1.-a)*show(BACK),0.),a);}`,qm=(n,t,e)=>Math.min(e,Math.max(t,Math.round(n)));function Xm(n,t,e){let i=.34+.56*e,s=.15+.2*e+.2*Math.min(t,.8),r=t*.62,a=(2*r+s*1.2)/(i*.8),o=qm(1.5+a*a,3,9),c=qm(4+6*e+3*r,5,26),l=[],h=[],f=[];for(let[A,M]of[[1,6],[o,2],[c,3]])for(let v=0;v<A;v++){let S=l.length/2;for(let P=0;P<4;P++)l.push(P&1,P>>1),h.push(v,M);f.push(S,S+1,S+3,S,S+3,S+2)}let u=new ri;u.setAttribute("position",new He(new Float32Array(l.length/2*3),3)),u.setAttribute("uv",new He(new Float32Array(l),2)),u.setAttribute("aId",new He(new Float32Array(h),2)),u.setIndex(f);let d=[],m=new ks,x=[0,1].map(A=>{let M;d.push(new Promise(S=>M=S));let v=m.load(n(A),()=>M(),void 0,()=>M());return v.flipY=!1,v.colorSpace=Yn,v.minFilter=yi,v}),p={fa:{value:new _e(r,r,i,s)},fb:{value:new _e(0,2718,0,0)},vel:{value:new H},cnt:{value:o},T:{value:0},H2:{value:800},noise:{value:BM()},f0:{value:x[0]},f1:{value:x[1]}},g=new Ye(u,new oi({glslVersion:Uo,vertexShader:zM,fragmentShader:kM,uniforms:p,transparent:!0,depthWrite:!1,side:Nn,blending:ys,premultipliedAlpha:!0,forceSinglePass:!0}));g.frustumCulled=!1,g.renderOrder=9,g.matrixAutoUpdate=g.matrixWorldAutoUpdate=!1;let _=new H(NaN),w=new H,b=new H;return{o:g,ready:Promise.all(d),step(A,M){p.T.value+=A,p.fb.value.x=Math.min(1,p.fb.value.x+A/.5),w.setFromMatrixPosition(g.matrixWorld),b.copy(w).sub(_).divideScalar(A||1),b.lengthSq()<900||b.set(0,0,0),_.copy(w),M&&b.add(M),p.vel.value.lerp(b,Math.min(1,A*8))},tall(A){p.H2.value=A},free(){g.removeFromParent(),u.dispose(),g.material.dispose();for(let A of x)A.dispose()}}}var ti=(...n)=>new H(...n),VM=new Re,as=ti(),tf=ti(),to=ti(),HM=new Re,Dc=[ti(-.38,.06,-.17),ti(0,.06,-.42),ti(.38,.06,-.17)],ef=4.2,nf=1,Ym=ti(0,-1,0),GM=n=>{let t=nf/ef,e=n.dot(Ym),i=t*e+Math.sqrt(1-t*t+t*t*e*e);return new Re().setFromUnitVectors(n,n.clone().multiplyScalar(i).addScaledVector(Ym,-t).normalize())},sa=class{constructor(t,{arms:e=!1}={}){this.J=[],this.A=e?[0,1].map(r=>({k:r,bone:22+r*4,loc:t[22+r*4].clone().sub(t[2]),q:new Re,p:new H})):[];let i=(r,a,o,c,l,h,f,u)=>{let d=t[r],m=o.clone().sub(d),x=m.length();m.divideScalar(x),this.J.push({bone:r,par:a,own:u,lean:u?GM(m):VM,loc:d.clone().sub(t[a]),axis:m,len:x,st:c,drag:l,gr:h,r:f,tail:o.clone(),prev:o.clone(),q:new Re,p:d.clone()})};for(let r=0;r<3;r++){let a=t[23+r*2],o=a.clone().sub(Dc[r]).normalize(),c=ti(Dc[r].x,0,Dc[r].z).normalize(),l=c.addScaledVector(o,-c.dot(o)).normalize(),h={o:a.clone().addScaledVector(l,-.045).sub(qt[0]),n:l,w:ti(),m:ti()};(!e||r===1)&&i(22+r*2,2,a,ef,.6,nf,.035,h),i(23+r*2,22+r*2,Dc[r],ef,.6,nf,.035,h)}i(28,4,t[28].clone().add(ti(0,-.24,0)),3,.5,.6,.02);let s=(r,a,o,c,l)=>({b:r,o:ti(a,o,c),r:l,w:ti()});this.balls=[s(0,0,.04,-.02,.2),s(1,0,.05,0,.19)];for(let[r,a]of[[9,10],[12,13]]){let o=qt[a].clone().sub(qt[r]).multiplyScalar(.5),c=qt[a+1].clone().sub(qt[a]).multiplyScalar(.5);this.balls.push(s(r,o.x,o.y,o.z,.085),s(a,c.x,c.y,c.z,.07))}this.byBone={};for(let r of this.A)this.byBone[r.bone]=r;this.fresh=!0}step(t,e,i){let s=e.g;for(let r of this.balls)r.w.copy(r.o).applyMatrix4(s[r.b]);for(let{own:r}of this.J)r&&(r.w.copy(r.o).applyMatrix4(s[0]),r.m.copy(r.n).applyQuaternion(e.gq[0]));for(let r of this.A)r.p.copy(r.loc).applyQuaternion(e.gq[2]).add(e.gp[2]),r.q.copy(e.gq[2]).multiply(Em(e,r.k));for(let r of this.J){let a=this.byBone[r.par],o=a?a.q:e.gq[r.par],c=a?a.p:e.gp[r.par];r.p.copy(r.loc).applyQuaternion(o).add(c);let l=HM.copy(o).multiply(r.lean);this.fresh&&(r.tail.copy(r.axis).applyQuaternion(l).multiplyScalar(r.len).add(r.p),r.prev.copy(r.tail)),r.tail.z-=i*t,r.prev.z-=i*t,tf.copy(r.axis).applyQuaternion(l),as.copy(r.tail).addScaledVector(to.copy(r.tail).sub(r.prev),1-r.drag).addScaledVector(tf,r.st*t),as.y-=r.gr*t;let h=()=>{as.sub(r.p).normalize().multiplyScalar(r.len).add(r.p)};h();for(let f of this.balls){to.copy(as).sub(f.w);let u=f.r+r.r,d=to.length();d<u&&d>1e-5&&(as.copy(f.w).addScaledVector(to,u/d),h())}if(r.own){let f=to.copy(as).sub(r.own.w).dot(r.own.m)-r.r;f<0&&(as.addScaledVector(r.own.m,-f),h())}r.prev.copy(r.tail),r.tail.copy(as),r.q.setFromUnitVectors(tf,to.copy(as).sub(r.p).normalize()).multiply(l),this.byBone[r.bone]=r}this.fresh=!1}write(t,e){for(let i of[...this.A,...this.J])t[i.bone].matrixWorld.makeRotationFromQuaternion(i.q).setPosition(i.p).premultiply(e)}};var Ci=(n,t,e)=>n<t?t:n>e?e:n,Jm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,Fc=new Gt,Zm=n=>Math.atan2(Math.sin(n),Math.cos(n)),Uc=new Map,$m=(n,t)=>(Uc.has(n)||Uc.set(n,fetch(n+"/index.json"+(t?"?v="+t:"")).then(e=>{if(!e.ok)throw e.status;return e.json()}).catch(e=>{throw Uc.delete(n),e})),Uc.get(n)),sf=(n,t,e,i)=>fetch(`${n}/${e}.gz?v=${t.fp}`).then(s=>{if(!s.ok)throw s.status;return s.arrayBuffer()}).then(s=>Ic(s,i));function rf(n,{label:t,step:e,tilt:i=.1,tilts:s=[-.12,.75],click:r,yaw:a=0,floor:o=!0}){let c=document.createElement("canvas");c.tabIndex=0,c.setAttribute("role","img"),c.setAttribute("aria-label",t),c.style.touchAction="pan-y";let l=new Fr({canvas:c,alpha:!0,antialias:!0,powerPreference:"high-performance"});l.outputColorSpace=pn,l.toneMapping=Fn,l.shadowMap.enabled=!0,l.shadowMap.type=ts;let h=new Os,f=new mn(24,1,.1,60),u=ec(h,{shadow:1024,half:[2.2,2.2]}),d=new wn;h.add(d),o||(h.children.find(U=>U.material?.type==="ShadowMaterial").visible=!1);let m={cv:c,gl:l,scene:h,cam:f,key:u,turn:d,yaw:a,tilt:i,vel:0,dead:!1,T:0,view:{y:.56,h:1.3,w:.55},want:{y:.56,h:1.3,w:.55}},x=0,p=0,g=!1,_=!0,w=!0,b=0,A=!1,M=null,v=U=>{let L=U?1-Math.exp(-U*7):1;for(let Q in m.view)m.view[Q]+=(m.want[Q]-m.view[Q])*L;let k=Math.tan(f.fov*Math.PI/360),K=m.view,V=Math.max(K.h/2/k,K.w/k/f.aspect)+.35;f.position.set(0,K.y+Math.sin(m.tilt)*V,Math.cos(m.tilt)*V),f.lookAt(0,K.y,0),f.updateMatrixWorld()},S=()=>{d.rotation.y=m.yaw,d.updateMatrixWorld(),m.sync?.(),l.render(h,f)},P=()=>{let U=n.clientWidth||360,L=n.clientHeight||360;U===x&&L===p||(x=U,p=L,l.setPixelRatio(Math.min(devicePixelRatio||1,2)),l.setSize(U,L,!1),f.aspect=U/L,f.updateProjectionMatrix(),v(0),g||S())},R=U=>{m.T+=U,!M&&Math.abs(m.vel)>.001&&(m.yaw+=m.vel*U,m.vel*=Math.exp(-U*4)),e(U,m),v(U)},D=U=>{if(m.dead||!_||!w||A){g=!1;return}requestAnimationFrame(D);let L=Ci((U-b)/1e3,0,.05);b=U,R(L),S()};m.go=()=>{if(!(m.dead||g||!_||!w)){if(A){S();return}g=!0,b=performance.now(),requestAnimationFrame(D)}},m.pause=()=>(A=!A,m.go(),A),m.wakeUp=()=>{A=!1,m.go()},m.snap=()=>(S(),c.toDataURL("image/png")),m.redraw=()=>{g||S()},m.fit=()=>{v(0)},m.tick0=R,m.shot=()=>(S(),c.toDataURL("image/jpeg",.92)),m.hold=U=>{_=!U&&!document.hidden,m.go()};let N=[[c,"pointerdown",U=>{if(!U.button){M={x:U.clientX,y:U.clientY,go:0},m.vel=0;try{c.setPointerCapture(U.pointerId)}catch{}}}],[c,"pointermove",U=>{if(!M)return;let L=U.clientX-M.x,k=U.clientY-M.y;M.x=U.clientX,M.y=U.clientY,M.go+=Math.abs(L)+Math.abs(k),m.yaw+=L*.011,m.vel=m.vel*.6+L*.011*60*.4,U.pointerType!=="touch"&&(m.tilt=Ci(m.tilt+k*.006,...s)),g||(v(0),S())}],[c,"pointerup",U=>{let L=M;M=null,L&&L.go<6&&(m.vel=0,r?.(U))}],[c,"pointercancel",()=>{M=null}],[c,"webglcontextlost",()=>m.dispose()],[document,"visibilitychange",()=>{_=!document.hidden,m.go()}]];for(let[U,L,k]of N)U.addEventListener(L,k,{passive:!0});let I=new ResizeObserver(P);I.observe(n);let B=new IntersectionObserver(U=>{w=U[0].isIntersecting,m.go()});return B.observe(n),m.drag=()=>!!M,m.show=()=>{P(),R(.016),S(),n.append(c),m.go()},m.dispose=()=>{if(!m.dead){m.dead=!0,I.disconnect(),B.disconnect();for(let[U,L,k]of N)U.removeEventListener(L,k);m.free?.(),h.traverse(U=>{U.geometry?.dispose(),U.material?.dispose?.(),U.skeleton?.dispose()}),l.dispose(),c.remove()}},m}var eo=n=>(n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,n);function Km(n){let t=[],e=n.map(([s,r,a,o],c)=>{let l=new H(r,a,o);s>=0&&l.add(t[s]),t.push(l);let h=new Qi;return h.matrixAutoUpdate=h.matrixWorldAutoUpdate=!1,h.matrixWorld.makeTranslation(l.x,l.y,l.z),h}),i=new ms(e,t.map(s=>new Gt().makeTranslation(-s.x,-s.y,-s.z)));return{at:t,node:e,sk:i,skin:(s,r)=>{let a=eo(new ps(s,r));return a.bindMode=To,a.bind(i,Fc),a.matrixAutoUpdate=a.matrixWorldAutoUpdate=!1,a}}}function Qm(n,t,e){let i=Jm(),s={mad:0,hit:9,hx:0,angry:!1},r=0,a=0,o=0,c=0,l=0,h=0,f=2,u=-1,d=-9,m=0,x=0,p=0,g=_=>{let w=n.cv.getBoundingClientRect();w.width&&(m=(_.clientX-w.left)/w.width*2-1,x=1-(_.clientY-w.top)/w.height*2,d=p)};return addEventListener("pointermove",g,{passive:!0}),s.off=()=>removeEventListener("pointermove",g),s.poke=()=>{s.hit=0;let _=Math.random()<.5?-1:1;s.hx=_,e.flinch(_*.8,-1,.8)},s.look=(_,w)=>{m=_,x=w,d=p},e.ext=()=>{let _=new Re,w=(b,A,M)=>{e.q[b].multiply(_.setFromAxisAngle(jm,A)).multiply(_.setFromAxisAngle(t0,M))};w(3,c*.3,o*.3),w(4,c*.7,o*.6)},s.step=_=>{p+=_,s.hit+=_;let w=p-d>4,b,A;w?(b=Math.sin(p*.43)*.35,A=Math.sin(p*.31)*.1):(b=Math.atan2(m*1.1,1.5),A=-Math.atan2((x-.35)*.9,1.7));let M=Zm(n.yaw);b=Math.abs(M)<1.5||w?Ci(Zm(b-(w?0:M)),-1.1,1.1):0,A=Ci(A,-.4,.4);let v=Math.max(1,Math.ceil(_/.017)),S=_/v;for(let N=0;N<v;N++)r+=((b*.86-o)*46-r*9.5)*S,a+=((A*.8-c)*46-a*9.5)*S,o+=r*S,c+=a*S;let P=1-Math.exp(-_*22);l+=(Ci((b-o)*.9,-.42,.42)-l)*P,h+=(Ci((A-c)*.9,-.3,.3)-h)*P,t.uEye.value.set(l,h),(f-=_)<0&&(f=Math.random()<.15?.22:1.8+Math.random()*3.4,u=0);let R=0;u>=0&&(u+=_,R=Math.sin(Ci(u/.17,0,1)*Math.PI),u>.17&&(u=-1)),i&&(R=0),s.hit<.5&&(R=Math.max(R,1-Ci((s.hit-.28)/.22,0,1))),t.uLid.value=R,t.uShut.value=Ci((R-.3)*3,0,1);let D=s.hit<.35?0:s.angry?1:s.hit<2.4?.7:0;s.mad+=(D-s.mad)*Math.min(1,_*7),t.uMad.value=s.mad},s}var jm=new H(1,0,0),t0=new H(0,1,0);function e0(n,t,e){let i=n.h.it||{},s={};for(let l of i.parts||[])s[l.name]={rest:Es(l.at),end:l.end};let r=n.g.map(l=>{let h={g:l,name:l.name,...s[l.name],k:0};if(l.name.endsWith("_lash")){let u=h.end/5;if(!l.bi){l.bi=new Uint8Array(l.n*4),l.bw=new Uint8Array(l.n*4);for(let d=0;d<l.n;d++){let m=Ci(l.pos[d*3+2]/u,0,5),x=Math.min(m|0,4),p=Math.round((m-x)*255);l.bi[d*4]=x,l.bi[d*4+1]=x+1,l.bw[d*4]=255-p,l.bw[d*4+1]=p}}h.bones=Array.from({length:6},()=>{let d=new Qi;return d.matrixAutoUpdate=d.matrixWorldAutoUpdate=!1,d}),h.o=eo(new ps(fi(l,!0),t(l))),h.o.bindMode=To,h.o.bind(new ms(h.bones,h.bones.map((d,m)=>new Gt().makeTranslation(0,0,-u*m))),Fc)}else h.o=eo(new Ye(fi(l,!1),t(l)));return h.o.matrixAutoUpdate=h.o.matrixWorldAutoUpdate=!1,h}),a=(l,h)=>{if(!l.g.pos2||Math.abs(h-l.k)<.001)return;l.k=h;let f=l.o.geometry.attributes.position,u=l.o.geometry.attributes.normal,{rest:d,pos2:m,nor0:x,nor2:p}=l.g;for(let g=0;g<d.length;g++)f.array[g]=d[g]+(m[g]-d[g])*h,u.array[g]=x[g]+(p[g]-x[g])*h;f.needsUpdate=u.needsUpdate=!0},o=i.fire&&e?Xm(e,.15,.6):null,c=i.fire&&new Gt().makeTranslation(...i.fire);return{list:r,fire:o,head:c,put(l,h,{live:f=null,chain:u=null,aiming:d=!1,left:m=null}={}){let x=u?.places();o&&o.o.matrixWorld.multiplyMatrices(h,l).multiply(c);for(let p of r){let g=p.o.matrixWorld,_=p.name;if(p.bones){x&&p.bones.forEach((w,b)=>w.matrixWorld.multiplyMatrices(h,x[b]));continue}if(p.end!==void 0){g.multiplyMatrices(h,x?.[_]||p.rest);continue}if(_==="line"){p.o.visible=!!m,m&&g.multiplyMatrices(h,m);continue}_==="ground"?p.o.visible=!1:_==="drawn"?p.o.visible=d:!_&&r.some(w=>w.name==="drawn")?p.o.visible=!d:_==="ArrowOne0"?p.o.visible=!!f?.at?.[_]:_.startsWith("Bolt_")&&(p.o.visible=!!f?.show?.[_]),g.multiplyMatrices(h,l),p.rest&&g.multiply(Uu(f,_,p.rest)),a(p,f?.shape?.[_]||0)}},still(l){let h=r.filter(m=>m.end!==void 0),f=h.length?new Zr(h.map(m=>({name:m.name,at:m.rest,end:m.end}))):null;if(f)for(let m=0;m<240;m++)f.step(1/60,l);let u=l.clone().invert(),d=r.some(m=>m.name==="ground");this.put(Fc,Fc,{chain:f});for(let m of r)if(m.o.matrixWorldAutoUpdate=!0,m.name==="line"&&(m.o.visible=!1),d&&(m.o.visible=m.name==="ground"),m.bones){for(let x of m.bones)x.matrixWorld.premultiply(u);m.o.matrix.identity(),WM(m)}else m.o.matrix.copy(m.end!==void 0?m.o.matrixWorld.premultiply(u):m.o.matrixWorld)},free(){o?.free();for(let l of r)l.o.removeFromParent(),l.o.geometry.dispose(),l.o.skeleton?.dispose()}}}var WM=n=>{let{g:t}=n,e=n.o.geometry.attributes,i=new H,s=new H,r=new H,a=new Gt,o=n.end/5,c=new Float32Array(t.n*3),l=new Float32Array(t.n*3);for(let h=0;h<t.n;h++){i.set(0,0,0),s.set(0,0,0);for(let f=0;f<2;f++){let u=t.bi[h*4+f],d=t.bw[h*4+f]/255;d&&(a.copy(n.bones[u].matrixWorld),i.addScaledVector(r.fromArray(t.pos,h*3).setZ(r.z-o*u).applyMatrix4(a),d),s.addScaledVector(r.fromArray(t.nor,h*3).transformDirection(a),d))}i.toArray(c,h*3),s.normalize().toArray(l,h*3)}n.o=eo(new Ye(fi({...t,pos:c,nor:l},!1),n.o.material)),n.g={...t,pos:c,nor:l}};async function qM(n,{base:t="m3d",v:e,id:i}){let s=await $m(t,e),r=s.items[i];if(!r)throw new Error("\u6CA1\u6709\u8FD9\u4EF6 "+i);let a=r.k==="wear",o=await sf(t,s,i,a&&!r.shield),c=!Jm(),l=null,h=rf(n,{label:`${r.name}\u7684 3D \u6A21\u578B\uFF0C\u62D6\u52A8\u65CB\u8F6C`,floor:!1,tilt:.2,tilts:[-1.3,1.3],yaw:.55,step(S,P){c&&!P.drag()&&(P.yaw+=S*.55),l?.step(S)}}),f=zr(S=>`${t}/t${S}.webp?v=${s.fp}`,h.gl.capabilities.getMaxAnisotropy()),u=new H(9,9,9),d=new H(-9,-9,-9),m=new H,x=new wn,p=a?null:e0(o,S=>bs(s.mats[S.mat],f.get,s.det),S=>`${t}/fire${S}.webp?v=${s.fp}`),g=(S,P)=>{for(let R=0;R<P.n;R++)m.fromArray(P.pos,R*3),S&&m.applyMatrix4(S),u.min(m),d.max(m)};if(a)for(let S of o.g)o.h.parts?.[S.pt].o||(x.add(eo(new Ye(fi(S,!1),bs(s.mats[S.mat],f.get,s.det)))),g(null,S));let _=a?!1:(S=>S[5]-S[2]>Math.max(S[3]-S[0],S[4]-S[1])*1.6||(o.h.it?.place||o.h.it?.wield)&&S[4]-S[1]<.5*Math.min(S[3]-S[0],S[5]-S[2]))(o.h.it?.bb||[0,0,0,1,1,1]),w=_?new Gt().makeRotationZ(-.5).multiply(new Gt().makeRotationX(-Math.PI/2)):new Gt;if(p){p.still(w);for(let S of p.list)x.add(S.o),S.o.visible&&g(S.o.matrix,S.g);if(l=p.fire){l.o.matrix.copy(p.head),l.o.matrixWorldAutoUpdate=!0,x.add(l.o);let S=new H(0,.8,0).transformDirection(w.clone().invert()).multiplyScalar(.8);m.set(...o.h.it.fire).add(S),u.min(m),d.max(m),await l.ready}}let b=u.clone().add(d).multiplyScalar(-.5),A=d.clone().sub(u),M=1/Math.max(A.x,A.y,A.z,.08);x.position.copy(b);let v=new wn;if(v.add(x),_){v.rotation.set(-Math.PI/2,0,0);let S=new wn;S.add(v),S.rotation.z=-.5;let P=new wn;P.add(S),P.scale.setScalar(M),h.turn.add(P)}else v.scale.setScalar(M),h.turn.add(v);if(h.want={y:0,h:1.16,w:.58},h.view={...h.want},h.free=()=>f.dispose(),await f.ready(),h.dead)throw 0;return h.show(),{cv:h.cv,toggleSpin(){return c=!c,h.wakeUp(),c},togglePause:h.pause,reset(){h.yaw=.55,h.tilt=.2,h.vel=0,h.fit(),h.redraw()},snap:h.snap,dispose:h.dispose,S:h}}var n0=(n,t)=>{let e=t<1.4?Math.exp(-t*4.2):0,i=1-e*.16*Math.cos(t*22),s=(2-i)**.5;return n.makeScale(s,i,s).setPosition(0,t<.42?Math.sin(t/.42*Math.PI)*.1:0,0)};async function XM(n,{url:t,id:e}){let i=Nc(await fetch(t).then(N=>{if(!N.ok)throw N.status;return N.arrayBuffer()})),{h:s,g:r,lid:a}=i.rat(e),o=Km(s.bones.map(N=>N.slice(0,4))),c=zo(s.brow),l=new jr({seed:2.4}),h={},f=new sa(o.at),u="idle",d=0,m=0,x=rf(n,{label:"3D \u9F20\u4EBA\u6A21\u578B\uFF0C\u62D6\u52A8\u65CB\u8F6C\uFF0C\u70B9\u4E00\u4E0B\u6233\u5B83",yaw:.25,click:()=>D.setPose("poke"),step(N){m+=N;let I=0;for(;m>=1/60&&I++<4;)m-=1/60,d+=((u==="walk"?2:0)-d)*Math.min(1,1/60*8),d<.01&&(d=0),l.step(1/60,{speed:d}),f.step(1/60,l,d);I>4&&(m=0),h.step(N)}});Object.assign(h,Qm(x,c,l));let p=ko(c,{lid:a}),g=zr(i.tex,x.gl.capabilities.getMaxAnisotropy()),_=new Map,w=1.1,b=.5;for(let N of r){if(N.name.endsWith("0"))continue;let I=N.name.startsWith("fur");!I&&!_.has(N.mat)&&_.set(N.mat,bs(i.mats[N.mat],g.get)),x.scene.add(o.skin(I?ia(N):fi(N,!0),I?p:_.get(N.mat)));for(let B=0;B<N.n;B+=5)w=Math.max(w,N.pos[B*3+1]+.04),b=Math.max(b,Math.abs(N.pos[B*3])+.1)}let A=N=>new Re(...s.bones[N].slice(7)),M=[A(5),A(6)],v=l.ext,S=new Re;l.ext=N=>{v(N);let I=Math.sin(N.phase)*N.moving*.6;for(let[B,U,L]of[[5,0,1],[7,0,-1],[6,1,1],[8,1,-1]]){let k=M[U];N.q[B].set(k.x,L*k.y,L*k.z,k.w),U||N.q[B].multiply(S.setFromAxisAngle(jm,I*L))}},x.want={y:w/2,h:w*1.13,w:b},x.view={...x.want};let P=new Gt,R=new Gt;if(x.sync=()=>{n0(P,h.hit).premultiply(x.turn.matrixWorld),R.copy(P).multiply(l.root);for(let N=0;N<22;N++)o.node[N].matrixWorld.copy(R).multiply(l.g[N]);f.write(o.node,R)},x.free=()=>{h.off(),p.dispose();for(let N of _.values())N.dispose();g.dispose()},await g.ready(),x.dead)throw 0;let D={setPose(N){N==="poke"?h.poke():(u=N==="walk"?N:"idle",h.angry=N==="mad"),x.wakeUp()},togglePause:x.pause,snap:x.snap,cv:x.cv,dispose:x.dispose,S:x,mind:h};return x.show(),D}async function YM(n,{base:t="m3d",v:e}={}){let i=await $m(t,e),s=await sf(t,i,"bare",!0),r=Km(i.bones),a=zo(s.h.brow),o=new jr({seed:2.4}),c={},l="idle",h=0,f=0,u=0,d=rf(n,{label:"3D \u9F20\u4EBA\u8BD5\u8863\u95F4\uFF0C\u62D6\u52A8\u65CB\u8F6C\uFF0C\u70B9\u4E00\u4E0B\u6233\u5B83",click:()=>we.setPose("poke"),yaw:.32,step($){m+=$;let Ut=0;for(;m>=1/60&&Ut++<4;)m-=1/60,te(1/60);Ut>4&&(m=0),c.step($),L?.P.fire&&(L.P.fire.tall(d.cv.height),L.P.fire.step($,x.set(Math.sin(d.yaw),0,Math.cos(d.yaw)).multiplyScalar(f)))}}),m=0,x=new H,p=zr($=>`${t}/t${$}.webp?v=${i.fp}`,Math.min(8,d.gl.capabilities.getMaxAnisotropy())),g=new Map,_=$=>(g.has($)||g.set($,bs(i.mats[$],p.get,i.det)),g.get($)),w=lp(),b=$=>{let Ut=$.mat+"/"+$.cape,F=$.cape>1?.007:0;g.has(Ut)||g.set(Ut,bs(i.mats[$.mat],p.get,i.det,{D:w,deep:F}));let ue=r.skin(fi($,!0),g.get(Ut));return ue.customDepthMaterial=w.depth(F),ue};Object.assign(c,Qm(d,a,o));let A=new pe,M=new pe,v=ko(a,{lid:A,belly:M}),S=s.g.map($=>{let Ut=r.skin(ia($),v);return d.scene.add(Ut),{g:$,s:Ut}}),P=S.filter($=>$.g.name==="skin"),R={skin:P.map($=>$.g),more:S.filter($=>$.g.name!=="skin").map($=>$.g)},D=S.filter($=>$.g.name==="brow").map($=>$.g),N=P.map($=>$.s.geometry.index),I=$=>{let Ut=i.furs[$]||i.furs[0];A.setRGB(...Ut.rgb.map(F=>.8*F**2.2)),M.setRGB(...Ut.rgb);for(let{g:F,s:ue}of S)if(F.fur){let It=ue.geometry.attributes.aCol;It.array=F.fur[$]||F.fur[0],It.needsUpdate=!0}d.redraw()};I(0);let B=new Map,U=new Map,L=null,k=null,K=null,V=[null,null],Q=new sa(r.at,{arms:!0}),rt=async($,Ut)=>(U.has($)||U.set($,sf(t,i,$,Ut).catch(F=>{throw U.delete($),F})),U.get($));function ht(){let $=[...B.values()].filter(It=>!It.shield),Ut=Wm(R,[...B.values()]);P.forEach((It,kt)=>{It.s.geometry.setIndex(Ut.skin[kt]===It.g.idx?N[kt]:Lc(Ut.skin[kt],It.g.n))});for(let It of $)It.g.forEach((kt,J)=>{let Nt=It.m[J];Nt.visible=!kt.off,Nt.draw!==kt.draw&&(Nt.draw=kt.draw,Nt.geometry.setIndex(kt.draw===kt.idx?Nt.full:Lc(kt.draw,kt.n))),Nt.geometry.attributes.position.needsUpdate=!0,Nt.geometry.attributes.normal.needsUpdate=!0});let F=$.some(It=>It.it.ears),ue=$.some(It=>It.it.mask);for(let{g:It,s:kt}of S)It.name==="ear"?kt.visible=!F:It.name==="whisk"?kt.visible=!ue:It.name==="brow"&&(kt.visible=!ue&&!$.some(J=>J.it.brow?.[It===D[0]?0:1]));o.dress(Ut),k=[...B.values()].find(It=>It.shield)||null,k&&(K=new Gt().makeRotationX(Ut.back.lean).setPosition(0,Ut.back.y,-Ut.back.off).multiply(new Gt().makeRotationY(Math.PI))),Tt()}function Tt(){let $=1.12,Ut=.5;for(let kt of B.values())if(!kt.it.shield){for(let J of kt.g)if(!J.off)for(let Nt=0;Nt<J.n;Nt+=9)$=Math.max($,J.pos[Nt*3+1]+.03),Ut=Math.max(Ut,Math.abs(J.pos[Nt*3])+.1)}let F=L?.to?L:null,ue=[...V,L&&!L.to?L:null].filter(Boolean),It=F?[F,...ue]:ue;if(It.length){let kt=new jr({seed:2.4,...o.gown}),J=new H,Nt=new Gt,Rt=F?.it||null,Ft=l==="swing"&&Rt,C=Ft&&Rt.place,T=Math.ceil(60*(C?Math.min(2.2,Fu(Rt)):Ft?1.2:1.5));for(let ot of ue)kt.hang(ot.it.hang.slot,ot.it);kt.take(Rt);let Y=0;for(let ot=0;ot<T;ot++)if(kt.step(1/60,C?{act:yc(Rt,ot/60)}:Ft?Ju(ot/60,...at(Rt)):{}),!(ot<T*(Ft?0:.8)||ot%3))for(let nt of It){let gt=kt.item===nt.it?kt.held:kt.hungAt(nt.it.hang?.slot);if(!gt)continue;let st=nt.it.bb;for(let j=0;j<8;j++)J.set(st[j&1?3:0],st[j&2?4:1],st[j&4?5:2]).applyMatrix4(gt),$=Math.max($,J.y+.04),Y=Math.max(Y,Math.hypot(J.x,J.z)+.05);nt.it.fire&&(J.set(...nt.it.fire).applyMatrix4(gt),$=Math.max($,J.y+(Ft?.5:.95)),Y=Math.max(Y,Math.hypot(J.x,J.z)+.2))}Ut=Math.max(Ut,Math.min(Y,Ft?1.25:.95))}d.want={y:$/2,h:$*1.13,w:Ut}}let Z=()=>V.find($=>$&&$===ut)||V.find(Boolean)||null,at=$=>$?.wield?[$.wind,$.swing]:[.12,.348],ut=null,Dt=$=>{let Ut=B.get($);if(Ut){for(let F of Ut.m)F.removeFromParent(),F.geometry.dispose();B.delete($)}},tt=()=>{if(!L)return;let $=L;L=null,$.P.free(),o.drawSlot=-1,o.take(null),$.it.hang&&o.hung[$.it.hang.slot]?.it===$.it&&o.hang($.it.hang.slot,null)},mt=$=>{let Ut=V[$];Ut&&(V[$]=null,Ut.P.free(),o.hang($,null))},Zt=new H,Pt=new Re;function te($){h+=$,f+=((l==="walk"?2:0)-f)*Math.min(1,$*8),f<.01&&(f=0);let Ut={speed:f},F=L?.it;if(L&&L.u!==L.to){let ue=F.hang.slot;L.u=Ci(L.u+(L.to?$:-$)/Vu(ue),0,1),L.to&&L.u>.9999&&(L.u=1),o.carry(F,L.u,!L.to),h=0,L.u===0&&(V[ue]=ut=L,L=null)}l==="swing"&&(!L||L.u===1)&&(F?.place?Ut={speed:0,act:yc(F,h)}:Ut={speed:0,...Ju(h,...at(F))}),o.eye=Zt.copy(d.cam.position).setY(d.cam.position.y-.55).normalize().applyAxisAngle(t0,-d.yaw).applyQuaternion(Pt.setFromRotationMatrix(o.root).invert()),o.shieldUp=!!k&&l==="swing"&&(!F||F.wield===1||F.wield===3),o.step($,Ut),Q.step($,o,f)}let ce=new Gt,Xt=new Gt,Ne=new Gt,ye=new Gt,Te=li(113*Math.PI/180).multiply(li(-Math.PI/2));d.sync=()=>{n0(ce,c.hit).premultiply(d.turn.matrixWorld),Xt.copy(ce).multiply(o.root);for(let $=0;$<22;$++)r.node[$].matrixWorld.copy(Xt).multiply(o.g[$]);Q.write(r.node,Xt),w.set(Tm(o),Xt);for(let $ of[L,...V])if($){let Ut=o.item===$.it,F=Ut?o.held:o.hungAt($.it.hang.slot);F&&$.P.put(F,ce,{live:Ut?o.live:null,chain:o.dangles.get($.it),aiming:Ut&&o.aimKind===3,left:ye.multiplyMatrices(o.handL,Te)})}if(k){o.shieldInHand?Ne.copy(Xt).multiply(o.shield):Ne.copy(Xt).multiply(o.g[2]).multiply(K);for(let $ of k.m)$.matrixWorld.copy(Ne)}};let ie=$=>($.matrixAutoUpdate=$.matrixWorldAutoUpdate=!1,eo($)),Ie=0,Ce=()=>we.onchange?.(),we={items:i.items,furs:i.furs,async equip($){let Ut=i.items[$];if(!Ut||Ut.k==="wear_other")return!1;let F=++Ie;if(B.has($))return Dt($),ht(),d.redraw(),!1;if(L?.id===$)return tt(),Tt(),d.redraw(),Ce(),!1;let ue=V.findIndex(It=>It?.id===$);if(ue>=0)return mt(ue),Tt(),d.redraw(),Ce(),!1;if(Ut.k==="wear"){let It=await rt($,!Ut.shield);if(d.dead||B.has($))return B.has($);for(let[J,Nt]of[...B])Nt.it.slots.some(Rt=>Ut.slots.includes(Rt))&&Dt(J);let kt=It.w??={id:$.slice(5),slot:Ut.slot,it:Ut,shield:!!Ut.shield,cover:It.h.cover,parts:It.h.parts,g:It.g};if(kt.m=It.g.map(J=>{let Nt=Ut.shield?ie(new Ye(fi(J,!1),_(J.mat))):J.cape?b(J):r.skin(fi(J,!0),_(J.mat));return Nt.visible=!1,Nt.full=Nt.geometry.index,Nt.draw=J.idx,d.scene.add(Nt),Nt}),B.set($,kt),await p.ready(),d.dead||!B.has($))return!1;for(let J of kt.m)J.visible=!0;ht()}else{let It=await rt($,!1);if(d.dead||F!==Ie)return!1;let kt=e0(It,Nt=>_(Nt.mat),Nt=>`${t}/fire${Nt}.webp?v=${i.fp}`);if(await Promise.all([p.ready(),kt.fire?.ready]),d.dead||F!==Ie)return kt.free(),!1;tt();let J=L={id:$,it:It.h.it,u:1,to:1,P:kt};for(let Nt of J.P.list)d.scene.add(Nt.o);kt.fire&&d.scene.add(kt.fire.o),o.take(J.it),h=0;for(let Nt=0;Nt<40;Nt++)te(1/60);Tt()}return d.redraw(),Ce(),!0},clearAll(){for(let $ of[...B.keys()])Dt($);tt(),mt(0),mt(1),ht(),d.redraw(),Ce()},equipped:()=>[...B.keys(),...[L,...V].filter(Boolean).map($=>$.id)],stow(){if(L&&L.to===0)L.to=1;else if(L){if(!L.it.hang)return;V[L.it.hang.slot]&&mt(L.it.hang.slot),L.to=0,l==="swing"&&(l="idle")}else{let $=Z();if(!$)return;V[$.it.hang.slot]=null,L=$,$.to=1}h=0,Tt(),d.wakeUp(),Ce()},pose:()=>c.angry?"mad":l,onchange:null,stowable:()=>L?L.to===0?"draw":L.it.hang?"stow":"":Z()?"draw":"",setFur:I,setPose($){if($==="poke"){c.poke(),d.wakeUp();return}$==="swing"&&!L&&Z()?we.stow():$==="swing"&&L&&(L.to=1),l=$==="walk"||$==="swing"?$:"idle",c.angry=$==="mad",h=0,Tt(),d.wakeUp(),Ce()},togglePause:d.pause,snap:d.snap,cv:d.cv,dispose:d.dispose,S:d,mover:o,mind:c};return d.free=()=>{c.off(),p.dispose(),v.dispose(),w.free();for(let $ of g.values())$.dispose()},ht(),d.view={...d.want},d.show(),we}var i0={tenant0:"\u4F43\u519C",citizen0:"\u5E02\u6C11",tenant1:"\u6234\u515C\u5E3D\u7684\u4F43\u519C",guard:"\u536B\u5175",lord:"\u9886\u4E3B",noble1:"\u8D35\u65CF",merchant1:"\u5546\u4EBA",citizen1:"\u6234\u7EFF\u5E3D\u7684\u5E02\u6C11"},ZM=["tenant0","citizen0","tenant1","guard","lord","noble1","merchant1","citizen1"],s0="ratfolk-grudge",_n=(n,t,e)=>n<t?t:n>e?e:n,We=(n,t)=>n+Math.random()*(t-n),JM=()=>{try{return JSON.parse(localStorage.getItem(s0))||{}}catch{return{}}},$M=n=>{try{localStorage.setItem(s0,JSON.stringify(n))}catch{}};async function kT(n,{url:t,say:e}){let i=matchMedia("(prefers-reduced-motion:reduce)").matches,s=matchMedia("(max-width:760px)").matches,r=document.createElement("canvas");r.setAttribute("aria-hidden","true");let a=new Fr({canvas:r,alpha:!0,antialias:!0,powerPreference:"high-performance"});a.outputColorSpace=pn,a.toneMapping=Fn,a.shadowMap.enabled=!0,a.shadowMap.type=ts;let o=await fetch(t).then(y=>{if(!y.ok)throw y.status;return y.arrayBuffer()}),c=Nc(o),l=zr(c.tex,s?2:4),h=new Map,f=y=>(h.has(y)||h.set(y,bs(c.mats[y],l.get)),h.get(y)),u=new Os,d=new mn(24,1,.1,30),m=ec(u,{shadow:s?1024:2048}),x=JM(),p=[],g=new H(0,.82,.04);for(let y of ZM){let{h:G,g:dt,lid:pt}=c.rat(y),Bt=zo(G.brow),ae=ko(Bt,{lid:pt}),Jt=W=>(W.castShadow=W.receiveShadow=!0,W.frustumCulled=!1,W),Yt=G.bones.map(()=>new Qi),De=[],Ae=[];G.bones.forEach((W,q)=>{let X=new H(W[1],W[2],W[3]);W[0]>=0&&(X.add(Ae[W[0]]),Yt[W[0]].add(Yt[q])),Ae.push(X),De.push(new Gt().makeTranslation(-X.x,-X.y,-X.z))});let kn=G.bones.map(W=>new Re(W[7],W[8],W[9],W[10])),sn=new wn,Ve=new ms(Yt,De);sn.add(Yt[0]),u.add(sn),G.bones.forEach((W,q)=>{Yt[q].position.set(W[4],W[5],W[6]),Yt[q].quaternion.copy(kn[q])});let Ue=new H(9,9,9),Oe=new H(-9,-9,-9),rn=new H;for(let W of dt)if(W.name==="cap")for(let q=0;q<W.n;q++)rn.fromArray(W.pos,q*3),Ue.min(rn),Oe.max(rn);let yn=Ue.clone().add(Oe).multiplyScalar(.5),Je=new wn,Mn=[],ei=[];Je.position.copy(yn).sub(Ae[4]),Yt[4].add(Je);for(let W of dt){let q=W.name.startsWith("fur"),X=q?ia(W):fi(W,!0),xt=q?ae:f(W.mat),Et=Jt(new ps(X,xt));if(Et.bind(Ve,new Gt),sn.add(Et),W.name.endsWith("0")&&ei.push(Et),W.name.endsWith("1")&&Mn.push(Et),W.name==="cap"){Mn.push(Et);let _t=Jt(new Ye(X,xt));_t.position.copy(yn).negate(),Je.add(_t)}}let E={m:Je,rest:Je.position.clone(),hh:(Oe.y-Ue.y)/2,on:!0,v:new H,w:new H,still:0,don:1,p0:new H,q0:new Re,show(){let W=E.on&&E.don>=1;for(let q of Mn)q.visible=W;for(let q of ei)q.visible=!W;Je.visible=!W&&sn.visible}};p.push({id:y,u:Bt,hat:E,mode:"stand",A:new H,B:new H,vA:new H,vB:new H,tw:0,vt:0,f:0,t:0,rest:0,think:0,walk:0,gait:0,combo:0,lastHit:-9,look:null,la:0,lb:0,glare:0,gl:0,gn:null,bones:Yt,base:kn,root:sn,s:1,ph:We(0,9),yaw:0,pit:0,vy:0,vp:0,ey:0,ep:0,gy:We(-.7,.7),gp:0,blink:We(1,4),bt:-1,mad:x[y]?.8:0,hit:9,hx:0,hz:0,alarm:0,wake:9e9,glance:0,tgt:new H,hd:new H})}let _=n.parentElement,w=0,b=0,A=0,M=0,v=!1,S=new H,P=new H,R={wide:[[-2.72,-.5],[-2.02,-.1],[-1.32,-.42],[-.66,.1],[.06,.4],[.82,.1],[1.5,-.38],[2.2,-.08]],tall:{lord:[.02,.5],guard:[-.7,.2],noble1:[.74,.16],tenant1:[-.38,-.55],merchant1:[.42,-.55],citizen0:[-1.1,-.6],citizen1:[1.14,-.6]}};function D(){let y=n.clientWidth,G=n.clientHeight,dt=Math.max(0,Math.round(n.getBoundingClientRect().top-_.getBoundingClientRect().top)),pt=Math.max(0,Math.round(_.getBoundingClientRect().bottom-n.getBoundingClientRect().bottom));if(!y||!G||y===w&&G===b&&dt+pt===A)return;w=y,b=G,A=dt+pt,r.style.cssText=`top:${-dt}px;height:${G+dt+pt}px`,a.setPixelRatio(M?1:Math.min(devicePixelRatio||1,s?1.75:2)),a.setSize(y,G+dt+pt,!1);let Bt=y/G;v=Bt<1.7,d.aspect=Bt,p.forEach((Yt,De)=>{let Ae=v?R.tall[Yt.id]:R.wide[De];Yt.root.visible=!!Ae,Yt.hat.show(),Ae&&(Yt.ox=Ae[0],Yt.oz=Ae[1],(Yt.x===void 0||Yt.mode==="stand"&&Yt.hat.on)&&(Yt.x=Ae[0],Yt.z=Ae[1]))});let ae=v?1.5:1.36,Jt=Math.max(ae/2/Math.tan(d.fov*Math.PI/360),v?1.8/2/Math.tan(d.fov*Math.PI/360)/Bt:0);S.set(0,v?.6:.56,0),P.set(S.x,v?1.5:1.02,Jt+(v?.35:.3)),d.setViewOffset(y,G,0,-dt,y,G+dt+pt),d.updateProjectionMatrix()}{let y=new ResizeObserver(D);y.observe(n),y.observe(_)}D();let N=new ne(0,.1),I=new H,B=new Ao,U=-9,L=0,k=new ne,K=null,V=y=>{let G=r.getBoundingClientRect();N.set((y.clientX-G.left)/G.width*2-1,1-(y.clientY-G.top)/G.height*2),U=L};addEventListener("pointermove",V,{passive:!0}),addEventListener("pointerdown",V,{passive:!0});let Q=()=>{B.setFromCamera(N,d);let y=null,G=9e9,dt=new Oi;for(let pt of p)if(pt.root.visible&&pt.mode!=="rush")for(let[Bt,ae]of[[1,.29],[0,.31]]){rt(pt)?dt.center.copy(Bt?pt.B:pt.A):dt.center.set(pt.root.position.x,Bt?.9:.45,pt.root.position.z),dt.radius=ae;let Jt=B.ray.intersectSphere(dt,I);if(Jt){let Yt=Jt.distanceTo(d.position);Yt<G&&(G=Yt,y={r:pt,head:!!Bt,x:Jt.x,y:Jt.y})}}return y},rt=y=>y.mode==="held"||y.mode==="fly"||y.mode==="up",ht=!1,Tt=0,Z=0,at=null,ut=null,Dt=0,tt=y=>i0[y.id],mt={lord:"\u738B\u51A0",guard:"\u5934\u76D4",tenant0:"\u8349\u5E3D",tenant1:"\u515C\u5E3D"},Zt=y=>{ht=!0,e(y)},Pt=y=>{for(let G of p){if(G===y)continue;let dt=Math.hypot(G.x-y.x,G.z-y.z);G.look=y,G.la=L+.08+dt*.07,G.lb=G.la+We(.7,1.2),G.glare=G.lb+2.6}},te=y=>{let G=(x[y.id]||0)+1;return x[y.id]=G,$M(x),G},ce=(y,G,dt,pt)=>{let Bt=y.hat;Bt.on&&(Bt.on=!1,Bt.don=1,Bt.still=0,u.attach(Bt.m),Bt.v.set(G,dt,pt),Bt.w.set(We(-9,-3),We(-4,4),-G*3+We(-3,3)),y.think=L+We(1.6,2.6))},Xt=(y,G,dt,pt,Bt,ae,Jt)=>{if(!rt(y)){let Yt=y.root.position;y.A.set(Yt.x,Math.max(.2,Yt.y+.2),Yt.z),y.B.set(Yt.x,y.A.y+.64,Yt.z+.02),y.tw=y.root.rotation.y,y.f=0}y.mode="fly",y.t=0,y.rest=0,y.vA.set(G,dt,pt),y.vB.set(Bt,ae,Jt),y.vt=We(-2,2)},Ne=y=>{Tt+=y,Tt>=10&&!Z&&!i&&Ut()};function ye(y){let G=y.r,dt=te(G);G.combo=L-G.lastHit<2.6?G.combo+1:1,G.lastHit=L,G.hit=0,G.hx=_n((G.root.position.x-y.x)*3,-1,1),Pt(G);let pt=mt[G.id]||"\u5E3D\u5B50",Bt=G.hx*1.5||We(-.5,.5);rt(G)?(Xt(G,Bt*.6,1.6,-.4,Bt,2.6,-.8),Zt(`${tt(G)}\u90FD\u8EBA\u4E0B\u4E86\u4F60\u8FD8\u6253\uFF0C${dt} \u7B14\u4E86\u3002`)):y.head&&G.hat.on?(ce(G,Bt*1.3,We(3,3.8),We(-.7,.5)),Zt(`${tt(G)}\u7684${pt}\u98DE\u4E86\u3002`)):G.combo>1||!G.hat.on?(Xt(G,Bt*.2,.9,.5,Bt,1.5,-3),Zt(dt<4?`${tt(G)}\u88AB\u4F60\u6482\u5012\u4E86\u3002`:`${tt(G)}\u53C8\u88AB\u6482\u5012\u4E86\uFF0C${dt} \u7B14\u90FD\u8BB0\u7740\u3002`)):Zt(dt===1?`${tt(G)}\u8BB0\u4F4F\u4F60\u4E86\u3002`:`${tt(G)}\uFF1A\u53C8\u662F\u4F60\u3002`),Ne(1.3)}let Te=new H,ie=new H,Ie=()=>{let y=ut.h.r;ut.used=!0,!(y.mode==="rush"||Z)&&(Xt(y,0,0,0,0,0,0),y.mode="held",at=y,y.hz=Math.max(y.B.z,.55),Te.copy(y.B),ie.set(0,0,0),y.hit=9,te(y),Pt(y),r.style.cursor="grabbing",Zt(`${tt(y)}\u88AB\u4F60\u62CE\u8D77\u6765\u4E86\u3002`))},Ce=()=>{let y=at;if(at=null,!y)return;r.style.cursor="",ie.clampLength(0,6.5),y.mode="fly",y.t=0,y.rest=0;let G=ie.length();y.vB.set(ie.x,ie.y,G>1?-1.1:0),y.vA.set(ie.x*.65,ie.y*.7,G>1?-1:0),y.vt=ie.x*-1.2,Dt=0,y.thrown=G>1.6?L:-9,G>1.6?(Zt(`${tt(y)}\u98DE\u51FA\u53BB\u4E86\u3002`),Ne(1.6)):Ne(.4)};r.addEventListener("pointermove",y=>{if(at||ut){if(ut&&!ut.used){let G=Math.abs(y.clientX-ut.x),dt=Math.abs(y.clientY-ut.y);Math.hypot(G,dt)>8&&(y.pointerType==="touch"&&dt>G?ut=null:Ie())}return}y.pointerType==="mouse"&&(r.style.cursor=Q()?"grab":"")},{passive:!0}),r.addEventListener("pointerdown",y=>{if(y.button||Z)return;V(y);let G=Q();if(!G)return;ut={h:G,x:y.clientX,y:y.clientY,used:!1};try{r.setPointerCapture(y.pointerId)}catch{}let dt=ut;setTimeout(()=>{ut===dt&&!dt.used&&Ie()},190)}),r.addEventListener("pointerup",y=>{let G=ut;if(ut=null,at)return Ce();G&&!G.used&&!Z&&ye(G.h)}),r.addEventListener("pointercancel",()=>{ut=null,Ce()}),r.addEventListener("touchmove",y=>{at&&y.cancelable&&y.preventDefault()},{passive:!1}),r.addEventListener("contextmenu",y=>{(at||ut)&&y.preventDefault()});let we=document.createElement("div");we.className="jail",we.setAttribute("aria-hidden","true"),_.append(we);let $={lord:[0,.98,0],guard:[-.5,1.08,0],noble1:[.52,1.1,.02],tenant1:[-.92,1.4,0],merchant1:[.94,1.42,0],citizen0:[-.27,1.62,.24],citizen1:[.3,1.66,.25],tenant0:[-.7,1.75,.3]};function Ut(){Z=L||.001,Tt=0,ut=null,Ce(),Zt(p.find(y=>y.id==="guard").mode==="stand"?"\u536B\u5175\uFF1A\u6309\u4F4F\u5B83\uFF01":"\u5168\u9547\uFF1A\u6309\u4F4F\u5B83\uFF01"),p.forEach(y=>{y.rd=y.id==="guard"?.45:.6+Math.abs(y.x)*.12+We(0,.12)})}let F=y=>{let G=L-Z,dt=F.n||0;if(G>2.5&&dt<1&&(F.n=1,we.textContent="\u4F60\u88AB\u6309\u4F4F\u4E86\u3002",we.classList.add("on")),G>4&&dt<2){F.n=2,we.textContent="\u5173\u4E09\u5929\u3002";for(let pt of p){pt.mode="stand",pt.x=pt.ox,pt.z=pt.oz,pt.f=0,pt.yaw=pt.pit=pt.vy=pt.vp=0,pt.hit=9,pt.combo=0;let Bt=pt.hat;Bt.on=!0,Bt.don=1,pt.bones[4].add(Bt.m),Bt.m.position.copy(Bt.rest),Bt.m.quaternion.identity(),Bt.m.scale.setScalar(1)}}G>5.5&&(F.n=0,Z=0,Tt=0,we.classList.remove("on"),Zt("\u653E\u4F60\u51FA\u6765\u4E86\u3002\u5B83\u4EEC\u53EF\u6CA1\u5FD8\u3002"))},ue=0,It=p.filter(y=>x[y.id]),kt=new Re,J=new Wn,Nt=new H,Rt=new H,Ft=(y,G,dt,pt,Bt)=>{J.set(dt,pt,Bt),y.bones[G].quaternion.copy(y.base[G]).multiply(kt.setFromEuler(J))};function C(y){L+=y;let G=L-U;k.x+=((G<4?N.x:Math.sin(L*.13)*.5)-k.x)*Math.min(1,y*2),k.y+=((G<4?_n(N.y,-1,1.5):0)-k.y)*Math.min(1,y*2);let dt=_n(-n.getBoundingClientRect().top/innerHeight,-1,1);d.position.set(P.x+k.x*.34,P.y-k.y*.1+Math.max(0,dt)*.5,P.z),d.lookAt(S),d.updateMatrixWorld(),B.setFromCamera(N,d);let pt=(2.1-B.ray.origin.z)/B.ray.direction.z;Nt.copy(B.ray.direction).multiplyScalar(pt).add(B.ray.origin);let Bt=Nt.clone();if(G>6&&Bt.set(d.position.x,d.position.y-.15-Math.max(0,dt)*1.4,d.position.z),Z&&F(),Tt=Math.max(0,Tt-y*.22),ue>.001&&(ue*=Math.exp(-y*7),d.position.x+=Math.sin(L*71)*ue,d.position.y+=Math.cos(L*83)*ue,d.updateMatrixWorld()),at){B.setFromCamera(N,d);let ae=(at.hz-B.ray.origin.z)/B.ray.direction.z;Nt.copy(B.ray.direction).multiplyScalar(ae).add(B.ray.origin),Nt.y=Math.max(Nt.y,.3),Rt.copy(Nt).sub(Te),y>0&&ie.lerp(Rt.divideScalar(y),1-Math.exp(-y*16)),Te.copy(Nt)}for(let ae=Math.ceil(y/.0125),Jt=0;Jt<ae;Jt++)O(y/ae);for(let ae of p)ae.root.visible&&(et(ae,y),ct(ae,y,Bt,G))}let T=.2,Y=.25,ot=.64,nt=new H,gt=new H,st=new H,j=new Re,it=y=>(P.z-y)*Math.tan(d.fov*Math.PI/360)*d.aspect,yt=(y,G,dt)=>{let pt=Math.max(it(y.z)-dt,.5);y.x>pt&&(y.x=pt,G.x>0&&(G.x*=-.45)),y.x<-pt&&(y.x=-pt,G.x<0&&(G.x*=-.45)),y.z>1.25&&(y.z=1.25,G.z=Math.min(0,G.z)),y.z<-1.3&&(y.z=-1.3,G.z=Math.max(0,G.z))},Ot=(y,G,dt,pt,Bt)=>{if(G.y>=pt)return;G.y=pt;let ae=-dt.y;ae>0&&(dt.y=ae>.9?ae*.34:0);let Jt=Math.exp(-Bt*(ae>.9?14:7));dt.x*=Jt,dt.z*=Jt,y.vt*=Jt,ae>2.6&&(y.hit=Math.min(y.hit,.12),ae>3.2&&(ue=Math.max(ue,.012),ce(y,dt.x*.7+We(-.6,.6),We(1.6,2.6),dt.z*.6+We(-.3,.6))))};function O(y){for(let G of p){if(G.mode==="held"||G.mode==="fly"){let pt=G.mode==="held";nt.copy(G.A),gt.copy(G.B),G.vA.y-=8.5*y,pt||(G.vB.y-=8.5*y),pt&&(st.copy(Te).sub(G.B).multiplyScalar(18),st.clampLength(0,11),G.vB.copy(st),G.vA.multiplyScalar(Math.exp(-y*1.6))),G.A.addScaledVector(G.vA,y),G.B.addScaledVector(G.vB,y),st.copy(G.B).sub(G.A);let Bt=st.length()||1,ae=(Bt-ot)/Bt;pt?G.A.addScaledVector(st,ae):(G.A.addScaledVector(st,ae*.5),G.B.addScaledVector(st,-ae*.5)),y>0&&(G.vA.copy(G.A).sub(nt).divideScalar(y),G.vB.copy(G.B).sub(gt).divideScalar(y)),Ot(G,G.A,G.vA,T,y),pt||Ot(G,G.B,G.vB,Y,y),pt||(yt(G.A,G.vA,.2),yt(G.B,G.vB,.2)),G.tw+=G.vt*y;for(let Jt of p){if(Jt===G||!Jt.root.visible||Jt.mode==="rush"||Jt.mode==="held")continue;let Yt=rt(Jt);for(let[De,Ae,kn]of[[G.A,G.vA,T],[G.B,G.vB,Y]])for(let sn of[0,1]){Yt?st.copy(sn?Jt.B:Jt.A):st.set(Jt.root.position.x,sn?.84:.3,Jt.root.position.z),st.subVectors(De,st);let Ve=kn+(sn?.22:.2),Ue=st.length();if(Ue>Ve||Ue<1e-4)continue;st.divideScalar(Ue);let Oe=Ae.length(),rn=-Ae.dot(st);if(!Yt&&!pt&&Oe>1.5&&rn>.6){Xt(Jt,Ae.x*.35,.7,Ae.z*.35-.2,Ae.x*.75,1.3,Ae.z*.75-.5),Jt.hit=0,Jt.hx=0,Jt.thrown=G.thrown,te(Jt),Oe>2.6&&ce(Jt,Ae.x*.5,We(2,3),We(-.4,.6)),Ae.multiplyScalar(.72),L-G.thrown<3&&(Dt++,Ne(.8),Zt(Dt===1?`${tt(G)}\u649E\u5012\u4E86${tt(Jt)}\u3002`:`\u4E00\u4E0B\u6482\u5012 ${Dt} \u53EA\u3002`));break}Yt&&Jt.mode==="fly"?((sn?Jt.B:Jt.A).addScaledVector(st,-(Ve-Ue)*.5),pt||De.addScaledVector(st,(Ve-Ue)*.5),rn>0&&((sn?Jt.vB:Jt.vA).addScaledVector(st,-rn*.5),pt||Ae.addScaledVector(st,rn*.5))):pt||(De.addScaledVector(st,(Ve-Ue)*.5),rn>0&&Ae.addScaledVector(st,rn))}}}let dt=G.hat;if(!dt.on){let pt=dt.m.position;dt.v.y-=8.5*y,pt.addScaledVector(dt.v,y),yt(pt,dt.v,.12);let Bt=dt.w.length();Bt>.01&&dt.m.quaternion.premultiply(j.setFromAxisAngle(st.copy(dt.w).divideScalar(Bt),Bt*y)),st.set(0,1,0).applyQuaternion(dt.m.quaternion);let ae=1-Math.abs(st.y),Jt=dt.hh+ae*.1;if(pt.y<Jt){pt.y=Jt;let Yt=-dt.v.y;Yt>0&&(dt.v.y=Yt>.6?Yt*.42:0);let De=Math.exp(-y*(Yt>.6?8:3.5));dt.v.x*=De,dt.v.z*=De,dt.w.multiplyScalar(Math.exp(-y*5)),j.setFromUnitVectors(st,nt.set(0,st.y<0?-1:1,0)).multiply(dt.m.quaternion),dt.m.quaternion.slerp(j,1-Math.exp(-y*6))}dt.still=dt.v.length()<.25&&pt.y<Jt+.02?dt.still+y:0}}}function et(y,G){if(y.t+=G,Z&&!(F.n>1)&&L-Z>.35&&(y.mode==="stand"||y.mode==="walk"||y.mode==="pick")&&(y.mode="rush",y.t=0,y.sx=y.x,y.sz=y.z),y.mode==="fly")y.rest=y.vA.length()+y.vB.length()<.5&&y.A.y<.3?y.rest+G:0,(y.rest>(Z?.1:.75)||y.t>7)&&(y.mode="up",y.t=0,y.B0=(y.B0||new H).copy(y.B).sub(y.A).normalize(),y.tw=St(y.tw));else if(y.mode==="up"){let pt=ft(.1,.85,y.t);st.copy(y.B0).lerp(nt.set(0,1,0),pt),st.y<.02&&pt<.5&&(st.y=.02),st.normalize(),y.B.copy(y.A).addScaledVector(st,ot),y.A.y+=(T-y.A.y)*Math.min(1,G*8),y.t>.95&&(y.mode="stand",y.x=y.A.x,y.z=y.A.z,y.f=St(y.tw),y.think=L+We(.25,.7),y.combo=0,y.walk=0)}else if(y.mode==="stand"&&L>y.think&&!Z){let pt=Math.hypot(y.ox-y.x,y.oz-y.z)>.06;(!y.hat.on&&y.hat.still>.3||pt)&&(y.mode="walk",y.t=0)}if(y.mode==="walk"){let pt=y.hat,Bt=!pt.on&&pt.still>.1,ae=Bt?pt.m.position.x:y.ox,Jt=Bt?pt.m.position.z:y.oz,Yt=ae-y.x,De=Jt-y.z,Ae=Math.hypot(Yt,De);if(Ae<(Bt?.34:.03))Bt?(y.mode="pick",y.t=0):(y.x=ae,y.z=Jt,y.mode="stand",y.think=L+.4);else{if(Yt/=Ae,De/=Ae,y.t<7)for(let Oe of p){if(Oe===y||!Oe.root.visible)continue;let rn=y.x-(rt(Oe)?Oe.A.x:Oe.x),yn=y.z-(rt(Oe)?Oe.A.z:Oe.z),Je=Math.hypot(rn,yn);if(Je<.62&&Je>.001&&Ae>.4){let Mn=(.62-Je)/.62*2.2;Yt+=rn/Je*Mn-yn/Je*Mn*.8,De+=yn/Je*Mn+rn/Je*Mn*.8}}let kn=Math.hypot(Yt,De)||1,sn=Math.atan2(Yt,De),Ve=St(sn-y.f);y.f+=_n(Ve,-G*7,G*7);let Ue=Math.min(1,Ae*4+.25)*.95*Math.max(0,Math.cos(Ve));y.x+=Yt/kn*Ue*G,y.z+=De/kn*Ue*G,y.walk+=(1-y.walk)*Math.min(1,G*8),y.gait+=G*11}}else if(y.mode==="pick"){let pt=y.hat;y.t>.42&&!pt.on&&(pt.on=!0,pt.don=0,y.bones[4].attach(pt.m),pt.p0.copy(pt.m.position),pt.q0.copy(pt.m.quaternion)),y.t>1&&(y.mode="stand",y.think=L+.25)}y.mode!=="walk"&&(y.walk*=Math.exp(-G*9),y.mode==="stand"&&Math.hypot(y.ox-y.x,y.oz-y.z)<.1&&(y.f+=St(-y.f)*Math.min(1,G*5)));let dt=y.hat;if(dt.show(),dt.on&&dt.don<1){dt.don=Math.min(1,dt.don+G/.5);let pt=ft(0,1,dt.don);dt.m.position.lerpVectors(dt.p0,dt.rest,pt),dt.m.position.y+=Math.sin(pt*Math.PI)*.16,dt.m.quaternion.copy(dt.q0).slerp(j.identity(),pt)}}function ct(y,G,dt,pt){let Bt=rt(y),ae=y.mode==="rush",Jt=ae?1:Bt?0:x[y.id]?Math.min(1,.78+.06*x[y.id]):0,Yt,De;if(Bt?y.hd.copy(y.B):y.hd.set(y.x,.86*y.s,y.z+.1),Bt)Yt=Math.sin(L*7+y.ph)*.5,De=Math.sin(L*5.3+y.ph)*.25;else if(L<y.wake&&!(U>0))Yt=y.gy+Math.sin(L*.5+y.ph)*.12,De=Math.sin(L*.37+y.ph)*.08;else{let le=!ae&&(at&&at!==y?at:y.look&&y.look!==y&&y.look.mode==="fly"&&L>y.la?y.look:null);ae?Rt.copy(d.position):!y.hat.on&&(y.mode==="walk"||y.mode==="pick")?Rt.copy(y.hat.m.position):le?Rt.copy(le.hd):y.look&&L>y.la&&L<y.lb?Rt.copy(y.look.hd):(Rt.copy(dt),!i&&pt>5&&(y.glance-=G)<0&&(y.glance=We(3,8),y.gl=L+We(.7,1.6),y.gn=p[Math.random()*p.length|0]),y.gl>L&&y.gn!==y&&y.gn.root.visible&&!Jt&&Rt.set(y.gn.x,.8,y.gn.z+.3));let ee=Rt.x-y.hd.x,xe=Rt.y-y.hd.y,Xe=Rt.z-y.hd.z;Yt=St(Math.atan2(ee,Math.abs(y.f)<.3?Math.max(.12,Xe):Xe)-y.f),De=-Math.atan2(xe,Math.hypot(ee,Xe)+.35)}Yt=_n(Yt,-1.15,1.15),De=_n(De,-.42,.4);let Ae=i?60:46,kn=i?16:9.5;y.vy+=((Yt*.86-y.yaw)*Ae-y.vy*kn)*G,y.vp+=((De*.8-y.pit)*Ae-y.vp*kn)*G,y.yaw+=y.vy*G,y.pit+=y.vp*G;let sn=1-Math.exp(-G*22);y.ey+=(_n((Yt-y.yaw)*.9,-.42,.42)-y.ey)*sn,y.ep+=(_n((De-y.pit)*.9,-.3,.3)-y.ep)*sn,y.u.uEye.value.set(y.ey,y.ep),(y.blink-=G)<0&&(y.blink=Math.random()<.15?.22:We(1.8,5.2),y.bt=0);let Ve=0;y.bt>=0&&(y.bt+=G,Ve=Math.sin(_n(y.bt/.17,0,1)*Math.PI),y.bt>.17&&(y.bt=-1)),y.hit+=G;let Ue=y.hit,Oe=Ue<1.4?Math.exp(-Ue*4.2):0;Ue<.5&&(Ve=Math.max(Ve,1-ft(.28,.5,Ue))),y.mode==="fly"&&y.rest>.05&&(Ve=1),y.mode==="up"&&(Ve=1-ft(.2,.5,y.t)),y.u.uLid.value=Ve,y.u.uShut.value=_n((Ve-.3)*3,0,1);let rn=L<y.glare&&L>y.lb?.55:0;y.mad+=(Math.max(Ue<.35||Bt?0:Jt,Bt?0:rn)-y.mad)*Math.min(1,G*7),y.u.uMad.value=y.mad;let yn=i?0:Math.sin(L*1.9+y.ph),Je=i?0:Math.sin(L*.7+y.ph*2),Mn=Oe*Math.cos(Ue*19),ei=Math.sin(y.gait)*y.walk,E=Math.abs(Math.cos(y.gait))*y.walk,z=ei*.75,W=-ei*.75,q=Math.max(0,-ei)*.7,X=Math.max(0,ei)*.7,xt=0,Et=0,_t=0,At=0,Wt=ei*.07;if(Bt){st.copy(y.B).sub(y.A).normalize(),y.root.quaternion.setFromUnitVectors(nt.set(0,1,0),st).multiply(j.setFromAxisAngle(nt.set(0,1,0),y.tw)),y.root.position.copy(y.A).addScaledVector(st,-T),y.root.scale.setScalar(y.s);let le=y.mode==="held"?1:y.mode==="up"?.25:_n((y.vA.length()+y.vB.length())*.25,0,1),ee=L*(y.mode==="held"?13:17)+y.ph;z=Math.sin(ee)*.8*le-.15,W=-Math.sin(ee)*.8*le-.15,q=(.35+.35*Math.cos(ee))*le,X=(.35-.35*Math.cos(ee))*le,Et=-(.5+.5*Math.sin(ee*.9+1))*le,_t=.9*le+.25,xt=y.mode==="up"?Math.sin(_n(y.t/.95,0,1)*Math.PI)*.55:0,y.mode==="up"&&(z=W=-Math.sin(_n(y.t/.95,0,1)*Math.PI)*.9,q=X=-z*1.3)}else if(ae){let le=$[y.id],ee=_n((y.t-y.rd+.35)/.8,0,1),xe=Math.tan(d.fov*Math.PI/360),Xe=P.x+le[0]*Math.min(1.25,le[1]*xe*d.aspect*.95),zt=P.z-le[1],cn=ee*ee*(1.6-.6*ee),se=ft(.55,1,ee),Gi=P.y-.9+le[2]-(v?.12:.02);ee>=1&&!y.slam&&(y.slam=1,y.st=L,ue=Math.max(ue,.03)),ee<1&&(y.slam=0);let $e=y.slam?Math.exp(-(L-y.st)*9)*Math.cos((L-y.st)*26):0;y.gait+=G*22*(1-se),y.x=y.sx+(Xe-y.sx)*cn,y.z=y.sz+(zt-y.sz)*cn,y.f=St(y.f)*Math.exp(-G*9),y.root.position.set(y.x,Math.abs(Math.sin(y.gait))*.05*(1-se)+Gi*se+Math.sin(se*Math.PI)*.12,y.z),y.root.rotation.set(.22*se*(ee<1?1:.6),y.f,le[0]*-.18*se+Math.sin(L*9+y.ph)*.03*se),y.root.scale.set(1+$e*.14,1+$e*.1,1-$e*.35);let ls=Math.sin(y.gait)*(1-se),di=y.id==="lord"||y.id==="noble1"?.6:1.1;z=ls*di-.3*se,W=-ls*di-.3*se,q=.5*se,X=.5*se,Et=-1.5*se-.4+ls*.4,_t=.75*se}else{let le=Ue<.42?Math.sin(Ue/.42*Math.PI)*.13:0,ee=1-Oe*.16*Math.cos(Ue*22),xe=y.mode==="pick"?Math.sin(_n(y.t/1,0,1)*Math.PI)**.7:0;xt=xe*1.05,Et=-xe*1.1,z-=xe*.25,W-=xe*.25,q+=xe*.45,X+=xe*.45,y.root.position.set(y.x+y.hx*Oe*.1*(Ue<.05?Ue*20:1),le+E*.025-xe*.05,y.z-Oe*.12*(Ue<.05?Ue*20:1)),y.root.scale.set(y.s*(2-ee)**.5,y.s*ee,y.s*(2-ee)**.5),At=(1-y.walk)*_n(-y.x*.1,-.32,.32)*(Math.abs(y.f)<.3?1:0)+y.yaw*.16,y.root.rotation.set(0,y.f+At,Wt)}Ft(y,0,0,0,Je*.018),Ft(y,1,-Mn*.2+yn*.008+xt*.3,0,-Je*.012+Mn*y.hx*.12),Ft(y,2,yn*.016-Mn*.16+y.mad*.05+xt*.4,y.yaw*.06,-Wt*.6),Ft(y,3,y.pit*.3-yn*.008+y.mad*.05+xt*.3,(y.yaw-At)*.32,0),Ft(y,4,y.pit*.7-Mn*.35-yn*.008,(y.yaw-At)*.66,Je*.03-y.vy*.018+Mn*y.hx*.35-Wt*.6);let Kt=1+yn*.012;y.bones[2].scale.set(Kt,1,Kt),y.bones[3].scale.set(1/Kt,1,1/Kt),y.bones[5].scale.copy(y.bones[3].scale),y.bones[7].scale.copy(y.bones[3].scale);let fe=Oe*.9+y.mad*.1,Vt=ei*.4;Ft(y,5,-yn*.03-fe*.5+Et-Vt,0,-fe*.7-_t),Ft(y,7,-yn*.03-fe*.5+Et+Vt,0,fe*.7+_t),Ft(y,6,-fe*.6-y.mad*.22+Et*.4,0,0),Ft(y,8,-fe*.6-y.mad*.22+Et*.4,0,0),Ft(y,9,z,0,0),Ft(y,12,W,0,0),Ft(y,10,q,0,0),Ft(y,13,X,0,0);let me=Bt?1.6:1;for(let le=15;le<22;le++)Ft(y,le,Oe*.12,i?0:Math.sin(L*(1.5+y.mad*3.2+(Bt?5:0))+y.ph-(le-15)*.55)*(.1+y.mad*.07)*me,0)}let ft=(y,G,dt)=>(dt=_n((dt-y)/(G-y),0,1),dt*dt*(3-2*dt)),St=y=>Math.atan2(Math.sin(y),Math.cos(y)),bt=!0,$t=!0,lt=0,oe=!1,Ht=y=>{if(!bt||!$t){oe=!1;return}requestAnimationFrame(Ht);let G=Math.max(0,Math.min(.05,(y-lt)/1e3));if(lt=y,C(G),C.n=(C.n||0)+1,a.render(u,d),wt+=G,++he===45){let dt=wt/he;wt=he=0,qe++&&dt>.034&&M<2&&(++M===1?(a.setPixelRatio(1),a.setSize(w,b+A,!1)):m.castShadow=!1)}},wt=0,he=0,qe=0,Cn=()=>{bt&&$t&&!oe&&(oe=!0,lt=performance.now(),requestAnimationFrame(Ht))};return new IntersectionObserver(y=>{$t=y[0].isIntersecting,Cn()}).observe(n),document.addEventListener("visibilitychange",()=>{bt=!document.hidden,Cn()}),r.addEventListener("webglcontextlost",()=>{n.classList.remove("live"),r.remove()}),await l.ready(),C(.016),a.render(u,d),n.append(r),n.classList.add("live"),p.forEach(y=>{y.wake=L+1.1+Math.abs(y.x-.12)*.16+We(0,.06)}),setTimeout(()=>ht||e(It.length===p.length?"\u5168\u9547\u90FD\u8FD8\u8BB0\u7740\u4F60\u7684\u4EC7\u3002":It.length?`${i0[It[0].id]}${It.length>1?`\u548C\u53E6\u5916 ${It.length-1} \u53EA`:""}\u8FD8\u8BB0\u7740\u4F60\u4E0A\u56DE\u5E72\u7684\u4E8B\u3002`:"\u70B9\u4E00\u4E0B\u662F\u63CD\uFF0C\u6309\u4F4F\u80FD\u62CE\u8D77\u6765\u6254\u3002\u5B83\u4EEC\u90FD\u8BB0\u4EC7\u3002"),It.length?1500:2600),Cn(),{hero:_,run:Ut,heat:()=>Tt,step:(y,G=1)=>{for(;G--;)C(y);a.render(u,d)},rats:p,cam:d,stop(){bt=!1},cv:r,mouse:(y,G)=>{N.set(y,G),U=L},frames:()=>C.n||0}}export{XM as preview,qM as previewItem,kT as start,YM as wardrobe};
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
