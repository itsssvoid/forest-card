(()=>{var rd=0,Ol=1,ad=2;var Ps=1,od=2,Rr=3,ai=0,xn=1,Zt=2,Ai=0,ws=1,kl=2,Gl=3,zl=4,cd=5;var is=100,ld=101,hd=102,ud=103,dd=104,fd=200,pd=201,md=202,gd=203,xo=204,vo=205,bd=206,xd=207,vd=208,_d=209,yd=210,Sd=211,Ed=212,Md=213,Td=214,_o=0,yo=1,So=2,Cs=3,Eo=4,Mo=5,To=6,Ao=7,Hl=0,Ad=1,wd=2,pi=0,Vl=1,Ql=2,Wl=3,Sa=4,ql=5,Kl=6,Xl=7,wl="attached",Cd="detached",Jl=300,ls=301,Ls=302,Ir=303,Ko=304,Ea=306,oi=1e3,jn=1001,hr=1002,rn=1003,Xo=1004;var Os=1005;var Ut=1006,Fr=1007;var Qn=1008;var kn=1009,Yl=1010,jl=1011,Dr=1012,Jo=1013,mi=1014,Wn=1015,Zn=1016,Yo=1017,jo=1018,Br=1020,Zl=35902,$l=35899,eh=1021,th=1022,pn=1023,_i=1026,hs=1027,us=1028,Zo=1029,ds=1030,$o=1031;var ec=1033,Ma=33776,Ta=33777,Aa=33778,wa=33779,tc=35840,nc=35841,ic=35842,sc=35843,rc=36196,ac=37492,oc=37496,cc=37488,lc=37489,Ca=37490,hc=37491,uc=37808,dc=37809,fc=37810,pc=37811,mc=37812,gc=37813,bc=37814,xc=37815,vc=37816,_c=37817,yc=37818,Sc=37819,Ec=37820,Mc=37821,Tc=36492,Ac=36494,wc=36495,Cc=36283,Rc=36284,Ra=36285,Ic=36286,Rd=2200,Id=2201,Fd=2202,Rs=2300,Is=2301,bo=2302,Cl=2303,Ts=2400,As=2401,$r=2402,Fc=2500,Dd=2501,nh=0,Ia=1,Ur=2,Bd=3200,ih=3201;var Dc=0,Ud=1,Bn="",Yt="srgb",Fn="srgb-linear",ea="linear",kt="srgb";var Ms=7680;var Rl=519,Nd=512,Pd=513,Ld=514,Bc=515,Od=516,kd=517,Uc=518,Gd=519,wo=35044,Nc=35048;var sh="300 es",si=2e3,ur=2001;function rp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ap(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zd(){let i=dr("canvas");return i.style.display="block",i}var yu={},fr=null;function ta(...i){let e="THREE."+i.shift();fr?fr("log",e,...i):console.log(e,...i)}function Hd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=Hd(i);let e="THREE."+i.shift();if(fr)fr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=Hd(i);let e="THREE."+i.shift();if(fr)fr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Co(...i){let e=i.join(" ");e in yu||(yu[e]=!0,ke(...i))}function Vd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Qd={[_o]:yo,[So]:To,[Eo]:Ao,[Cs]:Mo,[yo]:_o,[To]:So,[Ao]:Eo,[Mo]:Cs},ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Su=1234567,jr=Math.PI/180,Fs=180/Math.PI;function ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function rh(i,e){return(i%e+e)%e}function op(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function cp(i,e,t){return i!==e?(t-i)/(e-i):0}function Zr(i,e,t){return(1-t)*i+t*e}function lp(i,e,t,n){return Zr(i,e,1-Math.exp(-t*n))}function hp(i,e=1){return e-Math.abs(rh(i,e*2)-e)}function up(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function dp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function pp(i,e){return i+Math.random()*(e-i)}function mp(i){return i*(.5-Math.random())}function gp(i){i!==void 0&&(Su=i);let e=Su+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bp(i){return i*jr}function xp(i){return i*Fs}function vp(i){return(i&i-1)===0&&i!==0}function _p(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ii(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ct={DEG2RAD:jr,RAD2DEG:Fs,generateUUID:ri,clamp:Et,euclideanModulo:rh,mapLinear:op,inverseLerp:cp,lerp:Zr,damp:lp,pingpong:hp,smoothstep:up,smootherstep:dp,randInt:fp,randFloat:pp,randFloatSpread:mp,seededRandom:gp,degToRad:bp,radToDeg:xp,isPowerOfTwo:vp,ceilPowerOfTwo:_p,floorPowerOfTwo:yp,setQuaternionFromProperEuler:Sp,normalize:zt,denormalize:ii},it=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||c!==d||l!==f||h!==g){let m=c*d+l*f+h*g+u*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let b=Math.acos(m),S=Math.sin(b);p=Math.sin(p*b)/S,o=Math.sin(o*b)/S,c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+_*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+_*o;let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tl.copy(this).projectOnVector(e),this.sub(tl)}reflect(e){return this.sub(tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new I,Eu=new Bt,lt=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],b=s[1],S=s[4],E=s[7],T=s[2],M=s[5],C=s[8];return r[0]=a*_+o*b+c*T,r[3]=a*m+o*S+c*M,r[6]=a*p+o*E+c*C,r[1]=l*_+h*b+u*T,r[4]=l*m+h*S+u*M,r[7]=l*p+h*E+u*C,r[2]=d*_+f*b+g*T,r[5]=d*m+f*S+g*M,r[8]=d*p+f*E+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(nl.makeScale(e,t)),this}rotate(e){return this.premultiply(nl.makeRotation(-e)),this}translate(e,t){return this.premultiply(nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nl=new lt,Mu=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ep(){let i={enabled:!0,workingColorSpace:Fn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bn?ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Co("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Co("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fn]:{primaries:e,whitePoint:n,transfer:ea,toXYZ:Mu,fromXYZ:Tu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:Mu,fromXYZ:Tu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}var St=Ep();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Js,Ro=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Js===void 0&&(Js=dr("canvas")),Js.width=e.width,Js.height=e.height;let s=Js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mp=0,pr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(il(s[a].image)):r.push(il(s[a]))}else r=il(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var Tp=0,sl=new I,an=class i extends ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,s=jn,r=Ut,a=Qn,o=pn,c=kn,l=i.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=ri(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(sl).x}get height(){return this.source.getSize(sl).y}get depth(){return this.source.getSize(sl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oi:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oi:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Jl;an.DEFAULT_ANISOTROPY=1;var Nt=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,E=(f+1)/2,T=(p+1)/2,M=(h+d)/4,C=(u+_)/4,x=(g+m)/4;return S>E&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=C/n):E>T?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=M/s,r=x/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=x/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Io=class extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new an(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Io{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},na=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mr=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qe=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,_,m)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),a=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ap,e,wp)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ji.crossVectors(n,zn),ji.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ji.crossVectors(n,zn)),ji.normalize(),Qa.crossVectors(zn,ji),s[0]=ji.x,s[4]=Qa.x,s[8]=zn.x,s[1]=ji.y,s[5]=Qa.y,s[9]=zn.y,s[2]=ji.z,s[6]=Qa.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],b=n[3],S=n[7],E=n[11],T=n[15],M=s[0],C=s[4],x=s[8],w=s[12],R=s[1],F=s[5],B=s[9],Q=s[13],W=s[2],P=s[6],z=s[10],H=s[14],K=s[3],se=s[7],le=s[11],ge=s[15];return r[0]=a*M+o*R+c*W+l*K,r[4]=a*C+o*F+c*P+l*se,r[8]=a*x+o*B+c*z+l*le,r[12]=a*w+o*Q+c*H+l*ge,r[1]=h*M+u*R+d*W+f*K,r[5]=h*C+u*F+d*P+f*se,r[9]=h*x+u*B+d*z+f*le,r[13]=h*w+u*Q+d*H+f*ge,r[2]=g*M+_*R+m*W+p*K,r[6]=g*C+_*F+m*P+p*se,r[10]=g*x+_*B+m*z+p*le,r[14]=g*w+_*Q+m*H+p*ge,r[3]=b*M+S*R+E*W+T*K,r[7]=b*C+S*F+E*P+T*se,r[11]=b*x+S*B+E*z+T*le,r[15]=b*w+S*Q+E*H+T*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],b=c*f-l*d,S=o*f-l*u,E=o*d-c*u,T=a*f-l*h,M=a*d-c*h,C=a*u-o*h;return t*(_*b-m*S+p*E)-n*(g*b-m*T+p*M)+s*(g*S-_*T+p*C)-r*(g*E-_*M+m*C)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],b=t*o-n*a,S=t*c-s*a,E=t*l-r*a,T=n*c-s*o,M=n*l-r*o,C=s*l-r*c,x=h*_-u*g,w=h*m-d*g,R=h*p-f*g,F=u*m-d*_,B=u*p-f*_,Q=d*p-f*m,W=b*Q-S*B+E*F+T*R-M*w+C*x;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/W;return e[0]=(o*Q-c*B+l*F)*P,e[1]=(s*B-n*Q-r*F)*P,e[2]=(_*C-m*M+p*T)*P,e[3]=(d*M-u*C-f*T)*P,e[4]=(c*R-a*Q-l*w)*P,e[5]=(t*Q-s*R+r*w)*P,e[6]=(m*E-g*C-p*S)*P,e[7]=(h*C-d*E+f*S)*P,e[8]=(a*B-o*R+l*x)*P,e[9]=(n*R-t*B-r*x)*P,e[10]=(g*M-_*E+p*b)*P,e[11]=(u*E-h*M-f*b)*P,e[12]=(o*w-a*F-c*x)*P,e[13]=(t*F-n*w+s*x)*P,e[14]=(_*S-g*T-m*b)*P,e[15]=(h*T-u*S+d*b)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,b=c*l,S=c*h,E=c*u,T=n.x,M=n.y,C=n.z;return s[0]=(1-(_+p))*T,s[1]=(f+E)*T,s[2]=(g-S)*T,s[3]=0,s[4]=(f-E)*M,s[5]=(1-(d+p))*M,s[6]=(m+b)*M,s[7]=0,s[8]=(g+S)*C,s[9]=(m-b)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ys.set(s[0],s[1],s[2]).length(),o=Ys.set(s[4],s[5],s[6]).length(),c=Ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ei.copy(this);let l=1/a,h=1/o,u=1/c;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=si,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===si)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ur)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=si,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===si)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===ur)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ys=new I,ei=new qe,Ap=new I(0,0,0),wp=new I(1,1,1),ji=new I,Qa=new I,zn=new I,Au=new qe,wu=new Bt,li=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wu.setFromEuler(this),this.setFromQuaternion(wu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cp=0,Cu=new I,js=new Bt,Di=new qe,Wa=new I,Vr=new I,Rp=new I,Ip=new Bt,Ru=new I(1,0,0),Iu=new I(0,1,0),Fu=new I(0,0,1),Du={type:"added"},Fp={type:"removed"},Zs={type:"childadded",child:null},rl={type:"childremoved",child:null},Kt=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new li,n=new Bt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new lt}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Ru,e)}rotateY(e){return this.rotateOnAxis(Iu,e)}rotateZ(e){return this.rotateOnAxis(Fu,e)}translateOnAxis(e,t){return Cu.copy(e).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ru,e)}translateY(e){return this.translateOnAxis(Iu,e)}translateZ(e){return this.translateOnAxis(Fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wa.copy(e):Wa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Vr,Wa,this.up):Di.lookAt(Wa,Vr,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Di),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Du),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fp),rl.child=e,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Du),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,Rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,Ip,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Kt.DEFAULT_UP=new I(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dp={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},qa={h:0,s:0,l:0};function al(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=rh(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=al(a,r,e+1/3),this.g=al(a,r,e),this.b=al(a,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=Wd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return St.workingToColorSpace(Mn.copy(this),e),Math.round(Et(Mn.r*255,0,255))*65536+Math.round(Et(Mn.g*255,0,255))*256+Math.round(Et(Mn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Yt){St.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(qa);let n=Zr(Zi.h,qa.h,t),s=Zr(Zi.s,qa.s,t),r=Zr(Zi.l,qa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Ge;Ge.NAMES=Wd;var xr=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ti=new I,Bi=new I,ol=new I,Ui=new I,$s=new I,er=new I,Bu=new I,cl=new I,ll=new I,hl=new I,ul=new Nt,dl=new Nt,fl=new Nt,xi=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ti.subVectors(s,t),Bi.subVectors(n,t),ol.subVectors(e,t);let a=ti.dot(ti),o=ti.dot(Bi),c=ti.dot(ol),l=Bi.dot(Bi),h=Bi.dot(ol),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ui.x),c.addScaledVector(a,Ui.y),c.addScaledVector(o,Ui.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return ul.setScalar(0),dl.setScalar(0),fl.setScalar(0),ul.fromBufferAttribute(e,t),dl.fromBufferAttribute(e,n),fl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ul,r.x),a.addScaledVector(dl,r.y),a.addScaledVector(fl,r.z),a}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),Bi.subVectors(e,t),ti.cross(Bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ti.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;$s.subVectors(s,n),er.subVectors(r,n),cl.subVectors(e,n);let c=$s.dot(cl),l=er.dot(cl);if(c<=0&&l<=0)return t.copy(n);ll.subVectors(e,s);let h=$s.dot(ll),u=er.dot(ll);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector($s,a);hl.subVectors(e,r);let f=$s.dot(hl),g=er.dot(hl);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(er,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Bu.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Bu,o);let p=1/(m+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector($s,a).addScaledVector(er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ka.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(e.matrixWorld),this.union(Ka)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qr),Xa.subVectors(this.max,Qr),tr.subVectors(e.a,Qr),nr.subVectors(e.b,Qr),ir.subVectors(e.c,Qr),$i.subVectors(nr,tr),es.subVectors(ir,nr),_s.subVectors(tr,ir);let t=[0,-$i.z,$i.y,0,-es.z,es.y,0,-_s.z,_s.y,$i.z,0,-$i.x,es.z,0,-es.x,_s.z,0,-_s.x,-$i.y,$i.x,0,-es.y,es.x,0,-_s.y,_s.x,0];return!pl(t,tr,nr,ir,Xa)||(t=[1,0,0,0,1,0,0,0,1],!pl(t,tr,nr,ir,Xa))?!1:(Ja.crossVectors($i,es),t=[Ja.x,Ja.y,Ja.z],pl(t,tr,nr,ir,Xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new I,new I,new I,new I,new I,new I,new I,new I],ni=new I,Ka=new fn,tr=new I,nr=new I,ir=new I,$i=new I,es=new I,_s=new I,Qr=new I,Xa=new I,Ja=new I,ys=new I;function pl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ys.fromArray(i,r);let o=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),c=e.dot(ys),l=t.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var cn=new I,Ya=new it,Bp=0,jt=class extends ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wo,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ya.fromBufferAttribute(this,t),Ya.applyMatrix3(e),this.setXY(t,Ya.x,Ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wo&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var ia=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sa=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Gt=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Up=new fn,Wr=new I,ml=new I,Pn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Up.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wr.subVectors(e,this.center);let t=Wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wr.copy(e.center).add(ml)),this.expandByPoint(Wr.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Np=0,Jn=new qe,gl=new Kt,sr=new I,Hn=new fn,qr=new fn,dn=new I,Xt=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rp(e)?sa:ia)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return gl.lookAt(e),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(Hn.min,qr.min),Hn.expandByPoint(dn),dn.addVectors(Hn.max,qr.max),Hn.expandByPoint(dn)):(Hn.expandByPoint(qr.min),Hn.expandByPoint(qr.max))}Hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)dn.fromBufferAttribute(o,l),c&&(sr.fromBufferAttribute(e,l),dn.add(sr)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let x=0;x<n.count;x++)o[x]=new I,c[x]=new I;let l=new I,h=new I,u=new I,d=new it,f=new it,g=new it,_=new I,m=new I;function p(x,w,R){l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,R),d.fromBufferAttribute(r,x),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,R),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let F=1/(f.x*g.y-g.x*f.y);isFinite(F)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(F),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(F),o[x].add(_),o[w].add(_),o[R].add(_),c[x].add(m),c[w].add(m),c[R].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let x=0,w=b.length;x<w;++x){let R=b[x],F=R.start,B=R.count;for(let Q=F,W=F+B;Q<W;Q+=3)p(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}let S=new I,E=new I,T=new I,M=new I;function C(x){T.fromBufferAttribute(s,x),M.copy(T);let w=o[x];S.copy(w),S.sub(T.multiplyScalar(T.dot(w))).normalize(),E.crossVectors(M,w);let F=E.dot(c[x])<0?-1:1;a.setXYZW(x,S.x,S.y,S.z,F)}for(let x=0,w=b.length;x<w;++x){let R=b[x],F=R.start,B=R.count;for(let Q=F,W=F+B;Q<W;Q+=3)C(e.getX(Q+0)),C(e.getX(Q+1)),C(e.getX(Q+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new jt(d,h,u)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wo,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new I,_r=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=zt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ii(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ii(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ii(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ii(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array),r=zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Pp=0,Ln=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=ws,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xo,this.blendDst=vo,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xo&&(n.blendSrc=this.blendSrc),this.blendDst!==vo&&(n.blendDst=this.blendDst),this.blendEquation!==is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Pi=new I,bl=new I,ja=new I,ts=new I,xl=new I,Za=new I,vl=new I,yi=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bl.copy(e).add(t).multiplyScalar(.5),ja.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(bl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ja),o=ts.dot(this.direction),c=-ts.dot(ja),l=ts.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(bl).addScaledVector(ja,d),f}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,s,r){xl.subVectors(t,e),Za.subVectors(n,e),vl.crossVectors(xl,Za);let a=this.direction.dot(vl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ts.subVectors(this.origin,e);let c=o*this.direction.dot(Za.crossVectors(ts,Za));if(c<0)return null;let l=o*this.direction.dot(xl.cross(ts));if(l<0||c+l>a)return null;let h=-o*ts.dot(vl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vn=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Uu=new qe,Ss=new yi,$a=new Pn,Nu=new I,eo=new I,to=new I,no=new I,_l=new I,io=new I,Pu=new I,so=new I,Rt=class extends Kt{constructor(e=new Xt,t=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){io.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(_l.fromBufferAttribute(u,e),a?io.addScaledVector(_l,h):io.addScaledVector(_l.sub(t),h))}t.add(io)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),Ss.copy(e.ray).recast(e.near),!($a.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere($a,Nu)===null||Ss.origin.distanceToSquared(Nu)>(e.far-e.near)**2))&&(Uu.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(Uu),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let E=b,T=S;E<T;E+=3){let M=o.getX(E),C=o.getX(E+1),x=o.getX(E+2);s=ro(this,p,e,n,l,h,u,M,C,x),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let b=o.getX(m),S=o.getX(m+1),E=o.getX(m+2);s=ro(this,a,e,n,l,h,u,b,S,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let E=b,T=S;E<T;E+=3){let M=E,C=E+1,x=E+2;s=ro(this,p,e,n,l,h,u,M,C,x),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let b=m,S=m+1,E=m+2;s=ro(this,a,e,n,l,h,u,b,S,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Lp(i,e,t,n,s,r,a,o){let c;if(e.side===xn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ai,o),c===null)return null;so.copy(o),so.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(so);return l<t.near||l>t.far?null:{distance:l,point:so.clone(),object:i}}function ro(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,eo),i.getVertexPosition(c,to),i.getVertexPosition(l,no);let h=Lp(i,e,t,n,eo,to,no,Pu);if(h){let u=new I;xi.getBarycoord(Pu,eo,to,no,u),s&&(h.uv=xi.getInterpolatedAttribute(s,o,c,l,u,new it)),r&&(h.uv1=xi.getInterpolatedAttribute(r,o,c,l,u,new it)),a&&(h.normal=xi.getInterpolatedAttribute(a,o,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new I,materialIndex:0};xi.getNormal(eo,to,no,d.normal),h.face=d,h.barycoord=u}return h}var Kr=new Nt,Lu=new Nt,Ou=new Nt,Op=new Nt,ku=new qe,ao=new I,yl=new Pn,Gu=new qe,Sl=new yi,ra=class extends Rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wl,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ao),this.boundingBox.expandByPoint(ao)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ao),this.boundingSphere.expandByPoint(ao)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yl.copy(this.boundingSphere),yl.applyMatrix4(s),e.ray.intersectsSphere(yl)!==!1&&(Gu.copy(s).invert(),Sl.copy(e.ray).applyMatrix4(Gu),!(this.boundingBox!==null&&Sl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Sl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Nt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cd?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Lu.fromBufferAttribute(s.attributes.skinIndex,e),Ou.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Kr.copy(t),t.set(0,0,0,0)):(Kr.set(...t,1),t.set(0,0,0)),Kr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Ou.getComponent(r);if(a!==0){let o=Lu.getComponent(r);ku.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Op.copy(Kr).applyMatrix4(ku),a)}}return t.isVector4&&(t.w=Kr.w),t.applyMatrix4(this.bindMatrixInverse)}},yr=class extends Kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Tn=class extends an{constructor(e=null,t=1,n=1,s,r,a,o,c,l=rn,h=rn,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zu=new qe,kp=new qe,aa=class i{constructor(e=[],t=[]){this.uuid=ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:kp;zu.multiplyMatrices(o,t[r]),zu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Tn(t,e,e,pn,Wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(ke("Skeleton: No bone found with UUID:",r),a=new yr),this.bones.push(a),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Si=class extends jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new qe,Hu=new qe,oo=[],Vu=new fn,Gp=new qe,Xr=new Rt,Jr=new Pn,hi=class extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),Vu.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(Vu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),Jr.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),e.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),Hu.multiplyMatrices(n,rr),Xr.matrixWorld=Hu,Xr.raycast(e,oo);for(let a=0,o=oo.length;a<o;a++){let c=oo[a];c.instanceId=r,c.object=this,t.push(c)}oo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tn(new Float32Array(s*this.count),s,this.count,us,Wn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},El=new I,zp=new I,Hp=new lt,Yn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=El.subVectors(n,t).cross(zp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(El),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hp.getNormalMatrix(e),s=this.coplanarPoint(El).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new Pn,Vp=new it(.5,.5),co=new I,ss=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],b=r[12],S=r[13],E=r[14],T=r[15];if(s[0].setComponents(l-a,f-h,p-g,T-b).normalize(),s[1].setComponents(l+a,f+h,p+g,T+b).normalize(),s[2].setComponents(l+o,f+u,p+_,T+S).normalize(),s[3].setComponents(l-o,f-u,p-_,T-S).normalize(),n)s[4].setComponents(c,d,m,E).normalize(),s[5].setComponents(l-c,f-d,p-m,T-E).normalize();else if(s[4].setComponents(l-c,f-d,p-m,T-E).normalize(),t===si)s[5].setComponents(l+c,f+d,p+m,T+E).normalize();else if(t===ur)s[5].setComponents(c,d,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){Es.center.set(0,0,0);let t=Vp.distanceTo(e.center);return Es.radius=.7071067811865476+t,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(co.x=s.normal.x>0?e.max.x:e.min.x,co.y=s.normal.y>0?e.max.y:e.min.y,co.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Sr=class extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fo=new I,Do=new I,Qu=new qe,Yr=new yi,lo=new Pn,Ml=new I,Wu=new I,Ds=class extends Kt{constructor(e=new Xt,t=new Sr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Fo.fromBufferAttribute(t,s-1),Do.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Fo.distanceTo(Do);e.setAttribute("lineDistance",new Gt(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),lo.radius+=r,e.ray.intersectsSphere(lo)===!1)return;Qu.copy(s).invert(),Yr.copy(e.ray).applyMatrix4(Qu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){let p=h.getX(_),b=h.getX(_+1),S=ho(this,e,Yr,c,p,b,_);S&&t.push(S)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=ho(this,e,Yr,c,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){let p=ho(this,e,Yr,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=ho(this,e,Yr,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ho(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Fo.fromBufferAttribute(o,s),Do.fromBufferAttribute(o,r),t.distanceSqToSegment(Fo,Do,Ml,Wu)>n)return;Ml.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ml);if(!(l<e.near||l>e.far))return{distance:l,point:Wu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var qu=new I,Ku=new I,oa=class extends Ds{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)qu.fromBufferAttribute(t,s),Ku.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qu.distanceTo(Ku);e.setAttribute("lineDistance",new Gt(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ca=class extends Ds{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Er=class extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xu=new qe,Il=new yi,uo=new Pn,fo=new I,Bs=class extends Kt{constructor(e=new Xt,t=new Er){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(s),uo.radius+=r,e.ray.intersectsSphere(uo)===!1)return;Xu.copy(s).invert(),Il.copy(e.ray).applyMatrix4(Xu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,_=f;g<_;g++){let m=l.getX(g);fo.fromBufferAttribute(u,m),Ju(fo,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)fo.fromBufferAttribute(u,g),Ju(fo,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ju(i,e,t,n,s,r,a){let o=Il.distanceSqToPoint(i);if(o<t){let c=new I;Il.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var la=class extends an{constructor(e=[],t=ls,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ki=class extends an{constructor(e,t,n=mi,s,r,a,o=rn,c=rn,l,h=_i,u=1){if(h!==_i&&h!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bo=class extends ki{constructor(e,t=mi,n=ls,s,r,a=rn,o=rn,c,l=_i){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ha=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mr=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function g(_,m,p,b,S,E,T,M,C,x,w){let R=E/C,F=T/x,B=E/2,Q=T/2,W=M/2,P=C+1,z=x+1,H=0,K=0,se=new I;for(let le=0;le<z;le++){let ge=le*F-Q;for(let Fe=0;Fe<P;Fe++){let ht=Fe*R-B;se[_]=ht*b,se[m]=ge*S,se[p]=W,l.push(se.x,se.y,se.z),se[_]=0,se[m]=0,se[p]=M>0?1:-1,h.push(se.x,se.y,se.z),u.push(Fe/C),u.push(1-le/x),H+=1}}for(let le=0;le<x;le++)for(let ge=0;ge<C;ge++){let Fe=d+ge+P*le,ht=d+ge+P*(le+1),dt=d+(ge+1)+P*(le+1),Ve=d+(ge+1)+P*le;c.push(Fe,ht,Ve),c.push(ht,dt,Ve),K+=6}o.addGroup(f,K,w),f+=K,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Uo=class i extends Xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let S=new I,E=new I,T=new I;for(let M=0;M<t.length;M+=3)f(t[M+0],S),f(t[M+1],E),f(t[M+2],T),c(S,E,T,b)}function c(b,S,E,T){let M=T+1,C=[];for(let x=0;x<=M;x++){C[x]=[];let w=b.clone().lerp(E,x/M),R=S.clone().lerp(E,x/M),F=M-x;for(let B=0;B<=F;B++)B===0&&x===M?C[x][B]=w:C[x][B]=w.clone().lerp(R,B/F)}for(let x=0;x<M;x++)for(let w=0;w<2*(M-x)-1;w++){let R=Math.floor(w/2);w%2===0?(d(C[x][R+1]),d(C[x+1][R]),d(C[x][R])):(d(C[x][R+1]),d(C[x+1][R+1]),d(C[x+1][R]))}}function l(b){let S=new I;for(let E=0;E<r.length;E+=3)S.x=r[E+0],S.y=r[E+1],S.z=r[E+2],S.normalize().multiplyScalar(b),r[E+0]=S.x,r[E+1]=S.y,r[E+2]=S.z}function h(){let b=new I;for(let S=0;S<r.length;S+=3){b.x=r[S+0],b.y=r[S+1],b.z=r[S+2];let E=m(b)/2/Math.PI+.5,T=p(b)/Math.PI+.5;a.push(E,1-T)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){let S=a[b+0],E=a[b+2],T=a[b+4],M=Math.max(S,E,T),C=Math.min(S,E,T);M>.9&&C<.1&&(S<.2&&(a[b+0]+=1),E<.2&&(a[b+2]+=1),T<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,S){let E=b*3;S.x=e[E+0],S.y=e[E+1],S.z=e[E+2]}function g(){let b=new I,S=new I,E=new I,T=new I,M=new it,C=new it,x=new it;for(let w=0,R=0;w<r.length;w+=9,R+=6){b.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),E.set(r[w+6],r[w+7],r[w+8]),M.set(a[R+0],a[R+1]),C.set(a[R+2],a[R+3]),x.set(a[R+4],a[R+5]),T.copy(b).add(S).add(E).divideScalar(3);let F=m(T);_(M,R+0,b,F),_(C,R+2,S,F),_(x,R+4,E,F)}}function _(b,S,E,T){T<0&&b.x===1&&(a[S]=b.x-1),E.x===0&&E.z===0&&(a[S]=T/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ua=class i extends Uo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Tr=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let b=p*d-a;for(let S=0;S<l;S++){let E=S*u-r;g.push(E,-b,0),_.push(0,0,1),m.push(S/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let S=b+l*p,E=b+l*(p+1),T=b+1+l*(p+1),M=b+1+l*p;f.push(S,E,M),f.push(E,T,M)}this.setIndex(f),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(_,3)),this.setAttribute("uv",new Gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function ks(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Yu(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Yu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=ks(i[t]);for(let s in n)e[s]=n[s]}return e}function Yu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ah(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var Gs={clone:ks,merge:wn},Wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=Qp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},No=class extends bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dn=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dc,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends Dn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ar=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Po=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function po(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Kp(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ju(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function qd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ei=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lo=class extends Ei{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ts,endingEnd:Ts}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case As:r=e,o=2*t-n;break;case $r:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case As:a=e,c=2*n-t;break;case $r:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,b=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-f)*m+(1.5+f)*_+.5*g,E=f*m-f*_;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+b*a[l+T]+S*a[c+T]+E*a[u+T];return r}},da=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Oo=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ko=class extends Ei{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.settings||this.DefaultSettings_,u=h.inTangents,d=h.outTangents;if(!u||!d){let _=(n-t)/(s-t),m=1-_;for(let p=0;p!==o;++p)r[p]=a[l+p]*m+a[c+p]*_;return r}let f=o*2,g=e-1;for(let _=0;_!==o;++_){let m=a[l+_],p=a[c+_],b=g*f+_*2,S=d[b],E=d[b+1],T=e*f+_*2,M=u[T],C=u[T+1],x=(n-t)/(s-t),w,R,F,B,Q;for(let W=0;W<8;W++){w=x*x,R=w*x,F=1-x,B=F*F,Q=B*F;let z=Q*t+3*B*x*S+3*F*w*M+R*s-n;if(Math.abs(z)<1e-10)break;let H=3*B*(S-t)+6*F*x*(M-S)+3*w*(s-M);if(Math.abs(H)<1e-10)break;x=x-z/H,x=Math.max(0,Math.min(1,x))}r[_]=Q*m+3*B*x*E+3*F*w*C+R*p}return r}},On=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=po(t,this.TimeBufferType),this.values=po(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:po(e.times,Array),values:po(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ko(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Rs:t=this.InterpolantFactoryMethodDiscrete;break;case Is:t=this.InterpolantFactoryMethodLinear;break;case bo:t=this.InterpolantFactoryMethodSmooth;break;case Cl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return Is;case this.InterpolantFactoryMethodSmooth:return bo;case this.InterpolantFactoryMethodBezier:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){nt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){nt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&ap(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Is;var Gi=class extends On{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Rs;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};fa.prototype.ValueTypeName="color";var Mi=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};Mi.prototype.ValueTypeName="number";var Go=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Bt.slerpFlat(r,0,a,l-o,a,l,c);return r}},ui=class extends On{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}};ui.prototype.ValueTypeName="quaternion";ui.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends On{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Rs;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};di.prototype.ValueTypeName="vector";var rs=class{constructor(e="",t=-1,n=[],s=Fc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Jp(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(On.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Kp(c);c=ju(c,1,h),l=ju(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Mi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(ke("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return nt("AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,_){if(f.length!==0){let m=[],p=[];qd(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let m=[],p=[];for(let b=0;b!==d[g].morphTargets.length;++b){let S=d[g];m.push(S.time),p.push(S.morphTarget===_?1:0)}s.push(new Mi(".morphTargetInfluence["+_+"]",m,p))}c=f.length*a}else{let f=".bones["+t[u].name+"]";n(di,f+".position",d,"pos",s),n(ui,f+".quaternion",d,"rot",s),n(di,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Xp(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Mi;case"vector":case"vector2":case"vector3":case"vector4":return di;case"color":return fa;case"quaternion":return ui;case"bool":case"boolean":return Gi;case"string":return zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Jp(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Xp(i.type);if(i.times===void 0){let t=[],n=[];qd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var vi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Zu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Zu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Zu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var zo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kd=new zo,Ti=class{constructor(e){this.manager=e!==void 0?e:Kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ti.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li={},Fl=class extends Error{constructor(e,t){super(e),this.response=t}},wr=class extends Ti{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=vi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:s});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Li[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){b();function b(){u.read().then(({done:S,value:E})=>{if(S)p.close();else{_+=E.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let M=0,C=h.length;M<C;M++){let x=h[M];x.onProgress&&x.onProgress(T)}p.enqueue(E),b()}},S=>{p.error(S)})}}});return new Response(m)}else throw new Fl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{vi.add(`file:${e}`,l);let h=Li[e];delete Li[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Li[e];if(h===void 0)throw this.manager.itemError(e),l;delete Li[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ar=new WeakMap,Ho=class extends Ti{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=vi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ar.get(a);u===void 0&&(u=[],ar.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=dr("img");function c(){h(),t&&t(this);let u=ar.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ar.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),vi.remove(`image:${e}`);let d=ar.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}ar.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var pa=class extends Ti{constructor(e){super(e)}load(e,t,n,s){let r=new an,a=new Ho(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},as=class extends Kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Us=class extends as{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Tl=new qe,$u=new I,ed=new I,ma=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;$u.setFromMatrixPosition(e.matrixWorld),t.position.copy($u),ed.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ed),t.updateMatrixWorld(),Tl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tl,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===ur||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mo=new I,go=new Bt,bi=new I,ga=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mo,go,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(mo,go,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new I,td=new it,nd=new it,sn=class extends ga{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,td,nd),t.subVectors(nd,td)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dl=class extends ma{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Fs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ba=class extends as{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Dl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Bl=class extends ma{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},xa=class extends as{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},os=class extends ga{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ul=class extends ma{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fi=class extends as{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Ul}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ns=class extends as{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Hi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Al=new WeakMap,va=class extends Ti{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=vi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Al.has(a)===!0?(s&&s(Al.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){vi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e)}).catch(function(l){s&&s(l),Al.set(c,l),vi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});vi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var or=-90,cr=1,Vo=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(or,cr,e,t);s.layers=this.layers,this.add(s);let r=new sn(or,cr,e,t);r.layers=this.layers,this.add(r);let a=new sn(or,cr,e,t);a.layers=this.layers,this.add(a);let o=new sn(or,cr,e,t);o.layers=this.layers,this.add(o);let c=new sn(or,cr,e,t);c.layers=this.layers,this.add(c);let l=new sn(or,cr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Qo=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Wo=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Bt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Bt.multiplyQuaternionsFlat(e,a,e,t,e,n),Bt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},oh="\\[\\]\\.:\\/",Yp=new RegExp("["+oh+"]","g"),ch="[^"+oh+"]",jp="[^"+oh.replace("\\.","")+"]",Zp=/((?:WC+[\/:])*)/.source.replace("WC",ch),$p=/(WCOD+)?/.source.replace("WCOD",jp),em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),nm=new RegExp("^"+Zp+$p+em+tm+"$"),im=["material","materials","bones","map"],Nl=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yp,"")}static parseTrackName(e){let t=nm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Nl;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qo=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Ts,endingEnd:Ts};for(let l=0;l!==a;++l){let h=r[l].createInterpolant(null);o[l]=h,h.settings&&Object.assign(c,h.settings),h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Id,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Dd:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case Fc:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===Fd;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Rd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=As,s.endingEnd=As):(e?s.endingStart=this.zeroSlopeAtStart?As:Ts:s.endingStart=$r,t?s.endingEnd=this.zeroSlopeAtEnd?As:Ts:s.endingEnd=$r)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},sm=new Float32Array(1),Cr=class extends ci{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let d=s[u],f=d.name,g=h[f];if(g!==void 0)++g.referenceCount,a[u]=g;else{if(g=a[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}let _=t&&t._propertyBindings[u].binding.parsedPath;g=new Wo(Ot.create(n,f,_),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),a[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new da(new Float32Array(2),new Float32Array(2),1,sm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?rs.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Fc),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new qo(this,a,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?rs.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var id=new qe,_a=class{constructor(e,t,n=0,s=1/0){this.ray=new yi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):nt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return id.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(id),this}intersectObject(e,t=!0,n=[]){return Pl(e,this,n,t),n.sort(sd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Pl(e[s],this,n,t);return n.sort(sd),n}};function sd(i,e){return i.distance-e.distance}function Pl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Pl(r[a],e,t,!0)}}var cs=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ke("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},ya=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Et(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Et(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ll=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function lh(i,e,t,n){let s=rm(n);switch(t){case eh:return i*e;case us:return i*e/s.components*s.byteLength;case Zo:return i*e/s.components*s.byteLength;case ds:return i*e*2/s.components*s.byteLength;case $o:return i*e*2/s.components*s.byteLength;case th:return i*e*3/s.components*s.byteLength;case pn:return i*e*4/s.components*s.byteLength;case ec:return i*e*4/s.components*s.byteLength;case Ma:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Aa:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(e,8)/4;case tc:case ic:return Math.max(i,8)*Math.max(e,8)/2;case rc:case ac:case cc:case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oc:case Ca:case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Tc:case Ac:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Cc:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ra:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rm(i){switch(i){case kn:case Yl:return{byteLength:1,components:1};case Dr:case jl:case Zn:return{byteLength:2,components:1};case Yo:case jo:return{byteLength:2,components:4};case mi:case Jo:case Wn:return{byteLength:4,components:1};case Zl:case $l:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function bf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function cm(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hm=`#ifdef USE_ALPHAHASH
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
#endif`,um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sm=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,Bm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Um=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ym=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,tg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ag=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,og=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,cg=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ug=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vg=`#if defined( USE_POINTS_UV )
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
#endif`,_g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dg=`#ifdef USE_NORMALMAP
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
#endif`,Bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Xg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,Jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,$g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h0=`uniform sampler2D t2D;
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`#include <common>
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
}`,g0=`#if DEPTH_PACKING == 3200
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
}`,b0=`#define DISTANCE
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
}`,x0=`#define DISTANCE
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
void main () {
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`uniform float scale;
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
}`,S0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,M0=`uniform vec3 diffuse;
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
}`,T0=`#define LAMBERT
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
}`,A0=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,w0=`#define MATCAP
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
}`,C0=`#define MATCAP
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
}`,R0=`#define NORMAL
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
}`,I0=`#define NORMAL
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
}`,F0=`#define PHONG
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
}`,D0=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,B0=`#define STANDARD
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
}`,U0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,N0=`#define TOON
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
}`,P0=`#define TOON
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
}`,L0=`uniform float size;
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
}`,O0=`uniform vec3 diffuse;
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
}`,k0=`#include <common>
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
}`,G0=`uniform vec3 color;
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
}`,z0=`uniform float rotation;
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
}`,H0=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:lm,alphahash_pars_fragment:hm,alphamap_fragment:um,alphamap_pars_fragment:dm,alphatest_fragment:fm,alphatest_pars_fragment:pm,aomap_fragment:mm,aomap_pars_fragment:gm,batching_pars_vertex:bm,batching_vertex:xm,begin_vertex:vm,beginnormal_vertex:_m,bsdfs:ym,iridescence_fragment:Sm,bumpmap_pars_fragment:Em,clipping_planes_fragment:Mm,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:Am,clipping_planes_vertex:wm,color_fragment:Cm,color_pars_fragment:Rm,color_pars_vertex:Im,color_vertex:Fm,common:Dm,cube_uv_reflection_fragment:Bm,defaultnormal_vertex:Um,displacementmap_pars_vertex:Nm,displacementmap_vertex:Pm,emissivemap_fragment:Lm,emissivemap_pars_fragment:Om,colorspace_fragment:km,colorspace_pars_fragment:Gm,envmap_fragment:zm,envmap_common_pars_fragment:Hm,envmap_pars_fragment:Vm,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:tg,envmap_vertex:Wm,fog_vertex:qm,fog_pars_vertex:Km,fog_fragment:Xm,fog_pars_fragment:Jm,gradientmap_pars_fragment:Ym,lightmap_pars_fragment:jm,lights_lambert_fragment:Zm,lights_lambert_pars_fragment:$m,lights_pars_begin:eg,lights_toon_fragment:ng,lights_toon_pars_fragment:ig,lights_phong_fragment:sg,lights_phong_pars_fragment:rg,lights_physical_fragment:ag,lights_physical_pars_fragment:og,lights_fragment_begin:cg,lights_fragment_maps:lg,lights_fragment_end:hg,lightprobes_pars_fragment:ug,logdepthbuf_fragment:dg,logdepthbuf_pars_fragment:fg,logdepthbuf_pars_vertex:pg,logdepthbuf_vertex:mg,map_fragment:gg,map_pars_fragment:bg,map_particle_fragment:xg,map_particle_pars_fragment:vg,metalnessmap_fragment:_g,metalnessmap_pars_fragment:yg,morphinstance_vertex:Sg,morphcolor_vertex:Eg,morphnormal_vertex:Mg,morphtarget_pars_vertex:Tg,morphtarget_vertex:Ag,normal_fragment_begin:wg,normal_fragment_maps:Cg,normal_pars_fragment:Rg,normal_pars_vertex:Ig,normal_vertex:Fg,normalmap_pars_fragment:Dg,clearcoat_normal_fragment_begin:Bg,clearcoat_normal_fragment_maps:Ug,clearcoat_pars_fragment:Ng,iridescence_pars_fragment:Pg,opaque_fragment:Lg,packing:Og,premultiplied_alpha_fragment:kg,project_vertex:Gg,dithering_fragment:zg,dithering_pars_fragment:Hg,roughnessmap_fragment:Vg,roughnessmap_pars_fragment:Qg,shadowmap_pars_fragment:Wg,shadowmap_pars_vertex:qg,shadowmap_vertex:Kg,shadowmask_pars_fragment:Xg,skinbase_vertex:Jg,skinning_pars_vertex:Yg,skinning_vertex:jg,skinnormal_vertex:Zg,specularmap_fragment:$g,specularmap_pars_fragment:e0,tonemapping_fragment:t0,tonemapping_pars_fragment:n0,transmission_fragment:i0,transmission_pars_fragment:s0,uv_pars_fragment:r0,uv_pars_vertex:a0,uv_vertex:o0,worldpos_vertex:c0,background_vert:l0,background_frag:h0,backgroundCube_vert:u0,backgroundCube_frag:d0,cube_vert:f0,cube_frag:p0,depth_vert:m0,depth_frag:g0,distance_vert:b0,distance_frag:x0,equirect_vert:v0,equirect_frag:_0,linedashed_vert:y0,linedashed_frag:S0,meshbasic_vert:E0,meshbasic_frag:M0,meshlambert_vert:T0,meshlambert_frag:A0,meshmatcap_vert:w0,meshmatcap_frag:C0,meshnormal_vert:R0,meshnormal_frag:I0,meshphong_vert:F0,meshphong_frag:D0,meshphysical_vert:B0,meshphysical_frag:U0,meshtoon_vert:N0,meshtoon_frag:P0,points_vert:L0,points_frag:O0,shadow_vert:k0,shadow_frag:G0,sprite_vert:z0,sprite_frag:H0},Re={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Ci={basic:{uniforms:wn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:wn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:wn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:wn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:wn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:wn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:wn([Re.points,Re.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:wn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:wn([Re.common,Re.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:wn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:wn([Re.sprite,Re.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:wn([Re.common,Re.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:wn([Re.lights,Re.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Ci.physical={uniforms:wn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Pc={r:0,b:0,g:0},V0=new qe,xf=new lt;xf.set(-1,0,0,0,1,0,0,0,1);function Q0(i,e,t,n,s,r){let a=new Ge(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let E=b.backgroundBlurriness>0;S=e.get(S,E)}return S}function g(b){let S=!1,E=f(b);E===null?m(a,o):E&&E.isColor&&(m(E,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,S){let E=f(S);E&&(E.isCubeTexture||E.mapping===Ea)?(l===void 0&&(l=new Rt(new Mr(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:ks(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,M,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(V0.makeRotationFromEuler(S.backgroundRotation)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xf),l.material.toneMapped=St.getTransfer(E.colorSpace)!==kt,(h!==E||u!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=E,u=E.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Rt(new Tr(2,2),new bn({name:"BackgroundMaterial",uniforms:ks(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=St.getTransfer(E.colorSpace)!==kt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||u!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=E,u=E.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,S){b.getRGB(Pc,ah(i)),t.buffers.color.setClear(Pc.r,Pc.g,Pc.b,S,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:g,addToRenderList:_,dispose:p}}function W0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(F,B,Q,W,P){let z=!1,H=u(F,W,Q,B);r!==H&&(r=H,l(r.object)),z=f(F,W,Q,P),z&&g(F,W,Q,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,E(F,B,Q,W),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,B,Q,W){let P=W.wireframe===!0,z=n[B.id];z===void 0&&(z={},n[B.id]=z);let H=F.isInstancedMesh===!0?F.id:0,K=z[H];K===void 0&&(K={},z[H]=K);let se=K[Q.id];se===void 0&&(se={},K[Q.id]=se);let le=se[P];return le===void 0&&(le=d(c()),se[P]=le),le}function d(F){let B=[],Q=[],W=[];for(let P=0;P<t;P++)B[P]=0,Q[P]=0,W[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Q,attributeDivisors:W,object:F,attributes:{},index:null}}function f(F,B,Q,W){let P=r.attributes,z=B.attributes,H=0,K=Q.getAttributes();for(let se in K)if(K[se].location>=0){let ge=P[se],Fe=z[se];if(Fe===void 0&&(se==="instanceMatrix"&&F.instanceMatrix&&(Fe=F.instanceMatrix),se==="instanceColor"&&F.instanceColor&&(Fe=F.instanceColor)),ge===void 0||ge.attribute!==Fe||Fe&&ge.data!==Fe.data)return!0;H++}return r.attributesNum!==H||r.index!==W}function g(F,B,Q,W){let P={},z=B.attributes,H=0,K=Q.getAttributes();for(let se in K)if(K[se].location>=0){let ge=z[se];ge===void 0&&(se==="instanceMatrix"&&F.instanceMatrix&&(ge=F.instanceMatrix),se==="instanceColor"&&F.instanceColor&&(ge=F.instanceColor));let Fe={};Fe.attribute=ge,ge&&ge.data&&(Fe.data=ge.data),P[se]=Fe,H++}r.attributes=P,r.attributesNum=H,r.index=W}function _(){let F=r.newAttributes;for(let B=0,Q=F.length;B<Q;B++)F[B]=0}function m(F){p(F,0)}function p(F,B){let Q=r.newAttributes,W=r.enabledAttributes,P=r.attributeDivisors;Q[F]=1,W[F]===0&&(i.enableVertexAttribArray(F),W[F]=1),P[F]!==B&&(i.vertexAttribDivisor(F,B),P[F]=B)}function b(){let F=r.newAttributes,B=r.enabledAttributes;for(let Q=0,W=B.length;Q<W;Q++)B[Q]!==F[Q]&&(i.disableVertexAttribArray(Q),B[Q]=0)}function S(F,B,Q,W,P,z,H){H===!0?i.vertexAttribIPointer(F,B,Q,P,z):i.vertexAttribPointer(F,B,Q,W,P,z)}function E(F,B,Q,W){_();let P=W.attributes,z=Q.getAttributes(),H=B.defaultAttributeValues;for(let K in z){let se=z[K];if(se.location>=0){let le=P[K];if(le===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(le=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(le=F.instanceColor)),le!==void 0){let ge=le.normalized,Fe=le.itemSize,ht=e.get(le);if(ht===void 0)continue;let dt=ht.buffer,Ve=ht.type,$=ht.bytesPerElement,ve=Ve===i.INT||Ve===i.UNSIGNED_INT||le.gpuType===Jo;if(le.isInterleavedBufferAttribute){let ce=le.data,Oe=ce.stride,ze=le.offset;if(ce.isInstancedInterleavedBuffer){for(let Ae=0;Ae<se.locationSize;Ae++)p(se.location+Ae,ce.meshPerAttribute);F.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ae=0;Ae<se.locationSize;Ae++)m(se.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let Ae=0;Ae<se.locationSize;Ae++)S(se.location+Ae,Fe/se.locationSize,Ve,ge,Oe*$,(ze+Fe/se.locationSize*Ae)*$,ve)}else{if(le.isInstancedBufferAttribute){for(let ce=0;ce<se.locationSize;ce++)p(se.location+ce,le.meshPerAttribute);F.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ce=0;ce<se.locationSize;ce++)m(se.location+ce);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let ce=0;ce<se.locationSize;ce++)S(se.location+ce,Fe/se.locationSize,Ve,ge,Fe*$,Fe/se.locationSize*ce*$,ve)}}else if(H!==void 0){let ge=H[K];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(se.location,ge);break;case 3:i.vertexAttrib3fv(se.location,ge);break;case 4:i.vertexAttrib4fv(se.location,ge);break;default:i.vertexAttrib1fv(se.location,ge)}}}}b()}function T(){w();for(let F in n){let B=n[F];for(let Q in B){let W=B[Q];for(let P in W){let z=W[P];for(let H in z)h(z[H].object),delete z[H];delete W[P]}}delete n[F]}}function M(F){if(n[F.id]===void 0)return;let B=n[F.id];for(let Q in B){let W=B[Q];for(let P in W){let z=W[P];for(let H in z)h(z[H].object),delete z[H];delete W[P]}}delete n[F.id]}function C(F){for(let B in n){let Q=n[B];for(let W in Q){let P=Q[W];if(P[F.id]===void 0)continue;let z=P[F.id];for(let H in z)h(z[H].object),delete z[H];delete P[F.id]}}}function x(F){for(let B in n){let Q=n[B],W=F.isInstancedMesh===!0?F.id:0,P=Q[W];if(P!==void 0){for(let z in P){let H=P[z];for(let K in H)h(H[K].object),delete H[K];delete P[z]}delete Q[W],Object.keys(Q).length===0&&delete n[B]}}}function w(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:x,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function q0(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function K0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==pn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let x=C===Zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==kn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Wn&&!x)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:E,maxSamples:T,samples:M}}function X0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Yn,o=new lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,S=b*4,E=p.clippingState||null;c.value=E,E=h(g,d,S,f);for(let T=0;T!==S;++T)E[T]=t[T];p.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,E=f;S!==_;++S,E+=4)a.copy(u[S]).applyMatrix4(b,o),a.normal.toArray(m,E),m[E+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var fs=4,Xd=[.125,.215,.35,.446,.526,.582],zs=20,J0=256,Fa=new os,Jd=new Ge,hh=null,uh=0,dh=0,fh=!1,Y0=new I,Oc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Y0}=r;hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(hh,uh,dh),this._renderer.xr.enabled=fh,e.scissorTest=!1,Nr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ls||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:Zn,format:pn,colorSpace:Fn,depthBuffer:!1},s=Yd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=j0(r)),this._blurMaterial=$0(r,e,t),this._ggxMaterial=Z0(r,e,t)}return s}_compileMaterial(e){let t=new Rt(new Xt,e);this._renderer.compile(t,Fa)}_sceneToCubeUV(e,t,n,s,r){let c=new sn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Jd),u.toneMapping=pi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Rt(new Mr,new Vn({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,p=!1,b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,p=!0):(m.color.copy(Jd),p=!0);for(let S=0;S<6;S++){let E=S%3;E===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):E===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let T=this._cubeSize;Nr(s,E*T,S>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(_,c),u.render(e,c)}u.toneMapping=f,u.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ls||e.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Nr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Fa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),d=0+l*1.25,f=u*d,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-fs?n-g+fs:0),p=4*(this._cubeSize-_);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,Nr(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(o,Fa),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,Nr(e,m,p,3*_,2*_),s.setRenderTarget(e),s.render(o,Fa)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&nt("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=l;let d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*zs-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):zs;m>zs&&ke(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zs}`);let p=[],b=0;for(let C=0;C<zs;++C){let x=C/_,w=Math.exp(-x*x/2);p.push(w),C===0?b+=w:C<m&&(b+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let E=this._sizeLods[s],T=3*E*(s>S-fs?s-S+fs:0),M=4*(this._cubeSize-E);Nr(t,T,M,3*E,2*E),c.setRenderTarget(t),c.render(u,Fa)}};function j0(i){let e=[],t=[],n=[],s=i,r=i-fs+1+Xd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-fs?c=Xd[a-i+fs-1]:a===0&&(c=0),t.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*f),S=new Float32Array(m*g*f),E=new Float32Array(p*g*f);for(let M=0;M<f;M++){let C=M%3*2/3-1,x=M>2?0:-1,w=[C,x,0,C+2/3,x,0,C+2/3,x+1,0,C,x,0,C+2/3,x+1,0,C,x+1,0];b.set(w,_*g*M),S.set(d,m*g*M);let R=[M,M,M,M,M,M];E.set(R,p*g*M)}let T=new Xt;T.setAttribute("position",new jt(b,_)),T.setAttribute("uv",new jt(S,m)),T.setAttribute("faceIndex",new jt(E,p)),n.push(new Rt(T,null)),s>fs&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Yd(i,e,t){let n=new gn(i,e,t);return n.texture.mapping=Ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Z0(i,e,t){return new bn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:J0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:zc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function $0(i,e,t){let n=new Float32Array(zs),s=new I(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function jd(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Zd(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function zc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var kc=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mr(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Ai});r.uniforms.tEquirect.value=t;let a=new Rt(s,r),o=t.minFilter;return t.minFilter===Qn&&(t.minFilter=Ut),new Vo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function eb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ir||f===Ko)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new kc(g.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",l),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let f=d.mapping,g=f===Ir||f===Ko,_=f===ls||f===Ls;if(g||_){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Oc(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return g&&b&&b.height>0||_&&b&&c(b)?(n===null&&(n=new Oc(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Ir?d.mapping=ls:f===Ko&&(d.mapping=Ls),d}function c(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function tb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Co("WebGLRenderer: "+n+" extension not supported."),s}}}function nb(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(g===void 0)return;if(f!==null){let b=f.array;_=f.version;for(let S=0,E=b.length;S<E;S+=3){let T=b[S+0],M=b[S+1],C=b[S+2];d.push(T,M,M,C,C,T)}}else{let b=g.array;_=g.version;for(let S=0,E=b.length/3-1;S<E;S+=3){let T=S+0,M=S+1,C=S+2;d.push(T,M,M,C,C,T)}}let m=new(g.count>=65535?sa:ia)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function ib(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function sb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function rb(i,e,t){let n=new WeakMap,s=new Nt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let w=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let E=o.attributes.position.count*S,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let M=new Float32Array(E*T*4*u),C=new na(M,E,T,u);C.type=Wn,C.needsUpdate=!0;let x=S*4;for(let R=0;R<u;R++){let F=m[R],B=p[R],Q=b[R],W=E*T*4*R;for(let P=0;P<F.count;P++){let z=P*x;f===!0&&(s.fromBufferAttribute(F,P),M[W+z+0]=s.x,M[W+z+1]=s.y,M[W+z+2]=s.z,M[W+z+3]=0),g===!0&&(s.fromBufferAttribute(B,P),M[W+z+4]=s.x,M[W+z+5]=s.y,M[W+z+6]=s.z,M[W+z+7]=0),_===!0&&(s.fromBufferAttribute(Q,P),M[W+z+8]=s.x,M[W+z+9]=s.y,M[W+z+10]=s.z,M[W+z+11]=Q.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new it(E,T)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ab(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var ob={[Vl]:"LINEAR_TONE_MAPPING",[Ql]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[Sa]:"ACES_FILMIC_TONE_MAPPING",[Kl]:"AGX_TONE_MAPPING",[Xl]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function cb(i,e,t,n,s){let r=new gn(e,t,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new ki(e,t):void 0}),a=new gn(e,t,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),o=new Xt;o.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Gt([0,2,0,0,2,0],2));let c=new No({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new Rt(o,c),h=new os(-1,1,1,-1,0,1),u=null,d=null,f=!1,g,_=null,m=[],p=!1;this.setSize=function(b,S){r.setSize(b,S),a.setSize(b,S);for(let E=0;E<m.length;E++){let T=m[E];T.setSize&&T.setSize(b,S)}},this.setEffects=function(b){m=b,p=m.length>0&&m[0].isRenderPass===!0;let S=r.width,E=r.height;for(let T=0;T<m.length;T++){let M=m[T];M.setSize&&M.setSize(S,E)}},this.begin=function(b,S){if(f||b.toneMapping===pi&&m.length===0)return!1;if(_=S,S!==null){let E=S.width,T=S.height;(r.width!==E||r.height!==T)&&this.setSize(E,T)}return p===!1&&b.setRenderTarget(r),g=b.toneMapping,b.toneMapping=pi,!0},this.hasRenderPass=function(){return p},this.end=function(b,S){b.toneMapping=g,f=!0;let E=r,T=a;for(let M=0;M<m.length;M++){let C=m[M];if(C.enabled!==!1&&(C.render(b,T,E,S),C.needsSwap!==!1)){let x=E;E=T,T=x}}if(u!==b.outputColorSpace||d!==b.toneMapping){u=b.outputColorSpace,d=b.toneMapping,c.defines={},St.getTransfer(u)===kt&&(c.defines.SRGB_TRANSFER="");let M=ob[d];M&&(c.defines[M]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(_),b.render(l,h),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),c.dispose()}}var vf=new an,gh=new ki(1,1),_f=new na,yf=new mr,Sf=new la,$d=[],ef=[],tf=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function Lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=$d[s];if(r===void 0&&(r=new Float32Array(s),$d[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hc(i,e){let t=ef[e];t===void 0&&(t=new Int32Array(e),ef[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function fb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(ln(t,n))return;sf.set(n),i.uniformMatrix2fv(this.addr,!1,sf),hn(t,n)}}function pb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(ln(t,n))return;nf.set(n),i.uniformMatrix3fv(this.addr,!1,nf),hn(t,n)}}function mb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(ln(t,n))return;tf.set(n),i.uniformMatrix4fv(this.addr,!1,tf),hn(t,n)}}function gb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function xb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function _b(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function Sb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function Eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function Mb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(gh.compareFunction=t.isReversedDepthBuffer()?Uc:Bc,r=gh):r=vf,t.setTexture2D(e||r,s)}function Tb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||yf,s)}function Ab(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Sf,s)}function wb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_f,s)}function Cb(i){switch(i){case 5126:return lb;case 35664:return hb;case 35665:return ub;case 35666:return db;case 35674:return fb;case 35675:return pb;case 35676:return mb;case 5124:case 35670:return gb;case 35667:case 35671:return bb;case 35668:case 35672:return xb;case 35669:case 35673:return vb;case 5125:return _b;case 36294:return yb;case 36295:return Sb;case 36296:return Eb;case 35678:case 36198:case 36298:case 36306:case 35682:return Mb;case 35679:case 36299:case 36307:return Tb;case 35680:case 36300:case 36308:case 36293:return Ab;case 36289:case 36303:case 36311:case 36292:return wb}}function Rb(i,e){i.uniform1fv(this.addr,e)}function Ib(i,e){let t=Lr(e,this.size,2);i.uniform2fv(this.addr,t)}function Fb(i,e){let t=Lr(e,this.size,3);i.uniform3fv(this.addr,t)}function Db(i,e){let t=Lr(e,this.size,4);i.uniform4fv(this.addr,t)}function Bb(i,e){let t=Lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ub(i,e){let t=Lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Nb(i,e){let t=Lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Pb(i,e){i.uniform1iv(this.addr,e)}function Lb(i,e){i.uniform2iv(this.addr,e)}function Ob(i,e){i.uniform3iv(this.addr,e)}function kb(i,e){i.uniform4iv(this.addr,e)}function Gb(i,e){i.uniform1uiv(this.addr,e)}function zb(i,e){i.uniform2uiv(this.addr,e)}function Hb(i,e){i.uniform3uiv(this.addr,e)}function Vb(i,e){i.uniform4uiv(this.addr,e)}function Qb(i,e,t){let n=this.cache,s=e.length,r=Hc(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=gh:a=vf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Wb(i,e,t){let n=this.cache,s=e.length,r=Hc(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||yf,r[a])}function qb(i,e,t){let n=this.cache,s=e.length,r=Hc(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Sf,r[a])}function Kb(i,e,t){let n=this.cache,s=e.length,r=Hc(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||_f,r[a])}function Xb(i){switch(i){case 5126:return Rb;case 35664:return Ib;case 35665:return Fb;case 35666:return Db;case 35674:return Bb;case 35675:return Ub;case 35676:return Nb;case 5124:case 35670:return Pb;case 35667:case 35671:return Lb;case 35668:case 35672:return Ob;case 35669:case 35673:return kb;case 5125:return Gb;case 36294:return zb;case 36295:return Hb;case 36296:return Vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Qb;case 35679:case 36299:case 36307:return Wb;case 35680:case 36300:case 36308:case 36293:return qb;case 36289:case 36303:case 36311:case 36292:return Kb}}var bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cb(t.type)}},xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xb(t.type)}},vh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function rf(i,e){i.seq.push(e),i.map[e.id]=e}function Jb(i,e,t){let n=i.name,s=n.length;for(ph.lastIndex=0;;){let r=ph.exec(n),a=ph.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){rf(t,l===void 0?new bh(o,i,e):new xh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new vh(o),rf(t,u)),t=u}}}var Pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Jb(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function af(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Yb=37297,jb=0;function Zb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var of=new lt;function $b(i){St._getMatrix(of,St.workingColorSpace,i);let e=`mat3( ${of.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case ea:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Zb(i.getShaderSource(e),o)}else return r}function ex(i,e){let t=$b(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var tx={[Vl]:"Linear",[Ql]:"Reinhard",[Wl]:"Cineon",[Sa]:"ACESFilmic",[Kl]:"AgX",[Xl]:"Neutral",[ql]:"Custom"};function nx(i,e){let t=tx[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lc=new I;function ix(){St.getLuminanceCoefficients(Lc);let i=Lc.x.toFixed(4),e=Lc.y.toFixed(4),t=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function rx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ax(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ba(i){return i!==""}function lf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(i){return i.replace(ox,lx)}var cx=new Map;function lx(i,e){let t=$e[e];if(t===void 0){let n=cx.get(e);if(n!==void 0)t=$e[n],ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _h(t)}var hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(i){return i.replace(hx,ux)}function ux(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function df(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var dx={[Ps]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function fx(i){return dx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var px={[ls]:"ENVMAP_TYPE_CUBE",[Ls]:"ENVMAP_TYPE_CUBE",[Ea]:"ENVMAP_TYPE_CUBE_UV"};function mx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":px[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var gx={[Ls]:"ENVMAP_MODE_REFRACTION"};function bx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xx={[Hl]:"ENVMAP_BLENDING_MULTIPLY",[Ad]:"ENVMAP_BLENDING_MIX",[wd]:"ENVMAP_BLENDING_ADD"};function vx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xx[i.combine]||"ENVMAP_BLENDING_NONE"}function _x(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function yx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=fx(t),l=mx(t),h=bx(t),u=vx(t),d=_x(t),f=sx(t),g=rx(r),_=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ba).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ba).join(`
`),p.length>0&&(p+=`
`)):(m=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),p=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?$e.tonemapping_pars_fragment:"",t.toneMapping!==pi?nx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,ex("linearToOutputTexel",t.outputColorSpace),ix(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ba).join(`
`)),a=_h(a),a=lf(a,t),a=hf(a,t),o=_h(o),o=lf(o,t),o=hf(o,t),a=uf(a),o=uf(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=b+m+a,E=b+p+o,T=af(s,s.VERTEX_SHADER,S),M=af(s,s.FRAGMENT_SHADER,E);s.attachShader(_,T),s.attachShader(_,M),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(F){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(_)||"",Q=s.getShaderInfoLog(T)||"",W=s.getShaderInfoLog(M)||"",P=B.trim(),z=Q.trim(),H=W.trim(),K=!0,se=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,M);else{let le=cf(s,T,"vertex"),ge=cf(s,M,"fragment");nt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+P+`
`+le+`
`+ge)}else P!==""?ke("WebGLProgram: Program Info Log:",P):(z===""||H==="")&&(se=!1);se&&(F.diagnostics={runnable:K,programLog:P,vertexShader:{log:z,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(T),s.deleteShader(M),x=new Pr(s,_),w=ax(s,_)}let x;this.getUniforms=function(){return x===void 0&&C(this),x};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(_,Yb)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=M,this}var Sx=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sh(e),t.set(e,n)),n}},Sh=class{constructor(e){this.id=Sx++,this.code=e,this.usedTimes=0}};function Ex(i){return i===ds||i===Ca||i===Ra}function Mx(i,e,t,n,s,r){let a=new gr,o=new yh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return c.add(x),x===0?"uv":`uv${x}`}function _(x,w,R,F,B,Q){let W=F.fog,P=B.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?F.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,K=e.get(x.envMap||z,H),se=K&&K.mapping===Ea?K.image.height:null,le=f[x.type];x.precision!==null&&(d=n.getMaxPrecision(x.precision),d!==x.precision&&ke("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let ge=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Fe=ge!==void 0?ge.length:0,ht=0;P.morphAttributes.position!==void 0&&(ht=1),P.morphAttributes.normal!==void 0&&(ht=2),P.morphAttributes.color!==void 0&&(ht=3);let dt,Ve,$,ve;if(le){let he=Ci[le];dt=he.vertexShader,Ve=he.fragmentShader}else dt=x.vertexShader,Ve=x.fragmentShader,o.update(x),$=o.getVertexShaderID(x),ve=o.getFragmentShaderID(x);let ce=i.getRenderTarget(),Oe=i.state.buffers.depth.getReversed(),ze=B.isInstancedMesh===!0,Ae=B.isBatchedMesh===!0,ft=!!x.map,st=!!x.matcap,pt=!!K,Be=!!x.aoMap,Ke=!!x.lightMap,It=!!x.bumpMap,wt=!!x.normalMap,Jt=!!x.displacementMap,L=!!x.emissiveMap,Wt=!!x.metalnessMap,at=!!x.roughnessMap,Ct=x.anisotropy>0,j=x.clearcoat>0,Qe=x.dispersion>0,A=x.iridescence>0,v=x.sheen>0,O=x.transmission>0,Z=Ct&&!!x.anisotropyMap,ie=j&&!!x.clearcoatMap,oe=j&&!!x.clearcoatNormalMap,ue=j&&!!x.clearcoatRoughnessMap,X=A&&!!x.iridescenceMap,ee=A&&!!x.iridescenceThicknessMap,be=v&&!!x.sheenColorMap,Ie=v&&!!x.sheenRoughnessMap,_e=!!x.specularMap,pe=!!x.specularColorMap,Ye=!!x.specularIntensityMap,et=O&&!!x.transmissionMap,vt=O&&!!x.thicknessMap,N=!!x.gradientMap,me=!!x.alphaMap,te=x.alphaTest>0,Te=!!x.alphaHash,xe=!!x.extensions,re=pi;x.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(re=i.toneMapping);let J={shaderID:le,shaderType:x.type,shaderName:x.name,vertexShader:dt,fragmentShader:Ve,defines:x.defines,customVertexShaderID:$,customFragmentShaderID:ve,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Ae,batchingColor:Ae&&B._colorsTexture!==null,instancing:ze,instancingColor:ze&&B.instanceColor!==null,instancingMorph:ze&&B.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ft,matcap:st,envMap:pt,envMapMode:pt&&K.mapping,envMapCubeUVHeight:se,aoMap:Be,lightMap:Ke,bumpMap:It,normalMap:wt,displacementMap:Jt,emissiveMap:L,normalMapObjectSpace:wt&&x.normalMapType===Ud,normalMapTangentSpace:wt&&x.normalMapType===Dc,packedNormalMap:wt&&x.normalMapType===Dc&&Ex(x.normalMap.format),metalnessMap:Wt,roughnessMap:at,anisotropy:Ct,anisotropyMap:Z,clearcoat:j,clearcoatMap:ie,clearcoatNormalMap:oe,clearcoatRoughnessMap:ue,dispersion:Qe,iridescence:A,iridescenceMap:X,iridescenceThicknessMap:ee,sheen:v,sheenColorMap:be,sheenRoughnessMap:Ie,specularMap:_e,specularColorMap:pe,specularIntensityMap:Ye,transmission:O,transmissionMap:et,thicknessMap:vt,gradientMap:N,opaque:x.transparent===!1&&x.blending===ws&&x.alphaToCoverage===!1,alphaMap:me,alphaTest:te,alphaHash:Te,combine:x.combine,mapUv:ft&&g(x.map.channel),aoMapUv:Be&&g(x.aoMap.channel),lightMapUv:Ke&&g(x.lightMap.channel),bumpMapUv:It&&g(x.bumpMap.channel),normalMapUv:wt&&g(x.normalMap.channel),displacementMapUv:Jt&&g(x.displacementMap.channel),emissiveMapUv:L&&g(x.emissiveMap.channel),metalnessMapUv:Wt&&g(x.metalnessMap.channel),roughnessMapUv:at&&g(x.roughnessMap.channel),anisotropyMapUv:Z&&g(x.anisotropyMap.channel),clearcoatMapUv:ie&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:oe&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:be&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&g(x.sheenRoughnessMap.channel),specularMapUv:_e&&g(x.specularMap.channel),specularColorMapUv:pe&&g(x.specularColorMap.channel),specularIntensityMapUv:Ye&&g(x.specularIntensityMap.channel),transmissionMapUv:et&&g(x.transmissionMap.channel),thicknessMapUv:vt&&g(x.thicknessMap.channel),alphaMapUv:me&&g(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(wt||Ct),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!P.attributes.uv&&(ft||me),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&wt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Oe,skinning:B.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Fe,morphTextureStride:ht,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:Q.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:ft&&x.map.isVideoTexture===!0&&St.getTransfer(x.map.colorSpace)===kt,decodeVideoTextureEmissive:L&&x.emissiveMap.isVideoTexture===!0&&St.getTransfer(x.emissiveMap.colorSpace)===kt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Zt,flipSided:x.side===xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:xe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&x.extensions.multiDraw===!0||Ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return J.vertexUv1s=c.has(1),J.vertexUv2s=c.has(2),J.vertexUv3s=c.has(3),c.clear(),J}function m(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(w,x),b(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function b(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),x.push(a.mask)}function S(x){let w=f[x.type],R;if(w){let F=Ci[w];R=Gs.clone(F.uniforms)}else R=x.uniforms;return R}function E(x,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new yx(i,w,x,s),l.push(R),h.set(w,R)),R}function T(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function C(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:S,acquireProgram:E,releaseProgram:T,releaseShaderCache:M,programs:l,dispose:C}}function Tx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ax(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ff(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,m,p){let b=i[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},i[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=g,b.materialVariant=a(d),b.groupOrder=_,b.renderOrder=d.renderOrder,b.z=m,b.group=p),e++,b}function c(d,f,g,_,m,p){let b=o(d,f,g,_,m,p);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):t.push(b)}function l(d,f,g,_,m,p){let b=o(d,f,g,_,m,p);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function h(d,f){t.length>1&&t.sort(d||Ax),n.length>1&&n.sort(f||ff),s.length>1&&s.sort(f||ff)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function wx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new pf,i.set(n,[a])):s>=r.length?(a=new pf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ge};break;case"SpotLight":t={position:new I,direction:new I,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function Rx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ix=0;function Fx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Dx(i){let e=new Cx,t=Rx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new qe,a=new qe;function o(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,b=0,S=0,E=0,T=0,M=0,C=0;l.sort(Fx);for(let w=0,R=l.length;w<R;w++){let F=l[w],B=F.color,Q=F.intensity,W=F.distance,P=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ds?P=F.shadow.map.texture:P=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=B.r*Q,u+=B.g*Q,d+=B.b*Q;else if(F.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(F.sh.coefficients[z],Q);C++}else if(F.isDirectionalLight){let z=e.get(F);if(z.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let H=F.shadow,K=t.get(F);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,n.directionalShadow[f]=K,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=F.shadow.matrix,b++}n.directional[f]=z,f++}else if(F.isSpotLight){let z=e.get(F);z.position.setFromMatrixPosition(F.matrixWorld),z.color.copy(B).multiplyScalar(Q),z.distance=W,z.coneCos=Math.cos(F.angle),z.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),z.decay=F.decay,n.spot[_]=z;let H=F.shadow;if(F.map&&(n.spotLightMap[T]=F.map,T++,H.updateMatrices(F),F.castShadow&&M++),n.spotLightMatrix[_]=H.matrix,F.castShadow){let K=t.get(F);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,n.spotShadow[_]=K,n.spotShadowMap[_]=P,E++}_++}else if(F.isRectAreaLight){let z=e.get(F);z.color.copy(B).multiplyScalar(Q),z.halfWidth.set(F.width*.5,0,0),z.halfHeight.set(0,F.height*.5,0),n.rectArea[m]=z,m++}else if(F.isPointLight){let z=e.get(F);if(z.color.copy(F.color).multiplyScalar(F.intensity),z.distance=F.distance,z.decay=F.decay,F.castShadow){let H=F.shadow,K=t.get(F);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,K.shadowCameraNear=H.camera.near,K.shadowCameraFar=H.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=F.shadow.matrix,S++}n.point[g]=z,g++}else if(F.isHemisphereLight){let z=e.get(F);z.skyColor.copy(F.color).multiplyScalar(Q),z.groundColor.copy(F.groundColor).multiplyScalar(Q),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let x=n.hash;(x.directionalLength!==f||x.pointLength!==g||x.spotLength!==_||x.rectAreaLength!==m||x.hemiLength!==p||x.numDirectionalShadows!==b||x.numPointShadows!==S||x.numSpotShadows!==E||x.numSpotMaps!==T||x.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=E+T-M,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=C,x.directionalLength=f,x.pointLength=g,x.spotLength=_,x.rectAreaLength=m,x.hemiLength=p,x.numDirectionalShadows=b,x.numPointShadows=S,x.numSpotShadows=E,x.numSpotMaps=T,x.numLightProbes=C,n.version=Ix++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let S=l[p];if(S.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(S.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let E=n.hemi[_];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function mf(i){let e=new Dx(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){t.push(d)}function o(d){n.push(d)}function c(d){s.push(d)}function l(){e.setup(t)}function h(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function Bx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new mf(i),e.set(s,[o])):r>=a.length?(o=new mf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Px=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Lx=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],gf=new qe,Da=new I,mh=new I;function Ox(i,e,t){let n=new ss,s=new it,r=new it,a=new Nt,o=new Ar,c=new Po,l={},h=t.maxTextureSize,u={[ai]:xn,[xn]:ai,[Zt]:Zt},d=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Ux,fragmentShader:Nx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Xt;g.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Rt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let p=this.type;this.render=function(M,C,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===od&&(ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ps);let w=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ai),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let Q=p!==this.type;Q&&C.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(P=>P.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,P=M.length;W<P;W++){let z=M[W],H=z.shadow;if(H===void 0){ke("WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let K=H.getFrameExtents();s.multiply(K),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,H.mapSize.y=r.y));let se=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=se,H.map===null||Q===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Rr){if(z.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new gn(s.x,s.y,{format:ds,type:Zn,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),H.map.texture.name=z.name+".shadowMap",H.map.depthTexture=new ki(s.x,s.y,Wn),H.map.depthTexture.name=z.name+".shadowMapDepth",H.map.depthTexture.format=_i,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=rn,H.map.depthTexture.magFilter=rn}else z.isPointLight?(H.map=new kc(s.x),H.map.depthTexture=new Bo(s.x,mi)):(H.map=new gn(s.x,s.y),H.map.depthTexture=new ki(s.x,s.y,mi)),H.map.depthTexture.name=z.name+".shadowMap",H.map.depthTexture.format=_i,this.type===Ps?(H.map.depthTexture.compareFunction=se?Uc:Bc,H.map.depthTexture.minFilter=Ut,H.map.depthTexture.magFilter=Ut):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=rn,H.map.depthTexture.magFilter=rn);H.camera.updateProjectionMatrix()}let le=H.map.isWebGLCubeRenderTarget?6:1;for(let ge=0;ge<le;ge++){if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(H.map),i.clear());let Fe=H.getViewport(ge);a.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),B.viewport(a)}if(z.isPointLight){let Fe=H.camera,ht=H.matrix,dt=z.distance||Fe.far;dt!==Fe.far&&(Fe.far=dt,Fe.updateProjectionMatrix()),Da.setFromMatrixPosition(z.matrixWorld),Fe.position.copy(Da),mh.copy(Fe.position),mh.add(Px[ge]),Fe.up.copy(Lx[ge]),Fe.lookAt(mh),Fe.updateMatrixWorld(),ht.makeTranslation(-Da.x,-Da.y,-Da.z),gf.multiplyMatrices(Fe.projectionMatrix,Fe.matrixWorldInverse),H._frustum.setFromProjectionMatrix(gf,Fe.coordinateSystem,Fe.reversedDepth)}else H.updateMatrices(z);n=H.getFrustum(),E(C,x,H.camera,z,this.type)}H.isPointLightShadow!==!0&&this.type===Rr&&b(H,x),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,R,F)};function b(M,C){let x=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new gn(s.x,s.y,{format:ds,type:Zn})),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(C,null,x,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(C,null,x,f,_,null)}function S(M,C,x,w){let R=null,F=x.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)R=F;else if(R=x.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let B=R.uuid,Q=C.uuid,W=l[B];W===void 0&&(W={},l[B]=W);let P=W[Q];P===void 0&&(P=R.clone(),W[Q]=P,C.addEventListener("dispose",T)),R=P}if(R.visible=C.visible,R.wireframe=C.wireframe,w===Rr?R.side=C.shadowSide!==null?C.shadowSide:C.side:R.side=C.shadowSide!==null?C.shadowSide:u[C.side],R.alphaMap=C.alphaMap,R.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,R.map=C.map,R.clipShadows=C.clipShadows,R.clippingPlanes=C.clippingPlanes,R.clipIntersection=C.clipIntersection,R.displacementMap=C.displacementMap,R.displacementScale=C.displacementScale,R.displacementBias=C.displacementBias,R.wireframeLinewidth=C.wireframeLinewidth,R.linewidth=C.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=i.properties.get(R);B.light=x}return R}function E(M,C,x,w,R){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===Rr)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,M.matrixWorld);let Q=e.update(M),W=M.material;if(Array.isArray(W)){let P=Q.groups;for(let z=0,H=P.length;z<H;z++){let K=P[z],se=W[K.materialIndex];if(se&&se.visible){let le=S(M,se,w,R);M.onBeforeShadow(i,M,C,x,Q,le,K),i.renderBufferDirect(x,null,Q,le,M,K),M.onAfterShadow(i,M,C,x,Q,le,K)}}}else if(W.visible){let P=S(M,W,w,R);M.onBeforeShadow(i,M,C,x,Q,P,null),i.renderBufferDirect(x,null,Q,P,M,null),M.onAfterShadow(i,M,C,x,Q,P,null)}}let B=M.children;for(let Q=0,W=B.length;Q<W;Q++)E(B[Q],C,x,w,R)}function T(M){M.target.removeEventListener("dispose",T);for(let x in l){let w=l[x],R=M.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function kx(i,e){function t(){let N=!1,me=new Nt,te=null,Te=new Nt(0,0,0,0);return{setMask:function(xe){te!==xe&&!N&&(i.colorMask(xe,xe,xe,xe),te=xe)},setLocked:function(xe){N=xe},setClear:function(xe,re,J,he,Ue){Ue===!0&&(xe*=he,re*=he,J*=he),me.set(xe,re,J,he),Te.equals(me)===!1&&(i.clearColor(xe,re,J,he),Te.copy(me))},reset:function(){N=!1,te=null,Te.set(-1,0,0,0)}}}function n(){let N=!1,me=!1,te=null,Te=null,xe=null;return{setReversed:function(re){if(me!==re){let J=e.get("EXT_clip_control");re?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),me=re;let he=xe;xe=null,this.setClear(he)}},getReversed:function(){return me},setTest:function(re){re?ce(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(re){te!==re&&!N&&(i.depthMask(re),te=re)},setFunc:function(re){if(me&&(re=Qd[re]),Te!==re){switch(re){case _o:i.depthFunc(i.NEVER);break;case yo:i.depthFunc(i.ALWAYS);break;case So:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case Eo:i.depthFunc(i.EQUAL);break;case Mo:i.depthFunc(i.GEQUAL);break;case To:i.depthFunc(i.GREATER);break;case Ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=re}},setLocked:function(re){N=re},setClear:function(re){xe!==re&&(xe=re,me&&(re=1-re),i.clearDepth(re))},reset:function(){N=!1,te=null,Te=null,xe=null,me=!1}}}function s(){let N=!1,me=null,te=null,Te=null,xe=null,re=null,J=null,he=null,Ue=null;return{setTest:function(Me){N||(Me?ce(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Me){me!==Me&&!N&&(i.stencilMask(Me),me=Me)},setFunc:function(Me,Xe,je){(te!==Me||Te!==Xe||xe!==je)&&(i.stencilFunc(Me,Xe,je),te=Me,Te=Xe,xe=je)},setOp:function(Me,Xe,je){(re!==Me||J!==Xe||he!==je)&&(i.stencilOp(Me,Xe,je),re=Me,J=Xe,he=je)},setLocked:function(Me){N=Me},setClear:function(Me){Ue!==Me&&(i.clearStencil(Me),Ue=Me)},reset:function(){N=!1,me=null,te=null,Te=null,xe=null,re=null,J=null,he=null,Ue=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,b=null,S=null,E=null,T=null,M=null,C=null,x=new Ge(0,0,0),w=0,R=!1,F=null,B=null,Q=null,W=null,P=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,se=i.getParameter(i.VERSION);se.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(se)[1]),H=K>=1):se.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),H=K>=2);let le=null,ge={},Fe=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),dt=new Nt().fromArray(Fe),Ve=new Nt().fromArray(ht);function $(N,me,te,Te){let xe=new Uint8Array(4),re=i.createTexture();i.bindTexture(N,re),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let J=0;J<te;J++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(me+J,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return re}let ve={};ve[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(Cs),It(!1),wt(Ol),ce(i.CULL_FACE),Be(Ai);function ce(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Oe(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ze(N,me){return d[N]!==me?(i.bindFramebuffer(N,me),d[N]=me,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=me),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Ae(N,me){let te=g,Te=!1;if(N){te=f.get(me),te===void 0&&(te=[],f.set(me,te));let xe=N.textures;if(te.length!==xe.length||te[0]!==i.COLOR_ATTACHMENT0){for(let re=0,J=xe.length;re<J;re++)te[re]=i.COLOR_ATTACHMENT0+re;te.length=xe.length,Te=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,Te=!0);Te&&i.drawBuffers(te)}function ft(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let st={[is]:i.FUNC_ADD,[ld]:i.FUNC_SUBTRACT,[hd]:i.FUNC_REVERSE_SUBTRACT};st[ud]=i.MIN,st[dd]=i.MAX;let pt={[fd]:i.ZERO,[pd]:i.ONE,[md]:i.SRC_COLOR,[xo]:i.SRC_ALPHA,[yd]:i.SRC_ALPHA_SATURATE,[vd]:i.DST_COLOR,[bd]:i.DST_ALPHA,[gd]:i.ONE_MINUS_SRC_COLOR,[vo]:i.ONE_MINUS_SRC_ALPHA,[_d]:i.ONE_MINUS_DST_COLOR,[xd]:i.ONE_MINUS_DST_ALPHA,[Sd]:i.CONSTANT_COLOR,[Ed]:i.ONE_MINUS_CONSTANT_COLOR,[Md]:i.CONSTANT_ALPHA,[Td]:i.ONE_MINUS_CONSTANT_ALPHA};function Be(N,me,te,Te,xe,re,J,he,Ue,Me){if(N===Ai){m===!0&&(Oe(i.BLEND),m=!1);return}if(m===!1&&(ce(i.BLEND),m=!0),N!==cd){if(N!==p||Me!==R){if((b!==is||T!==is)&&(i.blendEquation(i.FUNC_ADD),b=is,T=is),Me)switch(N){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFunc(i.ONE,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",N);break}else switch(N){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gl:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",N);break}S=null,E=null,M=null,C=null,x.set(0,0,0),w=0,p=N,R=Me}return}xe=xe||me,re=re||te,J=J||Te,(me!==b||xe!==T)&&(i.blendEquationSeparate(st[me],st[xe]),b=me,T=xe),(te!==S||Te!==E||re!==M||J!==C)&&(i.blendFuncSeparate(pt[te],pt[Te],pt[re],pt[J]),S=te,E=Te,M=re,C=J),(he.equals(x)===!1||Ue!==w)&&(i.blendColor(he.r,he.g,he.b,Ue),x.copy(he),w=Ue),p=N,R=!1}function Ke(N,me){N.side===Zt?Oe(i.CULL_FACE):ce(i.CULL_FACE);let te=N.side===xn;me&&(te=!te),It(te),N.blending===ws&&N.transparent===!1?Be(Ai):Be(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Te=N.stencilWrite;o.setTest(Te),Te&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),L(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(N){F!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),F=N)}function wt(N){N!==rd?(ce(i.CULL_FACE),N!==B&&(N===Ol?i.cullFace(i.BACK):N===ad?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),B=N}function Jt(N){N!==Q&&(H&&i.lineWidth(N),Q=N)}function L(N,me,te){N?(ce(i.POLYGON_OFFSET_FILL),(W!==me||P!==te)&&(W=me,P=te,a.getReversed()&&(me=-me),i.polygonOffset(me,te))):Oe(i.POLYGON_OFFSET_FILL)}function Wt(N){N?ce(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function at(N){N===void 0&&(N=i.TEXTURE0+z-1),le!==N&&(i.activeTexture(N),le=N)}function Ct(N,me,te){te===void 0&&(le===null?te=i.TEXTURE0+z-1:te=le);let Te=ge[te];Te===void 0&&(Te={type:void 0,texture:void 0},ge[te]=Te),(Te.type!==N||Te.texture!==me)&&(le!==te&&(i.activeTexture(te),le=te),i.bindTexture(N,me||ve[N]),Te.type=N,Te.texture=me)}function j(){let N=ge[le];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Qe(){try{i.compressedTexImage2D(...arguments)}catch(N){nt("WebGLState:",N)}}function A(){try{i.compressedTexImage3D(...arguments)}catch(N){nt("WebGLState:",N)}}function v(){try{i.texSubImage2D(...arguments)}catch(N){nt("WebGLState:",N)}}function O(){try{i.texSubImage3D(...arguments)}catch(N){nt("WebGLState:",N)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(N){nt("WebGLState:",N)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(N){nt("WebGLState:",N)}}function oe(){try{i.texStorage2D(...arguments)}catch(N){nt("WebGLState:",N)}}function ue(){try{i.texStorage3D(...arguments)}catch(N){nt("WebGLState:",N)}}function X(){try{i.texImage2D(...arguments)}catch(N){nt("WebGLState:",N)}}function ee(){try{i.texImage3D(...arguments)}catch(N){nt("WebGLState:",N)}}function be(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function Ie(N,me){u[N]!==me&&(i.pixelStorei(N,me),u[N]=me)}function _e(N){dt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),dt.copy(N))}function pe(N){Ve.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Ve.copy(N))}function Ye(N,me){let te=l.get(me);te===void 0&&(te=new WeakMap,l.set(me,te));let Te=te.get(N);Te===void 0&&(Te=i.getUniformBlockIndex(me,N.name),te.set(N,Te))}function et(N,me){let Te=l.get(me).get(N);c.get(me)!==Te&&(i.uniformBlockBinding(me,Te,N.__bindingPointIndex),c.set(me,Te))}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},le=null,ge={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,b=null,S=null,E=null,T=null,M=null,C=null,x=new Ge(0,0,0),w=0,R=!1,F=null,B=null,Q=null,W=null,P=null,dt.set(0,0,i.canvas.width,i.canvas.height),Ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Oe,bindFramebuffer:ze,drawBuffers:Ae,useProgram:ft,setBlending:Be,setMaterial:Ke,setFlipSided:It,setCullFace:wt,setLineWidth:Jt,setPolygonOffset:L,setScissorTest:Wt,activeTexture:at,bindTexture:Ct,unbindTexture:j,compressedTexImage2D:Qe,compressedTexImage3D:A,texImage2D:X,texImage3D:ee,pixelStorei:Ie,getParameter:be,updateUBOMapping:Ye,uniformBlockBinding:et,texStorage2D:oe,texStorage3D:ue,texSubImage2D:v,texSubImage3D:O,compressedTexSubImage2D:Z,compressedTexSubImage3D:ie,scissor:_e,viewport:pe,reset:vt}}function Gx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,h=new WeakMap,u=new Set,d,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,v){return g?new OffscreenCanvas(A,v):dr("canvas")}function m(A,v,O){let Z=1,ie=Qe(A);if((ie.width>O||ie.height>O)&&(Z=O/Math.max(ie.width,ie.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let oe=Math.floor(Z*ie.width),ue=Math.floor(Z*ie.height);d===void 0&&(d=_(oe,ue));let X=v?_(oe,ue):d;return X.width=oe,X.height=ue,X.getContext("2d").drawImage(A,0,0,oe,ue),ke("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+oe+"x"+ue+")."),X}else return"data"in A&&ke("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function p(A){return A.generateMipmaps}function b(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,v,O,Z,ie,oe=!1){if(A!==null){if(i[A]!==void 0)return i[A];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ue;Z&&(ue=e.get("EXT_texture_norm16"),ue||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=v;if(v===i.RED&&(O===i.FLOAT&&(X=i.R32F),O===i.HALF_FLOAT&&(X=i.R16F),O===i.UNSIGNED_BYTE&&(X=i.R8),O===i.UNSIGNED_SHORT&&ue&&(X=ue.R16_EXT),O===i.SHORT&&ue&&(X=ue.R16_SNORM_EXT)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.R8UI),O===i.UNSIGNED_SHORT&&(X=i.R16UI),O===i.UNSIGNED_INT&&(X=i.R32UI),O===i.BYTE&&(X=i.R8I),O===i.SHORT&&(X=i.R16I),O===i.INT&&(X=i.R32I)),v===i.RG&&(O===i.FLOAT&&(X=i.RG32F),O===i.HALF_FLOAT&&(X=i.RG16F),O===i.UNSIGNED_BYTE&&(X=i.RG8),O===i.UNSIGNED_SHORT&&ue&&(X=ue.RG16_EXT),O===i.SHORT&&ue&&(X=ue.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RG8UI),O===i.UNSIGNED_SHORT&&(X=i.RG16UI),O===i.UNSIGNED_INT&&(X=i.RG32UI),O===i.BYTE&&(X=i.RG8I),O===i.SHORT&&(X=i.RG16I),O===i.INT&&(X=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGB8UI),O===i.UNSIGNED_SHORT&&(X=i.RGB16UI),O===i.UNSIGNED_INT&&(X=i.RGB32UI),O===i.BYTE&&(X=i.RGB8I),O===i.SHORT&&(X=i.RGB16I),O===i.INT&&(X=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),O===i.UNSIGNED_INT&&(X=i.RGBA32UI),O===i.BYTE&&(X=i.RGBA8I),O===i.SHORT&&(X=i.RGBA16I),O===i.INT&&(X=i.RGBA32I)),v===i.RGB&&(O===i.UNSIGNED_SHORT&&ue&&(X=ue.RGB16_EXT),O===i.SHORT&&ue&&(X=ue.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),v===i.RGBA){let ee=oe?ea:St.getTransfer(ie);O===i.FLOAT&&(X=i.RGBA32F),O===i.HALF_FLOAT&&(X=i.RGBA16F),O===i.UNSIGNED_BYTE&&(X=ee===kt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ue&&(X=ue.RGBA16_EXT),O===i.SHORT&&ue&&(X=ue.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function T(A,v){let O;return A?v===null||v===mi||v===Br?O=i.DEPTH24_STENCIL8:v===Wn?O=i.DEPTH32F_STENCIL8:v===Dr&&(O=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===mi||v===Br?O=i.DEPTH_COMPONENT24:v===Wn?O=i.DEPTH_COMPONENT32F:v===Dr&&(O=i.DEPTH_COMPONENT16),O}function M(A,v){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==rn&&A.minFilter!==Ut?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function C(A){let v=A.target;v.removeEventListener("dispose",C),w(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&u.delete(v)}function x(A){let v=A.target;v.removeEventListener("dispose",x),F(v)}function w(A){let v=n.get(A);if(v.__webglInit===void 0)return;let O=A.source,Z=f.get(O);if(Z){let ie=Z[v.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&R(A),Object.keys(Z).length===0&&f.delete(O)}n.remove(A)}function R(A){let v=n.get(A);i.deleteTexture(v.__webglTexture);let O=A.source,Z=f.get(O);delete Z[v.__cacheKey],a.memory.textures--}function F(A){let v=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let ie=0;ie<v.__webglFramebuffer[Z].length;ie++)i.deleteFramebuffer(v.__webglFramebuffer[Z][ie]);else i.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)i.deleteFramebuffer(v.__webglFramebuffer[Z]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let O=A.textures;for(let Z=0,ie=O.length;Z<ie;Z++){let oe=n.get(O[Z]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),n.remove(O[Z])}n.remove(A)}let B=0;function Q(){B=0}function W(){return B}function P(A){B=A}function z(){let A=B;return A>=s.maxTextures&&ke("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),B+=1,A}function H(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function K(A,v){let O=n.get(A);if(A.isVideoTexture&&Ct(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let Z=A.image;if(Z===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Oe(O,A,v);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function se(A,v){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Oe(O,A,v);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function le(A,v){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Oe(O,A,v);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function ge(A,v){let O=n.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&O.__version!==A.version){ze(O,A,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}let Fe={[oi]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[hr]:i.MIRRORED_REPEAT},ht={[rn]:i.NEAREST,[Xo]:i.NEAREST_MIPMAP_NEAREST,[Os]:i.NEAREST_MIPMAP_LINEAR,[Ut]:i.LINEAR,[Fr]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},dt={[Nd]:i.NEVER,[Gd]:i.ALWAYS,[Pd]:i.LESS,[Bc]:i.LEQUAL,[Ld]:i.EQUAL,[Uc]:i.GEQUAL,[Od]:i.GREATER,[kd]:i.NOTEQUAL};function Ve(A,v){if(v.type===Wn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Ut||v.magFilter===Fr||v.magFilter===Os||v.magFilter===Qn||v.minFilter===Ut||v.minFilter===Fr||v.minFilter===Os||v.minFilter===Qn)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Fe[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Fe[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Fe[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ht[v.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ht[v.minFilter]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,dt[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===rn||v.minFilter!==Os&&v.minFilter!==Qn||v.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function $(A,v){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",C));let Z=v.source,ie=f.get(Z);ie===void 0&&(ie={},f.set(Z,ie));let oe=H(v);if(oe!==A.__cacheKey){ie[oe]===void 0&&(ie[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),ie[oe].usedTimes++;let ue=ie[A.__cacheKey];ue!==void 0&&(ie[A.__cacheKey].usedTimes--,ue.usedTimes===0&&R(v)),A.__cacheKey=oe,A.__webglTexture=ie[oe].texture}return O}function ve(A,v,O){return Math.floor(Math.floor(A/O)/v)}function ce(A,v,O,Z){let oe=A.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,O,Z,v.data);else{oe.sort((Ie,_e)=>Ie.start-_e.start);let ue=0;for(let Ie=1;Ie<oe.length;Ie++){let _e=oe[ue],pe=oe[Ie],Ye=_e.start+_e.count,et=ve(pe.start,v.width,4),vt=ve(_e.start,v.width,4);pe.start<=Ye+1&&et===vt&&ve(pe.start+pe.count-1,v.width,4)===et?_e.count=Math.max(_e.count,pe.start+pe.count-_e.start):(++ue,oe[ue]=pe)}oe.length=ue+1;let X=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ie=0,_e=oe.length;Ie<_e;Ie++){let pe=oe[Ie],Ye=Math.floor(pe.start/4),et=Math.ceil(pe.count/4),vt=Ye%v.width,N=Math.floor(Ye/v.width),me=et,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),t.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,vt,N,me,te,O,Z,v.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,X),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function Oe(A,v,O){let Z=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Z=i.TEXTURE_3D);let ie=$(A,v),oe=v.source;t.bindTexture(Z,A.__webglTexture,i.TEXTURE0+O);let ue=n.get(oe);if(oe.version!==ue.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let te=St.getPrimaries(St.workingColorSpace),Te=v.colorSpace===Bn?null:St.getPrimaries(v.colorSpace),xe=v.colorSpace===Bn||te===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ee=m(v.image,!1,s.maxTextureSize);ee=j(v,ee);let be=r.convert(v.format,v.colorSpace),Ie=r.convert(v.type),_e=E(v.internalFormat,be,Ie,v.normalized,v.colorSpace,v.isVideoTexture);Ve(Z,v);let pe,Ye=v.mipmaps,et=v.isVideoTexture!==!0,vt=ue.__version===void 0||ie===!0,N=oe.dataReady,me=M(v,ee);if(v.isDepthTexture)_e=T(v.format===hs,v.type),vt&&(et?t.texStorage2D(i.TEXTURE_2D,1,_e,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,_e,ee.width,ee.height,0,be,Ie,null));else if(v.isDataTexture)if(Ye.length>0){et&&vt&&t.texStorage2D(i.TEXTURE_2D,me,_e,Ye[0].width,Ye[0].height);for(let te=0,Te=Ye.length;te<Te;te++)pe=Ye[te],et?N&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,pe.width,pe.height,be,Ie,pe.data):t.texImage2D(i.TEXTURE_2D,te,_e,pe.width,pe.height,0,be,Ie,pe.data);v.generateMipmaps=!1}else et?(vt&&t.texStorage2D(i.TEXTURE_2D,me,_e,ee.width,ee.height),N&&ce(v,ee,be,Ie)):t.texImage2D(i.TEXTURE_2D,0,_e,ee.width,ee.height,0,be,Ie,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){et&&vt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,_e,Ye[0].width,Ye[0].height,ee.depth);for(let te=0,Te=Ye.length;te<Te;te++)if(pe=Ye[te],v.format!==pn)if(be!==null)if(et){if(N)if(v.layerUpdates.size>0){let xe=lh(pe.width,pe.height,v.format,v.type);for(let re of v.layerUpdates){let J=pe.data.subarray(re*xe/pe.data.BYTES_PER_ELEMENT,(re+1)*xe/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,re,pe.width,pe.height,1,be,J)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,pe.width,pe.height,ee.depth,be,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,_e,pe.width,pe.height,ee.depth,0,pe.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,pe.width,pe.height,ee.depth,be,Ie,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,_e,pe.width,pe.height,ee.depth,0,be,Ie,pe.data)}else{et&&vt&&t.texStorage2D(i.TEXTURE_2D,me,_e,Ye[0].width,Ye[0].height);for(let te=0,Te=Ye.length;te<Te;te++)pe=Ye[te],v.format!==pn?be!==null?et?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,pe.width,pe.height,be,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,te,_e,pe.width,pe.height,0,pe.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?N&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,pe.width,pe.height,be,Ie,pe.data):t.texImage2D(i.TEXTURE_2D,te,_e,pe.width,pe.height,0,be,Ie,pe.data)}else if(v.isDataArrayTexture)if(et){if(vt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,_e,ee.width,ee.height,ee.depth),N)if(v.layerUpdates.size>0){let te=lh(ee.width,ee.height,v.format,v.type);for(let Te of v.layerUpdates){let xe=ee.data.subarray(Te*te/ee.data.BYTES_PER_ELEMENT,(Te+1)*te/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Te,ee.width,ee.height,1,be,Ie,xe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,be,Ie,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,_e,ee.width,ee.height,ee.depth,0,be,Ie,ee.data);else if(v.isData3DTexture)et?(vt&&t.texStorage3D(i.TEXTURE_3D,me,_e,ee.width,ee.height,ee.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,be,Ie,ee.data)):t.texImage3D(i.TEXTURE_3D,0,_e,ee.width,ee.height,ee.depth,0,be,Ie,ee.data);else if(v.isFramebufferTexture){if(vt)if(et)t.texStorage2D(i.TEXTURE_2D,me,_e,ee.width,ee.height);else{let te=ee.width,Te=ee.height;for(let xe=0;xe<me;xe++)t.texImage2D(i.TEXTURE_2D,xe,_e,te,Te,0,be,Ie,null),te>>=1,Te>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let te=i.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),ee.parentNode!==te){te.appendChild(ee),u.add(v),te.onpaint=he=>{let Ue=he.changedElements;for(let Me of u)Ue.includes(Me.image)&&(Me.needsUpdate=!0)},te.requestPaint();return}let Te=0,xe=i.RGBA,re=i.RGBA,J=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,Te,xe,re,J,ee),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ye.length>0){if(et&&vt){let te=Qe(Ye[0]);t.texStorage2D(i.TEXTURE_2D,me,_e,te.width,te.height)}for(let te=0,Te=Ye.length;te<Te;te++)pe=Ye[te],et?N&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,be,Ie,pe):t.texImage2D(i.TEXTURE_2D,te,_e,be,Ie,pe);v.generateMipmaps=!1}else if(et){if(vt){let te=Qe(ee);t.texStorage2D(i.TEXTURE_2D,me,_e,te.width,te.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Ie,ee)}else t.texImage2D(i.TEXTURE_2D,0,_e,be,Ie,ee);p(v)&&b(Z),ue.__version=oe.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ze(A,v,O){if(v.image.length!==6)return;let Z=$(A,v),ie=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);let oe=n.get(ie);if(ie.version!==oe.__version||Z===!0){t.activeTexture(i.TEXTURE0+O);let ue=St.getPrimaries(St.workingColorSpace),X=v.colorSpace===Bn?null:St.getPrimaries(v.colorSpace),ee=v.colorSpace===Bn||ue===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let be=v.isCompressedTexture||v.image[0].isCompressedTexture,Ie=v.image[0]&&v.image[0].isDataTexture,_e=[];for(let re=0;re<6;re++)!be&&!Ie?_e[re]=m(v.image[re],!0,s.maxCubemapSize):_e[re]=Ie?v.image[re].image:v.image[re],_e[re]=j(v,_e[re]);let pe=_e[0],Ye=r.convert(v.format,v.colorSpace),et=r.convert(v.type),vt=E(v.internalFormat,Ye,et,v.normalized,v.colorSpace),N=v.isVideoTexture!==!0,me=oe.__version===void 0||Z===!0,te=ie.dataReady,Te=M(v,pe);Ve(i.TEXTURE_CUBE_MAP,v);let xe;if(be){N&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,vt,pe.width,pe.height);for(let re=0;re<6;re++){xe=_e[re].mipmaps;for(let J=0;J<xe.length;J++){let he=xe[J];v.format!==pn?Ye!==null?N?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,J,0,0,he.width,he.height,Ye,he.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,J,vt,he.width,he.height,0,he.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,J,0,0,he.width,he.height,Ye,et,he.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,J,vt,he.width,he.height,0,Ye,et,he.data)}}}else{if(xe=v.mipmaps,N&&me){xe.length>0&&Te++;let re=Qe(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,vt,re.width,re.height)}for(let re=0;re<6;re++)if(Ie){N?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,_e[re].width,_e[re].height,Ye,et,_e[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,vt,_e[re].width,_e[re].height,0,Ye,et,_e[re].data);for(let J=0;J<xe.length;J++){let Ue=xe[J].image[re].image;N?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,J+1,0,0,Ue.width,Ue.height,Ye,et,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,J+1,vt,Ue.width,Ue.height,0,Ye,et,Ue.data)}}else{N?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ye,et,_e[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,vt,Ye,et,_e[re]);for(let J=0;J<xe.length;J++){let he=xe[J];N?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,J+1,0,0,Ye,et,he.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,J+1,vt,Ye,et,he.image[re])}}}p(v)&&b(i.TEXTURE_CUBE_MAP),oe.__version=ie.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Ae(A,v,O,Z,ie,oe){let ue=r.convert(O.format,O.colorSpace),X=r.convert(O.type),ee=E(O.internalFormat,ue,X,O.normalized,O.colorSpace),be=n.get(v),Ie=n.get(O);if(Ie.__renderTarget=v,!be.__hasExternalTextures){let _e=Math.max(1,v.width>>oe),pe=Math.max(1,v.height>>oe);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,oe,ee,_e,pe,v.depth,0,ue,X,null):t.texImage2D(ie,oe,ee,_e,pe,0,ue,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),at(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,ie,Ie.__webglTexture,0,Wt(v)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,ie,Ie.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(A,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){let Z=v.depthTexture,ie=Z&&Z.isDepthTexture?Z.type:null,oe=T(v.stencilBuffer,ie),ue=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(v),oe,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(v),oe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,oe,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,A)}else{let Z=v.textures;for(let ie=0;ie<Z.length;ie++){let oe=Z[ie],ue=r.convert(oe.format,oe.colorSpace),X=r.convert(oe.type),ee=E(oe.internalFormat,ue,X,oe.normalized,oe.colorSpace);at(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(v),ee,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(v),ee,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ee,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(A,v,O){let Z=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(v.depthTexture);if(ie.__renderTarget=v,(!ie.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z){if(ie.__webglInit===void 0&&(ie.__webglInit=!0,v.depthTexture.addEventListener("dispose",C)),ie.__webglTexture===void 0){ie.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,v.depthTexture);let be=r.convert(v.depthTexture.format),Ie=r.convert(v.depthTexture.type),_e;v.depthTexture.format===_i?_e=i.DEPTH_COMPONENT24:v.depthTexture.format===hs&&(_e=i.DEPTH24_STENCIL8);for(let pe=0;pe<6;pe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,_e,v.width,v.height,0,be,Ie,null)}}else K(v.depthTexture,0);let oe=ie.__webglTexture,ue=Wt(v),X=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ee=v.depthTexture.format===hs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===_i)at(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,X,oe,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,ee,X,oe,0);else if(v.depthTexture.format===hs)at(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,X,oe,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,ee,X,oe,0);else throw new Error("Unknown depthTexture format")}function pt(A){let v=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let Z=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Z){let ie=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Z.removeEventListener("dispose",ie)};Z.addEventListener("dispose",ie),v.__depthDisposeCallback=ie}v.__boundDepthTexture=Z}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let Z=0;Z<6;Z++)st(v.__webglFramebuffer[Z],A,Z);else{let Z=A.texture.mipmaps;Z&&Z.length>0?st(v.__webglFramebuffer[0],A,0):st(v.__webglFramebuffer,A,0)}else if(O){v.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Z]),v.__webglDepthbuffer[Z]===void 0)v.__webglDepthbuffer[Z]=i.createRenderbuffer(),ft(v.__webglDepthbuffer[Z],A,!1);else{let ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,oe)}}else{let Z=A.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ft(v.__webglDepthbuffer,A,!1);else{let ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,oe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(A,v,O){let Z=n.get(A);v!==void 0&&Ae(Z.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&pt(A)}function Ke(A){let v=A.texture,O=n.get(A),Z=n.get(v);A.addEventListener("dispose",x);let ie=A.textures,oe=A.isWebGLCubeRenderTarget===!0,ue=ie.length>1;if(ue||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=v.version,a.memory.textures++),oe){O.__webglFramebuffer=[];for(let X=0;X<6;X++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[X]=[];for(let ee=0;ee<v.mipmaps.length;ee++)O.__webglFramebuffer[X][ee]=i.createFramebuffer()}else O.__webglFramebuffer[X]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let X=0;X<v.mipmaps.length;X++)O.__webglFramebuffer[X]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ue)for(let X=0,ee=ie.length;X<ee;X++){let be=n.get(ie[X]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&at(A)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let X=0;X<ie.length;X++){let ee=ie[X];O.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[X]);let be=r.convert(ee.format,ee.colorSpace),Ie=r.convert(ee.type),_e=E(ee.internalFormat,be,Ie,ee.normalized,ee.colorSpace,A.isXRRenderTarget===!0),pe=Wt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,_e,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,O.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,v);for(let X=0;X<6;X++)if(v.mipmaps&&v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)Ae(O.__webglFramebuffer[X][ee],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ee);else Ae(O.__webglFramebuffer[X],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);p(v)&&b(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let X=0,ee=ie.length;X<ee;X++){let be=ie[X],Ie=n.get(be),_e=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_e=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,Ie.__webglTexture),Ve(_e,be),Ae(O.__webglFramebuffer,A,be,i.COLOR_ATTACHMENT0+X,_e,0),p(be)&&b(_e)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(X=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,Z.__webglTexture),Ve(X,v),v.mipmaps&&v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)Ae(O.__webglFramebuffer[ee],A,v,i.COLOR_ATTACHMENT0,X,ee);else Ae(O.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,X,0);p(v)&&b(X),t.unbindTexture()}A.depthBuffer&&pt(A)}function It(A){let v=A.textures;for(let O=0,Z=v.length;O<Z;O++){let ie=v[O];if(p(ie)){let oe=S(A),ue=n.get(ie).__webglTexture;t.bindTexture(oe,ue),b(oe),t.unbindTexture()}}}let wt=[],Jt=[];function L(A){if(A.samples>0){if(at(A)===!1){let v=A.textures,O=A.width,Z=A.height,ie=i.COLOR_BUFFER_BIT,oe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(A),X=v.length>1;if(X)for(let be=0;be<v.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);let ee=A.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let be=0;be<v.length;be++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[be]);let Ie=n.get(v[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,O,Z,0,0,O,Z,ie,i.NEAREST),c===!0&&(wt.length=0,Jt.length=0,wt.push(i.COLOR_ATTACHMENT0+be),A.depthBuffer&&A.resolveDepthBuffer===!1&&(wt.push(oe),Jt.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Jt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let be=0;be<v.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,ue.__webglColorRenderbuffer[be]);let Ie=n.get(v[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Wt(A){return Math.min(s.maxSamples,A.samples)}function at(A){let v=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ct(A){let v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function j(A,v){let O=A.colorSpace,Z=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Fn&&O!==Bn&&(St.getTransfer(O)===kt?(Z!==pn||ie!==kn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",O)),v}function Qe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=Q,this.getTextureUnits=W,this.setTextureUnits=P,this.setTexture2D=K,this.setTexture2DArray=se,this.setTexture3D=le,this.setTextureCube=ge,this.rebindTextures=Be,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=L,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=at,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function zx(i,e){function t(n,s=Bn){let r,a=St.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$l)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yl)return i.BYTE;if(n===jl)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===Jo)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===eh)return i.ALPHA;if(n===th)return i.RGB;if(n===pn)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===hs)return i.DEPTH_STENCIL;if(n===us)return i.RED;if(n===Zo)return i.RED_INTEGER;if(n===ds)return i.RG;if(n===$o)return i.RG_INTEGER;if(n===ec)return i.RGBA_INTEGER;if(n===Ma||n===Ta||n===Aa||n===wa)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===ac||n===oc||n===cc||n===lc||n===Ca||n===hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===ac)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cc)return r.COMPRESSED_R11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ca)return r.COMPRESSED_RG11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===bc||n===xc||n===vc||n===_c||n===yc||n===Sc||n===Ec||n===Mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ec)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tc||n===Ac||n===wc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tc)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===Rc||n===Ra||n===Ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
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

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bn({vertexShader:Hx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new Tr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends ci{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Eh,p={},b=t.getContextAttributes(),S=null,E=null,T=[],M=[],C=new it,x=null,w=new sn;w.viewport=new Nt;let R=new sn;R.viewport=new Nt;let F=[w,R],B=new Qo,Q=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ve=T[$];return ve===void 0&&(ve=new br,T[$]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function($){let ve=T[$];return ve===void 0&&(ve=new br,T[$]=ve),ve.getGripSpace()},this.getHand=function($){let ve=T[$];return ve===void 0&&(ve=new br,T[$]=ve),ve.getHandSpace()};function P($){let ve=M.indexOf($.inputSource);if(ve===-1)return;let ce=T[ve];ce!==void 0&&(ce.update($.inputSource,$.frame,l||a),ce.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",H);for(let $=0;$<T.length;$++){let ve=M[$];ve!==null&&(M[$]=null,T[$].disconnect(ve))}Q=null,W=null,m.reset();for(let $ in p)delete p[$];e.setRenderTarget(S),f=null,d=null,u=null,s=null,E=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",z),s.addEventListener("inputsourceschange",H),b.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Oe=null,ze=null;b.depth&&(ze=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=b.stencil?hs:_i,Oe=b.stencil?Br:mi);let Ae={colorFormat:t.RGBA8,depthFormat:ze,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ae),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new gn(d.textureWidth,d.textureHeight,{format:pn,type:kn,depthTexture:new ki(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ce={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new gn(f.framebufferWidth,f.framebufferHeight,{format:pn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H($){for(let ve=0;ve<$.removed.length;ve++){let ce=$.removed[ve],Oe=M.indexOf(ce);Oe>=0&&(M[Oe]=null,T[Oe].disconnect(ce))}for(let ve=0;ve<$.added.length;ve++){let ce=$.added[ve],Oe=M.indexOf(ce);if(Oe===-1){for(let Ae=0;Ae<T.length;Ae++)if(Ae>=M.length){M.push(ce),Oe=Ae;break}else if(M[Ae]===null){M[Ae]=ce,Oe=Ae;break}if(Oe===-1)break}let ze=T[Oe];ze&&ze.connect(ce)}}let K=new I,se=new I;function le($,ve,ce){K.setFromMatrixPosition(ve.matrixWorld),se.setFromMatrixPosition(ce.matrixWorld);let Oe=K.distanceTo(se),ze=ve.projectionMatrix.elements,Ae=ce.projectionMatrix.elements,ft=ze[14]/(ze[10]-1),st=ze[14]/(ze[10]+1),pt=(ze[9]+1)/ze[5],Be=(ze[9]-1)/ze[5],Ke=(ze[8]-1)/ze[0],It=(Ae[8]+1)/Ae[0],wt=ft*Ke,Jt=ft*It,L=Oe/(-Ke+It),Wt=L*-Ke;if(ve.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Wt),$.translateZ(L),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ze[10]===-1)$.projectionMatrix.copy(ve.projectionMatrix),$.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{let at=ft+L,Ct=st+L,j=wt-Wt,Qe=Jt+(Oe-Wt),A=pt*st/Ct*at,v=Be*st/Ct*at;$.projectionMatrix.makePerspective(j,Qe,A,v,at,Ct),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ge($,ve){ve===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ve.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ve=$.near,ce=$.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(ce=m.depthFar)),B.near=R.near=w.near=ve,B.far=R.far=w.far=ce,(Q!==B.near||W!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),Q=B.near,W=B.far),B.layers.mask=$.layers.mask|6,w.layers.mask=B.layers.mask&-5,R.layers.mask=B.layers.mask&-3;let Oe=$.parent,ze=B.cameras;ge(B,Oe);for(let Ae=0;Ae<ze.length;Ae++)ge(ze[Ae],Oe);ze.length===2?le(B,w,R):B.projectionMatrix.copy(w.projectionMatrix),Fe($,B,Oe)};function Fe($,ve,ce){ce===null?$.matrix.copy(ve.matrixWorld):($.matrix.copy(ce.matrixWorld),$.matrix.invert(),$.matrix.multiply(ve.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ve.projectionMatrix),$.projectionMatrixInverse.copy(ve.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Fs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function($){return p[$]};let ht=null;function dt($,ve){if(h=ve.getViewerPose(l||a),g=ve,h!==null){let ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let Oe=!1;ce.length!==B.cameras.length&&(B.cameras.length=0,Oe=!0);for(let st=0;st<ce.length;st++){let pt=ce[st],Be=null;if(f!==null)Be=f.getViewport(pt);else{let It=u.getViewSubImage(d,pt);Be=It.viewport,st===0&&(e.setRenderTargetTextures(E,It.colorTexture,It.depthStencilTexture),e.setRenderTarget(E))}let Ke=F[st];Ke===void 0&&(Ke=new sn,Ke.layers.enable(st),Ke.viewport=new Nt,F[st]=Ke),Ke.matrix.fromArray(pt.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(pt.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(Be.x,Be.y,Be.width,Be.height),st===0&&(B.matrix.copy(Ke.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Oe===!0&&B.cameras.push(Ke)}let ze=s.enabledFeatures;if(ze&&ze.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let st=u.getDepthInformation(ce[0]);st&&st.isValid&&st.texture&&m.init(st,s.renderState)}if(ze&&ze.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let st=0;st<ce.length;st++){let pt=ce[st].camera;if(pt){let Be=p[pt];Be||(Be=new ha,p[pt]=Be);let Ke=u.getCameraImage(pt);Be.sourceTexture=Ke}}}}for(let ce=0;ce<T.length;ce++){let Oe=M[ce],ze=T[ce];Oe!==null&&ze!==void 0&&ze.update(Oe,ve,l||a)}ht&&ht($,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),g=null}let Ve=new bf;Ve.setAnimationLoop(dt),this.setAnimationLoop=function($){ht=$},this.dispose=function(){}}},Qx=new qe,Ef=new lt;Ef.set(-1,0,0,0,1,0,0,0,1);function Wx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ah(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,S,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,E)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,b,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===xn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===xn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),S=b.envMap,E=b.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(E)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ef),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qx(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,S){let E=S.program;n.uniformBlockBinding(b,E)}function l(b,S){let E=s[b.id];E===void 0&&(g(b),E=h(b),s[b.id]=E,b.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(b,T);let M=e.render.frame;r[b.id]!==M&&(d(b),r[b.id]=M)}function h(b){let S=u();b.__bindingPointIndex=S;let E=i.createBuffer(),T=b.__size,M=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,T,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,E),E}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let S=s[b.id],E=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,C=E.length;M<C;M++){let x=Array.isArray(E[M])?E[M]:[E[M]];for(let w=0,R=x.length;w<R;w++){let F=x[w];if(f(F,M,w,T)===!0){let B=F.__offset,Q=Array.isArray(F.value)?F.value:[F.value],W=0;for(let P=0;P<Q.length;P++){let z=Q[P],H=_(z);typeof z=="number"||typeof z=="boolean"?(F.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,B+W,F.__data)):z.isMatrix3?(F.__data[0]=z.elements[0],F.__data[1]=z.elements[1],F.__data[2]=z.elements[2],F.__data[3]=0,F.__data[4]=z.elements[3],F.__data[5]=z.elements[4],F.__data[6]=z.elements[5],F.__data[7]=0,F.__data[8]=z.elements[6],F.__data[9]=z.elements[7],F.__data[10]=z.elements[8],F.__data[11]=0):ArrayBuffer.isView(z)?F.__data.set(new z.constructor(z.buffer,z.byteOffset,F.__data.length)):(z.toArray(F.__data,W),W+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,S,E,T){let M=b.value,C=S+"_"+E;if(T[C]===void 0)return typeof M=="number"||typeof M=="boolean"?T[C]=M:ArrayBuffer.isView(M)?T[C]=M.slice():T[C]=M.clone(),!0;{let x=T[C];if(typeof M=="number"||typeof M=="boolean"){if(x!==M)return T[C]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(x.equals(M)===!1)return x.copy(M),!0}}return!1}function g(b){let S=b.uniforms,E=0,T=16;for(let C=0,x=S.length;C<x;C++){let w=Array.isArray(S[C])?S[C]:[S[C]];for(let R=0,F=w.length;R<F;R++){let B=w[R],Q=Array.isArray(B.value)?B.value:[B.value];for(let W=0,P=Q.length;W<P;W++){let z=Q[W],H=_(z),K=E%T,se=K%H.boundary,le=K+se;E+=se,le!==0&&T-le<H.storage&&(E+=T-le),B.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=E,E+=H.storage}}}let M=E%T;return M>0&&(E+=T-M),b.__size=E,b.__cache={},this}function _(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",b),S}function m(b){let S=b.target;S.removeEventListener("dispose",m);let E=a.indexOf(S.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Kx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function Xx(){return wi===null&&(wi=new Tn(Kx,16,16,ds,Zn),wi.name="DFG_LUT",wi.minFilter=Ut,wi.magFilter=Ut,wi.wrapS=jn,wi.wrapT=jn,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var Gc=class{constructor(e={}){let{canvas:t=zd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=kn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,m=new Set([ec,$o,Zo]),p=new Set([kn,mi,Dr,Br,Yo,jo]),b=new Uint32Array(4),S=new Int32Array(4),E=new I,T=null,M=null,C=[],x=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,B=null;this._outputColorSpace=Yt;let Q=0,W=0,P=null,z=-1,H=null,K=new Nt,se=new Nt,le=null,ge=new Ge(0),Fe=0,ht=t.width,dt=t.height,Ve=1,$=null,ve=null,ce=new Nt(0,0,ht,dt),Oe=new Nt(0,0,ht,dt),ze=!1,Ae=new ss,ft=!1,st=!1,pt=new qe,Be=new I,Ke=new Nt,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function Jt(){return P===null?Ve:1}let L=n;function Wt(y,D){return t.getContext(y,D)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"184"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",J,!1),t.addEventListener("webglcontextcreationerror",he,!1),L===null){let D="webgl2";if(L=Wt(D,y),L===null)throw Wt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw nt("WebGLRenderer: "+y.message),y}let at,Ct,j,Qe,A,v,O,Z,ie,oe,ue,X,ee,be,Ie,_e,pe,Ye,et,vt,N,me,te;function Te(){at=new tb(L),at.init(),N=new zx(L,at),Ct=new K0(L,at,e,N),j=new kx(L,at),Ct.reversedDepthBuffer&&d&&j.buffers.depth.setReversed(!0),Qe=new sb(L),A=new Tx,v=new Gx(L,at,j,A,Ct,N,Qe),O=new eb(R),Z=new cm(L),me=new W0(L,Z),ie=new nb(L,Z,Qe,me),oe=new ab(L,ie,Z,me,Qe),Ye=new rb(L,Ct,v),Ie=new X0(A),ue=new Mx(R,O,at,Ct,me,Ie),X=new Wx(R,A),ee=new wx,be=new Bx(at),pe=new Q0(R,O,j,oe,g,c),_e=new Ox(R,oe,Ct),te=new qx(L,Qe,Ct,j),et=new q0(L,at,Qe),vt=new ib(L,at,Qe),Qe.programs=ue.programs,R.capabilities=Ct,R.extensions=at,R.properties=A,R.renderLists=ee,R.shadowMap=_e,R.state=j,R.info=Qe}Te(),_!==kn&&(w=new cb(_,t.width,t.height,s,r));let xe=new Mh(R,L);this.xr=xe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let y=at.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=at.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Ve},this.setPixelRatio=function(y){y!==void 0&&(Ve=y,this.setSize(ht,dt,!1))},this.getSize=function(y){return y.set(ht,dt)},this.setSize=function(y,D,k=!0){if(xe.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=y,dt=D,t.width=Math.floor(y*Ve),t.height=Math.floor(D*Ve),k===!0&&(t.style.width=y+"px",t.style.height=D+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(ht*Ve,dt*Ve).floor()},this.setDrawingBufferSize=function(y,D,k){ht=y,dt=D,Ve=k,t.width=Math.floor(y*k),t.height=Math.floor(D*k),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(_===kn){nt("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){ke("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(K)},this.getViewport=function(y){return y.copy(ce)},this.setViewport=function(y,D,k,G){y.isVector4?ce.set(y.x,y.y,y.z,y.w):ce.set(y,D,k,G),j.viewport(K.copy(ce).multiplyScalar(Ve).round())},this.getScissor=function(y){return y.copy(Oe)},this.setScissor=function(y,D,k,G){y.isVector4?Oe.set(y.x,y.y,y.z,y.w):Oe.set(y,D,k,G),j.scissor(se.copy(Oe).multiplyScalar(Ve).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(y){j.setScissorTest(ze=y)},this.setOpaqueSort=function(y){$=y},this.setTransparentSort=function(y){ve=y},this.getClearColor=function(y){return y.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor(...arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,k=!0){let G=0;if(y){let V=!1;if(P!==null){let de=P.texture.format;V=m.has(de)}if(V){let de=P.texture.type,fe=p.has(de),Se=pe.getClearColor(),Ce=pe.getClearAlpha(),He=Se.r,ot=Se.g,yt=Se.b;fe?(b[0]=He,b[1]=ot,b[2]=yt,b[3]=Ce,L.clearBufferuiv(L.COLOR,0,b)):(S[0]=He,S[1]=ot,S[2]=yt,S[3]=Ce,L.clearBufferiv(L.COLOR,0,S))}else G|=L.COLOR_BUFFER_BIT}D&&(G|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),B=y},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",J,!1),t.removeEventListener("webglcontextcreationerror",he,!1),pe.dispose(),ee.dispose(),be.dispose(),A.dispose(),O.dispose(),oe.dispose(),me.dispose(),te.dispose(),ue.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Ft),xe.removeEventListener("sessionend",_t),Dt.stop()};function re(y){y.preventDefault(),ta("WebGLRenderer: Context Lost."),F=!0}function J(){ta("WebGLRenderer: Context Restored."),F=!1;let y=Qe.autoReset,D=_e.enabled,k=_e.autoUpdate,G=_e.needsUpdate,V=_e.type;Te(),Qe.autoReset=y,_e.enabled=D,_e.autoUpdate=k,_e.needsUpdate=G,_e.type=V}function he(y){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ue(y){let D=y.target;D.removeEventListener("dispose",Ue),Me(D)}function Me(y){Xe(y),A.remove(y)}function Xe(y){let D=A.get(y).programs;D!==void 0&&(D.forEach(function(k){ue.releaseProgram(k)}),y.isShaderMaterial&&ue.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,k,G,V,de){D===null&&(D=It);let fe=V.isMesh&&V.matrixWorld.determinant()<0,Se=mt(y,D,k,G,V);j.setMaterial(G,fe);let Ce=k.index,He=1;if(G.wireframe===!0){if(Ce=ie.getWireframeAttribute(k),Ce===void 0)return;He=2}let ot=k.drawRange,yt=k.attributes.position,We=ot.start*He,Ht=(ot.start+ot.count)*He;de!==null&&(We=Math.max(We,de.start*He),Ht=Math.min(Ht,(de.start+de.count)*He)),Ce!==null?(We=Math.max(We,0),Ht=Math.min(Ht,Ce.count)):yt!=null&&(We=Math.max(We,0),Ht=Math.min(Ht,yt.count));let tn=Ht-We;if(tn<0||tn===1/0)return;me.setup(V,G,Se,k,Ce);let en,Vt=et;if(Ce!==null&&(en=Z.get(Ce),Vt=vt,Vt.setIndex(en)),V.isMesh)G.wireframe===!0?(j.setLineWidth(G.wireframeLinewidth*Jt()),Vt.setMode(L.LINES)):Vt.setMode(L.TRIANGLES);else if(V.isLine){let Sn=G.linewidth;Sn===void 0&&(Sn=1),j.setLineWidth(Sn*Jt()),V.isLineSegments?Vt.setMode(L.LINES):V.isLineLoop?Vt.setMode(L.LINE_LOOP):Vt.setMode(L.LINE_STRIP)}else V.isPoints?Vt.setMode(L.POINTS):V.isSprite&&Vt.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(at.get("WEBGL_multi_draw"))Vt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Sn=V._multiDrawStarts,Pe=V._multiDrawCounts,Gn=V._multiDrawCount,Pt=Ce?Z.get(Ce).bytesPerElement:1,Xn=A.get(G).currentProgram.getUniforms();for(let gi=0;gi<Gn;gi++)Xn.setValue(L,"_gl_DrawID",gi),Vt.render(Sn[gi]/Pt,Pe[gi])}else if(V.isInstancedMesh)Vt.renderInstances(We,tn,V.count);else if(k.isInstancedBufferGeometry){let Sn=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Pe=Math.min(k.instanceCount,Sn);Vt.renderInstances(We,tn,Pe)}else Vt.render(We,tn)};function je(y,D,k){y.transparent===!0&&y.side===Zt&&y.forceSinglePass===!1?(y.side=xn,y.needsUpdate=!0,De(y,D,k),y.side=ai,y.needsUpdate=!0,De(y,D,k),y.side=Zt):De(y,D,k)}this.compile=function(y,D,k=null){k===null&&(k=y),M=be.get(k),M.init(D),x.push(M),k.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),y!==k&&y.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),M.setupLights();let G=new Set;return y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let de=V.material;if(de)if(Array.isArray(de))for(let fe=0;fe<de.length;fe++){let Se=de[fe];je(Se,k,V),G.add(Se)}else je(de,k,V),G.add(de)}),M=x.pop(),G},this.compileAsync=function(y,D,k=null){let G=this.compile(y,D,k);return new Promise(V=>{function de(){if(G.forEach(function(fe){A.get(fe).currentProgram.isReady()&&G.delete(fe)}),G.size===0){V(y);return}setTimeout(de,10)}at.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let bt=null;function tt(y){bt&&bt(y)}function Ft(){Dt.stop()}function _t(){Dt.start()}let Dt=new bf;Dt.setAnimationLoop(tt),typeof self<"u"&&Dt.setContext(self),this.setAnimationLoop=function(y){bt=y,xe.setAnimationLoop(y),y===null?Dt.stop():Dt.start()},xe.addEventListener("sessionstart",Ft),xe.addEventListener("sessionend",_t),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(y,D);let k=xe.enabled===!0&&xe.isPresenting===!0,G=w!==null&&(P===null||k)&&w.begin(R,P);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(D),D=xe.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,D,P),M=be.get(y,x.length),M.init(D),M.state.textureUnits=v.getTextureUnits(),x.push(M),pt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Ae.setFromProjectionMatrix(pt,si,D.reversedDepth),st=this.localClippingEnabled,ft=Ie.init(this.clippingPlanes,st),T=ee.get(y,C.length),T.init(),C.push(T),xe.enabled===!0&&xe.isPresenting===!0){let fe=R.xr.getDepthSensingMesh();fe!==null&&$t(fe,D,-1/0,R.sortObjects)}$t(y,D,0,R.sortObjects),T.finish(),R.sortObjects===!0&&T.sort($,ve),wt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,wt&&pe.addToRenderList(T,y),this.info.render.frame++,ft===!0&&Ie.beginShadows();let V=M.state.shadowsArray;if(_e.render(V,y,D),ft===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset(),(G&&w.hasRenderPass())===!1){let fe=T.opaque,Se=T.transmissive;if(M.setupLights(),D.isArrayCamera){let Ce=D.cameras;if(Se.length>0)for(let He=0,ot=Ce.length;He<ot;He++){let yt=Ce[He];q(fe,Se,y,yt)}wt&&pe.render(y);for(let He=0,ot=Ce.length;He<ot;He++){let yt=Ce[He];U(T,y,yt,yt.viewport)}}else Se.length>0&&q(fe,Se,y,D),wt&&pe.render(y),U(T,y,D)}P!==null&&W===0&&(v.updateMultisampleRenderTarget(P),v.updateRenderTargetMipmap(P)),G&&w.end(R),y.isScene===!0&&y.onAfterRender(R,y,D),me.resetDefaultState(),z=-1,H=null,x.pop(),x.length>0?(M=x[x.length-1],v.setTextureUnits(M.state.textureUnits),ft===!0&&Ie.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,C.pop(),C.length>0?T=C[C.length-1]:T=null,B!==null&&B.renderEnd()};function $t(y,D,k,G){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)k=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLightProbeGrid)M.pushLightProbeGrid(y);else if(y.isLight)M.pushLight(y),y.castShadow&&M.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Ae.intersectsSprite(y)){G&&Ke.setFromMatrixPosition(y.matrixWorld).applyMatrix4(pt);let fe=oe.update(y),Se=y.material;Se.visible&&T.push(y,fe,Se,k,Ke.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Ae.intersectsObject(y))){let fe=oe.update(y),Se=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ke.copy(y.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ke.copy(fe.boundingSphere.center)),Ke.applyMatrix4(y.matrixWorld).applyMatrix4(pt)),Array.isArray(Se)){let Ce=fe.groups;for(let He=0,ot=Ce.length;He<ot;He++){let yt=Ce[He],We=Se[yt.materialIndex];We&&We.visible&&T.push(y,fe,We,k,Ke.z,yt)}}else Se.visible&&T.push(y,fe,Se,k,Ke.z,null)}}let de=y.children;for(let fe=0,Se=de.length;fe<Se;fe++)$t(de[fe],D,k,G)}function U(y,D,k,G){let{opaque:V,transmissive:de,transparent:fe}=y;M.setupLightsView(k),ft===!0&&Ie.setGlobalState(R.clippingPlanes,k),G&&j.viewport(K.copy(G)),V.length>0&&Y(V,D,k),de.length>0&&Y(de,D,k),fe.length>0&&Y(fe,D,k),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function q(y,D,k,G){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[G.id]===void 0){let We=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[G.id]=new gn(1,1,{generateMipmaps:!0,type:We?Zn:kn,minFilter:Qn,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:St.workingColorSpace})}let de=M.state.transmissionRenderTarget[G.id],fe=G.viewport||K;de.setSize(fe.z*R.transmissionResolutionScale,fe.w*R.transmissionResolutionScale);let Se=R.getRenderTarget(),Ce=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(de),R.getClearColor(ge),Fe=R.getClearAlpha(),Fe<1&&R.setClearColor(16777215,.5),R.clear(),wt&&pe.render(k);let ot=R.toneMapping;R.toneMapping=pi;let yt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),M.setupLightsView(G),ft===!0&&Ie.setGlobalState(R.clippingPlanes,G),Y(y,k,G),v.updateMultisampleRenderTarget(de),v.updateRenderTargetMipmap(de),at.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Ht=0,tn=D.length;Ht<tn;Ht++){let en=D[Ht],{object:Vt,geometry:Sn,material:Pe,group:Gn}=en;if(Pe.side===Zt&&Vt.layers.test(G.layers)){let Pt=Pe.side;Pe.side=xn,Pe.needsUpdate=!0,ae(Vt,k,G,Sn,Pe,Gn),Pe.side=Pt,Pe.needsUpdate=!0,We=!0}}We===!0&&(v.updateMultisampleRenderTarget(de),v.updateRenderTargetMipmap(de))}R.setRenderTarget(Se,Ce,He),R.setClearColor(ge,Fe),yt!==void 0&&(G.viewport=yt),R.toneMapping=ot}function Y(y,D,k){let G=D.isScene===!0?D.overrideMaterial:null;for(let V=0,de=y.length;V<de;V++){let fe=y[V],{object:Se,geometry:Ce,group:He}=fe,ot=fe.material;ot.allowOverride===!0&&G!==null&&(ot=G),Se.layers.test(k.layers)&&ae(Se,D,k,Ce,ot,He)}}function ae(y,D,k,G,V,de){y.onBeforeRender(R,D,k,G,V,de),y.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),V.onBeforeRender(R,D,k,G,y,de),V.transparent===!0&&V.side===Zt&&V.forceSinglePass===!1?(V.side=xn,V.needsUpdate=!0,R.renderBufferDirect(k,D,G,V,y,de),V.side=ai,V.needsUpdate=!0,R.renderBufferDirect(k,D,G,V,y,de),V.side=Zt):R.renderBufferDirect(k,D,G,V,y,de),y.onAfterRender(R,D,k,G,V,de)}function De(y,D,k){D.isScene!==!0&&(D=It);let G=A.get(y),V=M.state.lights,de=M.state.shadowsArray,fe=V.state.version,Se=ue.getParameters(y,V.state,de,D,k,M.state.lightProbeGridArray),Ce=ue.getProgramCacheKey(Se),He=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;let ot=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=O.get(y.envMap||G.environment,ot),G.envMapRotation=G.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,He===void 0&&(y.addEventListener("dispose",Ue),He=new Map,G.programs=He);let yt=He.get(Ce);if(yt!==void 0){if(G.currentProgram===yt&&G.lightsStateVersion===fe)return Ee(y,Se),yt}else Se.uniforms=ue.getUniforms(y),B!==null&&y.isNodeMaterial&&B.build(y,k,Se),y.onBeforeCompile(Se,R),yt=ue.acquireProgram(Se,Ce),He.set(Ce,yt),G.uniforms=Se.uniforms;let We=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(We.clippingPlanes=Ie.uniform),Ee(y,Se),G.needsLights=Je(y),G.lightsStateVersion=fe,G.needsLights&&(We.ambientLightColor.value=V.state.ambient,We.lightProbe.value=V.state.probe,We.directionalLights.value=V.state.directional,We.directionalLightShadows.value=V.state.directionalShadow,We.spotLights.value=V.state.spot,We.spotLightShadows.value=V.state.spotShadow,We.rectAreaLights.value=V.state.rectArea,We.ltc_1.value=V.state.rectAreaLTC1,We.ltc_2.value=V.state.rectAreaLTC2,We.pointLights.value=V.state.point,We.pointLightShadows.value=V.state.pointShadow,We.hemisphereLights.value=V.state.hemi,We.directionalShadowMatrix.value=V.state.directionalShadowMatrix,We.spotLightMatrix.value=V.state.spotLightMatrix,We.spotLightMap.value=V.state.spotLightMap,We.pointShadowMatrix.value=V.state.pointShadowMatrix),G.lightProbeGrid=M.state.lightProbeGridArray.length>0,G.currentProgram=yt,G.uniformsList=null,yt}function ye(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=Pr.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function Ee(y,D){let k=A.get(y);k.outputColorSpace=D.outputColorSpace,k.batching=D.batching,k.batchingColor=D.batchingColor,k.instancing=D.instancing,k.instancingColor=D.instancingColor,k.instancingMorph=D.instancingMorph,k.skinning=D.skinning,k.morphTargets=D.morphTargets,k.morphNormals=D.morphNormals,k.morphColors=D.morphColors,k.morphTargetsCount=D.morphTargetsCount,k.numClippingPlanes=D.numClippingPlanes,k.numIntersection=D.numClipIntersection,k.vertexAlphas=D.vertexAlphas,k.vertexTangents=D.vertexTangents,k.toneMapping=D.toneMapping}function Le(y,D){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;E.setFromMatrixPosition(D.matrixWorld);for(let k=0,G=y.length;k<G;k++){let V=y[k];if(V.texture!==null&&V.boundingBox.containsPoint(E))return V}return null}function mt(y,D,k,G,V){D.isScene!==!0&&(D=It),v.resetTextureUnits();let de=D.fog,fe=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,Se=P===null?R.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:St.workingColorSpace,Ce=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,He=O.get(G.envMap||fe,Ce),ot=G.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,yt=!!k.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),We=!!k.morphAttributes.position,Ht=!!k.morphAttributes.normal,tn=!!k.morphAttributes.color,en=pi;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(en=R.toneMapping);let Vt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Sn=Vt!==void 0?Vt.length:0,Pe=A.get(G),Gn=M.state.lights;if(ft===!0&&(st===!0||y!==H)){let qt=y===H&&G.id===z;Ie.setState(G,y,qt)}let Pt=!1;G.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==Gn.state.version||Pe.outputColorSpace!==Se||V.isBatchedMesh&&Pe.batching===!1||!V.isBatchedMesh&&Pe.batching===!0||V.isBatchedMesh&&Pe.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Pe.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Pe.instancing===!1||!V.isInstancedMesh&&Pe.instancing===!0||V.isSkinnedMesh&&Pe.skinning===!1||!V.isSkinnedMesh&&Pe.skinning===!0||V.isInstancedMesh&&Pe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pe.instancingMorph===!1&&V.morphTexture!==null||Pe.envMap!==He||G.fog===!0&&Pe.fog!==de||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==Ie.numPlanes||Pe.numIntersection!==Ie.numIntersection)||Pe.vertexAlphas!==ot||Pe.vertexTangents!==yt||Pe.morphTargets!==We||Pe.morphNormals!==Ht||Pe.morphColors!==tn||Pe.toneMapping!==en||Pe.morphTargetsCount!==Sn||!!Pe.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(Pt=!0):(Pt=!0,Pe.__version=G.version);let Xn=Pe.currentProgram;Pt===!0&&(Xn=De(G,D,V),B&&G.isNodeMaterial&&B.onUpdateProgram(G,Xn,Pe));let gi=!1,Xi=!1,Ks=!1,Qt=Xn.getUniforms(),nn=Pe.uniforms;if(j.useProgram(Xn.program)&&(gi=!0,Xi=!0,Ks=!0),G.id!==z&&(z=G.id,Xi=!0),Pe.needsLights){let qt=Le(M.state.lightProbeGridArray,V);Pe.lightProbeGrid!==qt&&(Pe.lightProbeGrid=qt,Xi=!0)}if(gi||H!==y){j.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Qt.setValue(L,"projectionMatrix",y.projectionMatrix),Qt.setValue(L,"viewMatrix",y.matrixWorldInverse);let Yi=Qt.map.cameraPosition;Yi!==void 0&&Yi.setValue(L,Be.setFromMatrixPosition(y.matrixWorld)),Ct.logarithmicDepthBuffer&&Qt.setValue(L,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Qt.setValue(L,"isOrthographic",y.isOrthographicCamera===!0),H!==y&&(H=y,Xi=!0,Ks=!0)}if(Pe.needsLights&&(Gn.state.directionalShadowMap.length>0&&Qt.setValue(L,"directionalShadowMap",Gn.state.directionalShadowMap,v),Gn.state.spotShadowMap.length>0&&Qt.setValue(L,"spotShadowMap",Gn.state.spotShadowMap,v),Gn.state.pointShadowMap.length>0&&Qt.setValue(L,"pointShadowMap",Gn.state.pointShadowMap,v)),V.isSkinnedMesh){Qt.setOptional(L,V,"bindMatrix"),Qt.setOptional(L,V,"bindMatrixInverse");let qt=V.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Qt.setValue(L,"boneTexture",qt.boneTexture,v))}V.isBatchedMesh&&(Qt.setOptional(L,V,"batchingTexture"),Qt.setValue(L,"batchingTexture",V._matricesTexture,v),Qt.setOptional(L,V,"batchingIdTexture"),Qt.setValue(L,"batchingIdTexture",V._indirectTexture,v),Qt.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&Qt.setValue(L,"batchingColorTexture",V._colorsTexture,v));let Ji=k.morphAttributes;if((Ji.position!==void 0||Ji.normal!==void 0||Ji.color!==void 0)&&Ye.update(V,k,Xn),(Xi||Pe.receiveShadow!==V.receiveShadow)&&(Pe.receiveShadow=V.receiveShadow,Qt.setValue(L,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null&&(nn.envMapIntensity.value=D.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=Xx()),Xi){if(Qt.setValue(L,"toneMappingExposure",R.toneMappingExposure),Pe.needsLights&&ut(nn,Ks),de&&G.fog===!0&&X.refreshFogUniforms(nn,de),X.refreshMaterialUniforms(nn,G,Ve,dt,M.state.transmissionRenderTarget[y.id]),Pe.needsLights&&Pe.lightProbeGrid){let qt=Pe.lightProbeGrid;nn.probesSH.value=qt.texture,nn.probesMin.value.copy(qt.boundingBox.min),nn.probesMax.value.copy(qt.boundingBox.max),nn.probesResolution.value.copy(qt.resolution)}Pr.upload(L,ye(Pe),nn,v)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Pr.upload(L,ye(Pe),nn,v),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Qt.setValue(L,"center",V.center),Qt.setValue(L,"modelViewMatrix",V.modelViewMatrix),Qt.setValue(L,"normalMatrix",V.normalMatrix),Qt.setValue(L,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let qt=G.uniformsGroups;for(let Yi=0,Xs=qt.length;Yi<Xs;Yi++){let _u=qt[Yi];te.update(_u,Xn),te.bind(_u,Xn)}}return Xn}function ut(y,D){y.ambientLightColor.needsUpdate=D,y.lightProbe.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function Je(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(y,D,k){let G=A.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),A.get(y.texture).__webglTexture=D,A.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:k,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let k=A.get(y);k.__webglFramebuffer=D,k.__useDefaultFramebuffer=D===void 0};let Ne=L.createFramebuffer();this.setRenderTarget=function(y,D=0,k=0){P=y,Q=D,W=k;let G=null,V=!1,de=!1;if(y){let Se=A.get(y);if(Se.__useDefaultFramebuffer!==void 0){j.bindFramebuffer(L.FRAMEBUFFER,Se.__webglFramebuffer),K.copy(y.viewport),se.copy(y.scissor),le=y.scissorTest,j.viewport(K),j.scissor(se),j.setScissorTest(le),z=-1;return}else if(Se.__webglFramebuffer===void 0)v.setupRenderTarget(y);else if(Se.__hasExternalTextures)v.rebindTextures(y,A.get(y.texture).__webglTexture,A.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let ot=y.depthTexture;if(Se.__boundDepthTexture!==ot){if(ot!==null&&A.has(ot)&&(y.width!==ot.image.width||y.height!==ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");v.setupDepthRenderbuffer(y)}}let Ce=y.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(de=!0);let He=A.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(He[D])?G=He[D][k]:G=He[D],V=!0):y.samples>0&&v.useMultisampledRTT(y)===!1?G=A.get(y).__webglMultisampledFramebuffer:Array.isArray(He)?G=He[k]:G=He,K.copy(y.viewport),se.copy(y.scissor),le=y.scissorTest}else K.copy(ce).multiplyScalar(Ve).floor(),se.copy(Oe).multiplyScalar(Ve).floor(),le=ze;if(k!==0&&(G=Ne),j.bindFramebuffer(L.FRAMEBUFFER,G)&&j.drawBuffers(y,G),j.viewport(K),j.scissor(se),j.setScissorTest(le),V){let Se=A.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,Se.__webglTexture,k)}else if(de){let Se=D;for(let Ce=0;Ce<y.textures.length;Ce++){let He=A.get(y.textures[Ce]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ce,He.__webglTexture,k,Se)}}else if(y!==null&&k!==0){let Se=A.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Se.__webglTexture,k)}z=-1},this.readRenderTargetPixels=function(y,D,k,G,V,de,fe,Se=0){if(!(y&&y.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=A.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&fe!==void 0&&(Ce=Ce[fe]),Ce){j.bindFramebuffer(L.FRAMEBUFFER,Ce);try{let He=y.textures[Se],ot=He.format,yt=He.type;if(y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Se),!Ct.textureFormatReadable(ot)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(yt)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-G&&k>=0&&k<=y.height-V&&L.readPixels(D,k,G,V,N.convert(ot),N.convert(yt),de)}finally{let He=P!==null?A.get(P).__webglFramebuffer:null;j.bindFramebuffer(L.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(y,D,k,G,V,de,fe,Se=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=A.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&fe!==void 0&&(Ce=Ce[fe]),Ce)if(D>=0&&D<=y.width-G&&k>=0&&k<=y.height-V){j.bindFramebuffer(L.FRAMEBUFFER,Ce);let He=y.textures[Se],ot=He.format,yt=He.type;if(y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Se),!Ct.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,We),L.bufferData(L.PIXEL_PACK_BUFFER,de.byteLength,L.STREAM_READ),L.readPixels(D,k,G,V,N.convert(ot),N.convert(yt),0);let Ht=P!==null?A.get(P).__webglFramebuffer:null;j.bindFramebuffer(L.FRAMEBUFFER,Ht);let tn=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Vd(L,tn,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,We),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,de),L.deleteBuffer(We),L.deleteSync(tn),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,k=0){let G=Math.pow(2,-k),V=Math.floor(y.image.width*G),de=Math.floor(y.image.height*G),fe=D!==null?D.x:0,Se=D!==null?D.y:0;v.setTexture2D(y,0),L.copyTexSubImage2D(L.TEXTURE_2D,k,0,0,fe,Se,V,de),j.unbindTexture()};let Ze=L.createFramebuffer(),rt=L.createFramebuffer();this.copyTextureToTexture=function(y,D,k=null,G=null,V=0,de=0){let fe,Se,Ce,He,ot,yt,We,Ht,tn,en=y.isCompressedTexture?y.mipmaps[de]:y.image;if(k!==null)fe=k.max.x-k.min.x,Se=k.max.y-k.min.y,Ce=k.isBox3?k.max.z-k.min.z:1,He=k.min.x,ot=k.min.y,yt=k.isBox3?k.min.z:0;else{let nn=Math.pow(2,-V);fe=Math.floor(en.width*nn),Se=Math.floor(en.height*nn),y.isDataArrayTexture?Ce=en.depth:y.isData3DTexture?Ce=Math.floor(en.depth*nn):Ce=1,He=0,ot=0,yt=0}G!==null?(We=G.x,Ht=G.y,tn=G.z):(We=0,Ht=0,tn=0);let Vt=N.convert(D.format),Sn=N.convert(D.type),Pe;D.isData3DTexture?(v.setTexture3D(D,0),Pe=L.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(v.setTexture2DArray(D,0),Pe=L.TEXTURE_2D_ARRAY):(v.setTexture2D(D,0),Pe=L.TEXTURE_2D),j.activeTexture(L.TEXTURE0),j.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),j.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),j.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);let Gn=j.getParameter(L.UNPACK_ROW_LENGTH),Pt=j.getParameter(L.UNPACK_IMAGE_HEIGHT),Xn=j.getParameter(L.UNPACK_SKIP_PIXELS),gi=j.getParameter(L.UNPACK_SKIP_ROWS),Xi=j.getParameter(L.UNPACK_SKIP_IMAGES);j.pixelStorei(L.UNPACK_ROW_LENGTH,en.width),j.pixelStorei(L.UNPACK_IMAGE_HEIGHT,en.height),j.pixelStorei(L.UNPACK_SKIP_PIXELS,He),j.pixelStorei(L.UNPACK_SKIP_ROWS,ot),j.pixelStorei(L.UNPACK_SKIP_IMAGES,yt);let Ks=y.isDataArrayTexture||y.isData3DTexture,Qt=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let nn=A.get(y),Ji=A.get(D),qt=A.get(nn.__renderTarget),Yi=A.get(Ji.__renderTarget);j.bindFramebuffer(L.READ_FRAMEBUFFER,qt.__webglFramebuffer),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,Yi.__webglFramebuffer);for(let Xs=0;Xs<Ce;Xs++)Ks&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,A.get(y).__webglTexture,V,yt+Xs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,A.get(D).__webglTexture,de,tn+Xs)),L.blitFramebuffer(He,ot,fe,Se,We,Ht,fe,Se,L.DEPTH_BUFFER_BIT,L.NEAREST);j.bindFramebuffer(L.READ_FRAMEBUFFER,null),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||y.isRenderTargetTexture||A.has(y)){let nn=A.get(y),Ji=A.get(D);j.bindFramebuffer(L.READ_FRAMEBUFFER,Ze),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,rt);for(let qt=0;qt<Ce;qt++)Ks?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,nn.__webglTexture,V,yt+qt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,nn.__webglTexture,V),Qt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ji.__webglTexture,de,tn+qt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ji.__webglTexture,de),V!==0?L.blitFramebuffer(He,ot,fe,Se,We,Ht,fe,Se,L.COLOR_BUFFER_BIT,L.NEAREST):Qt?L.copyTexSubImage3D(Pe,de,We,Ht,tn+qt,He,ot,fe,Se):L.copyTexSubImage2D(Pe,de,We,Ht,He,ot,fe,Se);j.bindFramebuffer(L.READ_FRAMEBUFFER,null),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Qt?y.isDataTexture||y.isData3DTexture?L.texSubImage3D(Pe,de,We,Ht,tn,fe,Se,Ce,Vt,Sn,en.data):D.isCompressedArrayTexture?L.compressedTexSubImage3D(Pe,de,We,Ht,tn,fe,Se,Ce,Vt,en.data):L.texSubImage3D(Pe,de,We,Ht,tn,fe,Se,Ce,Vt,Sn,en):y.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,de,We,Ht,fe,Se,Vt,Sn,en.data):y.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,de,We,Ht,en.width,en.height,Vt,en.data):L.texSubImage2D(L.TEXTURE_2D,de,We,Ht,fe,Se,Vt,Sn,en);j.pixelStorei(L.UNPACK_ROW_LENGTH,Gn),j.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pt),j.pixelStorei(L.UNPACK_SKIP_PIXELS,Xn),j.pixelStorei(L.UNPACK_SKIP_ROWS,gi),j.pixelStorei(L.UNPACK_SKIP_IMAGES,Xi),de===0&&D.generateMipmaps&&L.generateMipmap(Pe),j.unbindTexture()},this.initRenderTarget=function(y){A.get(y).__webglFramebuffer===void 0&&v.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?v.setTextureCube(y,0):y.isData3DTexture?v.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?v.setTexture2DArray(y,0):v.setTexture2D(y,0),j.unbindTexture()},this.resetState=function(){Q=0,W=0,P=null,j.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};function Th(i,e){if(e===nh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ur||e===Ia){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ur)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Mf(i){let e=new Map,t=new Map,n=i.clone();return Tf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Tf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Tf(i.children[n],e.children[n],t)}var kr=class extends Ti{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Dh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Vc(t,Tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vc(t,Tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Hi.extractUrlBase(e);a=Hi.resolveURL(l,this.path)}else a=Hi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new wr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===If){try{a[Tt.KHR_BINARY_GLTF]=new qh(e)}catch(u){s&&s(u);return}r=JSON.parse(a[Tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new $h(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Tt.KHR_MATERIALS_UNLIT:a[u]=new Ih;break;case Tt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Kh(r,this.dracoLoader);break;case Tt.KHR_TEXTURE_TRANSFORM:a[u]=new Xh;break;case Tt.KHR_MESH_QUANTIZATION:a[u]=new Jh;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Jx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function on(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Rh=class{constructor(e){this.parser=e,this.name=Tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ge(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Fn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new fi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new xa(h),l.distance=u;break;case"spot":l=new ba(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ri(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Ih=class{constructor(){this.name=Tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Vn}extendParams(e,t,n){let s=[];e.color=new Ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Fn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Yt))}return Promise.all(s)}},Fh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Dh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return on(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new it(r,r)}return Promise.all(s)}},Bh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return on(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Uh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return on(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Nh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return on(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Fn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Yt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Ph=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return on(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Lh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return on(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(r[0],r[1],r[2],Fn),Promise.all(s)}},Oh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IOR}getMaterialType(e){return on(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},kh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return on(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(r[0],r[1],r[2],Fn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Yt)),Promise.all(s)}},Gh=class{constructor(e){this.parser=e,this.name=Tt.EXT_MATERIALS_BUMP}getMaterialType(e){return on(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},zh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return on(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Hh=class{constructor(e){this.parser=e,this.name=Tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Vh=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Qh=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Vc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Wh=class{constructor(e){this.name=Tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==$n.TRIANGLES&&l.mode!==$n.TRIANGLE_STRIP&&l.mode!==$n.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let _=new qe,m=new I,p=new Bt,b=new I(1,1,1),S=new hi(g.geometry,g.material,d);for(let E=0;E<d;E++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,E),c.SCALE&&b.fromBufferAttribute(c.SCALE,E),S.setMatrixAt(E,_.compose(m,p,b));for(let E in c)if(E==="_COLOR_0"){let T=c[E];S.instanceColor=new Si(T.array,T.itemSize,T.normalized)}else E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"&&g.geometry.setAttribute(E,c[E]);Kt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},If="glTF",Ua=12,Af={JSON:1313821514,BIN:5130562},qh=class{constructor(e){this.name=Tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ua),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==If)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ua,r=new DataView(e,Ua),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Af.JSON){let l=new Uint8Array(e,Ua+a,o);this.content=n.decode(l)}else if(c===Af.BIN){let l=Ua+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Kh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=jh[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=jh[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Or[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}u(f)},o,l,Fn,d)})})}},Xh=class{constructor(){this.name=Tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Jh=class{constructor(){this.name=Tt.KHR_MESH_QUANTIZATION}},Qc=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,_=g-l,m=-2*f+3*d,p=f-d,b=1-m,S=p-d+u;for(let E=0;E!==o;E++){let T=a[_+E+o],M=a[_+E+c]*h,C=a[g+E+o],x=a[g+E]*h;r[E]=b*T+S*M+m*C+p*x}return r}},Yx=new Bt,Yh=class extends Qc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Yx.fromArray(r).normalize().toArray(r),r}},$n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Or={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wf={9728:rn,9729:Ut,9984:Xo,9985:Fr,9986:Os,9987:Qn},Cf={33071:jn,33648:hr,10497:oi},Ah={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},jh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jx={CUBICSPLINE:void 0,LINEAR:Is,STEP:Rs},wh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Zx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Dn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ai})),i.DefaultMaterial}function Hs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ri(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function $x(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function ev(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function tv(i){let e,t=i.extensions&&i.extensions[Tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ch(t.attributes):e=i.indices+":"+Ch(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ch(i.targets[n]);return e}function Ch(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Zh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function nv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var iv=new qe,$h=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Jx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new pa(this.options.manager):this.textureLoader=new va(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new wr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Hs(r,o,s),Ri(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Hi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Ah[s.type],o=Or[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new jt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Ah[s.type],l=Or[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(f&&f!==u){let p=Math.floor(d/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=t.cache.get(b);S||(_=new l(o,p*f,s.count*f/h),S=new vr(_,f/h),t.cache.add(b,S)),m=new _r(S,c,d%f/h,g)}else o===null?_=new l(s.count*c):_=new l(o,d,s.count*c),m=new jt(_,c,g);if(s.sparse!==void 0){let p=Ah.SCALAR,b=Or[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,E=s.sparse.values.byteOffset||0,T=new b(a[1],S,s.sparse.count*p),M=new l(a[2],E,s.sparse.count*c);o!==null&&(m=new jt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,x=T.length;C<x;C++){let w=T[C];if(m.setX(w,M[C*c]),c>=2&&m.setY(w,M[C*c+1]),c>=3&&m.setZ(w,M[C*c+2]),c>=4&&m.setW(w,M[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=wf[d.magFilter]||Ut,h.minFilter=wf[d.minFilter]||Qn,h.wrapS=Cf[d.wrapS]||oi,h.wrapT=Cf[d.wrapT]||oi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==rn&&h.minFilter!==Ut,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new an(_);m.needsUpdate=!0,d(m)}),t.load(Hi.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Ri(u,a),u.userData.mimeType=a.mimeType||nv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Tt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Tt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Er,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Sr,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Dn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Tt.KHR_MATERIALS_UNLIT]){let u=s[Tt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ge(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Fn),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Yt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Zt);let h=r.alphaMode||wh.OPAQUE;if(h===wh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===wh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Vn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new it(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Vn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Vn){let u=r.emissiveFactor;o.emissive=new Ge().setRGB(u[0],u[1],u[2],Fn)}return r.emissiveTexture!==void 0&&a!==Vn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Yt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ri(u,r),t.associations.set(u,{materials:e}),r.extensions&&Hs(s,u,r),u})}createUniqueName(e){let t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Rf(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=tv(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[Tt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Rf(new Xt,l,t),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Zx(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],m=a[f],p,b=l[f];if(m.mode===$n.TRIANGLES||m.mode===$n.TRIANGLE_STRIP||m.mode===$n.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ra(_,b):new Rt(_,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===$n.TRIANGLE_STRIP?p.geometry=Th(p.geometry,Ia):m.mode===$n.TRIANGLE_FAN&&(p.geometry=Th(p.geometry,Ur));else if(m.mode===$n.LINES)p=new oa(_,b);else if(m.mode===$n.LINE_STRIP)p=new Ds(_,b);else if(m.mode===$n.LINE_LOOP)p=new ca(_,b);else if(m.mode===$n.POINTS)p=new Bs(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&ev(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ri(p,r),m.extensions&&Hs(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Hs(s,u[0],r),u[0];let d=new Nn;r.extensions&&Hs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new sn(ct.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new os(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ri(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new qe;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new aa(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],_=f.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let S=0,E=d.length;S<E;S++){let T=d[S],M=f[S],C=g[S],x=_[S],w=m[S];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let R=n._createAnimationTracks(T,M,C,x,w);if(R)for(let F=0;F<R.length;F++)p.push(R[F])}let b=new rs(r,void 0,p);return Ri(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,iv)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,g=u[0];h.pivot=new I().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new yr:l.length>1?h=new Nn:l.length===1?h=l[0]:h=new Kt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ri(h,r),r.extensions&&Hs(n,h,r),r.matrix!==void 0){let u=new qe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Nn;n.name&&(r.name=s.createUniqueName(n.name)),Ri(r,n),n.extensions&&Hs(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?r.add(Mf(d)):r.add(d)}let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Ln||d instanceof an)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}ps[r.path]===ps.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(ps[r.path]){case ps.weights:h=Mi;break;case ps.rotation:h=ui;break;case ps.translation:case ps.scale:h=di;break;default:n.itemSize===1?h=Mi:h=di;break}let u=s.interpolation!==void 0?jx[s.interpolation]:Is,d=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let _=new h(c[f]+"."+ps[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Zh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ui?Yh:Qc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function sv(i,e,t){let n=e.attributes,s=new fn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){let h=Zh(Or[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,c=new I;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=Zh(Or[d.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Pn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Rf(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=jh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return St.workingColorSpace!==Fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),Ri(i,e),sv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?$x(i,e.targets,t):i})}var eu=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var b=new Uint8Array(p.length),S=0;S<p.length;++S){var E=p.charCodeAt(S);b[S]=E>96?E-97:E>64?E-39:E+4}for(var T=0,S=0;S<p.length;++S)b[T++]=b[S]<60?n[b[S]]:(b[S]-60)*64+b[++S];return b.buffer.slice(0,T)}function c(p,b,S,E,T,M,C){var x=p.exports.sbrk,w=E+3&-4,R=x(w*T),F=x(M.length),B=new Uint8Array(p.exports.memory.buffer);B.set(M,F);var Q=b(R,E,T,F,M.length);if(Q==0&&C&&C(R,w,T),S.set(B.subarray(R,R+E*T)),x(R-x(0)),Q!=0)throw new Error("Malformed buffer data: "+Q)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(S){var E=S.data;b.pending-=E.count,b.requests[E.id][E.action](E.value),delete b.requests[E.id]},b}function g(p){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),S=new Blob([b],{type:"text/javascript"}),E=URL.createObjectURL(S),T=u.length;T<p;++T)u[T]=f(E);for(var T=p;T<u.length;++T)u[T].object.postMessage({});u.length=p,URL.revokeObjectURL(E)}function _(p,b,S,E,T){for(var M=u[0],C=1;C<u.length;++C)u[C].pending<M.pending&&(M=u[C]);return new Promise(function(x,w){var R=new Uint8Array(S),F=++d;M.pending+=p,M.requests[F]={resolve:x,reject:w},M.object.postMessage({id:F,count:p,size:b,source:R,mode:E,filter:T},[R.buffer])})}function m(p){var b=p.data;self.ready.then(function(S){if(!b.id)return self.close();try{var E=new Uint8Array(b.count*b.size);c(S,S.exports[b.mode],E,b.count,b.size,b.source,S.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:E},[E.buffer])}catch(T){self.postMessage({id:b.id,count:b.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,b,S,E,T){c(r,r.exports.meshopt_decodeVertexBuffer,p,b,S,E,r.exports[l[T]])},decodeIndexBuffer:function(p,b,S,E){c(r,r.exports.meshopt_decodeIndexBuffer,p,b,S,E)},decodeIndexSequence:function(p,b,S,E){c(r,r.exports.meshopt_decodeIndexSequence,p,b,S,E)},decodeGltfBuffer:function(p,b,S,E,T,M){c(r,r.exports[h[T]],p,b,S,E,r.exports[l[M]])},decodeGltfBufferAsync:function(p,b,S,E,T){return u.length>0?_(p,b,S,h[E],l[T]):a.then(function(){var M=new Uint8Array(p*b);return c(r,r.exports[h[E]],M,p,b,S,r.exports[l[T]]),M})}}})();var Gr=class i extends Rt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Ge(t.color):new Ge(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Yn,u=new I,d=new I,f=new I,g=new qe,_=new I(0,0,-1),m=new Nt,p=new I,b=new I,S=new Nt,E=new qe,T=new gn(r,a,{samples:l,type:Zn}),M=new bn({name:c.name!==void 0?c.name:"unspecified",uniforms:Gs.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});M.uniforms.tDiffuse.value=T.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=E,this.material=M,this.onBeforeRender=function(C,x,w){let R=this._getReflectionCamera(w);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(w.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),g.extractRotation(w.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(f),b.subVectors(d,_),b.reflect(u).negate(),b.add(d),R.position.copy(p),R.up.set(0,1,0),R.up.applyMatrix4(g),R.up.reflect(u),R.lookAt(b),R.far=w.far,R.updateMatrixWorld(),R.projectionMatrix.copy(w.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(R.projectionMatrix),E.multiply(R.matrixWorldInverse),E.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(R.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let B=R.projectionMatrix;R.isOrthographicCamera?(S.x=(Math.sign(m.x)+B.elements[8])/B.elements[0],S.y=(Math.sign(m.y)+B.elements[9])/B.elements[5],S.z=-w.far,S.w=1):(S.x=(Math.sign(m.x)+B.elements[8])/B.elements[0],S.y=(Math.sign(m.y)+B.elements[9])/B.elements[5],S.z=-1,S.w=(1+B.elements[10])/B.elements[14]),m.multiplyScalar(2/m.dot(S)),B.elements[2]=m.x,B.elements[6]=m.y,R.isOrthographicCamera?(B.elements[10]=m.z-o,B.elements[14]=m.w-1):(B.elements[10]=m.z+1-o,B.elements[14]=m.w),n.visible=!1;let Q=C.getRenderTarget(),W=C.xr.enabled,P=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(T),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(x,R),C.xr.enabled=W,C.shadowMap.autoUpdate=P,C.setRenderTarget(Q);let z=w.viewport;z!==void 0&&C.state.viewport(z),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()},this._getReflectionCamera=function(C){let x=this._reflectionCameras.get(C);return x===void 0&&(x=C.clone(),this._reflectionCameras.set(C,x)),x}}};Gr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var{lerp:Vs}=ct,Cn=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let i=0;i<256;i++)Cn[256+i]=Cn[i];function tu(i){return i*i*i*(i*(i*6-15)+10)}function ms(i,e,t,n){let s=i&15,r=s<8?e:t,a=s<4?t:s==12||s==14?e:n;return((s&1)==0?r:-r)+((s&2)==0?a:-a)}var Wc=class{noise(e,t,n){let s=Math.floor(e),r=Math.floor(t),a=Math.floor(n),o=s&255,c=r&255,l=a&255;e-=s,t-=r,n-=a;let h=e-1,u=t-1,d=n-1,f=tu(e),g=tu(t),_=tu(n),m=Cn[o]+c,p=Cn[m]+l,b=Cn[m+1]+l,S=Cn[o+1]+c,E=Cn[S]+l,T=Cn[S+1]+l;return Vs(Vs(Vs(ms(Cn[p],e,t,n),ms(Cn[E],h,t,n),f),Vs(ms(Cn[b],e,u,n),ms(Cn[T],h,u,n),f),g),Vs(Vs(ms(Cn[p+1],e,t,d),ms(Cn[E+1],h,t,d),f),Vs(ms(Cn[b+1],e,u,d),ms(Cn[T+1],h,u,d),f),g),_)}};function Ff(i,e,t,n=!1,s=!1,r=!1,a){let o=new Map,c="",l=0,h=0,u=0,d=0,f=Math.max(1,e.clientWidth),g=Math.max(1,e.clientHeight),_=.88,m=Math.PI*2,p=!1,b=0,S=a?.74:.65,E=new Bt,T=new Bt,M=i.position.clone().normalize(),C=i.up.clone(),x=new ya;a&&x.setFromVector3(a.position.clone().sub(a.target));let w=x.phi,R=w,F=new I,B=new Bt,Q=1100,W=null,P=!1,z=i.position.length(),H=z,K=z,se=12,le=e.style.touchAction,ge=new I,Fe=new Bt;e.style.touchAction="none";let ht=new cs;function dt(j,Qe){let A=Math.sqrt(j*j+Qe*Qe);if(A<1e-6)return;ge.set(-Qe/A,-j/A,0),s&&ge.applyQuaternion(i.quaternion);let v=A*m;Fe.setFromAxisAngle(ge,v),t.quaternion.premultiply(Fe).normalize()}function Ve(j){W!==null||j.button!==0||o.size>=2||o.size&&(c!=="touch"||j.pointerType!=="touch")||(c=j.pointerType,o.set(j.pointerId,{x:j.clientX,y:j.clientY,time:j.timeStamp}),l=h=0,o.size===2&&(u=d=0),p=!1,e.setPointerCapture(j.pointerId))}function $(j){return ct.clamp(j,se,Math.max(55,K*1.65))}function ve(j){let Qe=o.get(j.pointerId);if(!Qe)return;let A=j.clientX,v=j.clientY;if(o.size===2&&a)l=h=0;else if(o.size===2){let O=Array.from(o.values()).find(oe=>oe!==Qe),Z=Math.max(8,Math.hypot(Qe.x-O.x,Qe.y-O.y)),ie=Math.max(8,Math.hypot(A-O.x,v-O.y));H=$(H*Z/ie)}else if(P){let O=(v-Qe.y)/g;R=ct.clamp(R+O*1.55,w-.27,w+.16)}else{let O=a?f:Math.max(1,e.clientWidth),Z=a?g:Math.max(1,e.clientHeight),ie=c==="touch",oe=(A-Qe.x)/(ie?O*1.35:O),ue=(v-Qe.y)/Z;if(a){u+=oe,d+=ue;let X=Math.max(4,j.timeStamp-Qe.time),ee=1-Math.exp(-X/24),be=(ie?.53:.81)*16.67/X;l+=(ct.clamp(oe*be,-.035,.035)-l)*ee,h+=(ct.clamp(ue*be,-.035,.035)-h)*ee}else dt(oe,ue),l=ie?ct.clamp(oe*.46,-.035,.035):oe,h=ie?ct.clamp(ue*.46,-.035,.035):ue}Qe.x=A,Qe.y=v,Qe.time=j.timeStamp}function ce(j){let Qe=o.size===2,A=o.get(j.pointerId)?.time;o.delete(j.pointerId)&&(o.size||(c=""),(Qe||j.type!=="pointerup"||a&&A!==void 0&&j.timeStamp-A>85)&&(l=h=0))}function Oe(j){if(j.preventDefault(),a)return;let Qe=j.deltaMode===1?16:j.deltaMode===2?e.clientHeight:1;H=$(H+j.deltaY*Qe*.04)}e.addEventListener("pointerdown",Ve),e.addEventListener("pointermove",ve),e.addEventListener("pointerup",ce),e.addEventListener("pointercancel",ce),e.addEventListener("lostpointercapture",ce),e.addEventListener("wheel",Oe,{passive:!1});function ze(j){E.copy(t.quaternion),T.copy(j),b=0,p=!a||E.angleTo(T)>1e-4,l=h=0,u=d=0}function Ae(j){F.copy(i.position),B.copy(i.quaternion),W=performance.now(),P=j,j?i.up.set(0,1,0):i.up.copy(C);for(let Qe of o.keys())e.hasPointerCapture(Qe)&&e.releasePointerCapture(Qe);o.clear(),c=""}function ft(j){P&&Ae(!1),ze(j)}function st(){ft(new Bt),s&&(H=K)}function pt(){ft(new Bt().setFromAxisAngle(new I(1,0,0),Math.PI)),s&&(H=K)}function Be(){let j=new Bt;s||j.setFromEuler(new li(-.28,.25,0)),ft(j),H=K}function Ke(){let j=new I(0,1,0).applyQuaternion(t.quaternion).dot(M)<0,Qe=new Bt().setFromAxisAngle(new I(1,0,0),(j?Math.PI:0)-.64);ft(Qe),s&&(H=Math.max(K,22))}function It(){let j=new I(0,1,0).applyQuaternion(t.quaternion).dot(M)<0;ft(new Bt().setFromAxisAngle(new I(1,0,0),(j?Math.PI:0)-1.34)),s&&(H=Math.max(K,23))}function wt(){!a||P||(x.phi=R=w,Ae(!0),ze(new Bt))}function Jt(){a&&(i.position.setFromSpherical(x).multiplyScalar(Math.max(1,1.2/i.aspect)).add(a.target),i.lookAt(a.target))}function L(j){f=Math.max(1,e.clientWidth),g=Math.max(1,e.clientHeight);let Qe=j/K;K=j,z=$(z*Qe),H=$(H*Qe),W===null&&(P?Jt():i.position.copy(M).multiplyScalar(z))}function Wt(){let j=ht.getDelta(),Qe=Math.min(j,.05),A=r?Math.min(j,.12)*60:1,v=u!==0||d!==0;if(v&&(dt(u,d),u=d=0),p){b+=(n?j:Qe)/S,b>=1&&(b=1,p=!1);let O=a?ct.smootherstep(b,0,1):b<.5?2*b*b:-1+(4-2*b)*b;t.quaternion.slerpQuaternions(E,T,O)}else if(!v&&o.size===0&&(Math.abs(l)>1e-5||Math.abs(h)>1e-5)){let O=Math.pow(_,A),Z=r?(1-O)/(1-_):1;dt(l*Z,h*Z),l*=O,h*=O}if(P?(x.phi=ct.damp(x.phi,R,19,Math.min(j,.12)),Math.abs(R-x.phi)<.001&&(x.phi=R),Jt()):(z+=(H-z)*(r?1-Math.pow(.9,A):.1),r&&Math.abs(H-z)<.012&&(z=H),i.position.copy(M).multiplyScalar(z),i.lookAt(0,0,0)),W!==null){let O=Math.min(1,(performance.now()-W)/Q);if(O>=1)W=null;else{let Z=O*O*(3-2*O);i.position.lerp(F,1-Z),i.quaternion.slerp(B,1-Z)}}}function at(){return W!==null?!0:P?o.size>0||Math.abs(R-x.phi)>.001:o.size>0||p||u!==0||d!==0||Math.abs(l)>42e-5||Math.abs(h)>42e-5||Math.abs(H-z)>.035}function Ct(){e.removeEventListener("pointerdown",Ve),e.removeEventListener("pointermove",ve),e.removeEventListener("pointerup",ce),e.removeEventListener("pointercancel",ce),e.removeEventListener("lostpointercapture",ce),e.removeEventListener("wheel",Oe);for(let j of o.keys())e.hasPointerCapture(j)&&e.releasePointerCapture(j);o.clear(),e.style.touchAction=le}return{update:Wt,isMoving:at,dispose:Ct,resize:L,viewFront:st,viewBack:pt,resetView:Be,viewRelief:Ke,viewProfile:It,viewDetail:wt,isDetailView:()=>P,isCameraTransitioning:()=>W!==null}}var nu={wechatId:"Guzhivi",qrImage:"data:image/png;base64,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",qrModules:["111111101111111111101001001111111","100000101011110010100111101000001","101110100111100101001001001011101","101110101010001010011010001011101","101110100101001000001110001011101","100000100010011000111010101000001","111111101010101010101010101111111","000000001000000001101000100000000","101101110111111000110101001001011","011111010000000110110101001101101","000100100100101011000101100111011","000000011011011110111000110101011","001111101111000100110000100111001","001110010101110011100010110100110","110011111111111111000010001000000","110001000110100010111110111101100","000001110110010110111110011010100","011000000011000001001101101011011","111011100101100111001110010110110","001010011001111000010010110010000","010100100101100100101110100001110","101000001111001101100111000000101","000111100110000011000011011001111","011011000001111010010011100111010","101110100010001100000001111110000","000000001010011011010000100011001","111111101001011010011001101010000","100000101010110000010101100011111","101110100111001001001001111110110","101110101110101000111110110100001","101110101010110000010011001100000","100000100100001111010001000110001","111111101010110111100101011011100"]};var Df=["111111101001001111111","100000101110101000001","101110101111101011101","101110100010101011101","101110101110101011101","100000100101101000001","111111101010101111111","000000000101100000000","100111111110110010111","100000010010110110000","101010101010001111101","101101010001010001000","111101101100010000010","000000001010110010010","111111101100100010110","100000101100111000001","101110101101111001100","101110101111111001000","101110100111101010111","100000100111000010010","111111101100001010010"];function av(){let e=Df.length+8,t=Df.flatMap((s,r)=>Array.from(s,(a,o)=>a==="1"?`M${o+4} ${r+4}h1v1h-1z`:"")).join(""),n=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${e}" shape-rendering="crispEdges"><path fill="white" d="M0 0h${e}v${e}H0z"/><path fill="black" d="${t}"/></svg>`;return`data:image/svg+xml,${encodeURIComponent(n)}`}var ru=nu,qc=ru.wechatId?.trim()||"",su=ru.phone?.trim()||"",Bf=su.replace(/[\s()-]/g,""),Uf=nu.qrImage.trim(),iu=/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/.test(Uf)?Uf:null,Qi={value:qc||su||"+86 138 0013 8000",label:qc?"\u5FAE\u4FE1\u53F7":su?"\u7535\u8BDD\u53F7\u7801":"\u793A\u4F8B\u53F7\u7801",dialHref:!qc&&/^\+?\d{3,15}$/.test(Bf)?`tel:${Bf}`:null,instruction:iu?qc?"\u7528\u5FAE\u4FE1\u626B\u4E00\u626B\uFF0C\u6DFB\u52A0\u597D\u53CB":"\u7528\u624B\u673A\u76F8\u673A\u626B\u63CF\u4E8C\u7EF4\u7801":"\u6D4B\u8BD5\u4E8C\u7EF4\u7801 \xB7 \u626B\u63CF\u540E\u663E\u793A ECO CARD QR DEMO",qrModules:ru.qrModules,qrImage:iu,scanImage:iu??av()};var Na={nx:.137,nz:.08,width:10.2,height:1.33,angle:.52},G1=Math.cos(Na.angle),z1=Math.sin(Na.angle);var Pa={width:17.5,length:10,thickness:.075,segments:96};var W1=Math.cos(Na.angle),q1=Math.sin(Na.angle);var ov=Math.hypot(15,25),cv=Math.hypot(Pa.width/2+.45,Pa.length/2+.3,2.6),J1=new I(0,.9,.44).normalize();function Nf(i,e){let t=Math.tan(ct.degToRad(i/2)),n=Math.atan(t*Math.max(.1,e)*.86);return Math.max(ov,cv/Math.sin(n))}function Pf(){let e=new Uint8Array(36864),t=[190,194,206],n=[220,202,213],s=[235,226,226],{lerp:r}=ct;for(let o=0;o<96;o++){let c=o/95;for(let l=0;l<96;l++){let h=l/95-.44,u=.74*Math.exp(-3.8*(h**2+1.7*(c-.51)**2)),d=(o*96+l)*4;for(let f=0;f<3;f++){let g=r(t[f],n[f],c);e[d+f]=Math.round(r(g,s[f],u))}e[d+3]=255}}let a=new Tn(e,96,96);return a.colorSpace=Yt,a.minFilter=Ut,a.magFilter=Ut,a.needsUpdate=!0,a}function Lf(i){let e=new Ns(15262952,.42);i.add(e);let t=new fi(16773080,1.58);t.position.set(-12,17,9),t.castShadow=!0,t.shadow.mapSize.width=1024,t.shadow.mapSize.height=1024,t.shadow.camera.near=.5,t.shadow.camera.far=50;let n=13;t.shadow.camera.left=-n,t.shadow.camera.right=n,t.shadow.camera.top=n,t.shadow.camera.bottom=-n,t.shadow.bias=-65e-5,t.shadow.normalBias=.018,t.shadow.radius=2.3,t.shadow.intensity=.84,i.add(t);let s=new fi(13228784,.63);s.position.set(9,-7,13),i.add(s);let r=new Us(11389159,7627600,.65);i.add(r)}var lv=148;function Of(i,e,t=!1){let{width:n,length:s}=Pa,r=t?224:lv,a=new Float32Array(r*3),o=new Float32Array(r*4),c=50177,l=()=>(c=Math.imul(c,1664525)+1013904223>>>0,c/4294967296);for(let g=0;g<r;g++)a.set([(l()-.5)*(n+4.4),l(),(l()-.5)*(s+4.2)],g*3),o.set([.46+l()*.62,(t?.061:.047)+l()**2*(t?.098:.084),l()*Math.PI*2,l()],g*4);let h=new Xt;h.setAttribute("position",new jt(a,3)),h.setAttribute("flakeTraits",new jt(o,4));let u={elapsedTime:{value:0},faceVisibility:{value:0},pixelRatio:{value:i},viewportHeight:{value:e}},d=new bn({uniforms:u,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      attribute vec4 flakeTraits;
      uniform float elapsedTime;
      uniform float faceVisibility;
      uniform float pixelRatio;
      uniform float viewportHeight;
      varying float opacity;

      void main() {
        float fallDistance = 8.0;
        float fallProgress = fract(position.y + elapsedTime * flakeTraits.x / fallDistance);
        float swayPhase = flakeTraits.z;
        vec3 shifted = vec3(
          position.x + 0.38 * sin(elapsedTime * 0.74 + swayPhase) + 0.25 * sin(fallProgress * 6.283 + swayPhase) ${t?"+ 1.35 * (fallProgress - .5)":""},
          7.25 - fallProgress * fallDistance,
          position.z + 0.25 * cos(elapsedTime * 0.59 + swayPhase) ${t?"- .85 * (fallProgress - .5)":""}
        );
        vec4 viewPosition = modelViewMatrix * vec4(shifted, 1.0);
        float perspectiveScale = 0.5 * viewportHeight * projectionMatrix[1][1] / max(1.0, -viewPosition.z);
        gl_PointSize = clamp(flakeTraits.y * perspectiveScale, ${t?"1.35, 5.3":"1.1, 4.2"}) * pixelRatio;
        gl_Position = projectionMatrix * viewPosition;
        opacity = smoothstep(0.0, 0.12, fallProgress) * (1.0 - smoothstep(0.77, 1.0, fallProgress));
        opacity *= mix(${t?"0.46, 0.96":"0.36, 0.87"}, flakeTraits.w);
        opacity *= faceVisibility;
      }
    `,fragmentShader:`
      varying float opacity;

      void main() {
        float radius = length(gl_PointCoord * 2.0 - 1.0);
        if (radius >= 1.0) discard;
        float coverage = 1.0 - smoothstep(0.27, 1.0, radius);
        vec3 snowColor = mix(vec3(0.62, 0.72, 0.79), vec3(0.99, 1.0, 1.0), coverage);
        gl_FragColor = vec4(snowColor, coverage * opacity);
        #include <colorspace_fragment>
      }
    `}),f=new Bs(h,d);return f.frustumCulled=!1,f.visible=!1,{flakes:f,count:r,update(g,_){let m=ct.smoothstep(Math.abs(_),.08,.5),p=(t?.36+.64*m:m)*(_<0?t?.9:.72:1);f.visible=p>0,u.faceVisibility.value=p,u.elapsedTime.value=g},resize(g,_){u.viewportHeight.value=g,_!==void 0&&(u.pixelRatio.value=_)},dispose(){h.dispose(),d.dispose()}}}function kf(i,e,t,n,s=180,r){if(e)return i.lastMotion=n,i.mode="motion";if(n-i.lastMotion<s)return i.mode="motion";if(r)return i.mode=r;let a=i.mode==="full"?t<20:t<18.7;return i.mode=a?"full":"balanced"}function Gf(i,e){return Math.min(e,i==="motion"?.72:i==="balanced"?1:1.25)}function au(i){return i==="motion"?256:i==="balanced"?512:640}function zf(i,e){let t=Math.min(3,Math.max(0,Math.floor((i+8.75)/4.375)));return Math.min(2,Math.max(0,Math.floor((e+5)/(10/3))))*4+t}function Hf(i,e){let t=i.geometry.getAttribute("position"),n=i.geometry.getIndex();if(!n)throw new Error("The lake shoreline requires an indexed surface");let s=new I,r=new fn,a=Array.from({length:t.count},(J,he)=>(s.fromBufferAttribute(t,he).applyMatrix4(i.matrixWorld),r.expandByPoint(s),new it(s.x,s.z))),o=new Map;for(let J=0;J<n.count;J+=3)for(let he=0;he<3;he++){let Ue=n.getX(J+he),Me=n.getX(J+(he+1)%3),Xe=Ue<Me?`${Ue}:${Me}`:`${Me}:${Ue}`,je=o.get(Xe);je?je.uses++:o.set(Xe,{a:Ue,b:Me,uses:1})}let c=[...o.values()].filter(J=>J.uses===1).map(({a:J,b:he})=>{let Ue=a[J],Me=a[he],Xe=Me.clone().sub(Ue);return{start:Ue,end:Me,delta:Xe,lengthSquared:Xe.lengthSq()}}).filter(J=>J.lengthSquared>1e-10);if(!c.length)throw new Error("The lake surface has no shoreline");function l(J,he){let Ue=!1;for(let{start:Me,end:Xe,delta:je}of c)Me.y>he!=Xe.y>he&&J<Me.x+je.x*(he-Me.y)/je.y&&(Ue=!Ue);return Ue}let h=.32,u=new it(r.min.x-h,r.min.z-h),d=new it(r.max.x+h-u.x,r.max.z+h-u.y),f=288,g=208,_=new Uint8Array(f*g),{clamp:m,smoothstep:p}=ct,b=.075+.16,S=b*b,E=c.map(J=>({...J,minX:Math.min(J.start.x,J.end.x)-b,maxX:Math.max(J.start.x,J.end.x)+b,minZ:Math.min(J.start.y,J.end.y)-b,maxZ:Math.max(J.start.y,J.end.y)+b}));for(let J=0;J<g;J++){let he=u.y+(J+.5)/g*d.y,Ue=E.filter(Me=>he>=Me.minZ&&he<=Me.maxZ);if(Ue.length)for(let Me=0;Me<f;Me++){let Xe=u.x+(Me+.5)/f*d.x,je=S;for(let{start:_t,delta:Dt,lengthSquared:$t,minX:U,maxX:q}of Ue){if(Xe<U||Xe>q)continue;let Y=Xe-_t.x,ae=he-_t.y,De=m((Y*Dt.x+ae*Dt.y)/$t,0,1);je=Math.min(je,(Y-De*Dt.x)**2+(ae-De*Dt.y)**2)}if(je>=S)continue;let bt=Math.sqrt(je),tt=.5+.27*Math.sin(8.8*Xe-5.8*he+Math.sin(7.6*he))+.19*Math.cos(18.3*he+13.4*Xe),Ft=(1-p(bt,.012,.075+.16*tt))*(.51+.42*tt);_[J*f+Me]=Math.round(255*Ft)}}let T=new Tn(_,f,g,us);T.colorSpace=Bn,T.minFilter=T.magFilter=Ut,T.needsUpdate=!0;let M=[[-.43,.22],[-.35,-.25],[.045,.46],[.33,.35]],C=i.userData.drink_ripple_events,x=new it(C[1],C[2]),w=[5524288,6906700,5462091,7827556,4344381],R=new hi(new ua(1,1),new Dn({roughness:.6}),M.length*9);R.name="\u6E56\u5CB8 \xB7 \u9732\u51FA\u6C34\u9762\u7684\u7EC6\u783E",R.receiveShadow=!0;let F=e.geometry.getAttribute("position"),B=e.geometry.getIndex(),Q=Array.from({length:F.count},(J,he)=>new I().fromBufferAttribute(F,he).applyMatrix4(e.matrixWorld)),W=new fn().setFromPoints(Q),P=.4,z=J=>Math.floor((J-W.min.x)/P),H=J=>Math.floor((J-W.min.z)/P),K=z(W.max.x)+1,se=H(W.max.z)+1,le=new Map,ge=J=>B?B.getX(J):J;for(let J=0;J<(B?.count??Q.length);J+=3){let he=Q[ge(J)],Ue=Q[ge(J+1)],Me=Q[ge(J+2)],Xe=z(Math.max(he.x,Ue.x,Me.x)),je=H(Math.max(he.z,Ue.z,Me.z));for(let bt=H(Math.min(he.z,Ue.z,Me.z));bt<=je;bt++)for(let tt=z(Math.min(he.x,Ue.x,Me.x));tt<=Xe;tt++){let Ft=bt*K+tt,_t=le.get(Ft);_t||(_t=[],le.set(Ft,_t)),_t.push(J)}}let Fe=new yi(new I,new I(0,-1,0)),ht=new I,dt=e.material.side,Ve=dt===xn,$=new I,ve=new I,ce=new I,Oe=new I,ze=new Kt,Ae=new Ge,ft=[];function st(J){let he=z(J.x),Ue=H(J.y);if(he<0||he>=K||Ue<0||Ue>=se)return;Fe.origin.set(J.x,3,J.y);let Me=-1/0,Xe=-1;for(let je of le.get(Ue*K+he)??[]){let bt=Q[ge(je)],tt=Q[ge(je+1)],Ft=Q[ge(je+2)],_t=Fe.intersectTriangle(Ve?Ft:bt,tt,Ve?bt:Ft,dt!==Zt,ht);_t&&_t.y>=-2&&_t.y>Me&&(Me=_t.y,Xe=je,$.copy(_t))}if(!(Xe<0))return ve.fromBufferAttribute(F,ge(Xe)),ce.fromBufferAttribute(F,ge(Xe+1)),Oe.fromBufferAttribute(F,ge(Xe+2)),{point:$,face:{normal:xi.getNormal(ve,ce,Oe,new I)}}}let pt=83219,Be=()=>(pt=Math.imul(pt,1664525)+1013904223>>>0,pt/4294967296);function Ke(J,he){let Ue=new it(r.min.x+(J+.5)*(r.max.x-r.min.x),r.min.z+(he+.5)*(r.max.z-r.min.z)),Me=c.reduce((tt,Ft)=>Ft.start.distanceToSquared(Ue)<tt.start.distanceToSquared(Ue)?Ft:tt),Xe=Me.start.clone().lerp(Me.end,.5),je=Me.delta.clone().normalize(),bt=new it(-je.y,je.x);return l(Xe.x+bt.x*.025,Xe.y+bt.y*.025)&&bt.negate(),{mid:Xe,tangent:je,normal:bt}}for(let[J,he]of M){let{mid:Ue,tangent:Me,normal:Xe}=Ke(J,he);for(let je=0;je<9;je++){let bt=Ue.clone().addScaledVector(Me,(Be()-.5)*.42).addScaledVector(Xe,.037+Be()*.12);if(l(bt.x,bt.y)||bt.distanceToSquared(x)<.32**2||ft.some(_t=>_t.distanceToSquared(bt)<.045**2))continue;let tt=st(bt);if(!tt||tt.point.y<r.min.y-.02||tt.point.y>r.max.y+.22)continue;let Ft=.019+Be()*.048;ze.position.copy(tt.point),ze.position.y+=Ft*.1,ze.rotation.set((Be()-.5)*.26,Be()*Math.PI*2,(Be()-.5)*.32),ze.scale.set(Ft,Ft*(.32+Be()*.25),Ft*(.68+Be()*.33)),ze.updateMatrix(),R.setMatrixAt(ft.length,ze.matrix),R.setColorAt(ft.length,Ae.setHex(w[Math.floor(Be()*w.length)])),ft.push(bt)}}R.count=ft.length,R.instanceMatrix.needsUpdate=!0;let It=[],wt=[],Jt=[],L=[],Wt=[5206328,6521927,5535815,7834451,4613945],at=new lt().getNormalMatrix(e.matrixWorld),Ct=new I,j=[[-.31,-.35],[.1,.46],[.4,-.24]].map(([J,he])=>Ke(J,he).mid),Qe=0,A=0;for(let J of c){let he=J.delta.clone().normalize(),Ue=new it(-he.y,he.x),Me=J.start.clone().lerp(J.end,.5);l(Me.x+Ue.x*.025,Me.y+Ue.y*.025)&&Ue.negate();let Xe=Me.x<r.min.x+.32*(r.max.x-r.min.x),je=Math.max(1,Math.round(Math.sqrt(J.lengthSquared)*(Xe?18:11)));for(let bt=0;bt<je;bt++){let tt=J.start.clone().lerp(J.end,(bt+.24+Be()*.52)/je),Ft=.5+.5*Math.sin(7.8*tt.x+8.4*tt.y+Math.sin(4.1*tt.y)),_t=.021+Be()*(.038+.145*Ft);if(tt.addScaledVector(Ue,_t),l(tt.x,tt.y))continue;let Dt=st(tt);if(!Dt||!Dt.face||Dt.point.y<r.min.y-.01||Dt.point.y>r.max.y+.28)continue;Ct.copy(Dt.face.normal).applyNormalMatrix(at);let $t=tt.distanceToSquared(x)<.33**2,U=.5+.5*Math.sin(10.4*tt.x+5.6*tt.y+Math.sin(6.1*tt.y)),q=Math.floor(($t?5:Xe?10:7)+U*7+Be()*4),Y=Math.min(...j.map(De=>De.distanceToSquared(tt))),ae=(1-p(Y,.17**2,.48**2))*p(tt.distanceToSquared(x),.43**2,.63**2);for(let De=0;De<q;De++){let ye=tt.x+(Be()-.5)*.15,Ee=tt.y+(Be()-.5)*.13;if(l(ye,Ee))continue;let Le=Dt.point.y-((ye-tt.x)*Ct.x+(Ee-tt.y)*Ct.z)/Math.max(.4,Ct.y)-.006,mt=1-p(_t,.028,.135),ut=(.038+Be()*(.085+.098*Ft))*($t?.39:1.13*(1-.36*mt)),Je=Math.atan2(-Ue.y,-Ue.x)+(Be()-.5)*3.9,Ne=Math.cos(Je),Ze=Math.sin(Je),rt=.005+Be()*.01,y=Be(),D=ae*p(y,.26,.84),k=ut*(.16+y*.43)+.19*D,G=Le+ut*(1-.36*D),V=ye+Ne*k,de=Ee+Ze*k,fe=It.length/3;It.push(ye-Ze*rt,Le,Ee+Ne*rt,ye+Ze*rt,Le,Ee-Ne*rt,ye+Ne*k*.32-Ze*rt*.58,Le+ut*.57,Ee+Ze*k*.32+Ne*rt*.58,ye+Ne*k*.32+Ze*rt*.58,Le+ut*.57,Ee+Ze*k*.32-Ne*rt*.58,V,G,de),Ae.setHex(Wt[Math.floor(Be()*Wt.length)]);for(let Se of[.64,.64,.91,.91,1.08])wt.push(Ae.r*Se,Ae.g*Se,Ae.b*Se);Jt.push(0,0,ut*.12,ut*.12,ut*.22),L.push(fe,fe+1,fe+2,fe+1,fe+3,fe+2,fe+2,fe+3,fe+4),Qe++,G>r.max.y&&l(V,de)&&A++}}}let v=0,O=[6060092,7110980,5139776,8556625],Z=[[0,0,.53],[.13,.41,1],[.47,.82,.68]];for(let[J,he,Ue]of[[-.41,-.29,.91],[-.38,.34,1.06],[.3,.4,.88]]){let{mid:Me,tangent:Xe,normal:je}=Ke(J,he),bt=Me.clone().addScaledVector(je,.085);if(bt.distanceToSquared(x)<.6**2)continue;let tt=0;for(let Ft=0;Ft<22;Ft++){let _t=bt.clone().addScaledVector(Xe,(Be()-.5)*.15).addScaledVector(je,(Be()-.5)*.09);if(l(_t.x,_t.y))continue;let Dt=st(_t);if(!Dt||Dt.point.y<r.min.y-.02||Dt.point.y>r.max.y+.31)continue;let $t=Math.atan2(-je.y,-je.x)+(Be()-.5)*4.8,U=Math.cos($t),q=Math.sin($t),Y=(.14+Be()*.18)*Ue*1.15,ae=(.065+Be()*.13)*Ue,De=(.007+Be()*.008)*Ue,ye=It.length/3;Ae.setHex(Ft%8===0?9667163:O[Ft%O.length]);for(let[Ee,Le,mt]of Z){let ut=_t.x+U*ae*Ee,Je=_t.y+q*ae*Ee,Ne=Dt.point.y+Y*Le,Ze=De*mt;It.push(ut-q*Ze,Ne,Je+U*Ze,ut,Ne+.003*mt,Je,ut+q*Ze,Ne,Je-U*Ze);for(let rt of[.65+Le*.34,.79+Le*.27,.59+Le*.3])wt.push(Ae.r*rt,Ae.g*rt,Ae.b*rt);Jt.push(Y*Le*.28,Y*Le*.28,Y*Le*.28)}It.push(_t.x+U*ae,Dt.point.y+Y*(.88+Be()*.12),_t.y+q*ae),wt.push(Ae.r*1.12,Ae.g*1.11,Ae.b*1.04),Jt.push(Y*.33);for(let Ee=0;Ee<2;Ee++){let Le=ye+Ee*3;L.push(Le,Le+1,Le+3,Le+1,Le+4,Le+3,Le+1,Le+2,Le+4,Le+2,Le+5,Le+4)}L.push(ye+6,ye+7,ye+9,ye+7,ye+8,ye+9),tt++}tt&&v++}let ie=e.geometry.getAttribute("position"),oe=e.geometry.getIndex(),ue=new I,X=new I,ee=new I,be=new I,Ie=new I,_e=new I,pe=new I,Ye=new I,et=r.max.y,vt=[5402169,6651461,7702603,4810808];if(oe)for(let J=0;J<oe.count;J+=3){if(ue.fromBufferAttribute(ie,oe.getX(J)).applyMatrix4(e.matrixWorld),X.fromBufferAttribute(ie,oe.getX(J+1)).applyMatrix4(e.matrixWorld),ee.fromBufferAttribute(ie,oe.getX(J+2)).applyMatrix4(e.matrixWorld),Math.min(ue.y,X.y,ee.y)>et||Math.max(ue.y,X.y,ee.y)<=et)continue;let he=0,Ue=[ue,X,ee];for(let q=0;q<3;q++){let Y=Ue[q],ae=Ue[(q+1)%3];Y.y>et!=ae.y>et&&(he++===0?be:Ie).lerpVectors(Y,ae,(et-Y.y)/(ae.y-Y.y))}if(he!==2)continue;let Me=(be.x+Ie.x)*.5,Xe=(be.z+Ie.z)*.5;if(!l(Me,Xe))continue;let je=.5+.31*Math.sin(Me*3.6+Xe*1.9)+.18*Math.sin(Xe*6.1-Me*2.4);if(je<.32||Math.hypot(Me-x.x,Xe-x.y)<.29||(Ye.crossVectors(_e.subVectors(X,ue),pe.subVectors(ee,ue)),Math.abs(Ye.y)<1e-8))continue;let bt=-Ye.x/Ye.y,tt=-Ye.z/Ye.y,Ft=Math.max(.001,Math.hypot(bt,tt)),_t=bt/Ft,Dt=tt/Ft,$t=be.distanceTo(Ie),U=Math.ceil($t*(12+8*je));for(let q=0;q<U;q++){let Y=(q+.18+.64*Be())/U,ae=be.x+(Ie.x-be.x)*Y,De=be.z+(Ie.z-be.z)*Y;for(let ye=0;ye<8;ye++){let Ee=.006+Be()*.087,Le=(Be()-.5)*.067,mt=ae+Ee*_t-Le*Dt,ut=De+Ee*Dt+Le*_t,Je=et+Ft*Ee-.002,Ne=(.024+.068*Be())*(.65+je),Ze=Math.atan2(-Dt,-_t)+(Be()-.5)*3,rt=Math.cos(Ze),y=Math.sin(Ze),D=Ne*(.49+.83*Be()),k=.003+.004*Be(),G=It.length/3;It.push(mt-y*k,Je,ut+rt*k,mt+y*k,Je,ut-rt*k,mt+.38*D*rt,Je+.66*Ne,ut+.38*D*y,mt+D*rt,Je+Ne*.86,ut+D*y),Ae.setHex(vt[Math.floor(Be()*vt.length)]);for(let V of[.59,.72,.96,1.08])wt.push(Ae.r*V,Ae.g*V,Ae.b*V);Jt.push(0,0,.12*Ne,.21*Ne),L.push(G,G+1,G+2,G+1,G+3,G+2),Qe++}}}let N=[4414514,5400120,6715458,4085044],me=[[-7.36,-1.98,.26],[-6.61,-.74,.22],[-5.61,-.43,.19],[-7.42,-.07,.16]];for(let J of ft.filter((he,Ue)=>Ue%7===2).slice(0,3))me.push([J.x,J.y,.13]);let te=0;for(let[J,he,Ue]of me){let Me=0;for(let Xe=0;Xe<72;Xe++){let je=Xe*2.39996323,bt=Math.sqrt((Xe+.5)/72)*Ue*(.73+Be()*.35),tt=new it(J+Math.cos(je)*bt,he+Math.sin(je)*bt*.68);if(l(tt.x,tt.y))continue;let Ft=st(tt);if(Ft){for(let _t=0;_t<3;_t++){let Dt=je+_t*2.0944,$t=Math.cos(Dt),U=Math.sin(Dt),q=.004+Be()*.005,Y=.015+Be()*.025,ae=(.022+Be()*.042)*1.12,De=tt.x,ye=tt.y,Ee=Ft.point.y+.006,Le=It.length/3;It.push(De,Ee,ye,De+$t*Y*.56-U*q,Ee+ae*.78,ye+U*Y*.56+$t*q,De+$t*Y*.56+U*q,Ee+ae*.78,ye+U*Y*.56-$t*q,De+$t*Y,Ee+ae,ye+U*Y),Ae.setHex(N[Math.floor(Be()*N.length)]);for(let mt of[.63,.87,.9,1.04])wt.push(Ae.r*mt,Ae.g*mt,Ae.b*mt);Jt.push(0,0,0,0),L.push(Le,Le+1,Le+2,Le+1,Le+3,Le+2)}Me++}}Me&&te++}let Te=new Xt;Te.setAttribute("position",new Gt(It,3)),Te.setAttribute("color",new Gt(wt,3)),Te.setAttribute("_windshift",new Gt(Jt,1)),Te.setIndex(L),Te.computeVertexNormals();let xe=new Dn({vertexColors:!0,side:Zt,roughness:.78});xe.name="\u6E56\u5CB8 \xB7 \u77EE\u8349";let re=new Rt(Te,xe);return re.name="\u6E56\u5CB8 \xB7 \u6C34\u7EBF\u77EE\u8349",re.receiveShadow=!0,{texture:T,origin:u,span:d,pebbles:R,grass:re,bladeCount:Qe,overhangingBlades:A,sedgeClusters:v,mossPatches:te}}function Vf(i){let e=[[-6.76,1.64,.72],[-5.18,2,.82],[-3.17,2.98,1],[-2.45,3.57,.71],[-.59,3.7,1.01],[1.65,3.94,.81],[3.39,3.45,.93],[5.04,3.47,.7],[6.84,-2.7,.96],[6.18,-3.38,.8],[4.34,-4.11,1.01]],t=new _a(new I,new I(0,1,0),0,4),n=[],s=[],r=[],a=[],o=[5663287,6321728,6454341,7374667,4676918].map(m=>new Ge(m)),c=new Ge(4215337),l=276143,h=()=>(l=Math.imul(l,1664525)+1013904223>>>0,l/4294967296);function u(m,p,b,S,E,T){let M=n.length/3;return n.push(m,p,b),s.push(S.r*E,S.g*E,S.b*E),r.push(T*.09),M}let d=0;for(let[m,p,b]of e){t.ray.origin.set(m,-4,p);let S=t.intersectObject(i,!1)[0];if(!S)continue;d++;let E=h()*Math.PI*2,T=S.point;for(let M=0;M<6;M++){let C=E+M*Math.PI/3+(h()-.5)*.42,x=Math.cos(C),w=Math.sin(C),R=b*(.22+h()*.17),F=b*(.17+h()*.22)*1.16,B=o[(M+d)%o.length],Q=-1,W=-1;for(let P=0;P<=8;P++){let z=P/8,H=F*Math.sin(z*2.14),K=T.x+x*R*z,se=T.z+w*R*z,le=T.y+.012-H,ge=.0055*(1-.82*z),Fe=u(K-w*ge,le,se+x*ge,c,.92,H),ht=u(K+w*ge,le,se-x*ge,c,.78,H);if(P>0&&a.push(Q,W,Fe,W,ht,Fe),Q=Fe,W=ht,!(P<2||P>7))for(let dt of[-1,1]){let Ve=b*(.022+.022*Math.sin(z*Math.PI)),$=b*(.039+.077*Math.sin(z*Math.PI))*(.8+h()*.27),ve=x*.48-w*.88*dt,ce=w*.48+x*.88*dt,Oe=H+.022*b,ze=K+ve*$*.55,Ae=se+ce*$*.55,ft=u(K,le,se,B,.58,H),st=u(ze-ce*Ve,le-.007,Ae+ve*Ve,B,.89,Oe),pt=u(ze,le-.017,Ae,B,1.04,Oe),Be=u(ze+ce*Ve,le-.007,Ae-ve*Ve,B,.77,Oe),Ke=u(K+ve*$,le-.009,se+ce*$,B,.96,Oe);a.push(ft,st,pt,ft,pt,Be,st,Ke,pt,pt,Ke,Be)}}}}let f=new Xt;f.setAttribute("position",new Gt(n,3)),f.setAttribute("color",new Gt(s,3)),f.setAttribute("_windshift",new Gt(r,1)),f.setIndex(a),f.computeVertexNormals();let g=new Dn({vertexColors:!0,side:Zt,roughness:.81});g.name="\u80CC\u9762 \xB7 \u6797\u7F18\u4F4E\u690D\u88AB";let _=new Rt(f,g);return _.name=g.name,_.receiveShadow=!0,{mesh:_,count:d}}function Qf(i){i.computeBoundingBox();let e=i.boundingBox,t=Math.max(Math.abs(e.max.y),Math.abs(e.min.y));if(!t)return;let n=i.getAttribute("position").clone(),s=i.getAttribute("normal").clone(),r=new I;for(let a=0;a<n.count;a++){let o=n.getX(a),c=n.getY(a),l=n.getZ(a),h=c/t,u=1+.48*h*h;n.setXYZ(a,o*u,c*(1-.075*h*h),l*u),r.fromBufferAttribute(s,a),r.x/=u,r.z/=u,r.y=(r.y-.96*h/t*(o*r.x+l*r.z))/(1-.225*h*h),r.normalize(),s.setXYZ(a,r.x,r.y,r.z)}i.setAttribute("position",n),i.setAttribute("normal",s),i.computeBoundingBox(),i.computeBoundingSphere()}function Wf(i){let e=i.getIndex(),t=i.getAttribute("position"),n=i.getAttribute("normal");if(!e||e.count%9!==0||!t||!n)return i;let s=i.clone(),r=s.getAttribute("position"),a=[],o=new Set,c=new I,l=new I,h=new I,u=new I,d=new I;for(let f=0;f<e.count;f+=9){let g=new Set;for(let T=f;T<f+9;T++)g.add(e.getX(T));if(g.size!==5||[...g].some(T=>o.has(T)))return s.dispose(),i;for(let T of g)o.add(T);let _=[...g].sort((T,M)=>Math.abs(t.getY(T))-Math.abs(t.getY(M))),m=_[0],p=_[1],b=_[4],S=0;for(let T=f;T<f+9;T+=3)c.fromBufferAttribute(t,e.getX(T)),l.fromBufferAttribute(t,e.getX(T+1)).sub(c),h.fromBufferAttribute(t,e.getX(T+2)).sub(c),S+=u.crossVectors(l,h).length();c.fromBufferAttribute(t,m),l.fromBufferAttribute(t,p).sub(c),h.fromBufferAttribute(t,b).sub(c),u.crossVectors(l,h);let E=ct.clamp(S/Math.max(1e-8,u.length()),1,1.27);d.copy(c).addScaledVector(l,.5),c.copy(d).addScaledVector(l,-.5*E),l.multiplyScalar(.5*E).add(d),r.setXYZ(m,c.x,c.y,c.z),r.setXYZ(p,l.x,l.y,l.z),h.fromBufferAttribute(n,m),u.dot(h)>=0?a.push(m,p,b):a.push(p,m,b)}return s.setIndex(a),s.computeBoundingBox(),s.computeBoundingSphere(),s}var we=document.getElementById("status"),qs=!!document.getElementById("palette-c"),Ii=document.body.dataset.look==="quality",ne=document.body.dataset.look==="grass350";if(ne&&!document.getElementById("scan-contact")?.hasAttribute("data-ready")){let i=document.querySelector("#scan-contact"),e=document.querySelector("#scan-dialog"),t=document.querySelector("#scan-code"),n=document.getElementById("scan-instruction");n.textContent=Qi.instruction,t.alt=Qi.qrImage?"\u8054\u7CFB\u4E8C\u7EF4\u7801":"\u53EF\u626B\u7801\u7684\u6D4B\u8BD5\u4E8C\u7EF4\u7801",t.addEventListener("error",()=>{t.hidden=!0,document.getElementById("scan-error").hidden=!1}),t.src=Qi.scanImage,document.getElementById("scan-phone-label").textContent=Qi.label;let s=document.getElementById("scan-phone");if(Qi.dialHref){let r=document.createElement("a");r.href=Qi.dialHref,r.textContent=Qi.value,s.append(r)}else s.textContent=Qi.value;i.addEventListener("click",()=>e.showModal()),e.addEventListener("close",()=>i.focus())}var Qs=new I(-10.4,15.8,-4.7),At=ne||document.body.dataset.look==="flow",qi=At||document.body.dataset.look==="macro",Un=qi||document.body.dataset.look==="sunlit",Kn=Un||document.body.dataset.look==="pink",un=Kn||document.body.dataset.look==="wind",Ki=un||document.body.dataset.look==="natural",Fi=Ki||document.body.dataset.look==="hill",Ha=Fi||Ii||document.body.dataset.look==="stature",jc=Ha||document.body.dataset.look==="botanical",vs=jc||document.body.dataset.look==="meadow",xs=vs||document.body.dataset.look==="micro",Oa=xs||document.body.dataset.look==="lake",yn=Oa||document.body.dataset.look==="forest";if(ne){let i="float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;",e=$e.shadowmap_pars_fragment;if(e.includes(i)){e=e.replaceAll(i,`${i}
      float shadowCos = cos( phi );
      float shadowSin = sin( phi );
      mat2 shadowRotation = mat2( shadowCos, shadowSin, -shadowSin, shadowCos );`);for(let t=0;t<5;t++){let n=Math.sqrt((t+.5)/5),s=t*2.399963229728653,r=(n*Math.cos(s)).toFixed(9),a=(n*Math.sin(s)).toFixed(9);e=e.replaceAll(`vogelDiskSample( ${t}, 5, phi )`,`(shadowRotation * vec2(${r}, ${a}))`)}$e.shadowmap_pars_fragment=e}}var bu=window,el=bu.forestRecovery===!0,ou=bu.forestContext;delete bu.forestContext;var Mt=new Gc({antialias:!0,...ou?{canvas:ou.canvas,context:ou}:{}}),vn="balanced",Wi="balanced",$f=!1,ep=new Ge(1.11,1.17,1.09);function xu(i,e,t){return ne?Math.min(window.devicePixelRatio,1,Math.sqrt((el?54e4:126e4)/Math.max(1,e*t))):Gf(i,window.devicePixelRatio)}Mt.setPixelRatio(At?xu(vn,window.innerWidth,window.innerHeight):Math.min(window.devicePixelRatio,1.25));Mt.setSize(window.innerWidth,window.innerHeight);Mt.shadowMap.enabled=!0;Mt.shadowMap.type=Ps;if(ne){$e.shadowmap_pars_fragment=$e.shadowmap_pars_fragment.replace("interleavedGradientNoise( gl_FragCoord.xy )","interleavedGradientNoise( floor( shadowCoord.xy * shadowMapSize ) )");let i="defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS == 2";$e.shadowmap_pars_vertex+=`
    #if ${i}
      uniform vec4 cardLightPlane;
      varying float cardLightSide;
    #endif
  `,$e.shadowmap_vertex+=`
    #if ${i}
      cardLightSide = dot( cardLightPlane, worldPosition );
    #endif
  `,$e.shadowmap_pars_fragment+=`
    #if ${i}
      varying float cardLightSide;
    #endif
  `;let e=$e.lights_fragment_begin,t=e.indexOf("#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )"),n=e.indexOf("#pragma unroll_loop_end",t);$e.lights_fragment_begin=e.slice(0,t)+e.slice(t,n).replace("directionalLight = directionalLights[ i ];",`
      #if !(${i}) || UNROLLED_LOOP_INDEX != 1
      directionalLight = directionalLights[ i ];
      #if ${i} && UNROLLED_LOOP_INDEX == 0
        bool rearCardLight = cardLightSide < 0.0;
        if ( rearCardLight ) directionalLight = directionalLights[ 1 ];
      #endif
    `).replace("directionalLightShadow = directionalLightShadows[ i ];",`
      #if ${i} && UNROLLED_LOOP_INDEX == 0
        if ( rearCardLight && receiveShadow ) {
          directionalLightShadow = directionalLightShadows[ 1 ];
          directLight.color *= getShadow( directionalShadowMap[ 1 ], directionalLightShadow.shadowMapSize,
            directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ 1 ] );
        } else
      #endif
      {
      directionalLightShadow = directionalLightShadows[ i ];
    `).replace("vDirectionalShadowCoord[ i ] ) : 1.0;","vDirectionalShadowCoord[ i ] ) : 1.0; }").replace(/}\s*$/,`
      #endif
    }
    `)+e.slice(n)}Mt.outputColorSpace=Yt;Mt.toneMapping=Sa;Mt.toneMappingExposure=1.02;document.getElementById("stage").appendChild(Mt.domElement);var mn=new xr;mn.background=Kn?new Ge("#f0dce6"):Pf();Lf(mn);var gt=mn.children.find(i=>i instanceof fi&&i.castShadow),bs=mn.children.find(i=>i instanceof fi&&!i.castShadow),ka=mn.children.find(i=>i instanceof Ns),Ws=mn.children.find(i=>i instanceof Us);gt.position.set(...vs?[10.4,15.8,-4.7]:yn?[-11,9.3,-3]:qs?[-12,8.8,5.5]:[-10,12.5,-8]);gt.shadow.mapSize.setScalar(el?1024:2048);gt.shadow.camera.near=.25;gt.shadow.camera.far=56;gt.shadow.normalBias=yn?.006:.009;gt.shadow.bias=-35e-5;gt.shadow.radius=yn?1.8:2;gt.shadow.intensity=qs?.94:.9;gt.shadow.camera.updateProjectionMatrix();var hv={A:{sun:[1,.68,.39],sunPower:3.35,ambient:[.83,.88,1],ambientPower:.25,sky:[.68,.82,1],ground:[.39,.45,.24],hemiPower:.49,fill:[.86,.91,1],fillPower:.54,exposure:1.02},B:{sun:[.84,.98,1],sunPower:3.18,ambient:[.69,.85,1],ambientPower:.27,sky:[.57,.79,1],ground:[.31,.48,.29],hemiPower:.51,fill:[.73,.89,1],fillPower:.58,exposure:1.01},C:{sun:[1,.91,.73],sunPower:4.02,ambient:[.75,.88,1],ambientPower:.17,sky:[.53,.74,1],ground:[.26,.36,.25],hemiPower:.32,fill:[.78,.9,1],fillPower:.36,exposure:1.01}};function Jc(i){let e=hv[i];gt.color.setRGB(...e.sun),gt.intensity=e.sunPower,ka.color.setRGB(...e.ambient),ka.intensity=e.ambientPower,Ws.color.setRGB(...e.sky),Ws.groundColor.setRGB(...e.ground),Ws.intensity=e.hemiPower,bs.color.setRGB(...e.fill),bs.intensity=e.fillPower,Mt.toneMappingExposure=e.exposure,Fi&&i==="C"&&(gt.intensity*=.94,gt.color.setRGB(1,.94,.78),ka.intensity*=1.18,Ws.intensity*=1.13,bs.intensity*=1.1),Ki&&(Mt.toneMappingExposure*=1.065),ne&&(Mt.toneMappingExposure*=1.065,Ws.intensity*=1.085),we.dataset.palette=i,document.getElementById("palette-a")?.setAttribute("aria-pressed",String(i==="A")),document.getElementById("palette-b")?.setAttribute("aria-pressed",String(i==="B")),document.getElementById("palette-c")?.setAttribute("aria-pressed",String(i==="C"))}Jc(qs?"C":"A");var Ga=Un?"right":Fi?"top":vs?"right":"left";function Yc(i){ne?i="left":Un&&(i="right"),Ga=i,gt.position.set(...i==="top"?[0,20,0]:i==="right"?[10.4,15.8,-4.7]:[-11,9.3,-3]),ne&&gt.position.copy(Qs),gt.shadow.camera.up.set(0,i==="top"?0:1,i==="top"?-1:0),gt.shadow.radius=i==="top"?2.05:i==="right"?Un?1.85:2.05:1.8,we.dataset.sunDirection=i,document.getElementById("sun-left")?.setAttribute("aria-pressed",String(i==="left")),document.getElementById("sun-right")?.setAttribute("aria-pressed",String(i==="right")),document.getElementById("sun-top")?.setAttribute("aria-pressed",String(i==="top"))}vs&&Yc(Un?"right":Fi?"top":"right");Un&&(we.dataset.sunLocked="true");ne&&(gt.intensity*=1.1,we.dataset.sunDirection="upper-left",we.dataset.sunStrength="110");var Rn=ne?gt.clone():null,du={value:new Nt(0,1,0,0)};Rn&&(gt.shadow.autoUpdate=!1,Rn.shadow.autoUpdate=!1,mn.add(Rn,Rn.target));var Lt=new sn(45,innerWidth/innerHeight,.1,150);function tp(){return innerWidth<=590&&Lt.aspect<1}function fu(){if(Ha){let i=Math.tan(ct.degToRad(Lt.fov/2));if(ne){let e=ct.clamp(1-248/innerHeight,.48,.76),t=tp()?.89:.76;return Math.max(8.75/(i*Lt.aspect*t),5/(i*e))}return Math.max(18.9,9.4/(i*Lt.aspect*.89)+2.6,5.7/(i*.83)+2.6)}return Nf(Lt.fov,Lt.aspect)*(Lt.aspect>1.3?.86:1)}Ha?(Lt.position.set(0,fu(),0),Lt.up.set(0,0,-1)):Lt.position.set(2.9,21.2,16.4).setLength(fu());Lt.lookAt(0,0,0);var xt=new Nn;mn.add(xt);var uv=ne?{position:new I(.35,6.55,8.15),target:new I(1.35,.3,.18)}:void 0,_n=Ff(Lt,Mt.domElement,xt,yn,Ha,At,uv),dv=[[8.85,1.55,5.25],[8.6,4.55,5.3],[7.85,6.1,4.3]],qf=new Bt,Kc=new I;function Kf(){if(_n.update(),!ne||!tp()||_n.isDetailView()||_n.isCameraTransitioning())return;let i=Math.tan(ct.degToRad(Lt.fov/2))*Lt.aspect*.96;qf.copy(xt.quaternion).invert();for(let e=-1;e<=1;e+=2){Kc.set(e/i,1,0).applyQuaternion(qf);for(let[t,n,s]of dv)Lt.position.y=Math.max(Lt.position.y,t*Math.abs(Kc.x)+n*Math.abs(Kc.y)+s*Math.abs(Kc.z))}}document.getElementById("front").addEventListener("click",_n.viewFront);document.getElementById("back").addEventListener("click",_n.viewBack);document.getElementById("reset").addEventListener("click",_n.resetView);document.getElementById("relief")?.addEventListener("click",_n.viewRelief);document.getElementById("profile")?.addEventListener("click",_n.viewProfile);document.getElementById("detail")?.addEventListener("click",_n.viewDetail);var gs=Of(Mt.getPixelRatio(),innerHeight,ne);mn.add(gs.flakes);ne&&(mn.add(gt.target,bs.target),we.dataset.snowflakes=String(gs.count));var pu=Mt.domElement.clientWidth,Zc=Mt.domElement.clientHeight;function cu(){let i=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);i===pu&&e===Zc||(pu=i,Zc=e,Lt.aspect=i/e,Lt.updateProjectionMatrix(),ne&&Mt.setPixelRatio(xu(Wi,i,e)),Mt.setSize(i,e),_n.resize(fu()),gs.resize(e,Mt.getPixelRatio()))}var Va={value:0},np={value:0},zr={value:1},vu={value:0},fv=new I(.72,0,-.69).normalize(),pv=new I(0,1,0).cross(fv).normalize(),mv=new I(0,-1,0).cross(new I(.72,0,.69)).normalize(),mu=(i,e)=>((i+8.75)*.72+(5-e)*.69)/9,Xf=(i,e)=>Math.exp(-(((i%5-e-.24)/.42)**2)),Hr=`
  float springGust(float seconds, vec2 xz) {
    float delay = ((xz.x + 8.75) * .72 + (5.0 - xz.y) * .69) / 9.0;
    float d = (mod(seconds, 5.0) - delay - .24) / .42;
    return exp(-d*d);
  }
`,gu=null;function gv(){let i=document.getElementById("canopy-field"),e=JSON.parse(i.textContent);i.remove();let t=Uint8Array.from(atob(e.rgba),s=>s.charCodeAt(0));if(t.length!==e.width*e.height*4)throw new Error("Forest occlusion field is incomplete");let n=new Tn(t,e.width,e.height,pn);return n.minFilter=n.magFilter=Ut,n.colorSpace=Bn,n.needsUpdate=!0,n}function za(i,e=!1,t=.86,n=e){gu&&(i.uniforms.forestCanopyField={value:gu},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
 varying vec3 forestCardPoint;`),i.vertexShader=i.vertexShader.replace("#include <project_vertex>",`
    forestCardPoint=transformed;
    #ifdef USE_INSTANCING
      forestCardPoint=(instanceMatrix*vec4(transformed,1.0)).xyz;
    #endif
    #include <project_vertex>`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
 uniform sampler2D forestCanopyField; varying vec3 forestCardPoint;`),i.fragmentShader=i.fragmentShader.replace("#include <aomap_fragment>",`
    #include <aomap_fragment>
    vec2 forestUV=clamp(forestCardPoint.xz/vec2(17.5,10.0)+vec2(.5),vec2(0.0),vec2(1.0));
    vec4 woodlandField=texture2D(forestCanopyField,forestUV);
    vec2 canopyVisibility=woodlandField.rg;
    float forestAO=mix(1.0,forestCardPoint.y<0.0?canopyVisibility.g:canopyVisibility.r,${t.toFixed(3)});
    ${ne&&n?`// Cool moss under the canopy, young yellow-green growth in the openings.
      // Use the face's own baked canopy field, including on the underside.
      float clearing=smoothstep(.48,.96,forestCardPoint.y<0.0?canopyVisibility.g:canopyVisibility.r);
      vec3 leafPigment=mix(vec3(.82,.98,1.07),vec3(1.14,1.075,.91),clearing);
      reflectedLight.directDiffuse*=leafPigment;
      reflectedLight.indirectDiffuse*=mix(vec3(1.0),leafPigment,.72);`:""}
    ${e?"forestAO *= mix(.71,1.0,springLeafTip);":""}
    ${Ki&&n?`float rootVisibility=forestCardPoint.y<0.0?woodlandField.a:woodlandField.b;
      float rootOcclusion=mix(rootVisibility,1.0,${e?"springLeafTip":"0.0"});
      forestAO*=rootOcclusion;
      reflectedLight.directDiffuse *= mix(1.0,rootOcclusion,${e?".58":".43"});`:""}
    reflectedLight.indirectDiffuse *= forestAO;
    reflectedLight.indirectSpecular *= mix(1.0,forestAO,.55);
    #ifdef USE_CLEARCOAT
      clearcoatSpecularIndirect *= forestAO;
    #endif
  `))}function bv(i,e){Un&&i.normalScale.multiplyScalar(1.12),i.onBeforeCompile=t=>{za(t,!1,.84,Ki),jc&&(t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
 attribute float _mossedge; varying float mossEdge;`),t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 mossEdge=_mossedge;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
 varying float mossEdge;`),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=mix(vec3(1.),vec3(.40,.49,.52),clamp(mossEdge,0.,1.));`)),Ki&&(t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
 attribute float _dampturf; varying float dampTurf;`),t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 dampTurf=_dampturf;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
 varying float dampTurf;`),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=mix(vec3(1.),vec3(.55,.64,.64),clamp(dampTurf,0.,1.));`)),e&&(t.uniforms.shoreTurfMap={value:e.texture},t.uniforms.shoreTurfOrigin={value:e.origin},t.uniforms.shoreTurfSpan={value:e.span},t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D shoreTurfMap;
        uniform vec2 shoreTurfOrigin,shoreTurfSpan;
      `),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec2 turfUV=(forestCardPoint.xz-shoreTurfOrigin)/shoreTurfSpan;
        if(forestCardPoint.y>0.0&&all(greaterThan(turfUV,vec2(0.0)))&&all(lessThan(turfUV,vec2(1.0)))){
          float turf=texture2D(shoreTurfMap,turfUV).r;
          diffuseColor.rgb*=mix(vec3(1.0),vec3(.95,.99,.94),turf);
        }
      `))},i.customProgramCacheKey=()=>e?"ground-lake-shore":Ki?"woodland-wet-turf-contact":jc?"forest-ground-moss-edge":"forest-ground-occlusion-v1",i.needsUpdate=!0}function xv(i,e=1){i.transparent=!1,i.alphaTest=.3,i.depthWrite=!0,i.side=Zt,i.onBeforeCompile=t=>{za(t,!1,.8,!0),un&&(t.uniforms.springTime=Va,t.uniforms.windLightEnabled=zr,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
 uniform float springTime; varying float turfPulse; ${Hr}`),t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        float face=position.y<0.0?-1.0:1.0;turfPulse=springGust(springTime,vec2(position.x,position.z*face));
        transformed.xz+=vec2(.72,-.69*face)*turfPulse*${(.014*(e/8)**2).toFixed(5)};`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
 uniform float windLightEnabled; varying float turfPulse;`),t.fragmentShader=t.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
 reflectedLight.directDiffuse*=1.0+.15*turfPulse*windLightEnabled; reflectedLight.indirectDiffuse*=1.0+.06*turfPulse*windLightEnabled;`))},i.customProgramCacheKey=()=>un?"wind-shell-contact-"+e:"woodland-shell-turf-contact",i.needsUpdate=!0}function vv(i){i.onBeforeCompile=e=>{e.uniforms.springTime=Va,un&&(e.uniforms.windLightEnabled=zr),Ii&&(e.uniforms.qualityFinish=np),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
 uniform float springTime;
 varying float springGrassTint;
 varying float springLeafTip;
 ${Hr}`),ne&&(e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
 attribute vec4 grassWind;`)),un&&(e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
 varying float springWindFront;`)),yn&&(e.vertexShader=e.vertexShader.replace("#include <beginnormal_vertex>",`
      #include <beginnormal_vertex>
      #ifdef USE_INSTANCING
        // Jacobian of the same local shear used to bend the blade. The normal
        // rotates with the moving geometry, so sun glints move with the wind.
        ${ne?`float nFace=instanceMatrix[3].y<0.0?-1.0:1.0;
        float ndx=nFace*grassWind.x,ndz=nFace*grassWind.y;`:`vec3 nRoot=instanceMatrix[3].xyz;
        float nFace=nRoot.y<0.0?-1.0:1.0;
        vec3 nAlong=vec3(.72,0.,-.69*nFace);
        vec3 nx=instanceMatrix[0].xyz,nz=instanceMatrix[2].xyz;
        float nsx=max(length(nx),.0001),nsy=max(length(instanceMatrix[1].xyz),.0001),nsz=max(length(nz),.0001);
        float nBend=nFace*nsy*.30*springGust(springTime,vec2(nRoot.x,nRoot.z*nFace))*(.83+.17*sin(springTime*13.0+nRoot.x*6.0-nRoot.z*3.0));
        float ndx=dot(nx/nsx,nAlong)*nBend/nsx,ndz=dot(nz/nsz,nAlong)*nBend/nsz;`}
        objectNormal=normalize(vec3(objectNormal.x,objectNormal.y-ndx*objectNormal.x-ndz*objectNormal.z,objectNormal.z));
      #endif
    `)),e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      springGrassTint = 1.0;
      springLeafTip = 0.0;
      #ifdef USE_INSTANCING
        ${ne?`float face=instanceMatrix[3].y<0.0?-1.0:1.0;
        float localHeight=max(0.0,position.y*face);
        springGrassTint=grassWind.w;
        springLeafTip=smoothstep(.032,.19,localHeight*length(instanceMatrix[1].xyz));
        springWindFront=grassWind.z;
        transformed.xz+=grassWind.xy*localHeight;`:`vec3 root = instanceMatrix[3].xyz;
        springGrassTint = .88 + .18*sin(root.x*1.60+sin(root.z*2.2))*cos(root.z*1.32-root.x*.41) + .12*sin(root.x*4.0+root.z*4.2);
        float face = root.y < 0.0 ? -1.0 : 1.0;
        float gust = springGust(springTime, vec2(root.x,root.z*face));
        // Convert the common direction back into this clump's local frame.
        vec3 along = vec3(.72, 0., -.69*face);
        vec3 xAxis = instanceMatrix[0].xyz;
        vec3 zAxis = instanceMatrix[2].xyz;
        float sx = max(length(xAxis), .0001);
        float sy = max(length(instanceMatrix[1].xyz), .0001);
        float sz = max(length(zAxis), .0001);
        float height = max(0.0, position.y*face) * sy;
        springLeafTip = smoothstep(.032,.19,height);
        ${un?"springWindFront = gust * (.91 + .09*sin(root.x*5.1+root.z*4.0));":""}
        float bend = height * .30 * gust * (.83 + .17*sin(springTime*13.0 + root.x*6.0 - root.z*3.0));
        transformed.x += dot(xAxis/sx, along) * bend/sx;
        transformed.z += dot(zAxis/sz, along) * bend/sz;`}
      #endif
    `),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
 varying float springGrassTint;
 varying float springLeafTip;`),un&&(e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
 uniform float windLightEnabled; varying float springWindFront;`)),Ii&&(e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
 uniform float qualityFinish;`)),e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= springGrassTint * mix(${qs?".87":"1.0"},1.07,springLeafTip);`),Fi&&(e.fragmentShader=e.fragmentShader.replace("#include <roughnessmap_fragment>",`diffuseColor.rgb *= mix(.80,1.0,springLeafTip);
 #include <roughnessmap_fragment>`)),Ii&&(e.fragmentShader=e.fragmentShader.replace("#include <roughnessmap_fragment>",`diffuseColor.rgb *= mix(1.0,mix(.77,1.04,springLeafTip),qualityFinish);
 #include <roughnessmap_fragment>`)),e.fragmentShader=e.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      ${ne?"diffuseColor.rgb *= mix(vec3(.88,.94,.90),vec3(1.07,1.04,.95),springLeafTip);":""}
      roughnessFactor *= mix(1.0,${ne?".81":Un?".78":".84"},springLeafTip);
      ${Un?"roughnessFactor=clamp(roughnessFactor*(.92+.12*clamp(springGrassTint,0.,1.)),.30,.95);":""}`);let t=$e.lights_fragment_begin,n=t.indexOf("#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )"),s=t.slice(0,n),r=t.slice(n),a="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );",o=`
      #if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
        float backlitLeaf = max(0.0,-dot(geometryNormal,directLight.direction));
        float leafGlow = backlitLeaf * mix(${Un?".115,.255":Fi?".12,.23":".18,.31"},springLeafTip);
        reflectedLight.directDiffuse += directLight.color * material.diffuseColor * (leafGlow * RECIPROCAL_PI);
        ${qs?`
          // Narrow cuticle highlight on individual lit blade tips rather than
          // a blanket screen glow. directLight includes the real crown shadow.
          vec3 bladeHalf = normalize(directLight.direction+geometryViewDir);
          float bladeGlint = pow(abs(dot(geometryNormal,bladeHalf)),${Un?"37.0":"30.0"}) * abs(dot(geometryNormal,directLight.direction));
          reflectedLight.directSpecular += directLight.color * ${ne?"vec3(1.0,1.0,.77)":"vec3(.96,1.0,.84)"} * bladeGlint * mix(${ne?".003,.035":Un?".005,.023":Fi?".006,.028":".012,.052"},springLeafTip);
        `:""}
        ${un?`
          // A coherent traveling band of real reflected/transmitted sun.
          // The shadowed directional light is the source: not an emissive
          // screen overlay, and it cannot bleach foliage inside deep shade.
          float movingSheen=windLightEnabled*springWindFront*mix(.35,1.0,springLeafTip);
          float exposedLeaf=.48+.52*abs(dot(geometryNormal,directLight.direction));
          reflectedLight.directDiffuse += directLight.color*material.diffuseColor*vec3(1.0,1.04,.79)*(movingSheen*.34*exposedLeaf*RECIPROCAL_PI);
          reflectedLight.directSpecular += directLight.color*vec3(.83,1.0,.72)*movingSheen*mix(.015,.060,bladeGlint);
        `:""}
      #endif`;n>=0&&r.includes(a)&&(e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_begin>",s+r.replace(a,a+o))),yn&&za(e,!0,.9),un&&(e.fragmentShader=e.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
 reflectedLight.indirectDiffuse *= 1.0+.11*springWindFront*springLeafTip*windLightEnabled;`))},i.customProgramCacheKey=()=>Un?"sunlit-grass-cuticle-and-fibres":un?"wind-lit-grass-contact-v1":Ki?"woodland-grass-root-contact":Fi?"hill-deep-green-grass":Ii?"quality-grass-wind-normal-ao":yn?"forest-grass-wind-normal-ao":qs?"spring-grass-deep-green-glints":"spring-grass-wind-sun-v2",i.needsUpdate=!0}function _v(i){let e=new Ar({depthPacking:ih,side:Zt,map:i.map,alphaTest:i.alphaTest});return e.onBeforeCompile=t=>{t.uniforms.springTime=Va,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
 uniform float springTime; ${Hr}`),ne&&(t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
 attribute vec4 grassWind;`)),t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      ${ne?`float face=instanceMatrix[3].y<0.0?-1.0:1.0;
      transformed.xz+=grassWind.xy*max(0.0,position.y*face);`:`vec3 root=instanceMatrix[3].xyz;float face=root.y<0.0?-1.0:1.0;
      float gust=springGust(springTime,vec2(root.x,root.z*face));
      vec3 along=vec3(.72,0.,-.69*face);vec3 xAxis=instanceMatrix[0].xyz,zAxis=instanceMatrix[2].xyz;
      float sx=max(length(xAxis),.0001),sy=max(length(instanceMatrix[1].xyz),.0001),sz=max(length(zAxis),.0001);
      float height=max(0.0,position.y*face)*sy;
      float bend=height*.30*gust*(.83+.17*sin(springTime*13.0+root.x*6.0-root.z*3.0));
      transformed.x+=dot(xAxis/sx,along)*bend/sx;transformed.z+=dot(zAxis/sz,along)*bend/sz;`}
      #endif`)},e.customProgramCacheKey=()=>"wind-grass-shadow-depth-v1",e}var lu=ne?(()=>{let t=new Uint8Array(262144);for(let s=0;s<64;s++)for(let r=0;r<64;r++)for(let a=0;a<64;a++){let o=Math.sin((a-32)*127.1+(r-32)*311.7+(s-32)*74.7)*43758.5453;t[a+r*64+s*64*64]=Math.round((o-Math.floor(o))*255)}let n=new mr(t,64,64,64);return n.format=us,n.minFilter=n.magFilter=Ut,n.wrapS=n.wrapT=n.wrapR=oi,n.needsUpdate=!0,n})():null;function yv(i,e){i.onBeforeCompile=t=>{At&&(t.uniforms.previewMotion=vu),lu&&(t.uniforms.crownNoise={value:lu}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
 varying vec3 treeLocal;`),t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 treeLocal = position;`),ne&&!e&&(t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
 varying float crownSnowPhase;`),t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        crownSnowPhase=0.0;
        #ifdef USE_INSTANCING_COLOR
          crownSnowPhase=clamp((instanceColor.r-instanceColor.b)*13.0,-1.0,1.0);
        #endif`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
 varying float crownSnowPhase;`)),Kn&&(t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
 varying float leafUpFacing;`),t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 leafUpFacing=abs(normal.y);`)),At&&(t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
 attribute float _crown_tint; varying float crownLeafPigment;`),t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 crownLeafPigment=_crown_tint;`)),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 treeLocal;
      ${lu?`
      uniform highp sampler3D crownNoise;
      float snowNoise(vec3 p) {
        vec3 f=fract(p);
        vec3 smoothed=f*f*(3.0-2.0*f);
        return texture(crownNoise,(floor(p)+smoothed+32.5)/64.0).r;
      }`:`
      float snowHash(vec3 p) { return fract(sin(dot(p, vec3(127.1,311.7,74.7)))*43758.5453); }
      float snowNoise(vec3 p) {
        vec3 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(mix(snowHash(i),snowHash(i+vec3(1.,0.,0.)),f.x),
                       mix(snowHash(i+vec3(0.,1.,0.)),snowHash(i+vec3(1.,1.,0.)),f.x),f.y),
                   mix(mix(snowHash(i+vec3(0.,0.,1.)),snowHash(i+vec3(1.,0.,1.)),f.x),
                       mix(snowHash(i+vec3(0.,1.,1.)),snowHash(i+vec3(1.,1.,1.)),f.x),f.y),f.z);
      }
      `}
    `);let n=ne?"#include <alphatest_fragment>":"#include <map_fragment>";if(t.fragmentShader=t.fragmentShader.replace(n,`${n}
      // Several-inch-scale deposits follow the foliage tips and clusters, not
      // the tiny atlas UV detail that turned the whole crown into gray.
      vec3 snowPoint=treeLocal;
      ${ne&&!e?"snowPoint+=vec3(.145,.09,-.12)*crownSnowPhase;":""}
      float snowPatch = ${At?"previewMotion>.5 ? snowNoise(snowPoint*13.0+vec3(2.,4.,8.)) : .72*snowNoise(snowPoint*13.0+vec3(2.,4.,8.)) + .20*snowNoise(snowPoint*36.0) + .08*snowNoise(snowPoint*79.0)":Kn?".72*snowNoise(snowPoint*13.0+vec3(2.,4.,8.)) + .20*snowNoise(snowPoint*36.0) + .08*snowNoise(snowPoint*79.0)":".79*snowNoise(snowPoint*13.0+vec3(2.,4.,8.)) + .21*snowNoise(snowPoint*37.0)"};
      float snowCover = smoothstep(${ne?e?".625,.79":".535,.73":Kn?e?".66,.81":".57,.75":e?".70,.80":".60,.71"}, snowPatch);
      ${Kn?`snowCover*=mix(${ne?".36":".67"},1.0,smoothstep(.10,.78,leafUpFacing))*mix(.72,1.0,smoothstep(.05,.82,treeLocal.y));`:""}
      ${ne?`// A shaded rim of damp foliage shows through the melting margins.
        float thawEdge=4.0*snowCover*(1.0-snowCover);
        diffuseColor.rgb*=mix(vec3(1.0),vec3(.81,.87,.91),thawEdge);`:""}
      ${yn?`float crownLayers=${At?"previewMotion>.5 ? .965*mix(.90,1.0,smoothstep(.08,.84,treeLocal.y)) : (.86+.20*snowNoise(treeLocal*18.0+vec3(3.,2.,1.))+.044*snowNoise(treeLocal*51.0))*mix(.90,1.0,smoothstep(.08,.84,treeLocal.y))":Kn?"(.86+.20*snowNoise(treeLocal*18.0+vec3(3.,2.,1.))+.044*snowNoise(treeLocal*51.0))*mix(.90,1.0,smoothstep(.08,.84,treeLocal.y))":".83+.26*snowNoise(treeLocal*18.0+vec3(3.,2.,1.))"};
        diffuseColor.rgb *= crownLayers;`:""}
      ${At?"diffuseColor.rgb*=clamp(crownLeafPigment,.86,1.12);":""}
      ${ne?e?"diffuseColor.rgb*=mix(vec3(.96,1.005,.95),vec3(1.10,1.035,.87),leafUpFacing);":"diffuseColor.rgb*=vec3(.92,.98,.99);":""}
      diffuseColor.rgb = mix(diffuseColor.rgb, ${At?"previewMotion>.5 ? vec3(.78,.855,.90) : mix(vec3(.67,.77,.83),vec3(.88,.94,.97),snowNoise(treeLocal*68.0))":Kn?"mix(vec3(.67,.77,.83),vec3(.88,.94,.97),snowNoise(treeLocal*68.0))":"vec3(.79,.86,.92)"}, snowCover*.94);
    `),Kn&&(t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
 varying float leafUpFacing;`)),At&&(t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
 varying float crownLeafPigment; uniform float previewMotion;`)),yn){t.fragmentShader=t.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor *= ${At?"previewMotion>.5 ? 1.0 : mix(.77,1.19,snowNoise(treeLocal*45.0))":"mix(.77,1.19,snowNoise(treeLocal*45.0))"};
        ${Un?"roughnessFactor*=mix(1.075,.95,clamp(dot(diffuseColor.rgb,vec3(.28,.60,.12))*1.8,0.,1.));":""}
        ${xs?`roughnessFactor=mix(roughnessFactor,${ne?".90":Kn?".86":".80"},snowCover*.82);`:""}`),t.fragmentShader=t.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
        float crownSky=mix(.73,1.0,smoothstep(.24,.85,treeLocal.y));
        reflectedLight.indirectDiffuse *= crownSky;`);let s=$e.lights_fragment_begin,r=s.indexOf("#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )"),a="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";r>=0&&(t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_begin>",s.slice(0,r)+s.slice(r).replace(a,a+`
        #if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
          float thinCrown=max(0.0,-dot(geometryNormal,directLight.direction));
          reflectedLight.directDiffuse += directLight.color * material.diffuseColor * thinCrown * ${Kn?e?".18":".105":e?".16":".095"} * (1.0-.72*snowCover) * RECIPROCAL_PI;
        #endif
      `)))}},i.customProgramCacheKey=()=>At?e?"birch-curved-crown-pigment":"pine-curved-crown-pigment":Kn?e?"birch-detailed-frost":"pine-detailed-frost":xs?e?"birch-micro-layers":"pine-micro-layers":yn?e?"birch-forest-layers":"pine-forest-layers":e?"birch-spatial-snow":"pine-spatial-snow",i.needsUpdate=!0}function $c(i,e,t){At&&(i.uniforms.previewMotion=vu),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
 varying vec3 macroPlantPoint;`),i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 macroPlantPoint=position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
 varying vec3 macroPlantPoint;`+(At?" uniform float previewMotion;":"")),i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
    ${At?"if(previewMotion<.5){":""}
    vec3 microP=macroPlantPoint*${e.toFixed(1)};
    float microH=${t.toFixed(6)}*(.60*sin(microP.x+sin(microP.z*.93))*sin(microP.y*.82+microP.z*.66)+.40*sin(microP.x*1.79+microP.y*1.31)*cos(microP.z*1.66-microP.y));
    float microFilter=1.0-smoothstep(.48,1.65,max(length(dFdx(microP)),length(dFdy(microP))));
    vec3 microDX=dFdx(-vViewPosition),microDY=dFdy(-vViewPosition);
    vec3 microR1=cross(microDY,normal),microR2=cross(normal,microDX);
    float microDet=dot(microDX,microR1);
    vec3 microGrad=(dFdx(microH)*microR1+dFdy(microH)*microR2)*microFilter;
    if(abs(microDet)>1e-10)normal=normalize(abs(microDet)*normal-sign(microDet)*microGrad);
    ${At?"}":""}
  `)}function hu(i){let e=i.name==="\u6E56\u5CB8 \xB7 \u77EE\u8349",t=i.name==="\u80CC\u9762 \xB7 \u6797\u7F18\u4F4E\u690D\u88AB",n=ne&&i.name.includes("\u771F\u5B9E\u6625\u82B1");i.onBeforeCompile=s=>{if(s.uniforms.springTime=Va,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
 uniform float springTime; attribute float _windshift;
 ${Hr}`),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float face = position.y < 0.0 ? -1.0 : 1.0;
      float pulse = springGust(springTime, vec2(position.x,position.z*face));
      transformed.xz += vec2(.72,-.69*face) * _windshift * pulse;
      ${n?"transformed.y += face * min(_windshift,.12) * .37 * sin(position.x*2.6 + sin(position.z*3.7));":""}
    `),ne&&/真实春花|草本花瓣与细叶/.test(i.name)&&(s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float greenTissue=smoothstep(.025,.13,diffuseColor.g-max(diffuseColor.r,diffuseColor.b));
        float petalLuma=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
        vec3 richerPetal=max(vec3(0.0),mix(vec3(petalLuma),diffuseColor.rgb,1.52));
        ${n?`
          // Keep amber accents alongside pale butter-yellow petals.
          float yellow=smoothstep(.075,.26,min(diffuseColor.r,diffuseColor.g)-diffuseColor.b);
          float paleYellow=yellow*smoothstep(.31,.67,petalLuma);
          richerPetal=mix(richerPetal,vec3(petalLuma*1.08,petalLuma*1.035,petalLuma*.83),paleYellow*.32);
        `:""}
        diffuseColor.rgb=mix(richerPetal,diffuseColor.rgb*vec3(${ep.toArray().join(",")}),greenTissue);
      `)),yn&&(e||t||i.name.includes("\u8349\u672C\u82B1\u74E3\u4E0E\u7EC6\u53F6"))&&za(s,!1,.52),xs&&i.name.includes("\u8349\u672C\u82B1\u74E3\u4E0E\u7EC6\u53F6")&&(s.fragmentShader=s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float leafiness=saturate((diffuseColor.g-max(diffuseColor.r,diffuseColor.b))*7.0);
        roughnessFactor=mix(.70,.46,leafiness);
      `),qi&&$c(s,155,4e-4)),un&&i.name.includes("\u771F\u5B9E\u6625\u82B1")){qi&&(za(s,!1,.43,!1),$c(s,190,ne?77e-5:62e-5),s.fragmentShader=s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          float petalGreen=saturate((diffuseColor.g-max(diffuseColor.r,diffuseColor.b))*8.0);
          roughnessFactor=mix(${ne?".69":".64"},.49,petalGreen);
        `));let r=$e.lights_fragment_begin,a=r.indexOf("#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )"),o="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";a>=0&&(s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>",r.slice(0,a)+r.slice(a).replace(o,o+`
        #if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
        float petalTissue=1.0-saturate((material.diffuseColor.g-max(material.diffuseColor.r,material.diffuseColor.b))*8.0);
        float petalScatter=max(0.0,-dot(geometryNormal,directLight.direction));
        reflectedLight.directDiffuse+=directLight.color*material.diffuseColor*petalScatter*petalTissue*${qi?".21":".17"}*RECIPROCAL_PI;
        #endif`)))}},i.customProgramCacheKey=()=>e||t?"ground-foliage-canopy-and-gust":un&&i.name.includes("\u771F\u5B9E\u6625\u82B1")?qi?"macro-petal-pore-transmission":"wind-petal-light-transmission":xs&&i.name.includes("\u8349\u672C\u82B1\u74E3\u4E0E\u7EC6\u53F6")?qi?"macro-wildflower-leaf-material":"ground-vegetation-micro-material":yn&&i.name.includes("\u8349\u672C\u82B1\u74E3\u4E0E\u7EC6\u53F6")?"ground-vegetation-forest-contact":"ground-vegetation-gust-v2",i.needsUpdate=!0}async function Sv(){let i=window;if(i.forestModel){let r=i.forestModel;return delete i.forestModel,r}let e=document.getElementById("card-model");if(e.dataset.src){let r=await fetch(e.dataset.src);if(!r.ok)throw new Error("Preview model request failed: "+r.status);return e.remove(),r.arrayBuffer()}let t=e.textContent.trim();if(e.remove(),typeof Uint8Array.fromBase64=="function")return Uint8Array.fromBase64(t).buffer;let n=atob(t),s=new Uint8Array(n.length);for(let r=0;r<n.length;r++)s[r]=n.charCodeAt(r);return s.buffer}function Ev(){let e=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=s/128,a=n/128,o=ct.smoothstep(.52+.27*Math.sin(r*13+Math.sin(a*11))*Math.cos(a*14)+.13*Math.sin(r*34+a*28),.49,.78),c=(n*128+s)*4;e[c]=Math.round(105+111*o),e[c+1]=Math.round(167+65*o),e[c+2]=Math.round(215+26*o),e[c+3]=255}let t=new Tn(e,128,128);return t.colorSpace=Yt,t.minFilter=Ut,t.magFilter=Ut,t.needsUpdate=!0,t}var Xc=new Wc,La;function Mv(i,e,t){let n=Xc.noise(2.7*i+8.1,2.7*e-3.2,2.7*t),s=3.5*i+1.8*t+.9*n,r=4.8*e-1.2*n,a=7.1*t-2.4*i,o=.59*Xc.noise(s+3.4,r-2.3,a+5.8)+.28*Xc.noise(s*2.1-7.1,r*2.1+4.2,a*2.1)+.13*Xc.noise(s*4.4,r*4.4-2.4,a*4.4+5.1);return ct.smoothstep(o,-.135,.34)*ct.smoothstep(e,.02,.25)*.68}function Jf(i=gt.position){let n=new Uint8Array(524288),s=[84,151,205],r=[191,219,238],a=[137,158,167],o=ne&&!La;o&&(La=new Uint8Array(512*256));let c=i.clone().normalize();for(let h=0;h<256;h++)for(let u=0;u<512;u++){let d=(u/511-.5)*Math.PI*2,f=(h/255-.5)*Math.PI,g=Math.cos(f)*Math.cos(d),_=Math.sin(f),m=Math.cos(f)*Math.sin(d),p=ct.smoothstep(_,.02,.9),b;if(La){let T=h*512+u;o&&(La[T]=_>0?Math.round(255*Mv(g,_,m)):0),b=La[T]/255}else{let T=.52+.2*Math.sin(g*9.1+m*7.7+_*4.3)*Math.cos(m*9.3-g*4.2)+.1*Math.sin(g*22.4-m*16.3+_*12.4)+.045*Math.cos(g*51.4+_*27.8-m*28.1);b=ct.smoothstep(T,.64,.79)*ct.smoothstep(_,.025,.23)*.76}let S=Math.pow(Math.max(0,g*c.x+_*c.y+m*c.z),120)*.15,E=(h*512+u)*4;for(let T=0;T<3;T++){let M=_<0?ct.lerp(a[T],r[T],ct.smoothstep(_,-.26,0)):ct.lerp(r[T],s[T],p);n[E+T]=Math.round(Math.min(255,ct.lerp(M,[239,245,248][T],b)+255*S))}n[E+3]=255}let l=new Tn(n,512,256,pn);return l.mapping=Ir,l.colorSpace=Yt,l.minFilter=l.magFilter=Ut,l.needsUpdate=!0,l}function Tv(){let i=document.getElementById("lake-field"),e=JSON.parse(i.textContent);i.remove();let t=Uint8Array.from(atob(e.rgba),s=>s.charCodeAt(0));if(t.length!==e.width*e.height*4)throw new Error("Lake depth field is incomplete");let n=new Tn(t,e.width,e.height,pn);return n.colorSpace=Bn,n.minFilter=n.magFilter=Ut,n.needsUpdate=!0,{texture:n,span:new it(e.span[0],e.span[1])}}function Av(){let t=new Uint8Array(262144);function n(a,o,c,l){a=(a%c+c)%c,o=(o%c+c)%c;let h=Math.imul(a+1,374761393)^Math.imul(o+1,668265263)^Math.imul(l,1442695041);return h=Math.imul(h^h>>>13,1274126177),((h^h>>>16)>>>0)/4294967296}function s(a,o,c,l){let h=a*c,u=o*c,d=Math.floor(h),f=Math.floor(u),g=h-d,_=u-f,m=g*g*(3-2*g),p=_*_*(3-2*_);return ct.lerp(ct.lerp(n(d,f,c,l),n(d+1,f,c,l),m),ct.lerp(n(d,f+1,c,l),n(d+1,f+1,c,l),m),p)}for(let a=0;a<256;a++)for(let o=0;o<256;o++){let c=(o+.5)/256,l=(a+.5)/256,h=c*34,u=l*34,d=Math.floor(h),f=Math.floor(u),g=0;for(let b=-1;b<=1;b++)for(let S=-1;S<=1;S++){let E=d+S,T=f+b;if(n(E,T,34,17)<.47)continue;let M=h-E-.18-.64*n(E,T,34,31),C=u-T-.18-.64*n(E,T,34,37),x=.13+.29*n(E,T,34,41),w=Math.hypot(M,C*(.76+.48*n(E,T,34,57)))/x,R=1-ct.smoothstep(w,.4,1);g=Math.max(g,R*(.55+.45*n(E,T,34,61)))}let _=(a*256+o)*4,m=.52*s(c,l,7,5)+.32*s(c,l,19,9)+.16*s(c,l,57,11),p=.6*s(c,l,83,13)+.4*s(c,l,127,23);t[_]=Math.round(255*m),t[_+1]=Math.round(255*g),t[_+2]=Math.round(255*p),t[_+3]=255}let r=new Tn(t,256,256,pn);return r.colorSpace=Bn,r.wrapS=r.wrapT=oi,r.generateMipmaps=!0,r.minFilter=Qn,r.magFilter=Ut,r.needsUpdate=!0,r}function wv(i,e){return{name:"ClearForestLake",uniforms:Gs.merge([Re.lights,i,{lakeDepthMap:{value:e.texture},lakeSpan:{value:e.span},lakeBedMap:{value:ne?Av():null},lakeSunDir:{value:gt.position.clone().normalize()},lakeSunColor:{value:gt.color.clone().multiplyScalar(gt.intensity)}}]),vertexShader:`
      #include <common>
      #include <shadowmap_pars_vertex>
      uniform mat4 textureMatrix;
      varying vec4 vProjected;
      varying vec2 vLake;
      varying vec3 vWaterWorld;
      varying vec3 vWaterX;
      varying vec3 vWaterY;
      varying vec3 vWaterUp;
      void main() {
        vLake=position.xy;vProjected=textureMatrix*vec4(position,1.0);
        vec4 worldPosition=modelMatrix*vec4(position,1.0);
        vWaterWorld=worldPosition.xyz;
        vWaterX=normalize(modelMatrix[0].xyz);vWaterY=normalize(modelMatrix[1].xyz);vWaterUp=normalize(modelMatrix[2].xyz);
        vec3 transformedNormal=normalMatrix*vec3(0.0,0.0,1.0);
        #include <shadowmap_vertex>
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }
    `,fragmentShader:`
      #include <common>
      #include <packing>
      #include <lights_pars_begin>
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
      uniform sampler2D tDiffuse;
      uniform sampler2D lakeDepthMap;
      ${ne?"uniform sampler2D lakeBedMap;":""}
      uniform vec2 lakeSpan;
      uniform mat4 textureMatrix;
      uniform float time;
      uniform float drinkTime;
      uniform vec3 rippleEvents[4];
      uniform vec2 lakeCenter;
      uniform vec3 lakeSunDir;
      uniform vec3 lakeSunColor;
      varying vec4 vProjected;
      varying vec2 vLake;
      varying vec3 vWaterWorld;
      varying vec3 vWaterX;
      varying vec3 vWaterY;
      varying vec3 vWaterUp;
      ${Hr}

      vec2 waveSlope(vec2 p,vec2 direction,float k,float amplitude,float speed,float phase) {
        vec2 d=normalize(direction);return d*(k*amplitude*cos(dot(p,d)*k-speed*time+phase));
      }
      vec2 projectedUV(vec2 p) { vec4 q=textureMatrix*vec4(p,0.0,1.0);return q.xy/q.w; }
      void main() {
        vec2 cardXZ=lakeCenter+vec2(vLake.x,-vLake.y);
        vec2 depthUV=clamp(vLake/lakeSpan+.5,vec2(.001),vec2(.999));
        vec2 waterData=texture2D(lakeDepthMap,depthUV).rg;
        float deep=smoothstep(.015,.96,waterData.r);
        float shore=smoothstep(.015,.88,waterData.g);
        float wind=springGust(time,cardXZ);
        // Capillary and longer crossing waves with independent directions.
        // Low, irregular slopes keep the actual crown silhouettes legible.
        ${ne?`// Refract the short wave trains around broad surface undulations.
        // Their crests separate and join instead of forming a crosshatch.
        vec2 wavePoint=vLake+.095*vec2(sin(vLake.y*2.4+.37*time),sin(vLake.x*2.1-.28*time));`:"vec2 wavePoint=vLake;"}
        vec2 gradient=waveSlope(wavePoint,vec2(.76,.65),8.6,${ne?".0033":".0032"},1.35,.6)
          +waveSlope(vLake,vec2(.92,-.39),14.4,${ne?".0024":".0019"},1.90,2.1)
          +waveSlope(wavePoint,vec2(.19,.98),26.3,.00085,2.75,1.0)
          +waveSlope(vLake,vec2(-.55,.83),42.1,${ne?".00040":".00032"},3.15,4.3)
          ${ne?"+waveSlope(vLake,vec2(-.81,.59),18.2,.00095,1.64,3.1)":""};
        gradient*=mix(.36,1.0,shore)*(1.0+${ne?".92":"1.15"}*wind);
        ${ne?"gradient*=mix(.76,1.0,smoothstep(.02,.23,waterData.g))*mix(1.0,.65,deep*shore);":""}
        ${ne?`
        // The bank shelters the drinking pocket. Keep distant crown
        // reflections moving while leaving room for small contact waves.
        float drinkingPocket=1.0-smoothstep(.08,.82,length(cardXZ-rippleEvents[0].xy));
        gradient*=1.0-.30*drinkingPocket;
        `:""}
        float contactSky=0.0;
        for(int i=0;i<4;i++) {
          float age=drinkTime-rippleEvents[i].z;
          if(age>=0.0&&age<2.15) {
            vec2 ray=cardXZ-rippleEvents[i].xy;
            float distance=length(ray);
            vec2 radial=ray/max(distance,.00015);
            float delta=distance-(${ne?".017+.46*age":".025+.42*age"});
            float width=${ne?".039+.017*age":".066"};
            float fade=${ne?"smoothstep(.018,.15,age)":"min(1.0,age*8.0)"}*pow(1.0-age/2.15,1.45);
            ${ne?`fade*=mix(.58,1.0,smoothstep(.005,.14,waterData.g))
              *(.86+.14*dot(radial,vec2(.78,.62)));`:""}
            float profile=delta/width;
            float packet=exp(-profile*profile)*fade;
            float slope=-${ne?".00185":".0023"}*packet
              *(44.0*sin(delta*44.0)+(2.0*profile/width)*cos(delta*44.0));
            gradient+=vec2(radial.x,-radial.y)*slope;
            contactSky+=cos(delta*44.0)*packet;
          }
        }
        vec3 normal=normalize(vWaterUp-vWaterX*gradient.x-vWaterY*gradient.y);
        vec3 viewDir=normalize(cameraPosition-vWaterWorld);vec3 lightDir=normalize(lakeSunDir);
        float NoV=max(.015,dot(normal,viewDir));float NoL=max(0.0,dot(normal,lightDir));
        float fresnel=.0204+.9796*pow(1.0-NoV,5.0);
        vec2 reflectionUV=vProjected.xy/vProjected.w;
        vec2 shift=projectedUV(vLake+gradient*mix(${ne?".46,1.58":".30,1.18"},shore))-projectedUV(vLake);
        reflectionUV=clamp(reflectionUV+shift,vec2(.002),vec2(.998));
        vec2 blur=${ne?"vec2(.0012,.0008)":"vec2(.0016,.0010)"}*mix(1.25,.65,shore);
        vec3 reflection=texture2D(tDiffuse,reflectionUV).rgb*.70
          +texture2D(tDiffuse,clamp(reflectionUV+blur,vec2(.002),vec2(.998))).rgb*.15
          +texture2D(tDiffuse,clamp(reflectionUV-blur,vec2(.002),vec2(.998))).rgb*.15;
        // Lake-bottom color is transmitted/scattered through the shallow water.
        // The measured basin determines the boundary, not a generic ellipse.
        ${ne?`float shadow=1.0;
        #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
          DirectionalLightShadow frontShadow=directionalLightShadows[ 0 ];
          if ( receiveShadow ) shadow=getShadow( directionalShadowMap[ 0 ], frontShadow.shadowMapSize,
            frontShadow.shadowIntensity, frontShadow.shadowBias, frontShadow.shadowRadius, vDirectionalShadowCoord[ 0 ] );
        #endif`:"float shadow=getShadowMask();"}
        ${ne?`
        // The measured basin depth determines the refracted path through the
        // water, its wavelength-dependent absorption and visible sediment.
        vec3 refractedRay=refract(-viewDir,normal,1.0/1.333);
        float depthPath=waterData.r/max(.42,-dot(refractedRay,vWaterUp));
        vec2 bedPoint=vLake+vec2(dot(refractedRay,vWaterX),dot(refractedRay,vWaterY))*(.075*depthPath);
        vec3 bedDetail=texture2D(lakeBedMap,bedPoint*.43).rgb;
        vec3 sediment=mix(vec3(.052,.078,.060),vec3(.135,.166,.112),bedDetail.r);
        vec3 gravel=mix(vec3(.095,.103,.088),vec3(.238,.233,.184),bedDetail.b);
        sediment=mix(sediment,gravel,bedDetail.g*.73)*mix(.88,1.12,bedDetail.b);
        vec3 transmittance=exp(-vec3(2.20,1.18,.78)*depthPath);
        vec3 scatter=vec3(.021,.106,.141);
        // Subtle moving sun-caustics are visible only in illuminated shallows.
        float lensA=.5+.5*sin(dot(bedPoint,vec2(25.1,16.7))+sin(bedPoint.y*21.3-time*1.4)*1.7-time*1.9);
        float lensB=.5+.5*sin(dot(bedPoint,vec2(-18.6,33.5))+sin(bedPoint.x*16.1+time)*1.4+time*1.6);
        float focusing=pow(lensA*lensB,2.0)*.028*smoothstep(.015,.15,waterData.r)*(1.0-smoothstep(.28,.83,waterData.r));
        sediment+=lakeSunColor*focusing*shadow;
        vec3 waterColor=sediment*transmittance+scatter*(1.0-transmittance);
        waterColor*=mix(.63,1.0,shadow)*mix(.95,1.0,smoothstep(.02,.24,waterData.g));
        // Where the shallow bed sits just under the surface, the broken
        // bank edge reads through the reflection. Keep the deep centre blue.
        float bank=(1.0-smoothstep(.014,.19,waterData.g))*(1.0-deep);
        float bankPatch=.5+.28*sin(8.8*cardXZ.x-5.8*cardXZ.y+sin(7.6*cardXZ.y))
          +.19*cos(18.3*cardXZ.y+13.4*cardXZ.x);
        float grassyWater=bank*smoothstep(.36,.82,bankPatch);
        waterColor=mix(waterColor,waterColor*vec3(.81,1.16,.88),grassyWater*.57);
        float reflectionWeight=mix(.19,.48,deep)*mix(.78,1.0,shore);
        reflectionWeight=mix(reflectionWeight,.34,bank*(1.0-smoothstep(.25,.62,bankPatch))*.60);
        `:`
        float bed=.5+.30*sin(vLake.x*16.5+sin(vLake.y*18.9))*cos(vLake.y*14.7)+.12*sin(vLake.x*29.1+vLake.y*31.2);
        vec3 shallow=mix(vec3(.075,.184,.148),vec3(.156,.295,.230),clamp(bed,0.0,1.0));
        vec3 waterColor=mix(shallow,vec3(.020,.128,.244),deep);
        waterColor*=mix(.78,1.0,shadow);
        float reflectionWeight=mix(.51,.62,deep);
        `}
        reflectionWeight=mix(reflectionWeight,1.0,fresnel);
        vec3 result=mix(waterColor,reflection,reflectionWeight);
        ${ne?"result=mix(result,vec3(.075,.225,.287),.095*deep*shore*(1.0-fresnel));":""}
        // Directional GGX specular lobe: glints occur only where normal/view/sun
        // align, and are attenuated by the existing tree shadow.
        vec3 halfDir=normalize(viewDir+lightDir);float NoH=max(0.0,dot(normal,halfDir));float VoH=max(0.0,dot(viewDir,halfDir));
        float rough=mix(${ne?".17,.082":".19,.105"},shore)+.025*wind;
        ${un?"rough=mix(rough,.27,smoothstep(.91,.995,dot(vWaterUp,viewDir))*smoothstep(.91,.995,dot(vWaterUp,lightDir)));":""}
        float a=rough*rough;float a2=a*a;
        float denom=NoH*NoH*(a2-1.0)+1.0;float D=a2/(PI*denom*denom+.00001);
        float k=(rough+1.0)*(rough+1.0)*.125;
        float G=(NoV/(NoV*(1.0-k)+k))*(NoL/(NoL*(1.0-k)+k));
        float F=.0204+.9796*pow(1.0-VoH,5.0);
        float glint=min(1.35,D*G*F*NoL/max(.0001,4.0*NoV*NoL))*shadow;
        result+=lakeSunColor*glint*${un?`mix(${ne?".61":".49"},.25,smoothstep(.91,.995,dot(vWaterUp,viewDir))*smoothstep(.91,.995,dot(vWaterUp,lightDir)))`:".49"};
        // Extended sky/diffuse lobe: even when the sharp solar hotspot is not
        // aligned with the viewer, changing wave normals create restrained
        // light-dark waterlets. The shallow contact rings also modulate sky
        // radiance so the drinking ripple is visible in near-overhead views.
        float slopeLight=clamp(dot(normal,lightDir)-dot(vWaterUp,lightDir),-.13,.13);
        float broadGlint=pow(NoH,18.0)*NoL*.018;
        result+=lakeSunColor*(broadGlint+${ne?".082":".064"}*slopeLight)*shadow;
        result+=${ne?"vec3(.058,.083,.100)":"vec3(.039,.057,.073)"}*contactSky*mix(.52,1.0,shadow);
        gl_FragColor=vec4(result,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}}function Cv(i,e=[],t=[]){i.updateWorldMatrix(!0,!1),xt.updateWorldMatrix(!0,!1);let n=xt.matrixWorld.clone().invert().multiply(i.matrixWorld),s=i.geometry.clone().applyMatrix4(n);s.computeBoundingBox();let r=s.boundingBox.getCenter(new I);s.translate(-r.x,-r.y,-r.z).rotateX(Math.PI/2);let a=[],o=i.userData.drink_ripple_events||[];for(let w=0;w<4;w++)a.push(new I(o[w*3+1]??0,o[w*3+2]??0,o[w*3]??50));let c={...Gs.clone(Gr.ReflectorShader.uniforms),time:{value:0},drinkTime:{value:0},rippleEvents:{value:a},lakeCenter:{value:new it(r.x,r.z)}},l={name:"SpringLake",uniforms:c,vertexShader:`
      uniform mat4 textureMatrix;
      varying vec4 vProjected;
      varying vec2 vLake;
      void main() {
        vLake = position.xy;
        vProjected = textureMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 color;
      uniform sampler2D tDiffuse;
      uniform float time;
      uniform float drinkTime;
      uniform vec3 rippleEvents[4];
      uniform vec2 lakeCenter;
      varying vec4 vProjected;
      varying vec2 vLake;
      ${Hr}
      void main() {
        vec2 uv = vProjected.xy / vProjected.w;
        vec2 cardXZ = lakeCenter + vec2(vLake.x, -vLake.y);
        float gust = springGust(time, cardXZ);
        float crest = sin(vLake.x * 11.0 + vLake.y * 25.0 + sin(vLake.y * 8.4) * 1.6 - time * 2.1);
        float crossing = sin(vLake.x * 17.2 - vLake.y * 9.5 + time * 1.08);
        float radius = length(vLake / vec2(2.48, 1.67));
        float edge = smoothstep(0.58, 1.04, radius);
        vec2 offset = (1.0 + 1.8*gust) * (1.0-.86*edge) * vec2(crest * 0.0016 + crossing * 0.0011, crest * 0.0022);
        float contactGlint = 0.0;
        for (int i=0; i<4; i++) {
          float age = drinkTime-rippleEvents[i].z;
          if (age >= 0.0 && age < 2.15) {
            vec2 ray = cardXZ - rippleEvents[i].xy;
            float d = length(ray);
            float delta = d - (.025 + .42*age);
            float fade = min(1.0,age*8.0)*pow(1.0-age/2.15,1.45);
            float packet = exp(-pow(delta/.066,2.0))*fade;
            offset += (ray/max(d,.0001))*sin(delta*44.0)*packet*.0070;
            contactGlint += cos(delta*44.0)*packet*.115;
          }
        }
        vec3 reflection = texture2D(tDiffuse, clamp(uv + offset, 0.001, 0.999)).rgb;
        vec3 depthColor = mix(color, vec3(0.065, 0.23, 0.22), edge * 0.48);
        float sparkle = pow(max(0.0, .5*crest + .5*crossing), 7.0) * (0.036 + .022*gust);
        gl_FragColor = vec4(mix(depthColor, reflection, mix(0.72, 0.43, edge)) + (0.008 + .017*gust)*crest + sparkle + contactGlint, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `},h=Oa?Tv():null,u=h?wv(c,h):l,d=ne?el?384:768:At?au(vn):Oa?640:512,f=new Gr(s,{color:4034482,textureWidth:d,textureHeight:d,multisample:0,clipBias:.001,shader:u});if(h){let w=f.material;w.lights=!0,w.uniforms.lakeDepthMap.value=h.texture,w.needsUpdate=!0,f.receiveShadow=!0,ne&&(w.uniforms.cardLightPlane=du),ne&&(we.dataset.lakeFinish="refracted-sediment-fresnel")}f.position.copy(r),f.rotation.x=-Math.PI/2;let g=Oa?Jf():Ev(),_=new Map;vs&&_.set(Ga,g);let m=f.onBeforeRender.bind(f),p=f.getRenderTarget();s.computeBoundingBox();let b=s.boundingBox,S=new Nt;function E(w){let R=f.material.uniforms.textureMatrix.value,F=1.15,B=1,Q=1,W=0,P=0;p.scissorTest=!1;for(let Fe=0;Fe<4;Fe++){let ht=Fe&1?b.max.x+F:b.min.x-F,dt=Fe&2?b.max.y+F:b.min.y-F;if(S.set(ht,dt,0,1).applyMatrix4(R),S.w<=.08)return;let Ve=S.x/S.w,$=S.y/S.w;B=Math.min(B,Ve),W=Math.max(W,Ve),Q=Math.min(Q,$),P=Math.max(P,$)}let z=ct.clamp,H=z(Math.floor(B*p.width)-8,0,p.width),K=z(Math.floor(Q*p.height)-8,0,p.height),se=z(Math.ceil(W*p.width)+8,0,p.width),le=z(Math.ceil(P*p.height)+8,0,p.height);if(se<=H||le<=K)return;let ge=(se-H)*(le-K)/(p.width*p.height);ge>=.9||(p.scissor.set(H,K,se-H,le-K),p.scissorTest=!0,w.setRenderTarget(p),we.dataset.reflectionFill=ge.toFixed(3))}let T=-1/0,M,C,x=0;return f.onBeforeRender=(...w)=>{let R=performance.now(),F=p.width,B=Ga;if(ne){let K=B===C&&F===x;if(K&&$f||K&&R-T<(vn==="motion"?340:Wi==="full"?400:240))return}else if(At&&M===vn&&R-T<(vn==="motion"?115:92))return;let Q=w[1],W=Q.background,P=Q.onBeforeRender;if(vs){if(!_.has(B)){let K=ne?Qs:gt.position;_.set(B,Jf(K))}g=_.get(B)}Q.background=g,ne&&(Q.onBeforeRender=(K,se,le,ge)=>{P.call(Q,K,se,le,ge),ge===p&&(we.dataset.reflectionFill="1.000",E(K))});let z=[];if(At)for(let K of e)K.visible&&(z.push(K),K.visible=!1);let H=[];for(let{mesh:K,levels:se}of t)!K.visible||K.geometry===se.balanced||(H.push({mesh:K,geometry:K.geometry}),K.geometry=se.balanced);try{m(...w),T=R,M=vn,x=F,C=B}finally{for(let{mesh:K,geometry:se}of H)K.geometry=se;for(let K of z)K.visible=!0;Q.background=W,Q.onBeforeRender=P,p.scissorTest=!1}},i.removeFromParent(),xt.add(f),f}var Yf=1.16*1.13,ip=.23;function Rv(i,e,t){let{smoothstep:n}=ct;for(let s=0;s<i.length;s+=16){let r=i[s+12],a=i[s+14],o=e?-1:1,c=Math.sin(.91*r+1.27*a+.9*Math.sin(1.72*a))*Math.cos(.79*a-.65*r),l=Math.hypot((r-2.95)/2.85,(a-.54)/1.95),h=e?0:Math.exp(-(((l-1.19)/.21)**2)),u=e?0:(1-n(r,-.85,-.38))*n(a,.48,1.12)*(1-n(a,3.28,3.96)),d=e?0:Math.exp(-(((r+.01)/1.22)**2+((a-1.36)/.95)**2)),f=1.15-.07*u-.1*d,g=Math.hypot(i[s+4],i[s+5],i[s+6]),m=.24*Math.exp(e?-(((r-5.35)/1.38)**2+((a-.6*r+2.21)/.66)**2):-(((r+1.87)/.93)**2+((a-2.4)/.79)**2))*n(g*t,.15,.44),p=(1+.21*c+.25*h-.11*u-.53*d)*f*(1-m),b=1.13*Math.sin(.94*a+.58*r)+.83*Math.sin(1.42*r-.55*a),S=Math.sin(27.3*r+19.6*a),E=(.16+.1*c+.065*S)*g*o,T=(2.95-r)/2.85,M=(.54-a)/1.95,C=.26*h*(1-d)*g*o/Math.max(.1,l);i[s+4]=i[s+4]*p+E*Math.cos(b)+C*T,i[s+5]*=p,i[s+6]=i[s+6]*p+E*Math.sin(b)+C*M}}function jf(i,e,t){let n=i.geometry,s=n.getAttribute("position"),r=n.getAttribute("_windshift"),a=t?ip/.115:.16/.09;for(let o=0;o<s.count;o++)s.setY(o,s.getY(o)+r.getX(o)*a*(e?-1:1));n.computeBoundingBox(),n.computeBoundingSphere()}function Iv(i,e){let t=new Float32Array(e.length*6),n=new Float32Array(e.length*4),s=1/0,r=-1/0;for(let o=0;o<e.length;o++){let c=e[o]*16,l=o*6,h=i[c+12],u=i[c+13],d=i[c+14],f=u<0?-1:1,g=Math.max(1e-4,Math.hypot(i[c],i[c+1],i[c+2])),_=Math.max(1e-4,Math.hypot(i[c+4],i[c+5],i[c+6])),m=Math.max(1e-4,Math.hypot(i[c+8],i[c+9],i[c+10])),p=mu(h,d*f);s=Math.min(s,p),r=Math.max(r,p),t[l]=p,t[l+1]=_*.3*(i[c]*.72-i[c+2]*.69*f)/(g*g),t[l+2]=_*.3*(i[c+8]*.72-i[c+10]*.69*f)/(m*m),t[l+3]=Math.sin(h*6-d*3),t[l+4]=Math.cos(h*6-d*3),t[l+5]=.91+.09*Math.sin(h*5.1+d*4),n[o*4+3]=.88+.18*Math.sin(h*1.6+Math.sin(d*2.2))*Math.cos(d*1.32-h*.41)+.12*Math.sin(h*4+d*4.2)}let a={attribute:new Si(n,4).setUsage(Nc),coefficients:t,firstDelay:s,lastDelay:r,quiet:!0};return sp(a,0),a}function sp(i,e){let t=i.attribute.array,n=i.coefficients,s=e%5-.24,r=s<i.firstDelay-1.34||s>i.lastDelay+1.34;if(r&&i.quiet)return!1;i.quiet=r;let a=Math.sin(e*13),o=Math.cos(e*13);for(let c=0;c<i.attribute.count;c++){let l=c*6,h=c*4,u=(s-n[l])/.42,d=r?0:Math.exp(-u*u),f=d*(.83+.17*(a*n[l+4]+o*n[l+3]));t[h]=n[l+1]*f,t[h+1]=n[l+2]*f,t[h+2]=d*n[l+5]}return i.attribute.needsUpdate=!0,!0}function uu(i,e){let t=new Xt;t.setIndex(i.index);for(let[n,s]of Object.entries(i.attributes))t.setAttribute(n,s);t.setAttribute("grassWind",e.attribute);for(let n of i.groups)t.addGroup(n.start,n.count,n.materialIndex);return t.setDrawRange(i.drawRange.start,i.drawRange.count),t.boundingBox=i.boundingBox,t.boundingSphere=i.boundingSphere,t}var qn;function Zf(i){let e=new Set;i.traverse(t=>{if(t instanceof Rt){e.add(t.geometry);for(let n of[].concat(t.material)){e.add(n);for(let s of Object.values(n))s instanceof an&&e.add(s)}t instanceof hi&&t.dispose()}});for(let t of e)t.dispose();i.removeFromParent()}async function Fv(){let i=window,e=()=>new Promise(U=>requestAnimationFrame(()=>U())),t=new cs,n=window.matchMedia("(prefers-reduced-motion: reduce)"),s=0,r=0,a=0,o=new Bt,c=new Bt,l=new I;function h(U,q,Y,ae,De){let ye=Math.min(.1,Math.max(0,q-r));r=q,(De||ae)&&(a=q+.27);let Ee=n.matches||Y||ae?0:q<a?.11:1,Le=Ee<s?7.5:2.45;s+=(Ee-s)*(1-Math.exp(-ye*Le));let mt=Math.sin(q*Math.PI*2/8.8);U.position.set(.21*mt,.32*Math.sin(q*Math.PI*2/7.2),.055*Math.sin(q*.82+.4)).multiplyScalar(s).applyQuaternion(Lt.quaternion);let ut=ct.degToRad(1.18)*s*Math.sin(q*Math.PI*2/8.8+.42);l.set(0,1,0).applyQuaternion(Lt.quaternion),U.quaternion.premultiply(c.setFromAxisAngle(l,ut)),U.updateMatrix(),we.dataset.hover=n.matches?"reduced":"enabled",we.dataset.hoverOffset=U.position.toArray().map(Je=>Je.toFixed(4)).join(","),we.dataset.hoverRock=ct.radToDeg(ut).toFixed(3),we.dataset.hoverStrength=s.toFixed(3)}if(i.forestOverview&&i.loadForestDetails){let rt=function(){cu(),Kf(),ye.quaternion.copy(xt.quaternion);let D=t.getElapsedTime();h(ye,D,_n.isDetailView(),_n.isCameraTransitioning(),_n.isMoving());let k=Ee.set(0,1,0).applyQuaternion(ye.quaternion).dot(Le.copy(Lt.position).normalize());we.dataset.face=k>.1?"front":k<-.1?"back":"edge";let G=we.dataset.face;(G==="front"||G==="back")&&G!==Je&&(Je=G,window.dispatchEvent(new Event("forest-wanted-face")));for(let[V,de]of mt)de.visible=V==="back"?k<.12:k>-.12;gs.update(D,k),Y.visible=gs.flakes.visible,Mt.render(q,Lt),G==="front"&&mt.has("name")&&!ut.has("name")&&(ut.add("name"),performance.mark("forest-name-detail")),G===Je&&mt.has(Je)&&(G==="back"||ut.has("name"))&&!ut.has(Je)&&(ut.add(Je),performance.mark("forest-"+Je+"-detail"),we.dataset[Je+"Detail"]="drawn")},U=i.forestOverview;delete i.forestOverview,qn=(await new kr().parseAsync(U,"")).scene,qn.traverse(D=>{D instanceof Rt&&D.material.name?.startsWith("\u9996\u5C4F\u8349\u5730")&&(D.material.toneMapped=!1)});let q=new xr;q.background=mn.background;let Y=gs.flakes.clone();q.add(qn,ka.clone(),Ws.clone(),Y);let ae=gt.clone(),De=gt.clone();ae.castShadow=De.castShadow=!1,ae.position.copy(Qs),De.position.set(Qs.x,-Qs.y,-Qs.z),qn.add(ae,De,ae.target,De.target);let ye=qn,Ee=new I,Le=new I,mt=new Map,ut=new Set,Je="front";async function Ne(D){let{side:k,buffer:G}=D.detail,V=(await new kr().setMeshoptDecoder(eu).parseAsync(G,"")).scene;if(qn!==ye){Zf(V);return}V.traverse(fe=>{fe instanceof Rt&&((fe.userData.preview_flower_wind||fe.userData.preview_rear_wind)&&jf(fe,k==="back",!!fe.userData.preview_flower_wind),fe.name==="\u6E56\u5CB8\u996E\u6C34\u59FF\u6001"&&fe.geometry.computeVertexNormals())});let de=k==="back"?"\u80CC\u9762":"\u6B63\u9762";ye.traverse(fe=>{if(fe.name.includes("\u5C71\u91CE\u82B1\u59D3\u540D")){k==="name"&&(fe.visible=!1);return}fe.name.startsWith(de)&&/山野花|散生小野花|上方疏生野花/.test(fe.name)&&(fe.visible=!1),k==="front"&&fe.name==="\u6E56\u5CB8\u72CD\u9E7F"&&(fe.visible=!1)}),ye.add(V),mt.set(k,V)}let Ze=D=>{Ne(D).catch(k=>console.warn("Early face rendering",k))};window.addEventListener("forest-face-data",Ze),window.addEventListener("forest-frame",()=>window.removeEventListener("forest-face-data",Ze),{once:!0}),rt(),Mt.setAnimationLoop(rt);for(let D of["front","back","relief","profile","reset","detail"])document.querySelector("#"+D).disabled=!1;we.dataset.level="overview",window.dispatchEvent(new Event("forest-overview"));let y=i.loadForestDetails;delete i.loadForestDetails,await y()}yn&&(gu=gv());let u=Sv(),d=i.forestPlacements??JSON.parse(document.getElementById("grass-placements").textContent);delete i.forestPlacements,document.getElementById("grass-placements").remove();let f=await new kr().setMeshoptDecoder(eu).parseAsync(await u,"");performance.mark("forest-model-decoded"),qn&&await e();let g=f.scene;g.updateMatrixWorld(!0);let _=g.getObjectByName(Ot.sanitizeNodeName("\u6B63\u9762 \xB7 \u6E56\u9762")),m=g.getObjectByName("\u6B63\u9762\u5730\u5F62"),p;if(ne){if(!(_ instanceof Rt)||!(m instanceof Rt))throw new Error("The lake and its front terrain are required for shoreline shading");p=Hf(_,m)}performance.mark("forest-shore-ready");let b=new Map,S=[];if(At&&g.traverse(U=>{if(!(U instanceof Rt)||!U.userData.preview_lod_source)return;let q=U.userData.preview_lod_type+"/"+U.userData.preview_lod_source,Y=b.get(q)||{},ae=U.userData.preview_lod_level;U.geometry.computeBoundingSphere(),Y[ae]=U.geometry,b.set(q,Y),S.push(U)}),At&&b.size!==33)throw new Error("Missing shared forest/grass detail assets");for(let U of S)U.removeFromParent();function E(U,q,Y){let ae=b.get(U+"/"+q);if(At&&(!ae?.balanced||!ae?.motion))throw new Error("Missing detail levels: "+U+"/"+q);return{full:Y,balanced:ae?.balanced||Y,motion:ae?.motion||Y}}let T=[],M=[],C=[],x=[],w=[],R=[],F=[],B=[],Q=[],W,P=new Set;g.traverse(U=>{if(U.userData.preview_tree){ne&&(U.scale.y*=Yf,U.updateWorldMatrix(!0,!0));let Y=U.getWorldPosition(new I),ae=!!U.userData.preview_rear_tree;M.push({root:U,base:U.quaternion.clone(),delay:mu(Y.x,ae?-Y.z:Y.z),rear:ae,bounds:ne?new fn().setFromObject(U).expandByScalar(.23):void 0}),At&&ae&&B.push(U)}if(U.userData.preview_crown){let Y=U.getWorldPosition(new I);if(C.push({root:U,base:U.quaternion.clone(),delay:mu(Y.x,U.userData.preview_rear_crown?-Y.z:Y.z),phase:Y.x+Y.z}),At&&U instanceof Rt){let ae=E("crown",U.userData.crown_lod_key,U.geometry),De=ne?{...ae,balanced:ae.motion}:ae;x.push({mesh:U,levels:De}),U.geometry=De.balanced}}if(!(U instanceof Rt))return;if(ne&&U.userData.preview_shell_turf&&(U.renderOrder=9-Number(U.userData.shell_layer||1)),At&&U.userData.trunk_lod_key){let Y=E("trunk",U.userData.trunk_lod_key,U.geometry),ae=ne?{...Y,balanced:Y.motion}:Y;x.push({mesh:U,levels:ae}),U.geometry=ae.balanced}let q=U.material;if(ne&&q.name.includes("\u6797\u4E0B\u5730\u9762")&&(U.renderOrder=10),U.userData.preview_rear_wind||U.userData.preview_flower_wind){if(!U.geometry.getAttribute("_windshift"))throw new Error("Vegetation wind attribute is missing");ne&&jf(U,!!(U.userData.preview_flower_rear||U.name.startsWith("\u80CC\u9762")),!!U.userData.preview_flower_wind),hu(q)}if(P.has(q)||(P.add(q),ne&&q.name==="roe-deer"&&(q.color.multiplyScalar(1.075),q instanceof An&&(q.sheen=.17,q.sheenColor.setHex(10254422),q.sheenRoughness=.74),q.onBeforeCompile=Y=>{$c(Y,152,39e-5),Y.fragmentShader=Y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
            // Follow the flanks in rest space so the hair stays on the
            // animated animal. Keep eyes, nose, antlers and rump markings.
            float brownCoat=smoothstep(.018,.12,diffuseColor.r-diffuseColor.b);
            vec3 pelt=macroPlantPoint;
            float nap=pelt.y*510.0+pelt.x*126.0+3.7*sin(pelt.x*13.0+pelt.z*21.0);
            float visibleHair=1.0-smoothstep(.65,2.80,fwidth(nap));
            float hair=.5+.5*cos(nap+sin(pelt.x*85.0));
            float locks=.5+.5*sin(pelt.x*24.0+pelt.y*36.0+1.6*sin(pelt.z*28.0));
            diffuseColor.rgb*=mix(vec3(1.0),mix(vec3(.88,.89,.93),vec3(1.12,1.09,1.01),locks)
              *(1.0+.12*visibleHair*(hair-.5)),brownCoat);
          `),Y.fragmentShader=Y.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectDiffuse *= vec3(1.25,1.23,1.21);`)},q.customProgramCacheKey=()=>"roe-deer-coat-relief"),/草簇|针叶|阔叶/.test(q.name)&&(q.transparent=!1,q.alphaTest=.26,q.depthWrite=!0,q.side=Zt,q.color.setRGB(1,1,1),(q.name.includes("\u9488\u53F6")||q.name.includes("\u9614\u53F6"))&&yv(q,q.name.includes("\u9614\u53F6")),q.needsUpdate=!0),q.name.includes("\u6797\u4E0B\u5730\u9762")&&(q.color.setRGB(1,1,1),yn&&bv(q,p)),Ki&&U.userData.preview_shell_turf&&xv(q,Number(U.userData.shell_layer||1)),q.name.includes("\u7EC6\u8349\u53F6")&&(q.side=Zt,q.vertexColors=!0),q.name.includes("\u771F\u5B9E\u6625\u82B1")&&(q.side=Zt,q.vertexColors=!0),q.name.includes("\u8349\u672C\u82B1\u74E3\u4E0E\u7EC6\u53F6")&&(q.side=Zt,q.vertexColors=!0),ne&&/细草叶|草簇|林地短绒|林下地面|正面 · 绒草/.test(q.name)&&q.color.multiply(ep),qi&&U.userData.preview_shore_stones&&(q.vertexColors=!0,q.onBeforeCompile=Y=>$c(Y,95,.0014),q.customProgramCacheKey=()=>"real-shore-stone-microtexture",q.needsUpdate=!0)),U.userData.preview_grass_template)T.push(U);else if(U.name.includes("\u6E56\u9762"))W=U;else if(U.castShadow=!U.userData.preview_shell_turf&&!/地形|绒草|长草/.test(U.name),U.receiveShadow=!0,At&&(U.userData.preview_flower_wind||U.userData.preview_rear_wind||U.userData.preview_shell_turf)){let Y=!!(U.userData.preview_flower_rear||U.userData.preview_shell_rear||U.name.startsWith("\u80CC\u9762"));Q.push({mesh:U,rear:Y}),Y&&B.push(U),U.castShadow&&F.push(U)}});let z=ne?g.getObjectByName("\u80CC\u9762\u5730\u5F62"):null;if(ne&&!(z instanceof Rt))throw new Error("Rear terrain is required for the undergrowth");let H=z instanceof Rt?Vf(z):null;if(xt.add(g),p&&(hu(p.grass.material),xt.add(p.pebbles,p.grass),we.dataset.shorePebbles=String(p.pebbles.count),we.dataset.shoreGrassBlades=String(p.bladeCount),we.dataset.shoreOverhangingBlades=String(p.overhangingBlades),we.dataset.shoreSedgeClusters=String(p.sedgeClusters),we.dataset.mossPatches=String(p.mossPatches),we.dataset.shoreFinish="short-green-waterline-grass"),ne){let{mesh:U,count:q}=H;hu(U.material),xt.add(U),Q.push({mesh:U,rear:!0}),B.push(U),we.dataset.rearUnderstory=String(q),xt.updateWorldMatrix(!0,!0);let Y=xt.matrixWorld.clone().invert();for(let ae of Q)ae.mesh.geometry.computeBoundingBox(),ae.bounds=ae.mesh.geometry.boundingBox.clone().applyMatrix4(new qe().multiplyMatrices(Y,ae.mesh.matrixWorld)).expandByScalar(.16)}let K=new qe;function se(){if(w.length){for(let U of M)U.root.visible&&U.root.updateMatrix();for(let U of w){let q=0,Y=!1;for(let ae of U.parts)ae.root.visible&&(ae.source.updateMatrix(),K.multiplyMatrices(ae.mount,ae.root.matrix).multiply(ae.source.matrix),ae.shape&&K.multiply(ae.shape),U.mesh.setMatrixAt(q,K),ae.tint&&U.tints[q]!==ae.tint&&(U.mesh.setColorAt(q,ae.tint),U.tints[q]=ae.tint,Y=!0),q++);U.mesh.count=q,U.mesh.visible=q>0,U.mesh.instanceMatrix.needsUpdate=!0,Y&&U.mesh.instanceColor&&(U.mesh.instanceColor.needsUpdate=!0)}}}if(ne){let U=new Map(M.map(De=>[De.root,De]));xt.updateWorldMatrix(!0,!0);let q=xt.matrixWorld.clone().invert(),Y=new Map,ae=0;for(let De of x){let ye=De.mesh.parent,Ee=ye&&U.get(ye);if(!ye?.parent||!Ee)throw new Error("Tree part is missing its animation root");let Le=De.mesh.material,mt=De.levels.balanced.uuid+"/"+Le.uuid+"/"+Ee.rear,ut=Y.get(mt)||{levels:De.levels,rear:Ee.rear,parts:[]},Je=new qe().multiplyMatrices(q,ye.parent.matrixWorld),Ne=Math.sin(ye.position.x*2.71+ye.position.z*4.13),Ze=1+.044*Ne,rt=!!De.mesh.userData.preview_crown,y=rt?new Ge(Ze*(1+.034*Ne),Ze,Ze*(1-.044*Ne)):void 0,k=rt&&Le.name.includes("\u9488\u53F6")&&Math.abs(Ne)>.42?new qe().makeScale(1+.135*Ne,1+.025*Ne,1-.1*Ne):void 0;k&&ae++,ut.parts.push({source:De.mesh,root:ye,mount:Je,tint:y,shape:k}),Y.set(mt,ut)}x.length=0;for(let De of Y.values()){let ye=De.parts[0].source,Ee=new hi(De.levels.balanced,ye.material,De.parts.length);Ee.instanceMatrix.setUsage(Nc),Ee.castShadow=ye.castShadow,Ee.receiveShadow=ye.receiveShadow,Ee.frustumCulled=!1;for(let Le of De.parts)Le.source.visible=!1;xt.add(Ee),w.push({mesh:Ee,rear:De.rear,parts:De.parts,tints:[]}),x.push({mesh:Ee,levels:De.levels}),De.rear&&B.push(Ee)}se(),we.dataset.treeBatches=String(w.length),we.dataset.treeHeightScale=Yf.toFixed(3),we.dataset.grassHeightScale="1.15",we.dataset.flowerHeightScale=(1+ip).toFixed(2),we.dataset.needleVariants=String(ae)}let le=new qe,ge=0,Fe=0,ht=0,dt=new Set,Ve=new Map,$=Ii?JSON.parse(document.getElementById("grass-quality-data").textContent):{},ve=[];function ce(U){let q=new Xt;return q.setAttribute("position",new Gt(U.position,3)),q.setAttribute("color",new Gt(U.color,3)),q.setIndex(U.index),q.computeVertexNormals(),q.computeBoundingBox(),q.computeBoundingSphere(),q}let Oe=performance.now();for(let U of T){let y=function(k,G,V=!1){let de=ne?Iv(Y,k):void 0,fe=mt,Se=de?{full:uu(Le.full,de),balanced:uu(fe,de),motion:uu(Le.motion,de)}:Le,Ce=new hi(Se.full,U.material,k.length);for(let ot=0;ot<k.length;ot++)le.fromArray(Y,k[ot]*16),Ce.setMatrixAt(ot,le);Ce.instanceMatrix.needsUpdate=!0,Ce.receiveShadow=!0,Ce.castShadow=G,G&&(Ve.has(ae)||Ve.set(ae,_v(ae)),Ce.customDepthMaterial=Ve.get(ae),V||(Fe+=k.length)),Ce.computeBoundingSphere(),Ce.boundingSphere&&(Ce.boundingSphere.radius+=.08),ne&&V&&(Ce.computeBoundingBox(),Ce.boundingBox.expandByScalar(.35)),At&&(Ce.geometry=V?Se.full:Se.balanced,Ce.visible=!V);let He=!ut&&q.includes("_tall_");return xt.add(Ce),R.push({mesh:Ce,rear:ut,levels:Se,detailOnly:V,cast:G,reflects:He,wind:de}),At&&!He&&B.push(Ce),V||(ge+=Ce.count),Ce};qn&&performance.now()-Oe>10&&(await e(),Oe=performance.now());let q=U.userData.preview_grass_source||U.name,Y=d[q];if(!Y)throw new Error("Grass template is missing: "+U.name);let ae=U.material,De=E("grass",q,U.geometry),ye=q.includes("FineGrass_");if(ne&&ye)for(let k of new Set(Object.values(De)))Qf(k);let Ee=q.includes("_tall_"),Le=ne&&!ye?{full:De.balanced,balanced:Ee?De.balanced:De.motion,motion:De.motion}:De,mt=ne&&ye?Wf(Le.balanced):Le.balanced;ne&&ye&&(ht+=mt.getIndex().count/3*(Y.length/16));let ut=!!U.userData.preview_rear_grass;dt.has(ae)||(vv(ae),dt.add(ae));let Je=[],Ne=[];U.geometry.computeBoundingBox();let Ze=U.geometry.boundingBox,rt=Math.max(Math.abs(Ze.min.y),Math.abs(Ze.max.y));ne&&Rv(Y,ut,rt);for(let k=0;k<Y.length/16;k++){let G=k*16,V=rt*Math.hypot(Y[G+4],Y[G+5],Y[G+6]),de=Math.sin(Y[G+12]*17.331+Y[G+14]*53.773)*41237.19;(un&&V>(qi?.38:.33)&&de-Math.floor(de)<(q.includes("tall")?.27:.095)?Ne:Je).push(k)}let D=y(Je,!1);if(Ne.length&&y(Ne,!0),At)for(let[k,G]of[[Je,!1],[Ne,!0]]){let V=Array.from({length:12},()=>[]);for(let de of k)V[zf(Y[de*16+12],Y[de*16+14])].push(de);for(let de of V)de.length&&y(de,G,!0)}if(U.removeFromParent(),Ii&&$[q]){let k=$[q];ve.push({mesh:D,original:D.geometry,fine:ce(k.fine),dense:ce(k.dense)})}}if(un&&(we.dataset.shadowGrass=String(Fe)),performance.mark("forest-vegetation-ready"),ne&&(we.dataset.overviewFineBlades=String(ht)),Ii){let q=function(Y){for(let ae of ve)ae.mesh.geometry=Y==="A"?ae.original:Y==="B"?ae.fine:ae.dense,ae.mesh.computeBoundingSphere();np.value=Y==="D"?1:0,Jc("C"),Y==="D"&&(gt.intensity*=.94,gt.color.setRGB(1,.94,.78),ka.intensity*=1.25,Ws.intensity*=1.19,bs.intensity*=1.12),we.dataset.quality=Y;for(let ae of U)document.getElementById("quality-"+ae).setAttribute("aria-pressed",String(ae===Y))};if(ve.length!==8)throw new Error("Eight fine-grass comparison templates are required");let U=["A","B","C","D"];for(let Y of U)document.getElementById("quality-"+Y).addEventListener("click",()=>q(Y));q("A"),_n.viewRelief()}let ze=Object.values(d).reduce((U,q)=>U+q.length/16,0),Ae=xs?Number(document.body.dataset.frontTrees):yn||document.body.dataset.look==="garden"?82:79,ft=xs?Number(document.body.dataset.rearTrees):yn||document.body.dataset.look==="garden"?30:29,st=M.filter(U=>!U.rear).length,pt=M.filter(U=>U.rear).length;if(!W||ge!==ze||st!==Ae||pt!==ft)throw new Error(`The live card geometry is incomplete (grass ${ge}/${ze}, trees ${st}/${Ae} + ${pt}/${ft}).`);let Be=Number(W.userData.drink_cycle_seconds||14),Ke=Cv(W,B,ne?x:[]),It=new Cr(g),wt=f.animations.find(U=>U.name.toLowerCase()==="drink_cycle"),Jt=f.animations.find(U=>U.name.toLowerCase()==="idle");if(!wt)throw new Error("The deer drinking animation is missing.");It.clipAction(wt||Jt).play();let L=Math.min(...wt.tracks.map(U=>U.times[0])),Wt=new cs,at=new I,Ct=new I,j=new Bt,Qe=new I(1,0,0),A=new I,v=new I,O=1;function Z(U,q=gt){if(ne){let{x:Y,y:ae,z:De}=Qs;A.set(Y,ae*U,De*U)}else Ga==="top"?A.set(0,20*U,0):Ga==="right"?A.set(10.4,15.8*U,-4.7):A.set(-11,9.3*U,-3*U);q.position.copy(A.applyQuaternion(xt.quaternion)).add(xt.position),q.shadow.camera.up.copy(v.set(0,0,-U).applyQuaternion(xt.quaternion))}let ie=new I,oe=new Bt,ue=bs.position.clone();function X(U){if(Math.abs(ie.y)<.25||U.isEmpty())return!1;for(let q=0;q<8;q++){let Y=q&1?U.max.x:U.min.x,ae=q&2?U.max.y:U.min.y,De=q&4?U.max.z:U.min.z;if(ae*ie.y>=0)return!1;let ye=ie.y/(ie.y-ae);if(ye<=0||ye>=1)return!1;let Ee=ie.x+(Y-ie.x)*ye,Le=ie.z+(De-ie.z)*ye;if(Math.abs(Ee)>8.59||Math.abs(Le)>4.84)return!1}return!0}let ee=0,be=0,Ie={mode:"balanced",lastMotion:-1/0},_e={motion:"\u4E92\u52A8\u9884\u89C8",balanced:"\u7CBE\u7EC6\u5168\u666F",full:ne?"\u7EC6\u8282\u89C6\u89D2":"\u9AD8\u6E05\u5FAE\u8DDD"},pe=ne?"\u68EE\u6797\u6D41\u5149 \xB7 35\u4E07\u8349":"\u68EE\u6797\u6D41\u5149",Ye=ne?"":" \xB7 \u53F3\u4E0A\u65E5\u5149",et=-1/0,vt=0,N=performance.now(),me=!1,te=1,Te=0,xe=new qe,re=new qe,J=new qe,he=new Map,Ue=0,Me=0,Xe=-1/0,je=new ss,bt=new qe;At&&(Mt.shadowMap.autoUpdate=!1,we.dataset.renderMode=vn,we.dataset.lodAssets=String(b.size),we.dataset.grassChunks=String(R.filter(U=>U.detailOnly).length),ne&&(we.dataset.lightContinuity="locked",we.dataset.motionGeometry="balanced",we.dataset.motionShadows="preserved",we.dataset.motionPipeline="same-quality-per-view",we.dataset.visualDetail=Wi,we.dataset.cameraPreset="overview",we.dataset.mirrorSize=String(Ke.getRenderTarget().width),we.dataset.grassWind="per-instance",we.dataset.grassGeometry="full-density-fine-blades-with-simplified-tufts",we.dataset.hover="enabled"));async function tt(U=!1){if(!Rn)return;let q=new Map,Y=[...R,...Q,...w],ae=Y.map(Ne=>Ne.mesh.visible),De=M.map(Ne=>Ne.root.visible),ye=x.map(Ne=>Ne.mesh.geometry),Ee=Ke.visible,Le=new gn(1,1),mt=new sn(5,1,.1,.2);mt.position.set(0,0,100),mt.lookAt(0,0,101);let ut=mn.overrideMaterial,Je=new Vn({colorWrite:!1,depthWrite:!1});xt.updateMatrix();try{for(let Ne of M)Ne.root.visible=!0;se();for(let Ne of x)Ne.mesh.geometry=Ne.levels.balanced;Ke.visible=!1,mn.overrideMaterial=Je;for(let Ne of[1,-1]){let Ze=Ne===-1,rt=Ze?Rn:gt;Rn.castShadow=Ze;for(let y of R)y.mesh.visible=y.rear===Ze&&!y.detailOnly&&y.cast;for(let y of Q)y.mesh.visible=y.rear===Ze&&y.mesh.castShadow;for(let y of w)y.mesh.visible=y.rear===Ze;if(rt.shadow.map=null,rt.shadow.needsUpdate=!0,Mt.shadowMap.needsUpdate=!0,xt.updateMatrix(),Z(1),Z(-1,Rn),Mt.setRenderTarget(Le),Mt.render(mn,mt),!rt.shadow.map)throw new Error("Could not prepare both card shadows");q.set(Ne,{map:rt.shadow.map,cardToShadow:rt.shadow.matrix.clone().multiply(xt.matrix)}),Mt.setRenderTarget(null),qn&&Ne===1&&await e()}}catch(Ne){for(let Ze of q.values())Ze.map.dispose();throw gt.shadow.map=he.get(1)?.map??null,Rn.shadow.map=he.get(-1)?.map??null,Mt.shadowMap.needsUpdate=!1,Ne}finally{Rn.castShadow=!0,mn.overrideMaterial=ut,Je.dispose(),Mt.setRenderTarget(null),Le.dispose(),Ke.visible=Ee,M.forEach((Ne,Ze)=>Ne.root.visible=De[Ze]),x.forEach((Ne,Ze)=>Ne.mesh.geometry=ye[Ze]),se(),Y.forEach((Ne,Ze)=>Ne.mesh.visible=ae[Ze])}if(U)for(let Ne of he.values())Ne.map.dispose();he=q}if(ne){let U=new Set;if(xt.traverse(q=>{if(q instanceof Rt)for(let Y of Array.isArray(q.material)?q.material:[q.material]){if(!(Y instanceof Dn)||U.has(Y))continue;U.add(Y);let ae=Y.onBeforeCompile,De=Y.customProgramCacheKey();Y.onBeforeCompile=function(ye,Ee){ae.call(this,ye,Ee),ye.uniforms.cardLightPlane=du},Y.customProgramCacheKey=()=>De+"|card-face-sun"}}),we.textContent="\u6B63\u5728\u51C6\u5907\u68EE\u6797\u5149\u5F71\u2026",qn){let q=new Set;for(let ae of U)for(let De of Object.values(ae))De instanceof an&&q.add(De);let Y=performance.now();for(let ae of q)Mt.initTexture(ae),performance.now()-Y>6&&(await e(),Y=performance.now())}el?Mt.compile(mn,Lt):await Mt.compileAsync(mn,Lt),performance.mark("forest-shaders-ready"),await tt(),performance.mark("forest-shadows-ready"),Mt.domElement.addEventListener("webglcontextrestored",()=>tt()),we.dataset.shadowCache="card-local-per-face",we.dataset.lightHandoff="simultaneous-face-shadows"}function Ft(U,q){let Y=q??U;if(U===vn&&Y===Wi)return;let ae=performance.now(),De=Y!==Wi;if(U!==vn&&vn==="motion"&&(we.dataset.lastFlipMs=String(Math.round(ae-Ue)),we.dataset.lastMotionFrames=String(Me),we.dataset.lastMotionFps=String(Math.round(1e3*Me/Math.max(1,ae-Ue)))),U!==vn&&U==="motion"&&(Ue=ae,Me=0),vn=U,Wi=Y,vu.value=U==="motion"&&!ne?1:0,we.dataset.renderMode=U,!De)return;if(!ne){let Ee=xu(Y,pu,Zc);Math.abs(Mt.getPixelRatio()-Ee)>.001&&Mt.setPixelRatio(Ee),gs.resize(Zc,Ee)}let ye=Ke.getRenderTarget();if(!ne){let Ee=au(Y);ye.width!==Ee&&ye.setSize(Ee,Ee)}for(let Ee of R){let Le=Ee.mesh.boundingSphere;if(!ne||Ee.detailOnly===(Y==="full")){let mt=ne&&Ee.detailOnly&&Le&&Lt.position.distanceTo(Le.center)-Le.radius*.35>8.25,ut=Ee.detailOnly?mt?"balanced":"full":Y==="full"?"balanced":Y;Ee.mesh.geometry!==Ee.levels[ut]&&(Ee.mesh.geometry=Ee.levels[ut])}Ee.mesh.castShadow=Ee.cast&&(ne||U!=="motion")}for(let Ee of x)Ee.mesh.geometry!==Ee.levels[Y]&&(Ee.mesh.geometry=Ee.levels[Y]);for(let Ee of F)Ee.castShadow=ne||U!=="motion";we.dataset.visualDetail=Y,we.dataset.mirrorSize=String(ye.width),ne&&(we.dataset.lightContinuity="locked",we.dataset.motionGeometry=Y,we.dataset.motionShadows="preserved",we.dataset.cameraPreset=Y==="full"?"detail":"overview",document.getElementById("detail")?.setAttribute("aria-pressed",String(Y==="full"))),!ne&&U!=="motion"&&(et=-1/0)}function _t(U,q,Y,ae){let De=t.getElapsedTime();ne&&(h(xt,De,q,Y,ae),gt.target.position.copy(xt.position),Rn.target.position.copy(xt.position),bs.target.position.copy(xt.position),bs.position.copy(ue).add(xt.position)),at.set(0,1,0).applyQuaternion(xt.quaternion),ne&&du.value.set(at.x,at.y,at.z,-at.dot(xt.position)),Ct.copy(Lt.position).sub(xt.position).normalize();let ye=at.dot(Ct);if(At){let Je=performance.now(),Ne=ne?q&&!Y?"full":"balanced":void 0;if(ne&&(we.dataset.cameraTravel=Y?"moving":"still",we.dataset.cameraHeight=Lt.position.y.toFixed(3)),Ft(kf(Ie,ae,Lt.position.length(),Je,ne?190:180,Ne),Ne),ne&&($f=vn==="motion"&&!q&&!Y),vn==="motion"&&Me++,Ke.visible=ye>-.075,ne){ie.copy(Lt.position).sub(xt.position).applyQuaternion(oe.copy(xt.quaternion).invert());for(let rt of Q){let y=rt.rear?ye>.28:ye<-.28,D=rt.rear?ye<.965:ye>-.965;rt.mesh.visible=D&&(!y||!rt.bounds||!X(rt.bounds))}let Ze=0;for(let rt of M){let D=!((rt.rear?ye>.25:ye<-.25)&&rt.bounds&&X(rt.bounds));rt.root.visible=D,D||Ze++}we.dataset.occludedTrees=String(Ze)}else for(let Ze of Q)Ze.mesh.visible=Ze.rear?ye<.965:ye>-.965;if(vt++,Je-N>=1e3){let Ze=Math.round(vt*1e3/(Je-N));we.dataset.fps=String(Ze),we.dataset.shadowReuses=String(Te),we.textContent=pe+Ye+" \xB7 "+_e[ne?Wi:vn]+" \xB7 "+Ze+" FPS",vt=0,N=Je}}Fi&&(ye>.14?O=1:ye<-.14&&(O=-1),Z(Rn?1:O),Rn&&Z(-1,Rn));let Ee=!1,Le=At?performance.now():0;Rn?(J.copy(xt.matrix).invert(),gt.shadow.matrix.copy(he.get(1).cardToShadow).multiply(J),Rn.shadow.matrix.copy(he.get(-1).cardToShadow).multiply(J),Te++):At&&(Ee=!me||O!==te||vn!=="motion"&&Le-et>115,Ee?Mt.shadowMap.needsUpdate=!0:(xt.updateMatrix(),J.copy(xt.matrix).invert(),gt.shadow.matrix.copy(xe).multiply(re).multiply(J),Te++)),we.dataset.face=ye>.1?"front":ye<-.1?"back":"edge",gs.update(De,ye);for(let Je of R)Je.mesh.visible=(!At||Je.detailOnly===(Wi==="full"))&&(Je.rear?ye<.28:ye>-.28);if(ne){let Je=Wi==="full";Je&&(Lt.updateMatrixWorld(),bt.multiplyMatrices(Lt.projectionMatrix,Lt.matrixWorldInverse).multiply(xt.matrix),je.setFromProjectionMatrix(bt));let Ne=0,Ze=0,rt=vn!=="motion"||U-Xe>=.025;rt&&(Xe=U);for(let y of R){if(!y.mesh.visible)continue;let D=y.mesh.boundingBox;if(Je&&D&&!je.intersectsBox(D)&&!(y.reflects&&Ke.visible)){y.mesh.visible=!1,Ne++;continue}rt&&y.wind&&sp(y.wind,U)&&Ze++}we.dataset.offscreenGrass=String(Ne),we.dataset.windUploads=String(Ze)}Va.value=U;let mt=U%Be;It.setTime(mt+L),we.dataset.drinkPhase=mt.toFixed(2),we.dataset.drinkState=mt<3.25?"idle":mt<5.25?"lowering":mt<8.75?"drinking":mt<10.55?"raising":"idle";for(let Je of M){let Ne=.041*Xf(U,Je.delay)*(.82+.18*Math.sin(U*6.72));Je.root.quaternion.copy(Je.base).premultiply(j.setFromAxisAngle(Je.rear?mv:pv,Ne))}for(let Je of C){let Ne=.008*Xf(U,Je.delay)*Math.sin(U*15+Je.phase);Je.root.quaternion.copy(Je.base).multiply(j.setFromAxisAngle(Qe,Ne))}se();let ut=Ke.material.uniforms;ut.time.value=U,ut.drinkTime.value=mt,vs&&(ut.lakeSunDir.value.copy(gt.position).sub(gt.target.position).normalize(),ut.lakeSunColor.value.copy(gt.color).multiplyScalar(gt.intensity)),Mt.render(mn,Lt),ne&&(we.dataset.drawCalls=String(Mt.info.render.calls),we.dataset.triangles=String(Mt.info.render.triangles),we.dataset.sceneWidth=String(Mt.domElement.width)),At&&Ee&&(xe.copy(gt.shadow.matrix),re.copy(xt.matrix),te=O,me=!0,et=Le)}function Dt(){document.querySelectorAll("button").forEach(U=>{U.hasAttribute("data-fixed")||(U.disabled=!1)})}let $t=!0;Mt.setAnimationLoop(()=>{if(At&&document.hidden)return;cu();let U=Wt.getElapsedTime();Ii&&(ee++,U-be>=1.5&&(document.getElementById("quality-fps").textContent=Math.round(ee/(U-be))+" FPS\uFF08\u5F53\u524D\u8BBE\u5907\uFF09",ee=0,be=U)),un&&(we.dataset.windPhase=(U%5).toFixed(2)),Kf(),ne&&o.copy(xt.quaternion);try{_t(U,_n.isDetailView(),_n.isCameraTransitioning(),_n.isMoving())}finally{ne&&xt.quaternion.copy(o)}ne&&$t&&($t=!1,qn&&(Zf(qn),qn=void 0),we.dataset.level="full",Dt(),window.dispatchEvent(new Event("forest-frame")),we.textContent=pe+Ye+" \xB7 \u7CBE\u7EC6\u5168\u666F")}),document.getElementById("palette-a")?.addEventListener("click",()=>Jc("A")),document.getElementById("palette-b")?.addEventListener("click",()=>Jc("B")),document.getElementById("sun-left")?.addEventListener("click",()=>Yc("left")),document.getElementById("sun-right")?.addEventListener("click",()=>Yc("right")),document.getElementById("sun-top")?.addEventListener("click",()=>Yc("top")),document.getElementById("wind-glow")?.addEventListener("click",()=>{zr.value=1-zr.value,document.getElementById("wind-glow").setAttribute("aria-pressed",String(zr.value===1)),we.dataset.windGlow=String(zr.value===1)}),un&&(we.dataset.windGlow="true"),ne||(Dt(),we.textContent=At?pe+" \xB7 \u53F3\u4E0A\u65E5\u5149 \xB7 \u7CBE\u7EC6\u5168\u666F":qi?"\u5FAE\u8DDD\u6625\u7538 \xB7 \u53F3\u4E0A\u65E5\u5149\u5DF2\u56FA\u5B9A \xB7 \u81EA\u7136\u82B1\u5B57 \xB7 \u53CC\u9762\u957F\u8349":Un?"\u6674\u6797\u82B1\u4FE1 \xB7 \u53F3\u4E0A\u65E5\u5149\u5DF2\u56FA\u5B9A \xB7 \u6E05\u6670\u82B1\u5B57 \xB7 \u53CC\u9762\u6625\u6797":Kn?"\u7C89\u96FE\u6625\u6797 \xB7 \u98CE\u8FC7\u5FAE\u5149 \xB7 \u96EA\u53F6\u771F\u5B9E\u5149\u5F71 \xB7 \u53CC\u9762\u8349\u7538":un?"\u98CE\u543B\u6625\u6797 \xB7 \u4E94\u79D2\u98CE\u8FC7\u5FAE\u5149 \xB7 \u53CC\u9762\u7ED2\u8349 \xB7 \u81EA\u7136\u5149\u5F71":Ki?"\u6797\u91CE\u7ED2\u5149 \xB7 \u516B\u5C42\u77ED\u7ED2\u6837\u677F \xB7 \u4E18\u9675\u81EA\u7136\u751F\u957F \xB7 \u53CC\u5411\u65E5\u5149":Fi?"\u82CD\u7FE0\u4E18\u9675 \xB7 \u6B63\u4E0A\u65E5\u5149 / \u53F3\u4E0A\u65E5\u5149 \xB7 \u53EF\u5207\u6362\u4F4E\u4F4D\u4FA7\u9762":Ii?"\u540C\u4E00\u573A\u666F \xB7 A/B \u770B\u8349\u578B \xB7 B/C \u770B\u5BC6\u5EA6 \xB7 C/D \u770B\u5149\u5F71":Ha?"\u6B63\u4E0A\u65B9\u770B\u4FE1\u606F \xB7 \u659C\u4FEF\u89C6\u770B\u82B1\u8349\u5C42\u6B21 \xB7 \u62D6\u52A8\u81EA\u7531\u7FFB\u8F6C":jc?"\u62D6\u52A8\u7FFB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u6797\u91CE\u82B1\u8BED":vs?"\u62D6\u52A8\u7FFB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u98CE\u8349\u6674\u5149":xs?"\u62D6\u52A8\u7FFB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u6625\u6797\u79D8\u5883":Oa?"\u62D6\u52A8\u7FFB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u6E05\u6F6D\u9AD8\u6797":yn?"\u62D6\u52A8\u7FFB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u6797\u95F4\u6591\u9A73\u5149":document.body.dataset.look==="garden"?"\u62D6\u52A8\u7FFB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u6625\u91CE\u82B1\u5B57":qs?"\u62D6\u52A8\u7FFB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u6DF1\u7FE0\u6797\u5149\u53C2\u8003\u6D4B\u8BD5":"\u62D6\u52A8\u7FFB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u5B9E\u65F6\u9633\u5149 / \u8272\u8C03\u6BD4\u9009"),window.addEventListener("resize",cu)}Fv().catch(i=>{console.error(i),we.textContent="\u65E0\u6CD5\u521D\u59CB\u5316\u5B9E\u65F6\u573A\u666F\uFF0C\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u684C\u9762 Chrome \u6216 Edge \u91CD\u65B0\u6253\u5F00\u3002",window.dispatchEvent(new Event("forest-error"))});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
