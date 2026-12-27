var $h=0,sc=1,Jh=2;var vs=1,Kh=2,ar=3,yi=0,yn=1,kt=2,xs=0,or=1,Jr=2,rc=3,ac=4,Qh=5;var _s=100,jh=101,eu=102,tu=103,nu=104,iu=200,su=201,ru=202,au=203,oc=204,lc=205,ou=206,lu=207,cu=208,hu=209,uu=210,fu=211,du=212,pu=213,mu=214,Wa=0,Xa=1,qa=2,qs=3,Ya=4,Za=5,$a=6,Ja=7,yo=0,gu=1,vu=2,Kn=0,cc=1,hc=2,uc=3,fc=4,dc=5,pc=6,mc=7,Zl="attached",xu="detached",gc=300,Bi=301,ts=302,Kr=303,Qr=304,Di=1e3,Yn=1001,Ka=1002,Ft=1003,Mo=1004;var vc=1005;var en=1006,_u=1007;var On=1008;var Tn=1009,xc=1010,_c=1011,lr=1012,So=1013,si=1014,Bn=1015,ri=1016,bo=1017,wo=1018,ys=1020,yc=35902,Mc=35899,Sc=1021,bc=1022,Mn=1023,xi=1026,Mi=1027,wc=1028,Ao=1029,ns=1030,To=1031;var Eo=1033,jr=33776,ea=33777,ta=33778,na=33779,Ro=35840,Co=35841,Po=35842,Io=35843,Lo=36196,Do=37492,No=37496,Uo=37488,Fo=37489,ia=37490,Oo=37491,Bo=37808,zo=37809,ko=37810,Vo=37811,Go=37812,Ho=37813,Wo=37814,Xo=37815,qo=37816,Yo=37817,Zo=37818,$o=37819,Jo=37820,Ko=37821,Qo=36492,jo=36494,el=36495,tl=36283,nl=36284,sa=36285,il=36286;var Er=2300,Qa=2301,Va=2302,$l=2303,Jl=2400,Kl=2401,Ql=2402;var yu=3200;var ra=0,Mu=1,zn="",fn="srgb",Rr="srgb-linear",Cr="linear",Et="srgb";var Ga=7680;var Su=519,bu=512,wu=513,Au=514,Ac=515,Tu=516,Eu=517,Tc=518,Ec=519,Ru=35044,Rc=35048;var Cc="300 es",Zn=2e3,Ys=2001;function ed(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var td={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(td.Float16Array=Float16Array);function nd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cu(){let i=Zs("canvas");return i.style.display="block",i}var mh={},$s=null;function Pc(...i){let e="THREE."+i.shift();$s?$s("log",e,...i):console.log(e,...i)}function Pu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=Pu(i);let e="THREE."+i.shift();if($s)$s("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=Pu(i);let e="THREE."+i.shift();if($s)$s("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function vi(...i){let e=i.join(" ");e in mh||(mh[e]=!0,Je(...i))}function Iu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Lu={[Wa]:Wa,[qa]:$a,[Ya]:Ya,[qs]:Za,[Xa]:Xa,[$a]:qa,[Ja]:Ja,[Za]:qs},_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sl=Math.PI/180,ja=180/Math.PI;function cr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function id(i,e){return(i%e+e)%e}function bl(i,e,t){return(1-t)*i+t*e}function sl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ic(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function rd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Fc=class Fc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fc.prototype.isVector2=!0;var Ke=Fc,tn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],u=n[s+3],h=r[a+0],v=r[a+1],x=r[a+2],y=r[a+3];if(u!==y||l!==h||c!==v||f!==x){let m=l*h+c*v+f*x+u*y;m<0&&(h=-h,v=-v,x=-x,y=-y,m=-m);let g=1-o;if(m<.9995){let T=Math.acos(m),R=Math.sin(T);g=Math.sin(g*T)/R,o=Math.sin(o*T)/R,l=l*g+h*o,c=c*g+v*o,f=f*g+x*o,u=u*g+y*o}else{l=l*g+h*o,c=c*g+v*o,f=f*g+x*o,u=u*g+y*o;let T=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=T,c*=T,f*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],u=r[a],h=r[a+1],v=r[a+2],x=r[a+3];return e[t]=o*x+f*u+l*v-c*h,e[t+1]=l*x+f*h+c*u-o*v,e[t+2]=c*x+f*v+o*h-l*u,e[t+3]=f*x-o*u-l*h-c*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),u=o(r/2),h=l(n/2),v=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*f*u+c*v*x,this._y=c*v*u-h*f*x,this._z=c*f*x+h*v*u,this._w=c*f*u-h*v*x;break;case"YXZ":this._x=h*f*u+c*v*x,this._y=c*v*u-h*f*x,this._z=c*f*x-h*v*u,this._w=c*f*u+h*v*x;break;case"ZXY":this._x=h*f*u-c*v*x,this._y=c*v*u+h*f*x,this._z=c*f*x+h*v*u,this._w=c*f*u-h*v*x;break;case"ZYX":this._x=h*f*u-c*v*x,this._y=c*v*u+h*f*x,this._z=c*f*x-h*v*u,this._w=c*f*u+h*v*x;break;case"YZX":this._x=h*f*u+c*v*x,this._y=c*v*u+h*f*x,this._z=c*f*x-h*v*u,this._w=c*f*u-h*v*x;break;case"XZY":this._x=h*f*u-c*v*x,this._y=c*v*u-h*f*x,this._z=c*f*x+h*v*u,this._w=c*f*u+h*v*x;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],u=t[10],h=n+o+u;if(h>0){let v=.5/Math.sqrt(h+1);this._w=.25/v,this._x=(f-l)*v,this._y=(r-c)*v,this._z=(a-s)*v}else if(n>o&&n>u){let v=2*Math.sqrt(1+n-o-u);this._w=(f-l)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+c)/v}else if(o>u){let v=2*Math.sqrt(1+o-n-u);this._w=(r-c)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(l+f)/v}else{let v=2*Math.sqrt(1+u-n-o);this._w=(a-s)/v,this._x=(r+c)/v,this._y=(l+f)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Oc=class Oc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),f=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*f,this.y=n+l*f+o*c-r*u,this.z=s+l*u+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wl.copy(this).projectOnVector(e),this.sub(wl)}reflect(e){return this.sub(wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Oc.prototype.isVector3=!0;var O=Oc,wl=new O,gh=new tn,Bc=class Bc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],v=n[5],x=n[8],y=s[0],m=s[3],g=s[6],T=s[1],R=s[4],E=s[7],P=s[2],A=s[5],p=s[8];return r[0]=a*y+o*T+l*P,r[3]=a*m+o*R+l*A,r[6]=a*g+o*E+l*p,r[1]=c*y+f*T+u*P,r[4]=c*m+f*R+u*A,r[7]=c*g+f*E+u*p,r[2]=h*y+v*T+x*P,r[5]=h*m+v*R+x*A,r[8]=h*g+v*E+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*a-o*c,h=o*l-f*r,v=c*r-a*l,x=t*u+n*h+s*v;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=u*y,e[1]=(s*c-f*n)*y,e[2]=(o*n-s*a)*y,e[3]=h*y,e[4]=(f*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=v*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Al.makeScale(e,t)),this}rotate(e){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Al.makeRotation(-e)),this}translate(e,t){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Bc.prototype.isMatrix3=!0;var rt=Bc,Al=new rt,vh=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xh=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ad(){let i={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rr]:{primaries:e,whitePoint:n,transfer:Cr,toXYZ:vh,fromXYZ:xh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:vh,fromXYZ:xh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}var dt=ad();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Is,eo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Is===void 0&&(Is=Zs("canvas")),Is.width=e.width,Is.height=e.height;let s=Is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},od=0,Js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tl(s[a].image)):r.push(Tl(s[a]))}else r=Tl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var ld=0,El=new O,nn=class i extends _i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=en,a=On,o=Mn,l=Tn,c=i.DEFAULT_ANISOTROPY,f=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=cr(),this.name="",this.source=new Js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(El).x}get height(){return this.source.getSize(El).y}get depth(){return this.source.getSize(El).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Di:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Di:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=gc;nn.DEFAULT_ANISOTROPY=1;var zc=class zc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],f=l[4],u=l[8],h=l[1],v=l[5],x=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+y)<.1&&Math.abs(x+m)<.1&&Math.abs(c+v+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,E=(v+1)/2,P=(g+1)/2,A=(f+h)/4,p=(u+y)/4,b=(x+m)/4;return R>E&&R>P?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=A/n,r=p/n):E>P?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=A/s,r=b/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=p/r,s=b/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-x)*(m-x)+(u-y)*(u-y)+(h-f)*(h-f));return Math.abs(T)<.001&&(T=1),this.x=(m-x)/T,this.y=(u-y)/T,this.z=(h-f)/T,this.w=Math.acos((c+v+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zc.prototype.isVector4=!0;var et=zc,to=class extends _i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Js(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends to{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pr=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var no=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _o=class _o{constructor(e,t,n,s,r,a,o,l,c,f,u,h,v,x,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,f,u,h,v,x,y,m)}set(e,t,n,s,r,a,o,l,c,f,u,h,v,x,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=u,g[14]=h,g[3]=v,g[7]=x,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _o().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),a=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=a*f,v=a*u,x=o*f,y=o*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=v+x*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=x+v*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*f,v=l*u,x=c*f,y=c*u;t[0]=h+y*o,t[4]=x*o-v,t[8]=a*c,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=v*o-x,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*f,v=l*u,x=c*f,y=c*u;t[0]=h-y*o,t[4]=-a*u,t[8]=x+v*o,t[1]=v+x*o,t[5]=a*f,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*f,v=a*u,x=o*f,y=o*u;t[0]=l*f,t[4]=x*c-v,t[8]=h*c+y,t[1]=l*u,t[5]=y*c+h,t[9]=v*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,v=a*c,x=o*l,y=o*c;t[0]=l*f,t[4]=y-h*u,t[8]=x*u+v,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=v*u+x,t[10]=h-y*u}else if(e.order==="XZY"){let h=a*l,v=a*c,x=o*l,y=o*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=h*u+y,t[5]=a*f,t[9]=v*u-x,t[2]=x*u-v,t[6]=o*f,t[10]=y*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cd,e,hd)}lookAt(e,t,n){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Wi.crossVectors(n,In),Wi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Wi.crossVectors(n,In)),Wi.normalize(),ma.crossVectors(In,Wi),s[0]=Wi.x,s[4]=ma.x,s[8]=In.x,s[1]=Wi.y,s[5]=ma.y,s[9]=In.y,s[2]=Wi.z,s[6]=ma.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],v=n[13],x=n[2],y=n[6],m=n[10],g=n[14],T=n[3],R=n[7],E=n[11],P=n[15],A=s[0],p=s[4],b=s[8],N=s[12],L=s[1],k=s[5],Y=s[9],F=s[13],G=s[2],J=s[6],Q=s[10],V=s[14],te=s[3],K=s[7],ne=s[11],ce=s[15];return r[0]=a*A+o*L+l*G+c*te,r[4]=a*p+o*k+l*J+c*K,r[8]=a*b+o*Y+l*Q+c*ne,r[12]=a*N+o*F+l*V+c*ce,r[1]=f*A+u*L+h*G+v*te,r[5]=f*p+u*k+h*J+v*K,r[9]=f*b+u*Y+h*Q+v*ne,r[13]=f*N+u*F+h*V+v*ce,r[2]=x*A+y*L+m*G+g*te,r[6]=x*p+y*k+m*J+g*K,r[10]=x*b+y*Y+m*Q+g*ne,r[14]=x*N+y*F+m*V+g*ce,r[3]=T*A+R*L+E*G+P*te,r[7]=T*p+R*k+E*J+P*K,r[11]=T*b+R*Y+E*Q+P*ne,r[15]=T*N+R*F+E*V+P*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],h=e[10],v=e[14],x=e[3],y=e[7],m=e[11],g=e[15],T=l*v-c*h,R=o*v-c*u,E=o*h-l*u,P=a*v-c*f,A=a*h-l*f,p=a*u-o*f;return t*(y*T-m*R+g*E)-n*(x*T-m*P+g*A)+s*(x*R-y*P+g*p)-r*(x*E-y*A+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],h=e[10],v=e[11],x=e[12],y=e[13],m=e[14],g=e[15],T=t*o-n*a,R=t*l-s*a,E=t*c-r*a,P=n*l-s*o,A=n*c-r*o,p=s*c-r*l,b=f*y-u*x,N=f*m-h*x,L=f*g-v*x,k=u*m-h*y,Y=u*g-v*y,F=h*g-v*m,G=T*F-R*Y+E*k+P*L-A*N+p*b;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/G;return e[0]=(o*F-l*Y+c*k)*J,e[1]=(s*Y-n*F-r*k)*J,e[2]=(y*p-m*A+g*P)*J,e[3]=(h*A-u*p-v*P)*J,e[4]=(l*L-a*F-c*N)*J,e[5]=(t*F-s*L+r*N)*J,e[6]=(m*E-x*p-g*R)*J,e[7]=(f*p-h*E+v*R)*J,e[8]=(a*Y-o*L+c*b)*J,e[9]=(n*L-t*Y-r*b)*J,e[10]=(x*A-y*E+g*T)*J,e[11]=(u*E-f*A-v*T)*J,e[12]=(o*N-a*k-l*b)*J,e[13]=(t*k-n*N+s*b)*J,e[14]=(y*R-x*P-m*T)*J,e[15]=(f*P-u*R+h*T)*J,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,u=o+o,h=r*c,v=r*f,x=r*u,y=a*f,m=a*u,g=o*u,T=l*c,R=l*f,E=l*u,P=n.x,A=n.y,p=n.z;return s[0]=(1-(y+g))*P,s[1]=(v+E)*P,s[2]=(x-R)*P,s[3]=0,s[4]=(v-E)*A,s[5]=(1-(h+g))*A,s[6]=(m+T)*A,s[7]=0,s[8]=(x+R)*p,s[9]=(m-T)*p,s[10]=(1-(h+y))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ls.set(s[0],s[1],s[2]).length(),o=Ls.set(s[4],s[5],s[6]).length(),l=Ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ei.copy(this);let c=1/a,f=1/o,u=1/l;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=f,ei.elements[5]*=f,ei.elements[6]*=f,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Zn,l=!1){let c=this.elements,f=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),v=(n+s)/(n-s),x,y;if(l)x=r/(a-r),y=a*r/(a-r);else if(o===Zn)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ys)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=v,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Zn,l=!1){let c=this.elements,f=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),v=-(n+s)/(n-s),x,y;if(l)x=1/(a-r),y=a/(a-r);else if(o===Zn)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ys)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=v,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};_o.prototype.isMatrix4=!0;var ft=_o,Ls=new O,ei=new ft,cd=new O(0,0,0),hd=new O(1,1,1),Wi=new O,ma=new O,In=new O,_h=new ft,yh=new tn,$n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],u=s[2],h=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,v),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,v),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,v),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _h.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_h,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yh.setFromEuler(this),this.setFromQuaternion(yh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ud=0,Mh=new O,Ds=new tn,Ei=new ft,ga=new O,Mr=new O,fd=new O,dd=new tn,Sh=new O(1,0,0),bh=new O(0,1,0),wh=new O(0,0,1),Ah={type:"added"},pd={type:"removed"},Ns={type:"childadded",child:null},Rl={type:"childremoved",child:null},Cl=!0,Pl=!0,xn=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new $n,n=new tn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new rt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Cl,this.matrixWorldAutoUpdate=Pl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(Sh,e)}rotateY(e){return this.rotateOnAxis(bh,e)}rotateZ(e){return this.rotateOnAxis(wh,e)}translateOnAxis(e,t){return Mh.copy(e).applyQuaternion(this.quaternion),this.position.add(Mh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sh,e)}translateY(e){return this.translateOnAxis(bh,e)}translateZ(e){return this.translateOnAxis(wh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ga.copy(e):ga.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Mr,ga,this.up):Ei.lookAt(ga,Mr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(Ei),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ah),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pd),Rl.child=e,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ah),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,fd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,dd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),h=a(e.skeletons),v=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),v.length>0&&(n.animations=v),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pl=e}};xn.DEFAULT_UP=new O(0,1,0);var an=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},md={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),v=.02,x=.005;c.inputState.pinching&&h>v+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=v-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(md)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},cs={h:0,s:0,l:0};function Il(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var lt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=id(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Il(a,r,e+1/3),this.g=Il(a,r,e),this.b=Il(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=fn){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let n=Du[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return dt.workingToColorSpace(un.copy(this),e),Math.round(pt(un.r*255,0,255))*65536+Math.round(pt(un.g*255,0,255))*256+Math.round(pt(un.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=fn){dt.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(cs),ti.s===0&&(ti.h=cs.h),cs.s===0&&(cs.h=ti.h);let n=bl(ti.h,cs.h,t),s=bl(ti.s,cs.s,t),r=bl(ti.l,cs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new lt;lt.NAMES=Du;var Ir=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ni=new O,Ri=new O,Ll=new O,Ci=new O,Us=new O,Fs=new O,Th=new O,Dl=new O,Nl=new O,Ul=new O,Fl=new et,Ol=new et,Bl=new et,Lr=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ni.subVectors(s,t),Ri.subVectors(n,t),Ll.subVectors(e,t);let a=ni.dot(ni),o=ni.dot(Ri),l=ni.dot(Ll),c=Ri.dot(Ri),f=Ri.dot(Ll),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,v=(c*l-o*f)*h,x=(a*f-o*l)*h;return r.set(1-v-x,x,v)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(a,Ci.y),l.addScaledVector(o,Ci.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Fl.setScalar(0),Ol.setScalar(0),Bl.setScalar(0),Fl.fromBufferAttribute(e,t),Ol.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Fl,r.x),a.addScaledVector(Ol,r.y),a.addScaledVector(Bl,r.z),a}static isFrontFacing(e,t,n,s){return ni.subVectors(n,t),Ri.subVectors(e,t),ni.cross(Ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ni.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Us.subVectors(s,n),Fs.subVectors(r,n),Dl.subVectors(e,n);let l=Us.dot(Dl),c=Fs.dot(Dl);if(l<=0&&c<=0)return t.copy(n);Nl.subVectors(e,s);let f=Us.dot(Nl),u=Fs.dot(Nl);if(f>=0&&u<=f)return t.copy(s);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(n).addScaledVector(Us,a);Ul.subVectors(e,r);let v=Us.dot(Ul),x=Fs.dot(Ul);if(x>=0&&v<=x)return t.copy(r);let y=v*c-l*x;if(y<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(Fs,o);let m=f*x-v*u;if(m<=0&&u-f>=0&&v-x>=0)return Th.subVectors(r,s),o=(u-f)/(u-f+(v-x)),t.copy(s).addScaledVector(Th,o);let g=1/(m+y+h);return a=y*g,o=h*g,t.copy(n).addScaledVector(Us,a).addScaledVector(Fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ni=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Sr),xa.subVectors(this.max,Sr),Os.subVectors(e.a,Sr),Bs.subVectors(e.b,Sr),zs.subVectors(e.c,Sr),!zl(gd,Os,Bs,zs,xa)))return!1;Xi.subVectors(Bs,Os),qi.subVectors(zs,Bs),hs.subVectors(Os,zs);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-hs.z,hs.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,hs.z,0,-hs.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-hs.y,hs.x,0];return zl(t,Os,Bs,zs,xa)?(_a.crossVectors(Xi,qi),t=[_a.x,_a.y,_a.z],zl(t,Os,Bs,zs,xa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new O,new O,new O,new O,new O,new O,new O,new O],ii=new O,va=new Ni,Os=new O,Bs=new O,zs=new O,Xi=new O,qi=new O,hs=new O,Sr=new O,xa=new O,_a=new O,us=new O,gd=[1,0,0,0,1,0,0,0,1];function zl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){us.fromArray(i,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),f=n.dot(us);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Wt=new O,ya=new Ke,vd=0,Ct=class extends _i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ru,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?Ic(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rd(e,this.array)}};var Dr=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Nr=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Bt=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},xd=new Ni,br=new O,kl=new O,Jn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(kl)),this.expandByPoint(br.copy(e.center).sub(kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_d=0,qn=new ft,Vl=new xn,ks=new O,Ln=new Ni,wr=new Ni,mi=new O,Ma=new O,Sa=new O,pn=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ed(e)?Nr:Dr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Vl.lookAt(e),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ma.addVectors(this.boundingBox.min,Ln.min),Sa.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Ma),this.boundingBox.expandByPoint(Sa)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ma.addVectors(Ln.min,wr.min),Sa.addVectors(Ln.max,wr.max),Ln.expandByPoint(Ma),Ln.expandByPoint(Sa)):(Ln.expandByPoint(wr.min),Ln.expandByPoint(wr.max))}Ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)mi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(mi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)mi.fromBufferAttribute(o,c),l&&(ks.fromBufferAttribute(e,c),mi.add(ks)),s=Math.max(s,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ct(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new O,l[N]=new O;let f=new O,u=new O,h=new O,v=new Ke,x=new Ke,y=new Ke,m=new O,g=new O;function T(N,L,k){c[N]=c[L]=c[k]=1,f.fromBufferAttribute(n,N),u.fromBufferAttribute(n,L),h.fromBufferAttribute(n,k),v.fromBufferAttribute(r,N),x.fromBufferAttribute(r,L),y.fromBufferAttribute(r,k),u.sub(f),h.sub(f),x.sub(v),y.sub(v);let Y=1/(x.x*y.y-y.x*x.y);isFinite(Y)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(h,-x.y).multiplyScalar(Y),g.copy(h).multiplyScalar(x.x).addScaledVector(u,-y.x).multiplyScalar(Y),o[N].add(m),o[L].add(m),o[k].add(m),l[N].add(g),l[L].add(g),l[k].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let N=0,L=R.length;N<L;++N){let k=R[N],Y=k.start,F=k.count;for(let G=Y,J=Math.min(e.count,Y+F);G<J;G+=3)T(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let E=new O,P=new O,A=new O,p=new O;function b(N){A.fromBufferAttribute(s,N),p.copy(A);let L=o[N];E.copy(L),E.sub(A.multiplyScalar(A.dot(L))).normalize(),E.lengthSq()===0&&(Math.abs(p.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(p,E).normalize()),P.crossVectors(p,L);let Y=P.dot(l[N])<0?-1:1;a.setXYZW(N,E.x,E.y,E.z,Y)}for(let N=0,L=n.count;N<L;++N)c[N]&&b(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,v=n.count;h<v;h++)n.setXYZ(h,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,f=new O,u=new O;if(e)for(let h=0,v=e.count;h<v;h+=3){let x=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(f),l.add(f),c.add(f),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,v=t.count;h<v;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mi.fromBufferAttribute(e,t),mi.normalize(),e.setXYZ(t,mi.x,mi.y,mi.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,u=o.normalized,h=new c.constructor(l.length*f),v=0,x=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?v=l[y]*o.data.stride+o.offset:v=l[y]*f;for(let g=0;g<f;g++)h[x++]=c[v++]}return new Ct(h,f,u)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,u=c.length;f<u;f++){let h=c[f],v=e(h,n);l.push(v)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let v=c[u];f.push(v.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],u=r[c];for(let h=0,v=u.length;h<v;h++)f.push(u[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gl=new O,yd=new O,Md=new rt,Dn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gl.subVectors(n,t).cross(yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Gl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Md.getNormalMatrix(e),s=this.coplanarPoint(Gl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sd=0,Ui=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=or,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=lc,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ii=new O,Hl=new O,ba=new O,wa=new O,js=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hl.copy(e).add(t).multiplyScalar(.5),ba.copy(t).sub(e).normalize(),wa.copy(this.origin).sub(Hl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ba),o=wa.dot(this.direction),l=-wa.dot(ba),c=wa.lengthSq(),f=Math.abs(1-a*a),u,h,v,x;if(f>0)if(u=a*l-o,h=a*o-l,x=r*f,u>=0)if(h>=-x)if(h<=x){let y=1/f;u*=y,h*=y,v=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),v=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),v=-u*u+h*(h+2*l)+c;else h<=-x?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),v=-u*u+h*(h+2*l)+c):h<=x?(u=0,h=Math.min(Math.max(-r,-l),r),v=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),v=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),v=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Hl).addScaledVector(ba,h),v}intersectSphere(e,t){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),f>=0?(r=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,u=e.x-a.x,h=e.y-a.y,v=e.z-a.z,x=t.x-a.x,y=t.y-a.y,m=t.z-a.z,g=n.x-a.x,T=n.y-a.y,R=n.z-a.z,E=Math.abs(l),P=Math.abs(c),A=Math.abs(f),p,b,N,L,k,Y,F,G,J,Q,V,te;if(E>=P&&E>=A?(N=l,Y=u,J=x,te=g,l>=0?(p=c,b=f,L=h,k=v,F=y,G=m,Q=T,V=R):(p=f,b=c,L=v,k=h,F=m,G=y,Q=R,V=T)):P>=A?(N=c,Y=h,J=y,te=T,c>=0?(p=f,b=l,L=v,k=u,F=m,G=x,Q=R,V=g):(p=l,b=f,L=u,k=v,F=x,G=m,Q=g,V=R)):(N=f,Y=v,J=m,te=R,f>=0?(p=l,b=c,L=u,k=h,F=x,G=y,Q=g,V=T):(p=c,b=l,L=h,k=u,F=y,G=x,Q=T,V=g)),N===0)return null;let K=p/N,ne=b/N,ce=1/N,d=L-K*Y,Ge=k-ne*Y,ie=F-K*J,Ae=G-ne*J,Ie=Q-K*te,Ue=V-ne*te,Te=Ie*Ae-Ue*ie,We=d*Ue-Ge*Ie,fe=ie*Ge-Ae*d;if(s){if(Te<0||We<0||fe<0)return null}else if((Te<0||We<0||fe<0)&&(Te>0||We>0||fe>0))return null;let ze=Te+We+fe;if(ze===0)return null;let nt=ce*(Te*Y+We*J+fe*te);return(ze>0?nt<0:nt>0)?null:this.at(nt/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},io=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Eh=new ft,fs=new js,Aa=new Jn,Rh=new O,Ta=new O,Ea=new O,Ra=new O,Ch=new O,Ph=new O,Ih=new O,Ca=new Ke,Pa=new Ke,Ia=new Ke,Wl=new et,La=new et,Lh=new O,Da=new O,yt=class extends xn{constructor(e=new pn,t=new io){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){La.setScalar(0);for(let c=0,f=a.length;c<f;c++){let u=l[c];u!==0&&(Wl.fromBufferAttribute(a[c],t),o?La.addScaledVector(Wl,u):La.addScaledVector(Wl.sub(n),u))}n.add(La)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(Aa.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Aa,Rh)===null||fs.origin.distanceToSquared(Rh)>(e.far-e.near)**2))&&(Eh.copy(r).invert(),fs.copy(e.ray).applyMatrix4(Eh),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,v=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=h.length;x<y;x++){let m=h[x],g=a[m.materialIndex],T=Math.max(m.start,v.start),R=Math.min(o.count,Math.min(m.start+m.count,v.start+v.count));for(let E=T,P=R;E<P;E+=3){let A=o.getX(E),p=o.getX(E+1),b=o.getX(E+2);s=Na(this,g,e,n,c,f,u,A,p,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,v.start),y=Math.min(o.count,v.start+v.count);for(let m=x,g=y;m<g;m+=3){let T=o.getX(m),R=o.getX(m+1),E=o.getX(m+2);s=Na(this,a,e,n,c,f,u,T,R,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=h.length;x<y;x++){let m=h[x],g=a[m.materialIndex],T=Math.max(m.start,v.start),R=Math.min(l.count,Math.min(m.start+m.count,v.start+v.count));for(let E=T,P=R;E<P;E+=3){let A=E,p=E+1,b=E+2;s=Na(this,g,e,n,c,f,u,A,p,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,v.start),y=Math.min(l.count,v.start+v.count);for(let m=x,g=y;m<g;m+=3){let T=m,R=m+1,E=m+2;s=Na(this,a,e,n,c,f,u,T,R,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function bd(i,e,t,n,s,r,a,o){let l;if(e.side===yn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===yi,o),l===null)return null;Da.copy(o),Da.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Da);return c<t.near||c>t.far?null:{distance:c,point:Da.clone(),object:i}}function Na(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ta),i.getVertexAttribute("position",l,Ea),i.getVertexAttribute("position",c,Ra);let f=bd(i,e,t,n,Ta,Ea,Ra,Lh);if(f){let u=new O;Lr.getBarycoord(Lh,Ta,Ea,Ra,u),s&&(i.getVertexAttribute("uv",o,Ca),i.getVertexAttribute("uv",l,Pa),i.getVertexAttribute("uv",c,Ia),f.uv=new Ke().addScaledVector(Ca,u.x).addScaledVector(Pa,u.y).addScaledVector(Ia,u.z)),r&&(i.getVertexAttribute("uv1",o,Ca),i.getVertexAttribute("uv1",l,Pa),i.getVertexAttribute("uv1",c,Ia),f.uv1=new Ke().addScaledVector(Ca,u.x).addScaledVector(Pa,u.y).addScaledVector(Ia,u.z)),a&&(i.getVertexAttribute("normal",o,Ch),i.getVertexAttribute("normal",l,Ph),i.getVertexAttribute("normal",c,Ih),f.normal=new O().addScaledVector(Ch,u.x).addScaledVector(Ph,u.y).addScaledVector(Ih,u.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new O,materialIndex:0};Lr.getNormal(Ta,Ea,Ra,h.normal),f.face=h,f.barycoord=u}return f}var Ar=new et,Dh=new et,Nh=new et,Uh=new et,Tr=new et,Ua=new O,Xl=new Jn,Fh=new ft,ql=new js,Ur=class extends yt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zl,this.bindMatrix=new ft,this.bindMatrixInverse=new ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ni),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ua),this.boundingBox.expandByPoint(Ua)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ua),this.boundingSphere.expandByPoint(Ua)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xl.copy(this.boundingSphere),Xl.applyMatrix4(s),e.ray.intersectsSphere(Xl)!==!1&&(Fh.copy(s).invert(),ql.copy(e.ray).applyMatrix4(Fh),!(this.boundingBox!==null&&ql.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ql)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Tr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Tr),n.x=Tr.x,n.y=Tr.y,n.z=Tr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Dh.fromBufferAttribute(s.attributes.skinIndex,e),Nh.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ar.copy(t),t.set(0,0,0,0)):(Ar.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ar.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Nh.getComponent(r);if(a!==0){let o=Dh.getComponent(r);Uh.copy(Ar).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Uh,a)}}return t.isVector4&&(t.w=Ar.w),t.applyMatrix4(this.bindMatrixInverse)}},er=class extends xn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zi=class extends nn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ft,f=Ft,u,h){super(null,a,o,l,c,f,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Oh=new ft,wd=new ft,Fr=class i{constructor(e=[],t=[]){this.uuid=cr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ft)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ft;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:wd;Oh.multiplyMatrices(o,t[r]),Oh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Zi(t,e,e,Mn,Bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Je("Skeleton: No bone found with UUID:",r),a=new er),this.bones.push(a),this.boneInverses.push(new ft().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Fi=class extends Ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ds=new Jn,Ad=new Ke(.5,.5),Fa=new O,$i=class{constructor(e=new Dn,t=new Dn,n=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],u=r[5],h=r[6],v=r[7],x=r[8],y=r[9],m=r[10],g=r[11],T=r[12],R=r[13],E=r[14],P=r[15];if(s[0].setComponents(c-a,v-f,g-x,P-T).normalize(),s[1].setComponents(c+a,v+f,g+x,P+T).normalize(),s[2].setComponents(c+o,v+u,g+y,P+R).normalize(),s[3].setComponents(c-o,v-u,g-y,P-R).normalize(),n)s[4].setComponents(l,h,m,E).normalize(),s[5].setComponents(c-l,v-h,g-m,P-E).normalize();else if(s[4].setComponents(c-l,v-h,g-m,P-E).normalize(),t===Zn)s[5].setComponents(c+l,v+h,g+m,P+E).normalize();else if(t===Ys)s[5].setComponents(l,h,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);let t=Ad.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Fa.x=s.normal.x>0?e.max.x:e.min.x,Fa.y=s.normal.y>0?e.max.y:e.min.y,Fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bh=new ft,so=class i{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Bh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $i),n[s].setFromProjectionMatrix(Bh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new $i),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Or=class extends nn{constructor(e=[],t=Bi,n,s,r,a,o,l,c,f){super(e,t,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Br=class extends nn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends nn{constructor(e,t,n=si,s,r,a,o=Ft,l=Ft,c,f=xi,u=1){if(f!==xi&&f!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},zr=class extends Oi{constructor(e,t=si,n=Bi,s,r,a=Ft,o=Ft,l,c=xi){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},kr=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},tr=class i extends pn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],u=[],h=0,v=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(u,2));function x(y,m,g,T,R,E,P,A,p,b,N){let L=E/p,k=P/b,Y=E/2,F=P/2,G=A/2,J=p+1,Q=b+1,V=0,te=0,K=new O;for(let ne=0;ne<Q;ne++){let ce=ne*k-F;for(let d=0;d<J;d++){let Ge=d*L-Y;K[y]=Ge*T,K[m]=ce*R,K[g]=G,c.push(K.x,K.y,K.z),K[y]=0,K[m]=0,K[g]=A>0?1:-1,f.push(K.x,K.y,K.z),u.push(d/p),u.push(1-ne/b),V+=1}}for(let ne=0;ne<b;ne++)for(let ce=0;ce<p;ce++){let d=h+ce+J*ne,Ge=h+ce+J*(ne+1),ie=h+(ce+1)+J*(ne+1),Ae=h+(ce+1)+J*ne;l.push(d,Ge,Ae),l.push(Ge,ie,Ae),te+=6}o.addGroup(v,te,N),v+=te,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vr=class i extends pn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new O,f=new Ke;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let v=n+u/t*s;c.x=e*Math.cos(v),c.y=e*Math.sin(v),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[h]/e+1)/2,f.y=(a[h+1]/e+1)/2,l.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(o,3)),this.setAttribute("uv",new Bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ps=class i extends pn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],h=[],v=[],x=0,y=[],m=n/2,g=0;T(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(f),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(v,2));function T(){let E=new O,P=new O,A=0,p=(t-e)/n;for(let b=0;b<=r;b++){let N=[],L=b/r,k=L*(t-e)+e;for(let Y=0;Y<=s;Y++){let F=Y/s,G=F*l+o,J=Math.sin(G),Q=Math.cos(G);P.x=k*J,P.y=-L*n+m,P.z=k*Q,u.push(P.x,P.y,P.z),E.set(J,p,Q).normalize(),h.push(E.x,E.y,E.z),v.push(F,1-L),N.push(x++)}y.push(N)}for(let b=0;b<s;b++)for(let N=0;N<r;N++){let L=y[N][b],k=y[N+1][b],Y=y[N+1][b+1],F=y[N][b+1];(e>0||N!==0)&&(f.push(L,k,F),A+=3),(t>0||N!==r-1)&&(f.push(k,Y,F),A+=3)}c.addGroup(g,A,0),g+=A}function R(E){let P=x,A=new Ke,p=new O,b=0,N=E===!0?e:t,L=E===!0?1:-1;for(let Y=1;Y<=s;Y++)u.push(0,m*L,0),h.push(0,L,0),v.push(.5,.5),x++;let k=x;for(let Y=0;Y<=s;Y++){let G=Y/s*l+o,J=Math.cos(G),Q=Math.sin(G);p.x=N*Q,p.y=m*L,p.z=N*J,u.push(p.x,p.y,p.z),h.push(0,L,0),A.x=J*.5+.5,A.y=Q*.5*L+.5,v.push(A.x,A.y),x++}for(let Y=0;Y<s;Y++){let F=P+Y,G=k+Y;E===!0?f.push(G,G+1,F):f.push(G+1,G,F),b+=3}c.addGroup(g,b,E===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _n=class i extends pn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,u=e/o,h=t/l,v=[],x=[],y=[],m=[];for(let g=0;g<f;g++){let T=g*h-a;for(let R=0;R<c;R++){let E=R*u-r;x.push(E,-T,0),y.push(0,0,1),m.push(R/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let T=0;T<o;T++){let R=T+c*g,E=T+c*(g+1),P=T+1+c*(g+1),A=T+1+c*g;v.push(R,E,A),v.push(E,P,A)}this.setIndex(v),this.setAttribute("position",new Bt(x,3)),this.setAttribute("normal",new Bt(y,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ji=class i extends pn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],u=new O,h=new O,v=[],x=[],y=[],m=[];for(let g=0;g<=n;g++){let T=[],R=g/n,E=a+R*o,P=e*Math.cos(E),A=Math.sqrt(e*e-P*P),p=0;g===0&&a===0?p=.5/t:g===n&&l===Math.PI&&(p=-.5/t);for(let b=0;b<=t;b++){let N=b/t,L=s+N*r;u.x=-A*Math.cos(L),u.y=P,u.z=A*Math.sin(L),x.push(u.x,u.y,u.z),h.copy(u).normalize(),y.push(h.x,h.y,h.z),m.push(N+p,1-R),T.push(c++)}f.push(T)}for(let g=0;g<n;g++)for(let T=0;T<t;T++){let R=f[g][T+1],E=f[g][T],P=f[g+1][T],A=f[g+1][T+1];(g!==0||a>0)&&v.push(R,E,A),(g!==n-1||l<Math.PI)&&v.push(E,P,A)}this.setIndex(v),this.setAttribute("position",new Bt(x,3)),this.setAttribute("normal",new Bt(y,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(zh(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=Ms(i[t]);for(let s in n)e[s]=n[s]}return e}function zh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Td(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Lc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Nu={clone:Ms,merge:mn},Ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zt=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ed,this.fragmentShader=Rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=Td(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new et().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ro=class extends zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Un=class extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Gr=class extends Ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=yo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hr=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ao=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oo=class extends Ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:r=e,o=2*t-n;break;case Ql:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kl:a=e,l=2*n-t;break;case Ql:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,v=this._weightNext,x=(n-t)/(s-t),y=x*x,m=y*x,g=-h*m+2*h*y-h*x,T=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*x+1,R=(-1-v)*m+(1.5+v)*y+.5*x,E=v*m-v*y;for(let P=0;P!==o;++P)r[P]=g*a[f+P]+T*a[c+P]+R*a[l+P]+E*a[u+P];return r}},lo=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(n-t)/(s-t),u=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*u+a[l+h]*f;return r}},co=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ho=class extends Ki{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let x=(n-t)/(s-t),y=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*x;return r}let h=o*2,v=e-1;for(let x=0;x!==o;++x){let y=a[c+x],m=a[l+x],g=v*h+x*2,T=u[g],R=u[g+1],E=e*h+x*2,P=f[E],A=f[E+1],p=Pd(n,t,T,P,s);r[x]=Uu(p,y,R,A,m)}return r}};function Uu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Cd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Pd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Uu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Cd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vs(t,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vs(e.times,Array),values:Vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Oa(e.settings)&&(n.settings={inTangents:Vs(e.settings.inTangents,Array),outTangents:Vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Er:t=this.InterpolantFactoryMethodDiscrete;break;case Qa:t=this.InterpolantFactoryMethodLinear;break;case Va:t=this.InterpolantFactoryMethodSmooth;break;case $l:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Va;case this.InterpolantFactoryMethodBezier:return $l}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Oa(this.settings)&&(kh(this.settings.inTangents,e),kh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Oa(this.settings)&&(Vh(this.settings.inTangents,e),Vh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&nd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Va,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,h=u-n,v=u+n;for(let x=0;x!==n;++x){let y=t[u+x];if(y!==t[h+x]||y!==t[v+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,h=a*n;for(let v=0;v!==n;++v)t[h+v]=t[u+v]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Vh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Qa;var Qi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Er;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};uo.prototype.ValueTypeName="color";var fo=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};fo.prototype.ValueTypeName="number";var po=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wr=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new po(this.times,this.values,this.getValueSize(),e)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Fn{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Er;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};mo.prototype.ValueTypeName="vector";var Ha={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Gh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Gh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Gh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var go=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let v=c[u],x=c[u+1];if(v.global&&(v.lastIndex=0),v.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fu=new go,nr=class{constructor(e){this.manager=e!==void 0?e:Fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};nr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=new WeakMap,vo=class extends nr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ha.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Gs.get(a);u===void 0&&(u=[],Gs.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Zs("img");function l(){f(),t&&t(this);let u=Gs.get(this)||[];for(let h=0;h<u.length;h++){let v=u[h];v.onLoad&&v.onLoad(this)}Gs.delete(this),r.manager.itemEnd(e)}function c(u){f(),s&&s(u),Ha.remove(`image:${e}`);let h=Gs.get(this)||[];for(let v=0;v<h.length;v++){let x=h[v];x.onError&&x.onError(u)}Gs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ha.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Xr=class extends nr{constructor(e){super(e)}load(e,t,n,s){let r=new nn,a=new vo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ir=class extends xn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sr=class extends ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Yl=new ft,Hh=new O,Wh=new O,qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hh),Wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Yl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ys||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ba=new O,za=new tn,gi=new O,Yr=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ba,za,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ba,za,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yi=new O,Xh=new Ke,qh=new Ke,dn=class extends Yr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ja*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Xh,qh),t.subVectors(qh,Xh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var jl=class extends qr{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},es=class extends ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Zr=class extends Yr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ec=class extends qr{constructor(){super(new Zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new ec}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var gs=class extends pn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Hs=-90,Ws=1,rr=class extends xn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Hs,Ws,e,t);s.layers=this.layers,this.add(s);let r=new dn(Hs,Ws,e,t);r.layers=this.layers,this.add(r);let a=new dn(Hs,Ws,e,t);a.layers=this.layers,this.add(a);let o=new dn(Hs,Ws,e,t);o.layers=this.layers,this.add(o);let l=new dn(Hs,Ws,e,t);l.layers=this.layers,this.add(l);let c=new dn(Hs,Ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,h,v),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},xo=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Dc="\\[\\]\\.:\\/",Id=new RegExp("["+Dc+"]","g"),Nc="[^"+Dc+"]",Ld="[^"+Dc.replace("\\.","")+"]",Dd=/((?:WC+[\/:])*)/.source.replace("WC",Nc),Nd=/(WCOD+)?/.source.replace("WCOD",Ld),Ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nc),Fd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nc),Od=new RegExp("^"+Dd+Nd+Ud+Fd+"$"),Bd=["material","materials","bones","map"],ka=["__proto__","constructor","prototype"],tc=class{constructor(e,t,n){let s=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Id,"")}static parseTrackName(e){let t=Od.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(ka.includes(n)||ka.includes(t.objectIndex)||ka.includes(s)||ka.includes(r)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=tc;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nx=new Float32Array(1);var Yh=new ft,$r=class{constructor(e,t,n=0,s=1/0){this.ray=new js(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yh),this}intersectObject(e,t=!0,n=[]){return nc(e,this,n,t),n.sort(Zh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)nc(e[s],this,n,t);return n.sort(Zh),n}};function Zh(i,e){return i.distance-e.distance}function nc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)nc(r[a],e,t,!0)}}var kc=class kc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};kc.prototype.isMatrix2=!0;var ic=kc;function Uc(i,e,t,n){let s=zd(n);switch(t){case Sc:return i*e;case wc:return i*e/s.components*s.byteLength;case Ao:return i*e/s.components*s.byteLength;case ns:return i*e*2/s.components*s.byteLength;case To:return i*e*2/s.components*s.byteLength;case bc:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case Eo:return i*e*4/s.components*s.byteLength;case jr:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:case Io:return Math.max(i,16)*Math.max(e,8)/4;case Ro:case Po:return Math.max(i,8)*Math.max(e,8)/2;case Lo:case Do:case Uo:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case No:case ia:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qo:case jo:case el:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sa:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zd(i){switch(i){case Tn:case xc:return{byteLength:1,components:1};case lr:case _c:case ri:return{byteLength:2,components:1};case bo:case wo:return{byteLength:2,components:4};case si:case So:case Bn:return{byteLength:4,components:1};case yc:case Mc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gd(i){let e=new WeakMap;function t(l,c){let f=l.array,u=l.usage,h=f.byteLength,v=i.createBuffer();i.bindBuffer(c,v),i.bufferData(c,f,u),l.onUploadCallback();let x;if(f instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)x=i.HALF_FLOAT;else if(f instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=i.SHORT;else if(f instanceof Uint32Array)x=i.UNSIGNED_INT;else if(f instanceof Int32Array)x=i.INT;else if(f instanceof Int8Array)x=i.BYTE;else if(f instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:v,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,f){let u=c.array,h=c.updateRanges;if(i.bindBuffer(f,l),h.length===0)i.bufferSubData(f,0,u);else{h.sort(s);let v=0;for(let x=1;x<h.length;x++){let y=h[v],m=h[x];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++v,h[v]=m)}h.length=v+1;for(let x=0,y=h.length;x<y;x++){let m=h[x];i.bufferSubData(f,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var Hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wd=`#ifdef USE_ALPHAHASH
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
#endif`,Xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$d=`#ifdef USE_AOMAP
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
#endif`,Jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kd=`#ifdef USE_BATCHING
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
#endif`,Qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,np=`#ifdef USE_IRIDESCENCE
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
#endif`,ip=`#ifdef USE_BUMPMAP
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fp=`#define PI 3.141592653589793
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
} // validated`,dp=`vec3 transformedNormal = objectNormal;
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
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cp=`#ifdef USE_GRADIENTMAP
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
}`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Np=`#ifdef USE_ANISOTROPY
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
#endif`,Up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zp=`PhysicalMaterial material;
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
#endif`,kp=`uniform sampler2D dfgLUT;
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
}`,Vp=`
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qp=`#if defined( USE_POINTS_UV )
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
#endif`,jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nm=`#if defined( USE_MORPHCOLORS )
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
#endif`,im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`#ifdef USE_MORPHTARGETS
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
#endif`,rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Em=`float getShadowMask() {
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
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hm=`uniform sampler2D t2D;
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform float backgroundBlurriness;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Jm=`#define DISTANCE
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
}`,Km=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`uniform float scale;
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
}`,t0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#define LAMBERT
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
}`,r0=`#define LAMBERT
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
}`,a0=`#define MATCAP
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
}`,o0=`#define MATCAP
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
}`,l0=`#define NORMAL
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
}`,c0=`#define NORMAL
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
}`,h0=`#define PHONG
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
}`,u0=`#define PHONG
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
}`,f0=`#define STANDARD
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
}`,d0=`#define STANDARD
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
}`,p0=`#define TOON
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
}`,m0=`#define TOON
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
}`,g0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,_0=`uniform vec3 color;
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
}`,y0=`uniform float rotation;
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
}`,M0=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Hd,alphahash_pars_fragment:Wd,alphamap_fragment:Xd,alphamap_pars_fragment:qd,alphatest_fragment:Yd,alphatest_pars_fragment:Zd,aomap_fragment:$d,aomap_pars_fragment:Jd,batching_pars_vertex:Kd,batching_vertex:Qd,begin_vertex:jd,beginnormal_vertex:ep,bsdfs:tp,iridescence_fragment:np,bumpmap_pars_fragment:ip,clipping_planes_fragment:sp,clipping_planes_pars_fragment:rp,clipping_planes_pars_vertex:ap,clipping_planes_vertex:op,color_fragment:lp,color_pars_fragment:cp,color_pars_vertex:hp,color_vertex:up,common:fp,defaultnormal_vertex:dp,displacementmap_pars_vertex:pp,displacementmap_vertex:mp,emissivemap_fragment:gp,emissivemap_pars_fragment:vp,colorspace_fragment:xp,colorspace_pars_fragment:_p,envmap_fragment:yp,envmap_common_pars_fragment:Mp,envmap_pars_fragment:Sp,envmap_pars_vertex:bp,envmap_physical_pars_fragment:Np,envmap_vertex:wp,fog_vertex:Ap,fog_pars_vertex:Tp,fog_fragment:Ep,fog_pars_fragment:Rp,gradientmap_pars_fragment:Cp,lightmap_pars_fragment:Pp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Lp,lights_pars_begin:Dp,lights_toon_fragment:Up,lights_toon_pars_fragment:Fp,lights_phong_fragment:Op,lights_phong_pars_fragment:Bp,lights_physical_fragment:zp,lights_physical_pars_fragment:kp,lights_fragment_begin:Vp,lights_fragment_maps:Gp,lights_fragment_end:Hp,lightprobes_pars_fragment:Wp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:qp,logdepthbuf_pars_vertex:Yp,logdepthbuf_vertex:Zp,map_fragment:$p,map_pars_fragment:Jp,map_particle_fragment:Kp,map_particle_pars_fragment:Qp,metalnessmap_fragment:jp,metalnessmap_pars_fragment:em,morphinstance_vertex:tm,morphcolor_vertex:nm,morphnormal_vertex:im,morphtarget_pars_vertex:sm,morphtarget_vertex:rm,normal_fragment_begin:am,normal_fragment_maps:om,normal_pars_fragment:lm,normal_pars_vertex:cm,normal_vertex:hm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:dm,clearcoat_pars_fragment:pm,iridescence_pars_fragment:mm,opaque_fragment:gm,packing:vm,premultiplied_alpha_fragment:xm,project_vertex:_m,dithering_fragment:ym,dithering_pars_fragment:Mm,roughnessmap_fragment:Sm,roughnessmap_pars_fragment:bm,shadowmap_pars_fragment:wm,shadowmap_pars_vertex:Am,shadowmap_vertex:Tm,shadowmask_pars_fragment:Em,skinbase_vertex:Rm,skinning_pars_vertex:Cm,skinning_vertex:Pm,skinnormal_vertex:Im,specularmap_fragment:Lm,specularmap_pars_fragment:Dm,tonemapping_fragment:Nm,tonemapping_pars_fragment:Um,transmission_fragment:Fm,transmission_pars_fragment:Om,uv_pars_fragment:Bm,uv_pars_vertex:zm,uv_vertex:km,worldpos_vertex:Vm,background_vert:Gm,background_frag:Hm,backgroundCube_vert:Wm,backgroundCube_frag:Xm,cube_vert:qm,cube_frag:Ym,depth_vert:Zm,depth_frag:$m,distance_vert:Jm,distance_frag:Km,equirect_vert:Qm,equirect_frag:jm,linedashed_vert:e0,linedashed_frag:t0,meshbasic_vert:n0,meshbasic_frag:i0,meshlambert_vert:s0,meshlambert_frag:r0,meshmatcap_vert:a0,meshmatcap_frag:o0,meshnormal_vert:l0,meshnormal_frag:c0,meshphong_vert:h0,meshphong_frag:u0,meshphysical_vert:f0,meshphysical_frag:d0,meshtoon_vert:p0,meshtoon_frag:m0,points_vert:g0,points_frag:v0,shadow_vert:x0,shadow_frag:_0,sprite_vert:y0,sprite_frag:M0},la=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Or(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tr(5,5,5),r=new zt({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:xs});r.uniforms.tEquirect.value=t;let a=new yt(s,r),o=t.minFilter;return t.minFilter===On&&(t.minFilter=en),new rr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ol=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new rr(1,10,null),this._boxMesh=new yt(new tr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Bi||e.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ou(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ou(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ll(i,e,t){return new la(i,{minFilter:On,generateMipmaps:e,type:ri,colorSpace:Rr,depthBuffer:t})}function ur(i,e,t){return new zt({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:yn,blending:xs,depthTest:!1,depthWrite:!1})}function Ou(i){return ur(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bu(i){return ur(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var S0=256,zu=256,b0=512,Hc=class{constructor(e){this._cubeMapGenerator=new ol(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(sl(6/r),16),S0),o=Math.min(2*a,zu),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ll(a,!1,!1),n.texture.minFilter=en);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=w0());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Bi||e.mapping===ts?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sl(s),zu),b0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function w0(){return ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ne={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},bi={basic:{uniforms:mn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:mn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:mn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:mn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:mn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new lt(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:mn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:mn([Ne.points,Ne.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:mn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:mn([Ne.common,Ne.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:mn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:mn([Ne.sprite,Ne.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:mn([Ne.common,Ne.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:mn([Ne.lights,Ne.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};bi.physical={uniforms:mn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var rl={r:0,b:0,g:0},A0=new ft,af=new rt;af.set(-1,0,0,0,1,0,0,0,1);function T0(i,e,t,n,s,r){let a=new lt(0),o=s===!0?0:1,l,c,f=null,u=0,h=null,v=new WeakMap,x=null;function y(P){let A=P.isScene===!0?P.background:null;if(A&&A.isTexture){let p=A.mapping;(p===Bi||p===ts||p===Kr||p===Qr)&&P.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=m(P):A=e.get(A)}return A}function m(P){let A=P.background,p=v.get(P);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},v.set(P,p));let b=P.backgroundBlurriness;if(p.texture!==A||p.version!==A.pmremVersion||p.blurriness!==b){let N=A.image;if(!(N&&(A.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;x===null&&(x=new Hc(i)),p.renderTarget=x.fromTexture(A,b,p.renderTarget),p.texture!==A&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),A.addEventListener("dispose",p.onTextureDispose),p.texture=A),p.version=A.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function g(P){let A=!1,p=y(P);p===null?R(a,o):p&&p.isColor&&(R(p,1),A=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(P,A){let p=y(A);p&&p.isCubeTexture?(c===void 0&&(c=new yt(new tr(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:Ms(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,N,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(A.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(af),c.material.toneMapped=dt.getTransfer(p.colorSpace)!==Et,(f!==p||u!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=p,u=p.version,h=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new yt(new _n(2,2),new zt({name:"BackgroundMaterial",uniforms:Ms(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=dt.getTransfer(p.colorSpace)!==Et,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(f!==p||u!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=p,u=p.version,h=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function R(P,A){P.getRGB(rl,Lc(i)),t.buffers.color.setClear(rl.r,rl.g,rl.b,A,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),v=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(P,A=1){a.set(P),o=A,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,R(a,o)},render:g,addToRenderList:T,dispose:E}}function E0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(k,Y,F,G,J){let Q=!1,V=u(k,G,F,Y);r!==V&&(r=V,c(r.object)),Q=v(k,G,F,J),Q&&x(k,G,F,J),J!==null&&e.update(J,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,E(k,Y,F,G),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function f(k){return i.deleteVertexArray(k)}function u(k,Y,F,G){let J=G.wireframe===!0,Q=n[Y.id];Q===void 0&&(Q={},n[Y.id]=Q);let V=k.isInstancedMesh===!0?k.id:0,te=Q[V];te===void 0&&(te={},Q[V]=te);let K=te[F.id];K===void 0&&(K={},te[F.id]=K);let ne=K[J];return ne===void 0&&(ne=h(l()),K[J]=ne),ne}function h(k){let Y=[],F=[],G=[];for(let J=0;J<t;J++)Y[J]=0,F[J]=0,G[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:F,attributeDivisors:G,object:k,attributes:{},index:null}}function v(k,Y,F,G){let J=r.attributes,Q=Y.attributes,V=0,te=F.getAttributes();for(let K in te)if(te[K].location>=0){let ce=J[K],d=Q[K];if(d===void 0&&(K==="instanceMatrix"&&k.instanceMatrix&&(d=k.instanceMatrix),K==="instanceColor"&&k.instanceColor&&(d=k.instanceColor)),ce===void 0||ce.attribute!==d||d&&ce.data!==d.data)return!0;V++}return r.attributesNum!==V||r.index!==G}function x(k,Y,F,G){let J={},Q=Y.attributes,V=0,te=F.getAttributes();for(let K in te)if(te[K].location>=0){let ce=Q[K];ce===void 0&&(K==="instanceMatrix"&&k.instanceMatrix&&(ce=k.instanceMatrix),K==="instanceColor"&&k.instanceColor&&(ce=k.instanceColor));let d={};d.attribute=ce,ce&&ce.data&&(d.data=ce.data),J[K]=d,V++}r.attributes=J,r.attributesNum=V,r.index=G}function y(){let k=r.newAttributes;for(let Y=0,F=k.length;Y<F;Y++)k[Y]=0}function m(k){g(k,0)}function g(k,Y){let F=r.newAttributes,G=r.enabledAttributes,J=r.attributeDivisors;F[k]=1,G[k]===0&&(i.enableVertexAttribArray(k),G[k]=1),J[k]!==Y&&(i.vertexAttribDivisor(k,Y),J[k]=Y)}function T(){let k=r.newAttributes,Y=r.enabledAttributes;for(let F=0,G=Y.length;F<G;F++)Y[F]!==k[F]&&(i.disableVertexAttribArray(F),Y[F]=0)}function R(k,Y,F,G,J,Q,V){V===!0?i.vertexAttribIPointer(k,Y,F,J,Q):i.vertexAttribPointer(k,Y,F,G,J,Q)}function E(k,Y,F,G){y();let J=G.attributes,Q=F.getAttributes(),V=Y.defaultAttributeValues;for(let te in Q){let K=Q[te];if(K.location>=0){let ne=J[te];if(ne===void 0&&(te==="instanceMatrix"&&k.instanceMatrix&&(ne=k.instanceMatrix),te==="instanceColor"&&k.instanceColor&&(ne=k.instanceColor)),ne!==void 0){let ce=ne.normalized,d=ne.itemSize,Ge=e.get(ne);if(Ge===void 0)continue;let ie=Ge.buffer,Ae=Ge.type,Ie=Ge.bytesPerElement,Ue=Ae===i.INT||Ae===i.UNSIGNED_INT||ne.gpuType===So;if(ne.isInterleavedBufferAttribute){let Te=ne.data,We=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,fe=ne.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let ze=0;ze<K.locationSize;ze++)g(K.location+ze,Te.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let ze=0;ze<K.locationSize;ze++)m(K.location+ze);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let ze=0;ze<K.locationSize;ze++)R(K.location+ze,d/K.locationSize,Ae,ce,We*Ie,(fe+d/K.locationSize*ze)*Ie,Ue)}else{if(ne.isInstancedBufferAttribute){for(let Te=0;Te<K.locationSize;Te++)g(K.location+Te,ne.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Te=0;Te<K.locationSize;Te++)m(K.location+Te);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Te=0;Te<K.locationSize;Te++)R(K.location+Te,d/K.locationSize,Ae,ce,d*Ie,d/K.locationSize*Te*Ie,Ue)}}else if(V!==void 0){let ce=V[te];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(K.location,ce);break;case 3:i.vertexAttrib3fv(K.location,ce);break;case 4:i.vertexAttrib4fv(K.location,ce);break;default:i.vertexAttrib1fv(K.location,ce)}}}}T()}function P(){N();for(let k in n){let Y=n[k];for(let F in Y){let G=Y[F];for(let J in G){let Q=G[J];for(let V in Q)f(Q[V].object),delete Q[V];delete G[J]}}delete n[k]}}function A(k){if(n[k.id]===void 0)return;let Y=n[k.id];for(let F in Y){let G=Y[F];for(let J in G){let Q=G[J];for(let V in Q)f(Q[V].object),delete Q[V];delete G[J]}}delete n[k.id]}function p(k){for(let Y in n){let F=n[Y];for(let G in F){let J=F[G];if(J[k.id]===void 0)continue;let Q=J[k.id];for(let V in Q)f(Q[V].object),delete Q[V];delete J[k.id]}}}function b(k){for(let Y in n){let F=n[Y],G=k.isInstancedMesh===!0?k.id:0,J=F[G];if(J!==void 0){for(let Q in J){let V=J[Q];for(let te in V)f(V[te].object),delete V[te];delete J[Q]}delete F[G],Object.keys(F).length===0&&delete n[Y]}}}function N(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:L,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:m,disableUnusedAttributes:T}}function R0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let v=0;v<f;v++)h+=c[v];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function C0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Mn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let b=p===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Tn&&p!==Bn&&!b&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(Je("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:v,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:T,maxVaryings:R,maxFragmentUniforms:E,maxSamples:P,samples:A}}function P0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Dn,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let v=u.length!==0||h||n!==0||s;return s=h,n=u.length,v},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,v){let x=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?f(null):c();else{let T=r?0:n,R=T*4,E=g.clippingState||null;l.value=E,E=f(x,h,R,v);for(let P=0;P!==R;++P)E[P]=t[P];g.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,h,v,x){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,x!==!0||m===null){let g=v+y*4,T=h.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<g)&&(m=new Float32Array(g));for(let R=0,E=v;R!==y;++R,E+=4)a.copy(u[R]).applyMatrix4(T,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var ku=256,I0=3,L0=20,of=256,lf=16,D0=3,N0=new O,U0=new lt,cl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ol(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=N0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,v=l.autoClearDepth,x=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(U0));let m=new rr(n,s,f);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=v,l.autoClearStencil=x,e.background=y,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ku,sl(e))}_fromTexture(e,t){e.mapping===Bi||e.mapping===ts?this._setSize(e.image.length===0?ku:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ll(e,!1,!1),n=Math.log2(e)-I0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ll(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=F0(),this._integrationMaterial=O0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/lf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-D0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(of*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=B0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function F0(){return ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${of}u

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
	`)}function O0(){return ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lf}},`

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
	`)}function B0(){return ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${L0}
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
	`)}function z0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,v=!1){return h==null?null:v?a(h):r(h)}function r(h){if(h&&h.isTexture){let v=h.mapping;if(v===Kr||v===Qr)if(e.has(h)){let x=e.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let y=new la(x.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let v=h.mapping,x=v===Kr||v===Qr,y=v===Bi||v===ts;if(x||y){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new cl(i)),m=x?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let T=h.image;return x&&T&&T.height>0||y&&T&&l(T)?(n===null&&(n=new cl(i)),m=x?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function o(h,v){return v===Kr?h.mapping=Bi:v===Qr&&(h.mapping=ts),h}function l(h){let v=0,x=6;for(let y=0;y<x;y++)h[y]!==void 0&&v++;return v===x}function c(h){let v=h.target;v.removeEventListener("dispose",c);let x=e.get(v);x!==void 0&&(e.delete(v),x.dispose())}function f(h){let v=h.target;v.removeEventListener("dispose",f);let x=t.get(v);x!==void 0&&(t.delete(v),x.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function k0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&vi("WebGLRenderer: "+n+" extension not supported."),s}}}function V0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);y&&(e.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function f(x){let y=x.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function u(x){let y=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let T=y!==null?y.count:m.count-1,R=m.count>=65535?Nr:Dr,E=new R(Math.ceil(T/3)*6,1),P=E.array;if(y!==null){let p=y.array;g=y.version;for(let b=0,N=0;b<T;b+=3){let L=p[b+0],k=p[b+1],Y=p[b+2];P[N++]=L,P[N++]=k,P[N++]=k,P[N++]=Y,P[N++]=Y,P[N++]=L}}else{g=m.version;for(let p=0,b=0;p<T;p+=3){let N=p+0,L=p+1,k=p+2;P[b++]=N,P[b++]=L,P[b++]=L,P[b++]=k,P[b++]=k,P[b++]=N}}E.version=g;let A=r.get(x);A&&e.remove(A),r.set(x,E)}function h(x){let y=r.get(x);if(y){let m=x.index;m!==null&&y.version<m.version&&u(x)}else u(x);return r.get(x)}function v(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:f,getWireframeAttribute:h,dispose:v}}function G0(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){i.drawElements(n,h,r,u*a),t.update(h,n,1)}function c(u,h,v){v!==0&&(i.drawElementsInstanced(n,h,r,u*a,v),t.update(h,n,v))}function f(u,h,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,v);let y=0;for(let m=0;m<v;m++)y+=h[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function H0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function W0(i,e,t){let n=new WeakMap,s=new et;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==u){let N=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let v=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],R=0;v===!0&&(R=1),x===!0&&(R=2),y===!0&&(R=3);let E=o.attributes.position.count*R,P=1;E>e.maxTextureSize&&(P=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let A=new Float32Array(E*P*4*u),p=new Pr(A,E,P,u);p.type=Bn,p.needsUpdate=!0;let b=R*4;for(let L=0;L<u;L++){let k=m[L],Y=g[L],F=T[L],G=E*P*4*L;for(let J=0;J<k.count;J++){let Q=J*b;v===!0&&(s.fromBufferAttribute(k,J),A[G+Q+0]=s.x,A[G+Q+1]=s.y,A[G+Q+2]=s.z,A[G+Q+3]=0),x===!0&&(s.fromBufferAttribute(Y,J),A[G+Q+4]=s.x,A[G+Q+5]=s.y,A[G+Q+6]=s.z,A[G+Q+7]=0),y===!0&&(s.fromBufferAttribute(F,J),A[G+Q+8]=s.x,A[G+Q+9]=s.y,A[G+Q+10]=s.z,A[G+Q+11]=F.itemSize===4?s.w:1)}}h={count:u,texture:p,size:new Ke(E,P)},n.set(o,h),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let y=0;y<c.length;y++)v+=c[y];let x=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function X0(i,e,t,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==f&&(e.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let v=c.skeleton;r.get(v)!==f&&(v.update(),r.set(v,f))}return h}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var q0={[cc]:"LINEAR_TONE_MAPPING",[hc]:"REINHARD_TONE_MAPPING",[uc]:"CINEON_TONE_MAPPING",[fc]:"ACES_FILMIC_TONE_MAPPING",[pc]:"AGX_TONE_MAPPING",[mc]:"NEUTRAL_TONE_MAPPING",[dc]:"CUSTOM_TONE_MAPPING"};function Y0(i,e,t,n,s,r){let a=new Nn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new pn;f.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let u=new ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new yt(f,u),v=new Zr(-1,1,1,-1,0,1),x=null,y=null,m=!1,g,T=null,R=[],E=!1,P=performance.now();this.setSize=function(A,p){a.setSize(A,p),o!==null&&o.setSize(A,p),l!==null&&l.setSize(A,p);for(let b=0;b<R.length;b++){let N=R[b];N.setSize&&N.setSize(A,p)}},this.setEffects=function(A){R=A,E=R.length>0&&R[0].isRenderPass===!0;let p=a.width,b=a.height;R.length>0&&o===null&&(o=new Nn(p,b,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(p,b,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&R.some(L=>L.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Oi(p,b),r===!0&&(c.format=Mi,c.type=ys)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let L=0;L<R.length;L++){let k=R[L];k.setSize&&k.setSize(p,b),N&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(A,p){if(m||A.toneMapping===Kn&&R.length===0)return!1;if(T=p,p!==null){let b=p.width,N=p.height;(a.width!==b||a.height!==N)&&this.setSize(b,N)}return E===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=Kn,!0},this.hasRenderPass=function(){return E},this.end=function(A){A.toneMapping=g,m=!0;let p=performance.now(),b=(p-P)/1e3;P=p;let N=a,L=o;for(let k=0;k<R.length;k++){let Y=R[k];Y.enabled!==!1&&(Y.render(A,L,N,b),Y.needsSwap!==!1&&(N=L,L=L===o?l:o))}if(x!==A.outputColorSpace||y!==A.toneMapping){x=A.outputColorSpace,y=A.toneMapping,u.defines={},dt.getTransfer(x)===Et&&(u.defines.SRGB_TRANSFER="");let k=q0[y];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=N.texture,A.setRenderTarget(T),A.render(h,v),T=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}var cf=new nn,hf=new Oi(1,1),uf=new zr(1),ff=new Pr,df=new no,pf=new Or,Vu=[],Gu=[],Hu=new Float32Array(16),Wu=new Float32Array(9),Xu=new Float32Array(4);function fr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vu[s];if(r===void 0&&(r=new Float32Array(s),Vu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ul(i,e){let t=Gu[e];t===void 0&&(t=new Int32Array(e),Gu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Z0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function Q0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;Xu.set(n),i.uniformMatrix2fv(this.addr,!1,Xu),Jt(t,n)}}function j0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;Wu.set(n),i.uniformMatrix3fv(this.addr,!1,Wu),Jt(t,n)}}function eg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;Hu.set(n),i.uniformMatrix4fv(this.addr,!1,Hu),Jt(t,n)}}function tg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function rg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function fl(i){return i.version===0&&(i.compareFunction=Ec,i.needsUpdate=!0),i}function cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fl(hf):r=cf,t.setTexture2D(e||r,s)}function hg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||df,s)}function ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fl(uf):r=pf,t.setTextureCube(e||r,s)}function fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ff,s)}function dg(i){switch(i){case 5126:return Z0;case 35664:return $0;case 35665:return J0;case 35666:return K0;case 35674:return Q0;case 35675:return j0;case 35676:return eg;case 5124:case 35670:return tg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return ag;case 36295:return og;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return fg}}function pg(i,e){i.uniform1fv(this.addr,e)}function mg(i,e){let t=fr(e,this.size,2);i.uniform2fv(this.addr,t)}function gg(i,e){let t=fr(e,this.size,3);i.uniform3fv(this.addr,t)}function vg(i,e){let t=fr(e,this.size,4);i.uniform4fv(this.addr,t)}function xg(i,e){let t=fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _g(i,e){let t=fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yg(i,e){let t=fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Mg(i,e){i.uniform1iv(this.addr,e)}function Sg(i,e){i.uniform2iv(this.addr,e)}function bg(i,e){i.uniform3iv(this.addr,e)}function wg(i,e){i.uniform4iv(this.addr,e)}function Ag(i,e){i.uniform1uiv(this.addr,e)}function Tg(i,e){i.uniform2uiv(this.addr,e)}function Eg(i,e){i.uniform3uiv(this.addr,e)}function Rg(i,e){i.uniform4uiv(this.addr,e)}function Cg(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=fl(hf):a=cf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Pg(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||df,r[a])}function Ig(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=fl(uf):a=pf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Lg(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ff,r[a])}function Dg(i){switch(i){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return vg;case 35674:return xg;case 35675:return _g;case 35676:return yg;case 5124:case 35670:return Mg;case 35667:case 35671:return Sg;case 35668:case 35672:return bg;case 35669:case 35673:return wg;case 5125:return Ag;case 36294:return Tg;case 36295:return Eg;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Lg}}var Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dg(t.type)}},Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dg(t.type)}},qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Vc=/(\w+)(\])?(\[|\.)?/g;function qu(i,e){i.seq.push(e),i.map[e.id]=e}function Ng(i,e,t){let n=i.name,s=n.length;for(Vc.lastIndex=0;;){let r=Vc.exec(n),a=Vc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qu(t,c===void 0?new Wc(o,i,e):new Xc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new qc(o),qu(t,u)),t=u}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ng(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Yu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ug=37297,Fg=0;function Og(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zu=new rt;function Bg(i){dt._getMatrix(Zu,dt.workingColorSpace,i);let e=`mat3( ${Zu.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Cr:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $u(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Og(i.getShaderSource(e),o)}else return r}function zg(i,e){let t=Bg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kg={[cc]:"Linear",[hc]:"Reinhard",[uc]:"Cineon",[fc]:"ACESFilmic",[pc]:"AgX",[mc]:"Neutral",[dc]:"Custom"};function Vg(i,e){let t=kg[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var al=new O;function Gg(){dt.getLuminanceCoefficients(al);let i=al.x.toFixed(4),e=al.y.toFixed(4),t=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function Wg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Xg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function oa(i){return i!==""}function Ju(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ku(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(i){return i.replace(qg,Yg)}function Yg(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yc(t)}var Zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(i){return i.replace(Zg,$g)}function $g(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ju(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Jg={[vs]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function Kg(i){return Jg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qg={[ts]:"ENVMAP_MODE_REFRACTION"};function jg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Qg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ev={[yo]:"ENVMAP_BLENDING_MULTIPLY",[gu]:"ENVMAP_BLENDING_MIX",[vu]:"ENVMAP_BLENDING_ADD"};function tv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ev[i.combine]||"ENVMAP_BLENDING_NONE"}function nv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Kg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=jg(t),u=tv(t),h=Hg(t),v=Wg(r),x=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(oa).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(oa).join(`
`),m.length>0&&(m+=`
`)):(y=[ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),m=[ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?ot.tonemapping_pars_fragment:"",t.toneMapping!==Kn?Vg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,zg("linearToOutputTexel",t.outputColorSpace),Gg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),a=Yc(a),a=Ju(a,t),a=Ku(a,t),o=Yc(o),o=Ju(o,t),o=Ku(o,t),a=Qu(a),o=Qu(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=g+y+a,R=g+m+o,E=Yu(s,s.VERTEX_SHADER,T),P=Yu(s,s.FRAGMENT_SHADER,R);s.attachShader(x,E),s.attachShader(x,P),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(L){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x)||"",Y=s.getShaderInfoLog(E)||"",F=s.getShaderInfoLog(P)||"",G=k.trim(),J=Y.trim(),Q=F.trim(),V=!0,te=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,P);else{let K=$u(s,E,"vertex"),ne=$u(s,P,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+K+`
`+ne)}else G!==""?Je("WebGLProgram: Program Info Log:",G):(J===""||Q==="")&&(te=!1);te&&(L.diagnostics={runnable:V,programLog:G,vertexShader:{log:J,prefix:y},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(E),s.deleteShader(P),p=new hr(s,x),b=Xg(s,x)}let p;this.getUniforms=function(){return p===void 0&&A(this),p};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(x,Ug)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=P,this}var iv=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $c(e),t.set(e,n)),n}},$c=class{constructor(e){this.id=iv++,this.code=e,this.usedTimes=0}};function sv(i){return i===ns||i===ia||i===sa}function rv(i,e,t,n,s,r){let a=new Ks,o=new Zc,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,b,N,L,k,Y){let F=L.fog,G=k.geometry,J=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?L.environment:null,Q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,V=e.get(p.envMap||J,Q),te=h[p.type],K=n.precision;p.precision!==null&&(K=n.getMaxPrecision(p.precision),K!==p.precision&&Je("WebGLProgram.getParameters:",p.precision,"not supported, using",K,"instead."));let ne=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ce=ne!==void 0?ne.length:0,d=0;G.morphAttributes.position!==void 0&&(d=1),G.morphAttributes.normal!==void 0&&(d=2),G.morphAttributes.color!==void 0&&(d=3);let Ge,ie,Ae,Ie;if(te){let Pe=bi[te];Ge=Pe.vertexShader,ie=Pe.fragmentShader}else{Ge=p.vertexShader,ie=p.fragmentShader;let Pe=o.getVertexShaderStage(p),at=o.getFragmentShaderStage(p);o.update(p,Pe,at),Ae=Pe.id,Ie=at.id}let Ue=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),We=k.isInstancedMesh===!0,fe=k.isBatchedMesh===!0,ze=!!p.map,nt=!!p.matcap,it=!!V,tt=it&&V.isPMREMTexture===!0,St=!!p.aoMap,mt=!!p.lightMap,pe=!!p.bumpMap&&p.wireframe===!1,gt=!!p.normalMap,je=!!p.displacementMap,Pt=!!p.emissiveMap,Ot=!!p.metalnessMap,Fe=!!p.roughnessMap,Vt=p.anisotropy>0,H=p.clearcoat>0,Yt=p.diffuseRoughness>0,Tt=p.dispersion>0,wt=p.retroreflectivity>0,Re=p.iridescence>0,ct=p.sheen>0,Ve=p.transmission>0,qe=Vt&&!!p.anisotropyMap,C=H&&!!p.clearcoatMap,_=H&&!!p.clearcoatNormalMap,q=H&&!!p.clearcoatRoughnessMap,ge=Yt&&!!p.diffuseRoughnessMap,he=Re&&!!p.iridescenceMap,we=Re&&!!p.iridescenceThicknessMap,Ee=ct&&!!p.sheenColorMap,re=ct&&!!p.sheenRoughnessMap,ae=!!p.specularMap,_e=!!p.specularColorMap,Oe=!!p.specularIntensityMap,U=Ve&&!!p.transmissionMap,se=Ve&&!!p.thicknessMap,ue=!!p.gradientMap,ve=!!p.alphaMap,le=p.alphaTest>0,Ce=!!p.alphaHash,Xe=!!p.extensions,me=Kn;p.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(me=i.toneMapping);let $e=tt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,ke={shaderID:te,shaderType:p.type,shaderName:p.name,vertexShader:Ge,fragmentShader:ie,defines:p.defines,customVertexShaderID:Ae,customFragmentShaderID:Ie,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:K,batching:fe,batchingColor:fe&&k._colorsTexture!==null,instancing:We,instancingColor:We&&k.instanceColor!==null,instancingMorph:We&&k.morphTexture!==null,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:ze,matcap:nt,envMap:it,envMapMode:it&&V.mapping,envMapPMREM:tt,envMapMaxLod:tt?$e.length-1:null,envMapSize:tt?$e[0].width:null,aoMap:St,lightMap:mt,bumpMap:pe,normalMap:gt,displacementMap:je,emissiveMap:Pt,normalMapObjectSpace:gt&&p.normalMapType===Mu,normalMapTangentSpace:gt&&p.normalMapType===ra,packedNormalMap:gt&&p.normalMapType===ra&&sv(p.normalMap.format),metalnessMap:Ot,roughnessMap:Fe,anisotropy:Vt,anisotropyMap:qe,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:_,clearcoatRoughnessMap:q,diffuseRoughness:Yt,diffuseRoughnessMap:ge,dispersion:Tt,retroreflection:wt,iridescence:Re,iridescenceMap:he,iridescenceThicknessMap:we,sheen:ct,sheenColorMap:Ee,sheenRoughnessMap:re,specularMap:ae,specularColorMap:_e,specularIntensityMap:Oe,transmission:Ve,transmissionMap:U,thicknessMap:se,gradientMap:ue,opaque:p.transparent===!1&&p.blending===or&&p.alphaToCoverage===!1,alphaMap:ve,alphaTest:le,alphaHash:Ce,combine:p.combine,mapUv:ze&&v(p.map.channel),aoMapUv:St&&v(p.aoMap.channel),lightMapUv:mt&&v(p.lightMap.channel),bumpMapUv:pe&&v(p.bumpMap.channel),normalMapUv:gt&&v(p.normalMap.channel),displacementMapUv:je&&v(p.displacementMap.channel),emissiveMapUv:Pt&&v(p.emissiveMap.channel),metalnessMapUv:Ot&&v(p.metalnessMap.channel),roughnessMapUv:Fe&&v(p.roughnessMap.channel),anisotropyMapUv:qe&&v(p.anisotropyMap.channel),clearcoatMapUv:C&&v(p.clearcoatMap.channel),clearcoatNormalMapUv:_&&v(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&v(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&v(p.diffuseRoughnessMap.channel),iridescenceMapUv:he&&v(p.iridescenceMap.channel),iridescenceThicknessMapUv:we&&v(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&v(p.sheenColorMap.channel),sheenRoughnessMapUv:re&&v(p.sheenRoughnessMap.channel),specularMapUv:ae&&v(p.specularMap.channel),specularColorMapUv:_e&&v(p.specularColorMap.channel),specularIntensityMapUv:Oe&&v(p.specularIntensityMap.channel),transmissionMapUv:U&&v(p.transmissionMap.channel),thicknessMapUv:se&&v(p.thicknessMap.channel),alphaMapUv:ve&&v(p.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(gt||Vt),vertexNormals:!!G.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(ze||ve),fog:!!F,useFog:p.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||G.attributes.normal===void 0&&gt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:d,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:ze&&p.map.isVideoTexture===!0&&dt.getTransfer(p.map.colorSpace)===Et,decodeVideoTextureEmissive:Pt&&p.emissiveMap.isVideoTexture===!0&&dt.getTransfer(p.emissiveMap.colorSpace)===Et,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===kt,flipSided:p.side===yn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Xe&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&p.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function y(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let N in p.defines)b.push(N),b.push(p.defines[N]);return p.isRawShaderMaterial===!1&&(m(b,p),g(b,p)),b.push(p.customProgramCacheKey),b.join()}function m(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function g(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function T(p){let b=h[p.type],N;if(b){let L=bi[b];N=Nu.clone(L.uniforms)}else N=p.uniforms;return N}function R(p,b){let N=f.get(b);return N!==void 0?++N.usedTimes:(N=new nv(i,b,p,s),c.push(N),f.set(b,N)),N}function E(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),f.delete(p.cacheKey),p.destroy()}}function P(p){o.remove(p)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:T,acquireProgram:R,releaseProgram:E,releaseShaderCache:P,programs:c,dispose:A}}function av(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ov(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let v=0;return h.isInstancedMesh&&(v+=2),h.isSkinnedMesh&&(v+=1),v}function o(h,v,x,y,m,g){let T=i[e];return T===void 0?(T={id:h.id,object:h,geometry:v,material:x,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:g},i[e]=T):(T.id=h.id,T.object=h,T.geometry=v,T.material=x,T.materialVariant=a(h),T.groupOrder=y,T.renderOrder=h.renderOrder,T.z=m,T.group=g),e++,T}function l(h,v,x,y,m,g,T){T.reversedDepth===!0&&(m=-m);let R=o(h,v,x,y,m,g);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):t.push(R)}function c(h,v,x,y,m,g){let T=o(h,v,x,y,m,g);x.transmission>0?n.unshift(T):x.transparent===!0?s.unshift(T):t.unshift(T)}function f(h,v){t.length>1&&t.sort(h||ov),n.length>1&&n.sort(v||ef),s.length>1&&s.sort(v||ef)}function u(){for(let h=e,v=i.length;h<v;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:f}}function lv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new tf,i.set(n,[a])):s>=r.length?(a=new tf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function cv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new lt};break;case"SpotLight":t={position:new O,direction:new O,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function hv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var uv=0;function fv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dv(i){let e=new cv,t=hv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new ft,a=new ft;function o(c){let f=0,u=0,h=0,v=0,x=0,y=0,m=0,g=0,T=0,R=0,E=0,P=0,A=0,p=0,b=0,N=0;c.sort(fv);for(let k=0,Y=c.length;k<Y;k++){let F=c[k],G=F.color,J=F.intensity,Q=F.distance,V=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ns?V=F.shadow.map.texture:V=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)f+=G.r*J,u+=G.g*J,h+=G.b*J;else if(F.isSunLight){let te=e.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let K=F.shadow,ne=t.get(F);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[x]=ne,n.sunShadowMap[x]=V;let ce=K.getViewportCount();for(let d=0;d<ce;d++)n.sunShadowMatrix[y+d]=K.getMatrix(d),n.sunShadowCascade[y+d]=K._cascadeData[d];y+=ce,x++}n.sun[v]=te,v++}else if(F.isDirectionalLight){let te=e.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let K=F.shadow,ne=t.get(F);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,n.directionalShadow[m]=ne,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=F.shadow.matrix,P++}n.directional[m]=te,m++}else if(F.isSpotLight){let te=e.get(F);te.position.setFromMatrixPosition(F.matrixWorld),te.color.copy(G).multiplyScalar(J),te.distance=Q,te.coneCos=Math.cos(F.angle),te.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),te.decay=F.decay,n.spot[T]=te;let K=F.shadow;if(F.map&&(n.spotLightMap[b]=F.map,b++,K.updateMatrices(F),F.castShadow&&N++),n.spotLightMatrix[T]=K.matrix,F.castShadow){let ne=t.get(F);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,n.spotShadow[T]=ne,n.spotShadowMap[T]=V,p++}T++}else if(F.isRectAreaLight){let te=e.get(F);te.color.copy(G).multiplyScalar(J),te.halfWidth.set(F.width*.5,0,0),te.halfHeight.set(0,F.height*.5,0),n.rectArea[R]=te,R++}else if(F.isPointLight){let te=e.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),te.distance=F.distance,te.decay=F.decay,F.castShadow){let K=F.shadow,ne=t.get(F);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,ne.shadowCameraNear=K.camera.near,ne.shadowCameraFar=K.camera.far,n.pointShadow[g]=ne,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=F.shadow.matrix,A++}n.point[g]=te,g++}else if(F.isHemisphereLight){let te=e.get(F);te.skyColor.copy(F.color).multiplyScalar(J),te.groundColor.copy(F.groundColor).multiplyScalar(J),n.hemi[E]=te,E++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let L=n.hash;(L.sunLength!==v||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==T||L.rectAreaLength!==R||L.hemiLength!==E||L.numSunShadows!==x||L.numDirectionalShadows!==P||L.numPointShadows!==A||L.numSpotShadows!==p||L.numSpotMaps!==b)&&(n.sun.length=v,n.directional.length=m,n.spot.length=T,n.rectArea.length=R,n.point.length=g,n.hemi.length=E,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-N,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=N,L.sunLength=v,L.directionalLength=m,L.pointLength=g,L.spotLength=T,L.rectAreaLength=R,L.hemiLength=E,L.numSunShadows=x,L.numDirectionalShadows=P,L.numPointShadows=A,L.numSpotShadows=p,L.numSpotMaps=b,n.version=uv++)}function l(c,f){let u=0,h=0,v=0,x=0,y=0,m=0,g=f.matrixWorldInverse;for(let T=0,R=c.length;T<R;T++){let E=c[T];if(E.isSunLight){let P=n.sun[u];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(g),u++}else if(E.isDirectionalLight){let P=n.directional[h];P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),h++}else if(E.isSpotLight){let P=n.spot[x];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),x++}else if(E.isRectAreaLight){let P=n.rectArea[y];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){let P=n.point[v];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(g),v++}else if(E.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function nf(i){let e=new dv(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function pv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new nf(i),e.set(s,[o])):r>=a.length?(o=new nf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gv=`uniform sampler2D shadow_pass;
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
}`,vv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],xv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],sf=new ft,aa=new O,Gc=new O;function _v(i,e,t){let n=new $i,s=new Ke,r=new Ke,a=new et,o=new Hr,l=new ao,c={},f=t.maxTextureSize,u={[yi]:yn,[yn]:yi,[kt]:kt},h=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:mv,fragmentShader:gv}),v=h.clone();v.defines.HORIZONTAL_PASS=1;let x=new pn;x.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new yt(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vs;let g=this.type;this.render=function(A,p,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Kh&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vs);let N=i.getRenderTarget(),L=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(xs),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let F=g!==this.type;F&&p.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(J=>J.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,J=A.length;G<J;G++){let Q=A[G],V=Q.shadow;if(V===void 0){Je("WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let te=V.getFrameExtents();s.multiply(te),r.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/te.x),s.x=r.x*te.x,V.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/te.y),s.y=r.y*te.y,V.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=K,V.map===null||F===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ar){if(Q.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Nn(s.x,s.y,{format:ns,type:ri,minFilter:en,magFilter:en,generateMipmaps:!1}),V.map.texture.name=Q.name+".shadowMap",V.map.depthTexture=new Oi(s.x,s.y,Bn),V.map.depthTexture.name=Q.name+".shadowMapDepth",V.map.depthTexture.format=xi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ft,V.map.depthTexture.magFilter=Ft}else Q.isPointLight?(V.map=new la(s.x),V.map.depthTexture=new zr(s.x,si)):(V.map=new Nn(s.x,s.y),V.map.depthTexture=new Oi(s.x,s.y,si)),V.map.depthTexture.name=Q.name+".shadowMap",V.map.depthTexture.format=xi,this.type===vs?(V.map.depthTexture.compareFunction=K?Tc:Ac,V.map.depthTexture.minFilter=en,V.map.depthTexture.magFilter=en):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ft,V.map.depthTexture.magFilter=Ft);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let ne=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Q.isPointLight!==!0&&V.updateMatrices(Q,b);let ce=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let d=0;d<ne;d++){let Ge=V.getCamera(d);if(Q.isPointLight){let ie=V.camera,Ae=V.matrix,Ie=Q.distance||ie.far;Ie!==ie.far&&(ie.far=Ie,ie.updateProjectionMatrix()),aa.setFromMatrixPosition(Q.matrixWorld),ie.position.copy(aa),Gc.copy(ie.position),Gc.add(vv[d]),ie.up.copy(xv[d]),ie.lookAt(Gc),ie.updateMatrixWorld(),Ae.makeTranslation(-aa.x,-aa.y,-aa.z),sf.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),V._frustum.setFromProjectionMatrix(sf,ie.coordinateSystem,ie.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,d),i.clear();else{d===0&&(i.setRenderTarget(V.map),i.clear());let ie=V.getViewport(d);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),Y.viewport(a)}n=V.getFrustum(d),E(p,b,Ge,Q,ce,this.type)}V.isPointLightShadow!==!0&&this.type===ar&&T(V,b),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(N,L,k)};function T(A,p){let b=e.update(y);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,v.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,v.needsUpdate=!0),A.mapPass===null?A.mapPass=new Nn(s.x,s.y,{format:ns,type:ri}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(p,null,b,h,y,null),v.uniforms.shadow_pass.value=A.mapPass.texture,v.uniforms.resolution.value.set(A.map.width,A.map.height),v.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(p,null,b,v,y,null)}function R(A,p,b,N){let L=null,k=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(k!==void 0)L=k;else if(L=b.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let Y=L.uuid,F=p.uuid,G=c[Y];G===void 0&&(G={},c[Y]=G);let J=G[F];J===void 0&&(J=L.clone(),G[F]=J,p.addEventListener("dispose",P)),L=J}if(L.visible=p.visible,L.wireframe=p.wireframe,N===ar?L.side=p.shadowSide!==null?p.shadowSide:p.side:L.side=p.shadowSide!==null?p.shadowSide:u[p.side],L.alphaMap=p.alphaMap,L.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,L.map=p.map,L.clipShadows=p.clipShadows,L.clippingPlanes=p.clippingPlanes,L.clipIntersection=p.clipIntersection,L.displacementMap=p.displacementMap,L.displacementScale=p.displacementScale,L.displacementBias=p.displacementBias,L.wireframeLinewidth=p.wireframeLinewidth,L.linewidth=p.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let Y=i.properties.get(L);Y.light=b}return L}function E(A,p,b,N,L,k){if(A.visible===!1)return;if(A.layers.test(L)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&k===ar)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let G=e.update(A),J=A.material;if(Array.isArray(J)){let Q=G.groups;for(let V=0,te=Q.length;V<te;V++){let K=Q[V],ne=J[K.materialIndex];if(ne&&ne.visible){let ce=R(A,ne,N,k);A.onBeforeShadow(i,A,p,b,G,ce,K),i.renderBufferDirect(b,null,G,ce,A,K),A.onAfterShadow(i,A,p,b,G,ce,K)}}}else if(J.visible){let Q=R(A,J,N,k);A.onBeforeShadow(i,A,p,b,G,Q,null),i.renderBufferDirect(b,null,G,Q,A,null),A.onAfterShadow(i,A,p,b,G,Q,null)}}let F=A.children;for(let G=0,J=F.length;G<J;G++)E(F[G],p,b,N,L,k)}function P(A){A.target.removeEventListener("dispose",P);for(let b in c){let N=c[b],L=A.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}function yv(i,e){function t(){let U=!1,se=new et,ue=null,ve=new et(0,0,0,0);return{setMask:function(le){ue!==le&&!U&&(i.colorMask(le,le,le,le),ue=le)},setLocked:function(le){U=le},setClear:function(le,Ce,Xe,me,$e){$e===!0&&(le*=me,Ce*=me,Xe*=me),se.set(le,Ce,Xe,me),ve.equals(se)===!1&&(i.clearColor(le,Ce,Xe,me),ve.copy(se))},reset:function(){U=!1,ue=null,ve.set(-1,0,0,0)}}}function n(){let U=!1,se=!1,ue=null,ve=null,le=null;return{setReversed:function(Ce){if(se!==Ce){let Xe=e.get("EXT_clip_control");Ce?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),se=Ce;let me=le;le=null,this.setClear(me)}},getReversed:function(){return se},setTest:function(Ce){Ce?Te(i.DEPTH_TEST):We(i.DEPTH_TEST)},setMask:function(Ce){ue!==Ce&&!U&&(i.depthMask(Ce),ue=Ce)},setFunc:function(Ce){if(se&&(Ce=Lu[Ce]),ve!==Ce){switch(Ce){case Wa:i.depthFunc(i.NEVER);break;case Xa:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=Ce}},setLocked:function(Ce){U=Ce},setClear:function(Ce){le!==Ce&&(le=Ce,se&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){U=!1,ue=null,ve=null,le=null,se=!1}}}function s(){let U=!1,se=null,ue=null,ve=null,le=null,Ce=null,Xe=null,me=null,$e=null;return{setTest:function(ke){U||(ke?Te(i.STENCIL_TEST):We(i.STENCIL_TEST))},setMask:function(ke){se!==ke&&!U&&(i.stencilMask(ke),se=ke)},setFunc:function(ke,Pe,at){(ue!==ke||ve!==Pe||le!==at)&&(i.stencilFunc(ke,Pe,at),ue=ke,ve=Pe,le=at)},setOp:function(ke,Pe,at){(Ce!==ke||Xe!==Pe||me!==at)&&(i.stencilOp(ke,Pe,at),Ce=ke,Xe=Pe,me=at)},setLocked:function(ke){U=ke},setClear:function(ke){$e!==ke&&(i.clearStencil(ke),$e=ke)},reset:function(){U=!1,se=null,ue=null,ve=null,le=null,Ce=null,Xe=null,me=null,$e=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,f={},u={},h={},v=new WeakMap,x=[],y=null,m=!1,g=null,T=null,R=null,E=null,P=null,A=null,p=null,b=new lt(0,0,0),N=0,L=!1,k=null,Y=null,F=null,G=null,J=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,te=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(K)[1]),V=te>=1):K.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),V=te>=2);let ne=null,ce={},d=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),ie=new et().fromArray(d),Ae=new et().fromArray(Ge);function Ie(U,se,ue,ve){let le=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(U,Ce),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<ue;Xe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(se+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return Ce}let Ue={};Ue[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(i.DEPTH_TEST),a.setFunc(qs),gt(!1),je(sc),Te(i.CULL_FACE),mt(xs);function Te(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function We(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function fe(U,se){return U===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===se&&h[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),h[i.DRAW_FRAMEBUFFER]=se,h[i.READ_FRAMEBUFFER]=se,!0):h[U]===se?!1:(i.bindFramebuffer(U,se),h[U]=se,!0)}function ze(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),h[U]||null}function nt(U,se){let ue=x,ve=!1;if(U){ue=v.get(se),ue===void 0&&(ue=[],v.set(se,ue));let le=U.textures;if(ue.length!==le.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,Xe=le.length;Ce<Xe;Ce++)ue[Ce]=i.COLOR_ATTACHMENT0+Ce;ue.length=le.length,ve=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,ve=!0);ve&&i.drawBuffers(ue)}function it(U){return y!==U?(i.useProgram(U),y=U,!0):!1}let tt={[_s]:i.FUNC_ADD,[jh]:i.FUNC_SUBTRACT,[eu]:i.FUNC_REVERSE_SUBTRACT};tt[tu]=i.MIN,tt[nu]=i.MAX;let St={[iu]:i.ZERO,[su]:i.ONE,[ru]:i.SRC_COLOR,[oc]:i.SRC_ALPHA,[uu]:i.SRC_ALPHA_SATURATE,[cu]:i.DST_COLOR,[ou]:i.DST_ALPHA,[au]:i.ONE_MINUS_SRC_COLOR,[lc]:i.ONE_MINUS_SRC_ALPHA,[hu]:i.ONE_MINUS_DST_COLOR,[lu]:i.ONE_MINUS_DST_ALPHA,[fu]:i.CONSTANT_COLOR,[du]:i.ONE_MINUS_CONSTANT_COLOR,[pu]:i.CONSTANT_ALPHA,[mu]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(U,se,ue,ve,le,Ce,Xe,me,$e,ke){if(U===xs){m===!0&&(We(i.BLEND),m=!1);return}if(m===!1&&(Te(i.BLEND),m=!0),U!==Qh){if(U!==g||ke!==L){if((T!==_s||P!==_s)&&(i.blendEquation(i.FUNC_ADD),T=_s,P=_s),ke)switch(U){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jr:i.blendFunc(i.ONE,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ac:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",U);break}else switch(U){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rc:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ac:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",U);break}R=null,E=null,A=null,p=null,b.set(0,0,0),N=0,g=U,L=ke}return}le=le||se,Ce=Ce||ue,Xe=Xe||ve,(se!==T||le!==P)&&(i.blendEquationSeparate(tt[se],tt[le]),T=se,P=le),(ue!==R||ve!==E||Ce!==A||Xe!==p)&&(i.blendFuncSeparate(St[ue],St[ve],St[Ce],St[Xe]),R=ue,E=ve,A=Ce,p=Xe),(me.equals(b)===!1||$e!==N)&&(i.blendColor(me.r,me.g,me.b,$e),b.copy(me),N=$e),g=U,L=!1}function pe(U,se){U.side===kt?We(i.CULL_FACE):Te(i.CULL_FACE);let ue=U.side===yn;se&&(ue=!ue),gt(ue),U.blending===or&&U.transparent===!1?mt(xs):mt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ve=U.stencilWrite;o.setTest(ve),ve&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ot(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):We(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(U){k!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),k=U)}function je(U){U!==$h?(Te(i.CULL_FACE),U!==Y&&(U===sc?i.cullFace(i.BACK):U===Jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):We(i.CULL_FACE),Y=U}function Pt(U){U!==F&&(V&&i.lineWidth(U),F=U)}function Ot(U,se,ue){U?(Te(i.POLYGON_OFFSET_FILL),(G!==se||J!==ue)&&(G=se,J=ue,a.getReversed()&&(se=-se,ue=-ue),i.polygonOffset(se,ue))):We(i.POLYGON_OFFSET_FILL)}function Fe(U){U?Te(i.SCISSOR_TEST):We(i.SCISSOR_TEST)}function Vt(U){U===void 0&&(U=i.TEXTURE0+Q-1),ne!==U&&(i.activeTexture(U),ne=U)}function H(U,se,ue){ue===void 0&&(ne===null?ue=i.TEXTURE0+Q-1:ue=ne);let ve=ce[ue];ve===void 0&&(ve={type:void 0,texture:void 0},ce[ue]=ve),(ve.type!==U||ve.texture!==se)&&(ne!==ue&&(i.activeTexture(ue),ne=ue),i.bindTexture(U,se||Ue[U]),ve.type=U,ve.texture=se)}function Yt(){let U=ce[ne];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Tt(){try{i.compressedTexImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function wt(){try{i.compressedTexImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function Re(){try{i.texSubImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function ct(){try{i.texSubImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function Ve(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function C(){try{i.texStorage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function _(){try{i.texStorage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function q(){try{i.texImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function ge(){try{i.texImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function he(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function we(U,se){u[U]!==se&&(i.pixelStorei(U,se),u[U]=se)}function Ee(U){ie.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ie.copy(U))}function re(U){Ae.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Ae.copy(U))}function ae(U,se){let ue=c.get(se);ue===void 0&&(ue=new WeakMap,c.set(se,ue));let ve=ue.get(U);ve===void 0&&(ve=i.getUniformBlockIndex(se,U.name),i.uniformBlockBinding(se,ve,ve),ue.set(U,ve))}function _e(U,se,ue){let le=c.get(se).get(U);l[le]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,ue),l[le]=ue)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},ne=null,ce={},h={},l={},v=new WeakMap,x=[],y=null,m=!1,g=null,T=null,R=null,E=null,P=null,A=null,p=null,b=new lt(0,0,0),N=0,L=!1,k=null,Y=null,F=null,G=null,J=null,ie.set(0,0,i.canvas.width,i.canvas.height),Ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:We,bindFramebuffer:fe,getBoundFramebuffer:ze,drawBuffers:nt,useProgram:it,setBlending:mt,setMaterial:pe,setFlipSided:gt,setCullFace:je,setLineWidth:Pt,setPolygonOffset:Ot,setScissorTest:Fe,activeTexture:Vt,bindTexture:H,unbindTexture:Yt,compressedTexImage2D:Tt,compressedTexImage3D:wt,texImage2D:q,texImage3D:ge,pixelStorei:we,getParameter:he,updateUBOMapping:ae,uniformBlockBinding:_e,texStorage2D:C,texStorage3D:_,texSubImage2D:Re,texSubImage3D:ct,compressedTexSubImage2D:Ve,compressedTexSubImage3D:qe,scissor:Ee,viewport:re,reset:Oe}}function Mv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,f=new WeakMap,u=new Set,h,v=new WeakMap,x=new Set,y=new FinalizationRegistry(C=>x.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,_){return m?new OffscreenCanvas(C,_):Zs("canvas")}function T(C,_,q){let ge=1,he=qe(C);if((he.width>q||he.height>q)&&(ge=q/Math.max(he.width,he.height)),ge<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let we=Math.floor(ge*he.width),Ee=Math.floor(ge*he.height);h===void 0&&(h=g(we,Ee));let re=_?g(we,Ee):h;return re.width=we,re.height=Ee,re.getContext("2d").drawImage(C,0,0,we,Ee),Je("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+we+"x"+Ee+")."),re}else return"data"in C&&Je("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),C;return C}function R(C){return C.type===Bn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function E(C){i.generateMipmap(C)}function P(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(C,_,q,ge,he,we=!1){if(C!==null){if(i[C]!==void 0)return i[C];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ee;ge&&(Ee=e.get("EXT_texture_norm16"),Ee||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=_;if(_===i.RED&&(q===i.FLOAT&&(re=i.R32F),q===i.HALF_FLOAT&&(re=i.R16F),q===i.UNSIGNED_BYTE&&(re=i.R8),q===i.UNSIGNED_SHORT&&Ee&&(re=Ee.R16_EXT),q===i.SHORT&&Ee&&(re=Ee.R16_SNORM_EXT)),_===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(re=i.R8UI),q===i.UNSIGNED_SHORT&&(re=i.R16UI),q===i.UNSIGNED_INT&&(re=i.R32UI),q===i.BYTE&&(re=i.R8I),q===i.SHORT&&(re=i.R16I),q===i.INT&&(re=i.R32I)),_===i.RG&&(q===i.FLOAT&&(re=i.RG32F),q===i.HALF_FLOAT&&(re=i.RG16F),q===i.UNSIGNED_BYTE&&(re=i.RG8),q===i.UNSIGNED_SHORT&&Ee&&(re=Ee.RG16_EXT),q===i.SHORT&&Ee&&(re=Ee.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(re=i.RG8UI),q===i.UNSIGNED_SHORT&&(re=i.RG16UI),q===i.UNSIGNED_INT&&(re=i.RG32UI),q===i.BYTE&&(re=i.RG8I),q===i.SHORT&&(re=i.RG16I),q===i.INT&&(re=i.RG32I)),_===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(re=i.RGB8UI),q===i.UNSIGNED_SHORT&&(re=i.RGB16UI),q===i.UNSIGNED_INT&&(re=i.RGB32UI),q===i.BYTE&&(re=i.RGB8I),q===i.SHORT&&(re=i.RGB16I),q===i.INT&&(re=i.RGB32I)),_===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),q===i.UNSIGNED_INT&&(re=i.RGBA32UI),q===i.BYTE&&(re=i.RGBA8I),q===i.SHORT&&(re=i.RGBA16I),q===i.INT&&(re=i.RGBA32I)),_===i.RGB&&(q===i.UNSIGNED_SHORT&&Ee&&(re=Ee.RGB16_EXT),q===i.SHORT&&Ee&&(re=Ee.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),_===i.RGBA){let ae=we?Cr:dt.getTransfer(he);q===i.FLOAT&&(re=i.RGBA32F),q===i.HALF_FLOAT&&(re=i.RGBA16F),q===i.UNSIGNED_BYTE&&(re=ae===Et?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Ee&&(re=Ee.RGBA16_EXT),q===i.SHORT&&Ee&&(re=Ee.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function p(C,_){let q;return C?_===null||_===si||_===ys?q=i.DEPTH24_STENCIL8:_===Bn?q=i.DEPTH32F_STENCIL8:_===lr&&(q=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===si||_===ys?q=i.DEPTH_COMPONENT24:_===Bn?q=i.DEPTH_COMPONENT32F:_===lr&&(q=i.DEPTH_COMPONENT16),q}function b(C,_){return R(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ft&&C.minFilter!==en?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function N(C){let _=new WeakRef(C);n.get(C).__ref=_,x.add(_),y.register(C,_,_)}function L(C){let _=n.get(C).__ref;_!==void 0&&(x.delete(_),y.unregister(_))}function k(C){F(C.target)}function Y(C){G(C.target)}function F(C){C.removeEventListener("dispose",k),L(C),Q(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&u.delete(C)}function G(C){C.removeEventListener("dispose",Y),L(C),te(C)}function J(){for(let C of x){let _=C.deref();_!==void 0&&(_.isRenderTarget===!0?G(_):F(_))}x.clear(),u.clear()}function Q(C){let _=n.get(C);if(_.__webglInit===void 0)return;let q=C.source,ge=v.get(q);if(ge){let he=ge[_.__cacheKey];he.usedTimes--,he.usedTimes===0&&V(C),Object.keys(ge).length===0&&v.delete(q)}n.remove(C)}function V(C){let _=n.get(C);i.deleteTexture(_.__webglTexture);let q=C.source,ge=v.get(q);delete ge[_.__cacheKey],a.memory.textures--}function te(C){let _=n.get(C);_.__depthDisposeCallback&&_.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&F(q),C.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(_.__webglFramebuffer[he]))for(let we=0;we<_.__webglFramebuffer[he].length;we++)i.deleteFramebuffer(_.__webglFramebuffer[he][we]);else i.deleteFramebuffer(_.__webglFramebuffer[he]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[he])}else{if(Array.isArray(_.__webglFramebuffer))for(let he=0;he<_.__webglFramebuffer.length;he++)i.deleteFramebuffer(_.__webglFramebuffer[he]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let he=0;he<_.__webglColorRenderbuffer.length;he++)_.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[he]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ge=C.textures;for(let he=0,we=ge.length;he<we;he++){let Ee=n.get(ge[he]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),a.memory.textures--),n.remove(ge[he])}n.remove(C)}let K=0;function ne(){K=0}function ce(){return K}function d(C){K=C}function Ge(){let C=K;return C>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,C}function ie(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.mipmapsAutoUpdate),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function Ae(C,_){let q=n.get(C);if(C.isVideoTexture&&ct(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let ge=C.image;if(ge===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(q,C,_);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+_)}function Ie(C,_){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){mt(q,C,_);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+_)}function Ue(C,_){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){mt(q,C,_);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+_)}function Te(C,_){let q=n.get(C);if(C.version>0&&q.__version!==C.version){pe(q,C,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+_)}let We={[Di]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},fe={[Ft]:i.NEAREST,[Mo]:i.NEAREST_MIPMAP_NEAREST,[vc]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[_u]:i.LINEAR_MIPMAP_NEAREST,[On]:i.LINEAR_MIPMAP_LINEAR},ze={[bu]:i.NEVER,[Ec]:i.ALWAYS,[wu]:i.LESS,[Ac]:i.LEQUAL,[Au]:i.EQUAL,[Tc]:i.GEQUAL,[Tu]:i.GREATER,[Eu]:i.NOTEQUAL};function nt(C,_){let q=_.magFilter,ge=_.minFilter;if(_.type===Bn&&_.format!==xi&&_.format!==Mi&&e.has("OES_texture_float_linear")===!1&&((q!==Ft||ge!==Ft&&ge!==Mo)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Ft,ge=ge!==Ft&&ge!==en&&_.mipmaps.length>0?Mo:Ft),i.texParameteri(C,i.TEXTURE_WRAP_S,We[_.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,We[_.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,We[_.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,fe[q]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,fe[ge]),_.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ze[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ft||_.minFilter!==vc&&_.minFilter!==On||_.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function it(C,_){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",k),N(_));let ge=_.source,he=v.get(ge);he===void 0&&(he={},v.set(ge,he));let we=ie(_);if(we!==C.__cacheKey){he[we]===void 0&&(he[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),he[we].usedTimes++;let Ee=he[C.__cacheKey];Ee!==void 0&&(he[C.__cacheKey].usedTimes--,Ee.usedTimes===0&&V(_)),C.__cacheKey=we,C.__webglTexture=he[we].texture}return q}function tt(C,_,q){return Math.floor(Math.floor(C/q)/_)}function St(C,_,q,ge){let we=C.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,q,ge,_.data);else{we.sort((Oe,U)=>Oe.start-U.start);let Ee=0;for(let Oe=1;Oe<we.length;Oe++){let U=we[Ee],se=we[Oe],ue=U.start+U.count,ve=tt(se.start,_.width,4),le=tt(U.start,_.width,4);se.start<=ue+1&&ve===le&&tt(se.start+se.count-1,_.width,4)===ve?U.count=Math.max(U.count,se.start+se.count-U.start):(++Ee,we[Ee]=se)}we.length=Ee+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),_e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Oe=0,U=we.length;Oe<U;Oe++){let se=we[Oe],ue=Math.floor(se.start/4),ve=Math.ceil(se.count/4),le=ue%_.width,Ce=Math.floor(ue/_.width),Xe=ve,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,le,Ce,Xe,me,q,ge,_.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function mt(C,_,q){let ge=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ge=i.TEXTURE_3D);let he=it(C,_),we=_.source;t.bindTexture(ge,C.__webglTexture,i.TEXTURE0+q);let Ee=n.get(we);if(we.version!==Ee.__version||he===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let me=dt.getPrimaries(dt.workingColorSpace),$e=_.colorSpace===zn?null:dt.getPrimaries(_.colorSpace),ke=_.colorSpace===zn||me===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let ae=T(_.image,!1,s.maxTextureSize);ae=Ve(_,ae);let _e=r.convert(_.format,_.colorSpace),Oe=r.convert(_.type),U=A(_.internalFormat,_e,Oe,_.normalized,_.colorSpace,_.isVideoTexture);nt(ge,_);let se,ue=_.mipmaps,ve=_.isVideoTexture!==!0,le=Ee.__version===void 0||he===!0,Ce=we.dataReady,Xe=b(_,ae);if(_.isDepthTexture)U=p(_.format===Mi,_.type),le&&(ve?t.texStorage2D(i.TEXTURE_2D,1,U,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,U,ae.width,ae.height,0,_e,Oe,null));else if(_.isDataTexture)if(ue.length>0){ve&&le&&t.texStorage2D(i.TEXTURE_2D,Xe,U,ue[0].width,ue[0].height);for(let me=0,$e=ue.length;me<$e;me++)se=ue[me],ve?Ce&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,_e,Oe,se.data):t.texImage2D(i.TEXTURE_2D,me,U,se.width,se.height,0,_e,Oe,se.data);_.generateMipmaps=!1}else ve?(le&&t.texStorage2D(i.TEXTURE_2D,Xe,U,ae.width,ae.height),Ce&&St(_,ae,_e,Oe)):t.texImage2D(i.TEXTURE_2D,0,U,ae.width,ae.height,0,_e,Oe,ae.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ve&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,U,ue[0].width,ue[0].height,ae.depth);for(let me=0,$e=ue.length;me<$e;me++)if(se=ue[me],_.format!==Mn)if(_e!==null)if(ve){if(Ce)if(_.layerUpdates.size>0){let ke=Uc(se.width,se.height,_.format,_.type);for(let Pe of _.layerUpdates){let at=se.data.subarray(Pe*ke/se.data.BYTES_PER_ELEMENT,(Pe+1)*ke/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Pe,se.width,se.height,1,_e,at)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,se.width,se.height,ae.depth,_e,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,U,se.width,se.height,ae.depth,0,se.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,se.width,se.height,ae.depth,_e,Oe,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,U,se.width,se.height,ae.depth,0,_e,Oe,se.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ve&&le&&t.texStorage2D(i.TEXTURE_2D,Xe,U,ue[0].width,ue[0].height);for(let me=0,$e=ue.length;me<$e;me++)se=ue[me],_.format!==Mn?_e!==null?ve?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,_e,se.data):t.compressedTexImage2D(i.TEXTURE_2D,me,U,se.width,se.height,0,se.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Ce&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,_e,Oe,se.data):t.texImage2D(i.TEXTURE_2D,me,U,se.width,se.height,0,_e,Oe,se.data)}else if(_.isDataArrayTexture)if(ve){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,U,ae.width,ae.height,ae.depth),Ce)if(_.layerUpdates.size>0){let me=Uc(ae.width,ae.height,_.format,_.type);for(let $e of _.layerUpdates){let ke=ae.data.subarray($e*me/ae.data.BYTES_PER_ELEMENT,($e+1)*me/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,ae.width,ae.height,1,_e,Oe,ke)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,_e,Oe,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,ae.width,ae.height,ae.depth,0,_e,Oe,ae.data);else if(_.isData3DTexture)ve?(le&&t.texStorage3D(i.TEXTURE_3D,Xe,U,ae.width,ae.height,ae.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,_e,Oe,ae.data)):t.texImage3D(i.TEXTURE_3D,0,U,ae.width,ae.height,ae.depth,0,_e,Oe,ae.data);else if(_.isFramebufferTexture){if(le)if(ve)t.texStorage2D(i.TEXTURE_2D,Xe,U,ae.width,ae.height);else{let me=ae.width,$e=ae.height;for(let ke=0;ke<Xe;ke++)t.texImage2D(i.TEXTURE_2D,ke,U,me,$e,0,_e,Oe,null),me>>=1,$e>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let me=i.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==me){me.appendChild(ae),u.add(_),me.onpaint=at=>{let ht=at.changedElements;for(let Nt of u)ht.includes(Nt.image)&&(Nt.needsUpdate=!0)},me.requestPaint();return}let $e;try{$e=me.getElementImageDefaultSize(ae)}catch(at){if(at.name!=="InvalidStateError")throw at;me.requestPaint();return}let ke=Math.ceil($e.width),Pe=Math.ceil($e.height);if(ke===0||Pe===0)return;(le||C.__width!==ke||C.__height!==Pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ke,Pe,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=ke,C.__height=Pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ae,{width:ke,height:Pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ve&&le){let me=qe(ue[0]);t.texStorage2D(i.TEXTURE_2D,Xe,U,me.width,me.height)}for(let me=0,$e=ue.length;me<$e;me++)se=ue[me],ve?Ce&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,_e,Oe,se):t.texImage2D(i.TEXTURE_2D,me,U,_e,Oe,se);_.generateMipmaps=!1}else if(ve){if(le){let me=qe(ae);t.texStorage2D(i.TEXTURE_2D,Xe,U,me.width,me.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Oe,ae)}else t.texImage2D(i.TEXTURE_2D,0,U,_e,Oe,ae);R(_)&&_.mipmapsAutoUpdate===!0&&E(ge),Ee.__version=we.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function pe(C,_,q){if(_.image.length!==6)return;let ge=it(C,_),he=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let we=n.get(he);if(he.version!==we.__version||ge===!0){t.activeTexture(i.TEXTURE0+q);let Ee=dt.getPrimaries(dt.workingColorSpace),re=_.colorSpace===zn?null:dt.getPrimaries(_.colorSpace),ae=_.colorSpace===zn||Ee===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let _e=_.isCompressedTexture||_.image[0].isCompressedTexture,Oe=_.image[0]&&_.image[0].isDataTexture,U=[];for(let Pe=0;Pe<6;Pe++)!_e&&!Oe?U[Pe]=T(_.image[Pe],!0,s.maxCubemapSize):U[Pe]=Oe?_.image[Pe].image:_.image[Pe],U[Pe]=Ve(_,U[Pe]);let se=U[0],ue=r.convert(_.format,_.colorSpace),ve=r.convert(_.type),le=A(_.internalFormat,ue,ve,_.normalized,_.colorSpace),Ce=_.isVideoTexture!==!0,Xe=we.__version===void 0||ge===!0,me=he.dataReady,$e=b(_,se);nt(i.TEXTURE_CUBE_MAP,_);let ke;if(_.isDepthTexture){if(le=p(_.format===Mi,_.type),Xe)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,le,se.width,se.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,le,se.width,se.height,0,ue,ve,null)}else if(_e){Ce&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,le,se.width,se.height);for(let Pe=0;Pe<6;Pe++){ke=U[Pe].mipmaps;for(let at=0;at<ke.length;at++){let ht=ke[at];_.format!==Mn?ue!==null?Ce?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,at,0,0,ht.width,ht.height,ue,ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,at,le,ht.width,ht.height,0,ht.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,at,0,0,ht.width,ht.height,ue,ve,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,at,le,ht.width,ht.height,0,ue,ve,ht.data)}}}else{if(ke=_.mipmaps,Ce&&Xe){ke.length>0&&$e++;let Pe=qe(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,le,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Oe){Ce?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,U[Pe].width,U[Pe].height,ue,ve,U[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,le,U[Pe].width,U[Pe].height,0,ue,ve,U[Pe].data);for(let at=0;at<ke.length;at++){let Nt=ke[at].image[Pe].image;Ce?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,at+1,0,0,Nt.width,Nt.height,ue,ve,Nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,at+1,le,Nt.width,Nt.height,0,ue,ve,Nt.data)}}else{Ce?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ue,ve,U[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,le,ue,ve,U[Pe]);for(let at=0;at<ke.length;at++){let ht=ke[at];Ce?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,at+1,0,0,ue,ve,ht.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,at+1,le,ue,ve,ht.image[Pe])}}}R(_)&&_.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),we.__version=he.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function gt(C,_,q,ge,he,we){let Ee=r.convert(q.format,q.colorSpace),re=r.convert(q.type),ae=A(q.internalFormat,Ee,re,q.normalized,q.colorSpace),_e=n.get(_),Oe=n.get(q);if(Oe.__renderTarget=_,!_e.__hasExternalTextures){let U=Math.max(1,_.width>>we),se=Math.max(1,_.height>>we);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,we,ae,U,se,_.depth,0,Ee,re,null):t.texImage2D(he,we,ae,U,se,0,Ee,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Re(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,he,Oe.__webglTexture,0,wt(_)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,he,Oe.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(C,_,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),_.depthBuffer){let ge=_.depthTexture,he=ge&&ge.isDepthTexture?ge.type:null,we=p(_.stencilBuffer,he),Ee=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(_),we,_.width,_.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(_),we,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,we,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,C)}else{let ge=_.textures;for(let he=0;he<ge.length;he++){let we=ge[he],Ee=r.convert(we.format,we.colorSpace),re=r.convert(we.type),ae=A(we.internalFormat,Ee,re,we.normalized,we.colorSpace);Re(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(_),ae,_.width,_.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(_),ae,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ae,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(C,_,q){let ge=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(_.depthTexture);he.__renderTarget=_;let we=ge?_.depthTexture.image[0]:_.depthTexture.image;(!he.__webglTexture||we.width!==_.width||we.height!==_.height)&&(we.width=_.width,we.height=_.height,_.depthTexture.needsUpdate=!0),ge?Te(_.depthTexture,0):Ae(_.depthTexture,0);let Ee=he.__webglTexture,re=wt(_),ae=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,_e=_.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===xi)Re(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ae,Ee,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ae,Ee,0);else if(_.depthTexture.format===Mi)Re(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ae,Ee,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ae,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ot(C){let _=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let ge=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ge){let he=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ge.removeEventListener("dispose",he)};ge.addEventListener("dispose",he),_.__depthDisposeCallback=he}_.__boundDepthTexture=ge}if(C.depthTexture&&!_.__autoAllocateDepthBuffer)if(q)for(let ge=0;ge<6;ge++)Pt(_.__webglFramebuffer[ge],C,ge);else C.texture.mipmaps.length>0?Pt(_.__webglFramebuffer[0],C,0):Pt(_.__webglFramebuffer,C,0);else if(q){_.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ge]),_.__webglDepthbuffer[ge]===void 0)_.__webglDepthbuffer[ge]=i.createRenderbuffer(),je(_.__webglDepthbuffer[ge],C,!1);else{let he=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=_.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,we)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),je(_.__webglDepthbuffer,C,!1);else{let he=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(C,_,q){let ge=n.get(C);_!==void 0&&gt(ge.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Ot(C)}function Vt(C){let _=C.texture,q=n.get(C),ge=n.get(_);C.addEventListener("dispose",Y),N(C);let he=C.textures,we=C.isWebGLCubeRenderTarget===!0,Ee=he.length>1;if(Ee||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=_.version,a.memory.textures++),we){q.__webglFramebuffer=[];for(let re=0;re<6;re++)if(_.mipmaps.length>0){q.__webglFramebuffer[re]=[];for(let ae=0;ae<_.mipmaps.length;ae++)q.__webglFramebuffer[re][ae]=i.createFramebuffer()}else q.__webglFramebuffer[re]=i.createFramebuffer()}else{if(_.mipmaps.length>0){q.__webglFramebuffer=[];for(let re=0;re<_.mipmaps.length;re++)q.__webglFramebuffer[re]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let re=0,ae=he.length;re<ae;re++){let _e=n.get(he[re]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Re(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let re=0;re<he.length;re++){let ae=he[re];q.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[re]);let _e=r.convert(ae.format,ae.colorSpace),Oe=r.convert(ae.type),U=A(ae.internalFormat,_e,Oe,ae.normalized,ae.colorSpace,C.isXRRenderTarget===!0),se=wt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,U,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,q.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),je(q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),nt(i.TEXTURE_CUBE_MAP,_);for(let re=0;re<6;re++)if(_.mipmaps.length>0)for(let ae=0;ae<_.mipmaps.length;ae++)gt(q.__webglFramebuffer[re][ae],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ae);else gt(q.__webglFramebuffer[re],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);R(_)?E(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let re=0,ae=he.length;re<ae;re++){let _e=he[re],Oe=n.get(_e),U=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(U=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,Oe.__webglTexture),nt(U,_e),gt(q.__webglFramebuffer,C,_e,i.COLOR_ATTACHMENT0+re,U,0),R(_e)&&E(U)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(re=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,ge.__webglTexture),nt(re,_),_.mipmaps.length>0)for(let ae=0;ae<_.mipmaps.length;ae++)gt(q.__webglFramebuffer[ae],C,_,i.COLOR_ATTACHMENT0,re,ae);else gt(q.__webglFramebuffer,C,_,i.COLOR_ATTACHMENT0,re,0);R(_)?E(re):_.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Ot(C)}function H(C){let _=C.textures;for(let q=0,ge=_.length;q<ge;q++){let he=_[q];if(R(he)&&he.mipmapsAutoUpdate===!0){let we=P(C),Ee=n.get(he).__webglTexture;t.bindTexture(we,Ee),E(we),t.unbindTexture()}}}let Yt=[];function Tt(C){if(C.samples>0){if(Re(C)===!1){let _=C.textures,q=C.width,ge=C.height,he=i.COLOR_BUFFER_BIT,we=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(C),re=_.length>1;if(re)for(let _e=0;_e<_.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let _e=0;_e<_.length;_e++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[_e]);let Oe=n.get(_[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,q,ge,0,0,q,ge,he,i.NEAREST),l===!0&&(Yt.length=0,Yt.push(i.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Yt.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let _e=0;_e<_.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[_e]);let Oe=n.get(_[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let _=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function wt(C){return Math.min(s.maxSamples,C.samples)}function Re(C){let _=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ct(C){let _=a.render.frame;f.get(C)!==_&&(f.set(C,_),C.update())}function Ve(C,_){let q=C.colorSpace,ge=C.format,he=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Rr&&q!==zn&&(dt.getTransfer(q)===Et?(ge!==Mn||he!==Tn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",q)),_}function qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=ne,this.getTextureUnits=ce,this.setTextureUnits=d,this.setTexture2D=Ae,this.setTexture2DArray=Ie,this.setTexture3D=Ue,this.setTextureCube=Te,this.rebindTextures=Fe,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Re,this.dispose=J}function Sv(i,e){function t(n,s=zn){let r,a=dt.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xc)return i.BYTE;if(n===_c)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===So)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===Sc)return i.ALPHA;if(n===bc)return i.RGB;if(n===Mn)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===wc)return i.RED;if(n===Ao)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===To)return i.RG_INTEGER;if(n===Eo)return i.RGBA_INTEGER;if(n===jr||n===ea||n===ta||n===na)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ro||n===Co||n===Po||n===Io)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lo||n===Do||n===No||n===Uo||n===Fo||n===ia||n===Oo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lo||n===Do)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===No)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Uo)return r.COMPRESSED_R11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ia)return r.COMPRESSED_RG11_EAC;if(n===Oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bo||n===zo||n===ko||n===Vo||n===Go||n===Ho||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===$o||n===Jo||n===Ko)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ko)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Go)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ho)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$o)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ko)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qo||n===jo||n===el)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qo)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tl||n===nl||n===sa||n===il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`,Jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zt({vertexShader:bv,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kc=class extends _i{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,h=null,v=null,x=null,y=typeof XRWebGLBinding<"u",m=new Jc,g={},T=t.getContextAttributes(),R=null,E=null,P=[],A=[],p=new Ke,b=null,N=null,L=new dn;L.viewport=new et;let k=new dn;k.viewport=new et;let Y=[L,k],F=new xo,G=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let Ae=P[ie];return Ae===void 0&&(Ae=new Qs,P[ie]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function(ie){let Ae=P[ie];return Ae===void 0&&(Ae=new Qs,P[ie]=Ae),Ae.getGripSpace()},this.getHand=function(ie){let Ae=P[ie];return Ae===void 0&&(Ae=new Qs,P[ie]=Ae),Ae.getHandSpace()};function Q(ie){let Ae=A.indexOf(ie.inputSource);if(Ae===-1)return;let Ie=P[Ae];Ie!==void 0&&(Ie.update(ie.inputSource,ie.frame,c||a),Ie.dispatchEvent({type:ie.type,data:ie.inputSource}))}function V(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",te);for(let ie=0;ie<P.length;ie++){let Ae=A[ie];Ae!==null&&(A[ie]=null,P[ie].disconnect(Ae))}G=null,J=null,m.reset();for(let ie in g)delete g[ie];if(e.setRenderTarget(R),v=null,h=null,u=null,s=null,E=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(p.width,p.height,!1),N!==null){let ie=N.camera;ie.fov=N.fov,ie.zoom=N.zoom,ie.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return h!==null?h:v},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",te),T.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Ue=null,Te=null;T.depth&&(Te=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=T.stencil?Mi:xi,Ue=T.stencil?ys:si);let We={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(We),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new Nn(h.textureWidth,h.textureHeight,{format:Mn,type:Tn,depthTexture:new Oi(h.textureWidth,h.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ie={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),E=new Nn(v.framebufferWidth,v.framebufferHeight,{format:Mn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(ie){for(let Ae=0;Ae<ie.removed.length;Ae++){let Ie=ie.removed[Ae],Ue=A.indexOf(Ie);Ue>=0&&(A[Ue]=null,P[Ue].disconnect(Ie))}for(let Ae=0;Ae<ie.added.length;Ae++){let Ie=ie.added[Ae],Ue=A.indexOf(Ie);if(Ue===-1){for(let We=0;We<P.length;We++)if(We>=A.length){A.push(Ie),Ue=We;break}else if(A[We]===null){A[We]=Ie,Ue=We;break}if(Ue===-1)break}let Te=P[Ue];Te&&Te.connect(Ie)}}function K(ie,Ae){Ae===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(Ae.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let Ae=ie.near,Ie=ie.far;m.texture!==null&&(m.depthNear>0&&(Ae=m.depthNear),m.depthFar>0&&(Ie=m.depthFar)),F.near=k.near=L.near=Ae,F.far=k.far=L.far=Ie,(G!==F.near||J!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),G=F.near,J=F.far),F.layers.mask=ie.layers.mask|6,L.layers.mask=F.layers.mask&-5,k.layers.mask=F.layers.mask&-3;let Ue=ie.parent,Te=F.cameras;K(F,Ue);for(let We=0;We<Te.length;We++)K(Te[We],Ue);F.projectionMatrix.copy(L.projectionMatrix),F.projectionMatrixInverse.copy(L.projectionMatrixInverse),N===null&&ie.isPerspectiveCamera&&(N={camera:ie,fov:ie.fov,zoom:ie.zoom}),ne(ie,F,Ue)};function ne(ie,Ae,Ie){Ie===null?ie.matrix.copy(Ae.matrixWorld):(ie.matrix.copy(Ie.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(Ae.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(Ae.projectionMatrix),ie.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=ja*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&v===null))return l},this.setFoveation=function(ie){l=ie,h!==null&&(h.fixedFoveation=ie),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=ie)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(ie){return g[ie]};let ce=null;function d(ie,Ae){if(f=Ae.getViewerPose(c||a),x=Ae,f!==null){let Ie=f.views;v!==null&&(e.setRenderTargetFramebuffer(E,v.framebuffer),e.setRenderTarget(E));let Ue=!1;Ie.length!==F.cameras.length&&(F.cameras.length=0,Ue=!0);for(let ze=0;ze<Ie.length;ze++){let nt=Ie[ze],it=null;if(v!==null)it=v.getViewport(nt);else{let St=u.getViewSubImage(h,nt);it=St.viewport,ze===0&&(e.setRenderTargetTextures(E,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(E))}let tt=Y[ze];tt===void 0&&(tt=new dn,tt.layers.enable(ze),tt.viewport=new et,Y[ze]=tt),tt.matrix.fromArray(nt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(nt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(it.x,it.y,it.width,it.height),ze===0&&(F.matrix.copy(tt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ue===!0&&F.cameras.push(tt)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let ze=u.getDepthInformation(Ie[0]);ze&&ze.isValid&&ze.texture&&m.init(ze,s.renderState)}if(Te&&Te.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let ze=0;ze<Ie.length;ze++){let nt=Ie[ze].camera;if(nt){let it=g[nt];it||(it=new kr,g[nt]=it);let tt=u.getCameraImage(nt);it.sourceTexture=tt}}}}for(let Ie=0;Ie<P.length;Ie++){let Ue=A[Ie],Te=P[Ie];Ue!==null&&Te!==void 0&&Te.update(Ue,Ae,c||a)}ce&&ce(ie,Ae),Ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ae}),x=null}let Ge=new rf;Ge.setAnimationLoop(d),this.setAnimationLoop=function(ie){ce=ie},this.dispose=function(){}}},Av=new ft,mf=new rt;mf.set(-1,0,0,0,1,0,0,0,1);function Tv(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Lc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,T,R,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&v(m,g,E)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,T,R):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===yn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===yn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let T=e.get(g),R=T.envMap,E=T.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(Av.makeRotationFromEuler(E)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(mf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,T,R){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*T,m.scale.value=R*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function v(m,g,T){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===yn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let T=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ev(i,e,t,n){let s={},r={};function a(T,R){let E=R.program;n.uniformBlockBinding(T,E,s[T.id])}function o(T,R){let E=s[T.id];E===void 0&&(x(T),E=l(T),s[T.id]=E,T.addEventListener("dispose",m));let P=R.program;n.updateUBOMapping(T,P);let A=e.render.frame;r[T.id]!==A&&(c(T),r[T.id]=A)}function l(T){let R=i.createBuffer(),E=T.__size,P=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,E,P),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(T){let R=s[T.id],E=T.uniforms,P=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let A=0,p=E.length;A<p;A++){let b=E[A];if(Array.isArray(b))for(let N=0,L=b.length;N<L;N++)f(b[N],A,N,P);else f(b,A,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,R,E,P){if(h(T,R,E,P)===!0){let A=T.__offset,p=T.value;if(Array.isArray(p)){let b=0;for(let N=0;N<p.length;N++){let L=p[N],k=y(L,!0);u(L,T.__data,b),b+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,T.__data)}}function u(T,R,E){typeof T=="number"||typeof T=="boolean"?R[E]=T:T.isMatrix3?(R[E]=T.elements[0],R[E+1]=T.elements[1],R[E+2]=T.elements[2],R[E+3]=0,R[E+4]=T.elements[3],R[E+5]=T.elements[4],R[E+6]=T.elements[5],R[E+7]=0,R[E+8]=T.elements[6],R[E+9]=T.elements[7],R[E+10]=T.elements[8],R[E+11]=0):ArrayBuffer.isView(T)?R.set(T.subarray(0,R.length-E),E):T.toArray(R,E)}function h(T,R,E,P){let A=T.value,p=R+"_"+E;if(Array.isArray(A)){P[p]===void 0&&(P[p]=[]);let b=P[p],N=!1;for(let L=0;L<A.length;L++)v(A[L],b,L)===!0&&(N=!0);return N}return v(A,P,p)}function v(T,R,E){if(R[E]===void 0)return typeof T=="number"||typeof T=="boolean"?R[E]=T:ArrayBuffer.isView(T)?R[E]=T.slice():R[E]=T.clone(),!0;{let P=R[E];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return R[E]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(P.equals(T)===!1)return P.copy(T),!0}}return!1}function x(T){let R=T.uniforms,E=0,P=16;for(let p=0,b=R.length;p<b;p++){let N=Array.isArray(R[p])?R[p]:[R[p]];for(let L=0,k=N.length;L<k;L++){let Y=N[L],F=Array.isArray(Y.value)?Y.value:[Y.value],G=Array.isArray(R[p])||Array.isArray(Y.value),J=E;for(let V=0,te=F.length;V<te;V++){let K=F[V],ne=y(K,G),ce=E%P,d=ce%ne.boundary,Ge=ce+d;E+=d,Ge!==0&&P-Ge<ne.storage&&(E+=P-Ge),V===0&&(J=E),E+=ne.storage}let Q=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new Q((E-J)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=J}}let A=E%P;return A>0&&(E+=P-A),T.__size=E,T.__cache={},this}function y(T,R){let E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=16,E.storage=48):T.isMatrix4?(E.boundary=16,E.storage=64):T.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(E.boundary=16,E.storage=T.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",T),R===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(T){let R=T.target;R.removeEventListener("dispose",m),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:g}}var Rv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function Cv(){return Si===null&&(Si=new Zi(Rv,16,16,ns,ri),Si.name="DFG_LUT",Si.minFilter=en,Si.magFilter=en,Si.wrapS=Yn,Si.wrapT=Yn,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var hl=class{constructor(e={}){let{canvas:t=Cu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:v=Tn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let y=v,m=new Set([Eo,To,Ao]),g=new Set([Tn,si,lr,ys,bo,wo]),T=new Uint32Array(4),R=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,A=null,p=[],b=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,k=!1,Y=null,F=null,G=null,J=null;this._outputColorSpace=fn;let Q=0,V=0,te=null,K=-1,ne=null,ce=new et,d=new et,Ge=null,ie=new lt(0),Ae=0,Ie=t.width,Ue=t.height,Te=1,We=null,fe=null,ze=new et(0,0,Ie,Ue),nt=new et(0,0,Ie,Ue),it=!1,tt=new $i,St=new so,mt=!1,pe=!1,gt=new ft,je=new O,Pt=new et,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function Vt(){return te===null?Te:1}let H=n;function Yt(M,B){return t.getContext(M,B)}let Tt,wt,Re,ct,Ve,qe,C,_,q,ge,he,we,Ee,re,ae,_e,Oe,U,se,ue,ve,le,Ce;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),H===null){let B="webgl2";if(H=Yt(B,M),H===null)throw Yt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(M){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Qe("WebGLRenderer: "+M.message),M}function Xe(){Tt=new k0(H),Tt.init(),ve=new Sv(H,Tt),wt=new C0(H,Tt,e,ve),Re=new yv(H,Tt),wt.reversedDepthBuffer&&h&&Re.buffers.depth.setReversed(!0),F=H.createFramebuffer(),G=H.createFramebuffer(),J=H.createFramebuffer(),ct=new H0(H),Ve=new av,qe=new Mv(H,Tt,Re,Ve,wt,ve,ct),C=new z0(L),_=new Gd(H),le=new E0(H,_),q=new V0(H,_,ct,le),ge=new X0(H,q,_,le,ct),U=new W0(H,wt,qe),ae=new P0(Ve),he=new rv(L,C,Tt,wt,le,ae),we=new Tv(L,Ve),Ee=new lv,re=new pv(Tt),Oe=new T0(L,C,Re,ge,x,l),_e=new _v(L,ge,wt),Ce=new Ev(H,ct,wt,Re),se=new R0(H,Tt,ct),ue=new G0(H,Tt,ct),ct.programs=he.programs,L.capabilities=wt,L.extensions=Tt,L.properties=Ve,L.renderLists=Ee,L.shadowMap=_e,L.state=Re,L.info=ct}y!==Tn&&(N=new Y0(y,t.width,t.height,o,s,r));let me=new Kc(L,H);this.xr=me,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let M=Tt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Tt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(M){M===void 0||M===Te||(Te=M,this.setSize(Ie,Ue,!1))},this.getSize=function(M){return M.set(Ie,Ue)},this.setSize=function(M,B,ee=!0){if(me.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=M,Ue=B,t.width=Math.floor(M*Te),t.height=Math.floor(B*Te),ee===!0&&(t.style.width=M+"px",t.style.height=B+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,M,B)},this.getDrawingBufferSize=function(M){return M.set(Ie*Te,Ue*Te).floor()},this.setDrawingBufferSize=function(M,B,ee){Ie=M,Ue=B,Te=ee,t.width=Math.floor(M*ee),t.height=Math.floor(B*ee),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,M,B)},this.setEffects=function(M){if(y===Tn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let B=0;B<M.length;B++)if(M[B].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ce)},this.getViewport=function(M){return M.copy(ze)},this.setViewport=function(M,B,ee,X){M.isVector4?ze.set(M.x,M.y,M.z,M.w):ze.set(M,B,ee,X),Re.viewport(ce.copy(ze).multiplyScalar(Vt()).round())},this.getScissor=function(M){return M.copy(nt)},this.setScissor=function(M,B,ee,X){M.isVector4?nt.set(M.x,M.y,M.z,M.w):nt.set(M,B,ee,X),Re.scissor(d.copy(nt).multiplyScalar(Vt()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(M){Re.setScissorTest(it=M)},this.setOpaqueSort=function(M){We=M},this.setTransparentSort=function(M){fe=M},this.getClearColor=function(M){return M.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(M=!0,B=!0,ee=!0){let X=0;if(M){let w=!1;if(te!==null){let D=te.texture.format;w=m.has(D)}if(w){let D=te.texture.type,W=g.has(D),$=Oe.getClearColor(),oe=Oe.getClearAlpha(),j=$.r,de=$.g,Se=$.b;W?(T[0]=j,T[1]=de,T[2]=Se,T[3]=oe,H.clearBufferuiv(H.COLOR,0,T)):(R[0]=j,R[1]=de,R[2]=Se,R[3]=oe,H.clearBufferiv(H.COLOR,0,R))}else X|=H.COLOR_BUFFER_BIT}B&&(X|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(X|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&H.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),Y=M},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),N!==null&&N.dispose(),Oe.dispose(),Ee.dispose(),re.dispose(),qe.dispose(),Ve.dispose(),C.dispose(),ge.dispose(),q.dispose(),le.dispose(),Ce.dispose(),he.dispose(),me.dispose(),me.removeEventListener("sessionstart",Vi),me.removeEventListener("sessionend",ci),Sn.stop()};function $e(M){M.preventDefault(),Pc("WebGLRenderer: Context Lost."),k=!0}function ke(){Pc("WebGLRenderer: Context Restored."),k=!1;let M=ct.autoReset,B=_e.enabled,ee=_e.autoUpdate,X=_e.needsUpdate,w=_e.type;Xe(),ct.autoReset=M,_e.enabled=B,_e.autoUpdate=ee,_e.needsUpdate=X,_e.type=w}function Pe(M){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function at(M){let B=M.target;B.removeEventListener("dispose",at),ht(B)}function ht(M){Nt(M),Ve.remove(M)}function Nt(M){let B=Ve.get(M).programs;B!==void 0&&(B.forEach(function(ee){he.releaseProgram(ee)}),(M.isShaderMaterial||M.isNodeMaterial)&&he.releaseShaderCache(M))}this.renderBufferDirect=function(M,B,ee,X,w,D){B===null&&(B=Ot);let W=w.isMesh&&w.matrixWorld.determinantAffine()<0,$=Hn(M,B,ee,X,w);Re.setMaterial(X,W);let oe=ee.index,j=1;if(X.wireframe===!0){if(oe=q.getWireframeAttribute(ee),oe===void 0)return;j=2}let de=ee.drawRange,Se=ee.attributes.position,ye=de.start*j,De=(de.start+de.count)*j;D!==null&&(ye=Math.max(ye,D.start*j),De=Math.min(De,(D.start+D.count)*j)),oe!==null?(ye=Math.max(ye,0),De=Math.min(De,oe.count)):Se!=null&&(ye=Math.max(ye,0),De=Math.min(De,Se.count));let Be=De-ye;if(Be<0||Be===1/0)return;le.setup(w,X,$,ee,oe);let Ye,Ze=se;if(oe!==null&&(Ye=_.get(oe),Ze=ue,Ze.setIndex(Ye)),w.isMesh)X.wireframe===!0?(Re.setLineWidth(X.wireframeLinewidth*Vt()),Ze.setMode(H.LINES)):Ze.setMode(H.TRIANGLES);else if(w.isLine){let st=X.linewidth;st===void 0&&(st=1),Re.setLineWidth(st*Vt()),w.isLineSegments?Ze.setMode(H.LINES):w.isLineLoop?Ze.setMode(H.LINE_LOOP):Ze.setMode(H.LINE_STRIP)}else w.isPoints?Ze.setMode(H.POINTS):w.isSprite&&Ze.setMode(H.TRIANGLES);if(w.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))Ze.renderMultiDraw(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount);else{let st=w._multiDrawStarts,Le=w._multiDrawCounts,_t=w._multiDrawCount,ut=oe?_.get(oe).bytesPerElement:1,Ai=Ve.get(X).currentProgram.getUniforms();for(let jt=0;jt<_t;jt++)Ai.setValue(H,"_gl_DrawID",jt),Ze.render(st[jt]/ut,Le[jt])}else if(w.isInstancedMesh)Ze.renderInstances(ye,Be,w.count);else if(ee.isInstancedBufferGeometry){let st=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Le=Math.min(ee.instanceCount,st);Ze.renderInstances(ye,Be,Le)}else Ze.render(ye,Be)};function Rn(M,B,ee,X){Y!==null&&M.isNodeMaterial&&Y.setObject(X,M),mt===!0&&ae.setState(M,ee,!1),M.transparent===!0&&M.side===kt&&M.forceSinglePass===!1?(M.side=yn,M.needsUpdate=!0,on(M,B,X),M.side=yi,M.needsUpdate=!0,on(M,B,X),M.side=kt):on(M,B,X)}this.compile=function(M,B,ee=null){ee===null&&(ee=M),Y!==null&&Y.renderStart(M,B,ee),A=re.get(ee),A.init(B),b.push(A),ee.traverseVisible(function(w){w.isLight&&w.layers.test(B.layers)&&(A.pushLight(w),w.castShadow&&A.pushShadow(w))}),M!==ee&&M.traverseVisible(function(w){w.isLight&&w.layers.test(B.layers)&&(A.pushLight(w),w.castShadow&&A.pushShadow(w))}),A.setupLights(),Y!==null&&Y.updateLights(A.state.lightsArray),pe=this.localClippingEnabled,mt=ae.init(this.clippingPlanes,pe),mt===!0&&ae.setGlobalState(this.clippingPlanes,B),Y!==null&&_e.render(A.state.shadowsArray,ee,B);let X=new Set;return M.traverse(function(w){if(!(w.isMesh||w.isPoints||w.isLine||w.isSprite))return;let D=w.material;if(D)if(Array.isArray(D))for(let W=0;W<D.length;W++){let $=D[W];Rn($,ee,B,w),X.add($)}else Rn(D,ee,B,w),X.add(D)}),A=b.pop(),Y!==null&&Y.renderEnd(),X},this.compileAsync=function(M,B,ee=null){let X=this.compile(M,B,ee);return new Promise(w=>{function D(){if(X.forEach(function(W){let oe=Ve.get(W).currentProgram;(oe===void 0||oe.isReady())&&X.delete(W)}),X.size===0){w(M);return}setTimeout(D,10)}Tt.get("KHR_parallel_shader_compile")!==null?D():setTimeout(D,10)})};let Cn=null;function ki(M){Cn&&Cn(M)}function Vi(){Sn.stop()}function ci(){Sn.start()}let Sn=new rf;Sn.setAnimationLoop(ki),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(M){Cn=M,me.setAnimationLoop(M),M===null?Sn.stop():Sn.start()},me.addEventListener("sessionstart",Vi),me.addEventListener("sessionend",ci),this.render=function(M,B){if(B!==void 0&&B.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;Y!==null&&Y.renderStart(M,B);let ee=me.enabled===!0&&me.isPresenting===!0,X=N!==null&&(te===null||ee)&&N.begin(L,te);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(B),B=me.getCamera()),M.isScene===!0&&M.onBeforeRender(L,M,B,te),A=re.get(M,b.length),A.init(B),A.state.textureUnits=qe.getTextureUnits(),b.push(A),gt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?St.setFromArrayCamera(B):tt.setFromProjectionMatrix(gt,Zn,B.reversedDepth),pe=this.localClippingEnabled,mt=ae.init(this.clippingPlanes,pe),P=Ee.get(M,p.length),P.init(),p.push(P),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let W=L.xr.getDepthSensingMesh();W!==null&&ss(W,B,-1/0,L.sortObjects)}ss(M,B,0,L.sortObjects),P.finish(),Y!==null&&Y.updateLights(A.state.lightsArray),L.sortObjects===!0&&P.sort(We,fe),Fe=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Fe&&Oe.addToRenderList(P,M),this.info.autoReset===!0&&this.info.reset(),mt===!0&&ae.beginShadows();let w=A.state.shadowsArray;if(_e.render(w,M,B),mt===!0&&ae.endShadows(),(X&&N.hasRenderPass())===!1){let W=P.opaque,$=P.transmissive;if(A.setupLights(),B.isArrayCamera){let oe=B.cameras;if($.length>0)for(let j=0,de=oe.length;j<de;j++){let Se=oe[j];rs(W,$,M,Se)}Fe&&Oe.render(M);for(let j=0,de=oe.length;j<de;j++){let Se=oe[j];Ts(P,M,Se,Se.viewport)}}else $.length>0&&rs(W,$,M,B),Fe&&Oe.render(M),Ts(P,M,B)}te!==null&&V===0&&(qe.updateMultisampleRenderTarget(te),qe.updateRenderTargetMipmap(te)),X&&N.end(L),M.isScene===!0&&M.onAfterRender(L,M,B),le.resetDefaultState(),K=-1,ne=null,b.pop(),b.length>0?(A=b[b.length-1],qe.setTextureUnits(A.state.textureUnits),mt===!0&&ae.setGlobalState(L.clippingPlanes,A.state.camera)):A=null,p.pop(),p.length>0?P=p[p.length-1]:P=null,Y!==null&&Y.renderEnd()};function ss(M,B,ee,X){if(M.visible===!1)return;if(M.layers.test(B.layers)){if(M.isGroup)ee=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(B);else if(M.isLight)A.pushLight(M),M.castShadow&&A.pushShadow(M);else if(M.isSprite){let W=B.isArrayCamera?St:tt;if(!M.frustumCulled||M.intersectsFrustum(W)){X&&Pt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(gt);let $=ge.update(M),oe=M.material;oe.visible&&P.push(M,$,oe,ee,Pt.z,null,B)}}else if(M.isMesh||M.isLine||M.isPoints){let W=B.isArrayCamera?St:tt;if(!M.frustumCulled||M.intersectsFrustum(W)){let $=ge.update(M),oe=M.material;if(X&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Pt.copy(M.boundingSphere.center)):($.boundingSphere===null&&$.computeBoundingSphere(),Pt.copy($.boundingSphere.center)),Pt.applyMatrix4(M.matrixWorld).applyMatrix4(gt)),Array.isArray(oe)){let j=$.groups;for(let de=0,Se=j.length;de<Se;de++){let ye=j[de],De=oe[ye.materialIndex];De&&De.visible&&P.push(M,$,De,ee,Pt.z,ye,B)}}else oe.visible&&P.push(M,$,oe,ee,Pt.z,null,B)}}}let D=M.children;for(let W=0,$=D.length;W<$;W++)ss(D[W],B,ee,X)}function Ts(M,B,ee,X){let{opaque:w,transmissive:D,transparent:W}=M;A.setupLightsView(ee),mt===!0&&ae.setGlobalState(L.clippingPlanes,ee),X&&Re.viewport(ce.copy(X)),w.length>0&&Mt(w,B,ee),D.length>0&&Mt(D,B,ee),W.length>0&&Mt(W,B,ee),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function rs(M,B,ee,X){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[X.id]===void 0){let ye=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[X.id]=new Nn(1,1,{generateMipmaps:!0,type:ye?ri:Tn,minFilter:On,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let D=A.state.transmissionRenderTarget[X.id],W=X.viewport||ce;D.setSize(W.z*L.transmissionResolutionScale,W.w*L.transmissionResolutionScale);let $=L.getRenderTarget(),oe=L.getActiveCubeFace(),j=L.getActiveMipmapLevel();L.setRenderTarget(D),L.getClearColor(ie),Ae=L.getClearAlpha(),Ae<1&&L.setClearColor(16777215,.5),L.clear(),Fe&&Oe.render(ee);let de=L.toneMapping;L.toneMapping=Kn;let Se=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),A.setupLightsView(X),mt===!0&&ae.setGlobalState(L.clippingPlanes,X),Mt(M,ee,X),qe.updateMultisampleRenderTarget(D),qe.updateRenderTargetMipmap(D),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let De=0,Be=B.length;De<Be;De++){let Ye=B[De],{object:Ze,geometry:st,material:Le,group:_t}=Ye;if(Le.side===kt&&Ze.layers.test(X.layers)){let ut=Le.side;Le.side=yn,Le.needsUpdate=!0,hi(Ze,ee,X,st,Le,_t),Le.side=ut,Le.needsUpdate=!0,ye=!0}}ye===!0&&(qe.updateMultisampleRenderTarget(D),qe.updateRenderTargetMipmap(D))}L.setRenderTarget($,oe,j),L.setClearColor(ie,Ae),Se!==void 0&&(X.viewport=Se),L.toneMapping=de}function Mt(M,B,ee){let X=B.isScene===!0?B.overrideMaterial:null;for(let w=0,D=M.length;w<D;w++){let W=M[w],{object:$,geometry:oe,group:j}=W,de=W.material;de.allowOverride===!0&&X!==null&&(de=X),$.layers.test(ee.layers)&&hi($,B,ee,oe,de,j)}}function hi(M,B,ee,X,w,D){Y!==null&&w.isNodeMaterial&&Y.setObject(M,w),M.onBeforeRender(L,B,ee,X,w,D),M.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),w.onBeforeRender(L,B,ee,X,M,D),w.transparent===!0&&w.side===kt&&w.forceSinglePass===!1?(w.side=yn,w.needsUpdate=!0,L.renderBufferDirect(ee,B,X,w,M,D),w.side=yi,w.needsUpdate=!0,L.renderBufferDirect(ee,B,X,w,M,D),w.side=kt):L.renderBufferDirect(ee,B,X,w,M,D),M.onAfterRender(L,B,ee,X,w,D)}function Lt(M){let B=0;for(let ee of M)ee.texture!==null&&B++;return B}function on(M,B,ee){B.isScene!==!0&&(B=Ot);let X=Ve.get(M),w=A.state.lights,D=A.state.shadowsArray,W=w.state.version,$=he.getParameters(M,w.state,D,B,ee,A.state.lightProbeGridArray),oe=he.getProgramCacheKey($),j=X.programs;X.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let de=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;X.envMap=C.get(M.envMap||X.environment,de),X.envMapRotation=X.environment!==null&&M.envMap===null?B.environmentRotation:M.envMapRotation,j===void 0&&(M.addEventListener("dispose",at),j=new Map,X.programs=j,X.programVariants=new Map);let Se=j.get(oe);if(Se!==void 0){if(X.currentProgram===Se&&X.lightsStateVersion===W)return Qn(M,$),Se}else $.uniforms=he.getUniforms(M),Y!==null&&M.isNodeMaterial&&Y.build(M,ee,$),M.onBeforeCompile($,L),Se=he.acquireProgram($,oe),j.set(oe,Se),X.uniforms=$.uniforms;let ye=X.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ye.clippingPlanes=ae.uniform),Qn(M,$),X.needsLights=Wn(M),X.lightsStateVersion=W,X.needsLights&&(ye.ambientLightColor.value=w.state.ambient,ye.sunLights.value=w.state.sun,ye.sunLightShadows.value=w.state.sunShadow,ye.directionalLights.value=w.state.directional,ye.directionalLightShadows.value=w.state.directionalShadow,ye.spotLights.value=w.state.spot,ye.spotLightShadows.value=w.state.spotShadow,ye.rectAreaLights.value=w.state.rectArea,ye.ltc_1.value=w.state.rectAreaLTC1,ye.ltc_2.value=w.state.rectAreaLTC2,ye.pointLights.value=w.state.point,ye.pointLightShadows.value=w.state.pointShadow,ye.hemisphereLights.value=w.state.hemi,ye.sunShadowMatrix.value=w.state.sunShadowMatrix,ye.sunShadowCascade.value=w.state.sunShadowCascade,ye.directionalShadowMatrix.value=w.state.directionalShadowMatrix,ye.spotLightMatrix.value=w.state.spotLightMatrix,ye.spotLightMap.value=w.state.spotLightMap,ye.pointShadowMatrix.value=w.state.pointShadowMatrix),X.numLightProbeGrids=Lt(A.state.lightProbeGridArray),X.currentProgram=Se,X.uniformsList=null,Se}function Zt(M,B,ee,X,w){let D=Ve.get(M),W=D.currentProgram.id+","+X+","+w,$=D.programVariants.get(W);return $===void 0?($=on(M,B,ee),D.programVariants.set(W,$)):(D.currentProgram=$,D.uniformsList=null,D.outputColorSpace=X,D.toneMapping=w),$}function Qt(M){if(M.uniformsList===null){let B=M.currentProgram.getUniforms();M.uniformsList=hr.seqWithValue(B.seq,M.uniforms)}return M.uniformsList}function Qn(M,B){let ee=Ve.get(M);ee.outputColorSpace=B.outputColorSpace,ee.batching=B.batching,ee.batchingColor=B.batchingColor,ee.instancing=B.instancing,ee.instancingColor=B.instancingColor,ee.instancingMorph=B.instancingMorph,ee.skinning=B.skinning,ee.morphTargets=B.morphTargets,ee.morphNormals=B.morphNormals,ee.morphColors=B.morphColors,ee.morphTargetsCount=B.morphTargetsCount,ee.numClippingPlanes=B.numClippingPlanes,ee.numIntersection=B.numClipIntersection,ee.vertexAlphas=B.vertexAlphas,ee.vertexTangents=B.vertexTangents,ee.toneMapping=B.toneMapping}function Hn(M,B,ee,X,w){B.isScene!==!0&&(B=Ot),qe.resetTextureUnits();let D=B.fog,W=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,$=te===null?L.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:dt.workingColorSpace,oe=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,j=C.get(X.envMap||W,oe),de=X.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Se=!!ee.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ye=!!ee.morphAttributes.position,De=!!ee.morphAttributes.normal,Be=!!ee.morphAttributes.color,Ye=Kn;X.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ye=L.toneMapping);let Ze=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,st=Ze!==void 0?Ze.length:0,Le=Ve.get(X),_t=A.state.lights;if(mt===!0&&(pe===!0||M!==ne)){let It=M===ne&&X.id===K;ae.setState(X,M,It)}let ut=!1,Ai=!1;X.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==_t.state.version||w.isBatchedMesh&&Le.batching===!1||!w.isBatchedMesh&&Le.batching===!0||w.isBatchedMesh&&Le.batchingColor===!0&&w._colorsTexture===null||w.isBatchedMesh&&Le.batchingColor===!1&&w._colorsTexture!==null||w.isInstancedMesh&&Le.instancing===!1||!w.isInstancedMesh&&Le.instancing===!0||w.isSkinnedMesh&&Le.skinning===!1||!w.isSkinnedMesh&&Le.skinning===!0||w.isInstancedMesh&&Le.instancingColor===!0&&w.instanceColor===null||w.isInstancedMesh&&Le.instancingColor===!1&&w.instanceColor!==null||w.isInstancedMesh&&Le.instancingMorph===!0&&w.morphTexture===null||w.isInstancedMesh&&Le.instancingMorph===!1&&w.morphTexture!==null||Le.envMap!==j||X.fog===!0&&Le.fog!==D||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ae.numPlanes||Le.numIntersection!==ae.numIntersection)||Le.vertexAlphas!==de||Le.vertexTangents!==Se||Le.morphTargets!==ye||Le.morphNormals!==De||Le.morphColors!==Be||Le.morphTargetsCount!==st||Le.numLightProbeGrids!==Lt(A.state.lightProbeGridArray)?ut=!0:(Le.outputColorSpace!==$||Le.toneMapping!==Ye)&&(Ai=!0):(ut=!0,Le.__version=X.version);let jt=Le.currentProgram;(ut===!0||Ai===!0)&&(jt=Ai===!0?Zt(X,B,w,$,Ye):on(X,B,w),Y&&X.isNodeMaterial&&Y.onUpdateProgram(X,jt,Le));let Es=!1,jn=!1,ui=!1,vt=jt.getUniforms(),Gt=Le.uniforms;if(Re.useProgram(jt.program)&&(Es=!0,jn=!0,ui=!0),X.id!==K&&(K=X.id,jn=!0),Es||ne!==M){Re.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),vt.setValue(H,"projectionMatrix",M.projectionMatrix),vt.setValue(H,"viewMatrix",M.matrixWorldInverse);let Ut=vt.map.cameraPosition;Ut!==void 0&&Ut.setValue(H,je.setFromMatrixPosition(M.matrixWorld)),wt.logarithmicDepthBuffer&&vt.setValue(H,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&vt.setValue(H,"isOrthographic",M.isOrthographicCamera===!0),ne!==M&&(ne=M,jn=!0,ui=!0)}if(Le.needsLights&&(_t.state.sunShadowMap.length>0&&vt.setValue(H,"sunShadowMap",_t.state.sunShadowMap,qe),_t.state.directionalShadowMap.length>0&&vt.setValue(H,"directionalShadowMap",_t.state.directionalShadowMap,qe),_t.state.spotShadowMap.length>0&&vt.setValue(H,"spotShadowMap",_t.state.spotShadowMap,qe),_t.state.pointShadowMap.length>0&&vt.setValue(H,"pointShadowMap",_t.state.pointShadowMap,qe)),w.isSkinnedMesh){vt.setOptional(H,w,"bindMatrix"),vt.setOptional(H,w,"bindMatrixInverse");let It=w.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),vt.setValue(H,"boneTexture",It.boneTexture,qe))}w.isBatchedMesh&&(vt.setOptional(H,w,"batchingTexture"),vt.setValue(H,"batchingTexture",w._matricesTexture,qe),vt.setOptional(H,w,"batchingIdTexture"),vt.setValue(H,"batchingIdTexture",w._indirectTexture,qe),vt.setOptional(H,w,"batchingColorTexture"),w._colorsTexture!==null&&vt.setValue(H,"batchingColorTexture",w._colorsTexture,qe));let Pn=ee.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&U.update(w,ee,jt),(jn||Le.receiveShadow!==w.receiveShadow)&&(Le.receiveShadow=w.receiveShadow,vt.setValue(H,"receiveShadow",w.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(Gt.envMapIntensity.value=B.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=Cv()),jn){if(vt.setValue(H,"toneMappingExposure",L.toneMappingExposure),Le.needsLights&&vn(Gt,ui),D&&X.fog===!0&&we.refreshFogUniforms(Gt,D),we.refreshMaterialUniforms(Gt,X,Te,Ue,A.state.transmissionRenderTarget[M.id]),Le.needsLights&&Le.numLightProbeGrids>0){let It=E,Ut=0;for(let Xn of A.state.lightProbeGridArray)Xn.texture!==null&&(It.textures[Ut]=Xn.texture,It.min[Ut]=Xn.boundingBox.min,It.max[Ut]=Xn.boundingBox.max,It.resolution[Ut]=Xn.resolution,It.intensity[Ut]=Xn.intensity,Ut++);for(let Xn in It)It[Xn].length=Ut;Gt.probesSH.value=It.textures,Gt.probesMin.value=It.min,Gt.probesMax.value=It.max,Gt.probesResolution.value=It.resolution,Gt.probesIntensity.value=It.intensity}hr.upload(H,Qt(Le),Gt,qe)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(hr.upload(H,Qt(Le),Gt,qe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&vt.setValue(H,"center",w.center),vt.setValue(H,"modelViewMatrix",w.modelViewMatrix),vt.setValue(H,"normalMatrix",w.normalMatrix),vt.setValue(H,"modelMatrix",w.matrixWorld),X.uniformsGroups!==void 0){let It=X.uniformsGroups;for(let Ut=0,Xn=It.length;Ut<Xn;Ut++){let _r=It[Ut];Ce.update(_r,jt),Ce.bind(_r,jt)}}return jt}function vn(M,B){M.ambientLightColor.needsUpdate=B,M.sunLights.needsUpdate=B,M.sunLightShadows.needsUpdate=B,M.directionalLights.needsUpdate=B,M.directionalLightShadows.needsUpdate=B,M.pointLights.needsUpdate=B,M.pointLightShadows.needsUpdate=B,M.spotLights.needsUpdate=B,M.spotLightShadows.needsUpdate=B,M.rectAreaLights.needsUpdate=B,M.hemisphereLights.needsUpdate=B}function Wn(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(M,B,ee){let X=Ve.get(M);X.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ve.get(M.texture).__webglTexture=B,Ve.get(M.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:ee,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,B){let ee=Ve.get(M);ee.__webglFramebuffer=B,ee.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(M,B=0,ee=0){te=M,Q=B,V=ee;let X=null,w=!1,D=!1;if(M){let $=Ve.get(M);if($.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(H.FRAMEBUFFER,$.__webglFramebuffer),ce.copy(M.viewport),d.copy(M.scissor),Ge=M.scissorTest,Re.viewport(ce),Re.scissor(d),Re.setScissorTest(Ge),K=-1;return}else if($.__webglFramebuffer===void 0)qe.setupRenderTarget(M);else if($.__hasExternalTextures)qe.rebindTextures(M,Ve.get(M.texture).__webglTexture,Ve.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let de=M.depthTexture;if($.__boundDepthTexture!==de){if(de!==null&&Ve.has(de)&&(M.width!==de.image.width||M.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(M)}}let oe=M.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(D=!0);let j=Ve.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(j[B])?X=j[B][ee]:X=j[B],w=!0):M.samples>0&&qe.useMultisampledRTT(M)===!1?X=Ve.get(M).__webglMultisampledFramebuffer:Array.isArray(j)?X=j[ee]:X=j,ce.copy(M.viewport),d.copy(M.scissor),Ge=M.scissorTest}else ce.copy(ze).multiplyScalar(Te).round(),d.copy(nt).multiplyScalar(Te).round(),Ge=it;if(ee!==0&&(X=F),Re.bindFramebuffer(H.FRAMEBUFFER,X)&&Re.drawBuffers(M,X),Re.viewport(ce),Re.scissor(d),Re.setScissorTest(Ge),w){let $=Ve.get(M.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,$.__webglTexture,ee)}else if(D){let $=B;for(let oe=0;oe<M.textures.length;oe++){let j=Ve.get(M.textures[oe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+oe,j.__webglTexture,ee,$)}}else if(M!==null&&ee!==0){let $=Ve.get(M.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,$.__webglTexture,ee)}K=-1};function wi(M){let B=Ve.get(M);return(B.__readFormat!==M.format||B.__readType!==M.type)&&(B.__readFormat=M.format,B.__readType=M.type,B.__formatReadable=wt.textureFormatReadable(M.format),B.__typeReadable=wt.textureTypeReadable(M.type)),B}this.readRenderTargetPixels=function(M,B,ee,X,w,D,W,$=0){if(!(M&&M.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oe=Ve.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&W!==void 0&&(oe=oe[W]),Array.isArray(oe)&&(oe=oe[0]),oe){let j=Re.getBoundFramebuffer(H.READ_FRAMEBUFFER);Re.bindFramebuffer(H.READ_FRAMEBUFFER,oe);try{let de=M.textures[$],Se=de.format,ye=de.type;M.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+$);let De=wi(de);if(De.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=M.width-X&&ee>=0&&ee<=M.height-w&&H.readPixels(B,ee,X,w,ve.convert(Se),ve.convert(ye),D)}finally{Re.bindFramebuffer(H.READ_FRAMEBUFFER,j)}}},this.readRenderTargetPixelsAsync=async function(M,B,ee,X,w,D,W,$=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let oe=Ve.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&W!==void 0&&(oe=oe[W]),Array.isArray(oe)&&(oe=oe[0]),oe)if(B>=0&&B<=M.width-X&&ee>=0&&ee<=M.height-w){let j=Re.getBoundFramebuffer(H.READ_FRAMEBUFFER);Re.bindFramebuffer(H.READ_FRAMEBUFFER,oe);let de=M.textures[$],Se=de.format,ye=de.type;M.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+$);let De=wi(de);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Be),H.bufferData(H.PIXEL_PACK_BUFFER,D.byteLength,H.STREAM_READ),H.readPixels(B,ee,X,w,ve.convert(Se),ve.convert(ye),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),Re.bindFramebuffer(H.READ_FRAMEBUFFER,j);let Ye=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Iu(H,Ye,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Be),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,D),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Be),H.deleteSync(Ye),D}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,B=null,ee=0){let X=Math.pow(2,-ee),w=Math.floor(M.image.width*X),D=Math.floor(M.image.height*X),W=B!==null?B.x:0,$=B!==null?B.y:0;qe.setTexture2D(M,0),Re.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,ee,0,0,W,$,w,D),Re.unbindTexture()},this.copyTextureToTexture=function(M,B,ee=null,X=null,w=0,D=0){let W,$,oe,j,de,Se,ye,De,Be,Ye=M.isCompressedTexture?M.mipmaps[D]:M.image;if(ee!==null)W=ee.max.x-ee.min.x,$=ee.max.y-ee.min.y,oe=ee.isBox3?ee.max.z-ee.min.z:1,j=ee.min.x,de=ee.min.y,Se=ee.isBox3?ee.min.z:0;else{let vt=Math.pow(2,-w);W=Math.floor(M.width*vt),$=Math.floor(M.height*vt),M.isDataArrayTexture?oe=Ye.depth:M.isData3DTexture?oe=Math.floor(Ye.depth*vt):oe=1,j=0,de=0,Se=0}X!==null?(ye=X.x,De=X.y,Be=X.z):(ye=0,De=0,Be=0);let Ze=ve.convert(B.format),st=ve.convert(B.type),Le;B.isData3DTexture?(qe.setTexture3D(B,0),Le=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(qe.setTexture2DArray(B,0),Le=H.TEXTURE_2D_ARRAY):(qe.setTexture2D(B,0),Le=H.TEXTURE_2D),Re.activeTexture(H.TEXTURE0),Re.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),Re.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Re.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let _t=Re.getParameter(H.UNPACK_ROW_LENGTH),ut=Re.getParameter(H.UNPACK_IMAGE_HEIGHT),Ai=Re.getParameter(H.UNPACK_SKIP_PIXELS),jt=Re.getParameter(H.UNPACK_SKIP_ROWS),Es=Re.getParameter(H.UNPACK_SKIP_IMAGES);Re.pixelStorei(H.UNPACK_ROW_LENGTH,Ye.width),Re.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ye.height),Re.pixelStorei(H.UNPACK_SKIP_PIXELS,j),Re.pixelStorei(H.UNPACK_SKIP_ROWS,de),Re.pixelStorei(H.UNPACK_SKIP_IMAGES,Se);let jn=M.isDataArrayTexture||M.isData3DTexture,ui=B.isDataArrayTexture||B.isData3DTexture;if(M.isDepthTexture){let vt=Ve.get(M),Gt=Ve.get(B),Pn=Ve.get(vt.__renderTarget),It=Ve.get(Gt.__renderTarget);Re.bindFramebuffer(H.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Ut=0;Ut<oe;Ut++)jn&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ve.get(M).__webglTexture,w,Se+Ut),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ve.get(B).__webglTexture,D,Be+Ut)),H.blitFramebuffer(j,de,j+W,de+$,ye,De,ye+W,De+$,H.DEPTH_BUFFER_BIT,H.NEAREST);Re.bindFramebuffer(H.READ_FRAMEBUFFER,null),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(w!==0||M.isRenderTargetTexture||Ve.has(M)){let vt=Ve.get(M),Gt=Ve.get(B);Re.bindFramebuffer(H.READ_FRAMEBUFFER,G),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,J);for(let Pn=0;Pn<oe;Pn++)jn?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,vt.__webglTexture,w,Se+Pn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vt.__webglTexture,w),ui?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Gt.__webglTexture,D,Be+Pn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Gt.__webglTexture,D),w!==0?H.blitFramebuffer(j,de,j+W,de+$,ye,De,ye+W,De+$,H.COLOR_BUFFER_BIT,H.NEAREST):ui?H.copyTexSubImage3D(Le,D,ye,De,Be+Pn,j,de,W,$):H.copyTexSubImage2D(Le,D,ye,De,j,de,W,$);Re.bindFramebuffer(H.READ_FRAMEBUFFER,null),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ui?M.isDataTexture||M.isData3DTexture?H.texSubImage3D(Le,D,ye,De,Be,W,$,oe,Ze,st,Ye.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(Le,D,ye,De,Be,Ye.width,Ye.height,oe,Ze,Ye.data):H.texSubImage3D(Le,D,ye,De,Be,W,$,oe,Ze,st,Ye):M.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,D,ye,De,W,$,Ze,st,Ye.data):M.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,D,ye,De,Ye.width,Ye.height,Ze,Ye.data):H.texSubImage2D(H.TEXTURE_2D,D,ye,De,W,$,Ze,st,Ye);Re.pixelStorei(H.UNPACK_ROW_LENGTH,_t),Re.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ut),Re.pixelStorei(H.UNPACK_SKIP_PIXELS,Ai),Re.pixelStorei(H.UNPACK_SKIP_ROWS,jt),Re.pixelStorei(H.UNPACK_SKIP_IMAGES,Es),D===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(Le),Re.unbindTexture()},this.initRenderTarget=function(M){Ve.get(M).__webglFramebuffer===void 0&&qe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?qe.setTextureCube(M,0):M.isData3DTexture?qe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?qe.setTexture2DArray(M,0):qe.setTexture2D(M,0),Re.unbindTexture()},this.resetState=function(){Q=0,V=0,te=null,Re.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var Pv=(i,e,t)=>i<e?e:i>t?t:i,Iv=(i,e)=>i+Math.random()*(e-i),pr=(i,e,t)=>(t=Pv((t-i)/(e-i),0,1),t*t*(3-2*t)),dr=.92,Kt=4,Qc=`uniform sampler2D uNoise;float nz(vec2 p){return texture2D(uNoise,p).r;}
`,gf="vec3(.80,.70,.56)",vf="vec3(.86,.16,.09)",jc="vec3(1.,.55,.20)";function xf(){let e=new Uint8Array(65536),t=9,n=()=>(t=t*16807%2147483647)/2147483647,s=[8,16,32,64].map(a=>Float32Array.from({length:a*a},n));for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=0,c=.5;[8,16,32,64].forEach((u,h)=>{let v=o/128*u,x=a/128*u,y=v|0,m=x|0,g=pr(0,1,v-y),T=pr(0,1,x-m),R=(E,P)=>s[h][P%u*u+E%u];l+=c*((R(y,m)*(1-g)+R(y+1,m)*g)*(1-T)+(R(y,m+1)*(1-g)+R(y+1,m+1)*g)*T),c*=.5});let f=(a*128+o)*4;e[f]=l/.9375*255,e[f+1]=n()*255,e[f+2]=n()*255,e[f+3]=255}let r=new Zi(e,128,128,Mn);return r.wrapS=r.wrapT=Di,r.minFilter=On,r.magFilter=en,r.generateMipmaps=!0,r.needsUpdate=!0,r}function _f(i){let t=new Uint8Array(4194304),n=document.createElement("canvas");n.width=n.height=1024;let s=n.getContext("2d",{willReadFrequently:!0});i.forEach((a,o)=>{s.setTransform(1,0,0,-1,0,1024),s.drawImage(a,0,0,1024,1024);let l=s.getImageData(0,0,1024,1024).data;for(let c=0;c<1024*1024;c++)t[c*4+o]=l[c*4]});for(let a=0;a<1024*1024;a++)t[a*4+3]=255;let r=new Zi(t,1024,1024,Mn);return r.wrapS=Di,r.wrapT=Yn,r.minFilter=On,r.magFilter=en,r.generateMipmaps=!0,r.anisotropy=2,r.needsUpdate=!0,r}var mr=i=>{let e=new nn(i);return e.colorSpace=zn,e.minFilter=On,e.needsUpdate=!0,e};function yf(i,{trees:e,noise:t,title:n,city:s,tail:r,head:a,phone:o}){let l={uT:{value:0},uNoise:{value:t},uW:{value:Array.from({length:Kt},()=>new et(99,0,0,0))},uWx:{value:new et},uMatch:{value:new et(0,1,-1.4,0)},uTorch:{value:new et(0,.7,.9,1)},uBurn:{value:new et(0,.5,0,0)},uRat:{value:new O(0,.8,0)}},c=new zt({depthTest:!1,depthWrite:!1,uniforms:{...l,uCam:{value:new O},uTL:{value:new O},uTR:{value:new O},uBL:{value:new O},uTrees:{value:e},uTitle:{value:n},uCity:{value:s},uBox:{value:new et(.4,.5,.1,.4)},uGlow:{value:0},uCityOn:{value:0},uDawn:{value:new et(.5,.5,0,1)},uPx:{value:new Ke(1,1)}},vertexShader:"uniform vec3 uTL,uTR,uBL;varying vec3 vD;varying vec2 vUv;void main(){vUv=uv;vD=uBL+(uTR-uTL)*uv.x+(uTL-uBL)*uv.y;gl_Position=vec4(position.xy*2.,1.,1.);}",fragmentShader:`precision highp float;uniform vec3 uCam,uRat;uniform vec4 uW[${Kt}],uWx,uMatch,uBox,uBurn,uDawn;uniform float uT,uGlow,uCityOn;uniform vec2 uPx;uniform sampler2D uTrees,uTitle,uCity;varying vec3 vD;varying vec2 vUv;${Qc}
      float wx(int i){return i==0?uWx.x:i==1?uWx.y:i==2?uWx.z:uWx.w;}
      vec3 lit(float s,vec2 p){vec3 c=vec3(0.);for(int i=0;i<${Kt};i++){vec4 w=uW[i];float side=abs(p.x-wx(i))*.010/(.3+s),lag=w.x*${dr.toFixed(2)}-(s+side+max(p.y,0.)*.004);if(lag<0.||w.y<=0.)continue;
          float e=exp(-lag*4.6)*smoothstep(0.,.05,lag),far=1.-smoothstep(w.z-.05,w.z+.03,s+side*.5);c+=mix(${gf},${vf},w.w)*w.y*e*far*(4.3-1.5*s);}return c;}
      void main(){vec3 d=normalize(vD),col=vec3(.012,.013,.014)*(1.+vUv.y);float edge=1.-.55*pow(abs(vUv.x*2.-1.),2.5);
        // \u706B\u67F4\u7167\u5F97\u7740\u7684\u90A3\u4E00\u5708\uFF08\u6309\u5C4F\u5E55\u7B97\uFF09
        vec3 md=uMatch.xyz-uCam;vec2 q=(d.xy/max(-d.z,.05)-md.xy/max(-md.z,.05));float m=uMatch.w*exp(-dot(q,q)*46.);
        float b=uBurn.w*.5;vec2 dq=(vUv-uDawn.xy)*vec2(uDawn.w,1.);float dw=uDawn.z*exp(-dot(dq*vec2(1.,.62),dq*vec2(1.,.62))*17.);
        for(int i=5;i>=0;i--){float k=float(i),z=i==5?-46.:i==4?-31.:i==3?-21.:i==2?-14.:i==1?-9.2:-5.6,s=i==5?1.:i==4?.84:i==3?.68:i==2?.52:i==1?.37:.23,W=i==5?46.:i==4?35.:i==3?24.:i==2?17.:i==1?13.:9.6;
          float t=(z-uCam.z)/min(d.z,-.02);vec2 p=uCam.xy+d.xy*t;
          float n=nz(p*vec2(.030,.045)*(6./sqrt(W))+vec2(uT*.010*(1.+k*.3),k*.37)),fog=(.28+1.15*n*n*1.7)*(.42+.58*exp(-max(p.y,0.)*(1.9/sqrt(W))));
          vec3 L=lit(s,p)*edge+${jc}*m*(i==0?1.05:i==1?.62:i==2?.30:i==3?.10:0.)+${jc}*b*exp(-abs(p.x-uBurn.x)*.35)*(i==0?.34:i==1?.20:i==2?.10:.03)+vec3(.034,.038,.043)*(.3+.7*vUv.y)*(i>=3?1.:.5)+vec3(1.,.80,.55)*dw*(i==0?0.:i==1?.30:i==2?.45:.7);
          float a=.30+.42*fog;col=col*(1.-a*.55)+L*fog*a;
          vec2 u=p/W;float sway=sin(uT*.5+p.x*.7+k)*.0011*max(p.y,0.);u.x=(i==5||i==2?-u.x:u.x)+sway/W*2.+(i==0?.045:i==1?.13:i==2?.61:i==3?.33:i==4?.71:.08);
          vec4 tr=texture2D(uTrees,vec2(u.x,min(u.y+.0432,.996)));float mask=i==0?tr.r:i<3?tr.g:tr.b;
          if(i==3&&uCityOn>0.){vec2 c=vec2((p.x-1.4)/19.+.5,p.y/15.4+.004);if(c.x>0.&&c.x<1.&&c.y>0.&&c.y<1.)mask=max(mask*(1.-uCityOn*smoothstep(.0,.12,c.x)*(1.-smoothstep(.88,1.,c.x))),texture2D(uCity,c).r*uCityOn);}
          if(p.y<0.)mask=1.;
          col=mix(col,L*.035,mask);
          // \u9898\u5B57\u6302\u5728\u7B2C\u4E8C\u3001\u7B2C\u4E09\u6392\u6811\u4E2D\u95F4\uFF1A\u58F0\u97F3\u8FC7\u53BB\u624D\u770B\u5F97\u89C1\uFF0C\u524D\u5934\u7684\u6811\u5E72\u7167\u6837\u6321\u7740\u5B83
          if(i==2){vec2 c=(vUv-uBox.xy)/uBox.zw+vec2(0.,sin(uT*.6+vUv.y*7.)*.0009);if(c.x>0.&&c.x<1.&&c.y>0.&&c.y<1.){float g=texture2D(uTitle,c).r,r=nz(vUv*vec2(3.1,2.3)+uT*.02);col=mix(col,vec3(.95,.86,.71)*(.85+.7*r)*min(uGlow,1.25)+vec3(.012),g*(.18+.82*min(1.,uGlow*3.)));}}
        }
        col=col/(1.+col*.55);col+=(texture2D(uNoise,gl_FragCoord.xy/128.).g-.5)*.012;gl_FragColor=vec4(max(col,0.),1.);}`}),f=new yt(new _n(1,1),c);f.frustumCulled=!1,f.renderOrder=-10,i.add(f);let u={...l,uF:{value:[new et(0,0,0,0),new et(0,0,0,0),new et(0,0,0,0)]},uRus:{value:new et(0,0,0,0)},uKick:{value:new et(0,0,0,0)},uThin:{value:0},uOpen:{value:0}},h=`vec3 lamp(vec3 P,vec3 N,vec3 at,vec3 c,float k){vec3 d=at-P;float l2=dot(d,d);d*=inversesqrt(l2+1e-4);float nl=dot(N,d);return c*(max(nl,0.)*.8+.16+max(-nl,0.)*.42)/(1.+k*l2);}
    vec3 lights(vec3 P,vec3 N){vec3 c=vec3(.0075,.0090,.0115)*(.5+.9*max(N.y,0.));c+=lamp(P,N,uTorch.xyz,${jc}*2.1*uTorch.w,2.3)*exp(-max(P.y-.55,0.)*1.5);c+=lamp(P,N,uMatch.xyz,vec3(1.,.60,.26)*2.5*uMatch.w,7.5);if(uBurn.w>0.)c+=lamp(P,N,uBurn.xyz,vec3(1.,.42,.12)*2.6*uBurn.w,2.1)*exp(-max(P.y-.9,0.)*.9);
      float r=distance(P,uRat);for(int i=0;i<${Kt};i++){vec4 w=uW[i];float lag=w.x*${dr.toFixed(2)}*8.-r;if(lag<0.||w.y<=0.)continue;c+=mix(${gf},${vf},w.w)*w.y*exp(-lag*1.1)*smoothstep(0.,.3,lag)*(.25+.75*max(dot(N,normalize(uRat-P)),0.))*1.1;}return c;}
`,v=`uniform vec4 uW[${Kt}],uMatch,uTorch,uBurn,uF[3],uRus,uKick;uniform vec3 uRat;uniform float uT,uThin,uOpen;
`,x=(G,J)=>1.42+.62*pr(.25,1.05,Math.abs(G)/J)+.13*Math.sin(G*3.1+1.2)+.09*Math.sin(G*7.3+.4),y=null,m=null,g=0,T=new zt({side:kt,uniforms:u,vertexShader:`${v}attribute vec3 iP;attribute vec4 iQ,iR;varying vec3 vP,vN;varying vec4 vR;varying vec2 vL;
      vec3 rot(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
      void main(){vec3 c=iP;vec2 push=vec2(0.);float bend=0.;
        // \u4E2D\u95F4\u8BA9\u5F00\uFF1A\u5F80\u4E24\u8FB9\u9000
        float mid=exp(-pow(c.x/1.05,2.));c.x+=sign(c.x+.0001)*uOpen*(.95+.35*iR.x)*mid;c.y-=uOpen*.35*mid*iR.y;
        for(int i=0;i<3;i++){float R=uF[i].w;if(R<=.001)continue;vec2 d=c.xy-uF[i].xy;d.y*=.85;float l=length(d)+1e-4,s=R*1.0*(1.-smoothstep(0.,R*2.5,l));push+=d/l*s;bend+=s;}
        c.xy+=push;c.z+=bend*.28*(iR.z-.35);
        float shake=0.;for(int i=0;i<${Kt};i++){vec4 w=uW[i];float lag=w.x*${dr.toFixed(2)}*8.-distance(c,uRat);if(lag>0.)shake+=w.y*exp(-lag*.75);}
        vec2 rd=c.xy-uRus.xy;shake+=uRus.z*exp(-dot(rd,rd)*9.)*2.2;vec3 kd=c-uKick.xyz;shake+=uKick.w*exp(-dot(kd,kd)*3.);
        vec3 v=position;float sz=iR.y*step(uThin,iR.x);v*=sz;v.y-=0.;
        v=rot(iQ,v);float tip=position.y*sz;
        v.xy+=normalize(push+vec2(.0001))*min(bend,.5)*tip*1.3;
        float ph=iR.z*40.;vec3 w3=vec3(sin(uT*(1.1+iR.x)+ph),sin(uT*(1.3+iR.z)+ph*1.7)*.6,cos(uT*.9+ph))*(.012+tip*.05)+vec3(sin(uT*39.+ph),cos(uT*43.+ph*1.3),sin(uT*35.+ph))*shake*(.018+tip*.10);
        vec3 P=c+v+w3;vP=P;vN=normalize(rot(iQ,normal)+w3*2.);vR=iR;vL=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:`precision highp float;${v}varying vec3 vP,vN;varying vec4 vR;varying vec2 vL;${h}
      void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 base=mix(mix(vec3(.115,.150,.070),vec3(.185,.150,.065),vR.w),vec3(.230,.095,.045),step(.90,vR.z));base*=.72+.56*vR.z;base*=1.-.35*(1.-smoothstep(0.,.10,abs(vL.x)));
        float deep=clamp((vP.z+2.45)/1.15,0.,1.);vec3 c=base*lights(vP,N)*(.30+.90*deep);gl_FragColor=vec4(pow(max(c,0.),vec3(.4545)),1.);}`}),R=new zt({uniforms:{...u,uWide:{value:1}},side:kt,vertexShader:"varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;${v}uniform float uWide;varying vec3 vP;${Qc}${h}
      void main(){float n=nz(vP.xy*.55),n2=nz(vP.xy*1.7+.3),a=abs(vP.x)/uWide,top=1.30+.62*smoothstep(.25,1.05,a)+.13*sin(vP.x*3.1+1.2)+.09*sin(vP.x*7.3+.4)+(n2-.5)*.5;if(vP.y>top)discard;
        for(int i=0;i<3;i++){float R=uF[i].w;if(R<=.001)continue;vec2 d=vP.xy-uF[i].xy;d.y*=.85;if(length(d)<R*(.62+1.15*n2))discard;}
        if(uOpen>0.&&abs(vP.x)<uOpen*1.05*(.65+.8*n2))discard;if(n<uThin*.92-.05)discard;
        vec3 c=vec3(.10,.10,.055)*lights(vP,vec3(0.,.2,.98))*.16;gl_FragColor=vec4(pow(c,vec3(.4545)),1.);}`}),E=()=>{let J=[0,0,0,-.24,.3,.05,0,.34,-.03,.24,.3,.05,-.216,.62,.05,0,.68,-.02,.216,.62,.05,0,1,-.06],Q=[0,2,1,0,3,2,1,2,4,2,5,4,2,3,5,3,6,5,4,5,7,5,6,7],V=[];for(let K=0;K<8;K++){let ne=J[K*3];V.push(ne*-1.3,.05,1)}let te=new gs;return te.setAttribute("position",new Ct(new Float32Array(J),3)),te.setAttribute("normal",new Ct(new Float32Array(V),3)),te.setIndex(Q),te};function P(G){if(Math.abs(G-g)<.05)return;g=G;for(let d of[y,m])d&&(i.remove(d),d.geometry.dispose());let J=Math.round((o?1650:1750)*G*2/1.6),Q=new Float32Array(J*3),V=new Float32Array(J*4),te=new Float32Array(J*4),K=77,ne=()=>(K=K*16807%2147483647)/2147483647;for(let d=0;d<J;d++){let Ge=(ne()*2-1)*(G+.35),ie=x(Ge,G)+.12,Ae=Math.pow(ne(),.8)*ie,Ie=-1.35-ne()*1.05-Ae/ie*.12,Ue=Math.max(0,(Ae-ie+.4)/.4);Q.set([Ge,Ae,Ie],d*3);let Te=(ne()*2-1)*1.25,We=(ne()*2-1)*.55-.25,fe=(ne()*2-1)*(2.3-Ue*1.2),ze=Math.cos(Te/2),nt=Math.sin(Te/2),it=Math.cos(We/2),tt=Math.sin(We/2),St=Math.cos(fe/2),mt=Math.sin(fe/2),pe=[tt*ze,it*nt,-tt*nt,it*ze];V.set([pe[0]*St+pe[1]*mt,pe[1]*St-pe[0]*mt,pe[2]*St+pe[3]*mt,pe[3]*St-pe[2]*mt],d*4),te.set([ne(),.17+ne()*.15,ne(),ne()],d*4)}let ce=E();ce.setAttribute("iP",new Fi(Q,3)),ce.setAttribute("iQ",new Fi(V,4)),ce.setAttribute("iR",new Fi(te,4)),ce.instanceCount=J,y=new yt(ce,T),y.frustumCulled=!1,y.renderOrder=3,i.add(y),m=new yt(new _n(G*2+1.4,2.7),R),m.position.set(0,1.2,-2.5),m.renderOrder=2,R.uniforms.uWide.value=G,i.add(m),P.n=J}let A=(G,J,Q)=>new zt({transparent:!0,depthWrite:!1,side:kt,uniforms:{...l,uTex:{value:G},uShow:{value:0},uSharp:{value:0},uBend:{value:0},uSx:{value:J},uFur:{value:Q}},vertexShader:"uniform float uBend,uT,uSx;varying vec2 vUv;varying vec3 vP;void main(){vUv=uv;vec3 p=position;float h=uv.y;float a=uBend*h*h;p.x=p.x*uSx+sin(a)*.5*h;p.y-=(1.-cos(a))*.3*h;vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;uniform sampler2D uTex;uniform float uShow,uSharp,uT,uFur;uniform vec4 uMatch,uTorch,uBurn,uW[${Kt}];uniform vec3 uRat;varying vec2 vUv;varying vec3 vP;${Qc}${h}
      void main(){vec2 e=(vec2(nz(vUv*vec2(1.6,2.6)),nz(vUv*vec2(2.3,1.9)+.4))-.5)*.05+(vec2(nz(vUv*vec2(5.1,3.3)+.2),nz(vUv*vec2(4.3,4.9)+.7))-.5)*.045*(1.-uSharp*.6);e*=mix(1.,uFur,uSharp);vec4 t=texture2D(uTex,vUv+e);if(t.a*uShow<.02)discard;
        vec2 ld=normalize(uMatch.xy-vP.xy+vec2(0.,.0001));t.a*=smoothstep(0.,.20,vUv.y);float rim=clamp(t.a-texture2D(uTex,vUv+e+ld*vec2(.085,.055)).a,0.,1.)*.6+clamp(t.a-texture2D(uTex,vUv+e+ld*vec2(.035,.022)).a,0.,1.);
        vec3 c=pow(t.rgb,vec3(2.2)),l=lights(vP,vec3(0.,.1,.99));vec3 dark=c*l*.075+vec3(1.,.40,.12)*rim*uMatch.w*.62;c=dark;
        gl_FragColor=vec4(pow(max(c,0.),vec3(.4545)),t.a*uShow);}`}),p=new yt(new _n(.66,1.05,4,14),A(r,1,.35)),b=new yt(new _n(.75,.67,1,1),A(a,1,.22));p.geometry.translate(0,.525,0),p.renderOrder=1,b.renderOrder=1,i.add(p,b),p.visible=b.visible=!1;let N=()=>new zt({transparent:!0,depthWrite:!1,uniforms:{uA:{value:0},uLid:{value:0},uHot:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;uniform float uA,uLid,uHot;varying vec2 vUv;void main(){vec2 p=vUv*2.-1.;p.y/=max(.04,1.-uLid);float r=length(p),b=1.-smoothstep(.50,.62,r),g=exp(-r*r*2.6)*.35*(1.-uLid);vec3 c=mix(vec3(.96,.86,.62),vec3(1.,.50,.16),uHot);float pu=(1.-smoothstep(.22,.32,length(p-vec2(0.,.02))))*step(.2,uHot);gl_FragColor=vec4(c*(b*(1.-pu*.92)+g),(b+g)*uA);}"}),L=(G,J,Q,V,te)=>{let K=new an,ne=N(),ce=new Vr(V,18);for(let d of[-1,1]){let Ge=new yt(ce,ne);Ge.position.x=d*te,K.add(Ge)}return K.position.set(G,J,Q),K.renderOrder=1,K.children.forEach(d=>d.renderOrder=1),i.add(K),K.visible=!1,{g:K,m:ne,a:0,on:0,off:0,blink:Iv(.5,3),bt:-1}},k=L(0,1,-2.5,.05,.122),Y=[[-1.65,3.4,-9,.105,.15],[2,4.9,-13,.13,.185],[-3,6.3,-15,.13,.19],[1.95,2.9,-8,.085,.125],[-1.75,2.75,-7,.08,.12],[3.2,8.4,-19,.15,.22],[-2.5,8.6,-18,.15,.21],[4.1,5.2,-17,.14,.2],[-5.2,5,-20,.16,.23]].map(G=>L(...G)),F=Y.map(G=>G.g.position.clone());return{U:l,T:u,back:c,grow:P,topY:x,tailM:p,headM:b,near:k,deep:Y,deepAt:F,get n(){return P.n},get wide(){return g}}}var Mf=i=>({uEye:{value:new Ke},uLid:{value:0},uShut:{value:0},uMad:{value:0},uBL:{value:new O(...i[0])},uBR:{value:new O(...i[1])}}),Sf=`{float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);outgoingLight+=diffuseColor.rgb*fr*.10;}
#include <opaque_fragment>`,bf="material.specularColor=vec3(uF0);material.specularColorBlended=mix(vec3(uF0),diffuseColor.rgb,metalnessFactor);material.specularF90=clamp(dot(material.specularColorBlended,vec3(16.5)),metalnessFactor,1.);",Lv="if(vP>5.5){vec2 q=vec2(vR.x/.135,(vR.y-.40)/(vR.y>.40?.25:.21));vec3 f=uCoat;col=pow(mix(mix(f,vec3(1.),.25),f,smoothstep(.45,1.,dot(q,q))),vec3(2.2));}else if(vP>4.5){",Ss=16,kn={uWd:{value:Array.from({length:Ss},()=>new et(0,0,0,0))},uChar:{value:0}},wf=`uniform vec4 uWd[${Ss}];uniform float uChar;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 wound(vec3 c,vec3 p){float b=0.,k=0.,n=n3(p*46.);for(int i=0;i<${Ss};i++){float r=uWd[i].w;if(r<=0.)continue;vec3 q=p-uWd[i].xyz;if(q.y<0.)q.y*=.5;float d=length(q)+(n-.5)*r*.8;b=max(b,1.-smoothstep(r*.6,r,d));k=max(k,1.-smoothstep(r*.10,r*.34,d));}
  c=mix(c,vec3(.19,.008,.006),b*.93);c=mix(c,vec3(.03,0.,0.),k*.85);if(uChar>0.){float m=n3(p*19.)*.7+n3(p*53.)*.3,a=smoothstep(m-.12,m+.06,uChar*1.1);c=mix(c,vec3(.010,.008,.007),a);c+=vec3(1.4,.28,.02)*(1.-smoothstep(0.,.10,abs(uChar*1.1-m)))*step(.001,uChar)*(1.-step(.999,uChar))*.5;if(uChar>1.){float q=(uChar-1.)*1.12-m;if(q>0.)discard;c+=vec3(2.6,.62,.06)*smoothstep(-.09,0.,q);}}return c;}
`;function eh(i,{lid:e=".2,.15,.11",belly:t=null,hurt:n=kn}={}){let s=new Un({side:kt,roughness:1,metalness:1});return s.onBeforeCompile=r=>{Object.assign(r.uniforms,i,n),r.vertexShader=`attribute vec4 aCol,aMat;uniform vec2 uEye;uniform float uMad,uShut;uniform vec3 uBL,uBR;varying vec3 vC,vR;varying vec2 vM;varying float vP,vF0;
`+r.vertexShader.replace("#include <beginnormal_vertex>",`vec3 objectNormal=normal.xyz;vec3 P=position;float part=floor(aMat.z*255./40.+.5);float sx=P.x<0.?-1.:1.;
        if(part==1.){vec3 c=vec3(sx*.0905,.871,.165);float a=uEye.x,b=uEye.y;mat3 R=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a))*mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));objectNormal=mix(R*objectNormal,normalize(P-c+vec3(0.,0.,.045)),uShut);P=c+R*(P-c);}
        if(part==2.||part==3.){vec3 c=part==2.?uBL:uBR;float t=(part==2.?-1.:1.)*uMad*.62;vec3 d=P-c;d.xy=mat2(cos(t),sin(t),-sin(t),cos(t))*d.xy;P=c+d*(1.+uMad*.25)+vec3(-sx*.006,-.024,.012)*uMad;}
        vR=P;vP=part;vC=pow(aCol.rgb,vec3(2.2));vM=aMat.xy;float sp=mod(floor(aMat.w*255.+.5),128.)/127.;vF0=.16*sp*sp;`).replace("#include <begin_vertex>","vec3 transformed=P;"),r.fragmentShader=wf+`uniform float uLid,uMad;varying vec3 vC,vR;varying vec2 vM;varying float vP,vF0;
`+r.fragmentShader.replace("#include <color_fragment>",`vec3 col=vC;float cl=0.;
        if(vP>4.5){vec3 q=vR*520.;float f=1.-smoothstep(.5,1.6,length(fwidth(q)));col*=1.-.17*f*(.5+.5*sin(q.x+q.z)*sin(q.y));}
        if(vP>.5&&vP<1.5){float sx=vR.x<0.?-1.:1.;float top=.935-uLid*.135-uMad*(.030-(vR.x*sx-.0905)*.42);if(vR.y>top){col=LID;cl=1.;}else{if(vR.y>top-.005)col*=.35;if(dot(col,vec3(1.))<.35)col*=.12;}}
        if(!gl_FrontFacing&&(vP<.5||vP>4.5))col*=.3;
        diffuseColor.rgb=vP>.5&&vP<1.5&&cl<.5?col:wound(col,vR);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vP>.5&&vP<1.5&&cl<.5?.3:clamp(vM.x,.25,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.y*.45;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+bf.replaceAll("uF0","vF0")).replace("#include <opaque_fragment>",Sf).replace(/LID/g,e.isColor?"uFur":`vec3(${e})`),t&&(r.uniforms.uFur={value:e},r.uniforms.uCoat={value:t},r.fragmentShader=`uniform vec3 uFur,uCoat;
`+r.fragmentShader.replace("if(vP>4.5){",Lv))},s.customProgramCacheKey=()=>t?"belly":"rat"+e,s}var Dv="vec3 tw=pow(abs(normalize(vN0)),vec3(uSharp));tw/=tw.x+tw.y+tw.z;vec3 tp=vR*uTs*vec3(1.,-1.,1.);col*=pow(texture2D(uTri,tp.xy).rgb,vec3(2.2))*tw.z+pow(texture2D(uTri,tp.xz).rgb,vec3(2.2))*tw.y+pow(texture2D(uTri,tp.zy*vec2(-1.,1.)).rgb,vec3(2.2))*tw.x;",Nv=`{vec3 w=pow(abs(normalize(vN0)),vec3(4.));w/=w.x+w.y+w.z;vec3 p=vR*uTs*vec3(1.,-1.,1.);float h=texture2D(uH,p.xy).r*w.z+texture2D(uH,p.xz).r*w.y+texture2D(uH,p.zy*vec2(-1.,1.)).r*w.x;
  vec3 V=-vViewPosition,dx=dFdx(V),dy=dFdy(V),r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);normal=normalize(abs(det)*normal-sign(det)*(dFdx(h)*r1+dFdy(h)*r2)*uBk);}`,Uv=`uniform sampler2D uD0,uD1,uD2,uD3,uD4;float t3(sampler2D t,vec3 p,vec3 w,float s,bool g){return texture2D(t,(g?p.yz:p.zy)*s).r*w.x+texture2D(t,p.xz*s).r*w.y+texture2D(t,(g?p.yx:p.xy)*s).r*w.z;}
  float grain(vec3 c,vec3 p,vec3 n){float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),sat=mx>.001?(mx-mn)/mx:0.,warm=step(c.b,c.g)*step(c.g,c.r+.02);
  float yel=warm*smoothstep(.74,.8,c.g/max(c.r,.001))*smoothstep(.47,.53,sat)*smoothstep(.55,.65,mx),grey=1.-smoothstep(.08,.2,sat);
  float wood=warm*(1.-yel)*smoothstep(.2,.3,sat)*(1.-smoothstep(.62,.75,mx))*smoothstep(.1,.18,mx),earth=warm*(1.-yel)*smoothstep(.15,.25,sat)*smoothstep(.62,.75,mx),straw=yel*smoothstep(.3,.4,sat)*smoothstep(.45,.6,mx),stone=grey*smoothstep(.22,.32,mx),iron=grey*(1.-smoothstep(.22,.32,mx))*smoothstep(.05,.1,mx);
  vec3 w=pow(abs(normalize(n)),vec3(4.));w/=w.x+w.y+w.z;
  return max(0.,1.+2.2*((t3(uD0,p,w,2.,true)-.5)*.36*wood+(t3(uD1,p,w,1.6,false)-.5)*.3*stone+(t3(uD2,p,w,2.,false)-.5)*.32*earth+(t3(uD3,p,w,3.,true)-.5)*.36*straw+(t3(uD4,p,w,3.,false)-.5)*.25*iron));}
`,Fv=`{vec3 sn=texture2D(uSn,vS).rgb;vec3 V=-vViewPosition,px=dFdx(V),py=dFdy(V);vec2 ux=dFdx(vS),uy=dFdy(vS);vec3 r1=cross(py,normal),r2=cross(normal,px),T=r1*ux.x+r2*uy.x,B=r1*ux.y+r2*uy.y;float k=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-30));
  vec3 t;t.xy=(sn.rg*2.-1.)*(uIron?.65:smoothstep(0.,.4,vA));t.z=sqrt(max(.05,1.-dot(t.xy,t.xy)));float side=sign(dot(px,r1));normal=normalize(T*k*t.x*side+B*k*t.y*side+normal*t.z);}`;function gr(i,e,t,n,s){let r=new Un({side:n?yi:kt,roughness:1,metalness:1}),a={uRough:{value:Math.max(.25,i.r)},uMetal:{value:i.m},uF0:{value:.16*(i.sp??.5)**2},uTone:{value:i.m?new O(.95,1,1.07).multiplyScalar(1-.8*i.m):new O(1,1,1)}};i.uv!==void 0&&(r.map=e(i.uv)),i.uvn!==void 0&&(r.normalMap=e(i.uvn),r.normalScale=new Ke(1,-1)),i.tri!==void 0&&(a.uTri={value:e(i.tri)}),i.bump!==void 0&&(a.uH={value:e(i.bump)},a.uBk={value:i.bk}),i.ts&&(a.uTs={value:i.ts},a.uSharp={value:i.sharp});let o=i.surf!==void 0;return o&&Object.assign(a,{uSc:{value:e(`s${i.surf}c`)},uSn:{value:e(`s${i.surf}n`)},uSr:{value:new Ke(...i.sr)},uIron:{value:!!i.m}}),o&&(a.uTone.value.set(...i.m?[.72,.76,.85]:[1,1,1.05]),a.uAmb={value:i.m?new Ke(.3,.1):new Ke(.6,.3)}),i.det&&t.forEach((l,c)=>a["uD"+c]={value:e(l)}),r.onBeforeCompile=l=>{Object.assign(l.uniforms,a,s||{}),l.vertexShader=`attribute vec4 aCol;varying vec3 vC,vR,vN0;varying vec2 vS;varying float vA;
`+l.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;vR=position;vN0=normal;vC=aCol.rgb;"+(o?"vS=uv;vA=aCol.a;":"vS=vec2(0.);vA=0.;")).replace("#include <shadowmap_vertex>",`if(dot(transformNormalByInverseViewMatrix(transformedNormal,viewMatrix),vec3(-3.2,5.2,4.6))<0.)transformedNormal=-transformedNormal;
#include <shadowmap_vertex>`),l.fragmentShader=(s?wf:"")+`uniform float uRough,uMetal,uF0;uniform vec3 uTone;varying vec3 vC,vR,vN0;varying vec2 vS;varying float vA;
`+(o?"uniform vec2 uAmb;uniform sampler2D uSc,uSn;uniform vec2 uSr;uniform bool uIron;":"")+(i.ts?"uniform float uTs,uSharp;":"")+(i.tri!==void 0?"uniform sampler2D uTri;":"")+(i.bump!==void 0?"uniform sampler2D uH;uniform float uBk;":"")+(i.det?Uv:"")+`
`+l.fragmentShader.replace("#include <color_fragment>",`vec3 col=pow(vC,vec3(2.2));${i.uv!==void 0?"col*=pow(texture2D(map,vMapUv).rgb,vec3(2.2));":""}${i.tri!==void 0?Dv:""}${i.det?"col*=grain(vC,vR,vN0);":""}${o?"col*=mix(vec3(1.),pow(texture2D(uSc,vS).rgb*2.,vec3(1.5)),vA);":""}${s?"col=wound(col,vR);":""}diffuseColor.rgb=col*uTone;`).replace("#include <roughnessmap_fragment>",o?"float roughnessFactor=mix(uSr.x,uSr.y,texture2D(uSn,vS).b);":"float roughnessFactor=uRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor=uMetal;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+bf).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(i.bump!==void 0?Nv:o?Fv:"")).replace("#include <lights_fragment_begin>",o?ot.lights_fragment_begin.replace("directionalLight = directionalLights[ i ];",`directionalLight = directionalLights[ i ];
#if UNROLLED_LOOP_INDEX == 1
directionalLight.color*=uAmb.y;
#endif`):"#include <lights_fragment_begin>").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+(o?"reflectedLight.indirectDiffuse*=uAmb.x;":"")).replace("#include <opaque_fragment>",o?"#include <opaque_fragment>":Sf),n&&n.D.put(l,n.deep)},r.customProgramCacheKey=()=>"gear"+["uv","tri","bump","det","surf"].map(l=>i[l]!==void 0?1:0).join("")+(n?"cape":"")+(s?"hurt":""),r}function Af(i,e=4){let t=new Map,n=new Xr,s=[];return{get(r){if(!t.has(r)){let a;s.push(new Promise(l=>a=l));let o=n.load(i(r),()=>a(),void 0,()=>a());o.wrapS=o.wrapT=Di,o.flipY=!1,o.colorSpace=zn,o.anisotropy=e,o.minFilter=On,t.set(r,o)}return t.get(r)},ready:()=>Promise.all(s),dispose(){for(let r of t.values())r.dispose()}}}var En={};En.supported=!0;En.ready=Promise.resolve();function Vn(i){if(!i)throw new Error("Assertion failed")}function dl(i){return i>>>1^-(i&1)}En.decodeVertexBuffer=(i,e,t,n,s)=>{Vn(n[0]===160||n[0]===161);let r=n[0]&15,a=Math.min(8192/t&-16,256),o=new Uint8Array(a*t),l=r===0?t:t+t/4,c=n.length-l,f=n.slice(c,c+t),u=r===0?null:n.slice(c+t,c+l),h=1,v=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let y=0;y<e;y+=a){let m=Math.min(e-y,a),g=(m+15&-16)>>>4,T=(g+3&-4)>>>2,R=h;h+=r===0?0:t/4,o.fill(0);for(let E=0;E<t;E++){let P=E*m,A=r===0?0:n[R+(E>>>2)]>>>((E&3)<<1)&3;if(A===2)continue;if(A===3){o.set(n.subarray(h,h+m),P),h+=m;continue}let p=h;h+=T;for(let b=0;b<g;b++){let N=n[p+(b>>>2)]>>>((b&3)<<1)&3,L=v[r===0?0:A+1][N],k=P+(b<<4);if(L!==0)if(L===1){let Y=h;h+=2;for(let F=0;F<16;F++){let G=F&7,J=n[Y+(F>>>3)]>>>G&1;J===1&&(J=n[h++]),o[k+F]=J}}else if(L===2){let Y=h;h+=4;for(let F=0;F<16;F++){let G=6-((F&3)<<1),J=n[Y+(F>>>2)]>>>G&3;J===3&&(J=n[h++]),o[k+F]=J}}else if(L===4){let Y=h;h+=8;for(let F=0;F<16;F++){let G=4-((F&1)<<2),J=n[Y+(F>>>1)]>>>G&15;J===15&&(J=n[h++]),o[k+F]=J}}else o.set(n.subarray(h,h+16),k),h+=16}}for(let E=0;E<m;E++){let P=y+E;for(let A=0;A<t;A+=4){let p=r===0?0:u[A>>>2]&3;if(Vn(p!==3),p===0)for(let b=A;b<A+4;b++){let N=dl(o[b*m+E]),L=f[b]+N&255,k=P*t+b;i[k]=f[b]=L}else if(p===1)for(let b=A;b<A+4;b+=2){let N=dl(o[b*m+E]+(o[(b+1)*m+E]<<8)),L=f[b]+(f[b+1]<<8);L=L+N&65535;let k=P*t+b;i[k]=f[b]=L&255,i[k+1]=f[b+1]=L>>>8}else if(p===2){let b=A,N=o[b*m+E]+(o[(b+1)*m+E]<<8)+(o[(b+2)*m+E]<<16)+(o[(b+3)*m+E]<<24),L=f[b]+(f[b+1]<<8)+(f[b+2]<<16)+(f[b+3]<<24),k=u[A>>>2]>>>4;L=L^(N>>>k|N<<32-k);let Y=P*t+b;i[Y]=f[b]=L&255,i[Y+1]=f[b+1]=L>>>8&255,i[Y+2]=f[b+2]=L>>>16&255,i[Y+3]=f[b+3]=L>>>24}}}}let x=Math.max(l,r===0?32:24);if(Vn(h==n.length-x),s==="OCTAHEDRAL"){Vn(t===4||t===8);let y=new(t===4?Int8Array:Int16Array)(i.buffer,i.byteOffset,e*4),m=t===4?127:32767;for(let g=0;g<e*4;g+=4){let T=y[g+0],R=y[g+1],E=y[g+2];T/=E,R/=E;let P=1-Math.abs(T)-Math.abs(R),A=Math.max(-P,0);T-=T>=0?A:-A,R-=R>=0?A:-A;let p=m/Math.sqrt(T*T+R*R+P*P);y[g+0]=Math.round(T*p),y[g+1]=Math.round(R*p),y[g+2]=Math.round(P*p)}}else if(s==="QUATERNION"){Vn(t===8);let y=new Int16Array(i.buffer,i.byteOffset,e*4);for(let m=0;m<e*4;m+=4){let g=y[m+3],T=g&3,R=Math.SQRT1_2/(g|3),E=y[m+0]*R,P=y[m+1]*R,A=y[m+2]*R,p=Math.sqrt(Math.max(0,1-E*E-P*P-A*A));y[m+(T+1)%4]=Math.round(E*32767),y[m+(T+2)%4]=Math.round(P*32767),y[m+(T+3)%4]=Math.round(A*32767),y[m+(T+0)%4]=Math.round(p*32767)}}else if(s==="EXPONENTIAL"){Vn((t&3)===0);let y=new Uint32Array(1),m=new Float32Array(y.buffer),g=new Int32Array(i.buffer,i.byteOffset,e*(t/4)),T=new Float32Array(i.buffer,i.byteOffset,e*(t/4));for(let R=0;R<e*(t/4);R++){let E=g[R],P=E>>24,A=E<<8>>8;y[0]=P+127<<23,T[R]=m[0]*A}}else if(s==="COLOR"){Vn(t===4||t===8);let y=(1<<t*2)-1,m=new(t===4?Uint8Array:Uint16Array)(i.buffer,i.byteOffset,e*4),g=new(t===4?Int8Array:Int16Array)(i.buffer,i.byteOffset,e*4);for(let T=0;T<e*4;T+=4){let R=m[T+0],E=g[T+1],P=g[T+2],A=m[T+3],b=(1<<31-Math.clz32(A)+1)-1,N=R+E-P,L=R+P,k=R-E-P,Y=A&b>>1;Y=Y<<1|Y&1;let F=y/b;m[T+0]=Math.round(N*F),m[T+1]=Math.round(L*F),m[T+2]=Math.round(k*F),m[T+3]=Math.round(Y*F)}}};function bs(i,e){return i[i.offset-1-e&i.length-1]}function Xt(i,e){let t=i.offset;i[t]=e,i.offset=t+1&i.length-1}En.decodeIndexBuffer=(i,e,t,n)=>{Vn(n[0]===225),Vn(e%3===0),Vn(t===2||t===4);let s;t===2?s=new Uint16Array(i.buffer):s=new Uint32Array(i.buffer);let r=e/3,a=1,o=a+r,l=n.length-16;function c(){let m=0;for(let g=0;;g+=7){let T=n[o++];if(m|=(T&127)<<g,T<128)return m}}let f=0,u=0,h=new Uint32Array(32),v=new Uint32Array(16);h.offset=0,v.offset=0;function x(m){return u+=dl(m)}let y=0;for(let m=0;m<r;m++){let g=n[a++],T=g>>>4,R=g&15;if(T<15){let E=bs(h,(T<<1)+0),P=bs(h,(T<<1)+1),A=-1;if(R===0)A=f++,Xt(v,A);else if(R<13)A=bs(v,R);else if(R===13)A=--u,Xt(v,A);else if(R===14)A=++u,Xt(v,A);else if(R===15){let p=c();A=x(p),Xt(v,A)}Xt(h,P),Xt(h,A),Xt(h,A),Xt(h,E),s[y++]=E,s[y++]=P,s[y++]=A}else{let E=-1,P=-1,A=-1;if(R<14){let p=n[l+R],b=p>>>4,N=p&15;E=f++,b===0?P=f++:P=bs(v,b-1),N===0?A=f++:A=bs(v,N-1),Xt(v,E),b===0&&Xt(v,P),N===0&&Xt(v,A)}else{let p=n[o++];p===0&&(f=0);let b=p>>>4,N=p&15;R===14?E=f++:E=x(c()),b===0?P=f++:b===15?P=x(c()):P=bs(v,b-1),N===0?A=f++:N===15?A=x(c()):A=bs(v,N-1),Xt(v,E),(b===0||b===15)&&Xt(v,P),(N===0||N===15)&&Xt(v,A)}Xt(h,E),Xt(h,P),Xt(h,P),Xt(h,A),Xt(h,A),Xt(h,E),s[y++]=E,s[y++]=P,s[y++]=A}}};En.decodeIndexSequence=(i,e,t,n)=>{Vn(n[0]===209),Vn(t===2||t===4);let s;t===2?s=new Uint16Array(i.buffer):s=new Uint32Array(i.buffer);let r=1;function a(){let l=0;for(let c=0;;c+=7){let f=n[r++];if(l|=(f&127)<<c,f<128)return l}}let o=new Uint32Array(2);for(let l=0;l<e;l++){let c=a(),f=c&1,u=dl(c>>>1);s[l]=o[f]+=u}};En.decodeGltfBuffer=(i,e,t,n,s,r)=>{let a={ATTRIBUTES:En.decodeVertexBuffer,TRIANGLES:En.decodeIndexBuffer,INDICES:En.decodeIndexSequence};Vn(a[s]!==void 0),a[s](i,e,t,n,r)};En.decodeGltfBufferAsync=(i,e,t,n,s)=>{let r=new Uint8Array(i*e);return En.decodeGltfBuffer(r,i,e,t,n,s),Promise.resolve(r)};var Gn=Uint8Array,vr=Uint16Array,Ov=Int32Array,Tf=new Gn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ef=new Gn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Bv=new Gn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Rf=function(i,e){for(var t=new vr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new Ov(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},Cf=Rf(Tf,2),Pf=Cf.b,zv=Cf.r;Pf[28]=258,zv[258]=28;var If=Rf(Ef,0),kv=If.b,RM=If.r,ih=new vr(32768);for(At=0;At<32768;++At)zi=(At&43690)>>1|(At&21845)<<1,zi=(zi&52428)>>2|(zi&13107)<<2,zi=(zi&61680)>>4|(zi&3855)<<4,ih[At]=((zi&65280)>>8|(zi&255)<<8)>>1;var zi,At,ca=(function(i,e,t){for(var n=i.length,s=0,r=new vr(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new vr(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new vr(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],f=e-i[s],u=a[i[s]-1]++<<f,h=u|(1<<f)-1;u<=h;++u)o[ih[u]>>l]=c}else for(o=new vr(n),s=0;s<n;++s)i[s]&&(o[s]=ih[a[i[s]-1]++]>>15-i[s]);return o}),ha=new Gn(288);for(At=0;At<144;++At)ha[At]=8;var At;for(At=144;At<256;++At)ha[At]=9;var At;for(At=256;At<280;++At)ha[At]=7;var At;for(At=280;At<288;++At)ha[At]=8;var At,Lf=new Gn(32);for(At=0;At<32;++At)Lf[At]=5;var At;var Vv=ca(ha,9,1);var Gv=ca(Lf,5,1),th=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},ai=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},nh=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Hv=function(i){return(i+7)/8|0},Wv=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Gn(i.subarray(e,t))};var Xv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],oi=function(i,e,t){var n=new Error(e||Xv[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,oi),!t)throw n;return n},qv=function(i,e,t,n){var s=i.length,r=n?n.length:0,a=s*8,o=!t,l=e.i,c=o||l!=2,f=e.f||0,u=e.p||0,h=e.b||0,v=e.l,x=e.d,y=e.m,m=e.n;if(!s||f&&!v)return o?new Gn(0):t.subarray(0,e.b||0);o&&(t=new Gn(s*3));var g=function(ze){var nt=t.length;if(ze>nt){var it=new Gn(Math.max(nt*2,ze));it.set(t),t=it}};do{if(!v){f=ai(i,u,1);var T=ai(i,u+1,3);if(u+=3,T)if(T==1)v=Vv,x=Gv,y=9,m=5;else if(T==2){var A=ai(i,u,31)+257,p=ai(i,u+10,15)+4,b=A+ai(i,u+5,31)+1;u+=14;for(var N=new Gn(b),L=new Gn(19),k=0;k<p;++k)L[Bv[k]]=ai(i,u+k*3,7);u+=p*3;for(var Y=th(L),F=(1<<Y)-1,G=ca(L,Y,1),k=0;k<b;){var J=G[ai(i,u,F)];u+=J&15;var R=J>>4;if(R<16)N[k++]=R;else{var Q=0,V=0;for(R==16?(V=3+ai(i,u,3),u+=2,Q=N[k-1]):R==17?(V=3+ai(i,u,7),u+=3):R==18&&(V=11+ai(i,u,127),u+=7);V--;)N[k++]=Q}}var te=N.subarray(0,A),K=N.subarray(A);y=th(te),m=th(K),v=ca(te,y,1),x=ca(K,m,1)}else oi(1);else{var R=Hv(u)+4,E=i[R-4]|i[R-3]<<8,P=R+E;if(P>s){l&&oi(0);break}c&&g(h+E),t.set(i.subarray(R,Math.min(P,R+t.length-h)),h),e.b=h+=E,e.p=u=P*8,e.f=f;continue}if(u>a){l&&oi(0);break}}c&&g(h+131072);for(var ne=(1<<y)-1,ce=(1<<m)-1,d=u;;d=u){var Q=v[nh(i,u)&ne],Ge=Q>>4;if(u+=Q&15,u>a){l&&oi(0);break}if(Q||oi(2),Ge<256)t[h++]=Ge;else if(Ge==256){d=u,v=null;break}else{var ie=Ge-254;if(Ge>264){var k=Ge-257,Ae=Tf[k];ie=ai(i,u,(1<<Ae)-1)+Pf[k],u+=Ae}var Ie=x[nh(i,u)&ce],Ue=Ie>>4;Ie||oi(3),u+=Ie&15;var K=kv[Ue];if(Ue>3){var Ae=Ef[Ue];K+=nh(i,u)&(1<<Ae)-1,u+=Ae}if(u>a){l&&oi(0);break}c&&g(h+131072);var Te=h+ie;if(h<K){var We=r-K,fe=Math.min(K,Te);for(We+h<0&&oi(3);h<fe;++h)t[h]=n[We+h]}for(;h<Te;++h)t[h]=t[h-K]}}e.l=v,e.p=d,e.b=h,e.f=f,v&&(f=1,e.m=y,e.d=x,e.n=m)}while(!f&&(c||h<t.length));return h!=t.length&&o?Wv(t,0,h):t.subarray(0,h)};var Yv=new Gn(0);var Zv=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&oi(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},$v=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Df(i,e){var t=Zv(i),n=i.length-t-8,s=$v(i);return(n<0||s>n*1032)&&oi(6,"invalid gzip data"),qv(i.subarray(t,-8),{i:2},e&&e.out||new Gn(s),e&&e.dictionary)}var Jv=typeof TextDecoder<"u"&&new TextDecoder,Kv=0;try{Jv.decode(Yv,{stream:!0}),Kv=1}catch{}var Qv=(i,e,t)=>{let n=new Int8Array(t);for(let s=0;s<t;s++){let r=0;for(let a=1;a<4;a++)e[s*4+a]>e[s*4+r]&&(r=a);n[s]=i[s*4+r]}return n},sh=(i,e,t,n)=>{let s=new Float32Array(t*3);for(let r=0;r<t;r++)for(let a=0;a<3;a++)s[r*3+a]=i[r*e+a]/n;return s};function pl(i,e){let t=i instanceof Uint8Array?i:new Uint8Array(i);t[0]===31&&t[1]===139&&(t=Df(t));let n=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(4,4+n))),r=4+n,a=([u,h])=>t.subarray(r+u,r+u+h),o=(u,h,v)=>{let x=new Uint8Array(h*v);return En.decodeVertexBuffer(x,h,v,a(u)),x},l=(u,h,v)=>new Int16Array(o(u,h,v).buffer),c=(u,h)=>sh(new Int8Array(o(u,h,4).buffer),4,h,127),f=s.g.map(u=>{let h=u.n,v=new Uint8Array(u.ni*4);En.decodeIndexBuffer(v,u.ni,4,a(u.i));let x=new Uint32Array(v.buffer),y=e?16e3:8e3,m=sh(l(u.p,h,8),4,h,y),g=c(u.q,h),T={n:h,name:u.name||"",mat:u.mat??0,pt:u.pt||0,cape:u.cape||0,idx:x,draw:x,rest:m,pos:m.slice(),nor0:g,nor:g.slice(),col:o(u.c,h,4)};if(e){if(u.b1!==void 0){T.bi=new Uint8Array(h*4),T.bw=new Uint8Array(h*4);for(let R=0;R<h;R++)T.bi[R*4]=u.b1,T.bw[R*4]=255}else T.bi=o(u.b,h,4),T.bw=o(u.w,h,4);if(T.top=Qv(T.bi,T.bw,h),s.parts?.[u.pt]?.s){let R=o(u.q,h,4);T.reg=new Uint8Array(h);for(let E=0;E<h;E++)T.reg[E]=R[E*4+3]}}if(u.t){let R=l(u.t,h,4);T.uv=new Float32Array(h*2);for(let E=0;E<h*2;E++)T.uv[E]=R[E]/u.tk}return u.mp&&(T.pos2=sh(l(u.mp,h,8),4,h,y),T.nor2=c(u.mq,h)),u.fur&&(T.fur=[T.col,...u.fur.map(R=>o(R,h,4))]),T});return s.cover&&(s.cover=s.cover.map(u=>{let h=a(u),v=[];for(let x=0;x<h.length*8;x++)h[x>>3]>>(x&7)&1&&v.push(x);return v})),{h:s,g:f}}var jv=(i,e)=>new Ct(e>65535?Uint32Array.from(i):Uint16Array.from(i),1);function ml(i,e){let t=new pn;return t.setAttribute("position",new Ct(i.pos,3)),t.setAttribute("normal",new Ct(i.nor,3)),t.setAttribute("aCol",new Ct(i.col,4,!0)),i.uv&&t.setAttribute("uv",new Ct(i.uv,2)),e&&(t.setAttribute("skinIndex",new Ct(i.bi,4)),t.setAttribute("skinWeight",new Ct(i.bw,4,!0))),t.setIndex(jv(i.idx,i.n)),t}function Nf(i){let e=ml(i,!0),t=i.n,n=new Uint8Array(t*4);for(let s=0;s<t;s++)n[s*4]=217,n[s*4+2]=i.col[s*4+3]*2,n[s*4+3]=64;return e.setAttribute("aMat",new Ct(n,4,!0)),e}function Uf(i){let e=new Uint8Array(i),t=new DataView(i).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s=([r,a])=>e.subarray(4+t+r,4+t+r+a);return{mats:n.mats,tex:r=>{let a="";for(let o of s(n.tex[r]))a+=String.fromCharCode(o);return"data:image/webp;base64,"+btoa(a)},rat(r){let a=pl(s(n.rats[r]),!0);return a.lid=a.h.fur.map(o=>((o*.9)**2.2).toFixed(3)).join(),a}}}var qt=(i,e,t)=>i<e?e:i>t?t:i,Me=(i,e)=>i+Math.random()*(e-i),xr=i=>Math.atan2(Math.sin(i),Math.cos(i)),ws=(i,e,t)=>(t=qt((t-i)/(e-i),0,1),t*t*(3-2*t)),rh={armL:[5,6],armR:[7,8],legL:[9,10,11],legR:[12,13,14],tail:[16,17,18,19,20,21],head:[4]},As=["Club0","Knife1","hand","Axe1","Torch0"].map(i=>({id:i})),gl=-1.12,ah=.62;function Ff(i,{buf:e,items:t,imats:n,noise:s,U:r,snd:a,half:o,on:l}){let c=Uf(e),f=Af(c.tex,2),{h:u,g:h,lid:v}=c.rat("citizen0"),x=Mf(u.brow),y=eh(x,{lid:v}),m=new Map,g=S=>(m.has(S)||m.set(S,gr(c.mats[S],f.get,null,null,kn)),m.get(S)),T=S=>(S.castShadow=S.receiveShadow=!0,S.frustumCulled=!1,S),R=u.bones.map(()=>new er),E=[],P=[];u.bones.forEach((S,I)=>{let z=new O(S[1],S[2],S[3]);S[0]>=0&&(z.add(P[S[0]]),R[S[0]].add(R[I])),P.push(z),E.push(new ft().makeTranslation(-z.x,-z.y,-z.z))});let A=u.bones.map(S=>new tn(S[7],S[8],S[9],S[10])),p=new an,b=new Fr(R,E);p.add(R[0]),i.add(p),u.bones.forEach((S,I)=>{R[I].position.set(S[4],S[5],S[6]),R[I].quaternion.copy(A[I])});let N=new O(9,9,9),L=new O(-9,-9,-9),k=new O;for(let S of h)if(S.name==="cap")for(let I=0;I<S.n;I++)k.fromArray(S.pos,I*3),N.min(k),L.max(k);let Y=()=>({uWd:{value:kn.uWd.value.map(S=>S.clone())},uChar:{value:kn.uChar.value}}),F={uWd:{value:Array.from({length:Ss},()=>new et)},uChar:{value:0}},G={uWd:kn.uWd,uChar:{value:0}},J=(S,I)=>S.fur?eh(x,{lid:v,hurt:I}):gr(c.mats[S.mi],f.get,null,null,I),Q=N.clone().add(L).multiplyScalar(.5),V=new an,te=[],K=[],ne=[];V.position.copy(Q).sub(P[4]),R[4].add(V);for(let S of h){let I=S.name.startsWith("fur"),z=I?Nf(S):ml(S,!0),Z=I?y:S.name==="cap"?gr(c.mats[S.mat],f.get,null,null,G):g(S.mat),xe=T(new Ur(z,Z));if(xe.bind(b,new ft),p.add(xe),S.name!=="cap"&&ne.push({s:xe,top:S.top,full:z.index,idx:z.index.array,under:S.name.endsWith("0"),fur:I,mi:S.mat}),S.name.endsWith("0")&&K.push(xe),S.name.endsWith("1")&&te.push(xe),S.name==="cap"){te.push(xe);let be=T(new yt(z,gr(c.mats[S.mat],f.get,null,null,F)));be.position.copy(Q).negate(),V.add(be)}}let ce={m:V,ash:0,gone:!1,rest:V.position.clone(),hh:(L.y-N.y)/2,v:new O,w:new O,p0:new O,q0:new tn,show(){let S=ce.on&&ce.don>=1;for(let I of te)I.visible=S;for(let I of K)I.visible=!S;V.visible=!S&&!ce.gone}},d={u:x,hat:ce,bones:R,root:p,A:new O,B:new O,vA:new O,vB:new O,B0:new O,hd:new O,ph:1.7,look:new O(0,1,5)},Ge=new Un({color:6031880,roughness:.35}),ie=new Un({color:13615780,roughness:.6}),Ae=new Ji(1,12,8),Ie=new ps(.016,.018,.05,7),Ue=[],Te=[],We={armL:.043,armR:.043,legL:.06,legR:.06,tail:.03,head:.066},fe=S=>rh[S][0],ze=(S,I,z,Z,xe=Ge,be=ie)=>{let He=new an,xt=T(new yt(Ae,xe)),Rt=T(new yt(Ie,be));return xt.scale.set(z,z*.7,z),Rt.position.y=z*.62,He.add(xt,Rt),He.position.copy(I),He.quaternion.setFromUnitVectors(new O(0,1,0),Z),S.add(He),Te.push(He),He};function nt(){let S=new Uint8Array(32);for(let I of d.lost)for(let z of rh[I])S[z]=1;for(let I of ne){if(!d.lost.length){I.s.geometry.setIndex(I.full);continue}let z=I.idx,Z=[];for(let xe=0;xe<z.length;xe+=3)S[I.top[z[xe]]]&&S[I.top[z[xe+1]]]&&S[I.top[z[xe+2]]]||Z.push(z[xe],z[xe+1],z[xe+2]);I.s.geometry.setIndex(new Ct(z.constructor.from(Z),1))}}function it(S,I){if(d.lost.includes(S))return null;let z=fe(S),Z=new Uint8Array(32);for(let ln of rh[S])Z[ln]=1;p.updateMatrixWorld(!0);let xe=new an,be=Y();for(let ln of ne){if(ln.under&&ce.on)continue;let di=ln.idx,pi=[];for(let cn=0;cn<di.length;cn+=3)Z[ln.top[di[cn]]]&&Z[ln.top[di[cn+1]]]&&Z[ln.top[di[cn+2]]]&&pi.push(di[cn],di[cn+1],di[cn+2]);if(!pi.length)continue;let as=new pn;for(let[cn,Rs]of Object.entries(ln.s.geometry.attributes))cn.startsWith("skin")||as.setAttribute(cn,Rs);as.setIndex(new Ct(di.constructor.from(pi),1));let Hi=T(new yt(as,J(ln,be)));Hi.position.copy(P[z]).negate(),xe.add(Hi)}let He=u.bones[z][0],xt=new O(...u.bones[z].slice(4,7)),Rt=S==="head"?new O(0,1,0):S==="tail"?new O(0,-.1,-1).normalize():S.startsWith("leg")?new O(0,-1,0):new O(S==="armL"?-.6:.6,-.8,0).normalize();d.lost.push(S),nt(),ze(R[He],xt,We[S],Rt),R[z].matrixWorld.decompose(xe.position,xe.quaternion,xe.scale),xe.scale.setScalar(1);let Ht=[Ge.clone(),ie.clone()];ze(xe,new O,We[S]*.96,Rt.clone().negate(),...Ht),i.add(xe);let Gi=new O(...{armL:[-.05,-.12,0],armR:[.05,-.12,0],legL:[0,-.12,.02],legR:[0,-.12,.02],tail:[0,-.02,-.25],head:[0,.17,.03]}[S]),Ti={g:xe,n:S,mid:Gi,hu:be,raw:Ht,burn:0,heat:0,rad:S==="head"?.17:.055,v:new O(Me(-.9,.9),I?0:Me(1.6,2.8),Me(-.2,1)),w:new O(Me(-7,7),Me(-4,4),Me(-7,7)),t:0};return I&&(xe.position.set(Me(-.7,.7),.1,Me(-.4,.5)),xe.rotation.set(Me(0,6),Me(0,6),Me(0,6))),Ue.push(Ti),I||d.spurt.push({o:Te[Te.length-2],t:S==="head"?3.4:2.4}),Ti}let tt=()=>new _n(1,1),St=(S,I,z)=>{let Z=new gs;Z.index=I.index;for(let be of["position","uv"])Z.setAttribute(be,I.attributes[be]);let xe={};for(let[be,He]of Object.entries(z))xe[be]=new Fi(new Float32Array(S*He),He),xe[be].setUsage(Rc),Z.setAttribute(be,xe[be]);return Z.instanceCount=S,[Z,xe]},mt="uniform vec4 uTorch,uBurn,uMatch;float glow(vec3 p){vec3 a=uTorch.xyz-p,b=uBurn.xyz-p,c=uMatch.xyz-p;return .13+1.7*uTorch.w/(1.+1.1*dot(a,a))+2.2*uBurn.w/(1.+1.2*dot(b,b))+1.4*uMatch.w/(1.+4.*dot(c,c));}",pe=140,[gt,je]=St(pe,tt(),{iA:4,iB:2}),Pt=new yt(gt,new zt({transparent:!0,depthWrite:!1,side:kt,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:r,vertexShader:"attribute vec4 iA;attribute vec2 iB;varying vec2 vU;varying vec3 vP;varying float vS;void main(){float c=cos(iB.x),s=sin(iB.x);vec2 q=mat2(c,s,-s,c)*(position.xy*vec2(1.,iB.y))*iA.z;vU=uv*2.-1.;vP=vec3(iA.x+q.x,.006,iA.y+q.y);vS=iA.w;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",fragmentShader:`precision highp float;uniform sampler2D uNoise;${mt}varying vec2 vU;varying vec3 vP;varying float vS;void main(){float a=atan(vU.y,vU.x),r=length(vU),n=texture2D(uNoise,vec2(a*.35+vS,vS*3.7)).r,n2=texture2D(uNoise,vU*.22+vS).r;float e=.42+.62*(n-.3)+.25*(n2-.5),m=1.-smoothstep(e-.10,e+.02,r);if(m<.02)discard;vec3 c=(vS<0.?vec3(.030,.027,.025):vec3(.40,.012,.010))*(.72+.5*n2)*glow(vP);gl_FragColor=vec4(pow(c,vec3(.55)),m*.94);}`}));Pt.frustumCulled=!1,Pt.renderOrder=0,i.add(Pt);let Ot=0,Fe=(S,I,z,Z=1,xe=Me(0,6.28),be=!1)=>{let He=Ot++%pe;je.iA.array.set([S,I,z,Math.random()*9*(be?-1:1)-(be?.1:0)],He*4),je.iB.array.set([xe,Z],He*2),je.iA.needsUpdate=je.iB.needsUpdate=!0},Vt=150,[H,Yt]=St(Vt,tt(),{iA:4,iB:3}),Tt=new yt(H,new zt({transparent:!0,depthWrite:!1,side:kt,uniforms:r,vertexShader:"attribute vec4 iA;attribute vec3 iB;varying vec2 vU;varying vec3 vP;void main(){vU=uv*2.-1.;vP=iA.xyz;vec4 c=viewMatrix*vec4(iA.xyz,1.);vec2 v=(viewMatrix*vec4(iB,0.)).xy;float l=length(v);vec2 d=l>.01?v/l:vec2(0.,1.);c.xy+=(d*position.y*(1.+min(l*.55,2.6))+vec2(-d.y,d.x)*position.x)*iA.w;gl_Position=projectionMatrix*c;}",fragmentShader:`precision highp float;${mt}varying vec2 vU;varying vec3 vP;void main(){float r=dot(vU,vU);if(r>1.)discard;gl_FragColor=vec4(pow(vec3(.42,.018,.014)*glow(vP)+vec3(.35)*pow(max(0.,1.-length(vU-vec2(-.3,.4))*1.6),3.)*.35,vec3(.55)),1.-smoothstep(.6,1.,r));}`}));Tt.frustumCulled=!1,Tt.renderOrder=5,i.add(Tt);let wt=Array.from({length:Vt},()=>({p:new O(0,-9,0),v:new O,s:0,on:!1})),Re=0,ct=(S,I,z,Z=1)=>{for(let xe=0;xe<I;xe++){let be=wt[Re++%Vt];be.on=!0,be.p.copy(S).add(k.set(Me(-.03,.03),Me(-.03,.03),Me(-.03,.03))),be.v.set(Me(-1,1),Me(.2,1.9),Me(-1,1)).multiplyScalar(Z),z&&be.v.addScaledVector(z,Me(.4,2.2)*Z),be.s=Me(.016,.046)}},Ve=210,[qe,C]=St(Ve,tt(),{iA:4,iB:2}),_=new yt(qe,new zt({transparent:!0,depthWrite:!1,blending:Jr,uniforms:r,vertexShader:"attribute vec4 iA;attribute vec2 iB;varying vec2 vU;varying vec2 vB;void main(){vU=uv*2.-1.;vB=iB;vec4 c=viewMatrix*vec4(iA.xyz,1.);c.xy+=position.xy*vec2(.8,1.35)*iA.w;gl_Position=projectionMatrix*c;}",fragmentShader:"precision highp float;uniform sampler2D uNoise;uniform float uT;varying vec2 vU;varying vec2 vB;void main(){float n=texture2D(uNoise,vec2(vU.x*.10+vB.y,vU.y*.13-uT*.55+vB.y*3.)).r;vec2 p=vU;p.x*=1.+max(0.,p.y+.3)*1.1;p.y+=.25;float r=length(p)+(n-.5)*.95,k=(1.-smoothstep(.12,.80,r))*(1.-vB.x)*smoothstep(0.,.10,vB.x);vec3 c=mix(vec3(1.,.20,.03),vec3(1.,.74,.30),smoothstep(.25,.85,k));gl_FragColor=vec4(c*k*1.15,1.);}"}));_.frustumCulled=!1,_.renderOrder=6,i.add(_);let q=Array.from({length:Ve},()=>({p:new O,v:new O,t:9,l:1,s:0,k:0})),ge=0,he=(S,I,z=.8)=>{let Z=q[ge++%Ve];Z.p.copy(S),Z.v.set(Me(-.08,.08),Me(.6,1.1)*z,Me(-.05,.05)),Z.t=0,Z.l=Me(.32,.6),Z.s=I*Me(.75,1.25),Z.k=Math.random()},we=110,[Ee,re]=St(we,tt(),{iA:4,iB:3}),ae=new yt(Ee,new zt({transparent:!0,depthWrite:!1,side:kt,uniforms:r,vertexShader:"attribute vec4 iA;attribute vec3 iB;varying vec2 vU;varying vec3 vP;varying vec2 vB;void main(){vU=uv*2.-1.;vB=iB.yz;vP=iA.xyz;vec4 c=viewMatrix*vec4(iA.xyz,1.);float a=iB.x,k=.25+.75*abs(cos(a*1.7+iB.z*6.));vec2 q=position.xy*vec2(1.,k);c.xy+=vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a))*iA.w;gl_Position=projectionMatrix*c;}",fragmentShader:`precision highp float;${mt}varying vec2 vU;varying vec3 vP;varying vec2 vB;void main(){float a=atan(vU.y,vU.x),r=length(vU)*(1.+.22*sin(a*3.+vB.y*20.)+.16*sin(a*5.+vB.y*47.));if(r>.86)discard;vec3 c=vec3(.050,.045,.042)*(.7+.6*vB.y)*glow(vP)+vec3(1.5,.30,.03)*max(0.,1.-vB.x*4.)*(.35+.65*smoothstep(.2,.8,r));gl_FragColor=vec4(pow(c,vec3(.55)),1.-smoothstep(.72,1.,vB.x));}`}));ae.frustumCulled=!1,ae.renderOrder=5,i.add(ae);let _e=Array.from({length:we},()=>({p:new O(0,-9,0),v:new O,t:9,l:1,s:0,a:0,k:0})),Oe=0,U=S=>{let I=_e[Oe++%we];I.p.copy(S).add(k.set(Me(-.13,.13),Me(-.02,.07),Me(-.09,.12))),I.v.set(Me(-.18,.18),Me(.5,1.25),Me(-.1,.16)),I.t=0,I.l=Me(2.2,4.2),I.s=Me(.012,.042),I.a=Me(0,6),I.k=Math.random()},se=S=>{_e.forEach((I,z)=>{I.t<I.l&&(I.t+=S,I.v.y+=(-.22-I.v.y)*Math.min(1,S*1.1),I.v.x+=Math.cos(X*2.3+I.k*20)*S*.7,I.p.addScaledVector(I.v,S),I.a+=S*(1.5+I.k*4),I.p.y<.012&&(I.p.y=.012,I.v.set(0,0,0))),re.iA.array.set([I.p.x,I.t<I.l?I.p.y:-9,I.p.z,I.s],z*4),re.iB.array.set([I.a,Math.min(1,I.t/I.l),I.k],z*3)}),re.iA.needsUpdate=re.iB.needsUpdate=!0},ue=S=>Uint8Array.from(atob(S),I=>I.charCodeAt(0)),ve={},le=new O,Ce=new O,Xe=new O,me=new ft,$e=new tn,ke=new tn,Pe=(S,I,z=new tn)=>(le.copy(S).normalize(),Ce.copy(I).addScaledVector(le,-I.dot(le)).normalize(),Xe.crossVectors(le,Ce),z.setFromRotationMatrix(me.makeBasis(Ce,Xe,le))),at={Club0:{top:.7,grip:.08,len:.56,y:.07,z:[-.13,1,.03],x:[1,0,0]},Knife1:{top:-.12,grip:.04,len:.24,y:.31,z:[.1,-1,.02],x:[1,0,.1],k:1.25},Axe1:{top:.62,grip:.25,len:.53,y:.13,z:[.15,1,.02],x:[-1,.1,.25]},Torch0:{top:.78,grip:.25,len:.62,y:.09,z:[.06,1,.03],x:[1,0,0]}};for(let[S,I]of Object.entries(at)){let z=new an,Z=pl(ue(t[S]));for(let xe of Z.g){let be=n[xe.mat]||{r:1,m:0},He=T(new yt(ml(xe),gr({r:be.r===1&&be.m?.45:.9,m:be.m,sp:be.sp},()=>null)));He.position.z=I.grip,z.add(He)}I.k&&z.scale.setScalar(I.k),i.add(z),ve[S]={id:S,o:z,s:I,home:new O,hq:Pe(new O(...I.z),new O(...I.x)),fire:Z.h.it.fire?new O(...Z.h.it.fire).add(new O(0,0,I.grip)):null}}let ht={o:null,to:new O},Nt=new Jn,Rn=null,Cn=()=>ce.on||ce.gone?Ue:[ce,...Ue],ki=S=>S===ce?F.uChar:S.hu.uChar,Vi=(S,I)=>{if(ki(S).value=I,S.raw){let z=1-Math.min(1,I*1.05);S.raw[0].color.setHex(6031880).multiplyScalar(z),S.raw[1].color.setHex(13615780).multiplyScalar(z)}},ci=()=>{!(d.burn>0)&&!Cn().some(S=>S.burn>0)&&l.out()},Sn=(S,I)=>{if(S.near=!0,S.burn>0){S.burn=Math.max(S.burn,1.2);return}ki(S).value>.88||(S.heat+=I)>.28&&(S.heat=0,S.burn=S===ce?5.8:Me(4.6,5.6),l.lit(S===ce?"hat":S.n))};function ss(S){for(let I of Cn()){_t(I,Wn);let z=d.burn>0&&(B()?Math.min(Wn.distanceTo(d.A),Wn.distanceTo(d.B)):Math.hypot(Wn.x-d.x,Wn.z-d.z,Math.max(0,Wn.y-1)))<.27;if((Wn.distanceTo(vn)<.25||z)&&Sn(I,S),I.near||(I.heat=0),I.near=!1,!(I.burn>0))continue;I.burn-=S,Vi(I,Math.min(.92,ki(I).value+S*.19));let Z=I===ce?.11:I.n==="head"?.13:.07;for(let xe=0;xe<2;xe++)Math.random()<S*27&&(j.copy(Wn),I.n==="tail"&&(j.z+=Me(-.2,.2)),j.x+=Me(-Z,Z),j.y+=Me(-.03,.06),j.z+=Me(-.03,.08),he(j,Me(.17,.3)*Math.min(1,I.burn),.95));I.burn<=0&&(ci(),l.keep())}}function Ts(S){let I=ce;if(!I.gone){if(I.on&&d.burn>0&&!I.ash&&(F.uChar.value=Math.min(.92,Math.max(F.uChar.value,d.char)+S*.19)),!I.ash){if(!(F.uChar.value>.9&&(I.on?d.burn>0:I.burn>0)))return;I.ash=.001}if(I.ash+=S/1.7,F.uChar.value=1+Math.min(1,I.ash),I.on?I.m.parent.localToWorld(j.copy(I.rest)):j.copy(I.m.position),I.ash<.95)for(let z=0;z<2;z++)Math.random()<S*32&&U(j);if(I.ash>=1){if(!I.on)for(let z=0;z<3;z++)Fe(j.x+Me(-.05,.05),j.z+Me(-.04,.06),Me(.14,.24),1,Me(0,6),!0);I.gone=!0,I.on=!1,I.burn=0,ht.o===I&&(ht.o=null),I.show(),ci(),l.keep()}}}let rs=S=>{let I=0;for(let z of Cn())z.burn>0&&Math.min(1,z.burn)>I&&(I=Math.min(1,z.burn),_t(z,S));return I},Mt={t:9,id:null,P:new O,side:1,done:!0},hi=new O(.7,.95,.5),Lt=new O,on=new O,Zt=new O,Qt=new O,Qn=new O,Hn=new O,vn=new O,Wn=new O;function wi(S){l.out(),F.uChar.value=0,ce.burn=ce.heat=ce.ash=0,ce.gone=!1,_e.forEach(I=>I.t=9),Rn=null;for(let I of Ue)i.remove(I.g);for(let I of Te)I.removeFromParent();if(Ue=[],Te=[],kn.uWd.value.forEach(I=>I.set(0,0,0,0)),kn.uChar.value=0,je.iA.array.fill(0),je.iA.needsUpdate=!0,wt.forEach(I=>{I.on=!1,I.p.y=-9}),Object.assign(d,{mode:"stand",hp:100,pain:0,dead:!1,lost:[],spurt:[],wi:0,burn:0,burnt:0,char:0,tw:0,vt:0,f:0,ft:0,x:0,z:0,ox:0,oz:0,t:0,rest:0,think:0,walk:0,gait:0,yaw:0,pit:0,vy:0,vp:0,ey:0,ep:0,blink:1.5,bt:-1,fear:.25,hit:9,hx:0,hz:0,back:-9,cd:0,ooze:0,seen:0,pool:0,gone:0,limp:0}),ht.o=null,ce.on=!0,ce.don=1,ce.still=0,R[4].add(V),V.position.copy(ce.rest),V.quaternion.identity(),V.scale.setScalar(1),nt(),S){d.hp=S.hp,d.pain=S.pain||0,d.char=kn.uChar.value=S.char||0,(S.w||[]).forEach((I,z)=>z<Ss&&kn.uWd.value[z].set(...I)),d.wi=(S.w||[]).length,S.nohat&&(ce.on=!1,ce.gone=!!S.ash,i.attach(V),V.position.set(.5,ce.hh,.1),V.quaternion.identity(),ce.still=9),S.hc&&(F.uChar.value=S.hc);for(let I of S.lost||[]){let z=it(I,!0);z&&S.bc?.[I]&&Vi(z,S.bc[I])}S.dead?(d.dead=!0,d.hp=0,d.gone=9,Be(0,0,0,.3,.2,0)):ee()&&Be(0,0,0,.3,.2,0),S.fire&&(d.burn=3.5)}ce.show()}let M=()=>({hp:Math.round(d.hp),pain:Math.round(d.pain),dead:d.dead,lost:d.lost,fire:d.burn>0&&!d.dead,char:+d.char.toFixed(2),nohat:!ce.on||ce.ash>0,ash:ce.gone||ce.ash>0,hc:+Math.min(.92,F.uChar.value).toFixed(2),bc:Object.fromEntries(Ue.map(S=>[S.n,+S.hu.uChar.value.toFixed(2)])),w:kn.uWd.value.filter(S=>S.w>0).map(S=>S.toArray().map(I=>+I.toFixed(3)))}),B=()=>d.mode==="held"||d.mode==="fly"||d.mode==="up",ee=()=>d.dead||d.hp<20||d.lost.some(S=>S.startsWith("leg")||S==="head"),X=0,w=new O,D=new O,W=new O,$=new O,oe=new O,j=new O,de=new tn,Se=new tn,ye=new $n,De=(S,I,z)=>{let Z=ce;!Z.on||d.lost.includes("head")||(Z.on=!1,F.uChar.value=G.uChar.value,Z.burn=Z.ash?2:0,Z.don=1,Z.still=0,i.attach(Z.m),Z.v.set(S,I,z),Z.w.set(Me(-9,-3),Me(-4,4),-S*3+Me(-3,3)),d.think=X+Me(1.6,2.6),Z.show())},Be=(S,I,z,Z,xe,be)=>{if(!B()){let He=p.position;d.A.set(He.x,Math.max(.2,He.y+.2),He.z),d.B.set(He.x,d.A.y+.64,He.z+.02),d.tw=p.rotation.y,d.f=0}d.mode="fly",d.t=0,d.rest=0,d.vA.set(S,I,z),d.vB.set(Z,xe,be),d.vt=Me(-2,2)},Ye=S=>{let I,z;B()?(W.copy(d.B).sub(d.A).normalize(),I=.2+$.copy(S).sub(d.A).dot(W)):I=S.y;let Z=oe.set(1,0,0).applyQuaternion(p.quaternion);return z=$.copy(S).sub(B()?d.A:p.position).dot(Z),{x:z,y:I}},Ze=(S,I)=>{let z=qt(S.y,.06,1.12),Z=z>.72,xe=Z?.17:.13,be=qt(S.x,-xe,xe),He=Z?.19*Math.sqrt(Math.max(.05,1-(be/xe)**2*.8)):z<.22?.05:.125*Math.sqrt(Math.max(.05,1-(be/xe)**2*.7));kn.uWd.value[d.wi++%Ss].set(be,z,He,I)};function st(S,I,z){if(d.dead){l.corpse(I);return}d.hit=0,d.fear=1,d.mode==="stand"&&(d.think=Math.max(d.think,X+Me(2.6,3.8))),d.pain+=S,d.hp-=S,d.hp<=0?(d.hp=0,d.dead=!0,l.die(I),d.pool=1,B()||Be(Me(-.2,.2),.4,0,Me(-.5,.5),.6,-.6)):(l.hurt(S,I),ee()&&!B()&&Be(Me(-.2,.2),.5,.1,Me(-.6,.6),.7,-.7))}let Le=S=>{Be(0,0,0,0,0,0),d.mode="held",d.hz=qt(d.B.z,-.3,.35),w.copy(d.B),D.set(0,0,0),d.hit=9,d.dead||(d.fear=1)},_t=(S,I)=>S===ce?I.copy(ce.m.position):I.copy(S.mid).applyQuaternion(S.g.quaternion).add(S.g.position),ut=(S,I=1)=>{let z=null,Z=9e9;for(let xe of Cn()){Nt.radius=(xe===ce?.17:xe.n==="head"?.2:xe.n==="tail"?.17:.13)*I,_t(xe,Nt.center);let be=S.intersectSphere(Nt,j);if(be){let He=be.distanceTo(S.origin),xt=S.distanceToPoint(Nt.center)/Nt.radius;xt<Z&&(Z=xt,z={o:xe,d:He,at:Nt.center.clone(),z:qt(Nt.center.z,-.3,.35)})}}return z},Ai=S=>{ht.o=S,S.sleep=!1,_t(S,ht.to),S.w.set(Me(-3,3),Me(-3,3),Me(-3,3))},jt=S=>{ht.to.copy(S),ht.to.y=Math.max(S.y,.08)},Es=()=>{let S=ht.o;if(!S)return;ht.o=null,S.v.clampLength(0,8),S.v.length()>1&&(S.v.z=-1.3,S.w.set(Me(-6,-2),Me(-4,4),-S.v.x*2))},jn=(S,I,z)=>{S.v.copy(ht.to).sub(I).multiplyScalar(22).clampLength(0,14),S.w.multiplyScalar(Math.exp(-z*5))},ui=(S,I)=>{S.z<gl&&(S.z=gl,I.z<-.5&&(l.bush(S,Math.min(1,I.length()*.22)),I.z*=-.35)),S.z=Math.min(S.z,ah)},vt=S=>{d.to=d.to||new O,d.to.copy(S),d.to.y=Math.max(S.y,.27)},Gt=()=>{if(d.mode!=="held")return;D.clampLength(0,8),d.mode="fly",d.t=0,d.rest=0;let S=D.length();return d.vB.set(D.x,D.y,S>1?-1.3:0),d.vA.set(D.x*.65,D.y*.7,S>1?-1.1:0),d.vt=D.x*-1.2,d.to=null,S};function Pn(S,I){let z=ve[S].s;Mt.id=S,Mt.P.copy(I),Mt.side=I.x-(B()?d.A.x:d.x)>=0?1:-1,Math.abs(I.x-(B()?d.A.x:d.x))<.05&&(Mt.side=1),Mt.t=Mt.t<.5&&Mt.id===S?.05:0,Mt.done=!1,Mt.kind=S,S==="Knife1"?(Zt.set(-.22*Mt.side,-.34,-.9).normalize(),on.copy(Zt),Lt.set(1,0,0)):S==="Club0"?(Zt.set(-.86*Mt.side,-.22,-.42).normalize(),on.set(.42*Mt.side,.86,.3).normalize(),Lt.crossVectors(on,Zt).normalize()):(Zt.set(-.55*Mt.side,-.6,-.5).normalize(),on.set(.3*Mt.side,.9,.32).normalize(),Lt.crossVectors(on,Zt).normalize()),Qn.copy(I).addScaledVector(Zt,-z.len),S==="Axe1"&&(Qt.crossVectors(Lt,Zt),Qn.addScaledVector(Qt,-.2)),Hn.copy(Qn),S==="Knife1"?Hn.addScaledVector(Zt,-.34).y+=.1:(Hn.x+=.1*Mt.side,Hn.y+=.16,Hn.z+=.12),a("swing",.5,Me(.95,1.15))}function It(){let S=Mt.P,I=Ye(S),z=Mt.side,Z=!B(),xe=!d.dead;if(l.contact(),Mt.id==="Club0"){Ze(I,Me(.035,.06));let be=I.y>.72;be&&De(-z*Me(1.2,2.2),Me(2.6,3.6),Me(-.8,.3)),ct(S,be?16:8,Zt,1.1),a("hit",1,Me(.85,1.05)),st(be?22:16,"club",S),Z?Be(-z*1.3,1.1,-.5,-z*(be?3.8:2.6),1.8,-1.5):(d.vA.x-=z*2.4,d.vB.x-=z*2.8,d.vA.y+=1.6,d.vB.y+=2,d.t=0,d.rest=0,d.mode=d.mode==="held"?"held":"fly")}else if(Mt.id==="Knife1")Ze(I,Me(.05,.075)),ct(S,20,Zt.clone().negate(),.9),a("stab",1,Me(.95,1.15)),d.ooze=Math.min(8,d.ooze+3.2),st(11,"knife",S),Z||(d.vB.y+=.7,d.rest=0);else{let be=null,He=I.x;I.y>.7?!ce.on&&(d.hp<=48||d.dead)?be="head":De(-z*1.2,3,-.4):I.y>.36?be=Math.abs(He)>.085?He<0?"armL":"armR":null:be=He<0?"legL":"legR",be&&d.lost.includes(be)&&(be=null),!be&&I.y<.45&&!d.lost.includes("tail")&&Math.random()<.5&&(be="tail"),Ze(I,.1),ct(S,30,Qt.set(-z*.6,.9,.5),1.25),be?(it(be),a("sever",1,Me(.95,1.08)),ct(S,26,Qt.set(-z*.4,1.2,.4),1.5)):a("stab",1,.8),d.ooze=Math.min(9,d.ooze+4),st(be==="head"?999:be?30:26,be?"cut-"+be:"axe",S),Z&&!ee()?Be(-z*.6,.6,-.3,-z*1.4,1,-1):Z||(d.vB.y+=1.1,d.vA.y+=.6,d.rest=0)}}let Ut=.2,Xn=.25,_r=.64,lh=(S,I,z)=>{let Z=Math.max(o(S.z)-z,.4);S.x>Z&&(S.x=Z,I.x>1.4&&ua(I.x),I.x>0&&(I.x*=-.45)),S.x<-Z&&(S.x=-Z,I.x<-1.4&&ua(-I.x),I.x<0&&(I.x*=-.45)),S.z>ah&&(S.z=ah,I.z=Math.min(0,I.z)),S.z<gl&&(S.z=gl,(I.z<-.5||Math.hypot(I.x,I.y)>2)&&l.bush(S,Math.min(1.4,I.length()*.3)),I.z=Math.abs(I.z)*.35,I.x*=.8)},ua=S=>{if(S>3.4&&d.cd<=0){d.cd=.28;let I=Math.min(26,(S-2.6)*5.4);a("thud",Math.min(1,S/6),Me(.9,1.1)),ct(d.B,Math.round(I*.6),null,.9),I>9&&Ze({x:Me(-.1,.1),y:Me(.3,1)},Me(.03,.05)),st(I,"slam",d.B),l.shake(.01+S*.0025)}else S>1.6&&d.cd<=0&&(d.cd=.2,a("thud",.35,Me(1,1.2)))},ch=(S,I,z,Z)=>{if(S.y>=z)return;S.y=z;let xe=-I.y;xe>0&&(I.y=xe>.9?xe*.32:0);let be=Math.exp(-Z*(xe>.9?14:7));I.x*=be,I.z*=be,d.vt*=be,xe>1.4&&ua(xe),xe>3.2&&De(I.x*.7+Me(-.6,.6),Me(1.6,2.6),I.z*.6+Me(-.3,.6))};function Zf(S){if(d.cd-=S,d.mode==="held"||d.mode==="fly"){let z=d.mode==="held";$.copy(d.A),oe.copy(d.B),d.vA.y-=8.5*S,z?(W.copy(w).sub(d.B).multiplyScalar(22),W.clampLength(0,14),d.vB.copy(W),d.vA.multiplyScalar(Math.exp(-S*1.6))):d.vB.y-=8.5*S;let Z=d.vB.y;d.A.addScaledVector(d.vA,S),d.B.addScaledVector(d.vB,S),W.copy(d.B).sub(d.A);let xe=W.length()||1,be=(xe-_r)/xe;z?d.A.addScaledVector(W,be):(d.A.addScaledVector(W,be*.5),d.B.addScaledVector(W,-be*.5)),S>0&&(d.vA.copy(d.A).sub($).divideScalar(S),d.vB.copy(d.B).sub(oe).divideScalar(S)),ch(d.A,d.vA,Ut,S),z?d.B.y<.36&&Z<-3.4&&ua(-Z*.95):ch(d.B,d.vB,Xn,S),z||(lh(d.A,d.vA,.2),lh(d.B,d.vB,.2)),d.tw+=d.vt*S}let I=ce;if(!I.on&&!I.gone){let z=I.m.position,Z=ht.o===I;Z?jn(I,z,S):I.v.y-=8.5*S,z.addScaledVector(I.v,S);let xe=Math.max(o(z.z)-.12,.4);Math.abs(z.x)>xe&&(z.x=Math.sign(z.x)*xe,I.v.x*=-.45),ui(z,I.v);let be=I.w.length();be>.01&&I.m.quaternion.premultiply(de.setFromAxisAngle(W.copy(I.w).divideScalar(be),be*S)),W.set(0,1,0).applyQuaternion(I.m.quaternion);let He=1-Math.abs(W.y),xt=I.hh+He*.1;if(z.y<xt){z.y=xt;let Rt=-I.v.y;Rt>0&&(I.v.y=Rt>.6?Rt*.42:0);let Ht=Math.exp(-S*(Rt>.6?8:3.5));I.v.x*=Ht,I.v.z*=Ht,I.w.multiplyScalar(Math.exp(-S*5)),de.setFromUnitVectors(W,$.set(0,W.y<0?-1:1,0)).multiply(I.m.quaternion),I.m.quaternion.slerp(de,1-Math.exp(-S*6))}I.still=!Z&&I.v.length()<.25&&z.y<xt+.02?I.still+S:0}for(let z of Ue){if(z.t+=S,z.sleep)continue;let Z=z.g,xe=ht.o===z;j.copy(z.mid).applyQuaternion(Z.quaternion),$.copy(Z.position).add(j),xe?(z.t=0,jn(z,$,S)):z.v.y-=8.5*S,$.addScaledVector(z.v,S);let be=z.w.length();be>.01&&Z.quaternion.premultiply(de.setFromAxisAngle(W.copy(z.w).divideScalar(be),be*S));let He=o($.z)-.1;if(Math.abs($.x)>He&&($.x=Math.sign($.x)*He,z.v.x*=-.4),ui($,z.v),$.y<z.rad){$.y=z.rad;let xt=-z.v.y;z.v.y=xt>.7?xt*.3:0,xt>1&&Fe($.x,$.z,Me(.12,.24));let Rt=Math.exp(-S*9);z.v.x*=Rt,z.v.z*=Rt,z.w.multiplyScalar(Math.exp(-S*7)),z.n!=="head"&&(W.copy(j).normalize(),Math.abs(W.y)>.05&&(oe.copy(W),oe.y=0,oe.normalize(),de.setFromUnitVectors(W,oe).multiply(Z.quaternion),Z.quaternion.slerp(de,1-Math.exp(-S*9)))),z.t>2.5&&z.v.length()<.06&&(z.sleep=!0)}j.copy(z.mid).applyQuaternion(Z.quaternion),Z.position.copy($).sub(j)}for(let z=0;z<Vt;z++){let Z=wt[z];if(Z.on&&(Z.v.y-=8.5*S,Z.p.addScaledVector(Z.v,S),Z.p.z<-1.35&&(Z.p.y=-9),Z.p.y<.01)){if(Z.on=!1,Z.p.y>-5&&Math.random()<.75){let xe=Math.hypot(Z.v.x,Z.v.z);Fe(Z.p.x,Z.p.z,Z.s*Me(3.2,7),1+xe*.4,Math.atan2(Z.v.z,Z.v.x)+1.57)}Z.p.y=-9}}}function $f(S){if(d.t+=S,ee()&&d.mode!=="held"&&d.mode!=="fly"){let Z=d.mode==="up";Be(0,.1,0,Me(-.4,.4),.2,-.4),Z&&d.vA.set(0,0,0)}let I=!ce.on&&!ce.gone&&!(ce.burn>0)&&!d.lost.includes("head")&&!(d.lost.includes("armL")&&d.lost.includes("armR"));d.fear+=((d.dead?0:.22+.5*(1-d.hp/100))-d.fear)*Math.min(1,S*.55),d.ooze>0&&(d.ooze-=S,d.dead||(d.hp-=S*.9,d.hp<=0&&(d.hp=1,st(5,"bleed",d.hd))),Math.random()<S*7&&ct(B()?j.copy(d.A).lerp(d.B,.5):j.set(d.x+Me(-.08,.08),.45,d.z+.12),1,null,.25)),d.spurt=d.spurt.filter(Z=>(Z.t-=S)>0);for(let Z of d.spurt)Math.random()<S*46&&(Z.o.getWorldPosition(j),W.set(0,1,0).applyQuaternion(Z.o.getWorldQuaternion(de)),ct(j,1,W,(.5+.7*Math.abs(Math.sin(X*8)))*Math.min(1,Z.t)));if(d.pool>0&&d.mode==="fly"&&d.rest>.2&&(d.pool-=S*.35,Math.random()<S*7&&Fe(d.A.x+(d.B.x-d.A.x)*Me(.2,1)+Me(-.1,.1),d.A.z+(d.B.z-d.A.z)*Me(.2,1)+Me(-.08,.1),Me(.25,.55)*(1.3-d.pool))),d.burn>0){d.burn-=S,d.dead||(d.burn=Math.max(d.burn,3.5)),d.burnt+=S,d.char=Math.min(.92,d.char+S*.115),kn.uChar.value=d.char;for(let Z=0;Z<4;Z++)Math.random()<S*36&&(B()?j.copy(d.A).lerp(d.B,Me(-.2,1.25)):j.set(d.x,Me(.15,1.02),d.z),j.x+=Me(-.12,.12),j.z+=Me(-.02,.14),he(j,Me(.22,.42)*Math.min(1,d.burn),1.1));!d.dead&&d.burnt>.5&&(d.burnt=0,st(5.2,"burn",d.hd)),d.burn<=0&&ci()}if(d.mode==="fly")d.rest=d.vA.length()+d.vB.length()<.5&&d.A.y<.3?d.rest+S:0,!ee()&&(d.rest>.75||d.t>7)&&(d.mode="up",d.t=0,d.B0.copy(d.B).sub(d.A).normalize(),d.tw=xr(d.tw));else if(d.mode==="up"){let Z=ws(.1,.85,d.t);W.copy(d.B0).lerp($.set(0,1,0),Z),W.y<.02&&Z<.5&&(W.y=.02),W.normalize(),d.B.copy(d.A).addScaledVector(W,_r),d.A.y+=(Ut-d.A.y)*Math.min(1,S*8),d.t>.95&&(d.mode="stand",d.x=d.A.x,d.z=d.A.z,d.f=xr(d.tw),d.think=X+Me(1.2,2.2),d.walk=0)}else if(d.mode==="stand"&&d.burn>0)d.mode="run",d.t=0,d.tt=0;else if(d.mode==="stand"&&X>d.think){let Z=Math.hypot(d.ox-d.x,d.oz-d.z)>.06;(I&&ce.still>.3||Z)&&(d.mode="walk",d.t=0)}if(d.mode==="run")if(d.burn<=0||d.hp<26)d.mode="stand",Be(Math.sin(d.f)*1.2,.6,Math.cos(d.f)*.5,Math.sin(d.f)*2,1,Math.cos(d.f));else{if((d.tt-=S)<=0){d.tt=Me(.35,.7);let xt=o(0)*.62;d.gx=Me(-xt,xt),d.gz=Me(-.75,.45)}let Z=d.gx-d.x,xe=d.gz-d.z,be=Math.hypot(Z,xe)||1;d.f+=qt(xr(Math.atan2(Z,xe)-d.f),-S*11,S*11);let He=Math.min(1,be*4)*2.1;d.x+=Math.sin(d.f)*He*S,d.z=qt(d.z+Math.cos(d.f)*He*S,-.9,.55),d.walk+=(1-d.walk)*Math.min(1,S*10),d.gait+=S*21}else if(d.mode==="walk"){let Z=ce,xe=I&&Z.still>.1,be=xe?Z.m.position.x:d.ox,He=xe?Z.m.position.z:d.oz,xt=be-d.x,Rt=He-d.z,Ht=Math.hypot(xt,Rt);if(Ht<(xe?.34:.03))xe?(d.mode="pick",d.t=0):(d.x=be,d.z=He,d.mode="stand",d.think=X+.4);else{xt/=Ht,Rt/=Ht;let Gi=xr(Math.atan2(xt,Rt)-d.f);d.f+=qt(Gi,-S*7,S*7);let Ti=Math.min(1,Ht*4+.25)*(.45+.5*d.hp/100)*Math.max(0,Math.cos(Gi));d.x+=xt*Ti*S,d.z+=Rt*Ti*S,d.walk+=(1-d.walk)*Math.min(1,S*8),d.gait+=S*(7+4*d.hp/100)}}else if(d.mode==="pick"){let Z=ce;d.t>.42&&I&&ht.o!==Z&&(Z.on=!0,Z.don=0,R[4].attach(Z.m),Z.p0.copy(Z.m.position),Z.q0.copy(Z.m.quaternion)),d.t>1&&(d.mode="stand",d.think=X+.25)}d.mode!=="walk"&&d.mode!=="run"&&(d.walk*=Math.exp(-S*9),d.mode==="stand"&&(d.f+=xr((X<d.back?d.ft:0)-d.f)*Math.min(1,S*6)));let z=ce;if(G.uChar.value=Math.max(d.char,F.uChar.value),z.show(),z.on&&z.don<1){z.don=Math.min(1,z.don+S/.5);let Z=ws(0,1,z.don);z.m.position.lerpVectors(z.p0,z.rest,Z),z.m.position.y+=Math.sin(Z*Math.PI)*.16,z.m.quaternion.copy(z.q0).slerp(de.identity(),Z)}}let bn=(S,I,z,Z)=>{ye.set(I,z,Z),R[S].quaternion.copy(A[S]).multiply(Se.setFromEuler(ye))};function Jf(S){let I=B(),z=d.dead;I?d.hd.copy(d.B):d.hd.set(d.x,.86,d.z+.1);let Z=0,xe=0;if(z)Z=.25,xe=.2;else if(I)Z=Math.sin(X*7+d.ph)*.5,xe=Math.sin(X*5.3+d.ph)*.25;else{let wn=d.look.x-d.hd.x,ls=d.look.y-d.hd.y,rn=d.look.z-d.hd.z;Z=qt(xr(Math.atan2(wn,rn)-d.f),-1.15,1.15),xe=qt(-Math.atan2(ls,Math.hypot(wn,rn)+.35),-.42,.4)}d.vy+=((Z*.86-d.yaw)*46-d.vy*9.5)*S,d.vp+=((xe*.8-d.pit)*46-d.vp*9.5)*S,d.yaw+=d.vy*S,d.pit+=d.vp*S;let be=1-Math.exp(-S*22);d.ey+=(qt((Z-d.yaw)*.9,-.42,.42)-d.ey)*be,d.ep+=(qt((xe-d.pit)*.9,-.3,.3)-d.ep)*be,x.uEye.value.set(d.ey,d.ep),(d.blink-=S)<0&&(d.blink=Math.random()<.2?.2:Me(1.4,4),d.bt=0);let He=0;d.bt>=0&&(d.bt+=S,He=Math.sin(qt(d.bt/.17,0,1)*Math.PI),d.bt>.17&&(d.bt=-1)),d.hit+=S,z&&(d.gone+=S);let xt=d.hit,Rt=!z&&xt<1.4?Math.exp(-xt*4.2):0;xt<.4&&(He=Math.max(He,1-ws(.2,.4,xt))),d.mode==="up"&&(He=1-ws(.2,.5,d.t)),z?He=ws(.1,1.1,d.gone):d.hp<30&&(He=Math.max(He,.22)),x.uLid.value=He,x.uShut.value=qt((He-.62)*3,0,1),x.uMad.value=-.55*d.fear*(z?0:1);let Ht=z?0:Math.sin(X*(2.2+d.fear*2.4)+d.ph),Gi=z?0:Math.sin(X*.7+d.ph*2),Ti=Rt*Math.cos(xt*19),ln=Math.sin(d.gait)*d.walk,di=Math.abs(Math.cos(d.gait))*d.walk,pi=z?0:d.fear,as=z?0:Math.sin(X*47)*.012*pi,Hi=ln*.75,cn=-ln*.75,Rs=Math.max(0,-ln)*.7,da=Math.max(0,ln)*.7,Cs=0,os=0,yr=0,Ml=ln*.07;if(I){W.copy(d.B).sub(d.A).normalize(),p.quaternion.setFromUnitVectors($.set(0,1,0),W).multiply(de.setFromAxisAngle($.set(0,1,0),d.tw)),p.position.copy(d.A).addScaledVector(W,-Ut),p.scale.setScalar(1);let wn=qt((d.vA.length()+d.vB.length())*.25,0,1),ls=z?0:.24+.3*Math.max(0,Math.sin(X*1.7))+(d.burn>0?.8:0),rn=z?wn*.45:d.mode==="held"?1:d.mode==="up"?.25:Math.max(wn,ee()?ls:0),An=(z?d.limp+=S*wn*9:X*(d.mode==="held"?13:ee()&&wn<.2?7:17))+d.ph;Hi=Math.sin(An)*.8*rn-.15,cn=-Math.sin(An)*.8*rn-.15,Rs=(.35+.35*Math.cos(An))*rn,da=(.35-.35*Math.cos(An))*rn,os=-(.5+.5*Math.sin(An*.9+1))*rn-(z?0:.5*pi),yr=.9*rn+.25,Cs=d.mode==="up"?Math.sin(qt(d.t/.95,0,1)*Math.PI)*.55:z?0:ee()&&d.mode==="fly"?.35:0,d.mode==="up"&&(Hi=cn=-Math.sin(qt(d.t/.95,0,1)*Math.PI)*.9,Rs=da=-Hi*1.3)}else{let wn=xt<.42?Math.sin(xt/.42*Math.PI)*.1:0,ls=1-Rt*.14*Math.cos(xt*22),rn=d.mode==="pick"?Math.sin(qt(d.t,0,1)*Math.PI)**.7:0,An=d.mode==="stand"?pi:0;Cs=rn*1.05+An*.3,os=-rn*1.1-An*1.15,yr=-An*.12,Hi-=rn*.25+An*.18,cn-=rn*.25+An*.18,Rs+=rn*.45+An*.34,da+=rn*.45+An*.34,d.mode==="run"&&(os=-2.3+Math.sin(X*23)*.5,yr=.5),p.position.set(d.x+d.hx*Rt*.1+as,wn+di*.025-rn*.05-An*.028,d.z-Rt*.1),p.scale.set((2-ls)**.5,ls,(2-ls)**.5),p.rotation.set(0,d.f,Ml)}bn(0,0,0,Gi*.018),bn(1,-Ti*.2+Ht*.01+Cs*.3,0,-Gi*.012+as),bn(2,Ht*.02-Ti*.16+Cs*.4,d.yaw*.06,-Ml*.6),bn(3,d.pit*.3-Ht*.008+Cs*.1,d.yaw*.32,0),bn(4,d.pit*.7-Ti*.35-Ht*.008-Cs*.35,d.yaw*.66,Gi*.03-d.vy*.018-Ml*.6+as*2);let pa=1+Ht*.016;R[2].scale.set(pa,1,pa),R[3].scale.set(1/pa,1,1/pa),R[5].scale.copy(R[3].scale),R[7].scale.copy(R[3].scale);let Ps=Rt*.9,ph=ln*.4;bn(5,-Ht*.03-Ps*.5+os-ph,0,-Ps*.7-yr),bn(7,-Ht*.03-Ps*.5+os+ph,0,Ps*.7+yr),bn(6,-Ps*.6+os*.55,0,0),bn(8,-Ps*.6+os*.55,0,0),bn(9,Hi,0,0),bn(12,cn,0,0),bn(10,Rs,0,0),bn(13,da,0,0);for(let wn=15;wn<22;wn++)bn(wn,Rt*.12-(z?0:pi*.05),z?.05:Math.sin(X*(1.5+pi*4+(I?4:0))+d.ph-(wn-15)*.55)*(.08+pi*.05)*(I?1.6:1),0)}let fa="hand",fi=null,_l=0,yl=new O,hh=new O,uh=()=>B()?hh.copy(d.A).lerp(d.B,.5):hh.set(d.x,.5,d.z),fh=[];function Kf(S,I){As.forEach((z,Z)=>{let xe=(Z-2)*S;fh[Z]=xe,ve[z.id]&&ve[z.id].home.set(xe,ve[z.id].s.y,I)}),hi.set(Math.min(o(.5)-.3,.95),1.1,.4)}function Qf(S){Mt.t+=S,fi&&fi.copy(Rn?_t(Rn,$):uh()).add(yl);for(let z of Object.values(ve)){let Z=z.o;if(z.id!==fa){let be=1-Math.exp(-S*13);Z.position.lerp(z.home,be),Z.quaternion.slerp(z.hq,be);continue}if(Mt.t<.62&&Mt.id===z.id&&z.id!=="Torch0"){let be=Mt.t,He=ws(0,.1,be),xt=be<.1?0:qt((be-.1)/.075,0,1)**1.7,Rt=ws(.27,.6,be),Ht=Math.acos(qt(on.dot(Zt),-1,1))*xt;Qt.copy(on).applyAxisAngle(Lt,Ht),Pe(Qt,z.id==="Knife1"?j.set(0,1,0):j.crossVectors(Lt,Qt),$e),j.lerpVectors(Hn,Qn,xt),Rt>0&&(j.lerp(hi,Rt),dh(z,ke),$e.slerp(ke,Rt)),be<.1?(Z.position.lerp(j,Math.min(1,He+.25)),Z.quaternion.slerp($e,Math.min(1,He+.25))):(Z.position.copy(j),Z.quaternion.copy($e)),!Mt.done&&be>=.172&&(Mt.done=!0,It());continue}if(z.id==="Torch0"&&fi){let be=fi.x>=(Rn?0:B()?d.A.x:d.x)?1:-1;Qt.set(-.5*be,.42,-.66).normalize(),Pe(Qt,j.set(0,0,1),$e),j.copy(fi).addScaledVector(Qt,-z.s.len);let He=1-Math.exp(-S*20);Z.position.lerp(j,He),Z.quaternion.slerp($e,He);continue}let xe=1-Math.exp(-S*11);j.copy(hi),j.y+=Math.sin(X*1.9)*.018,Z.position.lerp(j,xe),dh(z,$e),Z.quaternion.slerp($e,xe)}let I=ve.Torch0;vn.copy(I.fire).applyQuaternion(I.o.quaternion).add(I.o.position),Math.random()<S*24&&he(vn,.17,.75),fi&&fa==="Torch0"?(W.copy(d.B).sub(d.A),(B()?Math.min(vn.distanceTo(d.A),vn.distanceTo(d.B),vn.distanceTo(j.copy(d.A).lerp(d.B,.5))):Math.hypot(vn.x-d.x,vn.z-d.z))<(Rn?.22:.42)&&(_l+=S,_l>.28&&d.burn<=0?(d.burn=Me(5.5,6.5),d.burnt=.4,l.ignite()):d.burn>0&&(d.burn=Math.max(d.burn,2.5)))):_l=0}let dh=(S,I)=>Pe(S.id==="Torch0"?j.set(-.1,1,-.06):S.id==="Knife1"?j.set(-.5,.7,-.5):j.set(-.28,.95,-.12),W.set(-1,-.2,-.35),I);function jf(S,I){X=I,d.mode==="held"&&d.to&&(j.copy(d.to).sub(w),S>0&&D.lerp(W.copy(j).divideScalar(S),1-Math.exp(-S*16)),w.copy(d.to));for(let z=Math.ceil(S/.0125),Z=0;Z<z;Z++)Zf(S/z);$f(S),Jf(S),Qf(S),ss(S),Ts(S),se(S);for(let z=0;z<Vt;z++){let Z=wt[z];Yt.iA.array.set([Z.p.x,Z.p.y,Z.p.z,Z.on?Z.s:0],z*4),Yt.iB.array.set([Z.v.x,Z.v.y,Z.v.z],z*3)}Yt.iA.needsUpdate=Yt.iB.needsUpdate=!0;for(let z=0;z<Ve;z++){let Z=q[z];Z.t+=S,Z.p.addScaledVector(Z.v,S);let xe=Z.t/Z.l;C.iA.array.set([Z.p.x,Z.p.y,Z.p.z,xe<1?Z.s*(.7+.5*xe):0],z*4),C.iB.array.set([Math.min(1,xe),Z.k],z*2)}C.iA.needsUpdate=C.iB.needsUpdate=!0}return wi(),{r:d,step:jf,fresh:wi,save:M,grab:Le,hold:vt,drop:Gt,bit:ut,lift:Ai,carry:jt,letgo:Es,get dragging(){return ht.o},swing:Pn,lay:Kf,loose:B,spots:fh,tools:ve,fireAt:vn,puff:he,hatOff:De,ready:()=>f.ready(),get held(){return fa},set held(S){fa=S,Mt.t=9},press(S,I=null){if(Rn=I,!S){fi=null;return}fi=fi||new O,fi.copy(S),I?yl.set(0,.02,.03):yl.copy(S).sub(uh())},warm:Sn,blaze:rs,bitAt:_t,sever:it,hurt:st,stain:Fe,bleed:ct,glance(S,I){d.mode==="stand"&&(d.back=X+I,d.ft=S*2.5)},pieces:()=>Ue,topple:Be,hover:hi}}var Of={zh:{tools:["\u5927\u68D2","\u5200","\u7A7A\u624B","\u65A7","\u706B\u628A"],say:{start:["\u5618\uFF0C\u5C0F\u70B9\u58F0\u3002","\u522B\u51FA\u58F0\uFF0C\u5B83\u4EEC\u5728\u542C\u3002"],hurt:["\u522B\u8BA9\u6211\u53EB\uFF0C\u5B83\u4EEC\u542C\u5F97\u89C1\uFF01","\u522B\u3001\u522B\u6253\u4E86\u2026\u2026","\u6211\u4E00\u53EB\u5B83\u4EEC\u5C31\u9192\u4E86\uFF01","\u4F60\u542C\uFF0C\u6811\u4E0A\u2026\u2026"],deep:["\u4F60\u770B\u89C1\u90A3\u4E9B\u773C\u775B\u4E86\u5417\uFF1F","\u5B83\u4EEC\u9192\u4E86\u2026\u2026","\u6811\u4E0A\u6709\u4E1C\u897F\uFF01","\u5B83\u4EEC\u6570\u7740\u5462\u2026\u2026"],match:["\u628A\u706B\u706D\u4E86\uFF01\u5B83\u4EEC\u770B\u89C1\u4F60\u4E86\uFF01","\u522B\u5F80\u91CC\u770B\uFF01","\u522B\u70B9\u706B\uFF0C\u6C42\u4F60\u4E86\uFF01"],cut:["\u6211\u7684\u2026\u2026\u6211\u7684\u2026\u2026","\u8FD8\u7ED9\u6211\uFF01"],burn:["\u6C34\uFF01\u6C34\uFF01","\u70EB\uFF01\u70EB\u554A\uFF01"],nut:["\u5B83\u4EEC\u6254\u4E1C\u897F\u4E86\uFF01","\u4E0D\u662F\u6211\u8981\u53EB\u7684\uFF01","\u662F\u5916\u5934\u90A3\u4E2A\u903C\u6211\u7684\uFF01"],hat:["\u6211\u7684\u5E3D\u5B50\uFF01","\u90A3\u662F\u6211\u7684\u5E3D\u5B50\uFF01"],low:["\u5FEB\u4E86\uFF0C\u5B83\u4EEC\u5FEB\u6765\u4E86\u2026\u2026","\u8BA9\u5B83\u4EEC\u6765\u5427\u2026\u2026"],hold:["\u653E\u6211\u4E0B\u6765\uFF01","\u522B\u5F80\u6797\u5B50\u90A3\u8FB9\u6254\uFF01"]},hit:"\u6253\u5B83\u4E00\u4E0B\u3002",bush:"\u6811\u4E1B\u91CC\u6709\u52A8\u9759\u3002\u624B\u6307\u6309\u4E0A\u53BB\u770B\u770B\u3002",tree:"\u6811\u540E\u5934\u6709\u4E1C\u897F\u3002\u624B\u6307\u51D1\u8FC7\u53BB\u770B\u770B\u3002",match:"\u706B\u67F4\u70E7\u5B8C\u4E86\uFF0C\u62AC\u624B\u518D\u5212\u4E00\u6839\u3002",on:"\u6709\u58F0",off:"\u6CA1\u58F0",sum:"\u5168\u4E16\u754C\u7684\u8001\u9F20\u4E00\u5171\u53D7\u4E86 # \u7684\u7F6A",part:"\u518D\u53D7 #\uFF0C\u6811\u4E1B\u5C31\u4F1A\u8BA9\u5F00\u3002",soon:"\u591F\u4E86\uFF0C\u6811\u4E1B\u5C31\u8981\u8BA9\u5F00\u4E86\u3002",thick:"\u518D\u542C\u51E0\u5929\uFF0C\u624D\u77E5\u9053\u8FD9\u4E1B\u6811\u6709\u591A\u539A\u3002",near:"\u6811\u4E1B\u8BA9\u5F00\u4E86\u3002",closer:"\u518D\u53D7 #\uFF0C\u5B83\u4EEC\u5C31\u518D\u8D70\u8FD1\u4E00\u70B9\u3002",wait:"\u6811\u4E1B\u8BA9\u5F00\u4E86\uFF0C\u5B83\u4EEC\u8FD8\u5728\u542C\u3002",all:"\u6574\u7247\u6797\u5B50\u90FD\u542C\u89C1\u4E86\u3002"},en:{tools:["Club","Knife","Hands","Axe","Torch"],say:{start:["Shh. Keep it down.","Quiet. They're listening."],hurt:["Don't make me scream, they'll hear!","S-stop hitting me\u2026","Every scream wakes them up!","Listen. Up in the trees\u2026"],deep:["Did you see those eyes?","They're awake\u2026","There's something in the trees!","They're keeping count\u2026"],match:["Put it out! They can see you!","Don't look in there!","No fire, I'm begging you!"],cut:["My\u2026 my\u2026","Give it back!"],burn:["Water! Water!","Hot! It's hot!"],nut:["They're throwing things!","I didn't mean to scream!","Blame the one out there!"],hat:["My hat!","That's my hat!"],low:["Soon. They'll be here soon\u2026","Let them come\u2026"],hold:["Put me down!","Don't throw me at the woods!"]},hit:"Give it a smack.",bush:"Something moved in the leaves. Press and hold there.",tree:"There's something behind that tree. Reach over and look.",match:"The match burned out. Let go and strike another.",on:"Sound on",off:"Sound off",sum:"The rats of the world have suffered # so far",part:"# more and the thicket will part.",soon:"That's enough. The thicket is about to part.",thick:"A few more days of listening will tell how deep this thicket goes.",near:"The thicket has parted.",closer:"# more and they come a little closer.",wait:"The thicket has parted, and they're still listening.",all:"The whole forest has heard."}};var Bf=i=>new Date(Date.parse(i)+864e5).toISOString().slice(0,10);function zf(i,e,t){let{total:n,asof:s,most:r=0,left:a=0}=i,o=new Map(e.map(c=>[c.day,c])),l=[];for(let c=Bf(s);c<=t&&l.length<400;c=Bf(c)){let f=o.get(c)||{day:c,points:0,players:0,minutes:0},u=a+f.points,h=r>0?Math.min(r,u):u;n+=h,a=u-h,s=c,l.push({...f,most:r,moved:h,left:a})}return{total:n,left:a,asof:s,steps:l}}var kf=i=>/^\d{4}-\d\d-\d\d$/.test(i?.today)&&Array.isArray(i.days)&&i.days.every(e=>/^\d{4}-\d\d-\d\d$/.test(e?.day)&&[e.points,e.players,e.minutes].every(t=>Number.isSafeInteger(t)&&t>=0&&t<1e10));function Vf(i,e){let t=i.tiers,n=t.findIndex(r=>!r.open);if(n<0)return{at:t.length,part:0,far:0};if(!(t[n].at>0))return{at:n,part:null,far:null};let s=n?t[n-1].at:0;return{at:n,part:Math.max(0,Math.min(1,(e-s)/(t[n].at-s))),far:Math.max(0,t[n].at-e)}}var sn=i=>document.querySelector(i),li=(i,e,t)=>i<e?e:i>t?t:i,bt=(i,e)=>i+Math.random()*(e-i),Gf=i=>i[Math.random()*i.length|0],Hf=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)),is=(i,e="webp")=>new Promise((t,n)=>{let s=new Image;s.onload=()=>t(s),s.onerror=n,s.src=`data:image/${e};base64,`+i}),vl=()=>{let i=new Date;return`${i.getFullYear()}-${i.getMonth()+1}-${i.getDate()}`},Wf="ratfolk-woods",Xf={get(){try{return JSON.parse(localStorage.getItem(Wf))}catch{return null}},set(i){try{localStorage.setItem(Wf,JSON.stringify(i))}catch{}}},xl=document.documentElement.lang==="en",gn=Of[xl?"en":"zh"],ex=gn.say,tx=document.body.dataset.live==="1",qf=i=>new URL(i+new URL(import.meta.url).search,import.meta.url),oh=async i=>{let e=await fetch(i);if(!e.ok)throw Error(e.status+" "+i);return e.json()};async function Yf(){let i=await oh(qf("./data.json")),e=matchMedia("(pointer:coarse)").matches,t=matchMedia("(prefers-reduced-motion:reduce)").matches,n=sn("#cv"),s=new hl({canvas:n,antialias:!0,powerPreference:"high-performance"});s.outputColorSpace=fn,s.toneMapping=Kn,s.shadowMap.enabled=!0,s.shadowMap.type=vs,s.setClearColor(0,1);let[r,a,o,l,c,f,u]=await Promise.all([is(i.near),is(i.mid),is(i.far),is(xl?i.titleEn:i.title),is(i.blank),is(i.tail),is(i.head)]),h=new Ir,v=new dn(38,1,.1,90),x=xf(),y=yf(h,{trees:_f([r,a,o]),noise:x,title:mr(l),city:mr(c),tail:mr(f),head:mr(u),phone:e}),m=y.U,g=y.back.uniforms,T=new sr(9215156,1839884,.36);h.add(T);let R=new ms(16757865,2.2);R.castShadow=!0,R.shadow.mapSize.set(1024,1024),Object.assign(R.shadow.camera,{left:-2.4,right:2.4,top:2.2,bottom:-1.6,near:.5,far:12}),R.shadow.radius=4,R.shadow.bias=-8e-4,R.shadow.normalBias=.014,h.add(R,R.target);let E=new ms(10467036,1.15);E.position.set(-2.2,4.2,-3.4),h.add(E);let P=new es(16751173,1.5,4.5,1.6),A=new es(16754002,0,3.2,1.6),p=new es(16742954,0,6,1.4),b=new es(15257512,0,5,1.4);h.add(P,A,p,b);{let w=document.createElement("canvas");w.width=w.height=1024;let D=w.getContext("2d");D.fillStyle="#4a3a29",D.fillRect(0,0,1024,1024);let W=5,$=()=>(W=W*16807%2147483647)/2147483647;for(let Se=0;Se<5200;Se++){let ye=$();D.fillStyle=ye<.5?`rgba(22,15,9,${.1+$()*.22})`:`rgba(128,104,74,${.05+$()*.13})`,D.beginPath(),D.ellipse($()*1024,$()*1024,1+$()*9,1+$()*5,$()*3,0,7),D.fill()}for(let Se=0;Se<130;Se++){let ye=$()*1024,De=$()*1024,Be=2+$()*4;D.fillStyle="rgba(12,8,5,.6)",D.beginPath(),D.ellipse(ye+1.5,De+2,Be*1.2,Be*.9,0,0,7),D.fill(),D.fillStyle=`rgb(${98+$()*40|0},${84+$()*34|0},${66+$()*28|0})`,D.beginPath(),D.ellipse(ye,De,Be,Be*.75,$()*3,0,7),D.fill()}for(let Se=0;Se<190;Se++){let ye=$()*1024,De=$()*1024,Be=$()*6.3,Ye=8+$()*16;D.strokeStyle=$()<.5?"rgba(96,66,30,.75)":"rgba(70,58,32,.7)",D.lineWidth=1.5+$()*2,D.beginPath(),D.moveTo(ye,De),D.quadraticCurveTo(ye+Math.cos(Be)*Ye*.5+3,De+Math.sin(Be)*Ye*.5-3,ye+Math.cos(Be)*Ye,De+Math.sin(Be)*Ye),D.stroke()}let oe=D.createRadialGradient(512,540,90,512,540,500);oe.addColorStop(0,"rgba(0,0,0,0)"),oe.addColorStop(.42,"rgba(0,0,0,.18)"),oe.addColorStop(.78,"rgba(0,0,0,.72)"),oe.addColorStop(1,"#000"),D.fillStyle=oe,D.fillRect(0,0,1024,1024);let j=new Br(w);j.colorSpace=fn,j.anisotropy=8;let de=new yt(new _n(8.4,8.4),new Gr({map:j}));de.rotation.x=-Math.PI/2,de.position.set(0,0,.35),de.receiveShadow=!0,de.renderOrder=-1,h.add(de),Yf.ground=de}let N=null,L={},k=!1,Y=null,F=null,G=()=>{if(N){N.state==="suspended"&&N.resume();return}let w=window.AudioContext||window.webkitAudioContext;if(w){N=new w,F=N.createGain(),F.gain.value=k?0:1,F.connect(N.destination);for(let[D,W]of Object.entries(i.snd))L[D]=[],W.forEach(($,oe)=>N.decodeAudioData(Hf($).buffer,j=>{L[D][oe]=j,D==="wind"&&J(j,.22)},()=>{}))}},J=(w,D)=>{let W=N.createBufferSource(),$=N.createGain();return W.buffer=w,W.loop=!0,W.loopStart=.05,W.loopEnd=w.duration-.05,$.gain.value=D,W.connect($).connect(F),W.start(),{s:W,g:$}},Q=(w,D=1,W=1,$=0)=>{let oe=(L[w]||[]).filter(Boolean);if(!N||!oe.length)return;let j=N.createBufferSource(),de=N.createGain();if(j.buffer=Gf(oe),j.playbackRate.value=W,de.gain.value=D,$){let Se=N.createBiquadFilter();Se.type="lowpass",Se.frequency.value=900-$*500,j.connect(Se).connect(de)}else j.connect(de);de.connect(F),j.start()},V=0,te=.5,K=.65,ne=0,ce=-9,d=0,Ge=!0,ie=m.uW.value,Ae=["x","y","z","w"],Ie=Array.from({length:Kt},()=>({arr:0})),Ue=(w,D,W,$=0,oe=!0)=>{if(oe&&V-ce<.36){let de=(ne+Kt-1)%Kt,Se=ie[de];Se.y=Math.max(Se.y,w),Se.z=Math.max(Se.z,Math.min(D,K)),Se.w=Math.max(Se.w,W);return}oe&&(ce=V);let j=ne++%Kt;ie[j].set(0,w,Math.min(D,K),W),m.uWx.value[Ae[j]]=$,Ie[j]={mine:oe,arr:oe&&D>=K-.02?1:0,s:w}},Te=(w,D=0)=>{Ue(li(.34+w/24,.34,1.2),li(.24+w/20*.76,.26,1),li(D+w/60,0,.9),fe.r.hd.x*.6),b.intensity=li(.7+w*.05,.7,1.9)},We=w=>(v.position.z-w)*Math.tan(v.fov*Math.PI/360)*v.aspect,fe=null,ze=-9,nt=null,it=(w,D=1)=>{if(V-ze<2.4||Math.random()>D||fe.r.dead)return;ze=V;let W=sn("#say");W.textContent=Gf(ex[w]),W.classList.add("on"),sn("#hint").classList.remove("on")},tt=vl(),St=()=>Xf.set({d:tt,...fe.save()});fe=Ff(h,{buf:Hf(i.rat).buffer,items:i.items,imats:i.imats,noise:x,U:m,snd:Q,half:We,on:{hurt(w,D){w>=9?Q("scream",li(.5+w/40,.5,1),bt(.94,1.12)):Q(D==="burn"?"scream":"hurt",.75,bt(.95,1.15)),Te(w,D==="burn"?.35:0),D.startsWith("cut")?it("cut",.8):D==="burn"?it("burn",.5):fe.r.hp<30?it("low",.5):it("hurt",Ge?1:.35),Ge&&(Ge=!1,Cn(te>=1?gn.tree:gn.bush,2600)),setTimeout(St,50)},die(w){Q("scream",1,.86),Q("scream",.8,.7),Ue(1.45,2,.75,fe.r.hd.x*.6),Ie[(ne+Kt-1)%Kt].die=1,b.intensity=2.6,sn("#say").classList.remove("on"),setTimeout(()=>mt(!0),3600),setTimeout(St,60)},corpse(w){Q(w==="club"||w==="slam"?"thud":"stab",.6,bt(.8,1))},contact(){},shake(w){d=Math.max(d,t?0:w)},bush(w,D){y.T.uKick.value.set(w.x,w.y,-1.7,Math.min(1.6,D)),Q("leaf",li(D*.6,.15,.7),bt(.8,1))},ignite(){Q("fire",1,1.2),N&&L.fire?.[0]&&!nt&&(nt=J(L.fire[0],.8))},lit(w){Q("fire",.8,1.35),N&&L.fire?.[0]&&!nt&&(nt=J(L.fire[0],.5)),fe.r.dead||(fe.r.fear=1,ze=Math.min(ze,V-3),it(w==="hat"?"hat":"cut"))},keep(){setTimeout(St,50)},out(){nt&&(nt.s.stop(),nt=null)}}});let mt=w=>{sn("#end").classList.toggle("on",w&&fe.r.dead)},pe={x:.5,y:1,tx:.5,mode:"idle",t:0,n:0,next:4,part:0,show:0,side:1,peek:0},gt=new an;{let w=new yt(new Ji(.05,12,10),new Un({color:9067046,roughness:.55})),D=new yt(new Ji(.054,12,6,0,7,0,1.35),new Un({color:4862492,roughness:1}));w.scale.set(.9,1.2,.9),D.position.y=.018,gt.add(w,D),w.castShadow=!0,gt.visible=!1,h.add(gt)}let je={on:!1,t:0,p:new O,v:new O,lie:0},Pt=-.58,Ot=new yt(new ps(.27,.4,7,96,40,!0),new Un({vertexColors:!0,roughness:1}));{let w=Ot.geometry,D=w.attributes.position,W=new O,$=new Float32Array(D.count*3);for(let oe=0;oe<D.count;oe++){W.fromBufferAttribute(D,oe);let j=Math.atan2(W.z,W.x),de=W.y+3.4,Se=j+.1*Math.sin(de*1.7)+.05*Math.sin(de*4.1),ye=Math.abs(Math.sin(Se*9+Math.sin(de*2.3)*.6))*.6+Math.abs(Math.sin(Se*17+1.3+Math.sin(de*3.7)*.8))*.4,De=.9+.15*ye+.45*Math.exp(-Math.max(0,de)*3.2)*(.7+.3*Math.sin(j*5));D.setXYZ(oe,W.x*De,W.y,W.z*De);let Be=.12+.88*ye*ye;$.set([.085*Be,.06*Be,.04*Be],oe*3)}w.setAttribute("color",new Ct($,3)),w.computeVertexNormals(),Ot.position.set(Pt,3.4,-3),Ot.visible=!1,h.add(Ot)}let Fe={on:!1,s:0,life:0,p:new O(0,1,-1.5),to:new O(0,1,-1.5),slow:new O(0,1,-1.5),ss:0},Vt=()=>{let w=Math.min(We(-2.6)-.25,2.6),D;do D=bt(-w,w);while(Math.abs(D-pe.x)<Math.min(.9,w*.8));pe.tx=D,pe.mode="run",pe.t=0,pe.show=0,Q("leaf",.55,bt(1.05,1.3))},H=()=>{pe.n=0,pe.mode="gone",pe.t=0,pe.next=6,je.on=!0,je.t=0,je.p.set(pe.x,1.35,-1.7);let w=.62,D=fe.r.hd;je.v.set((D.x-je.p.x)/w,(D.y+.12-je.p.y)/w+8.5*w/2,(D.z-je.p.z)/w),gt.visible=!0,Q("sq",.8,bt(.95,1.1)),y.T.uKick.value.set(pe.x,1.2,-1.8,1.2)};function Yt(w){pe.t+=w;let D=te>=1,W=y.T.uOpen.value,$=y.T.uRus.value;$.z*=Math.exp(-w*5);let oe=Fe.s>.45&&Math.abs(Fe.p.x-pe.x)<.34&&Math.abs(Fe.p.y-pe.y)<.55;if(D){let Se=W>.85&&pe.mode!=="hide"?1:0;Fe.s>.4&&Math.abs(Fe.p.x-(Pt+pe.side*.54)*.86)<.46&&Math.abs(Fe.p.y-1.75)<.75&&pe.mode!=="hide"&&(pe.mode="hide",pe.t=0,Q("leaf",.5,1.2)),pe.mode==="hide"&&pe.t>1.5&&(pe.side*=-1,pe.mode="idle",Q("sq",.35,1.1)),pe.peek+=(Se-pe.peek)*Math.min(1,w*(Se?2.4:9));let De=y.headM,Be=y.tailM,Ye=pe.side;De.visible=Be.visible=pe.peek>.02,De.position.set(Pt+Ye*(.02+.52*pe.peek),1.86+Math.sin(V*.8)*.012,-3.02),De.material.uniforms.uSx.value=-Ye,De.rotation.z=-Ye*.1*pe.peek,De.material.uniforms.uShow.value=1,De.material.uniforms.uSharp.value=1,Be.position.set(Pt-Ye*.18*pe.peek,1.05,-3.06),Be.rotation.z=Ye*.6*pe.peek,Be.material.uniforms.uSx.value=-Ye,Be.material.uniforms.uShow.value=1,Be.material.uniforms.uSharp.value=1,Be.material.uniforms.uBend.value=Math.sin(V*1.6)*.2;let Ze=y.near,st=Ze.m.uniforms;Ze.g.visible=pe.peek>.6;let[Le,_t]=Ze.g.children;Le.position.set(-Ye*.084,-.06,0),_t.position.set(Ye*.157,-.056,0),_t.scale.x=.5,Ze.g.rotation.z=De.rotation.z,Ze.g.position.copy(De.position),Ze.g.position.z+=.01,(Ze.blink-=w)<0&&(Ze.blink=bt(1.6,4.5),Ze.bt=0),Ze.bt>=0&&(Ze.bt+=w)>.18&&(Ze.bt=-1),st.uLid.value=Ze.bt>=0?Math.sin(Ze.bt/.18*Math.PI):0,st.uA.value=pr(.6,1,pe.peek),st.uHot.value=.35;return}{let Se=y.near.g,[ye,De]=Se.children;ye.position.set(-.122,0,0),De.position.set(.122,0,0),De.scale.x=1,Se.rotation.z=0}if(pe.mode==="idle")oe?(pe.mode="seen",pe.t=0,pe.n++,pe.part=pe.n>1?1:0,pe.n===1&&it("match",1),Q("sq",.4,bt(1,1.2))):pe.t>pe.next&&(pe.t=0,pe.next=bt(4,8),$.set(pe.x,pe.y,1,0),Q("leaf",.22,bt(1.1,1.4)));else if(pe.mode==="seen")pe.t>.62&&(pe.n>=3?H():Vt());else if(pe.mode==="run"){let Se=pe.tx-pe.x,ye=Math.sign(Se)*Math.min(Math.abs(Se),w*2.9);pe.x+=ye,pe.y=1.05+.2*Math.abs(Math.sin(pe.t*9)),$.set(pe.x,pe.y,1.1,0),Math.abs(Se)<.02&&(pe.mode="idle",pe.t=0,pe.next=bt(3,6),pe.y=bt(1.05,1.36))}else pe.mode==="gone"&&pe.t>pe.next&&(pe.mode="idle",pe.t=0,pe.x=bt(-.8,.8),pe.y=bt(1.05,1.36));pe.show+=((pe.mode==="seen"?1:0)-pe.show)*Math.min(1,w*(pe.mode==="seen"?22:16));let j=y.near,de=pe.show>.02;if(j.g.visible=y.headM.visible=de&&pe.part===1,y.tailM.visible=de,de){j.g.position.set(pe.x-.013,pe.y+.005-(1-pe.show)*.12,-2.5),j.m.uniforms.uA.value=pe.show,j.m.uniforms.uLid.value=pe.t<.08?1-pe.t/.08:0,j.m.uniforms.uHot.value=.35;let Se=y.tailM,ye=y.headM;Se.position.set(pe.x+(pe.part?.46:.04),pe.y-.62-(1-pe.show)*.2,-2.72),Se.material.uniforms.uShow.value=pe.show,Se.material.uniforms.uSharp.value=0,Se.rotation.z=0,Se.material.uniforms.uSx.value=1,Se.material.uniforms.uBend.value=.1+Math.sin(V*9)*.25,ye.position.set(pe.x+.02,pe.y+.06-(1-pe.show)*.12,-2.6),ye.material.uniforms.uShow.value=pe.show,ye.rotation.z=0,ye.material.uniforms.uSharp.value=0,ye.material.uniforms.uSx.value=1}}function Tt(w){if(je.on){if(je.t+=w,je.lie){(je.lie-=w)<=0&&(je.on=!1,je.lie=0,gt.visible=!1);return}je.v.y-=8.5*w,je.p.addScaledVector(je.v,w),gt.position.copy(je.p),gt.rotation.x+=w*13,gt.rotation.z+=w*7,!je.hit&&je.p.distanceTo(fe.r.hd)<.27&&(je.hit=1,Q("nut",1,bt(.95,1.1)),fe.hatOff(bt(-.8,.8),2.6,1.4),fe.r.dead||fe.hurt(4,"nut",fe.r.hd),it("nut",1),je.v.set(bt(-1,1),2.2,1.6)),je.p.y<.06&&(je.p.y=.06,je.v.y<0&&(je.v.y*=-.42),je.v.x*=.7,je.v.z*=.7,je.v.length()<.35&&(je.lie=5,je.hit=0))}}function wt(w){let D=te>=.9?9:te>=.5?5:2;y.deep.map((W,$)=>[W,$]).filter(([W])=>-W.g.position.z/46<K+.25).slice(0,D).forEach(([W])=>{W.on=V+bt(.05,.75),W.off=W.on+bt(1.2,2.3)*w,W.blink=bt(.35,1.1)})}function Re(w){for(let D of y.deep){let W=V>D.on&&V<D.off;if(D.a+=((W?1:0)-D.a)*Math.min(1,w*(W?9:14)),D.g.visible=D.a>.02,!D.g.visible)continue;(D.blink-=w)<0&&(D.blink=bt(.7,2),D.bt=0);let $=0;D.bt>=0&&(D.bt+=w,$=Math.sin(li(D.bt/.2,0,1)*Math.PI),D.bt>.2&&(D.bt=-1)),D.m.uniforms.uLid.value=Math.max($,1-pr(0,.5,D.a)),D.m.uniforms.uA.value=D.a*.92}}let ct=0,Ve=0,qe=Math.min(devicePixelRatio||1,e?1.75:2),C=new O,_=new O,q=new O,ge=()=>v.aspect>.8;function he(){let w=innerWidth,D=innerHeight;if(!w||!D)return;ct=w,Ve=D,v.aspect=w/D;let W=Math.tan(v.fov*Math.PI/360),$=Math.max(2.25/v.aspect,4.5)/2/W;s.setPixelRatio(qe),s.setSize(w,D,!1),v.near=.1,v.updateProjectionMatrix();let oe=$*2*W;C.set(0,1.22,$),_.set(0,oe*(ge()?.3:.292),0),v.position.copy(C),v.lookAt(_),v.updateMatrixWorld(),y.grow(Math.min(We(-2.4)+.25,6.5));let j=Math.min(We(1.35)*2/5.2,.46);fe.lay(j,1.35);let de=l.width/l.height,Se=(ge()?.375:.38)*(xl?.82:1),ye=Se*Ve*de/ct;g.uBox.value.set(.5-ye/2,(ge()?.585:.555)+(xl?.035:0),ye,Se),g.uPx.value.set(w,D),q.set(0,0,.98).project(v);let De=(.5-q.y*.5)*Ve;sn("#say").style.top=sn("#hint").style.top=De+"px",As.forEach((Be,Ye)=>{let Ze=re[Ye];q.set(fe.spots[Ye],0,1.35).project(v);let st=(q.x*.5+.5)*ct,Le=(.5-q.y*.5)*Ve;q.set(fe.spots[Ye]+j,0,1.35).project(v);let _t=(q.x*.5+.5)*ct-st;Ze.style.cssText=`left:${st-_t/2}px;width:${_t}px;top:${Le-12}px;height:44px`;let ut=fe.tools[Be.id];we[Ye]=null,ut&&(q.set(0,0,ut.s.top).applyQuaternion(ut.hq).add(ut.home),q.project(v),we[Ye]=[st,Le,(q.x*.5+.5)*ct,(.5-q.y*.5)*Ve])})}let we=[],Ee=(w,D,W)=>{let $=-1,oe=e?21:15;return W&&(q.copy(W.at).project(v),oe=Math.min(oe,Math.hypot((q.x*.5+.5)*ct-w,(.5-q.y*.5)*Ve-D))),we.forEach((j,de)=>{if(!j||As[de].id===fe.held)return;let Se=j[2]-j[0],ye=j[3]-j[1],De=li(((w-j[0])*Se+(D-j[1])*ye)/(Se*Se+ye*ye),0,1),Be=Math.hypot(w-j[0]-Se*De,D-j[1]-ye*De);Be<oe&&(oe=Be,$=de)}),$},re=As.map((w,D)=>{let W=document.createElement("button");return W.type="button",W.className="tool",W.innerHTML=`<span>${gn.tools[D]}</span>`,W.addEventListener("click",()=>{G(),ae(fe.held===w.id?"hand":w.id)}),sn("#tools").append(W),W}),ae=w=>{fe.held=w,re.forEach((D,W)=>D.setAttribute("aria-pressed",As[W].id===w)),Q("swing",.25,1.3)},_e=new $r,Oe=new Ke,U=new Jn,se=new Dn,ue=new O,ve=new O,le=null,Ce=w=>{Oe.set(w.clientX/ct*2-1,1-w.clientY/Ve*2),_e.setFromCamera(Oe,v)},Xe=()=>{let w=fe.r,D=fe.loose(),W=D?0:w.x,$=D?0:w.z,oe=e?1.16:1,j=null,de=9e9;for(let[Se,ye,De]of D?[[w.A,0,.22],[null,.5,.21],[w.B,1,.27]]:[[[W,.22,$],0,.19],[[W,.5,$],0,.23],[[W,.88,$],0,.27]]){D?Se?U.center.copy(Se):U.center.copy(w.A).lerp(w.B,.5):U.center.set(...Se),U.radius=De*oe;let Be=_e.ray.intersectSphere(U,ve);if(Be){let Ye=Be.distanceTo(v.position);Ye<de&&(de=Ye,j=Be.clone())}}return j},me=(w,D)=>(se.setComponents(0,0,1,-w),_e.ray.intersectPlane(se,D));n.addEventListener("pointerdown",w=>{if(w.button||le)return;G(),Ce(w);let D=fe.bit(_e.ray,e?1.3:1),W=Ee(w.clientX,w.clientY,D);if(W>=0){ae(As[W].id);return}let $=Xe(),oe=D&&(!$||fe.held==="hand"&&D.d<$.distanceTo(v.position))?D:null;oe&&($=null),le={id:w.pointerId,x:w.clientX,y:w.clientY,t:V,h:$,moved:0,touch:w.pointerType==="touch"};try{n.setPointerCapture(w.pointerId)}catch{}if(ki(),oe&&fe.held==="Torch0")le.what="sear",le.z=oe.z,fe.press(oe.at,oe.o);else if(oe)le.what="bit",le.o=oe.o,le.z=oe.z,fe.lift(oe.o),me(le.z,ue),fe.carry(ue),n.style.cursor="grabbing";else if($)if(le.what="rat",fe.held==="hand"){let j=le;setTimeout(()=>{le===j&&!j.held&&Pe()},170)}else fe.held==="Torch0"?fe.press($):(fe.swing(fe.held,$),le.last=$.clone(),le.lt=V);else{me(-1.5,ue);let j=_e.ray.direction.y<0?-_e.ray.origin.y/_e.ray.direction.y:9e9;ue.y>.12&&j>_e.ray.origin.distanceTo(ue)*.98?(le.what="match",Fe.on=!0,Fe.life=6.5,ke(!0),Q("fire",0),Q("leaf",.3,1.4),$e()):le.what="none"}},{passive:!0});let $e=()=>{if(!N)return;let w=N.createBufferSource(),D=N.createBuffer(1,N.sampleRate*.35,N.sampleRate),W=D.getChannelData(0);for(let j=0;j<W.length;j++)W[j]=(Math.random()*2-1)*Math.exp(-j/W.length*5)*(j<900?j/900:1);w.buffer=D;let $=N.createBiquadFilter(),oe=N.createGain();$.type="highpass",$.frequency.value=2600,oe.gain.value=.2,w.connect($).connect(oe).connect(F),w.start()},ke=w=>{me(-1.5,ue),Fe.to.copy(ue),le?.touch&&(Fe.to.y+=.15),Fe.to.y=li(Fe.to.y,.25,7),w&&Fe.s<.05&&(Fe.p.copy(Fe.to),Fe.slow.copy(Fe.to))},Pe=()=>{le.held=!0,fe.grab(),me(fe.r.hz,ue),fe.hold(ue),it("hold",.5),n.style.cursor="grabbing"};n.addEventListener("pointermove",w=>{if(!le){if(w.pointerType==="mouse"){Ce(w),Nt.copy(_e.ray.direction).multiplyScalar(5).add(_e.ray.origin);let D=fe.bit(_e.ray);n.style.cursor=Ee(w.clientX,w.clientY,D)>=0?"pointer":Xe()?fe.held==="hand"?"grab":"crosshair":D?fe.held==="Torch0"?"crosshair":"grab":""}return}if(w.pointerId===le.id){if(Ce(w),le.moved=Math.max(le.moved,Math.hypot(w.clientX-le.x,w.clientY-le.y)),le.what==="match")ke();else if(le.what==="bit")me(le.z,ue),fe.carry(ue);else if(le.what==="rat"){if(fe.held==="hand")!le.held&&le.moved>7&&Pe(),le.held&&(me(fe.r.hz,ue),fe.hold(ue));else if(fe.held==="Torch0"){let D=Xe();D?fe.press(D):(me(.15,ue),ue.y=Math.max(.1,ue.y),fe.press(ue))}else if(fe.held==="Knife1"){let D=Xe();D&&V-le.lt>.2&&D.distanceTo(le.last)>.1&&(fe.swing("Knife1",D),le.last.copy(D),le.lt=V)}}}},{passive:!0});let at=w=>{if(!le||w.pointerId!==le.id)return;let D=le;le=null,n.style.cursor="",D.what==="match"?Fe.on=!1:D.what==="bit"?fe.letgo():D.what==="sear"?fe.press(null):D.what==="rat"&&(fe.press(null),fe.held==="hand"&&(D.held?fe.drop():w.type==="pointerup"&&ht(D.h)))};n.addEventListener("pointerup",at),n.addEventListener("pointercancel",at),n.addEventListener("contextmenu",w=>w.preventDefault()),n.addEventListener("touchstart",w=>w.preventDefault(),{passive:!1});let ht=w=>{let D=w.x>=(fe.loose()?fe.r.A.x:fe.r.x)?1:-1;Q("hit",.8,bt(1.1,1.25)),w.y>.7&&fe.r.hat.on&&!fe.loose()&&fe.hatOff(-D*1.4,3.1,bt(-.6,.4));let W=!fe.loose();fe.hurt(5,"slap",w),fe.r.hx=-D,W&&Math.random()<.45?fe.topple(-D*.6,.8,-.1,-D*1.7,1.2,-.9):W||(fe.r.vB.x-=D*1.6,fe.r.vB.y+=1.3)},Nt=new O(0,1,6),Rn=0,Cn=(w,D=0,W)=>{clearTimeout(Rn),Rn=setTimeout(()=>{if(!(fe.r.dead||W&&!W())){if(sn("#say").classList.contains("on")||V-ce<2.6)return Cn(w,400,W);sn("#hint").textContent=w,sn("#hint").classList.add("on")}},D)},ki=()=>{clearTimeout(Rn),sn("#hint").classList.remove("on")},Vi=w=>Math.round(w).toLocaleString("en-US");function ci(w,D){te=w,K=.32+.68*Math.min(1,w),g.uCityOn.value=Sn&&w>=.9?1:0,D||(pe.mode="idle",pe.t=0,pe.n=0,pe.show=0,y.tailM.visible=y.headM.visible=y.near.g.visible=!1,Ue(1,2,.1,0,!1),Ie[(ne+Kt-1)%Kt].arr=1)}let Sn=!1,ss=async()=>{if(Sn)return!0;try{return g.uCity.value=mr(await is((await oh(qf("./1.json"))).city)),Sn=!0}catch{return!1}},Ts=(w,D)=>{sn("#sum").innerHTML=gn.sum.replace("#",`<b>${Vi(w)}</b>`),sn("#left").textContent=D,document.body.classList.add("count")};async function rs(){let w;try{w=await oh(new URL("../bar.json",import.meta.url))}catch{return}let D=w.total;if(w.api)try{let j=await fetch(w.api+"/v1/now",{signal:AbortSignal.timeout(8e3)}),de=j.ok?await j.json():null;kf(de)&&(D=zf(w,de.days,de.today).total)}catch{}let W=Vf(w,D),$=W.at>0;$&&ss(),Ts(D,W.at>=w.tiers.length?gn.all:W.part===null?W.at?gn.wait:gn.thick:W.far>0?(W.at?gn.closer:gn.part).replace("#",Vi(W.far)):W.at?gn.near:gn.soon);let oe=$?1:W.part===null||W.at?.3:li(W.part,.08,.99);oe===1!=(te===1)?ci(oe):ci(oe,!0)}sn("#mute").addEventListener("click",()=>{G(),k=!k,F&&(F.gain.value=k?0:1),sn("#mute").textContent=k?gn.off:gn.on,sn("#mute").setAttribute("aria-pressed",!k)});let Mt=()=>{fe.fresh(),St(),mt(!1),ae("hand"),ze=-9,setTimeout(()=>it("start"),700)};n.addEventListener("keydown",w=>{if(w.key!==" "&&w.key!=="Enter"||w.repeat)return;w.preventDefault(),G(),ki();let D=fe.r.hd.clone();D.x+=bt(-.1,.1),fe.held==="hand"?ht(D):fe.held==="Torch0"?(fe.press(D),setTimeout(()=>fe.press(null),900)):fe.swing(fe.held,D)});let hi=7,Lt=new O;function on(w){V+=w,m.uT.value=V;let D=0;for(let st=0;st<Kt;st++){let Le=ie[st];if(Le.y<=0)continue;Le.x+=w,Le.x>6&&(Le.y=0);let _t=Le.x-.3/dr;_t>0&&Le.z>=.28&&(D=Math.max(D,Le.y*Math.min(1,_t*9)*Math.exp(-_t*(Ie[st].mine?1.15:.95)))),Ie[st].arr&&Le.x>K/dr+.12&&(Ie[st].arr=0,wt(Ie[st].die?2:1),Ie[st].mine&&!fe.r.dead&&(fe.glance(Math.random()<.5?1:-1,1.5),it("deep",.7)),Math.random()<.6&&Q("sq",.18,bt(.8,1),.6))}q.set(Pt,1.72,-3).project(v),g.uDawn.value.set(q.x*.5+.5,q.y*.5+.5,y.T.uOpen.value*(2.3+.2*Math.sin(V*.7)),v.aspect),g.uGlow.value=D,V>hi&&(hi=V+bt(8,15),!le&&V-ce>3&&(Ue(bt(.16,.26),.95,bt(0,.3),bt(-4,4),!1),Q("scream",.07,bt(.8,1),.9))),Fe.on&&(Fe.life-=w)<0&&(Fe.on=!1,Cn(gn.match));let W=1-Math.exp(-w*16);Fe.p.lerp(Fe.to,W),Fe.slow.lerp(Fe.p,1-Math.exp(-w*3.2)),Fe.s+=((Fe.on?1:0)-Fe.s)*Math.min(1,w*(Fe.on?9:11)),Fe.ss+=(Fe.s-Fe.ss)*Math.min(1,w*(Fe.s>Fe.ss?6:2.2));let $=Fe.s*(.9+.1*Math.sin(V*23)+.06*Math.sin(V*37))*(Fe.on&&Fe.life<1?.35+.65*Fe.life:1);m.uMatch.value.set(Fe.p.x,Fe.p.y,-1.42,$),y.T.uF.value[0].set(Fe.p.x,Fe.p.y,0,.33*Fe.s),y.T.uF.value[1].set(Fe.slow.x,Fe.slow.y,0,.25*Fe.ss),A.position.set(Fe.p.x,Fe.p.y,-1),A.intensity=1.6*$,Fe.s>.3&&Math.random()<w*40&&fe.puff(Lt.set(Fe.p.x+bt(-.01,.01),Fe.p.y+.01,-1.12),.105,.35),y.T.uKick.value.w*=Math.exp(-w*4),y.T.uThin.value+=((te>=1?.5:te*te*.42)-y.T.uThin.value)*Math.min(1,w*1.2);let oe=te>=1?1:0,j=y.T.uOpen.value;y.T.uOpen.value=j+(oe-j)*Math.min(1,w*(oe?.9:2)),oe&&j<.8&&y.T.uKick.value.set(0,1,-1.8,.7*(1-j)),Ot.visible=j>.05;let de=fe.r;V<de.back?de.look.set(de.x+Math.sin(de.ft)*3,2.2,-5):Fe.s>.3?de.look.copy(Fe.p):le?.what==="rat"?de.look.set(le.h.x,le.h.y+.2,3):le?.what==="bit"?de.look.set(ue.x,ue.y,ue.z+.6):e||!Nt?de.look.set(Math.sin(V*.37)*1.2,1.1+Math.sin(V*.23)*.3,5):de.look.copy(Nt),fe.held!=="hand"&&(de.fear=Math.max(de.fear,.62*(de.dead?0:1))),le?.what==="bit"&&(fe.bitAt(le.o,Lt).project(v),q.copy(fe.fireAt).project(v),Math.hypot((q.x-Lt.x)*ct,(q.y-Lt.y)*Ve)/2<(e?48:40)&&fe.warm(le.o,w)),fe.step(w,V),Yt(w),Tt(w),Re(w),m.uRat.value.copy(de.hd);let Se=.92+.06*Math.sin(V*11)+.05*Math.sin(V*17.3)+.03*Math.sin(V*29);m.uTorch.value.set(fe.fireAt.x,fe.fireAt.y,fe.fireAt.z,Se),P.position.copy(fe.fireAt),P.intensity=1.7*Se,Lt.copy(fe.fireAt).sub(de.hd);let ye=Lt.lengthSq();Lt.y+=.9,R.position.copy(de.hd).addScaledVector(Lt.normalize(),5),R.target.position.set(de.hd.x*.5,.45,0),R.intensity=2.5*Se/(.62+.24*ye);let De=Math.min(1,Math.max(0,de.burn)*1.2)*(.85+.15*Math.sin(V*19));De>0?(m.uBurn.value.set(de.hd.x,.65,de.hd.z+.1,De),p.position.set(de.hd.x,.8,de.hd.z+.35)):(De=fe.blaze(Lt)*(.42+.07*Math.sin(V*21)),m.uBurn.value.set(Lt.x,Lt.y+.12,Lt.z+.1,De),p.position.set(Lt.x,Lt.y+.25,Lt.z+.3)),p.intensity=3.2*De,b.intensity*=Math.exp(-w*5.5),b.position.set(de.hd.x,de.hd.y+.1,de.hd.z+.45),v.position.copy(C),v.position.x+=Math.sin(V*.21)*.035,v.position.y+=Math.sin(V*.17)*.02,d>6e-4&&(d*=Math.exp(-w*8),v.position.x+=Math.sin(V*71)*d,v.position.y+=Math.cos(V*83)*d),v.lookAt(_),v.updateMatrixWorld(),g.uCam.value.copy(v.position);let Be=(st,Le,_t)=>_t.set(st,Le,.5).unproject(v).sub(v.position).normalize().divideScalar(1),Ye=v.getWorldDirection(Lt).clone(),Ze=st=>st.divideScalar(st.dot(Ye));Ze(Be(-1,1,g.uTL.value)),Ze(Be(1,1,g.uTR.value)),Ze(Be(-1,-1,g.uBL.value)),V-ze>2.6&&sn("#say").classList.remove("on")}let Zt=Xf.get();Zt&&Zt.d===vl()&&(fe.fresh(Zt),Zt.dead&&setTimeout(()=>mt(!0),1200)),addEventListener("resize",he),he(),ae("hand"),ci(.3,!0),tx&&(await Promise.race([rs(),new Promise(w=>setTimeout(w,2500))]),setInterval(()=>{document.hidden||rs()},3e4)),await fe.ready();let Qt=0,Qn=0,Hn=0,vn=0,Wn=0,wi=!1,M=0,B=w=>{Qt=requestAnimationFrame(B);let D=li((w-Qn)/1e3,0,.05);if(Qn=w,wi&&(wi=!1,s.setPixelRatio(qe),s.setSize(ct,Ve,!1)),D>0&&on(D),s.render(h,v),Hn+=D,++vn===50){let W=Hn/vn;Hn=vn=0,Wn++>0&&W>.03&&qe>.8&&(qe=Math.max(.8,qe*.8),wi=!0)}},ee=()=>{cancelAnimationFrame(Qt),Qt=0},X=()=>{ee(),Qn=performance.now(),Qt=requestAnimationFrame(B),tt!==vl()&&(tt=vl(),Mt())};document.addEventListener("visibilitychange",()=>{document.hidden?(ee(),N&&N.suspend()):(N&&N.resume(),X())}),n.addEventListener("webglcontextlost",()=>{ee(),M=setTimeout(()=>document.body.classList.add("fail"),4e3)}),n.addEventListener("webglcontextrestored",()=>{clearTimeout(M),document.body.classList.remove("fail"),X()}),on(.016),s.render(h,v),document.body.classList.add("live"),setTimeout(()=>{Ue(.95,2,.05,0,!1),Ie[(ne+Kt-1)%Kt].arr=1},900),fe.r.dead||(setTimeout(()=>it("start"),3600),Cn(gn.hit,5200,()=>Ge)),X()}Yf().catch(i=>{console.error(i),document.body.classList.add("fail")});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
