var If=0,dh=1,Lf=2;var Yi=1,Nf=2,wr=3,_s=0,Tn=1,En=2,Us=0,ys=1,ph=2,mh=3,gh=4,Df=5;var Fs=100,Uf=101,Ff=102,Of=103,Bf=104,zf=200,kf=201,Vf=202,Gf=203,xh=204,vh=205,Hf=206,Wf=207,Xf=208,qf=209,Yf=210,Zf=211,Jf=212,$f=213,Kf=214,Ia=0,La=1,Na=2,ur=3,Da=4,Ua=5,Fa=6,Oa=7,_h=0,Qf=1,jf=2,In=0,yh=1,Mh=2,Sh=3,bh=4,wh=5,Ah=6,Th=7,sh="attached",_o="detached",Eh=300,Zi=301,Ms=302,yo=303,Mo=304,fs=1e3,Ei=1001,Ba=1002,ke=1003,al=1004;var Rh=1005;var un=1006,td=1007;var fi=1008;var Ln=1009,Ch=1010,Ph=1011,Ar=1012,ll=1013,di=1014,Hn=1015,pi=1016,cl=1017,hl=1018,Os=1020,Ih=35902,Lh=35899,Nh=1021,Dh=1022,Nn=1023,Ci=1026,Li=1027,Uh=1028,ul=1029,Ss=1030,fl=1031;var dl=1033,So=33776,bo=33777,wo=33778,Ao=33779,pl=35840,ml=35841,gl=35842,xl=35843,vl=36196,_l=37492,yl=37496,Ml=37488,Sl=37489,To=37490,bl=37491,wl=37808,Al=37809,Tl=37810,El=37811,Rl=37812,Cl=37813,Pl=37814,Il=37815,Ll=37816,Nl=37817,Dl=37818,Ul=37819,Fl=37820,Ol=37821,Bl=36492,zl=36494,kl=36495,Vl=36283,Gl=36284,Eo=36285,Hl=36286;var eo=2300,za=2301,Ra=2302,rh=2303,oh=2400,ah=2401,lh=2402;var ed=3200;var Wl=0,nd=1,Wn="",cn="srgb",no="srgb-linear",io="linear",Le="srgb";var Ca=7680;var id=519,sd=512,rd=513,od=514,Fh=515,ad=516,ld=517,Oh=518,Bh=519,cd=35044;var Ro="300 es",jn=2e3,fr=2001;function Wm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Xm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xm.Float16Array=Float16Array);function qm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hd(){let n=dr("canvas");return n.style.display="block",n}var $u={},pr=null;function zh(...n){let t="THREE."+n.shift();pr?pr("log",t,...n):console.log(t,...n)}function ud(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function jt(...n){n=ud(n);let t="THREE."+n.shift();if(pr)pr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ee(...n){n=ud(n);let t="THREE."+n.shift();if(pr)pr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ri(...n){let t=n.join(" ");t in $u||($u[t]=!0,jt(...n))}function fd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var dd={[Ia]:Ia,[Na]:Fa,[Da]:Da,[ur]:Ua,[La]:La,[Fa]:Na,[Oa]:Oa,[Ua]:ur},Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lc=Math.PI/180,ka=180/Math.PI;function Tr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function Me(n,t,e){return Math.max(t,Math.min(e,n))}function Ym(n,t){return(n%t+t)%t}function Nc(n,t,e){return(1-e)*n+e*t}function Xl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function kh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=kh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Jm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=kh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var se=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(f!==v||c!==u||l!==d||h!==m){let p=c*u+l*d+h*m+f*v;p<0&&(u=-u,d=-d,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),w=Math.sin(_);g=Math.sin(g*_)/w,o=Math.sin(o*_)/w,c=c*g+u*o,l=l*g+d*o,h=h*g+m*o,f=f*g+v*o}else{c=c*g+u*o,l=l*g+d*o,h=h*g+m*o,f=f*g+v*o;let _=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=_,l*=_,h*=_,f*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*f+c*d-l*u,t[e+1]=c*m+h*u+l*f-o*d,t[e+2]=l*m+h*d+o*u-c*f,t[e+3]=h*m-o*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),f=o(r/2),u=c(i/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"YZX":this._x=u*h*f+l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f-u*d*m;break;case"XZY":this._x=u*h*f-l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f+u*d*m;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Dc.copy(this).projectOnVector(t),this.sub(Dc)}reflect(t){return this.sub(Dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dc=new V,Ku=new Pe,oe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],v=s[0],p=s[3],g=s[6],_=s[1],w=s[4],M=s[7],A=s[2],S=s[5],x=s[8];return r[0]=a*v+o*_+c*A,r[3]=a*p+o*w+c*S,r[6]=a*g+o*M+c*x,r[1]=l*v+h*_+f*A,r[4]=l*p+h*w+f*S,r[7]=l*g+h*M+f*x,r[2]=u*v+d*_+m*A,r[5]=u*p+d*w+m*S,r[8]=u*g+d*M+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,m=e*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(s*l-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=u*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(i*c-l*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uc.makeScale(t,e)),this}rotate(t){return Ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uc.makeRotation(-t)),this}translate(t,e){return Ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new oe,Qu=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ju=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $m(){let n={enabled:!0,workingColorSpace:no,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Le&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Le&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[no]:{primaries:t,whitePoint:i,transfer:io,toXYZ:Qu,fromXYZ:ju,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:i,transfer:Le,toXYZ:Qu,fromXYZ:ju,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}var ye=$m();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $s,Va=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{$s===void 0&&($s=dr("canvas")),$s.width=t.width,$s.height=t.height;let s=$s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=$s}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gi(e[i]/255)*255):e[i]=Gi(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Km=0,mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fc(s[a].image)):r.push(Fc(s[a]))}else r=Fc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Fc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Va.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Qm=0,Oc=new V,wn=class n extends Pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ei,s=Ei,r=un,a=fi,o=Nn,c=Ln,l=n.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Tr(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fs:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case Ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fs:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case Ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Eh;wn.DEFAULT_ANISOTROPY=1;var be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Me(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],m=c[9],v=c[2],p=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,M=(d+1)/2,A=(g+1)/2,S=(h+u)/4,x=(f+v)/4,b=(m+p)/4;return w>M&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=S/i,r=x/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=b/r),this.set(i,s,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends Pi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Ga{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},so=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ht=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,c,l,h,f,u,d,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,f,u,d,m,v,p)}set(t,e,i,s,r,a,o,c,l,h,f,u,d,m,v,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),a=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,m=o*h,v=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+m*l,e[5]=u-v*l,e[9]=-o*c,e[2]=v-u*l,e[6]=m+d*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,m=l*h,v=l*f;e[0]=u+v*o,e[4]=m*o-d,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=v+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,m=l*h,v=l*f;e[0]=u-v*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,d=a*f,m=o*h,v=o*f;e[0]=c*h,e[4]=m*l-d,e[8]=u*l+v,e[1]=c*f,e[5]=v*l+u,e[9]=d*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,d=a*l,m=o*c,v=o*l;e[0]=c*h,e[4]=v-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*f+m,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*c,d=a*l,m=o*c,v=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jm,t,t0)}lookAt(t,e,i){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ls.crossVectors(i,Bn),ls.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ls.crossVectors(i,Bn)),ls.normalize(),na.crossVectors(Bn,ls),s[0]=ls.x,s[4]=na.x,s[8]=Bn.x,s[1]=ls.y,s[5]=na.y,s[9]=Bn.y,s[2]=ls.z,s[6]=na.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],v=i[6],p=i[10],g=i[14],_=i[3],w=i[7],M=i[11],A=i[15],S=s[0],x=s[4],b=s[8],P=s[12],R=s[1],D=s[5],N=s[9],L=s[13],I=s[2],F=s[6],B=s[10],z=s[14],K=s[3],G=s[7],$=s[11],st=s[15];return r[0]=a*S+o*R+c*I+l*K,r[4]=a*x+o*D+c*F+l*G,r[8]=a*b+o*N+c*B+l*$,r[12]=a*P+o*L+c*z+l*st,r[1]=h*S+f*R+u*I+d*K,r[5]=h*x+f*D+u*F+d*G,r[9]=h*b+f*N+u*B+d*$,r[13]=h*P+f*L+u*z+d*st,r[2]=m*S+v*R+p*I+g*K,r[6]=m*x+v*D+p*F+g*G,r[10]=m*b+v*N+p*B+g*$,r[14]=m*P+v*L+p*z+g*st,r[3]=_*S+w*R+M*I+A*K,r[7]=_*x+w*D+M*F+A*G,r[11]=_*b+w*N+M*B+A*$,r[15]=_*P+w*L+M*z+A*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],v=t[7],p=t[11],g=t[15],_=c*d-l*u,w=o*d-l*f,M=o*u-c*f,A=a*d-l*h,S=a*u-c*h,x=a*f-o*h;return e*(v*_-p*w+g*M)-i*(m*_-p*A+g*S)+s*(m*w-v*A+g*x)-r*(m*M-v*S+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],v=t[13],p=t[14],g=t[15],_=e*o-i*a,w=e*c-s*a,M=e*l-r*a,A=i*c-s*o,S=i*l-r*o,x=s*l-r*c,b=h*v-f*m,P=h*p-u*m,R=h*g-d*m,D=f*p-u*v,N=f*g-d*v,L=u*g-d*p,I=_*L-w*N+M*D+A*R-S*P+x*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return t[0]=(o*L-c*N+l*D)*F,t[1]=(s*N-i*L-r*D)*F,t[2]=(v*x-p*S+g*A)*F,t[3]=(u*S-f*x-d*A)*F,t[4]=(c*R-a*L-l*P)*F,t[5]=(e*L-s*R+r*P)*F,t[6]=(p*M-m*x-g*w)*F,t[7]=(h*x-u*M+d*w)*F,t[8]=(a*N-o*R+l*b)*F,t[9]=(i*R-e*N-r*b)*F,t[10]=(m*S-v*M+g*_)*F,t[11]=(f*M-h*S-d*_)*F,t[12]=(o*P-a*D-c*b)*F,t[13]=(e*D-i*P+s*b)*F,t[14]=(v*w-m*A-p*_)*F,t[15]=(h*A-f*w+u*_)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,m=r*f,v=a*h,p=a*f,g=o*f,_=c*l,w=c*h,M=c*f,A=i.x,S=i.y,x=i.z;return s[0]=(1-(v+g))*A,s[1]=(d+M)*A,s[2]=(m-w)*A,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(u+g))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(m+w)*x,s[9]=(p-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),c=Ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ai.copy(this);let l=1/a,h=1/o,f=1/c;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=f,ai.elements[9]*=f,ai.elements[10]*=f,e.setFromRotationMatrix(ai),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=jn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),m,v;if(c)m=r/(a-r),v=a*r/(a-r);else if(o===jn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===fr)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=jn,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),m,v;if(c)m=1/(a-r),v=a/(a-r);else if(o===jn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===fr)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ks=new V,ai=new Ht,jm=new V(0,0,0),t0=new V(1,1,1),ls=new V,na=new V,Bn=new V,tf=new Ht,ef=new Pe,Vn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Me(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return tf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ef.setFromEuler(this),this.setFromQuaternion(ef,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},e0=0,nf=new V,Qs=new Pe,Oi=new Ht,ia=new V,Jr=new V,n0=new V,i0=new Pe,sf=new V(1,0,0),rf=new V(0,1,0),of=new V(0,0,1),af={type:"added"},s0={type:"removed"},js={type:"childadded",child:null},Bc={type:"childremoved",child:null},zc=!0,kc=!0,An=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Vn,i=new Pe,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new oe}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=zc,this.matrixWorldAutoUpdate=kc,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(sf,t)}rotateY(t){return this.rotateOnAxis(rf,t)}rotateZ(t){return this.rotateOnAxis(of,t)}translateOnAxis(t,e){return nf.copy(t).applyQuaternion(this.quaternion),this.position.add(nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sf,t)}translateY(t){return this.translateOnAxis(rf,t)}translateZ(t){return this.translateOnAxis(of,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ia.copy(t):ia.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Jr,ia,this.up):Oi.lookAt(ia,Jr,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Oi),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(af),js.child=t,this.dispatchEvent(js),js.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(s0),Bc.child=t,this.dispatchEvent(Bc),Bc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(af),js.child=t,this.dispatchEvent(js),js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,t,n0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,i0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc=t}};An.DEFAULT_UP=new V(0,1,0);var _n=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},r0={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,i),g=this._getHandJoint(l,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(r0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new _n;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Ts={h:0,s:0,l:0};function Vc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var pe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ye.workingColorSpace){if(t=Ym(t,1),e=Me(e,0,1),i=Me(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Vc(a,r,t+1/3),this.g=Vc(a,r,t),this.b=Vc(a,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function i(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let i=pd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return ye.workingToColorSpace(vn.copy(this),t),Math.round(Me(vn.r*255,0,255))*65536+Math.round(Me(vn.g*255,0,255))*256+Math.round(Me(vn.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(vn.copy(this),e);let i=vn.r,s=vn.g,r=vn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=cn){ye.workingToColorSpace(vn.copy(this),t);let e=vn.r,i=vn.g,s=vn.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Ts),li.s===0&&(li.h=Ts.h),Ts.s===0&&(Ts.h=li.h);let i=Nc(li.h,Ts.h,e),s=Nc(li.s,Ts.s,e),r=Nc(li.l,Ts.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new pe;pe.NAMES=pd;var Is=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ci=new V,Bi=new V,Gc=new V,zi=new V,tr=new V,er=new V,lf=new V,Hc=new V,Wc=new V,Xc=new V,qc=new be,Yc=new be,Zc=new be,ro=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ci.subVectors(s,e),Bi.subVectors(i,e),Gc.subVectors(t,e);let a=ci.dot(ci),o=ci.dot(Bi),c=ci.dot(Gc),l=Bi.dot(Bi),h=Bi.dot(Gc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zi.x),c.addScaledVector(a,zi.y),c.addScaledVector(o,zi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return qc.setScalar(0),Yc.setScalar(0),Zc.setScalar(0),qc.fromBufferAttribute(t,e),Yc.fromBufferAttribute(t,i),Zc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(qc,r.x),a.addScaledVector(Yc,r.y),a.addScaledVector(Zc,r.z),a}static isFrontFacing(t,e,i,s){return ci.subVectors(i,e),Bi.subVectors(t,e),ci.cross(Bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ci.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;tr.subVectors(s,i),er.subVectors(r,i),Hc.subVectors(t,i);let c=tr.dot(Hc),l=er.dot(Hc);if(c<=0&&l<=0)return e.copy(i);Wc.subVectors(t,s);let h=tr.dot(Wc),f=er.dot(Wc);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(tr,a);Xc.subVectors(t,r);let d=tr.dot(Xc),m=er.dot(Xc);if(m>=0&&d<=m)return e.copy(r);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(i).addScaledVector(er,o);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return lf.subVectors(r,s),o=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(lf,o);let g=1/(p+v+u);return a=v*g,o=u*g,e.copy(i).addScaledVector(tr,a).addScaledVector(er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sa.copy(i.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter($r),ra.subVectors(this.max,$r),nr.subVectors(t.a,$r),ir.subVectors(t.b,$r),sr.subVectors(t.c,$r),!Jc(o0,nr,ir,sr,ra)))return!1;cs.subVectors(ir,nr),hs.subVectors(sr,ir),Es.subVectors(nr,sr);let e=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Es.z,Es.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Es.z,0,-Es.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Es.y,Es.x,0];return Jc(e,nr,ir,sr,ra)?(oa.crossVectors(cs,hs),e=[oa.x,oa.y,oa.z],Jc(e,nr,ir,sr,ra)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ki=[new V,new V,new V,new V,new V,new V,new V,new V],hi=new V,sa=new Hi,nr=new V,ir=new V,sr=new V,cs=new V,hs=new V,Es=new V,$r=new V,ra=new V,oa=new V,Rs=new V,o0=[1,0,0,0,1,0,0,0,1];function Jc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Rs.fromArray(n,r);let o=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),c=t.dot(Rs),l=e.dot(Rs),h=i.dot(Rs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var $e=new V,aa=new se,a0=0,ze=class extends Pi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=cd,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?kh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jm(t,this.array)}};var oo=class extends ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ao=class extends ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ti=class extends ze{constructor(t,e,i){super(new Float32Array(t),e,i)}},l0=new Hi,Kr=new V,$c=new V,Ii=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):l0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kr.subVectors(t,this.center);let e=Kr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Kr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kr.copy(t.center).add($c)),this.expandByPoint(Kr.copy(t.center).sub($c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},c0=0,Qn=new Ht,Kc=new An,rr=new V,zn=new Hi,Qr=new Hi,Ai=new V,la=new V,ca=new V,ei=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wm(t)?ao:oo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new oe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,i){return Qn.makeTranslation(t,e,i),this.applyMatrix4(Qn),this}scale(t,e,i){return Qn.makeScale(t,e,i),this.applyMatrix4(Qn),this}lookAt(t){return Kc.lookAt(t),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ti(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(la.addVectors(this.boundingBox.min,zn.min),ca.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(la),this.boundingBox.expandByPoint(ca)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Qr.setFromBufferAttribute(o),this.morphTargetsRelative?(la.addVectors(zn.min,Qr.min),ca.addVectors(zn.max,Qr.max),zn.expandByPoint(la),zn.expandByPoint(ca)):(zn.expandByPoint(Qr.min),zn.expandByPoint(Qr.max))}zn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ai.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ai));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ai.fromBufferAttribute(o,l),c&&(rr.fromBufferAttribute(t,l),Ai.add(rr)),s=Math.max(s,i.distanceToSquared(Ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ze(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new V,c[P]=new V;let h=new V,f=new V,u=new V,d=new se,m=new se,v=new se,p=new V,g=new V;function _(P,R,D){l[P]=l[R]=l[D]=1,h.fromBufferAttribute(i,P),f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,D),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,D),f.sub(h),u.sub(h),m.sub(d),v.sub(d);let N=1/(m.x*v.y-v.x*m.y);isFinite(N)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(N),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(N),o[P].add(p),o[R].add(p),o[D].add(p),c[P].add(g),c[R].add(g),c[D].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,R=w.length;P<R;++P){let D=w[P],N=D.start,L=D.count;for(let I=N,F=Math.min(t.count,N+L);I<F;I+=3)_(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let M=new V,A=new V,S=new V,x=new V;function b(P){S.fromBufferAttribute(s,P),x.copy(S);let R=o[P];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),A.crossVectors(x,R);let N=A.dot(c[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,N)}for(let P=0,R=i.count;P<R;++P)l[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,h=new V,f=new V;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ai.fromBufferAttribute(t,e),Ai.normalize(),t.setXYZ(e,Ai.x,Ai.y,Ai.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,m=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let g=0;g<h;g++)u[m++]=l[d++]}return new ze(u,h,f)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qc=new V,h0=new V,u0=new oe,ui=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Qc.subVectors(i,e).cross(h0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Qc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||u0.getNormalMatrix(t),s=this.coplanarPoint(Qc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},f0=0,Wi=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Tr(),this.name="",this.type="Material",this.blending=ys,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xh,this.blendDst=vh,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ui().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new se().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new V,jc=new V,ha=new V,ua=new V,vr=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){jc.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),ua.copy(this.origin).sub(jc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ha),o=ua.dot(this.direction),c=-ua.dot(ha),l=ua.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*c-o,u=a*o-c,m=r*h,f>=0)if(u>=-m)if(u<=m){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(jc).addScaledVector(ha,u),d}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,m=e.x-a.x,v=e.y-a.y,p=e.z-a.z,g=i.x-a.x,_=i.y-a.y,w=i.z-a.z,M=Math.abs(c),A=Math.abs(l),S=Math.abs(h),x,b,P,R,D,N,L,I,F,B,z,K;if(M>=A&&M>=S?(P=c,N=f,F=m,K=g,c>=0?(x=l,b=h,R=u,D=d,L=v,I=p,B=_,z=w):(x=h,b=l,R=d,D=u,L=p,I=v,B=w,z=_)):A>=S?(P=l,N=u,F=v,K=_,l>=0?(x=h,b=c,R=d,D=f,L=p,I=m,B=w,z=g):(x=c,b=h,R=f,D=d,L=m,I=p,B=g,z=w)):(P=h,N=d,F=p,K=w,h>=0?(x=c,b=l,R=f,D=u,L=m,I=v,B=g,z=_):(x=l,b=c,R=u,D=f,L=v,I=m,B=_,z=g)),P===0)return null;let G=x/P,$=b/P,st=1/P,ut=R-G*N,Pt=D-$*N,Z=L-G*F,rt=I-$*F,pt=B-G*K,It=z-$*K,Q=pt*rt-It*Z,vt=ut*It-Pt*pt,Xt=Z*Pt-rt*ut;if(s){if(Q<0||vt<0||Xt<0)return null}else if((Q<0||vt<0||Xt<0)&&(Q>0||vt>0||Xt>0))return null;let Lt=Q+vt+Xt;if(Lt===0)return null;let Qt=st*(Q*N+vt*F+Xt*K);return(Lt>0?Qt<0:Qt>0)?null:this.at(Qt/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wa=class extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cf=new Ht,Cs=new vr,fa=new Ii,hf=new V,da=new V,pa=new V,ma=new V,uf=new V,ff=new V,df=new V,ga=new se,xa=new se,va=new se,th=new be,_a=new be,pf=new V,ya=new V,Ye=class extends An{constructor(t=new ei,e=new Wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){_a.setScalar(0);for(let l=0,h=a.length;l<h;l++){let f=c[l];f!==0&&(th.fromBufferAttribute(a[l],e),o?_a.addScaledVector(th,f):_a.addScaledVector(th.sub(i),f))}i.add(_a)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(fa.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(fa,hf)===null||Cs.origin.distanceToSquared(hf)>(t.far-t.near)**2))&&(cf.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(cf),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),w=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,A=w;M<A;M+=3){let S=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=Ma(this,g,t,i,l,h,f,S,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let _=o.getX(p),w=o.getX(p+1),M=o.getX(p+2);s=Ma(this,a,t,i,l,h,f,_,w,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),w=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,A=w;M<A;M+=3){let S=M,x=M+1,b=M+2;s=Ma(this,g,t,i,l,h,f,S,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let _=p,w=p+1,M=p+2;s=Ma(this,a,t,i,l,h,f,_,w,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function d0(n,t,e,i,s,r,a,o){let c;if(t.side===Tn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===_s,o),c===null)return null;ya.copy(o),ya.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ya);return l<e.near||l>e.far?null:{distance:l,point:ya.clone(),object:n}}function Ma(n,t,e,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,da),n.getVertexAttribute("position",c,pa),n.getVertexAttribute("position",l,ma);let h=d0(n,t,e,i,da,pa,ma,pf);if(h){let f=new V;ro.getBarycoord(pf,da,pa,ma,f),s&&(n.getVertexAttribute("uv",o,ga),n.getVertexAttribute("uv",c,xa),n.getVertexAttribute("uv",l,va),h.uv=new se().addScaledVector(ga,f.x).addScaledVector(xa,f.y).addScaledVector(va,f.z)),r&&(n.getVertexAttribute("uv1",o,ga),n.getVertexAttribute("uv1",c,xa),n.getVertexAttribute("uv1",l,va),h.uv1=new se().addScaledVector(ga,f.x).addScaledVector(xa,f.y).addScaledVector(va,f.z)),a&&(n.getVertexAttribute("normal",o,uf),n.getVertexAttribute("normal",c,ff),n.getVertexAttribute("normal",l,df),h.normal=new V().addScaledVector(uf,f.x).addScaledVector(ff,f.y).addScaledVector(df,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new V,materialIndex:0};ro.getNormal(da,pa,ma,u.normal),h.face=u,h.barycoord=f}return h}var jr=new be,mf=new be,gf=new be,xf=new be,to=new be,Sa=new V,eh=new Ii,vf=new Ht,nh=new vr,ds=class extends Ye{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sh,this.bindMatrix=new Ht,this.bindMatrixInverse=new Ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Sa),this.boundingBox.expandByPoint(Sa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ii),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Sa),this.boundingSphere.expandByPoint(Sa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eh.copy(this.boundingSphere),eh.applyMatrix4(s),t.ray.intersectsSphere(eh)!==!1&&(vf.copy(s).invert(),nh.copy(t.ray).applyMatrix4(vf),!(this.boundingBox!==null&&nh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,nh)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(to.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,to),i.x=to.x,i.y=to.y,i.z=to.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new be,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===sh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_o?this.bindMatrixInverse.copy(this.bindMatrix).invert():jt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;mf.fromBufferAttribute(s.attributes.skinIndex,t),gf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(jr.copy(e),e.set(0,0,0,0)):(jr.set(e.x,e.y,e.z,1),e.set(0,0,0)),jr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=gf.getComponent(r);if(a!==0){let o=mf.getComponent(r);xf.copy(jr).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(xf,a)}}return e.isVector4&&(e.w=jr.w),e.applyMatrix4(this.bindMatrixInverse)}},Xi=class extends An{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ls=class extends wn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=ke,h=ke,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_f=new Ht,p0=new Ht,ps=class n{constructor(t=[],e=[]){this.uuid=Tr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){jt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ht)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Ht;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:p0;_f.multiplyMatrices(o,e[r]),_f.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Ls(e,t,t,Nn,Hn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(jt("Skeleton: No bone found with UUID:",r),a=new Xi),this.bones.push(a),this.boneInverses.push(new Ht().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}};var Ps=new Ii,m0=new se(.5,.5),ba=new V,ms=class{constructor(t=new ui,e=new ui,i=new ui,s=new ui,r=new ui,a=new ui){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=jn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],v=r[9],p=r[10],g=r[11],_=r[12],w=r[13],M=r[14],A=r[15];if(s[0].setComponents(l-a,d-h,g-m,A-_).normalize(),s[1].setComponents(l+a,d+h,g+m,A+_).normalize(),s[2].setComponents(l+o,d+f,g+v,A+w).normalize(),s[3].setComponents(l-o,d-f,g-v,A-w).normalize(),i)s[4].setComponents(c,u,p,M).normalize(),s[5].setComponents(l-c,d-u,g-p,A-M).normalize();else if(s[4].setComponents(l-c,d-u,g-p,A-M).normalize(),e===jn)s[5].setComponents(l+c,d+u,g+p,A+M).normalize();else if(e===fr)s[5].setComponents(c,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);let e=m0.distanceTo(t.center);return Ps.radius=.7071067811865476+e,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ba.x=s.normal.x>0?t.max.x:t.min.x,ba.y=s.normal.y>0?t.max.y:t.min.y,ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yf=new Ht,Xa=class n{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ms),i[s].setFromProjectionMatrix(yf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ms),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var lo=class extends wn{constructor(t=[],e=Zi,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var qi=class extends wn{constructor(t,e,i=di,s,r,a,o=ke,c=ke,l,h=Ci,f=1){if(h!==Ci&&h!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},co=class extends qi{constructor(t,e=di,i=Zi,s,r,a=ke,o=ke,c,l=Ci){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ho=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_r=class n extends ei{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ti(l,3)),this.setAttribute("normal",new ti(h,3)),this.setAttribute("uv",new ti(f,2));function m(v,p,g,_,w,M,A,S,x,b,P){let R=M/x,D=A/b,N=M/2,L=A/2,I=S/2,F=x+1,B=b+1,z=0,K=0,G=new V;for(let $=0;$<B;$++){let st=$*D-L;for(let ut=0;ut<F;ut++){let Pt=ut*R-N;G[v]=Pt*_,G[p]=st*w,G[g]=I,l.push(G.x,G.y,G.z),G[v]=0,G[p]=0,G[g]=S>0?1:-1,h.push(G.x,G.y,G.z),f.push(ut/x),f.push(1-$/b),z+=1}}for(let $=0;$<b;$++)for(let st=0;st<x;st++){let ut=u+st+F*$,Pt=u+st+F*($+1),Z=u+(st+1)+F*($+1),rt=u+(st+1)+F*$;c.push(ut,Pt,rt),c.push(Pt,Z,rt),K+=6}o.addGroup(d,K,P),d+=K,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ns=class n extends ei{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,d=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let _=g*u-a;for(let w=0;w<l;w++){let M=w*f-r;m.push(M,-_,0),v.push(0,0,1),p.push(w/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let w=_+l*g,M=_+l*(g+1),A=_+1+l*(g+1),S=_+1+l*g;d.push(w,M,S),d.push(M,A,S)}this.setIndex(d),this.setAttribute("position",new ti(m,3)),this.setAttribute("normal",new ti(v,3)),this.setAttribute("uv",new ti(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var uo=class extends Wi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new pe(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Bs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Mf(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Mf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function yn(n){let t={};for(let e=0;e<n.length;e++){let i=Bs(n[e]);for(let s in i)t[s]=i[s]}return t}function Mf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function g0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Vh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var md={clone:Bs,merge:yn},x0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x0,this.fragmentShader=v0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=g0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new pe().setHex(s.value);break;case"v2":this.uniforms[i].value=new se().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ht().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qa=class extends ni{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yr=class extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ya=class extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Za=class extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function or(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function wa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var gs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ja=class extends gs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ah:r=t,o=2*e-i;break;case lh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ah:a=t,c=2*i-e;break;case lh:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),v=m*m,p=v*m,g=-u*p+2*u*v-u*m,_=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*m+1,w=(-1-d)*p+(1.5+d)*v+.5*m,M=d*p-d*v;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+_*a[l+A]+w*a[c+A]+M*a[f+A];return r}},$a=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Ka=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qa=class extends gs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-e)/(s-e),v=1-m;for(let p=0;p!==o;++p)r[p]=a[l+p]*v+a[c+p]*m;return r}let u=o*2,d=t-1;for(let m=0;m!==o;++m){let v=a[l+m],p=a[c+m],g=d*u+m*2,_=f[g],w=f[g+1],M=t*u+m*2,A=h[M],S=h[M+1],x=y0(i,e,_,A,s);r[m]=gd(x,v,w,S,p)}return r}};function gd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function _0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function y0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=gd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=_0(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Gn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=or(e,this.TimeBufferType),this.values=or(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:or(t.times,Array),values:or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),wa(t.settings)&&(i.settings={inTangents:or(t.settings.inTangents,Array),outTangents:or(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case eo:e=this.InterpolantFactoryMethodDiscrete;break;case za:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break;case rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;wa(this.settings)&&(Sf(this.settings.inTangents,t),Sf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;wa(this.settings)&&(bf(this.settings.inTangents,t),bf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){ee("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){ee("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&qm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ee("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ra,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let v=e[f+m];if(v!==e[u+m]||v!==e[d+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function bf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=za;var xs=class extends Gn{constructor(t,e,i){super(t,e,i)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=eo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};ja.prototype.ValueTypeName="color";var tl=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};tl.prototype.ValueTypeName="number";var el=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Pe.slerpFlat(r,0,a,l-o,a,l,c);return r}},fo=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Gn{constructor(t,e,i){super(t,e,i)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=eo;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};nl.prototype.ValueTypeName="vector";var Pa={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(wf(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!wf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function wf(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var il=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xd=new il,Mr=class{constructor(t){this.manager=t!==void 0?t:xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=new WeakMap,sl=class extends Mr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Pa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=ar.get(a);f===void 0&&(f=[],ar.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=dr("img");function c(){h(),e&&e(this);let f=ar.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}ar.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),Pa.remove(`image:${t}`);let u=ar.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(f)}ar.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Pa.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ds=class extends Mr{constructor(t){super(t)}load(t,e,i,s){let r=new wn,a=new sl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},po=class extends An{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},mo=class extends po{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ih=new Ht,Af=new V,Tf=new V,rl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Af.setFromMatrixPosition(t.matrixWorld),e.position.copy(Af),Tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ih,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===fr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Aa=new V,Ta=new Pe,Ti=new V,go=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Aa,Ta,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ta,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Aa,Ta,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ta,Ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},us=new V,Ef=new se,Rf=new se,hn=class extends go{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ka*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(Lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,Ef,Rf),e.subVectors(Rf,Ef)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xo=class extends go{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ch=class extends rl{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sr=class extends po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new ch}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var lr=-90,cr=1,br=class extends An{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(lr,cr,t,e);s.layers=this.layers,this.add(s);let r=new hn(lr,cr,t,e);r.layers=this.layers,this.add(r);let a=new hn(lr,cr,t,e);a.layers=this.layers,this.add(a);let o=new hn(lr,cr,t,e);o.layers=this.layers,this.add(o);let c=new hn(lr,cr,t,e);c.layers=this.layers,this.add(c);let l=new hn(lr,cr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===fr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ol=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Gh="\\[\\]\\.:\\/",M0=new RegExp("["+Gh+"]","g"),Hh="[^"+Gh+"]",S0="[^"+Gh.replace("\\.","")+"]",b0=/((?:WC+[\/:])*)/.source.replace("WC",Hh),w0=/(WCOD+)?/.source.replace("WCOD",S0),A0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),T0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),E0=new RegExp("^"+b0+w0+A0+T0+"$"),R0=["material","materials","bones","map"],Ea=["__proto__","constructor","prototype"],hh=class{constructor(t,e,i){let s=i||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Oe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(M0,"")}static parseTrackName(t){let e=E0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);R0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ea.includes(i)||Ea.includes(e.objectIndex)||Ea.includes(s)||Ea.includes(r)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=hh;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d1=new Float32Array(1);var Cf=new Ht,vo=class{constructor(t,e,i=0,s=1/0){this.ray=new vr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cf),this}intersectObject(t,e=!0,i=[]){return uh(t,this,i,e),i.sort(Pf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)uh(t[s],this,i,e);return i.sort(Pf),i}};function Pf(n,t){return n.distance-t.distance}function uh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)uh(r[a],t,e,!0)}}var fh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Wh(n,t,e,i){let s=C0(i);switch(e){case Nh:return n*t;case Uh:return n*t/s.components*s.byteLength;case ul:return n*t/s.components*s.byteLength;case Ss:return n*t*2/s.components*s.byteLength;case fl:return n*t*2/s.components*s.byteLength;case Dh:return n*t*3/s.components*s.byteLength;case Nn:return n*t*4/s.components*s.byteLength;case dl:return n*t*4/s.components*s.byteLength;case So:case bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wo:case Ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ml:case xl:return Math.max(n,16)*Math.max(t,8)/4;case pl:case gl:return Math.max(n,8)*Math.max(t,8)/2;case vl:case _l:case Ml:case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case yl:case To:case bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case El:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Bl:case zl:case kl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Vl:case Gl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Eo:case Hl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function C0(n){switch(n){case Ln:case Ch:return{byteLength:1,components:1};case Ar:case Ph:case pi:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case di:case ll:case Hn:return{byteLength:4,components:1};case Ih:case Lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function I0(n){let t=new WeakMap;function e(c,l){let h=c.array,f=c.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,f),c.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,l,h){let f=l.array,u=l.updateRanges;if(n.bindBuffer(h,c),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let v=u[d],p=u[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,v=u.length;m<v;m++){let p=u[m];n.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var L0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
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
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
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
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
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
#endif`,V0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X0=`#ifdef USE_IRIDESCENCE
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
#endif`,q0=`#ifdef USE_BUMPMAP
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eg=`#define PI 3.141592653589793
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
} // validated`,ng=`vec3 transformedNormal = objectNormal;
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
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bg=`#ifdef USE_ANISOTROPY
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rg=`PhysicalMaterial material;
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
#endif`,Cg=`uniform sampler2D dfgLUT;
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
}`,Pg=`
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vg=`#if defined( USE_POINTS_UV )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xg=`#if defined( USE_MORPHCOLORS )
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
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tx=`#ifdef USE_NORMALMAP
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
#endif`,ex=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ix=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ax=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gx=`float getShadowMask() {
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
}`,xx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vx=`#ifdef USE_SKINNING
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
#endif`,_x=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,Mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Tx=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lx=`uniform sampler2D t2D;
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`uniform float backgroundBlurriness;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`#include <common>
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
}`,Bx=`#if DEPTH_PACKING == 3200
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
}`,zx=`#define DISTANCE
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
}`,kx=`#define DISTANCE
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`uniform float scale;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#include <common>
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
}`,qx=`uniform vec3 diffuse;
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
}`,Yx=`#define LAMBERT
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
}`,Zx=`#define LAMBERT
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
}`,Jx=`#define MATCAP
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
}`,$x=`#define MATCAP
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
}`,Kx=`#define NORMAL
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
}`,Qx=`#define NORMAL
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
}`,jx=`#define PHONG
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
}`,tv=`#define PHONG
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
}`,ev=`#define STANDARD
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
}`,nv=`#define STANDARD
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
}`,iv=`#define TOON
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
}`,sv=`#define TOON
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
}`,rv=`uniform float size;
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
}`,ov=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,lv=`uniform vec3 color;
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
}`,cv=`uniform float rotation;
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
}`,hv=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:L0,alphahash_pars_fragment:N0,alphamap_fragment:D0,alphamap_pars_fragment:U0,alphatest_fragment:F0,alphatest_pars_fragment:O0,aomap_fragment:B0,aomap_pars_fragment:z0,batching_pars_vertex:k0,batching_vertex:V0,begin_vertex:G0,beginnormal_vertex:H0,bsdfs:W0,iridescence_fragment:X0,bumpmap_pars_fragment:q0,clipping_planes_fragment:Y0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:J0,clipping_planes_vertex:$0,color_fragment:K0,color_pars_fragment:Q0,color_pars_vertex:j0,color_vertex:tg,common:eg,defaultnormal_vertex:ng,displacementmap_pars_vertex:ig,displacementmap_vertex:sg,emissivemap_fragment:rg,emissivemap_pars_fragment:og,colorspace_fragment:ag,colorspace_pars_fragment:lg,envmap_fragment:cg,envmap_common_pars_fragment:hg,envmap_pars_fragment:ug,envmap_pars_vertex:fg,envmap_physical_pars_fragment:bg,envmap_vertex:dg,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:xg,gradientmap_pars_fragment:vg,lightmap_pars_fragment:_g,lights_lambert_fragment:yg,lights_lambert_pars_fragment:Mg,lights_pars_begin:Sg,lights_toon_fragment:wg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Tg,lights_phong_pars_fragment:Eg,lights_physical_fragment:Rg,lights_physical_pars_fragment:Cg,lights_fragment_begin:Pg,lights_fragment_maps:Ig,lights_fragment_end:Lg,lightprobes_pars_fragment:Ng,logdepthbuf_fragment:Dg,logdepthbuf_pars_fragment:Ug,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Og,map_fragment:Bg,map_pars_fragment:zg,map_particle_fragment:kg,map_particle_pars_fragment:Vg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Hg,morphinstance_vertex:Wg,morphcolor_vertex:Xg,morphnormal_vertex:qg,morphtarget_pars_vertex:Yg,morphtarget_vertex:Zg,normal_fragment_begin:Jg,normal_fragment_maps:$g,normal_pars_fragment:Kg,normal_pars_vertex:Qg,normal_vertex:jg,normalmap_pars_fragment:tx,clearcoat_normal_fragment_begin:ex,clearcoat_normal_fragment_maps:nx,clearcoat_pars_fragment:ix,iridescence_pars_fragment:sx,opaque_fragment:rx,packing:ox,premultiplied_alpha_fragment:ax,project_vertex:lx,dithering_fragment:cx,dithering_pars_fragment:hx,roughnessmap_fragment:ux,roughnessmap_pars_fragment:fx,shadowmap_pars_fragment:dx,shadowmap_pars_vertex:px,shadowmap_vertex:mx,shadowmask_pars_fragment:gx,skinbase_vertex:xx,skinning_pars_vertex:vx,skinning_vertex:_x,skinnormal_vertex:yx,specularmap_fragment:Mx,specularmap_pars_fragment:Sx,tonemapping_fragment:bx,tonemapping_pars_fragment:wx,transmission_fragment:Ax,transmission_pars_fragment:Tx,uv_pars_fragment:Ex,uv_pars_vertex:Rx,uv_vertex:Cx,worldpos_vertex:Px,background_vert:Ix,background_frag:Lx,backgroundCube_vert:Nx,backgroundCube_frag:Dx,cube_vert:Ux,cube_frag:Fx,depth_vert:Ox,depth_frag:Bx,distance_vert:zx,distance_frag:kx,equirect_vert:Vx,equirect_frag:Gx,linedashed_vert:Hx,linedashed_frag:Wx,meshbasic_vert:Xx,meshbasic_frag:qx,meshlambert_vert:Yx,meshlambert_frag:Zx,meshmatcap_vert:Jx,meshmatcap_frag:$x,meshnormal_vert:Kx,meshnormal_frag:Qx,meshphong_vert:jx,meshphong_frag:tv,meshphysical_vert:ev,meshphysical_frag:nv,meshtoon_vert:iv,meshtoon_frag:sv,points_vert:rv,points_frag:ov,shadow_vert:av,shadow_frag:lv,sprite_vert:cv,sprite_frag:hv},Io=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new lo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _r(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:Us});r.uniforms.tEquirect.value=e;let a=new Ye(s,r),o=e.minFilter;return e.minFilter===fi&&(e.minFilter=un),new br(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Zl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new br(1,10,null),this._boxMesh=new Ye(new _r(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Zi||t.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Jl(n,t,e){return new Io(n,{minFilter:fi,generateMipmaps:t,type:pi,colorSpace:no,depthBuffer:e})}function Cr(n,t,e){return new ni({name:n,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:Tn,blending:Us,depthTest:!1,depthWrite:!1})}function vd(n){return Cr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _d(n){return Cr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var uv=256,yd=256,fv=512,Yh=class{constructor(t){this._cubeMapGenerator=new Zl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Xl(6/r),16),uv),o=Math.min(2*a,yd),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Jl(a,!1,!1),i.texture.minFilter=un);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=dv());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Zi||t.mapping===Ms?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Xl(s),yd),fv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function dv(){return Cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Di={basic:{uniforms:yn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:yn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:yn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:yn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:yn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new pe(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:yn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:yn([Ct.points,Ct.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:yn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:yn([Ct.common,Ct.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:yn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:yn([Ct.sprite,Ct.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:yn([Ct.common,Ct.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:yn([Ct.lights,Ct.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Di.physical={uniforms:yn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var ql={r:0,b:0,g:0},pv=new Ht,kd=new oe;kd.set(-1,0,0,0,1,0,0,0,1);function mv(n,t,e,i,s,r){let a=new pe(0),o=s===!0?0:1,c,l,h=null,f=0,u=null,d=new WeakMap,m=null;function v(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Zi||x===Ms||x===yo||x===Mo)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(A):S=t.get(S)}return S}function p(A){let S=A.background,x=d.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(A,x));let b=A.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new Yh(n)),x.renderTarget=m.fromTexture(S,b,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(A){let S=!1,x=v(A);x===null?w(a,o):x&&x.isColor&&(w(x,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,S){let x=v(S);x&&x.isCubeTexture?(l===void 0&&(l=new Ye(new _r(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:Bs(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pv.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(kd),l.material.toneMapped=ye.getTransfer(x.colorSpace)!==Le,(h!==x||f!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ye(new Ns(2,2),new ni({name:"BackgroundMaterial",uniforms:Bs(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ye.getTransfer(x.colorSpace)!==Le,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function w(A,S){A.getRGB(ql,Vh(n)),e.buffers.color.setClear(ql.r,ql.g,ql.b,S,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(a,o)},render:g,addToRenderList:_,dispose:M}}function gv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(D,N,L,I,F){let B=!1,z=f(D,I,L,N);r!==z&&(r=z,l(r.object)),B=d(D,I,L,F),B&&m(D,I,L,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,M(D,N,L,I),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function f(D,N,L,I){let F=I.wireframe===!0,B=i[N.id];B===void 0&&(B={},i[N.id]=B);let z=D.isInstancedMesh===!0?D.id:0,K=B[z];K===void 0&&(K={},B[z]=K);let G=K[L.id];G===void 0&&(G={},K[L.id]=G);let $=G[F];return $===void 0&&($=u(c()),G[F]=$),$}function u(D){let N=[],L=[],I=[];for(let F=0;F<e;F++)N[F]=0,L[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:I,object:D,attributes:{},index:null}}function d(D,N,L,I){let F=r.attributes,B=N.attributes,z=0,K=L.getAttributes();for(let G in K)if(K[G].location>=0){let st=F[G],ut=B[G];if(ut===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(ut=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(ut=D.instanceColor)),st===void 0||st.attribute!==ut||ut&&st.data!==ut.data)return!0;z++}return r.attributesNum!==z||r.index!==I}function m(D,N,L,I){let F={},B=N.attributes,z=0,K=L.getAttributes();for(let G in K)if(K[G].location>=0){let st=B[G];st===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(st=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(st=D.instanceColor));let ut={};ut.attribute=st,st&&st.data&&(ut.data=st.data),F[G]=ut,z++}r.attributes=F,r.attributesNum=z,r.index=I}function v(){let D=r.newAttributes;for(let N=0,L=D.length;N<L;N++)D[N]=0}function p(D){g(D,0)}function g(D,N){let L=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;L[D]=1,I[D]===0&&(n.enableVertexAttribArray(D),I[D]=1),F[D]!==N&&(n.vertexAttribDivisor(D,N),F[D]=N)}function _(){let D=r.newAttributes,N=r.enabledAttributes;for(let L=0,I=N.length;L<I;L++)N[L]!==D[L]&&(n.disableVertexAttribArray(L),N[L]=0)}function w(D,N,L,I,F,B,z){z===!0?n.vertexAttribIPointer(D,N,L,F,B):n.vertexAttribPointer(D,N,L,I,F,B)}function M(D,N,L,I){v();let F=I.attributes,B=L.getAttributes(),z=N.defaultAttributeValues;for(let K in B){let G=B[K];if(G.location>=0){let $=F[K];if($===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){let st=$.normalized,ut=$.itemSize,Pt=t.get($);if(Pt===void 0)continue;let Z=Pt.buffer,rt=Pt.type,pt=Pt.bytesPerElement,It=rt===n.INT||rt===n.UNSIGNED_INT||$.gpuType===ll;if($.isInterleavedBufferAttribute){let Q=$.data,vt=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,Xt=$.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let Lt=0;Lt<G.locationSize;Lt++)g(G.location+Lt,Q.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Lt=0;Lt<G.locationSize;Lt++)p(G.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Lt=0;Lt<G.locationSize;Lt++)w(G.location+Lt,ut/G.locationSize,rt,st,vt*pt,(Xt+ut/G.locationSize*Lt)*pt,It)}else{if($.isInstancedBufferAttribute){for(let Q=0;Q<G.locationSize;Q++)g(G.location+Q,$.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Q=0;Q<G.locationSize;Q++)p(G.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Q=0;Q<G.locationSize;Q++)w(G.location+Q,ut/G.locationSize,rt,st,ut*pt,ut/G.locationSize*Q*pt,It)}}else if(z!==void 0){let st=z[K];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(G.location,st);break;case 3:n.vertexAttrib3fv(G.location,st);break;case 4:n.vertexAttrib4fv(G.location,st);break;default:n.vertexAttrib1fv(G.location,st)}}}}_()}function A(){P();for(let D in i){let N=i[D];for(let L in N){let I=N[L];for(let F in I){let B=I[F];for(let z in B)h(B[z].object),delete B[z];delete I[F]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;let N=i[D.id];for(let L in N){let I=N[L];for(let F in I){let B=I[F];for(let z in B)h(B[z].object),delete B[z];delete I[F]}}delete i[D.id]}function x(D){for(let N in i){let L=i[N];for(let I in L){let F=L[I];if(F[D.id]===void 0)continue;let B=F[D.id];for(let z in B)h(B[z].object),delete B[z];delete F[D.id]}}}function b(D){for(let N in i){let L=i[N],I=D.isInstancedMesh===!0?D.id:0,F=L[I];if(F!==void 0){for(let B in F){let z=F[B];for(let K in z)h(z[K].object),delete z[K];delete F[B]}delete L[I],Object.keys(L).length===0&&delete i[N]}}}function P(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function xv(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function vv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Nn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ln&&x!==Hn&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(jt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:A,samples:S}}function _v(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ui,o=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,g=n.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let _=r?0:i,w=_*4,M=g.clippingState||null;c.value=M,M=h(m,u,w,d);for(let A=0;A!==w;++A)M[A]=e[A];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,m){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=c.value,m!==!0||p===null){let g=d+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,M=d;w!==v;++w,M+=4)a.copy(f[w]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var Md=256,yv=3,Mv=20,Vd=256,Gd=16,Sv=3,bv=new V,wv=new pe,$l=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=bv}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(wv));let p=new br(i,s,h);return p.position.copy(o),p.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Md,Xl(t))}_fromTexture(t,e){t.mapping===Zi||t.mapping===Ms?this._setSize(t.image.length===0?Md:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Jl(t,!1,!1),i=Math.log2(t)-yv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Jl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Av(),this._integrationMaterial=Tv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Sv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Vd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ev());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Av(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vd}u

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
	`)}function Tv(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gd}},`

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
	`)}function Ev(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mv}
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
	`)}function Rv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===yo||d===Mo)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new Io(m.height);return v.fromEquirectangularTexture(n,u),t.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===yo||d===Mo,v=d===Zi||d===Ms;if(m||v){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new $l(n)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return m&&_&&_.height>0||v&&_&&c(_)?(i===null&&(i=new $l(n)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===yo?u.mapping=Zi:d===Mo&&(u.mapping=Ms),u}function c(u){let d=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&d++;return d===m}function l(u){let d=u.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Cv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ri("WebGLRenderer: "+i+" extension not supported."),s}}}function Pv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)t.update(v[p],n.ARRAY_BUFFER)}function f(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=v!==null?v.count:p.count-1,w=p.count>=65535?ao:oo,M=new w(Math.ceil(_/3)*6,1),A=M.array;if(v!==null){let x=v.array;g=v.version;for(let b=0,P=0;b<_;b+=3){let R=x[b+0],D=x[b+1],N=x[b+2];A[P++]=R,A[P++]=D,A[P++]=D,A[P++]=N,A[P++]=N,A[P++]=R}}else{g=p.version;for(let x=0,b=0;x<_;x+=3){let P=x+0,R=x+1,D=x+2;A[b++]=P,A[b++]=R,A[b++]=R,A[b++]=D,A[b++]=D,A[b++]=P}}M.version=g;let S=r.get(m);S&&t.remove(S),r.set(m,M)}function u(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function Iv(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function l(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let v=0;for(let p=0;p<d;p++)v+=u[p];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Lv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Nv(n,t,e){let i=new WeakMap,s=new be;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),v===!0&&(w=3);let M=o.attributes.position.count*w,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*A*4*f),x=new so(S,M,A,f);x.type=Hn,x.needsUpdate=!0;let b=w*4;for(let R=0;R<f;R++){let D=p[R],N=g[R],L=_[R],I=M*A*4*R;for(let F=0;F<D.count;F++){let B=F*b;d===!0&&(s.fromBufferAttribute(D,F),S[I+B+0]=s.x,S[I+B+1]=s.y,S[I+B+2]=s.z,S[I+B+3]=0),m===!0&&(s.fromBufferAttribute(N,F),S[I+B+4]=s.x,S[I+B+5]=s.y,S[I+B+6]=s.z,S[I+B+7]=0),v===!0&&(s.fromBufferAttribute(L,F),S[I+B+8]=s.x,S[I+B+9]=s.y,S[I+B+10]=s.z,S[I+B+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new se(M,A)},i.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Dv(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Uv={[yh]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[bh]:"ACES_FILMIC_TONE_MAPPING",[Ah]:"AGX_TONE_MAPPING",[Th]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};function Fv(n,t,e,i,s,r){let a=new kn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new ei;h.setAttribute("position",new ti([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ti([0,2,0,0,2,0],2));let f=new qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ye(h,f),d=new xo(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,_=null,w=[],M=!1,A=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),c!==null&&c.setSize(S,x);for(let b=0;b<w.length;b++){let P=w[b];P.setSize&&P.setSize(S,x)}},this.setEffects=function(S){w=S,M=w.length>0&&w[0].isRenderPass===!0;let x=a.width,b=a.height;w.length>0&&o===null&&(o=new kn(x,b,{type:pi,depthBuffer:!1,stencilBuffer:!1}),c=new kn(x,b,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&l===null&&(l=new qi(x,b),r===!0&&(l.format=Li,l.type=Os)),a.dispose(),a.depthTexture=P?l:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<w.length;R++){let D=w[R];D.setSize&&D.setSize(x,b),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(S,x){if(p||S.toneMapping===In&&w.length===0)return!1;if(_=x,x!==null){let b=x.width,P=x.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return M===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=In,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,p=!0;let x=performance.now(),b=(x-A)/1e3;A=x;let P=a,R=o;for(let D=0;D<w.length;D++){let N=w[D];N.enabled!==!1&&(N.render(S,R,P,b),N.needsSwap!==!1&&(P=R,R=R===o?c:o))}if(m!==S.outputColorSpace||v!==S.toneMapping){m=S.outputColorSpace,v=S.toneMapping,f.defines={},ye.getTransfer(m)===Le&&(f.defines.SRGB_TRANSFER="");let D=Uv[v];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(_),S.render(u,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Hd=new wn,Wd=new qi(1,1),Xd=new co(1),qd=new so,Yd=new Ha,Zd=new lo,Sd=[],bd=[],wd=new Float32Array(16),Ad=new Float32Array(9),Td=new Float32Array(4);function Pr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Sd[s];if(r===void 0&&(r=new Float32Array(s),Sd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function nn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Kl(n,t){let e=bd[t];e===void 0&&(e=new Int32Array(t),bd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ov(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2fv(this.addr,t),sn(e,t)}}function zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;n.uniform3fv(this.addr,t),sn(e,t)}}function kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4fv(this.addr,t),sn(e,t)}}function Vv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;Td.set(i),n.uniformMatrix2fv(this.addr,!1,Td),sn(e,i)}}function Gv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;Ad.set(i),n.uniformMatrix3fv(this.addr,!1,Ad),sn(e,i)}}function Hv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;wd.set(i),n.uniformMatrix4fv(this.addr,!1,wd),sn(e,i)}}function Wv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2iv(this.addr,t),sn(e,t)}}function qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3iv(this.addr,t),sn(e,t)}}function Yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4iv(this.addr,t),sn(e,t)}}function Zv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2uiv(this.addr,t),sn(e,t)}}function $v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3uiv(this.addr,t),sn(e,t)}}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4uiv(this.addr,t),sn(e,t)}}function Ql(n){return n.version===0&&(n.compareFunction=Bh,n.needsUpdate=!0),n}function Qv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ql(Wd):r=Hd,e.setTexture2D(t||r,s)}function jv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Yd,s)}function t_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ql(Xd):r=Zd,e.setTextureCube(t||r,s)}function e_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||qd,s)}function n_(n){switch(n){case 5126:return Ov;case 35664:return Bv;case 35665:return zv;case 35666:return kv;case 35674:return Vv;case 35675:return Gv;case 35676:return Hv;case 5124:case 35670:return Wv;case 35667:case 35671:return Xv;case 35668:case 35672:return qv;case 35669:case 35673:return Yv;case 5125:return Zv;case 36294:return Jv;case 36295:return $v;case 36296:return Kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return e_}}function i_(n,t){n.uniform1fv(this.addr,t)}function s_(n,t){let e=Pr(t,this.size,2);n.uniform2fv(this.addr,e)}function r_(n,t){let e=Pr(t,this.size,3);n.uniform3fv(this.addr,e)}function o_(n,t){let e=Pr(t,this.size,4);n.uniform4fv(this.addr,e)}function a_(n,t){let e=Pr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function l_(n,t){let e=Pr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function c_(n,t){let e=Pr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function h_(n,t){n.uniform1iv(this.addr,t)}function u_(n,t){n.uniform2iv(this.addr,t)}function f_(n,t){n.uniform3iv(this.addr,t)}function d_(n,t){n.uniform4iv(this.addr,t)}function p_(n,t){n.uniform1uiv(this.addr,t)}function m_(n,t){n.uniform2uiv(this.addr,t)}function g_(n,t){n.uniform3uiv(this.addr,t)}function x_(n,t){n.uniform4uiv(this.addr,t)}function v_(n,t,e){let i=this.cache,s=t.length,r=Kl(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ql(Wd):a=Hd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function __(n,t,e){let i=this.cache,s=t.length,r=Kl(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yd,r[a])}function y_(n,t,e){let i=this.cache,s=t.length,r=Kl(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ql(Xd):a=Zd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function M_(n,t,e){let i=this.cache,s=t.length,r=Kl(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||qd,r[a])}function S_(n){switch(n){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return o_;case 35674:return a_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return f_;case 35669:case 35673:return d_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return M_}}var Zh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=n_(e.type)}},Jh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S_(e.type)}},$h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function Ed(n,t){n.seq.push(t),n.map[t.id]=t}function b_(n,t,e){let i=n.name,s=i.length;for(Xh.lastIndex=0;;){let r=Xh.exec(i),a=Xh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ed(e,l===void 0?new Zh(o,n,t):new Jh(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new $h(o),Ed(e,f)),e=f}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);b_(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Rd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var w_=37297,A_=0;function T_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Cd=new oe;function E_(n){ye._getMatrix(Cd,ye.workingColorSpace,n);let t=`mat3( ${Cd.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(n)){case io:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Pd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+T_(n.getShaderSource(t),o)}else return r}function R_(n,t){let e=E_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var C_={[yh]:"Linear",[Mh]:"Reinhard",[Sh]:"Cineon",[bh]:"ACESFilmic",[Ah]:"AgX",[Th]:"Neutral",[wh]:"Custom"};function P_(n,t){let e=C_[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yl=new V;function I_(){ye.getLuminanceCoefficients(Yl);let n=Yl.x.toFixed(4),t=Yl.y.toFixed(4),e=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function N_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function D_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Po(n){return n!==""}function Id(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ld(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var U_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kh(n){return n.replace(U_,F_)}function F_(n,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kh(e)}var O_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(n){return n.replace(O_,B_)}function B_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var z_={[Yi]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function k_(n){return z_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var V_={[Ms]:"ENVMAP_MODE_REFRACTION"};function G_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":V_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var H_={[_h]:"ENVMAP_BLENDING_MULTIPLY",[Qf]:"ENVMAP_BLENDING_MIX",[jf]:"ENVMAP_BLENDING_ADD"};function W_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":H_[n.combine]||"ENVMAP_BLENDING_NONE"}function X_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=k_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=G_(e),f=W_(e),u=L_(e),d=N_(r),m=s.createProgram(),v,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Po).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Po).join(`
`),p.length>0&&(p+=`
`)):(v=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),p=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==In?"#define TONE_MAPPING":"",e.toneMapping!==In?de.tonemapping_pars_fragment:"",e.toneMapping!==In?P_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,R_("linearToOutputTexel",e.outputColorSpace),I_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Po).join(`
`)),a=Kh(a),a=Id(a,e),a=Ld(a,e),o=Kh(o),o=Id(o,e),o=Ld(o,e),a=Nd(a),o=Nd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Ro?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ro?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+v+a,w=g+p+o,M=Rd(s,s.VERTEX_SHADER,_),A=Rd(s,s.FRAGMENT_SHADER,w);s.attachShader(m,M),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(A)||"",I=D.trim(),F=N.trim(),B=L.trim(),z=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,M,A);else{let G=Pd(s,M,"vertex"),$=Pd(s,A,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+G+`
`+$)}else I!==""?jt("WebGLProgram: Program Info Log:",I):(F===""||B==="")&&(K=!1);K&&(R.diagnostics={runnable:z,programLog:I,vertexShader:{log:F,prefix:v},fragmentShader:{log:B,prefix:p}})}s.deleteShader(M),s.deleteShader(A),x=new Er(s,m),b=D_(s,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,w_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=A_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=A,this}var q_=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new jh(t),e.set(t,i)),i}},jh=class{constructor(t){this.id=q_++,this.code=t,this.usedTimes=0}};function Y_(n){return n===Ss||n===To||n===Eo}function Z_(n,t,e,i,s,r){let a=new gr,o=new Qh,c=new Set,l=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,b,P,R,D,N){let L=R.fog,I=D.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||F,B),K=u[x.type],G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&jt("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let $=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,st=$!==void 0?$.length:0,ut=0;I.morphAttributes.position!==void 0&&(ut=1),I.morphAttributes.normal!==void 0&&(ut=2),I.morphAttributes.color!==void 0&&(ut=3);let Pt,Z,rt,pt;if(K){let At=Di[K];Pt=At.vertexShader,Z=At.fragmentShader}else{Pt=x.vertexShader,Z=x.fragmentShader;let At=o.getVertexShaderStage(x),he=o.getFragmentShaderStage(x);o.update(x,At,he),rt=At.id,pt=he.id}let It=n.getRenderTarget(),Q=n.state.buffers.depth.getReversed(),vt=D.isInstancedMesh===!0,Xt=D.isBatchedMesh===!0,Lt=!!x.map,Qt=!!x.matcap,ue=!!z,te=ue&&z.isPMREMTexture===!0,Ae=!!x.aoMap,me=!!x.lightMap,Ce=!!x.bumpMap&&x.wireframe===!1,Zt=!!x.normalMap,We=!!x.displacementMap,J=!!x.emissiveMap,Et=!!x.metalnessMap,ne=!!x.roughnessMap,Te=x.anisotropy>0,U=x.clearcoat>0,Gt=x.diffuseRoughness>0,at=x.dispersion>0,zt=x.retroreflectivity>0,ct=x.iridescence>0,_e=x.sheen>0,Ut=x.transmission>0,Nt=Te&&!!x.anisotropyMap,C=U&&!!x.clearcoatMap,T=U&&!!x.clearcoatNormalMap,Y=U&&!!x.clearcoatRoughnessMap,ot=Gt&&!!x.diffuseRoughnessMap,et=ct&&!!x.iridescenceMap,mt=ct&&!!x.iridescenceThicknessMap,it=_e&&!!x.sheenColorMap,j=_e&&!!x.sheenRoughnessMap,nt=!!x.specularMap,yt=!!x.specularColorMap,Dt=!!x.specularIntensityMap,O=Ut&&!!x.transmissionMap,tt=Ut&&!!x.thicknessMap,ht=!!x.gradientMap,ft=!!x.alphaMap,Mt=x.alphaTest>0,bt=!!x.alphaHash,Jt=!!x.extensions,lt=In;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(lt=n.toneMapping);let ae=te?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Vt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Pt,fragmentShader:Z,defines:x.defines,customVertexShaderID:rt,customFragmentShaderID:pt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Xt,batchingColor:Xt&&D._colorsTexture!==null,instancing:vt,instancingColor:vt&&D.instanceColor!==null,instancingMorph:vt&&D.morphTexture!==null,outputColorSpace:It===null?n.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Lt,matcap:Qt,envMap:ue,envMapMode:ue&&z.mapping,envMapPMREM:te,envMapMaxLod:te?ae.length-1:null,envMapSize:te?ae[0].width:null,aoMap:Ae,lightMap:me,bumpMap:Ce,normalMap:Zt,displacementMap:We,emissiveMap:J,normalMapObjectSpace:Zt&&x.normalMapType===nd,normalMapTangentSpace:Zt&&x.normalMapType===Wl,packedNormalMap:Zt&&x.normalMapType===Wl&&Y_(x.normalMap.format),metalnessMap:Et,roughnessMap:ne,anisotropy:Te,anisotropyMap:Nt,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:Gt,diffuseRoughnessMap:ot,dispersion:at,retroreflection:zt,iridescence:ct,iridescenceMap:et,iridescenceThicknessMap:mt,sheen:_e,sheenColorMap:it,sheenRoughnessMap:j,specularMap:nt,specularColorMap:yt,specularIntensityMap:Dt,transmission:Ut,transmissionMap:O,thicknessMap:tt,gradientMap:ht,opaque:x.transparent===!1&&x.blending===ys&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:Mt,alphaHash:bt,combine:x.combine,mapUv:Lt&&d(x.map.channel),aoMapUv:Ae&&d(x.aoMap.channel),lightMapUv:me&&d(x.lightMap.channel),bumpMapUv:Ce&&d(x.bumpMap.channel),normalMapUv:Zt&&d(x.normalMap.channel),displacementMapUv:We&&d(x.displacementMap.channel),emissiveMapUv:J&&d(x.emissiveMap.channel),metalnessMapUv:Et&&d(x.metalnessMap.channel),roughnessMapUv:ne&&d(x.roughnessMap.channel),anisotropyMapUv:Nt&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:it&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(x.sheenRoughnessMap.channel),specularMapUv:nt&&d(x.specularMap.channel),specularColorMapUv:yt&&d(x.specularColorMap.channel),specularIntensityMapUv:Dt&&d(x.specularIntensityMap.channel),transmissionMapUv:O&&d(x.transmissionMap.channel),thicknessMapUv:tt&&d(x.thicknessMap.channel),alphaMapUv:ft&&d(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Zt||Te),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Lt||ft),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Zt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Q,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ut,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:Lt&&x.map.isVideoTexture===!0&&ye.getTransfer(x.map.colorSpace)===Le,decodeVideoTextureEmissive:J&&x.emissiveMap.isVideoTexture===!0&&ye.getTransfer(x.emissiveMap.colorSpace)===Le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===En,flipSided:x.side===Tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Jt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&x.extensions.multiDraw===!0||Xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)b.push(P),b.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(p(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let b=u[x.type],P;if(b){let R=Di[b];P=md.clone(R.uniforms)}else P=x.uniforms;return P}function w(x,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new X_(n,b,x,s),l.push(P),h.set(b,P)),P}function M(x){if(--x.usedTimes===0){let b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:S}}function J_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function $_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ud(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Fd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,v,p,g){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:g},n[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=m,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=p,_.group=g),t++,_}function c(u,d,m,v,p,g,_){_.reversedDepth===!0&&(p=-p);let w=o(u,d,m,v,p,g);m.transmission>0?i.push(w):m.transparent===!0?s.push(w):e.push(w)}function l(u,d,m,v,p,g){let _=o(u,d,m,v,p,g);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||$_),i.length>1&&i.sort(d||Ud),s.length>1&&s.sort(d||Ud)}function f(){for(let u=t,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function K_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Fd,n.set(i,[a])):s>=r.length?(a=new Fd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Q_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new pe};break;case"SpotLight":e={position:new V,direction:new V,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function j_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ty=0;function ey(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ny(n){let t=new Q_,e=j_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Ht,a=new Ht;function o(l){let h=0,f=0,u=0,d=0,m=0,v=0,p=0,g=0,_=0,w=0,M=0,A=0,S=0,x=0,b=0,P=0;l.sort(ey);for(let D=0,N=l.length;D<N;D++){let L=l[D],I=L.color,F=L.intensity,B=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ss?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=I.r*F,f+=I.g*F,u+=I.b*F;else if(L.isSunLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,$=e.get(L);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=$,i.sunShadowMap[m]=z;let st=G.getViewportCount();for(let ut=0;ut<st;ut++)i.sunShadowMatrix[v+ut]=G.getMatrix(ut),i.sunShadowCascade[v+ut]=G._cascadeData[ut];v+=st,m++}i.sun[d]=K,d++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,$=e.get(L);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,i.directionalShadow[p]=$,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=L.shadow.matrix,A++}i.directional[p]=K,p++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(I).multiplyScalar(F),K.distance=B,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,i.spot[_]=K;let G=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,G.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[_]=G.matrix,L.castShadow){let $=e.get(L);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,i.spotShadow[_]=$,i.spotShadowMap[_]=z,x++}_++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(I).multiplyScalar(F),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),i.rectArea[w]=K,w++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let G=L.shadow,$=e.get(L);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,$.shadowCameraNear=G.camera.near,$.shadowCameraFar=G.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=L.shadow.matrix,S++}i.point[g]=K,g++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(F),K.groundColor.copy(L.groundColor).multiplyScalar(F),i.hemi[M]=K,M++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let R=i.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==w||R.hemiLength!==M||R.numSunShadows!==m||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==b)&&(i.sun.length=d,i.directional.length=p,i.spot.length=_,i.rectArea.length=w,i.point.length=g,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=p,R.pointLength=g,R.spotLength=_,R.rectAreaLength=w,R.hemiLength=M,R.numSunShadows=m,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=b,i.version=ty++)}function c(l,h){let f=0,u=0,d=0,m=0,v=0,p=0,g=h.matrixWorldInverse;for(let _=0,w=l.length;_<w;_++){let M=l[_];if(M.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(M.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:i}}function Od(n){let t=new ny(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function iy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Od(n),t.set(s,[o])):r>=a.length?(o=new Od(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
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
}`,oy=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],ay=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Bd=new Ht,Co=new V,qh=new V;function ly(n,t,e){let i=new ms,s=new se,r=new se,a=new be,o=new Ya,c=new Za,l={},h=e.maxTextureSize,f={[_s]:Tn,[Tn]:_s,[En]:En},u=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:sy,fragmentShader:ry}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new ei;m.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ye(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yi;let g=this.type;this.render=function(S,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Nf&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yi);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Us),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=S.length;I<F;I++){let B=S[I],z=B.shadow;if(z===void 0){jt("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let K=z.getFrameExtents();s.multiply(K),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,z.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===wr){if(B.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new kn(s.x,s.y,{format:Ss,type:pi,minFilter:un,magFilter:un,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new qi(s.x,s.y,Hn),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Ci,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ke,z.map.depthTexture.magFilter=ke}else B.isPointLight?(z.map=new Io(s.x),z.map.depthTexture=new co(s.x,di)):(z.map=new kn(s.x,s.y),z.map.depthTexture=new qi(s.x,s.y,di)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Ci,this.type===Yi?(z.map.depthTexture.compareFunction=G?Oh:Fh,z.map.depthTexture.minFilter=un,z.map.depthTexture.magFilter=un):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ke,z.map.depthTexture.magFilter=ke);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let $=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,b);let st=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let ut=0;ut<$;ut++){let Pt=z.getCamera(ut);if(B.isPointLight){let Z=z.camera,rt=z.matrix,pt=B.distance||Z.far;pt!==Z.far&&(Z.far=pt,Z.updateProjectionMatrix()),Co.setFromMatrixPosition(B.matrixWorld),Z.position.copy(Co),qh.copy(Z.position),qh.add(oy[ut]),Z.up.copy(ay[ut]),Z.lookAt(qh),Z.updateMatrixWorld(),rt.makeTranslation(-Co.x,-Co.y,-Co.z),Bd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Bd,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,ut),n.clear();else{ut===0&&(n.setRenderTarget(z.map),n.clear());let Z=z.getViewport(ut);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(a)}i=z.getFrustum(ut),M(x,b,Pt,B,st,this.type)}z.isPointLightShadow!==!0&&this.type===wr&&_(z,b),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(P,R,D)};function _(S,x){let b=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new kn(s.x,s.y,{format:Ss,type:pi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(x,null,b,u,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(x,null,b,d,v,null)}function w(S,x,b,P){let R=null,D=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)R=D;else if(R=b.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=R.uuid,L=x.uuid,I=l[N];I===void 0&&(I={},l[N]=I);let F=I[L];F===void 0&&(F=R.clone(),I[L]=F,x.addEventListener("dispose",A)),R=F}if(R.visible=x.visible,R.wireframe=x.wireframe,P===wr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=n.properties.get(R);N.light=b}return R}function M(S,x,b,P,R,D){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===wr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let I=t.update(S),F=S.material;if(Array.isArray(F)){let B=I.groups;for(let z=0,K=B.length;z<K;z++){let G=B[z],$=F[G.materialIndex];if($&&$.visible){let st=w(S,$,P,D);S.onBeforeShadow(n,S,x,b,I,st,G),n.renderBufferDirect(b,null,I,st,S,G),S.onAfterShadow(n,S,x,b,I,st,G)}}}else if(F.visible){let B=w(S,F,P,D);S.onBeforeShadow(n,S,x,b,I,B,null),n.renderBufferDirect(b,null,I,B,S,null),S.onAfterShadow(n,S,x,b,I,B,null)}}let L=S.children;for(let I=0,F=L.length;I<F;I++)M(L[I],x,b,P,R,D)}function A(S){S.target.removeEventListener("dispose",A);for(let b in l){let P=l[b],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function cy(n,t){function e(){let O=!1,tt=new be,ht=null,ft=new be(0,0,0,0);return{setMask:function(Mt){ht!==Mt&&!O&&(n.colorMask(Mt,Mt,Mt,Mt),ht=Mt)},setLocked:function(Mt){O=Mt},setClear:function(Mt,bt,Jt,lt,ae){ae===!0&&(Mt*=lt,bt*=lt,Jt*=lt),tt.set(Mt,bt,Jt,lt),ft.equals(tt)===!1&&(n.clearColor(Mt,bt,Jt,lt),ft.copy(tt))},reset:function(){O=!1,ht=null,ft.set(-1,0,0,0)}}}function i(){let O=!1,tt=!1,ht=null,ft=null,Mt=null;return{setReversed:function(bt){if(tt!==bt){let Jt=t.get("EXT_clip_control");bt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),tt=bt;let lt=Mt;Mt=null,this.setClear(lt)}},getReversed:function(){return tt},setTest:function(bt){bt?Q(n.DEPTH_TEST):vt(n.DEPTH_TEST)},setMask:function(bt){ht!==bt&&!O&&(n.depthMask(bt),ht=bt)},setFunc:function(bt){if(tt&&(bt=dd[bt]),ft!==bt){switch(bt){case Ia:n.depthFunc(n.NEVER);break;case La:n.depthFunc(n.ALWAYS);break;case Na:n.depthFunc(n.LESS);break;case ur:n.depthFunc(n.LEQUAL);break;case Da:n.depthFunc(n.EQUAL);break;case Ua:n.depthFunc(n.GEQUAL);break;case Fa:n.depthFunc(n.GREATER);break;case Oa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=bt}},setLocked:function(bt){O=bt},setClear:function(bt){Mt!==bt&&(Mt=bt,tt&&(bt=1-bt),n.clearDepth(bt))},reset:function(){O=!1,ht=null,ft=null,Mt=null,tt=!1}}}function s(){let O=!1,tt=null,ht=null,ft=null,Mt=null,bt=null,Jt=null,lt=null,ae=null;return{setTest:function(Vt){O||(Vt?Q(n.STENCIL_TEST):vt(n.STENCIL_TEST))},setMask:function(Vt){tt!==Vt&&!O&&(n.stencilMask(Vt),tt=Vt)},setFunc:function(Vt,At,he){(ht!==Vt||ft!==At||Mt!==he)&&(n.stencilFunc(Vt,At,he),ht=Vt,ft=At,Mt=he)},setOp:function(Vt,At,he){(bt!==Vt||Jt!==At||lt!==he)&&(n.stencilOp(Vt,At,he),bt=Vt,Jt=At,lt=he)},setLocked:function(Vt){O=Vt},setClear:function(Vt){ae!==Vt&&(n.clearStencil(Vt),ae=Vt)},reset:function(){O=!1,tt=null,ht=null,ft=null,Mt=null,bt=null,Jt=null,lt=null,ae=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],v=null,p=!1,g=null,_=null,w=null,M=null,A=null,S=null,x=null,b=new pe(0,0,0),P=0,R=!1,D=null,N=null,L=null,I=null,F=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,K=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=K>=2);let $=null,st={},ut=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),Z=new be().fromArray(ut),rt=new be().fromArray(Pt);function pt(O,tt,ht,ft){let Mt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(O,bt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Jt=0;Jt<ht;Jt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(tt+Jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return bt}let It={};It[n.TEXTURE_2D]=pt(n.TEXTURE_2D,n.TEXTURE_2D,1),It[n.TEXTURE_CUBE_MAP]=pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[n.TEXTURE_2D_ARRAY]=pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),It[n.TEXTURE_3D]=pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(n.DEPTH_TEST),a.setFunc(ur),Zt(!1),We(dh),Q(n.CULL_FACE),me(Us);function Q(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function vt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Xt(O,tt){return O===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===tt&&u[n.READ_FRAMEBUFFER]===tt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,tt),u[n.DRAW_FRAMEBUFFER]=tt,u[n.READ_FRAMEBUFFER]=tt,!0):u[O]===tt?!1:(n.bindFramebuffer(O,tt),u[O]=tt,!0)}function Lt(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),u[O]||null}function Qt(O,tt){let ht=m,ft=!1;if(O){ht=d.get(tt),ht===void 0&&(ht=[],d.set(tt,ht));let Mt=O.textures;if(ht.length!==Mt.length||ht[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,Jt=Mt.length;bt<Jt;bt++)ht[bt]=n.COLOR_ATTACHMENT0+bt;ht.length=Mt.length,ft=!0}}else ht[0]!==n.BACK&&(ht[0]=n.BACK,ft=!0);ft&&n.drawBuffers(ht)}function ue(O){return v!==O?(n.useProgram(O),v=O,!0):!1}let te={[Fs]:n.FUNC_ADD,[Uf]:n.FUNC_SUBTRACT,[Ff]:n.FUNC_REVERSE_SUBTRACT};te[Of]=n.MIN,te[Bf]=n.MAX;let Ae={[zf]:n.ZERO,[kf]:n.ONE,[Vf]:n.SRC_COLOR,[xh]:n.SRC_ALPHA,[Yf]:n.SRC_ALPHA_SATURATE,[Xf]:n.DST_COLOR,[Hf]:n.DST_ALPHA,[Gf]:n.ONE_MINUS_SRC_COLOR,[vh]:n.ONE_MINUS_SRC_ALPHA,[qf]:n.ONE_MINUS_DST_COLOR,[Wf]:n.ONE_MINUS_DST_ALPHA,[Zf]:n.CONSTANT_COLOR,[Jf]:n.ONE_MINUS_CONSTANT_COLOR,[$f]:n.CONSTANT_ALPHA,[Kf]:n.ONE_MINUS_CONSTANT_ALPHA};function me(O,tt,ht,ft,Mt,bt,Jt,lt,ae,Vt){if(O===Us){p===!0&&(vt(n.BLEND),p=!1);return}if(p===!1&&(Q(n.BLEND),p=!0),O!==Df){if(O!==g||Vt!==R){if((_!==Fs||A!==Fs)&&(n.blendEquation(n.FUNC_ADD),_=Fs,A=Fs),Vt)switch(O){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ph:n.blendFunc(n.ONE,n.ONE);break;case mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ee("WebGLState: Invalid blending: ",O);break}else switch(O){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ph:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case mh:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",O);break}w=null,M=null,S=null,x=null,b.set(0,0,0),P=0,g=O,R=Vt}return}Mt=Mt||tt,bt=bt||ht,Jt=Jt||ft,(tt!==_||Mt!==A)&&(n.blendEquationSeparate(te[tt],te[Mt]),_=tt,A=Mt),(ht!==w||ft!==M||bt!==S||Jt!==x)&&(n.blendFuncSeparate(Ae[ht],Ae[ft],Ae[bt],Ae[Jt]),w=ht,M=ft,S=bt,x=Jt),(lt.equals(b)===!1||ae!==P)&&(n.blendColor(lt.r,lt.g,lt.b,ae),b.copy(lt),P=ae),g=O,R=!1}function Ce(O,tt){O.side===En?vt(n.CULL_FACE):Q(n.CULL_FACE);let ht=O.side===Tn;tt&&(ht=!ht),Zt(ht),O.blending===ys&&O.transparent===!1?me(Us):me(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let ft=O.stencilWrite;o.setTest(ft),ft&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Et(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(O){D!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),D=O)}function We(O){O!==If?(Q(n.CULL_FACE),O!==N&&(O===dh?n.cullFace(n.BACK):O===Lf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):vt(n.CULL_FACE),N=O}function J(O){O!==L&&(z&&n.lineWidth(O),L=O)}function Et(O,tt,ht){O?(Q(n.POLYGON_OFFSET_FILL),(I!==tt||F!==ht)&&(I=tt,F=ht,a.getReversed()&&(tt=-tt,ht=-ht),n.polygonOffset(tt,ht))):vt(n.POLYGON_OFFSET_FILL)}function ne(O){O?Q(n.SCISSOR_TEST):vt(n.SCISSOR_TEST)}function Te(O){O===void 0&&(O=n.TEXTURE0+B-1),$!==O&&(n.activeTexture(O),$=O)}function U(O,tt,ht){ht===void 0&&($===null?ht=n.TEXTURE0+B-1:ht=$);let ft=st[ht];ft===void 0&&(ft={type:void 0,texture:void 0},st[ht]=ft),(ft.type!==O||ft.texture!==tt)&&($!==ht&&(n.activeTexture(ht),$=ht),n.bindTexture(O,tt||It[O]),ft.type=O,ft.texture=tt)}function Gt(){let O=st[$];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function at(){try{n.compressedTexImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function zt(){try{n.compressedTexImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function ct(){try{n.texSubImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function _e(){try{n.texSubImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function Ut(){try{n.compressedTexSubImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function Nt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function C(){try{n.texStorage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function T(){try{n.texStorage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function Y(){try{n.texImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function ot(){try{n.texImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function et(O){return f[O]!==void 0?f[O]:n.getParameter(O)}function mt(O,tt){f[O]!==tt&&(n.pixelStorei(O,tt),f[O]=tt)}function it(O){Z.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Z.copy(O))}function j(O){rt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),rt.copy(O))}function nt(O,tt){let ht=l.get(tt);ht===void 0&&(ht=new WeakMap,l.set(tt,ht));let ft=ht.get(O);ft===void 0&&(ft=n.getUniformBlockIndex(tt,O.name),n.uniformBlockBinding(tt,ft,ft),ht.set(O,ft))}function yt(O,tt,ht){let Mt=l.get(tt).get(O);c[Mt]!==ht&&(n.bindBufferBase(n.UNIFORM_BUFFER,Mt,ht),c[Mt]=ht)}function Dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},$=null,st={},u={},c={},d=new WeakMap,m=[],v=null,p=!1,g=null,_=null,w=null,M=null,A=null,S=null,x=null,b=new pe(0,0,0),P=0,R=!1,D=null,N=null,L=null,I=null,F=null,Z.set(0,0,n.canvas.width,n.canvas.height),rt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:vt,bindFramebuffer:Xt,getBoundFramebuffer:Lt,drawBuffers:Qt,useProgram:ue,setBlending:me,setMaterial:Ce,setFlipSided:Zt,setCullFace:We,setLineWidth:J,setPolygonOffset:Et,setScissorTest:ne,activeTexture:Te,bindTexture:U,unbindTexture:Gt,compressedTexImage2D:at,compressedTexImage3D:zt,texImage2D:Y,texImage3D:ot,pixelStorei:mt,getParameter:et,updateUBOMapping:nt,uniformBlockBinding:yt,texStorage2D:C,texStorage3D:T,texSubImage2D:ct,texSubImage3D:_e,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Nt,scissor:it,viewport:j,reset:Dt}}function hy(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new se,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,v=new FinalizationRegistry(C=>m.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return p?new OffscreenCanvas(C,T):dr("canvas")}function _(C,T,Y){let ot=1,et=Nt(C);if((et.width>Y||et.height>Y)&&(ot=Y/Math.max(et.width,et.height)),ot<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let mt=Math.floor(ot*et.width),it=Math.floor(ot*et.height);u===void 0&&(u=g(mt,it));let j=T?g(mt,it):u;return j.width=mt,j.height=it,j.getContext("2d").drawImage(C,0,0,mt,it),jt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+mt+"x"+it+")."),j}else return"data"in C&&jt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function w(C){return C.type===Hn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(C,T,Y,ot,et,mt=!1){if(C!==null){if(n[C]!==void 0)return n[C];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let it;ot&&(it=t.get("EXT_texture_norm16"),it||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===n.RED&&(Y===n.FLOAT&&(j=n.R32F),Y===n.HALF_FLOAT&&(j=n.R16F),Y===n.UNSIGNED_BYTE&&(j=n.R8),Y===n.UNSIGNED_SHORT&&it&&(j=it.R16_EXT),Y===n.SHORT&&it&&(j=it.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.R8UI),Y===n.UNSIGNED_SHORT&&(j=n.R16UI),Y===n.UNSIGNED_INT&&(j=n.R32UI),Y===n.BYTE&&(j=n.R8I),Y===n.SHORT&&(j=n.R16I),Y===n.INT&&(j=n.R32I)),T===n.RG&&(Y===n.FLOAT&&(j=n.RG32F),Y===n.HALF_FLOAT&&(j=n.RG16F),Y===n.UNSIGNED_BYTE&&(j=n.RG8),Y===n.UNSIGNED_SHORT&&it&&(j=it.RG16_EXT),Y===n.SHORT&&it&&(j=it.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.RG8UI),Y===n.UNSIGNED_SHORT&&(j=n.RG16UI),Y===n.UNSIGNED_INT&&(j=n.RG32UI),Y===n.BYTE&&(j=n.RG8I),Y===n.SHORT&&(j=n.RG16I),Y===n.INT&&(j=n.RG32I)),T===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(j=n.RGB16UI),Y===n.UNSIGNED_INT&&(j=n.RGB32UI),Y===n.BYTE&&(j=n.RGB8I),Y===n.SHORT&&(j=n.RGB16I),Y===n.INT&&(j=n.RGB32I)),T===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),Y===n.UNSIGNED_INT&&(j=n.RGBA32UI),Y===n.BYTE&&(j=n.RGBA8I),Y===n.SHORT&&(j=n.RGBA16I),Y===n.INT&&(j=n.RGBA32I)),T===n.RGB&&(Y===n.UNSIGNED_SHORT&&it&&(j=it.RGB16_EXT),Y===n.SHORT&&it&&(j=it.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),T===n.RGBA){let nt=mt?io:ye.getTransfer(et);Y===n.FLOAT&&(j=n.RGBA32F),Y===n.HALF_FLOAT&&(j=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(j=nt===Le?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&it&&(j=it.RGBA16_EXT),Y===n.SHORT&&it&&(j=it.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(C,T){let Y;return C?T===null||T===di||T===Os?Y=n.DEPTH24_STENCIL8:T===Hn?Y=n.DEPTH32F_STENCIL8:T===Ar&&(Y=n.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===di||T===Os?Y=n.DEPTH_COMPONENT24:T===Hn?Y=n.DEPTH_COMPONENT32F:T===Ar&&(Y=n.DEPTH_COMPONENT16),Y}function b(C,T){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==ke&&C.minFilter!==un?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function P(C){let T=new WeakRef(C);i.get(C).__ref=T,m.add(T),v.register(C,T,T)}function R(C){let T=i.get(C).__ref;T!==void 0&&(m.delete(T),v.unregister(T))}function D(C){L(C.target)}function N(C){I(C.target)}function L(C){C.removeEventListener("dispose",D),R(C),B(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function I(C){C.removeEventListener("dispose",N),R(C),K(C)}function F(){for(let C of m){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):L(T))}m.clear(),f.clear()}function B(C){let T=i.get(C);if(T.__webglInit===void 0)return;let Y=C.source,ot=d.get(Y);if(ot){let et=ot[T.__cacheKey];et.usedTimes--,et.usedTimes===0&&z(C),Object.keys(ot).length===0&&d.delete(Y)}i.remove(C)}function z(C){let T=i.get(C);n.deleteTexture(T.__webglTexture);let Y=C.source,ot=d.get(Y);delete ot[T.__cacheKey],a.memory.textures--}function K(C){let T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=C.depthTexture;if(Y&&Y.renderTarget===C&&L(Y),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(T.__webglFramebuffer[et]))for(let mt=0;mt<T.__webglFramebuffer[et].length;mt++)n.deleteFramebuffer(T.__webglFramebuffer[et][mt]);else n.deleteFramebuffer(T.__webglFramebuffer[et]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[et])}else{if(Array.isArray(T.__webglFramebuffer))for(let et=0;et<T.__webglFramebuffer.length;et++)n.deleteFramebuffer(T.__webglFramebuffer[et]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let et=0;et<T.__webglColorRenderbuffer.length;et++)T.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[et]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ot=C.textures;for(let et=0,mt=ot.length;et<mt;et++){let it=i.get(ot[et]);it.__webglTexture&&(n.deleteTexture(it.__webglTexture),a.memory.textures--),i.remove(ot[et])}i.remove(C)}let G=0;function $(){G=0}function st(){return G}function ut(C){G=C}function Pt(){let C=G;return C>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function Z(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function rt(C,T){let Y=i.get(C);if(C.isVideoTexture&&_e(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){let ot=C.image;if(ot===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{me(Y,C,T);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+T)}function pt(C,T){let Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){me(Y,C,T);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+T)}function It(C,T){let Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){me(Y,C,T);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+T)}function Q(C,T){let Y=i.get(C);if(C.version>0&&Y.__version!==C.version){Ce(Y,C,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+T)}let vt={[fs]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[Ba]:n.MIRRORED_REPEAT},Xt={[ke]:n.NEAREST,[al]:n.NEAREST_MIPMAP_NEAREST,[Rh]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[td]:n.LINEAR_MIPMAP_NEAREST,[fi]:n.LINEAR_MIPMAP_LINEAR},Lt={[sd]:n.NEVER,[Bh]:n.ALWAYS,[rd]:n.LESS,[Fh]:n.LEQUAL,[od]:n.EQUAL,[Oh]:n.GEQUAL,[ad]:n.GREATER,[ld]:n.NOTEQUAL};function Qt(C,T){let Y=T.magFilter,ot=T.minFilter;if(T.type===Hn&&T.format!==Ci&&T.format!==Li&&t.has("OES_texture_float_linear")===!1&&((Y!==ke||ot!==ke&&ot!==al)&&Ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=ke,ot=ot!==ke&&ot!==un&&T.mipmaps.length>0?al:ke),n.texParameteri(C,n.TEXTURE_WRAP_S,vt[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,vt[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,vt[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Xt[Y]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Xt[ot]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Lt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ke||T.minFilter!==Rh&&T.minFilter!==fi||T.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ue(C,T){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",D),P(T));let ot=T.source,et=d.get(ot);et===void 0&&(et={},d.set(ot,et));let mt=Z(T);if(mt!==C.__cacheKey){et[mt]===void 0&&(et[mt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),et[mt].usedTimes++;let it=et[C.__cacheKey];it!==void 0&&(et[C.__cacheKey].usedTimes--,it.usedTimes===0&&z(T)),C.__cacheKey=mt,C.__webglTexture=et[mt].texture}return Y}function te(C,T,Y){return Math.floor(Math.floor(C/Y)/T)}function Ae(C,T,Y,ot){let mt=C.updateRanges;if(mt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Y,ot,T.data);else{mt.sort((Dt,O)=>Dt.start-O.start);let it=0;for(let Dt=1;Dt<mt.length;Dt++){let O=mt[it],tt=mt[Dt],ht=O.start+O.count,ft=te(tt.start,T.width,4),Mt=te(O.start,T.width,4);tt.start<=ht+1&&ft===Mt&&te(tt.start+tt.count-1,T.width,4)===ft?O.count=Math.max(O.count,tt.start+tt.count-O.start):(++it,mt[it]=tt)}mt.length=it+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),yt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Dt=0,O=mt.length;Dt<O;Dt++){let tt=mt[Dt],ht=Math.floor(tt.start/4),ft=Math.ceil(tt.count/4),Mt=ht%T.width,bt=Math.floor(ht/T.width),Jt=ft,lt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(n.TEXTURE_2D,0,Mt,bt,Jt,lt,Y,ot,T.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt)}}function me(C,T,Y){let ot=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ot=n.TEXTURE_3D);let et=ue(C,T),mt=T.source;e.bindTexture(ot,C.__webglTexture,n.TEXTURE0+Y);let it=i.get(mt);if(mt.version!==it.__version||et===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let lt=ye.getPrimaries(ye.workingColorSpace),ae=T.colorSpace===Wn?null:ye.getPrimaries(T.colorSpace),Vt=T.colorSpace===Wn||lt===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let nt=_(T.image,!1,s.maxTextureSize);nt=Ut(T,nt);let yt=r.convert(T.format,T.colorSpace),Dt=r.convert(T.type),O=S(T.internalFormat,yt,Dt,T.normalized,T.colorSpace,T.isVideoTexture);Qt(ot,T);let tt,ht=T.mipmaps,ft=T.isVideoTexture!==!0,Mt=it.__version===void 0||et===!0,bt=mt.dataReady,Jt=b(T,nt);if(T.isDepthTexture)O=x(T.format===Li,T.type),Mt&&(ft?e.texStorage2D(n.TEXTURE_2D,1,O,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,O,nt.width,nt.height,0,yt,Dt,null));else if(T.isDataTexture)if(ht.length>0){ft&&Mt&&e.texStorage2D(n.TEXTURE_2D,Jt,O,ht[0].width,ht[0].height);for(let lt=0,ae=ht.length;lt<ae;lt++)tt=ht[lt],ft?bt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,tt.width,tt.height,yt,Dt,tt.data):e.texImage2D(n.TEXTURE_2D,lt,O,tt.width,tt.height,0,yt,Dt,tt.data);T.generateMipmaps=!1}else ft?(Mt&&e.texStorage2D(n.TEXTURE_2D,Jt,O,nt.width,nt.height),bt&&Ae(T,nt,yt,Dt)):e.texImage2D(n.TEXTURE_2D,0,O,nt.width,nt.height,0,yt,Dt,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ft&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,O,ht[0].width,ht[0].height,nt.depth);for(let lt=0,ae=ht.length;lt<ae;lt++)if(tt=ht[lt],T.format!==Nn)if(yt!==null)if(ft){if(bt)if(T.layerUpdates.size>0){let Vt=Wh(tt.width,tt.height,T.format,T.type);for(let At of T.layerUpdates){let he=tt.data.subarray(At*Vt/tt.data.BYTES_PER_ELEMENT,(At+1)*Vt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,At,tt.width,tt.height,1,yt,he)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,tt.width,tt.height,nt.depth,yt,tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,O,tt.width,tt.height,nt.depth,0,tt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,tt.width,tt.height,nt.depth,yt,Dt,tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,O,tt.width,tt.height,nt.depth,0,yt,Dt,tt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ft&&Mt&&e.texStorage2D(n.TEXTURE_2D,Jt,O,ht[0].width,ht[0].height);for(let lt=0,ae=ht.length;lt<ae;lt++)tt=ht[lt],T.format!==Nn?yt!==null?ft?bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,tt.width,tt.height,yt,tt.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,O,tt.width,tt.height,0,tt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?bt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,tt.width,tt.height,yt,Dt,tt.data):e.texImage2D(n.TEXTURE_2D,lt,O,tt.width,tt.height,0,yt,Dt,tt.data)}else if(T.isDataArrayTexture)if(ft){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,O,nt.width,nt.height,nt.depth),bt)if(T.layerUpdates.size>0){let lt=Wh(nt.width,nt.height,T.format,T.type);for(let ae of T.layerUpdates){let Vt=nt.data.subarray(ae*lt/nt.data.BYTES_PER_ELEMENT,(ae+1)*lt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,nt.width,nt.height,1,yt,Dt,Vt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,yt,Dt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,nt.width,nt.height,nt.depth,0,yt,Dt,nt.data);else if(T.isData3DTexture)ft?(Mt&&e.texStorage3D(n.TEXTURE_3D,Jt,O,nt.width,nt.height,nt.depth),bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,yt,Dt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,O,nt.width,nt.height,nt.depth,0,yt,Dt,nt.data);else if(T.isFramebufferTexture){if(Mt)if(ft)e.texStorage2D(n.TEXTURE_2D,Jt,O,nt.width,nt.height);else{let lt=nt.width,ae=nt.height;for(let Vt=0;Vt<Jt;Vt++)e.texImage2D(n.TEXTURE_2D,Vt,O,lt,ae,0,yt,Dt,null),lt>>=1,ae>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let lt=n.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==lt){lt.appendChild(nt),f.add(T),lt.onpaint=he=>{let Xe=he.changedElements;for(let bn of f)Xe.includes(bn.image)&&(bn.needsUpdate=!0)},lt.requestPaint();return}let ae;try{ae=lt.getElementImageDefaultSize(nt)}catch(he){if(he.name!=="InvalidStateError")throw he;lt.requestPaint();return}let Vt=Math.ceil(ae.width),At=Math.ceil(ae.height);if(Vt===0||At===0)return;(Mt||C.__width!==Vt||C.__height!==At)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Vt,At,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Vt,C.__height=At),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,nt,{width:Vt,height:At}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ht.length>0){if(ft&&Mt){let lt=Nt(ht[0]);e.texStorage2D(n.TEXTURE_2D,Jt,O,lt.width,lt.height)}for(let lt=0,ae=ht.length;lt<ae;lt++)tt=ht[lt],ft?bt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,yt,Dt,tt):e.texImage2D(n.TEXTURE_2D,lt,O,yt,Dt,tt);T.generateMipmaps=!1}else if(ft){if(Mt){let lt=Nt(nt);e.texStorage2D(n.TEXTURE_2D,Jt,O,lt.width,lt.height)}bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Dt,nt)}else e.texImage2D(n.TEXTURE_2D,0,O,yt,Dt,nt);w(T)&&T.mipmapsAutoUpdate===!0&&M(ot),it.__version=mt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ce(C,T,Y){if(T.image.length!==6)return;let ot=ue(C,T),et=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+Y);let mt=i.get(et);if(et.version!==mt.__version||ot===!0){e.activeTexture(n.TEXTURE0+Y);let it=ye.getPrimaries(ye.workingColorSpace),j=T.colorSpace===Wn?null:ye.getPrimaries(T.colorSpace),nt=T.colorSpace===Wn||it===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let yt=T.isCompressedTexture||T.image[0].isCompressedTexture,Dt=T.image[0]&&T.image[0].isDataTexture,O=[];for(let At=0;At<6;At++)!yt&&!Dt?O[At]=_(T.image[At],!0,s.maxCubemapSize):O[At]=Dt?T.image[At].image:T.image[At],O[At]=Ut(T,O[At]);let tt=O[0],ht=r.convert(T.format,T.colorSpace),ft=r.convert(T.type),Mt=S(T.internalFormat,ht,ft,T.normalized,T.colorSpace),bt=T.isVideoTexture!==!0,Jt=mt.__version===void 0||ot===!0,lt=et.dataReady,ae=b(T,tt);Qt(n.TEXTURE_CUBE_MAP,T);let Vt;if(T.isDepthTexture){if(Mt=x(T.format===Li,T.type),Jt)if(bt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Mt,tt.width,tt.height);else for(let At=0;At<6;At++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Mt,tt.width,tt.height,0,ht,ft,null)}else if(yt){bt&&Jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ae,Mt,tt.width,tt.height);for(let At=0;At<6;At++){Vt=O[At].mipmaps;for(let he=0;he<Vt.length;he++){let Xe=Vt[he];T.format!==Nn?ht!==null?bt?lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,he,0,0,Xe.width,Xe.height,ht,Xe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,he,Mt,Xe.width,Xe.height,0,Xe.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,he,0,0,Xe.width,Xe.height,ht,ft,Xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,he,Mt,Xe.width,Xe.height,0,ht,ft,Xe.data)}}}else{if(Vt=T.mipmaps,bt&&Jt){Vt.length>0&&ae++;let At=Nt(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ae,Mt,At.width,At.height)}for(let At=0;At<6;At++)if(Dt){bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,O[At].width,O[At].height,ht,ft,O[At].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Mt,O[At].width,O[At].height,0,ht,ft,O[At].data);for(let he=0;he<Vt.length;he++){let bn=Vt[he].image[At].image;bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,he+1,0,0,bn.width,bn.height,ht,ft,bn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,he+1,Mt,bn.width,bn.height,0,ht,ft,bn.data)}}else{bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ht,ft,O[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Mt,ht,ft,O[At]);for(let he=0;he<Vt.length;he++){let Xe=Vt[he];bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,he+1,0,0,ht,ft,Xe.image[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,he+1,Mt,ht,ft,Xe.image[At])}}}w(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),mt.__version=et.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Zt(C,T,Y,ot,et,mt){let it=r.convert(Y.format,Y.colorSpace),j=r.convert(Y.type),nt=S(Y.internalFormat,it,j,Y.normalized,Y.colorSpace),yt=i.get(T),Dt=i.get(Y);if(Dt.__renderTarget=T,!yt.__hasExternalTextures){let O=Math.max(1,T.width>>mt),tt=Math.max(1,T.height>>mt);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,mt,nt,O,tt,T.depth,0,it,j,null):e.texImage2D(et,mt,nt,O,tt,0,it,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),ct(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,et,Dt.__webglTexture,0,zt(T)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,et,Dt.__webglTexture,mt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function We(C,T,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){let ot=T.depthTexture,et=ot&&ot.isDepthTexture?ot.type:null,mt=x(T.stencilBuffer,et),it=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ct(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(T),mt,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(T),mt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,mt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,C)}else{let ot=T.textures;for(let et=0;et<ot.length;et++){let mt=ot[et],it=r.convert(mt.format,mt.colorSpace),j=r.convert(mt.type),nt=S(mt.internalFormat,it,j,mt.normalized,mt.colorSpace);ct(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(T),nt,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(T),nt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,nt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function J(C,T,Y){let ot=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(T.depthTexture);et.__renderTarget=T;let mt=ot?T.depthTexture.image[0]:T.depthTexture.image;(!et.__webglTexture||mt.width!==T.width||mt.height!==T.height)&&(mt.width=T.width,mt.height=T.height,T.depthTexture.needsUpdate=!0),ot?Q(T.depthTexture,0):rt(T.depthTexture,0);let it=et.__webglTexture,j=zt(T),nt=ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,yt=T.depthTexture.format===Li?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ci)ct(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,nt,it,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,yt,nt,it,0);else if(T.depthTexture.format===Li)ct(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,nt,it,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,yt,nt,it,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(C){let T=i.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ot=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ot){let et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ot.removeEventListener("dispose",et)};ot.addEventListener("dispose",et),T.__depthDisposeCallback=et}T.__boundDepthTexture=ot}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let ot=0;ot<6;ot++)J(T.__webglFramebuffer[ot],C,ot);else C.texture.mipmaps.length>0?J(T.__webglFramebuffer[0],C,0):J(T.__webglFramebuffer,C,0);else if(Y){T.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ot]),T.__webglDepthbuffer[ot]===void 0)T.__webglDepthbuffer[ot]=n.createRenderbuffer(),We(T.__webglDepthbuffer[ot],C,!1);else{let et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,mt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),We(T.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,mt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(C,T,Y){let ot=i.get(C);T!==void 0&&Zt(ot.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Et(C)}function Te(C){let T=C.texture,Y=i.get(C),ot=i.get(T);C.addEventListener("dispose",N),P(C);let et=C.textures,mt=C.isWebGLCubeRenderTarget===!0,it=et.length>1;if(it||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=T.version,a.memory.textures++),mt){Y.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){Y.__webglFramebuffer[j]=[];for(let nt=0;nt<T.mipmaps.length;nt++)Y.__webglFramebuffer[j][nt]=n.createFramebuffer()}else Y.__webglFramebuffer[j]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)Y.__webglFramebuffer[j]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(it)for(let j=0,nt=et.length;j<nt;j++){let yt=i.get(et[j]);yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ct(C)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let nt=et[j];Y.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[j]);let yt=r.convert(nt.format,nt.colorSpace),Dt=r.convert(nt.type),O=S(nt.internalFormat,yt,Dt,nt.normalized,nt.colorSpace,C.isXRRenderTarget===!0),tt=zt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,O,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,Y.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),We(Y.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(mt){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),Qt(n.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)Zt(Y.__webglFramebuffer[j][nt],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,nt);else Zt(Y.__webglFramebuffer[j],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);w(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(it){for(let j=0,nt=et.length;j<nt;j++){let yt=et[j],Dt=i.get(yt),O=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(O=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,Dt.__webglTexture),Qt(O,yt),Zt(Y.__webglFramebuffer,C,yt,n.COLOR_ATTACHMENT0+j,O,0),w(yt)&&M(O)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,ot.__webglTexture),Qt(j,T),T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)Zt(Y.__webglFramebuffer[nt],C,T,n.COLOR_ATTACHMENT0,j,nt);else Zt(Y.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,j,0);w(T)?M(j):T.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Et(C)}function U(C){let T=C.textures;for(let Y=0,ot=T.length;Y<ot;Y++){let et=T[Y];if(w(et)&&et.mipmapsAutoUpdate===!0){let mt=A(C),it=i.get(et).__webglTexture;e.bindTexture(mt,it),M(mt),e.unbindTexture()}}}let Gt=[];function at(C){if(C.samples>0){if(ct(C)===!1){let T=C.textures,Y=C.width,ot=C.height,et=n.COLOR_BUFFER_BIT,mt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=i.get(C),j=T.length>1;if(j)for(let yt=0;yt<T.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,it.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let yt=0;yt<T.length;yt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,it.__webglColorRenderbuffer[yt]);let Dt=i.get(T[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Dt,0)}n.blitFramebuffer(0,0,Y,ot,0,0,Y,ot,et,n.NEAREST),c===!0&&(Gt.length=0,Gt.push(n.COLOR_ATTACHMENT0+yt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Gt.push(mt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let yt=0;yt<T.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,it.__webglColorRenderbuffer[yt]);let Dt=i.get(T[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,it.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,Dt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function zt(C){return Math.min(s.maxSamples,C.samples)}function ct(C){let T=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function _e(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Ut(C,T){let Y=C.colorSpace,ot=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==no&&Y!==Wn&&(ye.getTransfer(Y)===Le?(ot!==Nn||et!==Ln)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",Y)),T}function Nt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Pt,this.resetTextureUnits=$,this.getTextureUnits=st,this.setTextureUnits=ut,this.setTexture2D=rt,this.setTexture2DArray=pt,this.setTexture3D=It,this.setTextureCube=Q,this.rebindTextures=ne,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Zt,this.useMultisampledRTT=ct,this.dispose=F}function uy(n,t){function e(i,s=Wn){let r,a=ye.getTransfer(s);if(i===Ln)return n.UNSIGNED_BYTE;if(i===cl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ih)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ch)return n.BYTE;if(i===Ph)return n.SHORT;if(i===Ar)return n.UNSIGNED_SHORT;if(i===ll)return n.INT;if(i===di)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===pi)return n.HALF_FLOAT;if(i===Nh)return n.ALPHA;if(i===Dh)return n.RGB;if(i===Nn)return n.RGBA;if(i===Ci)return n.DEPTH_COMPONENT;if(i===Li)return n.DEPTH_STENCIL;if(i===Uh)return n.RED;if(i===ul)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===fl)return n.RG_INTEGER;if(i===dl)return n.RGBA_INTEGER;if(i===So||i===bo||i===wo||i===Ao)if(a===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pl||i===ml||i===gl||i===xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vl||i===_l||i===yl||i===Ml||i===Sl||i===To||i===bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vl||i===_l)return a===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ml)return r.COMPRESSED_R11_EAC;if(i===Sl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===To)return r.COMPRESSED_RG11_EAC;if(i===bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wl||i===Al||i===Tl||i===El||i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===Nl||i===Dl||i===Ul||i===Fl||i===Ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Al)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===El)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Il)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ll)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ul)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ol)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bl||i===zl||i===kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Bl)return a===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vl||i===Gl||i===Eo||i===Hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dy=`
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

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ni({vertexShader:fy,fragmentShader:dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new Ns(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends Pi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,m=null,v=typeof XRWebGLBinding<"u",p=new tu,g={},_=e.getContextAttributes(),w=null,M=null,A=[],S=[],x=new se,b=null,P=null,R=new hn;R.viewport=new be;let D=new hn;D.viewport=new be;let N=[R,D],L=new ol,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let rt=A[Z];return rt===void 0&&(rt=new xr,A[Z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Z){let rt=A[Z];return rt===void 0&&(rt=new xr,A[Z]=rt),rt.getGripSpace()},this.getHand=function(Z){let rt=A[Z];return rt===void 0&&(rt=new xr,A[Z]=rt),rt.getHandSpace()};function B(Z){let rt=S.indexOf(Z.inputSource);if(rt===-1)return;let pt=A[rt];pt!==void 0&&(pt.update(Z.inputSource,Z.frame,l||a),pt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<A.length;Z++){let rt=S[Z];rt!==null&&(S[Z]=null,A[Z].disconnect(rt))}I=null,F=null,p.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(w),d=null,u=null,f=null,s=null,M=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,It=null,Q=null;_.depth&&(Q=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=_.stencil?Li:Ci,It=_.stencil?Os:di);let vt={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new kn(u.textureWidth,u.textureHeight,{format:Nn,type:Ln,depthTexture:new qi(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let pt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new kn(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(Z){for(let rt=0;rt<Z.removed.length;rt++){let pt=Z.removed[rt],It=S.indexOf(pt);It>=0&&(S[It]=null,A[It].disconnect(pt))}for(let rt=0;rt<Z.added.length;rt++){let pt=Z.added[rt],It=S.indexOf(pt);if(It===-1){for(let vt=0;vt<A.length;vt++)if(vt>=S.length){S.push(pt),It=vt;break}else if(S[vt]===null){S[vt]=pt,It=vt;break}if(It===-1)break}let Q=A[It];Q&&Q.connect(pt)}}function G(Z,rt){rt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(rt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let rt=Z.near,pt=Z.far;p.texture!==null&&(p.depthNear>0&&(rt=p.depthNear),p.depthFar>0&&(pt=p.depthFar)),L.near=D.near=R.near=rt,L.far=D.far=R.far=pt,(I!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,F=L.far),L.layers.mask=Z.layers.mask|6,R.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let It=Z.parent,Q=L.cameras;G(L,It);for(let vt=0;vt<Q.length;vt++)G(Q[vt],It);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),$(Z,L,It)};function $(Z,rt,pt){pt===null?Z.matrix.copy(rt.matrixWorld):(Z.matrix.copy(pt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(rt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ka*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(Z){return g[Z]};let st=null;function ut(Z,rt){if(h=rt.getViewerPose(l||a),m=rt,h!==null){let pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let It=!1;pt.length!==L.cameras.length&&(L.cameras.length=0,It=!0);for(let Lt=0;Lt<pt.length;Lt++){let Qt=pt[Lt],ue=null;if(d!==null)ue=d.getViewport(Qt);else{let Ae=f.getViewSubImage(u,Qt);ue=Ae.viewport,Lt===0&&(t.setRenderTargetTextures(M,Ae.colorTexture,Ae.depthStencilTexture),t.setRenderTarget(M))}let te=N[Lt];te===void 0&&(te=new hn,te.layers.enable(Lt),te.viewport=new be,N[Lt]=te),te.matrix.fromArray(Qt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Qt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ue.x,ue.y,ue.width,ue.height),Lt===0&&(L.matrix.copy(te.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),It===!0&&L.cameras.push(te)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let Lt=f.getDepthInformation(pt[0]);Lt&&Lt.isValid&&Lt.texture&&p.init(Lt,s.renderState)}if(Q&&Q.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let Lt=0;Lt<pt.length;Lt++){let Qt=pt[Lt].camera;if(Qt){let ue=g[Qt];ue||(ue=new ho,g[Qt]=ue);let te=f.getCameraImage(Qt);ue.sourceTexture=te}}}}for(let pt=0;pt<A.length;pt++){let It=S[pt],Q=A[pt];It!==null&&Q!==void 0&&Q.update(It,rt,l||a)}st&&st(Z,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),m=null}let Pt=new zd;Pt.setAnimationLoop(ut),this.setAnimationLoop=function(Z){st=Z},this.dispose=function(){}}},py=new Ht,Jd=new oe;Jd.set(-1,0,0,0,1,0,0,0,1);function my(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Vh(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,_,w):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Tn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Tn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),w=_.envMap,M=_.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(py.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Jd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,_,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=w*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gy(n,t,e,i){let s={},r={};function a(_,w){let M=w.program;i.uniformBlockBinding(_,M,s[_.id])}function o(_,w){let M=s[_.id];M===void 0&&(m(_),M=c(_),s[_.id]=M,_.addEventListener("dispose",p));let A=w.program;i.updateUBOMapping(_,A);let S=t.render.frame;r[_.id]!==S&&(l(_),r[_.id]=S)}function c(_){let w=n.createBuffer(),M=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(_){let w=s[_.id],M=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let S=0,x=M.length;S<x;S++){let b=M[S];if(Array.isArray(b))for(let P=0,R=b.length;P<R;P++)h(b[P],S,P,A);else h(b,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,w,M,A){if(u(_,w,M,A)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let P=0;P<x.length;P++){let R=x[P],D=v(R,!0);f(R,_.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}function f(_,w,M){typeof _=="number"||typeof _=="boolean"?w[M]=_:_.isMatrix3?(w[M]=_.elements[0],w[M+1]=_.elements[1],w[M+2]=_.elements[2],w[M+3]=0,w[M+4]=_.elements[3],w[M+5]=_.elements[4],w[M+6]=_.elements[5],w[M+7]=0,w[M+8]=_.elements[6],w[M+9]=_.elements[7],w[M+10]=_.elements[8],w[M+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-M),M):_.toArray(w,M)}function u(_,w,M,A){let S=_.value,x=w+"_"+M;if(Array.isArray(S)){A[x]===void 0&&(A[x]=[]);let b=A[x],P=!1;for(let R=0;R<S.length;R++)d(S[R],b,R)===!0&&(P=!0);return P}return d(S,A,x)}function d(_,w,M){if(w[M]===void 0)return typeof _=="number"||typeof _=="boolean"?w[M]=_:ArrayBuffer.isView(_)?w[M]=_.slice():w[M]=_.clone(),!0;{let A=w[M];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return w[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function m(_){let w=_.uniforms,M=0,A=16;for(let x=0,b=w.length;x<b;x++){let P=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,D=P.length;R<D;R++){let N=P[R],L=Array.isArray(N.value)?N.value:[N.value],I=Array.isArray(w[x])||Array.isArray(N.value),F=M;for(let z=0,K=L.length;z<K;z++){let G=L[z],$=v(G,I),st=M%A,ut=st%$.boundary,Pt=st+ut;M+=ut,Pt!==0&&A-Pt<$.storage&&(M+=A-Pt),z===0&&(F=M),M+=$.storage}let B=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new B((M-F)/Float32Array.BYTES_PER_ELEMENT),N.__offset=F}}let S=M%A;return S>0&&(M+=A-S),_.__size=M,_.__cache={},this}function v(_,w){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let w=_.target;w.removeEventListener("dispose",p),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var xy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function vy(){return Ni===null&&(Ni=new Ls(xy,16,16,Ss,pi),Ni.name="DFG_LUT",Ni.minFilter=un,Ni.magFilter=un,Ni.wrapS=Ei,Ni.wrapT=Ei,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var Rr=class{constructor(t={}){let{canvas:e=hd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ln}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let v=d,p=new Set([dl,fl,ul]),g=new Set([Ln,di,Ar,Os,cl,hl]),_=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,x=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,N=null,L=null,I=null,F=null;this._outputColorSpace=cn;let B=0,z=0,K=null,G=-1,$=null,st=new be,ut=new be,Pt=null,Z=new pe(0),rt=0,pt=e.width,It=e.height,Q=1,vt=null,Xt=null,Lt=new be(0,0,pt,It),Qt=new be(0,0,pt,It),ue=!1,te=new ms,Ae=new Xa,me=!1,Ce=!1,Zt=new Ht,We=new V,J=new be,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function Te(){return K===null?Q:1}let U=i;function Gt(E,k){return e.getContext(E,k)}let at,zt,ct,_e,Ut,Nt,C,T,Y,ot,et,mt,it,j,nt,yt,Dt,O,tt,ht,ft,Mt,bt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",At,!1),U===null){let k="webgl2";if(U=Gt(k,E),U===null)throw Gt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(E){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),ee("WebGLRenderer: "+E.message),E}function Jt(){at=new Cv(U),at.init(),ft=new uy(U,at),zt=new vv(U,at,t,ft),ct=new cy(U,at),zt.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),L=U.createFramebuffer(),I=U.createFramebuffer(),F=U.createFramebuffer(),_e=new Lv(U),Ut=new J_,Nt=new hy(U,at,ct,Ut,zt,ft,_e),C=new Rv(R),T=new I0(U),Mt=new gv(U,T),Y=new Pv(U,T,_e,Mt),ot=new Dv(U,Y,T,Mt,_e),O=new Nv(U,zt,Nt),nt=new _v(Ut),et=new Z_(R,C,at,zt,Mt,nt),mt=new my(R,Ut),it=new K_,j=new iy(at),Dt=new mv(R,C,ct,ot,m,c),yt=new ly(R,ot,zt),bt=new gy(U,_e,zt,ct),tt=new xv(U,at,_e),ht=new Iv(U,at,_e),_e.programs=et.programs,R.capabilities=zt,R.extensions=at,R.properties=Ut,R.renderLists=it,R.shadowMap=yt,R.state=ct,R.info=_e}v!==Ln&&(P=new Fv(v,e.width,e.height,o,s,r));let lt=new eu(R,U);this.xr=lt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=at.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=at.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(E){E===void 0||E===Q||(Q=E,this.setSize(pt,It,!1))},this.getSize=function(E){return E.set(pt,It)},this.setSize=function(E,k,W=!0){if(lt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=E,It=k,e.width=Math.floor(E*Q),e.height=Math.floor(k*Q),W===!0&&(e.style.width=E+"px",e.style.height=k+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(pt*Q,It*Q).floor()},this.setDrawingBufferSize=function(E,k,W){pt=E,It=k,Q=W,e.width=Math.floor(E*W),e.height=Math.floor(k*W),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(v===Ln){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(st)},this.getViewport=function(E){return E.copy(Lt)},this.setViewport=function(E,k,W,X){E.isVector4?Lt.set(E.x,E.y,E.z,E.w):Lt.set(E,k,W,X),ct.viewport(st.copy(Lt).multiplyScalar(Te()).round())},this.getScissor=function(E){return E.copy(Qt)},this.setScissor=function(E,k,W,X){E.isVector4?Qt.set(E.x,E.y,E.z,E.w):Qt.set(E,k,W,X),ct.scissor(ut.copy(Qt).multiplyScalar(Te()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(E){ct.setScissorTest(ue=E)},this.setOpaqueSort=function(E){vt=E},this.setTransparentSort=function(E){Xt=E},this.getClearColor=function(E){return E.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,W=!0){let X=0;if(E){let q=!1;if(K!==null){let xt=K.texture.format;q=p.has(xt)}if(q){let xt=K.texture.type,Rt=g.has(xt),_t=Dt.getClearColor(),Tt=Dt.getClearAlpha(),Wt=_t.r,$t=_t.g,fe=_t.b;Rt?(_[0]=Wt,_[1]=$t,_[2]=fe,_[3]=Tt,U.clearBufferuiv(U.COLOR,0,_)):(w[0]=Wt,w[1]=$t,w[2]=fe,w[3]=Tt,U.clearBufferiv(U.COLOR,0,w))}else X|=U.COLOR_BUFFER_BIT}k&&(X|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),P!==null&&P.dispose(),Dt.dispose(),it.dispose(),j.dispose(),Nt.dispose(),Ut.dispose(),C.dispose(),ot.dispose(),Y.dispose(),Mt.dispose(),bt.dispose(),et.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",gt),lt.removeEventListener("sessionend",Ot),le.stop()};function ae(E){E.preventDefault(),zh("WebGLRenderer: Context Lost."),D=!0}function Vt(){zh("WebGLRenderer: Context Restored."),D=!1;let E=_e.autoReset,k=yt.enabled,W=yt.autoUpdate,X=yt.needsUpdate,q=yt.type;Jt(),_e.autoReset=E,yt.enabled=k,yt.autoUpdate=W,yt.needsUpdate=X,yt.type=q}function At(E){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function he(E){let k=E.target;k.removeEventListener("dispose",he),Xe(k)}function Xe(E){bn(E),Ut.remove(E)}function bn(E){let k=Ut.get(E).programs;k!==void 0&&(k.forEach(function(W){et.releaseProgram(W)}),(E.isShaderMaterial||E.isNodeMaterial)&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,W,X,q,xt){k===null&&(k=Et);let Rt=q.isMesh&&q.matrixWorld.determinantAffine()<0,_t=mn(E,k,W,X,q);ct.setMaterial(X,Rt);let Tt=W.index,Wt=1;if(X.wireframe===!0){if(Tt=Y.getWireframeAttribute(W),Tt===void 0)return;Wt=2}let $t=W.drawRange,fe=W.attributes.position,kt=$t.start*Wt,ge=($t.start+$t.count)*Wt;xt!==null&&(kt=Math.max(kt,xt.start*Wt),ge=Math.min(ge,(xt.start+xt.count)*Wt)),Tt!==null?(kt=Math.max(kt,0),ge=Math.min(ge,Tt.count)):fe!=null&&(kt=Math.max(kt,0),ge=Math.min(ge,fe.count));let ce=ge-kt;if(ce<0||ce===1/0)return;Mt.setup(q,X,_t,W,Tt);let ie,xe=tt;if(Tt!==null&&(ie=T.get(Tt),xe=ht,xe.setIndex(ie)),q.isMesh)X.wireframe===!0?(ct.setLineWidth(X.wireframeLinewidth*Te()),xe.setMode(U.LINES)):xe.setMode(U.TRIANGLES);else if(q.isLine){let qe=X.linewidth;qe===void 0&&(qe=1),ct.setLineWidth(qe*Te()),q.isLineSegments?xe.setMode(U.LINES):q.isLineLoop?xe.setMode(U.LINE_LOOP):xe.setMode(U.LINE_STRIP)}else q.isPoints?xe.setMode(U.POINTS):q.isSprite&&xe.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(at.get("WEBGL_multi_draw"))xe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let qe=q._multiDrawStarts,Bt=q._multiDrawCounts,rn=q._multiDrawCount,re=Tt?T.get(Tt).bytesPerElement:1,Fi=Ut.get(X).currentProgram.getUniforms();for(let Je=0;Je<rn;Je++)Fi.setValue(U,"_gl_DrawID",Je),xe.render(qe[Je]/re,Bt[Je])}else if(q.isInstancedMesh)xe.renderInstances(kt,ce,q.count);else if(W.isInstancedBufferGeometry){let qe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Bt=Math.min(W.instanceCount,qe);xe.renderInstances(kt,ce,Bt)}else xe.render(kt,ce)};function y(E,k,W,X){N!==null&&E.isNodeMaterial&&N.setObject(X,E),me===!0&&nt.setState(E,W,!1),E.transparent===!0&&E.side===En&&E.forceSinglePass===!1?(E.side=Tn,E.needsUpdate=!0,Be(E,k,X),E.side=_s,E.needsUpdate=!0,Be(E,k,X),E.side=En):Be(E,k,X)}this.compile=function(E,k,W=null){W===null&&(W=E),N!==null&&N.renderStart(E,k,W),S=j.get(W),S.init(k),b.push(S),W.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),E!==W&&E.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),Ce=this.localClippingEnabled,me=nt.init(this.clippingPlanes,Ce),me===!0&&nt.setGlobalState(this.clippingPlanes,k),N!==null&&yt.render(S.state.shadowsArray,W,k);let X=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let xt=q.material;if(xt)if(Array.isArray(xt))for(let Rt=0;Rt<xt.length;Rt++){let _t=xt[Rt];y(_t,W,k,q),X.add(_t)}else y(xt,W,k,q),X.add(xt)}),S=b.pop(),N!==null&&N.renderEnd(),X},this.compileAsync=function(E,k,W=null){let X=this.compile(E,k,W);return new Promise(q=>{function xt(){if(X.forEach(function(Rt){let Tt=Ut.get(Rt).currentProgram;(Tt===void 0||Tt.isReady())&&X.delete(Rt)}),X.size===0){q(E);return}setTimeout(xt,10)}at.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let H=null;function dt(E){H&&H(E)}function gt(){le.stop()}function Ot(){le.start()}let le=new zd;le.setAnimationLoop(dt),typeof self<"u"&&le.setContext(self),this.setAnimationLoop=function(E){H=E,lt.setAnimationLoop(E),E===null?le.stop():le.start()},lt.addEventListener("sessionstart",gt),lt.addEventListener("sessionend",Ot),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(E,k);let W=lt.enabled===!0&&lt.isPresenting===!0,X=P!==null&&(K===null||W)&&P.begin(R,K);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(k),k=lt.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,k,K),S=j.get(E,b.length),S.init(k),S.state.textureUnits=Nt.getTextureUnits(),b.push(S),Zt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Ae.setFromArrayCamera(k):te.setFromProjectionMatrix(Zt,jn,k.reversedDepth),Ce=this.localClippingEnabled,me=nt.init(this.clippingPlanes,Ce),A=it.get(E,x.length),A.init(),x.push(A),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Rt=R.xr.getDepthSensingMesh();Rt!==null&&Yt(Rt,k,-1/0,R.sortObjects)}Yt(E,k,0,R.sortObjects),A.finish(),N!==null&&N.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(vt,Xt),ne=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,ne&&Dt.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),me===!0&&nt.beginShadows();let q=S.state.shadowsArray;if(yt.render(q,E,k),me===!0&&nt.endShadows(),(X&&P.hasRenderPass())===!1){let Rt=A.opaque,_t=A.transmissive;if(S.setupLights(),k.isArrayCamera){let Tt=k.cameras;if(_t.length>0)for(let Wt=0,$t=Tt.length;Wt<$t;Wt++){let fe=Tt[Wt];Ne(Rt,_t,E,fe)}ne&&Dt.render(E);for(let Wt=0,$t=Tt.length;Wt<$t;Wt++){let fe=Tt[Wt];qt(A,E,fe,fe.viewport)}}else _t.length>0&&Ne(Rt,_t,E,k),ne&&Dt.render(E),qt(A,E,k)}K!==null&&z===0&&(Nt.updateMultisampleRenderTarget(K),Nt.updateRenderTargetMipmap(K)),X&&P.end(R),E.isScene===!0&&E.onAfterRender(R,E,k),Mt.resetDefaultState(),G=-1,$=null,b.pop(),b.length>0?(S=b[b.length-1],Nt.setTextureUnits(S.state.textureUnits),me===!0&&nt.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,N!==null&&N.renderEnd()};function Yt(E,k,W,X){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Rt=k.isArrayCamera?Ae:te;if(!E.frustumCulled||E.intersectsFrustum(Rt)){X&&J.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Zt);let _t=ot.update(E),Tt=E.material;Tt.visible&&A.push(E,_t,Tt,W,J.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let Rt=k.isArrayCamera?Ae:te;if(!E.frustumCulled||E.intersectsFrustum(Rt)){let _t=ot.update(E),Tt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),J.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),J.copy(_t.boundingSphere.center)),J.applyMatrix4(E.matrixWorld).applyMatrix4(Zt)),Array.isArray(Tt)){let Wt=_t.groups;for(let $t=0,fe=Wt.length;$t<fe;$t++){let kt=Wt[$t],ge=Tt[kt.materialIndex];ge&&ge.visible&&A.push(E,_t,ge,W,J.z,kt,k)}}else Tt.visible&&A.push(E,_t,Tt,W,J.z,null,k)}}}let xt=E.children;for(let Rt=0,_t=xt.length;Rt<_t;Rt++)Yt(xt[Rt],k,W,X)}function qt(E,k,W,X){let{opaque:q,transmissive:xt,transparent:Rt}=E;S.setupLightsView(W),me===!0&&nt.setGlobalState(R.clippingPlanes,W),X&&ct.viewport(st.copy(X)),q.length>0&&Se(q,k,W),xt.length>0&&Se(xt,k,W),Rt.length>0&&Se(Rt,k,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Ne(E,k,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let kt=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new kn(1,1,{generateMipmaps:!0,type:kt?pi:Ln,minFilter:fi,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let xt=S.state.transmissionRenderTarget[X.id],Rt=X.viewport||st;xt.setSize(Rt.z*R.transmissionResolutionScale,Rt.w*R.transmissionResolutionScale);let _t=R.getRenderTarget(),Tt=R.getActiveCubeFace(),Wt=R.getActiveMipmapLevel();R.setRenderTarget(xt),R.getClearColor(Z),rt=R.getClearAlpha(),rt<1&&R.setClearColor(16777215,.5),R.clear(),ne&&Dt.render(W);let $t=R.toneMapping;R.toneMapping=In;let fe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),me===!0&&nt.setGlobalState(R.clippingPlanes,X),Se(E,W,X),Nt.updateMultisampleRenderTarget(xt),Nt.updateRenderTargetMipmap(xt),at.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ge=0,ce=k.length;ge<ce;ge++){let ie=k[ge],{object:xe,geometry:qe,material:Bt,group:rn}=ie;if(Bt.side===En&&xe.layers.test(X.layers)){let re=Bt.side;Bt.side=Tn,Bt.needsUpdate=!0,On(xe,W,X,qe,Bt,rn),Bt.side=re,Bt.needsUpdate=!0,kt=!0}}kt===!0&&(Nt.updateMultisampleRenderTarget(xt),Nt.updateRenderTargetMipmap(xt))}R.setRenderTarget(_t,Tt,Wt),R.setClearColor(Z,rt),fe!==void 0&&(X.viewport=fe),R.toneMapping=$t}function Se(E,k,W){let X=k.isScene===!0?k.overrideMaterial:null;for(let q=0,xt=E.length;q<xt;q++){let Rt=E[q],{object:_t,geometry:Tt,group:Wt}=Rt,$t=Rt.material;$t.allowOverride===!0&&X!==null&&($t=X),_t.layers.test(W.layers)&&On(_t,k,W,Tt,$t,Wt)}}function On(E,k,W,X,q,xt){N!==null&&q.isNodeMaterial&&N.setObject(E,q),E.onBeforeRender(R,k,W,X,q,xt),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(R,k,W,X,E,xt),q.transparent===!0&&q.side===En&&q.forceSinglePass===!1?(q.side=Tn,q.needsUpdate=!0,R.renderBufferDirect(W,k,X,q,E,xt),q.side=_s,q.needsUpdate=!0,R.renderBufferDirect(W,k,X,q,E,xt),q.side=En):R.renderBufferDirect(W,k,X,q,E,xt),E.onAfterRender(R,k,W,X,q,xt)}function je(E){let k=0;for(let W of E)W.texture!==null&&k++;return k}function Be(E,k,W){k.isScene!==!0&&(k=Et);let X=Ut.get(E),q=S.state.lights,xt=S.state.shadowsArray,Rt=q.state.version,_t=et.getParameters(E,q.state,xt,k,W,S.state.lightProbeGridArray),Tt=et.getProgramCacheKey(_t),Wt=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,X.fog=k.fog;let $t=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=C.get(E.envMap||X.environment,$t),X.envMapRotation=X.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Wt===void 0&&(E.addEventListener("dispose",he),Wt=new Map,X.programs=Wt,X.programVariants=new Map);let fe=Wt.get(Tt);if(fe!==void 0){if(X.currentProgram===fe&&X.lightsStateVersion===Rt)return tn(E,_t),fe}else _t.uniforms=et.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,W,_t),E.onBeforeCompile(_t,R),fe=et.acquireProgram(_t,Tt),Wt.set(Tt,fe),X.uniforms=_t.uniforms;let kt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(kt.clippingPlanes=nt.uniform),tn(E,_t),X.needsLights=gn(E),X.lightsStateVersion=Rt,X.needsLights&&(kt.ambientLightColor.value=q.state.ambient,kt.sunLights.value=q.state.sun,kt.sunLightShadows.value=q.state.sunShadow,kt.directionalLights.value=q.state.directional,kt.directionalLightShadows.value=q.state.directionalShadow,kt.spotLights.value=q.state.spot,kt.spotLightShadows.value=q.state.spotShadow,kt.rectAreaLights.value=q.state.rectArea,kt.ltc_1.value=q.state.rectAreaLTC1,kt.ltc_2.value=q.state.rectAreaLTC2,kt.pointLights.value=q.state.point,kt.pointLightShadows.value=q.state.pointShadow,kt.hemisphereLights.value=q.state.hemi,kt.sunShadowMatrix.value=q.state.sunShadowMatrix,kt.sunShadowCascade.value=q.state.sunShadowCascade,kt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,kt.spotLightMatrix.value=q.state.spotLightMatrix,kt.spotLightMap.value=q.state.spotLightMap,kt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=je(S.state.lightProbeGridArray),X.currentProgram=fe,X.uniformsList=null,fe}function De(E,k,W,X,q){let xt=Ut.get(E),Rt=xt.currentProgram.id+","+X+","+q,_t=xt.programVariants.get(Rt);return _t===void 0?(_t=Be(E,k,W),xt.programVariants.set(Rt,_t)):(xt.currentProgram=_t,xt.uniformsList=null,xt.outputColorSpace=X,xt.toneMapping=q),_t}function Ue(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Er.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function tn(E,k){let W=Ut.get(E);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function mn(E,k,W,X,q){k.isScene!==!0&&(k=Et),Nt.resetTextureUnits();let xt=k.fog,Rt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?k.environment:null,_t=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ye.workingColorSpace,Tt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Wt=C.get(X.envMap||Rt,Tt),$t=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,fe=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),kt=!!W.morphAttributes.position,ge=!!W.morphAttributes.normal,ce=!!W.morphAttributes.color,ie=In;X.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ie=R.toneMapping);let xe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,qe=xe!==void 0?xe.length:0,Bt=Ut.get(X),rn=S.state.lights;if(me===!0&&(Ce===!0||E!==$)){let Fe=E===$&&X.id===G;nt.setState(X,E,Fe)}let re=!1,Fi=!1;X.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==rn.state.version||q.isBatchedMesh&&Bt.batching===!1||!q.isBatchedMesh&&Bt.batching===!0||q.isBatchedMesh&&Bt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Bt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Bt.instancing===!1||!q.isInstancedMesh&&Bt.instancing===!0||q.isSkinnedMesh&&Bt.skinning===!1||!q.isSkinnedMesh&&Bt.skinning===!0||q.isInstancedMesh&&Bt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Bt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Bt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Bt.instancingMorph===!1&&q.morphTexture!==null||Bt.envMap!==Wt||X.fog===!0&&Bt.fog!==xt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==nt.numPlanes||Bt.numIntersection!==nt.numIntersection)||Bt.vertexAlphas!==$t||Bt.vertexTangents!==fe||Bt.morphTargets!==kt||Bt.morphNormals!==ge||Bt.morphColors!==ce||Bt.morphTargetsCount!==qe||Bt.numLightProbeGrids!==je(S.state.lightProbeGridArray)?re=!0:(Bt.outputColorSpace!==_t||Bt.toneMapping!==ie)&&(Fi=!0):(re=!0,Bt.__version=X.version);let Je=Bt.currentProgram;(re===!0||Fi===!0)&&(Je=Fi===!0?De(X,k,q,_t,ie):Be(X,k,q),N&&X.isNodeMaterial&&N.onUpdateProgram(X,Je,Bt));let as=!1,ri=!1,As=!1,Ee=Je.getUniforms(),on=Bt.uniforms;if(ct.useProgram(Je.program)&&(as=!0,ri=!0,As=!0),X.id!==G&&(G=X.id,ri=!0),as||$!==E){ct.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ee.setValue(U,"projectionMatrix",E.projectionMatrix),Ee.setValue(U,"viewMatrix",E.matrixWorldInverse);let en=Ee.map.cameraPosition;en!==void 0&&en.setValue(U,We.setFromMatrixPosition(E.matrixWorld)),zt.logarithmicDepthBuffer&&Ee.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ee.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),$!==E&&($=E,ri=!0,As=!0)}if(Bt.needsLights&&(rn.state.sunShadowMap.length>0&&Ee.setValue(U,"sunShadowMap",rn.state.sunShadowMap,Nt),rn.state.directionalShadowMap.length>0&&Ee.setValue(U,"directionalShadowMap",rn.state.directionalShadowMap,Nt),rn.state.spotShadowMap.length>0&&Ee.setValue(U,"spotShadowMap",rn.state.spotShadowMap,Nt),rn.state.pointShadowMap.length>0&&Ee.setValue(U,"pointShadowMap",rn.state.pointShadowMap,Nt)),q.isSkinnedMesh){Ee.setOptional(U,q,"bindMatrix"),Ee.setOptional(U,q,"bindMatrixInverse");let Fe=q.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),Ee.setValue(U,"boneTexture",Fe.boneTexture,Nt))}q.isBatchedMesh&&(Ee.setOptional(U,q,"batchingTexture"),Ee.setValue(U,"batchingTexture",q._matricesTexture,Nt),Ee.setOptional(U,q,"batchingIdTexture"),Ee.setValue(U,"batchingIdTexture",q._indirectTexture,Nt),Ee.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&Ee.setValue(U,"batchingColorTexture",q._colorsTexture,Nt));let oi=W.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&O.update(q,W,Je),(ri||Bt.receiveShadow!==q.receiveShadow)&&(Bt.receiveShadow=q.receiveShadow,Ee.setValue(U,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&k.environment!==null&&(on.envMapIntensity.value=k.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=vy()),ri){if(Ee.setValue(U,"toneMappingExposure",R.toneMappingExposure),Bt.needsLights&&Ze(on,As),xt&&X.fog===!0&&mt.refreshFogUniforms(on,xt),mt.refreshMaterialUniforms(on,X,Q,It,S.state.transmissionRenderTarget[E.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Fe=M,en=0;for(let wi of S.state.lightProbeGridArray)wi.texture!==null&&(Fe.textures[en]=wi.texture,Fe.min[en]=wi.boundingBox.min,Fe.max[en]=wi.boundingBox.max,Fe.resolution[en]=wi.resolution,Fe.intensity[en]=wi.intensity,en++);for(let wi in Fe)Fe[wi].length=en;on.probesSH.value=Fe.textures,on.probesMin.value=Fe.min,on.probesMax.value=Fe.max,on.probesResolution.value=Fe.resolution,on.probesIntensity.value=Fe.intensity}Er.upload(U,Ue(Bt),on,Nt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Er.upload(U,Ue(Bt),on,Nt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ee.setValue(U,"center",q.center),Ee.setValue(U,"modelViewMatrix",q.modelViewMatrix),Ee.setValue(U,"normalMatrix",q.normalMatrix),Ee.setValue(U,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Fe=X.uniformsGroups;for(let en=0,wi=Fe.length;en<wi;en++){let Ju=Fe[en];bt.update(Ju,Je),bt.bind(Ju,Je)}}return Je}function Ze(E,k){E.ambientLightColor.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function gn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(E,k,W){let X=Ut.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ut.get(E.texture).__webglTexture=k,Ut.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let W=Ut.get(E);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,W=0){K=E,B=k,z=W;let X=null,q=!1,xt=!1;if(E){let _t=Ut.get(E);if(_t.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(U.FRAMEBUFFER,_t.__webglFramebuffer),st.copy(E.viewport),ut.copy(E.scissor),Pt=E.scissorTest,ct.viewport(st),ct.scissor(ut),ct.setScissorTest(Pt),G=-1;return}else if(_t.__webglFramebuffer===void 0)Nt.setupRenderTarget(E);else if(_t.__hasExternalTextures)Nt.rebindTextures(E,Ut.get(E.texture).__webglTexture,Ut.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let $t=E.depthTexture;if(_t.__boundDepthTexture!==$t){if($t!==null&&Ut.has($t)&&(E.width!==$t.image.width||E.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(E)}}let Tt=E.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(xt=!0);let Wt=Ut.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[k])?X=Wt[k][W]:X=Wt[k],q=!0):E.samples>0&&Nt.useMultisampledRTT(E)===!1?X=Ut.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?X=Wt[W]:X=Wt,st.copy(E.viewport),ut.copy(E.scissor),Pt=E.scissorTest}else st.copy(Lt).multiplyScalar(Q).round(),ut.copy(Qt).multiplyScalar(Q).round(),Pt=ue;if(W!==0&&(X=L),ct.bindFramebuffer(U.FRAMEBUFFER,X)&&ct.drawBuffers(E,X),ct.viewport(st),ct.scissor(ut),ct.setScissorTest(Pt),q){let _t=Ut.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,_t.__webglTexture,W)}else if(xt){let _t=k;for(let Tt=0;Tt<E.textures.length;Tt++){let Wt=Ut.get(E.textures[Tt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Tt,Wt.__webglTexture,W,_t)}}else if(E!==null&&W!==0){let _t=Ut.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_t.__webglTexture,W)}G=-1};function Kn(E){let k=Ut.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=zt.textureFormatReadable(E.format),k.__typeReadable=zt.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,W,X,q,xt,Rt,_t=0){if(!(E&&E.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ut.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Wt=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,Tt);try{let $t=E.textures[_t],fe=$t.format,kt=$t.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_t);let ge=Kn($t);if(ge.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-X&&W>=0&&W<=E.height-q&&U.readPixels(k,W,X,q,ft.convert(fe),ft.convert(kt),xt)}finally{ct.bindFramebuffer(U.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(E,k,W,X,q,xt,Rt,_t=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ut.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(k>=0&&k<=E.width-X&&W>=0&&W<=E.height-q){let Wt=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,Tt);let $t=E.textures[_t],fe=$t.format,kt=$t.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_t);let ge=Kn($t);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ce),U.bufferData(U.PIXEL_PACK_BUFFER,xt.byteLength,U.STREAM_READ),U.readPixels(k,W,X,q,ft.convert(fe),ft.convert(kt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(U.READ_FRAMEBUFFER,Wt);let ie=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await fd(U,ie,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ce),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ce),U.deleteSync(ie),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,W=0){let X=Math.pow(2,-W),q=Math.floor(E.image.width*X),xt=Math.floor(E.image.height*X),Rt=k!==null?k.x:0,_t=k!==null?k.y:0;Nt.setTexture2D(E,0),ct.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Rt,_t,q,xt),ct.unbindTexture()},this.copyTextureToTexture=function(E,k,W=null,X=null,q=0,xt=0){let Rt,_t,Tt,Wt,$t,fe,kt,ge,ce,ie=E.isCompressedTexture?E.mipmaps[xt]:E.image;if(W!==null)Rt=W.max.x-W.min.x,_t=W.max.y-W.min.y,Tt=W.isBox3?W.max.z-W.min.z:1,Wt=W.min.x,$t=W.min.y,fe=W.isBox3?W.min.z:0;else{let Ee=Math.pow(2,-q);Rt=Math.floor(E.width*Ee),_t=Math.floor(E.height*Ee),E.isDataArrayTexture?Tt=ie.depth:E.isData3DTexture?Tt=Math.floor(ie.depth*Ee):Tt=1,Wt=0,$t=0,fe=0}X!==null?(kt=X.x,ge=X.y,ce=X.z):(kt=0,ge=0,ce=0);let xe=ft.convert(k.format),qe=ft.convert(k.type),Bt;k.isData3DTexture?(Nt.setTexture3D(k,0),Bt=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Nt.setTexture2DArray(k,0),Bt=U.TEXTURE_2D_ARRAY):(Nt.setTexture2D(k,0),Bt=U.TEXTURE_2D),ct.activeTexture(U.TEXTURE0),ct.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),ct.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ct.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let rn=ct.getParameter(U.UNPACK_ROW_LENGTH),re=ct.getParameter(U.UNPACK_IMAGE_HEIGHT),Fi=ct.getParameter(U.UNPACK_SKIP_PIXELS),Je=ct.getParameter(U.UNPACK_SKIP_ROWS),as=ct.getParameter(U.UNPACK_SKIP_IMAGES);ct.pixelStorei(U.UNPACK_ROW_LENGTH,ie.width),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ie.height),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,Wt),ct.pixelStorei(U.UNPACK_SKIP_ROWS,$t),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,fe);let ri=E.isDataArrayTexture||E.isData3DTexture,As=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let Ee=Ut.get(E),on=Ut.get(k),oi=Ut.get(Ee.__renderTarget),Fe=Ut.get(on.__renderTarget);ct.bindFramebuffer(U.READ_FRAMEBUFFER,oi.__webglFramebuffer),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let en=0;en<Tt;en++)ri&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(E).__webglTexture,q,fe+en),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(k).__webglTexture,xt,ce+en)),U.blitFramebuffer(Wt,$t,Wt+Rt,$t+_t,kt,ge,kt+Rt,ge+_t,U.DEPTH_BUFFER_BIT,U.NEAREST);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||Ut.has(E)){let Ee=Ut.get(E),on=Ut.get(k);ct.bindFramebuffer(U.READ_FRAMEBUFFER,I),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,F);for(let oi=0;oi<Tt;oi++)ri?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.__webglTexture,q,fe+oi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ee.__webglTexture,q),As?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,on.__webglTexture,xt,ce+oi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,on.__webglTexture,xt),q!==0?U.blitFramebuffer(Wt,$t,Wt+Rt,$t+_t,kt,ge,kt+Rt,ge+_t,U.COLOR_BUFFER_BIT,U.NEAREST):As?U.copyTexSubImage3D(Bt,xt,kt,ge,ce+oi,Wt,$t,Rt,_t):U.copyTexSubImage2D(Bt,xt,kt,ge,Wt,$t,Rt,_t);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else As?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Bt,xt,kt,ge,ce,Rt,_t,Tt,xe,qe,ie.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Bt,xt,kt,ge,ce,ie.width,ie.height,Tt,xe,ie.data):U.texSubImage3D(Bt,xt,kt,ge,ce,Rt,_t,Tt,xe,qe,ie):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,xt,kt,ge,Rt,_t,xe,qe,ie.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,xt,kt,ge,ie.width,ie.height,xe,ie.data):U.texSubImage2D(U.TEXTURE_2D,xt,kt,ge,Rt,_t,xe,qe,ie);ct.pixelStorei(U.UNPACK_ROW_LENGTH,rn),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,re),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,Fi),ct.pixelStorei(U.UNPACK_SKIP_ROWS,Je),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,as),xt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&U.generateMipmap(Bt),ct.unbindTexture()},this.initRenderTarget=function(E){Ut.get(E).__webglFramebuffer===void 0&&Nt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Nt.setTextureCube(E,0):E.isData3DTexture?Nt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Nt.setTexture2DArray(E,0):Nt.setTexture2D(E,0),ct.unbindTexture()},this.resetState=function(){B=0,z=0,K=null,ct.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};function jl(n,{shadow:t=2048,half:e=[4.4,2.6]}={}){n.add(new mo(16774370,7166536,1.75));let i=new Sr(16773336,2.9);i.position.set(-3.2,5.2,4.6),i.castShadow=!0,i.shadow.mapSize.set(t,t),Object.assign(i.shadow.camera,{left:-e[0],right:e[0],top:e[1],bottom:-e[1],near:1,far:14}),i.shadow.radius=5,i.shadow.bias=-6e-4,i.shadow.normalBias=.012,n.add(i);let s=new Sr(12570879,1.5);s.position.set(3.5,3,-4),n.add(s);let r=new Ye(new Ns(40,20),new uo({color:1904648,opacity:.42}));return r.rotation.x=-Math.PI/2,r.receiveShadow=!0,n.add(r),i}var Lo=n=>({uEye:{value:new se},uLid:{value:0},uShut:{value:0},uMad:{value:0},uBL:{value:new V(...n[0])},uBR:{value:new V(...n[1])}}),$d=`{float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);outgoingLight+=diffuseColor.rgb*fr*.55;}
#include <opaque_fragment>`,Kd="material.specularColor=vec3(uF0);material.specularColorBlended=mix(vec3(uF0),diffuseColor.rgb,metalnessFactor);material.specularF90=clamp(dot(material.specularColorBlended,vec3(16.5)),metalnessFactor,1.);",_y="if(vP>5.5){vec2 q=vec2(vR.x/.135,(vR.y-.40)/(vR.y>.40?.25:.21));vec3 f=uCoat;col=pow(mix(mix(f,vec3(1.),.25),f,smoothstep(.45,1.,dot(q,q))),vec3(2.2));}else if(vP>4.5){";function No(n,{lid:t=".2,.15,.11",belly:e=null}={}){let i=new yr({side:En,roughness:1,metalness:1});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,n),s.vertexShader=`attribute vec4 aCol,aMat;uniform vec2 uEye;uniform float uMad,uShut;uniform vec3 uBL,uBR;varying vec3 vC,vR;varying vec2 vM;varying float vP,vF0;
`+s.vertexShader.replace("#include <beginnormal_vertex>",`vec3 objectNormal=normal.xyz;vec3 P=position;float part=floor(aMat.z*255./40.+.5);float sx=P.x<0.?-1.:1.;
        if(part==1.){vec3 c=vec3(sx*.0905,.871,.165);float a=uEye.x,b=uEye.y;mat3 R=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a))*mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));objectNormal=mix(R*objectNormal,normalize(P-c+vec3(0.,0.,.045)),uShut);P=c+R*(P-c);}
        if(part==2.||part==3.){vec3 c=part==2.?uBL:uBR;float t=(part==2.?-1.:1.)*uMad*.62;vec3 d=P-c;d.xy=mat2(cos(t),sin(t),-sin(t),cos(t))*d.xy;P=c+d*(1.+uMad*.25)+vec3(-sx*.006,-.024,.012)*uMad;}
        vR=P;vP=part;vC=pow(aCol.rgb,vec3(2.2));vM=aMat.xy;float sp=mod(floor(aMat.w*255.+.5),128.)/127.;vF0=.16*sp*sp;`).replace("#include <begin_vertex>","vec3 transformed=P;"),s.fragmentShader=`uniform float uLid,uMad;varying vec3 vC,vR;varying vec2 vM;varying float vP,vF0;
`+s.fragmentShader.replace("#include <color_fragment>",`vec3 col=vC;float cl=0.;
        if(vP>4.5){vec3 q=vR*520.;float f=1.-smoothstep(.5,1.6,length(fwidth(q)));col*=1.-.17*f*(.5+.5*sin(q.x+q.z)*sin(q.y));}
        if(vP>.5&&vP<1.5){float sx=vR.x<0.?-1.:1.;float top=.935-uLid*.135-uMad*(.030-(vR.x*sx-.0905)*.42);if(vR.y>top){col=LID;cl=1.;}else{if(vR.y>top-.005)col*=.35;if(dot(col,vec3(1.))<.35)col*=.12;}}
        if(!gl_FrontFacing&&(vP<.5||vP>4.5))col*=.3;
        diffuseColor.rgb=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vP>.5&&vP<1.5&&cl<.5?.3:clamp(vM.x,.25,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.y*.45;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+Kd.replaceAll("uF0","vF0")).replace("#include <opaque_fragment>",$d).replace(/LID/g,t.isColor?"uFur":`vec3(${t})`),e&&(s.uniforms.uFur={value:t},s.uniforms.uCoat={value:e},s.fragmentShader=`uniform vec3 uFur,uCoat;
`+s.fragmentShader.replace("if(vP>4.5){",_y))},i.customProgramCacheKey=()=>e?"belly":"rat"+t,i}var yy="vec3 tw=pow(abs(normalize(vN0)),vec3(uSharp));tw/=tw.x+tw.y+tw.z;vec3 tp=vR*uTs*vec3(1.,-1.,1.);col*=pow(texture2D(uTri,tp.xy).rgb,vec3(2.2))*tw.z+pow(texture2D(uTri,tp.xz).rgb,vec3(2.2))*tw.y+pow(texture2D(uTri,tp.zy*vec2(-1.,1.)).rgb,vec3(2.2))*tw.x;",My=`{vec3 w=pow(abs(normalize(vN0)),vec3(4.));w/=w.x+w.y+w.z;vec3 p=vR*uTs*vec3(1.,-1.,1.);float h=texture2D(uH,p.xy).r*w.z+texture2D(uH,p.xz).r*w.y+texture2D(uH,p.zy*vec2(-1.,1.)).r*w.x;
  vec3 V=-vViewPosition,dx=dFdx(V),dy=dFdy(V),r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);normal=normalize(abs(det)*normal-sign(det)*(dFdx(h)*r1+dFdy(h)*r2)*uBk);}`,Sy=`uniform sampler2D uD0,uD1,uD2,uD3,uD4;float t3(sampler2D t,vec3 p,vec3 w,float s,bool g){return texture2D(t,(g?p.yz:p.zy)*s).r*w.x+texture2D(t,p.xz*s).r*w.y+texture2D(t,(g?p.yx:p.xy)*s).r*w.z;}
  float grain(vec3 c,vec3 p,vec3 n){float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),sat=mx>.001?(mx-mn)/mx:0.,warm=step(c.b,c.g)*step(c.g,c.r+.02);
  float yel=warm*smoothstep(.74,.8,c.g/max(c.r,.001))*smoothstep(.47,.53,sat)*smoothstep(.55,.65,mx),grey=1.-smoothstep(.08,.2,sat);
  float wood=warm*(1.-yel)*smoothstep(.2,.3,sat)*(1.-smoothstep(.62,.75,mx))*smoothstep(.1,.18,mx),earth=warm*(1.-yel)*smoothstep(.15,.25,sat)*smoothstep(.62,.75,mx),straw=yel*smoothstep(.3,.4,sat)*smoothstep(.45,.6,mx),stone=grey*smoothstep(.22,.32,mx),iron=grey*(1.-smoothstep(.22,.32,mx))*smoothstep(.05,.1,mx);
  vec3 w=pow(abs(normalize(n)),vec3(4.));w/=w.x+w.y+w.z;
  return max(0.,1.+2.2*((t3(uD0,p,w,2.,true)-.5)*.36*wood+(t3(uD1,p,w,1.6,false)-.5)*.3*stone+(t3(uD2,p,w,2.,false)-.5)*.32*earth+(t3(uD3,p,w,3.,true)-.5)*.36*straw+(t3(uD4,p,w,3.,false)-.5)*.25*iron));}
`,by=`{vec3 sn=texture2D(uSn,vS).rgb;vec3 V=-vViewPosition,px=dFdx(V),py=dFdy(V);vec2 ux=dFdx(vS),uy=dFdy(vS);vec3 r1=cross(py,normal),r2=cross(normal,px),T=r1*ux.x+r2*uy.x,B=r1*ux.y+r2*uy.y;float k=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-30));
  vec3 t;t.xy=(sn.rg*2.-1.)*(uIron?.65:smoothstep(0.,.4,vA));t.z=sqrt(max(.05,1.-dot(t.xy,t.xy)));float side=sign(dot(px,r1));normal=normalize(T*k*t.x*side+B*k*t.y*side+normal*t.z);}`;function zs(n,t,e){let i=new yr({side:En,roughness:1,metalness:1}),s={uRough:{value:Math.max(.25,n.r)},uMetal:{value:n.m},uF0:{value:.16*(n.sp??.5)**2},uTone:{value:n.m?new V(.95,1,1.07).multiplyScalar(1-.8*n.m):new V(1,1,1)}};n.uv!==void 0&&(i.map=t(n.uv)),n.uvn!==void 0&&(i.normalMap=t(n.uvn),i.normalScale=new se(1,-1)),n.tri!==void 0&&(s.uTri={value:t(n.tri)}),n.bump!==void 0&&(s.uH={value:t(n.bump)},s.uBk={value:n.bk}),n.ts&&(s.uTs={value:n.ts},s.uSharp={value:n.sharp});let r=n.surf!==void 0;return r&&Object.assign(s,{uSc:{value:t(`s${n.surf}c`)},uSn:{value:t(`s${n.surf}n`)},uSr:{value:new se(...n.sr)},uIron:{value:!!n.m}}),r&&(s.uTone.value.set(...n.m?[.72,.76,.85]:[1,1,1.05]),s.uAmb={value:n.m?new se(.3,.1):new se(.6,.3)}),n.det&&e.forEach((a,o)=>s["uD"+o]={value:t(a)}),i.onBeforeCompile=a=>{Object.assign(a.uniforms,s),a.vertexShader=`attribute vec4 aCol;varying vec3 vC,vR,vN0;varying vec2 vS;varying float vA;
`+a.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;vR=position;vN0=normal;vC=aCol.rgb;"+(r?"vS=uv;vA=aCol.a;":"vS=vec2(0.);vA=0.;")).replace("#include <shadowmap_vertex>",`if(dot(transformNormalByInverseViewMatrix(transformedNormal,viewMatrix),vec3(-3.2,5.2,4.6))<0.)transformedNormal=-transformedNormal;
#include <shadowmap_vertex>`),a.fragmentShader=`uniform float uRough,uMetal,uF0;uniform vec3 uTone;varying vec3 vC,vR,vN0;varying vec2 vS;varying float vA;
`+(r?"uniform vec2 uAmb;uniform sampler2D uSc,uSn;uniform vec2 uSr;uniform bool uIron;":"")+(n.ts?"uniform float uTs,uSharp;":"")+(n.tri!==void 0?"uniform sampler2D uTri;":"")+(n.bump!==void 0?"uniform sampler2D uH;uniform float uBk;":"")+(n.det?Sy:"")+`
`+a.fragmentShader.replace("#include <color_fragment>",`vec3 col=pow(vC,vec3(2.2));${n.uv!==void 0?"col*=pow(texture2D(map,vMapUv).rgb,vec3(2.2));":""}${n.tri!==void 0?yy:""}${n.det?"col*=grain(vC,vR,vN0);":""}${r?"col*=mix(vec3(1.),pow(texture2D(uSc,vS).rgb*2.,vec3(1.5)),vA);":""}diffuseColor.rgb=col*uTone;`).replace("#include <roughnessmap_fragment>",r?"float roughnessFactor=mix(uSr.x,uSr.y,texture2D(uSn,vS).b);":"float roughnessFactor=uRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor=uMetal;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+Kd).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(n.bump!==void 0?My:r?by:"")).replace("#include <lights_fragment_begin>",r?de.lights_fragment_begin.replace("directionalLight = directionalLights[ i ];",`directionalLight = directionalLights[ i ];
#if UNROLLED_LOOP_INDEX == 1
directionalLight.color*=uAmb.y;
#endif`):"#include <lights_fragment_begin>").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+(r?"reflectedLight.indirectDiffuse*=uAmb.x;":"")).replace("#include <opaque_fragment>",r?"#include <opaque_fragment>":$d)},i.customProgramCacheKey=()=>"gear"+["uv","tri","bump","det","surf"].map(a=>n[a]!==void 0?1:0).join(""),i}function Ir(n,t=4){let e=new Map,i=new Ds,s=[];return{get(r){if(!e.has(r)){let a;s.push(new Promise(c=>a=c));let o=i.load(n(r),()=>a(),void 0,()=>a());o.wrapS=o.wrapT=fs,o.flipY=!1,o.colorSpace=Wn,o.anisotropy=t,o.minFilter=fi,e.set(r,o)}return e.get(r)},ready:()=>Promise.all(s),dispose(){for(let r of e.values())r.dispose()}}}var Dn={};Dn.supported=!0;Dn.ready=Promise.resolve();function Xn(n){if(!n)throw new Error("Assertion failed")}function tc(n){return n>>>1^-(n&1)}Dn.decodeVertexBuffer=(n,t,e,i,s)=>{Xn(i[0]===160||i[0]===161);let r=i[0]&15,a=Math.min(8192/e&-16,256),o=new Uint8Array(a*e),c=r===0?e:e+e/4,l=i.length-c,h=i.slice(l,l+e),f=r===0?null:i.slice(l+e,l+c),u=1,d=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let v=0;v<t;v+=a){let p=Math.min(t-v,a),g=(p+15&-16)>>>4,_=(g+3&-4)>>>2,w=u;u+=r===0?0:e/4,o.fill(0);for(let M=0;M<e;M++){let A=M*p,S=r===0?0:i[w+(M>>>2)]>>>((M&3)<<1)&3;if(S===2)continue;if(S===3){o.set(i.subarray(u,u+p),A),u+=p;continue}let x=u;u+=_;for(let b=0;b<g;b++){let P=i[x+(b>>>2)]>>>((b&3)<<1)&3,R=d[r===0?0:S+1][P],D=A+(b<<4);if(R!==0)if(R===1){let N=u;u+=2;for(let L=0;L<16;L++){let I=L&7,F=i[N+(L>>>3)]>>>I&1;F===1&&(F=i[u++]),o[D+L]=F}}else if(R===2){let N=u;u+=4;for(let L=0;L<16;L++){let I=6-((L&3)<<1),F=i[N+(L>>>2)]>>>I&3;F===3&&(F=i[u++]),o[D+L]=F}}else if(R===4){let N=u;u+=8;for(let L=0;L<16;L++){let I=4-((L&1)<<2),F=i[N+(L>>>1)]>>>I&15;F===15&&(F=i[u++]),o[D+L]=F}}else o.set(i.subarray(u,u+16),D),u+=16}}for(let M=0;M<p;M++){let A=v+M;for(let S=0;S<e;S+=4){let x=r===0?0:f[S>>>2]&3;if(Xn(x!==3),x===0)for(let b=S;b<S+4;b++){let P=tc(o[b*p+M]),R=h[b]+P&255,D=A*e+b;n[D]=h[b]=R}else if(x===1)for(let b=S;b<S+4;b+=2){let P=tc(o[b*p+M]+(o[(b+1)*p+M]<<8)),R=h[b]+(h[b+1]<<8);R=R+P&65535;let D=A*e+b;n[D]=h[b]=R&255,n[D+1]=h[b+1]=R>>>8}else if(x===2){let b=S,P=o[b*p+M]+(o[(b+1)*p+M]<<8)+(o[(b+2)*p+M]<<16)+(o[(b+3)*p+M]<<24),R=h[b]+(h[b+1]<<8)+(h[b+2]<<16)+(h[b+3]<<24),D=f[S>>>2]>>>4;R=R^(P>>>D|P<<32-D);let N=A*e+b;n[N]=h[b]=R&255,n[N+1]=h[b+1]=R>>>8&255,n[N+2]=h[b+2]=R>>>16&255,n[N+3]=h[b+3]=R>>>24}}}}let m=Math.max(c,r===0?32:24);if(Xn(u==i.length-m),s==="OCTAHEDRAL"){Xn(e===4||e===8);let v=new(e===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,t*4),p=e===4?127:32767;for(let g=0;g<t*4;g+=4){let _=v[g+0],w=v[g+1],M=v[g+2];_/=M,w/=M;let A=1-Math.abs(_)-Math.abs(w),S=Math.max(-A,0);_-=_>=0?S:-S,w-=w>=0?S:-S;let x=p/Math.sqrt(_*_+w*w+A*A);v[g+0]=Math.round(_*x),v[g+1]=Math.round(w*x),v[g+2]=Math.round(A*x)}}else if(s==="QUATERNION"){Xn(e===8);let v=new Int16Array(n.buffer,n.byteOffset,t*4);for(let p=0;p<t*4;p+=4){let g=v[p+3],_=g&3,w=Math.SQRT1_2/(g|3),M=v[p+0]*w,A=v[p+1]*w,S=v[p+2]*w,x=Math.sqrt(Math.max(0,1-M*M-A*A-S*S));v[p+(_+1)%4]=Math.round(M*32767),v[p+(_+2)%4]=Math.round(A*32767),v[p+(_+3)%4]=Math.round(S*32767),v[p+(_+0)%4]=Math.round(x*32767)}}else if(s==="EXPONENTIAL"){Xn((e&3)===0);let v=new Uint32Array(1),p=new Float32Array(v.buffer),g=new Int32Array(n.buffer,n.byteOffset,t*(e/4)),_=new Float32Array(n.buffer,n.byteOffset,t*(e/4));for(let w=0;w<t*(e/4);w++){let M=g[w],A=M>>24,S=M<<8>>8;v[0]=A+127<<23,_[w]=p[0]*S}}else if(s==="COLOR"){Xn(e===4||e===8);let v=(1<<e*2)-1,p=new(e===4?Uint8Array:Uint16Array)(n.buffer,n.byteOffset,t*4),g=new(e===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,t*4);for(let _=0;_<t*4;_+=4){let w=p[_+0],M=g[_+1],A=g[_+2],S=p[_+3],b=(1<<31-Math.clz32(S)+1)-1,P=w+M-A,R=w+A,D=w-M-A,N=S&b>>1;N=N<<1|N&1;let L=v/b;p[_+0]=Math.round(P*L),p[_+1]=Math.round(R*L),p[_+2]=Math.round(D*L),p[_+3]=Math.round(N*L)}}};function ks(n,t){return n[n.offset-1-t&n.length-1]}function Ke(n,t){let e=n.offset;n[e]=t,n.offset=e+1&n.length-1}Dn.decodeIndexBuffer=(n,t,e,i)=>{Xn(i[0]===225),Xn(t%3===0),Xn(e===2||e===4);let s;e===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=t/3,a=1,o=a+r,c=i.length-16;function l(){let p=0;for(let g=0;;g+=7){let _=i[o++];if(p|=(_&127)<<g,_<128)return p}}let h=0,f=0,u=new Uint32Array(32),d=new Uint32Array(16);u.offset=0,d.offset=0;function m(p){return f+=tc(p)}let v=0;for(let p=0;p<r;p++){let g=i[a++],_=g>>>4,w=g&15;if(_<15){let M=ks(u,(_<<1)+0),A=ks(u,(_<<1)+1),S=-1;if(w===0)S=h++,Ke(d,S);else if(w<13)S=ks(d,w);else if(w===13)S=--f,Ke(d,S);else if(w===14)S=++f,Ke(d,S);else if(w===15){let x=l();S=m(x),Ke(d,S)}Ke(u,A),Ke(u,S),Ke(u,S),Ke(u,M),s[v++]=M,s[v++]=A,s[v++]=S}else{let M=-1,A=-1,S=-1;if(w<14){let x=i[c+w],b=x>>>4,P=x&15;M=h++,b===0?A=h++:A=ks(d,b-1),P===0?S=h++:S=ks(d,P-1),Ke(d,M),b===0&&Ke(d,A),P===0&&Ke(d,S)}else{let x=i[o++];x===0&&(h=0);let b=x>>>4,P=x&15;w===14?M=h++:M=m(l()),b===0?A=h++:b===15?A=m(l()):A=ks(d,b-1),P===0?S=h++:P===15?S=m(l()):S=ks(d,P-1),Ke(d,M),(b===0||b===15)&&Ke(d,A),(P===0||P===15)&&Ke(d,S)}Ke(u,M),Ke(u,A),Ke(u,A),Ke(u,S),Ke(u,S),Ke(u,M),s[v++]=M,s[v++]=A,s[v++]=S}}};Dn.decodeIndexSequence=(n,t,e,i)=>{Xn(i[0]===209),Xn(e===2||e===4);let s;e===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=1;function a(){let c=0;for(let l=0;;l+=7){let h=i[r++];if(c|=(h&127)<<l,h<128)return c}}let o=new Uint32Array(2);for(let c=0;c<t;c++){let l=a(),h=l&1,f=tc(l>>>1);s[c]=o[h]+=f}};Dn.decodeGltfBuffer=(n,t,e,i,s,r)=>{let a={ATTRIBUTES:Dn.decodeVertexBuffer,TRIANGLES:Dn.decodeIndexBuffer,INDICES:Dn.decodeIndexSequence};Xn(a[s]!==void 0),a[s](n,t,e,i,r)};Dn.decodeGltfBufferAsync=(n,t,e,i,s)=>{let r=new Uint8Array(n*t);return Dn.decodeGltfBuffer(r,n,t,e,i,s),Promise.resolve(r)};var qn=Uint8Array,Lr=Uint16Array,wy=Int32Array,Qd=new qn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),jd=new qn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ay=new qn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),tp=function(n,t){for(var e=new Lr(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new wy(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},ep=tp(Qd,2),np=ep.b,Ty=ep.r;np[28]=258,Ty[258]=28;var ip=tp(jd,0),Ey=ip.b,qw=ip.r,su=new Lr(32768);for(Ie=0;Ie<32768;++Ie)Ji=(Ie&43690)>>1|(Ie&21845)<<1,Ji=(Ji&52428)>>2|(Ji&13107)<<2,Ji=(Ji&61680)>>4|(Ji&3855)<<4,su[Ie]=((Ji&65280)>>8|(Ji&255)<<8)>>1;var Ji,Ie,Do=(function(n,t,e){for(var i=n.length,s=0,r=new Lr(t);s<i;++s)n[s]&&++r[n[s]-1];var a=new Lr(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Lr(1<<t);var c=15-t;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],h=t-n[s],f=a[n[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[su[f]>>c]=l}else for(o=new Lr(i),s=0;s<i;++s)n[s]&&(o[s]=su[a[n[s]-1]++]>>15-n[s]);return o}),Uo=new qn(288);for(Ie=0;Ie<144;++Ie)Uo[Ie]=8;var Ie;for(Ie=144;Ie<256;++Ie)Uo[Ie]=9;var Ie;for(Ie=256;Ie<280;++Ie)Uo[Ie]=7;var Ie;for(Ie=280;Ie<288;++Ie)Uo[Ie]=8;var Ie,sp=new qn(32);for(Ie=0;Ie<32;++Ie)sp[Ie]=5;var Ie;var Ry=Do(Uo,9,1);var Cy=Do(sp,5,1),nu=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},mi=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},iu=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},Py=function(n){return(n+7)/8|0},Iy=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new qn(n.subarray(t,e))};var Ly=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],gi=function(n,t,e){var i=new Error(t||Ly[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,gi),!e)throw i;return i},Ny=function(n,t,e,i){var s=n.length,r=i?i.length:0,a=s*8,o=!e,c=t.i,l=o||c!=2,h=t.f||0,f=t.p||0,u=t.b||0,d=t.l,m=t.d,v=t.m,p=t.n;if(!s||h&&!d)return o?new qn(0):e.subarray(0,t.b||0);o&&(e=new qn(s*3));var g=function(Lt){var Qt=e.length;if(Lt>Qt){var ue=new qn(Math.max(Qt*2,Lt));ue.set(e),e=ue}};do{if(!d){h=mi(n,f,1);var _=mi(n,f+1,3);if(f+=3,_)if(_==1)d=Ry,m=Cy,v=9,p=5;else if(_==2){var S=mi(n,f,31)+257,x=mi(n,f+10,15)+4,b=S+mi(n,f+5,31)+1;f+=14;for(var P=new qn(b),R=new qn(19),D=0;D<x;++D)R[Ay[D]]=mi(n,f+D*3,7);f+=x*3;for(var N=nu(R),L=(1<<N)-1,I=Do(R,N,1),D=0;D<b;){var F=I[mi(n,f,L)];f+=F&15;var w=F>>4;if(w<16)P[D++]=w;else{var B=0,z=0;for(w==16?(z=3+mi(n,f,3),f+=2,B=P[D-1]):w==17?(z=3+mi(n,f,7),f+=3):w==18&&(z=11+mi(n,f,127),f+=7);z--;)P[D++]=B}}var K=P.subarray(0,S),G=P.subarray(S);v=nu(K),p=nu(G),d=Do(K,v,1),m=Do(G,p,1)}else gi(1);else{var w=Py(f)+4,M=n[w-4]|n[w-3]<<8,A=w+M;if(A>s){c&&gi(0);break}l&&g(u+M),e.set(n.subarray(w,Math.min(A,w+e.length-u)),u),t.b=u+=M,t.p=f=A*8,t.f=h;continue}if(f>a){c&&gi(0);break}}l&&g(u+131072);for(var $=(1<<v)-1,st=(1<<p)-1,ut=f;;ut=f){var B=d[iu(n,f)&$],Pt=B>>4;if(f+=B&15,f>a){c&&gi(0);break}if(B||gi(2),Pt<256)e[u++]=Pt;else if(Pt==256){ut=f,d=null;break}else{var Z=Pt-254;if(Pt>264){var D=Pt-257,rt=Qd[D];Z=mi(n,f,(1<<rt)-1)+np[D],f+=rt}var pt=m[iu(n,f)&st],It=pt>>4;pt||gi(3),f+=pt&15;var G=Ey[It];if(It>3){var rt=jd[It];G+=iu(n,f)&(1<<rt)-1,f+=rt}if(f>a){c&&gi(0);break}l&&g(u+131072);var Q=u+Z;if(u<G){var vt=r-G,Xt=Math.min(G,Q);for(vt+u<0&&gi(3);u<Xt;++u)e[u]=i[vt+u]}for(;u<Q;++u)e[u]=e[u-G]}}t.l=d,t.p=ut,t.b=u,t.f=h,d&&(h=1,t.m=v,t.d=m,t.n=p)}while(!h&&(l||u<e.length));return u!=e.length&&o?Iy(e,0,u):e.subarray(0,u)};var Dy=new qn(0);var Uy=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&gi(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},Fy=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0};function rp(n,t){var e=Uy(n),i=n.length-e-8,s=Fy(n);return(i<0||s>i*1032)&&gi(6,"invalid gzip data"),Ny(n.subarray(e,-8),{i:2},t&&t.out||new qn(s),t&&t.dictionary)}var Oy=typeof TextDecoder<"u"&&new TextDecoder,By=0;try{Oy.decode(Dy,{stream:!0}),By=1}catch{}var ru=Math.PI*2,Fo=Math.fround,zy=Fo(.08),ky=Fo(.01),lp=(n,t,e)=>n<t?t:n>e?e:n,cp=(n,t)=>(n%t+t)%t,op=n=>{let t=Math.floor(n),e=n-t;return e<.5?t:e>.5||t%2?t+1:t},ec=class{constructor(t){this.r=t}R(t,e){let i=this.r,s=lp((t-.08)/.01,0,76-1.001),r=cp(e,ru)/ru*48,a=s|0,o=r|0,c=s-a,l=r-o,h=(o+1)%48;o%=48;let f=a*48,u=i[f+o]+(i[f+h]-i[f+o])*l,d=i[f+48+o]+(i[f+48+h]-i[f+48+o])*l;return u+(d-u)*c}},ap=n=>n>=0&&n<=3;function ou(n,t,e,i=new Float32Array(3648),s=!1){let r=(a,o,c)=>{let l=op(Fo(Fo(Fo(o)-zy)/ky));if(l<0||l>=76)return;let h=l*48+cp(op(Math.atan2(a,c)/ru*48),48),f=Math.sqrt(a*a+c*c);f>i[h]&&(i[h]=f)};for(let a=0;a<e.length;a++)ap(e[a])&&r(n[a*3],n[a*3+1],n[a*3+2]);for(let a=0;a<t.length;a+=3)for(let o=0;o<3;o++){let c=t[a+(3-o)%3],l=t[a+2-o];if(s&&c>l)continue;let h=n[c*3],f=n[c*3+1],u=n[c*3+2],d=n[l*3]-h,m=n[l*3+1]-f,v=n[l*3+2]-u,p=Math.min(12,Math.sqrt(d*d+m*m+v*v)/(.01*.7)|0);for(let g=1;g<=p;g++)if(ap(e[g*2<=p?c:l])){let _=g/(p+1);r(h+d*_,f+m*_,u+v*_)}}return i}var hp=n=>{let t=new Float32Array(3648);for(let e of n)if(e)for(let i=0;i<t.length;i++)e[i]>t[i]&&(t[i]=e[i]);return t};function nc(n,t,e){let i=[],s=r=>[n[r*3],n[r*3+1],n[r*3+2]];for(let r=0;r<n.length/3;r++)(!e||e(r))&&i.push(s(r));for(let r=0;r<t.length;r+=3)for(let a=0;a<3;a++){let o=t[r+a],c=t[r+(a+1)%3];if(e&&!(e(o)&&e(c)))continue;let l=s(o),h=s(c),f=Math.min(12,Math.hypot(l[0]-h[0],l[1]-h[1],l[2]-h[2])/(.01*.7)|0);for(let u=1;u<=f;u++){let d=u/(f+1);i.push([l[0]+(h[0]-l[0])*d,l[1]+(h[1]-l[1])*d,l[2]+(h[2]-l[2])*d])}}return i}function up(n,t=.2){for(let i=0;i<76;i++){let s=i*48,r=-1;for(let a=0;a<48;a++)if(n[s+a]>0){r=a;break}if(!(r<0))for(let a=1;a<=48;a++){let o=(r+a)%48;if(n[s+o]>0)continue;let c=o,l=o,h=0,f=0;for(;n[s+c]<=0;)c=(c+48-1)%48,h++;for(;n[s+l]<=0;)l=(l+1)%48,f++;n[s+o]=n[s+c]+(n[s+l]-n[s+c])*h/(h+f)}}for(let i=0;i<48;i++)for(let s=0;s<76;s++){if(n[s*48+i]>0)continue;let r=s-1,a=s+1;for(;r>=0&&n[r*48+i]<=0;)r--;for(;a<76&&n[a*48+i]<=0;)a++;n[s*48+i]=r<0?a<76?n[a*48+i]:t:a>=76?n[r*48+i]:n[r*48+i]+(n[a*48+i]-n[r*48+i])*(s-r)/(a-r)}let e=n.slice();for(let i=0;i<76;i++)for(let s=0;s<48;s++){let r=0;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)r+=e[lp(i+a,0,75)*48+(s+o+48)%48];n[i*48+s]=Math.max(e[i*48+s],r/9)}return n}var fp=(n,t)=>{let e=[];for(let i=0;i<n.length;i+=3)t.has(n[i])&&t.has(n[i+1])&&t.has(n[i+2])||e.push(n[i],n[i+1],n[i+2]);return e};var au=Math.PI*2,{sqrt:lu,atan2:dp,min:bs,max:Mn,abs:cu,floor:zo,ceil:ko,sin:Vy,cos:Gy,hypot:vp}=Math,Nr=(n,t,e)=>n<t?t:n>e?e:n,Gs=n=>{let t=zo(n),e=n-t;return e<.5?t:e>.5||t%2?t+1:t},_p=(n,t,e)=>(e=Nr((e-n)/(t-n),0,1),e*e*(3-2*e)),Ki={Body:1,Armour:2,Coat:3,Belt:4,Neck:5,Outer:6,Hand:7,Sleeve:8,Off:9},{Body:Hy,Armour:yp,Coat:du,Belt:ic,Neck:pu,Outer:xi,Hand:mu,Sleeve:Jw}=Ki,hu=n=>{let t=vp(...n)||1;return n.map(e=>e/t)},Wy=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]];function Oo(n,t,e,i,s){let r=hu(t),a=hu([-r[0]*r[2],-r[1]*r[2],1-r[2]*r[2]]),o=Wy(a,r).map(l=>-l),c=ko(e*Math.PI/2/.01-1e-6);return{O:n,D:r,X:o,Z:a,head:e,NA:s,Top:c,NS:c+ko(i/.01-1e-6)+1}}var $i=[Oo([0,.55,0],[0,-1,0],.16,.53,72),Oo([-.165,.64,.018],[-.353,-.934,.057],.07,.44,32),Oo([.165,.64,.018],[.353,-.934,.057],.07,.44,32),Oo([-.11,.22,.01],[0,-1,0],.08,.22,32),Oo([.11,.22,.01],[0,-1,0],.08,.22,32)],pp=25,Xy=6,ws=(n,t)=>(t%n.NA+n.NA)%n.NA;function Bo(n,t,e,i,s,r){let a=t-n.O[0],o=e-n.O[1],c=i-n.O[2],l=a*n.D[0]+o*n.D[1]+c*n.D[2],h=a*n.X[0]+o*n.X[1]+c*n.X[2],f=a*n.Z[0]+o*n.Z[1]+c*n.Z[2],u=lu(h*h+f*f);l>=0?(s[r]=n.Top+l/.01,s[r+2]=u):(s[r]=n.Top-n.head*dp(-l,u)/.01,s[r+2]=lu(a*a+o*o+c*c)),s[r+1]=dp(h,f)/au*n.NA}function mp(n,t,e,i,s){let r=t-n.O[0],a=e-n.O[1],o=i-n.O[2],c=r*n.D[0]+a*n.D[1]+o*n.D[2];c>0&&(r-=n.D[0]*c,a-=n.D[1]*c,o-=n.D[2]*c);let l=lu(r*r+a*a+o*o);l<1e-5?(s[0]=n.Z[0],s[1]=n.Z[1],s[2]=n.Z[2]):(s[0]=r/l,s[1]=a/l,s[2]=o/l)}var qy=0,Vo=n=>({id:++qy,s:n,maps:new Map}),uu=class{constructor(t){this.t=t.map(e=>e.elements)}pose(t){if(!t.bi)return t.P;let e=t.P.length/3,i=t.P.slice();for(let s=0;s<e;s++){let r=0,a=0,o=0,c=0,l=t.P[s*3],h=t.P[s*3+1],f=t.P[s*3+2];for(let u=s*4;u<s*4+4;u++){let d=t.bi[u];if(d<5||d>8||!t.bw[u])continue;let m=t.bw[u]/255,v=this.t[d-5];a+=(v[0]*l+v[4]*h+v[8]*f+v[12])*m,o+=(v[1]*l+v[5]*h+v[9]*f+v[13])*m,c+=(v[2]*l+v[6]*h+v[10]*f+v[14])*m,r+=m}r>0&&(i[s*3]=a+l*(1-r),i[s*3+1]=o+h*(1-r),i[s*3+2]=c+f*(1-r))}return i}},fu=(n,t,e)=>e-t>n.NA*.5?e-n.NA:t-e>n.NA*.5?e+n.NA:e;function Mp(n,t,e,i,s,r){let a=t[e],o=t[e+1],c=t[e+2],l=t[i],h=fu(n,o,t[i+1]),f=t[i+2],u=t[s],d=fu(n,o,t[s+1]),m=t[s+2],v=bs(o,h,d),p=Mn(o,h,d);if(p-v>n.NA*.5)return;let g=Mn(0,ko(bs(a,l,u))),_=bs(n.NS-1,zo(Mn(a,l,u)));if(_<g)return;let w=ko(v),M=zo(p);if(M<w)return;let A=(l-a)*(d-o)-(u-a)*(h-o);if(!(cu(A)<1e-6))for(let S=g;S<=_;S++)for(let x=w;x<=M;x++){let b=((S-a)*(d-o)-(u-a)*(x-o))/A,P=((l-a)*(x-o)-(S-a)*(h-o))/A,R=1-b-P;R>=-.001&&b>=-.001&&P>=-.001&&r(S*n.NA+ws(n,x),c*R+f*b+m*P)}}function Sp(n,t,e,i){let s=t|e<<4,r=i?(n.hm?.h===i?n.hm:n.hm={h:i,m:new Map}).m:n.maps,a=r.get(s);if(a)return a;let o=$i[t],c=o.NA;a=new Float32Array(o.NS*c),r.set(s,a);let l=(h,f)=>{f>a[h]&&(a[h]=f)};for(let h of n.s){if(!h.R)continue;let f=h.R.length,u=new Float32Array(f*3),d=i?(n.hm.p??=new Map).get(h)??(()=>{let g=i.pose(h);return n.hm.p.set(h,g),g})():h.P,m=h.R,v=h.ix;for(let g=0;g<f;g++)e>>m[g]&1&&Bo(o,d[g*3],d[g*3+1],d[g*3+2],u,g*3);let p=(g,_)=>{let w=u[g+1],M=fu(o,w,u[_+1]),A=u[_]-u[g],S=M-w,x=u[_+2]-u[g+2],b=ko(Mn(cu(A),cu(S)));if(!(b>c/2))for(let P=0;P<=b;P++){let R=b?P/b:0,D=Gs(u[g]+A*R);D<0||D>=o.NS||l(D*c+ws(o,Gs(w+S*R)),u[g+2]+x*R)}};for(let g=0;g<v.length;g+=3){let _=v[g],w=v[g+1],M=v[g+2];e>>m[_]&e>>m[w]&e>>m[M]&1&&(Mp(o,u,_*3,w*3,M*3,l),p(_*3,w*3),p(w*3,M*3),p(M*3,_*3))}}return a}function sc(n,t,e,i){let s=null;for(let r of e){let a=Sp(r,n,t,i);if(a.some(o=>o>0)){if(!s){s=a.slice();continue}for(let o=0;o<a.length;o++)a[o]>s[o]&&(s[o]=a[o])}}return s}function Vs(n,t,e,i,s){e=Nr(e,0,n.NS-1.001);let r=e|0,a=zo(i),o=e-r,c=i-a,l=0,h=0;for(let f=0;f<2;f++)for(let u=0;u<2;u++){let d=t[(r+f)*n.NA+ws(n,a+u)],m=(f?o:1-o)*(u?c:1-c);s&&d<=0||(l+=d*m,h+=m)}return h<.05?0:s?l/h:l}var Yy={[ic]:-.004,[pu]:.001,[xi]:.011,[mu]:.003},gp=n=>.007*_p(.22,.32,n);function Zy(n,t,e){let i=n.geo,s=n.layer,r=s===xi,a=s===ic||s===pu,o=Yy[s]??.004,c=r?.14:.075;r||(e=null);let l=0;for(let v of i.s)if(v.R)for(let p of v.R)l|=1<<p;let h=i.s.map(v=>v.R&&e?e.pose(v):v.P),f=[],u=[0,0,0],d=[0,0,0],m=!1;for(let v=0;v<$i.length;v++){if(!(l>>v&1))continue;let p=$i[v],g=p.NA,_=sc(v,v?1<<v:r?pp|Xy:pp,t,e)??new Float32Array(p.NS*g),w=v===1||v===2?f[0]:null,M=new Float32Array(p.NS*g),A=v===0&&!a,S=!1;i.s.forEach((x,b)=>{if(!x.R)return;let P=h[b],R=x.N,D=x.R,N=x.ix,L=D.length,I=new Float32Array(L*3),F=new Float32Array(L),B=new Uint8Array(L);for(let G=0;G<L;G++){if(D[G]!==v)continue;let $=P[G*3],st=P[G*3+1],ut=P[G*3+2];Bo(p,$,st,ut,I,G*3);let Pt=(I[G*3]-p.Top)*.01;if(w&&Pt<.08&&(Bo($i[0],$,st,ut,d,0),F[G]=Vs($i[0],w,d[0],d[1],!1)*(1-_p(.02,.08,Pt))),!a&&(mp(p,$,st,ut,u),R[G*3]*u[0]+R[G*3+1]*u[1]+R[G*3+2]*u[2]<.2))continue;B[G]=1;let Z=Vs(p,_,I[G*3],I[G*3+1],!0);Z>0&&(F[G]=Mn(F[G],Z+o+(A?gp(Pt):0)-I[G*3+2]))}let z=0,K=(G,$)=>{_[G]>0&&(z=Mn(z,_[G]+o+(A?gp(((G/g|0)-p.Top)*.01):0)-$))};for(let G=0;G<N.length;G+=3){let $=N[G],st=N[G+1],ut=N[G+2];D[$]!==v||D[st]!==v||D[ut]!==v||!(B[$]||B[st]||B[ut])||(z=0,Mp(p,I,$*3,st*3,ut*3,K),z>F[$]&&(F[$]=z),z>F[st]&&(F[st]=z),z>F[ut]&&(F[ut]=z))}for(let G=0;G<L;G++){if(F[G]<=5e-4)continue;let $=bs(F[G],c),st=Nr(Math.trunc(I[G*3]),0,p.NS-2),ut=zo(I[G*3+1]);S=!0;for(let Pt=0;Pt<2;Pt++)for(let Z=0;Z<2;Z++){let rt=(st+Pt)*g+ws(p,ut+Z);$>M[rt]&&(M[rt]=$)}}}),S&&(s===ic?Jy(p,M,Sp(i,v,1<<v)):bp(p,M,s===du||s===xi),f[v]=M,m=!0)}return m?Vo(i.s.map((v,p)=>{if(!v.R)return v;let g=v.P.slice(),_=v.N.slice(),w=h[p],M=[0,0,0];for(let A=0;A<v.R.length;A++){let S=f[v.R[A]];if(!S)continue;let x=$i[v.R[A]],b=w[A*3],P=w[A*3+1],R=w[A*3+2];Bo(x,b,P,R,M,0);let D=M[0],N=M[1],L=Vs(x,S,D,N,!1),I=(Vs(x,S,D+1,N,!1)-Vs(x,S,D-1,N,!1))/(2*.01),F=(Vs(x,S,D,N+1,!1)-Vs(x,S,D,N-1,!1))/(2*au/x.NA*Mn(M[2],.03));if(mp(x,b,P,R,u),L>0)for(let B=0;B<3;B++)g[A*3+B]+=u[B]*L;if(I||F){let B=x.D[0]*u[0]+x.D[1]*u[1]+x.D[2]*u[2],z=hu([x.D[0]-u[0]*B,x.D[1]-u[1]*B,x.D[2]-u[2]*B]),K=N/x.NA*au,G=Gy(K),$=Vy(K),st=_[A*3]*u[0]+_[A*3+1]*u[1]+_[A*3+2]*u[2],ut=[0,1,2].map(Z=>_[A*3+Z]-(z[Z]*I+(x.X[Z]*G-x.Z[Z]*$)*F)*st),Pt=vp(...ut)||1;for(let Z=0;Z<3;Z++)_[A*3+Z]=ut[Z]/Pt}}return{...v,P:g,N:_}})):i}function bp(n,t,e){let{NS:i,NA:s}=n,r=2;if(e)for(let o=s;o<t.length;o++)t[o]=Mn(t[o],t[o-s]*.985);wp(n,t,2);let a=new Float32Array(t.length);for(let o=0;o<i;o++)for(let c=0;c<s;c++){let l=0;for(let h=-r;h<=r;h++)l=Mn(l,t[Nr(o+h,0,i-1)*s+c]);a[o*s+c]=l}for(let o=0;o<i;o++)for(let c=0;c<s;c++){let l=0;for(let h=-r;h<=r;h++)l+=a[Nr(o+h,0,i-1)*s+c];t[o*s+c]=l/(r*2+1)}}function wp(n,t,e){let i=n.NA,s=new Float32Array(i);for(let r=0;r<n.NS;r++){let a=r*i;for(let o=0;o<i;o++){let c=0;for(let l=-e;l<=e;l++)c=Mn(c,t[a+ws(n,o+l)]);s[o]=c}for(let o=0;o<i;o++){let c=0;for(let l=-e;l<=e;l++)c+=s[ws(n,o+l)];t[a+o]=c/(e*2+1)}}}function Jy(n,t,e){let{NS:i,NA:s}=n,r=i,a=-1;for(let o=0;o<i;o++){let c=0;for(let l=0;l<s;l++)e[o*s+l]>0&&c++;c>s*.6&&(r=bs(r,o),a=o)}if(a<0){bp(n,t,!1);return}r=Mn(0,r-1),a=bs(i-1,a+1);for(let o=0;o<s;o++){let c=0;for(let l=r;l<=a;l++)c=Mn(c,t[l*s+o]);for(let l=0;l<=a;l++)t[l*s+o]=c}wp(n,t,3);for(let o=a+1;o<i;o++)for(let c=0;c<s;c++)t[o*s+c]=Mn(t[o*s+c],t[(o-1)*s+c]-.003);for(let o=i-2;o>a;o--)for(let c=0;c<s;c++)t[o*s+c]=Mn(t[o*s+c],t[(o+1)*s+c]-.006)}var rc=n=>n.layer===xi?100:n.rank;function $y(n,t){let e=n.geo;if(n.layer===ic||n.layer===pu||n.layer===xi)return e;let i=t.filter(f=>(f.layer===yp||f.layer===du||f.layer===mu||f.layer===xi)&&rc(f)>rc(n));if(!i.length)return e;let s=i.filter(f=>f.layer!==xi).map(f=>f.geo),r=i.filter(f=>f.layer===xi).map(f=>f.geo),a=$i.map((f,u)=>{let d=null,m=sc(u,1<<u,s);m&&(d=xp(f,m,9));let v=u===0&&sc(0,1,r);if(v){let p=xp(f,v,.05);if(d)for(let g=0;g<p.length;g++)d[g]=Mn(d[g],p[g]);else d=p}return d}),o=!1,c=[0,0,0],l=e.s.map(f=>{if(!f.R)return f;let u=f.R.length,d=new Uint8Array(u),m=!1;for(let g=0;g<u;g++){let _=a[f.R[g]];if(!_)continue;let w=$i[f.R[g]];Bo(w,f.P[g*3],f.P[g*3+1],f.P[g*3+2],c,0),_[Nr(Gs(c[0]),0,w.NS-1)*w.NA+ws(w,Gs(c[1]))]>c[2]+.001&&(d[g]=m=1)}if(!m)return f;let v=[],p=f.ix;for(let g=0;g<p.length;g+=3)d[p[g]]&&d[p[g+1]]&&d[p[g+2]]||v.push(p[g],p[g+1],p[g+2]);return v.length>p.length*.9?f:(o=!0,{...f,ix:Uint32Array.from(v)})});if(!o)return e;let h=Vo(l);return h.maps=e.maps,h}function xp(n,t,e){let s=n.NA>40?2:3,r=new Float32Array(t.length),a=bs(n.NS-1,Gs(n.Top+e/.01));for(let o=3;o<n.NS-3&&o<=a;o++)for(let c=0;c<n.NA;c++){let l=1e9;for(let h=-3;h<=3&&l>0;h++)for(let f=-s;f<=s;f++)l=bs(l,t[(o+h)*n.NA+ws(n,c+f)]);l>0&&(r[o*n.NA+c]=t[o*n.NA+c])}return r}function Ap(n){let t=[];for(let e of n){let i=e.pos.length/3,s=new Uint8Array(i),r=[];for(let a=0;a<i;a++){let o=0,c=0;for(let l=a*4;l<a*4+4;l++){let h=e.bi[l];h===5||h===6?o+=e.bw[l]:(h===7||h===8)&&(c+=e.bw[l])}s[a]=o>127.5?1:c>127.5?2:0}for(let a=0;a<e.idx.length;a+=3){let o=s[e.idx[a]];o&&s[e.idx[a+1]]===o&&s[e.idx[a+2]]===o&&r.push(e.idx[a],e.idx[a+1],e.idx[a+2])}r.length&&t.push({P:e.pos,N:e.nor,ix:r,bi:e.bi,bw:e.bw,R:s})}return Vo(t)}function Tp(n,t,e){let i=n.map((a,o)=>[a,o]).sort((a,o)=>rc(a[0])-rc(o[0])||a[1]-o[1]).map(a=>a[0]);if(!i.length||i.length===1&&i[0].layer!==xi)return;let s=null,r=[];for(let a of i)!s&&a.layer===xi&&(s=new uu(t()),r.unshift(e)),r.length&&(a.geo=Zy(a,r,s)),r.push(a.geo);for(let a=0;a<i.length-1;a++)i[a].geo=$y(i[a],i.slice(a+1))}var Ep=n=>n.some(t=>t.layer===xi&&t.geo.s.some(e=>{for(let i=1;i<e.P.length;i+=3)if(e.P[i]<.47)return!0;return!1})),Rp=n=>[1,2].map(t=>{let e=$i[t],i=sc(t,1<<t,n.filter(r=>r.layer===Hy||r.layer===yp||r.layer===du||r.layer===mu).map(r=>r.geo));if(!i)return 0;let s=0;for(let r=Gs(e.Top+19);r<=Gs(e.Top+36);r++){let a=0,o=0;for(let c=0;c<e.NA;c++)i[r*e.NA+c]>0&&(a+=i[r*e.NA+c],o++);o>e.NA/2&&(s=Mn(s,a/o))}return s});var Qe=Math.fround,Ur=Qe(.02),Cp=Qe(-.36),gu=Qe(-.46),xu=-9,Dr=37,vu=44,Go=.55,jy=[0,.27,0],{PI:tM,sin:Pp,cos:Ip,sqrt:eM}=Math,_u=n=>{let t=Math.floor(n),e=n-t;return e<.5?t:e>.5||t%2?t+1:t},oc=(n,t)=>_u(Qe(Qe(Qe(n)-t)/Ur)),ac=class{constructor(t,e){this.d=new Float32Array(Dr*vu).fill(xu);for(let i=gu;i<.08+.01*75-Go;i=Qe(i+Ur))for(let s=Qe(-1.4);s<=Qe(1.4);s=Qe(s+Qe(.03))){let r=e>0?s:tM-s,a=t.R(i+Go,r);this.put(Pp(r)*a,i,Ip(r)*a*e)}}put(t,e,i){let s=oc(t,Cp),r=oc(e,gu);s>=0&&s<Dr&&r>=0&&r<vu&&i>this.d[r*Dr+s]&&(this.d[r*Dr+s]=i)}ball(t,e){for(let i=-e;i<=e;i+=Ur)for(let s=-e;s<=e;s+=Ur){let r=e*e-i*i-s*s;r>0&&this.put(t[0]+i,t[1]+s,t[2]+eM(r))}}at(t,e){let i=oc(t,Cp),s=oc(e,gu);return i>=0&&i<Dr&&s>=0&&s<vu?this.d[s*Dr+i]:xu}fit(t,e,i,s){let r=[0,0],a=1e9;for(let o=Qe(-s);o<=s+.001;o=Qe(o+Qe(.02))){let c=Ip(o),l=Pp(o),h=-1e9,f=0,u=0;for(let d of t){let m=d[1]-e,v=this.at(d[0],e+m*c+d[2]*l);if(v<=xu)continue;let p=v+i-(d[2]*c-m*l);p>h&&(h=p),f+=p,u++}u&&h-f/u<a&&(a=h-f/u,r=[o,h])}return r}},Lp=n=>{let t=new Map;for(let e of n){let i=_u(Qe(e[0]/Ur))*1e3+_u(Qe(e[1]/Ur)),s=t.get(i);(!s||e[2]<s[2])&&t.set(i,e)}return[...t.values()]},Np=n=>{let t=[];for(let e of n)t.push(...nc(e.rest,e.idx));return t};function Dp(n,t,e){let s=new ac(n,-1);s.ball(jy,.185);for(let o of e)s.put(o[0],o[1]-Go,-o[2]);let[r,a]=s.fit(Lp(t.map(o=>[-o[0],o[1]+-.02,o[2]])),-.02,.012,.5);return{lean:r,off:a,y:-.02}}function Up(n,t,e){let a=-9;for(let d of t)a=Math.max(a,d[1]);let o=.5-Math.max(0,.5+a-.72),c=-9,l=1e9,h=0;for(let d of t){let m=Math.hypot(d[0],d[1]-(.5-o));m<.07?c=Math.max(c,-d[2]):m<l&&(l=m,h=-d[2])}let f=(c>-9?c:h)+.052+.012,u=Math.max(.27+f,new ac(n,1).fit(Lp([...t.map(d=>[Qe(d[0]+Qe(-.1)),Qe(d[1]+Qe(o-Go)),d[2]]),[-.1,.5-Go,-f-e]]),0,.012,0)[1]);return{paw:[-.1,.5,u-f],mid:[-.1,o,u]}}var ii=0,Hs=1,fn=2,Ws=3,Rn=4,Fn=5,Fr=6,Yn=7,Or=8,Br=9,Fp=10,Op=11,zr=12,Bp=13,zp=14,kp=15,Vp=7,Cn=Math.PI,cc=Cn*2,dn=Cn/180,hc=[-1,0,1,2,3,2,5,2,7,0,9,10,0,12,13,0,15,16,17,18,19,20],Kt=[[0,.26,0],[0,.4,0],[0,.55,0],[0,.7,0],[0,.82,.04],[-.19,.62,.02],[-.235,.49,.03],[.19,.62,.02],[.235,.49,.03],[-.11,.26,0],[-.11,.15,.03],[-.11,.045,0],[.11,.26,0],[.11,.15,.03],[.11,.045,0],[0,.2,-.17],[0,.185,-.28],[0,.17,-.39],[0,.155,-.5],[0,.14,-.61],[0,.13,-.72],[0,.12,-.83]].map(n=>new V(...n)),{sin:tA,cos:eA,max:nA,min:iA,abs:nM,sign:iM}=Math,we=(n,t,e)=>n<t?t:n>e?e:n,St=(n,t,e)=>n+(t-n)*e,Ve=(n,t,e)=>nM(t-n)<=e?t:n+iM(t-n)*e,Ft=(n,t,e)=>(e=we((e-n)/(t-n),0,1),e*e*(3-2*e)),sM=new Vn,wt=(n=0,t=0,e=0)=>new V(n,t,e),an=wt(0,1,0),Ho=wt(0,0,1),ve=()=>new Ht,Un=()=>new Pe,Sn=(n,t=0,e=0,i=new Pe)=>i.setFromEuler(sM.set(n,t,e,"YXZ")),si=n=>ve().makeRotationX(n),Wo=n=>ve().makeRotationY(n),uc=n=>ve().makeRotationZ(n),Zn=(n,t,e,i,s=1)=>ve().makeBasis(n.clone().multiplyScalar(s),t.clone().multiplyScalar(s),e.clone().multiplyScalar(s)).setPosition(i||wt()),vi=(n,t)=>Un().setFromUnitVectors(n,t),fc=(n,t,e)=>{let i=n.clone().cross(t),s=i.length(),r=n.length(),a=t.length();return!r||!a||!s?n.clone().lerp(t,e):n.clone().applyAxisAngle(i.divideScalar(s),n.angleTo(t)*e).multiplyScalar(St(r,a,e)/r)},_i=n=>{let t=n.elements,e=wt(t[0],t[1],t[2]).normalize(),i=wt(t[4],t[5],t[6]).normalize(),s=wt(t[8],t[9],t[10]).normalize();return Un().setFromRotationMatrix(ve().makeBasis(e,i,s))},Ge=n=>wt().setFromMatrixPosition(n),ln=(n,t)=>wt().setFromMatrixColumn(n,t),Qi=n=>ve().set(n[0],n[3],n[6],n[9]||0,n[1],n[4],n[7],n[10]||0,n[2],n[5],n[8],n[11]||0,0,0,0,1),yu=(n,t,e)=>{let i=wt(),s=wt(),r=Un(),a=Un(),o=wt(),c=wt();return n.decompose(i,r,o),t.decompose(s,a,c),ve().compose(i.lerp(s,e),r.slerp(a,e),o.lerp(c,e))};var{sin:Mi,cos:Si,max:ji,min:Wp,abs:Ys,sqrt:cA,acos:Xp}=Math,rM=1.15,qo=.9,Mu=.15,dc=.7,oM=wt(0,-.1,.29),qp=.13,aM=.32,Tu=2.6,Gp=[-.77,-1.43,-.17,-1.65],lM=[-1.93,.8,-.47,0],Su=wt(0,-1,0),Yo=1.16,Js=n=>Kt[n?Or:Fr].clone().sub(Kt[n?Yn:Fn]),ts=(n,t)=>Js(n).applyQuaternion(t.qf).multiplyScalar(t.f??1).add(t.el);function Yp(n,t){n.aimBlend<=0&&(n.aimOn!==n.aimKind&&(n.strPhase=-1,n.loose=9,n.bowOut=0,n.push=0),n.aimOn=n.aimKind),n.aimBlend=Ve(n.aimBlend,n.aimKind>0&&n.aimKind===n.aimOn?1:0,t*(n.aimKind===2||n.aimKind===4?8:6));let e=n.aimKind===1?n.aimDraw:0;e<n.drawWas-.1&&(n.loose=0),n.drawWas=e,n.loose+=t,n.pull=Ft(Mu,1,e),n.nocked=e>=Mu,n.push=e>0?Ve(n.push,n.pull,t*6):n.loose<.18?n.push:Ve(n.push,0,t*4)}var Zp=n=>n.aimOn===1?rM:n.aimOn===2?n.spanT<0?qo:St(qo,Kp(n.spanT,0,0).RootY,Qp(n)):0,Eu=n=>{let t=n.aimTwist*Ft(0,1,n.aimBlend);return[wt(-Mi(t),0,Si(t)),wt(Si(t),0,Mi(t))]};function bu(n,t,e,i){if(i>=1)return e;let s=ts(n,t).lerp(ts(n,e),i),r=t.qf.clone().normalize().slerp(e.qf,i),a=St(t.f??1,e.f??1,i);return{sh:t.sh.clone().lerp(e.sh,i),el:s.addScaledVector(Js(n).applyQuaternion(r),-a),qa:t.qa.clone().normalize().slerp(e.qa,i),qf:r,f:a}}function Zs(n,t,e,i,s){let r=t?Yn:Fn,a=Js(t),o=a.length();a.divideScalar(o);let c=Kt[r].clone().sub(Kt[fn]).applyMatrix4(n.g[fn]);s&&c.add(s);let l=e.clone().sub(c),h=ji(l.length(),.01),f=l.divideScalar(h),u=h/.985,d=we(u/(2*o),1,Yo),m=o*d,v=ji(m,u-m),p=ji(h,v-m+.01),g=Xp(we((v*v+p*p-m*m)/(2*v*p),-1,1)),_=i.clone().addScaledVector(f,-i.dot(f));_.lengthSq()>1e-8?_.normalize():_.copy(Su);let w=f.clone().multiplyScalar(Si(g)).addScaledVector(_,Mi(g)),M=f.clone().multiplyScalar(p).addScaledVector(w,-v).normalize(),A=vi(a,w.clone().normalize()),S=A.clone().multiply(vi(a,M.applyQuaternion(A.clone().invert()).normalize()));return{sh:c,el:c.clone().addScaledVector(w,v),qa:A,qf:S,f:d}}function Jp(n,t){if(n.aimBlend<=.001||![1,2,4].includes(n.aimOn))return;n.torso();let e=Ft(0,1,n.aimBlend),[i,s]=n.aimOn===1?hM(n,t):n.aimOn===2?fM(n,t):uM(n);n.aimOn===2?[i,s]=mM(n,i,s):n.spanW=0,[i,s].forEach((r,a)=>n.setArm(a,bu(a,n.armAt[a],r,e)))}var cM=n=>n.cheekPts??=n.headPts().map(t=>[t[0]-Kt[Rn].x,t[1]-Kt[Rn].y,t[2]-Kt[Rn].z]).filter(([t,e,i])=>t>.03&&e>-.25&&e<.45&&!(t>.08&&e<.02&&i>.19));function hM(n,t){let[e,i]=Eu(n),s=(_,w,M)=>i.clone().multiplyScalar(_).addScaledVector(an,w).addScaledVector(e,M),[r,a]=n.bowSpan,o=n.bowRest,c=.41,l=-.04+a-.185*(1-n.push),h=dc-.045*(1-n.push),f=.18,u=wt();for(let _ of cM(n)){u.set(..._).applyMatrix4(n.g[Rn]);let w=u.dot(i),M=u.y-dc-o[1],A=u.dot(e),S=(A+.04)/(l+.04);w<f-.06||Ys(M)>c||(Ys(M)<.035&&A>-.1&&S<1&&(f=ji(f,w+.012+o[0]*ji(0,S))),Ys(A-St(-.04,l-.28,Ys(M)/c))<.04&&(f=ji(f,w+.012)))}let d=(_,w,M)=>n.outward(s(_,w,M),.012).lengthSq()>0,m=_=>{let M=dc+o[1];for(let A=0;A<=6;A++){let S=A/6;if(d(_,M-.41*S,St(-.04,l-.28,S)))return!0}for(let A=0;A<=3;A++)if(d(_-o[0]*A/3,M,St(-.04-.04,l,A/3)))return!0;return!1};for(;f<.5&&m(f);)f+=.01;n.bowOut=n.bowOut<=0?f:Ve(n.bowOut,f,t*.3);let v=n.bowOut,p=n.aimDraw>0&&n.aimKind===1?1:n.loose<.18?2:0;p!==n.strPhase&&(n.strFrom=n.strPhase<0?wt(v,h,l-r):n.strHand.clone(),n.strPhase=p);let g=n.strFrom.clone();return n.strHand=p===1?g.lerp(wt(v,h,l-St(r,a,n.pull)),Ft(0,1,n.aimDraw/Mu)):p===2?g.lerp(wt(v+.035,dc+.015,-.13),Ft(0,1,n.loose/.05)):g.lerp(wt(v,h,l-r),Ft(0,1,(n.loose-.18)/.25)),[Zs(n,0,s(v,h,l),s(.6,-1,0),s(.01,0,.015)),Zs(n,1,s(n.strHand.x,n.strHand.y,n.strHand.z),s(1.1,.35,-1),i.clone().multiplyScalar(.02))]}function uM(n){let[t,e]=Eu(n),i=oM.clone().applyMatrix4(n.g[Rn]),s=t.clone().multiplyScalar(.02);return[Zs(n,0,i.clone().addScaledVector(t,aM),e.clone().multiplyScalar(-.8).add(Su),s),Zs(n,1,i.clone().addScaledVector(t,qp),e.clone().multiplyScalar(.8).add(Su),s)]}function fM(n,t){let[e]=Eu(n),i=n.gq[fn],s=(c,l)=>{let h=Js(c),f=Kt[c?Yn:Fn].clone().sub(Kt[fn]).applyMatrix4(n.g[fn]),u=i.clone().multiply(Sn(l[0],l[1],l[2])),d=h.clone().applyQuaternion(u).add(f);return{sh:f,el:d,hand:h.applyQuaternion(u.multiply(Sn(l[3]))).add(d)}},r=.1;if(n.gunSpan){let c=s(1,Gp).hand,l=n.gunSpan[0],h=f=>{for(let u=0;u<6;u++){let d=c.clone().addScaledVector(e,f+l*(u<3?1:.75));if(d.y+=.055-u%3*.05,d.dot(e)<.02&&n.outward(d,-.04).lengthSq()===0)return!0}return!1};for(;r<.22&&h(r);)r+=.01}n.gunFwd=n.gunFwd<=0?r:Ve(n.gunFwd,r,t*.3);let a=wt();n.eye&&a.copy(n.eye).multiplyScalar(.1*Ft(-.45,0,n.eye.dot(e)));let o=(c,l)=>{let{sh:h,el:f,hand:u}=s(c,l),d=f.clone().addScaledVector(h.clone().add(u),-.5);return d.y-=.02,Zs(n,c,u.addScaledVector(e,n.gunFwd).add(a),d,c?e.clone().multiplyScalar(.045).sub(wt(h.x,0,h.z).multiplyScalar(.2)):e.clone().multiplyScalar(.03))};return[o(0,lM),o(1,Gp)]}var Hp=.4615,$p=.24,Xs={Bow:[.18,.575,.33],Pitch:0,Spin:0,Lean:0,Chest:0,Neck:0,Head:0,HeadY:0,Drop:0,HipF:0,RootY:qo,FootL:[-.068,.045,.086],FootR:[.068,.045,-.086],YawL:qo,YawR:qo,PitchR:0,HandL:[-.03,-.04,.17],HandR:[0,-.04,-.07],Free:[.27,.36,.05],FreeW:0,PoleL:[-.6,-1,.3],PoleR:[.5,-1,-.4],Sh:.03},dM=(n,t,e)=>{let i={};for(let s in n)i[s]=Array.isArray(n[s])?n[s].map((r,a)=>St(r,t[s][a],e)):St(n[s],t[s],e);return i},pM=(n,t)=>{let i=St(.2844,.2517,n),s=St(.1796,.1241,n)-.0085;return St(.1711,-.004+(s- -.004)*ji(0,(t-.017)/(i-.017)),n)};function pc(n,t,e,i){let s=n*n*(3-2*n),r=$p+i*.5,a=(t+6*e*n)*dn,o=pM(n,.056);return{...Xs,Bow:[.07,Hp*Si(a),r+Hp*Mi(a)],Pitch:90+a/dn,Spin:180,RootY:0,HeadY:-.18,Lean:St(.46,.08,s),Chest:St(.12,0,s),Neck:St(-.1,.1,s),Head:St(.05,.2,s),Drop:St(.082+.018*e,.075*e,s),HipF:St(-.02-.012*e,-.03*e,s)-i*.5,FootR:[.07,.066,r-.085],YawR:0,FootL:[-.125,.045,-.015],YawL:-.25,HandL:[.056,.027,o],HandR:[-.056,.027,o],PoleL:[-1,.1,-.6],PoleR:[1,.1,-.6],Sh:.02}}var Xo=[0,.42,.56,.7,.92,1.02,1.62,1.72,1.92,2.08,2.22,2.44,Tu];function Kp(n,t,e,i){let s={...Xs,HeadY:-.9},r=pc(0,21,t,e),a=pc(1,15,t,e),o={...pc(0,14,t,e),Lean:.1,Chest:0,Drop:0,Neck:.15,Head:.25,HipF:-e*.5,HandL:[.045,-.005,-.1],HandR:[-.045,-.005,-.1],FootR:[.1,.045,0]},c={...o,FootR:[.07,.115,.12],PitchR:-.15,Lean:.14},l={...o,FootR:r.FootR,Lean:.18,Drop:.02},h={...Xs,Bow:[.15,.5,.45+e*.6],Pitch:50,Spin:90,RootY:.45,HeadY:-.2,Lean:.08,FootR:[.1,.045,.03],FootL:[-.12,.045,-.01],YawR:.3,YawL:0,HandL:[-.02,-.035,.1],HandR:[0,-.035,-.09]},f={...Xs,HeadY:-.8},u={...f,Free:[.315,.37,-.07],FreeW:1,PoleR:[1,-.3,-.6]},d={...f,HeadY:-.95,Free:[Xs.Bow[0]+.005,Xs.Bow[1]+.045,Xs.Bow[2]+.12],FreeW:1,PoleR:[1,-.2,-.6]},m=[s,o,c,l,r,r,a,a,h,f,u,d,s],v=0;for(;v<Xo.length-2&&n>Xo[v+1];)v++;let p=we((n-Xo[v])/(Xo[v+1]-Xo[v]),0,1),g=p*p*(3-2*p);return i&&(i.spanPull=v<5?0:v===5?g:1,i.spanHooked=n>=1.6,i.spanBolt=n<2.22?0:n<2.44?1:2),v===5?pc(g,21-6*g,t,e):dM(m[v],m[v+1],g)}var Qp=n=>n.spanT<0?0:Ft(0,1,Wp(n.spanT,Tu-n.spanT)/.15);function mM(n,t,e){let i=n.spanW=Qp(n);if(i<=0)return[t,e];let s=n.outer,r=we((s.R(.4,0)-.29)/.05,0,1.2),a=0;for(let M=.16;M<.31;M+=.03)for(let A=-.8;A<=.81;A+=.2){let S=s.R(M,A);Ys(S*Mi(A)-.07)<.3&&(a=ji(a,S*Si(A)+.03-$p-M*.25))}let o=Kp(n.spanT,r,a,n),c=Sn(0,-n.aimTwist*Ft(0,1,n.aimBlend)),l=M=>wt(...M).applyQuaternion(c),h=o.Pitch*dn,f=wt(0,-Mi(h),Si(h)),u=wt(0,Si(h),Mi(h)),d=ve().makeRotationFromQuaternion(c).multiply(Zn(u.clone().cross(f),u,f)).multiply(ve().makeRotationZ(o.Spin*dn)).setPosition(l(o.Bow)),m=o.RootY,v=(M,A)=>n.q[M].slerp(A,i);n.hip.lerp(wt(0,-o.Drop,o.HipF).add(Kt[ii]),i),v(ii,Un()),v(Hs,Sn(o.Lean)),v(fn,Sn(o.Chest)),v(Ws,Sn(o.Neck,o.HeadY*.4)),v(Rn,Sn(o.Head,o.HeadY*.6)),n.fk();let p=(M,A,S,x)=>{let b=Kt[M+1].clone().sub(Kt[M]),P=Kt[M+2].clone().sub(Kt[M+1]),R=b.length(),D=P.length(),N=Kt[M].clone().sub(Kt[ii]).applyMatrix4(n.g[ii]),L=A.sub(N),I=ji(L.length(),.01),F=we(I,Ys(R-D)+.01,(R+D)*.999),B=L.divideScalar(I),z=Xp(we((R*R+F*F-D*D)/(2*R*F),-1,1)),K=wt(Mi(S),.15,Si(S)),G=K.addScaledVector(B,-K.dot(B)).normalize(),$=B.clone().multiplyScalar(Si(z)).addScaledVector(G,Mi(z)),st=B.multiplyScalar(F).addScaledVector($,-R).normalize(),ut=vi(b.normalize(),$.normalize()),Pt=vi(P.normalize(),st);v(M,ut),v(M+1,ut.clone().invert().multiply(Pt).normalize()),v(M+2,Pt.clone().invert().multiply(Sn(x,S)).normalize())};p(Br,l(o.FootL),o.YawL-m,0),p(zr,l(o.FootR),o.YawR-m,o.PitchR),n.fk();let g=wt(...o.HandL).applyMatrix4(d),_=wt(...o.HandR).applyMatrix4(d).lerp(l(o.Free),o.FreeW),w=l([0,0,o.Sh]);return n.spanBow=n.root.clone().multiply(d),[bu(0,t,Zs(n,0,g,l(o.PoleL),w),i),bu(1,e,Zs(n,1,_,l(o.PoleR),w),i)]}var qs=(n,t)=>n.m[t]??=Qi(n.marks[t]),yi=.68,wu=(n,t)=>{let e=an.clone().cross(t).normalize();return e.addScaledVector(n,-e.dot(n)).normalize(),Zn(e,n.clone().cross(e),n)},Au=(n,t,e)=>n.place==="bow"?an.clone().multiplyScalar(.9).addScaledVector(t,.3).normalize():n.place==="pistol"?t.clone().multiplyScalar(.5).addScaledVector(an,-.85).normalize():e.clone(),jp=n=>{let t=Ge(qs(n,n.place==="blow"?"mouth":"grip"));return n.place==="blow"&&(t.z+=qp),t};function tm(n,t,e,i,s){let r=Au(n,t,s),a=jp(n);if(n.place==="bow"){let c=t.clone().addScaledVector(r,-t.dot(r)).normalize();return Zn(c,r.clone().cross(c),r,e.clone().addScaledVector(c,-a.x*yi),yi)}let o=wu(r,n.place==="xbow"?t.clone().cross(an).normalize():t);return o.setPosition(i.clone().sub(a.applyMatrix4(o)))}function em(n,t,e,i,s){let r=i.clone().cross(an).normalize(),a=()=>Ft(0,1,n.aimBlend);if(n.live=null,t.place==="bow"){let d=qs(t,"nock"),m=qs(t,"nock_drawn"),v=Ge(qs(t,"grip")).x,p=Ge(d),g=Ge(m);n.aimKind=e.aiming?1:0,n.aimDraw=e.draw,n.bowSpan=[(v-p.x)*yi,(v-g.x)*yi],n.bowRest=[-Ge(qs(t,"rest")).y*yi,p.z*yi];let _=a(),w=Au(t,i).lerp(an,_).normalize(),M=i.clone().addScaledVector(w,-i.dot(w)).normalize();n.held.copy(Zn(M,w.clone().cross(M),w,n.wrist(0).addScaledVector(M,-v*yi),yi)),e.aiming&&n.nocked&&(n.live={shape:{Bow:n.pull,BowString:n.pull},at:{ArrowOne0:yu(d,m,n.pull).multiply(ve().makeScale(1/yi,1/yi,1/yi)).multiply(qs(t,"arrow").clone().invert())}});return}if(t.place==="sling"){n.aimKind=e.aiming?3:0,n.aimDraw=e.draw,e.aiming&&(n.aimSpin+=s*(8+10*e.draw));let d=an.clone().multiplyScalar(Si(1)).addScaledVector(r,Mi(1)).normalize(),m=d.cross(i).normalize(),v=e.aiming?i.clone().multiplyScalar(Si(n.aimSpin)).addScaledVector(m,Mi(n.aimSpin)).normalize():wt(0,-1,0),p=Ys(v.y)>.9?r:an.clone().cross(v).normalize();n.held.copy(Zn(p,v.clone().cross(p),v,n.wrist(1),1.4));return}let o=t.place==="blow",c=e.load??-1,l=jp(t);n.aimKind=e.aiming||c>=0&&!o?o?4:2:0,n.aimDraw=1,n.spanT=t.place==="xbow"&&c>=0?c*Tu:-1,t.place!=="pistol"&&(n.gunSpan=[t.bb[2]-l.z,t.bb[5]-l.z]);let h=a(),f=wu(i,i);h<1&&(f=ve().makeRotationFromQuaternion(_i(wu(Au(t,i,n.haft()),t.place==="xbow"?r:i)).slerp(_i(f),h)));let u=f.clone().setPosition(n.wrist(1).sub(l.applyMatrix4(f)));n.spanT>=0&&n.spanW>0&&(u=yu(u,n.spanBow,n.spanW)),n.held.copy(u),gM(n,t,e)}function gM(n,t,e){let i=e.pull||0,s=e.load??-1;if(s<0&&i<=0){n.live=t.place==="xbow"&&e.loaded?{shape:{XbowProd:1,XbowString:1},show:{Bolt_haft:1,Bolt_head:1}}:t.place==="pistol"&&e.loaded?{turn:{Pistol_cock:-52}}:null;return}if(t.place==="xbow"){let r=s>=0,a=r?n.spanPull:e.loaded?1:0,o=r?n.spanBolt:e.loaded?2:0,c={Bolt_haft:o>0,Bolt_head:o>0},l=n.live={shape:{XbowProd:a,XbowString:a},turn:{XbowNut:(r?n.spanHooked:e.loaded)?0:75,XbowTrigger:13*i},show:c};if(o===1){let h=ve().setPosition(n.wrist(1).applyMatrix4(n.held.clone().invert()));l.at={Bolt_haft:h,Bolt_head:h}}return}if(t.place==="gun"){let r=-40*Ft(.25,1,i),a=s>=0?Ft(.02,.08,s)*(1-Ft(.88,.95,s)):Ft(0,.35,i),o=Ge(t.rest.Matchlock_cock),c=Ge(qs(t,"cordtop")),l=c.clone().sub(o);n.live={turn:{Matchlock_trigger:8*Ft(0,.6,i),Matchlock_cock:r,Matchlock_match:r},spin:{Matchlock_pancover:80*a},slide:{Matchlock_cord:o.add(l.clone().applyMatrix4(si(r*dn))).sub(c)}};return}t.place==="pistol"&&(n.live={turn:{Pistol_trigger:18*Ft(0,.6,i),Pistol_wheels:s>=0?270*Ft(.15,.8,s):270*(1-Ft(.4,1,i)),Pistol_cock:-52*(s>=0?Ft(.88,.98,s):e.loaded?1:Ft(0,1,i))},slide:{Pistol_pancover:wt(0,0,.018*(s>=0?1-Ft(.82,.88,s):Ft(.4,1,i)))}})}function Ru(n,t,e){let i=n;if(!i)return e;if(i.at?.[t])return i.at[t];let s=e.clone();return i.turn?.[t]&&s.multiply(si(i.turn[t]*dn)),i.spin?.[t]&&s.multiply(Wo(i.spin[t]*dn)),i.slide?.[t]&&s.setPosition(Ge(s).add(i.slide[t])),s}function mc(n,t){if(!n.load){let i=t%(1.75+n.draw);return{draw:i<.6?0:i<.95+n.draw?Wp(1,(i-.6)/n.draw):0,aiming:!0}}let e=t%(1+n.reload);return e<.6?{draw:1,aiming:!0,loaded:!0,pull:we((e-.48)/.12,0,1)}:e<1?{draw:1,aiming:!0,pull:we(1-(e-.6)/.25,0,1)}:{draw:1,aiming:!0,load:(e-1)/n.reload}}var Cu=n=>n.load?1+n.reload:1.75+n.draw;var{sin:Gr,cos:Hr,max:Pn,min:ns,abs:Jo,sqrt:dA,floor:Ko,ceil:pA,atan2:xM}=Math,Jn=Math.fround,is=0;var es=.4,Nu=n=>n===is?.4:.8,$o=.025,xc=.006,vM=.37,_M=.06,vc=.05,yM=.9,Pu=.55,MM=.06,SM=.28,bM=40,nm=.1,wM=n=>n.sh??=(()=>{let t=n.hang,e=Qi(t.turn),i=t.lo.length,s=t.scale;return{...t,n:i,turn:e,m:e.clone().multiply(ve().makeScale(s,s,s)),U:r=>t.u0+(r+.5)*$o,top:t.u0,end:t.u0+i*$o,toU:r=>ln(e,2).z*r*s,toZ:r=>r/(ln(e,2).z*s)}})(),AM=n=>n.place==="xbow"||n.place==="gun"||n.place==="blow",_c=class{constructor(t){this.it=t,this.slot=t.hang.slot,this.sh=wM(t);let e=t.hang.gripZ;this.span=[t.bb[2]-e,t.bb[5]-e],this.long=AM(t);let i=St(.8,.5,Ft(.3,.6,this.sh.end-this.sh.toU(this.sh.cross)));this.n=wt(-Hr(i),0,Gr(i)),this.at=ve(),this.turn=ve(),this.droop=0,this.placed=!1}};function im(n,t,e,i,s){let r=[];for(let a=Jn(t);a<=e;a=Jn(a+Jn(.0125)))for(let o=Jn(i);o<=s;o=Jn(o+Jn(.055))){let c=n.full.R(a,o);r.push([Gr(o)*c,a,Hr(o)*c])}return r}function TM(n,t){let e=t.it.id+(n.shieldInHand?"\u4E3E":""),i=n.fits.get(e);if(i){t.off=i.off,t.back=i.back;return}if(t.slot===is){let s=[...im(n,.1,.74,-Cn-.3,.5),...n.legPts()];t.off=[0,1,2,3].map(r=>EM(t,s,r*20*dn))}else{let s=im(n,.1,.74,Cn-1.8,Cn+1.8),r=new Float32Array(40);for(let a of n.headPts()){let o=Math.trunc((a[1]-.6)/.025);o>=0&&o<40&&a[2]<.12&&(r[o]=Pn(r[o],Math.hypot(a[0],a[2])))}r.forEach((a,o)=>{if(a>0)for(let c=Jn(Cn-1.5);c<=Cn+1.5;c=Jn(c+Jn(.08)))s.push([Gr(c)*(a+.01),.6125+o*.025,Hr(c)*(a+.01)])});for(let a of n.backPts())s.push(a);t.back=RM(t,s,t.sh.lean*dn)}n.fits.set(e,{off:t.off,back:t.back})}var om=(n,t,e)=>{let i=n.clone().cross(t).normalize(),s=i.clone().multiplyScalar(Hr(e)).addScaledVector(n.clone().cross(i),Gr(e));return Zn(n.clone().cross(s),n,s)},am=n=>wt(0,vM,0).addScaledVector(n.n.clone().cross(an).normalize(),-_M);function EM(n,t,e){let i=n.sh,s=om(n.n,an,e).elements,r=am(n),a=i.toU(i.cross),o=0;for(let c of t){let l=c[0]-r.x,h=c[1]-r.y,f=c[2]-r.z,u=Ko((l*s[8]+h*s[9]+f*s[10]+a-i.u0)/$o);if(u<0||u>=i.n)continue;let d=l*s[0]+h*s[1]+f*s[2];d<i.lo[u]-.01||d>i.hi[u]+.01||(o=Pn(o,l*s[4]+h*s[5]+f*s[6]+i.in[u]))}return o+xc}function RM(n,t,e){let i=n.sh,s=Gr(e),r=Hr(e),a=i.top+(Pn(yM,(i.lean>=bM?MM:SM)+(i.end-i.top)*r)-Pu)/r,o=new Float32Array(i.n).fill(-9),c=wt(-r,s,0),l=wt(0,0,-1),h=wt(-s,-r,0);for(let p of t){let g=p[0]-nm,_=p[1]-Pu,w=p[2],M=Ko((g*h.x+_*h.y+a-i.u0)/$o);if(M<0||M>=i.n)continue;let A=g*c.x+_*c.y;A<i.lo[M]-.01||A>i.hi[M]+.01||(o[M]=Pn(o[M],-w+i.in[M]))}let f=9,u=0;for(let p=Jn(-.4);p<=Jn(.4);p=Jn(p+Jn(.02))){let g=-9;for(let _=0;_<i.n;_++)o[_]>-8&&(g=Pn(g,o[_]-p*(i.U(_)-a)));g+Jo(p)*.03<f&&(f=g+Jo(p)*.03,u=p)}f-=Jo(u)*.03;let d=h.clone().addScaledVector(l,u).normalize(),m=l.clone().addScaledVector(h,-u).normalize(),v=wt(nm,Pu,0).addScaledVector(l,f+xc*2).sub(Kt[fn]).addScaledVector(d,-a);return Zn(c,m,d,v).multiply(i.m)}function lm(n,t){if(!(!n.hung[0]&&!n.hung[1])){OM(n);for(let e of n.hung)e&&(!e.off&&!e.back&&TM(n,e),e.slot===is?CM(n,e,t):PM(n,e))}}var sm=(n,t)=>{let e=we(t/dn/20,0,2.999),i=Ko(e);return St(n.off[i],n.off[i+1],e-i)};function CM(n,t,e){let i=t.sh,s=i.toU(i.cross),r=n.g[ii],a=t.n.clone().applyQuaternion(n.gq[ii]),o=i.lean*dn,c=am(t).sub(Kt[ii]).applyMatrix4(r),l=c.y+a.y*sm(t,o),h=d=>{let m=Gr(d),v=Hr(d),p=9;for(let g=0;g<i.n;g++)p=ns(p,l-(i.U(g)-s)*m-Pn(i.hi[g]*v,i.lo[g]*v));return p},f=-.45,u=o;if(h(u)>=vc)f=u;else for(let d=0;d<9;d++){let m=(f+u)*.5;h(m)>=vc?f=m:u=m}t.droop=t.placed?ns(Ve(t.droop,o,e*3),f):f,t.placed=!0,t.turn=om(a,an,t.droop).setPosition(c.addScaledVector(a,sm(t,t.droop))),t.at=t.turn.clone().multiply(ve().makeTranslation(0,0,-s)).multiply(i.m)}function PM(n,t){t.at=n.g[fn].clone().multiply(t.back),t.turn=t.at.clone().multiply(t.sh.m.clone().invert());let e=ln(t.turn,2).normalize(),i=-e.y;if(i>.3){let s=wt(0,0,t.sh.end).applyMatrix4(t.turn).y;if(s<vc){let r=e.multiplyScalar(-(vc-s)/i);for(let a of[t.at,t.turn])a.setPosition(Ge(a).add(r))}}}function Du(n,t,e){let i=n.hung[is];if(!i||n.hangW<=0)return wt();let s=i.sh,r=t.clone().applyMatrix4(i.turn.clone().invert());r.z+=s.toU(s.cross);let a=9,o=0;for(let h=0;h<s.n;h++){let f=s.lo[h]+Jo(s.U(h)-r.z);f<a&&(a=f,o=r.y>0?s.out[h]:s.in[h])}let c=r.x-a+e,l=n.hangW*(1-Ft(o+e*.4,o+e,Jo(r.y)));return c<=0||l<=0?wt():ln(i.turn,0).multiplyScalar(-c*l)}var kr=(n,t=.15,e=.85,i=0,s=1)=>({via:n.map(([r,a])=>[wt(...r),wt(...a)]),a:t,b:e,lift:i,pass:s}),IM={sword:kr([[[.06,.56,.4],[-.9,-.25,-.15]],[[.24,.58,.34],[-.55,0,.85]]]),pistol:kr([[[-.02,.6,.4],[-.35,-.8,.2]],[[.2,.58,.38],[-.2,-.5,.85]]]),axe:kr([[[.02,.7,.42],[.25,.95,-.2]],[[.24,.56,.36],[.35,.6,.7]]],.3,.75,1.1),blade:kr([[[.4,.9,-.1],[-.25,-.72,-.65]],[[.42,.84,.12],[.05,.05,-1]]]),bow:kr([[[.42,.84,-.14],[-.25,.95,0]],[[.42,.74,.14],[.2,.95,-.1]],[[.08,.6,.3],[.83,.5,.2]]],.2,.9,0,.6),pole:kr([[[.42,.86,-.16],[-.2,.97,0]],[[.48,.74,.03],[-.05,.98,-.15]]],.25,.8)},LM=n=>IM[n.slot===is?n.sh.up?"axe":n.sh.side?"pistol":"sword":n.sh.up?n.it.place==="bow"?"bow":"pole":"blade"],NM=.8;function DM(n){let t=n.sh,e=t.gripZ;if(n.slot===is)t.up&&(e=t.cross+.09);else{let i=t.toZ(t.top+.06),s=t.toZ(t.end-.1),r=ln(n.at,2).y;e=we((NM-Ge(n.at).y)/(r<0?ns(r,-.2):Pn(r,.2)),ns(i,s),Pn(i,s)),t.cross!==0&&(e=ns(e,t.cross))}return cm(n,e)}var cm=(n,t)=>{let e=n.sh;return wt(n.it.place==="bow"?-e.lo[we(Ko((e.toU(t)-e.u0)/$o),0,e.n-1)]/e.scale:0,0,t)},UM=n=>wt(n.place==="bow"?n.marks.grip[9]:0,0,n.hang.gripZ),Lu=(n,t)=>ts(t,n.armAt[t]);function Uu(n){let t=ve().makeRotationFromQuaternion(n.armAt[1].qf).multiply(si(-75*dn+n.wrist0)).multiply(n.poleTurn());return t.setPosition(Lu(n,1).addScaledVector(ln(t,1),n.slide))}function FM(n,t){let e=Uu(n),i=ln(e,1),s=t.it;return s.place?tm(s,Ho,Lu(n,0),Lu(n,1),i):Zn(ln(e,0),ln(e,2).negate(),i,Ge(e).addScaledVector(i,-s.hang.gripZ)).multiply(uc(s.roll))}function OM(n){let t=n.drawSlot>=0&&n.hung[n.drawSlot];if(!t)return;let e=n.drawU,i=e<es?Ft(0,1,e/es):1-Ft(0,1,(e-es)/(1-es)*1.2);if(i<=.001)return;let s=t.slot===is,r=s?.3*i:0,a=(s?-.9:.12)*i-r,o=s?.1*i:0,c=s?.12*i:0,l=(h,f,u,d)=>n.q[h].premultiply(Sn(f,u,d));s&&(l(ii,0,r,0),l(Br,0,-r,0),l(zr,0,-r,0)),l(Hs,o*.4,a*.4,c*.5),l(fn,o*.6,a*.6,c*.5),l(Ws,-o*.5,-(a+r)*.5,-c*.5),l(Rn,-o*.5,-(a+r)*.35,-c*.5),n.fk()}var Zo=(n,t)=>Kt[t?Yn:Fn].clone().sub(Kt[fn]).applyMatrix4(n.g[fn]),hm=.06;function gc(n,t,e,i,s,r){if(r<=0)return e;let a=Js(t),o=a.length();i=i.clone(),i.add(n.outward(i,.03).multiplyScalar(r));let c=Zo(n,t),l=i.clone().sub(c),h=l.length();h>o*2&&c.addScaledVector(l,ns(h-o*2,hm)/h),c=e.sh.clone().lerp(c,r);let f=c.clone().add(i);f.y=0;let[u]=n.elbowBy(c,i,s.clone().addScaledVector(f.normalize(),2),t?1:-1,n.sleeve[t],o,o),d=fc(e.el.clone().sub(ts(t,e)),u.sub(i),Ft(0,.4,r)).add(i),m=(g,_)=>(g=g.clone().normalize(),vi(a.clone().applyQuaternion(g).normalize(),_.clone().normalize()).multiply(g).normalize()),v=m(e.qa,d.clone().sub(c)).multiply(m(e.qa,e.el.clone().sub(e.sh)).invert()).multiply(e.qf),p=i.clone().sub(d);return{sh:c,el:d,qa:e.qa,qf:m(v,p),f:Pn(p.length(),.02)/o}}function BM(n,t,e){let i=(h,f)=>(Ko(xM(h,f)/cc*24)%24+24)%24,s=n.headTab??=(()=>{let h=new Float32Array(864);for(let f of n.headPts()){let u=Math.trunc((f[1]-.6)/.025);if(u>=0&&u<36){let d=u*24+i(f[0],f[2]);h[d]=Pn(h[d],Math.hypot(f[0],f[2]))}}return h})(),r=n.g[Rn],a=t.clone().applyMatrix4(r.clone().invert()).add(Kt[Rn]),o=Math.trunc((a.y-.6)/.025);if(o<0||o>=36)return wt();let c=s[o*24+i(a.x,a.z)],l=Math.hypot(a.x,a.z);return c<=0||l>=c+e?wt():wt(a.x,0,a.z).multiplyScalar((c+e-l)/Pn(l,.01)).applyQuaternion(n.gq[Rn])}function zM(n,t,e,i,s){if(s<=0)return e;let r=t.sh,a=r.m.clone().invert(),o=e.clone();for(let c=0;c<10;c++){let l=o.clone().multiply(a),h=.001,f=null,u=null;for(let w=0;w<r.n;w+=w+2<r.n?2:1)for(let M=0;M<6;M++){let A=wt(M<2?r.lo[w]:M<4?r.hi[w]:(r.lo[w]+r.hi[w])*.5,M%2?r.out[w]:-r.in[w],r.U(w)).applyMatrix4(l),S=A.y>.7?BM(n,A,xc):n.outward(A,xc,n.full),x=S.length();x>h&&(h=x,f=S,u=A)}if(!f)break;let d=i.clone().applyMatrix4(o),m=u.clone().sub(d),v=m.lengthSq()>.0025,p=v?f.multiplyScalar(.5):f,g=m.clone().cross(p).divideScalar(Pn(m.lengthSq(),.0025)),_=g.length();if(_>1e-5&&v){let w=Un().setFromAxisAngle(g.divideScalar(_),ns(_,.5)),M=Ge(o).sub(d).applyQuaternion(w).add(d);o=ve().makeRotationFromQuaternion(w).multiply(o.setPosition(0,0,0)).setPosition(M)}o.setPosition(Ge(o).add(p))}return s>=1?o:ve().compose(Ge(e).lerp(Ge(o),s),_i(e).slerp(_i(o),s),wt(r.scale,r.scale,r.scale))}function um(n,t){let e=n.drawSlot>=0?n.hung[n.drawSlot]:null,i=n.drawU;if(n.drawn&&n.drawn!==e&&(n.drawn=null),n.hangW=Ve(n.hangW,e&&e.slot===is&&i>es*.8?0:1,t*7),!e){n.armShown=n.armAt[1];return}n.drawn||(n.drawn=e,n.moveFrom=n.armShown??n.armAt[1]),n.torso();let s=e.slot===is,r=e.it.place==="bow",a=DM(e),o=e.at,c=Zo(n,1),l=(...Q)=>vt=>{let Xt=Q.map(Lt=>Lt.clone());for(;Xt.length>1;)Xt=Xt.slice(1).map((Lt,Qt)=>Xt[Qt].clone().lerp(Lt,vt));return Xt[0]},h=Q=>s?wt(.7,-.5,.35):wt(.8,St(.4,-.6,Q),.45),f=Q=>{Q>.001&&n.setArm(0,gc(n,0,n.armAt[0],ts(0,n.armAt[0]).lerp(Zo(n,0).add(wt(-.16,-.15,-.13)),Q),wt(-.3,-.4,-1),Q))};if(i<=es){let Q=Ft(0,1,i/es),vt=n.stowing?n.armAt[1]:n.moveFrom;n.setArm(1,gc(n,1,vt,l(ts(1,vt),s?wt(.2,.5,.46):c.add(wt(.3,.12,.06)),a.clone().applyMatrix4(o))(Q),h(0),Q)),s&&f(Ft(.5,1,Q));return}let u=LM(e),d=we((i-es)/(1-es),0,1),m=Ft(0,1,d/u.pass),v=u.pass<1?Ft(0,1,(d-u.pass)/(1-u.pass)):0,p=FM(n,e),g=UM(e.it),_=e.sh.scale,w=r?cm(e,g.z+.12/_):g,M=_i(o),A=_i(p),S=a.clone().applyMatrix4(o),x=(Q,vt)=>vi(Ho.clone().applyQuaternion(Q).normalize(),vt.clone().normalize()).multiply(Q).normalize(),b=Q=>{let vt=wt(Q?.3:-.3,.5,.3);return vt.add(n.outward(vt,.1))},P=Q=>Js(Q).length()*2.2+hm,R=(Q,vt,Xt)=>{let Lt=Q.clone().sub(vt);return Lt.length()>Xt?Lt.setLength(Xt).add(vt):Q.clone()},D=(Q,vt)=>R(vt,Zo(n,Q),P(Q)),N=(Q,vt,Xt,Lt,Qt)=>{let ue=Zo(n,Q),te=P(Q);return R(vt,ue,St(St(Pn(te,Xt.distanceTo(ue)),te,Ft(0,.3,Qt)),Pn(te,Lt.distanceTo(ue)),Ft(.7,1,Qt)))},L=[S],I=[M.clone()],F=null;if(u.lift>0&&(L.push(S.clone().addScaledVector(ln(e.turn,2).normalize(),-u.lift*(e.sh.end-e.sh.toU(a.z)))),I.push(M.clone())),u.via.forEach(([Q,vt],Xt)=>{L.push(Q.clone().add(n.outward(Q,.1))),I.push(x(r||Xt<u.via.length-1?M:A,vt))}),r){let Q=I.at(-1),vt=g.clone().sub(w).multiplyScalar(_).applyQuaternion(Q);F=D(0,D(1,L.at(-1)).add(vt)),L[L.length-1]=F.clone().sub(vt),v>0&&(L=[F.clone(),b(0),g.clone().applyMatrix4(p)],I=[Q,Q.clone().slerp(A,.5),A.clone()])}else L.push(g.clone().applyMatrix4(p)),I.push(A.clone());let B=L[0],z=L.at(-1),K=v>0?v:m;for(let Q=L.length-1;Q>0;Q--)for(let vt=0;vt<Q;vt++)L[vt]=L[vt].clone().lerp(L[vt+1],K),I[vt]=I[vt].clone().slerp(I[vt+1],K).normalize();let G=a.clone().lerp(w,Ft(u.a,u.b,m)),$=v>0?g:G,st=ve().compose(wt(),I[0],wt(_,_,_)),ut=zM(n,e,st.clone().setPosition(N(v>0?0:1,L[0],B,z,K).sub($.clone().applyMatrix4(st))),$,Ft(0,.15,m)*(1-Ft(.92,1,r?v:m)));e.at=ut;let Pt=r?Ft(0,.85,v):Ft(.7,1,m),Z=ts(1,n.armAt[1]),rt=ts(0,n.armAt[0]),pt=G.applyMatrix4(ut),It=g.clone().applyMatrix4(ut);if(n.setArm(1,gc(n,1,n.armAt[1],(r?l(pt,b(1),Z):l(pt,Z))(Pt),h(m),1-Pt)),r){let Q=Ft(.3,1,m),vt=Ft(.8,1,v),Xt=v>0?It.lerp(rt,vt):l(rt,b(0),F.clone().lerp(It,Ft(.6,1,m)))(Q);n.setArm(0,gc(n,0,n.armAt[0],Xt,wt(-.6,-.8,-.2),Q*(1-vt)))}s&&f(1-Ft(.55,1,m))}var kM=9.8,VM=2.2,rm=.065,Iu=5,GM=45,Vr=class{constructor(t){if(this.lash=t[0].name.endsWith("_lash"),this.fresh=!0,this.pin=Ge(t[0].at),this.lash)this.len=Array(Iu).fill(t[0].end/Iu);else{let e=[];this.bits=t.map(s=>{let r=Ge(s.at);return(!e.length||e.at(-1).distanceTo(r)>.004)&&e.push(r),{name:s.name,seg:e.length-1,rest:s.at.clone().setPosition(0,0,0)}});let i=Pn(...t.filter(s=>Ge(s.at).distanceTo(e.at(-1))<.004).map(s=>s.end))*.62;this.len=e.map((s,r)=>r+1<e.length?s.distanceTo(e[r+1]):i)}this.p=Array.from({length:this.len.length+1},()=>wt()),this.was=this.p.map(()=>wt()),this.seg=this.len.map(()=>Un())}step(t,e){let i=_i(e),s=Ho.clone().applyQuaternion(i),r=wt(1,0,0).applyQuaternion(i),a=this.pin.clone().applyMatrix4(e),o=this.p,c=this.was,l=this.len,h=v=>{o[0].copy(v);for(let A=0;A<l.length;A++){let S=o[A+1].clone().sub(o[A]),x=S.length();x<1e-6&&(S.set(0,-1,0),x=1),S.multiplyScalar(1-l[A]/x),A===0?o[1].sub(S):(o[A].addScaledVector(S,.35),o[A+1].addScaledVector(S,-.65))}if(this.lash)return;let p=o.at(-1),g=p.clone().sub(v),_=g.dot(s);if(_>0)return;let w=g.addScaledVector(s,-_),M=w.length();M<rm&&p.addScaledVector(M>1e-4?w.divideScalar(M):r,rm-M)};if(this.fresh||a.distanceTo(o[0])>1.2){o[0].copy(a),l.forEach((v,p)=>o[p+1].copy(o[p]).addScaledVector(an,-v)),o.forEach((v,p)=>c[p].copy(v)),this.fresh=!1;for(let v of this.seg)v.copy(i);for(let v=0;v<8;v++)h(a)}let f=ns(t,.1),u=o[0].clone(),d=f;for(;f>1e-5;){let v=ns(f,.011111111111111112);f-=v;let p=Math.exp(-VM*v);for(let _=1;_<o.length;_++){let w=o[_].clone().sub(c[_]).multiplyScalar(p);c[_].copy(o[_]),o[_].add(w),o[_].y-=kM*v*v}this.lash&&o[1].addScaledVector(o[0].clone().addScaledVector(s,l[0]).sub(o[1]),GM*v*v);let g=u.clone().lerp(a,1-f/d);for(let _=0;_<10;_++)h(g)}let m=this.seg[0];for(let v=0;v<this.seg.length;v++){let p=Ho.clone().applyQuaternion(m),g=o[v+1].clone().sub(o[v]).normalize();m=p.dot(g)>.99999?m.clone():vi(p,g).multiply(m).normalize(),this.seg[v]=m}this.hb=i}places(){let t={};if(this.lash)return this.p.map((e,i)=>ve().makeRotationFromQuaternion(i===0?this.hb:i===Iu?this.seg.at(-1):this.seg[i-1].clone().slerp(this.seg[i],.5)).setPosition(e));for(let e of this.bits)t[e.name]=ve().makeRotationFromQuaternion(this.seg[e.seg]).multiply(e.rest).setPosition(this.p[e.seg]);return t}};var HM=Kt.map((n,t)=>hc[t]<0?n.clone():n.clone().sub(Kt[hc[t]])),{sin:ss,cos:Wr,max:Re,min:Qo,abs:Xr,sqrt:jo,asin:yc,sign:WM,exp:Fu}=Math,fm=n=>(n=(n+Cn)%cc,n<0?n+Cn:n-Cn),dm=si(113*dn),XM=-.45,qM=.45,YM=-.1,ZM=-1.9,JM=.25,$M=.62,KM=.24,ym=.02,pm=.052,mm=.3,Mm=.1,Sm=.22,Ou=.25,gm=.46,xm=.17,Mc=n=>n===1?1.65:n===2?1:n===3?1.05:0,vm=(n,t)=>n===2?St(2.26,2.88,t):St(2.15,1.98,t),_m=(n,t)=>n===t||n&&t&&n[0]===t[0]&&n[1]===t[1],Sc=[-.5,1.1,-.4,-.7],bc=[],qr=class{constructor({seed:t=0,nerve:e=0,elder:i=!1,...s}={}){Object.assign(this,{seed:t,nerve:e,elder:i}),this.shield=ve(),this.q=Kt.map(()=>Un()),this.hip=Kt[0].clone(),this.g=Kt.map(r=>ve().makeTranslation(r.x,r.y,r.z)),this.gq=Kt.map(()=>Un()),this.gp=Kt.map(r=>r.clone()),this.root=ve(),this.hand=ve(),this.handL=ve(),this.held=ve(),this.item=null,this.hung=[null,null],this.armAt=[Fn,Yn].map(r=>({sh:Kt[r].clone(),el:Kt[r+1].clone(),qa:Un(),qf:Un()})),Object.assign(this,{time:0,yaw:0,yawTarget:0,roll:0,moving:0,lean:0,run:0,surge:0,lastSpeed:0,look:0,phase:0,windHeld:0,ready:0,tk:0,shK:0,shUp:0,shLong:!1,clearW:0,slide:0,slideShown:0,span:[0,0],spanDirty:!0,spanSeen:null,keepSh:0,heldSpan:null,gunSpan:null,holdGrip:0,holdHug:0,holdLug:0,hugC:null,hugHalf:0,shieldBlend:0,edgeTurn:0,wrist0:0,shieldUp:!1,shieldInHand:!1,fl:[0,0],flv:[0,0],lookYaw:null,ext:null,aimKind:0,aimOn:0,aimBlend:0,aimDraw:0,aimSpin:0,aimTwist:0,drawWas:0,loose:9,pull:0,push:0,nocked:!1,bowOut:0,strPhase:-1,bowSpan:[.11,.585],bowRest:[.03,.035],gunFwd:0,spanT:-1,spanW:0,eye:null,live:null,drawSlot:-1,drawU:0,stowing:!1,drawn:null,armShown:null,hangW:1,beside:0,dangles:new Map}),this.stretch=[1,1],this.dress(s),this.fk(),this.hands()}dress({outer:t=null,full:e=null,sleeve:i=[pm,pm],cloaked:s=!1,armoured:r=!1,guard:a=null,headPts:o=()=>bc,legPts:c=()=>bc,shieldPts:l=bc}={}){this.gown={outer:t,full:e,sleeve:i,cloaked:s,armoured:r,guard:a,headPts:o,legPts:c,shieldPts:l},Object.assign(this,this.gown,{full:e??t,fits:new Map,cheekPts:null,headTab:null}),this.refit()}refit(){for(let t of this.hung)t&&(t.off=t.back=null)}backPts(){return this.shieldInHand?bc:this.shieldPts}take(t){if(t===this.item)return;let e=this.item;this.item=t,this.spanDirty=!0,this.heldSpan=null,(!t||!t.place)&&(this.gunSpan=null,this.live=null,e?.place&&(this.aimKind=0,this.spanT=-1)),t&&(t.m??={},t.parts&&(t.rest??=Object.fromEntries(t.parts.map(i=>[i.name,Qi(i.at)])))),t?.wield&&(this.inGrip=si(-Cn/2).multiply(uc(t.roll||0)).setPosition(0,t.grip,0)),this.chains()}hang(t,e){let i=this.hung[t];(i?.it??null)!==e&&(i&&this.drawn===i&&(!this.stowing&&this.drawU>.9&&(this.keepSh=3),this.drawn=null),e&&(e.m??={}),this.hung[t]=e?new _c(e):null,this.chains())}chains(){let t=[this.item,...this.hung.map(e=>e?.it)].filter(e=>e?.parts?.some(i=>i.end));for(let e of this.dangles.keys())t.includes(e)||this.dangles.delete(e);for(let e of t)this.dangles.has(e)||this.dangles.set(e,new Vr(e.parts.filter(i=>i.end).map(i=>({name:i.name,at:Qi(i.at),end:i.end}))))}get mv(){let t=this.drawSlot>=0&&this.hung[this.drawSlot];return t&&(!this.stowing||this.drawU>.4)?t:null}spanNow(){let t=this.mv;return t?t.long||!t.it.wield?null:t.span:this.heldSpan}gunNow(){let t=this.mv;return t?t.long?t.span:null:this.gunSpan}wieldNow(){let t=this.mv;return t?this.gunNow()?1:t.it.wield||0:this.item?.hold==="Fist"||this.gunSpan?1:this.item?.wield||0}rot(t,e,i=0,s=0){Sn(e,i,s,this.q[t])}fk(){for(let t=0;t<Kt.length;t++){let e=hc[t];e<0?(this.gq[t].copy(this.q[t]),this.gp[t].copy(this.hip)):(this.gq[t].copy(this.gq[e]).multiply(this.q[t]),this.gp[t].copy(HM[t]).applyQuaternion(this.gq[e]).add(this.gp[e])),this.g[t].makeRotationFromQuaternion(this.gq[t]).setPosition(this.gp[t])}}hands(){for(let[t,e]of[[1,this.hand],[0,this.handL]]){let i=t?Or:Fr;e.copy(this.root).multiply(ve().makeRotationFromQuaternion(_i(this.g[i])).setPosition(Kt[i].clone().sub(Kt[i-1]).applyMatrix4(this.g[i]))).multiply(si(-75*dn+(t?this.wrist0:0)))}}wrist(t){return Ge(t?this.hand:this.handL)}poleTurn(){return dm.clone().multiply(Wo(Cn*this.edgeTurn))}gripAt(t){let e=this.poleTurn();return this.hand.clone().multiply(e.setPosition(ln(dm,1).multiplyScalar(t)))}haft(){return ln(this.gripAt(0),1).normalize()}clearGround(t,e,i){let s=this.item,r=this.keepSh>0;if(r&&this.keepSh--,this.spanDirty){this.spanDirty=!1;let x=0,b=0;if(s?.wield){let P=wt(),R=s.bare||s.bb;for(let D=0;D<8;D++)P.set(R[D&1?3:0],R[D&2?4:1],R[D&4?5:2]).applyMatrix4(this.inGrip),x=Qo(x,P.y),b=Re(b,P.y)}this.span=[x,b],r||(this.shLong=!1)}let[a,o]=this.span,c=this.spanNow(),l=this.gunNow();o-a<.05&&c&&([a,o]=c),l&&([a,o]=l);let h=l??c;_m(this.spanSeen,h)||(this.spanSeen=h,r||(this.shLong=!1)),l&&this.shK<.01&&(this.shLong=!0),this.shUp=Ft(.5,1,o);let f=x=>{this.slideShown=this.slide*x};if(e<=.001||o-a<.05){this.clearW=Ve(this.clearW,0,t*6);let x=i>.5?we(-a-KM,0,.6):0;return this.slide!==x&&(this.slide=Ve(this.slide,x,t*2),f(1)),-this.clearW*e}let u=this.mv,d=u?this.root.clone().multiply(Uu(this)):this.gripAt(this.slideShown),m=ln(d,1),v=d.elements[13]-.03,p=we(m.y,-1,1),g=this.wieldNow();u?this.shLong=u.slot===1:this.shK<.01&&(g===1||g===2)&&(this.shLong=s?.hold!=="Fist"&&o>(v+.03)*1.1);let _=o>.001?-v/o:-1,w=-a>.001?v/-a:1;_>w&&(_=w=(_+w)*.5);let M=yc(we(we(p,_,w),-1,1))-yc(p),A=yc(p)-yc(we(_,-1,1));if(m.y>.6&&p>w&&-a<o*.8)return this.slide=Ve(this.slide,we(this.slide+(-a*p-(v+.03))/Re(.3,p),0,.6),t*2),f(e),this.clearW=Ve(this.clearW,0,t*6),-this.clearW*e;this.slide>0&&m.y<=.6&&(this.slide=Ve(this.slide,0,t*2),f(e));let S=M!==0?M*.5:-WM(this.clearW)*Qo(Xr(this.clearW),Qo(t*2,Re(0,this.clearW>0?A*.5:0)));return this.clearW=we(this.clearW+S,-2.2,2.2),-this.clearW*e}flinch(t,e,i=1){let s=Math.hypot(t,e)||1;this.flv[0]+=t/s*14*i,this.flv[1]+=e/s*14*i}step(t,{speed:e=0,wind:i=0,punch:s=0,act:r=null}={}){let a=this.item,o=this;o.time+=t;let c=1-Fu(-t*10),l=fm(o.yawTarget-o.yaw),h=l*(1-Fu(-t*16));o.yaw+=h,o.roll=St(o.roll,we(-h/Re(t,.001)*.03,-.3,.3)*we(e/3,0,1),c),o.moving=St(o.moving,we(e/2,0,1),c),o.lean=St(o.lean,we(e/5,0,1),c),o.run=St(o.run,we((e-2.4)/2.4,0,1),c),o.surge=St(o.surge,we((e-o.lastSpeed)/Re(t,.001)*.012,-.22,.22),c*.6),o.lastSpeed=e,o.look=St(o.look,o.lookYaw!==null?we(fm(o.lookYaw-o.yaw),-1.25,1.25):we(l,-1,1),1-Fu(-t*12));for(let at of[0,1])o.flv[at]+=(-o.fl[at]*90-o.flv[at]*11)*t,o.fl[at]+=o.flv[at]*t;let f=o.moving,u=o.run,d=o.nerve,m=(1+d*.25)*(o.elder?.7:1);o.phase+=Qo(e,6.5)*t*2.6/Re(.6,m)/(1+u*.05);let v=ss(o.phase),p=Wr(o.phase),g=ss(o.time*1.6+o.seed),_=.12-d*.14+(o.elder?.22:0)+o.lean*.3+g*.015+o.surge,w=we(o.fl[1],-1,1)*.55,M=-we(o.fl[0],-1,1)*.55,A=(Xr(v)*(.035+u*.03)-u*.012)*f,S=Re(0,-d)*.02,x=v*.022*f,b=o.aimKind===0?o.wieldNow():0,P=we(s,0,1);i>.001?o.windHeld=Re(o.windHeld,i):P<=.001&&(o.windHeld=0),o.ready=Ve(o.ready,0,t*4);let R=!!o.gunNow()&&(o.aimKind===2||o.aimKind===4);o.shK=Ve(o.shK,(b===1||b===2||R)&&o.shLong?1:0,t*3);let D=Ft(0,1,o.shK),N=o.spanNow(),L=o.span[1]-o.span[0]>=.05?o.span[1]-o.span[0]:N?N[1]-N[0]:1,I=St(JM,$M,o.shUp),F=b===2?St(St(L<qM?Mc(1):XM,I,D),Mc(2),o.ready):b===1||R?St(Mc(1),I,D):Mc(b),B=0,z=1,K=0,G=F;o.tk=Ve(o.tk,b===2?1:0,t*7);let $=b===1||b===2?Ft(0,1,o.tk):0;b&&(B=Ft(0,.3,P)*(1-Ft(.85,1,P)),P>.85&&(B=Re(B,o.windHeld)),i>.001?(B=Re(B,Ft(0,1,i)),z=1):z=P>0?Ft(St(.5,.55,$),St(.88,.85,$),P):1,K=St(St(-.55,.65,z),St(-.3,.45,z),$),G=St(F,St(vm(1,z),vm(2,z),$),B)),o.edgeTurn=D*(1-Ft(0,.35,B)),G+=o.clearGround(t,b?(1-B)*(1-D):0,D*(1-B)),o.wrist0=G;let st=P>0?1-P:1,ut=P>0?Ft(0,mm,st)*(1-Ft(.45,1,st)):0,Pt=Re(i,P>0?o.windHeld*(1-Ft(0,mm,st)):0),Z=b?0:ut;o.hip.set(x,.26+A-S,.1*(1-z)*B*$);let rt=v*(.75-u*.2)*f*m,pt=.75-u*.42,It=.15+S*6+Re(0,p)*pt*f,Q=.15+S*6+Re(0,-p)*pt*f,vt=o.look;o.rot(ii,_*.3+w*.3,v*(.07+u*.05)*f,o.roll+M*.3-v*.04*f),o.rot(Hs,_*.5+w*.5,-v*.06*f+vt*.12+K*.4*B,M*.4+v*.03*f),o.rot(fn,_*.5+w*.6-Z*.15,-v*(.12+u*.08)*f-Z*.5+vt*.13+K*.8*B,M*.4),o.rot(Ws,-_*.5+w*.7-d*.08,Z*.25-K*B+vt*.3,M*.5),o.rot(Rn,-_*.4+w*.5+Re(0,-d)*.25+g*.02+Wr(o.phase*2)*.035*f,ss(o.time*.7+o.seed)*.12*(1-f)*(o.lookYaw!==null?.35:1)+vt*.45,0),o.rot(Br,-_*.3-rt-It*.5,0,-.04),o.rot(Fp,It),o.rot(Op,-It*.5+Re(0,-rt)*.5),o.rot(zr,-_*.3+rt-Q*.5,0,.04),o.rot(Bp,Q),o.rot(zp,-Q*.5+Re(0,rt)*.5);let Xt=Mm+(o.armoured?Sm:0)+Re(0,d)*.25+Xr(M)*.8+Xr(w)*.5,Lt=-_*.9,Qt=o.cloaked?.25:1,ue=rt*(.8+u*.3)*Qt,te=Ou+u*.7*Qt,Ae=Lt+ue,me=Lt-ue,Ce=-te-Re(0,-rt)*.5*Qt,Zt=-te-Re(0,rt)*.5*Qt;o.beside=Ve(o.beside,o.hung[0]&&o.drawSlot!==0?1:0,t*5),o.beside>0&&(Ae-=ue*.7*o.beside,Ce=St(Ce,-Ou,.7*o.beside));let We=b?0:Pt;me=St(me,-1.7+_,Z)+We*.3,Zt=St(Zt,-.1,Z)-We*1.2;let J=Xt,Et=-Xt,ne=0;if(b){let at=me*.6,zt=-.35;b===3&&(at=me*.2-.35,zt=-1.25),D>0&&(at=St(at,YM,D),zt=St(zt,ZM,D));let ct=St(St(-.65,-2.6,z),St(-1.5,-.45,z),$),_e=St(St(-.55,.75,z),St(.02,.3,z),$),Ut=St(St(-.12,-.9,z),St(-.08,-1.75,z),$);if(me=St(at,ct,B),J=St(Xt,_e,B),Zt=St(zt,Ut,B),$>0){let Nt=B*$;Ae=St(Ae,St(-1.45,-1,z),Nt),Et=St(-Xt,.55,Nt),Ce=St(Ce,St(-.9,-1.4,z),Nt)}}let Te=a&&!a.wield&&!a.place?a.hold:"";if(o.holdGrip=Ve(o.holdGrip,Te==="Grip"?1:0,t*6),o.holdHug=Ve(o.holdHug,Te==="Hug"?1:0,t*6),o.holdLug=Ve(o.holdLug,Te==="Lug"?1:0,t*6),o.holdLug>.001){let at=Ft(0,1,o.holdLug);me=St(me,-.5+v*.06*f,at),Zt=St(Zt,-1,at),J=St(J,.3,at)}if(o.holdGrip>.001){let at=Ft(0,1,o.holdGrip);me=St(me,-.75,at),Zt=St(Zt,-1.05,at),J=St(J,.05,at)}if(o.holdHug>.001){let at=Ft(0,1,o.holdHug);Ae=St(Ae,-.5,at),me=St(me,-.5,at),Ce=St(Ce,-1,at),Zt=St(Zt,-1,at),Et=St(Et,.32,at),J=St(J,-.32,at)}if(o.shieldBlend=Ve(o.shieldBlend,o.shieldUp&&o.guard&&o.aimKind===0?1:0,t*6),o.shieldBlend>.001){let at=Ft(0,1,o.shieldBlend);Ae=St(Ae,Sc[0],at),ne=Sc[1]*at,Et=St(Et,Sc[2],at),Ce=St(Ce,Sc[3],at)}if(o.shieldInHand=o.shieldBlend>.5,o.rot(Fn,Ae,ne,Et),o.rot(Fr,Ce),o.rot(Yn,me,0,J),o.rot(Or,Zt),Yp(o,t),o.aimBlend>.001&&(o.aimTwist=Zp(o),o.aimOn===3)){let at=Ft(0,1,o.aimBlend),zt=o.aimDraw,ct=o.aimSpin;o.rot(Fn,Ae,0,-Xt),o.rot(Yn,St(me,-1.9+.15*ss(ct)*zt,at),0,St(Xt,1+.15*Wr(ct)*zt,at)),o.rot(Or,St(Zt,-.2,at))}let U=o.aimTwist*Ft(0,1,o.aimBlend),Gt=.12+d*.1+o.lean*.2;for(let at=0;at<Vp;at++)o.rot(kp+at,at===0?Gt:at<=3?-.09:.1,ss(o.time*3+o.seed-at*.7)*.16+ss(o.phase-at*.6)*.2*f-M*.5);if(Xr(U)>.001){let at=Sn(0,-U*.5);o.q[Ws].premultiply(at),o.q[Rn].premultiply(at)}o.ext?.(o),o.root.makeRotationY(o.yaw+U),o.fk(),lm(o,t),o.armsOut(),Jp(o,t),um(o,t),o.hands(),o.place(t,r),this.dangleStep(t)}torso(){this.from=[0,1,2].map(t=>this.g[t].clone().multiply(ve().makeTranslation(-Kt[t].x,-Kt[t].y,-Kt[t].z))),this.to=this.from.map(t=>t.clone().invert())}outward(t,e,i){return i||this.outer?Ac(i||this.outer,this.from,this.to)(t,e):wt()}armsOut(){if(this.stretch[0]=this.stretch[1]=1,!this.outer||this.aimBlend>0&&(this.aimOn===3||this.aimBlend>=1))return;if(this.torso(),this.holdHug>.001&&this.hugC){let e=this.hugHalf,i=Ft(0,1,this.holdHug),s=r=>wt((r?1:-1)*(Qo(e,xm)+.01),-.03,-e*.2-Re(0,e-xm)*.8).add(this.hugC);this.armOut(0,i,s(0)),this.armOut(1,i,s(1));return}let t=this.shieldBlend>.001&&this.guard;this.armOut(0,t?Ft(0,1,this.shieldBlend):0,t?wt(...this.guard.paw).applyMatrix4(this.from[2]):null),this.shieldInHand&&this.guard&&this.holdShield(),this.armOut(1,0,null)}holdShield(){let{paw:t,mid:e}=this.guard,i=this.gq[fn],s=wc(Fn).u.clone();s.setLength(s.length()+ym).applyMatrix4(this.g[Fr]).add(wt(e[0]-t[0],e[1]-t[1],e[2]-t[2]).applyQuaternion(i)),this.shield.makeRotationFromQuaternion(i).setPosition(s)}armOut(t,e,i){let s=t?Yn:Fn,{l1:r,l2:a,axis:o}=wc(s),c=this.sleeve[t],l=this.gq[s].clone(),h=this.gq[s+1].clone(),f=o.clone().applyQuaternion(h),u=this.gp[s].clone(),d=this.gp[s+1].clone(),m=d.clone().addScaledVector(f,a),v=d.clone(),p=m.clone();this.armAt[t]={sh:u,el:v,qa:l,qf:h,f:1},this.elbowOut(d,m,c,a,f,{w:e,goal:i});let g=1;if(t===0&&this.hung[0]&&this.hangW>0){let _=v.clone(),w=p.clone();this.elbowOut(_,w,c,a,f,{w:e,goal:i,hip:!0});let M=Ft(0,.03,Re(w.distanceTo(m),_.distanceTo(d)));if(M>0){let[A]=this.elbowBy(u,w,wt(-.25,-1,-.35),-1,c,r,a,!0);d.copy(fc(d.sub(m),A.sub(w),M).add(w)),m.copy(w),g=d.distanceTo(m)/a}}e<=0&&d.distanceToSquared(v)<1e-6&&m.distanceToSquared(p)<1e-6||this.setArm(t,this.armAt[t]={sh:u,el:d,qa:l,qf:vi(f.normalize(),m.sub(d).divideScalar(a*g)).multiply(h),f:g})}elbowBy(t,e,i,s,r,a,o,c=!1){let l=e.clone().sub(t),h=Re(l.length(),.03),f=Re(1,h/(a+o));l.divideScalar(h);let u=i.clone().addScaledVector(l,-i.dot(l)).normalize(),d=l.clone().cross(u);d.x*s<0&&d.negate();let m=Ac(this.outer,this.from,this.to),v=(x,b)=>{let P=m(x,b);return c?P.add(Du(this,x.clone().add(P),b)):P},p=x=>{let b=u.clone().multiplyScalar(Wr(x)).addScaledVector(d,ss(x)),P=wt(),R=f,D=0,N=0;for(let L=0;D=h/2+R*R*(a*a-o*o)/(2*h),N=jo(Re(0,R*R*a*a-D*D)),P.copy(t).addScaledVector(l,D).addScaledVector(b,N),L!==3;L++){let I=v(P,r),F=v(P.clone().add(e).multiplyScalar(.5),r*.9).multiplyScalar(2);F.lengthSq()>I.lengthSq()&&(I=F);let B=I.length();if(B<.001)break;N+=B/Re(.4,b.dot(I)/B),R=Re(R,jo(D*D+N*N)/a)}return[P,R,.8*(R-1)+4*Re(0,R-Yo)+.45*x*x]},g=8,_=[],w=0;for(let x=0;x<=g;x++)_.push(p(x*.2)[2]),_[x]<_[w]&&(w=x);let M=w;if(w>0&&w<g){let x=_[w-1]+_[w+1]-2*_[w];x>1e-6&&(M+=(_[w-1]-_[w+1])/(2*x))}let[A,S]=p(M*.2);return S>Yo&&A.sub(e).setLength(o*Yo).add(e),[A,S]}elbowOut(t,e,i,s,r,a){bm(this.outer?Ac(this.outer,this.from,this.to):()=>wt(),t,e,i,s,r,a.hip&&this.hung[0]?{...a,hang:(o,c)=>Du(this,o,c)}:a)}setArm(t,e){let i=t?Yn:Fn,{l1:s,axis:r}=wc(i),a=e.el.clone().sub(e.sh),o=Re(a.length(),.02);this.stretch[t]=o/s,this.g[i].copy(Bu(e.qa,r,a.divideScalar(o),o/s)).setPosition(e.sh);let c=e.qf.clone().normalize(),l=e.f??1;this.g[i+1].copy(Bu(c,r,r.clone().applyQuaternion(c).normalize(),l,jo(l))).setPosition(e.el)}place(t,e){let i=this.item,s=this.held;if(!i)return;let r=wt(ss(this.yaw),0,Wr(this.yaw)),a=i.bb;if(i.wield){s.copy(this.gripAt(this.slideShown)).multiply(this.inGrip);return}if(i.place){em(this,i,e||{draw:0,aiming:!1},r,t);return}let o=Zn(an.clone().cross(r),an,r),c=(a[1]+a[4])/2,l=Re(0,-a[1]);if(i.hold==="Fist"){let f=this.gripAt(this.slide),u=ln(f,1),d=a[3]-a[0]>a[5]-a[2],m=Re(a[3]-a[0],a[5]-a[2])*.5,v=m<=.15?m:.06,p=Zn(ln(f,0),ln(f,2).negate(),u);d&&p.multiply(Wo(-Cn/2)),this.heldSpan=_m(this.heldSpan,[v-m,v+m])?this.heldSpan:[v-m,v+m],s.copy(p).setPosition(Ge(f).addScaledVector(u,v).sub(wt((a[0]+a[3])/2,c,(a[2]+a[5])/2).applyMatrix4(p)));return}if(i.hold==="Lug"){let f=this.wrist(1);f.y-=i.lug,s.copy(o).setPosition(f);return}if(i.hold==="Hug"){let f=Re(a[3]-a[0],a[5]-a[2])*.5,u=c+l,d=0;for(let v=-2;v<=2;v++){let p=gm+u*.5*v;p>.2&&p<.72&&(d=Re(d,this.outer?.R(p,0)??.2))}this.hugHalf=f,this.hugC=wt(0,gm,d+f+.005);let m=this.hugC.clone().applyMatrix4(this.root);m.y-=c,s.copy(o).setPosition(m);return}let h=this.wrist(1);h.y+=.05+l,s.copy(o).setPosition(h)}hungAt(t){let e=this.hung[t];return e?this.root.clone().multiply(e.at):null}dangleStep(t){for(let[e,i]of this.dangles)if(this.item===e)i.step(t,this.held);else{let s=this.hung.find(r=>r?.it===e);s&&i.step(t,this.hungAt(s.slot))}}carry(t,e,i){let s=t.hang.slot,r=e>=1;this.stowing=i,r?(this.take(t),this.hang(s,null)):(this.hang(s,t),this.take(null)),this.drawSlot=!r&&e>0?s:-1,this.drawU=we(e,0,1)}},wc=n=>{let t=Kt[n+1].clone().sub(Kt[n]),e=t.length();return{u:t,l1:e,l2:e+ym,axis:t.clone().divideScalar(e)}};function Ac(n,t,e){let i=(s,r,a)=>{let o=r.clone().applyMatrix4(e[s]);if(o.y>.72)return wt();let c=Math.atan2(o.x,o.z),l=n.R(o.y,c)-jo(o.x*o.x+o.z*o.z)+a;if(l<=0)return wt();let h=ss(c)*l,f=Wr(c)*l,u=t[s].elements;return wt(u[0]*h+u[8]*f,u[1]*h+u[9]*f,u[2]*h+u[10]*f)};return(s,r)=>{let a=s.clone().applyMatrix4(e[1]).y,o=a>Kt[fn].y-.07?2:a>Kt[Hs].y-.07?1:0,c=i(o,s,r);return o===0?c:i(o-1,s,r).lerp(c,Ft(Kt[o].y-.07,Kt[o].y+.07,a))}}function bm(n,t,e,i,s,r,{w:a=0,goal:o=null,hang:c=null}={}){let l=e.clone();e.add(n(e,i+.004)),c&&e.add(c(e,i)),a>0&&(e.lerp(o,a),t.add(e).sub(l));let h=()=>t.clone().add(e).multiplyScalar(.5);for(let f=0;f<4;f++){t.add(n(t,i)),t.addScaledVector(n(h(),i*.9),2),c&&(t.add(c(t,i)),t.addScaledVector(c(h(),i*.9),2));let u=t.clone().sub(e),d=u.length();d>.001?u.divideScalar(d):u.copy(r).negate(),t.copy(e).addScaledVector(u,s)}}function Bu(n,t,e,i,s=1){let r=jo(Re(.05,i*i-s*s*(1-t.y*t.y)))/Xr(t.y),a=wt(t.x*s,t.y*r,t.z*s).normalize().applyQuaternion(n).normalize();return ve().makeRotationFromQuaternion(new Pe().setFromUnitVectors(a,e).multiply(n).normalize()).multiply(ve().makeScale(s,r,s))}function wm(n,t,e){let i=[ve(),ve(),ve()],s=Ac(n,i,i),r=[],a=(o,c,l)=>l.setPosition(c.clone().sub(o.clone().applyMatrix4(l)));for(let o=0;o<2;o++){let c=o?Yn:Fn,l=Kt[c],{u:h,l1:f,l2:u,axis:d}=wc(c),m=Sn(0,0,(o?1:-1)*(Mm+(e?Sm:0))),v=m.clone().multiply(Sn(-Ou)),p=h.clone().applyQuaternion(m).add(l),g=d.clone().applyQuaternion(v),_=p.clone().addScaledVector(g,u);bm(s,p,_,t[o],u,g);let w=p.clone().sub(l),M=w.length();r.push(a(l,l,Bu(m,d,w.divideScalar(M),M/f)),a(Kt[c+1],p,ve().makeRotationFromQuaternion(new Pe().setFromUnitVectors(g,_.sub(p).divideScalar(u)).multiply(v))))}return r}var zu=(n,t,e,i=.5)=>{let s=n%(t+e+i);return s<t?{wind:s/t,punch:0}:s<t+e?{wind:0,punch:1-(s-t)/e}:{wind:0,punch:0}};var ku=["Body","Legs","Chest","Coat","Waist","Neck","Outer","Hands","Feet","Head","Band","Mark","Back"],QM=.052;var Em=4,Rm=(n,t,e)=>{let i=new Int8Array(e);for(let s=0;s<e;s++){let r=0;for(let a=1;a<4;a++)t[s*4+a]>t[s*4+r]&&(r=a);i[s]=n[s*4+r]}return i},Vu=n=>n.pieces??=n.parts.map((t,e)=>{let i=n.g.filter(s=>s.pt===e);return{w:n,g:i,layer:t.l,rank:t.r,soft:!!t.s,over:!!t.o,geo0:Vo(i.map(s=>({P:s.rest,N:s.nor0,ix:s.idx,bi:s.bi,bw:s.bw,R:s.reg,top:s.top})))}});function Gu(n,t,e,i,s){for(let r=0;r<i.length;r++)s(i[r])&&n.push([t[r*3],t[r*3+1],t[r*3+2]]);for(let r=0;r<e.length;r+=3)for(let a=0;a<3;a++){let o=e[r+(3-a)%3],c=e[r+2-a];if(!s(i[o])&&!s(i[c]))continue;let l=t[o*3],h=t[o*3+1],f=t[o*3+2],u=t[c*3]-l,d=t[c*3+1]-h,m=t[c*3+2]-f,v=Math.min(12,Math.sqrt(u*u+d*d+m*m)/.007|0);for(let p=1;p<=v;p++)if(s(i[p*2<=v?o:c])){let g=p/(v+1);n.push([l+u*g,h+d*g,f+m*g])}}return n}var jM=n=>n===9||n===10||n===11,Tm=n=>n===Em;function Cm(n,t){let e=[...t].filter(w=>!w.shield).sort((w,M)=>ku.indexOf(w.slot)-ku.indexOf(M.slot)),i=t.find(w=>w.shield),s=w=>ku.indexOf(w.slot),r=n.skin.map((w,M)=>{let A=new Set;for(let S of e)if(S.cover?.[M])for(let x of S.cover[M])A.add(x);return A.size?fp(w.idx,A):w.idx}),a=(w,M,A)=>e.some(S=>s(S)<s(w)&&Vu(S).some(x=>x.soft&&!x.over&&M(x.layer)&&x.g.some(b=>b.reg.some(A)))),o=[];for(let w of e){let M=Vu(w).some(S=>S.over),A=M&&(w.slot==="Neck"?a(w,S=>S<=Ki.Belt,S=>S===0):a(w,S=>S===Ki.Body||S===Ki.Sleeve,S=>S===1||S===2));for(let S of Vu(w)){let x=M&&S.over!==A;for(let b of S.g)b.off=x;x||(S.geo=S.geo0,o.push(S))}}let c=o.filter(w=>w.soft),l=e.some(w=>w.slot==="Chest"),h=(()=>{let w=new Float32Array(3648);return n.skin.forEach((M,A)=>ou(M.pos,r[A],M.top,w)),w})(),f=w=>{if(w.geo.tab)return w.geo.tab;let M=new Float32Array(3648);for(let A of w.geo.s)ou(A.P,A.ix,A.top,M,!0);return w.geo.tab=M},u=w=>new ec(up(hp([h,...c.filter(M=>M.layer<w).map(f)]))),d=()=>Rp(c).map(w=>Math.max(QM,w));Tp(c,()=>wm(u(Ki.Neck),d(),l),n.arms??=Ap(n.skin));for(let w of o)w.g.forEach((M,A)=>{let S=w.geo.s[A];S.P===M.rest?(M.pos.set(M.rest),M.nor.set(M.nor0)):(M.pos.set(S.P),M.nor.set(S.N)),M.draw=S.ix});let m={skin:r,outer:u(Ki.Neck),sleeve:d(),cloaked:Ep(c),armoured:l,back:null,guard:null,shieldPts:[]},v,p,g;Object.defineProperty(m,"full",{enumerable:!0,get:()=>v??=u(Ki.Off)});let _=w=>{let M=[];if(n.skin.forEach((A,S)=>Gu(M,A.pos,r[S],A.top,w)),w===Tm)for(let A of n.more||[])Gu(M,A.pos,A.idx,A.top,()=>!0);for(let A of o)for(let S of A.geo.s)Gu(M,S.P,S.ix,S.top,w);return M};if(m.headPts=()=>p??=_(Tm),m.legPts=()=>g??=_(jM),i){let w=i.pts??=Np(i.g),M=o.flatMap(x=>x.geo.s.flatMap(b=>nc(b.P,b.ix,P=>b.top[P]===Em)));m.back=Dp(u(Ki.Off),w,M),m.guard=Up(m.outer,w,m.sleeve[0]);let A=new Ht().makeRotationX(m.back.lean).setPosition(0,m.back.y+.55,-m.back.off).multiply(new Ht().makeRotationY(Math.PI)),S=new V;m.shieldPts=w.map(x=>S.set(...x).applyMatrix4(A).toArray())}return m}var Hu=(n,t,e,i)=>{let s=new Float32Array(e*3);for(let r=0;r<e;r++)for(let a=0;a<3;a++)s[r*3+a]=n[r*t+a]/i;return s};function Tc(n,t){let e=n instanceof Uint8Array?n:new Uint8Array(n);e[0]===31&&e[1]===139&&(e=rp(e));let i=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(e.subarray(4,4+i))),r=4+i,a=([f,u])=>e.subarray(r+f,r+f+u),o=(f,u,d)=>{let m=new Uint8Array(u*d);return Dn.decodeVertexBuffer(m,u,d,a(f)),m},c=(f,u,d)=>new Int16Array(o(f,u,d).buffer),l=(f,u)=>Hu(new Int8Array(o(f,u,4).buffer),4,u,127),h=s.g.map(f=>{let u=f.n,d=new Uint8Array(f.ni*4);Dn.decodeIndexBuffer(d,f.ni,4,a(f.i));let m=new Uint32Array(d.buffer),v=t?16e3:8e3,p=Hu(c(f.p,u,8),4,u,v),g=l(f.q,u),_={n:u,name:f.name||"",mat:f.mat??0,pt:f.pt||0,idx:m,draw:m,rest:p,pos:p.slice(),nor0:g,nor:g.slice(),col:o(f.c,u,4)};if(t){if(f.b1!==void 0){_.bi=new Uint8Array(u*4),_.bw=new Uint8Array(u*4);for(let w=0;w<u;w++)_.bi[w*4]=f.b1,_.bw[w*4]=255}else _.bi=o(f.b,u,4),_.bw=o(f.w,u,4);if(_.top=Rm(_.bi,_.bw,u),s.parts?.[f.pt]?.s){let w=o(f.q,u,4);_.reg=new Uint8Array(u);for(let M=0;M<u;M++)_.reg[M]=w[M*4+3]}}if(f.t){let w=c(f.t,u,4);_.uv=new Float32Array(u*2);for(let M=0;M<u*2;M++)_.uv[M]=w[M]/f.tk}return f.mp&&(_.pos2=Hu(c(f.mp,u,8),4,u,v),_.nor2=l(f.mq,u)),f.fur&&(_.fur=[_.col,...f.fur.map(w=>o(w,u,4))]),_});return s.cover&&(s.cover=s.cover.map(f=>{let u=a(f),d=[];for(let m=0;m<u.length*8;m++)u[m>>3]>>(m&7)&1&&d.push(m);return d})),{h:s,g:h}}var Ec=(n,t)=>new ze(t>65535?Uint32Array.from(n):Uint16Array.from(n),1);function Ui(n,t){let e=new ei;return e.setAttribute("position",new ze(n.pos,3)),e.setAttribute("normal",new ze(n.nor,3)),e.setAttribute("aCol",new ze(n.col,4,!0)),n.uv&&e.setAttribute("uv",new ze(n.uv,2)),t&&(e.setAttribute("skinIndex",new ze(n.bi,4)),e.setAttribute("skinWeight",new ze(n.bw,4,!0))),e.setIndex(Ec(n.idx,n.n)),e}function ta(n){let t=Ui(n,!0),e=n.n,i=new Uint8Array(e*4);for(let s=0;s<e;s++)i[s*4]=217,i[s*4+2]=n.col[s*4+3]*2,i[s*4+3]=64;return t.setAttribute("aMat",new ze(i,4,!0)),t}function Rc(n){let t=new Uint8Array(n),e=new DataView(n).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),s=([r,a])=>t.subarray(4+e+r,4+e+r+a);return{mats:i.mats,tex:r=>{let a="";for(let o of s(i.tex[r]))a+=String.fromCharCode(o);return"data:image/webp;base64,"+btoa(a)},rat(r){let a=Tc(s(i.rats[r]),!0);return a.lid=a.h.fur.map(o=>((o*.9)**2.2).toFixed(3)).join(),a}}}var rs=null;function t1(){if(rs)return rs;let n=128,t=new Uint8Array(n*n*4),e=Math.imul,i=(o,c,l,h)=>{let f=e((o%l+l)%l,374761393)+e((c%l+l)%l,668265263)+e(h,1274126177)>>>0;return f=e(f^f>>>13,1274126177)>>>0,((f^f>>>16)&65535)/65535},s=(o,c,l)=>o+(c-o)*l,r=(o,c,l,h)=>{let f=Math.floor(o),u=Math.floor(c),d=o-f,m=c-u;return d=d*d*(3-2*d),m=m*m*(3-2*m),s(s(i(f,u,l,h),i(f+1,u,l,h),d),s(i(f,u+1,l,h),i(f+1,u+1,l,h),d),m)},a=(o,c,l,h)=>r(o*l,c*l,l,h)*.55+r(o*l*2,c*l*2,l*2,h+7)*.29+r(o*l*4,c*l*4,l*4,h+13)*.16;for(let o=0;o<n;o++)for(let c=0;c<n;c++){let l=(o*n+c)*4,h=c/n,f=o/n;t[l]=a(h,f,4,1)*255,t[l+1]=a(h,f,8,31)*255,t[l+3]=255}return rs=new Ls(t,n,n,Nn),rs.wrapS=rs.wrapT=fs,rs.minFilter=rs.magFilter=un,rs.needsUpdate=!0,rs}var e1=`precision highp int;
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
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,n1=`precision highp float;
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
  a=clamp(a,0.,1.);O=vec4(max(show(rgb+(1.-a)*BACK)-(1.-a)*show(BACK),0.),a);}`,Pm=(n,t,e)=>Math.min(e,Math.max(t,Math.round(n)));function Im(n,t,e){let i=.34+.56*e,s=.15+.2*e+.2*Math.min(t,.8),r=t*.62,a=(2*r+s*1.2)/(i*.8),o=Pm(1.5+a*a,3,9),c=Pm(4+6*e+3*r,5,26),l=[],h=[],f=[];for(let[A,S]of[[1,6],[o,2],[c,3]])for(let x=0;x<A;x++){let b=l.length/2;for(let P=0;P<4;P++)l.push(P&1,P>>1),h.push(x,S);f.push(b,b+1,b+3,b,b+3,b+2)}let u=new ei;u.setAttribute("position",new ze(new Float32Array(l.length/2*3),3)),u.setAttribute("uv",new ze(new Float32Array(l),2)),u.setAttribute("aId",new ze(new Float32Array(h),2)),u.setIndex(f);let d=[],m=new Ds,v=[0,1].map(A=>{let S;d.push(new Promise(b=>S=b));let x=m.load(n(A),()=>S(),void 0,()=>S());return x.flipY=!1,x.colorSpace=Wn,x.minFilter=fi,x}),p={fa:{value:new be(r,r,i,s)},fb:{value:new be(0,2718,0,0)},vel:{value:new V},cnt:{value:o},T:{value:0},H2:{value:800},noise:{value:t1()},f0:{value:v[0]},f1:{value:v[1]}},g=new Ye(u,new ni({glslVersion:Ro,vertexShader:e1,fragmentShader:n1,uniforms:p,transparent:!0,depthWrite:!1,side:En,blending:ys,premultipliedAlpha:!0,forceSinglePass:!0}));g.frustumCulled=!1,g.renderOrder=9,g.matrixAutoUpdate=g.matrixWorldAutoUpdate=!1;let _=new V(NaN),w=new V,M=new V;return{o:g,ready:Promise.all(d),step(A,S){p.T.value+=A,p.fb.value.x=Math.min(1,p.fb.value.x+A/.5),w.setFromMatrixPosition(g.matrixWorld),M.copy(w).sub(_).divideScalar(A||1),M.lengthSq()<900||M.set(0,0,0),_.copy(w),S&&M.add(S),p.vel.value.lerp(M,Math.min(1,A*8))},tall(A){p.H2.value=A},free(){g.removeFromParent(),u.dispose(),g.material.dispose();for(let A of v)A.dispose()}}}var $n=(...n)=>new V(...n),i1=new Pe,os=$n(),Wu=$n(),Yr=$n(),s1=new Pe,Cc=[$n(-.38,.06,-.17),$n(0,.06,-.42),$n(.38,.06,-.17)],Xu=4.2,qu=1,Lm=$n(0,-1,0),r1=n=>{let t=qu/Xu,e=n.dot(Lm),i=t*e+Math.sqrt(1-t*t+t*t*e*e);return new Pe().setFromUnitVectors(n,n.clone().multiplyScalar(i).addScaledVector(Lm,-t).normalize())},ea=class{constructor(t){this.J=[];let e=(s,r,a,o,c,l,h,f)=>{let u=t[s],d=a.clone().sub(u),m=d.length();d.divideScalar(m),this.J.push({bone:s,par:r,own:f,lean:f?r1(d):i1,loc:u.clone().sub(t[r]),axis:d,len:m,st:o,drag:c,gr:l,r:h,tail:a.clone(),prev:a.clone(),q:new Pe,p:u.clone()})};for(let s=0;s<3;s++){let r=t[23+s*2],a=r.clone().sub(Cc[s]).normalize(),o=$n(Cc[s].x,0,Cc[s].z).normalize(),c=o.addScaledVector(a,-o.dot(a)).normalize(),l={o:r.clone().addScaledVector(c,-.045).sub(Kt[0]),n:c,w:$n(),m:$n()};e(22+s*2,2,r,Xu,.6,qu,.035,l),e(23+s*2,22+s*2,Cc[s],Xu,.6,qu,.035,l)}e(28,4,t[28].clone().add($n(0,-.24,0)),3,.5,.6,.02);let i=(s,r,a,o,c)=>({b:s,o:$n(r,a,o),r:c,w:$n()});this.balls=[i(0,0,.04,-.02,.2),i(1,0,.05,0,.19)];for(let[s,r]of[[9,10],[12,13]]){let a=Kt[r].clone().sub(Kt[s]).multiplyScalar(.5),o=Kt[r+1].clone().sub(Kt[r]).multiplyScalar(.5);this.balls.push(i(s,a.x,a.y,a.z,.085),i(r,o.x,o.y,o.z,.07))}this.byBone={},this.fresh=!0}step(t,e,i){let s=e.g;for(let r of this.balls)r.w.copy(r.o).applyMatrix4(s[r.b]);for(let{own:r}of this.J)r&&(r.w.copy(r.o).applyMatrix4(s[0]),r.m.copy(r.n).applyQuaternion(e.gq[0]));for(let r of this.J){let a=this.byBone[r.par],o=a?a.q:e.gq[r.par],c=a?a.p:e.gp[r.par];r.p.copy(r.loc).applyQuaternion(o).add(c);let l=s1.copy(o).multiply(r.lean);this.fresh&&(r.tail.copy(r.axis).applyQuaternion(l).multiplyScalar(r.len).add(r.p),r.prev.copy(r.tail)),r.tail.z-=i*t,r.prev.z-=i*t,Wu.copy(r.axis).applyQuaternion(l),os.copy(r.tail).addScaledVector(Yr.copy(r.tail).sub(r.prev),1-r.drag).addScaledVector(Wu,r.st*t),os.y-=r.gr*t;let h=()=>{os.sub(r.p).normalize().multiplyScalar(r.len).add(r.p)};h();for(let f of this.balls){Yr.copy(os).sub(f.w);let u=f.r+r.r,d=Yr.length();d<u&&d>1e-5&&(os.copy(f.w).addScaledVector(Yr,u/d),h())}if(r.own){let f=Yr.copy(os).sub(r.own.w).dot(r.own.m)-r.r;f<0&&(os.addScaledVector(r.own.m,-f),h())}r.prev.copy(r.tail),r.tail.copy(os),r.q.setFromUnitVectors(Wu,Yr.copy(os).sub(r.p).normalize()).multiply(l),this.byBone[r.bone]=r}this.fresh=!1}write(t,e){for(let i of this.J)t[i.bone].matrixWorld.makeRotationFromQuaternion(i.q).setPosition(i.p).premultiply(e)}};var bi=(n,t,e)=>n<t?t:n>e?e:n,Dm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,Ic=new Ht,Nm=n=>Math.atan2(Math.sin(n),Math.cos(n)),Pc=new Map,Um=(n,t)=>(Pc.has(n)||Pc.set(n,fetch(n+"/index.json"+(t?"?v="+t:"")).then(e=>{if(!e.ok)throw e.status;return e.json()}).catch(e=>{throw Pc.delete(n),e})),Pc.get(n)),Yu=(n,t,e,i)=>fetch(`${n}/${e}.gz?v=${t.fp}`).then(s=>{if(!s.ok)throw s.status;return s.arrayBuffer()}).then(s=>Tc(s,i));function Zu(n,{label:t,step:e,tilt:i=.1,tilts:s=[-.12,.75],click:r,yaw:a=0,floor:o=!0}){let c=document.createElement("canvas");c.tabIndex=0,c.setAttribute("role","img"),c.setAttribute("aria-label",t),c.style.touchAction="pan-y";let l=new Rr({canvas:c,alpha:!0,antialias:!0,powerPreference:"high-performance"});l.outputColorSpace=cn,l.toneMapping=In,l.shadowMap.enabled=!0,l.shadowMap.type=Yi;let h=new Is,f=new hn(24,1,.1,60),u=jl(h,{shadow:1024,half:[2.2,2.2]}),d=new _n;h.add(d),o||(h.children.find(F=>F.material?.type==="ShadowMaterial").visible=!1);let m={cv:c,gl:l,scene:h,cam:f,key:u,turn:d,yaw:a,tilt:i,vel:0,dead:!1,T:0,view:{y:.56,h:1.3,w:.55},want:{y:.56,h:1.3,w:.55}},v=0,p=0,g=!1,_=!0,w=!0,M=0,A=!1,S=null,x=F=>{let B=F?1-Math.exp(-F*7):1;for(let $ in m.view)m.view[$]+=(m.want[$]-m.view[$])*B;let z=Math.tan(f.fov*Math.PI/360),K=m.view,G=Math.max(K.h/2/z,K.w/z/f.aspect)+.35;f.position.set(0,K.y+Math.sin(m.tilt)*G,Math.cos(m.tilt)*G),f.lookAt(0,K.y,0),f.updateMatrixWorld()},b=()=>{d.rotation.y=m.yaw,d.updateMatrixWorld(),m.sync?.(),l.render(h,f)},P=()=>{let F=n.clientWidth||360,B=n.clientHeight||360;F===v&&B===p||(v=F,p=B,l.setPixelRatio(Math.min(devicePixelRatio||1,2)),l.setSize(F,B,!1),f.aspect=F/B,f.updateProjectionMatrix(),x(0),g||b())},R=F=>{m.T+=F,!S&&Math.abs(m.vel)>.001&&(m.yaw+=m.vel*F,m.vel*=Math.exp(-F*4)),e(F,m),x(F)},D=F=>{if(m.dead||!_||!w||A){g=!1;return}requestAnimationFrame(D);let B=bi((F-M)/1e3,0,.05);M=F,R(B),b()};m.go=()=>{if(!(m.dead||g||!_||!w)){if(A){b();return}g=!0,M=performance.now(),requestAnimationFrame(D)}},m.pause=()=>(A=!A,m.go(),A),m.wakeUp=()=>{A=!1,m.go()},m.snap=()=>(b(),c.toDataURL("image/png")),m.redraw=()=>{g||b()},m.fit=()=>{x(0)},m.tick0=R,m.shot=()=>(b(),c.toDataURL("image/jpeg",.92)),m.hold=F=>{_=!F&&!document.hidden,m.go()};let N=[[c,"pointerdown",F=>{if(!F.button){S={x:F.clientX,y:F.clientY,go:0},m.vel=0;try{c.setPointerCapture(F.pointerId)}catch{}}}],[c,"pointermove",F=>{if(!S)return;let B=F.clientX-S.x,z=F.clientY-S.y;S.x=F.clientX,S.y=F.clientY,S.go+=Math.abs(B)+Math.abs(z),m.yaw+=B*.011,m.vel=m.vel*.6+B*.011*60*.4,F.pointerType!=="touch"&&(m.tilt=bi(m.tilt+z*.006,...s)),g||(x(0),b())}],[c,"pointerup",F=>{let B=S;S=null,B&&B.go<6&&(m.vel=0,r?.(F))}],[c,"pointercancel",()=>{S=null}],[c,"webglcontextlost",()=>m.dispose()],[document,"visibilitychange",()=>{_=!document.hidden,m.go()}]];for(let[F,B,z]of N)F.addEventListener(B,z,{passive:!0});let L=new ResizeObserver(P);L.observe(n);let I=new IntersectionObserver(F=>{w=F[0].isIntersecting,m.go()});return I.observe(n),m.drag=()=>!!S,m.show=()=>{P(),R(.016),b(),n.append(c),m.go()},m.dispose=()=>{if(!m.dead){m.dead=!0,L.disconnect(),I.disconnect();for(let[F,B,z]of N)F.removeEventListener(B,z);m.free?.(),h.traverse(F=>{F.geometry?.dispose(),F.material?.dispose?.(),F.skeleton?.dispose()}),l.dispose(),c.remove()}},m}var Zr=n=>(n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,n);function Fm(n){let t=[],e=n.map(([s,r,a,o],c)=>{let l=new V(r,a,o);s>=0&&l.add(t[s]),t.push(l);let h=new Xi;return h.matrixAutoUpdate=h.matrixWorldAutoUpdate=!1,h.matrixWorld.makeTranslation(l.x,l.y,l.z),h}),i=new ps(e,t.map(s=>new Ht().makeTranslation(-s.x,-s.y,-s.z)));return{at:t,node:e,sk:i,skin:(s,r)=>{let a=Zr(new ds(s,r));return a.bindMode=_o,a.bind(i,Ic),a.matrixAutoUpdate=a.matrixWorldAutoUpdate=!1,a}}}function Om(n,t,e){let i=Dm(),s={mad:0,hit:9,hx:0,angry:!1},r=0,a=0,o=0,c=0,l=0,h=0,f=2,u=-1,d=-9,m=0,v=0,p=0,g=_=>{let w=n.cv.getBoundingClientRect();w.width&&(m=(_.clientX-w.left)/w.width*2-1,v=1-(_.clientY-w.top)/w.height*2,d=p)};return addEventListener("pointermove",g,{passive:!0}),s.off=()=>removeEventListener("pointermove",g),s.poke=()=>{s.hit=0;let _=Math.random()<.5?-1:1;s.hx=_,e.flinch(_*.8,-1,.8)},s.look=(_,w)=>{m=_,v=w,d=p},e.ext=()=>{let _=new Pe,w=(M,A,S)=>{e.q[M].multiply(_.setFromAxisAngle(Bm,A)).multiply(_.setFromAxisAngle(zm,S))};w(3,c*.3,o*.3),w(4,c*.7,o*.6)},s.step=_=>{p+=_,s.hit+=_;let w=p-d>4,M,A;w?(M=Math.sin(p*.43)*.35,A=Math.sin(p*.31)*.1):(M=Math.atan2(m*1.1,1.5),A=-Math.atan2((v-.35)*.9,1.7));let S=Nm(n.yaw);M=Math.abs(S)<1.5||w?bi(Nm(M-(w?0:S)),-1.1,1.1):0,A=bi(A,-.4,.4);let x=Math.max(1,Math.ceil(_/.017)),b=_/x;for(let N=0;N<x;N++)r+=((M*.86-o)*46-r*9.5)*b,a+=((A*.8-c)*46-a*9.5)*b,o+=r*b,c+=a*b;let P=1-Math.exp(-_*22);l+=(bi((M-o)*.9,-.42,.42)-l)*P,h+=(bi((A-c)*.9,-.3,.3)-h)*P,t.uEye.value.set(l,h),(f-=_)<0&&(f=Math.random()<.15?.22:1.8+Math.random()*3.4,u=0);let R=0;u>=0&&(u+=_,R=Math.sin(bi(u/.17,0,1)*Math.PI),u>.17&&(u=-1)),i&&(R=0),s.hit<.5&&(R=Math.max(R,1-bi((s.hit-.28)/.22,0,1))),t.uLid.value=R,t.uShut.value=bi((R-.3)*3,0,1);let D=s.hit<.35?0:s.angry?1:s.hit<2.4?.7:0;s.mad+=(D-s.mad)*Math.min(1,_*7),t.uMad.value=s.mad},s}var Bm=new V(1,0,0),zm=new V(0,1,0);function km(n,t,e){let i=n.h.it||{},s={};for(let l of i.parts||[])s[l.name]={rest:Qi(l.at),end:l.end};let r=n.g.map(l=>{let h={g:l,name:l.name,...s[l.name],k:0};if(l.name.endsWith("_lash")){let u=h.end/5;if(!l.bi){l.bi=new Uint8Array(l.n*4),l.bw=new Uint8Array(l.n*4);for(let d=0;d<l.n;d++){let m=bi(l.pos[d*3+2]/u,0,5),v=Math.min(m|0,4),p=Math.round((m-v)*255);l.bi[d*4]=v,l.bi[d*4+1]=v+1,l.bw[d*4]=255-p,l.bw[d*4+1]=p}}h.bones=Array.from({length:6},()=>{let d=new Xi;return d.matrixAutoUpdate=d.matrixWorldAutoUpdate=!1,d}),h.o=Zr(new ds(Ui(l,!0),t(l))),h.o.bindMode=_o,h.o.bind(new ps(h.bones,h.bones.map((d,m)=>new Ht().makeTranslation(0,0,-u*m))),Ic)}else h.o=Zr(new Ye(Ui(l,!1),t(l)));return h.o.matrixAutoUpdate=h.o.matrixWorldAutoUpdate=!1,h}),a=(l,h)=>{if(!l.g.pos2||Math.abs(h-l.k)<.001)return;l.k=h;let f=l.o.geometry.attributes.position,u=l.o.geometry.attributes.normal,{rest:d,pos2:m,nor0:v,nor2:p}=l.g;for(let g=0;g<d.length;g++)f.array[g]=d[g]+(m[g]-d[g])*h,u.array[g]=v[g]+(p[g]-v[g])*h;f.needsUpdate=u.needsUpdate=!0},o=i.fire&&e?Im(e,.15,.6):null,c=i.fire&&new Ht().makeTranslation(...i.fire);return{list:r,fire:o,head:c,put(l,h,{live:f=null,chain:u=null,aiming:d=!1,left:m=null}={}){let v=u?.places();o&&o.o.matrixWorld.multiplyMatrices(h,l).multiply(c);for(let p of r){let g=p.o.matrixWorld,_=p.name;if(p.bones){v&&p.bones.forEach((w,M)=>w.matrixWorld.multiplyMatrices(h,v[M]));continue}if(p.end!==void 0){g.multiplyMatrices(h,v?.[_]||p.rest);continue}if(_==="line"){p.o.visible=!!m,m&&g.multiplyMatrices(h,m);continue}_==="ground"?p.o.visible=!1:_==="drawn"?p.o.visible=d:!_&&r.some(w=>w.name==="drawn")?p.o.visible=!d:_==="ArrowOne0"?p.o.visible=!!f?.at?.[_]:_.startsWith("Bolt_")&&(p.o.visible=!!f?.show?.[_]),g.multiplyMatrices(h,l),p.rest&&g.multiply(Ru(f,_,p.rest)),a(p,f?.shape?.[_]||0)}},still(l){let h=r.filter(m=>m.end!==void 0),f=h.length?new Vr(h.map(m=>({name:m.name,at:m.rest,end:m.end}))):null;if(f)for(let m=0;m<240;m++)f.step(1/60,l);let u=l.clone().invert(),d=r.some(m=>m.name==="ground");this.put(Ic,Ic,{chain:f});for(let m of r)if(m.o.matrixWorldAutoUpdate=!0,m.name==="line"&&(m.o.visible=!1),d&&(m.o.visible=m.name==="ground"),m.bones){for(let v of m.bones)v.matrixWorld.premultiply(u);m.o.matrix.identity(),o1(m)}else m.o.matrix.copy(m.end!==void 0?m.o.matrixWorld.premultiply(u):m.o.matrixWorld)},free(){o?.free();for(let l of r)l.o.removeFromParent(),l.o.geometry.dispose(),l.o.skeleton?.dispose()}}}var o1=n=>{let{g:t}=n,e=n.o.geometry.attributes,i=new V,s=new V,r=new V,a=new Ht,o=n.end/5,c=new Float32Array(t.n*3),l=new Float32Array(t.n*3);for(let h=0;h<t.n;h++){i.set(0,0,0),s.set(0,0,0);for(let f=0;f<2;f++){let u=t.bi[h*4+f],d=t.bw[h*4+f]/255;d&&(a.copy(n.bones[u].matrixWorld),i.addScaledVector(r.fromArray(t.pos,h*3).setZ(r.z-o*u).applyMatrix4(a),d),s.addScaledVector(r.fromArray(t.nor,h*3).transformDirection(a),d))}i.toArray(c,h*3),s.normalize().toArray(l,h*3)}n.o=Zr(new Ye(Ui({...t,pos:c,nor:l},!1),n.o.material)),n.g={...t,pos:c,nor:l}};async function a1(n,{base:t="m3d",v:e,id:i}){let s=await Um(t,e),r=s.items[i];if(!r)throw new Error("\u6CA1\u6709\u8FD9\u4EF6 "+i);let a=r.k==="wear",o=await Yu(t,s,i,a&&!r.shield),c=!Dm(),l=null,h=Zu(n,{label:`${r.name}\u7684 3D \u6A21\u578B\uFF0C\u62D6\u52A8\u65CB\u8F6C`,floor:!1,tilt:.2,tilts:[-1.3,1.3],yaw:.55,step(b,P){c&&!P.drag()&&(P.yaw+=b*.55),l?.step(b)}}),f=Ir(b=>`${t}/t${b}.webp?v=${s.fp}`,h.gl.capabilities.getMaxAnisotropy()),u=new V(9,9,9),d=new V(-9,-9,-9),m=new V,v=new _n,p=a?null:km(o,b=>zs(s.mats[b.mat],f.get,s.det),b=>`${t}/fire${b}.webp?v=${s.fp}`),g=(b,P)=>{for(let R=0;R<P.n;R++)m.fromArray(P.pos,R*3),b&&m.applyMatrix4(b),u.min(m),d.max(m)};if(a)for(let b of o.g)o.h.parts?.[b.pt].o||(v.add(Zr(new Ye(Ui(b,!1),zs(s.mats[b.mat],f.get,s.det)))),g(null,b));let _=a?!1:(b=>b[5]-b[2]>Math.max(b[3]-b[0],b[4]-b[1])*1.6||(o.h.it?.place||o.h.it?.wield)&&b[4]-b[1]<.5*Math.min(b[3]-b[0],b[5]-b[2]))(o.h.it?.bb||[0,0,0,1,1,1]),w=_?new Ht().makeRotationZ(-.5).multiply(new Ht().makeRotationX(-Math.PI/2)):new Ht;if(p){p.still(w);for(let b of p.list)v.add(b.o),b.o.visible&&g(b.o.matrix,b.g);if(l=p.fire){l.o.matrix.copy(p.head),l.o.matrixWorldAutoUpdate=!0,v.add(l.o);let b=new V(0,.8,0).transformDirection(w.clone().invert()).multiplyScalar(.8);m.set(...o.h.it.fire).add(b),u.min(m),d.max(m),await l.ready}}let M=u.clone().add(d).multiplyScalar(-.5),A=d.clone().sub(u),S=1/Math.max(A.x,A.y,A.z,.08);v.position.copy(M);let x=new _n;if(x.add(v),_){x.rotation.set(-Math.PI/2,0,0);let b=new _n;b.add(x),b.rotation.z=-.5;let P=new _n;P.add(b),P.scale.setScalar(S),h.turn.add(P)}else x.scale.setScalar(S),h.turn.add(x);if(h.want={y:0,h:1.16,w:.58},h.view={...h.want},h.free=()=>f.dispose(),await f.ready(),h.dead)throw 0;return h.show(),{cv:h.cv,toggleSpin(){return c=!c,h.wakeUp(),c},togglePause:h.pause,reset(){h.yaw=.55,h.tilt=.2,h.vel=0,h.fit(),h.redraw()},snap:h.snap,dispose:h.dispose,S:h}}var Vm=(n,t)=>{let e=t<1.4?Math.exp(-t*4.2):0,i=1-e*.16*Math.cos(t*22),s=(2-i)**.5;return n.makeScale(s,i,s).setPosition(0,t<.42?Math.sin(t/.42*Math.PI)*.1:0,0)};async function l1(n,{url:t,id:e}){let i=Rc(await fetch(t).then(N=>{if(!N.ok)throw N.status;return N.arrayBuffer()})),{h:s,g:r,lid:a}=i.rat(e),o=Fm(s.bones.map(N=>N.slice(0,4))),c=Lo(s.brow),l=new qr({seed:2.4}),h={},f=new ea(o.at),u="idle",d=0,m=0,v=Zu(n,{label:"3D \u9F20\u4EBA\u6A21\u578B\uFF0C\u62D6\u52A8\u65CB\u8F6C\uFF0C\u70B9\u4E00\u4E0B\u6233\u5B83",yaw:.25,click:()=>D.setPose("poke"),step(N){m+=N;let L=0;for(;m>=1/60&&L++<4;)m-=1/60,d+=((u==="walk"?2:0)-d)*Math.min(1,1/60*8),d<.01&&(d=0),l.step(1/60,{speed:d}),f.step(1/60,l,d);L>4&&(m=0),h.step(N)}});Object.assign(h,Om(v,c,l));let p=No(c,{lid:a}),g=Ir(i.tex,v.gl.capabilities.getMaxAnisotropy()),_=new Map,w=1.1,M=.5;for(let N of r){if(N.name.endsWith("0"))continue;let L=N.name.startsWith("fur");!L&&!_.has(N.mat)&&_.set(N.mat,zs(i.mats[N.mat],g.get)),v.scene.add(o.skin(L?ta(N):Ui(N,!0),L?p:_.get(N.mat)));for(let I=0;I<N.n;I+=5)w=Math.max(w,N.pos[I*3+1]+.04),M=Math.max(M,Math.abs(N.pos[I*3])+.1)}let A=N=>new Pe(...s.bones[N].slice(7)),S=[A(5),A(6)],x=l.ext,b=new Pe;l.ext=N=>{x(N);let L=Math.sin(N.phase)*N.moving*.6;for(let[I,F,B]of[[5,0,1],[7,0,-1],[6,1,1],[8,1,-1]]){let z=S[F];N.q[I].set(z.x,B*z.y,B*z.z,z.w),F||N.q[I].multiply(b.setFromAxisAngle(Bm,L*B))}},v.want={y:w/2,h:w*1.13,w:M},v.view={...v.want};let P=new Ht,R=new Ht;if(v.sync=()=>{Vm(P,h.hit).premultiply(v.turn.matrixWorld),R.copy(P).multiply(l.root);for(let N=0;N<22;N++)o.node[N].matrixWorld.copy(R).multiply(l.g[N]);f.write(o.node,R)},v.free=()=>{h.off(),p.dispose();for(let N of _.values())N.dispose();g.dispose()},await g.ready(),v.dead)throw 0;let D={setPose(N){N==="poke"?h.poke():(u=N==="walk"?N:"idle",h.angry=N==="mad"),v.wakeUp()},togglePause:v.pause,snap:v.snap,cv:v.cv,dispose:v.dispose,S:v,mind:h};return v.show(),D}async function c1(n,{base:t="m3d",v:e}={}){let i=await Um(t,e),s=await Yu(t,i,"bare",!0),r=Fm(i.bones),a=Lo(s.h.brow),o=new qr({seed:2.4}),c={},l="idle",h=0,f=0,u=0,d=Zu(n,{label:"3D \u9F20\u4EBA\u8BD5\u8863\u95F4\uFF0C\u62D6\u52A8\u65CB\u8F6C\uFF0C\u70B9\u4E00\u4E0B\u6233\u5B83",click:()=>We.setPose("poke"),yaw:.32,step(J){m+=J;let Et=0;for(;m>=1/60&&Et++<4;)m-=1/60,Xt(1/60);Et>4&&(m=0),c.step(J),I?.P.fire&&(I.P.fire.tall(d.cv.height),I.P.fire.step(J,v.set(Math.sin(d.yaw),0,Math.cos(d.yaw)).multiplyScalar(f)))}}),m=0,v=new V,p=Ir(J=>`${t}/t${J}.webp?v=${i.fp}`,Math.min(8,d.gl.capabilities.getMaxAnisotropy())),g=new Map,_=J=>(g.has(J)||g.set(J,zs(i.mats[J],p.get,i.det)),g.get(J));Object.assign(c,Om(d,a,o));let w=new pe,M=new pe,A=No(a,{lid:w,belly:M}),S=s.g.map(J=>{let Et=r.skin(ta(J),A);return d.scene.add(Et),{g:J,s:Et}}),x=S.filter(J=>J.g.name==="skin"),b={skin:x.map(J=>J.g),more:S.filter(J=>J.g.name!=="skin").map(J=>J.g)},P=S.filter(J=>J.g.name==="brow").map(J=>J.g),R=x.map(J=>J.s.geometry.index),D=J=>{let Et=i.furs[J]||i.furs[0];w.setRGB(...Et.rgb.map(ne=>.8*ne**2.2)),M.setRGB(...Et.rgb);for(let{g:ne,s:Te}of S)if(ne.fur){let U=Te.geometry.attributes.aCol;U.array=ne.fur[J]||ne.fur[0],U.needsUpdate=!0}d.redraw()};D(0);let N=new Map,L=new Map,I=null,F=null,B=null,z=[null,null],K=new ea(r.at),G=async(J,Et)=>(L.has(J)||L.set(J,Yu(t,i,J,Et).catch(ne=>{throw L.delete(J),ne})),L.get(J));function $(){let J=[...N.values()].filter(U=>!U.shield),Et=Cm(b,[...N.values()]);x.forEach((U,Gt)=>{U.s.geometry.setIndex(Et.skin[Gt]===U.g.idx?R[Gt]:Ec(Et.skin[Gt],U.g.n))});for(let U of J)U.g.forEach((Gt,at)=>{let zt=U.m[at];zt.visible=!Gt.off,zt.draw!==Gt.draw&&(zt.draw=Gt.draw,zt.geometry.setIndex(Gt.draw===Gt.idx?zt.full:Ec(Gt.draw,Gt.n))),zt.geometry.attributes.position.needsUpdate=!0,zt.geometry.attributes.normal.needsUpdate=!0});let ne=J.some(U=>U.it.ears),Te=J.some(U=>U.it.mask);for(let{g:U,s:Gt}of S)U.name==="ear"?Gt.visible=!ne:U.name==="whisk"?Gt.visible=!Te:U.name==="brow"&&(Gt.visible=!Te&&!J.some(at=>at.it.brow?.[U===P[0]?0:1]));o.dress(Et),F=[...N.values()].find(U=>U.shield)||null,F&&(B=new Ht().makeRotationX(Et.back.lean).setPosition(0,Et.back.y,-Et.back.off).multiply(new Ht().makeRotationY(Math.PI))),st()}function st(){let J=1.12,Et=.5;for(let Gt of N.values())if(!Gt.it.shield){for(let at of Gt.g)if(!at.off)for(let zt=0;zt<at.n;zt+=9)J=Math.max(J,at.pos[zt*3+1]+.03),Et=Math.max(Et,Math.abs(at.pos[zt*3])+.1)}let ne=I?.to?I:null,Te=[...z,I&&!I.to?I:null].filter(Boolean),U=ne?[ne,...Te]:Te;if(U.length){let Gt=new qr({seed:2.4,...o.gown}),at=new V,zt=new Ht,ct=ne?.it||null,_e=l==="swing"&&ct,Ut=_e&&ct.place,Nt=Math.ceil(60*(Ut?Math.min(2.2,Cu(ct)):_e?1.2:1.5));for(let T of Te)Gt.hang(T.it.hang.slot,T.it);Gt.take(ct);let C=0;for(let T=0;T<Nt;T++)if(Gt.step(1/60,Ut?{act:mc(ct,T/60)}:_e?zu(T/60,...Pt(ct)):{}),!(T<Nt*(_e?0:.8)||T%3))for(let Y of U){let ot=Gt.item===Y.it?Gt.held:Gt.hungAt(Y.it.hang?.slot);if(!ot)continue;let et=Y.it.bb;for(let mt=0;mt<8;mt++)at.set(et[mt&1?3:0],et[mt&2?4:1],et[mt&4?5:2]).applyMatrix4(ot),J=Math.max(J,at.y+.04),C=Math.max(C,Math.hypot(at.x,at.z)+.05);Y.it.fire&&(at.set(...Y.it.fire).applyMatrix4(ot),J=Math.max(J,at.y+(_e?.5:.95)),C=Math.max(C,Math.hypot(at.x,at.z)+.2))}Et=Math.max(Et,Math.min(C,_e?1.25:.95))}d.want={y:J/2,h:J*1.13,w:Et}}let ut=()=>z.find(J=>J&&J===Z)||z.find(Boolean)||null,Pt=J=>J?.wield?[J.wind,J.swing]:[.12,.348],Z=null,rt=J=>{let Et=N.get(J);if(Et){for(let ne of Et.m)ne.removeFromParent(),ne.geometry.dispose();N.delete(J)}},pt=()=>{if(!I)return;let J=I;I=null,J.P.free(),o.drawSlot=-1,o.take(null),J.it.hang&&o.hung[J.it.hang.slot]?.it===J.it&&o.hang(J.it.hang.slot,null)},It=J=>{let Et=z[J];Et&&(z[J]=null,Et.P.free(),o.hang(J,null))},Q=new V,vt=new Pe;function Xt(J){h+=J,f+=((l==="walk"?2:0)-f)*Math.min(1,J*8),f<.01&&(f=0);let Et={speed:f},ne=I?.it;if(I&&I.u!==I.to){let Te=ne.hang.slot;I.u=bi(I.u+(I.to?J:-J)/Nu(Te),0,1),I.to&&I.u>.9999&&(I.u=1),o.carry(ne,I.u,!I.to),h=0,I.u===0&&(z[Te]=Z=I,I=null)}l==="swing"&&(!I||I.u===1)&&(ne?.place?Et={speed:0,act:mc(ne,h)}:Et={speed:0,...zu(h,...Pt(ne))}),o.eye=Q.copy(d.cam.position).setY(d.cam.position.y-.55).normalize().applyAxisAngle(zm,-d.yaw).applyQuaternion(vt.setFromRotationMatrix(o.root).invert()),o.shieldUp=!!F&&l==="swing"&&(!ne||ne.wield===1||ne.wield===3),o.step(J,Et),K.step(J,o,f)}let Lt=new Ht,Qt=new Ht,ue=new Ht,te=new Ht,Ae=si(113*Math.PI/180).multiply(si(-Math.PI/2));d.sync=()=>{Vm(Lt,c.hit).premultiply(d.turn.matrixWorld),Qt.copy(Lt).multiply(o.root);for(let J=0;J<22;J++)r.node[J].matrixWorld.copy(Qt).multiply(o.g[J]);K.write(r.node,Qt);for(let J of[I,...z])if(J){let Et=o.item===J.it,ne=Et?o.held:o.hungAt(J.it.hang.slot);ne&&J.P.put(ne,Lt,{live:Et?o.live:null,chain:o.dangles.get(J.it),aiming:Et&&o.aimKind===3,left:te.multiplyMatrices(o.handL,Ae)})}if(F){o.shieldInHand?ue.copy(Qt).multiply(o.shield):ue.copy(Qt).multiply(o.g[2]).multiply(B);for(let J of F.m)J.matrixWorld.copy(ue)}};let me=J=>(J.matrixAutoUpdate=J.matrixWorldAutoUpdate=!1,Zr(J)),Ce=0,Zt=()=>We.onchange?.(),We={items:i.items,furs:i.furs,async equip(J){let Et=i.items[J];if(!Et||Et.k==="wear_other")return!1;let ne=++Ce;if(N.has(J))return rt(J),$(),d.redraw(),!1;if(I?.id===J)return pt(),st(),d.redraw(),Zt(),!1;let Te=z.findIndex(U=>U?.id===J);if(Te>=0)return It(Te),st(),d.redraw(),Zt(),!1;if(Et.k==="wear"){let U=await G(J,!Et.shield);if(d.dead||N.has(J))return N.has(J);for(let[at,zt]of[...N])zt.it.slots.some(ct=>Et.slots.includes(ct))&&rt(at);let Gt=U.w??={id:J.slice(5),slot:Et.slot,it:Et,shield:!!Et.shield,cover:U.h.cover,parts:U.h.parts,g:U.g};if(Gt.m=U.g.map(at=>{let zt=Ui(at,!Et.shield),ct=Et.shield?me(new Ye(zt,_(at.mat))):r.skin(zt,_(at.mat));return ct.visible=!1,ct.full=zt.index,ct.draw=at.idx,d.scene.add(ct),ct}),N.set(J,Gt),await p.ready(),d.dead||!N.has(J))return!1;for(let at of Gt.m)at.visible=!0;$()}else{let U=await G(J,!1);if(d.dead||ne!==Ce)return!1;let Gt=km(U,zt=>_(zt.mat),zt=>`${t}/fire${zt}.webp?v=${i.fp}`);if(await Promise.all([p.ready(),Gt.fire?.ready]),d.dead||ne!==Ce)return Gt.free(),!1;pt();let at=I={id:J,it:U.h.it,u:1,to:1,P:Gt};for(let zt of at.P.list)d.scene.add(zt.o);Gt.fire&&d.scene.add(Gt.fire.o),o.take(at.it),h=0;for(let zt=0;zt<40;zt++)Xt(1/60);st()}return d.redraw(),Zt(),!0},clearAll(){for(let J of[...N.keys()])rt(J);pt(),It(0),It(1),$(),d.redraw(),Zt()},equipped:()=>[...N.keys(),...[I,...z].filter(Boolean).map(J=>J.id)],stow(){if(I&&I.to===0)I.to=1;else if(I){if(!I.it.hang)return;z[I.it.hang.slot]&&It(I.it.hang.slot),I.to=0,l==="swing"&&(l="idle")}else{let J=ut();if(!J)return;z[J.it.hang.slot]=null,I=J,J.to=1}h=0,st(),d.wakeUp(),Zt()},pose:()=>c.angry?"mad":l,onchange:null,stowable:()=>I?I.to===0?"draw":I.it.hang?"stow":"":ut()?"draw":"",setFur:D,setPose(J){if(J==="poke"){c.poke(),d.wakeUp();return}J==="swing"&&!I&&ut()?We.stow():J==="swing"&&I&&(I.to=1),l=J==="walk"||J==="swing"?J:"idle",c.angry=J==="mad",h=0,st(),d.wakeUp(),Zt()},togglePause:d.pause,snap:d.snap,cv:d.cv,dispose:d.dispose,S:d,mover:o,mind:c};return d.free=()=>{c.off(),p.dispose(),A.dispose();for(let J of g.values())J.dispose()},$(),d.view={...d.want},d.show(),We}var Gm={tenant0:"\u4F43\u519C",citizen0:"\u5E02\u6C11",tenant1:"\u6234\u515C\u5E3D\u7684\u4F43\u519C",guard:"\u536B\u5175",lord:"\u9886\u4E3B",noble1:"\u8D35\u65CF",merchant1:"\u5546\u4EBA",citizen1:"\u6234\u7EFF\u5E3D\u7684\u5E02\u6C11"},h1=["tenant0","citizen0","tenant1","guard","lord","noble1","merchant1","citizen1"],Hm="ratfolk-grudge",pn=(n,t,e)=>n<t?t:n>e?e:n,He=(n,t)=>n+Math.random()*(t-n),u1=()=>{try{return JSON.parse(localStorage.getItem(Hm))||{}}catch{return{}}},f1=n=>{try{localStorage.setItem(Hm,JSON.stringify(n))}catch{}};async function nT(n,{url:t,say:e}){let i=matchMedia("(prefers-reduced-motion:reduce)").matches,s=matchMedia("(max-width:760px)").matches,r=document.createElement("canvas");r.setAttribute("aria-hidden","true");let a=new Rr({canvas:r,alpha:!0,antialias:!0,powerPreference:"high-performance"});a.outputColorSpace=cn,a.toneMapping=In,a.shadowMap.enabled=!0,a.shadowMap.type=Yi;let o=await fetch(t).then(y=>{if(!y.ok)throw y.status;return y.arrayBuffer()}),c=Rc(o),l=Ir(c.tex,s?2:4),h=new Map,f=y=>(h.has(y)||h.set(y,zs(c.mats[y],l.get)),h.get(y)),u=new Is,d=new hn(24,1,.1,30),m=jl(u,{shadow:s?1024:2048}),v=u1(),p=[],g=new V(0,.82,.04);for(let y of h1){let{h:H,g:dt,lid:gt}=c.rat(y),Ot=Lo(H.brow),le=No(Ot,{lid:gt}),Yt=W=>(W.castShadow=W.receiveShadow=!0,W.frustumCulled=!1,W),qt=H.bones.map(()=>new Xi),Ne=[],Se=[];H.bones.forEach((W,X)=>{let q=new V(W[1],W[2],W[3]);W[0]>=0&&(q.add(Se[W[0]]),qt[W[0]].add(qt[X])),Se.push(q),Ne.push(new Ht().makeTranslation(-q.x,-q.y,-q.z))});let On=H.bones.map(W=>new Pe(W[7],W[8],W[9],W[10])),je=new _n,Be=new ps(qt,Ne);je.add(qt[0]),u.add(je),H.bones.forEach((W,X)=>{qt[X].position.set(W[4],W[5],W[6]),qt[X].quaternion.copy(On[X])});let De=new V(9,9,9),Ue=new V(-9,-9,-9),tn=new V;for(let W of dt)if(W.name==="cap")for(let X=0;X<W.n;X++)tn.fromArray(W.pos,X*3),De.min(tn),Ue.max(tn);let mn=De.clone().add(Ue).multiplyScalar(.5),Ze=new _n,gn=[],Kn=[];Ze.position.copy(mn).sub(Se[4]),qt[4].add(Ze);for(let W of dt){let X=W.name.startsWith("fur"),q=X?ta(W):Ui(W,!0),xt=X?le:f(W.mat),Rt=Yt(new ds(q,xt));if(Rt.bind(Be,new Ht),je.add(Rt),W.name.endsWith("0")&&Kn.push(Rt),W.name.endsWith("1")&&gn.push(Rt),W.name==="cap"){gn.push(Rt);let _t=Yt(new Ye(q,xt));_t.position.copy(mn).negate(),Ze.add(_t)}}let E={m:Ze,rest:Ze.position.clone(),hh:(Ue.y-De.y)/2,on:!0,v:new V,w:new V,still:0,don:1,p0:new V,q0:new Pe,show(){let W=E.on&&E.don>=1;for(let X of gn)X.visible=W;for(let X of Kn)X.visible=!W;Ze.visible=!W&&je.visible}};p.push({id:y,u:Ot,hat:E,mode:"stand",A:new V,B:new V,vA:new V,vB:new V,tw:0,vt:0,f:0,t:0,rest:0,think:0,walk:0,gait:0,combo:0,lastHit:-9,look:null,la:0,lb:0,glare:0,gl:0,gn:null,bones:qt,base:On,root:je,s:1,ph:He(0,9),yaw:0,pit:0,vy:0,vp:0,ey:0,ep:0,gy:He(-.7,.7),gp:0,blink:He(1,4),bt:-1,mad:v[y]?.8:0,hit:9,hx:0,hz:0,alarm:0,wake:9e9,glance:0,tgt:new V,hd:new V})}let _=n.parentElement,w=0,M=0,A=0,S=0,x=!1,b=new V,P=new V,R={wide:[[-2.72,-.5],[-2.02,-.1],[-1.32,-.42],[-.66,.1],[.06,.4],[.82,.1],[1.5,-.38],[2.2,-.08]],tall:{lord:[.02,.5],guard:[-.7,.2],noble1:[.74,.16],tenant1:[-.38,-.55],merchant1:[.42,-.55],citizen0:[-1.1,-.6],citizen1:[1.14,-.6]}};function D(){let y=n.clientWidth,H=n.clientHeight,dt=Math.max(0,Math.round(n.getBoundingClientRect().top-_.getBoundingClientRect().top)),gt=Math.max(0,Math.round(_.getBoundingClientRect().bottom-n.getBoundingClientRect().bottom));if(!y||!H||y===w&&H===M&&dt+gt===A)return;w=y,M=H,A=dt+gt,r.style.cssText=`top:${-dt}px;height:${H+dt+gt}px`,a.setPixelRatio(S?1:Math.min(devicePixelRatio||1,s?1.75:2)),a.setSize(y,H+dt+gt,!1);let Ot=y/H;x=Ot<1.7,d.aspect=Ot,p.forEach((qt,Ne)=>{let Se=x?R.tall[qt.id]:R.wide[Ne];qt.root.visible=!!Se,qt.hat.show(),Se&&(qt.ox=Se[0],qt.oz=Se[1],(qt.x===void 0||qt.mode==="stand"&&qt.hat.on)&&(qt.x=Se[0],qt.z=Se[1]))});let le=x?1.5:1.36,Yt=Math.max(le/2/Math.tan(d.fov*Math.PI/360),x?1.8/2/Math.tan(d.fov*Math.PI/360)/Ot:0);b.set(0,x?.6:.56,0),P.set(b.x,x?1.5:1.02,Yt+(x?.35:.3)),d.setViewOffset(y,H,0,-dt,y,H+dt+gt),d.updateProjectionMatrix()}{let y=new ResizeObserver(D);y.observe(n),y.observe(_)}D();let N=new se(0,.1),L=new V,I=new vo,F=-9,B=0,z=new se,K=null,G=y=>{let H=r.getBoundingClientRect();N.set((y.clientX-H.left)/H.width*2-1,1-(y.clientY-H.top)/H.height*2),F=B};addEventListener("pointermove",G,{passive:!0}),addEventListener("pointerdown",G,{passive:!0});let $=()=>{I.setFromCamera(N,d);let y=null,H=9e9,dt=new Ii;for(let gt of p)if(gt.root.visible&&gt.mode!=="rush")for(let[Ot,le]of[[1,.29],[0,.31]]){st(gt)?dt.center.copy(Ot?gt.B:gt.A):dt.center.set(gt.root.position.x,Ot?.9:.45,gt.root.position.z),dt.radius=le;let Yt=I.ray.intersectSphere(dt,L);if(Yt){let qt=Yt.distanceTo(d.position);qt<H&&(H=qt,y={r:gt,head:!!Ot,x:Yt.x,y:Yt.y})}}return y},st=y=>y.mode==="held"||y.mode==="fly"||y.mode==="up",ut=!1,Pt=0,Z=0,rt=null,pt=null,It=0,Q=y=>Gm[y.id],vt={lord:"\u738B\u51A0",guard:"\u5934\u76D4",tenant0:"\u8349\u5E3D",tenant1:"\u515C\u5E3D"},Xt=y=>{ut=!0,e(y)},Lt=y=>{for(let H of p){if(H===y)continue;let dt=Math.hypot(H.x-y.x,H.z-y.z);H.look=y,H.la=B+.08+dt*.07,H.lb=H.la+He(.7,1.2),H.glare=H.lb+2.6}},Qt=y=>{let H=(v[y.id]||0)+1;return v[y.id]=H,f1(v),H},ue=(y,H,dt,gt)=>{let Ot=y.hat;Ot.on&&(Ot.on=!1,Ot.don=1,Ot.still=0,u.attach(Ot.m),Ot.v.set(H,dt,gt),Ot.w.set(He(-9,-3),He(-4,4),-H*3+He(-3,3)),y.think=B+He(1.6,2.6))},te=(y,H,dt,gt,Ot,le,Yt)=>{if(!st(y)){let qt=y.root.position;y.A.set(qt.x,Math.max(.2,qt.y+.2),qt.z),y.B.set(qt.x,y.A.y+.64,qt.z+.02),y.tw=y.root.rotation.y,y.f=0}y.mode="fly",y.t=0,y.rest=0,y.vA.set(H,dt,gt),y.vB.set(Ot,le,Yt),y.vt=He(-2,2)},Ae=y=>{Pt+=y,Pt>=10&&!Z&&!i&&Te()};function me(y){let H=y.r,dt=Qt(H);H.combo=B-H.lastHit<2.6?H.combo+1:1,H.lastHit=B,H.hit=0,H.hx=pn((H.root.position.x-y.x)*3,-1,1),Lt(H);let gt=vt[H.id]||"\u5E3D\u5B50",Ot=H.hx*1.5||He(-.5,.5);st(H)?(te(H,Ot*.6,1.6,-.4,Ot,2.6,-.8),Xt(`${Q(H)}\u90FD\u8EBA\u4E0B\u4E86\u4F60\u8FD8\u6253\uFF0C${dt} \u7B14\u4E86\u3002`)):y.head&&H.hat.on?(ue(H,Ot*1.3,He(3,3.8),He(-.7,.5)),Xt(`${Q(H)}\u7684${gt}\u98DE\u4E86\u3002`)):H.combo>1||!H.hat.on?(te(H,Ot*.2,.9,.5,Ot,1.5,-3),Xt(dt<4?`${Q(H)}\u88AB\u4F60\u6482\u5012\u4E86\u3002`:`${Q(H)}\u53C8\u88AB\u6482\u5012\u4E86\uFF0C${dt} \u7B14\u90FD\u8BB0\u7740\u3002`)):Xt(dt===1?`${Q(H)}\u8BB0\u4F4F\u4F60\u4E86\u3002`:`${Q(H)}\uFF1A\u53C8\u662F\u4F60\u3002`),Ae(1.3)}let Ce=new V,Zt=new V,We=()=>{let y=pt.h.r;pt.used=!0,!(y.mode==="rush"||Z)&&(te(y,0,0,0,0,0,0),y.mode="held",rt=y,y.hz=Math.max(y.B.z,.55),Ce.copy(y.B),Zt.set(0,0,0),y.hit=9,Qt(y),Lt(y),r.style.cursor="grabbing",Xt(`${Q(y)}\u88AB\u4F60\u62CE\u8D77\u6765\u4E86\u3002`))},J=()=>{let y=rt;if(rt=null,!y)return;r.style.cursor="",Zt.clampLength(0,6.5),y.mode="fly",y.t=0,y.rest=0;let H=Zt.length();y.vB.set(Zt.x,Zt.y,H>1?-1.1:0),y.vA.set(Zt.x*.65,Zt.y*.7,H>1?-1:0),y.vt=Zt.x*-1.2,It=0,y.thrown=H>1.6?B:-9,H>1.6?(Xt(`${Q(y)}\u98DE\u51FA\u53BB\u4E86\u3002`),Ae(1.6)):Ae(.4)};r.addEventListener("pointermove",y=>{if(rt||pt){if(pt&&!pt.used){let H=Math.abs(y.clientX-pt.x),dt=Math.abs(y.clientY-pt.y);Math.hypot(H,dt)>8&&(y.pointerType==="touch"&&dt>H?pt=null:We())}return}y.pointerType==="mouse"&&(r.style.cursor=$()?"grab":"")},{passive:!0}),r.addEventListener("pointerdown",y=>{if(y.button||Z)return;G(y);let H=$();if(!H)return;pt={h:H,x:y.clientX,y:y.clientY,used:!1};try{r.setPointerCapture(y.pointerId)}catch{}let dt=pt;setTimeout(()=>{pt===dt&&!dt.used&&We()},190)}),r.addEventListener("pointerup",y=>{let H=pt;if(pt=null,rt)return J();H&&!H.used&&!Z&&me(H.h)}),r.addEventListener("pointercancel",()=>{pt=null,J()}),r.addEventListener("touchmove",y=>{rt&&y.cancelable&&y.preventDefault()},{passive:!1}),r.addEventListener("contextmenu",y=>{(rt||pt)&&y.preventDefault()});let Et=document.createElement("div");Et.className="jail",Et.setAttribute("aria-hidden","true"),_.append(Et);let ne={lord:[0,.98,0],guard:[-.5,1.08,0],noble1:[.52,1.1,.02],tenant1:[-.92,1.4,0],merchant1:[.94,1.42,0],citizen0:[-.27,1.62,.24],citizen1:[.3,1.66,.25],tenant0:[-.7,1.75,.3]};function Te(){Z=B||.001,Pt=0,pt=null,J(),Xt(p.find(y=>y.id==="guard").mode==="stand"?"\u536B\u5175\uFF1A\u6309\u4F4F\u5B83\uFF01":"\u5168\u9547\uFF1A\u6309\u4F4F\u5B83\uFF01"),p.forEach(y=>{y.rd=y.id==="guard"?.45:.6+Math.abs(y.x)*.12+He(0,.12)})}let U=y=>{let H=B-Z,dt=U.n||0;if(H>2.5&&dt<1&&(U.n=1,Et.textContent="\u4F60\u88AB\u6309\u4F4F\u4E86\u3002",Et.classList.add("on")),H>4&&dt<2){U.n=2,Et.textContent="\u5173\u4E09\u5929\u3002";for(let gt of p){gt.mode="stand",gt.x=gt.ox,gt.z=gt.oz,gt.f=0,gt.yaw=gt.pit=gt.vy=gt.vp=0,gt.hit=9,gt.combo=0;let Ot=gt.hat;Ot.on=!0,Ot.don=1,gt.bones[4].add(Ot.m),Ot.m.position.copy(Ot.rest),Ot.m.quaternion.identity(),Ot.m.scale.setScalar(1)}}H>5.5&&(U.n=0,Z=0,Pt=0,Et.classList.remove("on"),Xt("\u653E\u4F60\u51FA\u6765\u4E86\u3002\u5B83\u4EEC\u53EF\u6CA1\u5FD8\u3002"))},Gt=0,at=p.filter(y=>v[y.id]),zt=new Pe,ct=new Vn,_e=new V,Ut=new V,Nt=(y,H,dt,gt,Ot)=>{ct.set(dt,gt,Ot),y.bones[H].quaternion.copy(y.base[H]).multiply(zt.setFromEuler(ct))};function C(y){B+=y;let H=B-F;z.x+=((H<4?N.x:Math.sin(B*.13)*.5)-z.x)*Math.min(1,y*2),z.y+=((H<4?pn(N.y,-1,1.5):0)-z.y)*Math.min(1,y*2);let dt=pn(-n.getBoundingClientRect().top/innerHeight,-1,1);d.position.set(P.x+z.x*.34,P.y-z.y*.1+Math.max(0,dt)*.5,P.z),d.lookAt(b),d.updateMatrixWorld(),I.setFromCamera(N,d);let gt=(2.1-I.ray.origin.z)/I.ray.direction.z;_e.copy(I.ray.direction).multiplyScalar(gt).add(I.ray.origin);let Ot=_e.clone();if(H>6&&Ot.set(d.position.x,d.position.y-.15-Math.max(0,dt)*1.4,d.position.z),Z&&U(),Pt=Math.max(0,Pt-y*.22),Gt>.001&&(Gt*=Math.exp(-y*7),d.position.x+=Math.sin(B*71)*Gt,d.position.y+=Math.cos(B*83)*Gt,d.updateMatrixWorld()),rt){I.setFromCamera(N,d);let le=(rt.hz-I.ray.origin.z)/I.ray.direction.z;_e.copy(I.ray.direction).multiplyScalar(le).add(I.ray.origin),_e.y=Math.max(_e.y,.3),Ut.copy(_e).sub(Ce),y>0&&Zt.lerp(Ut.divideScalar(y),1-Math.exp(-y*16)),Ce.copy(_e)}for(let le=Math.ceil(y/.0125),Yt=0;Yt<le;Yt++)O(y/le);for(let le of p)le.root.visible&&(tt(le,y),ht(le,y,Ot,H))}let T=.2,Y=.25,ot=.64,et=new V,mt=new V,it=new V,j=new Pe,nt=y=>(P.z-y)*Math.tan(d.fov*Math.PI/360)*d.aspect,yt=(y,H,dt)=>{let gt=Math.max(nt(y.z)-dt,.5);y.x>gt&&(y.x=gt,H.x>0&&(H.x*=-.45)),y.x<-gt&&(y.x=-gt,H.x<0&&(H.x*=-.45)),y.z>1.25&&(y.z=1.25,H.z=Math.min(0,H.z)),y.z<-1.3&&(y.z=-1.3,H.z=Math.max(0,H.z))},Dt=(y,H,dt,gt,Ot)=>{if(H.y>=gt)return;H.y=gt;let le=-dt.y;le>0&&(dt.y=le>.9?le*.34:0);let Yt=Math.exp(-Ot*(le>.9?14:7));dt.x*=Yt,dt.z*=Yt,y.vt*=Yt,le>2.6&&(y.hit=Math.min(y.hit,.12),le>3.2&&(Gt=Math.max(Gt,.012),ue(y,dt.x*.7+He(-.6,.6),He(1.6,2.6),dt.z*.6+He(-.3,.6))))};function O(y){for(let H of p){if(H.mode==="held"||H.mode==="fly"){let gt=H.mode==="held";et.copy(H.A),mt.copy(H.B),H.vA.y-=8.5*y,gt||(H.vB.y-=8.5*y),gt&&(it.copy(Ce).sub(H.B).multiplyScalar(18),it.clampLength(0,11),H.vB.copy(it),H.vA.multiplyScalar(Math.exp(-y*1.6))),H.A.addScaledVector(H.vA,y),H.B.addScaledVector(H.vB,y),it.copy(H.B).sub(H.A);let Ot=it.length()||1,le=(Ot-ot)/Ot;gt?H.A.addScaledVector(it,le):(H.A.addScaledVector(it,le*.5),H.B.addScaledVector(it,-le*.5)),y>0&&(H.vA.copy(H.A).sub(et).divideScalar(y),H.vB.copy(H.B).sub(mt).divideScalar(y)),Dt(H,H.A,H.vA,T,y),gt||Dt(H,H.B,H.vB,Y,y),gt||(yt(H.A,H.vA,.2),yt(H.B,H.vB,.2)),H.tw+=H.vt*y;for(let Yt of p){if(Yt===H||!Yt.root.visible||Yt.mode==="rush"||Yt.mode==="held")continue;let qt=st(Yt);for(let[Ne,Se,On]of[[H.A,H.vA,T],[H.B,H.vB,Y]])for(let je of[0,1]){qt?it.copy(je?Yt.B:Yt.A):it.set(Yt.root.position.x,je?.84:.3,Yt.root.position.z),it.subVectors(Ne,it);let Be=On+(je?.22:.2),De=it.length();if(De>Be||De<1e-4)continue;it.divideScalar(De);let Ue=Se.length(),tn=-Se.dot(it);if(!qt&&!gt&&Ue>1.5&&tn>.6){te(Yt,Se.x*.35,.7,Se.z*.35-.2,Se.x*.75,1.3,Se.z*.75-.5),Yt.hit=0,Yt.hx=0,Yt.thrown=H.thrown,Qt(Yt),Ue>2.6&&ue(Yt,Se.x*.5,He(2,3),He(-.4,.6)),Se.multiplyScalar(.72),B-H.thrown<3&&(It++,Ae(.8),Xt(It===1?`${Q(H)}\u649E\u5012\u4E86${Q(Yt)}\u3002`:`\u4E00\u4E0B\u6482\u5012 ${It} \u53EA\u3002`));break}qt&&Yt.mode==="fly"?((je?Yt.B:Yt.A).addScaledVector(it,-(Be-De)*.5),gt||Ne.addScaledVector(it,(Be-De)*.5),tn>0&&((je?Yt.vB:Yt.vA).addScaledVector(it,-tn*.5),gt||Se.addScaledVector(it,tn*.5))):gt||(Ne.addScaledVector(it,(Be-De)*.5),tn>0&&Se.addScaledVector(it,tn))}}}let dt=H.hat;if(!dt.on){let gt=dt.m.position;dt.v.y-=8.5*y,gt.addScaledVector(dt.v,y),yt(gt,dt.v,.12);let Ot=dt.w.length();Ot>.01&&dt.m.quaternion.premultiply(j.setFromAxisAngle(it.copy(dt.w).divideScalar(Ot),Ot*y)),it.set(0,1,0).applyQuaternion(dt.m.quaternion);let le=1-Math.abs(it.y),Yt=dt.hh+le*.1;if(gt.y<Yt){gt.y=Yt;let qt=-dt.v.y;qt>0&&(dt.v.y=qt>.6?qt*.42:0);let Ne=Math.exp(-y*(qt>.6?8:3.5));dt.v.x*=Ne,dt.v.z*=Ne,dt.w.multiplyScalar(Math.exp(-y*5)),j.setFromUnitVectors(it,et.set(0,it.y<0?-1:1,0)).multiply(dt.m.quaternion),dt.m.quaternion.slerp(j,1-Math.exp(-y*6))}dt.still=dt.v.length()<.25&&gt.y<Yt+.02?dt.still+y:0}}}function tt(y,H){if(y.t+=H,Z&&!(U.n>1)&&B-Z>.35&&(y.mode==="stand"||y.mode==="walk"||y.mode==="pick")&&(y.mode="rush",y.t=0,y.sx=y.x,y.sz=y.z),y.mode==="fly")y.rest=y.vA.length()+y.vB.length()<.5&&y.A.y<.3?y.rest+H:0,(y.rest>(Z?.1:.75)||y.t>7)&&(y.mode="up",y.t=0,y.B0=(y.B0||new V).copy(y.B).sub(y.A).normalize(),y.tw=Mt(y.tw));else if(y.mode==="up"){let gt=ft(.1,.85,y.t);it.copy(y.B0).lerp(et.set(0,1,0),gt),it.y<.02&&gt<.5&&(it.y=.02),it.normalize(),y.B.copy(y.A).addScaledVector(it,ot),y.A.y+=(T-y.A.y)*Math.min(1,H*8),y.t>.95&&(y.mode="stand",y.x=y.A.x,y.z=y.A.z,y.f=Mt(y.tw),y.think=B+He(.25,.7),y.combo=0,y.walk=0)}else if(y.mode==="stand"&&B>y.think&&!Z){let gt=Math.hypot(y.ox-y.x,y.oz-y.z)>.06;(!y.hat.on&&y.hat.still>.3||gt)&&(y.mode="walk",y.t=0)}if(y.mode==="walk"){let gt=y.hat,Ot=!gt.on&&gt.still>.1,le=Ot?gt.m.position.x:y.ox,Yt=Ot?gt.m.position.z:y.oz,qt=le-y.x,Ne=Yt-y.z,Se=Math.hypot(qt,Ne);if(Se<(Ot?.34:.03))Ot?(y.mode="pick",y.t=0):(y.x=le,y.z=Yt,y.mode="stand",y.think=B+.4);else{if(qt/=Se,Ne/=Se,y.t<7)for(let Ue of p){if(Ue===y||!Ue.root.visible)continue;let tn=y.x-(st(Ue)?Ue.A.x:Ue.x),mn=y.z-(st(Ue)?Ue.A.z:Ue.z),Ze=Math.hypot(tn,mn);if(Ze<.62&&Ze>.001&&Se>.4){let gn=(.62-Ze)/.62*2.2;qt+=tn/Ze*gn-mn/Ze*gn*.8,Ne+=mn/Ze*gn+tn/Ze*gn*.8}}let On=Math.hypot(qt,Ne)||1,je=Math.atan2(qt,Ne),Be=Mt(je-y.f);y.f+=pn(Be,-H*7,H*7);let De=Math.min(1,Se*4+.25)*.95*Math.max(0,Math.cos(Be));y.x+=qt/On*De*H,y.z+=Ne/On*De*H,y.walk+=(1-y.walk)*Math.min(1,H*8),y.gait+=H*11}}else if(y.mode==="pick"){let gt=y.hat;y.t>.42&&!gt.on&&(gt.on=!0,gt.don=0,y.bones[4].attach(gt.m),gt.p0.copy(gt.m.position),gt.q0.copy(gt.m.quaternion)),y.t>1&&(y.mode="stand",y.think=B+.25)}y.mode!=="walk"&&(y.walk*=Math.exp(-H*9),y.mode==="stand"&&Math.hypot(y.ox-y.x,y.oz-y.z)<.1&&(y.f+=Mt(-y.f)*Math.min(1,H*5)));let dt=y.hat;if(dt.show(),dt.on&&dt.don<1){dt.don=Math.min(1,dt.don+H/.5);let gt=ft(0,1,dt.don);dt.m.position.lerpVectors(dt.p0,dt.rest,gt),dt.m.position.y+=Math.sin(gt*Math.PI)*.16,dt.m.quaternion.copy(dt.q0).slerp(j.identity(),gt)}}function ht(y,H,dt,gt){let Ot=st(y),le=y.mode==="rush",Yt=le?1:Ot?0:v[y.id]?Math.min(1,.78+.06*v[y.id]):0,qt,Ne;if(Ot?y.hd.copy(y.B):y.hd.set(y.x,.86*y.s,y.z+.1),Ot)qt=Math.sin(B*7+y.ph)*.5,Ne=Math.sin(B*5.3+y.ph)*.25;else if(B<y.wake&&!(F>0))qt=y.gy+Math.sin(B*.5+y.ph)*.12,Ne=Math.sin(B*.37+y.ph)*.08;else{let ce=!le&&(rt&&rt!==y?rt:y.look&&y.look!==y&&y.look.mode==="fly"&&B>y.la?y.look:null);le?Ut.copy(d.position):!y.hat.on&&(y.mode==="walk"||y.mode==="pick")?Ut.copy(y.hat.m.position):ce?Ut.copy(ce.hd):y.look&&B>y.la&&B<y.lb?Ut.copy(y.look.hd):(Ut.copy(dt),!i&&gt>5&&(y.glance-=H)<0&&(y.glance=He(3,8),y.gl=B+He(.7,1.6),y.gn=p[Math.random()*p.length|0]),y.gl>B&&y.gn!==y&&y.gn.root.visible&&!Yt&&Ut.set(y.gn.x,.8,y.gn.z+.3));let ie=Ut.x-y.hd.x,xe=Ut.y-y.hd.y,qe=Ut.z-y.hd.z;qt=Mt(Math.atan2(ie,Math.abs(y.f)<.3?Math.max(.12,qe):qe)-y.f),Ne=-Math.atan2(xe,Math.hypot(ie,qe)+.35)}qt=pn(qt,-1.15,1.15),Ne=pn(Ne,-.42,.4);let Se=i?60:46,On=i?16:9.5;y.vy+=((qt*.86-y.yaw)*Se-y.vy*On)*H,y.vp+=((Ne*.8-y.pit)*Se-y.vp*On)*H,y.yaw+=y.vy*H,y.pit+=y.vp*H;let je=1-Math.exp(-H*22);y.ey+=(pn((qt-y.yaw)*.9,-.42,.42)-y.ey)*je,y.ep+=(pn((Ne-y.pit)*.9,-.3,.3)-y.ep)*je,y.u.uEye.value.set(y.ey,y.ep),(y.blink-=H)<0&&(y.blink=Math.random()<.15?.22:He(1.8,5.2),y.bt=0);let Be=0;y.bt>=0&&(y.bt+=H,Be=Math.sin(pn(y.bt/.17,0,1)*Math.PI),y.bt>.17&&(y.bt=-1)),y.hit+=H;let De=y.hit,Ue=De<1.4?Math.exp(-De*4.2):0;De<.5&&(Be=Math.max(Be,1-ft(.28,.5,De))),y.mode==="fly"&&y.rest>.05&&(Be=1),y.mode==="up"&&(Be=1-ft(.2,.5,y.t)),y.u.uLid.value=Be,y.u.uShut.value=pn((Be-.3)*3,0,1);let tn=B<y.glare&&B>y.lb?.55:0;y.mad+=(Math.max(De<.35||Ot?0:Yt,Ot?0:tn)-y.mad)*Math.min(1,H*7),y.u.uMad.value=y.mad;let mn=i?0:Math.sin(B*1.9+y.ph),Ze=i?0:Math.sin(B*.7+y.ph*2),gn=Ue*Math.cos(De*19),Kn=Math.sin(y.gait)*y.walk,E=Math.abs(Math.cos(y.gait))*y.walk,k=Kn*.75,W=-Kn*.75,X=Math.max(0,-Kn)*.7,q=Math.max(0,Kn)*.7,xt=0,Rt=0,_t=0,Tt=0,Wt=Kn*.07;if(Ot){it.copy(y.B).sub(y.A).normalize(),y.root.quaternion.setFromUnitVectors(et.set(0,1,0),it).multiply(j.setFromAxisAngle(et.set(0,1,0),y.tw)),y.root.position.copy(y.A).addScaledVector(it,-T),y.root.scale.setScalar(y.s);let ce=y.mode==="held"?1:y.mode==="up"?.25:pn((y.vA.length()+y.vB.length())*.25,0,1),ie=B*(y.mode==="held"?13:17)+y.ph;k=Math.sin(ie)*.8*ce-.15,W=-Math.sin(ie)*.8*ce-.15,X=(.35+.35*Math.cos(ie))*ce,q=(.35-.35*Math.cos(ie))*ce,Rt=-(.5+.5*Math.sin(ie*.9+1))*ce,_t=.9*ce+.25,xt=y.mode==="up"?Math.sin(pn(y.t/.95,0,1)*Math.PI)*.55:0,y.mode==="up"&&(k=W=-Math.sin(pn(y.t/.95,0,1)*Math.PI)*.9,X=q=-k*1.3)}else if(le){let ce=ne[y.id],ie=pn((y.t-y.rd+.35)/.8,0,1),xe=Math.tan(d.fov*Math.PI/360),qe=P.x+ce[0]*Math.min(1.25,ce[1]*xe*d.aspect*.95),Bt=P.z-ce[1],rn=ie*ie*(1.6-.6*ie),re=ft(.55,1,ie),Fi=P.y-.9+ce[2]-(x?.12:.02);ie>=1&&!y.slam&&(y.slam=1,y.st=B,Gt=Math.max(Gt,.03)),ie<1&&(y.slam=0);let Je=y.slam?Math.exp(-(B-y.st)*9)*Math.cos((B-y.st)*26):0;y.gait+=H*22*(1-re),y.x=y.sx+(qe-y.sx)*rn,y.z=y.sz+(Bt-y.sz)*rn,y.f=Mt(y.f)*Math.exp(-H*9),y.root.position.set(y.x,Math.abs(Math.sin(y.gait))*.05*(1-re)+Fi*re+Math.sin(re*Math.PI)*.12,y.z),y.root.rotation.set(.22*re*(ie<1?1:.6),y.f,ce[0]*-.18*re+Math.sin(B*9+y.ph)*.03*re),y.root.scale.set(1+Je*.14,1+Je*.1,1-Je*.35);let as=Math.sin(y.gait)*(1-re),ri=y.id==="lord"||y.id==="noble1"?.6:1.1;k=as*ri-.3*re,W=-as*ri-.3*re,X=.5*re,q=.5*re,Rt=-1.5*re-.4+as*.4,_t=.75*re}else{let ce=De<.42?Math.sin(De/.42*Math.PI)*.13:0,ie=1-Ue*.16*Math.cos(De*22),xe=y.mode==="pick"?Math.sin(pn(y.t/1,0,1)*Math.PI)**.7:0;xt=xe*1.05,Rt=-xe*1.1,k-=xe*.25,W-=xe*.25,X+=xe*.45,q+=xe*.45,y.root.position.set(y.x+y.hx*Ue*.1*(De<.05?De*20:1),ce+E*.025-xe*.05,y.z-Ue*.12*(De<.05?De*20:1)),y.root.scale.set(y.s*(2-ie)**.5,y.s*ie,y.s*(2-ie)**.5),Tt=(1-y.walk)*pn(-y.x*.1,-.32,.32)*(Math.abs(y.f)<.3?1:0)+y.yaw*.16,y.root.rotation.set(0,y.f+Tt,Wt)}Nt(y,0,0,0,Ze*.018),Nt(y,1,-gn*.2+mn*.008+xt*.3,0,-Ze*.012+gn*y.hx*.12),Nt(y,2,mn*.016-gn*.16+y.mad*.05+xt*.4,y.yaw*.06,-Wt*.6),Nt(y,3,y.pit*.3-mn*.008+y.mad*.05+xt*.3,(y.yaw-Tt)*.32,0),Nt(y,4,y.pit*.7-gn*.35-mn*.008,(y.yaw-Tt)*.66,Ze*.03-y.vy*.018+gn*y.hx*.35-Wt*.6);let $t=1+mn*.012;y.bones[2].scale.set($t,1,$t),y.bones[3].scale.set(1/$t,1,1/$t),y.bones[5].scale.copy(y.bones[3].scale),y.bones[7].scale.copy(y.bones[3].scale);let fe=Ue*.9+y.mad*.1,kt=Kn*.4;Nt(y,5,-mn*.03-fe*.5+Rt-kt,0,-fe*.7-_t),Nt(y,7,-mn*.03-fe*.5+Rt+kt,0,fe*.7+_t),Nt(y,6,-fe*.6-y.mad*.22+Rt*.4,0,0),Nt(y,8,-fe*.6-y.mad*.22+Rt*.4,0,0),Nt(y,9,k,0,0),Nt(y,12,W,0,0),Nt(y,10,X,0,0),Nt(y,13,q,0,0);let ge=Ot?1.6:1;for(let ce=15;ce<22;ce++)Nt(y,ce,Ue*.12,i?0:Math.sin(B*(1.5+y.mad*3.2+(Ot?5:0))+y.ph-(ce-15)*.55)*(.1+y.mad*.07)*ge,0)}let ft=(y,H,dt)=>(dt=pn((dt-y)/(H-y),0,1),dt*dt*(3-2*dt)),Mt=y=>Math.atan2(Math.sin(y),Math.cos(y)),bt=!0,Jt=!0,lt=0,ae=!1,Vt=y=>{if(!bt||!Jt){ae=!1;return}requestAnimationFrame(Vt);let H=Math.max(0,Math.min(.05,(y-lt)/1e3));if(lt=y,C(H),C.n=(C.n||0)+1,a.render(u,d),At+=H,++he===45){let dt=At/he;At=he=0,Xe++&&dt>.034&&S<2&&(++S===1?(a.setPixelRatio(1),a.setSize(w,M+A,!1)):m.castShadow=!1)}},At=0,he=0,Xe=0,bn=()=>{bt&&Jt&&!ae&&(ae=!0,lt=performance.now(),requestAnimationFrame(Vt))};return new IntersectionObserver(y=>{Jt=y[0].isIntersecting,bn()}).observe(n),document.addEventListener("visibilitychange",()=>{bt=!document.hidden,bn()}),r.addEventListener("webglcontextlost",()=>{n.classList.remove("live"),r.remove()}),await l.ready(),C(.016),a.render(u,d),n.append(r),n.classList.add("live"),p.forEach(y=>{y.wake=B+1.1+Math.abs(y.x-.12)*.16+He(0,.06)}),setTimeout(()=>ut||e(at.length===p.length?"\u5168\u9547\u90FD\u8FD8\u8BB0\u7740\u4F60\u7684\u4EC7\u3002":at.length?`${Gm[at[0].id]}${at.length>1?`\u548C\u53E6\u5916 ${at.length-1} \u53EA`:""}\u8FD8\u8BB0\u7740\u4F60\u4E0A\u56DE\u5E72\u7684\u4E8B\u3002`:"\u70B9\u4E00\u4E0B\u662F\u63CD\uFF0C\u6309\u4F4F\u80FD\u62CE\u8D77\u6765\u6254\u3002\u5B83\u4EEC\u90FD\u8BB0\u4EC7\u3002"),at.length?1500:2600),bn(),{hero:_,run:Te,heat:()=>Pt,step:(y,H=1)=>{for(;H--;)C(y);a.render(u,d)},rats:p,cam:d,stop(){bt=!1},cv:r,mouse:(y,H)=>{N.set(y,H),F=B},frames:()=>C.n||0}}export{l1 as preview,a1 as previewItem,nT as start,c1 as wardrobe};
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
