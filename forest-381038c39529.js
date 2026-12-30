(()=>{var td=0,Pl=1,nd=2;var Ns=1,id=2,Tr=3,ii=0,wn=1,Wt=2,Si=0,Ms=1,Ll=2,Ol=3,kl=4,sd=5;var ts=100,rd=101,ad=102,od=103,cd=104,ld=200,hd=201,ud=202,dd=203,mo=204,go=205,fd=206,pd=207,md=208,gd=209,bd=210,xd=211,vd=212,_d=213,yd=214,bo=0,xo=1,vo=2,Ts=3,_o=4,yo=5,So=6,Eo=7,Gl=0,Sd=1,Ed=2,ui=0,zl=1,Hl=2,Vl=3,va=4,Ql=5,Wl=6,ql=7,Tl="attached",Md="detached",Kl=300,os=301,Ps=302,Ar=303,Qo=304,_a=306,si=1e3,Kn=1001,or=1002,jt=1003,Wo=1004;var Ls=1005;var _t=1006,wr=1007;var zn=1008;var Un=1009,Xl=1010,Jl=1011,Cr=1012,qo=1013,di=1014,Hn=1015,Xn=1016,Ko=1017,Xo=1018,Rr=1020,Yl=35902,jl=35899,Zl=1021,$l=1022,cn=1023,gi=1026,cs=1027,ls=1028,Jo=1029,hs=1030,Yo=1031;var jo=1033,ya=33776,Sa=33777,Ea=33778,Ma=33779,Zo=35840,$o=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37488,ac=37489,Ta=37490,oc=37491,cc=37808,lc=37809,hc=37810,uc=37811,dc=37812,fc=37813,pc=37814,mc=37815,gc=37816,bc=37817,xc=37818,vc=37819,_c=37820,yc=37821,Sc=36492,Ec=36494,Mc=36495,Tc=36283,Ac=36284,Aa=36285,wc=36286,Td=2200,Ad=2201,wd=2202,As=2300,ws=2301,po=2302,Al=2303,Ss=2400,Es=2401,Yr=2402,Cc=2500,Cd=2501,eh=0,wa=1,Ir=2,Rd=3200,th=3201;var Rc=0,Id=1,Cn="",Ht="srgb",Tn="srgb-linear",jr="linear",It="srgb";var ys=7680;var wl=519,Fd=512,Dd=513,Bd=514,Ic=515,Ud=516,Nd=517,Fc=518,Pd=519,Mo=35044,Dc=35048;var nh="300 es",ti=2e3,cr=2001;function ep(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function tp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ld(){let i=lr("canvas");return i.style.display="block",i}var bu={},hr=null;function Zr(...i){let e="THREE."+i.shift();hr?hr("log",e,...i):console.log(e,...i)}function Od(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=Od(i);let e="THREE."+i.shift();if(hr)hr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=Od(i);let e="THREE."+i.shift();if(hr)hr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function To(...i){let e=i.join(" ");e in bu||(bu[e]=!0,Be(...i))}function kd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gd={[bo]:xo,[vo]:So,[_o]:Eo,[Ts]:yo,[xo]:bo,[So]:vo,[Eo]:_o,[yo]:Ts},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xu=1234567,Xr=Math.PI/180,Cs=180/Math.PI;function ni(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function ih(i,e){return(i%e+e)%e}function np(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ip(i,e,t){return i!==e?(t-i)/(e-i):0}function Jr(i,e,t){return(1-t)*i+t*e}function sp(i,e,t,n){return Jr(i,e,1-Math.exp(-t*n))}function rp(i,e=1){return e-Math.abs(ih(i,e*2)-e)}function ap(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function op(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function cp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function lp(i,e){return i+Math.random()*(e-i)}function hp(i){return i*(.5-Math.random())}function up(i){i!==void 0&&(xu=i);let e=xu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dp(i){return i*Xr}function fp(i){return i*Cs}function pp(i){return(i&i-1)===0&&i!==0}function mp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ei(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var it={DEG2RAD:Xr,RAD2DEG:Cs,generateUUID:ni,clamp:dt,euclideanModulo:ih,mapLinear:np,inverseLerp:ip,lerp:Jr,damp:sp,pingpong:rp,smoothstep:ap,smootherstep:op,randInt:cp,randFloat:lp,randFloatSpread:hp,seededRandom:up,degToRad:dp,radToDeg:fp,isPowerOfTwo:pp,ceilPowerOfTwo:mp,floorPowerOfTwo:gp,setQuaternionFromProperEuler:bp,normalize:Bt,denormalize:ei},Ye=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||c!==d||l!==f||h!==g){let m=c*d+l*f+h*g+u*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let b=Math.acos(m),S=Math.sin(b);p=Math.sin(p*b)/S,o=Math.sin(o*b)/S,c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+_*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+_*o;let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $c.copy(this).projectOnVector(e),this.sub($c)}reflect(e){return this.sub($c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$c=new F,vu=new Mt,nt=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],b=s[1],S=s[4],y=s[7],T=s[2],M=s[5],C=s[8];return r[0]=a*_+o*b+c*T,r[3]=a*m+o*S+c*M,r[6]=a*p+o*y+c*C,r[1]=l*_+h*b+u*T,r[4]=l*m+h*S+u*M,r[7]=l*p+h*y+u*C,r[2]=d*_+f*b+g*T,r[5]=d*m+f*S+g*M,r[8]=d*p+f*y+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(el.makeScale(e,t)),this}rotate(e){return this.premultiply(el.makeRotation(-e)),this}translate(e,t){return this.premultiply(el.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},el=new nt,_u=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){let i={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===It&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===It&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cn?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return To("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return To("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tn]:{primaries:e,whitePoint:n,transfer:jr,toXYZ:_u,fromXYZ:yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:It,toXYZ:_u,fromXYZ:yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var ut=xp();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qs,Ao=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qs===void 0&&(qs=lr("canvas")),qs.width=e.width,qs.height=e.height;let s=qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ni(t[n]/255)*255):t[n]=Ni(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vp=0,ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tl(s[a].image)):r.push(tl(s[a]))}else r=tl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var _p=0,nl=new F,on=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=_t,a=zn,o=cn,c=Un,l=i.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=ni(),this.name="",this.source=new ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(nl).x}get height(){return this.source.getSize(nl).y}get depth(){return this.source.getSize(nl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case si:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case si:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Kl;on.DEFAULT_ANISOTROPY=1;var yt=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,y=(f+1)/2,T=(p+1)/2,M=(h+d)/4,C=(u+_)/4,x=(g+m)/4;return S>y&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=C/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=x/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=x/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wo=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new on(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:_t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$r=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dr=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ve=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,_,m)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),a=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yp,e,Sp)}lookAt(e,t,n){let s=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Xi.crossVectors(n,kn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Xi.crossVectors(n,kn)),Xi.normalize(),za.crossVectors(kn,Xi),s[0]=Xi.x,s[4]=za.x,s[8]=kn.x,s[1]=Xi.y,s[5]=za.y,s[9]=kn.y,s[2]=Xi.z,s[6]=za.z,s[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],b=n[3],S=n[7],y=n[11],T=n[15],M=s[0],C=s[4],x=s[8],w=s[12],R=s[1],I=s[5],U=s[9],V=s[13],X=s[2],P=s[6],G=s[10],D=s[14],ee=s[3],ae=s[7],fe=s[11],ve=s[15];return r[0]=a*M+o*R+c*X+l*ee,r[4]=a*C+o*I+c*P+l*ae,r[8]=a*x+o*U+c*G+l*fe,r[12]=a*w+o*V+c*D+l*ve,r[1]=h*M+u*R+d*X+f*ee,r[5]=h*C+u*I+d*P+f*ae,r[9]=h*x+u*U+d*G+f*fe,r[13]=h*w+u*V+d*D+f*ve,r[2]=g*M+_*R+m*X+p*ee,r[6]=g*C+_*I+m*P+p*ae,r[10]=g*x+_*U+m*G+p*fe,r[14]=g*w+_*V+m*D+p*ve,r[3]=b*M+S*R+y*X+T*ee,r[7]=b*C+S*I+y*P+T*ae,r[11]=b*x+S*U+y*G+T*fe,r[15]=b*w+S*V+y*D+T*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],b=c*f-l*d,S=o*f-l*u,y=o*d-c*u,T=a*f-l*h,M=a*d-c*h,C=a*u-o*h;return t*(_*b-m*S+p*y)-n*(g*b-m*T+p*M)+s*(g*S-_*T+p*C)-r*(g*y-_*M+m*C)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],b=t*o-n*a,S=t*c-s*a,y=t*l-r*a,T=n*c-s*o,M=n*l-r*o,C=s*l-r*c,x=h*_-u*g,w=h*m-d*g,R=h*p-f*g,I=u*m-d*_,U=u*p-f*_,V=d*p-f*m,X=b*V-S*U+y*I+T*R-M*w+C*x;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/X;return e[0]=(o*V-c*U+l*I)*P,e[1]=(s*U-n*V-r*I)*P,e[2]=(_*C-m*M+p*T)*P,e[3]=(d*M-u*C-f*T)*P,e[4]=(c*R-a*V-l*w)*P,e[5]=(t*V-s*R+r*w)*P,e[6]=(m*y-g*C-p*S)*P,e[7]=(h*C-d*y+f*S)*P,e[8]=(a*U-o*R+l*x)*P,e[9]=(n*R-t*U-r*x)*P,e[10]=(g*M-_*y+p*b)*P,e[11]=(u*y-h*M-f*b)*P,e[12]=(o*w-a*I-c*x)*P,e[13]=(t*I-n*w+s*x)*P,e[14]=(_*S-g*T-m*b)*P,e[15]=(h*T-u*S+d*b)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,b=c*l,S=c*h,y=c*u,T=n.x,M=n.y,C=n.z;return s[0]=(1-(_+p))*T,s[1]=(f+y)*T,s[2]=(g-S)*T,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(d+p))*M,s[6]=(m+b)*M,s[7]=0,s[8]=(g+S)*C,s[9]=(m-b)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),c=Ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);let l=1/a,h=1/o,u=1/c;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,t.setFromRotationMatrix(jn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=ti,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===ti)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===cr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ti,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===ti)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===cr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ks=new F,jn=new Ve,yp=new F(0,0,0),Sp=new F(1,1,1),Xi=new F,za=new F,kn=new F,Su=new Ve,Eu=new Mt,ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Su,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ep=0,Mu=new F,Xs=new Mt,Ri=new Ve,Ha=new F,Gr=new F,Mp=new F,Tp=new Mt,Tu=new F(1,0,0),Au=new F(0,1,0),wu=new F(0,0,1),Cu={type:"added"},Ap={type:"removed"},Js={type:"childadded",child:null},il={type:"childremoved",child:null},kt=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new ai,n=new Mt,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new nt}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(Tu,e)}rotateY(e){return this.rotateOnAxis(Au,e)}rotateZ(e){return this.rotateOnAxis(wu,e)}translateOnAxis(e,t){return Mu.copy(e).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tu,e)}translateY(e){return this.translateOnAxis(Au,e)}translateZ(e){return this.translateOnAxis(wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ha.copy(e):Ha.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Gr,Ha,this.up):Ri.lookAt(Ha,Gr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Ri),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cu),Js.child=e,this.dispatchEvent(Js),Js.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ap),il.child=e,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cu),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,Mp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Tp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};kt.DEFAULT_UP=new F(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},wp={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Va={h:0,s:0,l:0};function sl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=ih(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=sl(a,r,e+1/3),this.g=sl(a,r,e),this.b=sl(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=zd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return ut.workingToColorSpace(vn.copy(this),e),Math.round(dt(vn.r*255,0,255))*65536+Math.round(dt(vn.g*255,0,255))*256+Math.round(dt(vn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Ht){ut.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(Va);let n=Jr(Ji.h,Va.h,t),s=Jr(Ji.s,Va.s,t),r=Jr(Ji.l,Va.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Ue;Ue.NAMES=zd;var ea=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new F,Ii=new F,rl=new F,Fi=new F,Ys=new F,js=new F,Ru=new F,al=new F,ol=new F,cl=new F,ll=new yt,hl=new yt,ul=new yt,es=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),Ii.subVectors(n,t),rl.subVectors(e,t);let a=Zn.dot(Zn),o=Zn.dot(Ii),c=Zn.dot(rl),l=Ii.dot(Ii),h=Ii.dot(rl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(a,Fi.y),c.addScaledVector(o,Fi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return ll.setScalar(0),hl.setScalar(0),ul.setScalar(0),ll.fromBufferAttribute(e,t),hl.fromBufferAttribute(e,n),ul.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ll,r.x),a.addScaledVector(hl,r.y),a.addScaledVector(ul,r.z),a}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),Ii.subVectors(e,t),Zn.cross(Ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Zn.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ys.subVectors(s,n),js.subVectors(r,n),al.subVectors(e,n);let c=Ys.dot(al),l=js.dot(al);if(c<=0&&l<=0)return t.copy(n);ol.subVectors(e,s);let h=Ys.dot(ol),u=js.dot(ol);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ys,a);cl.subVectors(e,r);let f=Ys.dot(cl),g=js.dot(cl);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(js,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ru.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Ru,o);let p=1/(m+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector(Ys,a).addScaledVector(js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox)),Qa.applyMatrix4(e.matrixWorld),this.union(Qa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zr),Wa.subVectors(this.max,zr),Zs.subVectors(e.a,zr),$s.subVectors(e.b,zr),er.subVectors(e.c,zr),Yi.subVectors($s,Zs),ji.subVectors(er,$s),bs.subVectors(Zs,er);let t=[0,-Yi.z,Yi.y,0,-ji.z,ji.y,0,-bs.z,bs.y,Yi.z,0,-Yi.x,ji.z,0,-ji.x,bs.z,0,-bs.x,-Yi.y,Yi.x,0,-ji.y,ji.x,0,-bs.y,bs.x,0];return!dl(t,Zs,$s,er,Wa)||(t=[1,0,0,0,1,0,0,0,1],!dl(t,Zs,$s,er,Wa))?!1:(qa.crossVectors(Yi,ji),t=[qa.x,qa.y,qa.z],dl(t,Zs,$s,er,Wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new F,new F,new F,new F,new F,new F,new F,new F],$n=new F,Qa=new fn,Zs=new F,$s=new F,er=new F,Yi=new F,ji=new F,bs=new F,zr=new F,Wa=new F,qa=new F,xs=new F;function dl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xs.fromArray(i,r);let o=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),c=e.dot(xs),l=t.dot(xs),h=n.dot(xs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var en=new F,Ka=new Ye,Cp=0,Qt=class extends ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mo,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ka.fromBufferAttribute(this,t),Ka.applyMatrix3(e),this.setXY(t,Ka.x,Ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Mo&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var ta=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var na=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ft=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rp=new fn,Hr=new F,fl=new F,Fn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);let t=Hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(fl)),this.expandByPoint(Hr.copy(e.center).sub(fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ip=0,Wn=new Ve,pl=new kt,tr=new F,Gn=new fn,Vr=new fn,an=new F,Gt=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ep(e)?na:ta)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return pl.lookAt(e),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Vr.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Gn.min,Vr.min),Gn.expandByPoint(an),an.addVectors(Gn.max,Vr.max),Gn.expandByPoint(an)):(Gn.expandByPoint(Vr.min),Gn.expandByPoint(Vr.max))}Gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)an.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(an));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)an.fromBufferAttribute(o,l),c&&(tr.fromBufferAttribute(e,l),an.add(tr)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let x=0;x<n.count;x++)o[x]=new F,c[x]=new F;let l=new F,h=new F,u=new F,d=new Ye,f=new Ye,g=new Ye,_=new F,m=new F;function p(x,w,R){l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,R),d.fromBufferAttribute(r,x),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,R),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[x].add(_),o[w].add(_),o[R].add(_),c[x].add(m),c[w].add(m),c[R].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let x=0,w=b.length;x<w;++x){let R=b[x],I=R.start,U=R.count;for(let V=I,X=I+U;V<X;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let S=new F,y=new F,T=new F,M=new F;function C(x){T.fromBufferAttribute(s,x),M.copy(T);let w=o[x];S.copy(w),S.sub(T.multiplyScalar(T.dot(w))).normalize(),y.crossVectors(M,w);let I=y.dot(c[x])<0?-1:1;a.setXYZW(x,S.x,S.y,S.z,I)}for(let x=0,w=b.length;x<w;++x){let R=b[x],I=R.start,U=R.count;for(let V=I,X=I+U;V<X;V+=3)C(e.getX(V+0)),C(e.getX(V+1)),C(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Qt(d,h,u)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Mo,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Mn=new F,gr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ei(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Fp=0,Dn=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=Ms,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mo,this.blendDst=go,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mo&&(n.blendSrc=this.blendSrc),this.blendDst!==go&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Bi=new F,ml=new F,Xa=new F,Zi=new F,gl=new F,Ja=new F,bl=new F,ns=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ml.copy(e).add(t).multiplyScalar(.5),Xa.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(ml);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xa),o=Zi.dot(this.direction),c=-Zi.dot(Xa),l=Zi.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ml).addScaledVector(Xa,d),f}intersectSphere(e,t){Bi.subVectors(e.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,s,r){gl.subVectors(t,e),Ja.subVectors(n,e),bl.crossVectors(gl,Ja);let a=this.direction.dot(bl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zi.subVectors(this.origin,e);let c=o*this.direction.dot(Ja.crossVectors(Zi,Ja));if(c<0)return null;let l=o*this.direction.dot(gl.cross(Zi));if(l<0||c+l>a)return null;let h=-o*Zi.dot(bl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Iu=new Ve,vs=new ns,Ya=new Fn,Fu=new F,ja=new F,Za=new F,$a=new F,xl=new F,eo=new F,Du=new F,to=new F,At=class extends kt{constructor(e=new Gt,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){eo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(xl.fromBufferAttribute(u,e),a?eo.addScaledVector(xl,h):eo.addScaledVector(xl.sub(t),h))}t.add(eo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(Ya.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Ya,Fu)===null||vs.origin.distanceToSquared(Fu)>(e.far-e.near)**2))&&(Iu.copy(r).invert(),vs.copy(e.ray).applyMatrix4(Iu),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,T=S;y<T;y+=3){let M=o.getX(y),C=o.getX(y+1),x=o.getX(y+2);s=no(this,p,e,n,l,h,u,M,C,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let b=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);s=no(this,a,e,n,l,h,u,b,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,T=S;y<T;y+=3){let M=y,C=y+1,x=y+2;s=no(this,p,e,n,l,h,u,M,C,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let b=m,S=m+1,y=m+2;s=no(this,a,e,n,l,h,u,b,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Dp(i,e,t,n,s,r,a,o){let c;if(e.side===wn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ii,o),c===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(to);return l<t.near||l>t.far?null:{distance:l,point:to.clone(),object:i}}function no(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,ja),i.getVertexPosition(c,Za),i.getVertexPosition(l,$a);let h=Dp(i,e,t,n,ja,Za,$a,Du);if(h){let u=new F;es.getBarycoord(Du,ja,Za,$a,u),s&&(h.uv=es.getInterpolatedAttribute(s,o,c,l,u,new Ye)),r&&(h.uv1=es.getInterpolatedAttribute(r,o,c,l,u,new Ye)),a&&(h.normal=es.getInterpolatedAttribute(a,o,c,l,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new F,materialIndex:0};es.getNormal(ja,Za,$a,d.normal),h.face=d,h.barycoord=u}return h}var Qr=new yt,Bu=new yt,Uu=new yt,Bp=new yt,Nu=new Ve,io=new F,vl=new Fn,Pu=new Ve,_l=new ns,ia=class extends At{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tl,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,io),this.boundingBox.expandByPoint(io)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,io),this.boundingSphere.expandByPoint(io)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vl.copy(this.boundingSphere),vl.applyMatrix4(s),e.ray.intersectsSphere(vl)!==!1&&(Pu.copy(s).invert(),_l.copy(e.ray).applyMatrix4(Pu),!(this.boundingBox!==null&&_l.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_l)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Md?this.bindMatrixInverse.copy(this.bindMatrix).invert():Be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Bu.fromBufferAttribute(s.attributes.skinIndex,e),Uu.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Qr.copy(t),t.set(0,0,0,0)):(Qr.set(...t,1),t.set(0,0,0)),Qr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Uu.getComponent(r);if(a!==0){let o=Bu.getComponent(r);Nu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Bp.copy(Qr).applyMatrix4(Nu),a)}}return t.isVector4&&(t.w=Qr.w),t.applyMatrix4(this.bindMatrixInverse)}},br=class extends kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},_n=class extends on{constructor(e=null,t=1,n=1,s,r,a,o,c,l=jt,h=jt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Lu=new Ve,Up=new Ve,sa=class i{constructor(e=[],t=[]){this.uuid=ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Up;Lu.multiplyMatrices(o,t[r]),Lu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _n(t,e,e,cn,Hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Be("Skeleton: No bone found with UUID:",r),a=new br),this.bones.push(a),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},bi=class extends Qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nr=new Ve,Ou=new Ve,so=[],ku=new fn,Np=new Ve,Wr=new At,qr=new Fn,xi=class extends At{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Np)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),ku.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(ku)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),qr.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),e.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),Ou.multiplyMatrices(n,nr),Wr.matrixWorld=Ou,Wr.raycast(e,so);for(let a=0,o=so.length;a<o;a++){let c=so[a];c.instanceId=r,c.object=this,t.push(c)}so.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _n(new Float32Array(s*this.count),s,this.count,ls,Hn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yl=new F,Pp=new F,Lp=new nt,qn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yl.subVectors(n,t).cross(Pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(yl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lp.getNormalMatrix(e),s=this.coplanarPoint(yl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new Fn,Op=new Ye(.5,.5),ro=new F,is=class{constructor(e=new qn,t=new qn,n=new qn,s=new qn,r=new qn,a=new qn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],b=r[12],S=r[13],y=r[14],T=r[15];if(s[0].setComponents(l-a,f-h,p-g,T-b).normalize(),s[1].setComponents(l+a,f+h,p+g,T+b).normalize(),s[2].setComponents(l+o,f+u,p+_,T+S).normalize(),s[3].setComponents(l-o,f-u,p-_,T-S).normalize(),n)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,f-d,p-m,T-y).normalize();else if(s[4].setComponents(l-c,f-d,p-m,T-y).normalize(),t===ti)s[5].setComponents(l+c,f+d,p+m,T+y).normalize();else if(t===cr)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);let t=Op.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ro.x=s.normal.x>0?e.max.x:e.min.x,ro.y=s.normal.y>0?e.max.y:e.min.y,ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xr=class extends Dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Co=new F,Ro=new F,Gu=new Ve,Kr=new ns,ao=new Fn,Sl=new F,zu=new F,Rs=class extends kt{constructor(e=new Gt,t=new xr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Co.fromBufferAttribute(t,s-1),Ro.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Co.distanceTo(Ro);e.setAttribute("lineDistance",new Ft(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;Gu.copy(s).invert(),Kr.copy(e.ray).applyMatrix4(Gu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){let p=h.getX(_),b=h.getX(_+1),S=oo(this,e,Kr,c,p,b,_);S&&t.push(S)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=oo(this,e,Kr,c,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){let p=oo(this,e,Kr,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=oo(this,e,Kr,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function oo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Co.fromBufferAttribute(o,s),Ro.fromBufferAttribute(o,r),t.distanceSqToSegment(Co,Ro,Sl,zu)>n)return;Sl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Sl);if(!(l<e.near||l>e.far))return{distance:l,point:zu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Hu=new F,Vu=new F,ra=class extends Rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Hu.fromBufferAttribute(t,s),Vu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hu.distanceTo(Vu);e.setAttribute("lineDistance",new Ft(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},aa=class extends Rs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},vr=class extends Dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qu=new Ve,Cl=new ns,co=new Fn,lo=new F,Is=class extends kt{constructor(e=new Gt,t=new vr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),co.radius+=r,e.ray.intersectsSphere(co)===!1)return;Qu.copy(s).invert(),Cl.copy(e.ray).applyMatrix4(Qu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,_=f;g<_;g++){let m=l.getX(g);lo.fromBufferAttribute(u,m),Wu(lo,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)lo.fromBufferAttribute(u,g),Wu(lo,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wu(i,e,t,n,s,r,a){let o=Cl.distanceSqToPoint(i);if(o<t){let c=new F;Cl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var oa=class extends on{constructor(e=[],t=os,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Pi=class extends on{constructor(e,t,n=di,s,r,a,o=jt,c=jt,l,h=gi,u=1){if(h!==gi&&h!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Io=class extends Pi{constructor(e,t=di,n=os,s,r,a=jt,o=jt,c,l=gi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ca=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_r=class i extends Gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2));function g(_,m,p,b,S,y,T,M,C,x,w){let R=y/C,I=T/x,U=y/2,V=T/2,X=M/2,P=C+1,G=x+1,D=0,ee=0,ae=new F;for(let fe=0;fe<G;fe++){let ve=fe*I-V;for(let _e=0;_e<P;_e++){let tt=_e*R-U;ae[_]=tt*b,ae[m]=ve*S,ae[p]=X,l.push(ae.x,ae.y,ae.z),ae[_]=0,ae[m]=0,ae[p]=M>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(_e/C),u.push(1-fe/x),D+=1}}for(let fe=0;fe<x;fe++)for(let ve=0;ve<C;ve++){let _e=d+ve+P*fe,tt=d+ve+P*(fe+1),st=d+(ve+1)+P*(fe+1),Pe=d+(ve+1)+P*fe;c.push(_e,tt,Pe),c.push(tt,st,Pe),ee+=6}o.addGroup(f,ee,w),f+=ee,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Fo=class i extends Gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(r.slice(),3)),this.setAttribute("uv",new Ft(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let S=new F,y=new F,T=new F;for(let M=0;M<t.length;M+=3)f(t[M+0],S),f(t[M+1],y),f(t[M+2],T),c(S,y,T,b)}function c(b,S,y,T){let M=T+1,C=[];for(let x=0;x<=M;x++){C[x]=[];let w=b.clone().lerp(y,x/M),R=S.clone().lerp(y,x/M),I=M-x;for(let U=0;U<=I;U++)U===0&&x===M?C[x][U]=w:C[x][U]=w.clone().lerp(R,U/I)}for(let x=0;x<M;x++)for(let w=0;w<2*(M-x)-1;w++){let R=Math.floor(w/2);w%2===0?(d(C[x][R+1]),d(C[x+1][R]),d(C[x][R])):(d(C[x][R+1]),d(C[x+1][R+1]),d(C[x+1][R]))}}function l(b){let S=new F;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(b),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let b=new F;for(let S=0;S<r.length;S+=3){b.x=r[S+0],b.y=r[S+1],b.z=r[S+2];let y=m(b)/2/Math.PI+.5,T=p(b)/Math.PI+.5;a.push(y,1-T)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){let S=a[b+0],y=a[b+2],T=a[b+4],M=Math.max(S,y,T),C=Math.min(S,y,T);M>.9&&C<.1&&(S<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),T<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,S){let y=b*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function g(){let b=new F,S=new F,y=new F,T=new F,M=new Ye,C=new Ye,x=new Ye;for(let w=0,R=0;w<r.length;w+=9,R+=6){b.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),M.set(a[R+0],a[R+1]),C.set(a[R+2],a[R+3]),x.set(a[R+4],a[R+5]),T.copy(b).add(S).add(y).divideScalar(3);let I=m(T);_(M,R+0,b,I),_(C,R+2,S,I),_(x,R+4,y,I)}}function _(b,S,y,T){T<0&&b.x===1&&(a[S]=b.x-1),y.x===0&&y.z===0&&(a[S]=T/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var la=class i extends Fo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var yr=class i extends Gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let b=p*d-a;for(let S=0;S<l;S++){let y=S*u-r;g.push(y,-b,0),_.push(0,0,1),m.push(S/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let S=b+l*p,y=b+l*(p+1),T=b+1+l*(p+1),M=b+1+l*p;f.push(S,y,M),f.push(y,T,M)}this.setIndex(f),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(qu(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(qu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Sn(i){let e={};for(let t=0;t<i.length;t++){let n=Os(i[t]);for(let s in n)e[s]=n[s]}return e}function qu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var ks={clone:Os,merge:Sn},Gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gp,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Do=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},An=class extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yn=class extends An{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Sr=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bo=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ho(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Hp(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ku(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Hd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uo=class extends vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ss,endingEnd:Ss}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Es:r=e,o=2*t-n;break;case Yr:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Es:a=e,c=2*n-t;break;case Yr:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,b=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-f)*m+(1.5+f)*_+.5*g,y=f*m-f*_;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+b*a[l+T]+S*a[c+T]+y*a[u+T];return r}},ha=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},No=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Po=class extends vi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.settings||this.DefaultSettings_,u=h.inTangents,d=h.outTangents;if(!u||!d){let _=(n-t)/(s-t),m=1-_;for(let p=0;p!==o;++p)r[p]=a[l+p]*m+a[c+p]*_;return r}let f=o*2,g=e-1;for(let _=0;_!==o;++_){let m=a[l+_],p=a[c+_],b=g*f+_*2,S=d[b],y=d[b+1],T=e*f+_*2,M=u[T],C=u[T+1],x=(n-t)/(s-t),w,R,I,U,V;for(let X=0;X<8;X++){w=x*x,R=w*x,I=1-x,U=I*I,V=U*I;let G=V*t+3*U*x*S+3*I*w*M+R*s-n;if(Math.abs(G)<1e-10)break;let D=3*U*(S-t)+6*I*x*(M-S)+3*w*(s-M);if(Math.abs(D)<1e-10)break;x=x-G/D,x=Math.max(0,Math.min(1,x))}r[_]=V*m+3*U*x*y+3*I*w*C+R*p}return r}},Bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ho(t,this.TimeBufferType),this.values=ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ho(e.times,Array),values:ho(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Po(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case As:t=this.InterpolantFactoryMethodDiscrete;break;case ws:t=this.InterpolantFactoryMethodLinear;break;case po:t=this.InterpolantFactoryMethodSmooth;break;case Al:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return ws;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return Al}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Je("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&tp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===po,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=ws;var Li=class extends Bn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=As;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};ua.prototype.ValueTypeName="color";var _i=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};_i.prototype.ValueTypeName="number";var Lo=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Mt.slerpFlat(r,0,a,l-o,a,l,c);return r}},ci=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Lo(this.times,this.values,this.getValueSize(),e)}};ci.prototype.ValueTypeName="quaternion";ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Bn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=As;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};li.prototype.ValueTypeName="vector";var ss=class{constructor(e="",t=-1,n=[],s=Cc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Qp(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Hp(c);c=Ku(c,1,h),l=Ku(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new _i(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(Be("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Je("AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,_){if(f.length!==0){let m=[],p=[];Hd(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let m=[],p=[];for(let b=0;b!==d[g].morphTargets.length;++b){let S=d[g];m.push(S.time),p.push(S.morphTarget===_?1:0)}s.push(new _i(".morphTargetInfluence["+_+"]",m,p))}c=f.length*a}else{let f=".bones["+t[u].name+"]";n(li,f+".position",d,"pos",s),n(ci,f+".quaternion",d,"rot",s),n(li,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Vp(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _i;case"vector":case"vector2":case"vector3":case"vector4":return li;case"color":return ua;case"quaternion":return ci;case"bool":case"boolean":return Li;case"string":return Oi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Qp(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Vp(i.type);if(i.times===void 0){let t=[],n=[];Hd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var mi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Xu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Xu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Xu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Oo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vd=new Oo,yi=class{constructor(e){this.manager=e!==void 0?e:Vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ui={},Rl=class extends Error{constructor(e,t){super(e),this.response=t}},Er=class extends yi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=mi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ui[e]!==void 0){Ui[e].push({onLoad:t,onProgress:n,onError:s});return}Ui[e]=[],Ui[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ui[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){b();function b(){u.read().then(({done:S,value:y})=>{if(S)p.close();else{_+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let M=0,C=h.length;M<C;M++){let x=h[M];x.onProgress&&x.onProgress(T)}p.enqueue(y),b()}},S=>{p.error(S)})}}});return new Response(m)}else throw new Rl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{mi.add(`file:${e}`,l);let h=Ui[e];delete Ui[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Ui[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ui[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ir=new WeakMap,ko=class extends yi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=mi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ir.get(a);u===void 0&&(u=[],ir.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=lr("img");function c(){h(),t&&t(this);let u=ir.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ir.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),mi.remove(`image:${e}`);let d=ir.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}ir.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),mi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var da=class extends yi{constructor(e){super(e)}load(e,t,n,s){let r=new on,a=new ko(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},rs=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fs=class extends rs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},El=new Ve,Ju=new F,Yu=new F,fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ju),Yu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yu),t.updateMatrixWorld(),El.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(El,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===cr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(El)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uo=new F,fo=new Mt,pi=new F,pa=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uo,fo,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,pi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(uo,fo,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$i=new F,ju=new Ye,Zu=new Ye,tn=class extends pa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,ju,Zu),t.subVectors(Zu,ju)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Il=class extends fa{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Cs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ma=class extends rs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Il}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Fl=class extends fa{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},ga=class extends rs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},as=class extends pa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dl=class extends fa{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hi=class extends rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new Dl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ds=class extends rs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ml=new WeakMap,ba=class extends yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=mi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Ml.has(a)===!0?(s&&s(Ml.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){mi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e)}).catch(function(l){s&&s(l),Ml.set(c,l),mi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});mi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var sr=-90,rr=1,Go=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(sr,rr,e,t);s.layers=this.layers,this.add(s);let r=new tn(sr,rr,e,t);r.layers=this.layers,this.add(r);let a=new tn(sr,rr,e,t);a.layers=this.layers,this.add(a);let o=new tn(sr,rr,e,t);o.layers=this.layers,this.add(o);let c=new tn(sr,rr,e,t);c.layers=this.layers,this.add(c);let l=new tn(sr,rr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},zo=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ho=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Mt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Mt.multiplyQuaternionsFlat(e,a,e,t,e,n),Mt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},rh="\\[\\]\\.:\\/",Wp=new RegExp("["+rh+"]","g"),ah="[^"+rh+"]",qp="[^"+rh.replace("\\.","")+"]",Kp=/((?:WC+[\/:])*)/.source.replace("WC",ah),Xp=/(WCOD+)?/.source.replace("WCOD",qp),Jp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),Yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),jp=new RegExp("^"+Kp+Xp+Jp+Yp+"$"),Zp=["material","materials","bones","map"],Bl=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wp,"")}static parseTrackName(e){let t=jp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Bl;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vo=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Ss,endingEnd:Ss};for(let l=0;l!==a;++l){let h=r[l].createInterpolant(null);o[l]=h,h.settings&&Object.assign(c,h.settings),h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ad,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Cd:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case Cc:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===wd;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Td){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Es,s.endingEnd=Es):(e?s.endingStart=this.zeroSlopeAtStart?Es:Ss:s.endingStart=Yr,t?s.endingEnd=this.zeroSlopeAtEnd?Es:Ss:s.endingEnd=Yr)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},$p=new Float32Array(1),Mr=class extends ri{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let d=s[u],f=d.name,g=h[f];if(g!==void 0)++g.referenceCount,a[u]=g;else{if(g=a[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}let _=t&&t._propertyBindings[u].binding.parsedPath;g=new Ho(Rt.create(n,f,_),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),a[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ha(new Float32Array(2),new Float32Array(2),1,$p),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?ss.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Cc),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new Vo(this,a,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?ss.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var $u=new Ve,Bs=class{constructor(e,t,n=0,s=1/0){this.ray=new ns(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $u.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($u),this}intersectObject(e,t=!0,n=[]){return Ul(e,this,n,t),n.sort(ed),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ul(e[s],this,n,t);return n.sort(ed),n}};function ed(i,e){return i.distance-e.distance}function Ul(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ul(r[a],e,t,!0)}}var Us=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Be("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},xa=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=dt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Nl=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function oh(i,e,t,n){let s=em(n);switch(t){case Zl:return i*e;case ls:return i*e/s.components*s.byteLength;case Jo:return i*e/s.components*s.byteLength;case hs:return i*e*2/s.components*s.byteLength;case Yo:return i*e*2/s.components*s.byteLength;case $l:return i*e*3/s.components*s.byteLength;case cn:return i*e*4/s.components*s.byteLength;case jo:return i*e*4/s.components*s.byteLength;case ya:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:case tc:return Math.max(i,16)*Math.max(e,8)/4;case Zo:case ec:return Math.max(i,8)*Math.max(e,8)/2;case nc:case ic:case rc:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sc:case Ta:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sc:case Ec:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Aa:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function em(i){switch(i){case Un:case Xl:return{byteLength:1,components:1};case Cr:case Jl:case Xn:return{byteLength:2,components:1};case Ko:case Xo:return{byteLength:2,components:4};case di:case qo:case Hn:return{byteLength:4,components:1};case Yl:case jl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function ff(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function im(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rm=`#ifdef USE_ALPHAHASH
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
#endif`,am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hm=`#ifdef USE_AOMAP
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
#endif`,um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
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
#endif`,fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bm=`#ifdef USE_IRIDESCENCE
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
#endif`,xm=`#ifdef USE_BUMPMAP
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wm=`#define PI 3.141592653589793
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
} // validated`,Cm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Um="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wm=`#ifdef USE_GRADIENTMAP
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
}`,qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ym=`#ifdef USE_ENVMAP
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
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tg=`PhysicalMaterial material;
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
#endif`,ng=`uniform sampler2D dfgLUT;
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
}`,ig=`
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ag=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pg=`#if defined( USE_POINTS_UV )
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
#endif`,mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`#ifdef USE_MORPHTARGETS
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
#endif`,yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wg=`#ifdef USE_NORMALMAP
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
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vg=`float getShadowMask() {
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
}`,Qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,Xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r0=`uniform sampler2D t2D;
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`#include <common>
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
}`,u0=`#if DEPTH_PACKING == 3200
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
}`,d0=`#define DISTANCE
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
}`,f0=`#define DISTANCE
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`uniform float scale;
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
}`,b0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,v0=`uniform vec3 diffuse;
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
}`,_0=`#define LAMBERT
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
}`,y0=`#define LAMBERT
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
}`,S0=`#define MATCAP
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
}`,E0=`#define MATCAP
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
}`,M0=`#define NORMAL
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
}`,T0=`#define NORMAL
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
}`,A0=`#define PHONG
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
}`,w0=`#define PHONG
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
}`,C0=`#define STANDARD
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
}`,R0=`#define STANDARD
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
}`,I0=`#define TOON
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
}`,F0=`#define TOON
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
}`,D0=`uniform float size;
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
}`,B0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,N0=`uniform vec3 color;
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
}`,P0=`uniform float rotation;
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
}`,L0=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:sm,alphahash_pars_fragment:rm,alphamap_fragment:am,alphamap_pars_fragment:om,alphatest_fragment:cm,alphatest_pars_fragment:lm,aomap_fragment:hm,aomap_pars_fragment:um,batching_pars_vertex:dm,batching_vertex:fm,begin_vertex:pm,beginnormal_vertex:mm,bsdfs:gm,iridescence_fragment:bm,bumpmap_pars_fragment:xm,clipping_planes_fragment:vm,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:ym,clipping_planes_vertex:Sm,color_fragment:Em,color_pars_fragment:Mm,color_pars_vertex:Tm,color_vertex:Am,common:wm,cube_uv_reflection_fragment:Cm,defaultnormal_vertex:Rm,displacementmap_pars_vertex:Im,displacementmap_vertex:Fm,emissivemap_fragment:Dm,emissivemap_pars_fragment:Bm,colorspace_fragment:Um,colorspace_pars_fragment:Nm,envmap_fragment:Pm,envmap_common_pars_fragment:Lm,envmap_pars_fragment:Om,envmap_pars_vertex:km,envmap_physical_pars_fragment:Ym,envmap_vertex:Gm,fog_vertex:zm,fog_pars_vertex:Hm,fog_fragment:Vm,fog_pars_fragment:Qm,gradientmap_pars_fragment:Wm,lightmap_pars_fragment:qm,lights_lambert_fragment:Km,lights_lambert_pars_fragment:Xm,lights_pars_begin:Jm,lights_toon_fragment:jm,lights_toon_pars_fragment:Zm,lights_phong_fragment:$m,lights_phong_pars_fragment:eg,lights_physical_fragment:tg,lights_physical_pars_fragment:ng,lights_fragment_begin:ig,lights_fragment_maps:sg,lights_fragment_end:rg,lightprobes_pars_fragment:ag,logdepthbuf_fragment:og,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:lg,logdepthbuf_vertex:hg,map_fragment:ug,map_pars_fragment:dg,map_particle_fragment:fg,map_particle_pars_fragment:pg,metalnessmap_fragment:mg,metalnessmap_pars_fragment:gg,morphinstance_vertex:bg,morphcolor_vertex:xg,morphnormal_vertex:vg,morphtarget_pars_vertex:_g,morphtarget_vertex:yg,normal_fragment_begin:Sg,normal_fragment_maps:Eg,normal_pars_fragment:Mg,normal_pars_vertex:Tg,normal_vertex:Ag,normalmap_pars_fragment:wg,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Rg,clearcoat_pars_fragment:Ig,iridescence_pars_fragment:Fg,opaque_fragment:Dg,packing:Bg,premultiplied_alpha_fragment:Ug,project_vertex:Ng,dithering_fragment:Pg,dithering_pars_fragment:Lg,roughnessmap_fragment:Og,roughnessmap_pars_fragment:kg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:zg,shadowmap_vertex:Hg,shadowmask_pars_fragment:Vg,skinbase_vertex:Qg,skinning_pars_vertex:Wg,skinning_vertex:qg,skinnormal_vertex:Kg,specularmap_fragment:Xg,specularmap_pars_fragment:Jg,tonemapping_fragment:Yg,tonemapping_pars_fragment:jg,transmission_fragment:Zg,transmission_pars_fragment:$g,uv_pars_fragment:e0,uv_pars_vertex:t0,uv_vertex:n0,worldpos_vertex:i0,background_vert:s0,background_frag:r0,backgroundCube_vert:a0,backgroundCube_frag:o0,cube_vert:c0,cube_frag:l0,depth_vert:h0,depth_frag:u0,distance_vert:d0,distance_frag:f0,equirect_vert:p0,equirect_frag:m0,linedashed_vert:g0,linedashed_frag:b0,meshbasic_vert:x0,meshbasic_frag:v0,meshlambert_vert:_0,meshlambert_frag:y0,meshmatcap_vert:S0,meshmatcap_frag:E0,meshnormal_vert:M0,meshnormal_frag:T0,meshphong_vert:A0,meshphong_frag:w0,meshphysical_vert:C0,meshphysical_frag:R0,meshtoon_vert:I0,meshtoon_frag:F0,points_vert:D0,points_frag:B0,shadow_vert:U0,shadow_frag:N0,sprite_vert:P0,sprite_frag:L0},Me={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Mi={basic:{uniforms:Sn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Sn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Sn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Sn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Sn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Sn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Sn([Me.points,Me.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Sn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Sn([Me.common,Me.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Sn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Sn([Me.sprite,Me.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Sn([Me.common,Me.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Sn([Me.lights,Me.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Mi.physical={uniforms:Sn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Bc={r:0,b:0,g:0},O0=new Ve,pf=new nt;pf.set(-1,0,0,0,1,0,0,0,1);function k0(i,e,t,n,s,r){let a=new Ue(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let y=b.backgroundBlurriness>0;S=e.get(S,y)}return S}function g(b){let S=!1,y=f(b);y===null?m(a,o):y&&y.isColor&&(m(y,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,S){let y=f(S);y&&(y.isCubeTexture||y.mapping===_a)?(l===void 0&&(l=new At(new _r(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Os(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,M,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(O0.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pf),l.material.toneMapped=ut.getTransfer(y.colorSpace)!==It,(h!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new At(new yr(2,2),new pn({name:"BackgroundMaterial",uniforms:Os(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ut.getTransfer(y.colorSpace)!==It,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,S){b.getRGB(Bc,sh(i)),t.buffers.color.setClear(Bc.r,Bc.g,Bc.b,S,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:g,addToRenderList:_,dispose:p}}function G0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,U,V,X,P){let G=!1,D=u(I,X,V,U);r!==D&&(r=D,l(r.object)),G=f(I,X,V,P),G&&g(I,X,V,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,y(I,U,V,X),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,U,V,X){let P=X.wireframe===!0,G=n[U.id];G===void 0&&(G={},n[U.id]=G);let D=I.isInstancedMesh===!0?I.id:0,ee=G[D];ee===void 0&&(ee={},G[D]=ee);let ae=ee[V.id];ae===void 0&&(ae={},ee[V.id]=ae);let fe=ae[P];return fe===void 0&&(fe=d(c()),ae[P]=fe),fe}function d(I){let U=[],V=[],X=[];for(let P=0;P<t;P++)U[P]=0,V[P]=0,X[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:V,attributeDivisors:X,object:I,attributes:{},index:null}}function f(I,U,V,X){let P=r.attributes,G=U.attributes,D=0,ee=V.getAttributes();for(let ae in ee)if(ee[ae].location>=0){let ve=P[ae],_e=G[ae];if(_e===void 0&&(ae==="instanceMatrix"&&I.instanceMatrix&&(_e=I.instanceMatrix),ae==="instanceColor"&&I.instanceColor&&(_e=I.instanceColor)),ve===void 0||ve.attribute!==_e||_e&&ve.data!==_e.data)return!0;D++}return r.attributesNum!==D||r.index!==X}function g(I,U,V,X){let P={},G=U.attributes,D=0,ee=V.getAttributes();for(let ae in ee)if(ee[ae].location>=0){let ve=G[ae];ve===void 0&&(ae==="instanceMatrix"&&I.instanceMatrix&&(ve=I.instanceMatrix),ae==="instanceColor"&&I.instanceColor&&(ve=I.instanceColor));let _e={};_e.attribute=ve,ve&&ve.data&&(_e.data=ve.data),P[ae]=_e,D++}r.attributes=P,r.attributesNum=D,r.index=X}function _(){let I=r.newAttributes;for(let U=0,V=I.length;U<V;U++)I[U]=0}function m(I){p(I,0)}function p(I,U){let V=r.newAttributes,X=r.enabledAttributes,P=r.attributeDivisors;V[I]=1,X[I]===0&&(i.enableVertexAttribArray(I),X[I]=1),P[I]!==U&&(i.vertexAttribDivisor(I,U),P[I]=U)}function b(){let I=r.newAttributes,U=r.enabledAttributes;for(let V=0,X=U.length;V<X;V++)U[V]!==I[V]&&(i.disableVertexAttribArray(V),U[V]=0)}function S(I,U,V,X,P,G,D){D===!0?i.vertexAttribIPointer(I,U,V,P,G):i.vertexAttribPointer(I,U,V,X,P,G)}function y(I,U,V,X){_();let P=X.attributes,G=V.getAttributes(),D=U.defaultAttributeValues;for(let ee in G){let ae=G[ee];if(ae.location>=0){let fe=P[ee];if(fe===void 0&&(ee==="instanceMatrix"&&I.instanceMatrix&&(fe=I.instanceMatrix),ee==="instanceColor"&&I.instanceColor&&(fe=I.instanceColor)),fe!==void 0){let ve=fe.normalized,_e=fe.itemSize,tt=e.get(fe);if(tt===void 0)continue;let st=tt.buffer,Pe=tt.type,se=tt.bytesPerElement,ge=Pe===i.INT||Pe===i.UNSIGNED_INT||fe.gpuType===qo;if(fe.isInterleavedBufferAttribute){let ue=fe.data,De=ue.stride,ze=fe.offset;if(ue.isInstancedInterleavedBuffer){for(let Le=0;Le<ae.locationSize;Le++)p(ae.location+Le,ue.meshPerAttribute);I.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Le=0;Le<ae.locationSize;Le++)m(ae.location+Le);i.bindBuffer(i.ARRAY_BUFFER,st);for(let Le=0;Le<ae.locationSize;Le++)S(ae.location+Le,_e/ae.locationSize,Pe,ve,De*se,(ze+_e/ae.locationSize*Le)*se,ge)}else{if(fe.isInstancedBufferAttribute){for(let ue=0;ue<ae.locationSize;ue++)p(ae.location+ue,fe.meshPerAttribute);I.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ue=0;ue<ae.locationSize;ue++)m(ae.location+ue);i.bindBuffer(i.ARRAY_BUFFER,st);for(let ue=0;ue<ae.locationSize;ue++)S(ae.location+ue,_e/ae.locationSize,Pe,ve,_e*se,_e/ae.locationSize*ue*se,ge)}}else if(D!==void 0){let ve=D[ee];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(ae.location,ve);break;case 3:i.vertexAttrib3fv(ae.location,ve);break;case 4:i.vertexAttrib4fv(ae.location,ve);break;default:i.vertexAttrib1fv(ae.location,ve)}}}}b()}function T(){w();for(let I in n){let U=n[I];for(let V in U){let X=U[V];for(let P in X){let G=X[P];for(let D in G)h(G[D].object),delete G[D];delete X[P]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let V in U){let X=U[V];for(let P in X){let G=X[P];for(let D in G)h(G[D].object),delete G[D];delete X[P]}}delete n[I.id]}function C(I){for(let U in n){let V=n[U];for(let X in V){let P=V[X];if(P[I.id]===void 0)continue;let G=P[I.id];for(let D in G)h(G[D].object),delete G[D];delete P[I.id]}}}function x(I){for(let U in n){let V=n[U],X=I.isInstancedMesh===!0?I.id:0,P=V[X];if(P!==void 0){for(let G in P){let D=P[G];for(let ee in D)h(D[ee].object),delete D[ee];delete P[G]}delete V[X],Object.keys(V).length===0&&delete n[U]}}}function w(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:x,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function z0(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function H0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==cn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let x=C===Xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Un&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Hn&&!x)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Be("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:y,maxSamples:T,samples:M}}function V0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new qn,o=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,S=b*4,y=p.clippingState||null;c.value=y,y=h(g,d,S,f);for(let T=0;T!==S;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,y=f;S!==_;++S,y+=4)a.copy(u[S]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var us=4,Qd=[.125,.215,.35,.446,.526,.582],Gs=20,Q0=256,Ca=new as,Wd=new Ue,ch=null,lh=0,hh=0,uh=!1,W0=new F,Nc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=W0}=r;ch=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ch,lh,hh),this._renderer.xr.enabled=uh,e.scissorTest=!1,Fr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===os||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ch=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_t,minFilter:_t,generateMipmaps:!1,type:Xn,format:cn,colorSpace:Tn,depthBuffer:!1},s=qd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=q0(r)),this._blurMaterial=X0(r,e,t),this._ggxMaterial=K0(r,e,t)}return s}_compileMaterial(e){let t=new At(new Gt,e);this._renderer.compile(t,Ca)}_sceneToCubeUV(e,t,n,s,r){let c=new tn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Wd),u.toneMapping=ui,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new At(new _r,new oi({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,p=!1,b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,p=!0):(m.color.copy(Wd),p=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):y===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let T=this._cubeSize;Fr(s,y*T,S>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(_,c),u.render(e,c)}u.toneMapping=f,u.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===os||e.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Fr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Ca)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),d=0+l*1.25,f=u*d,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-us?n-g+us:0),p=4*(this._cubeSize-_);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,Fr(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(o,Ca),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,Fr(e,m,p,3*_,2*_),s.setRenderTarget(e),s.render(o,Ca)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Je("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=l;let d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Gs-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Gs;m>Gs&&Be(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gs}`);let p=[],b=0;for(let C=0;C<Gs;++C){let x=C/_,w=Math.exp(-x*x/2);p.push(w),C===0?b+=w:C<m&&(b+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let y=this._sizeLods[s],T=3*y*(s>S-us?s-S+us:0),M=4*(this._cubeSize-y);Fr(t,T,M,3*y,2*y),c.setRenderTarget(t),c.render(u,Ca)}};function q0(i){let e=[],t=[],n=[],s=i,r=i-us+1+Qd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-us?c=Qd[a-i+us-1]:a===0&&(c=0),t.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*f),S=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let M=0;M<f;M++){let C=M%3*2/3-1,x=M>2?0:-1,w=[C,x,0,C+2/3,x,0,C+2/3,x+1,0,C,x,0,C+2/3,x+1,0,C,x+1,0];b.set(w,_*g*M),S.set(d,m*g*M);let R=[M,M,M,M,M,M];y.set(R,p*g*M)}let T=new Gt;T.setAttribute("position",new Qt(b,_)),T.setAttribute("uv",new Qt(S,m)),T.setAttribute("faceIndex",new Qt(y,p)),n.push(new At(T,null)),s>us&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function qd(i,e,t){let n=new dn(i,e,t);return n.texture.mapping=_a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function K0(i,e,t){return new pn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Q0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function X0(i,e,t){let n=new Float32Array(Gs),s=new F(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Kd(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Xd(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Oc(){return`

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
	`}var Pc=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _r(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:Si});r.uniforms.tEquirect.value=t;let a=new At(s,r),o=t.minFilter;return t.minFilter===zn&&(t.minFilter=_t),new Go(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function J0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ar||f===Qo)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new Pc(g.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",l),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let f=d.mapping,g=f===Ar||f===Qo,_=f===os||f===Ps;if(g||_){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Nc(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return g&&b&&b.height>0||_&&b&&c(b)?(n===null&&(n=new Nc(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Ar?d.mapping=os:f===Qo&&(d.mapping=Ps),d}function c(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Y0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&To("WebGLRenderer: "+n+" extension not supported."),s}}}function j0(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(g===void 0)return;if(f!==null){let b=f.array;_=f.version;for(let S=0,y=b.length;S<y;S+=3){let T=b[S+0],M=b[S+1],C=b[S+2];d.push(T,M,M,C,C,T)}}else{let b=g.array;_=g.version;for(let S=0,y=b.length/3-1;S<y;S+=3){let T=S+0,M=S+1,C=S+2;d.push(T,M,M,C,C,T)}}let m=new(g.count>=65535?na:ta)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Z0(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function $0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function eb(i,e,t){let n=new WeakMap,s=new yt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let w=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let y=o.attributes.position.count*S,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*T*4*u),C=new $r(M,y,T,u);C.type=Hn,C.needsUpdate=!0;let x=S*4;for(let R=0;R<u;R++){let I=m[R],U=p[R],V=b[R],X=y*T*4*R;for(let P=0;P<I.count;P++){let G=P*x;f===!0&&(s.fromBufferAttribute(I,P),M[X+G+0]=s.x,M[X+G+1]=s.y,M[X+G+2]=s.z,M[X+G+3]=0),g===!0&&(s.fromBufferAttribute(U,P),M[X+G+4]=s.x,M[X+G+5]=s.y,M[X+G+6]=s.z,M[X+G+7]=0),_===!0&&(s.fromBufferAttribute(V,P),M[X+G+8]=s.x,M[X+G+9]=s.y,M[X+G+10]=s.z,M[X+G+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new Ye(y,T)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function tb(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var nb={[zl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Vl]:"CINEON_TONE_MAPPING",[va]:"ACES_FILMIC_TONE_MAPPING",[Wl]:"AGX_TONE_MAPPING",[ql]:"NEUTRAL_TONE_MAPPING",[Ql]:"CUSTOM_TONE_MAPPING"};function ib(i,e,t,n,s){let r=new dn(e,t,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new Pi(e,t):void 0}),a=new dn(e,t,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),o=new Gt;o.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let c=new Do({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new At(o,c),h=new as(-1,1,1,-1,0,1),u=null,d=null,f=!1,g,_=null,m=[],p=!1;this.setSize=function(b,S){r.setSize(b,S),a.setSize(b,S);for(let y=0;y<m.length;y++){let T=m[y];T.setSize&&T.setSize(b,S)}},this.setEffects=function(b){m=b,p=m.length>0&&m[0].isRenderPass===!0;let S=r.width,y=r.height;for(let T=0;T<m.length;T++){let M=m[T];M.setSize&&M.setSize(S,y)}},this.begin=function(b,S){if(f||b.toneMapping===ui&&m.length===0)return!1;if(_=S,S!==null){let y=S.width,T=S.height;(r.width!==y||r.height!==T)&&this.setSize(y,T)}return p===!1&&b.setRenderTarget(r),g=b.toneMapping,b.toneMapping=ui,!0},this.hasRenderPass=function(){return p},this.end=function(b,S){b.toneMapping=g,f=!0;let y=r,T=a;for(let M=0;M<m.length;M++){let C=m[M];if(C.enabled!==!1&&(C.render(b,T,y,S),C.needsSwap!==!1)){let x=y;y=T,T=x}}if(u!==b.outputColorSpace||d!==b.toneMapping){u=b.outputColorSpace,d=b.toneMapping,c.defines={},ut.getTransfer(u)===It&&(c.defines.SRGB_TRANSFER="");let M=nb[d];M&&(c.defines[M]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=y.texture,b.setRenderTarget(_),b.render(l,h),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),c.dispose()}}var mf=new on,ph=new Pi(1,1),gf=new $r,bf=new dr,xf=new oa,Jd=[],Yd=[],jd=new Float32Array(16),Zd=new Float32Array(9),$d=new Float32Array(4);function Br(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Jd[s];if(r===void 0&&(r=new Float32Array(s),Jd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kc(i,e){let t=Yd[e];t===void 0&&(t=new Int32Array(e),Yd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function sb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function rb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function cb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;$d.set(n),i.uniformMatrix2fv(this.addr,!1,$d),sn(t,n)}}function lb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Zd.set(n),i.uniformMatrix3fv(this.addr,!1,Zd),sn(t,n)}}function hb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;jd.set(n),i.uniformMatrix4fv(this.addr,!1,jd),sn(t,n)}}function ub(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function pb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function mb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function gb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function xb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function vb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ph.compareFunction=t.isReversedDepthBuffer()?Fc:Ic,r=ph):r=mf,t.setTexture2D(e||r,s)}function _b(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bf,s)}function yb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||xf,s)}function Sb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gf,s)}function Eb(i){switch(i){case 5126:return sb;case 35664:return rb;case 35665:return ab;case 35666:return ob;case 35674:return cb;case 35675:return lb;case 35676:return hb;case 5124:case 35670:return ub;case 35667:case 35671:return db;case 35668:case 35672:return fb;case 35669:case 35673:return pb;case 5125:return mb;case 36294:return gb;case 36295:return bb;case 36296:return xb;case 35678:case 36198:case 36298:case 36306:case 35682:return vb;case 35679:case 36299:case 36307:return _b;case 35680:case 36300:case 36308:case 36293:return yb;case 36289:case 36303:case 36311:case 36292:return Sb}}function Mb(i,e){i.uniform1fv(this.addr,e)}function Tb(i,e){let t=Br(e,this.size,2);i.uniform2fv(this.addr,t)}function Ab(i,e){let t=Br(e,this.size,3);i.uniform3fv(this.addr,t)}function wb(i,e){let t=Br(e,this.size,4);i.uniform4fv(this.addr,t)}function Cb(i,e){let t=Br(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Rb(i,e){let t=Br(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ib(i,e){let t=Br(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fb(i,e){i.uniform1iv(this.addr,e)}function Db(i,e){i.uniform2iv(this.addr,e)}function Bb(i,e){i.uniform3iv(this.addr,e)}function Ub(i,e){i.uniform4iv(this.addr,e)}function Nb(i,e){i.uniform1uiv(this.addr,e)}function Pb(i,e){i.uniform2uiv(this.addr,e)}function Lb(i,e){i.uniform3uiv(this.addr,e)}function Ob(i,e){i.uniform4uiv(this.addr,e)}function kb(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ph:a=mf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Gb(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||bf,r[a])}function zb(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||xf,r[a])}function Hb(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||gf,r[a])}function Vb(i){switch(i){case 5126:return Mb;case 35664:return Tb;case 35665:return Ab;case 35666:return wb;case 35674:return Cb;case 35675:return Rb;case 35676:return Ib;case 5124:case 35670:return Fb;case 35667:case 35671:return Db;case 35668:case 35672:return Bb;case 35669:case 35673:return Ub;case 5125:return Nb;case 36294:return Pb;case 36295:return Lb;case 36296:return Ob;case 35678:case 36198:case 36298:case 36306:case 35682:return kb;case 35679:case 36299:case 36307:return Gb;case 35680:case 36300:case 36308:case 36293:return zb;case 36289:case 36303:case 36311:case 36292:return Hb}}var mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Eb(t.type)}},gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vb(t.type)}},bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},dh=/(\w+)(\])?(\[|\.)?/g;function ef(i,e){i.seq.push(e),i.map[e.id]=e}function Qb(i,e,t){let n=i.name,s=n.length;for(dh.lastIndex=0;;){let r=dh.exec(n),a=dh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ef(t,l===void 0?new mh(o,i,e):new gh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new bh(o),ef(t,u)),t=u}}}var Dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Qb(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function tf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Wb=37297,qb=0;function Kb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var nf=new nt;function Xb(i){ut._getMatrix(nf,ut.workingColorSpace,i);let e=`mat3( ${nf.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case jr:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Kb(i.getShaderSource(e),o)}else return r}function Jb(i,e){let t=Xb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Yb={[zl]:"Linear",[Hl]:"Reinhard",[Vl]:"Cineon",[va]:"ACESFilmic",[Wl]:"AgX",[ql]:"Neutral",[Ql]:"Custom"};function jb(i,e){let t=Yb[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uc=new F;function Zb(){ut.getLuminanceCoefficients(Uc);let i=Uc.x.toFixed(4),e=Uc.y.toFixed(4),t=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $b(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function ex(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ia(i){return i!==""}function rf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function af(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(i){return i.replace(nx,sx)}var ix=new Map;function sx(i,e){let t=Ke[e];if(t===void 0){let n=ix.get(e);if(n!==void 0)t=Ke[n],Be('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xh(t)}var rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function of(i){return i.replace(rx,ax)}function ax(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var ox={[Ns]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function cx(i){return ox[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lx={[os]:"ENVMAP_TYPE_CUBE",[Ps]:"ENVMAP_TYPE_CUBE",[_a]:"ENVMAP_TYPE_CUBE_UV"};function hx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":lx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var ux={[Ps]:"ENVMAP_MODE_REFRACTION"};function dx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ux[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fx={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[Sd]:"ENVMAP_BLENDING_MIX",[Ed]:"ENVMAP_BLENDING_ADD"};function px(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fx[i.combine]||"ENVMAP_BLENDING_NONE"}function mx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=cx(t),l=hx(t),h=dx(t),u=px(t),d=mx(t),f=$b(t),g=ex(r),_=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ia).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ia).join(`
`),p.length>0&&(p+=`
`)):(m=[cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),p=[cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?Ke.tonemapping_pars_fragment:"",t.toneMapping!==ui?jb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Jb("linearToOutputTexel",t.outputColorSpace),Zb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ia).join(`
`)),a=xh(a),a=rf(a,t),a=af(a,t),o=xh(o),o=rf(o,t),o=af(o,t),a=of(a),o=of(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=b+m+a,y=b+p+o,T=tf(s,s.VERTEX_SHADER,S),M=tf(s,s.FRAGMENT_SHADER,y);s.attachShader(_,T),s.attachShader(_,M),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(I){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(T)||"",X=s.getShaderInfoLog(M)||"",P=U.trim(),G=V.trim(),D=X.trim(),ee=!0,ae=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ee=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,M);else{let fe=sf(s,T,"vertex"),ve=sf(s,M,"fragment");Je("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+fe+`
`+ve)}else P!==""?Be("WebGLProgram: Program Info Log:",P):(G===""||D==="")&&(ae=!1);ae&&(I.diagnostics={runnable:ee,programLog:P,vertexShader:{log:G,prefix:m},fragmentShader:{log:D,prefix:p}})}s.deleteShader(T),s.deleteShader(M),x=new Dr(s,_),w=tx(s,_)}let x;this.getUniforms=function(){return x===void 0&&C(this),x};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(_,Wb)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=M,this}var bx=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _h(e),t.set(e,n)),n}},_h=class{constructor(e){this.id=bx++,this.code=e,this.usedTimes=0}};function xx(i){return i===hs||i===Ta||i===Aa}function vx(i,e,t,n,s,r){let a=new fr,o=new vh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return c.add(x),x===0?"uv":`uv${x}`}function _(x,w,R,I,U,V){let X=I.fog,P=U.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,ee=e.get(x.envMap||G,D),ae=ee&&ee.mapping===_a?ee.image.height:null,fe=f[x.type];x.precision!==null&&(d=n.getMaxPrecision(x.precision),d!==x.precision&&Be("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let ve=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,_e=ve!==void 0?ve.length:0,tt=0;P.morphAttributes.position!==void 0&&(tt=1),P.morphAttributes.normal!==void 0&&(tt=2),P.morphAttributes.color!==void 0&&(tt=3);let st,Pe,se,ge;if(fe){let ye=Mi[fe];st=ye.vertexShader,Pe=ye.fragmentShader}else st=x.vertexShader,Pe=x.fragmentShader,o.update(x),se=o.getVertexShaderID(x),ge=o.getFragmentShaderID(x);let ue=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),ze=U.isInstancedMesh===!0,Le=U.isBatchedMesh===!0,rt=!!x.map,Ze=!!x.matcap,$e=!!ee,ot=!!x.aoMap,Oe=!!x.lightMap,Tt=!!x.bumpMap,xt=!!x.normalMap,Xt=!!x.displacementMap,L=!!x.emissiveMap,wt=!!x.metalnessMap,et=!!x.roughnessMap,vt=x.anisotropy>0,Y=x.clearcoat>0,ke=x.dispersion>0,A=x.iridescence>0,v=x.sheen>0,O=x.transmission>0,Z=vt&&!!x.anisotropyMap,H=Y&&!!x.clearcoatMap,j=Y&&!!x.clearcoatNormalMap,te=Y&&!!x.clearcoatRoughnessMap,z=A&&!!x.iridescenceMap,K=A&&!!x.iridescenceThicknessMap,le=v&&!!x.sheenColorMap,pe=v&&!!x.sheenRoughnessMap,ie=!!x.specularMap,oe=!!x.specularColorMap,we=!!x.specularIntensityMap,Ce=O&&!!x.transmissionMap,Qe=O&&!!x.thicknessMap,B=!!x.gradientMap,he=!!x.alphaMap,J=x.alphaTest>0,me=!!x.alphaHash,de=!!x.extensions,ne=ui;x.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(ne=i.toneMapping);let be={shaderID:fe,shaderType:x.type,shaderName:x.name,vertexShader:st,fragmentShader:Pe,defines:x.defines,customVertexShaderID:se,customFragmentShaderID:ge,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Le,batchingColor:Le&&U._colorsTexture!==null,instancing:ze,instancingColor:ze&&U.instanceColor!==null,instancingMorph:ze&&U.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:rt,matcap:Ze,envMap:$e,envMapMode:$e&&ee.mapping,envMapCubeUVHeight:ae,aoMap:ot,lightMap:Oe,bumpMap:Tt,normalMap:xt,displacementMap:Xt,emissiveMap:L,normalMapObjectSpace:xt&&x.normalMapType===Id,normalMapTangentSpace:xt&&x.normalMapType===Rc,packedNormalMap:xt&&x.normalMapType===Rc&&xx(x.normalMap.format),metalnessMap:wt,roughnessMap:et,anisotropy:vt,anisotropyMap:Z,clearcoat:Y,clearcoatMap:H,clearcoatNormalMap:j,clearcoatRoughnessMap:te,dispersion:ke,iridescence:A,iridescenceMap:z,iridescenceThicknessMap:K,sheen:v,sheenColorMap:le,sheenRoughnessMap:pe,specularMap:ie,specularColorMap:oe,specularIntensityMap:we,transmission:O,transmissionMap:Ce,thicknessMap:Qe,gradientMap:B,opaque:x.transparent===!1&&x.blending===Ms&&x.alphaToCoverage===!1,alphaMap:he,alphaTest:J,alphaHash:me,combine:x.combine,mapUv:rt&&g(x.map.channel),aoMapUv:ot&&g(x.aoMap.channel),lightMapUv:Oe&&g(x.lightMap.channel),bumpMapUv:Tt&&g(x.bumpMap.channel),normalMapUv:xt&&g(x.normalMap.channel),displacementMapUv:Xt&&g(x.displacementMap.channel),emissiveMapUv:L&&g(x.emissiveMap.channel),metalnessMapUv:wt&&g(x.metalnessMap.channel),roughnessMapUv:et&&g(x.roughnessMap.channel),anisotropyMapUv:Z&&g(x.anisotropyMap.channel),clearcoatMapUv:H&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:j&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:K&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:le&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:pe&&g(x.sheenRoughnessMap.channel),specularMapUv:ie&&g(x.specularMap.channel),specularColorMapUv:oe&&g(x.specularColorMap.channel),specularIntensityMapUv:we&&g(x.specularIntensityMap.channel),transmissionMapUv:Ce&&g(x.transmissionMap.channel),thicknessMapUv:Qe&&g(x.thicknessMap.channel),alphaMapUv:he&&g(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(xt||vt),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(rt||he),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&xt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:De,skinning:U.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:tt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:V.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:rt&&x.map.isVideoTexture===!0&&ut.getTransfer(x.map.colorSpace)===It,decodeVideoTextureEmissive:L&&x.emissiveMap.isVideoTexture===!0&&ut.getTransfer(x.emissiveMap.colorSpace)===It,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Wt,flipSided:x.side===wn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:de&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&x.extensions.multiDraw===!0||Le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function m(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(w,x),b(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function b(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),x.push(a.mask)}function S(x){let w=f[x.type],R;if(w){let I=Mi[w];R=ks.clone(I.uniforms)}else R=x.uniforms;return R}function y(x,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new gx(i,w,x,s),l.push(R),h.set(w,R)),R}function T(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function C(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:S,acquireProgram:y,releaseProgram:T,releaseShaderCache:M,programs:l,dispose:C}}function _x(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function yx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function lf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,m,p){let b=i[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},i[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=g,b.materialVariant=a(d),b.groupOrder=_,b.renderOrder=d.renderOrder,b.z=m,b.group=p),e++,b}function c(d,f,g,_,m,p){let b=o(d,f,g,_,m,p);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):t.push(b)}function l(d,f,g,_,m,p){let b=o(d,f,g,_,m,p);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function h(d,f){t.length>1&&t.sort(d||yx),n.length>1&&n.sort(f||lf),s.length>1&&s.sort(f||lf)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Sx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new hf,i.set(n,[a])):s>=r.length?(a=new hf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ex(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ue};break;case"SpotLight":t={position:new F,direction:new F,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Mx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Tx=0;function Ax(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wx(i){let e=new Ex,t=Mx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new Ve,a=new Ve;function o(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,b=0,S=0,y=0,T=0,M=0,C=0;l.sort(Ax);for(let w=0,R=l.length;w<R;w++){let I=l[w],U=I.color,V=I.intensity,X=I.distance,P=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===hs?P=I.shadow.map.texture:P=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*V,u+=U.g*V,d+=U.b*V;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],V);C++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let D=I.shadow,ee=t.get(I);ee.shadowIntensity=D.intensity,ee.shadowBias=D.bias,ee.shadowNormalBias=D.normalBias,ee.shadowRadius=D.radius,ee.shadowMapSize=D.mapSize,n.directionalShadow[f]=ee,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=I.shadow.matrix,b++}n.directional[f]=G,f++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(U).multiplyScalar(V),G.distance=X,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[_]=G;let D=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,D.updateMatrices(I),I.castShadow&&M++),n.spotLightMatrix[_]=D.matrix,I.castShadow){let ee=t.get(I);ee.shadowIntensity=D.intensity,ee.shadowBias=D.bias,ee.shadowNormalBias=D.normalBias,ee.shadowRadius=D.radius,ee.shadowMapSize=D.mapSize,n.spotShadow[_]=ee,n.spotShadowMap[_]=P,y++}_++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(U).multiplyScalar(V),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=G,m++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let D=I.shadow,ee=t.get(I);ee.shadowIntensity=D.intensity,ee.shadowBias=D.bias,ee.shadowNormalBias=D.normalBias,ee.shadowRadius=D.radius,ee.shadowMapSize=D.mapSize,ee.shadowCameraNear=D.camera.near,ee.shadowCameraFar=D.camera.far,n.pointShadow[g]=ee,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=G,g++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(V),G.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let x=n.hash;(x.directionalLength!==f||x.pointLength!==g||x.spotLength!==_||x.rectAreaLength!==m||x.hemiLength!==p||x.numDirectionalShadows!==b||x.numPointShadows!==S||x.numSpotShadows!==y||x.numSpotMaps!==T||x.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+T-M,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=C,x.directionalLength=f,x.pointLength=g,x.spotLength=_,x.rectAreaLength=m,x.hemiLength=p,x.numDirectionalShadows=b,x.numPointShadows=S,x.numSpotShadows=y,x.numSpotMaps=T,x.numLightProbes=C,n.version=Tx++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let S=l[p];if(S.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(S.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function uf(i){let e=new wx(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){t.push(d)}function o(d){n.push(d)}function c(d){s.push(d)}function l(){e.setup(t)}function h(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function Cx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new uf(i),e.set(s,[o])):r>=a.length?(o=new uf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ix=`uniform sampler2D shadow_pass;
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
}`,Fx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Dx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],df=new Ve,Ra=new F,fh=new F;function Bx(i,e,t){let n=new is,s=new Ye,r=new Ye,a=new yt,o=new Sr,c=new Bo,l={},h=t.maxTextureSize,u={[ii]:wn,[wn]:ii,[Wt]:Wt},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:Rx,fragmentShader:Ix}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Gt;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new At(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let p=this.type;this.render=function(M,C,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===id&&(Be("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ns);let w=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Si),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let V=p!==this.type;V&&C.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(P=>P.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,P=M.length;X<P;X++){let G=M[X],D=G.shadow;if(D===void 0){Be("WebGLShadowMap:",G,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let ee=D.getFrameExtents();s.multiply(ee),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,D.mapSize.y=r.y));let ae=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=ae,D.map===null||V===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Tr){if(G.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new dn(s.x,s.y,{format:hs,type:Xn,minFilter:_t,magFilter:_t,generateMipmaps:!1}),D.map.texture.name=G.name+".shadowMap",D.map.depthTexture=new Pi(s.x,s.y,Hn),D.map.depthTexture.name=G.name+".shadowMapDepth",D.map.depthTexture.format=gi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=jt,D.map.depthTexture.magFilter=jt}else G.isPointLight?(D.map=new Pc(s.x),D.map.depthTexture=new Io(s.x,di)):(D.map=new dn(s.x,s.y),D.map.depthTexture=new Pi(s.x,s.y,di)),D.map.depthTexture.name=G.name+".shadowMap",D.map.depthTexture.format=gi,this.type===Ns?(D.map.depthTexture.compareFunction=ae?Fc:Ic,D.map.depthTexture.minFilter=_t,D.map.depthTexture.magFilter=_t):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=jt,D.map.depthTexture.magFilter=jt);D.camera.updateProjectionMatrix()}let fe=D.map.isWebGLCubeRenderTarget?6:1;for(let ve=0;ve<fe;ve++){if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(D.map),i.clear());let _e=D.getViewport(ve);a.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),U.viewport(a)}if(G.isPointLight){let _e=D.camera,tt=D.matrix,st=G.distance||_e.far;st!==_e.far&&(_e.far=st,_e.updateProjectionMatrix()),Ra.setFromMatrixPosition(G.matrixWorld),_e.position.copy(Ra),fh.copy(_e.position),fh.add(Fx[ve]),_e.up.copy(Dx[ve]),_e.lookAt(fh),_e.updateMatrixWorld(),tt.makeTranslation(-Ra.x,-Ra.y,-Ra.z),df.multiplyMatrices(_e.projectionMatrix,_e.matrixWorldInverse),D._frustum.setFromProjectionMatrix(df,_e.coordinateSystem,_e.reversedDepth)}else D.updateMatrices(G);n=D.getFrustum(),y(C,x,D.camera,G,this.type)}D.isPointLightShadow!==!0&&this.type===Tr&&b(D,x),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,R,I)};function b(M,C){let x=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new dn(s.x,s.y,{format:hs,type:Xn})),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(C,null,x,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(C,null,x,f,_,null)}function S(M,C,x,w){let R=null,I=x.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)R=I;else if(R=x.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let U=R.uuid,V=C.uuid,X=l[U];X===void 0&&(X={},l[U]=X);let P=X[V];P===void 0&&(P=R.clone(),X[V]=P,C.addEventListener("dispose",T)),R=P}if(R.visible=C.visible,R.wireframe=C.wireframe,w===Tr?R.side=C.shadowSide!==null?C.shadowSide:C.side:R.side=C.shadowSide!==null?C.shadowSide:u[C.side],R.alphaMap=C.alphaMap,R.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,R.map=C.map,R.clipShadows=C.clipShadows,R.clippingPlanes=C.clippingPlanes,R.clipIntersection=C.clipIntersection,R.displacementMap=C.displacementMap,R.displacementScale=C.displacementScale,R.displacementBias=C.displacementBias,R.wireframeLinewidth=C.wireframeLinewidth,R.linewidth=C.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=x}return R}function y(M,C,x,w,R){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===Tr)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,M.matrixWorld);let V=e.update(M),X=M.material;if(Array.isArray(X)){let P=V.groups;for(let G=0,D=P.length;G<D;G++){let ee=P[G],ae=X[ee.materialIndex];if(ae&&ae.visible){let fe=S(M,ae,w,R);M.onBeforeShadow(i,M,C,x,V,fe,ee),i.renderBufferDirect(x,null,V,fe,M,ee),M.onAfterShadow(i,M,C,x,V,fe,ee)}}}else if(X.visible){let P=S(M,X,w,R);M.onBeforeShadow(i,M,C,x,V,P,null),i.renderBufferDirect(x,null,V,P,M,null),M.onAfterShadow(i,M,C,x,V,P,null)}}let U=M.children;for(let V=0,X=U.length;V<X;V++)y(U[V],C,x,w,R)}function T(M){M.target.removeEventListener("dispose",T);for(let x in l){let w=l[x],R=M.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function Ux(i,e){function t(){let B=!1,he=new yt,J=null,me=new yt(0,0,0,0);return{setMask:function(de){J!==de&&!B&&(i.colorMask(de,de,de,de),J=de)},setLocked:function(de){B=de},setClear:function(de,ne,be,ye,pt){pt===!0&&(de*=ye,ne*=ye,be*=ye),he.set(de,ne,be,ye),me.equals(he)===!1&&(i.clearColor(de,ne,be,ye),me.copy(he))},reset:function(){B=!1,J=null,me.set(-1,0,0,0)}}}function n(){let B=!1,he=!1,J=null,me=null,de=null;return{setReversed:function(ne){if(he!==ne){let be=e.get("EXT_clip_control");ne?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),he=ne;let ye=de;de=null,this.setClear(ye)}},getReversed:function(){return he},setTest:function(ne){ne?ue(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(ne){J!==ne&&!B&&(i.depthMask(ne),J=ne)},setFunc:function(ne){if(he&&(ne=Gd[ne]),me!==ne){switch(ne){case bo:i.depthFunc(i.NEVER);break;case xo:i.depthFunc(i.ALWAYS);break;case vo:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case _o:i.depthFunc(i.EQUAL);break;case yo:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case Eo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=ne}},setLocked:function(ne){B=ne},setClear:function(ne){de!==ne&&(de=ne,he&&(ne=1-ne),i.clearDepth(ne))},reset:function(){B=!1,J=null,me=null,de=null,he=!1}}}function s(){let B=!1,he=null,J=null,me=null,de=null,ne=null,be=null,ye=null,pt=null;return{setTest:function(qe){B||(qe?ue(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(qe){he!==qe&&!B&&(i.stencilMask(qe),he=qe)},setFunc:function(qe,Vt,Ct){(J!==qe||me!==Vt||de!==Ct)&&(i.stencilFunc(qe,Vt,Ct),J=qe,me=Vt,de=Ct)},setOp:function(qe,Vt,Ct){(ne!==qe||be!==Vt||ye!==Ct)&&(i.stencilOp(qe,Vt,Ct),ne=qe,be=Vt,ye=Ct)},setLocked:function(qe){B=qe},setClear:function(qe){pt!==qe&&(i.clearStencil(qe),pt=qe)},reset:function(){B=!1,he=null,J=null,me=null,de=null,ne=null,be=null,ye=null,pt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,b=null,S=null,y=null,T=null,M=null,C=null,x=new Ue(0,0,0),w=0,R=!1,I=null,U=null,V=null,X=null,P=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,ee=0,ae=i.getParameter(i.VERSION);ae.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(ae)[1]),D=ee>=1):ae.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),D=ee>=2);let fe=null,ve={},_e=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),st=new yt().fromArray(_e),Pe=new yt().fromArray(tt);function se(B,he,J,me){let de=new Uint8Array(4),ne=i.createTexture();i.bindTexture(B,ne),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<J;be++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(he+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return ne}let ge={};ge[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),a.setFunc(Ts),Tt(!1),xt(Pl),ue(i.CULL_FACE),ot(Si);function ue(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function De(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function ze(B,he){return d[B]!==he?(i.bindFramebuffer(B,he),d[B]=he,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=he),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=he),!0):!1}function Le(B,he){let J=g,me=!1;if(B){J=f.get(he),J===void 0&&(J=[],f.set(he,J));let de=B.textures;if(J.length!==de.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,be=de.length;ne<be;ne++)J[ne]=i.COLOR_ATTACHMENT0+ne;J.length=de.length,me=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,me=!0);me&&i.drawBuffers(J)}function rt(B){return _!==B?(i.useProgram(B),_=B,!0):!1}let Ze={[ts]:i.FUNC_ADD,[rd]:i.FUNC_SUBTRACT,[ad]:i.FUNC_REVERSE_SUBTRACT};Ze[od]=i.MIN,Ze[cd]=i.MAX;let $e={[ld]:i.ZERO,[hd]:i.ONE,[ud]:i.SRC_COLOR,[mo]:i.SRC_ALPHA,[bd]:i.SRC_ALPHA_SATURATE,[md]:i.DST_COLOR,[fd]:i.DST_ALPHA,[dd]:i.ONE_MINUS_SRC_COLOR,[go]:i.ONE_MINUS_SRC_ALPHA,[gd]:i.ONE_MINUS_DST_COLOR,[pd]:i.ONE_MINUS_DST_ALPHA,[xd]:i.CONSTANT_COLOR,[vd]:i.ONE_MINUS_CONSTANT_COLOR,[_d]:i.CONSTANT_ALPHA,[yd]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(B,he,J,me,de,ne,be,ye,pt,qe){if(B===Si){m===!0&&(De(i.BLEND),m=!1);return}if(m===!1&&(ue(i.BLEND),m=!0),B!==sd){if(B!==p||qe!==R){if((b!==ts||T!==ts)&&(i.blendEquation(i.FUNC_ADD),b=ts,T=ts),qe)switch(B){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",B);break}else switch(B){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",B);break}S=null,y=null,M=null,C=null,x.set(0,0,0),w=0,p=B,R=qe}return}de=de||he,ne=ne||J,be=be||me,(he!==b||de!==T)&&(i.blendEquationSeparate(Ze[he],Ze[de]),b=he,T=de),(J!==S||me!==y||ne!==M||be!==C)&&(i.blendFuncSeparate($e[J],$e[me],$e[ne],$e[be]),S=J,y=me,M=ne,C=be),(ye.equals(x)===!1||pt!==w)&&(i.blendColor(ye.r,ye.g,ye.b,pt),x.copy(ye),w=pt),p=B,R=!1}function Oe(B,he){B.side===Wt?De(i.CULL_FACE):ue(i.CULL_FACE);let J=B.side===wn;he&&(J=!J),Tt(J),B.blending===Ms&&B.transparent===!1?ot(Si):ot(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let me=B.stencilWrite;o.setTest(me),me&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),L(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(B){I!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),I=B)}function xt(B){B!==td?(ue(i.CULL_FACE),B!==U&&(B===Pl?i.cullFace(i.BACK):B===nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),U=B}function Xt(B){B!==V&&(D&&i.lineWidth(B),V=B)}function L(B,he,J){B?(ue(i.POLYGON_OFFSET_FILL),(X!==he||P!==J)&&(X=he,P=J,a.getReversed()&&(he=-he),i.polygonOffset(he,J))):De(i.POLYGON_OFFSET_FILL)}function wt(B){B?ue(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function et(B){B===void 0&&(B=i.TEXTURE0+G-1),fe!==B&&(i.activeTexture(B),fe=B)}function vt(B,he,J){J===void 0&&(fe===null?J=i.TEXTURE0+G-1:J=fe);let me=ve[J];me===void 0&&(me={type:void 0,texture:void 0},ve[J]=me),(me.type!==B||me.texture!==he)&&(fe!==J&&(i.activeTexture(J),fe=J),i.bindTexture(B,he||ge[B]),me.type=B,me.texture=he)}function Y(){let B=ve[fe];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ke(){try{i.compressedTexImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function A(){try{i.compressedTexImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function v(){try{i.texSubImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function O(){try{i.texSubImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function H(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function j(){try{i.texStorage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function te(){try{i.texStorage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function z(){try{i.texImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function K(){try{i.texImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function le(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function pe(B,he){u[B]!==he&&(i.pixelStorei(B,he),u[B]=he)}function ie(B){st.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),st.copy(B))}function oe(B){Pe.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Pe.copy(B))}function we(B,he){let J=l.get(he);J===void 0&&(J=new WeakMap,l.set(he,J));let me=J.get(B);me===void 0&&(me=i.getUniformBlockIndex(he,B.name),J.set(B,me))}function Ce(B,he){let me=l.get(he).get(B);c.get(he)!==me&&(i.uniformBlockBinding(he,me,B.__bindingPointIndex),c.set(he,me))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},fe=null,ve={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,b=null,S=null,y=null,T=null,M=null,C=null,x=new Ue(0,0,0),w=0,R=!1,I=null,U=null,V=null,X=null,P=null,st.set(0,0,i.canvas.width,i.canvas.height),Pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:De,bindFramebuffer:ze,drawBuffers:Le,useProgram:rt,setBlending:ot,setMaterial:Oe,setFlipSided:Tt,setCullFace:xt,setLineWidth:Xt,setPolygonOffset:L,setScissorTest:wt,activeTexture:et,bindTexture:vt,unbindTexture:Y,compressedTexImage2D:ke,compressedTexImage3D:A,texImage2D:z,texImage3D:K,pixelStorei:pe,getParameter:le,updateUBOMapping:we,uniformBlockBinding:Ce,texStorage2D:j,texStorage3D:te,texSubImage2D:v,texSubImage3D:O,compressedTexSubImage2D:Z,compressedTexSubImage3D:H,scissor:ie,viewport:oe,reset:Qe}}function Nx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ye,h=new WeakMap,u=new Set,d,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,v){return g?new OffscreenCanvas(A,v):lr("canvas")}function m(A,v,O){let Z=1,H=ke(A);if((H.width>O||H.height>O)&&(Z=O/Math.max(H.width,H.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let j=Math.floor(Z*H.width),te=Math.floor(Z*H.height);d===void 0&&(d=_(j,te));let z=v?_(j,te):d;return z.width=j,z.height=te,z.getContext("2d").drawImage(A,0,0,j,te),Be("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+j+"x"+te+")."),z}else return"data"in A&&Be("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),A;return A}function p(A){return A.generateMipmaps}function b(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,v,O,Z,H,j=!1){if(A!==null){if(i[A]!==void 0)return i[A];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let te;Z&&(te=e.get("EXT_texture_norm16"),te||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=v;if(v===i.RED&&(O===i.FLOAT&&(z=i.R32F),O===i.HALF_FLOAT&&(z=i.R16F),O===i.UNSIGNED_BYTE&&(z=i.R8),O===i.UNSIGNED_SHORT&&te&&(z=te.R16_EXT),O===i.SHORT&&te&&(z=te.R16_SNORM_EXT)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(z=i.R8UI),O===i.UNSIGNED_SHORT&&(z=i.R16UI),O===i.UNSIGNED_INT&&(z=i.R32UI),O===i.BYTE&&(z=i.R8I),O===i.SHORT&&(z=i.R16I),O===i.INT&&(z=i.R32I)),v===i.RG&&(O===i.FLOAT&&(z=i.RG32F),O===i.HALF_FLOAT&&(z=i.RG16F),O===i.UNSIGNED_BYTE&&(z=i.RG8),O===i.UNSIGNED_SHORT&&te&&(z=te.RG16_EXT),O===i.SHORT&&te&&(z=te.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(z=i.RG8UI),O===i.UNSIGNED_SHORT&&(z=i.RG16UI),O===i.UNSIGNED_INT&&(z=i.RG32UI),O===i.BYTE&&(z=i.RG8I),O===i.SHORT&&(z=i.RG16I),O===i.INT&&(z=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(z=i.RGB8UI),O===i.UNSIGNED_SHORT&&(z=i.RGB16UI),O===i.UNSIGNED_INT&&(z=i.RGB32UI),O===i.BYTE&&(z=i.RGB8I),O===i.SHORT&&(z=i.RGB16I),O===i.INT&&(z=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),O===i.UNSIGNED_INT&&(z=i.RGBA32UI),O===i.BYTE&&(z=i.RGBA8I),O===i.SHORT&&(z=i.RGBA16I),O===i.INT&&(z=i.RGBA32I)),v===i.RGB&&(O===i.UNSIGNED_SHORT&&te&&(z=te.RGB16_EXT),O===i.SHORT&&te&&(z=te.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(z=i.R11F_G11F_B10F)),v===i.RGBA){let K=j?jr:ut.getTransfer(H);O===i.FLOAT&&(z=i.RGBA32F),O===i.HALF_FLOAT&&(z=i.RGBA16F),O===i.UNSIGNED_BYTE&&(z=K===It?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&te&&(z=te.RGBA16_EXT),O===i.SHORT&&te&&(z=te.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function T(A,v){let O;return A?v===null||v===di||v===Rr?O=i.DEPTH24_STENCIL8:v===Hn?O=i.DEPTH32F_STENCIL8:v===Cr&&(O=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===di||v===Rr?O=i.DEPTH_COMPONENT24:v===Hn?O=i.DEPTH_COMPONENT32F:v===Cr&&(O=i.DEPTH_COMPONENT16),O}function M(A,v){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==jt&&A.minFilter!==_t?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function C(A){let v=A.target;v.removeEventListener("dispose",C),w(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&u.delete(v)}function x(A){let v=A.target;v.removeEventListener("dispose",x),I(v)}function w(A){let v=n.get(A);if(v.__webglInit===void 0)return;let O=A.source,Z=f.get(O);if(Z){let H=Z[v.__cacheKey];H.usedTimes--,H.usedTimes===0&&R(A),Object.keys(Z).length===0&&f.delete(O)}n.remove(A)}function R(A){let v=n.get(A);i.deleteTexture(v.__webglTexture);let O=A.source,Z=f.get(O);delete Z[v.__cacheKey],a.memory.textures--}function I(A){let v=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let H=0;H<v.__webglFramebuffer[Z].length;H++)i.deleteFramebuffer(v.__webglFramebuffer[Z][H]);else i.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)i.deleteFramebuffer(v.__webglFramebuffer[Z]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let O=A.textures;for(let Z=0,H=O.length;Z<H;Z++){let j=n.get(O[Z]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(O[Z])}n.remove(A)}let U=0;function V(){U=0}function X(){return U}function P(A){U=A}function G(){let A=U;return A>=s.maxTextures&&Be("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),U+=1,A}function D(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function ee(A,v){let O=n.get(A);if(A.isVideoTexture&&vt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let Z=A.image;if(Z===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{De(O,A,v);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function ae(A,v){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){De(O,A,v);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function fe(A,v){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){De(O,A,v);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function ve(A,v){let O=n.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&O.__version!==A.version){ze(O,A,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}let _e={[si]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[or]:i.MIRRORED_REPEAT},tt={[jt]:i.NEAREST,[Wo]:i.NEAREST_MIPMAP_NEAREST,[Ls]:i.NEAREST_MIPMAP_LINEAR,[_t]:i.LINEAR,[wr]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},st={[Fd]:i.NEVER,[Pd]:i.ALWAYS,[Dd]:i.LESS,[Ic]:i.LEQUAL,[Bd]:i.EQUAL,[Fc]:i.GEQUAL,[Ud]:i.GREATER,[Nd]:i.NOTEQUAL};function Pe(A,v){if(v.type===Hn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===_t||v.magFilter===wr||v.magFilter===Ls||v.magFilter===zn||v.minFilter===_t||v.minFilter===wr||v.minFilter===Ls||v.minFilter===zn)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,_e[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,_e[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,_e[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,tt[v.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,tt[v.minFilter]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,st[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===jt||v.minFilter!==Ls&&v.minFilter!==zn||v.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function se(A,v){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",C));let Z=v.source,H=f.get(Z);H===void 0&&(H={},f.set(Z,H));let j=D(v);if(j!==A.__cacheKey){H[j]===void 0&&(H[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),H[j].usedTimes++;let te=H[A.__cacheKey];te!==void 0&&(H[A.__cacheKey].usedTimes--,te.usedTimes===0&&R(v)),A.__cacheKey=j,A.__webglTexture=H[j].texture}return O}function ge(A,v,O){return Math.floor(Math.floor(A/O)/v)}function ue(A,v,O,Z){let j=A.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,O,Z,v.data);else{j.sort((pe,ie)=>pe.start-ie.start);let te=0;for(let pe=1;pe<j.length;pe++){let ie=j[te],oe=j[pe],we=ie.start+ie.count,Ce=ge(oe.start,v.width,4),Qe=ge(ie.start,v.width,4);oe.start<=we+1&&Ce===Qe&&ge(oe.start+oe.count-1,v.width,4)===Ce?ie.count=Math.max(ie.count,oe.start+oe.count-ie.start):(++te,j[te]=oe)}j.length=te+1;let z=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let pe=0,ie=j.length;pe<ie;pe++){let oe=j[pe],we=Math.floor(oe.start/4),Ce=Math.ceil(oe.count/4),Qe=we%v.width,B=Math.floor(we/v.width),he=Ce,J=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),t.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Qe,B,he,J,O,Z,v.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function De(A,v,O){let Z=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Z=i.TEXTURE_3D);let H=se(A,v),j=v.source;t.bindTexture(Z,A.__webglTexture,i.TEXTURE0+O);let te=n.get(j);if(j.version!==te.__version||H===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let J=ut.getPrimaries(ut.workingColorSpace),me=v.colorSpace===Cn?null:ut.getPrimaries(v.colorSpace),de=v.colorSpace===Cn||J===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let K=m(v.image,!1,s.maxTextureSize);K=Y(v,K);let le=r.convert(v.format,v.colorSpace),pe=r.convert(v.type),ie=y(v.internalFormat,le,pe,v.normalized,v.colorSpace,v.isVideoTexture);Pe(Z,v);let oe,we=v.mipmaps,Ce=v.isVideoTexture!==!0,Qe=te.__version===void 0||H===!0,B=j.dataReady,he=M(v,K);if(v.isDepthTexture)ie=T(v.format===cs,v.type),Qe&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,ie,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,ie,K.width,K.height,0,le,pe,null));else if(v.isDataTexture)if(we.length>0){Ce&&Qe&&t.texStorage2D(i.TEXTURE_2D,he,ie,we[0].width,we[0].height);for(let J=0,me=we.length;J<me;J++)oe=we[J],Ce?B&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,oe.width,oe.height,le,pe,oe.data):t.texImage2D(i.TEXTURE_2D,J,ie,oe.width,oe.height,0,le,pe,oe.data);v.generateMipmaps=!1}else Ce?(Qe&&t.texStorage2D(i.TEXTURE_2D,he,ie,K.width,K.height),B&&ue(v,K,le,pe)):t.texImage2D(i.TEXTURE_2D,0,ie,K.width,K.height,0,le,pe,K.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ce&&Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,ie,we[0].width,we[0].height,K.depth);for(let J=0,me=we.length;J<me;J++)if(oe=we[J],v.format!==cn)if(le!==null)if(Ce){if(B)if(v.layerUpdates.size>0){let de=oh(oe.width,oe.height,v.format,v.type);for(let ne of v.layerUpdates){let be=oe.data.subarray(ne*de/oe.data.BYTES_PER_ELEMENT,(ne+1)*de/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,ne,oe.width,oe.height,1,le,be)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,oe.width,oe.height,K.depth,le,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,ie,oe.width,oe.height,K.depth,0,oe.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,oe.width,oe.height,K.depth,le,pe,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,J,ie,oe.width,oe.height,K.depth,0,le,pe,oe.data)}else{Ce&&Qe&&t.texStorage2D(i.TEXTURE_2D,he,ie,we[0].width,we[0].height);for(let J=0,me=we.length;J<me;J++)oe=we[J],v.format!==cn?le!==null?Ce?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,oe.width,oe.height,le,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,J,ie,oe.width,oe.height,0,oe.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?B&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,oe.width,oe.height,le,pe,oe.data):t.texImage2D(i.TEXTURE_2D,J,ie,oe.width,oe.height,0,le,pe,oe.data)}else if(v.isDataArrayTexture)if(Ce){if(Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,ie,K.width,K.height,K.depth),B)if(v.layerUpdates.size>0){let J=oh(K.width,K.height,v.format,v.type);for(let me of v.layerUpdates){let de=K.data.subarray(me*J/K.data.BYTES_PER_ELEMENT,(me+1)*J/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,K.width,K.height,1,le,pe,de)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,le,pe,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,K.width,K.height,K.depth,0,le,pe,K.data);else if(v.isData3DTexture)Ce?(Qe&&t.texStorage3D(i.TEXTURE_3D,he,ie,K.width,K.height,K.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,le,pe,K.data)):t.texImage3D(i.TEXTURE_3D,0,ie,K.width,K.height,K.depth,0,le,pe,K.data);else if(v.isFramebufferTexture){if(Qe)if(Ce)t.texStorage2D(i.TEXTURE_2D,he,ie,K.width,K.height);else{let J=K.width,me=K.height;for(let de=0;de<he;de++)t.texImage2D(i.TEXTURE_2D,de,ie,J,me,0,le,pe,null),J>>=1,me>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let J=i.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),K.parentNode!==J){J.appendChild(K),u.add(v),J.onpaint=ye=>{let pt=ye.changedElements;for(let qe of u)pt.includes(qe.image)&&(qe.needsUpdate=!0)},J.requestPaint();return}let me=0,de=i.RGBA,ne=i.RGBA,be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,me,de,ne,be,K),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(Ce&&Qe){let J=ke(we[0]);t.texStorage2D(i.TEXTURE_2D,he,ie,J.width,J.height)}for(let J=0,me=we.length;J<me;J++)oe=we[J],Ce?B&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,le,pe,oe):t.texImage2D(i.TEXTURE_2D,J,ie,le,pe,oe);v.generateMipmaps=!1}else if(Ce){if(Qe){let J=ke(K);t.texStorage2D(i.TEXTURE_2D,he,ie,J.width,J.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,pe,K)}else t.texImage2D(i.TEXTURE_2D,0,ie,le,pe,K);p(v)&&b(Z),te.__version=j.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ze(A,v,O){if(v.image.length!==6)return;let Z=se(A,v),H=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);let j=n.get(H);if(H.version!==j.__version||Z===!0){t.activeTexture(i.TEXTURE0+O);let te=ut.getPrimaries(ut.workingColorSpace),z=v.colorSpace===Cn?null:ut.getPrimaries(v.colorSpace),K=v.colorSpace===Cn||te===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let le=v.isCompressedTexture||v.image[0].isCompressedTexture,pe=v.image[0]&&v.image[0].isDataTexture,ie=[];for(let ne=0;ne<6;ne++)!le&&!pe?ie[ne]=m(v.image[ne],!0,s.maxCubemapSize):ie[ne]=pe?v.image[ne].image:v.image[ne],ie[ne]=Y(v,ie[ne]);let oe=ie[0],we=r.convert(v.format,v.colorSpace),Ce=r.convert(v.type),Qe=y(v.internalFormat,we,Ce,v.normalized,v.colorSpace),B=v.isVideoTexture!==!0,he=j.__version===void 0||Z===!0,J=H.dataReady,me=M(v,oe);Pe(i.TEXTURE_CUBE_MAP,v);let de;if(le){B&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Qe,oe.width,oe.height);for(let ne=0;ne<6;ne++){de=ie[ne].mipmaps;for(let be=0;be<de.length;be++){let ye=de[be];v.format!==cn?we!==null?B?J&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,0,0,ye.width,ye.height,we,ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,Qe,ye.width,ye.height,0,ye.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,0,0,ye.width,ye.height,we,Ce,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,Qe,ye.width,ye.height,0,we,Ce,ye.data)}}}else{if(de=v.mipmaps,B&&he){de.length>0&&me++;let ne=ke(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Qe,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(pe){B?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ie[ne].width,ie[ne].height,we,Ce,ie[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Qe,ie[ne].width,ie[ne].height,0,we,Ce,ie[ne].data);for(let be=0;be<de.length;be++){let pt=de[be].image[ne].image;B?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,0,0,pt.width,pt.height,we,Ce,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,Qe,pt.width,pt.height,0,we,Ce,pt.data)}}else{B?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,we,Ce,ie[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Qe,we,Ce,ie[ne]);for(let be=0;be<de.length;be++){let ye=de[be];B?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,0,0,we,Ce,ye.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,Qe,we,Ce,ye.image[ne])}}}p(v)&&b(i.TEXTURE_CUBE_MAP),j.__version=H.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Le(A,v,O,Z,H,j){let te=r.convert(O.format,O.colorSpace),z=r.convert(O.type),K=y(O.internalFormat,te,z,O.normalized,O.colorSpace),le=n.get(v),pe=n.get(O);if(pe.__renderTarget=v,!le.__hasExternalTextures){let ie=Math.max(1,v.width>>j),oe=Math.max(1,v.height>>j);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?t.texImage3D(H,j,K,ie,oe,v.depth,0,te,z,null):t.texImage2D(H,j,K,ie,oe,0,te,z,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),et(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,H,pe.__webglTexture,0,wt(v)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,H,pe.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(A,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){let Z=v.depthTexture,H=Z&&Z.isDepthTexture?Z.type:null,j=T(v.stencilBuffer,H),te=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;et(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(v),j,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(v),j,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,j,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,A)}else{let Z=v.textures;for(let H=0;H<Z.length;H++){let j=Z[H],te=r.convert(j.format,j.colorSpace),z=r.convert(j.type),K=y(j.internalFormat,te,z,j.normalized,j.colorSpace);et(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(v),K,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(v),K,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,K,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ze(A,v,O){let Z=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=n.get(v.depthTexture);if(H.__renderTarget=v,(!H.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z){if(H.__webglInit===void 0&&(H.__webglInit=!0,v.depthTexture.addEventListener("dispose",C)),H.__webglTexture===void 0){H.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,v.depthTexture);let le=r.convert(v.depthTexture.format),pe=r.convert(v.depthTexture.type),ie;v.depthTexture.format===gi?ie=i.DEPTH_COMPONENT24:v.depthTexture.format===cs&&(ie=i.DEPTH24_STENCIL8);for(let oe=0;oe<6;oe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ie,v.width,v.height,0,le,pe,null)}}else ee(v.depthTexture,0);let j=H.__webglTexture,te=wt(v),z=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,K=v.depthTexture.format===cs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===gi)et(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,z,j,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,K,z,j,0);else if(v.depthTexture.format===cs)et(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,z,j,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,K,z,j,0);else throw new Error("Unknown depthTexture format")}function $e(A){let v=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let Z=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Z){let H=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Z.removeEventListener("dispose",H)};Z.addEventListener("dispose",H),v.__depthDisposeCallback=H}v.__boundDepthTexture=Z}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let Z=0;Z<6;Z++)Ze(v.__webglFramebuffer[Z],A,Z);else{let Z=A.texture.mipmaps;Z&&Z.length>0?Ze(v.__webglFramebuffer[0],A,0):Ze(v.__webglFramebuffer,A,0)}else if(O){v.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Z]),v.__webglDepthbuffer[Z]===void 0)v.__webglDepthbuffer[Z]=i.createRenderbuffer(),rt(v.__webglDepthbuffer[Z],A,!1);else{let H=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,j)}}else{let Z=A.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),rt(v.__webglDepthbuffer,A,!1);else{let H=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(A,v,O){let Z=n.get(A);v!==void 0&&Le(Z.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&$e(A)}function Oe(A){let v=A.texture,O=n.get(A),Z=n.get(v);A.addEventListener("dispose",x);let H=A.textures,j=A.isWebGLCubeRenderTarget===!0,te=H.length>1;if(te||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=v.version,a.memory.textures++),j){O.__webglFramebuffer=[];for(let z=0;z<6;z++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[z]=[];for(let K=0;K<v.mipmaps.length;K++)O.__webglFramebuffer[z][K]=i.createFramebuffer()}else O.__webglFramebuffer[z]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let z=0;z<v.mipmaps.length;z++)O.__webglFramebuffer[z]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(te)for(let z=0,K=H.length;z<K;z++){let le=n.get(H[z]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&et(A)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let z=0;z<H.length;z++){let K=H[z];O.__webglColorRenderbuffer[z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[z]);let le=r.convert(K.format,K.colorSpace),pe=r.convert(K.type),ie=y(K.internalFormat,le,pe,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),oe=wt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,ie,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,O.__webglColorRenderbuffer[z])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,v);for(let z=0;z<6;z++)if(v.mipmaps&&v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)Le(O.__webglFramebuffer[z][K],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,K);else Le(O.__webglFramebuffer[z],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);p(v)&&b(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(te){for(let z=0,K=H.length;z<K;z++){let le=H[z],pe=n.get(le),ie=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ie=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,pe.__webglTexture),Pe(ie,le),Le(O.__webglFramebuffer,A,le,i.COLOR_ATTACHMENT0+z,ie,0),p(le)&&b(ie)}t.unbindTexture()}else{let z=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,Z.__webglTexture),Pe(z,v),v.mipmaps&&v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)Le(O.__webglFramebuffer[K],A,v,i.COLOR_ATTACHMENT0,z,K);else Le(O.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,z,0);p(v)&&b(z),t.unbindTexture()}A.depthBuffer&&$e(A)}function Tt(A){let v=A.textures;for(let O=0,Z=v.length;O<Z;O++){let H=v[O];if(p(H)){let j=S(A),te=n.get(H).__webglTexture;t.bindTexture(j,te),b(j),t.unbindTexture()}}}let xt=[],Xt=[];function L(A){if(A.samples>0){if(et(A)===!1){let v=A.textures,O=A.width,Z=A.height,H=i.COLOR_BUFFER_BIT,j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=n.get(A),z=v.length>1;if(z)for(let le=0;le<v.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer);let K=A.texture.mipmaps;K&&K.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let le=0;le<v.length;le++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,te.__webglColorRenderbuffer[le]);let pe=n.get(v[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,O,Z,0,0,O,Z,H,i.NEAREST),c===!0&&(xt.length=0,Xt.length=0,xt.push(i.COLOR_ATTACHMENT0+le),A.depthBuffer&&A.resolveDepthBuffer===!1&&(xt.push(j),Xt.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Xt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),z)for(let le=0;le<v.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,te.__webglColorRenderbuffer[le]);let pe=n.get(v[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function wt(A){return Math.min(s.maxSamples,A.samples)}function et(A){let v=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function vt(A){let v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function Y(A,v){let O=A.colorSpace,Z=A.format,H=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Tn&&O!==Cn&&(ut.getTransfer(O)===It?(Z!==cn||H!==Un)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",O)),v}function ke(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=V,this.getTextureUnits=X,this.setTextureUnits=P,this.setTexture2D=ee,this.setTexture2DArray=ae,this.setTexture3D=fe,this.setTextureCube=ve,this.rebindTextures=ot,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=L,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=et,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Px(i,e){function t(n,s=Cn){let r,a=ut.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===Ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xl)return i.BYTE;if(n===Jl)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===qo)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===Zl)return i.ALPHA;if(n===$l)return i.RGB;if(n===cn)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===ls)return i.RED;if(n===Jo)return i.RED_INTEGER;if(n===hs)return i.RG;if(n===Yo)return i.RG_INTEGER;if(n===jo)return i.RGBA_INTEGER;if(n===ya||n===Sa||n===Ea||n===Ma)if(a===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zo||n===$o||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===sc||n===rc||n===ac||n===Ta||n===oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nc||n===ic)return a===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rc)return r.COMPRESSED_R11_EAC;if(n===ac)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return r.COMPRESSED_RG11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cc||n===lc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===bc||n===xc||n===vc||n===_c||n===yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_c)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sc||n===Ec||n===Mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sc)return a===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Ac||n===Aa||n===wc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ox=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:Lx,fragmentShader:Ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new yr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sh=class extends ri{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new yh,p={},b=t.getContextAttributes(),S=null,y=null,T=[],M=[],C=new Ye,x=null,w=new tn;w.viewport=new yt;let R=new tn;R.viewport=new yt;let I=[w,R],U=new zo,V=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ge=T[se];return ge===void 0&&(ge=new pr,T[se]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(se){let ge=T[se];return ge===void 0&&(ge=new pr,T[se]=ge),ge.getGripSpace()},this.getHand=function(se){let ge=T[se];return ge===void 0&&(ge=new pr,T[se]=ge),ge.getHandSpace()};function P(se){let ge=M.indexOf(se.inputSource);if(ge===-1)return;let ue=T[ge];ue!==void 0&&(ue.update(se.inputSource,se.frame,l||a),ue.dispatchEvent({type:se.type,data:se.inputSource}))}function G(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",D);for(let se=0;se<T.length;se++){let ge=M[se];ge!==null&&(M[se]=null,T[se].disconnect(ge))}V=null,X=null,m.reset();for(let se in p)delete p[se];e.setRenderTarget(S),f=null,d=null,u=null,s=null,y=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(se){l=se},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",G),s.addEventListener("inputsourceschange",D),b.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,De=null,ze=null;b.depth&&(ze=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=b.stencil?cs:gi,De=b.stencil?Rr:di);let Le={colorFormat:t.RGBA8,depthFormat:ze,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new dn(d.textureWidth,d.textureHeight,{format:cn,type:Un,depthTexture:new Pi(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new dn(f.framebufferWidth,f.framebufferHeight,{format:cn,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(se){for(let ge=0;ge<se.removed.length;ge++){let ue=se.removed[ge],De=M.indexOf(ue);De>=0&&(M[De]=null,T[De].disconnect(ue))}for(let ge=0;ge<se.added.length;ge++){let ue=se.added[ge],De=M.indexOf(ue);if(De===-1){for(let Le=0;Le<T.length;Le++)if(Le>=M.length){M.push(ue),De=Le;break}else if(M[Le]===null){M[Le]=ue,De=Le;break}if(De===-1)break}let ze=T[De];ze&&ze.connect(ue)}}let ee=new F,ae=new F;function fe(se,ge,ue){ee.setFromMatrixPosition(ge.matrixWorld),ae.setFromMatrixPosition(ue.matrixWorld);let De=ee.distanceTo(ae),ze=ge.projectionMatrix.elements,Le=ue.projectionMatrix.elements,rt=ze[14]/(ze[10]-1),Ze=ze[14]/(ze[10]+1),$e=(ze[9]+1)/ze[5],ot=(ze[9]-1)/ze[5],Oe=(ze[8]-1)/ze[0],Tt=(Le[8]+1)/Le[0],xt=rt*Oe,Xt=rt*Tt,L=De/(-Oe+Tt),wt=L*-Oe;if(ge.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(wt),se.translateZ(L),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),ze[10]===-1)se.projectionMatrix.copy(ge.projectionMatrix),se.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{let et=rt+L,vt=Ze+L,Y=xt-wt,ke=Xt+(De-wt),A=$e*Ze/vt*et,v=ot*Ze/vt*et;se.projectionMatrix.makePerspective(Y,ke,A,v,et,vt),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function ve(se,ge){ge===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ge.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let ge=se.near,ue=se.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),U.near=R.near=w.near=ge,U.far=R.far=w.far=ue,(V!==U.near||X!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,X=U.far),U.layers.mask=se.layers.mask|6,w.layers.mask=U.layers.mask&-5,R.layers.mask=U.layers.mask&-3;let De=se.parent,ze=U.cameras;ve(U,De);for(let Le=0;Le<ze.length;Le++)ve(ze[Le],De);ze.length===2?fe(U,w,R):U.projectionMatrix.copy(w.projectionMatrix),_e(se,U,De)};function _e(se,ge,ue){ue===null?se.matrix.copy(ge.matrixWorld):(se.matrix.copy(ue.matrixWorld),se.matrix.invert(),se.matrix.multiply(ge.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(ge.projectionMatrix),se.projectionMatrixInverse.copy(ge.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Cs*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(se){c=se,d!==null&&(d.fixedFoveation=se),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=se)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(se){return p[se]};let tt=null;function st(se,ge){if(h=ge.getViewerPose(l||a),g=ge,h!==null){let ue=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let De=!1;ue.length!==U.cameras.length&&(U.cameras.length=0,De=!0);for(let Ze=0;Ze<ue.length;Ze++){let $e=ue[Ze],ot=null;if(f!==null)ot=f.getViewport($e);else{let Tt=u.getViewSubImage(d,$e);ot=Tt.viewport,Ze===0&&(e.setRenderTargetTextures(y,Tt.colorTexture,Tt.depthStencilTexture),e.setRenderTarget(y))}let Oe=I[Ze];Oe===void 0&&(Oe=new tn,Oe.layers.enable(Ze),Oe.viewport=new yt,I[Ze]=Oe),Oe.matrix.fromArray($e.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray($e.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(ot.x,ot.y,ot.width,ot.height),Ze===0&&(U.matrix.copy(Oe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),De===!0&&U.cameras.push(Oe)}let ze=s.enabledFeatures;if(ze&&ze.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Ze=u.getDepthInformation(ue[0]);Ze&&Ze.isValid&&Ze.texture&&m.init(Ze,s.renderState)}if(ze&&ze.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Ze=0;Ze<ue.length;Ze++){let $e=ue[Ze].camera;if($e){let ot=p[$e];ot||(ot=new ca,p[$e]=ot);let Oe=u.getCameraImage($e);ot.sourceTexture=Oe}}}}for(let ue=0;ue<T.length;ue++){let De=M[ue],ze=T[ue];De!==null&&ze!==void 0&&ze.update(De,ge,l||a)}tt&&tt(se,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),g=null}let Pe=new ff;Pe.setAnimationLoop(st),this.setAnimationLoop=function(se){tt=se},this.dispose=function(){}}},kx=new Ve,vf=new nt;vf.set(-1,0,0,0,1,0,0,0,1);function Gx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,sh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,S,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,b,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),S=b.envMap,y=b.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(kx.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(vf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zx(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,S){let y=S.program;n.uniformBlockBinding(b,y)}function l(b,S){let y=s[b.id];y===void 0&&(g(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(b,T);let M=e.render.frame;r[b.id]!==M&&(d(b),r[b.id]=M)}function h(b){let S=u();b.__bindingPointIndex=S;let y=i.createBuffer(),T=b.__size,M=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return Je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let S=s[b.id],y=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,C=y.length;M<C;M++){let x=Array.isArray(y[M])?y[M]:[y[M]];for(let w=0,R=x.length;w<R;w++){let I=x[w];if(f(I,M,w,T)===!0){let U=I.__offset,V=Array.isArray(I.value)?I.value:[I.value],X=0;for(let P=0;P<V.length;P++){let G=V[P],D=_(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,U+X,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):ArrayBuffer.isView(G)?I.__data.set(new G.constructor(G.buffer,G.byteOffset,I.__data.length)):(G.toArray(I.__data,X),X+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,S,y,T){let M=b.value,C=S+"_"+y;if(T[C]===void 0)return typeof M=="number"||typeof M=="boolean"?T[C]=M:ArrayBuffer.isView(M)?T[C]=M.slice():T[C]=M.clone(),!0;{let x=T[C];if(typeof M=="number"||typeof M=="boolean"){if(x!==M)return T[C]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(x.equals(M)===!1)return x.copy(M),!0}}return!1}function g(b){let S=b.uniforms,y=0,T=16;for(let C=0,x=S.length;C<x;C++){let w=Array.isArray(S[C])?S[C]:[S[C]];for(let R=0,I=w.length;R<I;R++){let U=w[R],V=Array.isArray(U.value)?U.value:[U.value];for(let X=0,P=V.length;X<P;X++){let G=V[X],D=_(G),ee=y%T,ae=ee%D.boundary,fe=ee+ae;y+=ae,fe!==0&&T-fe<D.storage&&(y+=T-fe),U.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=D.storage}}}let M=y%T;return M>0&&(y+=T-M),b.__size=y,b.__cache={},this}function _(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",b),S}function m(b){let S=b.target;S.removeEventListener("dispose",m);let y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Hx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function Vx(){return Ei===null&&(Ei=new _n(Hx,16,16,hs,Xn),Ei.name="DFG_LUT",Ei.minFilter=_t,Ei.magFilter=_t,Ei.wrapS=Kn,Ei.wrapT=Kn,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var Lc=class{constructor(e={}){let{canvas:t=Ld(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Un}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,m=new Set([jo,Yo,Jo]),p=new Set([Un,di,Cr,Rr,Ko,Xo]),b=new Uint32Array(4),S=new Int32Array(4),y=new F,T=null,M=null,C=[],x=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,U=null;this._outputColorSpace=Ht;let V=0,X=0,P=null,G=-1,D=null,ee=new yt,ae=new yt,fe=null,ve=new Ue(0),_e=0,tt=t.width,st=t.height,Pe=1,se=null,ge=null,ue=new yt(0,0,tt,st),De=new yt(0,0,tt,st),ze=!1,Le=new is,rt=!1,Ze=!1,$e=new Ve,ot=new F,Oe=new yt,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function Xt(){return P===null?Pe:1}let L=n;function wt(E,k){return t.getContext(E,k)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"184"}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ye,!1),L===null){let k="webgl2";if(L=wt(k,E),L===null)throw wt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw Je("WebGLRenderer: "+E.message),E}let et,vt,Y,ke,A,v,O,Z,H,j,te,z,K,le,pe,ie,oe,we,Ce,Qe,B,he,J;function me(){et=new Y0(L),et.init(),B=new Px(L,et),vt=new H0(L,et,e,B),Y=new Ux(L,et),vt.reversedDepthBuffer&&d&&Y.buffers.depth.setReversed(!0),ke=new $0(L),A=new _x,v=new Nx(L,et,Y,A,vt,B,ke),O=new J0(R),Z=new im(L),he=new G0(L,Z),H=new j0(L,Z,ke,he),j=new tb(L,H,Z,he,ke),we=new eb(L,vt,v),pe=new V0(A),te=new vx(R,O,et,vt,he,pe),z=new Gx(R,A),K=new Sx,le=new Cx(et),oe=new k0(R,O,Y,j,g,c),ie=new Bx(R,j,vt),J=new zx(L,ke,vt,Y),Ce=new z0(L,et,ke),Qe=new Z0(L,et,ke),ke.programs=te.programs,R.capabilities=vt,R.extensions=et,R.properties=A,R.renderLists=K,R.shadowMap=ie,R.state=Y,R.info=ke}me(),_!==Un&&(w=new ib(_,t.width,t.height,s,r));let de=new Sh(R,L);this.xr=de,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=et.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=et.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(E){E!==void 0&&(Pe=E,this.setSize(tt,st,!1))},this.getSize=function(E){return E.set(tt,st)},this.setSize=function(E,k,Q=!0){if(de.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=E,st=k,t.width=Math.floor(E*Pe),t.height=Math.floor(k*Pe),Q===!0&&(t.style.width=E+"px",t.style.height=k+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(tt*Pe,st*Pe).floor()},this.setDrawingBufferSize=function(E,k,Q){tt=E,st=k,Pe=Q,t.width=Math.floor(E*Q),t.height=Math.floor(k*Q),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(_===Un){Je("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){Be("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ee)},this.getViewport=function(E){return E.copy(ue)},this.setViewport=function(E,k,Q,q){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,k,Q,q),Y.viewport(ee.copy(ue).multiplyScalar(Pe).round())},this.getScissor=function(E){return E.copy(De)},this.setScissor=function(E,k,Q,q){E.isVector4?De.set(E.x,E.y,E.z,E.w):De.set(E,k,Q,q),Y.scissor(ae.copy(De).multiplyScalar(Pe).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(E){Y.setScissorTest(ze=E)},this.setOpaqueSort=function(E){se=E},this.setTransparentSort=function(E){ge=E},this.getClearColor=function(E){return E.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,Q=!0){let q=0;if(E){let W=!1;if(P!==null){let Ae=P.texture.format;W=m.has(Ae)}if(W){let Ae=P.texture.type,Ie=p.has(Ae),Te=oe.getClearColor(),Ne=oe.getClearAlpha(),Ge=Te.r,at=Te.g,ht=Te.b;Ie?(b[0]=Ge,b[1]=at,b[2]=ht,b[3]=Ne,L.clearBufferuiv(L.COLOR,0,b)):(S[0]=Ge,S[1]=at,S[2]=ht,S[3]=Ne,L.clearBufferiv(L.COLOR,0,S))}else q|=L.COLOR_BUFFER_BIT}k&&(q|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),oe.dispose(),K.dispose(),le.dispose(),A.dispose(),O.dispose(),j.dispose(),he.dispose(),J.dispose(),te.dispose(),de.dispose(),de.removeEventListener("sessionstart",ce),de.removeEventListener("sessionend",xe),Se.stop()};function ne(E){E.preventDefault(),Zr("WebGLRenderer: Context Lost."),I=!0}function be(){Zr("WebGLRenderer: Context Restored."),I=!1;let E=ke.autoReset,k=ie.enabled,Q=ie.autoUpdate,q=ie.needsUpdate,W=ie.type;me(),ke.autoReset=E,ie.enabled=k,ie.autoUpdate=Q,ie.needsUpdate=q,ie.type=W}function ye(E){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function pt(E){let k=E.target;k.removeEventListener("dispose",pt),qe(k)}function qe(E){Vt(E),A.remove(E)}function Vt(E){let k=A.get(E).programs;k!==void 0&&(k.forEach(function(Q){te.releaseProgram(Q)}),E.isShaderMaterial&&te.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,Q,q,W,Ae){k===null&&(k=Tt);let Ie=W.isMesh&&W.matrixWorld.determinant()<0,Te=hn(E,k,Q,q,W);Y.setMaterial(q,Ie);let Ne=Q.index,Ge=1;if(q.wireframe===!0){if(Ne=H.getWireframeAttribute(Q),Ne===void 0)return;Ge=2}let at=Q.drawRange,ht=Q.attributes.position,He=at.start*Ge,Ut=(at.start+at.count)*Ge;Ae!==null&&(He=Math.max(He,Ae.start*Ge),Ut=Math.min(Ut,(Ae.start+Ae.count)*Ge)),Ne!==null?(He=Math.max(He,0),Ut=Math.min(Ut,Ne.count)):ht!=null&&(He=Math.max(He,0),Ut=Math.min(Ut,ht.count));let Jt=Ut-He;if(Jt<0||Jt===1/0)return;he.setup(W,q,Te,Q,Ne);let Kt,Nt=Ce;if(Ne!==null&&(Kt=Z.get(Ne),Nt=Qe,Nt.setIndex(Kt)),W.isMesh)q.wireframe===!0?(Y.setLineWidth(q.wireframeLinewidth*Xt()),Nt.setMode(L.LINES)):Nt.setMode(L.TRIANGLES);else if(W.isLine){let bn=q.linewidth;bn===void 0&&(bn=1),Y.setLineWidth(bn*Xt()),W.isLineSegments?Nt.setMode(L.LINES):W.isLineLoop?Nt.setMode(L.LINE_LOOP):Nt.setMode(L.LINE_STRIP)}else W.isPoints?Nt.setMode(L.POINTS):W.isSprite&&Nt.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(et.get("WEBGL_multi_draw"))Nt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let bn=W._multiDrawStarts,Re=W._multiDrawCounts,On=W._multiDrawCount,Et=Ne?Z.get(Ne).bytesPerElement:1,Qn=A.get(q).currentProgram.getUniforms();for(let fi=0;fi<On;fi++)Qn.setValue(L,"_gl_DrawID",fi),Nt.render(bn[fi]/Et,Re[fi])}else if(W.isInstancedMesh)Nt.renderInstances(He,Jt,W.count);else if(Q.isInstancedBufferGeometry){let bn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Re=Math.min(Q.instanceCount,bn);Nt.renderInstances(He,Jt,Re)}else Nt.render(He,Jt)};function Ct(E,k,Q){E.transparent===!0&&E.side===Wt&&E.forceSinglePass===!1?(E.side=wn,E.needsUpdate=!0,Dt(E,k,Q),E.side=ii,E.needsUpdate=!0,Dt(E,k,Q),E.side=Wt):Dt(E,k,Q)}this.compile=function(E,k,Q=null){Q===null&&(Q=E),M=le.get(Q),M.init(k),x.push(M),Q.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),E!==Q&&E.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights();let q=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Ae=W.material;if(Ae)if(Array.isArray(Ae))for(let Ie=0;Ie<Ae.length;Ie++){let Te=Ae[Ie];Ct(Te,Q,W),q.add(Te)}else Ct(Ae,Q,W),q.add(Ae)}),M=x.pop(),q},this.compileAsync=function(E,k,Q=null){let q=this.compile(E,k,Q);return new Promise(W=>{function Ae(){if(q.forEach(function(Ie){A.get(Ie).currentProgram.isReady()&&q.delete(Ie)}),q.size===0){W(E);return}setTimeout(Ae,10)}et.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let N=null;function $(E){N&&N(E)}function ce(){Se.stop()}function xe(){Se.start()}let Se=new ff;Se.setAnimationLoop($),typeof self<"u"&&Se.setContext(self),this.setAnimationLoop=function(E){N=E,de.setAnimationLoop(E),E===null?Se.stop():Se.start()},de.addEventListener("sessionstart",ce),de.addEventListener("sessionend",xe),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(E,k);let Q=de.enabled===!0&&de.isPresenting===!0,q=w!==null&&(P===null||Q)&&w.begin(R,P);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(k),k=de.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,k,P),M=le.get(E,x.length),M.init(k),M.state.textureUnits=v.getTextureUnits(),x.push(M),$e.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Le.setFromProjectionMatrix($e,ti,k.reversedDepth),Ze=this.localClippingEnabled,rt=pe.init(this.clippingPlanes,Ze),T=K.get(E,C.length),T.init(),C.push(T),de.enabled===!0&&de.isPresenting===!0){let Ie=R.xr.getDepthSensingMesh();Ie!==null&&je(Ie,k,-1/0,R.sortObjects)}je(E,k,0,R.sortObjects),T.finish(),R.sortObjects===!0&&T.sort(se,ge),xt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,xt&&oe.addToRenderList(T,E),this.info.render.frame++,rt===!0&&pe.beginShadows();let W=M.state.shadowsArray;if(ie.render(W,E,k),rt===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(q&&w.hasRenderPass())===!1){let Ie=T.opaque,Te=T.transmissive;if(M.setupLights(),k.isArrayCamera){let Ne=k.cameras;if(Te.length>0)for(let Ge=0,at=Ne.length;Ge<at;Ge++){let ht=Ne[Ge];St(Ie,Te,E,ht)}xt&&oe.render(E);for(let Ge=0,at=Ne.length;Ge<at;Ge++){let ht=Ne[Ge];Fe(T,E,ht,ht.viewport)}}else Te.length>0&&St(Ie,Te,E,k),xt&&oe.render(E),Fe(T,E,k)}P!==null&&X===0&&(v.updateMultisampleRenderTarget(P),v.updateRenderTargetMipmap(P)),q&&w.end(R),E.isScene===!0&&E.onAfterRender(R,E,k),he.resetDefaultState(),G=-1,D=null,x.pop(),x.length>0?(M=x[x.length-1],v.setTextureUnits(M.state.textureUnits),rt===!0&&pe.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,C.pop(),C.length>0?T=C[C.length-1]:T=null,U!==null&&U.renderEnd()};function je(E,k,Q,q){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLightProbeGrid)M.pushLightProbeGrid(E);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Le.intersectsSprite(E)){q&&Oe.setFromMatrixPosition(E.matrixWorld).applyMatrix4($e);let Ie=j.update(E),Te=E.material;Te.visible&&T.push(E,Ie,Te,Q,Oe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Le.intersectsObject(E))){let Ie=j.update(E),Te=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Oe.copy(E.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Oe.copy(Ie.boundingSphere.center)),Oe.applyMatrix4(E.matrixWorld).applyMatrix4($e)),Array.isArray(Te)){let Ne=Ie.groups;for(let Ge=0,at=Ne.length;Ge<at;Ge++){let ht=Ne[Ge],He=Te[ht.materialIndex];He&&He.visible&&T.push(E,Ie,He,Q,Oe.z,ht)}}else Te.visible&&T.push(E,Ie,Te,Q,Oe.z,null)}}let Ae=E.children;for(let Ie=0,Te=Ae.length;Ie<Te;Ie++)je(Ae[Ie],k,Q,q)}function Fe(E,k,Q,q){let{opaque:W,transmissive:Ae,transparent:Ie}=E;M.setupLightsView(Q),rt===!0&&pe.setGlobalState(R.clippingPlanes,Q),q&&Y.viewport(ee.copy(q)),W.length>0&&Xe(W,k,Q),Ae.length>0&&Xe(Ae,k,Q),Ie.length>0&&Xe(Ie,k,Q),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function St(E,k,Q,q){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let He=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new dn(1,1,{generateMipmaps:!0,type:He?Xn:Un,minFilter:zn,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Ae=M.state.transmissionRenderTarget[q.id],Ie=q.viewport||ee;Ae.setSize(Ie.z*R.transmissionResolutionScale,Ie.w*R.transmissionResolutionScale);let Te=R.getRenderTarget(),Ne=R.getActiveCubeFace(),Ge=R.getActiveMipmapLevel();R.setRenderTarget(Ae),R.getClearColor(ve),_e=R.getClearAlpha(),_e<1&&R.setClearColor(16777215,.5),R.clear(),xt&&oe.render(Q);let at=R.toneMapping;R.toneMapping=ui;let ht=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),rt===!0&&pe.setGlobalState(R.clippingPlanes,q),Xe(E,Q,q),v.updateMultisampleRenderTarget(Ae),v.updateRenderTargetMipmap(Ae),et.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Ut=0,Jt=k.length;Ut<Jt;Ut++){let Kt=k[Ut],{object:Nt,geometry:bn,material:Re,group:On}=Kt;if(Re.side===Wt&&Nt.layers.test(q.layers)){let Et=Re.side;Re.side=wn,Re.needsUpdate=!0,We(Nt,Q,q,bn,Re,On),Re.side=Et,Re.needsUpdate=!0,He=!0}}He===!0&&(v.updateMultisampleRenderTarget(Ae),v.updateRenderTargetMipmap(Ae))}R.setRenderTarget(Te,Ne,Ge),R.setClearColor(ve,_e),ht!==void 0&&(q.viewport=ht),R.toneMapping=at}function Xe(E,k,Q){let q=k.isScene===!0?k.overrideMaterial:null;for(let W=0,Ae=E.length;W<Ae;W++){let Ie=E[W],{object:Te,geometry:Ne,group:Ge}=Ie,at=Ie.material;at.allowOverride===!0&&q!==null&&(at=q),Te.layers.test(Q.layers)&&We(Te,k,Q,Ne,at,Ge)}}function We(E,k,Q,q,W,Ae){E.onBeforeRender(R,k,Q,q,W,Ae),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(R,k,Q,q,E,Ae),W.transparent===!0&&W.side===Wt&&W.forceSinglePass===!1?(W.side=wn,W.needsUpdate=!0,R.renderBufferDirect(Q,k,q,W,E,Ae),W.side=ii,W.needsUpdate=!0,R.renderBufferDirect(Q,k,q,W,E,Ae),W.side=Wt):R.renderBufferDirect(Q,k,q,W,E,Ae),E.onAfterRender(R,k,Q,q,W,Ae)}function Dt(E,k,Q){k.isScene!==!0&&(k=Tt);let q=A.get(E),W=M.state.lights,Ae=M.state.shadowsArray,Ie=W.state.version,Te=te.getParameters(E,W.state,Ae,k,Q,M.state.lightProbeGridArray),Ne=te.getProgramCacheKey(Te),Ge=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let at=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=O.get(E.envMap||q.environment,at),q.envMapRotation=q.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Ge===void 0&&(E.addEventListener("dispose",pt),Ge=new Map,q.programs=Ge);let ht=Ge.get(Ne);if(ht!==void 0){if(q.currentProgram===ht&&q.lightsStateVersion===Ie)return zt(E,Te),ht}else Te.uniforms=te.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,Q,Te),E.onBeforeCompile(Te,R),ht=te.acquireProgram(Te,Ne),Ge.set(Ne,ht),q.uniforms=Te.uniforms;let He=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(He.clippingPlanes=pe.uniform),zt(E,Te),q.needsLights=qt(E),q.lightsStateVersion=Ie,q.needsLights&&(He.ambientLightColor.value=W.state.ambient,He.lightProbe.value=W.state.probe,He.directionalLights.value=W.state.directional,He.directionalLightShadows.value=W.state.directionalShadow,He.spotLights.value=W.state.spot,He.spotLightShadows.value=W.state.spotShadow,He.rectAreaLights.value=W.state.rectArea,He.ltc_1.value=W.state.rectAreaLTC1,He.ltc_2.value=W.state.rectAreaLTC2,He.pointLights.value=W.state.point,He.pointLightShadows.value=W.state.pointShadow,He.hemisphereLights.value=W.state.hemi,He.directionalShadowMatrix.value=W.state.directionalShadowMatrix,He.spotLightMatrix.value=W.state.spotLightMatrix,He.spotLightMap.value=W.state.spotLightMap,He.pointShadowMatrix.value=W.state.pointShadowMatrix),q.lightProbeGrid=M.state.lightProbeGridArray.length>0,q.currentProgram=ht,q.uniformsList=null,ht}function ct(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Dr.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function zt(E,k){let Q=A.get(E);Q.outputColorSpace=k.outputColorSpace,Q.batching=k.batching,Q.batchingColor=k.batchingColor,Q.instancing=k.instancing,Q.instancingColor=k.instancingColor,Q.instancingMorph=k.instancingMorph,Q.skinning=k.skinning,Q.morphTargets=k.morphTargets,Q.morphNormals=k.morphNormals,Q.morphColors=k.morphColors,Q.morphTargetsCount=k.morphTargetsCount,Q.numClippingPlanes=k.numClippingPlanes,Q.numIntersection=k.numClipIntersection,Q.vertexAlphas=k.vertexAlphas,Q.vertexTangents=k.vertexTangents,Q.toneMapping=k.toneMapping}function $t(E,k){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;y.setFromMatrixPosition(k.matrixWorld);for(let Q=0,q=E.length;Q<q;Q++){let W=E[Q];if(W.texture!==null&&W.boundingBox.containsPoint(y))return W}return null}function hn(E,k,Q,q,W){k.isScene!==!0&&(k=Tt),v.resetTextureUnits();let Ae=k.fog,Ie=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,Te=P===null?R.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ut.workingColorSpace,Ne=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ge=O.get(q.envMap||Ie,Ne),at=q.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ht=!!Q.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),He=!!Q.morphAttributes.position,Ut=!!Q.morphAttributes.normal,Jt=!!Q.morphAttributes.color,Kt=ui;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Kt=R.toneMapping);let Nt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,bn=Nt!==void 0?Nt.length:0,Re=A.get(q),On=M.state.lights;if(rt===!0&&(Ze===!0||E!==D)){let Ot=E===D&&q.id===G;pe.setState(q,E,Ot)}let Et=!1;q.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==On.state.version||Re.outputColorSpace!==Te||W.isBatchedMesh&&Re.batching===!1||!W.isBatchedMesh&&Re.batching===!0||W.isBatchedMesh&&Re.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Re.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Re.instancing===!1||!W.isInstancedMesh&&Re.instancing===!0||W.isSkinnedMesh&&Re.skinning===!1||!W.isSkinnedMesh&&Re.skinning===!0||W.isInstancedMesh&&Re.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Re.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Re.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Re.instancingMorph===!1&&W.morphTexture!==null||Re.envMap!==Ge||q.fog===!0&&Re.fog!==Ae||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==pe.numPlanes||Re.numIntersection!==pe.numIntersection)||Re.vertexAlphas!==at||Re.vertexTangents!==ht||Re.morphTargets!==He||Re.morphNormals!==Ut||Re.morphColors!==Jt||Re.toneMapping!==Kt||Re.morphTargetsCount!==bn||!!Re.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(Et=!0):(Et=!0,Re.__version=q.version);let Qn=Re.currentProgram;Et===!0&&(Qn=Dt(q,k,W),U&&q.isNodeMaterial&&U.onUpdateProgram(q,Qn,Re));let fi=!1,Wi=!1,Qs=!1,Pt=Qn.getUniforms(),Yt=Re.uniforms;if(Y.useProgram(Qn.program)&&(fi=!0,Wi=!0,Qs=!0),q.id!==G&&(G=q.id,Wi=!0),Re.needsLights){let Ot=$t(M.state.lightProbeGridArray,W);Re.lightProbeGrid!==Ot&&(Re.lightProbeGrid=Ot,Wi=!0)}if(fi||D!==E){Y.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Pt.setValue(L,"projectionMatrix",E.projectionMatrix),Pt.setValue(L,"viewMatrix",E.matrixWorldInverse);let Ki=Pt.map.cameraPosition;Ki!==void 0&&Ki.setValue(L,ot.setFromMatrixPosition(E.matrixWorld)),vt.logarithmicDepthBuffer&&Pt.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Pt.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),D!==E&&(D=E,Wi=!0,Qs=!0)}if(Re.needsLights&&(On.state.directionalShadowMap.length>0&&Pt.setValue(L,"directionalShadowMap",On.state.directionalShadowMap,v),On.state.spotShadowMap.length>0&&Pt.setValue(L,"spotShadowMap",On.state.spotShadowMap,v),On.state.pointShadowMap.length>0&&Pt.setValue(L,"pointShadowMap",On.state.pointShadowMap,v)),W.isSkinnedMesh){Pt.setOptional(L,W,"bindMatrix"),Pt.setOptional(L,W,"bindMatrixInverse");let Ot=W.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),Pt.setValue(L,"boneTexture",Ot.boneTexture,v))}W.isBatchedMesh&&(Pt.setOptional(L,W,"batchingTexture"),Pt.setValue(L,"batchingTexture",W._matricesTexture,v),Pt.setOptional(L,W,"batchingIdTexture"),Pt.setValue(L,"batchingIdTexture",W._indirectTexture,v),Pt.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&Pt.setValue(L,"batchingColorTexture",W._colorsTexture,v));let qi=Q.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&we.update(W,Q,Qn),(Wi||Re.receiveShadow!==W.receiveShadow)&&(Re.receiveShadow=W.receiveShadow,Pt.setValue(L,"receiveShadow",W.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(Yt.envMapIntensity.value=k.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=Vx()),Wi){if(Pt.setValue(L,"toneMappingExposure",R.toneMappingExposure),Re.needsLights&&kr(Yt,Qs),Ae&&q.fog===!0&&z.refreshFogUniforms(Yt,Ae),z.refreshMaterialUniforms(Yt,q,Pe,st,M.state.transmissionRenderTarget[E.id]),Re.needsLights&&Re.lightProbeGrid){let Ot=Re.lightProbeGrid;Yt.probesSH.value=Ot.texture,Yt.probesMin.value.copy(Ot.boundingBox.min),Yt.probesMax.value.copy(Ot.boundingBox.max),Yt.probesResolution.value.copy(Ot.resolution)}Dr.upload(L,ct(Re),Yt,v)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Dr.upload(L,ct(Re),Yt,v),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Pt.setValue(L,"center",W.center),Pt.setValue(L,"modelViewMatrix",W.modelViewMatrix),Pt.setValue(L,"normalMatrix",W.normalMatrix),Pt.setValue(L,"modelMatrix",W.matrixWorld),q.uniformsGroups!==void 0){let Ot=q.uniformsGroups;for(let Ki=0,Ws=Ot.length;Ki<Ws;Ki++){let gu=Ot[Ki];J.update(gu,Qn),J.bind(gu,Qn)}}return Qn}function kr(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function qt(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,k,Q){let q=A.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),A.get(E.texture).__webglTexture=k,A.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Q,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let Q=A.get(E);Q.__webglFramebuffer=k,Q.__useDefaultFramebuffer=k===void 0};let Pn=L.createFramebuffer();this.setRenderTarget=function(E,k=0,Q=0){P=E,V=k,X=Q;let q=null,W=!1,Ae=!1;if(E){let Te=A.get(E);if(Te.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(L.FRAMEBUFFER,Te.__webglFramebuffer),ee.copy(E.viewport),ae.copy(E.scissor),fe=E.scissorTest,Y.viewport(ee),Y.scissor(ae),Y.setScissorTest(fe),G=-1;return}else if(Te.__webglFramebuffer===void 0)v.setupRenderTarget(E);else if(Te.__hasExternalTextures)v.rebindTextures(E,A.get(E.texture).__webglTexture,A.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let at=E.depthTexture;if(Te.__boundDepthTexture!==at){if(at!==null&&A.has(at)&&(E.width!==at.image.width||E.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");v.setupDepthRenderbuffer(E)}}let Ne=E.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Ae=!0);let Ge=A.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ge[k])?q=Ge[k][Q]:q=Ge[k],W=!0):E.samples>0&&v.useMultisampledRTT(E)===!1?q=A.get(E).__webglMultisampledFramebuffer:Array.isArray(Ge)?q=Ge[Q]:q=Ge,ee.copy(E.viewport),ae.copy(E.scissor),fe=E.scissorTest}else ee.copy(ue).multiplyScalar(Pe).floor(),ae.copy(De).multiplyScalar(Pe).floor(),fe=ze;if(Q!==0&&(q=Pn),Y.bindFramebuffer(L.FRAMEBUFFER,q)&&Y.drawBuffers(E,q),Y.viewport(ee),Y.scissor(ae),Y.setScissorTest(fe),W){let Te=A.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,Te.__webglTexture,Q)}else if(Ae){let Te=k;for(let Ne=0;Ne<E.textures.length;Ne++){let Ge=A.get(E.textures[Ne]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ne,Ge.__webglTexture,Q,Te)}}else if(E!==null&&Q!==0){let Te=A.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Te.__webglTexture,Q)}G=-1},this.readRenderTargetPixels=function(E,k,Q,q,W,Ae,Ie,Te=0){if(!(E&&E.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=A.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ne=Ne[Ie]),Ne){Y.bindFramebuffer(L.FRAMEBUFFER,Ne);try{let Ge=E.textures[Te],at=Ge.format,ht=Ge.type;if(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Te),!vt.textureFormatReadable(at)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(ht)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-q&&Q>=0&&Q<=E.height-W&&L.readPixels(k,Q,q,W,B.convert(at),B.convert(ht),Ae)}finally{let Ge=P!==null?A.get(P).__webglFramebuffer:null;Y.bindFramebuffer(L.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(E,k,Q,q,W,Ae,Ie,Te=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=A.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ne=Ne[Ie]),Ne)if(k>=0&&k<=E.width-q&&Q>=0&&Q<=E.height-W){Y.bindFramebuffer(L.FRAMEBUFFER,Ne);let Ge=E.textures[Te],at=Ge.format,ht=Ge.type;if(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Te),!vt.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,He),L.bufferData(L.PIXEL_PACK_BUFFER,Ae.byteLength,L.STREAM_READ),L.readPixels(k,Q,q,W,B.convert(at),B.convert(ht),0);let Ut=P!==null?A.get(P).__webglFramebuffer:null;Y.bindFramebuffer(L.FRAMEBUFFER,Ut);let Jt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await kd(L,Jt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,He),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ae),L.deleteBuffer(He),L.deleteSync(Jt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,Q=0){let q=Math.pow(2,-Q),W=Math.floor(E.image.width*q),Ae=Math.floor(E.image.height*q),Ie=k!==null?k.x:0,Te=k!==null?k.y:0;v.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,Q,0,0,Ie,Te,W,Ae),Y.unbindTexture()};let Ln=L.createFramebuffer(),un=L.createFramebuffer();this.copyTextureToTexture=function(E,k,Q=null,q=null,W=0,Ae=0){let Ie,Te,Ne,Ge,at,ht,He,Ut,Jt,Kt=E.isCompressedTexture?E.mipmaps[Ae]:E.image;if(Q!==null)Ie=Q.max.x-Q.min.x,Te=Q.max.y-Q.min.y,Ne=Q.isBox3?Q.max.z-Q.min.z:1,Ge=Q.min.x,at=Q.min.y,ht=Q.isBox3?Q.min.z:0;else{let Yt=Math.pow(2,-W);Ie=Math.floor(Kt.width*Yt),Te=Math.floor(Kt.height*Yt),E.isDataArrayTexture?Ne=Kt.depth:E.isData3DTexture?Ne=Math.floor(Kt.depth*Yt):Ne=1,Ge=0,at=0,ht=0}q!==null?(He=q.x,Ut=q.y,Jt=q.z):(He=0,Ut=0,Jt=0);let Nt=B.convert(k.format),bn=B.convert(k.type),Re;k.isData3DTexture?(v.setTexture3D(k,0),Re=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(v.setTexture2DArray(k,0),Re=L.TEXTURE_2D_ARRAY):(v.setTexture2D(k,0),Re=L.TEXTURE_2D),Y.activeTexture(L.TEXTURE0),Y.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),Y.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Y.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let On=Y.getParameter(L.UNPACK_ROW_LENGTH),Et=Y.getParameter(L.UNPACK_IMAGE_HEIGHT),Qn=Y.getParameter(L.UNPACK_SKIP_PIXELS),fi=Y.getParameter(L.UNPACK_SKIP_ROWS),Wi=Y.getParameter(L.UNPACK_SKIP_IMAGES);Y.pixelStorei(L.UNPACK_ROW_LENGTH,Kt.width),Y.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Kt.height),Y.pixelStorei(L.UNPACK_SKIP_PIXELS,Ge),Y.pixelStorei(L.UNPACK_SKIP_ROWS,at),Y.pixelStorei(L.UNPACK_SKIP_IMAGES,ht);let Qs=E.isDataArrayTexture||E.isData3DTexture,Pt=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let Yt=A.get(E),qi=A.get(k),Ot=A.get(Yt.__renderTarget),Ki=A.get(qi.__renderTarget);Y.bindFramebuffer(L.READ_FRAMEBUFFER,Ot.__webglFramebuffer),Y.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ki.__webglFramebuffer);for(let Ws=0;Ws<Ne;Ws++)Qs&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,A.get(E).__webglTexture,W,ht+Ws),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,A.get(k).__webglTexture,Ae,Jt+Ws)),L.blitFramebuffer(Ge,at,Ie,Te,He,Ut,Ie,Te,L.DEPTH_BUFFER_BIT,L.NEAREST);Y.bindFramebuffer(L.READ_FRAMEBUFFER,null),Y.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||A.has(E)){let Yt=A.get(E),qi=A.get(k);Y.bindFramebuffer(L.READ_FRAMEBUFFER,Ln),Y.bindFramebuffer(L.DRAW_FRAMEBUFFER,un);for(let Ot=0;Ot<Ne;Ot++)Qs?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Yt.__webglTexture,W,ht+Ot):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Yt.__webglTexture,W),Pt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qi.__webglTexture,Ae,Jt+Ot):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,qi.__webglTexture,Ae),W!==0?L.blitFramebuffer(Ge,at,Ie,Te,He,Ut,Ie,Te,L.COLOR_BUFFER_BIT,L.NEAREST):Pt?L.copyTexSubImage3D(Re,Ae,He,Ut,Jt+Ot,Ge,at,Ie,Te):L.copyTexSubImage2D(Re,Ae,He,Ut,Ge,at,Ie,Te);Y.bindFramebuffer(L.READ_FRAMEBUFFER,null),Y.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Pt?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Re,Ae,He,Ut,Jt,Ie,Te,Ne,Nt,bn,Kt.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(Re,Ae,He,Ut,Jt,Ie,Te,Ne,Nt,Kt.data):L.texSubImage3D(Re,Ae,He,Ut,Jt,Ie,Te,Ne,Nt,bn,Kt):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ae,He,Ut,Ie,Te,Nt,bn,Kt.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ae,He,Ut,Kt.width,Kt.height,Nt,Kt.data):L.texSubImage2D(L.TEXTURE_2D,Ae,He,Ut,Ie,Te,Nt,bn,Kt);Y.pixelStorei(L.UNPACK_ROW_LENGTH,On),Y.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Et),Y.pixelStorei(L.UNPACK_SKIP_PIXELS,Qn),Y.pixelStorei(L.UNPACK_SKIP_ROWS,fi),Y.pixelStorei(L.UNPACK_SKIP_IMAGES,Wi),Ae===0&&k.generateMipmaps&&L.generateMipmap(Re),Y.unbindTexture()},this.initRenderTarget=function(E){A.get(E).__webglFramebuffer===void 0&&v.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?v.setTextureCube(E,0):E.isData3DTexture?v.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?v.setTexture2DArray(E,0):v.setTexture2D(E,0),Y.unbindTexture()},this.resetState=function(){V=0,X=0,P=null,Y.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};function Eh(i,e){if(e===eh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ir||e===wa){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ir)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function _f(i){let e=new Map,t=new Map,n=i.clone();return yf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function yf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)yf(i.children[n],e.children[n],t)}var Gc=class extends yi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ih(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new zc(t,ft.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new zc(t,ft.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ki.extractUrlBase(e);a=ki.resolveURL(l,this.path)}else a=ki.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Er(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Af){try{a[ft.KHR_BINARY_GLTF]=new Qh(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new jh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ft.KHR_MATERIALS_UNLIT:a[u]=new Ch;break;case ft.KHR_DRACO_MESH_COMPRESSION:a[u]=new Wh(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:a[u]=new qh;break;case ft.KHR_MESH_QUANTIZATION:a[u]=new Kh;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Qx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Zt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},wh=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ue(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Tn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new hi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ga(h),l.distance=u;break;case"spot":l=new ma(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ti(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Ch=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return oi}extendParams(e,t,n){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Tn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ht))}return Promise.all(s)}},Rh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ih=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ye(r,r)}return Promise.all(s)}},Fh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Dh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Bh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Tn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ht)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Uh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Nh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(r[0],r[1],r[2],Tn),Promise.all(s)}},Ph=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Lh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(r[0],r[1],r[2],Tn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ht)),Promise.all(s)}},Oh=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},kh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Gh=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},zh=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Hh=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},zc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Vh=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Jn.TRIANGLES&&l.mode!==Jn.TRIANGLE_STRIP&&l.mode!==Jn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let _=new Ve,m=new F,p=new Mt,b=new F(1,1,1),S=new xi(g.geometry,g.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&b.fromBufferAttribute(c.SCALE,y),S.setMatrixAt(y,_.compose(m,p,b));for(let y in c)if(y==="_COLOR_0"){let T=c[y];S.instanceColor=new bi(T.array,T.itemSize,T.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);kt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Af="glTF",Fa=12,Sf={JSON:1313821514,BIN:5130562},Qh=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Fa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Af)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Fa,r=new DataView(e,Fa),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Sf.JSON){let l=new Uint8Array(e,Fa+a,o);this.content=n.decode(l)}else if(c===Sf.BIN){let l=Fa+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Jh[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Jh[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Ur[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}u(f)},o,l,Tn,d)})})}},qh=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Kh=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},Hc=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,_=g-l,m=-2*f+3*d,p=f-d,b=1-m,S=p-d+u;for(let y=0;y!==o;y++){let T=a[_+y+o],M=a[_+y+c]*h,C=a[g+y+o],x=a[g+y]*h;r[y]=b*T+S*M+m*C+p*x}return r}},Wx=new Mt,Xh=class extends Hc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Wx.fromArray(r).normalize().toArray(r),r}},Jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ur={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ef={9728:jt,9729:_t,9984:Wo,9985:wr,9986:Ls,9987:zn},Mf={33071:Kn,33648:or,10497:si},Mh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Jh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ds={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qx={CUBICSPLINE:void 0,LINEAR:ws,STEP:As},Th={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Kx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new An({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ii})),i.DefaultMaterial}function zs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ti(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Xx(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Jx(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Yx(i){let e,t=i.extensions&&i.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ah(t.attributes):e=i.indices+":"+Ah(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ah(i.targets[n]);return e}function Ah(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Yh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function jx(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Zx=new Ve,jh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Qx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new da(this.options.manager):this.textureLoader=new ba(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Er(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return zs(r,o,s),Ti(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ki.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Mh[s.type],o=Ur[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Qt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Mh[s.type],l=Ur[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(f&&f!==u){let p=Math.floor(d/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=t.cache.get(b);S||(_=new l(o,p*f,s.count*f/h),S=new mr(_,f/h),t.cache.add(b,S)),m=new gr(S,c,d%f/h,g)}else o===null?_=new l(s.count*c):_=new l(o,d,s.count*c),m=new Qt(_,c,g);if(s.sparse!==void 0){let p=Mh.SCALAR,b=Ur[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,T=new b(a[1],S,s.sparse.count*p),M=new l(a[2],y,s.sparse.count*c);o!==null&&(m=new Qt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,x=T.length;C<x;C++){let w=T[C];if(m.setX(w,M[C*c]),c>=2&&m.setY(w,M[C*c+1]),c>=3&&m.setZ(w,M[C*c+2]),c>=4&&m.setW(w,M[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Ef[d.magFilter]||_t,h.minFilter=Ef[d.minFilter]||zn,h.wrapS=Mf[d.wrapS]||si,h.wrapT=Mf[d.wrapT]||si,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==jt&&h.minFilter!==_t,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new on(_);m.needsUpdate=!0,d(m)}),t.load(ki.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Ti(u,a),u.userData.mimeType=a.mimeType||jx(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new vr,Dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new xr,Dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return An}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ft.KHR_MATERIALS_UNLIT]){let u=s[ft.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ue(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Tn),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Ht)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Wt);let h=r.alphaMode||Th.OPAQUE;if(h===Th.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Th.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==oi&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ye(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==oi&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==oi){let u=r.emissiveFactor;o.emissive=new Ue().setRGB(u[0],u[1],u[2],Tn)}return r.emissiveTexture!==void 0&&a!==oi&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ht)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ti(u,r),t.associations.set(u,{materials:e}),r.extensions&&zs(s,u,r),u})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Tf(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Yx(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Tf(new Gt,l,t),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Kx(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],m=a[f],p,b=l[f];if(m.mode===Jn.TRIANGLES||m.mode===Jn.TRIANGLE_STRIP||m.mode===Jn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ia(_,b):new At(_,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Jn.TRIANGLE_STRIP?p.geometry=Eh(p.geometry,wa):m.mode===Jn.TRIANGLE_FAN&&(p.geometry=Eh(p.geometry,Ir));else if(m.mode===Jn.LINES)p=new ra(_,b);else if(m.mode===Jn.LINE_STRIP)p=new Rs(_,b);else if(m.mode===Jn.LINE_LOOP)p=new aa(_,b);else if(m.mode===Jn.POINTS)p=new Is(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Jx(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ti(p,r),m.extensions&&zs(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&zs(s,u[0],r),u[0];let d=new In;r.extensions&&zs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new tn(it.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new as(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ti(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Ve;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new sa(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],_=f.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let S=0,y=d.length;S<y;S++){let T=d[S],M=f[S],C=g[S],x=_[S],w=m[S];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let R=n._createAnimationTracks(T,M,C,x,w);if(R)for(let I=0;I<R.length;I++)p.push(R[I])}let b=new ss(r,void 0,p);return Ti(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Zx)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,g=u[0];h.pivot=new F().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new br:l.length>1?h=new In:l.length===1?h=l[0]:h=new kt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ti(h,r),r.extensions&&zs(n,h,r),r.matrix!==void 0){let u=new Ve;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new In;n.name&&(r.name=s.createUniqueName(n.name)),Ti(r,n),n.extensions&&zs(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?r.add(_f(d)):r.add(d)}let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Dn||d instanceof on)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}ds[r.path]===ds.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(ds[r.path]){case ds.weights:h=_i;break;case ds.rotation:h=ci;break;case ds.translation:case ds.scale:h=li;break;default:n.itemSize===1?h=_i:h=li;break}let u=s.interpolation!==void 0?qx[s.interpolation]:ws,d=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let _=new h(c[f]+"."+ds[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Yh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ci?Xh:Hc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function $x(i,e,t){let n=e.attributes,s=new fn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),o.normalized){let h=Yh(Ur[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,c=new F;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=Yh(Ur[d.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Fn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Tf(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Jh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ut.workingColorSpace!==Tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Ti(i,e),$x(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Xx(i,e.targets,t):i})}var wf=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var b=new Uint8Array(p.length),S=0;S<p.length;++S){var y=p.charCodeAt(S);b[S]=y>96?y-97:y>64?y-39:y+4}for(var T=0,S=0;S<p.length;++S)b[T++]=b[S]<60?n[b[S]]:(b[S]-60)*64+b[++S];return b.buffer.slice(0,T)}function c(p,b,S,y,T,M,C){var x=p.exports.sbrk,w=y+3&-4,R=x(w*T),I=x(M.length),U=new Uint8Array(p.exports.memory.buffer);U.set(M,I);var V=b(R,y,T,I,M.length);if(V==0&&C&&C(R,w,T),S.set(U.subarray(R,R+y*T)),x(R-x(0)),V!=0)throw new Error("Malformed buffer data: "+V)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(S){var y=S.data;b.pending-=y.count,b.requests[y.id][y.action](y.value),delete b.requests[y.id]},b}function g(p){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),S=new Blob([b],{type:"text/javascript"}),y=URL.createObjectURL(S),T=u.length;T<p;++T)u[T]=f(y);for(var T=p;T<u.length;++T)u[T].object.postMessage({});u.length=p,URL.revokeObjectURL(y)}function _(p,b,S,y,T){for(var M=u[0],C=1;C<u.length;++C)u[C].pending<M.pending&&(M=u[C]);return new Promise(function(x,w){var R=new Uint8Array(S),I=++d;M.pending+=p,M.requests[I]={resolve:x,reject:w},M.object.postMessage({id:I,count:p,size:b,source:R,mode:y,filter:T},[R.buffer])})}function m(p){var b=p.data;self.ready.then(function(S){if(!b.id)return self.close();try{var y=new Uint8Array(b.count*b.size);c(S,S.exports[b.mode],y,b.count,b.size,b.source,S.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:y},[y.buffer])}catch(T){self.postMessage({id:b.id,count:b.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,b,S,y,T){c(r,r.exports.meshopt_decodeVertexBuffer,p,b,S,y,r.exports[l[T]])},decodeIndexBuffer:function(p,b,S,y){c(r,r.exports.meshopt_decodeIndexBuffer,p,b,S,y)},decodeIndexSequence:function(p,b,S,y){c(r,r.exports.meshopt_decodeIndexSequence,p,b,S,y)},decodeGltfBuffer:function(p,b,S,y,T,M){c(r,r.exports[h[T]],p,b,S,y,r.exports[l[M]])},decodeGltfBufferAsync:function(p,b,S,y,T){return u.length>0?_(p,b,S,h[y],l[T]):a.then(function(){var M=new Uint8Array(p*b);return c(r,r.exports[h[y]],M,p,b,S,r.exports[l[T]]),M})}}})();var Nr=class i extends At{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Ue(t.color):new Ue(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new qn,u=new F,d=new F,f=new F,g=new Ve,_=new F(0,0,-1),m=new yt,p=new F,b=new F,S=new yt,y=new Ve,T=new dn(r,a,{samples:l,type:Xn}),M=new pn({name:c.name!==void 0?c.name:"unspecified",uniforms:ks.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});M.uniforms.tDiffuse.value=T.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=y,this.material=M,this.onBeforeRender=function(C,x,w){let R=this._getReflectionCamera(w);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(w.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),g.extractRotation(w.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(f),b.subVectors(d,_),b.reflect(u).negate(),b.add(d),R.position.copy(p),R.up.set(0,1,0),R.up.applyMatrix4(g),R.up.reflect(u),R.lookAt(b),R.far=w.far,R.updateMatrixWorld(),R.projectionMatrix.copy(w.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(R.projectionMatrix),y.multiply(R.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(R.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let U=R.projectionMatrix;R.isOrthographicCamera?(S.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],S.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],S.z=-w.far,S.w=1):(S.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],S.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],S.z=-1,S.w=(1+U.elements[10])/U.elements[14]),m.multiplyScalar(2/m.dot(S)),U.elements[2]=m.x,U.elements[6]=m.y,R.isOrthographicCamera?(U.elements[10]=m.z-o,U.elements[14]=m.w-1):(U.elements[10]=m.z+1-o,U.elements[14]=m.w),n.visible=!1;let V=C.getRenderTarget(),X=C.xr.enabled,P=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(T),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(x,R),C.xr.enabled=X,C.shadowMap.autoUpdate=P,C.setRenderTarget(V);let G=w.viewport;G!==void 0&&C.state.viewport(G),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()},this._getReflectionCamera=function(C){let x=this._reflectionCameras.get(C);return x===void 0&&(x=C.clone(),this._reflectionCameras.set(C,x)),x}}};Nr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var{lerp:Hs}=it,En=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let i=0;i<256;i++)En[256+i]=En[i];function Zh(i){return i*i*i*(i*(i*6-15)+10)}function fs(i,e,t,n){let s=i&15,r=s<8?e:t,a=s<4?t:s==12||s==14?e:n;return((s&1)==0?r:-r)+((s&2)==0?a:-a)}var Vc=class{noise(e,t,n){let s=Math.floor(e),r=Math.floor(t),a=Math.floor(n),o=s&255,c=r&255,l=a&255;e-=s,t-=r,n-=a;let h=e-1,u=t-1,d=n-1,f=Zh(e),g=Zh(t),_=Zh(n),m=En[o]+c,p=En[m]+l,b=En[m+1]+l,S=En[o+1]+c,y=En[S]+l,T=En[S+1]+l;return Hs(Hs(Hs(fs(En[p],e,t,n),fs(En[y],h,t,n),f),Hs(fs(En[b],e,u,n),fs(En[T],h,u,n),f),g),Hs(Hs(fs(En[p+1],e,t,d),fs(En[y+1],h,t,d),f),Hs(fs(En[b+1],e,u,d),fs(En[T+1],h,u,d),f),g),_)}};function Cf(i,e,t,n=!1,s=!1,r=!1,a){let o=new Map,c="",l=0,h=0,u=0,d=0,f=Math.max(1,e.clientWidth),g=Math.max(1,e.clientHeight),_=.88,m=Math.PI*2,p=!1,b=0,S=a?.74:.65,y=new Mt,T=new Mt,M=i.position.clone().normalize(),C=i.up.clone(),x=new xa;a&&x.setFromVector3(a.position.clone().sub(a.target));let w=x.phi,R=w,I=new F,U=new Mt,V=1100,X=null,P=!1,G=i.position.length(),D=G,ee=G,ae=12,fe=e.style.touchAction,ve=new F,_e=new Mt;e.style.touchAction="none";let tt=new Us;function st(Y,ke){let A=Math.sqrt(Y*Y+ke*ke);if(A<1e-6)return;ve.set(-ke/A,-Y/A,0),s&&ve.applyQuaternion(i.quaternion);let v=A*m;_e.setFromAxisAngle(ve,v),t.quaternion.premultiply(_e).normalize()}function Pe(Y){X!==null||Y.button!==0||o.size>=2||o.size&&(c!=="touch"||Y.pointerType!=="touch")||(c=Y.pointerType,o.set(Y.pointerId,{x:Y.clientX,y:Y.clientY,time:Y.timeStamp}),l=h=0,o.size===2&&(u=d=0),p=!1,e.setPointerCapture(Y.pointerId))}function se(Y){return it.clamp(Y,ae,Math.max(55,ee*1.65))}function ge(Y){let ke=o.get(Y.pointerId);if(!ke)return;let A=Y.clientX,v=Y.clientY;if(o.size===2&&a)l=h=0;else if(o.size===2){let O=Array.from(o.values()).find(j=>j!==ke),Z=Math.max(8,Math.hypot(ke.x-O.x,ke.y-O.y)),H=Math.max(8,Math.hypot(A-O.x,v-O.y));D=se(D*Z/H)}else if(P){let O=(v-ke.y)/g;R=it.clamp(R+O*1.55,w-.27,w+.16)}else{let O=a?f:Math.max(1,e.clientWidth),Z=a?g:Math.max(1,e.clientHeight),H=c==="touch",j=(A-ke.x)/(H?O*1.35:O),te=(v-ke.y)/Z;if(a){u+=j,d+=te;let z=Math.max(4,Y.timeStamp-ke.time),K=1-Math.exp(-z/24),le=(H?.53:.81)*16.67/z;l+=(it.clamp(j*le,-.035,.035)-l)*K,h+=(it.clamp(te*le,-.035,.035)-h)*K}else st(j,te),l=H?it.clamp(j*.46,-.035,.035):j,h=H?it.clamp(te*.46,-.035,.035):te}ke.x=A,ke.y=v,ke.time=Y.timeStamp}function ue(Y){let ke=o.size===2,A=o.get(Y.pointerId)?.time;o.delete(Y.pointerId)&&(o.size||(c=""),(ke||Y.type!=="pointerup"||a&&A!==void 0&&Y.timeStamp-A>85)&&(l=h=0))}function De(Y){if(Y.preventDefault(),a)return;let ke=Y.deltaMode===1?16:Y.deltaMode===2?e.clientHeight:1;D=se(D+Y.deltaY*ke*.04)}e.addEventListener("pointerdown",Pe),e.addEventListener("pointermove",ge),e.addEventListener("pointerup",ue),e.addEventListener("pointercancel",ue),e.addEventListener("lostpointercapture",ue),e.addEventListener("wheel",De,{passive:!1});function ze(Y){y.copy(t.quaternion),T.copy(Y),b=0,p=!a||y.angleTo(T)>1e-4,l=h=0,u=d=0}function Le(Y){I.copy(i.position),U.copy(i.quaternion),X=performance.now(),P=Y,Y?i.up.set(0,1,0):i.up.copy(C);for(let ke of o.keys())e.hasPointerCapture(ke)&&e.releasePointerCapture(ke);o.clear(),c=""}function rt(Y){P&&Le(!1),ze(Y)}function Ze(){rt(new Mt),s&&(D=ee)}function $e(){rt(new Mt().setFromAxisAngle(new F(1,0,0),Math.PI)),s&&(D=ee)}function ot(){let Y=new Mt;s||Y.setFromEuler(new ai(-.28,.25,0)),rt(Y),D=ee}function Oe(){let Y=new F(0,1,0).applyQuaternion(t.quaternion).dot(M)<0,ke=new Mt().setFromAxisAngle(new F(1,0,0),(Y?Math.PI:0)-.64);rt(ke),s&&(D=Math.max(ee,22))}function Tt(){let Y=new F(0,1,0).applyQuaternion(t.quaternion).dot(M)<0;rt(new Mt().setFromAxisAngle(new F(1,0,0),(Y?Math.PI:0)-1.34)),s&&(D=Math.max(ee,23))}function xt(){!a||P||(x.phi=R=w,Le(!0),ze(new Mt))}function Xt(){a&&(i.position.setFromSpherical(x).multiplyScalar(Math.max(1,1.2/i.aspect)).add(a.target),i.lookAt(a.target))}function L(Y){f=Math.max(1,e.clientWidth),g=Math.max(1,e.clientHeight);let ke=Y/ee;ee=Y,G=se(G*ke),D=se(D*ke),X===null&&(P?Xt():i.position.copy(M).multiplyScalar(G))}function wt(){let Y=tt.getDelta(),ke=Math.min(Y,.05),A=r?Math.min(Y,.12)*60:1,v=u!==0||d!==0;if(v&&(st(u,d),u=d=0),p){b+=(n?Y:ke)/S,b>=1&&(b=1,p=!1);let O=a?it.smootherstep(b,0,1):b<.5?2*b*b:-1+(4-2*b)*b;t.quaternion.slerpQuaternions(y,T,O)}else if(!v&&o.size===0&&(Math.abs(l)>1e-5||Math.abs(h)>1e-5)){let O=Math.pow(_,A),Z=r?(1-O)/(1-_):1;st(l*Z,h*Z),l*=O,h*=O}if(P?(x.phi=it.damp(x.phi,R,19,Math.min(Y,.12)),Math.abs(R-x.phi)<.001&&(x.phi=R),Xt()):(G+=(D-G)*(r?1-Math.pow(.9,A):.1),r&&Math.abs(D-G)<.012&&(G=D),i.position.copy(M).multiplyScalar(G),i.lookAt(0,0,0)),X!==null){let O=Math.min(1,(performance.now()-X)/V);if(O>=1)X=null;else{let Z=O*O*(3-2*O);i.position.lerp(I,1-Z),i.quaternion.slerp(U,1-Z)}}}function et(){return X!==null?!0:P?o.size>0||Math.abs(R-x.phi)>.001:o.size>0||p||u!==0||d!==0||Math.abs(l)>42e-5||Math.abs(h)>42e-5||Math.abs(D-G)>.035}function vt(){e.removeEventListener("pointerdown",Pe),e.removeEventListener("pointermove",ge),e.removeEventListener("pointerup",ue),e.removeEventListener("pointercancel",ue),e.removeEventListener("lostpointercapture",ue),e.removeEventListener("wheel",De);for(let Y of o.keys())e.hasPointerCapture(Y)&&e.releasePointerCapture(Y);o.clear(),e.style.touchAction=fe}return{update:wt,isMoving:et,dispose:vt,resize:L,viewFront:Ze,viewBack:$e,resetView:ot,viewRelief:Oe,viewProfile:Tt,viewDetail:xt,isDetailView:()=>P,isCameraTransitioning:()=>X!==null}}var $h={wechatId:"Guzhivi",qrImage:"data:image/png;base64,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",qrModules:["111111101111111111101001001111111","100000101011110010100111101000001","101110100111100101001001001011101","101110101010001010011010001011101","101110100101001000001110001011101","100000100010011000111010101000001","111111101010101010101010101111111","000000001000000001101000100000000","101101110111111000110101001001011","011111010000000110110101001101101","000100100100101011000101100111011","000000011011011110111000110101011","001111101111000100110000100111001","001110010101110011100010110100110","110011111111111111000010001000000","110001000110100010111110111101100","000001110110010110111110011010100","011000000011000001001101101011011","111011100101100111001110010110110","001010011001111000010010110010000","010100100101100100101110100001110","101000001111001101100111000000101","000111100110000011000011011001111","011011000001111010010011100111010","101110100010001100000001111110000","000000001010011011010000100011001","111111101001011010011001101010000","100000101010110000010101100011111","101110100111001001001001111110110","101110101110101000111110110100001","101110101010110000010011001100000","100000100100001111010001000110001","111111101010110111100101011011100"]};var Rf=["111111101001001111111","100000101110101000001","101110101111101011101","101110100010101011101","101110101110101011101","100000100101101000001","111111101010101111111","000000000101100000000","100111111110110010111","100000010010110110000","101010101010001111101","101101010001010001000","111101101100010000010","000000001010110010010","111111101100100010110","100000101100111000001","101110101101111001100","101110101111111001000","101110100111101010111","100000100111000010010","111111101100001010010"];function tv(){let e=Rf.length+8,t=Rf.flatMap((s,r)=>Array.from(s,(a,o)=>a==="1"?`M${o+4} ${r+4}h1v1h-1z`:"")).join(""),n=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${e}" shape-rendering="crispEdges"><path fill="white" d="M0 0h${e}v${e}H0z"/><path fill="black" d="${t}"/></svg>`;return`data:image/svg+xml,${encodeURIComponent(n)}`}var nu=$h,Qc=nu.wechatId?.trim()||"",tu=nu.phone?.trim()||"",If=tu.replace(/[\s()-]/g,""),Ff=$h.qrImage.trim(),eu=/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/.test(Ff)?Ff:null,zi={value:Qc||tu||"+86 138 0013 8000",label:Qc?"\u5FAE\u4FE1\u53F7":tu?"\u7535\u8BDD\u53F7\u7801":"\u793A\u4F8B\u53F7\u7801",dialHref:!Qc&&/^\+?\d{3,15}$/.test(If)?`tel:${If}`:null,instruction:eu?Qc?"\u7528\u5FAE\u4FE1\u626B\u4E00\u626B\uFF0C\u6DFB\u52A0\u597D\u53CB":"\u7528\u624B\u673A\u76F8\u673A\u626B\u63CF\u4E8C\u7EF4\u7801":"\u6D4B\u8BD5\u4E8C\u7EF4\u7801 \xB7 \u626B\u63CF\u540E\u663E\u793A ECO CARD QR DEMO",qrModules:nu.qrModules,qrImage:eu,scanImage:eu??tv()};var Da={nx:.137,nz:.08,width:10.2,height:1.33,angle:.52},U1=Math.cos(Da.angle),N1=Math.sin(Da.angle);var Ba={width:17.5,length:10,thickness:.075,segments:96};var k1=Math.cos(Da.angle),G1=Math.sin(Da.angle);var nv=Math.hypot(15,25),iv=Math.hypot(Ba.width/2+.45,Ba.length/2+.3,2.6),V1=new F(0,.9,.44).normalize();function Df(i,e){let t=Math.tan(it.degToRad(i/2)),n=Math.atan(t*Math.max(.1,e)*.86);return Math.max(nv,iv/Math.sin(n))}function Bf(){let e=new Uint8Array(36864),t=[190,194,206],n=[220,202,213],s=[235,226,226],{lerp:r}=it;for(let o=0;o<96;o++){let c=o/95;for(let l=0;l<96;l++){let h=l/95-.44,u=.74*Math.exp(-3.8*(h**2+1.7*(c-.51)**2)),d=(o*96+l)*4;for(let f=0;f<3;f++){let g=r(t[f],n[f],c);e[d+f]=Math.round(r(g,s[f],u))}e[d+3]=255}}let a=new _n(e,96,96);return a.colorSpace=Ht,a.minFilter=_t,a.magFilter=_t,a.needsUpdate=!0,a}function Uf(i){let e=new Ds(15262952,.42);i.add(e);let t=new hi(16773080,1.58);t.position.set(-12,17,9),t.castShadow=!0,t.shadow.mapSize.width=1024,t.shadow.mapSize.height=1024,t.shadow.camera.near=.5,t.shadow.camera.far=50;let n=13;t.shadow.camera.left=-n,t.shadow.camera.right=n,t.shadow.camera.top=n,t.shadow.camera.bottom=-n,t.shadow.bias=-65e-5,t.shadow.normalBias=.018,t.shadow.radius=2.3,t.shadow.intensity=.84,i.add(t);let s=new hi(13228784,.63);s.position.set(9,-7,13),i.add(s);let r=new Fs(11389159,7627600,.65);i.add(r)}var sv=148;function Nf(i,e,t=!1){let{width:n,length:s}=Ba,r=t?224:sv,a=new Float32Array(r*3),o=new Float32Array(r*4),c=50177,l=()=>(c=Math.imul(c,1664525)+1013904223>>>0,c/4294967296);for(let g=0;g<r;g++)a.set([(l()-.5)*(n+4.4),l(),(l()-.5)*(s+4.2)],g*3),o.set([.46+l()*.62,(t?.061:.047)+l()**2*(t?.098:.084),l()*Math.PI*2,l()],g*4);let h=new Gt;h.setAttribute("position",new Qt(a,3)),h.setAttribute("flakeTraits",new Qt(o,4));let u={elapsedTime:{value:0},faceVisibility:{value:0},pixelRatio:{value:i},viewportHeight:{value:e}},d=new pn({uniforms:u,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
    `}),f=new Is(h,d);return f.frustumCulled=!1,f.visible=!1,{flakes:f,count:r,update(g,_){let m=it.smoothstep(Math.abs(_),.08,.5),p=(t?.36+.64*m:m)*(_<0?t?.9:.72:1);f.visible=p>0,u.faceVisibility.value=p,u.elapsedTime.value=g},resize(g,_){u.viewportHeight.value=g,_!==void 0&&(u.pixelRatio.value=_)},dispose(){h.dispose(),d.dispose()}}}function Pf(i,e,t,n,s=180,r){if(e)return i.lastMotion=n,i.mode="motion";if(n-i.lastMotion<s)return i.mode="motion";if(r)return i.mode=r;let a=i.mode==="full"?t<20:t<18.7;return i.mode=a?"full":"balanced"}function Lf(i,e){return Math.min(e,i==="motion"?.72:i==="balanced"?1:1.25)}function iu(i){return i==="motion"?256:i==="balanced"?512:640}function Of(i,e){let t=Math.min(3,Math.max(0,Math.floor((i+8.75)/4.375)));return Math.min(2,Math.max(0,Math.floor((e+5)/(10/3))))*4+t}function kf(i,e){let t=i.geometry.getAttribute("position"),n=i.geometry.getIndex();if(!n)throw new Error("The lake shoreline requires an indexed surface");let s=new F,r=new fn,a=Array.from({length:t.count},(H,j)=>(s.fromBufferAttribute(t,j).applyMatrix4(i.matrixWorld),r.expandByPoint(s),new Ye(s.x,s.z))),o=new Map;for(let H=0;H<n.count;H+=3)for(let j=0;j<3;j++){let te=n.getX(H+j),z=n.getX(H+(j+1)%3),K=te<z?`${te}:${z}`:`${z}:${te}`,le=o.get(K);le?le.uses++:o.set(K,{a:te,b:z,uses:1})}let c=[...o.values()].filter(H=>H.uses===1).map(({a:H,b:j})=>{let te=a[H],z=a[j],K=z.clone().sub(te);return{start:te,end:z,delta:K,lengthSquared:K.lengthSq()}}).filter(H=>H.lengthSquared>1e-10);if(!c.length)throw new Error("The lake surface has no shoreline");function l(H,j){let te=!1;for(let{start:z,end:K,delta:le}of c)z.y>j!=K.y>j&&H<z.x+le.x*(j-z.y)/le.y&&(te=!te);return te}let h=.32,u=new Ye(r.min.x-h,r.min.z-h),d=new Ye(r.max.x+h-u.x,r.max.z+h-u.y),f=288,g=208,_=new Uint8Array(f*g),{clamp:m,smoothstep:p}=it,b=.075+.16,S=b*b,y=c.map(H=>({...H,minX:Math.min(H.start.x,H.end.x)-b,maxX:Math.max(H.start.x,H.end.x)+b,minZ:Math.min(H.start.y,H.end.y)-b,maxZ:Math.max(H.start.y,H.end.y)+b}));for(let H=0;H<g;H++){let j=u.y+(H+.5)/g*d.y,te=y.filter(z=>j>=z.minZ&&j<=z.maxZ);if(te.length)for(let z=0;z<f;z++){let K=u.x+(z+.5)/f*d.x,le=S;for(let{start:we,delta:Ce,lengthSquared:Qe,minX:B,maxX:he}of te){if(K<B||K>he)continue;let J=K-we.x,me=j-we.y,de=m((J*Ce.x+me*Ce.y)/Qe,0,1);le=Math.min(le,(J-de*Ce.x)**2+(me-de*Ce.y)**2)}if(le>=S)continue;let pe=Math.sqrt(le),ie=.5+.27*Math.sin(8.8*K-5.8*j+Math.sin(7.6*j))+.19*Math.cos(18.3*j+13.4*K),oe=(1-p(pe,.012,.075+.16*ie))*(.51+.42*ie);_[H*f+z]=Math.round(255*oe)}}let T=new _n(_,f,g,ls);T.colorSpace=Cn,T.minFilter=T.magFilter=_t,T.needsUpdate=!0;let M=[[-.43,.22],[-.35,-.25],[.045,.46],[.33,.35]],C=i.userData.drink_ripple_events,x=new Ye(C[1],C[2]),w=[5524288,6906700,5462091,7827556,4344381],R=new xi(new la(1,1),new An({roughness:.6}),M.length*9);R.name="\u6E56\u5CB8 \xB7 \u9732\u51FA\u6C34\u9762\u7684\u7EC6\u783E",R.receiveShadow=!0;let I=new Bs(new F,new F(0,-1,0),0,5),U=new kt,V=new Ue,X=[];function P(H){return I.ray.origin.set(H.x,3,H.y),I.intersectObject(e,!1)[0]}let G=83219,D=()=>(G=Math.imul(G,1664525)+1013904223>>>0,G/4294967296);function ee(H,j){let te=new Ye(r.min.x+(H+.5)*(r.max.x-r.min.x),r.min.z+(j+.5)*(r.max.z-r.min.z)),z=c.reduce((ie,oe)=>oe.start.distanceToSquared(te)<ie.start.distanceToSquared(te)?oe:ie),K=z.start.clone().lerp(z.end,.5),le=z.delta.clone().normalize(),pe=new Ye(-le.y,le.x);return l(K.x+pe.x*.025,K.y+pe.y*.025)&&pe.negate(),{mid:K,tangent:le,normal:pe}}for(let[H,j]of M){let{mid:te,tangent:z,normal:K}=ee(H,j);for(let le=0;le<9;le++){let pe=te.clone().addScaledVector(z,(D()-.5)*.42).addScaledVector(K,.037+D()*.12);if(l(pe.x,pe.y)||pe.distanceToSquared(x)<.32**2||X.some(we=>we.distanceToSquared(pe)<.045**2))continue;let ie=P(pe);if(!ie||ie.point.y<r.min.y-.02||ie.point.y>r.max.y+.22)continue;let oe=.019+D()*.048;U.position.copy(ie.point),U.position.y+=oe*.1,U.rotation.set((D()-.5)*.26,D()*Math.PI*2,(D()-.5)*.32),U.scale.set(oe,oe*(.32+D()*.25),oe*(.68+D()*.33)),U.updateMatrix(),R.setMatrixAt(X.length,U.matrix),R.setColorAt(X.length,V.setHex(w[Math.floor(D()*w.length)])),X.push(pe)}}R.count=X.length,R.instanceMatrix.needsUpdate=!0;let ae=[],fe=[],ve=[],_e=[],tt=[5206328,6521927,5535815,7834451,4613945],st=new nt().getNormalMatrix(e.matrixWorld),Pe=new F,se=[[-.31,-.35],[.1,.46],[.4,-.24]].map(([H,j])=>ee(H,j).mid),ge=0,ue=0;for(let H of c){let j=H.delta.clone().normalize(),te=new Ye(-j.y,j.x),z=H.start.clone().lerp(H.end,.5);l(z.x+te.x*.025,z.y+te.y*.025)&&te.negate();let K=z.x<r.min.x+.32*(r.max.x-r.min.x),le=Math.max(1,Math.round(Math.sqrt(H.lengthSquared)*(K?18:11)));for(let pe=0;pe<le;pe++){let ie=H.start.clone().lerp(H.end,(pe+.24+D()*.52)/le),oe=.5+.5*Math.sin(7.8*ie.x+8.4*ie.y+Math.sin(4.1*ie.y)),we=.021+D()*(.038+.145*oe);if(ie.addScaledVector(te,we),l(ie.x,ie.y))continue;let Ce=P(ie);if(!Ce||!Ce.face||Ce.point.y<r.min.y-.01||Ce.point.y>r.max.y+.28)continue;Pe.copy(Ce.face.normal).applyNormalMatrix(st);let Qe=ie.distanceToSquared(x)<.33**2,B=.5+.5*Math.sin(10.4*ie.x+5.6*ie.y+Math.sin(6.1*ie.y)),he=Math.floor((Qe?5:K?10:7)+B*7+D()*4),J=Math.min(...se.map(de=>de.distanceToSquared(ie))),me=(1-p(J,.17**2,.48**2))*p(ie.distanceToSquared(x),.43**2,.63**2);for(let de=0;de<he;de++){let ne=ie.x+(D()-.5)*.15,be=ie.y+(D()-.5)*.13;if(l(ne,be))continue;let ye=Ce.point.y-((ne-ie.x)*Pe.x+(be-ie.y)*Pe.z)/Math.max(.4,Pe.y)-.006,pt=1-p(we,.028,.135),qe=(.038+D()*(.085+.098*oe))*(Qe?.39:1.13*(1-.36*pt)),Vt=Math.atan2(-te.y,-te.x)+(D()-.5)*3.9,Ct=Math.cos(Vt),N=Math.sin(Vt),$=.005+D()*.01,ce=D(),xe=me*p(ce,.26,.84),Se=qe*(.16+ce*.43)+.19*xe,je=ye+qe*(1-.36*xe),Fe=ne+Ct*Se,St=be+N*Se,Xe=ae.length/3;ae.push(ne-N*$,ye,be+Ct*$,ne+N*$,ye,be-Ct*$,ne+Ct*Se*.32-N*$*.58,ye+qe*.57,be+N*Se*.32+Ct*$*.58,ne+Ct*Se*.32+N*$*.58,ye+qe*.57,be+N*Se*.32-Ct*$*.58,Fe,je,St),V.setHex(tt[Math.floor(D()*tt.length)]);for(let We of[.64,.64,.91,.91,1.08])fe.push(V.r*We,V.g*We,V.b*We);ve.push(0,0,qe*.12,qe*.12,qe*.22),_e.push(Xe,Xe+1,Xe+2,Xe+1,Xe+3,Xe+2,Xe+2,Xe+3,Xe+4),ge++,je>r.max.y&&l(Fe,St)&&ue++}}}let De=0,ze=[6060092,7110980,5139776,8556625],Le=[[0,0,.53],[.13,.41,1],[.47,.82,.68]];for(let[H,j,te]of[[-.41,-.29,.91],[-.38,.34,1.06],[.3,.4,.88]]){let{mid:z,tangent:K,normal:le}=ee(H,j),pe=z.clone().addScaledVector(le,.085);if(pe.distanceToSquared(x)<.6**2)continue;let ie=0;for(let oe=0;oe<22;oe++){let we=pe.clone().addScaledVector(K,(D()-.5)*.15).addScaledVector(le,(D()-.5)*.09);if(l(we.x,we.y))continue;let Ce=P(we);if(!Ce||Ce.point.y<r.min.y-.02||Ce.point.y>r.max.y+.31)continue;let Qe=Math.atan2(-le.y,-le.x)+(D()-.5)*4.8,B=Math.cos(Qe),he=Math.sin(Qe),J=(.14+D()*.18)*te*1.15,me=(.065+D()*.13)*te,de=(.007+D()*.008)*te,ne=ae.length/3;V.setHex(oe%8===0?9667163:ze[oe%ze.length]);for(let[be,ye,pt]of Le){let qe=we.x+B*me*be,Vt=we.y+he*me*be,Ct=Ce.point.y+J*ye,N=de*pt;ae.push(qe-he*N,Ct,Vt+B*N,qe,Ct+.003*pt,Vt,qe+he*N,Ct,Vt-B*N);for(let $ of[.65+ye*.34,.79+ye*.27,.59+ye*.3])fe.push(V.r*$,V.g*$,V.b*$);ve.push(J*ye*.28,J*ye*.28,J*ye*.28)}ae.push(we.x+B*me,Ce.point.y+J*(.88+D()*.12),we.y+he*me),fe.push(V.r*1.12,V.g*1.11,V.b*1.04),ve.push(J*.33);for(let be=0;be<2;be++){let ye=ne+be*3;_e.push(ye,ye+1,ye+3,ye+1,ye+4,ye+3,ye+1,ye+2,ye+4,ye+2,ye+5,ye+4)}_e.push(ne+6,ne+7,ne+9,ne+7,ne+8,ne+9),ie++}ie&&De++}let rt=e.geometry.getAttribute("position"),Ze=e.geometry.getIndex(),$e=new F,ot=new F,Oe=new F,Tt=new F,xt=new F,Xt=new F,L=new F,wt=new F,et=r.max.y,vt=[5402169,6651461,7702603,4810808];if(Ze)for(let H=0;H<Ze.count;H+=3){if($e.fromBufferAttribute(rt,Ze.getX(H)).applyMatrix4(e.matrixWorld),ot.fromBufferAttribute(rt,Ze.getX(H+1)).applyMatrix4(e.matrixWorld),Oe.fromBufferAttribute(rt,Ze.getX(H+2)).applyMatrix4(e.matrixWorld),Math.min($e.y,ot.y,Oe.y)>et||Math.max($e.y,ot.y,Oe.y)<=et)continue;let j=0,te=[$e,ot,Oe];for(let he=0;he<3;he++){let J=te[he],me=te[(he+1)%3];J.y>et!=me.y>et&&(j++===0?Tt:xt).lerpVectors(J,me,(et-J.y)/(me.y-J.y))}if(j!==2)continue;let z=(Tt.x+xt.x)*.5,K=(Tt.z+xt.z)*.5;if(!l(z,K))continue;let le=.5+.31*Math.sin(z*3.6+K*1.9)+.18*Math.sin(K*6.1-z*2.4);if(le<.32||Math.hypot(z-x.x,K-x.y)<.29||(wt.crossVectors(Xt.subVectors(ot,$e),L.subVectors(Oe,$e)),Math.abs(wt.y)<1e-8))continue;let pe=-wt.x/wt.y,ie=-wt.z/wt.y,oe=Math.max(.001,Math.hypot(pe,ie)),we=pe/oe,Ce=ie/oe,Qe=Tt.distanceTo(xt),B=Math.ceil(Qe*(12+8*le));for(let he=0;he<B;he++){let J=(he+.18+.64*D())/B,me=Tt.x+(xt.x-Tt.x)*J,de=Tt.z+(xt.z-Tt.z)*J;for(let ne=0;ne<8;ne++){let be=.006+D()*.087,ye=(D()-.5)*.067,pt=me+be*we-ye*Ce,qe=de+be*Ce+ye*we,Vt=et+oe*be-.002,Ct=(.024+.068*D())*(.65+le),N=Math.atan2(-Ce,-we)+(D()-.5)*3,$=Math.cos(N),ce=Math.sin(N),xe=Ct*(.49+.83*D()),Se=.003+.004*D(),je=ae.length/3;ae.push(pt-ce*Se,Vt,qe+$*Se,pt+ce*Se,Vt,qe-$*Se,pt+.38*xe*$,Vt+.66*Ct,qe+.38*xe*ce,pt+xe*$,Vt+Ct*.86,qe+xe*ce),V.setHex(vt[Math.floor(D()*vt.length)]);for(let Fe of[.59,.72,.96,1.08])fe.push(V.r*Fe,V.g*Fe,V.b*Fe);ve.push(0,0,.12*Ct,.21*Ct),_e.push(je,je+1,je+2,je+1,je+3,je+2),ge++}}}let Y=[4414514,5400120,6715458,4085044],ke=[[-7.36,-1.98,.26],[-6.61,-.74,.22],[-5.61,-.43,.19],[-7.42,-.07,.16]];for(let H of X.filter((j,te)=>te%7===2).slice(0,3))ke.push([H.x,H.y,.13]);let A=0;for(let[H,j,te]of ke){let z=0;for(let K=0;K<72;K++){let le=K*2.39996323,pe=Math.sqrt((K+.5)/72)*te*(.73+D()*.35),ie=new Ye(H+Math.cos(le)*pe,j+Math.sin(le)*pe*.68);if(l(ie.x,ie.y))continue;let oe=P(ie);if(oe){for(let we=0;we<3;we++){let Ce=le+we*2.0944,Qe=Math.cos(Ce),B=Math.sin(Ce),he=.004+D()*.005,J=.015+D()*.025,me=(.022+D()*.042)*1.12,de=ie.x,ne=ie.y,be=oe.point.y+.006,ye=ae.length/3;ae.push(de,be,ne,de+Qe*J*.56-B*he,be+me*.78,ne+B*J*.56+Qe*he,de+Qe*J*.56+B*he,be+me*.78,ne+B*J*.56-Qe*he,de+Qe*J,be+me,ne+B*J),V.setHex(Y[Math.floor(D()*Y.length)]);for(let pt of[.63,.87,.9,1.04])fe.push(V.r*pt,V.g*pt,V.b*pt);ve.push(0,0,0,0),_e.push(ye,ye+1,ye+2,ye+1,ye+3,ye+2)}z++}}z&&A++}let v=new Gt;v.setAttribute("position",new Ft(ae,3)),v.setAttribute("color",new Ft(fe,3)),v.setAttribute("_windshift",new Ft(ve,1)),v.setIndex(_e),v.computeVertexNormals();let O=new An({vertexColors:!0,side:Wt,roughness:.78});O.name="\u6E56\u5CB8 \xB7 \u77EE\u8349";let Z=new At(v,O);return Z.name="\u6E56\u5CB8 \xB7 \u6C34\u7EBF\u77EE\u8349",Z.receiveShadow=!0,{texture:T,origin:u,span:d,pebbles:R,grass:Z,bladeCount:ge,overhangingBlades:ue,sedgeClusters:De,mossPatches:A}}function Gf(i){let e=[[-6.76,1.64,.72],[-5.18,2,.82],[-3.17,2.98,1],[-2.45,3.57,.71],[-.59,3.7,1.01],[1.65,3.94,.81],[3.39,3.45,.93],[5.04,3.47,.7],[6.84,-2.7,.96],[6.18,-3.38,.8],[4.34,-4.11,1.01]],t=new Bs(new F,new F(0,1,0),0,4),n=[],s=[],r=[],a=[],o=[5663287,6321728,6454341,7374667,4676918].map(m=>new Ue(m)),c=new Ue(4215337),l=276143,h=()=>(l=Math.imul(l,1664525)+1013904223>>>0,l/4294967296);function u(m,p,b,S,y,T){let M=n.length/3;return n.push(m,p,b),s.push(S.r*y,S.g*y,S.b*y),r.push(T*.09),M}let d=0;for(let[m,p,b]of e){t.ray.origin.set(m,-4,p);let S=t.intersectObject(i,!1)[0];if(!S)continue;d++;let y=h()*Math.PI*2,T=S.point;for(let M=0;M<6;M++){let C=y+M*Math.PI/3+(h()-.5)*.42,x=Math.cos(C),w=Math.sin(C),R=b*(.22+h()*.17),I=b*(.17+h()*.22)*1.16,U=o[(M+d)%o.length],V=-1,X=-1;for(let P=0;P<=8;P++){let G=P/8,D=I*Math.sin(G*2.14),ee=T.x+x*R*G,ae=T.z+w*R*G,fe=T.y+.012-D,ve=.0055*(1-.82*G),_e=u(ee-w*ve,fe,ae+x*ve,c,.92,D),tt=u(ee+w*ve,fe,ae-x*ve,c,.78,D);if(P>0&&a.push(V,X,_e,X,tt,_e),V=_e,X=tt,!(P<2||P>7))for(let st of[-1,1]){let Pe=b*(.022+.022*Math.sin(G*Math.PI)),se=b*(.039+.077*Math.sin(G*Math.PI))*(.8+h()*.27),ge=x*.48-w*.88*st,ue=w*.48+x*.88*st,De=D+.022*b,ze=ee+ge*se*.55,Le=ae+ue*se*.55,rt=u(ee,fe,ae,U,.58,D),Ze=u(ze-ue*Pe,fe-.007,Le+ge*Pe,U,.89,De),$e=u(ze,fe-.017,Le,U,1.04,De),ot=u(ze+ue*Pe,fe-.007,Le-ge*Pe,U,.77,De),Oe=u(ee+ge*se,fe-.009,ae+ue*se,U,.96,De);a.push(rt,Ze,$e,rt,$e,ot,Ze,Oe,$e,$e,Oe,ot)}}}}let f=new Gt;f.setAttribute("position",new Ft(n,3)),f.setAttribute("color",new Ft(s,3)),f.setAttribute("_windshift",new Ft(r,1)),f.setIndex(a),f.computeVertexNormals();let g=new An({vertexColors:!0,side:Wt,roughness:.81});g.name="\u80CC\u9762 \xB7 \u6797\u7F18\u4F4E\u690D\u88AB";let _=new At(f,g);return _.name=g.name,_.receiveShadow=!0,{mesh:_,count:d}}function zf(i){i.computeBoundingBox();let e=i.boundingBox,t=Math.max(Math.abs(e.max.y),Math.abs(e.min.y));if(!t)return;let n=i.getAttribute("position").clone(),s=i.getAttribute("normal").clone(),r=new F;for(let a=0;a<n.count;a++){let o=n.getX(a),c=n.getY(a),l=n.getZ(a),h=c/t,u=1+.48*h*h;n.setXYZ(a,o*u,c*(1-.075*h*h),l*u),r.fromBufferAttribute(s,a),r.x/=u,r.z/=u,r.y=(r.y-.96*h/t*(o*r.x+l*r.z))/(1-.225*h*h),r.normalize(),s.setXYZ(a,r.x,r.y,r.z)}i.setAttribute("position",n),i.setAttribute("normal",s),i.computeBoundingBox(),i.computeBoundingSphere()}function Hf(i){let e=i.getIndex(),t=i.getAttribute("position"),n=i.getAttribute("normal");if(!e||e.count%9!==0||!t||!n)return i;let s=i.clone(),r=s.getAttribute("position"),a=[],o=new Set,c=new F,l=new F,h=new F,u=new F,d=new F;for(let f=0;f<e.count;f+=9){let g=new Set;for(let T=f;T<f+9;T++)g.add(e.getX(T));if(g.size!==5||[...g].some(T=>o.has(T)))return s.dispose(),i;for(let T of g)o.add(T);let _=[...g].sort((T,M)=>Math.abs(t.getY(T))-Math.abs(t.getY(M))),m=_[0],p=_[1],b=_[4],S=0;for(let T=f;T<f+9;T+=3)c.fromBufferAttribute(t,e.getX(T)),l.fromBufferAttribute(t,e.getX(T+1)).sub(c),h.fromBufferAttribute(t,e.getX(T+2)).sub(c),S+=u.crossVectors(l,h).length();c.fromBufferAttribute(t,m),l.fromBufferAttribute(t,p).sub(c),h.fromBufferAttribute(t,b).sub(c),u.crossVectors(l,h);let y=it.clamp(S/Math.max(1e-8,u.length()),1,1.27);d.copy(c).addScaledVector(l,.5),c.copy(d).addScaledVector(l,-.5*y),l.multiplyScalar(.5*y).add(d),r.setXYZ(m,c.x,c.y,c.z),r.setXYZ(p,l.x,l.y,l.z),h.fromBufferAttribute(n,m),u.dot(h)>=0?a.push(m,p,b):a.push(p,m,b)}return s.setIndex(a),s.computeBoundingBox(),s.computeBoundingSphere(),s}var Ee=document.getElementById("status"),Vs=!!document.getElementById("palette-c"),wi=document.body.dataset.look==="quality",re=document.body.dataset.look==="grass350",cu=re&&new URLSearchParams(location.search).get("lighting")==="compare";if(re&&!document.getElementById("scan-contact")?.hasAttribute("data-ready")){let i=document.querySelector("#scan-contact"),e=document.querySelector("#scan-dialog"),t=document.querySelector("#scan-code"),n=document.getElementById("scan-instruction");n.textContent=zi.instruction,t.alt=zi.qrImage?"\u8054\u7CFB\u4E8C\u7EF4\u7801":"\u53EF\u626B\u7801\u7684\u6D4B\u8BD5\u4E8C\u7EF4\u7801",t.addEventListener("error",()=>{t.hidden=!0,document.getElementById("scan-error").hidden=!1}),t.src=zi.scanImage,document.getElementById("scan-phone-label").textContent=zi.label;let s=document.getElementById("scan-phone");if(zi.dialHref){let r=document.createElement("a");r.href=zi.dialHref,r.textContent=zi.value,s.append(r)}else s.textContent=zi.value;i.addEventListener("click",()=>e.showModal()),e.addEventListener("close",()=>i.focus())}var Xf={top:[0,20,0],"upper-left":[-10.4,15.8,-4.7],"upper-right":[10.4,15.8,-4.7],"lower-left":[-10.4,15.8,4.7],"lower-right":[10.4,15.8,4.7]},Ai="upper-right",mt=re||document.body.dataset.look==="flow",Vi=mt||document.body.dataset.look==="macro",Rn=Vi||document.body.dataset.look==="sunlit",Vn=Rn||document.body.dataset.look==="pink",rn=Vn||document.body.dataset.look==="wind",Qi=rn||document.body.dataset.look==="natural",Ci=Qi||document.body.dataset.look==="hill",ka=Ci||wi||document.body.dataset.look==="stature",Jc=ka||document.body.dataset.look==="botanical",gs=Jc||document.body.dataset.look==="meadow",ms=gs||document.body.dataset.look==="micro",Na=ms||document.body.dataset.look==="lake",gn=Na||document.body.dataset.look==="forest";if(re){let i="float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;",e=Ke.shadowmap_pars_fragment;if(e.includes(i)){e=e.replaceAll(i,`${i}
      float shadowCos = cos( phi );
      float shadowSin = sin( phi );
      mat2 shadowRotation = mat2( shadowCos, shadowSin, -shadowSin, shadowCos );`);for(let t=0;t<5;t++){let n=Math.sqrt((t+.5)/5),s=t*2.399963229728653,r=(n*Math.cos(s)).toFixed(9),a=(n*Math.sin(s)).toFixed(9);e=e.replaceAll(`vogelDiskSample( ${t}, 5, phi )`,`(shadowRotation * vec2(${r}, ${a}))`)}Ke.shadowmap_pars_fragment=e}}var fu=window,Zc=fu.forestRecovery===!0,su=fu.forestContext;delete fu.forestContext;var bt=new Lc({antialias:!0,...su?{canvas:su.canvas,context:su}:{}}),mn="balanced",Hi="balanced",Jf=!1,Yf=new Ue(1.11,1.17,1.09);function pu(i,e,t){return re?Math.min(window.devicePixelRatio,1,Math.sqrt((Zc?54e4:126e4)/Math.max(1,e*t))):Lf(i,window.devicePixelRatio)}bt.setPixelRatio(mt?pu(mn,window.innerWidth,window.innerHeight):Math.min(window.devicePixelRatio,1.25));bt.setSize(window.innerWidth,window.innerHeight);bt.shadowMap.enabled=!0;bt.shadowMap.type=Ns;if(re){Ke.shadowmap_pars_fragment=Ke.shadowmap_pars_fragment.replace("interleavedGradientNoise( gl_FragCoord.xy )","interleavedGradientNoise( floor( shadowCoord.xy * shadowMapSize ) )");let i="defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS == 2";Ke.shadowmap_pars_vertex+=`
    #if ${i}
      uniform vec4 cardLightPlane;
      varying float cardLightSide;
    #endif
  `,Ke.shadowmap_vertex+=`
    #if ${i}
      cardLightSide = dot( cardLightPlane, worldPosition );
    #endif
  `,Ke.shadowmap_pars_fragment+=`
    #if ${i}
      varying float cardLightSide;
    #endif
  `;let e=Ke.lights_fragment_begin,t=e.indexOf("#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )"),n=e.indexOf("#pragma unroll_loop_end",t);Ke.lights_fragment_begin=e.slice(0,t)+e.slice(t,n).replace("directionalLight = directionalLights[ i ];",`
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
    `)+e.slice(n)}bt.outputColorSpace=Ht;bt.toneMapping=va;bt.toneMappingExposure=1.02;document.getElementById("stage").appendChild(bt.domElement);var Nn=new ea;Nn.background=Vn?new Ue("#f0dce6"):Bf();Uf(Nn);var lt=Nn.children.find(i=>i instanceof hi&&i.castShadow),ps=Nn.children.find(i=>i instanceof hi&&!i.castShadow),qc=Nn.children.find(i=>i instanceof Ds),Pr=Nn.children.find(i=>i instanceof Fs);lt.position.set(...gs?[10.4,15.8,-4.7]:gn?[-11,9.3,-3]:Vs?[-12,8.8,5.5]:[-10,12.5,-8]);lt.shadow.mapSize.setScalar(Zc?1024:2048);lt.shadow.camera.near=.25;lt.shadow.camera.far=56;lt.shadow.normalBias=gn?.006:.009;lt.shadow.bias=-35e-5;lt.shadow.radius=gn?1.8:2;lt.shadow.intensity=Vs?.94:.9;lt.shadow.camera.updateProjectionMatrix();var rv={A:{sun:[1,.68,.39],sunPower:3.35,ambient:[.83,.88,1],ambientPower:.25,sky:[.68,.82,1],ground:[.39,.45,.24],hemiPower:.49,fill:[.86,.91,1],fillPower:.54,exposure:1.02},B:{sun:[.84,.98,1],sunPower:3.18,ambient:[.69,.85,1],ambientPower:.27,sky:[.57,.79,1],ground:[.31,.48,.29],hemiPower:.51,fill:[.73,.89,1],fillPower:.58,exposure:1.01},C:{sun:[1,.91,.73],sunPower:4.02,ambient:[.75,.88,1],ambientPower:.17,sky:[.53,.74,1],ground:[.26,.36,.25],hemiPower:.32,fill:[.78,.9,1],fillPower:.36,exposure:1.01}};function Kc(i){let e=rv[i];lt.color.setRGB(...e.sun),lt.intensity=e.sunPower,qc.color.setRGB(...e.ambient),qc.intensity=e.ambientPower,Pr.color.setRGB(...e.sky),Pr.groundColor.setRGB(...e.ground),Pr.intensity=e.hemiPower,ps.color.setRGB(...e.fill),ps.intensity=e.fillPower,bt.toneMappingExposure=e.exposure,Ci&&i==="C"&&(lt.intensity*=.94,lt.color.setRGB(1,.94,.78),qc.intensity*=1.18,Pr.intensity*=1.13,ps.intensity*=1.1),Qi&&(bt.toneMappingExposure*=1.065),re&&(bt.toneMappingExposure*=1.065,Pr.intensity*=1.085),Ee.dataset.palette=i,document.getElementById("palette-a")?.setAttribute("aria-pressed",String(i==="A")),document.getElementById("palette-b")?.setAttribute("aria-pressed",String(i==="B")),document.getElementById("palette-c")?.setAttribute("aria-pressed",String(i==="C"))}Kc(Vs?"C":"A");var Pa=Rn?"right":Ci?"top":gs?"right":"left";function Xc(i){Rn&&(i="right"),Pa=i,lt.position.set(...i==="top"?[0,20,0]:i==="right"?[10.4,15.8,-4.7]:[-11,9.3,-3]),lt.shadow.camera.up.set(0,i==="top"?0:1,i==="top"?-1:0),lt.shadow.radius=i==="top"?2.05:i==="right"?Rn?1.85:2.05:1.8,Ee.dataset.sunDirection=i,document.getElementById("sun-left")?.setAttribute("aria-pressed",String(i==="left")),document.getElementById("sun-right")?.setAttribute("aria-pressed",String(i==="right")),document.getElementById("sun-top")?.setAttribute("aria-pressed",String(i==="top"))}gs&&Xc(Rn?"right":Ci?"top":"right");Rn&&(Ee.dataset.sunLocked="true");var ln=re?lt.clone():null,lu={value:new yt(0,1,0,0)};ln&&(lt.shadow.autoUpdate=!1,ln.shadow.autoUpdate=!1,Nn.add(ln,ln.target));if(re){let t=function(n){e.hidden=!n,i.setAttribute("aria-expanded",String(n))},i=document.querySelector("#lighting-toggle"),e=document.getElementById("lighting-comparison");t(cu),i.addEventListener("click",()=>t(e.hidden)),e.addEventListener("keydown",n=>{n.key==="Escape"&&(t(!1),i.focus())}),Ee.dataset.sunLocked="false",cu&&(Ee.dataset.sunDirection=Ai),Ee.dataset.sunStrength="100"}var Lt=new tn(45,innerWidth/innerHeight,.1,150);function hu(){if(ka){let i=Math.tan(it.degToRad(Lt.fov/2));if(re){let e=it.clamp(1-248/innerHeight,.48,.76);return Math.max(8.75/(i*Lt.aspect*.76),5/(i*e))}return Math.max(18.9,9.4/(i*Lt.aspect*.89)+2.6,5.7/(i*.83)+2.6)}return Df(Lt.fov,Lt.aspect)*(Lt.aspect>1.3?.86:1)}ka?(Lt.position.set(0,hu(),0),Lt.up.set(0,0,-1)):Lt.position.set(2.9,21.2,16.4).setLength(hu());Lt.lookAt(0,0,0);var gt=new In;Nn.add(gt);var av=re?{position:new F(.35,6.55,8.15),target:new F(1.35,.3,.18)}:void 0,Yn=Cf(Lt,bt.domElement,gt,gn,ka,mt,av),La=Nf(bt.getPixelRatio(),innerHeight,re);Nn.add(La.flakes);re&&(Nn.add(lt.target,ps.target),Ee.dataset.snowflakes=String(La.count));var uu=bt.domElement.clientWidth,Yc=bt.domElement.clientHeight;function Vf(){let i=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);i===uu&&e===Yc||(uu=i,Yc=e,Lt.aspect=i/e,Lt.updateProjectionMatrix(),re&&bt.setPixelRatio(pu(Hi,i,e)),bt.setSize(i,e),Yn.resize(hu()),La.resize(e,bt.getPixelRatio()))}var Ga={value:0},jf={value:0},Lr={value:1},mu={value:0},ov=new F(.72,0,-.69).normalize(),cv=new F(0,1,0).cross(ov).normalize(),lv=new F(0,-1,0).cross(new F(.72,0,.69)).normalize(),du=(i,e)=>((i+8.75)*.72+(5-e)*.69)/9,Qf=(i,e)=>Math.exp(-(((i%5-e-.24)/.42)**2)),Or=`
  float springGust(float seconds, vec2 xz) {
    float delay = ((xz.x + 8.75) * .72 + (5.0 - xz.y) * .69) / 9.0;
    float d = (mod(seconds, 5.0) - delay - .24) / .42;
    return exp(-d*d);
  }
`,Wf=gn?(()=>{let i=document.getElementById("canopy-field"),e=JSON.parse(i.textContent);i.remove();let t=Uint8Array.from(atob(e.rgba),s=>s.charCodeAt(0));if(t.length!==e.width*e.height*4)throw new Error("Forest occlusion field is incomplete");let n=new _n(t,e.width,e.height,cn);return n.minFilter=n.magFilter=_t,n.colorSpace=Cn,n.needsUpdate=!0,n})():null;function Oa(i,e=!1,t=.86,n=e){Wf&&(i.uniforms.forestCanopyField={value:Wf},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
    ${re&&n?`// Cool moss under the canopy, young yellow-green growth in the openings.
      // Use the face's own baked canopy field, including on the underside.
      float clearing=smoothstep(.48,.96,forestCardPoint.y<0.0?canopyVisibility.g:canopyVisibility.r);
      vec3 leafPigment=mix(vec3(.82,.98,1.07),vec3(1.14,1.075,.91),clearing);
      reflectedLight.directDiffuse*=leafPigment;
      reflectedLight.indirectDiffuse*=mix(vec3(1.0),leafPigment,.72);`:""}
    ${e?"forestAO *= mix(.71,1.0,springLeafTip);":""}
    ${Qi&&n?`float rootVisibility=forestCardPoint.y<0.0?woodlandField.a:woodlandField.b;
      float rootOcclusion=mix(rootVisibility,1.0,${e?"springLeafTip":"0.0"});
      forestAO*=rootOcclusion;
      reflectedLight.directDiffuse *= mix(1.0,rootOcclusion,${e?".58":".43"});`:""}
    reflectedLight.indirectDiffuse *= forestAO;
    reflectedLight.indirectSpecular *= mix(1.0,forestAO,.55);
    #ifdef USE_CLEARCOAT
      clearcoatSpecularIndirect *= forestAO;
    #endif
  `))}function hv(i,e){Rn&&i.normalScale.multiplyScalar(1.12),i.onBeforeCompile=t=>{Oa(t,!1,.84,Qi),Jc&&(t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
 attribute float _mossedge; varying float mossEdge;`),t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 mossEdge=_mossedge;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
 varying float mossEdge;`),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=mix(vec3(1.),vec3(.40,.49,.52),clamp(mossEdge,0.,1.));`)),Qi&&(t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
      `))},i.customProgramCacheKey=()=>e?"ground-lake-shore":Qi?"woodland-wet-turf-contact":Jc?"forest-ground-moss-edge":"forest-ground-occlusion-v1",i.needsUpdate=!0}function uv(i,e=1){i.transparent=!1,i.alphaTest=.3,i.depthWrite=!0,i.side=Wt,i.onBeforeCompile=t=>{Oa(t,!1,.8,!0),rn&&(t.uniforms.springTime=Ga,t.uniforms.windLightEnabled=Lr,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
 uniform float springTime; varying float turfPulse; ${Or}`),t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        float face=position.y<0.0?-1.0:1.0;turfPulse=springGust(springTime,vec2(position.x,position.z*face));
        transformed.xz+=vec2(.72,-.69*face)*turfPulse*${(.014*(e/8)**2).toFixed(5)};`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
 uniform float windLightEnabled; varying float turfPulse;`),t.fragmentShader=t.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
 reflectedLight.directDiffuse*=1.0+.15*turfPulse*windLightEnabled; reflectedLight.indirectDiffuse*=1.0+.06*turfPulse*windLightEnabled;`))},i.customProgramCacheKey=()=>rn?"wind-shell-contact-"+e:"woodland-shell-turf-contact",i.needsUpdate=!0}function dv(i){i.onBeforeCompile=e=>{e.uniforms.springTime=Ga,rn&&(e.uniforms.windLightEnabled=Lr),wi&&(e.uniforms.qualityFinish=jf),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
 uniform float springTime;
 varying float springGrassTint;
 varying float springLeafTip;
 ${Or}`),re&&(e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
 attribute vec4 grassWind;`)),rn&&(e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
 varying float springWindFront;`)),gn&&(e.vertexShader=e.vertexShader.replace("#include <beginnormal_vertex>",`
      #include <beginnormal_vertex>
      #ifdef USE_INSTANCING
        // Jacobian of the same local shear used to bend the blade. The normal
        // rotates with the moving geometry, so sun glints move with the wind.
        ${re?`float nFace=instanceMatrix[3].y<0.0?-1.0:1.0;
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
        ${re?`float face=instanceMatrix[3].y<0.0?-1.0:1.0;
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
        ${rn?"springWindFront = gust * (.91 + .09*sin(root.x*5.1+root.z*4.0));":""}
        float bend = height * .30 * gust * (.83 + .17*sin(springTime*13.0 + root.x*6.0 - root.z*3.0));
        transformed.x += dot(xAxis/sx, along) * bend/sx;
        transformed.z += dot(zAxis/sz, along) * bend/sz;`}
      #endif
    `),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
 varying float springGrassTint;
 varying float springLeafTip;`),rn&&(e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
 uniform float windLightEnabled; varying float springWindFront;`)),wi&&(e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
 uniform float qualityFinish;`)),e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= springGrassTint * mix(${Vs?".87":"1.0"},1.07,springLeafTip);`),Ci&&(e.fragmentShader=e.fragmentShader.replace("#include <roughnessmap_fragment>",`diffuseColor.rgb *= mix(.80,1.0,springLeafTip);
 #include <roughnessmap_fragment>`)),wi&&(e.fragmentShader=e.fragmentShader.replace("#include <roughnessmap_fragment>",`diffuseColor.rgb *= mix(1.0,mix(.77,1.04,springLeafTip),qualityFinish);
 #include <roughnessmap_fragment>`)),e.fragmentShader=e.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      ${re?"diffuseColor.rgb *= mix(vec3(.88,.94,.90),vec3(1.07,1.04,.95),springLeafTip);":""}
      roughnessFactor *= mix(1.0,${re?".81":Rn?".78":".84"},springLeafTip);
      ${Rn?"roughnessFactor=clamp(roughnessFactor*(.92+.12*clamp(springGrassTint,0.,1.)),.30,.95);":""}`);let t=Ke.lights_fragment_begin,n=t.indexOf("#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )"),s=t.slice(0,n),r=t.slice(n),a="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );",o=`
      #if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
        float backlitLeaf = max(0.0,-dot(geometryNormal,directLight.direction));
        float leafGlow = backlitLeaf * mix(${Rn?".115,.255":Ci?".12,.23":".18,.31"},springLeafTip);
        reflectedLight.directDiffuse += directLight.color * material.diffuseColor * (leafGlow * RECIPROCAL_PI);
        ${Vs?`
          // Narrow cuticle highlight on individual lit blade tips rather than
          // a blanket screen glow. directLight includes the real crown shadow.
          vec3 bladeHalf = normalize(directLight.direction+geometryViewDir);
          float bladeGlint = pow(abs(dot(geometryNormal,bladeHalf)),${Rn?"37.0":"30.0"}) * abs(dot(geometryNormal,directLight.direction));
          reflectedLight.directSpecular += directLight.color * ${re?"vec3(1.0,1.0,.77)":"vec3(.96,1.0,.84)"} * bladeGlint * mix(${re?".003,.035":Rn?".005,.023":Ci?".006,.028":".012,.052"},springLeafTip);
        `:""}
        ${rn?`
          // A coherent traveling band of real reflected/transmitted sun.
          // The shadowed directional light is the source: not an emissive
          // screen overlay, and it cannot bleach foliage inside deep shade.
          float movingSheen=windLightEnabled*springWindFront*mix(.35,1.0,springLeafTip);
          float exposedLeaf=.48+.52*abs(dot(geometryNormal,directLight.direction));
          reflectedLight.directDiffuse += directLight.color*material.diffuseColor*vec3(1.0,1.04,.79)*(movingSheen*.34*exposedLeaf*RECIPROCAL_PI);
          reflectedLight.directSpecular += directLight.color*vec3(.83,1.0,.72)*movingSheen*mix(.015,.060,bladeGlint);
        `:""}
      #endif`;n>=0&&r.includes(a)&&(e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_begin>",s+r.replace(a,a+o))),gn&&Oa(e,!0,.9),rn&&(e.fragmentShader=e.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
 reflectedLight.indirectDiffuse *= 1.0+.11*springWindFront*springLeafTip*windLightEnabled;`))},i.customProgramCacheKey=()=>Rn?"sunlit-grass-cuticle-and-fibres":rn?"wind-lit-grass-contact-v1":Qi?"woodland-grass-root-contact":Ci?"hill-deep-green-grass":wi?"quality-grass-wind-normal-ao":gn?"forest-grass-wind-normal-ao":Vs?"spring-grass-deep-green-glints":"spring-grass-wind-sun-v2",i.needsUpdate=!0}function fv(i){let e=new Sr({depthPacking:th,side:Wt,map:i.map,alphaTest:i.alphaTest});return e.onBeforeCompile=t=>{t.uniforms.springTime=Ga,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
 uniform float springTime; ${Or}`),re&&(t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
 attribute vec4 grassWind;`)),t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      ${re?`float face=instanceMatrix[3].y<0.0?-1.0:1.0;
      transformed.xz+=grassWind.xy*max(0.0,position.y*face);`:`vec3 root=instanceMatrix[3].xyz;float face=root.y<0.0?-1.0:1.0;
      float gust=springGust(springTime,vec2(root.x,root.z*face));
      vec3 along=vec3(.72,0.,-.69*face);vec3 xAxis=instanceMatrix[0].xyz,zAxis=instanceMatrix[2].xyz;
      float sx=max(length(xAxis),.0001),sy=max(length(instanceMatrix[1].xyz),.0001),sz=max(length(zAxis),.0001);
      float height=max(0.0,position.y*face)*sy;
      float bend=height*.30*gust*(.83+.17*sin(springTime*13.0+root.x*6.0-root.z*3.0));
      transformed.x+=dot(xAxis/sx,along)*bend/sx;transformed.z+=dot(zAxis/sz,along)*bend/sz;`}
      #endif`)},e.customProgramCacheKey=()=>"wind-grass-shadow-depth-v1",e}var ru=re?(()=>{let t=new Uint8Array(262144);for(let s=0;s<64;s++)for(let r=0;r<64;r++)for(let a=0;a<64;a++){let o=Math.sin((a-32)*127.1+(r-32)*311.7+(s-32)*74.7)*43758.5453;t[a+r*64+s*64*64]=Math.round((o-Math.floor(o))*255)}let n=new dr(t,64,64,64);return n.format=ls,n.minFilter=n.magFilter=_t,n.wrapS=n.wrapT=n.wrapR=si,n.needsUpdate=!0,n})():null;function pv(i,e){i.onBeforeCompile=t=>{mt&&(t.uniforms.previewMotion=mu),ru&&(t.uniforms.crownNoise={value:ru}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
 varying vec3 treeLocal;`),t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 treeLocal = position;`),re&&!e&&(t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
 varying float crownSnowPhase;`),t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        crownSnowPhase=0.0;
        #ifdef USE_INSTANCING_COLOR
          crownSnowPhase=clamp((instanceColor.r-instanceColor.b)*13.0,-1.0,1.0);
        #endif`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
 varying float crownSnowPhase;`)),Vn&&(t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
 varying float leafUpFacing;`),t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 leafUpFacing=abs(normal.y);`)),mt&&(t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
 attribute float _crown_tint; varying float crownLeafPigment;`),t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 crownLeafPigment=_crown_tint;`)),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 treeLocal;
      ${ru?`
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
    `);let n=re?"#include <alphatest_fragment>":"#include <map_fragment>";if(t.fragmentShader=t.fragmentShader.replace(n,`${n}
      // Several-inch-scale deposits follow the foliage tips and clusters, not
      // the tiny atlas UV detail that turned the whole crown into gray.
      vec3 snowPoint=treeLocal;
      ${re&&!e?"snowPoint+=vec3(.145,.09,-.12)*crownSnowPhase;":""}
      float snowPatch = ${mt?"previewMotion>.5 ? snowNoise(snowPoint*13.0+vec3(2.,4.,8.)) : .72*snowNoise(snowPoint*13.0+vec3(2.,4.,8.)) + .20*snowNoise(snowPoint*36.0) + .08*snowNoise(snowPoint*79.0)":Vn?".72*snowNoise(snowPoint*13.0+vec3(2.,4.,8.)) + .20*snowNoise(snowPoint*36.0) + .08*snowNoise(snowPoint*79.0)":".79*snowNoise(snowPoint*13.0+vec3(2.,4.,8.)) + .21*snowNoise(snowPoint*37.0)"};
      float snowCover = smoothstep(${re?e?".625,.79":".535,.73":Vn?e?".66,.81":".57,.75":e?".70,.80":".60,.71"}, snowPatch);
      ${Vn?`snowCover*=mix(${re?".36":".67"},1.0,smoothstep(.10,.78,leafUpFacing))*mix(.72,1.0,smoothstep(.05,.82,treeLocal.y));`:""}
      ${re?`// A shaded rim of damp foliage shows through the melting margins.
        float thawEdge=4.0*snowCover*(1.0-snowCover);
        diffuseColor.rgb*=mix(vec3(1.0),vec3(.81,.87,.91),thawEdge);`:""}
      ${gn?`float crownLayers=${mt?"previewMotion>.5 ? .965*mix(.90,1.0,smoothstep(.08,.84,treeLocal.y)) : (.86+.20*snowNoise(treeLocal*18.0+vec3(3.,2.,1.))+.044*snowNoise(treeLocal*51.0))*mix(.90,1.0,smoothstep(.08,.84,treeLocal.y))":Vn?"(.86+.20*snowNoise(treeLocal*18.0+vec3(3.,2.,1.))+.044*snowNoise(treeLocal*51.0))*mix(.90,1.0,smoothstep(.08,.84,treeLocal.y))":".83+.26*snowNoise(treeLocal*18.0+vec3(3.,2.,1.))"};
        diffuseColor.rgb *= crownLayers;`:""}
      ${mt?"diffuseColor.rgb*=clamp(crownLeafPigment,.86,1.12);":""}
      ${re?e?"diffuseColor.rgb*=mix(vec3(.96,1.005,.95),vec3(1.10,1.035,.87),leafUpFacing);":"diffuseColor.rgb*=vec3(.92,.98,.99);":""}
      diffuseColor.rgb = mix(diffuseColor.rgb, ${mt?"previewMotion>.5 ? vec3(.78,.855,.90) : mix(vec3(.67,.77,.83),vec3(.88,.94,.97),snowNoise(treeLocal*68.0))":Vn?"mix(vec3(.67,.77,.83),vec3(.88,.94,.97),snowNoise(treeLocal*68.0))":"vec3(.79,.86,.92)"}, snowCover*.94);
    `),Vn&&(t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
 varying float leafUpFacing;`)),mt&&(t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
 varying float crownLeafPigment; uniform float previewMotion;`)),gn){t.fragmentShader=t.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor *= ${mt?"previewMotion>.5 ? 1.0 : mix(.77,1.19,snowNoise(treeLocal*45.0))":"mix(.77,1.19,snowNoise(treeLocal*45.0))"};
        ${Rn?"roughnessFactor*=mix(1.075,.95,clamp(dot(diffuseColor.rgb,vec3(.28,.60,.12))*1.8,0.,1.));":""}
        ${ms?`roughnessFactor=mix(roughnessFactor,${re?".90":Vn?".86":".80"},snowCover*.82);`:""}`),t.fragmentShader=t.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
        float crownSky=mix(.73,1.0,smoothstep(.24,.85,treeLocal.y));
        reflectedLight.indirectDiffuse *= crownSky;`);let s=Ke.lights_fragment_begin,r=s.indexOf("#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )"),a="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";r>=0&&(t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_begin>",s.slice(0,r)+s.slice(r).replace(a,a+`
        #if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
          float thinCrown=max(0.0,-dot(geometryNormal,directLight.direction));
          reflectedLight.directDiffuse += directLight.color * material.diffuseColor * thinCrown * ${Vn?e?".18":".105":e?".16":".095"} * (1.0-.72*snowCover) * RECIPROCAL_PI;
        #endif
      `)))}},i.customProgramCacheKey=()=>mt?e?"birch-curved-crown-pigment":"pine-curved-crown-pigment":Vn?e?"birch-detailed-frost":"pine-detailed-frost":ms?e?"birch-micro-layers":"pine-micro-layers":gn?e?"birch-forest-layers":"pine-forest-layers":e?"birch-spatial-snow":"pine-spatial-snow",i.needsUpdate=!0}function jc(i,e,t){mt&&(i.uniforms.previewMotion=mu),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
 varying vec3 macroPlantPoint;`),i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 macroPlantPoint=position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
 varying vec3 macroPlantPoint;`+(mt?" uniform float previewMotion;":"")),i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
    ${mt?"if(previewMotion<.5){":""}
    vec3 microP=macroPlantPoint*${e.toFixed(1)};
    float microH=${t.toFixed(6)}*(.60*sin(microP.x+sin(microP.z*.93))*sin(microP.y*.82+microP.z*.66)+.40*sin(microP.x*1.79+microP.y*1.31)*cos(microP.z*1.66-microP.y));
    float microFilter=1.0-smoothstep(.48,1.65,max(length(dFdx(microP)),length(dFdy(microP))));
    vec3 microDX=dFdx(-vViewPosition),microDY=dFdy(-vViewPosition);
    vec3 microR1=cross(microDY,normal),microR2=cross(normal,microDX);
    float microDet=dot(microDX,microR1);
    vec3 microGrad=(dFdx(microH)*microR1+dFdy(microH)*microR2)*microFilter;
    if(abs(microDet)>1e-10)normal=normalize(abs(microDet)*normal-sign(microDet)*microGrad);
    ${mt?"}":""}
  `)}function au(i){let e=i.name==="\u6E56\u5CB8 \xB7 \u77EE\u8349",t=i.name==="\u80CC\u9762 \xB7 \u6797\u7F18\u4F4E\u690D\u88AB",n=re&&i.name.includes("\u771F\u5B9E\u6625\u82B1");i.onBeforeCompile=s=>{if(s.uniforms.springTime=Ga,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
 uniform float springTime; attribute float _windshift;
 ${Or}`),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float face = position.y < 0.0 ? -1.0 : 1.0;
      float pulse = springGust(springTime, vec2(position.x,position.z*face));
      transformed.xz += vec2(.72,-.69*face) * _windshift * pulse;
      ${n?"transformed.y += face * min(_windshift,.12) * .37 * sin(position.x*2.6 + sin(position.z*3.7));":""}
    `),re&&/真实春花|草本花瓣与细叶/.test(i.name)&&(s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float greenTissue=smoothstep(.025,.13,diffuseColor.g-max(diffuseColor.r,diffuseColor.b));
        float petalLuma=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
        vec3 richerPetal=max(vec3(0.0),mix(vec3(petalLuma),diffuseColor.rgb,1.52));
        ${n?`
          // Keep amber accents alongside pale butter-yellow petals.
          float yellow=smoothstep(.075,.26,min(diffuseColor.r,diffuseColor.g)-diffuseColor.b);
          float paleYellow=yellow*smoothstep(.31,.67,petalLuma);
          richerPetal=mix(richerPetal,vec3(petalLuma*1.08,petalLuma*1.035,petalLuma*.83),paleYellow*.32);
        `:""}
        diffuseColor.rgb=mix(richerPetal,diffuseColor.rgb*vec3(${Yf.toArray().join(",")}),greenTissue);
      `)),gn&&(e||t||i.name.includes("\u8349\u672C\u82B1\u74E3\u4E0E\u7EC6\u53F6"))&&Oa(s,!1,.52),ms&&i.name.includes("\u8349\u672C\u82B1\u74E3\u4E0E\u7EC6\u53F6")&&(s.fragmentShader=s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float leafiness=saturate((diffuseColor.g-max(diffuseColor.r,diffuseColor.b))*7.0);
        roughnessFactor=mix(.70,.46,leafiness);
      `),Vi&&jc(s,155,4e-4)),rn&&i.name.includes("\u771F\u5B9E\u6625\u82B1")){Vi&&(Oa(s,!1,.43,!1),jc(s,190,re?77e-5:62e-5),s.fragmentShader=s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          float petalGreen=saturate((diffuseColor.g-max(diffuseColor.r,diffuseColor.b))*8.0);
          roughnessFactor=mix(${re?".69":".64"},.49,petalGreen);
        `));let r=Ke.lights_fragment_begin,a=r.indexOf("#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )"),o="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";a>=0&&(s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>",r.slice(0,a)+r.slice(a).replace(o,o+`
        #if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
        float petalTissue=1.0-saturate((material.diffuseColor.g-max(material.diffuseColor.r,material.diffuseColor.b))*8.0);
        float petalScatter=max(0.0,-dot(geometryNormal,directLight.direction));
        reflectedLight.directDiffuse+=directLight.color*material.diffuseColor*petalScatter*petalTissue*${Vi?".21":".17"}*RECIPROCAL_PI;
        #endif`)))}},i.customProgramCacheKey=()=>e||t?"ground-foliage-canopy-and-gust":rn&&i.name.includes("\u771F\u5B9E\u6625\u82B1")?Vi?"macro-petal-pore-transmission":"wind-petal-light-transmission":ms&&i.name.includes("\u8349\u672C\u82B1\u74E3\u4E0E\u7EC6\u53F6")?Vi?"macro-wildflower-leaf-material":"ground-vegetation-micro-material":gn&&i.name.includes("\u8349\u672C\u82B1\u74E3\u4E0E\u7EC6\u53F6")?"ground-vegetation-forest-contact":"ground-vegetation-gust-v2",i.needsUpdate=!0}async function mv(){let i=window;if(i.forestModel){let r=i.forestModel;return delete i.forestModel,r}let e=document.getElementById("card-model");if(e.dataset.src){let r=await fetch(e.dataset.src);if(!r.ok)throw new Error("Preview model request failed: "+r.status);return e.remove(),r.arrayBuffer()}let t=e.textContent.trim();if(e.remove(),typeof Uint8Array.fromBase64=="function")return Uint8Array.fromBase64(t).buffer;let n=atob(t),s=new Uint8Array(n.length);for(let r=0;r<n.length;r++)s[r]=n.charCodeAt(r);return s.buffer}function gv(){let e=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=s/128,a=n/128,o=it.smoothstep(.52+.27*Math.sin(r*13+Math.sin(a*11))*Math.cos(a*14)+.13*Math.sin(r*34+a*28),.49,.78),c=(n*128+s)*4;e[c]=Math.round(105+111*o),e[c+1]=Math.round(167+65*o),e[c+2]=Math.round(215+26*o),e[c+3]=255}let t=new _n(e,128,128);return t.colorSpace=Ht,t.minFilter=_t,t.magFilter=_t,t.needsUpdate=!0,t}var Wc=new Vc,Ua;function bv(i,e,t){let n=Wc.noise(2.7*i+8.1,2.7*e-3.2,2.7*t),s=3.5*i+1.8*t+.9*n,r=4.8*e-1.2*n,a=7.1*t-2.4*i,o=.59*Wc.noise(s+3.4,r-2.3,a+5.8)+.28*Wc.noise(s*2.1-7.1,r*2.1+4.2,a*2.1)+.13*Wc.noise(s*4.4,r*4.4-2.4,a*4.4+5.1);return it.smoothstep(o,-.135,.34)*it.smoothstep(e,.02,.25)*.68}function qf(i=lt.position){let n=new Uint8Array(524288),s=[84,151,205],r=[191,219,238],a=[137,158,167],o=re&&!Ua;o&&(Ua=new Uint8Array(512*256));let c=i.clone().normalize();for(let h=0;h<256;h++)for(let u=0;u<512;u++){let d=(u/511-.5)*Math.PI*2,f=(h/255-.5)*Math.PI,g=Math.cos(f)*Math.cos(d),_=Math.sin(f),m=Math.cos(f)*Math.sin(d),p=it.smoothstep(_,.02,.9),b;if(Ua){let T=h*512+u;o&&(Ua[T]=_>0?Math.round(255*bv(g,_,m)):0),b=Ua[T]/255}else{let T=.52+.2*Math.sin(g*9.1+m*7.7+_*4.3)*Math.cos(m*9.3-g*4.2)+.1*Math.sin(g*22.4-m*16.3+_*12.4)+.045*Math.cos(g*51.4+_*27.8-m*28.1);b=it.smoothstep(T,.64,.79)*it.smoothstep(_,.025,.23)*.76}let S=Math.pow(Math.max(0,g*c.x+_*c.y+m*c.z),120)*.15,y=(h*512+u)*4;for(let T=0;T<3;T++){let M=_<0?it.lerp(a[T],r[T],it.smoothstep(_,-.26,0)):it.lerp(r[T],s[T],p);n[y+T]=Math.round(Math.min(255,it.lerp(M,[239,245,248][T],b)+255*S))}n[y+3]=255}let l=new _n(n,512,256,cn);return l.mapping=Ar,l.colorSpace=Ht,l.minFilter=l.magFilter=_t,l.needsUpdate=!0,l}function xv(){let i=document.getElementById("lake-field"),e=JSON.parse(i.textContent);i.remove();let t=Uint8Array.from(atob(e.rgba),s=>s.charCodeAt(0));if(t.length!==e.width*e.height*4)throw new Error("Lake depth field is incomplete");let n=new _n(t,e.width,e.height,cn);return n.colorSpace=Cn,n.minFilter=n.magFilter=_t,n.needsUpdate=!0,{texture:n,span:new Ye(e.span[0],e.span[1])}}function vv(){let t=new Uint8Array(262144);function n(a,o,c,l){a=(a%c+c)%c,o=(o%c+c)%c;let h=Math.imul(a+1,374761393)^Math.imul(o+1,668265263)^Math.imul(l,1442695041);return h=Math.imul(h^h>>>13,1274126177),((h^h>>>16)>>>0)/4294967296}function s(a,o,c,l){let h=a*c,u=o*c,d=Math.floor(h),f=Math.floor(u),g=h-d,_=u-f,m=g*g*(3-2*g),p=_*_*(3-2*_);return it.lerp(it.lerp(n(d,f,c,l),n(d+1,f,c,l),m),it.lerp(n(d,f+1,c,l),n(d+1,f+1,c,l),m),p)}for(let a=0;a<256;a++)for(let o=0;o<256;o++){let c=(o+.5)/256,l=(a+.5)/256,h=c*34,u=l*34,d=Math.floor(h),f=Math.floor(u),g=0;for(let b=-1;b<=1;b++)for(let S=-1;S<=1;S++){let y=d+S,T=f+b;if(n(y,T,34,17)<.47)continue;let M=h-y-.18-.64*n(y,T,34,31),C=u-T-.18-.64*n(y,T,34,37),x=.13+.29*n(y,T,34,41),w=Math.hypot(M,C*(.76+.48*n(y,T,34,57)))/x,R=1-it.smoothstep(w,.4,1);g=Math.max(g,R*(.55+.45*n(y,T,34,61)))}let _=(a*256+o)*4,m=.52*s(c,l,7,5)+.32*s(c,l,19,9)+.16*s(c,l,57,11),p=.6*s(c,l,83,13)+.4*s(c,l,127,23);t[_]=Math.round(255*m),t[_+1]=Math.round(255*g),t[_+2]=Math.round(255*p),t[_+3]=255}let r=new _n(t,256,256,cn);return r.colorSpace=Cn,r.wrapS=r.wrapT=si,r.generateMipmaps=!0,r.minFilter=zn,r.magFilter=_t,r.needsUpdate=!0,r}function _v(i,e){return{name:"ClearForestLake",uniforms:ks.merge([Me.lights,i,{lakeDepthMap:{value:e.texture},lakeSpan:{value:e.span},lakeBedMap:{value:re?vv():null},lakeSunDir:{value:lt.position.clone().normalize()},lakeSunColor:{value:lt.color.clone().multiplyScalar(lt.intensity)}}]),vertexShader:`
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
      ${re?"uniform sampler2D lakeBedMap;":""}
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
      ${Or}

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
        ${re?`// Refract the short wave trains around broad surface undulations.
        // Their crests separate and join instead of forming a crosshatch.
        vec2 wavePoint=vLake+.095*vec2(sin(vLake.y*2.4+.37*time),sin(vLake.x*2.1-.28*time));`:"vec2 wavePoint=vLake;"}
        vec2 gradient=waveSlope(wavePoint,vec2(.76,.65),8.6,${re?".0033":".0032"},1.35,.6)
          +waveSlope(vLake,vec2(.92,-.39),14.4,${re?".0024":".0019"},1.90,2.1)
          +waveSlope(wavePoint,vec2(.19,.98),26.3,.00085,2.75,1.0)
          +waveSlope(vLake,vec2(-.55,.83),42.1,${re?".00040":".00032"},3.15,4.3)
          ${re?"+waveSlope(vLake,vec2(-.81,.59),18.2,.00095,1.64,3.1)":""};
        gradient*=mix(.36,1.0,shore)*(1.0+${re?".92":"1.15"}*wind);
        ${re?"gradient*=mix(.76,1.0,smoothstep(.02,.23,waterData.g))*mix(1.0,.65,deep*shore);":""}
        ${re?`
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
            float delta=distance-(${re?".017+.46*age":".025+.42*age"});
            float width=${re?".039+.017*age":".066"};
            float fade=${re?"smoothstep(.018,.15,age)":"min(1.0,age*8.0)"}*pow(1.0-age/2.15,1.45);
            ${re?`fade*=mix(.58,1.0,smoothstep(.005,.14,waterData.g))
              *(.86+.14*dot(radial,vec2(.78,.62)));`:""}
            float profile=delta/width;
            float packet=exp(-profile*profile)*fade;
            float slope=-${re?".00185":".0023"}*packet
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
        vec2 shift=projectedUV(vLake+gradient*mix(${re?".46,1.58":".30,1.18"},shore))-projectedUV(vLake);
        reflectionUV=clamp(reflectionUV+shift,vec2(.002),vec2(.998));
        vec2 blur=${re?"vec2(.0012,.0008)":"vec2(.0016,.0010)"}*mix(1.25,.65,shore);
        vec3 reflection=texture2D(tDiffuse,reflectionUV).rgb*.70
          +texture2D(tDiffuse,clamp(reflectionUV+blur,vec2(.002),vec2(.998))).rgb*.15
          +texture2D(tDiffuse,clamp(reflectionUV-blur,vec2(.002),vec2(.998))).rgb*.15;
        // Lake-bottom color is transmitted/scattered through the shallow water.
        // The measured basin determines the boundary, not a generic ellipse.
        ${re?`float shadow=1.0;
        #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
          DirectionalLightShadow frontShadow=directionalLightShadows[ 0 ];
          if ( receiveShadow ) shadow=getShadow( directionalShadowMap[ 0 ], frontShadow.shadowMapSize,
            frontShadow.shadowIntensity, frontShadow.shadowBias, frontShadow.shadowRadius, vDirectionalShadowCoord[ 0 ] );
        #endif`:"float shadow=getShadowMask();"}
        ${re?`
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
        ${re?"result=mix(result,vec3(.075,.225,.287),.095*deep*shore*(1.0-fresnel));":""}
        // Directional GGX specular lobe: glints occur only where normal/view/sun
        // align, and are attenuated by the existing tree shadow.
        vec3 halfDir=normalize(viewDir+lightDir);float NoH=max(0.0,dot(normal,halfDir));float VoH=max(0.0,dot(viewDir,halfDir));
        float rough=mix(${re?".17,.082":".19,.105"},shore)+.025*wind;
        ${rn?"rough=mix(rough,.27,smoothstep(.91,.995,dot(vWaterUp,viewDir))*smoothstep(.91,.995,dot(vWaterUp,lightDir)));":""}
        float a=rough*rough;float a2=a*a;
        float denom=NoH*NoH*(a2-1.0)+1.0;float D=a2/(PI*denom*denom+.00001);
        float k=(rough+1.0)*(rough+1.0)*.125;
        float G=(NoV/(NoV*(1.0-k)+k))*(NoL/(NoL*(1.0-k)+k));
        float F=.0204+.9796*pow(1.0-VoH,5.0);
        float glint=min(1.35,D*G*F*NoL/max(.0001,4.0*NoV*NoL))*shadow;
        result+=lakeSunColor*glint*${rn?`mix(${re?".61":".49"},.25,smoothstep(.91,.995,dot(vWaterUp,viewDir))*smoothstep(.91,.995,dot(vWaterUp,lightDir)))`:".49"};
        // Extended sky/diffuse lobe: even when the sharp solar hotspot is not
        // aligned with the viewer, changing wave normals create restrained
        // light-dark waterlets. The shallow contact rings also modulate sky
        // radiance so the drinking ripple is visible in near-overhead views.
        float slopeLight=clamp(dot(normal,lightDir)-dot(vWaterUp,lightDir),-.13,.13);
        float broadGlint=pow(NoH,18.0)*NoL*.018;
        result+=lakeSunColor*(broadGlint+${re?".082":".064"}*slopeLight)*shadow;
        result+=${re?"vec3(.058,.083,.100)":"vec3(.039,.057,.073)"}*contactSky*mix(.52,1.0,shadow);
        gl_FragColor=vec4(result,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}}function yv(i,e=[],t=[]){i.updateWorldMatrix(!0,!1);let n=i.geometry.clone().applyMatrix4(i.matrixWorld);n.computeBoundingBox();let s=n.boundingBox.getCenter(new F);n.translate(-s.x,-s.y,-s.z).rotateX(Math.PI/2);let r=[],a=i.userData.drink_ripple_events||[];for(let x=0;x<4;x++)r.push(new F(a[x*3+1]??0,a[x*3+2]??0,a[x*3]??50));let o={...ks.clone(Nr.ReflectorShader.uniforms),time:{value:0},drinkTime:{value:0},rippleEvents:{value:r},lakeCenter:{value:new Ye(s.x,s.z)}},c={name:"SpringLake",uniforms:o,vertexShader:`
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
      ${Or}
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
    `},l=Na?xv():null,h=l?_v(o,l):c,u=re?Zc?384:768:mt?iu(mn):Na?640:512,d=new Nr(n,{color:4034482,textureWidth:u,textureHeight:u,multisample:0,clipBias:.001,shader:h});if(l){let x=d.material;x.lights=!0,x.uniforms.lakeDepthMap.value=l.texture,x.needsUpdate=!0,d.receiveShadow=!0,re&&(x.uniforms.cardLightPlane=lu),re&&(Ee.dataset.lakeFinish="refracted-sediment-fresnel")}d.position.copy(s),d.rotation.x=-Math.PI/2;let f=Na?qf():gv(),g=new Map;gs&&g.set(re?Ai:Pa,f);let _=d.onBeforeRender.bind(d),m=d.getRenderTarget();n.computeBoundingBox();let p=n.boundingBox,b=new yt;function S(x){let w=d.material.uniforms.textureMatrix.value,R=1.15,I=1,U=1,V=0,X=0;m.scissorTest=!1;for(let ve=0;ve<4;ve++){let _e=ve&1?p.max.x+R:p.min.x-R,tt=ve&2?p.max.y+R:p.min.y-R;if(b.set(_e,tt,0,1).applyMatrix4(w),b.w<=.08)return;let st=b.x/b.w,Pe=b.y/b.w;I=Math.min(I,st),V=Math.max(V,st),U=Math.min(U,Pe),X=Math.max(X,Pe)}let P=it.clamp,G=P(Math.floor(I*m.width)-8,0,m.width),D=P(Math.floor(U*m.height)-8,0,m.height),ee=P(Math.ceil(V*m.width)+8,0,m.width),ae=P(Math.ceil(X*m.height)+8,0,m.height);if(ee<=G||ae<=D)return;let fe=(ee-G)*(ae-D)/(m.width*m.height);fe>=.9||(m.scissor.set(G,D,ee-G,ae-D),m.scissorTest=!0,x.setRenderTarget(m),Ee.dataset.reflectionFill=fe.toFixed(3))}let y=-1/0,T,M,C=0;return d.onBeforeRender=(...x)=>{let w=performance.now(),R=m.width,I=re?Ai:Pa;if(re){let D=I===M&&R===C;if(D&&Jf||D&&w-y<(mn==="motion"?340:Hi==="full"?400:240))return}else if(mt&&T===mn&&w-y<(mn==="motion"?115:92))return;let U=x[1],V=U.background,X=U.onBeforeRender;if(gs){if(!g.has(I)){let D=re?new F(...Xf[Ai]):lt.position;g.set(I,qf(D))}f=g.get(I)}U.background=f,re&&(U.onBeforeRender=(D,ee,ae,fe)=>{X.call(U,D,ee,ae,fe),fe===m&&(Ee.dataset.reflectionFill="1.000",S(D))});let P=[];if(mt)for(let D of e)D.visible&&(P.push(D),D.visible=!1);let G=[];for(let{mesh:D,levels:ee}of t)!D.visible||D.geometry===ee.balanced||(G.push({mesh:D,geometry:D.geometry}),D.geometry=ee.balanced);try{_(...x),y=w,T=mn,C=R,M=I}finally{for(let{mesh:D,geometry:ee}of G)D.geometry=ee;for(let D of P)D.visible=!0;U.background=V,U.onBeforeRender=X,m.scissorTest=!1}},i.removeFromParent(),gt.add(d),d}var Kf=1.16*1.13,Zf=.23;function Sv(i,e,t){let{smoothstep:n}=it;for(let s=0;s<i.length;s+=16){let r=i[s+12],a=i[s+14],o=e?-1:1,c=Math.sin(.91*r+1.27*a+.9*Math.sin(1.72*a))*Math.cos(.79*a-.65*r),l=Math.hypot((r-2.95)/2.85,(a-.54)/1.95),h=e?0:Math.exp(-(((l-1.19)/.21)**2)),u=e?0:(1-n(r,-.85,-.38))*n(a,.48,1.12)*(1-n(a,3.28,3.96)),d=e?0:Math.exp(-(((r+.01)/1.22)**2+((a-1.36)/.95)**2)),f=1.15-.07*u-.1*d,g=Math.hypot(i[s+4],i[s+5],i[s+6]),m=.24*Math.exp(e?-(((r-5.35)/1.38)**2+((a-.6*r+2.21)/.66)**2):-(((r+1.87)/.93)**2+((a-2.4)/.79)**2))*n(g*t,.15,.44),p=(1+.21*c+.25*h-.11*u-.53*d)*f*(1-m),b=1.13*Math.sin(.94*a+.58*r)+.83*Math.sin(1.42*r-.55*a),S=Math.sin(27.3*r+19.6*a),y=(.16+.1*c+.065*S)*g*o,T=(2.95-r)/2.85,M=(.54-a)/1.95,C=.26*h*(1-d)*g*o/Math.max(.1,l);i[s+4]=i[s+4]*p+y*Math.cos(b)+C*T,i[s+5]*=p,i[s+6]=i[s+6]*p+y*Math.sin(b)+C*M}}function Ev(i,e,t){let n=i.geometry,s=n.getAttribute("position"),r=n.getAttribute("_windshift"),a=t?Zf/.115:.16/.09;for(let o=0;o<s.count;o++)s.setY(o,s.getY(o)+r.getX(o)*a*(e?-1:1));n.computeBoundingBox(),n.computeBoundingSphere()}function Mv(i,e){let t=new Float32Array(e.length*6),n=new Float32Array(e.length*4),s=1/0,r=-1/0;for(let o=0;o<e.length;o++){let c=e[o]*16,l=o*6,h=i[c+12],u=i[c+13],d=i[c+14],f=u<0?-1:1,g=Math.max(1e-4,Math.hypot(i[c],i[c+1],i[c+2])),_=Math.max(1e-4,Math.hypot(i[c+4],i[c+5],i[c+6])),m=Math.max(1e-4,Math.hypot(i[c+8],i[c+9],i[c+10])),p=du(h,d*f);s=Math.min(s,p),r=Math.max(r,p),t[l]=p,t[l+1]=_*.3*(i[c]*.72-i[c+2]*.69*f)/(g*g),t[l+2]=_*.3*(i[c+8]*.72-i[c+10]*.69*f)/(m*m),t[l+3]=Math.sin(h*6-d*3),t[l+4]=Math.cos(h*6-d*3),t[l+5]=.91+.09*Math.sin(h*5.1+d*4),n[o*4+3]=.88+.18*Math.sin(h*1.6+Math.sin(d*2.2))*Math.cos(d*1.32-h*.41)+.12*Math.sin(h*4+d*4.2)}let a={attribute:new bi(n,4).setUsage(Dc),coefficients:t,firstDelay:s,lastDelay:r,quiet:!0};return $f(a,0),a}function $f(i,e){let t=i.attribute.array,n=i.coefficients,s=e%5-.24,r=s<i.firstDelay-1.34||s>i.lastDelay+1.34;if(r&&i.quiet)return!1;i.quiet=r;let a=Math.sin(e*13),o=Math.cos(e*13);for(let c=0;c<i.attribute.count;c++){let l=c*6,h=c*4,u=(s-n[l])/.42,d=r?0:Math.exp(-u*u),f=d*(.83+.17*(a*n[l+4]+o*n[l+3]));t[h]=n[l+1]*f,t[h+1]=n[l+2]*f,t[h+2]=d*n[l+5]}return i.attribute.needsUpdate=!0,!0}function ou(i,e){let t=new Gt;t.setIndex(i.index);for(let[n,s]of Object.entries(i.attributes))t.setAttribute(n,s);t.setAttribute("grassWind",e.attribute);for(let n of i.groups)t.addGroup(n.start,n.count,n.materialIndex);return t.setDrawRange(i.drawRange.start,i.drawRange.count),t.boundingBox=i.boundingBox,t.boundingSphere=i.boundingSphere,t}async function Tv(){let i=mv(),e=JSON.parse(document.getElementById("grass-placements").textContent);document.getElementById("grass-placements").remove();let t=await new Gc().setMeshoptDecoder(wf).parseAsync(await i,""),n=t.scene;n.updateMatrixWorld(!0);let s=n.getObjectByName(Rt.sanitizeNodeName("\u6B63\u9762 \xB7 \u6E56\u9762")),r=n.getObjectByName("\u6B63\u9762\u5730\u5F62"),a;if(re){if(!(s instanceof At)||!(r instanceof At))throw new Error("The lake and its front terrain are required for shoreline shading");a=kf(s,r)}let o=new Map,c=[];if(mt&&n.traverse(N=>{if(!(N instanceof At)||!N.userData.preview_lod_source)return;let $=N.userData.preview_lod_type+"/"+N.userData.preview_lod_source,ce=o.get($)||{},xe=N.userData.preview_lod_level;N.geometry.computeBoundingSphere(),ce[xe]=N.geometry,o.set($,ce),c.push(N)}),mt&&o.size!==33)throw new Error("Missing shared forest/grass detail assets");for(let N of c)N.removeFromParent();function l(N,$,ce){let xe=o.get(N+"/"+$);if(mt&&(!xe?.balanced||!xe?.motion))throw new Error("Missing detail levels: "+N+"/"+$);return{full:ce,balanced:xe?.balanced||ce,motion:xe?.motion||ce}}let h=[],u=[],d=[],f=[],g=[],_=[],m=[],p=[],b=[],S,y=new Set;if(n.traverse(N=>{if(N.userData.preview_tree){re&&(N.scale.y*=Kf,N.updateWorldMatrix(!0,!0));let ce=N.getWorldPosition(new F),xe=!!N.userData.preview_rear_tree;u.push({root:N,base:N.quaternion.clone(),delay:du(ce.x,xe?-ce.z:ce.z),rear:xe,bounds:re?new fn().setFromObject(N).expandByScalar(.23):void 0}),mt&&xe&&p.push(N)}if(N.userData.preview_crown){let ce=N.getWorldPosition(new F);if(d.push({root:N,base:N.quaternion.clone(),delay:du(ce.x,N.userData.preview_rear_crown?-ce.z:ce.z),phase:ce.x+ce.z}),mt&&N instanceof At){let xe=l("crown",N.userData.crown_lod_key,N.geometry),Se=re?{...xe,balanced:xe.motion}:xe;f.push({mesh:N,levels:Se}),N.geometry=Se.balanced}}if(!(N instanceof At))return;if(re&&N.userData.preview_shell_turf&&(N.renderOrder=9-Number(N.userData.shell_layer||1)),mt&&N.userData.trunk_lod_key){let ce=l("trunk",N.userData.trunk_lod_key,N.geometry),xe=re?{...ce,balanced:ce.motion}:ce;f.push({mesh:N,levels:xe}),N.geometry=xe.balanced}let $=N.material;if(re&&$.name.includes("\u6797\u4E0B\u5730\u9762")&&(N.renderOrder=10),N.userData.preview_rear_wind||N.userData.preview_flower_wind){if(!N.geometry.getAttribute("_windshift"))throw new Error("Vegetation wind attribute is missing");re&&Ev(N,!!(N.userData.preview_flower_rear||N.name.startsWith("\u80CC\u9762")),!!N.userData.preview_flower_wind),au($)}if(y.has($)||(y.add($),re&&$.name==="roe-deer"&&($.color.multiplyScalar(1.075),$ instanceof yn&&($.sheen=.17,$.sheenColor.setHex(10254422),$.sheenRoughness=.74),$.onBeforeCompile=ce=>{jc(ce,152,39e-5),ce.fragmentShader=ce.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
          `),ce.fragmentShader=ce.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectDiffuse *= vec3(1.25,1.23,1.21);`)},$.customProgramCacheKey=()=>"roe-deer-coat-relief"),/草簇|针叶|阔叶/.test($.name)&&($.transparent=!1,$.alphaTest=.26,$.depthWrite=!0,$.side=Wt,$.color.setRGB(1,1,1),($.name.includes("\u9488\u53F6")||$.name.includes("\u9614\u53F6"))&&pv($,$.name.includes("\u9614\u53F6")),$.needsUpdate=!0),$.name.includes("\u6797\u4E0B\u5730\u9762")&&($.color.setRGB(1,1,1),gn&&hv($,a)),Qi&&N.userData.preview_shell_turf&&uv($,Number(N.userData.shell_layer||1)),$.name.includes("\u7EC6\u8349\u53F6")&&($.side=Wt,$.vertexColors=!0),$.name.includes("\u771F\u5B9E\u6625\u82B1")&&($.side=Wt,$.vertexColors=!0),$.name.includes("\u8349\u672C\u82B1\u74E3\u4E0E\u7EC6\u53F6")&&($.side=Wt,$.vertexColors=!0),re&&/细草叶|草簇|林地短绒|林下地面|正面 · 绒草/.test($.name)&&$.color.multiply(Yf),Vi&&N.userData.preview_shore_stones&&($.vertexColors=!0,$.onBeforeCompile=ce=>jc(ce,95,.0014),$.customProgramCacheKey=()=>"real-shore-stone-microtexture",$.needsUpdate=!0)),N.userData.preview_grass_template)h.push(N);else if(N.name.includes("\u6E56\u9762"))S=N;else if(N.castShadow=!N.userData.preview_shell_turf&&!/地形|绒草|长草/.test(N.name),N.receiveShadow=!0,mt&&(N.userData.preview_flower_wind||N.userData.preview_rear_wind||N.userData.preview_shell_turf)){let ce=!!(N.userData.preview_flower_rear||N.userData.preview_shell_rear||N.name.startsWith("\u80CC\u9762"));b.push({mesh:N,rear:ce}),ce&&p.push(N),N.castShadow&&m.push(N)}}),gt.add(n),a&&(au(a.grass.material),gt.add(a.pebbles,a.grass),Ee.dataset.shorePebbles=String(a.pebbles.count),Ee.dataset.shoreGrassBlades=String(a.bladeCount),Ee.dataset.shoreOverhangingBlades=String(a.overhangingBlades),Ee.dataset.shoreSedgeClusters=String(a.sedgeClusters),Ee.dataset.mossPatches=String(a.mossPatches),Ee.dataset.shoreFinish="short-green-waterline-grass"),re){let N=n.getObjectByName("\u80CC\u9762\u5730\u5F62");if(!(N instanceof At))throw new Error("Rear terrain is required for the undergrowth");let{mesh:$,count:ce}=Gf(N);au($.material),gt.add($),b.push({mesh:$,rear:!0}),p.push($),Ee.dataset.rearUnderstory=String(ce);for(let xe of b)xe.mesh.geometry.computeBoundingBox(),xe.bounds=xe.mesh.geometry.boundingBox.clone().applyMatrix4(xe.mesh.matrixWorld).expandByScalar(.16)}let T=new Ve;function M(){if(g.length){for(let N of u)N.root.visible&&N.root.updateMatrix();for(let N of g){let $=0,ce=!1;for(let xe of N.parts)xe.root.visible&&(xe.source.updateMatrix(),T.multiplyMatrices(xe.mount,xe.root.matrix).multiply(xe.source.matrix),xe.shape&&T.multiply(xe.shape),N.mesh.setMatrixAt($,T),xe.tint&&N.tints[$]!==xe.tint&&(N.mesh.setColorAt($,xe.tint),N.tints[$]=xe.tint,ce=!0),$++);N.mesh.count=$,N.mesh.visible=$>0,N.mesh.instanceMatrix.needsUpdate=!0,ce&&N.mesh.instanceColor&&(N.mesh.instanceColor.needsUpdate=!0)}}}if(re){let N=new Map(u.map(Se=>[Se.root,Se]));gt.updateWorldMatrix(!0,!0);let $=gt.matrixWorld.clone().invert(),ce=new Map,xe=0;for(let Se of f){let je=Se.mesh.parent,Fe=je&&N.get(je);if(!je?.parent||!Fe)throw new Error("Tree part is missing its animation root");let St=Se.mesh.material,Xe=Se.levels.balanced.uuid+"/"+St.uuid+"/"+Fe.rear,We=ce.get(Xe)||{levels:Se.levels,rear:Fe.rear,parts:[]},Dt=new Ve().multiplyMatrices($,je.parent.matrixWorld),ct=Math.sin(je.position.x*2.71+je.position.z*4.13),zt=1+.044*ct,$t=!!Se.mesh.userData.preview_crown,hn=$t?new Ue(zt*(1+.034*ct),zt,zt*(1-.044*ct)):void 0,qt=$t&&St.name.includes("\u9488\u53F6")&&Math.abs(ct)>.42?new Ve().makeScale(1+.135*ct,1+.025*ct,1-.1*ct):void 0;qt&&xe++,We.parts.push({source:Se.mesh,root:je,mount:Dt,tint:hn,shape:qt}),ce.set(Xe,We)}f.length=0;for(let Se of ce.values()){let je=Se.parts[0].source,Fe=new xi(Se.levels.balanced,je.material,Se.parts.length);Fe.instanceMatrix.setUsage(Dc),Fe.castShadow=je.castShadow,Fe.receiveShadow=je.receiveShadow,Fe.frustumCulled=!1;for(let St of Se.parts)St.source.visible=!1;gt.add(Fe),g.push({mesh:Fe,rear:Se.rear,parts:Se.parts,tints:[]}),f.push({mesh:Fe,levels:Se.levels}),Se.rear&&p.push(Fe)}M(),Ee.dataset.treeBatches=String(g.length),Ee.dataset.treeHeightScale=Kf.toFixed(3),Ee.dataset.grassHeightScale="1.15",Ee.dataset.flowerHeightScale=(1+Zf).toFixed(2),Ee.dataset.needleVariants=String(xe)}let C=new Ve,x=0,w=0,R=0,I=new Set,U=new Map,V=wi?JSON.parse(document.getElementById("grass-quality-data").textContent):{},X=[];function P(N){let $=new Gt;return $.setAttribute("position",new Ft(N.position,3)),$.setAttribute("color",new Ft(N.color,3)),$.setIndex(N.index),$.computeVertexNormals(),$.computeBoundingBox(),$.computeBoundingSphere(),$}for(let N of h){let hn=function(qt,Pn,Ln=!1){let un=re?Mv(ce,qt):void 0,E=Xe,k=un?{full:ou(St.full,un),balanced:ou(E,un),motion:ou(St.motion,un)}:St,Q=new xi(k.full,N.material,qt.length);for(let W=0;W<qt.length;W++)C.fromArray(ce,qt[W]*16),Q.setMatrixAt(W,C);Q.instanceMatrix.needsUpdate=!0,Q.receiveShadow=!0,Q.castShadow=Pn,Pn&&(U.has(xe)||U.set(xe,fv(xe)),Q.customDepthMaterial=U.get(xe),Ln||(w+=qt.length)),Q.computeBoundingSphere(),Q.boundingSphere&&(Q.boundingSphere.radius+=.08),re&&Ln&&(Q.computeBoundingBox(),Q.boundingBox.expandByScalar(.35)),mt&&(Q.geometry=Ln?k.full:k.balanced,Q.visible=!Ln);let q=!We&&$.includes("_tall_");return gt.add(Q),_.push({mesh:Q,rear:We,levels:k,detailOnly:Ln,cast:Pn,reflects:q,wind:un}),mt&&!q&&p.push(Q),Ln||(x+=Q.count),Q},$=N.userData.preview_grass_source||N.name,ce=e[$];if(!ce)throw new Error("Grass template is missing: "+N.name);let xe=N.material,Se=l("grass",$,N.geometry),je=$.includes("FineGrass_");if(re&&je)for(let qt of new Set(Object.values(Se)))zf(qt);let Fe=$.includes("_tall_"),St=re&&!je?{full:Se.balanced,balanced:Fe?Se.balanced:Se.motion,motion:Se.motion}:Se,Xe=re&&je?Hf(St.balanced):St.balanced;re&&je&&(R+=Xe.getIndex().count/3*(ce.length/16));let We=!!N.userData.preview_rear_grass;I.has(xe)||(dv(xe),I.add(xe));let Dt=[],ct=[];N.geometry.computeBoundingBox();let zt=N.geometry.boundingBox,$t=Math.max(Math.abs(zt.min.y),Math.abs(zt.max.y));re&&Sv(ce,We,$t);for(let qt=0;qt<ce.length/16;qt++){let Pn=qt*16,Ln=$t*Math.hypot(ce[Pn+4],ce[Pn+5],ce[Pn+6]),un=Math.sin(ce[Pn+12]*17.331+ce[Pn+14]*53.773)*41237.19;(rn&&Ln>(Vi?.38:.33)&&un-Math.floor(un)<($.includes("tall")?.27:.095)?ct:Dt).push(qt)}let kr=hn(Dt,!1);if(ct.length&&hn(ct,!0),mt)for(let[qt,Pn]of[[Dt,!1],[ct,!0]]){let Ln=Array.from({length:12},()=>[]);for(let un of qt)Ln[Of(ce[un*16+12],ce[un*16+14])].push(un);for(let un of Ln)un.length&&hn(un,Pn,!0)}if(N.removeFromParent(),wi&&V[$]){let qt=V[$];X.push({mesh:kr,original:kr.geometry,fine:P(qt.fine),dense:P(qt.dense)})}}if(rn&&(Ee.dataset.shadowGrass=String(w)),re&&(Ee.dataset.overviewFineBlades=String(R)),wi){let $=function(ce){for(let xe of X)xe.mesh.geometry=ce==="A"?xe.original:ce==="B"?xe.fine:xe.dense,xe.mesh.computeBoundingSphere();jf.value=ce==="D"?1:0,Kc("C"),ce==="D"&&(lt.intensity*=.94,lt.color.setRGB(1,.94,.78),qc.intensity*=1.25,Pr.intensity*=1.19,ps.intensity*=1.12),Ee.dataset.quality=ce;for(let xe of N)document.getElementById("quality-"+xe).setAttribute("aria-pressed",String(xe===ce))};if(X.length!==8)throw new Error("Eight fine-grass comparison templates are required");let N=["A","B","C","D"];for(let ce of N)document.getElementById("quality-"+ce).addEventListener("click",()=>$(ce));$("A"),Yn.viewRelief()}let G=Object.values(e).reduce((N,$)=>N+$.length/16,0),D=ms?Number(document.body.dataset.frontTrees):gn||document.body.dataset.look==="garden"?82:79,ee=ms?Number(document.body.dataset.rearTrees):gn||document.body.dataset.look==="garden"?30:29,ae=u.filter(N=>!N.rear).length,fe=u.filter(N=>N.rear).length;if(!S||x!==G||ae!==D||fe!==ee)throw new Error(`The live card geometry is incomplete (grass ${x}/${G}, trees ${ae}/${D} + ${fe}/${ee}).`);let ve=Number(S.userData.drink_cycle_seconds||14),_e=yv(S,p,re?f:[]),tt=new Mr(n),st=t.animations.find(N=>N.name.toLowerCase()==="drink_cycle"),Pe=t.animations.find(N=>N.name.toLowerCase()==="idle");if(!st)throw new Error("The deer drinking animation is missing.");tt.clipAction(st||Pe).play();let se=Math.min(...st.tracks.map(N=>N.times[0])),ge=new Us,ue=new F,De=new F,ze=new Mt,Le=new F(1,0,0),rt=new F,Ze=new F,$e=1;function ot(N,$=lt){if(re&&(cu||Ai!=="upper-right")){let[ce,xe,Se]=Xf[Ai];rt.set(ce,xe*N,Se*N)}else Pa==="top"?rt.set(0,20*N,0):Pa==="right"?rt.set(10.4,15.8*N,-4.7):rt.set(-11,9.3*N,-3*N);$.position.copy(rt.applyQuaternion(gt.quaternion)).add(gt.position),$.shadow.camera.up.copy(Ze.set(0,0,-N).applyQuaternion(gt.quaternion))}let Oe=new F,Tt=new Mt,xt=ps.position.clone(),Xt=window.matchMedia("(prefers-reduced-motion: reduce)"),L=0,wt=0,et=0,vt=new Mt,Y=new Mt,ke=new F;function A(N){if(Math.abs(Oe.y)<.25||N.isEmpty())return!1;for(let $=0;$<8;$++){let ce=$&1?N.max.x:N.min.x,xe=$&2?N.max.y:N.min.y,Se=$&4?N.max.z:N.min.z;if(xe*Oe.y>=0)return!1;let je=Oe.y/(Oe.y-xe);if(je<=0||je>=1)return!1;let Fe=Oe.x+(ce-Oe.x)*je,St=Oe.z+(Se-Oe.z)*je;if(Math.abs(Fe)>8.59||Math.abs(St)>4.84)return!1}return!0}let v=0,O=0,Z={mode:"balanced",lastMotion:-1/0},H={motion:"\u4E92\u52A8\u9884\u89C8",balanced:"\u7CBE\u7EC6\u5168\u666F",full:re?"\u7EC6\u8282\u89C6\u89D2":"\u9AD8\u6E05\u5FAE\u8DDD"},j=re?"\u68EE\u6797\u6D41\u5149 \xB7 35\u4E07\u8349":"\u68EE\u6797\u6D41\u5149",te=re?"":" \xB7 \u53F3\u4E0A\u65E5\u5149",z=-1/0,K=0,le=performance.now(),pe=!1,ie=1,oe=0,we=new Ve,Ce=new Ve,Qe=new Ve,B=new Map,he=0,J=0,me=-1/0,de=new is,ne=new Ve;mt&&(bt.shadowMap.autoUpdate=!1,Ee.dataset.renderMode=mn,Ee.dataset.lodAssets=String(o.size),Ee.dataset.grassChunks=String(_.filter(N=>N.detailOnly).length),re&&(Ee.dataset.lightContinuity="locked",Ee.dataset.motionGeometry="balanced",Ee.dataset.motionShadows="preserved",Ee.dataset.motionPipeline="same-quality-per-view",Ee.dataset.visualDetail=Hi,Ee.dataset.cameraPreset="overview",Ee.dataset.mirrorSize=String(_e.getRenderTarget().width),Ee.dataset.grassWind="per-instance",Ee.dataset.grassGeometry="full-density-fine-blades-with-simplified-tufts",Ee.dataset.hover="enabled"));function be(N=!1){if(!ln)return;let $=new Map,ce=[..._,...b,...g],xe=ce.map(Xe=>Xe.mesh.visible),Se=u.map(Xe=>Xe.root.visible),je=f.map(Xe=>Xe.mesh.geometry),Fe=_e.visible,St=new dn(1,1);gt.updateMatrix();try{for(let Xe of u)Xe.root.visible=!0;M();for(let Xe of f)Xe.mesh.geometry=Xe.levels.balanced;_e.visible=!1,ot(1),ot(-1,ln);for(let Xe of[1,-1]){let We=Xe===-1,Dt=We?ln:lt;ln.castShadow=We;for(let ct of _)ct.mesh.visible=ct.rear===We&&!ct.detailOnly&&ct.cast;for(let ct of b)ct.mesh.visible=ct.rear===We&&ct.mesh.castShadow;for(let ct of g)ct.mesh.visible=ct.rear===We;if(Dt.shadow.map=null,Dt.shadow.needsUpdate=!0,bt.shadowMap.needsUpdate=!0,bt.setRenderTarget(St),bt.render(Nn,Lt),!Dt.shadow.map)throw new Error("Could not prepare both card shadows");$.set(Xe,{map:Dt.shadow.map,cardToShadow:Dt.shadow.matrix.clone().multiply(gt.matrix)})}}catch(Xe){for(let We of $.values())We.map.dispose();throw lt.shadow.map=B.get(1)?.map??null,ln.shadow.map=B.get(-1)?.map??null,bt.shadowMap.needsUpdate=!1,Xe}finally{ln.castShadow=!0,bt.setRenderTarget(null),St.dispose(),_e.visible=Fe,u.forEach((Xe,We)=>Xe.root.visible=Se[We]),f.forEach((Xe,We)=>Xe.mesh.geometry=je[We]),M(),ce.forEach((Xe,We)=>Xe.mesh.visible=xe[We])}if(N)for(let Xe of B.values())Xe.map.dispose();B=$}if(re){let N=new Set;gt.traverse($=>{if($ instanceof At)for(let ce of Array.isArray($.material)?$.material:[$.material]){if(!(ce instanceof An)||N.has(ce))continue;N.add(ce);let xe=ce.onBeforeCompile,Se=ce.customProgramCacheKey();ce.onBeforeCompile=function(je,Fe){xe.call(this,je,Fe),je.uniforms.cardLightPlane=lu},ce.customProgramCacheKey=()=>Se+"|card-face-sun"}}),Ee.textContent="\u6B63\u5728\u51C6\u5907\u68EE\u6797\u5149\u5F71\u2026",Zc?bt.compile(Nn,Lt):await bt.compileAsync(Nn,Lt),be(),bt.domElement.addEventListener("webglcontextrestored",()=>be()),Ee.dataset.shadowCache="card-local-per-face",Ee.dataset.lightHandoff="simultaneous-face-shadows"}function ye(N,$){let ce=$??N;if(N===mn&&ce===Hi)return;let xe=performance.now(),Se=ce!==Hi;if(N!==mn&&mn==="motion"&&(Ee.dataset.lastFlipMs=String(Math.round(xe-he)),Ee.dataset.lastMotionFrames=String(J),Ee.dataset.lastMotionFps=String(Math.round(1e3*J/Math.max(1,xe-he)))),N!==mn&&N==="motion"&&(he=xe,J=0),mn=N,Hi=ce,mu.value=N==="motion"&&!re?1:0,Ee.dataset.renderMode=N,!Se)return;if(!re){let Fe=pu(ce,uu,Yc);Math.abs(bt.getPixelRatio()-Fe)>.001&&bt.setPixelRatio(Fe),La.resize(Yc,Fe)}let je=_e.getRenderTarget();if(!re){let Fe=iu(ce);je.width!==Fe&&je.setSize(Fe,Fe)}for(let Fe of _){let St=Fe.mesh.boundingSphere;if(!re||Fe.detailOnly===(ce==="full")){let Xe=re&&Fe.detailOnly&&St&&Lt.position.distanceTo(St.center)-St.radius*.35>8.25,We=Fe.detailOnly?Xe?"balanced":"full":ce==="full"?"balanced":ce;Fe.mesh.geometry!==Fe.levels[We]&&(Fe.mesh.geometry=Fe.levels[We])}Fe.mesh.castShadow=Fe.cast&&(re||N!=="motion")}for(let Fe of f)Fe.mesh.geometry!==Fe.levels[ce]&&(Fe.mesh.geometry=Fe.levels[ce]);for(let Fe of m)Fe.castShadow=re||N!=="motion";Ee.dataset.visualDetail=ce,Ee.dataset.mirrorSize=String(je.width),re&&(Ee.dataset.lightContinuity="locked",Ee.dataset.motionGeometry=ce,Ee.dataset.motionShadows="preserved",Ee.dataset.cameraPreset=ce==="full"?"detail":"overview",document.getElementById("detail")?.setAttribute("aria-pressed",String(ce==="full"))),!re&&N!=="motion"&&(z=-1/0)}function pt(N,$,ce,xe){if(re){let We=Math.min(.1,Math.max(0,N-wt));wt=N,(xe||ce)&&(et=N+.27);let Dt=Xt.matches||$||ce?0:N<et?.11:1,ct=Dt<L?7.5:2.45;L+=(Dt-L)*(1-Math.exp(-We*ct));let zt=Math.sin(N*Math.PI*2/8.8);gt.position.set(.21*zt,.32*Math.sin(N*Math.PI*2/7.2),.055*Math.sin(N*.82+.4)).multiplyScalar(L).applyQuaternion(Lt.quaternion);let $t=it.degToRad(1.18)*L*Math.sin(N*Math.PI*2/8.8+.42);ke.set(0,1,0).applyQuaternion(Lt.quaternion),gt.quaternion.premultiply(Y.setFromAxisAngle(ke,$t)),gt.updateMatrix(),lt.target.position.copy(gt.position),ln.target.position.copy(gt.position),ps.target.position.copy(gt.position),ps.position.copy(xt).add(gt.position),Ee.dataset.hover=Xt.matches?"reduced":"enabled",Ee.dataset.hoverOffset=gt.position.toArray().map(hn=>hn.toFixed(4)).join(","),Ee.dataset.hoverRock=it.radToDeg($t).toFixed(3),Ee.dataset.hoverStrength=L.toFixed(3)}ue.set(0,1,0).applyQuaternion(gt.quaternion),re&&lu.value.set(ue.x,ue.y,ue.z,-ue.dot(gt.position)),De.copy(Lt.position).sub(gt.position).normalize();let Se=ue.dot(De);if(mt){let We=performance.now(),Dt=re?$&&!ce?"full":"balanced":void 0;if(re&&(Ee.dataset.cameraTravel=ce?"moving":"still",Ee.dataset.cameraHeight=Lt.position.y.toFixed(3)),ye(Pf(Z,xe,Lt.position.length(),We,re?190:180,Dt),Dt),re&&(Jf=mn==="motion"&&!$&&!ce),mn==="motion"&&J++,_e.visible=Se>-.075,re){Oe.copy(Lt.position).sub(gt.position).applyQuaternion(Tt.copy(gt.quaternion).invert());for(let zt of b){let $t=zt.rear?Se>.28:Se<-.28,hn=zt.rear?Se<.965:Se>-.965;zt.mesh.visible=hn&&(!$t||!zt.bounds||!A(zt.bounds))}let ct=0;for(let zt of u){let hn=!((zt.rear?Se>.25:Se<-.25)&&zt.bounds&&A(zt.bounds));zt.root.visible=hn,hn||ct++}Ee.dataset.occludedTrees=String(ct)}else for(let ct of b)ct.mesh.visible=ct.rear?Se<.965:Se>-.965;if(K++,We-le>=1e3){let ct=Math.round(K*1e3/(We-le));Ee.dataset.fps=String(ct),Ee.dataset.shadowReuses=String(oe),Ee.textContent=j+te+" \xB7 "+H[re?Hi:mn]+" \xB7 "+ct+" FPS",K=0,le=We}}Ci&&(Se>.14?$e=1:Se<-.14&&($e=-1),ot(ln?1:$e),ln&&ot(-1,ln));let je=!1,Fe=mt?performance.now():0;ln?(Qe.copy(gt.matrix).invert(),lt.shadow.matrix.copy(B.get(1).cardToShadow).multiply(Qe),ln.shadow.matrix.copy(B.get(-1).cardToShadow).multiply(Qe),oe++):mt&&(je=!pe||$e!==ie||mn!=="motion"&&Fe-z>115,je?bt.shadowMap.needsUpdate=!0:(gt.updateMatrix(),Qe.copy(gt.matrix).invert(),lt.shadow.matrix.copy(we).multiply(Ce).multiply(Qe),oe++)),Ee.dataset.face=Se>.1?"front":Se<-.1?"back":"edge",La.update(N,Se);for(let We of _)We.mesh.visible=(!mt||We.detailOnly===(Hi==="full"))&&(We.rear?Se<.28:Se>-.28);if(re){let We=Hi==="full";We&&(Lt.updateMatrixWorld(),ne.multiplyMatrices(Lt.projectionMatrix,Lt.matrixWorldInverse).multiply(gt.matrix),de.setFromProjectionMatrix(ne));let Dt=0,ct=0,zt=mn!=="motion"||N-me>=.025;zt&&(me=N);for(let $t of _){if(!$t.mesh.visible)continue;let hn=$t.mesh.boundingBox;if(We&&hn&&!de.intersectsBox(hn)&&!($t.reflects&&_e.visible)){$t.mesh.visible=!1,Dt++;continue}zt&&$t.wind&&$f($t.wind,N)&&ct++}Ee.dataset.offscreenGrass=String(Dt),Ee.dataset.windUploads=String(ct)}Ga.value=N;let St=N%ve;tt.setTime(St+se),Ee.dataset.drinkPhase=St.toFixed(2),Ee.dataset.drinkState=St<3.25?"idle":St<5.25?"lowering":St<8.75?"drinking":St<10.55?"raising":"idle";for(let We of u){let Dt=.041*Qf(N,We.delay)*(.82+.18*Math.sin(N*6.72));We.root.quaternion.copy(We.base).premultiply(ze.setFromAxisAngle(We.rear?lv:cv,Dt))}for(let We of d){let Dt=.008*Qf(N,We.delay)*Math.sin(N*15+We.phase);We.root.quaternion.copy(We.base).multiply(ze.setFromAxisAngle(Le,Dt))}M();let Xe=_e.material.uniforms;Xe.time.value=N,Xe.drinkTime.value=St,gs&&(Xe.lakeSunDir.value.copy(lt.position).sub(lt.target.position).normalize(),Xe.lakeSunColor.value.copy(lt.color).multiplyScalar(lt.intensity)),bt.render(Nn,Lt),re&&(Ee.dataset.drawCalls=String(bt.info.render.calls),Ee.dataset.triangles=String(bt.info.render.triangles),Ee.dataset.sceneWidth=String(bt.domElement.width)),mt&&je&&(we.copy(lt.shadow.matrix),Ce.copy(gt.matrix),ie=$e,pe=!0,z=Fe)}let qe=re?document.querySelector("#light-strength"):null;if(qe){let N=lt.intensity,$=document.querySelector("#light-strength-value");qe.addEventListener("input",()=>{lt.intensity=N*qe.valueAsNumber/100,ln&&(ln.intensity=lt.intensity),$.value=qe.value+"%",Ee.dataset.sunStrength=qe.value});let ce=document.querySelectorAll("[data-light-direction]");for(let xe of ce){let Se=xe.dataset.lightDirection;xe.addEventListener("click",()=>{if(Se===Ai)return;let je=Ai;Ai=Se;try{be(!0)}catch(Fe){Ai=je,Ee.textContent="\u8FD9\u4E00\u5149\u4F4D\u672A\u80FD\u52A0\u8F7D\uFF0C\u53EF\u4EE5\u518D\u8BD5\u4E00\u6B21\u3002",console.error(Fe);return}Ee.dataset.sunDirection=Se;for(let Fe of ce)Fe.setAttribute("aria-pressed",String(Fe===xe))})}}function Vt(){document.querySelectorAll("button").forEach(N=>{N.hasAttribute("data-fixed")||(N.disabled=!1)}),qe&&(qe.disabled=!1)}let Ct=!0;bt.setAnimationLoop(()=>{if(mt&&document.hidden)return;Vf();let N=ge.getElapsedTime();wi&&(v++,N-O>=1.5&&(document.getElementById("quality-fps").textContent=Math.round(v/(N-O))+" FPS\uFF08\u5F53\u524D\u8BBE\u5907\uFF09",v=0,O=N)),rn&&(Ee.dataset.windPhase=(N%5).toFixed(2)),Yn.update(),re&&vt.copy(gt.quaternion);try{pt(N,Yn.isDetailView(),Yn.isCameraTransitioning(),Yn.isMoving())}finally{re&&gt.quaternion.copy(vt)}re&&Ct&&(Ct=!1,Vt(),window.dispatchEvent(new Event("forest-frame")),Ee.textContent=j+te+" \xB7 \u7CBE\u7EC6\u5168\u666F")}),document.getElementById("front").addEventListener("click",Yn.viewFront),document.getElementById("back").addEventListener("click",Yn.viewBack),document.getElementById("reset").addEventListener("click",Yn.resetView),document.getElementById("relief")?.addEventListener("click",Yn.viewRelief),document.getElementById("profile")?.addEventListener("click",Yn.viewProfile),document.getElementById("detail")?.addEventListener("click",Yn.viewDetail),document.getElementById("palette-a")?.addEventListener("click",()=>Kc("A")),document.getElementById("palette-b")?.addEventListener("click",()=>Kc("B")),document.getElementById("sun-left")?.addEventListener("click",()=>Xc("left")),document.getElementById("sun-right")?.addEventListener("click",()=>Xc("right")),document.getElementById("sun-top")?.addEventListener("click",()=>Xc("top")),document.getElementById("wind-glow")?.addEventListener("click",()=>{Lr.value=1-Lr.value,document.getElementById("wind-glow").setAttribute("aria-pressed",String(Lr.value===1)),Ee.dataset.windGlow=String(Lr.value===1)}),rn&&(Ee.dataset.windGlow="true"),re||(Vt(),Ee.textContent=mt?j+" \xB7 \u53F3\u4E0A\u65E5\u5149 \xB7 \u7CBE\u7EC6\u5168\u666F":Vi?"\u5FAE\u8DDD\u6625\u7538 \xB7 \u53F3\u4E0A\u65E5\u5149\u5DF2\u56FA\u5B9A \xB7 \u81EA\u7136\u82B1\u5B57 \xB7 \u53CC\u9762\u957F\u8349":Rn?"\u6674\u6797\u82B1\u4FE1 \xB7 \u53F3\u4E0A\u65E5\u5149\u5DF2\u56FA\u5B9A \xB7 \u6E05\u6670\u82B1\u5B57 \xB7 \u53CC\u9762\u6625\u6797":Vn?"\u7C89\u96FE\u6625\u6797 \xB7 \u98CE\u8FC7\u5FAE\u5149 \xB7 \u96EA\u53F6\u771F\u5B9E\u5149\u5F71 \xB7 \u53CC\u9762\u8349\u7538":rn?"\u98CE\u543B\u6625\u6797 \xB7 \u4E94\u79D2\u98CE\u8FC7\u5FAE\u5149 \xB7 \u53CC\u9762\u7ED2\u8349 \xB7 \u81EA\u7136\u5149\u5F71":Qi?"\u6797\u91CE\u7ED2\u5149 \xB7 \u516B\u5C42\u77ED\u7ED2\u6837\u677F \xB7 \u4E18\u9675\u81EA\u7136\u751F\u957F \xB7 \u53CC\u5411\u65E5\u5149":Ci?"\u82CD\u7FE0\u4E18\u9675 \xB7 \u6B63\u4E0A\u65E5\u5149 / \u53F3\u4E0A\u65E5\u5149 \xB7 \u53EF\u5207\u6362\u4F4E\u4F4D\u4FA7\u9762":wi?"\u540C\u4E00\u573A\u666F \xB7 A/B \u770B\u8349\u578B \xB7 B/C \u770B\u5BC6\u5EA6 \xB7 C/D \u770B\u5149\u5F71":ka?"\u6B63\u4E0A\u65B9\u770B\u4FE1\u606F \xB7 \u659C\u4FEF\u89C6\u770B\u82B1\u8349\u5C42\u6B21 \xB7 \u62D6\u52A8\u81EA\u7531\u7FFB\u8F6C":Jc?"\u62D6\u52A8\u7FFB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u6797\u91CE\u82B1\u8BED":gs?"\u62D6\u52A8\u7FFB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u98CE\u8349\u6674\u5149":ms?"\u62D6\u52A8\u7FFB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u6625\u6797\u79D8\u5883":Na?"\u62D6\u52A8\u7FFB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u6E05\u6F6D\u9AD8\u6797":gn?"\u62D6\u52A8\u7FFB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u6797\u95F4\u6591\u9A73\u5149":document.body.dataset.look==="garden"?"\u62D6\u52A8\u7FFB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u6625\u91CE\u82B1\u5B57":Vs?"\u62D6\u52A8\u7FFB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u6DF1\u7FE0\u6797\u5149\u53C2\u8003\u6D4B\u8BD5":"\u62D6\u52A8\u7FFB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u5B9E\u65F6\u9633\u5149 / \u8272\u8C03\u6BD4\u9009"),window.addEventListener("resize",Vf)}Tv().catch(i=>{console.error(i),Ee.textContent="\u65E0\u6CD5\u521D\u59CB\u5316\u5B9E\u65F6\u573A\u666F\uFF0C\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u684C\u9762 Chrome \u6216 Edge \u91CD\u65B0\u6253\u5F00\u3002",window.dispatchEvent(new Event("forest-error"))});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
