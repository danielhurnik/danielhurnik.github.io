var Iu=Object.defineProperty;var Nu=(n,e,t)=>e in n?Iu(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Di=(n,e,t)=>Nu(n,typeof e!="symbol"?e+"":e,t);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ho="188";const li="",Vt="srgb",kr="srgb-linear",Hr="linear",Mt="srgb";const Vo="300 es";function Fu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Vr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Uu(){const n=Vr("canvas");return n.style.display="block",n}const Wo={};function Wr(...n){const e="THREE."+n.shift();console.log(e,...n)}function Lc(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=Lc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function mt(...n){n=Lc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function $n(...n){const e=n.join(" ");e in Wo||(Wo[e]=!0,je(...n))}function Ou(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Bu={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};class Ti{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xo=1234567;const Is=Math.PI/180,Os=180/Math.PI;function jn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function fo(n,e){return(n%e+e)%e}function zu(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Gu(n,e,t){return n!==e?(t-n)/(e-n):0}function Ns(n,e,t){return(1-t)*n+t*e}function ku(n,e,t,i){return Ns(n,e,1-Math.exp(-t*i))}function Hu(n,e=1){return e-Math.abs(fo(n,e*2)-e)}function Vu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Wu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Xu(n,e){return n+Math.floor(Math.random()*(e-n+1))}function qu(n,e){return n+Math.random()*(e-n)}function Yu(n){return n*(.5-Math.random())}function Zu(n){n!==void 0&&(Xo=n);let e=Xo+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ku(n){return n*Is}function Ju(n){return n*Os}function $u(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Qu(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Xr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ju(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*u,o*c);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ta(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function po(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=ta(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function mo(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=ta(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Ut={DEG2RAD:Is,RAD2DEG:Os,generateUUID:jn,clamp:ht,euclideanModulo:fo,mapLinear:zu,inverseLerp:Gu,lerp:Ns,damp:ku,pingpong:Hu,smoothstep:Vu,smootherstep:Wu,randInt:Xu,randFloat:qu,randFloatSpread:Yu,seededRandom:Zu,degToRad:Ku,radToDeg:Ju,isPowerOfTwo:$u,ceilPowerOfTwo:Qu,floorPowerOfTwo:Xr,setQuaternionFromProperEuler:ju,normalize:mo,denormalize:po},No=class No{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};No.prototype.isVector2=!0;let ce=No;class Un{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(h!==x||l!==f||c!==p||u!==g){let d=l*f+c*p+u*g+h*x;d<0&&(f=-f,p=-p,g=-g,x=-x,d=-d);let m=1-o;if(d<.9995){const v=Math.acos(d),S=Math.sin(v);m=Math.sin(m*v)/S,o=Math.sin(o*v)/S,l=l*m+f*o,c=c*m+p*o,u=u*m+g*o,h=h*m+x*o}else{l=l*m+f*o,c=c*m+p*o,u=u*m+g*o,h=h*m+x*o;const v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*p-c*f,e[t+1]=l*g+u*f+c*h-o*p,e[t+2]=c*g+u*p+o*f-l*h,e[t+3]=u*g-o*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Fo=class Fo{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ga.copy(this).projectOnVector(e),this.sub(ga)}reflect(e){return this.sub(ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fo.prototype.isVector3=!0;let U=Fo;const ga=new U,qo=new Un,Uo=class Uo{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],g=i[8],x=s[0],d=s[3],m=s[6],v=s[1],S=s[4],M=s[7],A=s[2],y=s[5],_=s[8];return r[0]=a*x+o*v+l*A,r[3]=a*d+o*S+l*y,r[6]=a*m+o*M+l*_,r[1]=c*x+u*v+h*A,r[4]=c*d+u*S+h*y,r[7]=c*m+u*M+h*_,r[2]=f*x+p*v+g*A,r[5]=f*d+p*S+g*y,r[8]=f*m+p*M+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,p=c*r-a*l,g=t*h+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_a.makeScale(e,t)),this}rotate(e){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_a.makeRotation(-e)),this}translate(e,t){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_a.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Uo.prototype.isMatrix3=!0;let rt=Uo;const _a=new rt,Yo=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zo=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eh(){const n={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?Hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[kr]:{primaries:e,whitePoint:i,transfer:Hr,toXYZ:Yo,fromXYZ:Zo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:Yo,fromXYZ:Zo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),n}const pt=eh();function Qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Li;class th{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Li===void 0&&(Li=Vr("canvas")),Li.width=e.width,Li.height=e.height;const s=Li.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Li}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Vr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qn(t[i]/255)*255):t[i]=Qn(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let nh=0;class go{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xa(s[a].image)):r.push(xa(s[a]))}else r=xa(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function xa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?th.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let ih=0;const va=new U;class Xt extends Ti{constructor(e=Xt.DEFAULT_IMAGE,t=Xt.DEFAULT_MAPPING,i=1001,s=1001,r=1006,a=1008,o=1023,l=1009,c=Xt.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=jn(),this.name="",this.source=new go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(va).x}get height(){return this.source.getSize(va).y}get depth(){return this.source.getSize(va).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=300;Xt.DEFAULT_ANISOTROPY=1;const Oo=class Oo{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=ht(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],g=l[9],x=l[2],d=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,M=(p+1)/2,A=(m+1)/2,y=(u+f)/4,_=(h+x)/4,b=(g+d)/4;return S>M&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=y/i,r=_/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=y/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=_/r,s=b/r),this.set(i,s,r,t),this}let v=Math.sqrt((d-g)*(d-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(d-g)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Oo.prototype.isVector4=!0;let At=Oo;class sh extends Ti{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Xt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new go(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qt extends sh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ic extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rh extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ea=class ea{constructor(e,t,i,s,r,a,o,l,c,u,h,f,p,g,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,f,p,g,x,d)}set(e,t,i,s,r,a,o,l,c,u,h,f,p,g,x,d){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=p,m[7]=g,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ea().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Ii.setFromMatrixColumn(e,0).length(),r=1/Ii.setFromMatrixColumn(e,1).length(),a=1/Ii.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*u,p=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f-x*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,p=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+g,t[10]=f-x*h}else if(e.order==="XZY"){const f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ah,e,oh)}lookAt(e,t,i){const s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),ii.crossVectors(i,an),ii.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ii.crossVectors(i,an)),ii.normalize(),Zs.crossVectors(an,ii),s[0]=ii.x,s[4]=Zs.x,s[8]=an.x,s[1]=ii.y,s[5]=Zs.y,s[9]=an.y,s[2]=ii.z,s[6]=Zs.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],g=i[2],x=i[6],d=i[10],m=i[14],v=i[3],S=i[7],M=i[11],A=i[15],y=s[0],_=s[4],b=s[8],R=s[12],E=s[1],C=s[5],L=s[9],D=s[13],O=s[2],H=s[6],N=s[10],I=s[14],X=s[3],V=s[7],Z=s[11],J=s[15];return r[0]=a*y+o*E+l*O+c*X,r[4]=a*_+o*C+l*H+c*V,r[8]=a*b+o*L+l*N+c*Z,r[12]=a*R+o*D+l*I+c*J,r[1]=u*y+h*E+f*O+p*X,r[5]=u*_+h*C+f*H+p*V,r[9]=u*b+h*L+f*N+p*Z,r[13]=u*R+h*D+f*I+p*J,r[2]=g*y+x*E+d*O+m*X,r[6]=g*_+x*C+d*H+m*V,r[10]=g*b+x*L+d*N+m*Z,r[14]=g*R+x*D+d*I+m*J,r[3]=v*y+S*E+M*O+A*X,r[7]=v*_+S*C+M*H+A*V,r[11]=v*b+S*L+M*N+A*Z,r[15]=v*R+S*D+M*I+A*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],x=e[7],d=e[11],m=e[15],v=l*p-c*f,S=o*p-c*h,M=o*f-l*h,A=a*p-c*u,y=a*f-l*u,_=a*h-o*u;return t*(x*v-d*S+m*M)-i*(g*v-d*A+m*y)+s*(g*S-x*A+m*_)-r*(g*M-x*y+d*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],x=e[13],d=e[14],m=e[15],v=t*o-i*a,S=t*l-s*a,M=t*c-r*a,A=i*l-s*o,y=i*c-r*o,_=s*c-r*l,b=u*x-h*g,R=u*d-f*g,E=u*m-p*g,C=h*d-f*x,L=h*m-p*x,D=f*m-p*d,O=v*D-S*L+M*C+A*E-y*R+_*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/O;return e[0]=(o*D-l*L+c*C)*H,e[1]=(s*L-i*D-r*C)*H,e[2]=(x*_-d*y+m*A)*H,e[3]=(f*y-h*_-p*A)*H,e[4]=(l*E-a*D-c*R)*H,e[5]=(t*D-s*E+r*R)*H,e[6]=(d*M-g*_-m*S)*H,e[7]=(u*_-f*M+p*S)*H,e[8]=(a*L-o*E+c*b)*H,e[9]=(i*E-t*L-r*b)*H,e[10]=(g*y-x*M+m*v)*H,e[11]=(h*M-u*y-p*v)*H,e[12]=(o*R-a*C-l*b)*H,e[13]=(t*C-i*R+s*b)*H,e[14]=(x*S-g*A-d*v)*H,e[15]=(u*A-h*S+f*v)*H,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,p=r*u,g=r*h,x=a*u,d=a*h,m=o*h,v=l*c,S=l*u,M=l*h,A=i.x,y=i.y,_=i.z;return s[0]=(1-(x+m))*A,s[1]=(p+M)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(p-M)*y,s[5]=(1-(f+m))*y,s[6]=(d+v)*y,s[7]=0,s[8]=(g+S)*_,s[9]=(d-v)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ii.set(s[0],s[1],s[2]).length();const o=Ii.set(s[4],s[5],s[6]).length(),l=Ii.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xn.copy(this);const c=1/a,u=1/o,h=1/l;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=u,xn.elements[5]*=u,xn.elements[6]*=u,xn.elements[8]*=h,xn.elements[9]*=h,xn.elements[10]*=h,t.setFromRotationMatrix(xn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=2e3,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s);let g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===2e3)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===2001)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=2e3,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s);let g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===2e3)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===2001)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ea.prototype.isMatrix4=!0;let nt=ea;const Ii=new U,xn=new nt,ah=new U(0,0,0),oh=new U(1,1,1),ii=new U,Zs=new U,an=new U,Ko=new nt,Jo=new Un;class gn{constructor(e=0,t=0,i=0,s=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ko.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ko,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jo.setFromEuler(this),this.setFromQuaternion(Jo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class _o{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let lh=0;const $o=new U,Ni=new Un,kn=new nt,Ks=new U,ms=new U,ch=new U,uh=new Un,Qo=new U(1,0,0),jo=new U(0,1,0),el=new U(0,0,1),tl={type:"added"},hh={type:"removed"},Fi={type:"childadded",child:null},Ma={type:"childremoved",child:null};let Sa=!0,ya=!0;class jt extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new U,t=new gn,i=new Un,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new rt}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=Sa,this.matrixWorldAutoUpdate=ya,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.premultiply(Ni),this}rotateX(e){return this.rotateOnAxis(Qo,e)}rotateY(e){return this.rotateOnAxis(jo,e)}rotateZ(e){return this.rotateOnAxis(el,e)}translateOnAxis(e,t){return $o.copy(e).applyQuaternion(this.quaternion),this.position.add($o.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qo,e)}translateY(e){return this.translateOnAxis(jo,e)}translateZ(e){return this.translateOnAxis(el,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ks.copy(e):Ks.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(ms,Ks,this.up):kn.lookAt(Ks,ms,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Ni.setFromRotationMatrix(kn),this.quaternion.premultiply(Ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tl),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hh),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tl),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,ch),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,uh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ya}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ya=e}}jt.DEFAULT_UP=new U(0,1,0);class zt extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fh={type:"move"};class ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const d=t.getJointPose(x,i),m=this._getHandJoint(c,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new zt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Nc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},pi={h:0,s:0,l:0};function Ea(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=pt.workingColorSpace){if(e=fo(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ea(a,r,e+1/3),this.g=Ea(a,r,e),this.b=Ea(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function i(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const i=Nc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return pt.workingToColorSpace(Zt.copy(this),e),Math.round(ht(Zt.r*255,0,255))*65536+Math.round(ht(Zt.g*255,0,255))*256+Math.round(ht(Zt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Zt.copy(this),t);const i=Zt.r,s=Zt.g,r=Zt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=Vt){pt.workingToColorSpace(Zt.copy(this),e);const t=Zt.r,i=Zt.g,s=Zt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(vn),this.setHSL(vn.h+e,vn.s+t,vn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vn),e.getHSL(pi),vn.s===0&&(vn.h=pi.h),pi.s===0&&(pi.h=vn.h);const i=Ns(vn.h,pi.h,t),s=Ns(vn.s,pi.s,t),r=Ns(vn.l,pi.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Zt=new Xe;Xe.NAMES=Nc;class nl extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Mn=new U,Hn=new U,Ta=new U,Vn=new U,Ui=new U,Oi=new U,il=new U,wa=new U,Aa=new U,Ra=new U,Ca=new At,Pa=new At,Da=new At;class Jn{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Mn.subVectors(e,t),s.cross(Mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Mn.subVectors(s,t),Hn.subVectors(i,t),Ta.subVectors(e,t);const a=Mn.dot(Mn),o=Mn.dot(Hn),l=Mn.dot(Ta),c=Hn.dot(Hn),u=Hn.dot(Ta),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ca.setScalar(0),Pa.setScalar(0),Da.setScalar(0),Ca.fromBufferAttribute(e,t),Pa.fromBufferAttribute(e,i),Da.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ca,r.x),a.addScaledVector(Pa,r.y),a.addScaledVector(Da,r.z),a}static isFrontFacing(e,t,i,s){return Mn.subVectors(i,t),Hn.subVectors(e,t),Mn.cross(Hn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Mn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Jn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Jn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Jn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Jn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Jn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Ui.subVectors(s,i),Oi.subVectors(r,i),wa.subVectors(e,i);const l=Ui.dot(wa),c=Oi.dot(wa);if(l<=0&&c<=0)return t.copy(i);Aa.subVectors(e,s);const u=Ui.dot(Aa),h=Oi.dot(Aa);if(u>=0&&h<=u)return t.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Ui,a);Ra.subVectors(e,r);const p=Ui.dot(Ra),g=Oi.dot(Ra);if(g>=0&&p<=g)return t.copy(r);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Oi,o);const d=u*g-p*h;if(d<=0&&h-u>=0&&p-g>=0)return il.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(il,o);const m=1/(d+x+f);return a=x*m,o=f*m,t.copy(i).addScaledVector(Ui,a).addScaledVector(Oi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class wi{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Js.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Js.copy(i.boundingBox)),Js.applyMatrix4(e.matrixWorld),this.union(Js)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(gs),$s.subVectors(this.max,gs),Bi.subVectors(e.a,gs),zi.subVectors(e.b,gs),Gi.subVectors(e.c,gs),!La(dh,Bi,zi,Gi,$s)))return!1;si.subVectors(zi,Bi),ri.subVectors(Gi,zi),mi.subVectors(Bi,Gi);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-mi.z,mi.y,si.z,0,-si.x,ri.z,0,-ri.x,mi.z,0,-mi.x,-si.y,si.x,0,-ri.y,ri.x,0,-mi.y,mi.x,0];return La(t,Bi,zi,Gi,$s)?(Qs.crossVectors(si,ri),t=[Qs.x,Qs.y,Qs.z],La(t,Bi,zi,Gi,$s)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Wn=[new U,new U,new U,new U,new U,new U,new U,new U],Sn=new U,Js=new wi,Bi=new U,zi=new U,Gi=new U,si=new U,ri=new U,mi=new U,gs=new U,$s=new U,Qs=new U,gi=new U,dh=[1,0,0,0,1,0,0,0,1];function La(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){gi.fromArray(n,r);const o=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),l=e.dot(gi),c=t.dot(gi),u=i.dot(gi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Bt=new U,js=new ce;let ph=0;class sn extends Ti{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ph++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?ta(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)js.fromBufferAttribute(this,t),js.applyMatrix3(e),this.setXY(t,js.x,js.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):po(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):mo(e,this.array)}}class Fc extends sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Uc extends sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ft extends sn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const mh=new wi,_s=new U,Ia=new U;class as{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):mh.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);const t=_s.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(_s,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ia.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(Ia)),this.expandByPoint(_s.copy(e.center).sub(Ia))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let gh=0;const un=new nt,Na=new jt,ki=new U,on=new wi,xs=new wi,Pn=new U,er=new U,tr=new U;class Ct extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fu(e)?Uc:Fc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,i){return un.makeTranslation(e,t,i),this.applyMatrix4(un),this}scale(e,t,i){return un.makeScale(e,t,i),this.applyMatrix4(un),this}lookAt(e){return Na.lookAt(e),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];on.setFromBufferAttribute(r),this.morphTargetsRelative?(er.addVectors(this.boundingBox.min,on.min),tr.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(er),this.boundingBox.expandByPoint(tr)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];xs.setFromBufferAttribute(o),this.morphTargetsRelative?(er.addVectors(on.min,xs.min),tr.addVectors(on.max,xs.max),on.expandByPoint(er),on.expandByPoint(tr)):(on.expandByPoint(xs.min),on.expandByPoint(xs.max))}on.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Pn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Pn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Pn.fromBufferAttribute(o,c),l&&(ki.fromBufferAttribute(e,c),Pn.add(ki)),s=Math.max(s,i.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new U,l[R]=new U;const u=new U,h=new U,f=new U,p=new ce,g=new ce,x=new ce,d=new U,m=new U;function v(R,E,C){c[R]=c[E]=c[C]=1,u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,C),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,E),x.fromBufferAttribute(r,C),h.sub(u),f.sub(u),g.sub(p),x.sub(p);const L=1/(g.x*x.y-x.x*g.y);isFinite(L)&&(d.copy(h).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(L),m.copy(f).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(L),o[R].add(d),o[E].add(d),o[C].add(d),l[R].add(m),l[E].add(m),l[C].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,E=S.length;R<E;++R){const C=S[R],L=C.start,D=C.count;for(let O=L,H=Math.min(e.count,L+D);O<H;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const M=new U,A=new U,y=new U,_=new U;function b(R){y.fromBufferAttribute(s,R),_.copy(y);const E=o[R];M.copy(E),M.sub(y.multiplyScalar(y.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),A.crossVectors(_,E);const L=A.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,L)}for(let R=0,E=i.count;R<E;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,h=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),x=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,d),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,d),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pn.fromBufferAttribute(e,t),Pn.normalize(),e.setXYZ(t,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let p=0,g=0;for(let x=0,d=l.length;x<d;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let m=0;m<u;m++)f[g++]=c[p++]}return new sn(f,u,h)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _h{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=sl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=sl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function sl(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=jn()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Kt=new U;class qr{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?ta(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new qr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):po(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):mo(e,this.data.array)}}const Fa=new U,xh=new U,vh=new rt;class oi{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Fa.subVectors(i,t).cross(xh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Fa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||vh.getNormalMatrix(e),s=this.coplanarPoint(Fa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Mh=0;class hi extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new oi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Oc extends hi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Hi;const vs=new U,Vi=new U,Wi=new U,Xi=new ce,Ms=new ce,Bc=new nt,nr=new U,Ss=new U,ir=new U,rl=new ce,Ua=new ce,al=new ce;class Sh extends jt{constructor(e=new Oc){if(super(),this.isSprite=!0,this.type="Sprite",Hi===void 0){Hi=new Ct;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new _h(t,5);Hi.setIndex([0,1,2,0,2,3]),Hi.setAttribute("position",new qr(i,3,0,!1)),Hi.setAttribute("uv",new qr(i,2,3,!1))}this.geometry=Hi,this.material=e,this.center=new ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vi.setFromMatrixScale(this.matrixWorld),Bc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vi.multiplyScalar(-Wi.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;sr(nr.set(-.5,-.5,0),Wi,a,Vi,s,r),sr(Ss.set(.5,-.5,0),Wi,a,Vi,s,r),sr(ir.set(.5,.5,0),Wi,a,Vi,s,r),rl.set(0,0),Ua.set(1,0),al.set(1,1);let o=e.ray.intersectTriangle(nr,Ss,ir,!1,vs);if(o===null&&(sr(Ss.set(-.5,.5,0),Wi,a,Vi,s,r),Ua.set(0,1),o=e.ray.intersectTriangle(nr,ir,Ss,!1,vs),o===null))return;const l=e.ray.origin.distanceTo(vs);l<e.near||l>e.far||t.push({distance:l,point:vs.clone(),uv:Jn.getInterpolation(vs,nr,Ss,ir,rl,Ua,al,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function sr(n,e,t,i,s,r){Xi.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ms.x=r*Xi.x-s*Xi.y,Ms.y=s*Xi.x+r*Xi.y):Ms.copy(Xi),n.copy(e),n.x+=Ms.x,n.y+=Ms.y,n.applyMatrix4(Bc)}const Xn=new U,Oa=new U,rr=new U,ar=new U;class xo{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Oa.copy(e).add(t).multiplyScalar(.5),rr.copy(t).sub(e).normalize(),ar.copy(this.origin).sub(Oa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(rr),o=ar.dot(this.direction),l=-ar.dot(rr),c=ar.lengthSq(),u=Math.abs(1-a*a);let h,f,p,g;if(u>0)if(h=a*l-o,f=a*o-l,g=r*u,h>=0)if(f>=-g)if(f<=g){const x=1/u;h*=x,f*=x,p=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Oa).addScaledVector(rr,f),p}intersectSphere(e,t){if(e.radius<0)return null;Xn.subVectors(e.center,this.origin);const i=Xn.dot(this.direction),s=Xn.dot(Xn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,g=t.x-a.x,x=t.y-a.y,d=t.z-a.z,m=i.x-a.x,v=i.y-a.y,S=i.z-a.z,M=Math.abs(l),A=Math.abs(c),y=Math.abs(u);let _,b,R,E,C,L,D,O,H,N,I,X;if(M>=A&&M>=y?(R=l,L=h,H=g,X=m,l>=0?(_=c,b=u,E=f,C=p,D=x,O=d,N=v,I=S):(_=u,b=c,E=p,C=f,D=d,O=x,N=S,I=v)):A>=y?(R=c,L=f,H=x,X=v,c>=0?(_=u,b=l,E=p,C=h,D=d,O=g,N=S,I=m):(_=l,b=u,E=h,C=p,D=g,O=d,N=m,I=S)):(R=u,L=p,H=d,X=S,u>=0?(_=l,b=c,E=h,C=f,D=g,O=x,N=m,I=v):(_=c,b=l,E=f,C=h,D=x,O=g,N=v,I=m)),R===0)return null;const V=_/R,Z=b/R,J=1/R,k=E-V*L,ae=C-Z*L,z=D-V*H,K=O-Z*H,se=N-V*X,ve=I-Z*X,oe=se*K-ve*z,Ce=k*ve-ae*se,Fe=z*ae-K*k;if(s){if(oe<0||Ce<0||Fe<0)return null}else if((oe<0||Ce<0||Fe<0)&&(oe>0||Ce>0||Fe>0))return null;const re=oe+Ce+Fe;if(re===0)return null;const be=J*(oe*L+Ce*H+Fe*X);return(re>0?be<0:be>0)?null:this.at(be/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class En extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ol=new nt,_i=new xo,or=new as,ll=new U,lr=new U,cr=new U,ur=new U,cl=new U,ul=new U,hl=new U,hr=new ce,fr=new ce,dr=new ce,Ba=new At,pr=new At,fl=new U,mr=new U;class Et extends jt{constructor(e=new Ct,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){pr.setScalar(0);for(let c=0,u=a.length;c<u;c++){const h=l[c];h!==0&&(Ba.fromBufferAttribute(a[c],t),o?pr.addScaledVector(Ba,h):pr.addScaledVector(Ba.sub(i),h))}i.add(pr)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),or.copy(i.boundingSphere),or.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(or.containsPoint(_i.origin)===!1&&(_i.intersectSphere(or,ll)===null||_i.origin.distanceToSquared(ll)>(e.far-e.near)**2))&&(ol.copy(r).invert(),_i.copy(e.ray).applyMatrix4(ol),!(i.boundingBox!==null&&_i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const d=f[g],m=a[d.materialIndex],v=Math.max(d.start,p.start),S=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let M=v,A=S;M<A;M+=3){const y=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);s=gr(this,m,e,i,c,u,h,y,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){const v=o.getX(d),S=o.getX(d+1),M=o.getX(d+2);s=gr(this,a,e,i,c,u,h,v,S,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const d=f[g],m=a[d.materialIndex],v=Math.max(d.start,p.start),S=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let M=v,A=S;M<A;M+=3){const y=M,_=M+1,b=M+2;s=gr(this,m,e,i,c,u,h,y,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){const v=d,S=d+1,M=d+2;s=gr(this,a,e,i,c,u,h,v,S,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}}function yh(n,e,t,i,s,r,a,o){let l;if(e.side===1?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===0,o),l===null)return null;mr.copy(o),mr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(mr);return c<t.near||c>t.far?null:{distance:c,point:mr.clone(),object:n}}function gr(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,lr),n.getVertexAttribute("position",l,cr),n.getVertexAttribute("position",c,ur);const u=yh(n,e,t,i,lr,cr,ur,fl);if(u){const h=new U;Jn.getBarycoord(fl,lr,cr,ur,h),s&&(n.getVertexAttribute("uv",o,hr),n.getVertexAttribute("uv",l,fr),n.getVertexAttribute("uv",c,dr),u.uv=new ce().addScaledVector(hr,h.x).addScaledVector(fr,h.y).addScaledVector(dr,h.z)),r&&(n.getVertexAttribute("uv1",o,hr),n.getVertexAttribute("uv1",l,fr),n.getVertexAttribute("uv1",c,dr),u.uv1=new ce().addScaledVector(hr,h.x).addScaledVector(fr,h.y).addScaledVector(dr,h.z)),a&&(n.getVertexAttribute("normal",o,cl),n.getVertexAttribute("normal",l,ul),n.getVertexAttribute("normal",c,hl),u.normal=new U().addScaledVector(cl,h.x).addScaledVector(ul,h.y).addScaledVector(hl,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new U,materialIndex:0};Jn.getNormal(lr,cr,ur,f.normal),u.face=f,u.barycoord=h}return u}class zc extends Xt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=1003,u=1003,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dl extends sn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qi=new nt,pl=new nt,_r=[],ml=new wi,bh=new nt,ys=new Et,bs=new as;class na extends Et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,bh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qi),ml.copy(e.boundingBox).applyMatrix4(qi),this.boundingBox.union(ml)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qi),bs.copy(e.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(ys.geometry=this.geometry,ys.material=this.material,ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(i),e.ray.intersectsSphere(bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qi),pl.multiplyMatrices(i,qi),ys.matrixWorld=pl,ys.raycast(e,_r);for(let a=0,o=_r.length;a<o;a++){const l=_r[a];l.instanceId=r,l.object=this,t.push(l)}_r.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new zc(new Float32Array(s*this.count),s,this.count,1028,1015));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const xi=new as,Eh=new ce(.5,.5),xr=new U;class Bs{constructor(e=new oi,t=new oi,i=new oi,s=new oi,r=new oi,a=new oi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],g=r[8],x=r[9],d=r[10],m=r[11],v=r[12],S=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,p-u,m-g,A-v).normalize(),s[1].setComponents(c+a,p+u,m+g,A+v).normalize(),s[2].setComponents(c+o,p+h,m+x,A+S).normalize(),s[3].setComponents(c-o,p-h,m-x,A-S).normalize(),i)s[4].setComponents(l,f,d,M).normalize(),s[5].setComponents(c-l,p-f,m-d,A-M).normalize();else if(s[4].setComponents(c-l,p-f,m-d,A-M).normalize(),t===2e3)s[5].setComponents(c+l,p+f,m+d,A+M).normalize();else if(t===2001)s[5].setComponents(l,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){xi.center.set(0,0,0);const t=Eh.distanceTo(e.center);return xi.radius=.7071067811865476+t,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(xr.x=s.normal.x>0?e.max.x:e.min.x,xr.y=s.normal.y>0?e.max.y:e.min.y,xr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const gl=new nt;class vo{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];gl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Bs),i[s].setFromProjectionMatrix(gl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Bs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new vo().copy(this)}}class Gc extends hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const _l=new nt,no=new xo,vr=new as,Mr=new U;class xl extends jt{constructor(e=new Ct,t=new Gc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vr.copy(i.boundingSphere),vr.applyMatrix4(s),vr.radius+=r,e.ray.intersectsSphere(vr)===!1)return;_l.copy(s).invert(),no.copy(e.ray).applyMatrix4(_l);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,x=p;g<x;g++){const d=c.getX(g);Mr.fromBufferAttribute(h,d),vl(Mr,d,l,s,e,t,this)}}else{const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,x=p;g<x;g++)Mr.fromBufferAttribute(h,g),vl(Mr,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function vl(n,e,t,i,s,r,a){const o=no.distanceSqToPoint(n);if(o<t){const l=new U;no.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class kc extends Xt{constructor(e=[],t=301,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vs extends Xt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ts extends Xt{constructor(e,t,i=1014,s,r,a,o=1003,l=1003,c,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new go(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Hc extends ts{constructor(e,t=1014,i=301,s,r,a=1003,o=1003,l,c=1026){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Vc extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Tn extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(h,2));function g(x,d,m,v,S,M,A,y,_,b,R){const E=M/_,C=A/b,L=M/2,D=A/2,O=y/2,H=_+1,N=b+1;let I=0,X=0;const V=new U;for(let Z=0;Z<N;Z++){const J=Z*C-D;for(let k=0;k<H;k++){const ae=k*E-L;V[x]=ae*v,V[d]=J*S,V[m]=O,c.push(V.x,V.y,V.z),V[x]=0,V[d]=0,V[m]=y>0?1:-1,u.push(V.x,V.y,V.z),h.push(k/_),h.push(1-Z/b),I+=1}}for(let Z=0;Z<b;Z++)for(let J=0;J<_;J++){const k=f+J+H*Z,ae=f+J+H*(Z+1),z=f+(J+1)+H*(Z+1),K=f+(J+1)+H*Z;l.push(k,ae,K),l.push(ae,z,K),X+=6}o.addGroup(p,X,R),p+=X,f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ns extends Ct{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],p=[];let g=0;const x=[],d=i/2;let m=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(p,2));function v(){const M=new U,A=new U;let y=0;const _=(t-e)/i;for(let b=0;b<=r;b++){const R=[],E=b/r,C=E*(t-e)+e;for(let L=0;L<=s;L++){const D=L/s,O=D*l+o,H=Math.sin(O),N=Math.cos(O);A.x=C*H,A.y=-E*i+d,A.z=C*N,h.push(A.x,A.y,A.z),M.set(H,_,N).normalize(),f.push(M.x,M.y,M.z),p.push(D,1-E),R.push(g++)}x.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){const E=x[R][b],C=x[R+1][b],L=x[R+1][b+1],D=x[R][b+1];(e>0||R!==0)&&(u.push(E,C,D),y+=3),(t>0||R!==r-1)&&(u.push(C,L,D),y+=3)}c.addGroup(m,y,0),m+=y}function S(M){const A=g,y=new ce,_=new U;let b=0;const R=M===!0?e:t,E=M===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,d*E,0),f.push(0,E,0),p.push(.5,.5),g++;const C=g;for(let L=0;L<=s;L++){const O=L/s*l+o,H=Math.cos(O),N=Math.sin(O);_.x=R*N,_.y=d*E,_.z=R*H,h.push(_.x,_.y,_.z),f.push(0,E,0),y.x=H*.5+.5,y.y=N*.5*E+.5,p.push(y.x,y.y),g++}for(let L=0;L<s;L++){const D=A+L,O=C+L;M===!0?u.push(O,O+1,D):u.push(O+1,O,D),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ns(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wt extends ns{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Wt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Mo extends Ct{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const S=new U,M=new U,A=new U;for(let y=0;y<t.length;y+=3)p(t[y+0],S),p(t[y+1],M),p(t[y+2],A),l(S,M,A,v)}function l(v,S,M,A){const y=A+1,_=[];for(let b=0;b<=y;b++){_[b]=[];const R=v.clone().lerp(M,b/y),E=S.clone().lerp(M,b/y),C=y-b;for(let L=0;L<=C;L++)L===0&&b===y?_[b][L]=R:_[b][L]=R.clone().lerp(E,L/C)}for(let b=0;b<y;b++)for(let R=0;R<2*(y-b)-1;R++){const E=Math.floor(R/2);R%2===0?(f(_[b][E+1]),f(_[b+1][E]),f(_[b][E])):(f(_[b][E+1]),f(_[b+1][E+1]),f(_[b+1][E]))}}function c(v){const S=new U;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function u(){const v=new U;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];const M=d(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(M,1-A)}g(),h()}function h(){for(let v=0;v<a.length;v+=6){const S=a[v+0],M=a[v+2],A=a[v+4],y=Math.max(S,M,A),_=Math.min(S,M,A);y>.9&&_<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,S){const M=v*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function g(){const v=new U,S=new U,M=new U,A=new U,y=new ce,_=new ce,b=new ce;for(let R=0,E=0;R<r.length;R+=9,E+=6){v.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),y.set(a[E+0],a[E+1]),_.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),A.copy(v).add(S).add(M).divideScalar(3);const C=d(A);x(y,E+0,v,C),x(_,E+2,S,C),x(b,E+4,M,C)}}function x(v,S,M,A){A<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=A/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mo(e.vertices,e.indices,e.radius,e.detail)}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const u=i[s],f=i[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ce:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new U,s=[],r=[],a=[],o=new U,l=new nt;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ht(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ht(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class So extends On{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Th extends So{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function yo(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,p*=u,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const Ml=new U,Sl=new U,za=new yo,Ga=new yo,ka=new yo;class bo extends On{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Sl.subVectors(s[0],s[1]).add(s[0]),c=Sl);const h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Ml.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ml),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(f),p),d=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),g<1e-4&&(g=x),d<1e-4&&(d=x),za.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,d),Ga.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,d),ka.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,d)}else this.curveType==="catmullrom"&&(za.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Ga.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),ka.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(za.calc(l),Ga.calc(l),ka.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function yl(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function wh(n,e){const t=1-n;return t*t*e}function Ah(n,e){return 2*(1-n)*n*e}function Rh(n,e){return n*n*e}function Fs(n,e,t,i){return wh(n,e)+Ah(n,t)+Rh(n,i)}function Ch(n,e){const t=1-n;return t*t*t*e}function Ph(n,e){const t=1-n;return 3*t*t*n*e}function Dh(n,e){return 3*(1-n)*n*n*e}function Lh(n,e){return n*n*n*e}function Us(n,e,t,i,s){return Ch(n,e)+Ph(n,t)+Dh(n,i)+Lh(n,s)}class Wc extends On{constructor(e=new ce,t=new ce,i=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ce){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Us(e,s.x,r.x,a.x,o.x),Us(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ih extends On{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Us(e,s.x,r.x,a.x,o.x),Us(e,s.y,r.y,a.y,o.y),Us(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xc extends On{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nh extends On{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qc extends On{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Fs(e,s.x,r.x,a.x),Fs(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yc extends On{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Fs(e,s.x,r.x,a.x),Fs(e,s.y,r.y,a.y),Fs(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zc extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(yl(o,l.x,c.x,u.x,h.x),yl(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ce().fromArray(s))}return this}}var Yr=Object.freeze({__proto__:null,ArcCurve:Th,CatmullRomCurve3:bo,CubicBezierCurve:Wc,CubicBezierCurve3:Ih,EllipseCurve:So,LineCurve:Xc,LineCurve3:Nh,QuadraticBezierCurve:qc,QuadraticBezierCurve3:Yc,SplineCurve:Zc});class Fh extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yr[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Yr[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class bl extends Fh{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Xc(this.currentPoint.clone(),new ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new qc(this.currentPoint.clone(),new ce(e,t),new ce(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new Wc(this.currentPoint.clone(),new ce(e,t),new ce(i,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Zc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){const c=new So(e,t,i,s,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Eo extends bl{constructor(e){super(e),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new bl().fromJSON(s))}return this}}function Uh(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=Kc(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=kh(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,h=l;for(let f=t;f<s;f+=t){const p=n[f],g=n[f+1];p<o&&(o=p),g<l&&(l=g),p>u&&(u=p),g>h&&(h=g)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return zs(r,a,t,o,l,c,0),a}function Kc(n,e,t,i,s){let r;if(s===Qh(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=El(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=El(a/i|0,n[a],n[a+1],r);return r&&is(r,r.next)&&(ks(r),r=r.next),r}function bi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(is(t,t.next)||Dt(t.prev,t,t.next)===0)){if(ks(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function zs(n,e,t,i,s,r,a){if(!n)return;!a&&r&&qh(n,i,s,r);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?Bh(n,i,s,r):Oh(n)){e.push(l.i,n.i,c.i),ks(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=zh(bi(n),e),zs(n,e,t,i,s,r,2)):a===2&&Gh(n,e,t,i,s,r):zs(bi(n),e,t,i,s,r,1);break}}}function Oh(n){const e=n.prev,t=n,i=n.next;if(Dt(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=p&&Cs(s,o,r,l,a,c,g.x,g.y)&&Dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bh(n,e,t,i){const s=n.prev,r=n,a=n.next;if(Dt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,p=Math.min(o,l,c),g=Math.min(u,h,f),x=Math.max(o,l,c),d=Math.max(u,h,f),m=io(p,g,e,t,i),v=io(x,d,e,t,i);let S=n.prevZ,M=n.nextZ;for(;S&&S.z>=m&&M&&M.z<=v;){if(S.x>=p&&S.x<=x&&S.y>=g&&S.y<=d&&S!==s&&S!==a&&Cs(o,u,l,h,c,f,S.x,S.y)&&Dt(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=p&&M.x<=x&&M.y>=g&&M.y<=d&&M!==s&&M!==a&&Cs(o,u,l,h,c,f,M.x,M.y)&&Dt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=p&&S.x<=x&&S.y>=g&&S.y<=d&&S!==s&&S!==a&&Cs(o,u,l,h,c,f,S.x,S.y)&&Dt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=d&&M!==s&&M!==a&&Cs(o,u,l,h,c,f,M.x,M.y)&&Dt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function zh(n,e){let t=n;do{const i=t.prev,s=t.next.next;!is(i,s)&&$c(i,t,t.next,s)&&Gs(i,s)&&Gs(s,i)&&(e.push(i.i,t.i,s.i),ks(t),ks(t.next),t=n=s),t=t.next}while(t!==n);return bi(t)}function Gh(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Kh(a,o)){let l=Qc(a,o);a=bi(a,a.next),l=bi(l,l.next),zs(a,e,t,i,s,r,0),zs(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function kh(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Kc(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Zh(c))}s.sort(Hh);for(let r=0;r<s.length;r++)t=Vh(s[r],t);return t}function Hh(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Vh(n,e){const t=Wh(n,e);if(!t)return e;const i=Qc(t,n);return bi(i,i.next),bi(t,t.next)}function Wh(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(is(n,t))return t;do{if(is(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Jc(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){const h=Math.abs(s-t.y)/(i-t.x);Gs(t,n)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&Xh(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function Xh(n,e){return Dt(n.prev,n,e.prev)<0&&Dt(e.next,n,n.next)<0}function qh(n,e,t,i){let s=n;do s.z===0&&(s.z=io(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Yh(s)}function Yh(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function io(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Zh(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Jc(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Cs(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Jc(n,e,t,i,s,r,a,o)}function Kh(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Jh(n,e)&&(Gs(n,e)&&Gs(e,n)&&$h(n,e)&&(Dt(n.prev,n,e.prev)||Dt(n,e.prev,e))||is(n,e)&&Dt(n.prev,n,n.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function is(n,e){return n.x===e.x&&n.y===e.y}function $c(n,e,t,i){const s=yr(Dt(n,e,t)),r=yr(Dt(n,e,i)),a=yr(Dt(t,i,n)),o=yr(Dt(t,i,e));return!!(s!==r&&a!==o||s===0&&Sr(n,t,e)||r===0&&Sr(n,i,e)||a===0&&Sr(t,n,i)||o===0&&Sr(t,e,i))}function Sr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function yr(n){return n>0?1:n<0?-1:0}function Jh(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&$c(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Gs(n,e){return Dt(n.prev,n,n.next)<0?Dt(n,e,n.next)>=0&&Dt(n,n.prev,e)>=0:Dt(n,e,n.prev)<0||Dt(n,n.next,e)<0}function $h(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Qc(n,e){const t=so(n.i,n.x,n.y),i=so(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function El(n,e,t,i){const s=so(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ks(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function so(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qh(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class jh{static triangulate(e,t,i=2){return Uh(e,t,i)}}class ji{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return ji.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Tl(e),wl(i,e);let a=e.length;t.forEach(Tl);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,wl(i,t[l]);const o=jh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Tl(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function wl(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class ia extends Ct{constructor(e=new Eo([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:ef;let S,M=!1,A,y,_,b;if(m){S=m.getSpacedPoints(u),M=!0,f=!1;const te=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(u,te),y=new U,_=new U,b=new U}f||(d=0,p=0,g=0,x=0);const R=o.extractPoints(c);let E=R.shape;const C=R.holes;!ji.isClockWise(E)&&(E=E.reverse());for(let te=0,ge=C.length;te<ge;te++){const he=C[te];ji.isClockWise(he)&&(C[te]=he.reverse())}function D(te){const he=10000000000000001e-36;let _e=te[0];for(let ue=1;ue<=te.length;ue++){const He=ue%te.length,Ne=te[He],$e=Ne.x-_e.x,Oe=Ne.y-_e.y,Ge=$e*$e+Oe*Oe,B=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(_e.x),Math.abs(_e.y)),ke=he*B*B;if(Ge<=ke){te.splice(He,1),ue--;continue}_e=Ne}}D(E),C.forEach(D);const O=C.length,H=E;for(let te=0;te<O;te++){const ge=C[te];E=E.concat(ge)}function N(te,ge,he){return ge||mt("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ge,he)}const I=E.length;function X(te,ge,he){let _e,ue,He;const Ne=te.x-ge.x,$e=te.y-ge.y,Oe=he.x-te.x,Ge=he.y-te.y,B=Ne*Ne+$e*$e,ke=Ne*Ge-$e*Oe;if(Math.abs(ke)>Number.EPSILON){const it=Math.sqrt(B),dt=Math.sqrt(Oe*Oe+Ge*Ge),Se=ge.x-$e/it,Tt=ge.y+Ne/it,qe=he.x-Ge/dt,Qe=he.y+Oe/dt,P=((qe-Se)*Ge-(Qe-Tt)*Oe)/(Ne*Ge-$e*Oe);_e=Se+Ne*P-te.x,ue=Tt+$e*P-te.y;const T=_e*_e+ue*ue;if(T<=2)return new ce(_e,ue);He=Math.sqrt(T/2)}else{let it=!1;Ne>Number.EPSILON?Oe>Number.EPSILON&&(it=!0):Ne<-Number.EPSILON?Oe<-Number.EPSILON&&(it=!0):Math.sign($e)===Math.sign(Ge)&&(it=!0),it?(_e=-$e,ue=Ne,He=Math.sqrt(B)):(_e=Ne,ue=$e,He=Math.sqrt(B/2))}return new ce(_e/He,ue/He)}const V=[];for(let te=0,ge=H.length,he=ge-1,_e=te+1;te<ge;te++,he++,_e++)he===ge&&(he=0),_e===ge&&(_e=0),V[te]=X(H[te],H[he],H[_e]);const Z=[];let J,k=V.concat();for(let te=0,ge=O;te<ge;te++){const he=C[te];J=[];for(let _e=0,ue=he.length,He=ue-1,Ne=_e+1;_e<ue;_e++,He++,Ne++)He===ue&&(He=0),Ne===ue&&(Ne=0),J[_e]=X(he[_e],he[He],he[Ne]);Z.push(J),k=k.concat(J)}let ae;if(d===0)ae=ji.triangulateShape(H,C);else{const te=[],ge=[];for(let he=0;he<d;he++){const _e=he/d,ue=p*Math.cos(_e*Math.PI/2),He=g*Math.sin(_e*Math.PI/2)+x;for(let Ne=0,$e=H.length;Ne<$e;Ne++){const Oe=N(H[Ne],V[Ne],He);Ce(Oe.x,Oe.y,-ue),_e===0&&te.push(Oe)}for(let Ne=0,$e=O;Ne<$e;Ne++){const Oe=C[Ne];J=Z[Ne];const Ge=[];for(let B=0,ke=Oe.length;B<ke;B++){const it=N(Oe[B],J[B],He);Ce(it.x,it.y,-ue),_e===0&&Ge.push(it)}_e===0&&ge.push(Ge)}}ae=ji.triangulateShape(te,ge)}const z=ae.length,K=g+x;for(let te=0;te<I;te++){const ge=f?N(E[te],k[te],K):E[te];M?(_.copy(A.normals[0]).multiplyScalar(ge.x),y.copy(A.binormals[0]).multiplyScalar(ge.y),b.copy(S[0]).add(_).add(y),Ce(b.x,b.y,b.z)):Ce(ge.x,ge.y,0)}for(let te=1;te<=u;te++)for(let ge=0;ge<I;ge++){const he=f?N(E[ge],k[ge],K):E[ge];M?(_.copy(A.normals[te]).multiplyScalar(he.x),y.copy(A.binormals[te]).multiplyScalar(he.y),b.copy(S[te]).add(_).add(y),Ce(b.x,b.y,b.z)):Ce(he.x,he.y,h/u*te)}for(let te=d-1;te>=0;te--){const ge=te/d,he=p*Math.cos(ge*Math.PI/2),_e=g*Math.sin(ge*Math.PI/2)+x;for(let ue=0,He=H.length;ue<He;ue++){const Ne=N(H[ue],V[ue],_e);Ce(Ne.x,Ne.y,h+he)}for(let ue=0,He=C.length;ue<He;ue++){const Ne=C[ue];J=Z[ue];for(let $e=0,Oe=Ne.length;$e<Oe;$e++){const Ge=N(Ne[$e],J[$e],_e);M?Ce(Ge.x,Ge.y+S[u-1].y,S[u-1].x+he):Ce(Ge.x,Ge.y,h+he)}}}se(),ve();function se(){const te=s.length/3;if(f){let ge=0,he=I*ge;for(let _e=0;_e<z;_e++){const ue=ae[_e];Fe(ue[2]+he,ue[1]+he,ue[0]+he)}ge=u+d*2,he=I*ge;for(let _e=0;_e<z;_e++){const ue=ae[_e];Fe(ue[0]+he,ue[1]+he,ue[2]+he)}}else{for(let ge=0;ge<z;ge++){const he=ae[ge];Fe(he[2],he[1],he[0])}for(let ge=0;ge<z;ge++){const he=ae[ge];Fe(he[0]+I*u,he[1]+I*u,he[2]+I*u)}}i.addGroup(te,s.length/3-te,0)}function ve(){const te=s.length/3;let ge=0;oe(H,ge),ge+=H.length;for(let he=0,_e=C.length;he<_e;he++){const ue=C[he];oe(ue,ge),ge+=ue.length}i.addGroup(te,s.length/3-te,1)}function oe(te,ge){let he=te.length;for(;--he>=0;){const _e=he;let ue=he-1;ue<0&&(ue=te.length-1);for(let He=0,Ne=u+d*2;He<Ne;He++){const $e=I*He,Oe=I*(He+1),Ge=ge+_e+$e,B=ge+ue+$e,ke=ge+ue+Oe,it=ge+_e+Oe;re(Ge,B,ke,it)}}}function Ce(te,ge,he){l.push(te),l.push(ge),l.push(he)}function Fe(te,ge,he){be(te),be(ge),be(he);const _e=s.length/3,ue=v.generateTopUV(i,s,_e-3,_e-2,_e-1);We(ue[0]),We(ue[1]),We(ue[2])}function re(te,ge,he,_e){be(te),be(ge),be(_e),be(ge),be(he),be(_e);const ue=s.length/3,He=v.generateSideWallUV(i,s,ue-6,ue-3,ue-2,ue-1);We(He[0]),We(He[1]),We(He[3]),We(He[1]),We(He[2]),We(He[3])}function be(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function We(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return tf(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Yr[s.type]().fromJSON(s)),new ia(i,e.options)}}const ef={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new ce(r,a),new ce(o,l),new ce(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],d=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-h),new ce(f,1-g),new ce(x,1-m)]:[new ce(o,1-l),new ce(u,1-h),new ce(p,1-g),new ce(d,1-m)]}};function tf(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Bn extends Mo{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Bn(e.radius,e.detail)}}class To extends Ct{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ht(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/t,h=new U,f=new ce,p=new U,g=new U,x=new U;let d=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:d=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=m*1,p.y=-d,p.z=m*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:d=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=m*1,p.y=-d,p.z=m*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let v=0;v<=t;v++){const S=i+v*u*s,M=Math.sin(S),A=Math.cos(S);for(let y=0;y<=e.length-1;y++){h.x=e[y].x*M,h.y=e[y].y,h.z=e[y].x*A,a.push(h.x,h.y,h.z),f.x=v/t,f.y=y/(e.length-1),o.push(f.x,f.y);const _=l[3*y+0]*M,b=l[3*y+1],R=l[3*y+0]*A;c.push(_,b,R)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){const M=S+v*e.length,A=M,y=M+e.length,_=M+e.length+1,b=M+1;r.push(A,y,b),r.push(_,b,y)}this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("uv",new ft(o,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new To(e.points,e.segments,e.phiStart,e.phiLength)}}class wn extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,p=[],g=[],x=[],d=[];for(let m=0;m<u;m++){const v=m*f-a;for(let S=0;S<c;S++){const M=S*h-r;g.push(M,-v,0),x.push(0,0,1),d.push(S/o),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const S=v+c*m,M=v+c*(m+1),A=v+1+c*(m+1),y=v+1+c*m;p.push(S,M,y),p.push(M,A,y)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.width,e.height,e.widthSegments,e.heightSegments)}}class bt extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new U,f=new U,p=[],g=[],x=[],d=[];for(let m=0;m<=i;m++){const v=[],S=m/i,M=a+S*o,A=e*Math.cos(M),y=Math.sqrt(e*e-A*A);let _=0;m===0&&a===0?_=.5/t:m===i&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){const R=b/t,E=s+R*r;h.x=-y*Math.cos(E),h.y=A,h.z=y*Math.sin(E),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),d.push(R+_,1-S),v.push(c++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){const S=u[m][v+1],M=u[m][v],A=u[m+1][v],y=u[m+1][v+1];(m!==0||a>0)&&p.push(S,M,y),(m!==i-1||l<Math.PI)&&p.push(M,A,y)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ui extends Ct{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],u=[],h=[],f=new U,p=new U,g=new U;for(let x=0;x<=i;x++){const d=a+x/i*o;for(let m=0;m<=s;m++){const v=m/s*r;p.x=(e+t*Math.cos(d))*Math.cos(v),p.y=(e+t*Math.cos(d))*Math.sin(v),p.z=t*Math.sin(d),c.push(p.x,p.y,p.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),g.subVectors(p,f).normalize(),u.push(g.x,g.y,g.z),h.push(m/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let d=1;d<=s;d++){const m=(s+1)*x+d-1,v=(s+1)*(x-1)+d-1,S=(s+1)*(x-1)+d,M=(s+1)*x+d;l.push(m,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class wo extends Ct{constructor(e=new Yc(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new U,l=new U,c=new ce;let u=new U;const h=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(p,2));function x(){for(let S=0;S<t;S++)d(S);d(r===!1?t:0),v(),m()}function d(S){u=e.getPointAt(S/t,u);const M=a.normals[S],A=a.binormals[S];for(let y=0;y<=s;y++){const _=y/s*Math.PI*2,b=Math.sin(_),R=-Math.cos(_);l.x=R*M.x+b*A.x,l.y=R*M.y+b*A.y,l.z=R*M.z+b*A.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let S=1;S<=t;S++)for(let M=1;M<=s;M++){const A=(s+1)*(S-1)+(M-1),y=(s+1)*S+(M-1),_=(s+1)*S+M,b=(s+1)*(S-1)+M;g.push(A,y,b),g.push(y,_,b)}}function v(){for(let S=0;S<=t;S++)for(let M=0;M<=s;M++)c.x=S/t,c.y=M/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new wo(new Yr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ss(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Al(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Al(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Jt(n){const e={};for(let t=0;t<n.length;t++){const i=ss(n[t]);for(const s in i)e[s]=i[s]}return e}function Al(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function nf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function jc(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const Hs={clone:ss,merge:Jt};var sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nn extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sf,this.fragmentShader=rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=nf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[i].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new At().fromArray(s.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new nt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class eu extends nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Fr extends hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Rl extends hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class af extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class of extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const br={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Cl(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Cl(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Cl(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class lf{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const cf=new lf;class tu{constructor(e){this.manager=e!==void 0?e:cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}tu.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ao extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class uf extends Ao{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ha=new nt,Pl=new U,Dl=new U;class nu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Pl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pl),Dl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ha.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ha,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ha)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Er=new U,Tr=new Un,Dn=new U;class iu extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Er,Tr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Er,Tr,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Er,Tr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Er,Tr,Dn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const ai=new U,Ll=new ce,Il=new ce;class mn extends iu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ai.x,ai.y).multiplyScalar(-e/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ai.x,ai.y).multiplyScalar(-e/ai.z)}getViewSize(e,t){return this.getViewBounds(e,Ll,Il),t.subVectors(Il,Ll)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Is*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class hf extends nu{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}}class Nl extends Ao{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new hf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ro extends iu{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ff extends nu{constructor(){super(new Ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class df extends Ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new ff}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Va=new WeakMap;class pf extends tu{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=br.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Va.has(a)===!0?(s&&s(Va.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return br.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Va.set(l,c),br.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});br.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Yi=-90,Zi=1;class Co extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new mn(Yi,Zi,e,t);s.layers=this.layers,this.add(s);const r=new mn(Yi,Zi,e,t);r.layers=this.layers,this.add(r);const a=new mn(Yi,Zi,e,t);a.layers=this.layers,this.add(a);const o=new mn(Yi,Zi,e,t);o.layers=this.layers,this.add(o);const l=new mn(Yi,Zi,e,t);l.layers=this.layers,this.add(l);const c=new mn(Yi,Zi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class mf extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class gf{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=_f.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function _f(){this._document.hidden===!1&&this.reset()}const Fl=new nt;class xf{constructor(e,t,i=0,s=1/0){this.ray=new xo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new _o,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fl),this}intersectObject(e,t=!0,i=[]){return ro(e,this,i,t),i.sort(Ul),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)ro(e[s],this,i,t);return i.sort(Ul),i}}function Ul(n,e){return n.distance-e.distance}function ro(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)ro(r[a],e,t,!0)}}const Bo=class Bo{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Bo.prototype.isMatrix2=!0;let Ol=Bo;function Bl(n,e,t,i){const s=vf(i);switch(t){case 1021:return n*e;case 1028:return n*e/s.components*s.byteLength;case 1029:return n*e/s.components*s.byteLength;case 1030:return n*e*2/s.components*s.byteLength;case 1031:return n*e*2/s.components*s.byteLength;case 1022:return n*e*3/s.components*s.byteLength;case 1023:return n*e*4/s.components*s.byteLength;case 1033:return n*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vf(n){switch(n){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ho}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ho);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function su(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Mf(n){const e=new WeakMap;function t(l,c){const u=l.array,h=l.usage,f=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,h),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,u){const h=c.array,f=c.updateRanges;if(n.bindBuffer(u,l),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let p=0;for(let g=1;g<f.length;g++){const x=f[p],d=f[g];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++p,f[p]=d)}f.length=p+1;for(let g=0,x=f.length;g<x;g++){const d=f[g];n.bufferSubData(u,d.start*h.BYTES_PER_ELEMENT,h,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yf=`#ifdef USE_ALPHAHASH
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
#endif`,bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Af=`#ifdef USE_AOMAP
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
#endif`,Rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cf=`#ifdef USE_BATCHING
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
#endif`,Pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,If=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ff=`#ifdef USE_BUMPMAP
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wf=`#define PI 3.141592653589793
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
} // validated`,Xf=`vec3 transformedNormal = objectNormal;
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
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",$f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ed=`#ifdef USE_ENVMAP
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
#endif`,td=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ad=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,od=`#ifdef USE_GRADIENTMAP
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
}`,ld=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fd=`#ifdef USE_ANISOTROPY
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
#endif`,dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,md=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_d=`PhysicalMaterial material;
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
#endif`,xd=`uniform sampler2D dfgLUT;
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
}`,vd=`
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
#endif`,Md=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ed=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Td=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ad=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pd=`#if defined( USE_POINTS_UV )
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
#endif`,Dd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ld=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Id=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ud=`#ifdef USE_MORPHTARGETS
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
#endif`,Od=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vd=`#ifdef USE_NORMALMAP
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
#endif`,Wd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$d=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ep=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rp=`float getShadowMask() {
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
}`,ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,op=`#ifdef USE_SKINNING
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
#endif`,lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cp=`#ifdef USE_SKINNING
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
#endif`,up=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pp=`#ifdef USE_TRANSMISSION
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
#endif`,mp=`#ifdef USE_TRANSMISSION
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sp=`uniform sampler2D t2D;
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bp=`uniform float backgroundBlurriness;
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`#include <common>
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
}`,Ap=`#if DEPTH_PACKING == 3200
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
}`,Rp=`#define DISTANCE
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
}`,Cp=`#define DISTANCE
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
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`uniform float scale;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Np=`#include <common>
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Up=`#define LAMBERT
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
}`,Op=`#define LAMBERT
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
}`,Bp=`#define MATCAP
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
}`,zp=`#define MATCAP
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
}`,Gp=`#define NORMAL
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
}`,kp=`#define NORMAL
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
}`,Hp=`#define PHONG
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
}`,Vp=`#define PHONG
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
}`,Wp=`#define STANDARD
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
}`,Xp=`#define STANDARD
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
}`,qp=`#define TOON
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
}`,Yp=`#define TOON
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
}`,Zp=`uniform float size;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Jp=`#include <common>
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
}`,$p=`uniform vec3 color;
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
}`,Qp=`uniform float rotation;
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
}`,jp=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Sf,alphahash_pars_fragment:yf,alphamap_fragment:bf,alphamap_pars_fragment:Ef,alphatest_fragment:Tf,alphatest_pars_fragment:wf,aomap_fragment:Af,aomap_pars_fragment:Rf,batching_pars_vertex:Cf,batching_vertex:Pf,begin_vertex:Df,beginnormal_vertex:Lf,bsdfs:If,iridescence_fragment:Nf,bumpmap_pars_fragment:Ff,clipping_planes_fragment:Uf,clipping_planes_pars_fragment:Of,clipping_planes_pars_vertex:Bf,clipping_planes_vertex:zf,color_fragment:Gf,color_pars_fragment:kf,color_pars_vertex:Hf,color_vertex:Vf,common:Wf,defaultnormal_vertex:Xf,displacementmap_pars_vertex:qf,displacementmap_vertex:Yf,emissivemap_fragment:Zf,emissivemap_pars_fragment:Kf,colorspace_fragment:Jf,colorspace_pars_fragment:$f,envmap_fragment:Qf,envmap_common_pars_fragment:jf,envmap_pars_fragment:ed,envmap_pars_vertex:td,envmap_physical_pars_fragment:fd,envmap_vertex:nd,fog_vertex:id,fog_pars_vertex:sd,fog_fragment:rd,fog_pars_fragment:ad,gradientmap_pars_fragment:od,lightmap_pars_fragment:ld,lights_lambert_fragment:cd,lights_lambert_pars_fragment:ud,lights_pars_begin:hd,lights_toon_fragment:dd,lights_toon_pars_fragment:pd,lights_phong_fragment:md,lights_phong_pars_fragment:gd,lights_physical_fragment:_d,lights_physical_pars_fragment:xd,lights_fragment_begin:vd,lights_fragment_maps:Md,lights_fragment_end:Sd,lightprobes_pars_fragment:yd,logdepthbuf_fragment:bd,logdepthbuf_pars_fragment:Ed,logdepthbuf_pars_vertex:Td,logdepthbuf_vertex:wd,map_fragment:Ad,map_pars_fragment:Rd,map_particle_fragment:Cd,map_particle_pars_fragment:Pd,metalnessmap_fragment:Dd,metalnessmap_pars_fragment:Ld,morphinstance_vertex:Id,morphcolor_vertex:Nd,morphnormal_vertex:Fd,morphtarget_pars_vertex:Ud,morphtarget_vertex:Od,normal_fragment_begin:Bd,normal_fragment_maps:zd,normal_pars_fragment:Gd,normal_pars_vertex:kd,normal_vertex:Hd,normalmap_pars_fragment:Vd,clearcoat_normal_fragment_begin:Wd,clearcoat_normal_fragment_maps:Xd,clearcoat_pars_fragment:qd,iridescence_pars_fragment:Yd,opaque_fragment:Zd,packing:Kd,premultiplied_alpha_fragment:Jd,project_vertex:$d,dithering_fragment:Qd,dithering_pars_fragment:jd,roughnessmap_fragment:ep,roughnessmap_pars_fragment:tp,shadowmap_pars_fragment:np,shadowmap_pars_vertex:ip,shadowmap_vertex:sp,shadowmask_pars_fragment:rp,skinbase_vertex:ap,skinning_pars_vertex:op,skinning_vertex:lp,skinnormal_vertex:cp,specularmap_fragment:up,specularmap_pars_fragment:hp,tonemapping_fragment:fp,tonemapping_pars_fragment:dp,transmission_fragment:pp,transmission_pars_fragment:mp,uv_pars_fragment:gp,uv_pars_vertex:_p,uv_vertex:xp,worldpos_vertex:vp,background_vert:Mp,background_frag:Sp,backgroundCube_vert:yp,backgroundCube_frag:bp,cube_vert:Ep,cube_frag:Tp,depth_vert:wp,depth_frag:Ap,distance_vert:Rp,distance_frag:Cp,equirect_vert:Pp,equirect_frag:Dp,linedashed_vert:Lp,linedashed_frag:Ip,meshbasic_vert:Np,meshbasic_frag:Fp,meshlambert_vert:Up,meshlambert_frag:Op,meshmatcap_vert:Bp,meshmatcap_frag:zp,meshnormal_vert:Gp,meshnormal_frag:kp,meshphong_vert:Hp,meshphong_frag:Vp,meshphysical_vert:Wp,meshphysical_frag:Xp,meshtoon_vert:qp,meshtoon_frag:Yp,points_vert:Zp,points_frag:Kp,shadow_vert:Jp,shadow_frag:$p,sprite_vert:Qp,sprite_frag:jp};class Po extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new kc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;const a=new Et(s,r),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new Co(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class ru{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Co(1,10,null),this._boxMesh=new Et(new Tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gl(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zl(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gl(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Zr(n,e,t){return new Po(n,{minFilter:1008,generateMipmaps:e,type:1016,colorSpace:kr,depthBuffer:t})}function os(n,e,t){return new nn({name:n,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:1,blending:0,depthTest:!1,depthWrite:!1})}function zl(n){return os(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gl(n){return os(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const e0=256,kl=256,t0=512;class n0{constructor(e){this._cubeMapGenerator=new ru(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Xr(6/r),16),e0),o=Math.min(2*a,kl),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Zr(a,!1,!1),i.texture.minFilter=1006);const h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=i0());const f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Xr(s),kl),t0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zr(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function i0(){return os("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Le={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Nn={basic:{uniforms:Jt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Jt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Jt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Jt([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Jt([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Jt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Jt([Le.points,Le.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Jt([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Jt([Le.common,Le.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Jt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Jt([Le.sprite,Le.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:Jt([Le.common,Le.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:Jt([Le.lights,Le.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Nn.physical={uniforms:Jt([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const wr={r:0,b:0,g:0},s0=new nt,au=new rt;au.set(-1,0,0,0,1,0,0,0,1);function r0(n,e,t,i,s,r){const a=new Xe(0);let o=s===!0?0:1,l,c,u=null,h=0,f=null,p=new WeakMap,g=null;function x(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){const _=y.mapping;(_===301||_===302||_===303||_===304)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=d(A):y=e.get(y)}return y}function d(A){const y=A.background;let _=p.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(A,_));const b=A.backgroundBlurriness;if(_.texture!==y||_.version!==y.pmremVersion||_.blurriness!==b){const R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new n0(n)),_.renderTarget=g.fromTexture(y,b,_.renderTarget),_.texture!==y&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),y.addEventListener("dispose",_.onTextureDispose),_.texture=y),_.version=y.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function m(A){let y=!1;const _=x(A);_===null?S(a,o):_&&_.isColor&&(S(_,1),y=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(A,y){const _=x(y);_&&_.isCubeTexture?(c===void 0&&(c=new Et(new Tn(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:ss(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(s0.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(au),c.material.toneMapped=pt.getTransfer(_.colorSpace)!==Mt,(u!==_||h!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Et(new wn(2,2),new nn({name:"BackgroundMaterial",uniforms:ss(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=pt.getTransfer(_.colorSpace)!==Mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,f=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function S(A,y){A.getRGB(wr,jc(n)),t.buffers.color.setClear(wr.r,wr.g,wr.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,y=1){a.set(A),o=y,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,S(a,o)},render:m,addToRenderList:v,dispose:M}}function a0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(C,L,D,O,H){let N=!1;const I=h(C,O,D,L);r!==I&&(r=I,c(r.object)),N=p(C,O,D,H),N&&g(C,O,D,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,M(C,L,D,O),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function h(C,L,D,O){const H=O.wireframe===!0;let N=i[L.id];N===void 0&&(N={},i[L.id]=N);const I=C.isInstancedMesh===!0?C.id:0;let X=N[I];X===void 0&&(X={},N[I]=X);let V=X[D.id];V===void 0&&(V={},X[D.id]=V);let Z=V[H];return Z===void 0&&(Z=f(l()),V[H]=Z),Z}function f(C){const L=[],D=[],O=[];for(let H=0;H<t;H++)L[H]=0,D[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:O,object:C,attributes:{},index:null}}function p(C,L,D,O){const H=r.attributes,N=L.attributes;let I=0;const X=D.getAttributes();for(const V in X)if(X[V].location>=0){const J=H[V];let k=N[V];if(k===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(k=C.instanceColor)),J===void 0||J.attribute!==k||k&&J.data!==k.data)return!0;I++}return r.attributesNum!==I||r.index!==O}function g(C,L,D,O){const H={},N=L.attributes;let I=0;const X=D.getAttributes();for(const V in X)if(X[V].location>=0){let J=N[V];J===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(J=C.instanceColor));const k={};k.attribute=J,J&&J.data&&(k.data=J.data),H[V]=k,I++}r.attributes=H,r.attributesNum=I,r.index=O}function x(){const C=r.newAttributes;for(let L=0,D=C.length;L<D;L++)C[L]=0}function d(C){m(C,0)}function m(C,L){const D=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;D[C]=1,O[C]===0&&(n.enableVertexAttribArray(C),O[C]=1),H[C]!==L&&(n.vertexAttribDivisor(C,L),H[C]=L)}function v(){const C=r.newAttributes,L=r.enabledAttributes;for(let D=0,O=L.length;D<O;D++)L[D]!==C[D]&&(n.disableVertexAttribArray(D),L[D]=0)}function S(C,L,D,O,H,N,I){I===!0?n.vertexAttribIPointer(C,L,D,H,N):n.vertexAttribPointer(C,L,D,O,H,N)}function M(C,L,D,O){x();const H=O.attributes,N=D.getAttributes(),I=L.defaultAttributeValues;for(const X in N){const V=N[X];if(V.location>=0){let Z=H[X];if(Z===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor)),Z!==void 0){const J=Z.normalized,k=Z.itemSize,ae=e.get(Z);if(ae===void 0)continue;const z=ae.buffer,K=ae.type,se=ae.bytesPerElement,ve=K===n.INT||K===n.UNSIGNED_INT||Z.gpuType===1013;if(Z.isInterleavedBufferAttribute){const oe=Z.data,Ce=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,Fe=Z.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let re=0;re<V.locationSize;re++)m(V.location+re,oe.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let re=0;re<V.locationSize;re++)d(V.location+re);n.bindBuffer(n.ARRAY_BUFFER,z);for(let re=0;re<V.locationSize;re++)S(V.location+re,k/V.locationSize,K,J,Ce*se,(Fe+k/V.locationSize*re)*se,ve)}else{if(Z.isInstancedBufferAttribute){for(let oe=0;oe<V.locationSize;oe++)m(V.location+oe,Z.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let oe=0;oe<V.locationSize;oe++)d(V.location+oe);n.bindBuffer(n.ARRAY_BUFFER,z);for(let oe=0;oe<V.locationSize;oe++)S(V.location+oe,k/V.locationSize,K,J,k*se,k/V.locationSize*oe*se,ve)}}else if(I!==void 0){const J=I[X];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(V.location,J);break;case 3:n.vertexAttrib3fv(V.location,J);break;case 4:n.vertexAttrib4fv(V.location,J);break;default:n.vertexAttrib1fv(V.location,J)}}}}v()}function A(){R();for(const C in i){const L=i[C];for(const D in L){const O=L[D];for(const H in O){const N=O[H];for(const I in N)u(N[I].object),delete N[I];delete O[H]}}delete i[C]}}function y(C){if(i[C.id]===void 0)return;const L=i[C.id];for(const D in L){const O=L[D];for(const H in O){const N=O[H];for(const I in N)u(N[I].object),delete N[I];delete O[H]}}delete i[C.id]}function _(C){for(const L in i){const D=i[L];for(const O in D){const H=D[O];if(H[C.id]===void 0)continue;const N=H[C.id];for(const I in N)u(N[I].object),delete N[I];delete H[C.id]}}}function b(C){for(const L in i){const D=i[L],O=C.isInstancedMesh===!0?C.id:0,H=D[O];if(H!==void 0){for(const N in H){const I=H[N];for(const X in I)u(I[X].object),delete I[X];delete H[N]}delete D[O],Object.keys(D).length===0&&delete i[L]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:d,disableUnusedAttributes:v}}function o0(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function l0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==1023&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const b=_===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==1009&&_!==1015&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:A,samples:y}}function c0(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new oi,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,x=h.clipIntersection,d=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!d)r?u(null):c();else{const v=r?0:i,S=v*4;let M=m.clippingState||null;l.value=M,M=u(g,f,S,p);for(let A=0;A!==S;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,g){const x=h!==null?h.length:0;let d=null;if(x!==0){if(d=l.value,g!==!0||d===null){const m=p+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let S=0,M=p;S!==x;++S,M+=4)a.copy(h[S]).applyMatrix4(v,o),a.normal.toArray(d,M),d[M+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}const Hl=256,u0=3,h0=20,ou=256,lu=16,f0=3,d0=new U,p0=new Xe;class Kr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ru(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=d0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(p0));const d=new Co(i,s,u);return d.position.copy(o),d.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hl,Xr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Hl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Zr(e,!1,!1),i=Math.log2(e)-u0;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Zr(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=m0(),this._integrationMaterial=g0());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/lu);for(let a=0;a<=i;a++){const o=Kr.lodToRoughness(a,i);if(a>i-f0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(ou*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_0());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function m0(){return os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ou}u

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
	`)}function g0(){return os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lu}},`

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
	`)}function _0(){return os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${h0}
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
	`)}function x0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){const p=f.mapping;if(p===303||p===304)if(e.has(f)){const g=e.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const x=new Po(g.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,g=p===303||p===304,x=p===301||p===302;if(g||x){let d=t.get(f);const m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Kr(n)),d=g?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{const v=f.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Kr(n)),d=g?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",u),d.texture):null}}}return f}function o(f,p){return p===303?f.mapping=301:p===304&&(f.mapping=302),f}function l(f){let p=0;const g=6;for(let x=0;x<g;x++)f[x]!==void 0&&p++;return p===g}function c(f){const p=f.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(f){const p=f.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function v0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&$n("WebGLRenderer: "+i+" extension not supported."),s}}}function M0(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const d in g.attributes)e.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const x=r.get(g);x&&(e.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(g){const x=g.attributes;for(const d in x)e.update(x[d],n.ARRAY_BUFFER)}function h(g){const x=g.index,d=g.attributes.position;let m=0;if(d===void 0)return;const v=x!==null?x.count:d.count-1,S=d.count>=65535?Uc:Fc,M=new S(Math.ceil(v/3)*6,1),A=M.array;if(x!==null){const _=x.array;m=x.version;for(let b=0,R=0;b<v;b+=3){const E=_[b+0],C=_[b+1],L=_[b+2];A[R++]=E,A[R++]=C,A[R++]=C,A[R++]=L,A[R++]=L,A[R++]=E}}else{m=d.version;for(let _=0,b=0;_<v;_+=3){const R=_+0,E=_+1,C=_+2;A[b++]=R,A[b++]=E,A[b++]=E,A[b++]=C,A[b++]=C,A[b++]=R}}M.version=m;const y=r.get(g);y&&e.remove(y),r.set(g,M)}function f(g){const x=r.get(g);if(x){const d=g.index;d!==null&&x.version<d.version&&h(g)}else h(g);return r.get(g)}function p(){for(const g in s){const x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function S0(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*a),t.update(f,i,1)}function c(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,h*a,p),t.update(f,i,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let x=0;for(let d=0;d<p;d++)x+=f[d];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function y0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function b0(n,e,t){const i=new WeakMap,s=new At;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let R=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let S=0;p===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const y=new Float32Array(M*A*4*h),_=new Ic(y,M,A,h);_.type=1015,_.needsUpdate=!0;const b=S*4;for(let E=0;E<h;E++){const C=d[E],L=m[E],D=v[E],O=M*A*4*E;for(let H=0;H<C.count;H++){const N=H*b;p===!0&&(s.fromBufferAttribute(C,H),y[O+N+0]=s.x,y[O+N+1]=s.y,y[O+N+2]=s.z,y[O+N+3]=0),g===!0&&(s.fromBufferAttribute(L,H),y[O+N+4]=s.x,y[O+N+5]=s.y,y[O+N+6]=s.z,y[O+N+7]=0),x===!0&&(s.fromBufferAttribute(D,H),y[O+N+8]=s.x,y[O+N+9]=s.y,y[O+N+10]=s.z,y[O+N+11]=D.itemSize===4?s.w:1)}}f={count:h,texture:_,size:new ce(M,A)},i.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function E0(n,e,t,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const T0={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function w0(n,e,t,i,s,r){const a=new Qt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Ct;u.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ft([0,2,0,0,2,0],2));const h=new eu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Et(u,h),p=new Ro(-1,1,1,-1,0,1);let g=null,x=null,d=!1,m,v=null,S=[],M=!1,A=performance.now();this.setSize=function(y,_){a.setSize(y,_),o!==null&&o.setSize(y,_),l!==null&&l.setSize(y,_);for(let b=0;b<S.length;b++){const R=S[b];R.setSize&&R.setSize(y,_)}},this.setEffects=function(y){S=y,M=S.length>0&&S[0].isRenderPass===!0;const _=a.width,b=a.height;S.length>0&&o===null&&(o=new Qt(_,b,{type:1016,depthBuffer:!1,stencilBuffer:!1}),l=new Qt(_,b,{type:1016,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&S.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new ts(_,b),r===!0&&(c.format=1027,c.type=1020)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<S.length;E++){const C=S[E];C.setSize&&C.setSize(_,b),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(y,_){if(d||y.toneMapping===0&&S.length===0)return!1;if(v=_,_!==null){const b=_.width,R=_.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return M===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=0,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=m,d=!0;const _=performance.now(),b=(_-A)/1e3;A=_;let R=a,E=o;for(let C=0;C<S.length;C++){const L=S[C];L.enabled!==!1&&(L.render(y,E,R,b),L.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(g!==y.outputColorSpace||x!==y.toneMapping){g=y.outputColorSpace,x=y.toneMapping,h.defines={},pt.getTransfer(g)===Mt&&(h.defines.SRGB_TRANSFER="");const C=T0[x];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(v),y.render(f,p),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const cu=new Xt,uu=new ts(1,1),hu=new Hc(1),fu=new Ic,du=new rh,pu=new kc,Vl=[],Wl=[],Xl=new Float32Array(16),ql=new Float32Array(9),Yl=new Float32Array(4);function ls(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Vl[s];if(r===void 0&&(r=new Float32Array(s),Vl[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sa(n,e){let t=Wl[e];t===void 0&&(t=new Int32Array(e),Wl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function A0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function R0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function C0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function P0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function D0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Gt(t,i))return;Yl.set(i),n.uniformMatrix2fv(this.addr,!1,Yl),kt(t,i)}}function L0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Gt(t,i))return;ql.set(i),n.uniformMatrix3fv(this.addr,!1,ql),kt(t,i)}}function I0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Gt(t,i))return;Xl.set(i),n.uniformMatrix4fv(this.addr,!1,Xl),kt(t,i)}}function N0(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function F0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function U0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function O0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function B0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function z0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function G0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function k0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function ra(n){return n.version===0&&(n.compareFunction=519,n.needsUpdate=!0),n}function H0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ra(uu):r=cu,t.setTexture2D(e||r,s)}function V0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||du,s)}function W0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ra(hu):r=pu,t.setTextureCube(e||r,s)}function X0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||fu,s)}function q0(n){switch(n){case 5126:return A0;case 35664:return R0;case 35665:return C0;case 35666:return P0;case 35674:return D0;case 35675:return L0;case 35676:return I0;case 5124:case 35670:return N0;case 35667:case 35671:return F0;case 35668:case 35672:return U0;case 35669:case 35673:return O0;case 5125:return B0;case 36294:return z0;case 36295:return G0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return V0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}}function Y0(n,e){n.uniform1fv(this.addr,e)}function Z0(n,e){const t=ls(e,this.size,2);n.uniform2fv(this.addr,t)}function K0(n,e){const t=ls(e,this.size,3);n.uniform3fv(this.addr,t)}function J0(n,e){const t=ls(e,this.size,4);n.uniform4fv(this.addr,t)}function $0(n,e){const t=ls(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Q0(n,e){const t=ls(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function j0(n,e){const t=ls(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function em(n,e){n.uniform1iv(this.addr,e)}function tm(n,e){n.uniform2iv(this.addr,e)}function nm(n,e){n.uniform3iv(this.addr,e)}function im(n,e){n.uniform4iv(this.addr,e)}function sm(n,e){n.uniform1uiv(this.addr,e)}function rm(n,e){n.uniform2uiv(this.addr,e)}function am(n,e){n.uniform3uiv(this.addr,e)}function om(n,e){n.uniform4uiv(this.addr,e)}function lm(n,e,t){const i=this.cache,s=e.length,r=sa(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ra(uu):a=cu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function cm(n,e,t){const i=this.cache,s=e.length,r=sa(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||du,r[a])}function um(n,e,t){const i=this.cache,s=e.length,r=sa(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ra(hu):a=pu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function hm(n,e,t){const i=this.cache,s=e.length,r=sa(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fu,r[a])}function fm(n){switch(n){case 5126:return Y0;case 35664:return Z0;case 35665:return K0;case 35666:return J0;case 35674:return $0;case 35675:return Q0;case 35676:return j0;case 5124:case 35670:return em;case 35667:case 35671:return tm;case 35668:case 35672:return nm;case 35669:case 35673:return im;case 5125:return sm;case 36294:return rm;case 36295:return am;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return cm;case 35680:case 36300:case 36308:case 36293:return um;case 36289:case 36303:case 36311:case 36292:return hm}}class dm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=q0(t.type)}}class pm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fm(t.type)}}class mm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Wa=/(\w+)(\])?(\[|\.)?/g;function Zl(n,e){n.seq.push(e),n.map[e.id]=e}function gm(n,e,t){const i=n.name,s=i.length;for(Wa.lastIndex=0;;){const r=Wa.exec(i),a=Wa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zl(t,c===void 0?new dm(o,n,e):new pm(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new mm(o),Zl(t,h)),t=h}}}class Ur{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);gm(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Kl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const _m=37297;let xm=0;function vm(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Jl=new rt;function Mm(n){pt._getMatrix(Jl,pt.workingColorSpace,n);const e=`mat3( ${Jl.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case Hr:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $l(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+vm(n.getShaderSource(e),o)}else return r}function Sm(n,e){const t=Mm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ym={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function bm(n,e){const t=ym[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ar=new U;function Em(){pt.getLuminanceCoefficients(Ar);const n=Ar.x.toFixed(4),e=Ar.y.toFixed(4),t=Ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function wm(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Am(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ps(n){return n!==""}function Ql(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Rm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ao(n){return n.replace(Rm,Cm)}function Cm(n,e){const t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ao(t)}const Pm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ec(n){return n.replace(Pm,Dm)}function Dm(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tc(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Lm={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function Im(n){return Lm[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Nm={302:"ENVMAP_MODE_REFRACTION"};function Fm(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Nm[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Um={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function Om(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Um[n.combine]||"ENVMAP_BLENDING_NONE"}function Bm(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Im(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Fm(t),h=Om(t),f=Tm(t),p=wm(r),g=s.createProgram();let x,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ps).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ps).join(`
`),d.length>0&&(d+=`
`)):(x=[tc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),d=[tc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?ut.tonemapping_pars_fragment:"",t.toneMapping!==0?bm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Sm("linearToOutputTexel",t.outputColorSpace),Em(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ps).join(`
`)),a=ao(a),a=Ql(a,t),a=jl(a,t),o=ao(o),o=Ql(o,t),o=jl(o,t),a=ec(a),o=ec(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",t.glslVersion===Vo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=m+x+a,S=m+d+o,M=Kl(s,s.VERTEX_SHADER,v),A=Kl(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(E){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(A)||"",O=C.trim(),H=L.trim(),N=D.trim();let I=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,A);else{const V=$l(s,M,"vertex"),Z=$l(s,A,"fragment");mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+V+`
`+Z)}else O!==""?je("WebGLProgram: Program Info Log:",O):(H===""||N==="")&&(X=!1);X&&(E.diagnostics={runnable:I,programLog:O,vertexShader:{log:H,prefix:x},fragmentShader:{log:N,prefix:d}})}s.deleteShader(M),s.deleteShader(A),_=new Ur(s,g),b=Am(s,g)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,_m)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xm++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}let zm=0;class Gm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new km(e),t.set(e,i)),i}}class km{constructor(e){this.id=zm++,this.code=e,this.usedTimes=0}}function Hm(n){return n===1030||n===37490||n===36285}function Vm(n,e,t,i,s,r){const a=new _o,o=new Gm,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,R,E,C,L){const D=E.fog,O=C.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,I=e.get(_.envMap||H,N),X=f[_.type];let V=i.precision;_.precision!==null&&(V=i.getMaxPrecision(_.precision),V!==_.precision&&je("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));const Z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,J=Z!==void 0?Z.length:0;let k=0;O.morphAttributes.position!==void 0&&(k=1),O.morphAttributes.normal!==void 0&&(k=2),O.morphAttributes.color!==void 0&&(k=3);let ae,z,K,se;if(X){const Re=Nn[X];ae=Re.vertexShader,z=Re.fragmentShader}else{ae=_.vertexShader,z=_.fragmentShader;const Re=o.getVertexShaderStage(_),at=o.getFragmentShaderStage(_);o.update(_,Re,at),K=Re.id,se=at.id}const ve=n.getRenderTarget(),oe=n.state.buffers.depth.getReversed(),Ce=C.isInstancedMesh===!0,Fe=C.isBatchedMesh===!0,re=!!_.map,be=!!_.matcap,We=!!I,te=We&&I.isPMREMTexture===!0,ge=!!_.aoMap,he=!!_.lightMap,_e=!!_.bumpMap&&_.wireframe===!1,ue=!!_.normalMap,He=!!_.displacementMap,Ne=!!_.emissiveMap,$e=!!_.metalnessMap,Oe=!!_.roughnessMap,Ge=_.anisotropy>0,B=_.clearcoat>0,ke=_.diffuseRoughness>0,it=_.dispersion>0,dt=_.retroreflectivity>0,Se=_.iridescence>0,Tt=_.sheen>0,qe=_.transmission>0,Qe=Ge&&!!_.anisotropyMap,P=B&&!!_.clearcoatMap,T=B&&!!_.clearcoatNormalMap,$=B&&!!_.clearcoatRoughnessMap,pe=ke&&!!_.diffuseRoughnessMap,le=Se&&!!_.iridescenceMap,Te=Se&&!!_.iridescenceThicknessMap,we=Tt&&!!_.sheenColorMap,ie=Tt&&!!_.sheenRoughnessMap,j=!!_.specularMap,xe=!!_.specularColorMap,Ie=!!_.specularIntensityMap,F=qe&&!!_.transmissionMap,ne=qe&&!!_.thicknessMap,fe=!!_.gradientMap,Me=!!_.alphaMap,Ae=_.alphaTest>0,Pe=!!_.alphaHash,Ke=!!_.extensions;let de=0;_.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(de=n.toneMapping);const tt=te?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,ze={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:ae,fragmentShader:z,defines:_.defines,customVertexShaderID:K,customFragmentShaderID:se,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:Fe,batchingColor:Fe&&C._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&C.instanceColor!==null,instancingMorph:Ce&&C.morphTexture!==null,outputColorSpace:ve===null?n.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:re,matcap:be,envMap:We,envMapMode:We&&I.mapping,envMapPMREM:te,envMapMaxLod:te?tt.length-1:null,envMapSize:te?tt[0].width:null,aoMap:ge,lightMap:he,bumpMap:_e,normalMap:ue,displacementMap:He,emissiveMap:Ne,normalMapObjectSpace:ue&&_.normalMapType===1,normalMapTangentSpace:ue&&_.normalMapType===0,packedNormalMap:ue&&_.normalMapType===0&&Hm(_.normalMap.format),metalnessMap:$e,roughnessMap:Oe,anisotropy:Ge,anisotropyMap:Qe,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:$,diffuseRoughness:ke,diffuseRoughnessMap:pe,dispersion:it,retroreflection:dt,iridescence:Se,iridescenceMap:le,iridescenceThicknessMap:Te,sheen:Tt,sheenColorMap:we,sheenRoughnessMap:ie,specularMap:j,specularColorMap:xe,specularIntensityMap:Ie,transmission:qe,transmissionMap:F,thicknessMap:ne,gradientMap:fe,opaque:_.transparent===!1&&_.blending===1&&_.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ae,alphaHash:Pe,combine:_.combine,mapUv:re&&p(_.map.channel),aoMapUv:ge&&p(_.aoMap.channel),lightMapUv:he&&p(_.lightMap.channel),bumpMapUv:_e&&p(_.bumpMap.channel),normalMapUv:ue&&p(_.normalMap.channel),displacementMapUv:He&&p(_.displacementMap.channel),emissiveMapUv:Ne&&p(_.emissiveMap.channel),metalnessMapUv:$e&&p(_.metalnessMap.channel),roughnessMapUv:Oe&&p(_.roughnessMap.channel),anisotropyMapUv:Qe&&p(_.anisotropyMap.channel),clearcoatMapUv:P&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:le&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(_.sheenRoughnessMap.channel),specularMapUv:j&&p(_.specularMap.channel),specularColorMapUv:xe&&p(_.specularColorMap.channel),specularIntensityMapUv:Ie&&p(_.specularIntensityMap.channel),transmissionMapUv:F&&p(_.transmissionMap.channel),thicknessMapUv:ne&&p(_.thicknessMap.channel),alphaMapUv:Me&&p(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ue||Ge),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(re||Me),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&ue===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:oe,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:k,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:re&&_.map.isVideoTexture===!0&&pt.getTransfer(_.map.colorSpace)===Mt,decodeVideoTextureEmissive:Ne&&_.emissiveMap.isVideoTexture===!0&&pt.getTransfer(_.emissiveMap.colorSpace)===Mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===2,flipSided:_.side===1,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ke&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&_.extensions.multiDraw===!0||Fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)b.push(R),b.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(d(b,_),m(b,_)),b.push(_.customProgramCacheKey),b.join()}function d(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const b=f[_.type];let R;if(b){const E=Nn[b];R=Hs.clone(E.uniforms)}else R=_.uniforms;return R}function S(_,b){let R=u.get(b);return R!==void 0?++R.usedTimes:(R=new Bm(n,b,_,s),c.push(R),u.set(b,R)),R}function M(_){if(--_.usedTimes===0){const b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function y(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:y}}function Wm(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Xm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function nc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ic(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,x,d,m){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:d,group:m},n[e]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=g,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=d,v.group=m),e++,v}function l(f,p,g,x,d,m,v){v.reversedDepth===!0&&(d=-d);const S=o(f,p,g,x,d,m);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):t.push(S)}function c(f,p,g,x,d,m){const v=o(f,p,g,x,d,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(f,p){t.length>1&&t.sort(f||Xm),i.length>1&&i.sort(p||nc),s.length>1&&s.sort(p||nc)}function h(){for(let f=e,p=n.length;f<p;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function qm(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new ic,n.set(i,[a])):s>=r.length?(a=new ic,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ym(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Xe};break;case"SpotLight":t={position:new U,direction:new U,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function Zm(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Km=0;function Jm(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $m(n){const e=new Ym,t=Zm(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new nt,a=new nt;function o(c){let u=0,h=0,f=0,p=0,g=0,x=0,d=0,m=0,v=0,S=0,M=0,A=0,y=0,_=0,b=0,R=0;c.sort(Jm);for(let C=0,L=c.length;C<L;C++){const D=c[C],O=D.color,H=D.intensity,N=D.distance;let I=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===1030?I=D.shadow.map.texture:I=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=O.r*H,h+=O.g*H,f+=O.b*H;else if(D.isSunLight){const X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,Z=t.get(D);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=Z,i.sunShadowMap[g]=I;const J=V.getViewportCount();for(let k=0;k<J;k++)i.sunShadowMatrix[x+k]=V.getMatrix(k),i.sunShadowCascade[x+k]=V._cascadeData[k];x+=J,g++}i.sun[p]=X,p++}else if(D.isDirectionalLight){const X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,Z=t.get(D);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.directionalShadow[d]=Z,i.directionalShadowMap[d]=I,i.directionalShadowMatrix[d]=D.shadow.matrix,A++}i.directional[d]=X,d++}else if(D.isSpotLight){const X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(O).multiplyScalar(H),X.distance=N,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,i.spot[v]=X;const V=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,V.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[v]=V.matrix,D.castShadow){const Z=t.get(D);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=I,_++}v++}else if(D.isRectAreaLight){const X=e.get(D);X.color.copy(O).multiplyScalar(H),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),i.rectArea[S]=X,S++}else if(D.isPointLight){const X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){const V=D.shadow,Z=t.get(D);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=I,i.pointShadowMatrix[m]=D.shadow.matrix,y++}i.point[m]=X,m++}else if(D.isHemisphereLight){const X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(H),X.groundColor.copy(D.groundColor).multiplyScalar(H),i.hemi[M]=X,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const E=i.hash;(E.sunLength!==p||E.directionalLength!==d||E.pointLength!==m||E.spotLength!==v||E.rectAreaLength!==S||E.hemiLength!==M||E.numSunShadows!==g||E.numDirectionalShadows!==A||E.numPointShadows!==y||E.numSpotShadows!==_||E.numSpotMaps!==b)&&(i.sun.length=p,i.directional.length=d,i.spot.length=v,i.rectArea.length=S,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-R,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=R,E.sunLength=p,E.directionalLength=d,E.pointLength=m,E.spotLength=v,E.rectAreaLength=S,E.hemiLength=M,E.numSunShadows=g,E.numDirectionalShadows=A,E.numPointShadows=y,E.numSpotShadows=_,E.numSpotMaps=b,i.version=Km++)}function l(c,u){let h=0,f=0,p=0,g=0,x=0,d=0;const m=u.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){const M=c[v];if(M.isSunLight){const A=i.sun[h];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),h++}else if(M.isDirectionalLight){const A=i.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(M.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const A=i.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const A=i.point[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const A=i.hemi[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),d++}}}return{setup:o,setupView:l,state:i}}function sc(n){const e=new $m(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Qm(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new sc(n),e.set(s,[o])):r>=a.length?(o=new sc(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const jm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eg=`uniform sampler2D shadow_pass;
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
}`,tg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ng=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],rc=new nt,Es=new U,Xa=new U;function ig(n,e,t){let i=new Bs;const s=new ce,r=new ce,a=new At,o=new af,l=new of,c={},u=t.maxTextureSize,h={0:1,1:0,2:2},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:jm,fragmentShader:eg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ct;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Et(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(y,_,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||y.length===0)return;this.type===2&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const R=n.getRenderTarget(),E=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(0),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=m!==this.type;D&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=y.length;O<H;O++){const N=y[O],I=N.shadow;if(I===void 0){je("WebGLShadowMap:",N,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);const X=I.getFrameExtents();s.multiply(X),r.copy(I.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,I.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,I.mapSize.y=r.y));const V=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=V,I.map===null||D===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===3){if(N.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Qt(s.x,s.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),I.map.texture.name=N.name+".shadowMap",I.map.depthTexture=new ts(s.x,s.y,1015),I.map.depthTexture.name=N.name+".shadowMapDepth",I.map.depthTexture.format=1026,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=1003,I.map.depthTexture.magFilter=1003}else N.isPointLight?(I.map=new Po(s.x),I.map.depthTexture=new Hc(s.x,1014)):(I.map=new Qt(s.x,s.y),I.map.depthTexture=new ts(s.x,s.y,1014)),I.map.depthTexture.name=N.name+".shadowMap",I.map.depthTexture.format=1026,this.type===1?(I.map.depthTexture.compareFunction=V?518:515,I.map.depthTexture.minFilter=1006,I.map.depthTexture.magFilter=1006):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=1003,I.map.depthTexture.magFilter=1003);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);const Z=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();N.isPointLight!==!0&&I.updateMatrices(N,b);const J=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:b.layers;for(let k=0;k<Z;k++){const ae=I.getCamera(k);if(N.isPointLight){const z=I.camera,K=I.matrix,se=N.distance||z.far;se!==z.far&&(z.far=se,z.updateProjectionMatrix()),Es.setFromMatrixPosition(N.matrixWorld),z.position.copy(Es),Xa.copy(z.position),Xa.add(tg[k]),z.up.copy(ng[k]),z.lookAt(Xa),z.updateMatrixWorld(),K.makeTranslation(-Es.x,-Es.y,-Es.z),rc.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),I._frustum.setFromProjectionMatrix(rc,z.coordinateSystem,z.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,k),n.clear();else{k===0&&(n.setRenderTarget(I.map),n.clear());const z=I.getViewport(k);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),L.viewport(a)}i=I.getFrustum(k),M(_,b,ae,N,J,this.type)}I.isPointLightShadow!==!0&&this.type===3&&v(I,b),I.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(R,E,C)};function v(y,_){const b=e.update(x);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new Qt(s.x,s.y,{format:1030,type:1016}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(_,null,b,f,x,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(_,null,b,p,x,null)}function S(y,_,b,R){let E=null;const C=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)E=C;else if(E=b.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const L=E.uuid,D=_.uuid;let O=c[L];O===void 0&&(O={},c[L]=O);let H=O[D];H===void 0&&(H=E.clone(),O[D]=H,_.addEventListener("dispose",A)),E=H}if(E.visible=_.visible,E.wireframe=_.wireframe,R===3?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:h[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const L=n.properties.get(E);L.light=b}return E}function M(y,_,b,R,E,C){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&C===3)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);const O=e.update(y),H=y.material;if(Array.isArray(H)){const N=O.groups;for(let I=0,X=N.length;I<X;I++){const V=N[I],Z=H[V.materialIndex];if(Z&&Z.visible){const J=S(y,Z,R,C);y.onBeforeShadow(n,y,_,b,O,J,V),n.renderBufferDirect(b,null,O,J,y,V),y.onAfterShadow(n,y,_,b,O,J,V)}}}else if(H.visible){const N=S(y,H,R,C);y.onBeforeShadow(n,y,_,b,O,N,null),n.renderBufferDirect(b,null,O,N,y,null),y.onAfterShadow(n,y,_,b,O,N,null)}}const D=y.children;for(let O=0,H=D.length;O<H;O++)M(D[O],_,b,R,E,C)}function A(y){y.target.removeEventListener("dispose",A);for(const b in c){const R=c[b],E=y.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function sg(n,e){function t(){let F=!1;const ne=new At;let fe=null;const Me=new At(0,0,0,0);return{setMask:function(Ae){fe!==Ae&&!F&&(n.colorMask(Ae,Ae,Ae,Ae),fe=Ae)},setLocked:function(Ae){F=Ae},setClear:function(Ae,Pe,Ke,de,tt){tt===!0&&(Ae*=de,Pe*=de,Ke*=de),ne.set(Ae,Pe,Ke,de),Me.equals(ne)===!1&&(n.clearColor(Ae,Pe,Ke,de),Me.copy(ne))},reset:function(){F=!1,fe=null,Me.set(-1,0,0,0)}}}function i(){let F=!1,ne=!1,fe=null,Me=null,Ae=null;return{setReversed:function(Pe){if(ne!==Pe){const Ke=e.get("EXT_clip_control");Pe?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),ne=Pe;const de=Ae;Ae=null,this.setClear(de)}},getReversed:function(){return ne},setTest:function(Pe){Pe?oe(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(Pe){fe!==Pe&&!F&&(n.depthMask(Pe),fe=Pe)},setFunc:function(Pe){if(ne&&(Pe=Bu[Pe]),Me!==Pe){switch(Pe){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=Pe}},setLocked:function(Pe){F=Pe},setClear:function(Pe){Ae!==Pe&&(Ae=Pe,ne&&(Pe=1-Pe),n.clearDepth(Pe))},reset:function(){F=!1,fe=null,Me=null,Ae=null,ne=!1}}}function s(){let F=!1,ne=null,fe=null,Me=null,Ae=null,Pe=null,Ke=null,de=null,tt=null;return{setTest:function(ze){F||(ze?oe(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(ze){ne!==ze&&!F&&(n.stencilMask(ze),ne=ze)},setFunc:function(ze,Re,at){(fe!==ze||Me!==Re||Ae!==at)&&(n.stencilFunc(ze,Re,at),fe=ze,Me=Re,Ae=at)},setOp:function(ze,Re,at){(Pe!==ze||Ke!==Re||de!==at)&&(n.stencilOp(ze,Re,at),Pe=ze,Ke=Re,de=at)},setLocked:function(ze){F=ze},setClear:function(ze){tt!==ze&&(n.clearStencil(ze),tt=ze)},reset:function(){F=!1,ne=null,fe=null,Me=null,Ae=null,Pe=null,Ke=null,de=null,tt=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let u={},h={},f={},p=new WeakMap,g=[],x=null,d=!1,m=null,v=null,S=null,M=null,A=null,y=null,_=null,b=new Xe(0,0,0),R=0,E=!1,C=null,L=null,D=null,O=null,H=null;const N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,X=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),I=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),I=X>=2);let Z=null,J={};const k=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),z=new At().fromArray(k),K=new At().fromArray(ae);function se(F,ne,fe,Me){const Ae=new Uint8Array(4),Pe=n.createTexture();n.bindTexture(F,Pe),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ke=0;Ke<fe;Ke++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(ne+Ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return Pe}const ve={};ve[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),ve[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ve[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(n.DEPTH_TEST),a.setFunc(3),ue(!1),He(1),oe(n.CULL_FACE),he(0);function oe(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function Ce(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Fe(F,ne){return F===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===ne&&f[n.READ_FRAMEBUFFER]===ne?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ne),f[n.DRAW_FRAMEBUFFER]=ne,f[n.READ_FRAMEBUFFER]=ne,!0):f[F]===ne?!1:(n.bindFramebuffer(F,ne),f[F]=ne,!0)}function re(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),f[F]||null}function be(F,ne){let fe=g,Me=!1;if(F){fe=p.get(ne),fe===void 0&&(fe=[],p.set(ne,fe));const Ae=F.textures;if(fe.length!==Ae.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let Pe=0,Ke=Ae.length;Pe<Ke;Pe++)fe[Pe]=n.COLOR_ATTACHMENT0+Pe;fe.length=Ae.length,Me=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,Me=!0);Me&&n.drawBuffers(fe)}function We(F){return x!==F?(n.useProgram(F),x=F,!0):!1}const te={100:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};te[103]=n.MIN,te[104]=n.MAX;const ge={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,204:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,205:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function he(F,ne,fe,Me,Ae,Pe,Ke,de,tt,ze){if(F===0){d===!0&&(Ce(n.BLEND),d=!1);return}if(d===!1&&(oe(n.BLEND),d=!0),F!==5){if(F!==m||ze!==E){if((v!==100||A!==100)&&(n.blendEquation(n.FUNC_ADD),v=100,A=100),ze)switch(F){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:mt("WebGLState: Invalid blending: ",F);break}else switch(F){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case 3:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",F);break}S=null,M=null,y=null,_=null,b.set(0,0,0),R=0,m=F,E=ze}return}Ae=Ae||ne,Pe=Pe||fe,Ke=Ke||Me,(ne!==v||Ae!==A)&&(n.blendEquationSeparate(te[ne],te[Ae]),v=ne,A=Ae),(fe!==S||Me!==M||Pe!==y||Ke!==_)&&(n.blendFuncSeparate(ge[fe],ge[Me],ge[Pe],ge[Ke]),S=fe,M=Me,y=Pe,_=Ke),(de.equals(b)===!1||tt!==R)&&(n.blendColor(de.r,de.g,de.b,tt),b.copy(de),R=tt),m=F,E=!1}function _e(F,ne){F.side===2?Ce(n.CULL_FACE):oe(n.CULL_FACE);let fe=F.side===1;ne&&(fe=!fe),ue(fe),F.blending===1&&F.transparent===!1?he(0):he(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const Me=F.stencilWrite;o.setTest(Me),Me&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),$e(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(F){C!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),C=F)}function He(F){F!==0?(oe(n.CULL_FACE),F!==L&&(F===1?n.cullFace(n.BACK):F===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),L=F}function Ne(F){F!==D&&(I&&n.lineWidth(F),D=F)}function $e(F,ne,fe){F?(oe(n.POLYGON_OFFSET_FILL),(O!==ne||H!==fe)&&(O=ne,H=fe,a.getReversed()&&(ne=-ne,fe=-fe),n.polygonOffset(ne,fe))):Ce(n.POLYGON_OFFSET_FILL)}function Oe(F){F?oe(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function Ge(F){F===void 0&&(F=n.TEXTURE0+N-1),Z!==F&&(n.activeTexture(F),Z=F)}function B(F,ne,fe){fe===void 0&&(Z===null?fe=n.TEXTURE0+N-1:fe=Z);let Me=J[fe];Me===void 0&&(Me={type:void 0,texture:void 0},J[fe]=Me),(Me.type!==F||Me.texture!==ne)&&(Z!==fe&&(n.activeTexture(fe),Z=fe),n.bindTexture(F,ne||ve[F]),Me.type=F,Me.texture=ne)}function ke(){const F=J[Z];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function it(){try{n.compressedTexImage2D(...arguments)}catch(F){mt("WebGLState:",F)}}function dt(){try{n.compressedTexImage3D(...arguments)}catch(F){mt("WebGLState:",F)}}function Se(){try{n.texSubImage2D(...arguments)}catch(F){mt("WebGLState:",F)}}function Tt(){try{n.texSubImage3D(...arguments)}catch(F){mt("WebGLState:",F)}}function qe(){try{n.compressedTexSubImage2D(...arguments)}catch(F){mt("WebGLState:",F)}}function Qe(){try{n.compressedTexSubImage3D(...arguments)}catch(F){mt("WebGLState:",F)}}function P(){try{n.texStorage2D(...arguments)}catch(F){mt("WebGLState:",F)}}function T(){try{n.texStorage3D(...arguments)}catch(F){mt("WebGLState:",F)}}function $(){try{n.texImage2D(...arguments)}catch(F){mt("WebGLState:",F)}}function pe(){try{n.texImage3D(...arguments)}catch(F){mt("WebGLState:",F)}}function le(F){return h[F]!==void 0?h[F]:n.getParameter(F)}function Te(F,ne){h[F]!==ne&&(n.pixelStorei(F,ne),h[F]=ne)}function we(F){z.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),z.copy(F))}function ie(F){K.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function j(F,ne){let fe=c.get(ne);fe===void 0&&(fe=new WeakMap,c.set(ne,fe));let Me=fe.get(F);Me===void 0&&(Me=n.getUniformBlockIndex(ne,F.name),n.uniformBlockBinding(ne,Me,Me),fe.set(F,Me))}function xe(F,ne,fe){const Ae=c.get(ne).get(F);l[Ae]!==fe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ae,fe),l[Ae]=fe)}function Ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,J={},f={},l={},p=new WeakMap,g=[],x=null,d=!1,m=null,v=null,S=null,M=null,A=null,y=null,_=null,b=new Xe(0,0,0),R=0,E=!1,C=null,L=null,D=null,O=null,H=null,z.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Ce,bindFramebuffer:Fe,getBoundFramebuffer:re,drawBuffers:be,useProgram:We,setBlending:he,setMaterial:_e,setFlipSided:ue,setCullFace:He,setLineWidth:Ne,setPolygonOffset:$e,setScissorTest:Oe,activeTexture:Ge,bindTexture:B,unbindTexture:ke,compressedTexImage2D:it,compressedTexImage3D:dt,texImage2D:$,texImage3D:pe,pixelStorei:Te,getParameter:le,updateUBOMapping:j,uniformBlockBinding:xe,texStorage2D:P,texStorage3D:T,texSubImage2D:Se,texSubImage3D:Tt,compressedTexSubImage2D:qe,compressedTexSubImage3D:Qe,scissor:we,viewport:ie,reset:Ie}}function rg(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,u=new WeakMap,h=new Set;let f;const p=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return d?new OffscreenCanvas(P,T):Vr("canvas")}function v(P,T,$){let pe=1;const le=Qe(P);if((le.width>$||le.height>$)&&(pe=$/Math.max(le.width,le.height)),pe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Te=Math.floor(pe*le.width),we=Math.floor(pe*le.height);f===void 0&&(f=m(Te,we));const ie=T?m(Te,we):f;return ie.width=Te,ie.height=we,ie.getContext("2d").drawImage(P,0,0,Te,we),je("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Te+"x"+we+")."),ie}else return"data"in P&&je("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function S(P){return P.type===1015&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){n.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(P,T,$,pe,le,Te=!1){if(P!==null){if(n[P]!==void 0)return n[P];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let we;pe&&(we=e.get("EXT_texture_norm16"),we||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=T;if(T===n.RED&&($===n.FLOAT&&(ie=n.R32F),$===n.HALF_FLOAT&&(ie=n.R16F),$===n.UNSIGNED_BYTE&&(ie=n.R8),$===n.UNSIGNED_SHORT&&we&&(ie=we.R16_EXT),$===n.SHORT&&we&&(ie=we.R16_SNORM_EXT)),T===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(ie=n.R8UI),$===n.UNSIGNED_SHORT&&(ie=n.R16UI),$===n.UNSIGNED_INT&&(ie=n.R32UI),$===n.BYTE&&(ie=n.R8I),$===n.SHORT&&(ie=n.R16I),$===n.INT&&(ie=n.R32I)),T===n.RG&&($===n.FLOAT&&(ie=n.RG32F),$===n.HALF_FLOAT&&(ie=n.RG16F),$===n.UNSIGNED_BYTE&&(ie=n.RG8),$===n.UNSIGNED_SHORT&&we&&(ie=we.RG16_EXT),$===n.SHORT&&we&&(ie=we.RG16_SNORM_EXT)),T===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(ie=n.RG8UI),$===n.UNSIGNED_SHORT&&(ie=n.RG16UI),$===n.UNSIGNED_INT&&(ie=n.RG32UI),$===n.BYTE&&(ie=n.RG8I),$===n.SHORT&&(ie=n.RG16I),$===n.INT&&(ie=n.RG32I)),T===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),$===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),$===n.UNSIGNED_INT&&(ie=n.RGB32UI),$===n.BYTE&&(ie=n.RGB8I),$===n.SHORT&&(ie=n.RGB16I),$===n.INT&&(ie=n.RGB32I)),T===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),$===n.UNSIGNED_INT&&(ie=n.RGBA32UI),$===n.BYTE&&(ie=n.RGBA8I),$===n.SHORT&&(ie=n.RGBA16I),$===n.INT&&(ie=n.RGBA32I)),T===n.RGB&&($===n.UNSIGNED_SHORT&&we&&(ie=we.RGB16_EXT),$===n.SHORT&&we&&(ie=we.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),T===n.RGBA){const j=Te?Hr:pt.getTransfer(le);$===n.FLOAT&&(ie=n.RGBA32F),$===n.HALF_FLOAT&&(ie=n.RGBA16F),$===n.UNSIGNED_BYTE&&(ie=j===Mt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&we&&(ie=we.RGBA16_EXT),$===n.SHORT&&we&&(ie=we.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(P,T){let $;return P?T===null||T===1014||T===1020?$=n.DEPTH24_STENCIL8:T===1015?$=n.DEPTH32F_STENCIL8:T===1012&&($=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===1014||T===1020?$=n.DEPTH_COMPONENT24:T===1015?$=n.DEPTH_COMPONENT32F:T===1012&&($=n.DEPTH_COMPONENT16),$}function b(P,T){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==1003&&P.minFilter!==1006?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function R(P){const T=new WeakRef(P);i.get(P).__ref=T,g.add(T),x.register(P,T,T)}function E(P){const T=i.get(P).__ref;T!==void 0&&(g.delete(T),x.unregister(T))}function C(P){D(P.target)}function L(P){O(P.target)}function D(P){P.removeEventListener("dispose",C),E(P),N(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function O(P){P.removeEventListener("dispose",L),E(P),X(P)}function H(){for(const P of g){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):D(T))}g.clear(),h.clear()}function N(P){const T=i.get(P);if(T.__webglInit===void 0)return;const $=P.source,pe=p.get($);if(pe){const le=pe[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&I(P),Object.keys(pe).length===0&&p.delete($)}i.remove(P)}function I(P){const T=i.get(P);n.deleteTexture(T.__webglTexture);const $=P.source,pe=p.get($);delete pe[T.__cacheKey],a.memory.textures--}function X(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const $=P.depthTexture;if($&&$.renderTarget===P&&D($),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let Te=0;Te<T.__webglFramebuffer[le].length;Te++)n.deleteFramebuffer(T.__webglFramebuffer[le][Te]);else n.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)n.deleteFramebuffer(T.__webglFramebuffer[le]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const pe=P.textures;for(let le=0,Te=pe.length;le<Te;le++){const we=i.get(pe[le]);we.__webglTexture&&(n.deleteTexture(we.__webglTexture),a.memory.textures--),i.remove(pe[le])}i.remove(P)}let V=0;function Z(){V=0}function J(){return V}function k(P){V=P}function ae(){const P=V;return P>=s.maxTextures&&je("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function z(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function K(P,T){const $=i.get(P);if(P.isVideoTexture&&Tt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){const pe=P.image;if(pe===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{he($,P,T);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+T)}function se(P,T){const $=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){he($,P,T);return}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+T)}function ve(P,T){const $=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){he($,P,T);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+T)}function oe(P,T){const $=i.get(P);if(P.version>0&&$.__version!==P.version){_e($,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+T)}const Ce={1e3:n.REPEAT,1001:n.CLAMP_TO_EDGE,1002:n.MIRRORED_REPEAT},Fe={1003:n.NEAREST,1004:n.NEAREST_MIPMAP_NEAREST,1005:n.NEAREST_MIPMAP_LINEAR,1006:n.LINEAR,1007:n.LINEAR_MIPMAP_NEAREST,1008:n.LINEAR_MIPMAP_LINEAR},re={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function be(P,T){let $=T.magFilter,pe=T.minFilter;if(T.type===1015&&T.format!==1026&&T.format!==1027&&e.has("OES_texture_float_linear")===!1&&(($!==1003||pe!==1003&&pe!==1004)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=1003,pe=pe!==1003&&pe!==1006&&T.mipmaps.length>0?1004:1003),n.texParameteri(P,n.TEXTURE_WRAP_S,Ce[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Ce[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Ce[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Fe[$]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Fe[pe]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,re[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===1003||T.minFilter!==1005&&T.minFilter!==1008||T.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const le=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function We(P,T){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",C),R(T));const pe=T.source;let le=p.get(pe);le===void 0&&(le={},p.set(pe,le));const Te=z(T);if(Te!==P.__cacheKey){le[Te]===void 0&&(le[Te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),le[Te].usedTimes++;const we=le[P.__cacheKey];we!==void 0&&(le[P.__cacheKey].usedTimes--,we.usedTimes===0&&I(T)),P.__cacheKey=Te,P.__webglTexture=le[Te].texture}return $}function te(P,T,$){return Math.floor(Math.floor(P/$)/T)}function ge(P,T,$,pe){const Te=P.updateRanges;if(Te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,$,pe,T.data);else{Te.sort((Ie,F)=>Ie.start-F.start);let we=0;for(let Ie=1;Ie<Te.length;Ie++){const F=Te[we],ne=Te[Ie],fe=F.start+F.count,Me=te(ne.start,T.width,4),Ae=te(F.start,T.width,4);ne.start<=fe+1&&Me===Ae&&te(ne.start+ne.count-1,T.width,4)===Me?F.count=Math.max(F.count,ne.start+ne.count-F.start):(++we,Te[we]=ne)}Te.length=we+1;const ie=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),xe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Ie=0,F=Te.length;Ie<F;Ie++){const ne=Te[Ie],fe=Math.floor(ne.start/4),Me=Math.ceil(ne.count/4),Ae=fe%T.width,Pe=Math.floor(fe/T.width),Ke=Me,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(n.TEXTURE_2D,0,Ae,Pe,Ke,de,$,pe,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe)}}function he(P,T,$){let pe=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pe=n.TEXTURE_3D);const le=We(P,T),Te=T.source;t.bindTexture(pe,P.__webglTexture,n.TEXTURE0+$);const we=i.get(Te);if(Te.version!==we.__version||le===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const de=pt.getPrimaries(pt.workingColorSpace),tt=T.colorSpace===li?null:pt.getPrimaries(T.colorSpace),ze=T.colorSpace===li||de===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let j=v(T.image,!1,s.maxTextureSize);j=qe(T,j);const xe=r.convert(T.format,T.colorSpace),Ie=r.convert(T.type);let F=y(T.internalFormat,xe,Ie,T.normalized,T.colorSpace,T.isVideoTexture);be(pe,T);let ne;const fe=T.mipmaps,Me=T.isVideoTexture!==!0,Ae=we.__version===void 0||le===!0,Pe=Te.dataReady,Ke=b(T,j);if(T.isDepthTexture)F=_(T.format===1027,T.type),Ae&&(Me?t.texStorage2D(n.TEXTURE_2D,1,F,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,F,j.width,j.height,0,xe,Ie,null));else if(T.isDataTexture)if(fe.length>0){Me&&Ae&&t.texStorage2D(n.TEXTURE_2D,Ke,F,fe[0].width,fe[0].height);for(let de=0,tt=fe.length;de<tt;de++)ne=fe[de],Me?Pe&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ne.width,ne.height,xe,Ie,ne.data):t.texImage2D(n.TEXTURE_2D,de,F,ne.width,ne.height,0,xe,Ie,ne.data);T.generateMipmaps=!1}else Me?(Ae&&t.texStorage2D(n.TEXTURE_2D,Ke,F,j.width,j.height),Pe&&ge(T,j,xe,Ie)):t.texImage2D(n.TEXTURE_2D,0,F,j.width,j.height,0,xe,Ie,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Me&&Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,F,fe[0].width,fe[0].height,j.depth);for(let de=0,tt=fe.length;de<tt;de++)if(ne=fe[de],T.format!==1023)if(xe!==null)if(Me){if(Pe)if(T.layerUpdates.size>0){const ze=Bl(ne.width,ne.height,T.format,T.type);for(const Re of T.layerUpdates){const at=ne.data.subarray(Re*ze/ne.data.BYTES_PER_ELEMENT,(Re+1)*ze/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Re,ne.width,ne.height,1,xe,at)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,ne.width,ne.height,j.depth,xe,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,F,ne.width,ne.height,j.depth,0,ne.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,ne.width,ne.height,j.depth,xe,Ie,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,F,ne.width,ne.height,j.depth,0,xe,Ie,ne.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Me&&Ae&&t.texStorage2D(n.TEXTURE_2D,Ke,F,fe[0].width,fe[0].height);for(let de=0,tt=fe.length;de<tt;de++)ne=fe[de],T.format!==1023?xe!==null?Me?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,ne.width,ne.height,xe,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,de,F,ne.width,ne.height,0,ne.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Pe&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ne.width,ne.height,xe,Ie,ne.data):t.texImage2D(n.TEXTURE_2D,de,F,ne.width,ne.height,0,xe,Ie,ne.data)}else if(T.isDataArrayTexture)if(Me){if(Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,F,j.width,j.height,j.depth),Pe)if(T.layerUpdates.size>0){const de=Bl(j.width,j.height,T.format,T.type);for(const tt of T.layerUpdates){const ze=j.data.subarray(tt*de/j.data.BYTES_PER_ELEMENT,(tt+1)*de/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,j.width,j.height,1,xe,Ie,ze)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,xe,Ie,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,j.width,j.height,j.depth,0,xe,Ie,j.data);else if(T.isData3DTexture)Me?(Ae&&t.texStorage3D(n.TEXTURE_3D,Ke,F,j.width,j.height,j.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,xe,Ie,j.data)):t.texImage3D(n.TEXTURE_3D,0,F,j.width,j.height,j.depth,0,xe,Ie,j.data);else if(T.isFramebufferTexture){if(Ae)if(Me)t.texStorage2D(n.TEXTURE_2D,Ke,F,j.width,j.height);else{let de=j.width,tt=j.height;for(let ze=0;ze<Ke;ze++)t.texImage2D(n.TEXTURE_2D,ze,F,de,tt,0,xe,Ie,null),de>>=1,tt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const de=n.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==de){de.appendChild(j),h.add(T),de.onpaint=at=>{const Rt=at.changedElements;for(const qt of h)Rt.includes(qt.image)&&(qt.needsUpdate=!0)},de.requestPaint();return}let tt;try{tt=de.getElementImageDefaultSize(j)}catch(at){if(at.name!=="InvalidStateError")throw at;de.requestPaint();return}const ze=Math.ceil(tt.width),Re=Math.ceil(tt.height);if(ze===0||Re===0)return;(Ae||P.__width!==ze||P.__height!==Re)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ze,Re,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=ze,P.__height=Re),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:ze,height:Re}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(Me&&Ae){const de=Qe(fe[0]);t.texStorage2D(n.TEXTURE_2D,Ke,F,de.width,de.height)}for(let de=0,tt=fe.length;de<tt;de++)ne=fe[de],Me?Pe&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,xe,Ie,ne):t.texImage2D(n.TEXTURE_2D,de,F,xe,Ie,ne);T.generateMipmaps=!1}else if(Me){if(Ae){const de=Qe(j);t.texStorage2D(n.TEXTURE_2D,Ke,F,de.width,de.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Ie,j)}else t.texImage2D(n.TEXTURE_2D,0,F,xe,Ie,j);S(T)&&T.mipmapsAutoUpdate===!0&&M(pe),we.__version=Te.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function _e(P,T,$){if(T.image.length!==6)return;const pe=We(P,T),le=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+$);const Te=i.get(le);if(le.version!==Te.__version||pe===!0){t.activeTexture(n.TEXTURE0+$);const we=pt.getPrimaries(pt.workingColorSpace),ie=T.colorSpace===li?null:pt.getPrimaries(T.colorSpace),j=T.colorSpace===li||we===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const xe=T.isCompressedTexture||T.image[0].isCompressedTexture,Ie=T.image[0]&&T.image[0].isDataTexture,F=[];for(let Re=0;Re<6;Re++)!xe&&!Ie?F[Re]=v(T.image[Re],!0,s.maxCubemapSize):F[Re]=Ie?T.image[Re].image:T.image[Re],F[Re]=qe(T,F[Re]);const ne=F[0],fe=r.convert(T.format,T.colorSpace),Me=r.convert(T.type);let Ae=y(T.internalFormat,fe,Me,T.normalized,T.colorSpace);const Pe=T.isVideoTexture!==!0,Ke=Te.__version===void 0||pe===!0,de=le.dataReady;let tt=b(T,ne);be(n.TEXTURE_CUBE_MAP,T);let ze;if(T.isDepthTexture){if(Ae=_(T.format===1027,T.type),Ke)if(Pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ae,ne.width,ne.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ae,ne.width,ne.height,0,fe,Me,null)}else if(xe){Pe&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,Ae,ne.width,ne.height);for(let Re=0;Re<6;Re++){ze=F[Re].mipmaps;for(let at=0;at<ze.length;at++){const Rt=ze[at];T.format!==1023?fe!==null?Pe?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,at,0,0,Rt.width,Rt.height,fe,Rt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,at,Ae,Rt.width,Rt.height,0,Rt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,at,0,0,Rt.width,Rt.height,fe,Me,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,at,Ae,Rt.width,Rt.height,0,fe,Me,Rt.data)}}}else{if(ze=T.mipmaps,Pe&&Ke){ze.length>0&&tt++;const Re=Qe(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,Ae,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Ie){Pe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,F[Re].width,F[Re].height,fe,Me,F[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ae,F[Re].width,F[Re].height,0,fe,Me,F[Re].data);for(let at=0;at<ze.length;at++){const qt=ze[at].image[Re].image;Pe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,at+1,0,0,qt.width,qt.height,fe,Me,qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,at+1,Ae,qt.width,qt.height,0,fe,Me,qt.data)}}else{Pe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,fe,Me,F[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ae,fe,Me,F[Re]);for(let at=0;at<ze.length;at++){const Rt=ze[at];Pe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,at+1,0,0,fe,Me,Rt.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,at+1,Ae,fe,Me,Rt.image[Re])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Te.__version=le.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ue(P,T,$,pe,le,Te){const we=r.convert($.format,$.colorSpace),ie=r.convert($.type),j=y($.internalFormat,we,ie,$.normalized,$.colorSpace),xe=i.get(T),Ie=i.get($);if(Ie.__renderTarget=T,!xe.__hasExternalTextures){const F=Math.max(1,T.width>>Te),ne=Math.max(1,T.height>>Te);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,Te,j,F,ne,T.depth,0,we,ie,null):t.texImage2D(le,Te,j,F,ne,0,we,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Se(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,le,Ie.__webglTexture,0,dt(T)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,le,Ie.__webglTexture,Te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(P,T,$){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){const pe=T.depthTexture,le=pe&&pe.isDepthTexture?pe.type:null,Te=_(T.stencilBuffer,le),we=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Se(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(T),Te,T.width,T.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(T),Te,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Te,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,P)}else{const pe=T.textures;for(let le=0;le<pe.length;le++){const Te=pe[le],we=r.convert(Te.format,Te.colorSpace),ie=r.convert(Te.type),j=y(Te.internalFormat,we,ie,Te.normalized,Te.colorSpace);Se(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(T),j,T.width,T.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(T),j,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,j,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(P,T,$){const pe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=i.get(T.depthTexture);le.__renderTarget=T;const Te=pe?T.depthTexture.image[0]:T.depthTexture.image;(!le.__webglTexture||Te.width!==T.width||Te.height!==T.height)&&(Te.width=T.width,Te.height=T.height,T.depthTexture.needsUpdate=!0),pe?oe(T.depthTexture,0):K(T.depthTexture,0);const we=le.__webglTexture,ie=dt(T),j=pe?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,xe=T.depthTexture.format===1027?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===1026)Se(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,j,we,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,xe,j,we,0);else if(T.depthTexture.format===1027)Se(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,j,we,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,xe,j,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(P){const T=i.get(P),$=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const pe=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pe){const le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pe.removeEventListener("dispose",le)};pe.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=pe}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if($)for(let pe=0;pe<6;pe++)Ne(T.__webglFramebuffer[pe],P,pe);else P.texture.mipmaps.length>0?Ne(T.__webglFramebuffer[0],P,0):Ne(T.__webglFramebuffer,P,0);else if($){T.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[pe]),T.__webglDepthbuffer[pe]===void 0)T.__webglDepthbuffer[pe]=n.createRenderbuffer(),He(T.__webglDepthbuffer[pe],P,!1);else{const le=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer[pe];n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,Te)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),He(T.__webglDepthbuffer,P,!1);else{const le=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,Te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(P,T,$){const pe=i.get(P);T!==void 0&&ue(pe.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&$e(P)}function Ge(P){const T=P.texture,$=i.get(P),pe=i.get(T);P.addEventListener("dispose",L),R(P);const le=P.textures,Te=P.isWebGLCubeRenderTarget===!0,we=le.length>1;if(we||(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=T.version,a.memory.textures++),Te){$.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0){$.__webglFramebuffer[ie]=[];for(let j=0;j<T.mipmaps.length;j++)$.__webglFramebuffer[ie][j]=n.createFramebuffer()}else $.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(T.mipmaps.length>0){$.__webglFramebuffer=[];for(let ie=0;ie<T.mipmaps.length;ie++)$.__webglFramebuffer[ie]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(we)for(let ie=0,j=le.length;ie<j;ie++){const xe=i.get(le[ie]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&Se(P)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ie=0;ie<le.length;ie++){const j=le[ie];$.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[ie]);const xe=r.convert(j.format,j.colorSpace),Ie=r.convert(j.type),F=y(j.internalFormat,xe,Ie,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),ne=dt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,F,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,$.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),He($.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Te){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),be(n.TEXTURE_CUBE_MAP,T);for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)ue($.__webglFramebuffer[ie][j],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,j);else ue($.__webglFramebuffer[ie],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);S(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(we){for(let ie=0,j=le.length;ie<j;ie++){const xe=le[ie],Ie=i.get(xe);let F=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,Ie.__webglTexture),be(F,xe),ue($.__webglFramebuffer,P,xe,n.COLOR_ATTACHMENT0+ie,F,0),S(xe)&&M(F)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ie=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,pe.__webglTexture),be(ie,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)ue($.__webglFramebuffer[j],P,T,n.COLOR_ATTACHMENT0,ie,j);else ue($.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,ie,0);S(T)?M(ie):T.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&$e(P)}function B(P){const T=P.textures;for(let $=0,pe=T.length;$<pe;$++){const le=T[$];if(S(le)&&le.mipmapsAutoUpdate===!0){const Te=A(P),we=i.get(le).__webglTexture;t.bindTexture(Te,we),M(Te),t.unbindTexture()}}}const ke=[];function it(P){if(P.samples>0){if(Se(P)===!1){const T=P.textures,$=P.width,pe=P.height;let le=n.COLOR_BUFFER_BIT;const Te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(P),ie=T.length>1;if(ie)for(let xe=0;xe<T.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let xe=0;xe<T.length;xe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[xe]);const Ie=i.get(T[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ie,0)}n.blitFramebuffer(0,0,$,pe,0,0,$,pe,le,n.NEAREST),l===!0&&(ke.length=0,ke.push(n.COLOR_ATTACHMENT0+xe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ke.push(Te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let xe=0;xe<T.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,we.__webglColorRenderbuffer[xe]);const Ie=i.get(T[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,Ie,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function dt(P){return Math.min(s.maxSamples,P.samples)}function Se(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Tt(P){const T=a.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function qe(P,T){const $=P.colorSpace,pe=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==kr&&$!==li&&(pt.getTransfer($)===Mt?(pe!==1023||le!==1009)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",$)),T}function Qe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ae,this.resetTextureUnits=Z,this.getTextureUnits=J,this.setTextureUnits=k,this.setTexture2D=K,this.setTexture2DArray=se,this.setTexture3D=ve,this.setTextureCube=oe,this.rebindTextures=Oe,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Se,this.dispose=H}function ag(n,e){function t(i,s=li){let r;const a=pt.getTransfer(s);if(i===1009)return n.UNSIGNED_BYTE;if(i===1017)return n.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return n.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return n.BYTE;if(i===1011)return n.SHORT;if(i===1012)return n.UNSIGNED_SHORT;if(i===1013)return n.INT;if(i===1014)return n.UNSIGNED_INT;if(i===1015)return n.FLOAT;if(i===1016)return n.HALF_FLOAT;if(i===1021)return n.ALPHA;if(i===1022)return n.RGB;if(i===1023)return n.RGBA;if(i===1026)return n.DEPTH_COMPONENT;if(i===1027)return n.DEPTH_STENCIL;if(i===1028)return n.RED;if(i===1029)return n.RED_INTEGER;if(i===1030)return n.RG;if(i===1031)return n.RG_INTEGER;if(i===1033)return n.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===36196||i===37492)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===37496)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return r.COMPRESSED_R11_EAC;if(i===37489)return r.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return r.COMPRESSED_RG11_EAC;if(i===37491)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===37808)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===36492)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===36283)return r.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const og=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lg=`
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

}`;class cg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Vc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new nn({vertexShader:og,fragmentShader:lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ug extends Ti{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",d=new cg,m={},v=t.getContextAttributes();let S=null,M=null;const A=[],y=[],_=new ce;let b=null,R=null;const E=new mn;E.viewport=new At;const C=new mn;C.viewport=new At;const L=[E,C],D=new mf;let O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=A[z];return K===void 0&&(K=new ba,A[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=A[z];return K===void 0&&(K=new ba,A[z]=K),K.getGripSpace()},this.getHand=function(z){let K=A[z];return K===void 0&&(K=new ba,A[z]=K),K.getHandSpace()};function N(z){const K=y.indexOf(z.inputSource);if(K===-1)return;const se=A[K];se!==void 0&&(se.update(z.inputSource,z.frame,c||a),se.dispatchEvent({type:z.type,data:z.inputSource}))}function I(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",X);for(let z=0;z<A.length;z++){const K=y[z];K!==null&&(y[z]=null,A[z].disconnect(K))}O=null,H=null,d.reset();for(const z in m)delete m[z];if(e.setRenderTarget(S),p=null,f=null,h=null,s=null,M=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),R!==null){const z=R.camera;z.fov=R.fov,z.zoom=R.zoom,z.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",I),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ve=null,oe=null;v.depth&&(oe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=v.stencil?1027:1026,ve=v.stencil?1020:1014);const Ce={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Qt(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new ts(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Qt(p.framebufferWidth,p.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ae.setContext(s),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function X(z){for(let K=0;K<z.removed.length;K++){const se=z.removed[K],ve=y.indexOf(se);ve>=0&&(y[ve]=null,A[ve].disconnect(se))}for(let K=0;K<z.added.length;K++){const se=z.added[K];let ve=y.indexOf(se);if(ve===-1){for(let Ce=0;Ce<A.length;Ce++)if(Ce>=y.length){y.push(se),ve=Ce;break}else if(y[Ce]===null){y[Ce]=se,ve=Ce;break}if(ve===-1)break}const oe=A[ve];oe&&oe.connect(se)}}function V(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let K=z.near,se=z.far;d.texture!==null&&(d.depthNear>0&&(K=d.depthNear),d.depthFar>0&&(se=d.depthFar)),D.near=C.near=E.near=K,D.far=C.far=E.far=se,(O!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,H=D.far),D.layers.mask=z.layers.mask|6,E.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;const ve=z.parent,oe=D.cameras;V(D,ve);for(let Ce=0;Ce<oe.length;Ce++)V(oe[Ce],ve);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&z.isPerspectiveCamera&&(R={camera:z,fov:z.fov,zoom:z.zoom}),Z(z,D,ve)};function Z(z,K,se){se===null?z.matrix.copy(K.matrixWorld):(z.matrix.copy(se.matrixWorld),z.matrix.invert(),z.matrix.multiply(K.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Os*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(D)},this.getCameraTexture=function(z){return m[z]};let J=null;function k(z,K){if(u=K.getViewerPose(c||a),g=K,u!==null){const se=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ve=!1;se.length!==D.cameras.length&&(D.cameras.length=0,ve=!0);for(let re=0;re<se.length;re++){const be=se[re];let We=null;if(p!==null)We=p.getViewport(be);else{const ge=h.getViewSubImage(f,be);We=ge.viewport,re===0&&(e.setRenderTargetTextures(M,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(M))}let te=L[re];te===void 0&&(te=new mn,te.layers.enable(re),te.viewport=new At,L[re]=te),te.matrix.fromArray(be.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(be.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(We.x,We.y,We.width,We.height),re===0&&(D.matrix.copy(te.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ve===!0&&D.cameras.push(te)}const oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const re=h.getDepthInformation(se[0]);re&&re.isValid&&re.texture&&d.init(re,s.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let re=0;re<se.length;re++){const be=se[re].camera;if(be){let We=m[be];We||(We=new Vc,m[be]=We);const te=h.getCameraImage(be);We.sourceTexture=te}}}}for(let se=0;se<A.length;se++){const ve=y[se],oe=A[se];ve!==null&&oe!==void 0&&oe.update(ve,K,c||a)}J&&J(z,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const ae=new su;ae.setAnimationLoop(k),this.setAnimationLoop=function(z){J=z},this.dispose=function(){}}}const hg=new nt,mu=new rt;mu.set(-1,0,0,0,1,0,0,0,1);function fg(n,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,jc(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,v,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),h(d,m)):m.isMeshPhongMaterial?(r(d,m),u(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,M)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),x(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?l(d,m,v,S):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===1&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===1&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);const v=e.get(m),S=v.envMap,M=v.envMapRotation;S&&(d.envMap.value=S,d.envMapRotation.value.setFromMatrix4(hg.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(mu),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,v,S){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=S*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function h(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,v){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){const v=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function dg(n,e,t,i){let s={},r={};function a(v,S){const M=S.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,S){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",d));const A=S.program;i.updateUBOMapping(v,A);const y=e.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){const S=n.createBuffer(),M=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(v){const S=s[v.id],M=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let y=0,_=M.length;y<_;y++){const b=M[y];if(Array.isArray(b))for(let R=0,E=b.length;R<E;R++)u(b[R],y,R,A);else u(b,y,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,S,M,A){if(f(v,S,M,A)===!0){const y=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let R=0;R<_.length;R++){const E=_[R],C=x(E,!0);h(E,v.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function h(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function f(v,S,M,A){const y=v.value,_=S+"_"+M;if(Array.isArray(y)){A[_]===void 0&&(A[_]=[]);const b=A[_];let R=!1;for(let E=0;E<y.length;E++)p(y[E],b,E)===!0&&(R=!0);return R}return p(y,A,_)}function p(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{const A=S[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){const S=v.uniforms;let M=0;const A=16;for(let _=0,b=S.length;_<b;_++){const R=Array.isArray(S[_])?S[_]:[S[_]];for(let E=0,C=R.length;E<C;E++){const L=R[E],D=Array.isArray(L.value)?L.value:[L.value],O=Array.isArray(S[_])||Array.isArray(L.value);let H=M;for(let I=0,X=D.length;I<X;I++){const V=D[I],Z=x(V,O),J=M%A,k=J%Z.boundary,ae=J+k;M+=k,ae!==0&&A-ae<Z.storage&&(M+=A-ae),I===0&&(H=M),M+=Z.storage}const N=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new N((M-H)/Float32Array.BYTES_PER_ELEMENT),L.__offset=H}}const y=M%A;return y>0&&(M+=A-y),v.__size=M,v.__cache={},this}function x(v,S){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):je("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(v){const S=v.target;S.removeEventListener("dispose",d),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(const v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}const pg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ln=null;function mg(){return Ln===null&&(Ln=new zc(pg,16,16,1030,1016),Ln.name="DFG_LUT",Ln.minFilter=1006,Ln.magFilter=1006,Ln.wrapS=1001,Ln.wrapT=1001,Ln.generateMipmaps=!1,Ln.needsUpdate=!0),Ln}class gg{constructor(e={}){const{canvas:t=Uu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=1009}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const x=p,d=new Set([1033,1031,1029]),m=new Set([1009,1014,1012,1020,1017,1018]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,y=null;const _=[],b=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let C=!1,L=null,D=null,O=null,H=null;this._outputColorSpace=Vt;let N=0,I=0,X=null,V=-1,Z=null;const J=new At,k=new At;let ae=null;const z=new Xe(0);let K=0,se=t.width,ve=t.height,oe=1,Ce=null,Fe=null;const re=new At(0,0,se,ve),be=new At(0,0,se,ve);let We=!1;const te=new Bs,ge=new vo;let he=!1,_e=!1;const ue=new nt,He=new U,Ne=new At,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Oe=!1;function Ge(){return X===null?oe:1}let B=i;function ke(w,G){return t.getContext(w,G)}let it,dt,Se,Tt,qe,Qe,P,T,$,pe,le,Te,we,ie,j,xe,Ie,F,ne,fe,Me,Ae,Pe;try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ho}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Re,!1),B===null){const G="webgl2";if(B=ke(G,w),B===null)throw ke(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(w){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),mt("WebGLRenderer: "+w.message),w}function Ke(){it=new v0(B),it.init(),Me=new ag(B,it),dt=new l0(B,it,e,Me),Se=new sg(B,it),dt.reversedDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),D=B.createFramebuffer(),O=B.createFramebuffer(),H=B.createFramebuffer(),Tt=new y0(B),qe=new Wm,Qe=new rg(B,it,Se,qe,dt,Me,Tt),P=new x0(E),T=new Mf(B),Ae=new a0(B,T),$=new M0(B,T,Tt,Ae),pe=new E0(B,$,T,Ae,Tt),F=new b0(B,dt,Qe),j=new c0(qe),le=new Vm(E,P,it,dt,Ae,j),Te=new fg(E,qe),we=new qm,ie=new Qm(it),Ie=new r0(E,P,Se,pe,g,l),xe=new ig(E,pe,dt),Pe=new dg(B,Tt,dt,Se),ne=new o0(B,it,Tt),fe=new S0(B,it,Tt),Tt.programs=le.programs,E.capabilities=dt,E.extensions=it,E.properties=qe,E.renderLists=we,E.shadowMap=xe,E.state=Se,E.info=Tt}x!==1009&&(R=new w0(x,t.width,t.height,o,s,r));const de=new ug(E,B);this.xr=de,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const w=it.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=it.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(w){w===void 0||w===oe||(oe=w,this.setSize(se,ve,!1))},this.getSize=function(w){return w.set(se,ve)},this.setSize=function(w,G,ee=!0){if(de.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}se=w,ve=G,t.width=Math.floor(w*oe),t.height=Math.floor(G*oe),ee===!0&&(t.style.width=w+"px",t.style.height=G+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(se*oe,ve*oe).floor()},this.setDrawingBufferSize=function(w,G,ee){se=w,ve=G,oe=ee,t.width=Math.floor(w*ee),t.height=Math.floor(G*ee),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,G)},this.setEffects=function(w){if(x===1009){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let G=0;G<w.length;G++)if(w[G].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(J)},this.getViewport=function(w){return w.copy(re)},this.setViewport=function(w,G,ee,Y){w.isVector4?re.set(w.x,w.y,w.z,w.w):re.set(w,G,ee,Y),Se.viewport(J.copy(re).multiplyScalar(Ge()).round())},this.getScissor=function(w){return w.copy(be)},this.setScissor=function(w,G,ee,Y){w.isVector4?be.set(w.x,w.y,w.z,w.w):be.set(w,G,ee,Y),Se.scissor(k.copy(be).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(w){Se.setScissorTest(We=w)},this.setOpaqueSort=function(w){Ce=w},this.setTransparentSort=function(w){Fe=w},this.getClearColor=function(w){return w.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,ee=!0){let Y=0;if(w){let q=!1;if(X!==null){const Ee=X.texture.format;q=d.has(Ee)}if(q){const Ee=X.texture.type,Ue=m.has(Ee),ye=Ie.getClearColor(),De=Ie.getClearAlpha(),Ve=ye.r,Je=ye.g,ct=ye.b;Ue?(v[0]=Ve,v[1]=Je,v[2]=ct,v[3]=De,B.clearBufferuiv(B.COLOR,0,v)):(S[0]=Ve,S[1]=Je,S[2]=ct,S[3]=De,B.clearBufferiv(B.COLOR,0,S))}else Y|=B.COLOR_BUFFER_BIT}G&&(Y|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),R!==null&&R.dispose(),Ie.dispose(),we.dispose(),ie.dispose(),Qe.dispose(),qe.dispose(),P.dispose(),pe.dispose(),$.dispose(),Ae.dispose(),Pe.dispose(),le.dispose(),de.dispose(),de.removeEventListener("sessionstart",Ws),de.removeEventListener("sessionend",us),Rn.stop()};function tt(w){w.preventDefault(),Wr("WebGLRenderer: Context Lost."),C=!0}function ze(){Wr("WebGLRenderer: Context Restored."),C=!1;const w=Tt.autoReset,G=xe.enabled,ee=xe.autoUpdate,Y=xe.needsUpdate,q=xe.type;Ke(),Tt.autoReset=w,xe.enabled=G,xe.autoUpdate=ee,xe.needsUpdate=Y,xe.type=q}function Re(w){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function at(w){const G=w.target;G.removeEventListener("dispose",at),Rt(G)}function Rt(w){qt(w),qe.remove(w)}function qt(w){const G=qe.get(w).programs;G!==void 0&&(G.forEach(function(ee){le.releaseProgram(ee)}),(w.isShaderMaterial||w.isNodeMaterial)&&le.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,ee,Y,q,Ee){G===null&&(G=$e);const Ue=q.isMesh&&q.matrixWorld.determinantAffine()<0,ye=oa(w,G,ee,Y,q);Se.setMaterial(Y,Ue);let De=ee.index,Ve=1;if(Y.wireframe===!0){if(De=$.getWireframeAttribute(ee),De===void 0)return;Ve=2}const Je=ee.drawRange,ct=ee.attributes.position;let Be=Je.start*Ve,ot=(Je.start+Je.count)*Ve;Ee!==null&&(Be=Math.max(Be,Ee.start*Ve),ot=Math.min(ot,(Ee.start+Ee.count)*Ve)),De!==null?(Be=Math.max(Be,0),ot=Math.min(ot,De.count)):ct!=null&&(Be=Math.max(Be,0),ot=Math.min(ot,ct.count));const wt=ot-Be;if(wt<0||wt===1/0)return;Ae.setup(q,Y,ye,ee,De);let vt,W=ne;if(De!==null&&(vt=T.get(De),W=fe,W.setIndex(vt)),q.isMesh)Y.wireframe===!0?(Se.setLineWidth(Y.wireframeLinewidth*Ge()),W.setMode(B.LINES)):W.setMode(B.TRIANGLES);else if(q.isLine){let me=Y.linewidth;me===void 0&&(me=1),Se.setLineWidth(me*Ge()),q.isLineSegments?W.setMode(B.LINES):q.isLineLoop?W.setMode(B.LINE_LOOP):W.setMode(B.LINE_STRIP)}else q.isPoints?W.setMode(B.POINTS):q.isSprite&&W.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(it.get("WEBGL_multi_draw"))W.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const me=q._multiDrawStarts,Q=q._multiDrawCounts,Ye=q._multiDrawCount,Ze=De?T.get(De).bytesPerElement:1,gt=qe.get(Y).currentProgram.getUniforms();for(let _t=0;_t<Ye;_t++)gt.setValue(B,"_gl_DrawID",_t),W.render(me[_t]/Ze,Q[_t])}else if(q.isInstancedMesh)W.renderInstances(Be,wt,q.count);else if(ee.isInstancedBufferGeometry){const me=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Q=Math.min(ee.instanceCount,me);W.renderInstances(Be,wt,Q)}else W.render(Be,wt)};function Ai(w,G,ee,Y){L!==null&&w.isNodeMaterial&&L.setObject(Y,w),he===!0&&j.setState(w,ee,!1),w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=1,w.needsUpdate=!0,ti(w,G,Y),w.side=0,w.needsUpdate=!0,ti(w,G,Y),w.side=2):ti(w,G,Y)}this.compile=function(w,G,ee=null){ee===null&&(ee=w),L!==null&&L.renderStart(w,G,ee),y=ie.get(ee),y.init(G),b.push(y),ee.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),w!==ee&&w.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),y.setupLights(),L!==null&&L.updateLights(y.state.lightsArray),_e=this.localClippingEnabled,he=j.init(this.clippingPlanes,_e),he===!0&&j.setGlobalState(this.clippingPlanes,G),L!==null&&xe.render(y.state.shadowsArray,ee,G);const Y=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Ee=q.material;if(Ee)if(Array.isArray(Ee))for(let Ue=0;Ue<Ee.length;Ue++){const ye=Ee[Ue];Ai(ye,ee,G,q),Y.add(ye)}else Ai(Ee,ee,G,q),Y.add(Ee)}),y=b.pop(),L!==null&&L.renderEnd(),Y},this.compileAsync=function(w,G,ee=null){const Y=this.compile(w,G,ee);return new Promise(q=>{function Ee(){if(Y.forEach(function(Ue){const De=qe.get(Ue).currentProgram;(De===void 0||De.isReady())&&Y.delete(Ue)}),Y.size===0){q(w);return}setTimeout(Ee,10)}it.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Ri=null;function zn(w){Ri&&Ri(w)}function Ws(){Rn.stop()}function us(){Rn.start()}const Rn=new su;Rn.setAnimationLoop(zn),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(w){Ri=w,de.setAnimationLoop(w),w===null?Rn.stop():Rn.start()},de.addEventListener("sessionstart",Ws),de.addEventListener("sessionend",us),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(w,G);const ee=de.enabled===!0&&de.isPresenting===!0,Y=R!==null&&(X===null||ee)&&R.begin(E,X);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(G),G=de.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,G,X),y=ie.get(w,b.length),y.init(G),y.state.textureUnits=Qe.getTextureUnits(),b.push(y),ue.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?ge.setFromArrayCamera(G):te.setFromProjectionMatrix(ue,2e3,G.reversedDepth),_e=this.localClippingEnabled,he=j.init(this.clippingPlanes,_e),A=we.get(w,_.length),A.init(),_.push(A),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){const Ue=E.xr.getDepthSensingMesh();Ue!==null&&ei(Ue,G,-1/0,E.sortObjects)}ei(w,G,0,E.sortObjects),A.finish(),L!==null&&L.updateLights(y.state.lightsArray),E.sortObjects===!0&&A.sort(Ce,Fe),Oe=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Oe&&Ie.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),he===!0&&j.beginShadows();const q=y.state.shadowsArray;if(xe.render(q,w,G),he===!0&&j.endShadows(),(Y&&R.hasRenderPass())===!1){const Ue=A.opaque,ye=A.transmissive;if(y.setupLights(),G.isArrayCamera){const De=G.cameras;if(ye.length>0)for(let Ve=0,Je=De.length;Ve<Je;Ve++){const ct=De[Ve];hs(Ue,ye,w,ct)}Oe&&Ie.render(w);for(let Ve=0,Je=De.length;Ve<Je;Ve++){const ct=De[Ve];Ci(A,w,ct,ct.viewport)}}else ye.length>0&&hs(Ue,ye,w,G),Oe&&Ie.render(w),Ci(A,w,G)}X!==null&&I===0&&(Qe.updateMultisampleRenderTarget(X),Qe.updateRenderTargetMipmap(X)),Y&&R.end(E),w.isScene===!0&&w.onAfterRender(E,w,G),Ae.resetDefaultState(),V=-1,Z=null,b.pop(),b.length>0?(y=b[b.length-1],Qe.setTextureUnits(y.state.textureUnits),he===!0&&j.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,L!==null&&L.renderEnd()};function ei(w,G,ee,Y){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)ee=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){const Ue=G.isArrayCamera?ge:te;if(!w.frustumCulled||w.intersectsFrustum(Ue)){Y&&Ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ue);const ye=pe.update(w),De=w.material;De.visible&&A.push(w,ye,De,ee,Ne.z,null,G)}}else if(w.isMesh||w.isLine||w.isPoints){const Ue=G.isArrayCamera?ge:te;if(!w.frustumCulled||w.intersectsFrustum(Ue)){const ye=pe.update(w),De=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ne.copy(w.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Ne.copy(ye.boundingSphere.center)),Ne.applyMatrix4(w.matrixWorld).applyMatrix4(ue)),Array.isArray(De)){const Ve=ye.groups;for(let Je=0,ct=Ve.length;Je<ct;Je++){const Be=Ve[Je],ot=De[Be.materialIndex];ot&&ot.visible&&A.push(w,ye,ot,ee,Ne.z,Be,G)}}else De.visible&&A.push(w,ye,De,ee,Ne.z,null,G)}}}const Ee=w.children;for(let Ue=0,ye=Ee.length;Ue<ye;Ue++)ei(Ee[Ue],G,ee,Y)}function Ci(w,G,ee,Y){const{opaque:q,transmissive:Ee,transparent:Ue}=w;y.setupLightsView(ee),he===!0&&j.setGlobalState(E.clippingPlanes,ee),Y&&Se.viewport(J.copy(Y)),q.length>0&&Pi(q,G,ee),Ee.length>0&&Pi(Ee,G,ee),Ue.length>0&&Pi(Ue,G,ee),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function hs(w,G,ee,Y){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Y.id]===void 0){const Be=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Y.id]=new Qt(1,1,{generateMipmaps:!0,type:Be?1016:1009,minFilter:1008,samples:Math.max(4,dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const Ee=y.state.transmissionRenderTarget[Y.id],Ue=Y.viewport||J;Ee.setSize(Ue.z*E.transmissionResolutionScale,Ue.w*E.transmissionResolutionScale);const ye=E.getRenderTarget(),De=E.getActiveCubeFace(),Ve=E.getActiveMipmapLevel();E.setRenderTarget(Ee),E.getClearColor(z),K=E.getClearAlpha(),K<1&&E.setClearColor(16777215,.5),E.clear(),Oe&&Ie.render(ee);const Je=E.toneMapping;E.toneMapping=0;const ct=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),y.setupLightsView(Y),he===!0&&j.setGlobalState(E.clippingPlanes,Y),Pi(w,ee,Y),Qe.updateMultisampleRenderTarget(Ee),Qe.updateRenderTargetMipmap(Ee),it.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ot=0,wt=G.length;ot<wt;ot++){const vt=G[ot],{object:W,geometry:me,material:Q,group:Ye}=vt;if(Q.side===2&&W.layers.test(Y.layers)){const Ze=Q.side;Q.side=1,Q.needsUpdate=!0,Xs(W,ee,Y,me,Q,Ye),Q.side=Ze,Q.needsUpdate=!0,Be=!0}}Be===!0&&(Qe.updateMultisampleRenderTarget(Ee),Qe.updateRenderTargetMipmap(Ee))}E.setRenderTarget(ye,De,Ve),E.setClearColor(z,K),ct!==void 0&&(Y.viewport=ct),E.toneMapping=Je}function Pi(w,G,ee){const Y=G.isScene===!0?G.overrideMaterial:null;for(let q=0,Ee=w.length;q<Ee;q++){const Ue=w[q],{object:ye,geometry:De,group:Ve}=Ue;let Je=Ue.material;Je.allowOverride===!0&&Y!==null&&(Je=Y),ye.layers.test(ee.layers)&&Xs(ye,G,ee,De,Je,Ve)}}function Xs(w,G,ee,Y,q,Ee){L!==null&&q.isNodeMaterial&&L.setObject(w,q),w.onBeforeRender(E,G,ee,Y,q,Ee),w.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(E,G,ee,Y,w,Ee),q.transparent===!0&&q.side===2&&q.forceSinglePass===!1?(q.side=1,q.needsUpdate=!0,E.renderBufferDirect(ee,G,Y,q,w,Ee),q.side=0,q.needsUpdate=!0,E.renderBufferDirect(ee,G,Y,q,w,Ee),q.side=2):E.renderBufferDirect(ee,G,Y,q,w,Ee),w.onAfterRender(E,G,ee,Y,q,Ee)}function fi(w){let G=0;for(const ee of w)ee.texture!==null&&G++;return G}function ti(w,G,ee){G.isScene!==!0&&(G=$e);const Y=qe.get(w),q=y.state.lights,Ee=y.state.shadowsArray,Ue=q.state.version,ye=le.getParameters(w,q.state,Ee,G,ee,y.state.lightProbeGridArray),De=le.getProgramCacheKey(ye);let Ve=Y.programs;Y.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;const Je=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Y.envMap=P.get(w.envMap||Y.environment,Je),Y.envMapRotation=Y.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,Ve===void 0&&(w.addEventListener("dispose",at),Ve=new Map,Y.programs=Ve,Y.programVariants=new Map);let ct=Ve.get(De);if(ct!==void 0){if(Y.currentProgram===ct&&Y.lightsStateVersion===Ue)return ds(w,ye),ct}else ye.uniforms=le.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,ee,ye),w.onBeforeCompile(ye,E),ct=le.acquireProgram(ye,De),Ve.set(De,ct),Y.uniforms=ye.uniforms;const Be=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Be.clippingPlanes=j.uniform),ds(w,ye),Y.needsLights=ca(w),Y.lightsStateVersion=Ue,Y.needsLights&&(Be.ambientLightColor.value=q.state.ambient,Be.sunLights.value=q.state.sun,Be.sunLightShadows.value=q.state.sunShadow,Be.directionalLights.value=q.state.directional,Be.directionalLightShadows.value=q.state.directionalShadow,Be.spotLights.value=q.state.spot,Be.spotLightShadows.value=q.state.spotShadow,Be.rectAreaLights.value=q.state.rectArea,Be.ltc_1.value=q.state.rectAreaLTC1,Be.ltc_2.value=q.state.rectAreaLTC2,Be.pointLights.value=q.state.point,Be.pointLightShadows.value=q.state.pointShadow,Be.hemisphereLights.value=q.state.hemi,Be.sunShadowMatrix.value=q.state.sunShadowMatrix,Be.sunShadowCascade.value=q.state.sunShadowCascade,Be.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Be.spotLightMatrix.value=q.state.spotLightMatrix,Be.spotLightMap.value=q.state.spotLightMap,Be.pointShadowMatrix.value=q.state.pointShadowMatrix),Y.numLightProbeGrids=fi(y.state.lightProbeGridArray),Y.currentProgram=ct,Y.uniformsList=null,ct}function aa(w,G,ee,Y,q){const Ee=qe.get(w),Ue=Ee.currentProgram.id+","+Y+","+q;let ye=Ee.programVariants.get(Ue);return ye===void 0?(ye=ti(w,G,ee),Ee.programVariants.set(Ue,ye)):(Ee.currentProgram=ye,Ee.uniformsList=null,Ee.outputColorSpace=Y,Ee.toneMapping=q),ye}function fs(w){if(w.uniformsList===null){const G=w.currentProgram.getUniforms();w.uniformsList=Ur.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function ds(w,G){const ee=qe.get(w);ee.outputColorSpace=G.outputColorSpace,ee.batching=G.batching,ee.batchingColor=G.batchingColor,ee.instancing=G.instancing,ee.instancingColor=G.instancingColor,ee.instancingMorph=G.instancingMorph,ee.skinning=G.skinning,ee.morphTargets=G.morphTargets,ee.morphNormals=G.morphNormals,ee.morphColors=G.morphColors,ee.morphTargetsCount=G.morphTargetsCount,ee.numClippingPlanes=G.numClippingPlanes,ee.numIntersection=G.numClipIntersection,ee.vertexAlphas=G.vertexAlphas,ee.vertexTangents=G.vertexTangents,ee.toneMapping=G.toneMapping}function oa(w,G,ee,Y,q){G.isScene!==!0&&(G=$e),Qe.resetTextureUnits();const Ee=G.fog,Ue=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,ye=X===null?E.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:pt.workingColorSpace,De=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ve=P.get(Y.envMap||Ue,De),Je=Y.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ct=!!ee.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Be=!!ee.morphAttributes.position,ot=!!ee.morphAttributes.normal,wt=!!ee.morphAttributes.color;let vt=0;Y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(vt=E.toneMapping);const W=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,me=W!==void 0?W.length:0,Q=qe.get(Y),Ye=y.state.lights;if(he===!0&&(_e===!0||w!==Z)){const St=w===Z&&Y.id===V;j.setState(Y,w,St)}let Ze=!1,gt=!1;Y.version===Q.__version?Q.needsLights&&Q.lightsStateVersion!==Ye.state.version||q.isBatchedMesh&&Q.batching===!1||!q.isBatchedMesh&&Q.batching===!0||q.isBatchedMesh&&Q.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Q.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Q.instancing===!1||!q.isInstancedMesh&&Q.instancing===!0||q.isSkinnedMesh&&Q.skinning===!1||!q.isSkinnedMesh&&Q.skinning===!0||q.isInstancedMesh&&Q.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Q.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Q.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Q.instancingMorph===!1&&q.morphTexture!==null||Q.envMap!==Ve||Y.fog===!0&&Q.fog!==Ee||Q.numClippingPlanes!==void 0&&(Q.numClippingPlanes!==j.numPlanes||Q.numIntersection!==j.numIntersection)||Q.vertexAlphas!==Je||Q.vertexTangents!==ct||Q.morphTargets!==Be||Q.morphNormals!==ot||Q.morphColors!==wt||Q.morphTargetsCount!==me||Q.numLightProbeGrids!==fi(y.state.lightProbeGridArray)?Ze=!0:(Q.outputColorSpace!==ye||Q.toneMapping!==vt)&&(gt=!0):(Ze=!0,Q.__version=Y.version);let _t=Q.currentProgram;(Ze===!0||gt===!0)&&(_t=gt===!0?aa(Y,G,q,ye,vt):ti(Y,G,q),L&&Y.isNodeMaterial&&L.onUpdateProgram(Y,_t,Q));let Gn=!1,cn=!1,_n=!1;const lt=_t.getUniforms(),Nt=Q.uniforms;if(Se.useProgram(_t.program)&&(Gn=!0,cn=!0,_n=!0),Y.id!==V&&(V=Y.id,cn=!0),Gn||Z!==w){Se.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),lt.setValue(B,"projectionMatrix",w.projectionMatrix),lt.setValue(B,"viewMatrix",w.matrixWorldInverse);const Ft=lt.map.cameraPosition;Ft!==void 0&&Ft.setValue(B,He.setFromMatrixPosition(w.matrixWorld)),dt.logarithmicDepthBuffer&&lt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&lt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,cn=!0,_n=!0)}if(Q.needsLights&&(Ye.state.sunShadowMap.length>0&&lt.setValue(B,"sunShadowMap",Ye.state.sunShadowMap,Qe),Ye.state.directionalShadowMap.length>0&&lt.setValue(B,"directionalShadowMap",Ye.state.directionalShadowMap,Qe),Ye.state.spotShadowMap.length>0&&lt.setValue(B,"spotShadowMap",Ye.state.spotShadowMap,Qe),Ye.state.pointShadowMap.length>0&&lt.setValue(B,"pointShadowMap",Ye.state.pointShadowMap,Qe)),q.isSkinnedMesh){lt.setOptional(B,q,"bindMatrix"),lt.setOptional(B,q,"bindMatrixInverse");const St=q.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),lt.setValue(B,"boneTexture",St.boneTexture,Qe))}q.isBatchedMesh&&(lt.setOptional(B,q,"batchingTexture"),lt.setValue(B,"batchingTexture",q._matricesTexture,Qe),lt.setOptional(B,q,"batchingIdTexture"),lt.setValue(B,"batchingIdTexture",q._indirectTexture,Qe),lt.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&lt.setValue(B,"batchingColorTexture",q._colorsTexture,Qe));const en=ee.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&F.update(q,ee,_t),(cn||Q.receiveShadow!==q.receiveShadow)&&(Q.receiveShadow=q.receiveShadow,lt.setValue(B,"receiveShadow",q.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(Nt.envMapIntensity.value=G.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=mg()),cn){if(lt.setValue(B,"toneMappingExposure",E.toneMappingExposure),Q.needsLights&&la(Nt,_n),Ee&&Y.fog===!0&&Te.refreshFogUniforms(Nt,Ee),Te.refreshMaterialUniforms(Nt,Y,oe,ve,y.state.transmissionRenderTarget[w.id]),Q.needsLights&&Q.numLightProbeGrids>0){const St=M;let Ft=0;for(const Ht of y.state.lightProbeGridArray)Ht.texture!==null&&(St.textures[Ft]=Ht.texture,St.min[Ft]=Ht.boundingBox.min,St.max[Ft]=Ht.boundingBox.max,St.resolution[Ft]=Ht.resolution,St.intensity[Ft]=Ht.intensity,Ft++);for(const Ht in St)St[Ht].length=Ft;Nt.probesSH.value=St.textures,Nt.probesMin.value=St.min,Nt.probesMax.value=St.max,Nt.probesResolution.value=St.resolution,Nt.probesIntensity.value=St.intensity}Ur.upload(B,fs(Q),Nt,Qe)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ur.upload(B,fs(Q),Nt,Qe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&lt.setValue(B,"center",q.center),lt.setValue(B,"modelViewMatrix",q.modelViewMatrix),lt.setValue(B,"normalMatrix",q.normalMatrix),lt.setValue(B,"modelMatrix",q.matrixWorld),Y.uniformsGroups!==void 0){const St=Y.uniformsGroups;for(let Ft=0,Ht=St.length;Ft<Ht;Ft++){const qs=St[Ft];Pe.update(qs,_t),Pe.bind(qs,_t)}}return _t}function la(w,G){w.ambientLightColor.needsUpdate=G,w.sunLights.needsUpdate=G,w.sunLightShadows.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function ca(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(w,G,ee){const Y=qe.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),qe.get(w.texture).__webglTexture=G,qe.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ee,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){const ee=qe.get(w);ee.__webglFramebuffer=G,ee.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,ee=0){X=w,N=G,I=ee;let Y=null,q=!1,Ee=!1;if(w){const ye=qe.get(w);if(ye.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(B.FRAMEBUFFER,ye.__webglFramebuffer),J.copy(w.viewport),k.copy(w.scissor),ae=w.scissorTest,Se.viewport(J),Se.scissor(k),Se.setScissorTest(ae),V=-1;return}else if(ye.__webglFramebuffer===void 0)Qe.setupRenderTarget(w);else if(ye.__hasExternalTextures)Qe.rebindTextures(w,qe.get(w.texture).__webglTexture,qe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Je=w.depthTexture;if(ye.__boundDepthTexture!==Je){if(Je!==null&&qe.has(Je)&&(w.width!==Je.image.width||w.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(w)}}const De=w.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ee=!0);const Ve=qe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ve[G])?Y=Ve[G][ee]:Y=Ve[G],q=!0):w.samples>0&&Qe.useMultisampledRTT(w)===!1?Y=qe.get(w).__webglMultisampledFramebuffer:Array.isArray(Ve)?Y=Ve[ee]:Y=Ve,J.copy(w.viewport),k.copy(w.scissor),ae=w.scissorTest}else J.copy(re).multiplyScalar(oe).round(),k.copy(be).multiplyScalar(oe).round(),ae=We;if(ee!==0&&(Y=D),Se.bindFramebuffer(B.FRAMEBUFFER,Y)&&Se.drawBuffers(w,Y),Se.viewport(J),Se.scissor(k),Se.setScissorTest(ae),q){const ye=qe.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,ye.__webglTexture,ee)}else if(Ee){const ye=G;for(let De=0;De<w.textures.length;De++){const Ve=qe.get(w.textures[De]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+De,Ve.__webglTexture,ee,ye)}}else if(w!==null&&ee!==0){const ye=qe.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ye.__webglTexture,ee)}V=-1};function di(w){const G=qe.get(w);return(G.__readFormat!==w.format||G.__readType!==w.type)&&(G.__readFormat=w.format,G.__readType=w.type,G.__formatReadable=dt.textureFormatReadable(w.format),G.__typeReadable=dt.textureTypeReadable(w.type)),G}this.readRenderTargetPixels=function(w,G,ee,Y,q,Ee,Ue,ye=0){if(!(w&&w.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=qe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ue!==void 0&&(De=De[Ue]),Array.isArray(De)&&(De=De[0]),De){const Ve=Se.getBoundFramebuffer(B.READ_FRAMEBUFFER);Se.bindFramebuffer(B.READ_FRAMEBUFFER,De);try{const Je=w.textures[ye],ct=Je.format,Be=Je.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ye);const ot=di(Je);if(ot.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-Y&&ee>=0&&ee<=w.height-q&&B.readPixels(G,ee,Y,q,Me.convert(ct),Me.convert(Be),Ee)}finally{Se.bindFramebuffer(B.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(w,G,ee,Y,q,Ee,Ue,ye=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=qe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ue!==void 0&&(De=De[Ue]),Array.isArray(De)&&(De=De[0]),De)if(G>=0&&G<=w.width-Y&&ee>=0&&ee<=w.height-q){const Ve=Se.getBoundFramebuffer(B.READ_FRAMEBUFFER);Se.bindFramebuffer(B.READ_FRAMEBUFFER,De);const Je=w.textures[ye],ct=Je.format,Be=Je.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ye);const ot=di(Je);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const wt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,wt),B.bufferData(B.PIXEL_PACK_BUFFER,Ee.byteLength,B.STREAM_READ),B.readPixels(G,ee,Y,q,Me.convert(ct),Me.convert(Be),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),Se.bindFramebuffer(B.READ_FRAMEBUFFER,Ve);const vt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ou(B,vt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,wt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ee),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(wt),B.deleteSync(vt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,ee=0){const Y=Math.pow(2,-ee),q=Math.floor(w.image.width*Y),Ee=Math.floor(w.image.height*Y),Ue=G!==null?G.x:0,ye=G!==null?G.y:0;Qe.setTexture2D(w,0),Se.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,ee,0,0,Ue,ye,q,Ee),Se.unbindTexture()},this.copyTextureToTexture=function(w,G,ee=null,Y=null,q=0,Ee=0){let Ue,ye,De,Ve,Je,ct,Be,ot,wt;const vt=w.isCompressedTexture?w.mipmaps[Ee]:w.image;if(ee!==null)Ue=ee.max.x-ee.min.x,ye=ee.max.y-ee.min.y,De=ee.isBox3?ee.max.z-ee.min.z:1,Ve=ee.min.x,Je=ee.min.y,ct=ee.isBox3?ee.min.z:0;else{const lt=Math.pow(2,-q);Ue=Math.floor(w.width*lt),ye=Math.floor(w.height*lt),w.isDataArrayTexture?De=vt.depth:w.isData3DTexture?De=Math.floor(vt.depth*lt):De=1,Ve=0,Je=0,ct=0}Y!==null?(Be=Y.x,ot=Y.y,wt=Y.z):(Be=0,ot=0,wt=0);const W=Me.convert(G.format),me=Me.convert(G.type);let Q;G.isData3DTexture?(Qe.setTexture3D(G,0),Q=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Qe.setTexture2DArray(G,0),Q=B.TEXTURE_2D_ARRAY):(Qe.setTexture2D(G,0),Q=B.TEXTURE_2D),Se.activeTexture(B.TEXTURE0),Se.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),Se.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Se.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);const Ye=Se.getParameter(B.UNPACK_ROW_LENGTH),Ze=Se.getParameter(B.UNPACK_IMAGE_HEIGHT),gt=Se.getParameter(B.UNPACK_SKIP_PIXELS),_t=Se.getParameter(B.UNPACK_SKIP_ROWS),Gn=Se.getParameter(B.UNPACK_SKIP_IMAGES);Se.pixelStorei(B.UNPACK_ROW_LENGTH,vt.width),Se.pixelStorei(B.UNPACK_IMAGE_HEIGHT,vt.height),Se.pixelStorei(B.UNPACK_SKIP_PIXELS,Ve),Se.pixelStorei(B.UNPACK_SKIP_ROWS,Je),Se.pixelStorei(B.UNPACK_SKIP_IMAGES,ct);const cn=w.isDataArrayTexture||w.isData3DTexture,_n=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){const lt=qe.get(w),Nt=qe.get(G),en=qe.get(lt.__renderTarget),St=qe.get(Nt.__renderTarget);Se.bindFramebuffer(B.READ_FRAMEBUFFER,en.__webglFramebuffer),Se.bindFramebuffer(B.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ft=0;Ft<De;Ft++)cn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qe.get(w).__webglTexture,q,ct+Ft),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qe.get(G).__webglTexture,Ee,wt+Ft)),B.blitFramebuffer(Ve,Je,Ve+Ue,Je+ye,Be,ot,Be+Ue,ot+ye,B.DEPTH_BUFFER_BIT,B.NEAREST);Se.bindFramebuffer(B.READ_FRAMEBUFFER,null),Se.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||qe.has(w)){const lt=qe.get(w),Nt=qe.get(G);Se.bindFramebuffer(B.READ_FRAMEBUFFER,O),Se.bindFramebuffer(B.DRAW_FRAMEBUFFER,H);for(let en=0;en<De;en++)cn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,lt.__webglTexture,q,ct+en):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,lt.__webglTexture,q),_n?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.__webglTexture,Ee,wt+en):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Nt.__webglTexture,Ee),q!==0?B.blitFramebuffer(Ve,Je,Ve+Ue,Je+ye,Be,ot,Be+Ue,ot+ye,B.COLOR_BUFFER_BIT,B.NEAREST):_n?B.copyTexSubImage3D(Q,Ee,Be,ot,wt+en,Ve,Je,Ue,ye):B.copyTexSubImage2D(Q,Ee,Be,ot,Ve,Je,Ue,ye);Se.bindFramebuffer(B.READ_FRAMEBUFFER,null),Se.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else _n?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Q,Ee,Be,ot,wt,Ue,ye,De,W,me,vt.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(Q,Ee,Be,ot,wt,vt.width,vt.height,De,W,vt.data):B.texSubImage3D(Q,Ee,Be,ot,wt,Ue,ye,De,W,me,vt):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ee,Be,ot,Ue,ye,W,me,vt.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ee,Be,ot,vt.width,vt.height,W,vt.data):B.texSubImage2D(B.TEXTURE_2D,Ee,Be,ot,Ue,ye,W,me,vt);Se.pixelStorei(B.UNPACK_ROW_LENGTH,Ye),Se.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ze),Se.pixelStorei(B.UNPACK_SKIP_PIXELS,gt),Se.pixelStorei(B.UNPACK_SKIP_ROWS,_t),Se.pixelStorei(B.UNPACK_SKIP_IMAGES,Gn),Ee===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&B.generateMipmap(Q),Se.unbindTexture()},this.initRenderTarget=function(w){qe.get(w).__webglFramebuffer===void 0&&Qe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Qe.setTextureCube(w,0):w.isData3DTexture?Qe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Qe.setTexture2DArray(w,0):Qe.setTexture2D(w,0),Se.unbindTexture()},this.resetState=function(){N=0,I=0,X=null,Se.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}const Or={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class cs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const _g=new Ro(-1,1,1,-1,0,1);class xg extends Ct{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}}const vg=new xg;class Do{constructor(e){this._mesh=new Et(vg,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_g)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Mg extends cs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof nn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Hs.clone(e.uniforms),this.material=new nn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Do(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ac extends cs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Sg extends cs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class yg{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ce);this._width=i.width,this._height=i.height,t=new Qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:1016}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Mg(Or),this.copyPass.material.blending=0,this.timer=new gf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ac!==void 0&&(a instanceof ac?i=!0:a instanceof Sg&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Rr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class bg extends cs{constructor(){super(),this.isOutputPass=!0,this.uniforms=Hs.clone(Rr.uniforms),this.material=new eu({name:Rr.name,uniforms:this.uniforms,vertexShader:Rr.vertexShader,fragmentShader:Rr.fragmentShader}),this._fsQuad=new Do(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Eg extends cs{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Xe}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Tg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class rs extends cs{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new Xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Qt(r,a,{type:1016,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new Qt(r,a,{type:1016,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new Qt(r,a,{type:1016,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=Tg;this.highPassUniforms=Hs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new nn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ce(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Hs.clone(Or.uniforms),this.blendMaterial=new nn({uniforms:this.copyUniforms,vertexShader:Or.vertexShader,fragmentShader:Or.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xe,this._oldClearAlpha=1,this._basic=new En,this._fsQuad=new Do(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ce(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=rs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=rs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new nn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new nn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}rs.BlurDirectionX=new ce(1,0);rs.BlurDirectionY=new ce(0,1);function Lo(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ct;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(const u in r){const h=oc(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const p=[];for(let x=0;x<a[u].length;++x)p.push(a[u][x][f]);const g=oc(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function oc(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const h=u.isInterleavedBufferAttribute?1015:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new sn(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){const x=u.getComponent(f,g);o.setComponent(f+h,g,x)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}const wg=new Float64Array(1);new Int32Array(wg.buffer);function Ag(n,e=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);const i=n.index?n.toNonIndexed():n,s=i.attributes.position,r=s.count;let a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let A=0;A<r;A++)a[3*A+0]=s.getX(A),a[3*A+1]=s.getY(A),a[3*A+2]=s.getZ(A)}const o=Math.cos(e),l=(1+1e-10)/t,c=r/3,u=new Float64Array(c*3);for(let A=0;A<c;A++){const y=9*A,_=a[y+0],b=a[y+1],R=a[y+2],E=a[y+3],C=a[y+4],L=a[y+5],D=a[y+6],O=a[y+7],H=a[y+8],N=D-E,I=O-C,X=H-L,V=_-E,Z=b-C,J=R-L,k=I*J-X*Z,ae=X*V-N*J,z=N*Z-I*V,K=1/(Math.sqrt(k*k+ae*ae+z*z)||1);u[3*A+0]=k*K,u[3*A+1]=ae*K,u[3*A+2]=z*K}const h=new Int32Array(r),f=new Float64Array(r*3);let p=1;for(;p<r*2;)p<<=1;const g=p-1,x=new Int32Array(p);let d=0;for(let A=0;A<r;A++){const y=3*A,_=Math.trunc(a[y+0]*l),b=Math.trunc(a[y+1]*l),R=Math.trunc(a[y+2]*l);let E=(Math.imul(_,73856093)^Math.imul(b,19349663)^Math.imul(R,83492791))&g;for(;;){const C=x[E];if(C===0){const D=3*d;f[D+0]=_,f[D+1]=b,f[D+2]=R,x[E]=d+1,h[A]=d++;break}const L=3*(C-1);if(f[L+0]===_&&f[L+1]===b&&f[L+2]===R){h[A]=C-1;break}E=E+1&g}}const m=new Int32Array(d+1);for(let A=0;A<r;A++)m[h[A]+1]++;for(let A=0;A<d;A++)m[A+1]+=m[A];const v=new Int32Array(r),S=m.slice(0,d);for(let A=0;A<c;A++){const y=3*A;v[S[h[y+0]]++]=A,v[S[h[y+1]]++]=A,v[S[h[y+2]]++]=A}const M=new Float32Array(r*3);for(let A=0;A<c;A++){const y=3*A,_=u[y+0],b=u[y+1],R=u[y+2];for(let E=0;E<3;E++){const C=y+E,L=h[C];let D=0,O=0,H=0;for(let I=m[L],X=m[L+1];I<X;I++){const V=3*v[I],Z=u[V+0],J=u[V+1],k=u[V+2];_*Z+b*J+R*k>o&&(D+=Z,O+=J,H+=k)}const N=1/(Math.sqrt(D*D+O*O+H*H)||1);M[3*C+0]=D*N,M[3*C+1]=O*N,M[3*C+2]=H*N}}return i.setAttribute("normal",new sn(M,3,!1)),i}const Rg=new U(0,1,0),lc=new U(1,1,1),Jr=!window.matchMedia("(pointer: coarse)").matches,qa=(()=>{const n=[],e=(...s)=>{const[r,a,o]=s.map(([u,h,f,p])=>new U(u,h,f).multiplyScalar(.8).setComponent(p,[u,h,f][p])),l=r.clone().add(a).add(o),c=a.clone().sub(r).cross(o.clone().sub(r));n.push(...c.dot(l)>0?s:[s[0],s[2],s[1]])},t=(s,r,a,o)=>{e(s,r,a),e(s,a,o)},i=(s,r,a,o,l=s)=>{const c=[0,0,0];return[c[s],c[(s+1)%3],c[(s+2)%3]]=[r,a,o],[c[0],c[1],c[2],l]};for(let s=0;s<3;s++){const[r,a]=[(s+1)%3,(s+2)%3];for(const o of[-1,1])t(i(s,o,-1,-1),i(s,o,1,-1),i(s,o,1,1),i(s,o,-1,1));for(const o of[-1,1])for(const l of[-1,1])t(i(s,-1,o,l,r),i(s,1,o,l,r),i(s,1,o,l,a),i(s,-1,o,l,a))}for(const s of[-1,1])for(const r of[-1,1])for(const a of[-1,1])e([s,r,a,0],[s,r,a,1],[s,r,a,2]);return n})();function cc(n){const e=Math.min(...n);if(!Jr||e<.05)return new Tn(...n);const t=Math.min(.045,e*.2),i=new Float32Array(qa.length*3),s=new Float32Array(qa.length*3);qa.forEach((a,o)=>{const l=a[3];for(let c=0;c<3;c++)i[o*3+c]=a[c]*(n[c]/2-(c===l?0:t));s[o*3+l]=a[l]});const r=new Ct;return r.setAttribute("position",new sn(i,3)),r.setAttribute("normal",new sn(s,3)),r}const uc=(n,e)=>Jr&&n>6?Math.max(n,e>.45?36:18):n;class et{constructor(){Di(this,"frame",new nt);Di(this,"parts",new Map)}add(e,t,i){const s=t.index?t.toNonIndexed():t;s.deleteAttribute("uv"),s.applyMatrix4(i).applyMatrix4(this.frame);const r=this.parts.get(e);return r?r.push(s):this.parts.set(e,[s]),this}place(e,t,i,s=0){this.frame.makeRotationY(s).setPosition(e,t,i)}put(e,t,i=[0,0,0],s=[0,0,0]){const r=new Un().setFromEuler(new gn(...s));return this.add(e,t,new nt().compose(new U(...i),r,lc))}box(e,t,i,s){return this.put(e,cc(t),i,s)}cyl(e,t,i,s,r,a=16,o){return this.put(e,new ns(t,i,s,uc(a,Math.max(t,i))),r,o)}beam(e,t,i,s){const r=new U(...t),a=new U(...i),o=a.clone().sub(r),l=o.length(),c=new Un().setFromUnitVectors(Rg,o.normalize()),u=r.add(a).multiplyScalar(.5);return this.add(e,cc([s,l,s]),new nt().compose(u,c,lc))}pipe(e,t,i,s=28,r=10){const a=new bo(t.map(o=>new U(...o)),!1,"catmullrom",.35);return this.put(e,new wo(a,Jr?s*2:s,i,uc(r,i),!1))}lathe(e,t,i,s=20){const r=t.map(([a,o])=>new ce(a,o));return this.put(e,Ag(new To(r,Jr?Math.max(s,40):s),.6),i)}build(e=!0){const t=new zt;for(const[i,s]of this.parts){const r=new Et(Lo(s),i);r.castShadow=e,r.receiveShadow=e,t.add(r),s.forEach(a=>a.dispose())}return this.parts.clear(),t}}const xt=(n,e={})=>new Fr({color:n,roughness:.82,metalness:.05,...e}),qn=(n,e)=>new En({color:new Xe(n).multiplyScalar(e)}),Cg=()=>({rust:xt("#a63f28"),rustDark:xt("#74301f"),steel:xt("#3b6270",{metalness:.2,roughness:.6}),steelDark:xt("#213a44",{metalness:.2,roughness:.6}),yellow:xt("#eba921"),cream:xt("#efdfbd"),brick:xt("#b3563f"),roof:xt("#41505a"),concrete:xt("#a7a598"),ground:xt("#8c9b62",{roughness:1}),gravel:xt("#867d6e",{roughness:1}),leaf:xt("#5f7f45",{roughness:1}),leafDark:xt("#466a42",{roughness:1}),wood:xt("#8b5e3c"),paper:xt("#f7f2e6"),coal:xt("#1d2226",{roughness:.7}),signalRed:xt("#c9302a"),markerGlow:qn("#ffc832",1.05),smoke:xt("#f7f3ea",{roughness:1}),denim:xt("#2f4468"),jacket:xt("#2468b8"),fur:xt("#26262c"),water:xt("#4d9dba",{roughness:.4}),asphalt:xt("#3c4348"),blossom:xt("#eda3b1",{roughness:1}),skin:xt("#e0a987"),hivis:xt("#f2701d"),gold:xt("#f0b429",{metalness:.35,roughness:.4}),teal:xt("#1f8f8a"),pink:xt("#e5007e"),blue:xt("#1450ff"),lamp:xt("#35505c",{emissive:"#ffc56b",emissiveIntensity:0}),molten:qn("#ff6a00",1),signal:qn("#ff3b2a",1),screen:qn("#24465c",1),codeA:qn("#58c7e8",1),codeB:qn("#ffb547",1),codeC:qn("#7fe0a8",1),heart:qn("#ff5f7e",1.1),signalGreen:qn("#4fe3a1",1.1)});class Lt{constructor(e,t){Di(this,"velocity",0);Di(this,"value");Di(this,"time");this.value=e,this.time=t}to(e,t){const i=2/this.time,s=i*t,r=1/(1+s+.48*s*s+.235*s*s*s),a=this.value-e,o=(this.velocity+i*a)*t;return this.velocity=(this.velocity-i*o)*r,this.value=e+(a+o)*r,this.value}set(e){this.value=e,this.velocity=0}}const[Ya,Cr,hc]=[.52,.107,.012],[Za,Yn]=[768,158],oo={height:1.84,depth:.45};function Pg(n){var r;const e=document.createElement("canvas");e.width=Za*2,e.height=Yn*n.en.length;const t=e.getContext("2d"),i=()=>{t.fillStyle="#fffaf0",t.fillRect(0,0,e.width,e.height),t.textBaseline="middle",["en","cs"].forEach((a,o)=>n[a].forEach((l,c)=>{const[u,h]=[o*Za,c*Yn];t.fillStyle="#10222b",t.fillRect(u+18,h+18,Yn-36,Yn-36),t.font='800 78px Archivo, "Segoe UI", Arial, sans-serif',t.textAlign="left",t.fillText(l,u+Yn+14,h+Yn*.53,Za-Yn-40),t.fillStyle="#fffaf0",t.textAlign="center",t.fillText(String(n.en.length-1-c),u+Yn/2,h+Yn*.53)}))};i();const s=new Vs(e);return s.colorSpace=Vt,s.anisotropy=8,(r=document.fonts)==null||r.load("800 78px Archivo","Žk").then(()=>{i(),s.needsUpdate=!0}).catch(()=>{}),s}function Dg(n,e){const t=e.en.length,i=Pg(e),s=t*Cr+(t-1)*hc,r=new et().box(n.yellow,[Ya+.08,s+.08,.05],[0,0,-.055]).box(n.steelDark,[Ya+.04,s+.04,.05],[0,0,-.045]).build(!1);r.position.set(0,oo.height,-.45);const a=Array.from({length:t},(h,f)=>{const p=new wn(Ya,Cr),g=p.attributes.uv;for(let d=0;d<g.count;d++)g.setXY(d,g.getX(d)/2,1-(f+1-g.getY(d))/t);const x=new Et(p,new En({map:i}));return x.position.y=s/2-Cr/2-f*(Cr+hc),x.userData.floor=f,x.layers.enable(1),r.add(x),x}),[o,l,c]=[new Xe("#ddd3bb"),new Xe("#ffc21f"),new Xe("#85827a")],u=a.map(()=>0);return{group:r,find(h){var f;return((f=h.intersectObjects(a,!1)[0])==null?void 0:f.object.userData.floor)??null},press(h){u[h]=.3},update(h,f,p,g){a.forEach((x,d)=>{u[d]=Math.max(0,u[d]-h),x.position.z=u[d]>0?-.014:0,x.material.color.copy(d===f?l:d===p?c:o).multiplyScalar(1-g*.18)})},setLanguage(h){i.offset.x=h==="cs"?.5:0}}}const st=[16.4,12.4,8.4,4.4],Ei=[9.5,13.7,17.9,22.1],An=-20,Ot=12.5,lo=6.1,yt={left:4.3,right:6.6,back:1.5,edge:3.36,front:5,height:.8,steps:3,tread:.42},Lg={from:-17,to:24.3,near:9.7,far:7.9},Mi={x:[-33,-25.5,-15,-7,7,14.5,22,29.5],z:10.1},Fn=11,It={left:-38,right:38,back:-21,front:22},Si={left:-50,right:50,back:-21,front:44,top:40,corner:14},vi=1.6,bn=[0,-6,-12,-18,-24,-30],ln=[[-1,-1],[1,-1],[1,1],[-1,1]],gu=n=>()=>(n=n*16807%2147483647,n/2147483647),co=()=>new En({color:"#000000"});function _u(n,e,t,i){for(const[s,r,a,o]of i){n.beam(e,[s,t+.95,r],[a,t+.95,o],.09);const l=Math.max(1,Math.round(Math.hypot(a-s,o-r)/1.7));for(let c=0;c<=l;c++){const u=c/l;n.beam(e,[s+(a-s)*u,t,r+(o-r)*u],[s+(a-s)*u,t+.95,r+(o-r)*u],.07)}}}function Ig(n,e){const{left:t,right:i,back:s,edge:r,front:a,height:o,steps:l,tread:c}=yt,[u,h]=[(t+i)/2,i-t];n.box(e.concrete,[h,o,a-r],[u,o/2,(r+a)/2]),n.box(e.concrete,[h,o,.2],[u,o/2,s+.1]),n.box(e.concrete,[.24,o,r-s],[i-.12,o/2,(s+r)/2]),n.box(e.steelDark,[h,.1,r-s],[u,.1,(s+r)/2]),n.box(e.yellow,[h,.03,.14],[u,o+.01,r+.07]);const f=o/(l+1);for(let g=0;g<l;g++){const x=o-f*(g+1),d=a+c*(g+.5);n.box(e.concrete,[h,x,c],[u,x/2,d]),n.box(e.yellow,[h,.03,.08],[u,x+.01,d+c/2-.04])}n.box(e.yellow,[h,.03,.08],[u,o+.01,a-.04]);const p=a+c*l;for(const g of[t+.07,i-.07])n.beam(e.yellow,[g,o,a],[g,o+.95,a],.08),n.beam(e.yellow,[g,0,p],[g,1.05,p],.08),n.beam(e.yellow,[g,o+.95,a],[g,1.05,p],.09);n.beam(e.yellow,[i-.07,o+.95,r+.1],[i-.07,o+.95,a],.09),n.beam(e.yellow,[i-.07,o,r+.1],[i-.07,o+.95,r+.1],.08),n.beam(e.yellow,[i-.07,o+.5,r+.1],[i-.07,o+.5,a],.06),n.box(e.yellow,[1.5,.62,.1],[5.39,3.95,3.56]),n.put(e.steelDark,new ns(.22,.22,.06,3),[5.08,3.92,3.62],[-Math.PI/2,0,0]),n.put(e.steelDark,new ns(.22,.22,.06,3),[5.7,3.98,3.62],[Math.PI/2,0,0]),n.box(e.lamp,[1.5,.07,.24],[5.39,3.6,3.62])}function Ng(n){const e=new et,t=3.5,{left:i,back:s}=yt;e.box(n.concrete,[i+5.25,.7,10.5],[(i-5.25)/2,.35,0]),e.box(n.concrete,[5.25-i,.7,s+5.25],[(i+5.25)/2,.35,(s-5.25)/2]),Ig(e,n),e.lathe(n.rust,[[0,.7],[2.35,.7],[2.35,3.2],[2.75,5],[2.65,6],[1.75,14.2],[1.45,15.2],[1.45,17.6],[0,17.9]],[0,0,0]);for(const[N,I]of[[2.5,2.8],[2.62,7],[2.3,9.8],[2,12.9]])e.cyl(n.rustDark,N,N,.32,[0,I,0],20);e.put(n.yellow,new ui(3.15,.34,8,28),[0,2.9,0],[Math.PI/2,0,0]);for(const[N,I]of ln)e.beam(n.steel,[N*t,.6,I*t],[N*t,20,I*t],.42);const r=[.7,...[...st].reverse(),20];for(let N=0;N<r.length-1;N++)ln.forEach(([I,X],V)=>{const[Z,J]=ln[(V+1)%4];X===1&&J===1||N===4&&I===-1&&Z===-1||(e.beam(n.steel,[I*t,r[N],X*t],[Z*t,r[N+1],J*t],.16),(I!==1||Z!==1)&&e.beam(n.steel,[Z*t,r[N],J*t],[I*t,r[N+1],X*t],.16))});const a=[],o=new zt;st.forEach((N,I)=>{const V=4.35+vi;for(const[K,se,ve,oe]of[[4.35*2,1.7+vi,0,V-(1.7+vi)/2],[4.35*2,1.7,0,.85-4.35],[1.7,4.35*2,4.35-.85,0],[1.7,4.35*2,.85-4.35,0]])e.box(n.steelDark,[K,.26,se],[ve,N,oe]);const Z=4.35-.08,J=I===0?[[-Z,V-.08,-Z,1.7],[-Z,-.4,-Z,-Z]]:[[-Z,V-.08,-Z,-Z]];_u(e,n.yellow,N+.1,[...J,[-Z,-Z,Z,-Z],[Z,-Z,Z,1.9],[Z,3.35,Z,V-.08],[Z,V-.08,-Z,V-.08]]);const k=new et,ae=co();for(const[K,se,ve,oe]of[[4.35*2+.2,.14,0,V+.05],[4.35*2+.2,.14,0,-4.35-.05],[.14,4.35*2+vi,4.35+.05,vi/2],[.14,4.35*2+vi,-4.35-.05,vi/2]])k.box(ae,[K,.3,se],[ve,N,oe]);const z=k.build(!1).children[0];a.push(z),o.add(z);for(const[K,se]of ln)e.box(n.lamp,[.3,.3,.3],[K*(4.35-.3),N+1.1,se>0?V-.25:.3-4.35])});for(const[N,I]of ln)e.pipe(n.yellow,[[N*.9,17,I*.9],[N*1.9,18.6,I*1.9],[N*1.5,20.4,I*1.5],[0,21.6,0]],.36,16,8);e.pipe(n.yellow,[[0,21.4,0],[-2.4,22,-2],[-5.4,19,-4.4],[-7.2,13,-6],[-7.2,9.6,-6]],.68,34,12),e.lathe(n.steel,[[0,1.6],[.6,1.6],[2,4.2],[2,8],[.7,9.8],[0,9.8]],[-7.2,0,-6],14);for(const[N,I]of ln)e.beam(n.steelDark,[-7.2+N*1.7,0,-6+I*1.7],[-7.2+N*1.5,5,-6+I*1.5],.24);e.cyl(n.steelDark,.62,.8,7.5,[0,24,0],10);const l=[];for(let N=0;N<=40;N++){const I=N/40*Math.PI*5,X=2.5-N*.012;l.push([Math.cos(I)*X,20.4+N/40*5.6,Math.sin(I)*X])}e.pipe(n.steel,l,.2,130,6);for(let N=0;N<=40;N+=4)e.beam(n.steel,[0,l[N][1],0],l[N],.1);e.cyl(n.steel,2.9,2.3,.5,[0,26.5,0],18),e.cyl(n.lamp,2.7,2.7,1.35,[0,27.4,0],18);for(let N=0;N<9;N++){const I=N/9*Math.PI*2;e.beam(n.steelDark,[Math.cos(I)*2.72,26.7,Math.sin(I)*2.72],[Math.cos(I)*2.72,28.1,Math.sin(I)*2.72],.12)}e.cyl(n.steelDark,2.3,3,.4,[0,28.25,0],18),e.beam(n.steelDark,[0,28.3,0],[0,32.4,0],.16),e.box(n.signal,[.34,.34,.34],[0,32.5,0]);for(const N of[-.9,.9])e.beam(n.steel,[-14.5,.4,2+N],[-3.4,18.4,.4+N],.26),e.beam(n.steel,[-14.5,1.7,2+N],[-3.4,19.7,.4+N],.16);for(let N=0;N<13;N++){const I=N/13,X=(N+1)/13,V=(Z,J,k)=>[-14.5+11.1*Z,.4+18*Z+J,2-1.6*Z+k];for(const Z of[-.9,.9])e.beam(n.steel,V(I,0,Z),V(X,1.3,Z),.1);for(const Z of[-.9,.9])e.beam(n.steel,V(I,0,Z),V(I,-1.25,Z),.1);e.beam(n.steel,V(I,-1.25,-.9),V(I,-1.25,.9),.12)}e.beam(n.steelDark,[-9,0,.4],[-8.8,9.5,.24],.26),e.beam(n.steelDark,[-9,0,2],[-8.8,9.5,2.12],.26),e.box(n.concrete,[1.7,.7,3],[1,.75,3.7]),e.box(n.molten,[.62,.12,3.1],[1,1.12,3.7]),e.box(n.molten,[.9,.9,.2],[1,1.5,2.35]),e.cyl(n.steelDark,1.25,.95,1.5,[1,.85,lo],14),e.cyl(n.molten,1.05,1.05,.08,[1,1.58,lo],14),o.add(e.build());const c=new et().box(n.yellow,[1.5,.12,1.5],[0,.26,0]).box(n.yellow,[1.5,.75,.1],[0,.6,.7]).box(n.yellow,[1.5,.75,.1],[0,.6,-.7]).box(n.yellow,[.1,.75,1.5],[.7,.6,0]).box(n.yellow,[.1,.75,1.5],[-.7,.6,0]).cyl(n.steelDark,.26,.26,1.9,[-.45,.1,0],12,[Math.PI/2,0,0]).cyl(n.steelDark,.26,.26,1.9,[.45,.1,0],12,[Math.PI/2,0,0]).build();o.add(c);const u=co(),h=new et().box(n.yellow,[1.5,.2,1.3],[0,0,0]).box(n.yellow,[1.5,.16,1.3],[0,2.65,0]).box(n.steelDark,[1.4,2.6,.08],[0,1.3,-.58]);for(const N of[-.7,.7])for(const I of[-.58,.58])h.beam(n.yellow,[N,0,I],[N,2.65,I],.09);h.box(u,[1.1,.06,.8],[0,2.54,0]);const f=h.build();f.position.set(5.3,st[3],2.6),o.add(f);const[p,g,x,d,m]=[4.62,6.16,1.8,3.42,20.5],v=new et;for(const N of[p,g])for(const I of[x,d])v.beam(n.steelDark,[N,0,I],[N,m,I],.14);const S=[.7,...[...st].reverse(),m];S.forEach((N,I)=>{if(v.beam(n.steelDark,[p,N,x],[g,N,x],.12),v.beam(n.steelDark,[g,N,x],[g,N,d],.12),I>0&&v.beam(n.steelDark,[p,S[I-1],x],[g,N,x],.08),N!==m)for(const X of[x,d])v.beam(n.steelDark,[4.2,N,X],[p,N,X],.16)}),v.beam(n.steelDark,[p,m,d],[g,m,d],.12),v.beam(n.steelDark,[p,m,x],[p,m,d],.12);for(const N of[x,d])v.beam(n.steel,[3.5,19.8,3.5],[p,m,N],.16);const[M,A,y]=[5.3,6.46,21.5],_=(A-M)/2,b=M+_;for(const N of[x,d])for(const I of[p,g])v.beam(n.yellow,[I,m,N],[b,y,N],.16);v.beam(n.steelDark,[b,y,x-.1],[b,y,d+.1],.14),o.add(v.build());const R=new et().put(n.yellow,new ui(_,.09,8,24),[0,0,0]);for(let N=0;N<3;N++){const[I,X]=[Math.cos(N*Math.PI/3)*_,Math.sin(N*Math.PI/3)*_];R.beam(n.yellow,[-I,-X,0],[I,X,0],.09)}const E=R.build();E.position.set(b,y,2.6);const C=new et().box(n.rustDark,[.3,1.6,.8],[0,0,0]).box(n.yellow,[.32,.16,.82],[0,.5,0]).build();C.position.set(A,0,2.6);const L=N=>{const I=new et().box(n.steelDark,[.06,1,.06],[0,-.5,0]).build();return I.position.set(N,y,2.6),I},D=[L(M),L(A)],O=new zt().add(E,C,...D);o.add(O);const H=N=>{f.position.y=N,C.position.y=18.5-N,D[0].scale.y=y-N-2.65,D[1].scale.y=y-C.position.y-.8,E.rotation.z=N/_};return H(st[3]),{group:o,rings:a,skip:c,lift:f,hoist:O,setLift:H,liftMat:u}}function Fg(n){const e=new et,t=new zt,i=[];e.box(n.concrete,[17.6,.6,5.4],[15.8,.3,0]),Ei.forEach(s=>{e.lathe(n.cream,[[0,.6],[1.7,.6],[1.7,11.4],[1.6,12.1],[1.28,12.8],[.75,13.25],[0,13.4]],[s,0,0],28);for(const l of[1.1,4.4,7.7,11])e.cyl(n.rust,1.78,1.78,.3,[s,l,0],28);e.cyl(n.rust,.3,.3,.9,[s,13.7,0],10),e.box(n.steelDark,[.86,8.7,.24],[s,6.05,1.72]),e.pipe(n.yellow,[[s,1.9,1.5],[s,1.9,2.5],[s,2.9,3]],.3,10,8);const r=co(),a=new Tn(.5,8.2,.14).translate(0,4.1,0),o=new Et(a,r);o.position.set(s,1.95,1.84),i.push(o),t.add(o)}),e.pipe(n.yellow,[[23.4,3.1,3],[9,3.1,3],[7.2,3.1,1.7],[5.9,3.1,.2],[4.3,3,-.9],[2.9,2.9,-1.2]],.46,64,12),e.box(n.steelDark,[14.4,.16,1],[15.8,11.4,2.2]),e.beam(n.yellow,[8.6,12.4,2.66],[23,12.4,2.66],.08);for(let s=8.6;s<=23;s+=1.44)e.beam(n.yellow,[s,11.4,2.66],[s,12.4,2.66],.07);return e.cyl(n.brick,.95,1.6,25,[15.8,12.5,-7],16),e.cyl(n.paper,1.07,1.12,1.4,[15.8,21,-7],16),e.cyl(n.paper,1,1.04,1.4,[15.8,24,-7],16),t.add(e.build()),{group:t,gauges:i}}function Ug(n){const e=new et,t=An,i=12.5,s=(c,u,h)=>{const f=2.3-u/i*1.1;return[t+c*f,u,h*f]},r=[0,3.2,6.2,9.2,i];for(const[c,u]of ln)e.beam(n.rust,s(c,0,u),s(c,i,u),.34);for(let c=0;c<r.length-1;c++)ln.forEach(([u,h],f)=>{const[p,g]=ln[(f+1)%4];e.beam(n.rust,s(u,r[c+1],h),s(p,r[c+1],g),.2),e.beam(n.rust,s(u,r[c],h),s(p,r[c+1],g),.14),e.beam(n.rust,s(p,r[c],g),s(u,r[c+1],h),.14)});for(const c of[-1.2,1.2])e.beam(n.rust,[t-1,i+.4,c],[t-9,0,c*2.1],.42),e.beam(n.rust,[t-3.1,8.9,c*1.25],[t-1.4,7.6,c],.18);e.beam(n.rust,[t-5,6.3,-1.9],[t-5,6.3,1.9],.22),e.box(n.steelDark,[4.2,.25,4.4],[t,i+.1,0]),_u(e,n.yellow,i+.2,ln.map(([c,u],h)=>[t+c*2.05,u*2.05,t+ln[(h+1)%4][0]*2.05,ln[(h+1)%4][1]*2.05]));for(const[c,u]of ln)e.beam(n.rust,[t+c*1.9,i,u*1.7],[t+c*.4,i+4.6,u*1.5],.2);e.box(n.rustDark,[2.4,.4,3.8],[t,i+4.7,0]),e.box(n.signal,[.3,.3,.3],[t,i+5.1,0]),e.box(n.concrete,[6.4,.4,6.4],[t,.2,0]),e.box(n.brick,[6.4,4.6,6.4],[t-13,2.3,0]),e.box(n.roof,[7,.4,7],[t-13,4.8,0]),e.box(n.roof,[4,1.2,4.4],[t-13,5.5,0]);for(const c of[-2,0,2])e.box(n.lamp,[1,2.4,.12],[t-13+c,2.5,3.22]);for(const c of[-2,0,2])e.box(n.lamp,[.12,2.4,1],[t-9.78,2.5,c]);for(const c of[-.7,.7])e.beam(n.steelDark,[t-.2,i+4.1,c],[t-9.9,3.6,c],.07),e.beam(n.steelDark,[t+1.75,i+2.3,c],[t+1.75,.4,c],.07);const a=e.build(),o=new zt;o.position.set(t,i+2.35,0);const l=new et;for(const c of[-.7,.7]){l.put(n.yellow,new ui(1.75,.17,8,30),[0,0,c]);for(let u=0;u<4;u++){const h=u/4*Math.PI,f=Math.cos(h)*1.7,p=Math.sin(h)*1.7;l.beam(n.yellow,[-f,-p,c],[f,p,c],.12)}}return l.cyl(n.steelDark,.22,.22,3.4,[0,0,0],10,[Math.PI/2,0,0]),o.add(l.build()),a.add(o),{group:a,wheels:o}}function fc(n,e,t,[i,s,r],a=0,o=!0){n.box(e.steelDark,[.34,.8,.26],[i,s+.4,r],[0,a,0]),n.cyl(t,.24,.3,.75,[i,s+1.12,r],7),n.put(e.skin,new Bn(.2,2),[i,s+1.66,r]),o&&n.cyl(e.yellow,.1,.24,.16,[i,s+1.82,r],8)}function xu(n,e,t,[i,s,r],a){n.cyl(e.wood,.05*a,.07*a,.5*a,[i,s+.25*a,r],5),n.put(t,new Bn(.34*a,2),[i,s+.72*a,r],[0,i*7,0])}function Og(n,e,t,i){const s=[[0,3.15,0]];for(let h=0;h<6;h++){const f=h/6*Math.PI*2+.3;s.push([Math.cos(f)*1.05,3.15+Math.sin(f)*.85,Math.sin(h*2.1)*.5])}for(let h=0;h<11;h++){const f=h/11*Math.PI*2;s.push([Math.cos(f)*2.15,3.2+Math.sin(f)*1.42,Math.cos(h*2.7)*.75])}for(let h=1;h<=6;h++)n.beam(e.paper,s[0],s[h],.07),h%2&&n.beam(e.paper,s[h],s[h%6+1],.05);for(let h=0;h<11;h++){const f=1+Math.round(h/11*6-.3+6)%6;n.beam(e.paper,s[f],s[7+h],.05),h%3!==1&&n.beam(e.paper,s[7+h],s[7+(h+1)%11],.04)}n.box(e.steelDark,[4.5,.22,1.9],[0,1.64,0]),n.beam(e.steelDark,[0,1.6,0],[0,3.1,0],.16);for(const h of[-1.35,1.35])n.beam(e.steelDark,[h,1.7,0],[0,2.7,0],.1);const r=new na(new Bn(1,2),new En,s.length),a=new nt,o=s.map(([h,f])=>Math.hypot(h,(f-3.15)*1.4)/2.3),l=new Xe("#35c2a8"),c=new Xe("#ff4a0c"),u=new Xe;return r.position.x=i,r.frustumCulled=!1,t.add(r),h=>{const f=h*.42%1.7;s.forEach((p,g)=>{const x=g===0?1:Math.max(0,1-Math.abs(f-o[g]-.18)*2.6),d=(g===0?.36:g<7?.21:.16)*(1+x*.3);r.setMatrixAt(g,a.makeScale(d,d,d).setPosition(...p)),r.setColorAt(g,u.copy(l).lerp(c,x))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}}function Bg(n,e,t,i){n.box(e.ground,[4.8,.22,2.4],[0,1.65,0]),n.box(e.water,[.62,.03,2.4],[-1,1.76+.01,0]),n.box(e.asphalt,[4.8,.03,.34],[0,1.76+.02,.42]),n.box(e.asphalt,[.34,.03,2.4],[.75,1.76+.02,0]),n.box(e.wood,[.86,.07,.44],[-1,1.76+.06,.42]);const r=(l,c,u,h,f,p)=>{n.box(p,[u,h,f],[l,1.76+h/2,c]),n.put(e.roof,new Wt(Math.max(u,f)*.78,.42,4),[l,1.76+h+.2,c],[0,Math.PI/4,0]);for(const g of[-u/4,u/4])n.box(e.lamp,[.13,.2,.03],[l+g,1.76+h*.55,c+f/2+.01])};r(1.55,-.45,.85,.75,.7,e.brick),r(-1.95,-.55,.6,.95,.6,e.cream),r(.15,-.65,.62,.6,.55,e.cream),r(2.05,.92,.42,.5,.36,e.rust);for(const[l,c,u]of[[-2.1,.85,.9],[-1.75,1,.7],[-.35,.95,.85],[.2,1,.7],[-.35,-.95,.8],[2.15,-.95,.7]])xu(n,e,e.leaf,[l,1.76,c],u);for(const[l,c,u]of[[1.25,.12,e.hivis],[1.5,.16,e.teal],[1.78,.1,e.yellow],[-.05,.75,e.rust]])n.cyl(u,.055,.08,.24,[l,1.76+.12,c],6),n.put(e.skin,new Bn(.06,2),[l,1.76+.3,c]);const a=[[1.5,-.4,e.hivis,1.15],[-1.95,-.5,e.teal,1.35],[-.05,.8,e.yellow,.45]].map(([l,c,u,h])=>{const f=new et().put(u,new bt(.36,14,10),[0,.98,0]).cyl(u,.31,.02,.8,[0,.42,0],14).put(e.paper,new bt(.17,12,8),[0,1,.25]).build();return f.position.set(i+l,1.76+h,c),t.add(f),f}),o=a.map(l=>l.position.y);return l=>a.forEach((c,u)=>{const h=(l*.13+.2+u*.31)%1,f=Math.min(1,h*9)*Math.min(1,(1-h)*9);c.scale.setScalar(Math.max(.001,f*(1+Math.max(0,.12-Math.abs(h-.12))*1.6))),c.position.y=o[u]+Math.abs(Math.sin(l*2+u))*.14,c.rotation.y=Math.sin(l*.7+u)*.4})}function zg(n,e,t,i){const[s,r,a,o]=[1.56,3,1.2,2.1],l=new Eo([new ce(-a,s),new ce(o-a,s+r),new ce(o-a+.25,s+r*.8),new ce(o-a+.3,s)]),c=new ia(l,{depth:4.7,bevelEnabled:!1});n.put(e.leafDark,c,[-2.35,0,0],[0,Math.PI/2,0]);const u=new U(0,o,r).normalize(),h=(S,M,A=.05)=>new U(S*2.1,s+M*r,a-M*o).addScaledVector(u,A),f=[[-1.05,.05],[.2,.09],[.82,.14],[.86,.25],[.2,.31],[-.72,.38],[-.86,.5],[-.2,.56],[.66,.62],[.78,.74],[.2,.8],[-.45,.88],[-.6,.97]],p=new bo(f.map(([S,M])=>h(S,M))),g=new nt,x=(S,M,A=1)=>{const y=p.getTangentAt(S).multiplyScalar(A),_=new U().crossVectors(u,y).normalize();return g.makeBasis(_,u,y).setPosition(p.getPointAt(S).addScaledVector(u,M))};for(let S=0;S<=96;S++)n.add(e.asphalt,new Tn(.36,.05,.2),x(S/96,0)),S%3===0&&n.add(e.yellow,new Tn(.03,.02,.1),x(S/96,.03));for(const[S,M]of f.slice(2,11)){if(Math.abs(S)<.7)continue;const A=h(S+Math.sign(S)*.12,M,.12);n.box(e.paper,[.05,.22,.42],[A.x,A.y,A.z],[-.6,0,0])}for(const[S,M,A,y]of[[-.95,.24,.8,1],[.05,.2,.7,0],[.98,.45,.8,1],[.1,.44,.75,1],[-.3,.7,.7,0],[.98,.88,.8,0],[-.98,.72,.85,1],[.6,.93,.7,1]]){const _=h(S,M,0);xu(n,e,y?e.blossom:e.leaf,[_.x,_.y,_.z],A)}const d=h(-.6,.97,0);for(const S of[-.3,.3])n.beam(e.rust,[d.x+S,d.y-.1,d.z],[d.x+S,d.y+.75,d.z],.07);n.box(e.rust,[.95,.09,.12],[d.x,d.y+.75,d.z]),n.box(e.rust,[.72,.06,.08],[d.x,d.y+.56,d.z]);const m=new et().box(e.paper,[.24,.1,.5],[0,.11,0]).box(e.steelDark,[.2,.1,.24],[0,.2,-.03]).box(e.rust,[.25,.03,.1],[0,.18,-.24]).box(e.signal,[.2,.03,.02],[0,.12,-.26]).box(e.lamp,[.2,.04,.02],[0,.12,.26]).build(),v=new zt;return v.position.x=i,v.add(m),m.matrixAutoUpdate=!1,t.add(v),S=>{const M=(S*.075+.2)%2,A=M<1,y=Ut.clamp(A?M:2-M,.005,.995);m.matrix.copy(x(y,.02,A?1:-1)),m.matrixWorldNeedsUpdate=!0}}function Gg(n,e,t,i){n.box(e.wood,[2.7,2.5,.12],[-.95,1.54+1.25,-.95]);for(const u of[-2.3,.4])n.box(e.wood,[.1,2.5,.66],[u,1.54+1.25,-.66]);for(let u=0;u<4;u++){if(n.box(e.wood,[2.7,.08,.66],[-.95,1.54+.06+u*.8,-.66]),u===3)continue;let h=-2.18;for(let f=0;h<.22;f++){const p=.13+(f*7+u*5)%4*.035,g=.46+(f*5+u*3)%4*.06;(f+u*4)%9!==7&&n.box([e.rust,e.teal,e.paper,e.yellow,e.steel][(f*3+u)%5],[p,g,.42],[h+p/2,1.54+.1+u*.8+g/2,-.62]),h+=p+.02}}n.box(e.yellow,[.42,1.25,.42],[.72,1.54+.62,.72]),n.box(e.steelDark,[.5,.1,.5],[.72,1.54+1.28,.72]),n.box(e.steelDark,[.04,.22,.16],[.94,1.54+.95,.72]),n.box(e.signal,[.14,.14,.14],[.72,1.54+1.42,.72]),n.box(e.steelDark,[.12,.85,.12],[-2.25,1.54+.42,.82]);const r=1.95;n.box(e.teal,[.62,.72,.5],[r,1.54+.92,.35]),n.box(e.paper,[.54,.44,.46],[r,1.54+1.58,.35]),n.box(e.steelDark,[.44,.22,.04],[r,1.54+1.6,.59]);for(const u of[-.11,.11])n.box(e.signalGreen,[.09,.09,.03],[r+u,1.54+1.61,.62]);n.beam(e.steelDark,[r,1.54+1.8,.35],[r,1.54+2.05,.35],.05),n.put(e.signal,new Bn(.07,2),[r,1.54+2.1,.35]);for(const u of[-.17,.17])n.box(e.steelDark,[.16,.56,.22],[r+u,1.54+.28,.35]);n.beam(e.steelDark,[r-.3,1.54+1.15,.4],[r-.62,1.54+1,.66],.13),n.beam(e.steelDark,[r+.34,1.54+1.2,.35],[r+.42,1.54+.7,.42],.13);for(const[u,h,f]of[[1.3,-.6,9],[1.72,-.75,14],[2.15,-.6,6],[1.5,-.95,5]])for(let p=0;p<f;p++)n.cyl(e.gold,.19,.19,.07,[u+Math.sin(p*5)*.02,1.54+.05+p*.085,h],14);const a=new et;for(let u=0;u<8;u++)a.box(u%2?e.paper:e.rust,[.37,.13,.09],[-.2-u*.36,0,0]);const o=a.build();o.position.set(i+.62,1.54+.98,.98);const l=new et().cyl(e.gold,.17,.17,.06,[0,0,0],16,[Math.PI/2,0,0]).build();t.add(o,l);const c=u=>Ut.smoothstep(u,0,1);return u=>{const h=(u+2.2)%6,f=Ut.clamp(h/.9,0,1);l.position.set(i+r-.66-f*.36,1.54+1.1+Math.sin(f*Math.PI)*.75-f*.12,.7),l.rotation.y=u*7,l.visible=f<1,o.rotation.z=-1.25*(c((h-.95)/.7)-c((h-4.4)/.9))}}function kg(n,e,t,i){for(const[r,a,o,l]of[[-1.75,-.35,12,.12],[-.45,.2,17,-.08],[.85,-.3,9,.2],[1.95,.1,5,-.15]]){for(let u=0;u<o;u++){const h=Math.sin(u*7.3+r)*.09,[f,p,g]=[r+h,1.6+u*.13,a-h];n.box(u%5===3?e.yellow:e.paper,[1.02,.11,1.4],[f,p,g],[0,l+h*1.6,0])}const c=1.6+o*.13-.06;for(let u=0;u<5;u++)n.box(e.steelDark,[u%2?.5:.68,.012,.06],[r-(u%2?.09:0),c,a-.42+u*.17],[0,l,0]);n.cyl(r>0?e.rust:e.leaf,.13,.13,.02,[r+.28,c,a+.5],12)}const s=new et().put(e.rust,new ui(.72,.12,8,26),[0,0,0]).cyl(e.gold,.1,.1,.24,[.6,-.6,0],10,[0,0,Math.PI/4]).beam(e.steelDark,[.66,-.66,0],[1.2,-1.2,0],.2).build();return t.add(s),r=>{s.position.set(i+.25+Math.sin(r*.6)*1.15,3.35+Math.sin(r*1.2)*.12,1.05),s.rotation.z=Math.sin(r*.6+.8)*.16}}function Hg(n,e){const t=new zt,i=new et,s=(u,h,f=.42)=>{i.cyl(n.steelDark,f,f,.22,[u,f+.32,h],14,[Math.PI/2,0,0]),i.cyl(n.concrete,f*.42,f*.42,.06,[u,f+.32,h+Math.sign(h)*.12],10,[Math.PI/2,0,0])},r=6.4;i.box(n.steelDark,[5.2,.4,2.3],[r,1.15,0]),i.box(n.rust,[3,1.5,1.7],[r+.9,2.1,0]),i.box(n.cream,[3.02,.2,1.73],[r+.9,2.1,0]),i.box(n.rust,[1.8,2.5,2.2],[r-1.5,2.6,0]),i.box(n.cream,[1.82,.2,2.23],[r-1.5,2.1,0]),i.box(n.steelDark,[2.1,.22,2.5],[r-1.5,3.95,0]),i.box(n.lamp,[1.2,.8,2.26],[r-1.5,3.1,0]),i.box(n.lamp,[.1,.8,1.5],[r-.56,3.15,0]),i.box(n.yellow,[.14,.5,1.74],[r+2.42,1.75,0]),i.box(n.lamp,[.2,.36,.36],[r+2.44,2.5,0]),i.cyl(n.steelDark,.2,.26,.8,[r+1.6,3.2,0],10);for(let u=0;u<5;u++)i.box(n.steelDark,[.08,.6,.04],[r+.2+u*.24,2.5,.87]);for(const u of[-1.05,1.05]){i.beam(n.yellow,[r-.4,2.35,u],[r+2.4,2.35,u],.06);for(const h of[.3,1.35,2.4])i.beam(n.yellow,[r+h,1.35,u],[r+h,2.35,u],.06)}for(const u of[-.6,.6])i.cyl(n.steelDark,.2,.14,.4,[r+2.75,1.2,u],10,[0,0,Math.PI/2]);for(const u of[-1.8,-.6,.7,1.9])for(const h of[-.95,.95])s(r+u,h,.48);const a=[[n.steelDark,n.rust],[n.steel,n.yellow],[n.rust,n.cream],[n.teal,n.yellow],[n.steel,n.rust],[n.rust,n.yellow]];bn.forEach((u,h)=>{const[f,p]=a[h];i.box(f,[5.1,.45,2.5],[u,1.2,0]),i.box(p,[5.14,.12,2.54],[u,1.48,0]),i.box(n.steelDark,[1,.2,.3],[u+3,1.05,0]),i.box(n.steelDark,[3.2,.34,1.5],[u,.86,0]);for(let g=0;g<7;g++)i.box(p,[.1,.3,.05],[u-2.2+g*.733,1.2,1.26]);for(const g of[-1.8,-.9,.9,1.8])for(const x of[-.95,.95])s(u+g,x)});const l=[Og,Bg,zg,Gg,kg].map((u,h)=>(i.place(bn[h],0,0),u(i,n,t,bn[h])));i.place(0,0,0),t.add(i.build());const c=new zt;for(const u of e)c.add(u.clone());return c.scale.setScalar(.08),c.position.set(bn[5]+.48,1.55,0),t.add(c),t.position.set(0,0,Ot),{group:t,animate:u=>l.forEach(h=>h(u))}}function Vg(n){const e=new zt,t=new et;for(const d of Mi.x)t.cyl(n.steelDark,.07,.11,4.6,[d,2.3,Mi.z],6),t.beam(n.steelDark,[d,4.55,Mi.z],[d,4.75,Mi.z-.8],.09),t.box(n.lamp,[.34,.14,.6],[d,4.7,Mi.z-.9]);const{from:i,to:s,near:r,far:a}=Lg;for(const d of[r,a])t.box(n.yellow,[s-i,.02,.13],[(i+s)/2,.085,d]);for(let d=i+1;d<s;d+=1.8)t.box(n.paper,[.5,.02,.1],[d,.085,(r+a)/2]);for(const[d,m,v]of[[32.3,.85,5.8],[34.1,.85,5.8],[35.9,.85,5.8],[33.2,2.35,5.8],[35,2.35,5.8]])t.put(n.concrete,new ui(.58,.28,8,18),[d,m,v-.35]),t.put(n.concrete,new ui(.58,.28,8,18),[d,m,v+.1]);for(let d=0;d<5;d++)t.box(d<3?n.molten:n.rustDark,[.55,.4,1.7],d<3?[-8.3+d*.95,.3,4.2]:[-7.83+(d-3)*.95,.7,4.2]);for(const[d,m,v]of[[-36,5.6,0],[-35.2,5.9,1],[-35.7,6.4,0],[-34.8,5.3,2],[-34.9,6.7,1]])t.cyl([n.teal,n.yellow,n.rust][v],.36,.36,1,[d,.55,m],12),t.cyl(n.steelDark,.38,.38,.06,[d,.75,m],12);for(const[d,m,v]of[[-27.5,7,3],[-29.6,7.3,2],[20.5,6.8,3]])for(let S=0;S<v;S++){t.box(n.wood,[1.6,.14,1.4],[d,.16+S*.95,m]);for(const M of[-.4,.4])t.box(S%2?n.cream:n.steel,[.72,.74,1.2],[d+M,.6+S*.95,m])}[[-1.7,.1,7.1,.6],[2.9,.1,6.8,-1.3],[-25.6,.1,5.6,.3],[-24.5,.1,6,-.4],[16.8,.1,5.2,.2],[24.9,.1,5,.9],[23.3,.1,19.6,-.3]].forEach(([d,m,v,S],M)=>fc(t,n,M%3===2?n.teal:n.hivis,[d,m,v],S)),fc(t,n,n.hivis,[12.4,11.45,2.1]);const l=(d,m,v,S)=>{for(const M of[-.22,.22])t.beam(n.steelDark,[d+M,v,m],[d+M,S,m],.06);for(let M=v+.3;M<S;M+=.42)t.beam(n.steelDark,[d-.22,M,m],[d+.22,M,m],.05)};l(8.9,2.2,.3,11.4),l(-3.1,6.2,.1,st[3]);const c=27;t.box(n.asphalt,[5,.1,90],[c,.04,59.6]),t.box(n.asphalt,[5,.1,17],[c,.06,2]),t.box(n.asphalt,[5,.36,4.6],[c,.2,Ot]);for(let d=16.5;d<60;d+=2.6)t.box(n.paper,[.16,.02,1.4],[c,.1,d]);for(const[d,m]of[[-3,Ot+3.1],[3,Ot-3.1]]){t.cyl(n.paper,.09,.11,3.2,[c+d,1.6,m],8);for(const v of[.6,-.6])t.box(n.rust,[1.3,.2,.06],[c+d,2.95,m+.12],[0,0,v]);t.box(n.steelDark,[.9,.42,.12],[c+d,2.25,m+.08]);for(const v of[-.22,.22])t.cyl(n.signal,.13,.13,.06,[c+d+v,2.25,m+.17],12,[Math.PI/2,0,0])}const[u,h]=[c+1.2,1];t.box(n.teal,[2,1.9,1.7],[u,1.6,h-2.6]),t.box(n.lamp,[1.7,.7,.06],[u,2,h-3.47]),t.box(n.lamp,[2.04,.6,.8],[u,2,h-2.8]),t.box(n.cream,[2.2,2.5,4.6],[u,2.05,h+.7]),t.box(n.rust,[2.24,.3,4.64],[u,1.6,h+.7]);for(const d of[-.95,.95])for(const m of[-2.5,.9,2])t.cyl(n.asphalt,.48,.48,.34,[u+d,.5,h+m],14,[0,0,Math.PI/2]);e.add(t.build());const f=gu(29),p=(d,m,v,S)=>{const M=new na(d,m,v),A=new nt;for(let y=0;y<v;){const _=(f()-.5)*88,b=15+f()**1.3*17;if(Math.abs(_-c)<3.4)continue;const R=S*(.6+f()*.8);M.setMatrixAt(y++,A.makeRotationY(f()*6).scale(new U(R,R,R)).setPosition(_,0,b))}e.add(M)},g=new et;for(const[d,m,v]of[[0,0,0],[.12,.04,-.3],[-.11,.05,.3]])g.put(n.leaf,new Wt(.07,.55,3),[d,.26,m],[0,0,v]);p(g.build().children[0].geometry,n.leaf,480,1);const x=()=>new Bn(.12,1).translate(0,.42,0);return p(x(),n.yellow,110,1),p(x(),n.paper,85,.9),p(x(),n.blossom,65,.9),e}function Wg(n,e){const t=new zt,i=new et,s=(x,d,m,v)=>{m.wrapS=m.wrapT=1e3,m.repeat.set(x[0]/v,x[1]/v),m.anisotropy=8;const S=new Et(new wn(...x).rotateX(-Math.PI/2),new Rl({map:m,color:"#d3d6c4"}));S.position.set(...d),S.receiveShadow=!0,t.add(S)},r=It.right-It.left;s([400,400],[0,0,60],e.grass,18),s([r,10.4-It.back],[0,.07,(10.4+It.back)/2],e.yard,18);const a=Si.right-Si.left;for(let x=It.left+1;x<It.right;x+=2.4)Math.abs(x-27)>3&&i.box(n.wood,[.14,.8,.14],[x,.4,It.front-.25]);i.box(n.wood,[61,.1,.07],[-7,.62,It.front-.25]),i.box(n.wood,[7,.1,.07],[34,.62,It.front-.25]);for(const[x,d]of[[-8.6,5.4],[-9.3,5.4]])i.pipe(x===-8.6?n.yellow:n.concrete,[[-19.5,d,x],[0,d,x],[19.5,d,x]],.3,24,10);for(const x of[-18.5,-4.5,6,19])i.beam(n.steel,[x,0,-8.95],[x,5,-8.95],.28),i.box(n.steel,[.3,.24,1.8],[x,5,-8.95]);i.put(n.coal,new Wt(2.7,2.2,9),[.5,1.1,-10.4]),i.box(n.gravel,[a,.24,4.2],[0,.06,Ot]);for(const x of[-.95,.95])i.box(n.steelDark,[a,.16,.16],[0,.32,Ot+x]);for(let x=Si.left+.6;x<Si.right;x+=1.35)i.box(n.wood,[.42,.12,3],[x,.22,Ot]);i.cyl(n.steel,5.4,5.4,7.6,[-12.5,3.8,-14],30),i.lathe(n.steelDark,[[5.5,7.6],[5,8.6],[3,9.6],[0,10]],[-12.5,0,-14],30);for(let x=0;x<15;x++){const d=x/15*Math.PI*2;i.beam(n.steelDark,[-12.5+Math.cos(d)*5.5,0,-14+Math.sin(d)*5.5],[-12.5+Math.cos(d)*5.5,8,-14+Math.sin(d)*5.5],.28)}for(let x=0;x<9;x++){const d=.35+x/9*2.5;i.box(n.lamp,[.8,1.7,.2],[-12.5+Math.cos(d)*5.45,2.2,-14+Math.sin(d)*5.45],[0,Math.PI/2-d,0])}const o=(x,d,m)=>{i.box(n.brick,[m*4.2,4.6,9],[x,2.3,d]);for(let v=0;v<m;v++){const S=x-m*4.2/2+v*4.2+2.1;i.beam(n.roof,[S-2.1,4.6,d],[S-2.1,7,d],.2),i.box(n.roof,[4.9,.25,9.3],[S,5.75,d],[0,0,-.52]),i.box(n.lamp,[.14,1.9,8.4],[S-2,5.65,d]);for(const M of[-.9,.9])i.box(n.lamp,[1,2,.12],[S+M,2.4,d+4.54])}};o(28.5,-14.5,4),o(-28.5,-14.5,4);for(const[x,d,m]of[[3,-16,27],[10,-16.5,31],[17.4,-16,26],[-4,-17,24]])i.cyl(n.brick,.85,1.5,m,[x,m/2,d],14),i.cyl(n.paper,.95,1,1.4,[x,m-3,d],14);t.add(i.build());const l=gu(11),c=new Rl({map:e.trees,color:"#b4c49c",alphaTest:.5,side:2}),u=[[],[],[],[]],h=[[-19.4,-19.4],[-7.6,-19.6],[-1,-19.8],[6.6,-19.6],[13.6,-19.7],[19.2,-19.4]];for(const x of[It.left+2.6,It.right-2.6])for(const d of[-8.4,-5.6,8.8])h.push([x,d]);h.push([It.left+3.6,15.8],[It.left+4,18.6]),h.push([It.right-1.8,3],[It.right-2.6,0],[It.right-1.6,-2.8]);for(let x=0;x<30;x++){const[d,m]=[(x%2?1:-1)*(40.5+l()*6),-17+x*1.55+l()*2];Math.abs(m-Ot)>2.6&&h.push([d,m])}h.forEach(([x,d],m)=>u[m%4].push([x+(l()-.5),d,6+l()*3.4]));const f=new zt;t.add(f);const p=[...u,...[0,1,2,3].map(x=>Array.from({length:7},(d,m)=>[-46+(m*4+x)*3.4+l()*2,34+l()*7,7+l()*4]))].map((x,d)=>{const m=d%4,v=new wn(1,1).translate(0,.485,0),S=v.attributes.uv;for(let y=0;y<4;y++)S.setX(y,(S.getX(y)+m)/4),v.attributes.normal.setXYZ(y,-.2,.75,.6);const M=new na(v,c,x.length),A=new nt;return x.forEach(([y,_,b],R)=>M.setMatrixAt(R,A.makeScale(b,b,b).setPosition(y,0,_))),M.castShadow=d<4,M.frustumCulled=!1,(d<4?t:f).add(M),v.attributes.position});return{group:t,front:f,faceCamera:x=>{for(const d of p){for(let m=0;m<4;m++){const v=m%2?.5:-.5;d.setX(m,v*Math.cos(x)),d.setZ(m,-v*Math.sin(x))}d.needsUpdate=!0}}}}const Xg={0:[[-3.95,-3.2,5,5.7],[2.65,3.4,4.95,5.7]],1:[[-3.15,-1.35,2.4,3.3],[-3.95,-3.35,5.05,5.7],[3.2,3.95,5.05,5.7]],2:[[-3.95,-1.7,4.75,5.75],[1.75,2.35,5.05,5.7]],3:[[-3.85,-2.95,4.95,5.7]]},Br=5,[dc,pc]=[512,288];function mc(n,e){const t=document.createElement("canvas");t.width=n*Br,t.height=e;const i=t.getContext("2d");return vu(t,()=>{const r=(c,u,h,f,p,g="left")=>{i.font=`800 ${f}px Archivo, "Segoe UI", Arial, sans-serif`,i.fillStyle=p,i.textAlign=g,i.fillText(c,u,h)},a=(c,u,h)=>{i.setTransform(1,0,0,1,c*n,0);const f=i.createLinearGradient(0,0,n,e);f.addColorStop(0,u),f.addColorStop(1,h),i.fillStyle=f,i.fillRect(0,0,n,e)};i.textBaseline="middle";const[o,l]=[n/2,e>n];a(0,"#0c2f3a","#17606c"),r("SCREENTIX",o,e*.4,42,"#ffffff","center"),i.fillStyle="#f0e500",i.fillRect(o-62,e*.4+34,124,8),r("● LIVE",o,e*.4+78,28,"#4fe3a1","center"),a(1,"#fff6df","#f6dfab"),r("MENU",26,48,50,"#7a2c1a"),[["Espresso","55"],["Latte","79"],["Svíčková","199"],["Kofola","45"]].forEach(([c,u],h)=>{const f=112+h*(l?72:44);r(c,26,f,30,"#2b2320"),r(u,n-26,f,30,"#c2412a","right")}),a(2,"#e5007e","#ff8a3c"),r("−30 %",o,e*.43,l?88:116,"#ffffff","center"),r("NEW 2026",o,e*.43+82,34,"#ffffff","center"),a(3,"#101a4a","#2b3fae"),r("HALL A",26,46,44,"#f0e500"),[["17:00","Keynote"],["18:30","Real-time UI"],["20:00","Cloud"],["21:00","Party"]].forEach(([c,u],h)=>{const f=110+h*(l?78:46);r(c,26,f,26,"#9db2ff"),r(u,108,f,26,"#ffffff")}),a(4,"#f0e500","#ffd000"),r("AHOJ!",o,e*.4,l?82:100,"#0c2f3a","center"),r("WELCOME",o,e*.4+76,36,"#0c2f3a","center"),i.setTransform(1,0,0,1,0,0)},"Š")}function qg(){const n=document.createElement("canvas");n.width=1024,n.height=600;const e=n.getContext("2d");return vu(n,()=>{e.fillStyle="#1d3a34",e.fillRect(0,0,1024,600),e.lineCap=e.lineJoin="round";const i=(u,h,f,p,g="#f2efe2")=>{e.font=`700 ${p}px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive`,e.fillStyle=g,e.fillText(u,h,f)},s=(u,...h)=>{e.strokeStyle=u,e.lineWidth=6,e.beginPath(),h.forEach(([f,p],g)=>g?e.lineTo(f,p):e.moveTo(f,p)),e.stroke()},r=(u,h,f,p,g)=>s(u,[h,f],[h+p,f+3],[h+p-2,f+g],[h+2,f+g-2],[h,f]),[a,o,l,c]=["#f2efe2","#7fc4ff","#ffe07a","#ff9fb4"];r(a,50,50,400,480),s(a,[50,120],[450,122]),i("logo",72,100,34,l);for(const u of[78,90,102])s(a,[395,u],[428,u]);r(o,80,150,340,170),s(o,[80,320],[190,215],[260,285],[320,240],[420,318]);for(const u of[80,200,320])r(c,u,355,100,90);for(const u of[475,500])s(a,[80,u],[u===475?400:310,u]);i("<template>",520,105,46,o),i('v-for="web"',560,170,40,l),i("</template>",520,232,46,o),["design","code","deploy"].forEach((u,h)=>{const f=330+h*86;r(a,530,f-42,200,60),i(u,556,f,36,h===2?c:a),h<2&&s(l,[630,f+22],[630,f+40],[618,f+30],[630,f+40],[642,f+30])}),s(a,[820,520],[815,430],[838,395],[856,425],[890,425],[908,395],[930,430],[925,520],[820,520]);for(const u of[852,892])s(a,[u,458],[u,464]);s(a,[925,510],[975,490],[965,440])})}function vu(n,e,t){var s;e();const i=new Vs(n);return i.colorSpace=Vt,i.anisotropy=8,i.wrapS=1e3,t&&((s=document.fonts)==null||s.load("800 40px Archivo",t).then(()=>{e(),i.needsUpdate=!0}).catch(()=>{})),i}function Yg(n){const e=new et().cyl(n.steelDark,.04,.05,.3,[0,.27,0],12).box(n.coal,[.54,.1,.52],[0,.45,.04]).box(n.coal,[.5,.56,.09],[0,.88,-.29],[-.08,0,0]).beam(n.steelDark,[0,.42,-.2],[0,.72,-.31],.07).build(),t=new et;for(let s=0;s<5;s++){const[r,a]=[Math.sin(s*1.2566)*.32,Math.cos(s*1.2566)*.32];t.beam(n.steelDark,[0,.13,0],[r,.09,a],.06).put(n.coal,new bt(.05,10,8),[r,.05,a])}e.add(t.build());const i=new et().box(n.rust,[.4,.5,.2],[0,.84,-.47]).box(n.yellow,[.25,.17,.06],[0,.76,-.59]).build();return e.add(i),{group:e,pack:i}}function Zg(n){const e=new zt,t=new et,i=(E,C,L,D=0)=>{const O=st[E]+.13;return t.place(C,O,L,D),new nt().makeRotationY(D).setPosition(C,O,L)},s={map:mc(pc,dc),faces:[]},r={map:mc(dc,pc),faces:[]},a=(E,C,L,D,O,H=0,N=0,I=0)=>{const X=new wn(L,D),V=X.attributes.uv;for(let J=0;J<V.count;J++)V.setX(J,(V.getX(J)*.998+.001+I)/Br);const Z=new nt().makeRotationFromEuler(new gn(H,N,0,"YXZ")).setPosition(...O);E.faces.push(X.applyMatrix4(C.clone().multiply(Z)))},o=(E,C,L,D)=>{const O=i(0,E,C,L);t.box(n.steelDark,[.82,.07,.5],[0,.035,0]),t.box(n.coal,[.74,1.95,.14],[0,1.04,0]);for(const H of[1,-1])t.box(n.pink,[.62,.06,.02],[0,.5,H*.071]),a(s,O,.63,1.12,[0,1.3,H*.074],0,H>0?0:Math.PI,D)};o(-3.58,5.35,.45,0),o(-2.3,2.3,.12,2);let l=i(0,1.95,2.25,-.08);t.box(n.coal,[2.02,1.18,.12],[0,1.78,0]);for(const E of[-.75,.75])t.beam(n.steelDark,[E,0,-.02],[E,1.3,-.02],.09),t.box(n.steelDark,[.12,.06,.7],[E,.03,0]);a(r,l,1.92,1.08,[0,1.78,.066],0,0,3),l=i(0,3.02,5.32,-.4);for(const E of[1,-1]){const C=-.17*E;t.box(n.coal,[.68,1.24,.06],[0,.64,E*.14],[C,0,0]),a(s,l,.56,.995,[0,.67,E*.172],-.17,E>0?0:Math.PI,4)}l=i(0,-3.45,-1.3,.25),t.cyl(n.steelDark,.05,.05,2.1,[0,1.05,-.06],12),t.cyl(n.steelDark,.3,.34,.07,[0,.035,-.06],20),t.box(n.coal,[1.26,.74,.08],[0,2.2,0]),a(r,l,1.18,.664,[0,2.2,.046],0,0,1);const c=(E,C,L,D,O,H,N=0,I=0)=>{const X=new bt(.5,10,8).scale(C,E,.03).translate(0,E/2,0),V=new nt().makeRotationY(L).multiply(new nt().makeRotationX(D)).setPosition(N,O,I);t.add(H,X,V)},u=(E,C,L)=>{t.cyl(L,E,E*.72,C,[0,C/2,0],20),t.cyl(n.coal,E*.88,E*.88,.02,[0,C,0],20)},h=(E,C,L,D)=>{i(1,E,C,E*3),u(.24*L,.38*L,D);for(let O=0;O<14;O++)c((.75+O%4*.13)*L,.17*L,O*2.4,.18+O/14*.85,.36*L,O%3?n.leaf:n.leafDark)},f=(E,C,L,D)=>{i(1,E,C,C),u(.27,.42,D),t.beam(n.wood,[0,.4,0],[.05,L,.02],.055);for(let O=0;O<16;O++)c(.42,.27,O*2.4,.55+O%3*.32,.75+O/16*(L-.7),O%4?n.leafDark:n.leaf,.04,.01)};f(-3.62,5.38,2.05,n.paper),h(3.58,5.38,1.05,n.teal),f(2.95,2.25,1.75,n.brick),h(-1.05,2.45,.8,n.paper),h(-3.55,1.8,1.15,n.brick),i(1,.45,4.05),t.cyl(n.rust,1.45,1.45,.02,[0,.01,0],40),t.cyl(n.cream,1.25,1.25,.024,[0,.014,0],40),t.cyl(n.teal,.85,.85,.028,[0,.018,0],40),i(1,-2.25,2.8,.06),t.box(n.teal,[1.75,.3,.8],[0,.3,0]),t.box(n.teal,[1.75,.62,.22],[0,.62,-.33],[-.12,0,0]);for(const E of[-.8,.8])t.box(n.teal,[.2,.36,.8],[E,.52,0]);for(const E of[-.34,.34])t.box(n.cream,[.64,.12,.6],[E,.5,.07]);t.box(n.yellow,[.38,.38,.13],[-.48,.74,-.08],[-.25,.2,.15]),t.box(n.rust,[.36,.36,.13],[.5,.73,-.08],[-.25,-.2,-.1]),i(1,-3.42,2.75),t.cyl(n.steelDark,.2,.22,.05,[0,.025,0],20),t.cyl(n.steelDark,.025,.025,1.6,[0,.82,0],8),t.cyl(n.lamp,.17,.29,.34,[0,1.72,0],24),i(1,1.75,2.3,-.05);for(const E of[-.72,.72])t.box(n.wood,[.06,1.9,.34],[E,.95,0]);[.1,.68,1.26,1.87].forEach((E,C)=>{if(t.box(n.wood,[1.5,.05,.34],[0,E,0]),C!==3)for(let L=0;L<11-C*2;L++){const D=.28+(L*7+C*5)%5*.035;t.box([n.rust,n.jacket,n.cream,n.teal,n.yellow,n.brick][(L*5+C)%6],[.075,D,.24],[-.62+L*.086,E+.03+D/2,0])}});for(const[E,C,L]of[[.48,.71,.5],[.36,1.29,.55],[-.35,1.9,.75],[.4,1.9,.55]]){t.cyl(n.paper,.13*L,.1*L,.2*L,[E,C+.1*L,0],14);for(let D=0;D<9;D++)c(.42*L,.13*L,D*2.4,.3+D/9*1.1,C+.18*L,D%2?n.leaf:n.leafDark,E,0)}for(const E of[-2.4,-.4,1.6]){i(1,E,6.03),t.box(n.wood,[1.25,.24,.26],[0,.72,0]);for(let C=0;C<9;C++){const L=-.52+C*.13;c(.34,.11,C*1.9,.35,.8,C%2?n.leaf:n.leafDark,L,0),t.put([n.blossom,n.signalRed,n.yellow][(C+Math.round(E))%3<0?0:(C+Math.round(E+3))%3],new bt(.065,10,8),[L+.03,1.06+C%3*.05,.03*(C%3-1)])}}i(2,-2.82,5.25),t.box(n.gravel,[2.2,.06,.95],[0,.03,0]),t.put(n.gravel,new Wt(.36,.34,18),[.78,.2,.05]),t.put(n.gravel,new Wt(.24,.22,18),[.92,.15,-.22]);for(const E of[.08,.46,.84])t.box(n.concrete,[.62,.05,.56],[-.75,E,-.05]);for(const E of[-1.02,-.48])for(const C of[-.29,.19])t.box(n.concrete,[.06,gc(E,C),.06],[E,gc(E,C)/2+.08,C]);t.box(n.brick,[.5,.33,.05],[-.75,.27,-.29]),t.box(n.brick,[.05,.33,.42],[-1.02,.27,-.05]),t.box(n.brick,[.3,.2,.05],[-.86,.58,-.29]);const p=(E,C)=>{t.box(n.hivis,[.14,.02,.14],[E,.07,C]),t.put(n.hivis,new Wt(.05,.17,14),[E,.16,C]),t.cyl(n.paper,.026,.034,.035,[E,.16,C],14)};for(const[E,C]of[[-.35,.36],[.1,.38],[.55,.36]])p(E,C);const g=E=>{for(const C of[-.14,.14]){E.box(n.coal,[.46,.13,.09],[0,.07,C]);for(const L of[-.23,.23])E.cyl(n.coal,.065,.065,.09,[L,.07,C],14,[Math.PI/2,0,0])}},x=new et().box(n.yellow,[.42,.15,.2],[.03,.2,0]).box(n.yellow,[.18,.18,.2],[-.12,.34,0]).box(n.screen,[.13,.11,.21],[-.11,.36,0]).cyl(n.steelDark,.014,.014,.13,[.14,.33,.05],8).box(n.steelDark,[.05,.2,.42],[.36,.13,0],[0,0,.15]);for(const E of[-.17,.17])x.beam(n.steelDark,[0,.12,E],[.34,.1,E],.03);g(x);const d=x.build();e.add(d);const m=(E,C,L,D)=>{const O=new et;g(O);const H=O.build(),N=new et().box(n.yellow,[.36,.15,.28],[-.06,.24,0]).box(n.yellow,[.16,.2,.13],[.06,.38,.07]).box(n.screen,[.12,.13,.135],[.085,.4,.07]).beam(n.yellow,[.08,.27,-.06],[.42,.62,-.06],.06).beam(n.yellow,[.42,.62,-.06],[.62,.3,-.06],.05).beam(n.steelDark,[.2,.27,-.06],[.33,.5,-.06],.03).box(n.steelDark,[.13,.13,.16],[.59,.24,-.06],[0,0,.5]).build();return H.add(N),H.position.set(E,st[2]+.13,C),H.rotation.y=L,H.scale.setScalar(D),e.add(H),N},v=[m(2.05,5.38,2.5,1.1),m(-1.35,2.75,-.6,1)],S=(E,C,L,D)=>{i(2,E,C),t.box(n.concrete,[.55,.12,.55],[0,.06,0]);const O=.09;for(const[X,V]of[[-O,-O],[O,-O],[O,O],[-O,O]])t.beam(n.yellow,[X,.1,V],[X,L,V],.03);const H=Math.round(L/.26);for(let X=0;X<H;X++){const[V,Z]=[.12+X/H*(L-.12),.12+(X+1)/H*(L-.12)],J=X%2?O:-O;for(const k of[-O,O])t.beam(n.yellow,[J,V,k],[-J,Z,k],.018).beam(n.yellow,[k,V,J],[k,Z,-J],.018)}const N=new et().box(n.steelDark,[.24,.08,.24],[0,.04,0]).box(n.paper,[.16,.2,.16],[.04,-.1,.17]).beam(n.yellow,[0,.05,0],[0,.45,0],.05);for(const X of[-.06,.06])N.beam(n.yellow,[-D*.38,.09,X],[D,.09,X],.025);N.beam(n.yellow,[-.05,.2,0],[D,.2,0],.025);for(let X=0;X<12;X++)N.beam(n.yellow,[X/12*D,X%2?.2:.09,0],[(X+1)/12*D,X%2?.09:.2,0],.016);N.beam(n.steelDark,[0,.45,0],[D*.75,.2,0],.012).beam(n.steelDark,[0,.45,0],[-D*.36,.1,0],.012),N.box(n.concrete,[.2,.26,.18],[-D*.34,-.03,0]),N.beam(n.steelDark,[D*.72,.08,0],[D*.72,-.62,0],.014).box(n.brick,[.24,.13,.16],[D*.72,-.68,0]);const I=N.build();return I.position.set(E,st[2]+.13+L,C),e.add(I),I},M=[S(2.35,2.35,2.35,1.25),S(-3.72,5.5,1.75,.95)],A=[],y=(E,C,L,D,O,H)=>{const N=D*.586,I=i(3,E,C,L);t.box(n.wood,[D+.12,N+.12,.06],[0,O,0]),t.box(n.wood,[D*.8,.04,.12],[0,O-N/2-.05,.07]);for(const[X,V]of[n.paper,n.codeA,n.yellow,n.blossom].entries())t.box(V,[.09,.025,.025],[-D*.25+X*.14,O-N/2-.02,.09]);if(H)for(const X of[-1,1]){t.beam(n.wood,[X*(D/2+.08),.08,0],[X*(D/2+.08),O+N/2+.05,0],.07),t.box(n.wood,[.08,.06,.62],[X*(D/2+.08),.09,0]);for(const V of[-.26,.26])t.put(n.coal,new bt(.045,10,8),[X*(D/2+.08),.045,V])}A.push(new wn(D,N).applyMatrix4(I.multiply(new nt().makeTranslation(0,O,.034))))};y(-2.35,2.62,.16,1.85,1.5,!0),y(2.2,2.45,-.12,1.3,1.45,!0);for(const E of[0,Math.PI])y(-3.4+Math.sin(.5+E)*.05,5.32+Math.cos(.5+E)*.05,.5+E,.82,.86,!1);i(3,-3.4,5.32,.5);for(const E of[-.36,.36])for(const C of[-.2,.2])t.beam(n.wood,[E,0,C],[E,.65,0],.05);e.add(t.build());const _=[],b=(E,C)=>{const L=new En({map:C});return _.push(L),e.add(new Et(Lo(E),L)),E.forEach(D=>D.dispose()),L};b(s.faces,s.map),b(r.faces,r.map);const R=b(A,qg());return{group:e,update(E,C){const[L,D]=[Math.floor(E/4),E/4%1],O=Math.min(1,D/.13),H=(L+O*O*(3-2*O))%Br;s.map.offset.x=r.map.offset.x=H/Br;for(const I of _)I.color.setScalar(.94);R.color.setScalar(.86-C*.42);const N=Math.sin(E*.55);d.position.set(-2.75+N*.28,st[2]+.19,5.27+Math.sin(E*9)*.002),v.forEach((I,X)=>I.rotation.y=Math.sin(E*.4+X*2)*.8),M.forEach((I,X)=>I.rotation.y=X?-.3+Math.sin(E*.23)*.55:3.6+Math.sin(E*.19+1)*.6)}}}const gc=(n,e)=>n>-.6&&e<0?.95:.76,Ts=new U;function hn(n,e,t,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ts.copy(e),Ts[i]=0,Ts.normalize();const c=.5*a/(a+o),u=1-Ts.angleTo(n)/l;return Math.sign(Ts[t])===1?u*c:o/(a+o)+c+c*(1-u)}class Io extends Tn{constructor(e=1,t=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new U,c=new U,u=new U(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=h.length/6,x=new U,d=.5/a;for(let m=0,v=0;m<h.length;m+=3,v+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/g)){case 0:x.set(1,0,0),p[v+0]=hn(x,c,"z","y",r,i),p[v+1]=1-hn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),p[v+0]=1-hn(x,c,"z","y",r,i),p[v+1]=1-hn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),p[v+0]=1-hn(x,c,"x","z",r,e),p[v+1]=hn(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),p[v+0]=1-hn(x,c,"x","z",r,e),p[v+1]=1-hn(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),p[v+0]=1-hn(x,c,"x","y",r,e),p[v+1]=1-hn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),p[v+0]=hn(x,c,"x","y",r,e),p[v+1]=1-hn(x,c,"y","x",r,t);break}}static fromJSON(e){return new Io(e.width,e.height,e.depth,e.segments,e.radius)}}const Pt=.04,[zr,Gr]=[16.25,6.55],Ka=.4,Ki=.034,uo=.021,Mu=.14,Su=(()=>{const n=[],e=(t,i,s,r,a=[])=>{r.forEach((o,l)=>{const c=a[l]??1;n.push({x:t,y:i,w:c,label:o,tinted:s}),t+=c})};return e(0,0,!0,["ESC"]),e(2,0,!1,["F1","F2","F3","F4"]),e(6.5,0,!0,["F5","F6","F7","F8"]),e(11,0,!1,["F9","F10","F11","F12"]),e(15.25,0,!0,["DEL"]),e(0,1.3,!1,["~\n`",`!
1`,`@
2`,`#
3`,`$
4`,`%
5`,`^
6`,`&
7`,`*
8`,`(
9`,`)
0`,`_
-`,`+
=`]),e(13,1.3,!0,["BACKSPACE"],[2]),e(0,2.3,!0,["TAB"],[1.5]),e(1.5,2.3,!1,[..."QWERTYUIOP",`{
[`,`}
]`,`|
\\`],[...Array(12).fill(1),1.5]),e(0,3.3,!0,["CAPS LOCK"],[1.75]),e(1.75,3.3,!1,[..."ASDFGHJKL",`:
;`,`"
'`]),e(12.75,3.3,!0,["ENTER"],[2.25]),e(0,4.3,!0,["SHIFT"],[2.25]),e(2.25,4.3,!1,[..."ZXCVBNM",`<
,`,`>
.`,`?
/`]),e(12.25,4.3,!0,["SHIFT"],[1.75]),e(0,5.3,!0,["CTRL","WIN","ALT"],[1.25,1.25,1.25]),e(3.75,5.3,!1,[""],[6.25]),e(10,5.3,!0,["ALT","FN","CTRL"]),["HOME","END","PGUP","PGDN"].forEach((t,i)=>e(15.25,1.3+i,!0,[t])),e(14.25,4.55,!0,["▲"]),e(13.25,5.55,!0,["◀","▼","▶"]),n})();function Kg(){var r;const e=document.createElement("canvas");e.width=zr*88,e.height=Gr*88;const t=e.getContext("2d"),i=()=>{t.textAlign="center",t.textBaseline="middle";for(const{x:a,y:o,w:l,label:c,tinted:u}of Su){const[h,f,p]=[a*88,o*88,l*88],g=t.createLinearGradient(0,f,0,f+88);g.addColorStop(.1,u?"#6d8fa6":"#e6e1de"),g.addColorStop(.9,u?"#86a8bd":"#f8f5f2"),t.fillStyle=g,t.fillRect(h,f,p,88),t.fillStyle=u?"#f6f8f9":"#6590bd";const x=c.split(`
`),d=x.length>1?23:c.length===1?38:c.length>3&&l<1.2?18:21;t.font=`600 ${d}px Archivo, "Segoe UI", Arial, sans-serif`,x.forEach((m,v)=>t.fillText(m,h+p/2,f+88*(.5+(v-(x.length-1)/2)*.27),p*.72))}};i();const s=new Vs(e);return s.colorSpace=Vt,s.anisotropy=8,(r=document.fonts)==null||r.load("600 40px Archivo","Q").then(()=>{i(),s.needsUpdate=!0}).catch(()=>{}),s}function Jg(n){const[e,t]=[(n/2-.03)*Pt,.47*Pt],i=Mu*Pt,[s,r]=[e-i,t-i],a=[[-e,-t],[e,-t],[e,t],[-e,t]],o=[[-s,-r],[s,-r],[s,r],[-s,r]],l=[];for(let u=0;u<4;u++){const h=(u+1)%4,[f,p,g,x]=[[a[u][0],0,a[u][1]],[a[h][0],0,a[h][1]],[o[h][0],uo,o[h][1]],[o[u][0],uo,o[u][1]]];l.push(...f,...g,...p,...f,...x,...g)}const c=new Ct;return c.setAttribute("position",new ft(l,3)),c.computeVertexNormals(),c}function $g(n){const e=new Fr({color:"#d9d4d0",roughness:.55}),t=new Fr({color:"#587a91",roughness:.55}),[i,s]=[-zr/2*Pt,-Gr/2*Pt],r=new et;r.put(n.paper,new Io((zr+Ka*2)*Pt,Ki,(Gr+Ka*2)*Pt,3,.01),[0,Ki/2,0]);for(const[f,p,g,x]of[[0,0,1,1],[2,0,4,1],[6.5,0,4,1],[11,0,4,1],[15.25,0,1,1],[0,1.3,15,3],[0,4.3,14,1],[0,5.3,13,1],[15.25,1.3,1,4],[14.25,4.55,1,1],[13.25,5.55,3,1]])r.box(n.coal,[(g+.06)*Pt,.004,(x+.06)*Pt],[i+(f+g/2)*Pt,Ki,s+(p+x/2)*Pt]);const a=[];for(const f of Su){const[p,g]=[i+(f.x+f.w/2)*Pt,s+(f.y+.5)*Pt];r.put(f.tinted?t:e,Jg(f.w),[p,Ki+.002,g]);const x=.03+Mu,d=new wn((f.w-x*2)*Pt,(1-x*2)*Pt).rotateX(-Math.PI/2),{position:m,uv:v}=d.attributes;for(let S=0;S<v.count;S++)v.setXY(S,(f.x+f.w/2+m.getX(S)/Pt)/zr,1-(f.y+.5+m.getZ(S)/Pt)/Gr);a.push(d.translate(p,Ki+.002+uo,g))}for(const f of[1.55,1.95,2.35])r.box(n.signalGreen,[.09*Pt,.003,.09*Pt],[i+15.12*Pt,Ki+.002,s+f*Pt]);const o=r.build(),l=new Et(Lo(a),new Fr({map:Kg(),roughness:.5}));l.receiveShadow=!0,o.add(l),o.rotation.x=.08,o.position.y=.012;const c=s-Ka*Pt,u=i+2.6*Pt,h=new et().box(n.coal,[.05,.026,.02],[i+.05,.013,c+.03]).box(n.coal,[.05,.026,.02],[-i-.05,.013,c+.03]).box(n.paper,[.03,.014,.04],[u,.04,c-.015]).pipe(n.paper,[[u,.04,c-.03],[u+.01,.02,c-.1],[u-.07,.008,c-.2],[u-.04,.008,c-.33],[u-.04,-.03,c-.4],[u-.04,-.4,c-.39]],.006,24,8).build();return h.add(o),h}const Qg={experience:[5.45,7],projects:[2,15.5],skills:[15.8,7],contact:[-18.4,6.5]},_c=[27,11],Pr=[-24.5,12.5],yu=[{at:[19.7,14.9],via:{experience:_c,skills:_c,contact:Pr}},{at:[8.9,10.2],via:{projects:[-1,11.5],contact:[-1,9]}},{at:[-12.2,10.2],via:{projects:[-6,11.5]}},{at:[-22.3,16],via:{experience:Pr,contact:Pr,skills:Pr}},{at:[6.6,-7.4],via:{experience:[8,-3],projects:[26,-4],skills:[26,-6],contact:[-6,-10]}}],$r=["experience","projects","skills","contact"],ws=1.9,As=.4,xc=.28,vc=128;function jg(n){var r;const e=document.createElement("canvas");e.width=1024,e.height=vc*$r.length;const t=e.getContext("2d"),i=()=>{t.fillStyle="#fbf5e2",t.fillRect(0,0,e.width,e.height),t.fillStyle="#10222b",t.textAlign="center",t.textBaseline="middle",t.font='800 66px Archivo, "Segoe UI", Arial, sans-serif',["en","cs"].forEach((a,o)=>$r.forEach((l,c)=>t.fillText(n[a][l],o*512+256,(c+.53)*vc,370)))};i();const s=new Vs(e);return s.colorSpace=Vt,s.anisotropy=8,(r=document.fonts)==null||r.load("800 66px Archivo","Žk").then(()=>{i(),s.needsUpdate=!0}).catch(()=>{}),s}function e_(n,e){const t=new et,i=jg(e),s=new En({map:i}),[r,a]=[new Xe("#f4ecd8"),new Xe("#a89a7c")],o=[],l=[],c=[],u=[[0,-As/2],[ws-xc,-As/2],[ws,0],[ws-xc,As/2],[0,As/2]],h=new Eo(u.map(([g,x])=>new ce(g,x)));for(const{at:[g,x],via:d}of yu)t.place(g,0,x),t.cyl(n.concrete,.24,.3,.24,[0,.12,0],8),t.cyl(n.steelDark,.075,.09,3.4,[0,1.7,0],8),t.put(n.signalRed,new bt(.13,8,6),[0,3.45,0]),$r.forEach((m,v)=>{const S=(d==null?void 0:d[m])??Qg[m],M=Math.atan2(-(S[1]-x),S[0]-g),A=3.12-v*.45;t.place(g,A,x,M),t.put(n.steelDark,new ia(h,{depth:.06,bevelEnabled:!1}),[0,0,-.03]);const y=new nt().makeRotationY(M).setPosition(g,A,x);for(const _ of[1,-1]){const b=new U(0,0,_).transformDirection(y);for(let R=1;R<u.length-1;R++)for(const E of _>0?[0,R,R+1]:[0,R+1,R]){const[C,L]=u[E];o.push(...new U(C,L*.88,_*.034).applyMatrix4(y).toArray()),l.push(...b.toArray());const D=_>0?C/ws:1-C/ws;c.push(D/2,1-(v+.5-L/As*.96)/$r.length)}}});const f=t.build(),p=new Ct;return p.setAttribute("position",new ft(o,3)),p.setAttribute("normal",new ft(l,3)),p.setAttribute("uv",new ft(c,2)),f.add(new Et(p,s)),{group:f,setLanguage(g){i.offset.x=g==="cs"?.5:0},setNight(g){s.color.copy(r).lerp(a,g)}}}const t_=yu.map(({at:[n,e]})=>[n,e,.2]),In=4,Ja=n=>n===In?.72:st[n],fn=.36,$a=1.78,Mc={x:21.8,z:17.4},Qr={x:19.4,z:16.4},Ji={x:5.3,z:2.6},Dr=[4.62,5.98,2.12,3.18],Sc=2.85,yi=[32.6,17.6],yn=[-18.4,5.5],ci=[2.9,5.25],bu=[[23.3,19.6,-.3],[-1.7,7.1,.6],[16.8,5.2,.2],[-25.6,5.6,.3]],yc=[Fn+bn[bn.length-1]-2.7,Fn+9.3],bc=yt.front+yt.tread*yt.steps,Qa=[[.15,1.85,2.2,5.2],[-8.6,-6.1,3.3,5.1],[31.4,36.8,5,6.4],[-15.4,-12.7,.9,3.1],[7.6,24,-1.9,2.5],[-36.2,-29.8,-3.2,3.2],[-21.2,-18.8,-1.2,1.2],[-29.3,-27.4,-2.9,-2.1],[-29.3,-27.4,2.1,2.9],[20.1,36.9,-19,-10],[-36.9,-20.1,-19,-10],[-30.4,-26.7,6.3,8.1],[19.7,21.3,6.1,7.5],[27.1,29.3,-2.6,4.1],[-36.4,-34.4,5,7.1],[yc[0],yc[1],11.2,13.8],[yi[0]-1.6,yi[0]+1.6,yi[1]-1.3,yi[1]+1.1],[yn[0]-.6,yn[0]+.6,yn[1]-.6,yn[1]+.6],[yt.right-.1,yt.right,yt.edge,bc],[yt.left,yt.left+.1,yt.front,bc],[-9.1,-6.9,19.5,20.3],[4.9,7.1,19.5,20.3]],ja=[[0,0,3.55],[1,lo,1.35],[-3.5,3.5,.25],[3.5,3.5,.25],[-3.5,-3.5,.25],[3.5,-3.5,.25],[-7.2,-6,2.1],[-9,.4,.25],[-9,2,.25],[15.8,-7,1.7],[-12.5,-14,5.7],[-22.3,2.3,.35],[-17.7,2.3,.35],[-22.3,-2.3,.35],[-17.7,-2.3,.35],[3,-16,1.6],[10,-16.5,1.6],[17.4,-16,1.6],[-4,-17,1.6],[.5,-10.4,2.6],[An+.9,3.1,.3],[24,Ot+3.1,.15],[30,Ot-3.1,.15],[Qr.x,Qr.z,.01],...Mi.x.map(n=>[n,Mi.z,.12]),...bu.map(([n,e])=>[n,e,.32]),...t_,[-24.5,6,.32],[2.9,6.8,.32],[24.9,5,.32]],n_=[[-5.25,yt.left,-5.25,5.25,.7],[yt.left,5.25,-5.25,yt.back,.7],[yt.left,yt.right,yt.back,yt.front,yt.height],...Array.from({length:yt.steps},(n,e)=>{const t=yt.front+yt.tread*e;return[yt.left,yt.right,t,t+yt.tread,yt.height*(1-(e+1)/(yt.steps+1))]}),[7,24.6,-2.7,2.7,.6],[An-3.2,An+3.2,-3.2,3.2,.4],[24.5,29.5,10.2,14.8,.38],[It.left,It.right,10.4,14.6,.18]],Kn=(n,e,[t,i,s,r],a=0)=>n>t-a&&n<i+a&&e>s-a&&e<r+a;function Lr(n,e,t){for(const[i,s,r,a]of e){if(!Kn(n.x,n.z,[i,s,r,a],fn))continue;const o=[n.x-i+fn,s+fn-n.x,n.z-r+fn,a+fn-n.z],l=o.indexOf(Math.min(...o));l===0?n.x=i-fn:l===1?n.x=s+fn:l===2?n.z=r-fn:n.z=a+fn}for(const[i,s,r]of t){const a=n.x-i,o=n.z-s,l=Math.hypot(a,o);l>=r+fn||l===0||(n.x=i+a/l*(r+fn),n.z=s+o/l*(r+fn))}}function i_(n,e){const[t,i]=yi;e.place(t,0,i,-.25),e.box(n.brick,[3,2.6,2.2],[0,1.3,-.1]),e.box(n.steelDark,[1.9,1.05,.1],[0,1.65,1.02]),e.box(n.lamp,[1.7,.9,.06],[0,1.65,1.08]),e.box(n.wood,[2.3,.1,.5],[0,1.05,1.2]);for(let s=0;s<5;s++)e.box(n.paper,[.44,.02,.58],[.55,1.11+s*.024,1.2],[0,s*.09,0]);e.box(n.roof,[3.5,.22,2.9],[0,2.7,.05]),e.box(n.paper,[1.15,1.5,.12],[0,3.6,.2]),e.box(n.teal,[.36,.4,.03],[-.28,3.98,.28]);for(let s=0;s<6;s++)e.box(n.steelDark,[s<2?.42:.85,.055,.03],[s<2?.22:0,4.08-s*.15-(s>1?.08:0),.28]);e.place(yn[0],0,yn[1]),e.box(n.signalRed,[1.15,.24,1.15],[0,.12,0]),e.box(n.signalRed,[1.2,.34,1.2],[0,2.62,0]),e.box(n.signalRed,[.9,.16,.9],[0,2.86,0]);for(const s of[-.5,.5])for(const r of[-.5,.5])e.box(n.signalRed,[.12,2.4,.12],[s,1.3,r]);for(const[s,r,a,o]of[[.9,.04,0,-.5],[.04,.9,-.5,0],[.04,.9,.5,0]])e.box(n.lamp,[s,2,r],[a,1.4,o]);e.box(n.steelDark,[.4,.6,.2],[0,1.45,-.36]),e.beam(n.paper,[-.12,1.3,-.22],[-.12,1.65,-.22],.07),e.place(ci[0],st[2]+.13,ci[1]),e.cyl(n.teal,.3,.3,.8,[0,.4,0],14),e.cyl(n.steelDark,.32,.32,.05,[0,.55,0],14);for(const s of[-8,6]){e.place(s,0,19.9),e.box(n.wood,[2,.1,.55],[0,.55,0]),e.box(n.wood,[2,.45,.08],[0,.95,.3],[.15,0,0]);for(const r of[-.8,.8])e.box(n.steelDark,[.1,.55,.5],[r,.27,0])}e.place(0,0,0)}function s_(n,e){const t=new Et(new Wt(.2,.34,4).rotateX(Math.PI),n.markerGlow);t.visible=!1;const i=new et().box(n.gold,[.13,.13,1.1],[0,0,.58]).box(n.paper,[.135,.135,.05],[0,0,.08]).box(n.skin,[.12,.06,.2],[0,-.01,-.06]).box(n.skin,[.04,.05,.1],[-.075,-.01,-.02],[0,.5,0]).build(!1);i.visible=!1;const s={x:Mc.x,z:Mc.z};let r="ground",a=.1,o=0,l=!1,c={x:0,z:0};const u={yaw:.95,pitch:0};let h=null,f=0,p=0,g=0,x={x:0,y:0,run:!1,turn:0},d=null,m=0,v=null,S=In,M=null;const A=new Lt(Ja(In),.55);let y=0,_=0,b=null;const R={x:Qr.x,y:.1,z:Qr.z,turn:.2,pace:0,stride:0,reach:0,following:!1},E=k=>{const ae=.9*Ut.smoothstep(k,0,1);return[-14.1+10.3*ae,1.2+16.7*ae,2-1.5*ae]},C=k=>S===k&&Math.abs(A.value-Ja(k))<.06,L=(k,ae)=>n_.reduce((z,K)=>Kn(k,ae,K)?Math.max(z,K[4]):z,.08),D={0:[[-1.9,3.2,.3]],1:[],2:[[-2.75,3.5,.3],[-1.85,3.7,.3],[ci[0],ci[1],.3]],3:[[-1.2,3.05,.3],[3.3,4.7,.3]]},O=(k,ae)=>{b={t:0,from:[s.x,a,s.z],to:k,area:ae},c={x:0,z:0}},H=(k,ae,z,K=s,se=a+$a)=>{const[ve,oe]=[k-K.x,z-K.z];h={yaw:Math.atan2(-ve,-oe),pitch:Math.atan2(ae-se,Math.hypot(ve,oe))}},N=()=>{h={yaw:u.yaw,pitch:0}},I=({section:k,index:ae})=>{if(k==="experience")return{area:ae,x:1.15,z:5.6,at:[.35,st[ae]+1.5,3.4]};const z=k==="projects"?Fn+bn[ae]:k==="skills"?Ei[ae]:yn[0];return k==="projects"?{area:"ground",x:z,z:r!=="ground"||s.z>Ot?17.6:ae===1?10:7.4,at:[z,2.6,Ot]}:k==="skills"?{area:"ground",x:z,z:8.5,at:[z,6.4,0]}:{area:"ground",x:z,z:yn[1]+2.1,at:[z,1.6,yn[1]]}},X=()=>{r="lift",M={to:"buttons",left:.9}},V=(k,ae)=>{let z=0,K=0,se=x.run?8.2:4.7;if(d){const Fe=d.x-s.x,re=d.z-s.z,be=Math.hypot(Fe,re);be>.15&&([z,K]=[Fe/be,re/be],se=Math.min(5,be*5))}else{const Fe=Math.max(1,Math.hypot(x.x,x.y)),[re,be]=[x.x/Fe,x.y/Fe];z=Math.cos(ae)*re-Math.sin(ae)*be,K=-Math.sin(ae)*re-Math.cos(ae)*be}(typeof r=="number"||r==="lift")&&(se=Math.min(se,4));const ve=1-Math.exp(-k*13);c.x+=(z*se-c.x)*ve,c.z+=(K*se-c.z)*ve;const oe={x:s.x+c.x*k,z:s.z+c.z*k};if(r==="ground"){oe.x=Ut.clamp(oe.x,It.left+.8,It.right-.8),oe.z=Ut.clamp(oe.z,It.back+.8,It.front-.8);const Fe=C(In)?[]:[[4.6,6,2,3.2]];for(let re=0;re<2;re++)Lr(oe,[...Qa,...Fe],ja);Object.assign(s,oe),C(In)&&Kn(s.x,s.z,Dr)&&X()}else{const Fe=r==="lift"?S:r,re=C(Fe),be=(We,te)=>r==="lift"&&(!re||Fe===In)?Kn(We,te,Dr)||re&&We>4.4:Kn(We,te,[-4.02,4.02,2.75,5.7])||Fe===0&&Kn(We,te,[-4.02,-2.75,-.4,2.8])||re&&Kn(We,te,[3,5.98,2.12,3.18]);r==="lift"&&oe.z<Sc&&(oe.z=Math.min(Sc,Math.max(oe.z,s.z)+k*1.6)),Fe!==In&&Lr(oe,[[-1.05,.3,2.4,4.25],...Xg[Fe]],[[pn[0],pn[1],.4],[3.5,3.5,.2],[-3.5,3.5,.2],...D[Fe]]),be(oe.x,s.z)?s.x=oe.x:c.x=0,be(s.x,oe.z)?s.z=oe.z:c.z=0,r==="lift"?re&&!Kn(s.x,s.z,Dr)&&(r=Fe===In?"ground":Fe):re&&Kn(s.x,s.z,Dr)&&X()}const Ce=r==="ground"?L(s.x,s.z):r==="lift"?A.value+.1:st[r]+.13;l?(o-=24*k,a+=o*k,a<=Ce&&o<0&&(a=Ce,l=!1)):a=r==="lift"?Ce:a+(Ce-a)*Math.min(1,k*16)},Z=k=>{if(b||r==="trolley")return null;const ae=[],z=(K,se,ve,oe=0)=>{const[Ce,Fe]=[se[0]-s.x,se[2]-s.z],re=Math.hypot(Ce,Fe),be=re<.6?1:(-Math.sin(u.yaw)*Ce-Math.cos(u.yaw)*Fe)/re;re<ve&&be>.35&&ae.push({act:K,at:se,score:re+(1-be)*5+oe})};if(r==="lift")return C(S)?{act:{kind:"lift",floor:S},at:[Ji.x,-9,Ji.z]}:null;if(z({kind:"egg",egg:"cat"},[R.x,R.y+1.75,R.z],2.6,R.following?1.5:-1),r==="ground"){if(Math.abs(s.z-Ot)<5.6){const K=Ot+Math.sign(s.z-Ot)*1.3;bn.forEach((se,ve)=>z({kind:"stop",section:"projects",index:ve},[Fn+se,4.9,K],4.2)),z({kind:"egg",egg:"whistle"},[Fn+5.6,4.7,K],4,.4)}Ei.forEach((K,se)=>z({kind:"stop",section:"skills",index:se},[K,3.9,2.4],6.6)),z({kind:"stop",section:"contact",index:0},[yn[0],3.4,yn[1]],3),z({kind:"egg",egg:"permon"},[An+.9,2.5,3.1],2.8),z({kind:"cv"},[yi[0],3.2,yi[1]+1.2],3.4),bu.forEach(([K,se],ve)=>z({kind:"talk",index:ve},[K,2.6,se],2.8)),y===0&&z({kind:"trolley",up:!0},[-14.1,3.1,2],3.6)}else{const K=r;z({kind:"stop",section:"experience",index:K},[pn[0],st[K]+2.7,pn[1]],3),K===2&&z({kind:"egg",egg:"duck"},[ci[0],st[2]+1.9,ci[1]],2.2),K===0&&(y===1&&z({kind:"trolley",up:!1},[-4.6,st[0]+2.2,.65],2.4),k&&ae.push({act:{kind:"egg",egg:"ufo"},at:[24,32.5,-9],score:9}))}return ae.sort((K,se)=>K.score-se.score)[0]??null},J=k=>{if(R.pace=0,m>0){const ue=(1.3/(Math.hypot(R.x-s.x,R.z-s.z)||1)-1)*(1-Math.exp(-k*8));R.x+=(R.x-s.x)*ue,R.z+=(R.z-s.z)*ue;return}if(!R.following)return;const ae=r==="lift"||r==="trolley"||b!==null,z=Math.hypot(c.x,c.z),K=z>.6,[se,ve]=K?[c.x/z,c.z/z]:[-Math.sin(u.yaw),-Math.cos(u.yaw)],[oe,Ce]=[R.x-s.x,R.z-s.z],Fe=Math.hypot(oe,Ce),re={x:R.x,z:R.z};if(ae)Object.assign(re,{x:s.x-se*.35,z:s.z-ve*.35});else if(K){const _e=oe*-ve+Ce*se<0?-1:1,[ue,He]=oe*se+Ce*ve>-.4*Fe?[1.5,.8]:[.5,2];Object.assign(re,{x:s.x-ve*_e*ue-se*He,z:s.z+se*_e*ue-ve*He})}else Fe>2.6&&Object.assign(re,{x:s.x+oe/Fe*1.9,z:s.z+Ce/Fe*1.9});r==="ground"?Lr(re,Qa,ja):typeof r=="number"&&Object.assign(re,{x:Ut.clamp(re.x,-3.8,3.8),z:Ut.clamp(re.z,4.5,5.6)});const[be,We]=[re.x-R.x,re.z-R.z],te=Math.hypot(be,We);if(ae||te>9||Math.abs(a-R.y)>2.5){Object.assign(R,{...re,y:ae?a:R.y}),Math.abs(a-R.y)>1&&(R.y=a);return}R.y+=((r==="ground"?L(R.x,R.z):st[r]+.13)-R.y)*Math.min(1,k*14);const ge=(_e,ue)=>{R.turn+=(Ut.euclideanModulo(_e-R.turn+Math.PI,Math.PI*2)-Math.PI)*(1-Math.exp(-k*ue))};if(te<.5)return ge(Math.atan2(s.x-R.x,s.z-R.z),3);const he=Math.min(te,Math.max(3,z*1.35,te*3.2)*k);R.x+=be/te*he,R.z+=We/te*he,r==="ground"&&Lr(R,Qa,ja),ge(Math.atan2(be,We),10),R.pace=he/k};return{marker:t,arm:i,look:u,at:s,cat:R,get y(){return a},get area(){return r},get action(){return(v==null?void 0:v.act)??null},get liftFloor(){return S},get lift(){return A.value},get trolley(){return E(y)},get x(){return s.x},get z(){return s.z},get talking(){return d&&typeof r=="number"?r:null},see(k){const ae=e?0:1,z=Math.sin(f*5.2)*.012;k.position.set(s.x,a+$a+ae*(Math.abs(Math.sin(p))*.075*g+z)-m*.25,s.z),k.rotation.set(u.pitch+ae*z*.5,u.yaw,ae*Math.sin(p)*.007*g,"YXZ")},turn(k,ae){h&&(m>0||Math.abs(k)+Math.abs(ae)<.008)||(h=null,(M==null?void 0:M.to)==="buttons"&&(M=null),u.yaw+=k,u.pitch=Ut.clamp(u.pitch+ae,-1.2,1.25))},setInput(k,ae,z,K=0){x={x:k,y:ae,run:z,turn:K}},jump(){l||b||d||r==="trolley"||r==="lift"||(l=!0,o=7.6)},sendLift(k){return r==="lift"&&C(S)&&k!==S?(S=k,M={to:"exit",left:.55},!0):!1},rideTrolley(k){const[ae,z,K]=E(k?0:1);O([ae,z+.35,K],"trolley"),_=k?1:-1,h={yaw:k?-Math.PI/2:Math.PI/2,pitch:k?.12:-.2}},pet(){m=1.3,R.following=!0;const k=Math.hypot(R.x-s.x,R.z-s.z)||1;H(s.x+(R.x-s.x)/k*1.3,R.y+1.25,s.z+(R.z-s.z)/k*1.3),R.turn=Math.atan2(s.x-R.x,s.z-R.z)},visit(k,ae=!1){if(!k&&d&&N(),d=null,!k)return;const z=I(k);if(ae&&r===z.area)return d={x:s.x,z:s.z},H(...z.at);b=null;const K=Math.hypot(z.x-s.x,z.z-s.z)>6||r==="ground"&&s.z>Ot!=z.z>Ot;(r!==z.area||K)&&(r=z.area,Object.assign(s,{x:z.x,z:z.z}),a=r==="ground"?L(s.x,s.z):st[r]+.13,l=!1,_=0,y>0&&(y=r===0?1:0),typeof r=="number"&&(S=r,A.set(st[r])),R.following&&Object.assign(R,r==="ground"?{x:s.x+.9,y:a,z:s.z+1.6}:{x:s.x+1.5,y:a,z:s.z})),d=z,H(...z.at,z,(typeof r=="number"?st[r]+.13:L(z.x,z.z))+$a)},update(k,ae){if(f+=k,m>0&&m<=k&&N(),m=Math.max(0,m-k),A.to(Ja(S),k),b){b.t=Math.min(1,b.t+k/.5);const[se,ve,oe]=[b.t,b.from,b.to];s.x=ve[0]+(oe[0]-ve[0])*se,s.z=ve[2]+(oe[2]-ve[2])*se,a=ve[1]+(oe[1]-ve[1])*se+Math.sin(se*Math.PI)*1.1,se===1&&(r=b.area,b=null)}else if(r==="trolley"){y=Ut.clamp(y+_*k/6.5,0,1);const[se,ve,oe]=E(y);Object.assign(s,{x:se,z:oe}),a=ve+.35,_>0&&y===1?(O([-3.1,st[0]+.13,.7],0),h={yaw:-2.5,pitch:-.05}):_<0&&y===0&&O([-14.1,.08,4.2],"ground")}else m===0||d?V(k,u.yaw):c={x:0,z:0};const z=r==="ground"?In:typeof r=="number"?r:null;if(z!==null&&Math.hypot(s.x-Ji.x,s.z-Ji.z)<5.5&&(S=z),r!=="trolley"&&!b&&y>0&&r!==0&&(y=Math.max(0,y-k/5)),M&&(M.left-=k,r!=="lift"?M=null:M.to==="buttons"?H(Ji.x,A.value+oo.height,Ji.z-oo.depth):M.left<=0&&(h={yaw:S===In?Math.PI:Math.PI/2,pitch:-.05}),M&&M.left<=0&&(M=null)),x.turn&&this.turn(-x.turn*k*2.1,0),h){const se=e?1:1-Math.exp(-k*5);u.yaw+=(Ut.euclideanModulo(h.yaw-u.yaw+Math.PI,Math.PI*2)-Math.PI)*se,u.pitch+=(h.pitch-u.pitch)*se,!d&&m===0&&r!=="trolley"&&Math.abs(h.pitch-u.pitch)<.01&&(h=null)}const K=l||b||r==="trolley"?0:Math.hypot(c.x,c.z);p+=K*k*1.9,g+=(Math.min(1,K/4)-g)*Math.min(1,k*9),i.visible=m>0,i.position.set(.1,-.75+Math.min(1,m*4,(1.3-m)*5)*.83,-1.02+Math.sin(f*11)*.08),i.rotation.set(.42,.34,0),J(k),R.reach+=(Math.min(1,R.pace/7)*.45+(R.pace>.3?.35:0)-R.reach)*Math.min(1,k*10),R.stride+=Math.min(26,R.pace*Math.PI/(.94*Math.sin(Math.max(.35,R.reach))))*k,v=d?null:Z(ae),t.visible=v!==null,v&&(t.position.set(v.at[0],v.at[1]+Math.sin(f*4)*.06,v.at[2]),t.scale.setScalar(Ut.clamp(Math.hypot(v.at[0]-s.x,v.at[2]-s.z)/5,.3,1.3))),t.rotation.y=f*1.8}}}const r_=["cat","duck","permon","whistle","ufo"],Ir=[5.3,2.75],dn=[-.35,3.45],$t=1.12,pn=[dn[0]+Math.sin($t)*1.06,dn[1]+Math.cos($t)*1.06-.2],Qi=[[37,19,-18.5,.05],[-17,27,-19,.2],[32,21,-18.5,.42],[24,29,-9,1]],a_=[-8,38,-19,.03],Ds=.95,jr=.35,eo=(Qi.length-1)*(Ds+jr)-jr,Ec=1.4;function Ls(n,e,t,i){const s=new zt,r=new et().cyl(e,.25,.3,.72,[0,1.16,0],10).cyl(n.paper,.293,.298,.07,[0,1.02,0],10);r.put(n.skin,new bt(.2,12,9),[0,1.7,0]).put(t,new bt(.245,14,7,0,Math.PI*2,0,Math.PI/2),[0,1.74,-.01]).box(t,[.34,.04,.2],[0,1.76,.2]).box(n.steelDark,[.04,.05,.02],[-.07,1.7,.195]).box(n.steelDark,[.04,.05,.02],[.07,1.7,.195]),s.add(r.build());const a=i&&new et().box(i,[.38,.5,.2],[0,1.24,-.32]).box(n.yellow,[.24,.16,.06],[0,1.16,-.44]).build();a&&s.add(a);const o=(u,h,f,p,g)=>{const x=new et().box(u,[f,p,f],[0,-p/2,0]).box(h,[f*1.1,.13,f*1.5],[0,-p,f*.2]).build();return x.position.set(...g),s.add(x),x},l=[-.13,.13].map(u=>{const h=new et().box(n.denim,[.19,.45,.19],[0,-.195,0]).build();h.position.set(u,.84,0);const f=new et().box(n.denim,[.185,.43,.185],[0,-.185,0]).box(n.steelDark,[.209,.13,.285],[0,-.39,.038]).build();return f.position.y=-.39,h.add(f),s.add(h),{thigh:h,shin:f}}),c=[-.34,.34].map(u=>o(e,n.skin,.14,.58,[u,1.46,0]));return{group:s,pose(u,h,f,p=0){const g=Math.sin(u*9)*.7*h;l.forEach(({thigh:m,shin:v},S)=>{m.rotation.x=(S?-g:g)-p*Math.PI/2,v.rotation.x=p*Math.PI/2}),a&&(a.visible=p<.5);const[x,d]=[1.25+p*.25,.1-p*.05];c[0].rotation.set(-g-f*(x+Math.sin(u*13)*d),f*p*.28,0,"YXZ"),c[1].rotation.set(g-f*(x+Math.cos(u*11)*d),f*p*-.28,0,"YXZ"),s.position.y+=Math.abs(Math.sin(u*9))*.05*h-p*.4}}}function o_(n,e){const t=a=>{e.box(n.wood,[a,.08,.7],[0,.95,0]);for(const o of[-a/2+.08,a/2-.08])e.box(n.steelDark,[.07,.92,.6],[o,.46,0])},i=(a,o,l,c,u=0)=>{e.box(n.steelDark,[l+.08,c+.08,.06],[a,o,-.15],[0,u,0]),e.box(n.screen,[l,c,.02],[a+Math.sin(u)*.04,o,-.11],[0,u,0]),e.beam(n.steelDark,[a,.98,-.18],[a,o-c/2,-.18],.07)},s=(a,o,l,c)=>{for(let u=0;u<l;u++){const h=.16+(u*7+c*3)%5*.07;e.box([n.codeA,n.codeB,n.codeC][(u+c)%3],[h,.035,.02],[a-.27+h/2+u%3*.07,o-u*.085,-.095])}},r=(a,o,l,c,u,h=n.yellow)=>{const f=Ls(n,u,h);return f.group.position.set(a,st[l]+.13,o),f.group.rotation.y=c,f};e.place(dn[0],st[0]+.13,dn[1],$t),t(1.7),i(-.4,1.45,.68,.62),i(.42,1.45,.68,.62),s(-.4,1.68,6,1),s(.42,1.68,6,2),e.place(-1.9,st[0]+.13,3.2,.5),e.box(n.teal,[.56,.56,.42],[0,.72,0]),e.box(n.paper,[.5,.38,.4],[0,1.26,0]),e.box(n.steelDark,[.4,.2,.03],[0,1.28,.2]);for(const a of[-.1,.1])e.box(n.signalGreen,[.08,.08,.02],[a,1.29,.22]);e.beam(n.steelDark,[0,1.45,0],[0,1.68,0],.04),e.box(n.signal,[.09,.09,.09],[0,1.7,0]);for(const a of[-.18,.18])e.cyl(n.steelDark,.2,.2,.12,[a,.2,0],12,[0,0,Math.PI/2]);e.box(n.steelDark,[.3,.3,.3],[0,.36,0]),e.place(dn[0],st[1]+.13,dn[1],$t),t(1.4),e.box(n.concrete,[.6,.04,.42],[-.05,1.01,.08]),e.box(n.steelDark,[.62,.42,.03],[-.05,1.22,-.17],[-.2,0,0]),e.box(n.screen,[.56,.36,.02],[-.05,1.22,-.148],[-.2,0,0]),e.cyl(n.rust,.07,.06,.15,[.48,1.07,.12],10),e.cyl(n.brick,.15,.11,.26,[-.56,1.12,-.08],8);for(let a=0;a<5;a++)e.put(n.leaf,new Wt(.06,.45,4),[-.56+Math.cos(a*1.3)*.08,1.42,-.08+Math.sin(a*1.3)*.08],[Math.sin(a*1.3)*.45,0,-Math.cos(a*1.3)*.45]);e.beam(n.wood,[-.85,0,-.25],[-.85,2.75,-.25],.07);for(let a=0;a<8;a++){const o=a/8*Math.PI*2,l=new Wt(1.25,.5,3,1,!0,o,Math.PI/4);e.put(a%2?n.paper:n.rust,l,[-.85,2.75,-.25])}e.place(dn[0],st[2]+.13,dn[1],$t),t(2),i(-.68,1.42,.6,.5,.25),i(0,1.5,.66,.62),i(.68,1.42,.6,.5,-.25);for(let a=0;a<5;a++){const o=.12+a*3%5*.075;e.box(a===3?n.codeB:n.codeA,[.08,o,.02],[-.22+a*.11,1.25+o/2,-.09])}e.place(dn[0],st[3]+.13,dn[1],$t),t(1.6),e.box(n.paper,[.98,.7,.09],[0,1.5,-.15]),e.box(n.screen,[.88,.52,.02],[0,1.54,-.1]),e.box(n.blue,[.88,.06,.025],[0,1.77,-.098]),e.box(n.steelDark,[.1,.22,.05],[0,1.1,-.18]),e.box(n.steelDark,[.36,.03,.24],[0,1.005,-.15]),s(-.12,1.69,5,3),e.box(n.codeA,[.24,.3,.02],[.28,1.54,-.095]),e.box(n.paper,[.56,.03,.19],[0,1.005,.16]);for(let a=0;a<3;a++)e.box(n.concrete,[.5,.012,.035],[0,1.026,.11+a*.048]);return e.box(n.paper,[.07,.03,.11],[.4,1.005,.17]),e.box(n.paper,[.22,.5,.48],[.58,.27,0]),e.box(n.blue,[.16,.03,.02],[.58,.44,.245]),e.cyl(n.blue,.06,.05,.13,[-.58,1.06,.1],14),e.place(0,0,0),[r(-2.75,3.5,2,1.4,n.teal),r(-1.85,3.7,2,2.6,n.hivis),r(-1.2,3.05,3,-1.1,n.hivis),r(3.3,4.7,3,-2.4,n.teal)]}const to=.35;function l_(n){const e=new zt,t=c=>{const u=c.build();return e.add(u),u},i=t(new et().add(n.fur,new bt(.26,14,10),new nt().makeScale(.92,1.25,1.05)).put(n.paper,new bt(.12,10,8),[0,.12,.21])),s=new et().put(n.fur,new bt(.2,14,10)).put(n.fur,new Wt(.075,.16,4),[-.11,.2,-.02],[0,0,.18]).put(n.fur,new Wt(.075,.16,4),[.11,.2,-.02],[0,0,-.18]).box(n.blossom,[.04,.03,.02],[0,-.03,.195]);for(const c of[-.08,.08])s.put(n.signalGreen,new bt(.038,8,6),[c,.03,.165]),s.box(n.steelDark,[.014,.05,.02],[c,.03,.2]);const r=t(s),a=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([c,u])=>({side:c,front:u>0,phase:c*u>0?0:Math.PI,leg:t(new et().cyl(n.fur,.065,.045,to,[0,-to/2,0],8).put(n.paper,new bt(.066,8,6),[0,-to,.02]))})),o=t(new et().pipe(n.fur,[[0,0,0],[.22,.03,-.08],[.42,.16,-.06],[.46,.38,0]],.05,12,6).put(n.fur,new bt(.05,8,6),[.46,.38,0]));e.scale.setScalar(1.35);const l=Ut.lerp;return{group:e,pose(c,u,h,f){i.position.set(0,l(.3,.46,u)+Math.abs(Math.sin(h))*f*.04,l(-.05,-.03,u)),i.rotation.x=u*1.45,i.scale.set(l(1,.78,u),l(1,1.12,u),l(1,.74,u)),r.position.set(0,l(.72,.74,u)+Math.sin(h*2)*f*.02,l(.1,.4,u));for(const{leg:p,side:g,front:x,phase:d}of a){const m=h+d;x?p.position.set(g*l(.08,.11,u),.4,l(.18,.2,u)):p.position.set(g*l(.18,.11,u),l(.08,.4,u),l(-.22,-.27,u)),p.rotation.x=(x?0:l(-1.5,0,u))-Math.sin(m)*f,p.scale.y=1-Math.max(0,Math.cos(m))*Math.min(1,f*2)*.22}o.position.set(l(.1,0,u),l(.08,.5,u),l(-.22,-.34,u)),o.rotation.y=u*Math.PI/2+Math.sin(c*1.8)*l(.5,.25,u)}}}function c_(n,e){const t=new zt,i=new et,s=o_(n,i);i_(n,i),t.add(...s.map(J=>J.group));const r=Ls(n,n.jacket,n.paper,n.rust);r.group.scale.setScalar(1.12),t.add(r.group);const a=st.map(J=>{const k=Ls(n,n.jacket,n.paper,n.rust);return k.group.scale.setScalar(1.12),k.group.rotation.y=$t-Math.PI,k.group.position.set(pn[0],J+.13,pn[1]),t.add(k.group),k}),o=st.map(J=>{const k=Yg(n);return k.group.position.set(pn[0],J+.13,pn[1]),t.add(k.group),k}),l=$g(n);for(const J of[0,2]){const k=J?l.clone():l,[ae,z]=[.18,.17];k.position.set(dn[0]+ae*Math.cos($t)+z*Math.sin($t),st[J]+.13+.99,dn[1]-ae*Math.sin($t)+z*Math.cos($t)),k.rotation.y=$t,t.add(k)}const c=Zg(n);t.add(c.group);const u=Ls(n,n.hivis,n.yellow);t.add(u.group);const h=new et;h.box(n.hivis,[1.7,.75,1.1],[0,.75,0]),h.box(n.steelDark,[.5,.5,1],[-.75,1.3,0]);for(const J of[-.45,.6])for(const k of[-.48,.48])h.beam(n.steelDark,[J,1,k],[J,2.5,k],.08);h.box(n.steelDark,[1.3,.1,1.15],[.08,2.55,0]);for(const J of[-.35,.35])h.beam(n.steelDark,[1,.25,J],[1,2.7,J],.12),h.box(n.steelDark,[1.1,.07,.16],[1.55,.6,J]);h.box(n.wood,[.95,.75,1.1],[1.6,1.02,0]);for(const J of[-.55,.6])for(const k of[-.55,.55])h.cyl(n.asphalt,.32,.32,.22,[J,.34,k],12,[Math.PI/2,0,0]);const f=h.build(),p=Ls(n,n.teal,n.yellow);p.group.position.set(-.05,.55,0),p.group.rotation.y=Math.PI/2,p.pose(0,0,.8),f.add(p.group),t.add(f);const g=new et().add(n.gold,new bt(.15,12,9),new nt().makeScale(1,.8,1.2).setPosition(0,.12,0)).put(n.gold,new bt(.1,12,9),[0,.29,.09]).put(n.hivis,new Wt(.045,.1,6),[0,.28,.21],[Math.PI/2,0,0]).box(n.steelDark,[.025,.025,.02],[-.05,.32,.17]).box(n.steelDark,[.025,.025,.02],[.05,.32,.17]).build(),x=[ci[0],st[2]+.93,ci[1]];g.scale.setScalar(1.5),g.position.set(...x),t.add(g);const d=new et().cyl(n.rustDark,.16,.3,.56,[0,.36,0],10).put(n.skin,new bt(.17,12,9),[0,.76,.02]).put(n.paper,new Wt(.16,.42,8),[0,.56,.12],[Math.PI-.15,0,0]).put(n.rust,new Wt(.2,.46,10),[0,1.06,-.03],[-.18,0,0]).put(n.skin,new bt(.045,8,6),[0,.75,.2]).beam(n.rustDark,[.18,.56,.02],[.42,.5,.16],.1).beam(n.steelDark,[.42,.52,.16],[.42,.42,.16],.03).box(n.molten,[.11,.15,.11],[.42,.34,.16]).box(n.steelDark,[.15,.04,.15],[.42,.43,.16]).build(),m=[An+.9,.4,2.9];d.scale.setScalar(1.25),d.position.set(...m),t.add(d);const v=l_(n),S=new Lt(0,.16);let M=9;t.add(v.group);const A=Array.from({length:5},(J,k)=>{const ae=new et().put(n.heart,new bt(.11,8,6),[-.075,.06,0]).put(n.heart,new bt(.11,8,6),[.075,.06,0]).put(n.heart,new Wt(.165,.26,8),[0,-.09,0],[Math.PI,0,0]).build(!1);return ae.visible=!1,ae.userData.side=Math.sin(k*2.4)*.6,t.add(ae),ae}),y=Array.from({length:7},()=>{const J=new Et(new Bn(.5,2),n.smoke);return J.visible=!1,e.add(J),J}),_=new et().add(n.concrete,new bt(2.6,24,12),new nt().makeScale(1,.24,1)).put(n.screen,new bt(1.15,16,10,0,Math.PI*2,0,Math.PI/2),[0,.45,0]).build(!1),b=new et;for(let J=0;J<10;J++)b.put(J%2?n.signalGreen:n.signal,new bt(.2,8,6),[Math.cos(J/10*6.283)*2.3,-.16,Math.sin(J/10*6.283)*2.3]);const R=b.build(!1);_.add(R);const E=document.createElement("canvas");E.width=E.height=64;const C=E.getContext("2d");if(C){const J=C.createRadialGradient(32,32,0,32,32,32);J.addColorStop(0,"rgba(255,255,255,1)"),J.addColorStop(.16,"rgba(150,255,214,0.5)"),J.addColorStop(.45,"rgba(110,255,200,0.12)"),J.addColorStop(1,"rgba(90,255,190,0)"),C.fillStyle=J,C.fillRect(0,0,64,64)}const L=new Sh(new Oc({map:new Vs(E),blending:2,depthWrite:!1,transparent:!0}));_.add(L),t.add(_),t.add(i.build());const D=matchMedia("(prefers-reduced-motion: reduce)").matches?1e-4:1,O=new Lt(0,.42*D),H=new Lt(0,.16*D),N=new Lt(st[3],.55*D),I={cat:99,duck:99,permon:99,whistle:99,ufo:99};let X=st[3];const V={wait:1.5,flown:0,left:-1,here:!1},Z=(J,k,ae)=>{const z=V;if(z.here?(z.flown+=D<1?0:k,z.left<0&&(!ae||I.ufo<9)&&(z.left=0),z.left>=0&&(z.left+=k),z.left>(D<1?0:Ec)&&Object.assign(z,{wait:.6,here:!1})):(z.wait=ae&&I.ufo>9?z.wait-k:Math.max(z.wait,.6),z.wait<=0&&Object.assign(z,{flown:D<1?eo+9:0,left:-1,here:!0})),_.visible=z.here,!z.here)return;const K=Math.min(Qi.length-2,Math.floor(z.flown/(Ds+jr))),se=Math.min(1,z.flown/Ds-K*(Ds+jr)/Ds),ve=se*se*se*(se*(se*6-15)+10),oe=Math.min(1,Math.max(0,z.left/Ec)),Ce=oe**3,[Fe,re,be,We]=Qi[K].map((Oe,Ge)=>{const B=Oe+(Qi[K+1][Ge]-Oe)*ve;return B+(a_[Ge]-B)*(Ge===3?oe**.8:Ce)}),te=-Math.sign(Qi[K+1][0]-Qi[K][0])*Math.sin(se*Math.PI*2)*.6+Math.min(1,Ce*8)*.45,ge=Math.max(0,z.flown-eo),he=Math.sin(ge*6.5)*Math.exp(-ge*2.2),_e=Math.min(1,ge/3),ue=1-Ce;_.position.set(Fe+Math.sin(ge*.21)*6*ue,re+(Math.sin(ge*.9)*.8*_e-he*1.1)*ue,be),_.rotation.set(Math.sin(J*.6)*.09,0,te+he*.22+(.12+Math.sin(J*.47)*.1)*_e),R.rotation.y=J*1.4+z.flown*2;const He=1-We,Ne=Math.max(ge>0?0:(se*(1-se)*4)**2,Math.min(1,Ce*4));_.scale.setScalar(We),L.material.opacity=Math.min(1,He*1.3+Ne*.4),L.visible=L.material.opacity>.01;const $e=(1.6+We*7)/We;L.scale.set($e*(1+Ne*1.8),$e*(1-Ne*.45),1)};return{group:t,eggs:[{egg:"cat",parent:v.group,size:[1,1.2,1],at:[0,.5,0]},{egg:"duck",parent:g,size:[.7,.7,.7],at:[0,.2,0]},{egg:"permon",parent:d,size:[1.1,1.5,.9],at:[.1,.7,0]},{egg:"whistle",parent:e,size:[5.4,3.6,2.6],at:[6.4,2.2,0]},{egg:"ufo",parent:_,size:[6,3,6],at:[0,.2,0]}],react(J){I[J]=0},update(J,k,ae,z,K){for(const Oe of r_)I[Oe]+=k;const se=(ae==null?void 0:ae.section)==="experience"?st[ae.index]:null;O.value<.05&&(X=se??st[3]+(st[0]-st[3])*(.5-.5*Math.cos(J*.22)));const ve=N.to(X,k),oe=se!==null&&Math.abs(ve-se)<.1,Ce=O.value,Fe=O.to(oe?1:0,k),re=k>0?Math.min(1,Math.abs(Fe-Ce)/k/.5):0,be=oe?Fe>.93?$t-Math.PI:-Math.PI/2-.2:Fe>.05?Math.PI/2:0;r.group.position.set(Ir[0]+(pn[0]-Ir[0])*Fe,ve+.13,Ir[1]+(pn[1]-Ir[1])*Math.min(1,Fe*1.6)),r.group.rotation.y=H.to(be,k);const We=Ut.smoothstep(Fe,.93,1);r.pose(J,re,oe&&Fe>.93?1:0,We),r.group.visible=!K,a.forEach((Oe,Ge)=>{Oe.group.visible=K!==null&&Math.abs(K.y-st[Ge])<7;const B=(K==null?void 0:K.talking)===Ge,ke=B?Math.atan2(K.x-pn[0],K.z-pn[1]):$t-Math.PI,it=Ut.euclideanModulo(ke-Oe.group.rotation.y+Math.PI,Math.PI*2)-Math.PI;Oe.group.rotation.y+=it*(1-Math.exp(-k*6)),Oe.group.position.y=st[Ge]+.13,Oe.pose(J+Ge,0,B?.12:1,1),o[Ge].group.rotation.y=K?Oe.group.rotation.y:$t-Math.PI,o[Ge].pack.visible=K!==null||We>.5&&Math.abs(ve-st[Ge])<.5}),c.update(J,z),s.forEach((Oe,Ge)=>{const B=st[[2,2,3,3][Ge]]+.13;Oe.group.position.y=B,Oe.pose(J*.6+Ge*1.7,0,.35+.35*Math.sin(J*.7+Ge*2))});const te=J*.045%2,ge=te<1;u.group.position.set(9+10*(ge?te:2-te),.1,9.7),u.group.rotation.y=ge?Math.PI/2:-Math.PI/2,u.pose(J,k>0?.75:0,0);const he=Math.sin(J*.28);f.position.set(-9+he*3.6,.08,6.9),f.rotation.y=0;const _e=(ae==null?void 0:ae.index)??0;K?v.group.position.set(K.cat.x,K.cat.y,K.cat.z):ae?ae.section==="experience"?v.group.position.set(-3.55,st[_e]+.13,3.75):ae.section==="projects"?v.group.position.set(Fn+bn[_e]-3,1.15,Ot+.35):ae.section==="skills"?v.group.position.set(Ei[_e]+(_e===3?-1.9:1.9),11.48,2.2):v.group.position.set(An+2.4,.4,2.5):v.group.position.set(e.position.x+4.9,4.07,Ot);const ue=I.cat<.7?Math.sin(I.cat/.7*Math.PI):0;v.group.position.y+=ue*(K?.12:.8),v.group.rotation.y=((K==null?void 0:K.cat.turn)??.2)+(I.cat<.7&&!K?I.cat*8.98:0),M=K&&K.cat.pace>.3?0:M+k;const He=S.to(K&&M<1.2&&I.cat>1.3?1:0,k);v.pose(J,He,(K==null?void 0:K.cat.stride)??0,((K==null?void 0:K.cat.reach)??0)*He),A.forEach((Oe,Ge)=>{const B=I.cat-Ge*.16;Oe.visible=B>0&&B<1.7;const ke=K?.32:1;Oe.position.copy(v.group.position).add(new U(Oe.userData.side*(.6+B)*(K?.7:1),1.3+B*(K?.45:1.1),K?0:.3)),Oe.scale.setScalar(Math.max(.01,1.5*ke*Math.min(1,B*5)*(1-B/1.7)))});const Ne=Math.max(0,1-I.duck);g.position.y=x[1]+Math.abs(Math.sin(I.duck*12))*.25*Ne,g.rotation.y=.75+Math.sin(I.duck*20)*.5*Ne;const $e=Math.max(0,1-I.permon/1.4);return d.position.y=m[1]+Math.abs(Math.sin(I.permon*9))*.45*$e,d.rotation.y=.05-.4+$e*I.permon*9,y.forEach((Oe,Ge)=>{const B=I.whistle-Ge*.09;Oe.visible=B>0&&B<1.5,Oe.position.set(8-B*1.6,3.7+B*3.2,Math.sin(Ge*2)*B*.5),Oe.scale.setScalar(Math.max(.01,(.4+B*1.5)*(1-(B/1.5)**3)))}),Z(J,k,z>.6),ve},ufo:_,ufoHovers:()=>V.here&&V.left<0&&V.flown>eo}}const u_="/assets/grass-DaHW9ndz.webp",Tc="/assets/panorama-day-CP77g5_R.webp",wc="/assets/panorama-night-dovAZD1y.webp",h_="/assets/trees-CtC8oyIO.webp",f_="/assets/yard-CFTHLpgs.webp",Nr=30,d_=new ce(0,0),Ac=new Xe("#ff6a00"),p_=new Xe("#1c2a30"),$i={zenith:"#4c9fd3",sun:"#ffe9c4",sunPower:3.1,sky:"#cfe6f7",bounce:"#8f8a5c",ambient:1.5,lamp:0,furnace:45,focus:0},Rs={zenith:"#050b1c",sun:"#9dbdf0",sunPower:1.7,sky:"#7ea3d6",bounce:"#38424f",ambient:1.5,lamp:1.2,furnace:150,focus:150},Rc={experience:[0,34.2,0],skills:[18,15.6,0],contact:[An,18.6,0],projects:[-9,5.6,Ot]};function Cc(n){if(!n)return{target:[0,15.4,0],azimuth:.06,elevation:.09,span:[66,42]};const e=n.index;switch(n.section){case"experience":return{target:[.3,st[e]+1.4,1.5],azimuth:[.42,.12,-.16,.3][e],elevation:[.2,.13,.12,.16][e],span:[14.5,12.5]};case"projects":return{target:[Fn+bn[e],2.8,Ot],azimuth:[.3,-.26,.2,.3,-.24,-.38][e],elevation:[.12,.34,.2,.15,.24,.17][e],span:[8.4,6.2]};case"skills":return{target:[Ei[e],6.9,.5],azimuth:[-.3,-.12,.12,.3][e],elevation:.2,span:[12,16.5]};case"contact":return{target:[An-1,8.4,0],azimuth:-.3,elevation:.2,span:[19,20]}}}async function Pc(n){const e=new pf;e.setOptions({imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});const t=new Xt(await e.loadAsync(n));return t.flipY=!1,t.colorSpace=Vt,t.needsUpdate=!0,t}const m_=`#include <tonemapping_fragment>
#include <colorspace_fragment>`;function g_(n){const e={day:{value:n},night:{value:n},blend:{value:0},zenith:{value:new Xe}},t=new nn({uniforms:e,vertexShader:`
			varying vec2 vWall;
			attribute vec2 wall;
			void main() {
				vWall = wall;
				gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
			}`,fragmentShader:`
			uniform sampler2D day;
			uniform sampler2D night;
			uniform float blend;
			uniform vec3 zenith;
			varying vec2 vWall;
			void main() {
				vec2 uv = vec2(1.0 - abs(1.0 - abs(vWall.x)), clamp(abs(vWall.y), 0.002, 0.996));
				vec3 color = mix(texture2D(day, uv).rgb, texture2D(night, uv).rgb, blend);
				// The sky above the walls is this one colour, so the top edge disappears.
				color = mix(color, zenith, smoothstep(0.62, 0.94, vWall.y));
				gl_FragColor = vec4(color, 1.0);
				${m_}
			}`}),{right:i,back:s,front:r,top:a,corner:o}=Si,l=[[0,r]];for(const[d,m,v]of[[-1,r,.5],[-1,s,1],[1,s,1.5],[1,r,2]]){const S=[d*(i-o),m-Math.sign(m)*o];for(let M=0;M<=12;M++){const A=(v+M/24)*Math.PI;l.push([S[0]+Math.cos(A)*o,S[1]+Math.sin(A)*o])}}l.push([0,r]);const c=[0];for(let d=1;d<l.length;d++)c.push(c[d-1]+Math.hypot(l[d][0]-l[d-1][0],l[d][1]-l[d-1][1]));const u=c[c.length-1],h=[],f=[],p=[];l.forEach(([d,m],v)=>{const S=.5+(c[v]/u-.5)*2;h.push(d,0,m,d,a,m),f.push(S,-.12,S,a/33-.12),v>0&&p.push(v*2-2,v*2,v*2-1,v*2,v*2+1,v*2-1)});const g=new Ct;return g.setAttribute("position",new ft(h,3)),g.setAttribute("wall",new ft(f,2)),g.setIndex(p),{mesh:new Et(g,t),uniforms:e}}function Dc(n){return n.generateMipmaps=!1,n.minFilter=1006,n}const Zn=()=>new Promise(n=>setTimeout(n));async function x_(n){const{canvas:e,reducedMotion:t}=n,i=window.matchMedia("(pointer: coarse)").matches||window.innerWidth<760,s=new gg({canvas:e,antialias:i,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=1,s.toneMapping=7,s.debug.checkShaderErrors=!1;const r=new nl,a=new mn(Nr,1,1,1400),{onProgress:o}=n;o(.15);const l=Promise.all([n.night?wc:Tc,h_,u_,f_].map(Pc)),c=Pc(n.night?Tc:wc).catch(()=>null),u=Cg();await Zn();const h=Ng(u);await Zn();const f=Fg(u),p=Ug(u);await Zn();const g=Hg(u,[h.group,f.group,p.group]);await Zn();const x=c_(u,g.group);await Zn();const d=s_(u,t),m=e_(u,n.names);m.setLanguage(n.language);const v=Dg(u,n.floors);v.setLanguage(n.language),h.lift.add(v.group);let S=null;await Zn(),o(.35);const[M,A,y,_]=await l;o(.45);const b=Wg(u,{trees:A,grass:y,yard:_});r.add(h.group,f.group,p.group,g.group,b.group,Vg(u),x.group,d.marker,m.group,a),a.add(d.arm),b.front.visible=!1,await Zn();const R=g_(Dc(M)),E=new Et(new bt(600,12,8),new En({side:1,depthWrite:!1}));E.frustumCulled=!1,E.renderOrder=-1,r.add(R.mesh,E);const C=new uf,L=new df;L.position.set(-38,40,46),L.castShadow=!0,L.shadow.mapSize.setScalar(i?1024:2048),L.shadow.normalBias=.12,L.shadow.bias=-4e-4,Object.assign(L.shadow.camera,{left:-48,right:42,top:38,bottom:-34,near:1,far:150});const D=new Nl("#ff7a2e",0,32,1.8);D.position.set(1,3.6,6.4);const O=new Nl("#ffc98a",0,34,1.8);O.position.set(0,20,14),r.add(C,L,D,O);const H=[[15.8,25.4,-7],[3,27.4,-16],[10,31.4,-16.5],[17.4,26.4,-16],[-4,24.4,-17]],N=12,I=new na(new Bn(1,2),u.smoke,H.length*N);I.frustumCulled=!1,r.add(I);const X=i?90:190,V=new Float32Array(X*3).fill(-50),Z=new Float32Array(X*3),J=new Float32Array(X),k=new Ct;k.setAttribute("position",new sn(V,3));const ae=new xl(k,new Gc({color:"#ffa030",size:.2,sizeAttenuation:!0}));ae.frustumCulled=!1,r.add(ae);const z=new Ct;z.setAttribute("position",new ft([0,0,.35,0,0,-.35,1.3,.35,-.1,0,0,-.35,0,0,.35,-1.3,.35,-.1],3)),z.computeVertexNormals();const K=new En({color:"#24424c",side:2}),se=Array.from({length:7},()=>{const W=new Et(z,K);return r.add(W),W}),ve=[],oe=new En({colorWrite:!1,depthWrite:!1}),Ce=(W,me,Q,Ye,Ze)=>{const gt=new Et(new Tn(...Q),oe);gt.position.set(...Ye),gt.userData={section:W,index:me},gt.layers.set(1),Ze.add(gt),ve.push(gt)};st.forEach((W,me)=>Ce("experience",me,me===0?[9.6,16.5,9.6]:[9.6,4,9.6],[0,me===0?W+7.8:W+1.6,0],r)),Ei.forEach((W,me)=>Ce("skills",me,[4.1,14,5],[W,7,.6],r)),bn.forEach((W,me)=>Ce("projects",me,[5.8,4.6,3],[W,2.6,0],g.group)),Ce("contact",0,[8,18,8],[An-1,9,0],r),Ce("contact",0,[8,6,8],[An-13,3,0],r);for(const{egg:W,parent:me,size:Q,at:Ye}of x.eggs)Ce("projects",0,Q,Ye,me),ve[ve.length-1].userData={egg:W};const Fe=new xf;Fe.layers.set(1);let re=null,be=!1,We=1,te="null",ge=n.night,he={top:0,right:0,bottom:0,left:0},_e=1,ue=1,He=0,Ne=0,$e=!0,Oe=0,Ge=null;const B=new ce(0,0),ke={active:!1,id:0,moved:0,x:0,y:0,azimuth:0,elevation:0},it=Cc(null),dt=t?1e-4:.62,Se={x:new Lt(it.target[0],dt),y:new Lt(it.target[1]+(t?0:8),dt),z:new Lt(it.target[2],dt),azimuth:new Lt(t?it.azimuth:-.5,dt*1.15),elevation:new Lt(t?it.elevation:.3,dt),distance:new Lt(t?90:34,dt*1.1),shiftX:new Lt(0,dt),shiftY:new Lt(0,dt)},Tt=new Lt(ge?1:0,t?1e-4:.8),qe=new Lt(Fn,t?1e-4:.6),Qe=new Lt(0,t?1e-4:.5),P={position:new U,quaternion:new Un},T=st.map(()=>new Lt(0,.35)),$=Ei.map(()=>new Lt(.16,.55)),pe=new Lt(0,.5),le=new Lt(0,.5),Te=new Lt(0,.22),we=new Lt(0,.22),ie=new U(0,20,14);let j=null,xe=null;if(!i){const W=new Qt(1,1,{type:1016,samples:4});j=new yg(s,W),j.addPass(new Eg(r,a)),xe=new rs(new ce(1,1),.5,.55,1),j.addPass(xe),j.addPass(new bg)}let Ie=Math.min(window.devicePixelRatio,i?1.75:1.6);const F=()=>{_e=e.clientWidth||1,ue=e.clientHeight||1,s.setPixelRatio(Ie),s.setSize(_e,ue,!1),j==null||j.setPixelRatio(Ie),j==null||j.setSize(_e,ue),xe==null||xe.setSize(_e*Ie/2,ue*Ie/2),a.aspect=_e/ue},ne=new ResizeObserver(F);ne.observe(e),F();const fe=(W,me)=>{const Q=e.getBoundingClientRect(),Ye=new ce((W-Q.left)/Q.width*2-1,1-(me-Q.top)/Q.height*2);Fe.setFromCamera(Ye,a);const Ze=Fe.intersectObjects(ve,!1).filter(_t=>_t.object.userData.egg!=="ufo"||x.ufo.visible),gt=Ze.find(_t=>_t.object.userData.egg)??Ze[0];return gt==null?void 0:gt.object.userData},Me=(W,me=W!==null)=>{e.style.cursor=me?"pointer":"grab",W!==Ge&&(Ge=W,n.onHover(W))},Ae=W=>{x.react(W),W==="whistle"&&(Ne=.6),n.onEgg(W)},Pe=W=>{const me=be&&!re?d.action:null;if(!(!me||W!==void 0&&me.kind!=="lift"))switch(me.kind){case"lift":W??(W=S??void 0),W!==void 0&&d.sendLift(W)&&v.press(W);return;case"trolley":return d.rideTrolley(me.up);case"egg":return me.egg==="cat"&&d.pet(),Ae(me.egg);case"stop":return Ke=!0,n.onPick(me.section,me.index);case"talk":return n.onTalk(me.index);case"cv":return n.onCv()}};let Ke=!1;const de=window.matchMedia("(pointer: fine)").matches,tt=()=>document.pointerLockElement===e,ze=()=>{var W;!de||tt()||Promise.resolve((W=e.requestPointerLock)==null?void 0:W.call(e)).catch(()=>{})},Re=()=>{tt()&&document.exitPointerLock()};let at=!1,Rt=-1/0;const qt=W=>{if(W.key!=="Escape")return;const me=at&&W.type==="keyup";at=W.type==="keydown",me&&performance.now()-Rt<5e3&&setTimeout(Ai,60)},Ai=()=>{$e&&be&&!re&&!at&&ze()};window.addEventListener("keydown",qt,!0),window.addEventListener("keyup",qt,!0);const Ri=()=>{if(Object.assign(ke,{active:!1}),Object.assign(zn,{yaw:0,pitch:0}),tt()){(!be||re)&&Re();return}performance.now()-Rt<700||setTimeout(()=>{$e&&be&&!re&&!tt()&&document.hasFocus()&&n.onEscape()},80)};document.addEventListener("pointerlockchange",Ri);const zn={yaw:0,pitch:0},Ws=W=>{const me=t?1:1-Math.exp(-W*30),[Q,Ye]=[zn.yaw*me,zn.pitch*me];zn.yaw-=Q,zn.pitch-=Ye,Math.abs(Q)+Math.abs(Ye)>1e-5&&d.turn(Q,Ye)},us=W=>{if(W.button===0){if(tt())return Pe();ke.active&&W.pointerId!==ke.id||(Object.assign(ke,{active:!0,id:W.pointerId,moved:0,x:W.clientX,y:W.clientY}),e.setPointerCapture(W.pointerId))}},Rn=W=>{if(tt()){const[me,Q]=[W.movementX,W.movementY];if(Math.abs(me)>400||Math.abs(Q)>400)return;zn.yaw-=me*.0023,zn.pitch-=Q*.0021;return}if(ke.active&&W.pointerId===ke.id&&W.buttons===0&&Ci(),W.pointerType==="mouse"&&B.set(W.clientX/_e*2-1,W.clientY/ue*2-1),!(ke.active&&W.pointerId!==ke.id)){if(ke.active){const me=W.clientX-ke.x,Q=W.clientY-ke.y;if(ke.x=W.clientX,ke.y=W.clientY,ke.moved+=Math.abs(me)+Math.abs(Q),be)d.turn(me*.0042,Q*.0036);else{const Ye=re?.9:.16;ke.azimuth=Ut.clamp(ke.azimuth-me*.0045,-Ye,Ye),ke.elevation=Ut.clamp(ke.elevation+Q*.003,-.12,re?.75:.2)}ke.moved>6&&(e.style.cursor="grabbing")}else if(W.pointerType==="mouse"){const me=fe(W.clientX,W.clientY);be?Me(null):Me((me==null?void 0:me.section)??null,me!==void 0)}}},ei=W=>{var me;if(!(!ke.active||W.pointerId!==ke.id)&&(ke.active=!1,e.style.cursor=Ge?"pointer":"grab",W.type==="pointerup"&&ke.moved<7)){const Q=fe(W.clientX,W.clientY),Ye=be&&!re&&((me=d.action)==null?void 0:me.kind)==="lift"?v.find(Fe):null;Ye!==null?Pe(Ye):Q!=null&&Q.egg?Ae(Q.egg):be&&!re?ze():Q!=null&&Q.section&&!be&&n.onPick(Q.section,Q.index)}},Ci=()=>{ke.active=!1,e.style.cursor=Ge?"pointer":"grab"},hs=()=>Me(null);e.addEventListener("pointerdown",us),e.addEventListener("pointermove",Rn),e.addEventListener("pointerup",ei),e.addEventListener("pointercancel",ei),e.addEventListener("lostpointercapture",Ci),e.addEventListener("pointerleave",hs),e.style.cursor="grab";const Pi=new Xe,Xs=new Xe,fi=(W,me,Q,Ye)=>W.copy(Pi.set(me).lerp(Xs.set(Q),Ye)),ti=W=>{const me=Q=>$i[Q]+(Rs[Q]-$i[Q])*W;return fi(E.material.color,$i.zenith,Rs.zenith,W),R.uniforms.zenith.value.copy(E.material.color),fi(L.color,$i.sun,Rs.sun,W),fi(C.color,$i.sky,Rs.sky,W),fi(C.groundColor,$i.bounce,Rs.bounce,W),L.intensity=me("sunPower"),C.intensity=me("ambient"),R.uniforms.blend.value=W,u.lamp.emissiveIntensity=me("lamp"),m.setNight(W),xe&&(xe.strength=.2+.16*W),{furnace:me("furnace"),focus:me("focus")}},aa=new nt,fs=new Un,ds=new U,oa=new U,la=W=>{H.forEach(([me,Q,Ye],Ze)=>{for(let gt=0;gt<N;gt++){const _t=(W*.052+gt/N+Ze*.137)%1,cn=(.55+Math.sin(Math.min(_t*1.25,1)*Math.PI*.5)*(1-_t**4)*2.5)*(1-_t**3);ds.set(me+_t*_t*17+Math.sin(gt*2.4+W*.3)*_t,Q+_t*11,Ye+Math.sin(gt*1.7)*_t*2),fs.setFromEuler(new gn(gt,W*.15+gt,0)),I.setMatrixAt(Ze*N+gt,aa.compose(ds,fs,oa.setScalar(cn)))}}),I.instanceMatrix.needsUpdate=!0},ca=W=>{let me=Ne>0?9:Math.random()<W*32?1:0;Ne>0&&(Ne-=W);for(let Q=0;Q<X;Q++){const Ye=Q*3;if(J[Q]<=0){if(me--<=0){V[Ye+1]=-50;continue}const Ze=Ne>0?1.7:1;J[Q]=.7+Math.random()*1.1,V.set([1+(Math.random()-.5)*.7,1.7,2.8+Math.random()*.5],Ye),Z.set([(Math.random()-.5)*6.5*Ze,(3+Math.random()*6.5)*Ze,(1.5+Math.random()*5)*Ze],Ye)}J[Q]-=W,Z[Ye+1]-=11*W;for(let Ze=0;Ze<3;Ze++)V[Ye+Ze]+=Z[Ye+Ze]*W;V[Ye+1]<.2&&(J[Q]=0)}k.attributes.position.needsUpdate=!0},di=new Map,w=new ResizeObserver(W=>{for(const me of W)di.set(me.target,me.borderBoxSize[0].inlineSize)}),G=new U,ee=()=>{if(re||be)return;const W=n.labels();for(const me of Object.keys(Rc)){const Q=W[me];if(!Q)continue;G.set(...Rc[me]),G.project(a),G.z>1&&G.multiplyScalar(-1),di.has(Q)||(di.set(Q,Q.offsetWidth),w.observe(Q));const Ye=di.get(Q)/2+10,Ze=Ut.clamp((G.x*.5+.5)*_e,Ye,_e-Ye),gt=(.5-G.y*.5)*ue;Q.style.transform=`translate(${Ze.toFixed(1)}px, ${gt.toFixed(1)}px) translate(-50%, -100%)`}};let Y=performance.now(),q=0,Ee=0,Ue=!1,ye=null;const De=W=>{var ko,Ho;if(!$e)return;Oe=requestAnimationFrame(De);const me=(W-Y)/1e3;Y=W;const Q=ye?0:Math.min(me,.05);t||(q+=Q),Ee=me>.03&&me<.25?Ee+1:Math.max(0,Ee-.5),Ee>45&&Ie>.8&&(Ie=Math.max(.75,Ie*.78),Ee=0,F());const Ye=Tt.to(ge?1:0,Q),Ze=ti(Ye),gt=re==null?void 0:re.section,_t=(re==null?void 0:re.index)??0;T.forEach((tn,rn)=>{const ni=gt==="experience"?_t===rn?1:0:Ge==="experience"&&!re?.7:.05+Ye*.12,ps=tn.to(ni,Q);h.rings[rn].material.color.copy(p_).lerp(Ac,ps).multiplyScalar(.8+ps*.2)}),$.forEach((tn,rn)=>{const ni=gt==="skills"?_t===rn?1:.1:Ge==="skills"&&!re?.8:.26+.12*Math.sin(q*.8+rn*1.9),ps=Math.max(.02,tn.to(ni,Q));f.gauges[rn].scale.y=ps,f.gauges[rn].material.color.copy(Ac).multiplyScalar(.8+ps*.2)});const Gn=be&&!re;Gn&&Ws(Q),be&&d.update(Q,x.ufoHovers());const cn=x.update(q,t?.05:Q,re,Ye,be?d:null);h.setLift(be?d.lift:cn),h.liftMat.color.set("#ffd58a").multiplyScalar(.9+Ye*.5);const _n=.5-.5*Math.cos(q*.34);be?h.skip.position.set(...d.trolley):h.skip.position.set(-14.1+10.3*_n,1.2+16.7*_n,2-1.5*_n);const lt=Gn&&((ko=d.action)==null?void 0:ko.kind)==="lift"?d.action:null;if(S=null,lt&&de){Fe.setFromCamera(d_,a);const tn=v.find(Fe);tn!==lt.floor&&(S=tn)}v.update(Q,lt?S:be&&d.area==="lift"?d.liftFloor:null,(lt==null?void 0:lt.floor)??null,Ye);const Nt=lt?{...lt,aimed:S}:Gn?d.action:null,en=JSON.stringify(Nt);en!==te&&(te=en,n.onAction(Nt)),He=Math.max(0,He-Q*.45),p.wheels.rotation.z-=t?0:Q*((gt==="contact"||Ge==="contact"?1.7:.55)+He*9);const St=Ge==="projects"&&!re&&!be?Fn+1.2:Fn,Ft=qe.value;g.group.position.x=qe.to(St,Q),g.animate(q),g.group.position.y=Math.min(Math.abs(qe.value-Ft)*.06,.03)*Math.sin(q*40),la(q+40),t||ca(Q),se.forEach((tn,rn)=>{const ni=q*.09+rn*.13+rn%2*.05;tn.position.set(Math.cos(ni)*(20+rn*1.6)-2,26+rn*1.1+Math.sin(ni*3)*1.5,Math.sin(ni)*9-8),tn.rotation.set(0,-ni+Math.PI,0),tn.scale.set(.62,.62*(.4+Math.sin(q*7+rn*2)),.62),tn.visible=Ye<.6});const Ht=Cc(be?null:re),qs=Math.max(_e-he.left-he.right,120),Eu=Math.max(ue-he.top-he.bottom,120),zo=2*Math.tan(Ut.degToRad(Nr/2)),Go=Math.max(Ht.span[1]*ue/Eu,Ht.span[0]*ue/qs)/zo,Tu=Si.front-22+(Si.right-7)*ue/(zo*(.5+Math.abs(he.right-he.left)/2/_e)*_e),wu=re&&!be?Go:Math.min(Go*(_e<ue?.78:1),Tu);if(!ke.active){const tn=Math.exp(-Q*(re?.9:.25));ke.azimuth*=tn,ke.elevation*=tn}const ua=t?0:1,Au=ua*.03*Math.sin(q*.17),Ru=pe.to(ua*B.x*.05,Q),Cu=le.to(ua*B.y*.035,Q),Ys=Se.azimuth.to(Ht.azimuth,Q)+Te.to(ke.azimuth,Q)+Au+Ru,ha=Math.max(.015,Se.elevation.to(Ht.elevation,Q)+we.to(ke.elevation,Q)+Cu),fa=Se.distance.to(wu,Q),da=Se.x.to(Ht.target[0],Q),pa=Se.y.to(Ht.target[1],Q),ma=Se.z.to(Ht.target[2],Q);a.position.set(da+fa*Math.sin(Ys)*Math.cos(ha),Math.max(1.2,pa+fa*Math.sin(ha)),ma+fa*Math.cos(Ys)*Math.cos(ha)),a.lookAt(da,pa,ma);const Cn=Qe.to(be?1:0,Q);Cn>5e-4&&(P.position.copy(a.position),P.quaternion.copy(a.quaternion),d.see(a),a.position.lerpVectors(P.position,a.position,Cn),a.quaternion.copy(P.quaternion.slerp(a.quaternion,Cn))),b.front.visible=Cn>.9,(Ho=d.arm).visible&&(Ho.visible=Cn>.9),a.fov=Nr+((_e<ue?82:64)*We-Nr)*Cn,a.near=Cn>.5?.12:1;const Pu=Se.shiftX.to((he.right-he.left)/2/_e,Q),Du=Se.shiftY.to((he.bottom-he.top)/2/ue,Q);a.setViewOffset(_e,ue,Pu*_e,Du*ue,_e,ue),a.updateMatrixWorld(),E.position.copy(a.position),b.faceCamera(Cn>.5?d.look.yaw:Ys);const Lu=t?1:.86+.14*Math.sin(q*9)*Math.sin(q*5.3);D.intensity=Ze.furnace*Lu*(1-.72*Cn),xe&&(xe.strength*=1-.55*Cn),be?ie.set(d.x,d.y+4,d.z):ie.set(da+Math.sin(Ys)*9+3,pa+4,ma+9),O.position.lerp(ie,1-Math.exp(-Q*4)),O.intensity=be?Ze.focus*.05:re?Ze.focus:0,ee(),Ue=!Ue,s.shadowMap.needsUpdate=Ue,j?j.render(Q):s.render(r,a),ye&&(ye.steady=me<.025?ye.steady+1:0,(ye.steady>=10||W-ye.since>1200)&&(ye.done(),ye=null))},Ve=()=>{Y=performance.now(),Oe=requestAnimationFrame(De)};let Je=!1;const ct=()=>{cancelAnimationFrame(Oe),!document.hidden&&$e&&!Je&&Ve()};if(ti(Tt.value),a.position.set(0,40,200),a.lookAt(0,10,0),a.updateProjectionMatrix(),s.setRenderTarget((j==null?void 0:j.readBuffer)??null),o(.5),await s.compileAsync(r,a),o(.7),xe){const W=new nl,me=new wn(2,2);for(const Q of[xe.materialHighPassFilter,...xe.separableBlurMaterials,xe.compositeMaterial])W.add(new Et(me,Q));await s.compileAsync(W,a),me.dispose()}s.setRenderTarget(null);const Be=[];r.traverse(W=>{W.visible||Be.push(W)});for(const W of Be)W.visible=!0;const ot=[];r.traverse(W=>{W instanceof Et&&W.layers.test(a.layers)&&ot.push(W)});for(const W of ot)W.visible=!1;let wt=performance.now();for(const[W,me]of ot.entries()){me.visible=!0;const Q=me.frustumCulled;me.frustumCulled=!1,s.setRenderTarget((j==null?void 0:j.readBuffer)??null),s.render(r,a),me.frustumCulled=Q,me.visible=!1,performance.now()-wt>8&&(o(.7+.22*W/ot.length),await Zn(),wt=performance.now())}for(const W of ot)W.visible=!0;for(const W of Be)W.visible=!1;const vt=await c;if(vt&&(s.initTexture(Dc(vt)),R.uniforms[n.night?"day":"night"].value=vt),o(.95),s.setRenderTarget(null),j==null||j.render(0),await Zn(),s.shadowMap.autoUpdate=!1,document.addEventListener("visibilitychange",ct),!document.hidden){const W=new Promise(me=>{ye={since:performance.now(),steady:0,done:me}});Ve(),await W}return o(1),{setStop(W){((W==null?void 0:W.section)!==(re==null?void 0:re.section)||(W==null?void 0:W.index)!==(re==null?void 0:re.index))&&(ke.azimuth=0,ke.elevation=0,(W==null?void 0:W.section)==="experience"&&(Ne=.35),be&&d.visit(W,Ke),Ke=!1),re&&!W&&(Rt=performance.now()),re=W,re||!be?Re():Ai()},setPlaying(W){W!==be&&(be=W,d.marker.visible=!1,d.arm.visible=!1,d.setInput(0,0,!1),W&&d.visit(re),W&&!re?ze():Re(),ke.azimuth=0,ke.elevation=0,Me(null))},setInput(W,me,Q,Ye=0){d.setInput(W,me,Q,Ye),(W||me)&&Ai()},jump:d.jump,zoom(W){We=Ut.clamp(We*(1+W),.55,1.12)},act:Pe,setNight(W){ge=W},setLanguage(W){m.setLanguage(W),v.setLanguage(W)},setResting(W){W!==Je&&(Je=W,ct())},setInsets(W){he=W},celebrate(){He=1.6,Ne=1.6},stats:()=>({x:d.at.x,y:d.y,z:d.at.z,area:d.area,azimuth:d.look.yaw,calls:s.info.render.calls,triangles:s.info.render.triangles,pixelRatio:Ie}),dispose(){$e=!1,cancelAnimationFrame(Oe),ne.disconnect(),w.disconnect(),document.removeEventListener("visibilitychange",ct),document.removeEventListener("pointerlockchange",Ri),window.removeEventListener("keydown",qt,!0),window.removeEventListener("keyup",qt,!0),Re(),e.removeEventListener("pointerdown",us),e.removeEventListener("pointermove",Rn),e.removeEventListener("pointerup",ei),e.removeEventListener("pointercancel",ei),e.removeEventListener("lostpointercapture",Ci),e.removeEventListener("pointerleave",hs),r.traverse(W=>{(W instanceof Et||W instanceof xl)&&(W.geometry.dispose(),(Array.isArray(W.material)?W.material:[W.material]).forEach(me=>me.dispose()))}),j==null||j.dispose(),s.dispose()}}}export{x_ as createWorld};
