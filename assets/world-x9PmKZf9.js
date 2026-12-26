var Su=Object.defineProperty;var yu=(n,e,t)=>e in n?Su(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Ci=(n,e,t)=>yu(n,typeof e!="symbol"?e+"":e,t);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const no="188";const ai="",Yt="srgb",Is="srgb-linear",Ns="linear",Mt="srgb";const Lo="300 es";function bu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Fs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Eu(){const n=Fs("canvas");return n.style.display="block",n}const Io={};function Us(...n){const e="THREE."+n.shift();console.log(e,...n)}function Sc(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=Sc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function mt(...n){n=Sc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Jn(...n){const e=n.join(" ");e in Io||(Io[e]=!0,je(...n))}function Tu(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const wu={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};class bi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let No=1234567;const Cr=Math.PI/180,Ir=180/Math.PI;function $n(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function io(n,e){return(n%e+e)%e}function Au(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Ru(n,e,t){return n!==e?(t-n)/(e-n):0}function Pr(n,e,t){return(1-t)*n+t*e}function Cu(n,e,t,i){return Pr(n,e,1-Math.exp(-t*i))}function Pu(n,e=1){return e-Math.abs(io(n,e*2)-e)}function Du(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Lu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Iu(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Nu(n,e){return n+Math.random()*(e-n)}function Fu(n){return n*(.5-Math.random())}function Uu(n){n!==void 0&&(No=n);let e=No+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ou(n){return n*Cr}function Bu(n){return n*Ir}function zu(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Gu(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Os(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ku(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),u=s((e+i)/2),c=a((e+i)/2),h=s((e-i)/2),f=a((e-i)/2),p=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*c,l*h,l*f,o*u);break;case"YZY":n.set(l*f,o*c,l*h,o*u);break;case"ZXZ":n.set(l*h,l*f,o*c,o*u);break;case"XZX":n.set(o*c,l*g,l*p,o*u);break;case"YXY":n.set(l*p,o*c,l*g,o*u);break;case"ZYZ":n.set(l*g,l*p,o*c,o*u);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ys(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ro(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Ys(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function so(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Ys(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Ft={DEG2RAD:Cr,RAD2DEG:Ir,generateUUID:$n,clamp:ht,euclideanModulo:io,mapLinear:Au,inverseLerp:Ru,lerp:Pr,damp:Cu,pingpong:Pu,smoothstep:Du,smootherstep:Lu,randInt:Iu,randFloat:Nu,randFloatSpread:Fu,seededRandom:Uu,degToRad:Ou,radToDeg:Bu,isPowerOfTwo:zu,ceilPowerOfTwo:Gu,floorPowerOfTwo:Os,setQuaternionFromProperEuler:ku,normalize:so,denormalize:ro},bo=class bo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bo.prototype.isVector2=!0;let ce=bo;class Ln{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],f=s[a+0],p=s[a+1],g=s[a+2],x=s[a+3];if(h!==x||l!==f||u!==p||c!==g){let d=l*f+u*p+c*g+h*x;d<0&&(f=-f,p=-p,g=-g,x=-x,d=-d);let m=1-o;if(d<.9995){const v=Math.acos(d),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,l=l*m+f*o,u=u*m+p*o,c=c*m+g*o,h=h*m+x*o}else{l=l*m+f*o,u=u*m+p*o,c=c*m+g*o,h=h*m+x*o;const v=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=v,u*=v,c*=v,h*=v}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[a],f=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+c*h+l*p-u*f,e[t+1]=l*g+c*f+u*h-o*p,e[t+2]=u*g+c*p+o*f-l*h,e[t+3]=c*g-o*h-l*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),c=o(r/2),h=o(s/2),f=l(i/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*c*h+u*p*g,this._y=u*p*h-f*c*g,this._z=u*c*g+f*p*h,this._w=u*c*h-f*p*g;break;case"YXZ":this._x=f*c*h+u*p*g,this._y=u*p*h-f*c*g,this._z=u*c*g-f*p*h,this._w=u*c*h+f*p*g;break;case"ZXY":this._x=f*c*h-u*p*g,this._y=u*p*h+f*c*g,this._z=u*c*g+f*p*h,this._w=u*c*h-f*p*g;break;case"ZYX":this._x=f*c*h-u*p*g,this._y=u*p*h+f*c*g,this._z=u*c*g-f*p*h,this._w=u*c*h+f*p*g;break;case"YZX":this._x=f*c*h+u*p*g,this._y=u*p*h+f*c*g,this._z=u*c*g-f*p*h,this._w=u*c*h-f*p*g;break;case"XZY":this._x=f*c*h-u*p*g,this._y=u*p*h-f*c*g,this._z=u*c*g+f*p*h,this._w=u*c*h+f*p*g;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],u=t[2],c=t[6],h=t[10],f=i+o+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(a-r)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(c-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+u)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(s-u)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+a*o+r*u-s*l,this._y=r*c+a*l+s*o-i*u,this._z=s*c+a*u+i*l-r*o,this._w=a*c-i*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const u=Math.acos(o),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Eo=class Eo{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*i),c=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*u+a*h-o*c,this.y=i+l*c+o*u-s*h,this.z=r+l*h+s*c-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ca.copy(this).projectOnVector(e),this.sub(ca)}reflect(e){return this.sub(ca.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Eo.prototype.isVector3=!0;let B=Eo;const ca=new B,Fo=new Ln,To=class To{constructor(e,t,i,r,s,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,u)}set(e,t,i,r,s,a,o,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],c=i[4],h=i[7],f=i[2],p=i[5],g=i[8],x=r[0],d=r[3],m=r[6],v=r[1],y=r[4],M=r[7],A=r[2],S=r[5],_=r[8];return s[0]=a*x+o*v+l*A,s[3]=a*d+o*y+l*S,s[6]=a*m+o*M+l*_,s[1]=u*x+c*v+h*A,s[4]=u*d+c*y+h*S,s[7]=u*m+c*M+h*_,s[2]=f*x+p*v+g*A,s[5]=f*d+p*y+g*S,s[8]=f*m+p*M+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return t*a*c-t*o*u-i*s*c+i*o*l+r*s*u-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],h=c*a-o*u,f=o*l-c*s,p=u*s-a*l,g=t*h+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(r*u-c*i)*x,e[2]=(o*i-r*a)*x,e[3]=f*x,e[4]=(c*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*l-u*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ua.makeScale(e,t)),this}rotate(e){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ua.makeRotation(-e)),this}translate(e,t){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ua.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};To.prototype.isMatrix3=!0;let it=To;const ua=new it,Uo=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oo=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hu(){const n={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Mt&&(r.r=Kn(r.r),r.g=Kn(r.g),r.b=Kn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(r.r=$i(r.r),r.g=$i(r.g),r.b=$i(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ai?Ns:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Is]:{primaries:e,whitePoint:i,transfer:Ns,toXYZ:Uo,fromXYZ:Oo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:Uo,fromXYZ:Oo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),n}const pt=Hu();function Kn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $i(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Pi;class Vu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Pi===void 0&&(Pi=Fs("canvas")),Pi.width=e.width,Pi.height=e.height;const r=Pi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Pi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Fs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Kn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Kn(t[i]/255)*255):t[i]=Kn(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wu=0;class ao{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ha(r[a].image)):s.push(ha(r[a]))}else s=ha(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function ha(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let Xu=0;const fa=new B;class Vt extends bi{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,l=1009,u=Vt.DEFAULT_ANISOTROPY,c=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=$n(),this.name="",this.source=new ao(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fa).x}get height(){return this.source.getSize(fa).y}get depth(){return this.source.getSize(fa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=300;Vt.DEFAULT_ANISOTROPY=1;const wo=class wo{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=ht(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],f=l[1],p=l[5],g=l[9],x=l[2],d=l[6],m=l[10];if(Math.abs(c-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+d)<.1&&Math.abs(u+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(u+1)/2,M=(p+1)/2,A=(m+1)/2,S=(c+f)/4,_=(h+x)/4,b=(g+d)/4;return y>M&&y>A?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=S/i,s=_/i):M>A?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=S/r,s=b/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=_/s,r=b/s),this.set(i,r,s,t),this}let v=Math.sqrt((d-g)*(d-g)+(h-x)*(h-x)+(f-c)*(f-c));return Math.abs(v)<.001&&(v=1),this.x=(d-g)/v,this.y=(h-x)/v,this.z=(f-c)/v,this.w=Math.acos((u+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wo.prototype.isVector4=!0;let At=wo;class qu extends bi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Vt({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ao(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kt extends qu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class yc extends Vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yu extends Vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const qs=class qs{constructor(e,t,i,r,s,a,o,l,u,c,h,f,p,g,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,u,c,h,f,p,g,x,d)}set(e,t,i,r,s,a,o,l,u,c,h,f,p,g,x,d){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=u,m[6]=c,m[10]=h,m[14]=f,m[3]=p,m[7]=g,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qs().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Di.setFromMatrixColumn(e,0).length(),s=1/Di.setFromMatrixColumn(e,1).length(),a=1/Di.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=a*c,p=a*h,g=o*c,x=o*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=p+g*u,t[5]=f-x*u,t[9]=-o*l,t[2]=x-f*u,t[6]=g+p*u,t[10]=a*l}else if(e.order==="YXZ"){const f=l*c,p=l*h,g=u*c,x=u*h;t[0]=f+x*o,t[4]=g*o-p,t[8]=a*u,t[1]=a*h,t[5]=a*c,t[9]=-o,t[2]=p*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*c,p=l*h,g=u*c,x=u*h;t[0]=f-x*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*c,t[9]=x-f*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*c,p=a*h,g=o*c,x=o*h;t[0]=l*c,t[4]=g*u-p,t[8]=f*u+x,t[1]=l*h,t[5]=x*u+f,t[9]=p*u-g,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*u,g=o*l,x=o*u;t[0]=l*c,t[4]=x-f*h,t[8]=g*h+p,t[1]=h,t[5]=a*c,t[9]=-o*c,t[2]=-u*c,t[6]=p*h+g,t[10]=f-x*h}else if(e.order==="XZY"){const f=a*l,p=a*u,g=o*l,x=o*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=f*h+x,t[5]=a*c,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*c,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zu,e,Ju)}lookAt(e,t,i){const r=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ti.crossVectors(i,rn),ti.lengthSq()===0&&(Math.abs(i.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ti.crossVectors(i,rn)),ti.normalize(),Vr.crossVectors(rn,ti),r[0]=ti.x,r[4]=Vr.x,r[8]=rn.x,r[1]=ti.y,r[5]=Vr.y,r[9]=rn.y,r[2]=ti.z,r[6]=Vr.z,r[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],c=i[1],h=i[5],f=i[9],p=i[13],g=i[2],x=i[6],d=i[10],m=i[14],v=i[3],y=i[7],M=i[11],A=i[15],S=r[0],_=r[4],b=r[8],R=r[12],E=r[1],C=r[5],I=r[9],D=r[13],O=r[2],H=r[6],L=r[10],F=r[14],q=r[3],W=r[7],z=r[11],j=r[15];return s[0]=a*S+o*E+l*O+u*q,s[4]=a*_+o*C+l*H+u*W,s[8]=a*b+o*I+l*L+u*z,s[12]=a*R+o*D+l*F+u*j,s[1]=c*S+h*E+f*O+p*q,s[5]=c*_+h*C+f*H+p*W,s[9]=c*b+h*I+f*L+p*z,s[13]=c*R+h*D+f*F+p*j,s[2]=g*S+x*E+d*O+m*q,s[6]=g*_+x*C+d*H+m*W,s[10]=g*b+x*I+d*L+m*z,s[14]=g*R+x*D+d*F+m*j,s[3]=v*S+y*E+M*O+A*q,s[7]=v*_+y*C+M*H+A*W,s[11]=v*b+y*I+M*L+A*z,s[15]=v*R+y*D+M*F+A*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],c=e[2],h=e[6],f=e[10],p=e[14],g=e[3],x=e[7],d=e[11],m=e[15],v=l*p-u*f,y=o*p-u*h,M=o*f-l*h,A=a*p-u*c,S=a*f-l*c,_=a*h-o*c;return t*(x*v-d*y+m*M)-i*(g*v-d*A+m*S)+r*(g*y-x*A+m*_)-s*(g*M-x*S+d*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],u=e[6],c=e[10];return t*(a*c-o*u)-i*(s*c-o*l)+r*(s*u-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],h=e[9],f=e[10],p=e[11],g=e[12],x=e[13],d=e[14],m=e[15],v=t*o-i*a,y=t*l-r*a,M=t*u-s*a,A=i*l-r*o,S=i*u-s*o,_=r*u-s*l,b=c*x-h*g,R=c*d-f*g,E=c*m-p*g,C=h*d-f*x,I=h*m-p*x,D=f*m-p*d,O=v*D-y*I+M*C+A*E-S*R+_*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/O;return e[0]=(o*D-l*I+u*C)*H,e[1]=(r*I-i*D-s*C)*H,e[2]=(x*_-d*S+m*A)*H,e[3]=(f*S-h*_-p*A)*H,e[4]=(l*E-a*D-u*R)*H,e[5]=(t*D-r*E+s*R)*H,e[6]=(d*M-g*_-m*y)*H,e[7]=(c*_-f*M+p*y)*H,e[8]=(a*I-o*E+u*b)*H,e[9]=(i*E-t*I-s*b)*H,e[10]=(g*S-x*M+m*v)*H,e[11]=(h*M-c*S-p*v)*H,e[12]=(o*R-a*C-l*b)*H,e[13]=(t*C-i*R+r*b)*H,e[14]=(x*y-g*A-d*v)*H,e[15]=(c*A-h*y+f*v)*H,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,u=s*a,c=s*o;return this.set(u*a+i,u*o-r*l,u*l+r*o,0,u*o+r*l,c*o+i,c*l-r*a,0,u*l-r*o,c*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,u=s+s,c=a+a,h=o+o,f=s*u,p=s*c,g=s*h,x=a*c,d=a*h,m=o*h,v=l*u,y=l*c,M=l*h,A=i.x,S=i.y,_=i.z;return r[0]=(1-(x+m))*A,r[1]=(p+M)*A,r[2]=(g-y)*A,r[3]=0,r[4]=(p-M)*S,r[5]=(1-(f+m))*S,r[6]=(d+v)*S,r[7]=0,r[8]=(g+y)*_,r[9]=(d-v)*_,r[10]=(1-(f+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Di.set(r[0],r[1],r[2]).length();const o=Di.set(r[4],r[5],r[6]).length(),l=Di.set(r[8],r[9],r[10]).length();s<0&&(a=-a),pn.copy(this);const u=1/a,c=1/o,h=1/l;return pn.elements[0]*=u,pn.elements[1]*=u,pn.elements[2]*=u,pn.elements[4]*=c,pn.elements[5]*=c,pn.elements[6]*=c,pn.elements[8]*=h,pn.elements[9]*=h,pn.elements[10]*=h,t.setFromRotationMatrix(pn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=2e3,l=!1){const u=this.elements,c=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===2e3)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===2001)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=2e3,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===2e3)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===2001)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=g,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};qs.prototype.isMatrix4=!0;let nt=qs;const Di=new B,pn=new nt,Zu=new B(0,0,0),Ju=new B(1,1,1),ti=new B,Vr=new B,rn=new B,Bo=new nt,zo=new Ln;class fn{constructor(e=0,t=0,i=0,r=fn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],c=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bo,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zo.setFromEuler(this),this.setFromQuaternion(zo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fn.DEFAULT_ORDER="XYZ";class oo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ku=0;const Go=new B,Li=new Ln,zn=new nt,Wr=new B,fr=new B,$u=new B,Qu=new Ln,ko=new B(1,0,0),Ho=new B(0,1,0),Vo=new B(0,0,1),Wo={type:"added"},ju={type:"removed"},Ii={type:"childadded",child:null},da={type:"childremoved",child:null};let pa=!0,ma=!0;class $t extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$t.DEFAULT_UP.clone();const e=new B,t=new fn,i=new Ln,r=new B(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new it}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=pa,this.matrixWorldAutoUpdate=ma,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(ko,e)}rotateY(e){return this.rotateOnAxis(Ho,e)}rotateZ(e){return this.rotateOnAxis(Vo,e)}translateOnAxis(e,t){return Go.copy(e).applyQuaternion(this.quaternion),this.position.add(Go.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ko,e)}translateY(e){return this.translateOnAxis(Ho,e)}translateZ(e){return this.translateOnAxis(Vo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Wr.copy(e):Wr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(fr,Wr,this.up):zn.lookAt(Wr,fr,this.up),this.quaternion.setFromRotationMatrix(zn),r&&(zn.extractRotation(r.matrixWorld),Li.setFromRotationMatrix(zn),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wo),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ju),da.child=e,this.dispatchEvent(da),da.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wo),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,$u),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Qu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),c=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const u in o){const c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ma}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ma=e}}$t.DEFAULT_UP=new B(0,1,0);class Bt extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const eh={type:"move"};class ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const x of e.hand.values()){const d=t.getJointPose(x,i),m=this._getHandJoint(u,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=c.position.distanceTo(h.position),p=.02,g=.005;u.inputState.pinching&&f>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eh)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},fi={h:0,s:0,l:0};function _a(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=pt.workingColorSpace){if(e=io(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=_a(a,s,e+1/3),this.g=_a(a,s,e),this.b=_a(a,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,t=Yt){function i(s){s!==void 0&&parseFloat(s)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){const i=bc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return pt.workingToColorSpace(qt.copy(this),e),Math.round(ht(qt.r*255,0,255))*65536+Math.round(ht(qt.g*255,0,255))*256+Math.round(ht(qt.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(qt.copy(this),t);const i=qt.r,r=qt.g,s=qt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,u;const c=(o+a)/2;if(o===a)l=0,u=0;else{const h=a-o;switch(u=c<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Yt){pt.workingToColorSpace(qt.copy(this),e);const t=qt.r,i=qt.g,r=qt.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(mn),this.setHSL(mn.h+e,mn.s+t,mn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mn),e.getHSL(fi),mn.s===0&&(mn.h=fi.h),fi.s===0&&(fi.h=mn.h);const i=Pr(mn.h,fi.h,t),r=Pr(mn.s,fi.s,t),s=Pr(mn.l,fi.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qt=new Xe;Xe.NAMES=bc;class Xo extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const gn=new B,Gn=new B,xa=new B,kn=new B,Ni=new B,Fi=new B,qo=new B,va=new B,Ma=new B,Sa=new B,ya=new At,ba=new At,Ea=new At;class Zn{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),gn.subVectors(e,t),r.cross(gn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){gn.subVectors(r,t),Gn.subVectors(i,t),xa.subVectors(e,t);const a=gn.dot(gn),o=gn.dot(Gn),l=gn.dot(xa),u=Gn.dot(Gn),c=Gn.dot(xa),h=a*u-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(u*l-o*c)*f,g=(a*c-o*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,kn.x),l.addScaledVector(a,kn.y),l.addScaledVector(o,kn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return ya.setScalar(0),ba.setScalar(0),Ea.setScalar(0),ya.fromBufferAttribute(e,t),ba.fromBufferAttribute(e,i),Ea.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ya,s.x),a.addScaledVector(ba,s.y),a.addScaledVector(Ea,s.z),a}static isFrontFacing(e,t,i,r){return gn.subVectors(i,t),Gn.subVectors(e,t),gn.cross(Gn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),gn.cross(Gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Zn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Zn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Zn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Ni.subVectors(r,i),Fi.subVectors(s,i),va.subVectors(e,i);const l=Ni.dot(va),u=Fi.dot(va);if(l<=0&&u<=0)return t.copy(i);Ma.subVectors(e,r);const c=Ni.dot(Ma),h=Fi.dot(Ma);if(c>=0&&h<=c)return t.copy(r);const f=l*h-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),t.copy(i).addScaledVector(Ni,a);Sa.subVectors(e,s);const p=Ni.dot(Sa),g=Fi.dot(Sa);if(g>=0&&p<=g)return t.copy(s);const x=p*u-l*g;if(x<=0&&u>=0&&g<=0)return o=u/(u-g),t.copy(i).addScaledVector(Fi,o);const d=c*g-p*h;if(d<=0&&h-c>=0&&p-g>=0)return qo.subVectors(s,r),o=(h-c)/(h-c+(p-g)),t.copy(r).addScaledVector(qo,o);const m=1/(d+x+f);return a=x*m,o=f*m,t.copy(i).addScaledVector(Ni,a).addScaledVector(Fi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ei{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_n):_n.fromBufferAttribute(s,a),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xr.copy(i.boundingBox)),Xr.applyMatrix4(e.matrixWorld),this.union(Xr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(dr),qr.subVectors(this.max,dr),Ui.subVectors(e.a,dr),Oi.subVectors(e.b,dr),Bi.subVectors(e.c,dr),!Ta(th,Ui,Oi,Bi,qr)))return!1;ni.subVectors(Oi,Ui),ii.subVectors(Bi,Oi),di.subVectors(Ui,Bi);let t=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-di.z,di.y,ni.z,0,-ni.x,ii.z,0,-ii.x,di.z,0,-di.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-di.y,di.x,0];return Ta(t,Ui,Oi,Bi,qr)?(Yr.crossVectors(ni,ii),t=[Yr.x,Yr.y,Yr.z],Ta(t,Ui,Oi,Bi,qr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Hn=[new B,new B,new B,new B,new B,new B,new B,new B],_n=new B,Xr=new Ei,Ui=new B,Oi=new B,Bi=new B,ni=new B,ii=new B,di=new B,dr=new B,qr=new B,Yr=new B,pi=new B,th=[1,0,0,0,1,0,0,0,1];function Ta(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){pi.fromArray(n,s);const o=r.x*Math.abs(pi.x)+r.y*Math.abs(pi.y)+r.z*Math.abs(pi.z),l=e.dot(pi),u=t.dot(pi),c=i.dot(pi);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}const Ot=new B,Zr=new ce;let nh=0;class tn extends bi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Ys(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Zr.fromBufferAttribute(this,t),Zr.applyMatrix3(e),this.setXY(t,Zr.x,Zr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ro(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):so(e,this.array)}}class Ec extends tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Tc extends tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ft extends tn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const ih=new Ei,pr=new B,wa=new B;class ir{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):ih.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);const t=pr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(pr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(wa)),this.expandByPoint(pr.copy(e.center).sub(wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let rh=0;const ln=new nt,Aa=new $t,zi=new B,sn=new Ei,mr=new Ei,En=new B,Jr=new B,Kr=new B;class Pt extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bu(e)?Tc:Ec)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new it().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,i){return ln.makeTranslation(e,t,i),this.applyMatrix4(ln),this}scale(e,t,i){return ln.makeScale(e,t,i),this.applyMatrix4(ln),this}lookAt(e){return Aa.lookAt(e),Aa.updateMatrix(),this.applyMatrix4(Aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Jr.addVectors(this.boundingBox.min,sn.min),Kr.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Jr),this.boundingBox.expandByPoint(Kr)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Jr.addVectors(sn.min,mr.min),Kr.addVectors(sn.max,mr.max),sn.expandByPoint(Jr),sn.expandByPoint(Kr)):(sn.expandByPoint(mr.min),sn.expandByPoint(mr.max))}sn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)En.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(En));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)En.fromBufferAttribute(o,u),l&&(zi.fromBufferAttribute(e,u),En.add(zi)),r=Math.max(r,i.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new B,l[R]=new B;const c=new B,h=new B,f=new B,p=new ce,g=new ce,x=new ce,d=new B,m=new B;function v(R,E,C){u[R]=u[E]=u[C]=1,c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,C),p.fromBufferAttribute(s,R),g.fromBufferAttribute(s,E),x.fromBufferAttribute(s,C),h.sub(c),f.sub(c),g.sub(p),x.sub(p);const I=1/(g.x*x.y-x.x*g.y);isFinite(I)&&(d.copy(h).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(I),m.copy(f).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(I),o[R].add(d),o[E].add(d),o[C].add(d),l[R].add(m),l[E].add(m),l[C].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,E=y.length;R<E;++R){const C=y[R],I=C.start,D=C.count;for(let O=I,H=Math.min(e.count,I+D);O<H;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const M=new B,A=new B,S=new B,_=new B;function b(R){S.fromBufferAttribute(r,R),_.copy(S);const E=o[R];M.copy(E),M.sub(S.multiplyScalar(S.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),A.crossVectors(_,E);const I=A.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,I)}for(let R=0,E=i.count;R<E;++R)u[R]&&b(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new B,s=new B,a=new B,o=new B,l=new B,u=new B,c=new B,h=new B;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),x=e.getX(f+1),d=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,d),c.subVectors(a,s),h.subVectors(r,s),c.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,d),o.add(c),l.add(c),u.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(d,u.x,u.y,u.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),c.subVectors(a,s),h.subVectors(r,s),c.cross(h),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(o,l){const u=o.array,c=o.itemSize,h=o.normalized,f=new u.constructor(l.length*c);let p=0,g=0;for(let x=0,d=l.length;x<d;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*c;for(let m=0;m<c;m++)f[g++]=u[p++]}return new tn(f,c,h)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],u=e(l,i);t.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let c=0,h=u.length;c<h;c++){const f=u[c],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,f=u.length;h<f;h++){const p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let f=0,p=h.length;f<p;f++)c.push(h[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,c=a.length;u<c;u++){const h=a[u];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Yo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Yo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Yo(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=$n()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Zt=new B;class Bs{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Ys(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Us("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Bs(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Us("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ro(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):so(e,this.data.array)}}const Ra=new B,ah=new B,oh=new it;class si{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Ra.subVectors(i,t).cross(ah.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Ra),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||oh.getNormalMatrix(e),r=this.coplanarPoint(Ra).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let lh=0;class ci extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new si().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class wc extends ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Gi;const gr=new B,ki=new B,Hi=new B,Vi=new ce,_r=new ce,Ac=new nt,$r=new B,xr=new B,Qr=new B,Zo=new ce,Ca=new ce,Jo=new ce;class ch extends $t{constructor(e=new wc){if(super(),this.isSprite=!0,this.type="Sprite",Gi===void 0){Gi=new Pt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new sh(t,5);Gi.setIndex([0,1,2,0,2,3]),Gi.setAttribute("position",new Bs(i,3,0,!1)),Gi.setAttribute("uv",new Bs(i,2,3,!1))}this.geometry=Gi,this.material=e,this.center=new ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ki.setFromMatrixScale(this.matrixWorld),Ac.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ki.multiplyScalar(-Hi.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;jr($r.set(-.5,-.5,0),Hi,a,ki,r,s),jr(xr.set(.5,-.5,0),Hi,a,ki,r,s),jr(Qr.set(.5,.5,0),Hi,a,ki,r,s),Zo.set(0,0),Ca.set(1,0),Jo.set(1,1);let o=e.ray.intersectTriangle($r,xr,Qr,!1,gr);if(o===null&&(jr(xr.set(-.5,.5,0),Hi,a,ki,r,s),Ca.set(0,1),o=e.ray.intersectTriangle($r,Qr,xr,!1,gr),o===null))return;const l=e.ray.origin.distanceTo(gr);l<e.near||l>e.far||t.push({distance:l,point:gr.clone(),uv:Zn.getInterpolation(gr,$r,xr,Qr,Zo,Ca,Jo,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function jr(n,e,t,i,r,s){Vi.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(_r.x=s*Vi.x-r*Vi.y,_r.y=r*Vi.x+s*Vi.y):_r.copy(Vi),n.copy(e),n.x+=_r.x,n.y+=_r.y,n.applyMatrix4(Ac)}const Vn=new B,Pa=new B,es=new B,ts=new B;class lo{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Pa.copy(e).add(t).multiplyScalar(.5),es.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(Pa);const s=e.distanceTo(t)*.5,a=-this.direction.dot(es),o=ts.dot(this.direction),l=-ts.dot(es),u=ts.lengthSq(),c=Math.abs(1-a*a);let h,f,p,g;if(c>0)if(h=a*l-o,f=a*o-l,g=s*c,h>=0)if(f>=-g)if(f<=g){const x=1/c;h*=x,f*=x,p=h*(h+a*f+2*o)+f*(a*h+f+2*l)+u}else f=s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+u;else f=-s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+u;else f<=-g?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+u):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Pa).addScaledVector(es,f),p}intersectSphere(e,t){if(e.radius<0)return null;Vn.subVectors(e.center,this.origin);const i=Vn.dot(this.direction),r=Vn.dot(Vn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,u=o.y,c=o.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,g=t.x-a.x,x=t.y-a.y,d=t.z-a.z,m=i.x-a.x,v=i.y-a.y,y=i.z-a.z,M=Math.abs(l),A=Math.abs(u),S=Math.abs(c);let _,b,R,E,C,I,D,O,H,L,F,q;if(M>=A&&M>=S?(R=l,I=h,H=g,q=m,l>=0?(_=u,b=c,E=f,C=p,D=x,O=d,L=v,F=y):(_=c,b=u,E=p,C=f,D=d,O=x,L=y,F=v)):A>=S?(R=u,I=f,H=x,q=v,u>=0?(_=c,b=l,E=p,C=h,D=d,O=g,L=y,F=m):(_=l,b=c,E=h,C=p,D=g,O=d,L=m,F=y)):(R=c,I=p,H=d,q=y,c>=0?(_=l,b=u,E=h,C=f,D=g,O=x,L=m,F=v):(_=u,b=l,E=f,C=h,D=x,O=g,L=v,F=m)),R===0)return null;const W=_/R,z=b/R,j=1/R,X=E-W*I,re=C-z*I,U=D-W*H,ee=O-z*H,le=L-W*q,_e=F-z*q,ae=le*ee-_e*U,we=X*_e-re*le,ke=U*re-ee*X;if(r){if(ae<0||we<0||ke<0)return null}else if((ae<0||we<0||ke<0)&&(ae>0||we>0||ke>0))return null;const se=ae+we+ke;if(se===0)return null;const ye=j*(ae*I+we*H+ke*q);return(se>0?ye<0:ye>0)?null:this.at(ye/se,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mn extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ko=new nt,mi=new lo,ns=new ir,$o=new B,is=new B,rs=new B,ss=new B,Qo=new B,jo=new B,el=new B,as=new ce,os=new ce,ls=new ce,Da=new At,cs=new At,tl=new B,us=new B;class wt extends $t{constructor(e=new Pt,t=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(a&&l){cs.setScalar(0);for(let u=0,c=a.length;u<c;u++){const h=l[u];h!==0&&(Da.fromBufferAttribute(a[u],t),o?cs.addScaledVector(Da,h):cs.addScaledVector(Da.sub(i),h))}i.add(cs)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ns.copy(i.boundingSphere),ns.applyMatrix4(s),mi.copy(e.ray).recast(e.near),!(ns.containsPoint(mi.origin)===!1&&(mi.intersectSphere(ns,$o)===null||mi.origin.distanceToSquared($o)>(e.far-e.near)**2))&&(Ko.copy(s).invert(),mi.copy(e.ray).applyMatrix4(Ko),!(i.boundingBox!==null&&mi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,mi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const d=f[g],m=a[d.materialIndex],v=Math.max(d.start,p.start),y=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let M=v,A=y;M<A;M+=3){const S=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);r=hs(this,m,e,i,u,c,h,S,_,b),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){const v=o.getX(d),y=o.getX(d+1),M=o.getX(d+2);r=hs(this,a,e,i,u,c,h,v,y,M),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const d=f[g],m=a[d.materialIndex],v=Math.max(d.start,p.start),y=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let M=v,A=y;M<A;M+=3){const S=M,_=M+1,b=M+2;r=hs(this,m,e,i,u,c,h,S,_,b),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){const v=d,y=d+1,M=d+2;r=hs(this,a,e,i,u,c,h,v,y,M),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}}function uh(n,e,t,i,r,s,a,o){let l;if(e.side===1?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===0,o),l===null)return null;us.copy(o),us.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(us);return u<t.near||u>t.far?null:{distance:u,point:us.clone(),object:n}}function hs(n,e,t,i,r,s,a,o,l,u){n.getVertexAttribute("position",o,is),n.getVertexAttribute("position",l,rs),n.getVertexAttribute("position",u,ss);const c=uh(n,e,t,i,is,rs,ss,tl);if(c){const h=new B;Zn.getBarycoord(tl,is,rs,ss,h),r&&(n.getVertexAttribute("uv",o,as),n.getVertexAttribute("uv",l,os),n.getVertexAttribute("uv",u,ls),c.uv=new ce().addScaledVector(as,h.x).addScaledVector(os,h.y).addScaledVector(ls,h.z)),s&&(n.getVertexAttribute("uv1",o,as),n.getVertexAttribute("uv1",l,os),n.getVertexAttribute("uv1",u,ls),c.uv1=new ce().addScaledVector(as,h.x).addScaledVector(os,h.y).addScaledVector(ls,h.z)),a&&(n.getVertexAttribute("normal",o,Qo),n.getVertexAttribute("normal",l,jo),n.getVertexAttribute("normal",u,el),c.normal=new B().addScaledVector(Qo,h.x).addScaledVector(jo,h.y).addScaledVector(el,h.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a:o,b:l,c:u,normal:new B,materialIndex:0};Zn.getNormal(is,rs,ss,f.normal),c.face=f,c.barycoord=h}return c}class Rc extends Vt{constructor(e=null,t=1,i=1,r,s,a,o,l,u=1003,c=1003,h,f){super(null,a,o,l,u,c,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nl extends tn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Wi=new nt,il=new nt,fs=[],rl=new Ei,hh=new nt,vr=new wt,Mr=new ir;class Zs extends wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,hh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Wi),rl.copy(e.boundingBox).applyMatrix4(Wi),this.boundingBox.union(rl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ir),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Wi),Mr.copy(e.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(Mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(i),e.ray.intersectsSphere(Mr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Wi),il.multiplyMatrices(i,Wi),vr.matrixWorld=il,vr.raycast(e,fs);for(let a=0,o=fs.length;a<o;a++){const l=fs[a];l.instanceId=s,l.object=this,t.push(l)}fs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new nl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rc(new Float32Array(r*this.count),r,this.count,1028,1015));const s=this.morphTexture.source.data.data;let a=0;for(let u=0;u<i.length;u++)a+=i[u];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const gi=new ir,fh=new ce(.5,.5),ds=new B;class Nr{constructor(e=new si,t=new si,i=new si,r=new si,s=new si,a=new si){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],u=s[3],c=s[4],h=s[5],f=s[6],p=s[7],g=s[8],x=s[9],d=s[10],m=s[11],v=s[12],y=s[13],M=s[14],A=s[15];if(r[0].setComponents(u-a,p-c,m-g,A-v).normalize(),r[1].setComponents(u+a,p+c,m+g,A+v).normalize(),r[2].setComponents(u+o,p+h,m+x,A+y).normalize(),r[3].setComponents(u-o,p-h,m-x,A-y).normalize(),i)r[4].setComponents(l,f,d,M).normalize(),r[5].setComponents(u-l,p-f,m-d,A-M).normalize();else if(r[4].setComponents(u-l,p-f,m-d,A-M).normalize(),t===2e3)r[5].setComponents(u+l,p+f,m+d,A+M).normalize();else if(t===2001)r[5].setComponents(l,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){gi.center.set(0,0,0);const t=fh.distanceTo(e.center);return gi.radius=.7071067811865476+t,gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ds.x=r.normal.x>0?e.max.x:e.min.x,ds.y=r.normal.y>0?e.max.y:e.min.y,ds.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ds)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const sl=new nt;class co{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];sl.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Nr),i[r].setFromProjectionMatrix(sl,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Nr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new co().copy(this)}}class Cc extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const al=new nt,Za=new lo,ps=new ir,ms=new B;class ol extends $t{constructor(e=new Pt,t=new Cc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ps.copy(i.boundingSphere),ps.applyMatrix4(r),ps.radius+=s,e.ray.intersectsSphere(ps)===!1)return;al.copy(r).invert(),Za.copy(e.ray).applyMatrix4(al);const o=s/r.getMaxScaleOnAxis(),l=o*o,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,x=p;g<x;g++){const d=u.getX(g);ms.fromBufferAttribute(h,d),ll(ms,d,l,r,e,t,this)}}else{const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,x=p;g<x;g++)ms.fromBufferAttribute(h,g),ll(ms,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ll(n,e,t,i,r,s,a){const o=Za.distanceSqToPoint(n);if(o<t){const l=new B;Za.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Pc extends Vt{constructor(e=[],t=301,i,r,s,a,o,l,u,c){super(e,t,i,r,s,a,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Js extends Vt{constructor(e,t,i,r,s,a,o,l,u){super(e,t,i,r,s,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qi extends Vt{constructor(e,t,i=1014,r,s,a,o=1003,l=1003,u,c=1026,h=1){if(c!==1026&&c!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,a,o,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ao(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Dc extends Qi{constructor(e,t=1014,i=301,r,s,a=1003,o=1003,l,u=1026){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,s,a,o,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Lc extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class In extends Pt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],c=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(h,2));function g(x,d,m,v,y,M,A,S,_,b,R){const E=M/_,C=A/b,I=M/2,D=A/2,O=S/2,H=_+1,L=b+1;let F=0,q=0;const W=new B;for(let z=0;z<L;z++){const j=z*C-D;for(let X=0;X<H;X++){const re=X*E-I;W[x]=re*v,W[d]=j*y,W[m]=O,u.push(W.x,W.y,W.z),W[x]=0,W[d]=0,W[m]=S>0?1:-1,c.push(W.x,W.y,W.z),h.push(X/_),h.push(1-z/b),F+=1}}for(let z=0;z<b;z++)for(let j=0;j<_;j++){const X=f+j+H*z,re=f+j+H*(z+1),U=f+(j+1)+H*(z+1),ee=f+(j+1)+H*z;l.push(X,re,ee),l.push(re,U,ee),q+=6}o.addGroup(p,q,R),p+=q,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new In(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ji extends Pt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],f=[],p=[];let g=0;const x=[],d=i/2;let m=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(p,2));function v(){const M=new B,A=new B;let S=0;const _=(t-e)/i;for(let b=0;b<=s;b++){const R=[],E=b/s,C=E*(t-e)+e;for(let I=0;I<=r;I++){const D=I/r,O=D*l+o,H=Math.sin(O),L=Math.cos(O);A.x=C*H,A.y=-E*i+d,A.z=C*L,h.push(A.x,A.y,A.z),M.set(H,_,L).normalize(),f.push(M.x,M.y,M.z),p.push(D,1-E),R.push(g++)}x.push(R)}for(let b=0;b<r;b++)for(let R=0;R<s;R++){const E=x[R][b],C=x[R+1][b],I=x[R+1][b+1],D=x[R][b+1];(e>0||R!==0)&&(c.push(E,C,D),S+=3),(t>0||R!==s-1)&&(c.push(C,I,D),S+=3)}u.addGroup(m,S,0),m+=S}function y(M){const A=g,S=new ce,_=new B;let b=0;const R=M===!0?e:t,E=M===!0?1:-1;for(let I=1;I<=r;I++)h.push(0,d*E,0),f.push(0,E,0),p.push(.5,.5),g++;const C=g;for(let I=0;I<=r;I++){const O=I/r*l+o,H=Math.cos(O),L=Math.sin(O);_.x=R*L,_.y=d*E,_.z=R*H,h.push(_.x,_.y,_.z),f.push(0,E,0),S.x=H*.5+.5,S.y=L*.5*E+.5,p.push(S.x,S.y),g++}for(let I=0;I<r;I++){const D=A+I,O=C+I;M===!0?c.push(O,O+1,D):c.push(O+1,O,D),b+=3}u.addGroup(m,b,M===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ji(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ht extends ji{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ht(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class uo extends Pt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),u(i),c(),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(s.slice(),3)),this.setAttribute("uv",new ft(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const y=new B,M=new B,A=new B;for(let S=0;S<t.length;S+=3)p(t[S+0],y),p(t[S+1],M),p(t[S+2],A),l(y,M,A,v)}function l(v,y,M,A){const S=A+1,_=[];for(let b=0;b<=S;b++){_[b]=[];const R=v.clone().lerp(M,b/S),E=y.clone().lerp(M,b/S),C=S-b;for(let I=0;I<=C;I++)I===0&&b===S?_[b][I]=R:_[b][I]=R.clone().lerp(E,I/C)}for(let b=0;b<S;b++)for(let R=0;R<2*(S-b)-1;R++){const E=Math.floor(R/2);R%2===0?(f(_[b][E+1]),f(_[b+1][E]),f(_[b][E])):(f(_[b][E+1]),f(_[b+1][E+1]),f(_[b+1][E]))}}function u(v){const y=new B;for(let M=0;M<s.length;M+=3)y.x=s[M+0],y.y=s[M+1],y.z=s[M+2],y.normalize().multiplyScalar(v),s[M+0]=y.x,s[M+1]=y.y,s[M+2]=y.z}function c(){const v=new B;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];const M=d(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(M,1-A)}g(),h()}function h(){for(let v=0;v<a.length;v+=6){const y=a[v+0],M=a[v+2],A=a[v+4],S=Math.max(y,M,A),_=Math.min(y,M,A);S>.9&&_<.1&&(y<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function p(v,y){const M=v*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function g(){const v=new B,y=new B,M=new B,A=new B,S=new ce,_=new ce,b=new ce;for(let R=0,E=0;R<s.length;R+=9,E+=6){v.set(s[R+0],s[R+1],s[R+2]),y.set(s[R+3],s[R+4],s[R+5]),M.set(s[R+6],s[R+7],s[R+8]),S.set(a[E+0],a[E+1]),_.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),A.copy(v).add(y).add(M).divideScalar(3);const C=d(A);x(S,E+0,v,C),x(_,E+2,y,C),x(b,E+4,M,C)}}function x(v,y,M,A){A<0&&v.x===1&&(a[y]=v.x-1),M.x===0&&M.z===0&&(a[y]=A/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uo(e.vertices,e.indices,e.radius,e.detail)}}class Fn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,l=s-1,u;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),u=i[r]-a,u<0)o=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const c=i[r],f=i[r+1]-c,p=(a-c)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ce:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new B,r=[],s=[],a=[],o=new B,l=new nt;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new B)}s[0]=new B,a[0]=new B;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),f<=u&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ht(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(ht(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class ho extends Fn{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=u-this.aY;l=f*c-p*h+this.aX,u=f*h+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class dh extends ho{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function fo(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,u){r(a,o,u*(o-s),u*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,u,c,h){let f=(a-s)/u-(o-s)/(u+c)+(o-a)/c,p=(o-a)/c-(l-a)/(c+h)+(l-o)/h;f*=c,p*=c,r(a,o,f,p)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const cl=new B,ul=new B,La=new fo,Ia=new fo,Na=new fo;class po extends Fn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new B){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let u,c;this.closed||o>0?u=r[(o-1)%s]:(ul.subVectors(r[0],r[1]).add(r[0]),u=ul);const h=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?c=r[(o+2)%s]:(cl.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=cl),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(f),p),d=Math.pow(f.distanceToSquared(c),p);x<1e-4&&(x=1),g<1e-4&&(g=x),d<1e-4&&(d=x),La.initNonuniformCatmullRom(u.x,h.x,f.x,c.x,g,x,d),Ia.initNonuniformCatmullRom(u.y,h.y,f.y,c.y,g,x,d),Na.initNonuniformCatmullRom(u.z,h.z,f.z,c.z,g,x,d)}else this.curveType==="catmullrom"&&(La.initCatmullRom(u.x,h.x,f.x,c.x,this.tension),Ia.initCatmullRom(u.y,h.y,f.y,c.y,this.tension),Na.initCatmullRom(u.z,h.z,f.z,c.z,this.tension));return i.set(La.calc(l),Ia.calc(l),Na.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function hl(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function ph(n,e){const t=1-n;return t*t*e}function mh(n,e){return 2*(1-n)*n*e}function gh(n,e){return n*n*e}function Dr(n,e,t,i){return ph(n,e)+mh(n,t)+gh(n,i)}function _h(n,e){const t=1-n;return t*t*t*e}function xh(n,e){const t=1-n;return 3*t*t*n*e}function vh(n,e){return 3*(1-n)*n*n*e}function Mh(n,e){return n*n*n*e}function Lr(n,e,t,i,r){return _h(n,e)+xh(n,t)+vh(n,i)+Mh(n,r)}class Ic extends Fn{constructor(e=new ce,t=new ce,i=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ce){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Lr(e,r.x,s.x,a.x,o.x),Lr(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sh extends Fn{constructor(e=new B,t=new B,i=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new B){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Lr(e,r.x,s.x,a.x,o.x),Lr(e,r.y,s.y,a.y,o.y),Lr(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Nc extends Fn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yh extends Fn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fc extends Fn{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Dr(e,r.x,s.x,a.x),Dr(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uc extends Fn{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Dr(e,r.x,s.x,a.x),Dr(e,r.y,s.y,a.y),Dr(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Oc extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],u=r[a],c=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(hl(o,l.x,u.x,c.x,h.x),hl(o,l.y,u.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new ce().fromArray(r))}return this}}var zs=Object.freeze({__proto__:null,ArcCurve:dh,CatmullRomCurve3:po,CubicBezierCurve:Ic,CubicBezierCurve3:Sh,EllipseCurve:ho,LineCurve:Nc,LineCurve3:yh,QuadraticBezierCurve:Fc,QuadraticBezierCurve3:Uc,SplineCurve:Oc});class bh extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zs[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new zs[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class fl extends bh{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Nc(this.currentPoint.clone(),new ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Fc(this.currentPoint.clone(),new ce(e,t),new ce(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){const o=new Ic(this.currentPoint.clone(),new ce(e,t),new ce(i,r),new ce(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Oc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){const u=new ho(e,t,i,r,s,a,o,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class mo extends fl{constructor(e){super(e),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new fl().fromJSON(r))}return this}}function Eh(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Bc(n,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,u;if(i&&(s=Ch(n,e,s,t)),n.length>80*t){o=n[0],l=n[1];let c=o,h=l;for(let f=t;f<r;f+=t){const p=n[f],g=n[f+1];p<o&&(o=p),g<l&&(l=g),p>c&&(c=p),g>h&&(h=g)}u=Math.max(c-o,h-l),u=u!==0?32767/u:0}return Fr(s,a,t,o,l,u,0),a}function Bc(n,e,t,i,r){let s;if(r===Gh(n,e,t,i)>0)for(let a=e;a<t;a+=i)s=dl(a/i|0,n[a],n[a+1],s);else for(let a=t-i;a>=e;a-=i)s=dl(a/i|0,n[a],n[a+1],s);return s&&er(s,s.next)&&(Or(s),s=s.next),s}function Si(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(er(t,t.next)||Ct(t.prev,t,t.next)===0)){if(Or(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Fr(n,e,t,i,r,s,a){if(!n)return;!a&&s&&Nh(n,i,r,s);let o=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?wh(n,i,r,s):Th(n)){e.push(l.i,n.i,u.i),Or(n),n=u.next,o=u.next;continue}if(n=u,n===o){a?a===1?(n=Ah(Si(n),e),Fr(n,e,t,i,r,s,2)):a===2&&Rh(n,e,t,i,r,s):Fr(Si(n),e,t,i,r,s,1);break}}}function Th(n){const e=n.prev,t=n,i=n.next;if(Ct(e,t,i)>=0)return!1;const r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,u=i.y,c=Math.min(r,s,a),h=Math.min(o,l,u),f=Math.max(r,s,a),p=Math.max(o,l,u);let g=i.next;for(;g!==e;){if(g.x>=c&&g.x<=f&&g.y>=h&&g.y<=p&&Tr(r,o,s,l,a,u,g.x,g.y)&&Ct(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function wh(n,e,t,i){const r=n.prev,s=n,a=n.next;if(Ct(r,s,a)>=0)return!1;const o=r.x,l=s.x,u=a.x,c=r.y,h=s.y,f=a.y,p=Math.min(o,l,u),g=Math.min(c,h,f),x=Math.max(o,l,u),d=Math.max(c,h,f),m=Ja(p,g,e,t,i),v=Ja(x,d,e,t,i);let y=n.prevZ,M=n.nextZ;for(;y&&y.z>=m&&M&&M.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=d&&y!==r&&y!==a&&Tr(o,c,l,h,u,f,y.x,y.y)&&Ct(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=x&&M.y>=g&&M.y<=d&&M!==r&&M!==a&&Tr(o,c,l,h,u,f,M.x,M.y)&&Ct(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=d&&y!==r&&y!==a&&Tr(o,c,l,h,u,f,y.x,y.y)&&Ct(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=d&&M!==r&&M!==a&&Tr(o,c,l,h,u,f,M.x,M.y)&&Ct(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ah(n,e){let t=n;do{const i=t.prev,r=t.next.next;!er(i,r)&&Gc(i,t,t.next,r)&&Ur(i,r)&&Ur(r,i)&&(e.push(i.i,t.i,r.i),Or(t),Or(t.next),t=n=r),t=t.next}while(t!==n);return Si(t)}function Rh(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Oh(a,o)){let l=kc(a,o);a=Si(a,a.next),l=Si(l,l.next),Fr(a,e,t,i,r,s,0),Fr(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function Ch(n,e,t,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,u=Bc(n,o,l,i,!1);u===u.next&&(u.steiner=!0),r.push(Uh(u))}r.sort(Ph);for(let s=0;s<r.length;s++)t=Dh(r[s],t);return t}function Ph(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Dh(n,e){const t=Lh(n,e);if(!t)return e;const i=kc(t,n);return Si(i,i.next),Si(t,t.next)}function Lh(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,a;if(er(n,t))return t;do{if(er(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,u=a.y;let c=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&zc(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);Ur(t,n)&&(h<c||h===c&&(t.x>a.x||t.x===a.x&&Ih(a,t)))&&(a=t,c=h)}t=t.next}while(t!==o);return a}function Ih(n,e){return Ct(n.prev,n,e.prev)<0&&Ct(e.next,n,n.next)<0}function Nh(n,e,t,i){let r=n;do r.z===0&&(r.z=Ja(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Fh(r)}function Fh(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let u=0;u<t&&(o++,a=a.nextZ,!!a);u++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,t*=2}while(e>1);return n}function Ja(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Uh(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function zc(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function Tr(n,e,t,i,r,s,a,o){return!(n===a&&e===o)&&zc(n,e,t,i,r,s,a,o)}function Oh(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Bh(n,e)&&(Ur(n,e)&&Ur(e,n)&&zh(n,e)&&(Ct(n.prev,n,e.prev)||Ct(n,e.prev,e))||er(n,e)&&Ct(n.prev,n,n.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function er(n,e){return n.x===e.x&&n.y===e.y}function Gc(n,e,t,i){const r=_s(Ct(n,e,t)),s=_s(Ct(n,e,i)),a=_s(Ct(t,i,n)),o=_s(Ct(t,i,e));return!!(r!==s&&a!==o||r===0&&gs(n,t,e)||s===0&&gs(n,i,e)||a===0&&gs(t,n,i)||o===0&&gs(t,e,i))}function gs(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function _s(n){return n>0?1:n<0?-1:0}function Bh(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Gc(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ur(n,e){return Ct(n.prev,n,n.next)<0?Ct(n,e,n.next)>=0&&Ct(n,n.prev,e)>=0:Ct(n,e,n.prev)<0||Ct(n,n.next,e)<0}function zh(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function kc(n,e){const t=Ka(n.i,n.x,n.y),i=Ka(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function dl(n,e,t,i){const r=Ka(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Or(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ka(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gh(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}class kh{static triangulate(e,t,i=2){return Eh(e,t,i)}}class Ki{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Ki.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];pl(e),ml(i,e);let a=e.length;t.forEach(pl);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,ml(i,t[l]);const o=kh.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function pl(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ml(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Ks extends Pt{constructor(e=new mo([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];a(u)}this.setAttribute("position",new ft(r,3)),this.setAttribute("uv",new ft(s,2)),this.computeVertexNormals();function a(o){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Hh;let y,M=!1,A,S,_,b;if(m){y=m.getSpacedPoints(c),M=!0,f=!1;const te=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(c,te),S=new B,_=new B,b=new B}f||(d=0,p=0,g=0,x=0);const R=o.extractPoints(u);let E=R.shape;const C=R.holes;!Ki.isClockWise(E)&&(E=E.reverse());for(let te=0,xe=C.length;te<xe;te++){const ue=C[te];Ki.isClockWise(ue)&&(C[te]=ue.reverse())}function D(te){const ue=10000000000000001e-36;let ve=te[0];for(let he=1;he<=te.length;he++){const He=he%te.length,Ne=te[He],Fe=Ne.x-ve.x,Ge=Ne.y-ve.y,Oe=Fe*Fe+Ge*Ge,k=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(ve.x),Math.abs(ve.y)),We=ue*k*k;if(Oe<=We){te.splice(He,1),he--;continue}ve=Ne}}D(E),C.forEach(D);const O=C.length,H=E;for(let te=0;te<O;te++){const xe=C[te];E=E.concat(xe)}function L(te,xe,ue){return xe||mt("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(xe,ue)}const F=E.length;function q(te,xe,ue){let ve,he,He;const Ne=te.x-xe.x,Fe=te.y-xe.y,Ge=ue.x-te.x,Oe=ue.y-te.y,k=Ne*Ne+Fe*Fe,We=Ne*Oe-Fe*Ge;if(Math.abs(We)>Number.EPSILON){const st=Math.sqrt(k),dt=Math.sqrt(Ge*Ge+Oe*Oe),Se=xe.x-Fe/st,Et=xe.y+Ne/st,qe=ue.x-Oe/dt,Qe=ue.y+Ge/dt,P=((qe-Se)*Oe-(Qe-Et)*Ge)/(Ne*Oe-Fe*Ge);ve=Se+Ne*P-te.x,he=Et+Fe*P-te.y;const T=ve*ve+he*he;if(T<=2)return new ce(ve,he);He=Math.sqrt(T/2)}else{let st=!1;Ne>Number.EPSILON?Ge>Number.EPSILON&&(st=!0):Ne<-Number.EPSILON?Ge<-Number.EPSILON&&(st=!0):Math.sign(Fe)===Math.sign(Oe)&&(st=!0),st?(ve=-Fe,he=Ne,He=Math.sqrt(k)):(ve=Ne,he=Fe,He=Math.sqrt(k/2))}return new ce(ve/He,he/He)}const W=[];for(let te=0,xe=H.length,ue=xe-1,ve=te+1;te<xe;te++,ue++,ve++)ue===xe&&(ue=0),ve===xe&&(ve=0),W[te]=q(H[te],H[ue],H[ve]);const z=[];let j,X=W.concat();for(let te=0,xe=O;te<xe;te++){const ue=C[te];j=[];for(let ve=0,he=ue.length,He=he-1,Ne=ve+1;ve<he;ve++,He++,Ne++)He===he&&(He=0),Ne===he&&(Ne=0),j[ve]=q(ue[ve],ue[He],ue[Ne]);z.push(j),X=X.concat(j)}let re;if(d===0)re=Ki.triangulateShape(H,C);else{const te=[],xe=[];for(let ue=0;ue<d;ue++){const ve=ue/d,he=p*Math.cos(ve*Math.PI/2),He=g*Math.sin(ve*Math.PI/2)+x;for(let Ne=0,Fe=H.length;Ne<Fe;Ne++){const Ge=L(H[Ne],W[Ne],He);we(Ge.x,Ge.y,-he),ve===0&&te.push(Ge)}for(let Ne=0,Fe=O;Ne<Fe;Ne++){const Ge=C[Ne];j=z[Ne];const Oe=[];for(let k=0,We=Ge.length;k<We;k++){const st=L(Ge[k],j[k],He);we(st.x,st.y,-he),ve===0&&Oe.push(st)}ve===0&&xe.push(Oe)}}re=Ki.triangulateShape(te,xe)}const U=re.length,ee=g+x;for(let te=0;te<F;te++){const xe=f?L(E[te],X[te],ee):E[te];M?(_.copy(A.normals[0]).multiplyScalar(xe.x),S.copy(A.binormals[0]).multiplyScalar(xe.y),b.copy(y[0]).add(_).add(S),we(b.x,b.y,b.z)):we(xe.x,xe.y,0)}for(let te=1;te<=c;te++)for(let xe=0;xe<F;xe++){const ue=f?L(E[xe],X[xe],ee):E[xe];M?(_.copy(A.normals[te]).multiplyScalar(ue.x),S.copy(A.binormals[te]).multiplyScalar(ue.y),b.copy(y[te]).add(_).add(S),we(b.x,b.y,b.z)):we(ue.x,ue.y,h/c*te)}for(let te=d-1;te>=0;te--){const xe=te/d,ue=p*Math.cos(xe*Math.PI/2),ve=g*Math.sin(xe*Math.PI/2)+x;for(let he=0,He=H.length;he<He;he++){const Ne=L(H[he],W[he],ve);we(Ne.x,Ne.y,h+ue)}for(let he=0,He=C.length;he<He;he++){const Ne=C[he];j=z[he];for(let Fe=0,Ge=Ne.length;Fe<Ge;Fe++){const Oe=L(Ne[Fe],j[Fe],ve);M?we(Oe.x,Oe.y+y[c-1].y,y[c-1].x+ue):we(Oe.x,Oe.y,h+ue)}}}le(),_e();function le(){const te=r.length/3;if(f){let xe=0,ue=F*xe;for(let ve=0;ve<U;ve++){const he=re[ve];ke(he[2]+ue,he[1]+ue,he[0]+ue)}xe=c+d*2,ue=F*xe;for(let ve=0;ve<U;ve++){const he=re[ve];ke(he[0]+ue,he[1]+ue,he[2]+ue)}}else{for(let xe=0;xe<U;xe++){const ue=re[xe];ke(ue[2],ue[1],ue[0])}for(let xe=0;xe<U;xe++){const ue=re[xe];ke(ue[0]+F*c,ue[1]+F*c,ue[2]+F*c)}}i.addGroup(te,r.length/3-te,0)}function _e(){const te=r.length/3;let xe=0;ae(H,xe),xe+=H.length;for(let ue=0,ve=C.length;ue<ve;ue++){const he=C[ue];ae(he,xe),xe+=he.length}i.addGroup(te,r.length/3-te,1)}function ae(te,xe){let ue=te.length;for(;--ue>=0;){const ve=ue;let he=ue-1;he<0&&(he=te.length-1);for(let He=0,Ne=c+d*2;He<Ne;He++){const Fe=F*He,Ge=F*(He+1),Oe=xe+ve+Fe,k=xe+he+Fe,We=xe+he+Ge,st=xe+ve+Ge;se(Oe,k,We,st)}}}function we(te,xe,ue){l.push(te),l.push(xe),l.push(ue)}function ke(te,xe,ue){ye(te),ye(xe),ye(ue);const ve=r.length/3,he=v.generateTopUV(i,r,ve-3,ve-2,ve-1);Ze(he[0]),Ze(he[1]),Ze(he[2])}function se(te,xe,ue,ve){ye(te),ye(xe),ye(ve),ye(xe),ye(ue),ye(ve);const he=r.length/3,He=v.generateSideWallUV(i,r,he-6,he-3,he-2,he-1);Ze(He[0]),Ze(He[1]),Ze(He[3]),Ze(He[1]),Ze(He[2]),Ze(He[3])}function ye(te){r.push(l[te*3+0]),r.push(l[te*3+1]),r.push(l[te*3+2])}function Ze(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Vh(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];i.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new zs[r.type]().fromJSON(r)),new Ks(i,e.options)}}const Hh={generateTopUV:function(n,e,t,i,r){const s=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new ce(s,a),new ce(o,l),new ce(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],h=e[i*3+2],f=e[r*3],p=e[r*3+1],g=e[r*3+2],x=e[s*3],d=e[s*3+1],m=e[s*3+2];return Math.abs(o-c)<Math.abs(a-u)?[new ce(a,1-l),new ce(u,1-h),new ce(f,1-g),new ce(x,1-m)]:[new ce(o,1-l),new ce(c,1-h),new ce(p,1-g),new ce(d,1-m)]}};function Vh(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Un extends uo{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Un(e.radius,e.detail)}}class go extends Pt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ht(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],u=[],c=1/t,h=new B,f=new ce,p=new B,g=new B,x=new B;let d=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:d=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=m*1,p.y=-d,p.z=m*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:d=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=m*1,p.y=-d,p.z=m*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let v=0;v<=t;v++){const y=i+v*c*r,M=Math.sin(y),A=Math.cos(y);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*M,h.y=e[S].y,h.z=e[S].x*A,a.push(h.x,h.y,h.z),f.x=v/t,f.y=S/(e.length-1),o.push(f.x,f.y);const _=l[3*S+0]*M,b=l[3*S+1],R=l[3*S+0]*A;u.push(_,b,R)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){const M=y+v*e.length,A=M,S=M+e.length,_=M+e.length+1,b=M+1;s.push(A,S,b),s.push(_,b,S)}this.setIndex(s),this.setAttribute("position",new ft(a,3)),this.setAttribute("uv",new ft(o,2)),this.setAttribute("normal",new ft(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new go(e.points,e.segments,e.phiStart,e.phiLength)}}class Nn extends Pt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),u=o+1,c=l+1,h=e/o,f=t/l,p=[],g=[],x=[],d=[];for(let m=0;m<c;m++){const v=m*f-a;for(let y=0;y<u;y++){const M=y*h-s;g.push(M,-v,0),x.push(0,0,1),d.push(y/o),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const y=v+u*m,M=v+u*(m+1),A=v+1+u*(m+1),S=v+1+u*m;p.push(y,M,S),p.push(M,A,S)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nn(e.width,e.height,e.widthSegments,e.heightSegments)}}class bt extends Pt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let u=0;const c=[],h=new B,f=new B,p=[],g=[],x=[],d=[];for(let m=0;m<=i;m++){const v=[],y=m/i,M=a+y*o,A=e*Math.cos(M),S=Math.sqrt(e*e-A*A);let _=0;m===0&&a===0?_=.5/t:m===i&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){const R=b/t,E=r+R*s;h.x=-S*Math.cos(E),h.y=A,h.z=S*Math.sin(E),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),d.push(R+_,1-y),v.push(u++)}c.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){const y=c[m][v+1],M=c[m][v],A=c[m+1][v],S=c[m+1][v+1];(m!==0||a>0)&&p.push(y,M,S),(m!==i-1||l<Math.PI)&&p.push(M,A,S)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class li extends Pt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],h=[],f=new B,p=new B,g=new B;for(let x=0;x<=i;x++){const d=a+x/i*o;for(let m=0;m<=r;m++){const v=m/r*s;p.x=(e+t*Math.cos(d))*Math.cos(v),p.y=(e+t*Math.cos(d))*Math.sin(v),p.z=t*Math.sin(d),u.push(p.x,p.y,p.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),g.subVectors(p,f).normalize(),c.push(g.x,g.y,g.z),h.push(m/r),h.push(x/i)}}for(let x=1;x<=i;x++)for(let d=1;d<=r;d++){const m=(r+1)*x+d-1,v=(r+1)*(x-1)+d-1,y=(r+1)*(x-1)+d,M=(r+1)*x+d;l.push(m,v,M),l.push(v,y,M)}this.setIndex(l),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class _o extends Pt{constructor(e=new Uc(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new B,l=new B,u=new ce;let c=new B;const h=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(p,2));function x(){for(let y=0;y<t;y++)d(y);d(s===!1?t:0),v(),m()}function d(y){c=e.getPointAt(y/t,c);const M=a.normals[y],A=a.binormals[y];for(let S=0;S<=r;S++){const _=S/r*Math.PI*2,b=Math.sin(_),R=-Math.cos(_);l.x=R*M.x+b*A.x,l.y=R*M.y+b*A.y,l.z=R*M.z+b*A.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=t;y++)for(let M=1;M<=r;M++){const A=(r+1)*(y-1)+(M-1),S=(r+1)*y+(M-1),_=(r+1)*y+M,b=(r+1)*(y-1)+M;g.push(A,S,b),g.push(S,_,b)}}function v(){for(let y=0;y<=t;y++)for(let M=0;M<=r;M++)u.x=y/t,u.y=M/r,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new _o(new zs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function tr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(gl(r))r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(gl(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Jt(n){const e={};for(let t=0;t<n.length;t++){const i=tr(n[t]);for(const r in i)e[r]=i[r]}return e}function gl(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wh(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hc(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const Br={clone:tr,merge:Jt};var Xh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class en extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xh,this.fragmentShader=qh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=Wh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[i].value=new ce().fromArray(r.value);break;case"v3":this.uniforms[i].value=new B().fromArray(r.value);break;case"v4":this.uniforms[i].value=new At().fromArray(r.value);break;case"m3":this.uniforms[i].value=new it().fromArray(r.value);break;case"m4":this.uniforms[i].value=new nt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Vc extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Yh extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _l extends ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Zh extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Jh extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const xs={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(xl(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!xl(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function xl(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Kh{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,s===!1&&r.onStart!==void 0&&r.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){const h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,f=u.length;h<f;h+=2){const p=u[h],g=u[h+1];if(p.global&&(p.lastIndex=0),p.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const $h=new Kh;class Wc{constructor(e){this.manager=e!==void 0?e:$h,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Wc.DEFAULT_MATERIAL_NAME="__DEFAULT";class xo extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Qh extends xo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Fa=new nt,vl=new B,Ml=new B;class Xc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;vl.setFromMatrixPosition(e.matrixWorld),t.position.copy(vl),Ml.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ml),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Fa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Fa,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(Fa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const vs=new B,Ms=new Ln,Tn=new B;class qc extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vs,Ms,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vs,Ms,Tn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(vs,Ms,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vs,Ms,Tn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}}const ri=new B,Sl=new ce,yl=new ce;class hn extends qc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,Sl,yl),t.subVectors(yl,Sl)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Cr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/u,r*=a.width/l,i*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class jh extends Xc{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}}class bl extends xo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new jh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class vo extends qc{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ef extends Xc{constructor(){super(new vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class tf extends xo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new ef}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ua=new WeakMap;class nf extends Wc{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=xs.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(u=>{Ua.has(a)===!0?(r&&r(Ua.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(u),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(u){return xs.add(`image-bitmap:${e}`,u),t&&t(u),s.manager.itemEnd(e),u}).catch(function(u){r&&r(u),Ua.set(l,u),xs.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});xs.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Xi=-90,qi=1;class Mo extends $t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new hn(Xi,qi,e,t);r.layers=this.layers,this.add(r);const s=new hn(Xi,qi,e,t);s.layers=this.layers,this.add(s);const a=new hn(Xi,qi,e,t);a.layers=this.layers,this.add(a);const o=new hn(Xi,qi,e,t);o.layers=this.layers,this.add(o);const l=new hn(Xi,qi,e,t);l.layers=this.layers,this.add(l);const u=new hn(Xi,qi,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const u of t)this.remove(u);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class rf extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class sf{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=af.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function af(){this._document.hidden===!1&&this.reset()}const El=new nt;class of{constructor(e,t,i=0,r=1/0){this.ray=new lo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return El.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(El),this}intersectObject(e,t=!0,i=[]){return $a(e,this,i,t),i.sort(Tl),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)$a(e[r],this,i,t);return i.sort(Tl),i}}function Tl(n,e){return n.distance-e.distance}function $a(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)$a(s[a],e,t,!0)}}const Ao=class Ao{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};Ao.prototype.isMatrix2=!0;let wl=Ao;function Al(n,e,t,i){const r=lf(i);switch(t){case 1021:return n*e;case 1028:return n*e/r.components*r.byteLength;case 1029:return n*e/r.components*r.byteLength;case 1030:return n*e*2/r.components*r.byteLength;case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case 1023:return n*e*4/r.components*r.byteLength;case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lf(n){switch(n){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:no}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=no);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yc(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function cf(n){const e=new WeakMap;function t(l,u){const c=l.array,h=l.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(u,p),n.bufferData(u,c,h),l.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=n.HALF_FLOAT;else if(c instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,u,c){const h=u.array,f=u.updateRanges;if(n.bindBuffer(c,l),f.length===0)n.bufferSubData(c,0,h);else{f.sort(r);let p=0;for(let g=1;g<f.length;g++){const x=f[p],d=f[g];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++p,f[p]=d)}f.length=p+1;for(let g=0,x=f.length;g<x;g++){const d=f[g];n.bufferSubData(c,d.start*h.BYTES_PER_ELEMENT,h,d.start,d.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(l,u){return l.start-u.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=e.get(l);u&&(n.deleteBuffer(u.buffer),e.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=e.get(l);if(c===void 0)e.set(l,t(l,u));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,u),c.version=l.version}}return{get:s,remove:a,update:o}}var uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hf=`#ifdef USE_ALPHAHASH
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
#endif`,ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gf=`#ifdef USE_AOMAP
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
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xf=`#ifdef USE_BATCHING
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
#endif`,vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ef=`#ifdef USE_BUMPMAP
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
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,If=`#define PI 3.141592653589793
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
} // validated`,Nf=`vec3 transformedNormal = objectNormal;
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
#endif`,Ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kf=`#ifdef USE_GRADIENTMAP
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
}`,$f=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ed=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,td=`#ifdef USE_ANISOTROPY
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
#endif`,nd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ad=`PhysicalMaterial material;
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
#endif`,od=`uniform sampler2D dfgLUT;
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
}`,ld=`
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
#endif`,cd=`#if defined( RE_IndirectDiffuse )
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
#endif`,ud=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,md=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_d=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vd=`#if defined( USE_POINTS_UV )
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
#endif`,Md=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ed=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Td=`#ifdef USE_MORPHTARGETS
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
#endif`,wd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ad=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ld=`#ifdef USE_NORMALMAP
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
#endif`,Id=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ud=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Od=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zd=`float getShadowMask() {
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
}`,Jd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kd=`#ifdef USE_SKINNING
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
#endif`,$d=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qd=`#ifdef USE_SKINNING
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
#endif`,jd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,up=`uniform sampler2D t2D;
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
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fp=`uniform float backgroundBlurriness;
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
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
}`,gp=`#if DEPTH_PACKING == 3200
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
}`,_p=`#define DISTANCE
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
}`,xp=`#define DISTANCE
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`uniform float scale;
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
}`,yp=`uniform vec3 diffuse;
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
}`,bp=`#include <common>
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Tp=`#define LAMBERT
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
}`,wp=`#define LAMBERT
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
}`,Ap=`#define MATCAP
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
}`,Rp=`#define MATCAP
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
}`,Cp=`#define NORMAL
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
}`,Pp=`#define NORMAL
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
}`,Dp=`#define PHONG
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
}`,Lp=`#define PHONG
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
}`,Ip=`#define STANDARD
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
}`,Np=`#define STANDARD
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
}`,Fp=`#define TOON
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
}`,Up=`#define TOON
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
}`,Op=`uniform float size;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,Gp=`uniform vec3 color;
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
}`,kp=`uniform float rotation;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:uf,alphahash_pars_fragment:hf,alphamap_fragment:ff,alphamap_pars_fragment:df,alphatest_fragment:pf,alphatest_pars_fragment:mf,aomap_fragment:gf,aomap_pars_fragment:_f,batching_pars_vertex:xf,batching_vertex:vf,begin_vertex:Mf,beginnormal_vertex:Sf,bsdfs:yf,iridescence_fragment:bf,bumpmap_pars_fragment:Ef,clipping_planes_fragment:Tf,clipping_planes_pars_fragment:wf,clipping_planes_pars_vertex:Af,clipping_planes_vertex:Rf,color_fragment:Cf,color_pars_fragment:Pf,color_pars_vertex:Df,color_vertex:Lf,common:If,defaultnormal_vertex:Nf,displacementmap_pars_vertex:Ff,displacementmap_vertex:Uf,emissivemap_fragment:Of,emissivemap_pars_fragment:Bf,colorspace_fragment:zf,colorspace_pars_fragment:Gf,envmap_fragment:kf,envmap_common_pars_fragment:Hf,envmap_pars_fragment:Vf,envmap_pars_vertex:Wf,envmap_physical_pars_fragment:td,envmap_vertex:Xf,fog_vertex:qf,fog_pars_vertex:Yf,fog_fragment:Zf,fog_pars_fragment:Jf,gradientmap_pars_fragment:Kf,lightmap_pars_fragment:$f,lights_lambert_fragment:Qf,lights_lambert_pars_fragment:jf,lights_pars_begin:ed,lights_toon_fragment:nd,lights_toon_pars_fragment:id,lights_phong_fragment:rd,lights_phong_pars_fragment:sd,lights_physical_fragment:ad,lights_physical_pars_fragment:od,lights_fragment_begin:ld,lights_fragment_maps:cd,lights_fragment_end:ud,lightprobes_pars_fragment:hd,logdepthbuf_fragment:fd,logdepthbuf_pars_fragment:dd,logdepthbuf_pars_vertex:pd,logdepthbuf_vertex:md,map_fragment:gd,map_pars_fragment:_d,map_particle_fragment:xd,map_particle_pars_fragment:vd,metalnessmap_fragment:Md,metalnessmap_pars_fragment:Sd,morphinstance_vertex:yd,morphcolor_vertex:bd,morphnormal_vertex:Ed,morphtarget_pars_vertex:Td,morphtarget_vertex:wd,normal_fragment_begin:Ad,normal_fragment_maps:Rd,normal_pars_fragment:Cd,normal_pars_vertex:Pd,normal_vertex:Dd,normalmap_pars_fragment:Ld,clearcoat_normal_fragment_begin:Id,clearcoat_normal_fragment_maps:Nd,clearcoat_pars_fragment:Fd,iridescence_pars_fragment:Ud,opaque_fragment:Od,packing:Bd,premultiplied_alpha_fragment:zd,project_vertex:Gd,dithering_fragment:kd,dithering_pars_fragment:Hd,roughnessmap_fragment:Vd,roughnessmap_pars_fragment:Wd,shadowmap_pars_fragment:Xd,shadowmap_pars_vertex:qd,shadowmap_vertex:Yd,shadowmask_pars_fragment:Zd,skinbase_vertex:Jd,skinning_pars_vertex:Kd,skinning_vertex:$d,skinnormal_vertex:Qd,specularmap_fragment:jd,specularmap_pars_fragment:ep,tonemapping_fragment:tp,tonemapping_pars_fragment:np,transmission_fragment:ip,transmission_pars_fragment:rp,uv_pars_fragment:sp,uv_pars_vertex:ap,uv_vertex:op,worldpos_vertex:lp,background_vert:cp,background_frag:up,backgroundCube_vert:hp,backgroundCube_frag:fp,cube_vert:dp,cube_frag:pp,depth_vert:mp,depth_frag:gp,distance_vert:_p,distance_frag:xp,equirect_vert:vp,equirect_frag:Mp,linedashed_vert:Sp,linedashed_frag:yp,meshbasic_vert:bp,meshbasic_frag:Ep,meshlambert_vert:Tp,meshlambert_frag:wp,meshmatcap_vert:Ap,meshmatcap_frag:Rp,meshnormal_vert:Cp,meshnormal_frag:Pp,meshphong_vert:Dp,meshphong_frag:Lp,meshphysical_vert:Ip,meshphysical_frag:Np,meshtoon_vert:Fp,meshtoon_frag:Up,points_vert:Op,points_frag:Bp,shadow_vert:zp,shadow_frag:Gp,sprite_vert:kp,sprite_frag:Hp};class So extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Pc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new In(5,5,5),s=new en({name:"CubemapFromEquirect",uniforms:tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;const a=new wt(r,s),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new Mo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class Zc{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Mo(1,10,null),this._boxMesh=new wt(new In(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cl(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rl(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cl(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Gs(n,e,t){return new So(n,{minFilter:1008,generateMipmaps:e,type:1016,colorSpace:Is,depthBuffer:t})}function rr(n,e,t){return new en({name:n,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Rl(n){return rr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cl(n){return rr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Vp=256,Pl=256,Wp=512;class Xp{constructor(e){this._cubeMapGenerator=new Zc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Os(6/s),16),Vp),o=Math.min(2*a,Pl),l=2/o,u=2/a,c=Math.max(Math.sqrt(Math.max(s*s-u*u/3-l*l/6,0)),.25*u);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Gs(a,!1,!1),i.texture.minFilter=1006);const h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=qp());const f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(c*c),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,r=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Os(r),Pl),Wp);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gs(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function qp(){return rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Le={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Cn={basic:{uniforms:Jt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Jt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Jt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Jt([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Jt([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Jt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Jt([Le.points,Le.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Jt([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Jt([Le.common,Le.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Jt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Jt([Le.sprite,Le.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:Jt([Le.common,Le.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:Jt([Le.lights,Le.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Cn.physical={uniforms:Jt([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const Ss={r:0,b:0,g:0},Yp=new nt,Jc=new it;Jc.set(-1,0,0,0,1,0,0,0,1);function Zp(n,e,t,i,r,s){const a=new Xe(0);let o=r===!0?0:1,l,u,c=null,h=0,f=null,p=new WeakMap,g=null;function x(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){const _=S.mapping;(_===301||_===302||_===303||_===304)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=d(A):S=e.get(S)}return S}function d(A){const S=A.background;let _=p.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(A,_));const b=A.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==b){const R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new Xp(n)),_.renderTarget=g.fromTexture(S,b,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function m(A){let S=!1;const _=x(A);_===null?y(a,o):_&&_.isColor&&(y(_,1),S=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(A,S){const _=x(S);_&&_.isCubeTexture?(u===void 0&&(u=new wt(new In(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:tr(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Yp.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Jc),u.material.toneMapped=pt.getTransfer(_.colorSpace)!==Mt,(c!==_||h!==_.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=_,h=_.version,f=n.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new wt(new Nn(2,2),new en({name:"BackgroundMaterial",uniforms:tr(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=pt.getTransfer(_.colorSpace)!==Mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||h!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=_,h=_.version,f=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function y(A,S){A.getRGB(Ss,Hc(n)),t.buffers.color.setClear(Ss.r,Ss.g,Ss.b,S,s)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,y(a,o)},render:m,addToRenderList:v,dispose:M}}function Jp(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(C,I,D,O,H){let L=!1;const F=h(C,O,D,I);s!==F&&(s=F,u(s.object)),L=p(C,O,D,H),L&&g(C,O,D,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,M(C,I,D,O),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function u(C){return n.bindVertexArray(C)}function c(C){return n.deleteVertexArray(C)}function h(C,I,D,O){const H=O.wireframe===!0;let L=i[I.id];L===void 0&&(L={},i[I.id]=L);const F=C.isInstancedMesh===!0?C.id:0;let q=L[F];q===void 0&&(q={},L[F]=q);let W=q[D.id];W===void 0&&(W={},q[D.id]=W);let z=W[H];return z===void 0&&(z=f(l()),W[H]=z),z}function f(C){const I=[],D=[],O=[];for(let H=0;H<t;H++)I[H]=0,D[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:O,object:C,attributes:{},index:null}}function p(C,I,D,O){const H=s.attributes,L=I.attributes;let F=0;const q=D.getAttributes();for(const W in q)if(q[W].location>=0){const j=H[W];let X=L[W];if(X===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),j===void 0||j.attribute!==X||X&&j.data!==X.data)return!0;F++}return s.attributesNum!==F||s.index!==O}function g(C,I,D,O){const H={},L=I.attributes;let F=0;const q=D.getAttributes();for(const W in q)if(q[W].location>=0){let j=L[W];j===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(j=C.instanceColor));const X={};X.attribute=j,j&&j.data&&(X.data=j.data),H[W]=X,F++}s.attributes=H,s.attributesNum=F,s.index=O}function x(){const C=s.newAttributes;for(let I=0,D=C.length;I<D;I++)C[I]=0}function d(C){m(C,0)}function m(C,I){const D=s.newAttributes,O=s.enabledAttributes,H=s.attributeDivisors;D[C]=1,O[C]===0&&(n.enableVertexAttribArray(C),O[C]=1),H[C]!==I&&(n.vertexAttribDivisor(C,I),H[C]=I)}function v(){const C=s.newAttributes,I=s.enabledAttributes;for(let D=0,O=I.length;D<O;D++)I[D]!==C[D]&&(n.disableVertexAttribArray(D),I[D]=0)}function y(C,I,D,O,H,L,F){F===!0?n.vertexAttribIPointer(C,I,D,H,L):n.vertexAttribPointer(C,I,D,O,H,L)}function M(C,I,D,O){x();const H=O.attributes,L=D.getAttributes(),F=I.defaultAttributeValues;for(const q in L){const W=L[q];if(W.location>=0){let z=H[q];if(z===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(z=C.instanceColor)),z!==void 0){const j=z.normalized,X=z.itemSize,re=e.get(z);if(re===void 0)continue;const U=re.buffer,ee=re.type,le=re.bytesPerElement,_e=ee===n.INT||ee===n.UNSIGNED_INT||z.gpuType===1013;if(z.isInterleavedBufferAttribute){const ae=z.data,we=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,ke=z.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let se=0;se<W.locationSize;se++)m(W.location+se,ae.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let se=0;se<W.locationSize;se++)d(W.location+se);n.bindBuffer(n.ARRAY_BUFFER,U);for(let se=0;se<W.locationSize;se++)y(W.location+se,X/W.locationSize,ee,j,we*le,(ke+X/W.locationSize*se)*le,_e)}else{if(z.isInstancedBufferAttribute){for(let ae=0;ae<W.locationSize;ae++)m(W.location+ae,z.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ae=0;ae<W.locationSize;ae++)d(W.location+ae);n.bindBuffer(n.ARRAY_BUFFER,U);for(let ae=0;ae<W.locationSize;ae++)y(W.location+ae,X/W.locationSize,ee,j,X*le,X/W.locationSize*ae*le,_e)}}else if(F!==void 0){const j=F[q];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(W.location,j);break;case 3:n.vertexAttrib3fv(W.location,j);break;case 4:n.vertexAttrib4fv(W.location,j);break;default:n.vertexAttrib1fv(W.location,j)}}}}v()}function A(){R();for(const C in i){const I=i[C];for(const D in I){const O=I[D];for(const H in O){const L=O[H];for(const F in L)c(L[F].object),delete L[F];delete O[H]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;const I=i[C.id];for(const D in I){const O=I[D];for(const H in O){const L=O[H];for(const F in L)c(L[F].object),delete L[F];delete O[H]}}delete i[C.id]}function _(C){for(const I in i){const D=i[I];for(const O in D){const H=D[O];if(H[C.id]===void 0)continue;const L=H[C.id];for(const F in L)c(L[F].object),delete L[F];delete H[C.id]}}}function b(C){for(const I in i){const D=i[I],O=C.isInstancedMesh===!0?C.id:0,H=D[O];if(H!==void 0){for(const L in H){const F=H[L];for(const q in F)c(F[q].object),delete F[q];delete H[L]}delete D[O],Object.keys(D).length===0&&delete i[I]}}}function R(){E(),a=!0,s!==r&&(s=r,u(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:d,disableUnusedAttributes:v}}function Kp(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function o(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let p=0;p<c;p++)f+=u[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function $p(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==1023&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const b=_===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==1009&&_!==1015&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(je("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:A,samples:S}}function Qp(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new si,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=c(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,x=h.clipIntersection,d=h.clipShadows,m=n.get(h);if(!r||g===null||g.length===0||s&&!d)s?c(null):u();else{const v=s?0:i,y=v*4;let M=m.clippingState||null;l.value=M,M=c(g,f,y,p);for(let A=0;A!==y;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,f,p,g){const x=h!==null?h.length:0;let d=null;if(x!==0){if(d=l.value,g!==!0||d===null){const m=p+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let y=0,M=p;y!==x;++y,M+=4)a.copy(h[y]).applyMatrix4(v,o),a.normal.toArray(d,M),d[M+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}const Dl=256,jp=3,e0=20,Kc=256,$c=16,t0=3,n0=new B,i0=new Xe;class ks{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=n0}=s,l=this._renderer;this._setSize(a);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(i0));const d=new Mo(i,r,c);return d.position.copy(o),d.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=g,e.background=x,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dl,Os(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Dl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Gs(e,!1,!1),i=Math.log2(e)-jp;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Gs(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=r0(),this._integrationMaterial=s0());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/$c);for(let a=0;a<=i;a++){const o=ks.lodToRoughness(a,i);if(a>i-t0)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Kc*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=a0());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}}function r0(){return rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kc}u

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
	`)}function s0(){return rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$c}},`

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
	`)}function a0(){return rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e0}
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
	`)}function o0(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?a(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===303||p===304)if(e.has(f)){const g=e.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const x=new So(g.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",u),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,g=p===303||p===304,x=p===301||p===302;if(g||x){let d=t.get(f);const m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new ks(n)),d=g?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{const v=f.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new ks(n)),d=g?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",c),d.texture):null}}}return f}function o(f,p){return p===303?f.mapping=301:p===304&&(f.mapping=302),f}function l(f){let p=0;const g=6;for(let x=0;x<g;x++)f[x]!==void 0&&p++;return p===g}function u(f){const p=f.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function c(f){const p=f.target;p.removeEventListener("dispose",c);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function l0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Jn("WebGLRenderer: "+i+" extension not supported."),r}}}function c0(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const d in g.attributes)e.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);const x=s.get(g);x&&(e.remove(x),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function c(g){const x=g.attributes;for(const d in x)e.update(x[d],n.ARRAY_BUFFER)}function h(g){const x=g.index,d=g.attributes.position;let m=0;if(d===void 0)return;const v=x!==null?x.count:d.count-1,y=d.count>=65535?Tc:Ec,M=new y(Math.ceil(v/3)*6,1),A=M.array;if(x!==null){const _=x.array;m=x.version;for(let b=0,R=0;b<v;b+=3){const E=_[b+0],C=_[b+1],I=_[b+2];A[R++]=E,A[R++]=C,A[R++]=C,A[R++]=I,A[R++]=I,A[R++]=E}}else{m=d.version;for(let _=0,b=0;_<v;_+=3){const R=_+0,E=_+1,C=_+2;A[b++]=R,A[b++]=E,A[b++]=E,A[b++]=C,A[b++]=C,A[b++]=R}}M.version=m;const S=s.get(g);S&&e.remove(S),s.set(g,M)}function f(g){const x=s.get(g);if(x){const d=g.index;d!==null&&x.version<d.version&&h(g)}else h(g);return s.get(g)}function p(){for(const g in r){const x=r[g].deref();x!==void 0&&l(x)}}return{get:u,update:c,getWireframeAttribute:f,dispose:p}}function u0(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*a),t.update(f,i,1)}function u(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,h*a,p),t.update(f,i,p))}function c(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,p);let x=0;for(let d=0;d<p;d++)x+=f[d];t.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function h0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function f0(n,e,t){const i=new WeakMap,r=new At;function s(a,o,l){const u=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let R=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const S=new Float32Array(M*A*4*h),_=new yc(S,M,A,h);_.type=1015,_.needsUpdate=!0;const b=y*4;for(let E=0;E<h;E++){const C=d[E],I=m[E],D=v[E],O=M*A*4*E;for(let H=0;H<C.count;H++){const L=H*b;p===!0&&(r.fromBufferAttribute(C,H),S[O+L+0]=r.x,S[O+L+1]=r.y,S[O+L+2]=r.z,S[O+L+3]=0),g===!0&&(r.fromBufferAttribute(I,H),S[O+L+4]=r.x,S[O+L+5]=r.y,S[O+L+6]=r.z,S[O+L+7]=0),x===!0&&(r.fromBufferAttribute(D,H),S[O+L+8]=r.x,S[O+L+9]=r.y,S[O+L+10]=r.z,S[O+L+11]=D.itemSize===4?r.w:1)}}f={count:h,texture:_,size:new ce(M,A)},i.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<u.length;x++)p+=u[x];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function d0(n,e,t,i,r){let s=new WeakMap;function a(u){const c=r.render.frame,h=u.geometry,f=e.get(u,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function o(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}const p0={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function m0(n,e,t,i,r,s){const a=new Kt(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,u=null;const c=new Pt;c.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ft([0,2,0,0,2,0],2));const h=new Vc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new wt(c,h),p=new vo(-1,1,1,-1,0,1);let g=null,x=null,d=!1,m,v=null,y=[],M=!1,A=performance.now();this.setSize=function(S,_){a.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let b=0;b<y.length;b++){const R=y[b];R.setSize&&R.setSize(S,_)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;const _=a.width,b=a.height;y.length>0&&o===null&&(o=new Kt(_,b,{type:1016,depthBuffer:!1,stencilBuffer:!1}),l=new Kt(_,b,{type:1016,depthBuffer:!1,stencilBuffer:!1}));const R=r===!0&&y.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&u===null&&(u=new Qi(_,b),s===!0&&(u.format=1027,u.type=1020)),a.dispose(),a.depthTexture=R?u:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<y.length;E++){const C=y[E];C.setSize&&C.setSize(_,b),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(u)}},this.begin=function(S,_){if(d||S.toneMapping===0&&y.length===0)return!1;if(v=_,_!==null){const b=_.width,R=_.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return M===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=0,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,d=!0;const _=performance.now(),b=(_-A)/1e3;A=_;let R=a,E=o;for(let C=0;C<y.length;C++){const I=y[C];I.enabled!==!1&&(I.render(S,E,R,b),I.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,h.defines={},pt.getTransfer(g)===Mt&&(h.defines.SRGB_TRANSFER="");const C=p0[x];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(v),S.render(f,p),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),c.dispose(),h.dispose()}}const Qc=new Vt,jc=new Qi(1,1),eu=new Dc(1),tu=new yc,nu=new Yu,iu=new Pc,Ll=[],Il=[],Nl=new Float32Array(16),Fl=new Float32Array(9),Ul=new Float32Array(4);function sr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Ll[r];if(s===void 0&&(s=new Float32Array(r),Ll[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $s(n,e){let t=Il[e];t===void 0&&(t=new Int32Array(e),Il[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function g0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function x0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function v0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function M0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,i))return;Ul.set(i),n.uniformMatrix2fv(this.addr,!1,Ul),Gt(t,i)}}function S0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,i))return;Fl.set(i),n.uniformMatrix3fv(this.addr,!1,Fl),Gt(t,i)}}function y0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,i))return;Nl.set(i),n.uniformMatrix4fv(this.addr,!1,Nl),Gt(t,i)}}function b0(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function E0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function T0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function w0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function A0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function R0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function C0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function P0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function Qs(n){return n.version===0&&(n.compareFunction=519,n.needsUpdate=!0),n}function D0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Qs(jc):s=Qc,t.setTexture2D(e||s,r)}function L0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||nu,r)}function I0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Qs(eu):s=iu,t.setTextureCube(e||s,r)}function N0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||tu,r)}function F0(n){switch(n){case 5126:return g0;case 35664:return _0;case 35665:return x0;case 35666:return v0;case 35674:return M0;case 35675:return S0;case 35676:return y0;case 5124:case 35670:return b0;case 35667:case 35671:return E0;case 35668:case 35672:return T0;case 35669:case 35673:return w0;case 5125:return A0;case 36294:return R0;case 36295:return C0;case 36296:return P0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return L0;case 35680:case 36300:case 36308:case 36293:return I0;case 36289:case 36303:case 36311:case 36292:return N0}}function U0(n,e){n.uniform1fv(this.addr,e)}function O0(n,e){const t=sr(e,this.size,2);n.uniform2fv(this.addr,t)}function B0(n,e){const t=sr(e,this.size,3);n.uniform3fv(this.addr,t)}function z0(n,e){const t=sr(e,this.size,4);n.uniform4fv(this.addr,t)}function G0(n,e){const t=sr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function k0(n,e){const t=sr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function H0(n,e){const t=sr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function V0(n,e){n.uniform1iv(this.addr,e)}function W0(n,e){n.uniform2iv(this.addr,e)}function X0(n,e){n.uniform3iv(this.addr,e)}function q0(n,e){n.uniform4iv(this.addr,e)}function Y0(n,e){n.uniform1uiv(this.addr,e)}function Z0(n,e){n.uniform2uiv(this.addr,e)}function J0(n,e){n.uniform3uiv(this.addr,e)}function K0(n,e){n.uniform4uiv(this.addr,e)}function $0(n,e,t){const i=this.cache,r=e.length,s=$s(t,r);zt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Qs(jc):a=Qc;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Q0(n,e,t){const i=this.cache,r=e.length,s=$s(t,r);zt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||nu,s[a])}function j0(n,e,t){const i=this.cache,r=e.length,s=$s(t,r);zt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Qs(eu):a=iu;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function em(n,e,t){const i=this.cache,r=e.length,s=$s(t,r);zt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||tu,s[a])}function tm(n){switch(n){case 5126:return U0;case 35664:return O0;case 35665:return B0;case 35666:return z0;case 35674:return G0;case 35675:return k0;case 35676:return H0;case 5124:case 35670:return V0;case 35667:case 35671:return W0;case 35668:case 35672:return X0;case 35669:case 35673:return q0;case 5125:return Y0;case 36294:return Z0;case 36295:return J0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return em}}class nm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=F0(t.type)}}class im{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tm(t.type)}}class rm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Oa=/(\w+)(\])?(\[|\.)?/g;function Ol(n,e){n.seq.push(e),n.map[e.id]=e}function sm(n,e,t){const i=n.name,r=i.length;for(Oa.lastIndex=0;;){const s=Oa.exec(i),a=Oa.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===r){Ol(t,u===void 0?new nm(o,n,e):new im(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new rm(o),Ol(t,h)),t=h}}}class Ps{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);sm(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Bl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const am=37297;let om=0;function lm(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const zl=new it;function cm(n){pt._getMatrix(zl,pt.workingColorSpace,n);const e=`mat3( ${zl.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case Ns:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Gl(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+lm(n.getShaderSource(e),o)}else return s}function um(n,e){const t=cm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const hm={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function fm(n,e){const t=hm[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ys=new B;function dm(){pt.getLuminanceCoefficients(ys);const n=ys.x.toFixed(4),e=ys.y.toFixed(4),t=ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function mm(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function gm(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function wr(n){return n!==""}function kl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _m=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(n){return n.replace(_m,xm)}function xm(n,e){const t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qa(t)}const vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vl(n){return n.replace(vm,Mm)}function Mm(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Wl(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Sm={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function ym(n){return Sm[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const bm={302:"ENVMAP_MODE_REFRACTION"};function Em(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":bm[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Tm={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function wm(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Tm[n.combine]||"ENVMAP_BLENDING_NONE"}function Am(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=ym(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Em(t),h=wm(t),f=pm(t),p=mm(s),g=r.createProgram();let x,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wr).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wr).join(`
`),d.length>0&&(d+=`
`)):(x=[Wl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),d=[Wl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?ut.tonemapping_pars_fragment:"",t.toneMapping!==0?fm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,um("linearToOutputTexel",t.outputColorSpace),dm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wr).join(`
`)),a=Qa(a),a=kl(a,t),a=Hl(a,t),o=Qa(o),o=kl(o,t),o=Hl(o,t),a=Vl(a),o=Vl(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",t.glslVersion===Lo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=m+x+a,y=m+d+o,M=Bl(r,r.VERTEX_SHADER,v),A=Bl(r,r.FRAGMENT_SHADER,y);r.attachShader(g,M),r.attachShader(g,A),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function S(E){if(n.debug.checkShaderErrors){const C=r.getProgramInfoLog(g)||"",I=r.getShaderInfoLog(M)||"",D=r.getShaderInfoLog(A)||"",O=C.trim(),H=I.trim(),L=D.trim();let F=!0,q=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,M,A);else{const W=Gl(r,M,"vertex"),z=Gl(r,A,"fragment");mt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+W+`
`+z)}else O!==""?je("WebGLProgram: Program Info Log:",O):(H===""||L==="")&&(q=!1);q&&(E.diagnostics={runnable:F,programLog:O,vertexShader:{log:H,prefix:x},fragmentShader:{log:L,prefix:d}})}r.deleteShader(M),r.deleteShader(A),_=new Ps(r,g),b=gm(r,g)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(g,am)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=om++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}let Rm=0;class Cm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Pm(e),t.set(e,i)),i}}class Pm{constructor(e){this.id=Rm++,this.code=e,this.usedTimes=0}}function Dm(n){return n===1030||n===37490||n===36285}function Lm(n,e,t,i,r,s){const a=new oo,o=new Cm,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,R,E,C,I){const D=E.fog,O=C.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,L=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=e.get(_.envMap||H,L),q=f[_.type];let W=i.precision;_.precision!==null&&(W=i.getMaxPrecision(_.precision),W!==_.precision&&je("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));const z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,j=z!==void 0?z.length:0;let X=0;O.morphAttributes.position!==void 0&&(X=1),O.morphAttributes.normal!==void 0&&(X=2),O.morphAttributes.color!==void 0&&(X=3);let re,U,ee,le;if(q){const Ce=Cn[q];re=Ce.vertexShader,U=Ce.fragmentShader}else{re=_.vertexShader,U=_.fragmentShader;const Ce=o.getVertexShaderStage(_),at=o.getFragmentShaderStage(_);o.update(_,Ce,at),ee=Ce.id,le=at.id}const _e=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),we=C.isInstancedMesh===!0,ke=C.isBatchedMesh===!0,se=!!_.map,ye=!!_.matcap,Ze=!!F,te=Ze&&F.isPMREMTexture===!0,xe=!!_.aoMap,ue=!!_.lightMap,ve=!!_.bumpMap&&_.wireframe===!1,he=!!_.normalMap,He=!!_.displacementMap,Ne=!!_.emissiveMap,Fe=!!_.metalnessMap,Ge=!!_.roughnessMap,Oe=_.anisotropy>0,k=_.clearcoat>0,We=_.diffuseRoughness>0,st=_.dispersion>0,dt=_.retroreflectivity>0,Se=_.iridescence>0,Et=_.sheen>0,qe=_.transmission>0,Qe=Oe&&!!_.anisotropyMap,P=k&&!!_.clearcoatMap,T=k&&!!_.clearcoatNormalMap,J=k&&!!_.clearcoatRoughnessMap,pe=We&&!!_.diffuseRoughnessMap,oe=Se&&!!_.iridescenceMap,Te=Se&&!!_.iridescenceThicknessMap,Ae=Et&&!!_.sheenColorMap,ie=Et&&!!_.sheenRoughnessMap,$=!!_.specularMap,ge=!!_.specularColorMap,Ie=!!_.specularIntensityMap,N=qe&&!!_.transmissionMap,ne=qe&&!!_.thicknessMap,fe=!!_.gradientMap,Me=!!_.alphaMap,Re=_.alphaTest>0,Pe=!!_.alphaHash,Ke=!!_.extensions;let de=0;_.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(de=n.toneMapping);const et=te?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ze={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:re,fragmentShader:U,defines:_.defines,customVertexShaderID:ee,customFragmentShaderID:le,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:ke,batchingColor:ke&&C._colorsTexture!==null,instancing:we,instancingColor:we&&C.instanceColor!==null,instancingMorph:we&&C.morphTexture!==null,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:se,matcap:ye,envMap:Ze,envMapMode:Ze&&F.mapping,envMapPMREM:te,envMapMaxLod:te?et.length-1:null,envMapSize:te?et[0].width:null,aoMap:xe,lightMap:ue,bumpMap:ve,normalMap:he,displacementMap:He,emissiveMap:Ne,normalMapObjectSpace:he&&_.normalMapType===1,normalMapTangentSpace:he&&_.normalMapType===0,packedNormalMap:he&&_.normalMapType===0&&Dm(_.normalMap.format),metalnessMap:Fe,roughnessMap:Ge,anisotropy:Oe,anisotropyMap:Qe,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:J,diffuseRoughness:We,diffuseRoughnessMap:pe,dispersion:st,retroreflection:dt,iridescence:Se,iridescenceMap:oe,iridescenceThicknessMap:Te,sheen:Et,sheenColorMap:Ae,sheenRoughnessMap:ie,specularMap:$,specularColorMap:ge,specularIntensityMap:Ie,transmission:qe,transmissionMap:N,thicknessMap:ne,gradientMap:fe,opaque:_.transparent===!1&&_.blending===1&&_.alphaToCoverage===!1,alphaMap:Me,alphaTest:Re,alphaHash:Pe,combine:_.combine,mapUv:se&&p(_.map.channel),aoMapUv:xe&&p(_.aoMap.channel),lightMapUv:ue&&p(_.lightMap.channel),bumpMapUv:ve&&p(_.bumpMap.channel),normalMapUv:he&&p(_.normalMap.channel),displacementMapUv:He&&p(_.displacementMap.channel),emissiveMapUv:Ne&&p(_.emissiveMap.channel),metalnessMapUv:Fe&&p(_.metalnessMap.channel),roughnessMapUv:Ge&&p(_.roughnessMap.channel),anisotropyMapUv:Qe&&p(_.anisotropyMap.channel),clearcoatMapUv:P&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(_.sheenRoughnessMap.channel),specularMapUv:$&&p(_.specularMap.channel),specularColorMapUv:ge&&p(_.specularColorMap.channel),specularIntensityMapUv:Ie&&p(_.specularIntensityMap.channel),transmissionMapUv:N&&p(_.transmissionMap.channel),thicknessMapUv:ne&&p(_.thicknessMap.channel),alphaMapUv:Me&&p(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(he||Oe),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(se||Me),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&he===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:X,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:se&&_.map.isVideoTexture===!0&&pt.getTransfer(_.map.colorSpace)===Mt,decodeVideoTextureEmissive:Ne&&_.emissiveMap.isVideoTexture===!0&&pt.getTransfer(_.emissiveMap.colorSpace)===Mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===2,flipSided:_.side===1,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ke&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&_.extensions.multiDraw===!0||ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)b.push(R),b.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(d(b,_),m(b,_)),b.push(_.customProgramCacheKey),b.join()}function d(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const b=f[_.type];let R;if(b){const E=Cn[b];R=Br.clone(E.uniforms)}else R=_.uniforms;return R}function y(_,b){let R=c.get(b);return R!==void 0?++R.usedTimes:(R=new Am(n,b,_,r),u.push(R),c.set(b,R)),R}function M(_){if(--_.usedTimes===0){const b=u.indexOf(_);u[b]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:A,programs:u,dispose:S}}function Im(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Nm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Xl(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ql(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,x,d,m){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:d,group:m},n[e]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=g,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=d,v.group=m),e++,v}function l(f,p,g,x,d,m,v){v.reversedDepth===!0&&(d=-d);const y=o(f,p,g,x,d,m);g.transmission>0?i.push(y):g.transparent===!0?r.push(y):t.push(y)}function u(f,p,g,x,d,m){const v=o(f,p,g,x,d,m);g.transmission>0?i.unshift(v):g.transparent===!0?r.unshift(v):t.unshift(v)}function c(f,p){t.length>1&&t.sort(f||Nm),i.length>1&&i.sort(p||Xl),r.length>1&&r.sort(p||Xl)}function h(){for(let f=e,p=n.length;f<p;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function Fm(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new ql,n.set(i,[a])):r>=s.length?(a=new ql,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Um(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Xe};break;case"SpotLight":t={position:new B,direction:new B,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function Om(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Bm=0;function zm(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Gm(n){const e=new Um,t=Om(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new B,s=new nt,a=new nt;function o(u){let c=0,h=0,f=0,p=0,g=0,x=0,d=0,m=0,v=0,y=0,M=0,A=0,S=0,_=0,b=0,R=0;u.sort(zm);for(let C=0,I=u.length;C<I;C++){const D=u[C],O=D.color,H=D.intensity,L=D.distance;let F=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===1030?F=D.shadow.map.texture:F=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)c+=O.r*H,h+=O.g*H,f+=O.b*H;else if(D.isSunLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,z=t.get(D);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=z,i.sunShadowMap[g]=F;const j=W.getViewportCount();for(let X=0;X<j;X++)i.sunShadowMatrix[x+X]=W.getMatrix(X),i.sunShadowCascade[x+X]=W._cascadeData[X];x+=j,g++}i.sun[p]=q,p++}else if(D.isDirectionalLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,z=t.get(D);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=D.shadow.matrix,A++}i.directional[d]=q,d++}else if(D.isSpotLight){const q=e.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(O).multiplyScalar(H),q.distance=L,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[v]=q;const W=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,W.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[v]=W.matrix,D.castShadow){const z=t.get(D);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=F,_++}v++}else if(D.isRectAreaLight){const q=e.get(D);q.color.copy(O).multiplyScalar(H),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[y]=q,y++}else if(D.isPointLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){const W=D.shadow,z=t.get(D);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,z.shadowCameraNear=W.camera.near,z.shadowCameraFar=W.camera.far,i.pointShadow[m]=z,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=D.shadow.matrix,S++}i.point[m]=q,m++}else if(D.isHemisphereLight){const q=e.get(D);q.skyColor.copy(D.color).multiplyScalar(H),q.groundColor.copy(D.groundColor).multiplyScalar(H),i.hemi[M]=q,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=f;const E=i.hash;(E.sunLength!==p||E.directionalLength!==d||E.pointLength!==m||E.spotLength!==v||E.rectAreaLength!==y||E.hemiLength!==M||E.numSunShadows!==g||E.numDirectionalShadows!==A||E.numPointShadows!==S||E.numSpotShadows!==_||E.numSpotMaps!==b)&&(i.sun.length=p,i.directional.length=d,i.spot.length=v,i.rectArea.length=y,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-R,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=R,E.sunLength=p,E.directionalLength=d,E.pointLength=m,E.spotLength=v,E.rectAreaLength=y,E.hemiLength=M,E.numSunShadows=g,E.numDirectionalShadows=A,E.numPointShadows=S,E.numSpotShadows=_,E.numSpotMaps=b,i.version=Bm++)}function l(u,c){let h=0,f=0,p=0,g=0,x=0,d=0;const m=c.matrixWorldInverse;for(let v=0,y=u.length;v<y;v++){const M=u[v];if(M.isSunLight){const A=i.sun[h];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),h++}else if(M.isDirectionalLight){const A=i.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),f++}else if(M.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const A=i.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const A=i.point[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const A=i.hemi[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),d++}}}return{setup:o,setupView:l,state:i}}function Yl(n){const e=new Gm(n),t=[],i=[],r=[];function s(h){c.camera=h,t.length=0,i.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function u(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function km(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Yl(n),e.set(r,[o])):s>=a.length?(o=new Yl(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Hm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vm=`uniform sampler2D shadow_pass;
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
}`,Wm=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Xm=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Zl=new nt,Sr=new B,Ba=new B;function qm(n,e,t){let i=new Nr;const r=new ce,s=new ce,a=new At,o=new Zh,l=new Jh,u={},c=t.maxTextureSize,h={0:1,1:0,2:2},f=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Hm,fragmentShader:Vm}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Pt;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new wt(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(S,_,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===2&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const R=n.getRenderTarget(),E=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(0),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const D=m!==this.type;D&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=S.length;O<H;O++){const L=S[O],F=L.shadow;if(F===void 0){je("WebGLShadowMap:",L,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const q=F.getFrameExtents();r.multiply(q),s.copy(F.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/q.x),r.x=s.x*q.x,F.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/q.y),r.y=s.y*q.y,F.mapSize.y=s.y));const W=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||D===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===3){if(L.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Kt(r.x,r.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),F.map.texture.name=L.name+".shadowMap",F.map.depthTexture=new Qi(r.x,r.y,1015),F.map.depthTexture.name=L.name+".shadowMapDepth",F.map.depthTexture.format=1026,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=1003,F.map.depthTexture.magFilter=1003}else L.isPointLight?(F.map=new So(r.x),F.map.depthTexture=new Dc(r.x,1014)):(F.map=new Kt(r.x,r.y),F.map.depthTexture=new Qi(r.x,r.y,1014)),F.map.depthTexture.name=L.name+".shadowMap",F.map.depthTexture.format=1026,this.type===1?(F.map.depthTexture.compareFunction=W?518:515,F.map.depthTexture.minFilter=1006,F.map.depthTexture.magFilter=1006):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=1003,F.map.depthTexture.magFilter=1003);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);const z=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();L.isPointLight!==!0&&F.updateMatrices(L,b);const j=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let X=0;X<z;X++){const re=F.getCamera(X);if(L.isPointLight){const U=F.camera,ee=F.matrix,le=L.distance||U.far;le!==U.far&&(U.far=le,U.updateProjectionMatrix()),Sr.setFromMatrixPosition(L.matrixWorld),U.position.copy(Sr),Ba.copy(U.position),Ba.add(Wm[X]),U.up.copy(Xm[X]),U.lookAt(Ba),U.updateMatrixWorld(),ee.makeTranslation(-Sr.x,-Sr.y,-Sr.z),Zl.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Zl,U.coordinateSystem,U.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,X),n.clear();else{X===0&&(n.setRenderTarget(F.map),n.clear());const U=F.getViewport(X);a.set(s.x*U.x,s.y*U.y,s.x*U.z,s.y*U.w),I.viewport(a)}i=F.getFrustum(X),M(_,b,re,L,j,this.type)}F.isPointLightShadow!==!0&&this.type===3&&v(F,b),F.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(R,E,C)};function v(S,_){const b=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Kt(r.x,r.y,{format:1030,type:1016}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(_,null,b,f,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(_,null,b,p,x,null)}function y(S,_,b,R){let E=null;const C=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)E=C;else if(E=b.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const I=E.uuid,D=_.uuid;let O=u[I];O===void 0&&(O={},u[I]=O);let H=O[D];H===void 0&&(H=E.clone(),O[D]=H,_.addEventListener("dispose",A)),E=H}if(E.visible=_.visible,E.wireframe=_.wireframe,R===3?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:h[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const I=n.properties.get(E);I.light=b}return E}function M(S,_,b,R,E,C){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===3)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);const O=e.update(S),H=S.material;if(Array.isArray(H)){const L=O.groups;for(let F=0,q=L.length;F<q;F++){const W=L[F],z=H[W.materialIndex];if(z&&z.visible){const j=y(S,z,R,C);S.onBeforeShadow(n,S,_,b,O,j,W),n.renderBufferDirect(b,null,O,j,S,W),S.onAfterShadow(n,S,_,b,O,j,W)}}}else if(H.visible){const L=y(S,H,R,C);S.onBeforeShadow(n,S,_,b,O,L,null),n.renderBufferDirect(b,null,O,L,S,null),S.onAfterShadow(n,S,_,b,O,L,null)}}const D=S.children;for(let O=0,H=D.length;O<H;O++)M(D[O],_,b,R,E,C)}function A(S){S.target.removeEventListener("dispose",A);for(const b in u){const R=u[b],E=S.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function Ym(n,e){function t(){let N=!1;const ne=new At;let fe=null;const Me=new At(0,0,0,0);return{setMask:function(Re){fe!==Re&&!N&&(n.colorMask(Re,Re,Re,Re),fe=Re)},setLocked:function(Re){N=Re},setClear:function(Re,Pe,Ke,de,et){et===!0&&(Re*=de,Pe*=de,Ke*=de),ne.set(Re,Pe,Ke,de),Me.equals(ne)===!1&&(n.clearColor(Re,Pe,Ke,de),Me.copy(ne))},reset:function(){N=!1,fe=null,Me.set(-1,0,0,0)}}}function i(){let N=!1,ne=!1,fe=null,Me=null,Re=null;return{setReversed:function(Pe){if(ne!==Pe){const Ke=e.get("EXT_clip_control");Pe?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),ne=Pe;const de=Re;Re=null,this.setClear(de)}},getReversed:function(){return ne},setTest:function(Pe){Pe?ae(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(Pe){fe!==Pe&&!N&&(n.depthMask(Pe),fe=Pe)},setFunc:function(Pe){if(ne&&(Pe=wu[Pe]),Me!==Pe){switch(Pe){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=Pe}},setLocked:function(Pe){N=Pe},setClear:function(Pe){Re!==Pe&&(Re=Pe,ne&&(Pe=1-Pe),n.clearDepth(Pe))},reset:function(){N=!1,fe=null,Me=null,Re=null,ne=!1}}}function r(){let N=!1,ne=null,fe=null,Me=null,Re=null,Pe=null,Ke=null,de=null,et=null;return{setTest:function(ze){N||(ze?ae(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(ze){ne!==ze&&!N&&(n.stencilMask(ze),ne=ze)},setFunc:function(ze,Ce,at){(fe!==ze||Me!==Ce||Re!==at)&&(n.stencilFunc(ze,Ce,at),fe=ze,Me=Ce,Re=at)},setOp:function(ze,Ce,at){(Pe!==ze||Ke!==Ce||de!==at)&&(n.stencilOp(ze,Ce,at),Pe=ze,Ke=Ce,de=at)},setLocked:function(ze){N=ze},setClear:function(ze){et!==ze&&(n.clearStencil(ze),et=ze)},reset:function(){N=!1,ne=null,fe=null,Me=null,Re=null,Pe=null,Ke=null,de=null,et=null}}}const s=new t,a=new i,o=new r;let l={};const u=new WeakMap;let c={},h={},f={},p=new WeakMap,g=[],x=null,d=!1,m=null,v=null,y=null,M=null,A=null,S=null,_=null,b=new Xe(0,0,0),R=0,E=!1,C=null,I=null,D=null,O=null,H=null;const L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,q=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=q>=2);let z=null,j={};const X=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),U=new At().fromArray(X),ee=new At().fromArray(re);function le(N,ne,fe,Me){const Re=new Uint8Array(4),Pe=n.createTexture();n.bindTexture(N,Pe),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ke=0;Ke<fe;Ke++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(ne+Ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return Pe}const _e={};_e[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),_e[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_e[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(n.DEPTH_TEST),a.setFunc(3),he(!1),He(1),ae(n.CULL_FACE),ue(0);function ae(N){c[N]!==!0&&(n.enable(N),c[N]=!0)}function we(N){c[N]!==!1&&(n.disable(N),c[N]=!1)}function ke(N,ne){return N===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===ne&&f[n.READ_FRAMEBUFFER]===ne?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ne),f[n.DRAW_FRAMEBUFFER]=ne,f[n.READ_FRAMEBUFFER]=ne,!0):f[N]===ne?!1:(n.bindFramebuffer(N,ne),f[N]=ne,!0)}function se(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),f[N]||null}function ye(N,ne){let fe=g,Me=!1;if(N){fe=p.get(ne),fe===void 0&&(fe=[],p.set(ne,fe));const Re=N.textures;if(fe.length!==Re.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let Pe=0,Ke=Re.length;Pe<Ke;Pe++)fe[Pe]=n.COLOR_ATTACHMENT0+Pe;fe.length=Re.length,Me=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,Me=!0);Me&&n.drawBuffers(fe)}function Ze(N){return x!==N?(n.useProgram(N),x=N,!0):!1}const te={100:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};te[103]=n.MIN,te[104]=n.MAX;const xe={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,204:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,205:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function ue(N,ne,fe,Me,Re,Pe,Ke,de,et,ze){if(N===0){d===!0&&(we(n.BLEND),d=!1);return}if(d===!1&&(ae(n.BLEND),d=!0),N!==5){if(N!==m||ze!==E){if((v!==100||A!==100)&&(n.blendEquation(n.FUNC_ADD),v=100,A=100),ze)switch(N){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:mt("WebGLState: Invalid blending: ",N);break}else switch(N){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case 3:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",N);break}y=null,M=null,S=null,_=null,b.set(0,0,0),R=0,m=N,E=ze}return}Re=Re||ne,Pe=Pe||fe,Ke=Ke||Me,(ne!==v||Re!==A)&&(n.blendEquationSeparate(te[ne],te[Re]),v=ne,A=Re),(fe!==y||Me!==M||Pe!==S||Ke!==_)&&(n.blendFuncSeparate(xe[fe],xe[Me],xe[Pe],xe[Ke]),y=fe,M=Me,S=Pe,_=Ke),(de.equals(b)===!1||et!==R)&&(n.blendColor(de.r,de.g,de.b,et),b.copy(de),R=et),m=N,E=!1}function ve(N,ne){N.side===2?we(n.CULL_FACE):ae(n.CULL_FACE);let fe=N.side===1;ne&&(fe=!fe),he(fe),N.blending===1&&N.transparent===!1?ue(0):ue(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const Me=N.stencilWrite;o.setTest(Me),Me&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Fe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(N){C!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),C=N)}function He(N){N!==0?(ae(n.CULL_FACE),N!==I&&(N===1?n.cullFace(n.BACK):N===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),I=N}function Ne(N){N!==D&&(F&&n.lineWidth(N),D=N)}function Fe(N,ne,fe){N?(ae(n.POLYGON_OFFSET_FILL),(O!==ne||H!==fe)&&(O=ne,H=fe,a.getReversed()&&(ne=-ne,fe=-fe),n.polygonOffset(ne,fe))):we(n.POLYGON_OFFSET_FILL)}function Ge(N){N?ae(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function Oe(N){N===void 0&&(N=n.TEXTURE0+L-1),z!==N&&(n.activeTexture(N),z=N)}function k(N,ne,fe){fe===void 0&&(z===null?fe=n.TEXTURE0+L-1:fe=z);let Me=j[fe];Me===void 0&&(Me={type:void 0,texture:void 0},j[fe]=Me),(Me.type!==N||Me.texture!==ne)&&(z!==fe&&(n.activeTexture(fe),z=fe),n.bindTexture(N,ne||_e[N]),Me.type=N,Me.texture=ne)}function We(){const N=j[z];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function st(){try{n.compressedTexImage2D(...arguments)}catch(N){mt("WebGLState:",N)}}function dt(){try{n.compressedTexImage3D(...arguments)}catch(N){mt("WebGLState:",N)}}function Se(){try{n.texSubImage2D(...arguments)}catch(N){mt("WebGLState:",N)}}function Et(){try{n.texSubImage3D(...arguments)}catch(N){mt("WebGLState:",N)}}function qe(){try{n.compressedTexSubImage2D(...arguments)}catch(N){mt("WebGLState:",N)}}function Qe(){try{n.compressedTexSubImage3D(...arguments)}catch(N){mt("WebGLState:",N)}}function P(){try{n.texStorage2D(...arguments)}catch(N){mt("WebGLState:",N)}}function T(){try{n.texStorage3D(...arguments)}catch(N){mt("WebGLState:",N)}}function J(){try{n.texImage2D(...arguments)}catch(N){mt("WebGLState:",N)}}function pe(){try{n.texImage3D(...arguments)}catch(N){mt("WebGLState:",N)}}function oe(N){return h[N]!==void 0?h[N]:n.getParameter(N)}function Te(N,ne){h[N]!==ne&&(n.pixelStorei(N,ne),h[N]=ne)}function Ae(N){U.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),U.copy(N))}function ie(N){ee.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ee.copy(N))}function $(N,ne){let fe=u.get(ne);fe===void 0&&(fe=new WeakMap,u.set(ne,fe));let Me=fe.get(N);Me===void 0&&(Me=n.getUniformBlockIndex(ne,N.name),n.uniformBlockBinding(ne,Me,Me),fe.set(N,Me))}function ge(N,ne,fe){const Re=u.get(ne).get(N);l[Re]!==fe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Re,fe),l[Re]=fe)}function Ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},z=null,j={},f={},l={},p=new WeakMap,g=[],x=null,d=!1,m=null,v=null,y=null,M=null,A=null,S=null,_=null,b=new Xe(0,0,0),R=0,E=!1,C=null,I=null,D=null,O=null,H=null,U.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ae,disable:we,bindFramebuffer:ke,getBoundFramebuffer:se,drawBuffers:ye,useProgram:Ze,setBlending:ue,setMaterial:ve,setFlipSided:he,setCullFace:He,setLineWidth:Ne,setPolygonOffset:Fe,setScissorTest:Ge,activeTexture:Oe,bindTexture:k,unbindTexture:We,compressedTexImage2D:st,compressedTexImage3D:dt,texImage2D:J,texImage3D:pe,pixelStorei:Te,getParameter:oe,updateUBOMapping:$,uniformBlockBinding:ge,texStorage2D:P,texStorage3D:T,texSubImage2D:Se,texSubImage3D:Et,compressedTexSubImage2D:qe,compressedTexSubImage3D:Qe,scissor:Ae,viewport:ie,reset:Ie}}function Zm(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ce,c=new WeakMap,h=new Set;let f;const p=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return d?new OffscreenCanvas(P,T):Fs("canvas")}function v(P,T,J){let pe=1;const oe=Qe(P);if((oe.width>J||oe.height>J)&&(pe=J/Math.max(oe.width,oe.height)),pe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Te=Math.floor(pe*oe.width),Ae=Math.floor(pe*oe.height);f===void 0&&(f=m(Te,Ae));const ie=T?m(Te,Ae):f;return ie.width=Te,ie.height=Ae,ie.getContext("2d").drawImage(P,0,0,Te,Ae),je("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Te+"x"+Ae+")."),ie}else return"data"in P&&je("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),P;return P}function y(P){return P.type===1015&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){n.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(P,T,J,pe,oe,Te=!1){if(P!==null){if(n[P]!==void 0)return n[P];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ae;pe&&(Ae=e.get("EXT_texture_norm16"),Ae||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=T;if(T===n.RED&&(J===n.FLOAT&&(ie=n.R32F),J===n.HALF_FLOAT&&(ie=n.R16F),J===n.UNSIGNED_BYTE&&(ie=n.R8),J===n.UNSIGNED_SHORT&&Ae&&(ie=Ae.R16_EXT),J===n.SHORT&&Ae&&(ie=Ae.R16_SNORM_EXT)),T===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.R8UI),J===n.UNSIGNED_SHORT&&(ie=n.R16UI),J===n.UNSIGNED_INT&&(ie=n.R32UI),J===n.BYTE&&(ie=n.R8I),J===n.SHORT&&(ie=n.R16I),J===n.INT&&(ie=n.R32I)),T===n.RG&&(J===n.FLOAT&&(ie=n.RG32F),J===n.HALF_FLOAT&&(ie=n.RG16F),J===n.UNSIGNED_BYTE&&(ie=n.RG8),J===n.UNSIGNED_SHORT&&Ae&&(ie=Ae.RG16_EXT),J===n.SHORT&&Ae&&(ie=Ae.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.RG8UI),J===n.UNSIGNED_SHORT&&(ie=n.RG16UI),J===n.UNSIGNED_INT&&(ie=n.RG32UI),J===n.BYTE&&(ie=n.RG8I),J===n.SHORT&&(ie=n.RG16I),J===n.INT&&(ie=n.RG32I)),T===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),J===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),J===n.UNSIGNED_INT&&(ie=n.RGB32UI),J===n.BYTE&&(ie=n.RGB8I),J===n.SHORT&&(ie=n.RGB16I),J===n.INT&&(ie=n.RGB32I)),T===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),J===n.UNSIGNED_INT&&(ie=n.RGBA32UI),J===n.BYTE&&(ie=n.RGBA8I),J===n.SHORT&&(ie=n.RGBA16I),J===n.INT&&(ie=n.RGBA32I)),T===n.RGB&&(J===n.UNSIGNED_SHORT&&Ae&&(ie=Ae.RGB16_EXT),J===n.SHORT&&Ae&&(ie=Ae.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),T===n.RGBA){const $=Te?Ns:pt.getTransfer(oe);J===n.FLOAT&&(ie=n.RGBA32F),J===n.HALF_FLOAT&&(ie=n.RGBA16F),J===n.UNSIGNED_BYTE&&(ie=$===Mt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&Ae&&(ie=Ae.RGBA16_EXT),J===n.SHORT&&Ae&&(ie=Ae.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(P,T){let J;return P?T===null||T===1014||T===1020?J=n.DEPTH24_STENCIL8:T===1015?J=n.DEPTH32F_STENCIL8:T===1012&&(J=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===1014||T===1020?J=n.DEPTH_COMPONENT24:T===1015?J=n.DEPTH_COMPONENT32F:T===1012&&(J=n.DEPTH_COMPONENT16),J}function b(P,T){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==1003&&P.minFilter!==1006?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function R(P){const T=new WeakRef(P);i.get(P).__ref=T,g.add(T),x.register(P,T,T)}function E(P){const T=i.get(P).__ref;T!==void 0&&(g.delete(T),x.unregister(T))}function C(P){D(P.target)}function I(P){O(P.target)}function D(P){P.removeEventListener("dispose",C),E(P),L(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&h.delete(P)}function O(P){P.removeEventListener("dispose",I),E(P),q(P)}function H(){for(const P of g){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):D(T))}g.clear(),h.clear()}function L(P){const T=i.get(P);if(T.__webglInit===void 0)return;const J=P.source,pe=p.get(J);if(pe){const oe=pe[T.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&F(P),Object.keys(pe).length===0&&p.delete(J)}i.remove(P)}function F(P){const T=i.get(P);n.deleteTexture(T.__webglTexture);const J=P.source,pe=p.get(J);delete pe[T.__cacheKey],a.memory.textures--}function q(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const J=P.depthTexture;if(J&&J.renderTarget===P&&D(J),P.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(T.__webglFramebuffer[oe]))for(let Te=0;Te<T.__webglFramebuffer[oe].length;Te++)n.deleteFramebuffer(T.__webglFramebuffer[oe][Te]);else n.deleteFramebuffer(T.__webglFramebuffer[oe]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[oe])}else{if(Array.isArray(T.__webglFramebuffer))for(let oe=0;oe<T.__webglFramebuffer.length;oe++)n.deleteFramebuffer(T.__webglFramebuffer[oe]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let oe=0;oe<T.__webglColorRenderbuffer.length;oe++)T.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[oe]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const pe=P.textures;for(let oe=0,Te=pe.length;oe<Te;oe++){const Ae=i.get(pe[oe]);Ae.__webglTexture&&(n.deleteTexture(Ae.__webglTexture),a.memory.textures--),i.remove(pe[oe])}i.remove(P)}let W=0;function z(){W=0}function j(){return W}function X(P){W=P}function re(){const P=W;return P>=r.maxTextures&&je("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),W+=1,P}function U(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ee(P,T){const J=i.get(P);if(P.isVideoTexture&&Et(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&J.__version!==P.version){const pe=P.image;if(pe===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(J,P,T);return}}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+T)}function le(P,T){const J=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){ue(J,P,T);return}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+T)}function _e(P,T){const J=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){ue(J,P,T);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+T)}function ae(P,T){const J=i.get(P);if(P.version>0&&J.__version!==P.version){ve(J,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+T)}const we={1e3:n.REPEAT,1001:n.CLAMP_TO_EDGE,1002:n.MIRRORED_REPEAT},ke={1003:n.NEAREST,1004:n.NEAREST_MIPMAP_NEAREST,1005:n.NEAREST_MIPMAP_LINEAR,1006:n.LINEAR,1007:n.LINEAR_MIPMAP_NEAREST,1008:n.LINEAR_MIPMAP_LINEAR},se={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function ye(P,T){let J=T.magFilter,pe=T.minFilter;if(T.type===1015&&T.format!==1026&&T.format!==1027&&e.has("OES_texture_float_linear")===!1&&((J!==1003||pe!==1003&&pe!==1004)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=1003,pe=pe!==1003&&pe!==1006&&T.mipmaps.length>0?1004:1003),n.texParameteri(P,n.TEXTURE_WRAP_S,we[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,we[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,we[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ke[J]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ke[pe]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,se[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===1003||T.minFilter!==1005&&T.minFilter!==1008||T.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const oe=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ze(P,T){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",C),R(T));const pe=T.source;let oe=p.get(pe);oe===void 0&&(oe={},p.set(pe,oe));const Te=U(T);if(Te!==P.__cacheKey){oe[Te]===void 0&&(oe[Te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),oe[Te].usedTimes++;const Ae=oe[P.__cacheKey];Ae!==void 0&&(oe[P.__cacheKey].usedTimes--,Ae.usedTimes===0&&F(T)),P.__cacheKey=Te,P.__webglTexture=oe[Te].texture}return J}function te(P,T,J){return Math.floor(Math.floor(P/J)/T)}function xe(P,T,J,pe){const Te=P.updateRanges;if(Te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,J,pe,T.data);else{Te.sort((Ie,N)=>Ie.start-N.start);let Ae=0;for(let Ie=1;Ie<Te.length;Ie++){const N=Te[Ae],ne=Te[Ie],fe=N.start+N.count,Me=te(ne.start,T.width,4),Re=te(N.start,T.width,4);ne.start<=fe+1&&Me===Re&&te(ne.start+ne.count-1,T.width,4)===Me?N.count=Math.max(N.count,ne.start+ne.count-N.start):(++Ae,Te[Ae]=ne)}Te.length=Ae+1;const ie=t.getParameter(n.UNPACK_ROW_LENGTH),$=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Ie=0,N=Te.length;Ie<N;Ie++){const ne=Te[Ie],fe=Math.floor(ne.start/4),Me=Math.ceil(ne.count/4),Re=fe%T.width,Pe=Math.floor(fe/T.width),Ke=Me,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(n.TEXTURE_2D,0,Re,Pe,Ke,de,J,pe,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,$),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function ue(P,T,J){let pe=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pe=n.TEXTURE_3D);const oe=Ze(P,T),Te=T.source;t.bindTexture(pe,P.__webglTexture,n.TEXTURE0+J);const Ae=i.get(Te);if(Te.version!==Ae.__version||oe===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const de=pt.getPrimaries(pt.workingColorSpace),et=T.colorSpace===ai?null:pt.getPrimaries(T.colorSpace),ze=T.colorSpace===ai||de===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let $=v(T.image,!1,r.maxTextureSize);$=qe(T,$);const ge=s.convert(T.format,T.colorSpace),Ie=s.convert(T.type);let N=S(T.internalFormat,ge,Ie,T.normalized,T.colorSpace,T.isVideoTexture);ye(pe,T);let ne;const fe=T.mipmaps,Me=T.isVideoTexture!==!0,Re=Ae.__version===void 0||oe===!0,Pe=Te.dataReady,Ke=b(T,$);if(T.isDepthTexture)N=_(T.format===1027,T.type),Re&&(Me?t.texStorage2D(n.TEXTURE_2D,1,N,$.width,$.height):t.texImage2D(n.TEXTURE_2D,0,N,$.width,$.height,0,ge,Ie,null));else if(T.isDataTexture)if(fe.length>0){Me&&Re&&t.texStorage2D(n.TEXTURE_2D,Ke,N,fe[0].width,fe[0].height);for(let de=0,et=fe.length;de<et;de++)ne=fe[de],Me?Pe&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ne.width,ne.height,ge,Ie,ne.data):t.texImage2D(n.TEXTURE_2D,de,N,ne.width,ne.height,0,ge,Ie,ne.data);T.generateMipmaps=!1}else Me?(Re&&t.texStorage2D(n.TEXTURE_2D,Ke,N,$.width,$.height),Pe&&xe(T,$,ge,Ie)):t.texImage2D(n.TEXTURE_2D,0,N,$.width,$.height,0,ge,Ie,$.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Me&&Re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,N,fe[0].width,fe[0].height,$.depth);for(let de=0,et=fe.length;de<et;de++)if(ne=fe[de],T.format!==1023)if(ge!==null)if(Me){if(Pe)if(T.layerUpdates.size>0){const ze=Al(ne.width,ne.height,T.format,T.type);for(const Ce of T.layerUpdates){const at=ne.data.subarray(Ce*ze/ne.data.BYTES_PER_ELEMENT,(Ce+1)*ze/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Ce,ne.width,ne.height,1,ge,at)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,ne.width,ne.height,$.depth,ge,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,N,ne.width,ne.height,$.depth,0,ne.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,ne.width,ne.height,$.depth,ge,Ie,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,N,ne.width,ne.height,$.depth,0,ge,Ie,ne.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Me&&Re&&t.texStorage2D(n.TEXTURE_2D,Ke,N,fe[0].width,fe[0].height);for(let de=0,et=fe.length;de<et;de++)ne=fe[de],T.format!==1023?ge!==null?Me?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,ne.width,ne.height,ge,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,de,N,ne.width,ne.height,0,ne.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Pe&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ne.width,ne.height,ge,Ie,ne.data):t.texImage2D(n.TEXTURE_2D,de,N,ne.width,ne.height,0,ge,Ie,ne.data)}else if(T.isDataArrayTexture)if(Me){if(Re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,N,$.width,$.height,$.depth),Pe)if(T.layerUpdates.size>0){const de=Al($.width,$.height,T.format,T.type);for(const et of T.layerUpdates){const ze=$.data.subarray(et*de/$.data.BYTES_PER_ELEMENT,(et+1)*de/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,$.width,$.height,1,ge,Ie,ze)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ge,Ie,$.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,$.width,$.height,$.depth,0,ge,Ie,$.data);else if(T.isData3DTexture)Me?(Re&&t.texStorage3D(n.TEXTURE_3D,Ke,N,$.width,$.height,$.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ge,Ie,$.data)):t.texImage3D(n.TEXTURE_3D,0,N,$.width,$.height,$.depth,0,ge,Ie,$.data);else if(T.isFramebufferTexture){if(Re)if(Me)t.texStorage2D(n.TEXTURE_2D,Ke,N,$.width,$.height);else{let de=$.width,et=$.height;for(let ze=0;ze<Ke;ze++)t.texImage2D(n.TEXTURE_2D,ze,N,de,et,0,ge,Ie,null),de>>=1,et>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const de=n.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==de){de.appendChild($),h.add(T),de.onpaint=at=>{const Rt=at.changedElements;for(const Wt of h)Rt.includes(Wt.image)&&(Wt.needsUpdate=!0)},de.requestPaint();return}let et;try{et=de.getElementImageDefaultSize($)}catch(at){if(at.name!=="InvalidStateError")throw at;de.requestPaint();return}const ze=Math.ceil(et.width),Ce=Math.ceil(et.height);if(ze===0||Ce===0)return;(Re||P.__width!==ze||P.__height!==Ce)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ze,Ce,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=ze,P.__height=Ce),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:ze,height:Ce}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(Me&&Re){const de=Qe(fe[0]);t.texStorage2D(n.TEXTURE_2D,Ke,N,de.width,de.height)}for(let de=0,et=fe.length;de<et;de++)ne=fe[de],Me?Pe&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ge,Ie,ne):t.texImage2D(n.TEXTURE_2D,de,N,ge,Ie,ne);T.generateMipmaps=!1}else if(Me){if(Re){const de=Qe($);t.texStorage2D(n.TEXTURE_2D,Ke,N,de.width,de.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Ie,$)}else t.texImage2D(n.TEXTURE_2D,0,N,ge,Ie,$);y(T)&&T.mipmapsAutoUpdate===!0&&M(pe),Ae.__version=Te.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ve(P,T,J){if(T.image.length!==6)return;const pe=Ze(P,T),oe=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+J);const Te=i.get(oe);if(oe.version!==Te.__version||pe===!0){t.activeTexture(n.TEXTURE0+J);const Ae=pt.getPrimaries(pt.workingColorSpace),ie=T.colorSpace===ai?null:pt.getPrimaries(T.colorSpace),$=T.colorSpace===ai||Ae===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const ge=T.isCompressedTexture||T.image[0].isCompressedTexture,Ie=T.image[0]&&T.image[0].isDataTexture,N=[];for(let Ce=0;Ce<6;Ce++)!ge&&!Ie?N[Ce]=v(T.image[Ce],!0,r.maxCubemapSize):N[Ce]=Ie?T.image[Ce].image:T.image[Ce],N[Ce]=qe(T,N[Ce]);const ne=N[0],fe=s.convert(T.format,T.colorSpace),Me=s.convert(T.type);let Re=S(T.internalFormat,fe,Me,T.normalized,T.colorSpace);const Pe=T.isVideoTexture!==!0,Ke=Te.__version===void 0||pe===!0,de=oe.dataReady;let et=b(T,ne);ye(n.TEXTURE_CUBE_MAP,T);let ze;if(T.isDepthTexture){if(Re=_(T.format===1027,T.type),Ke)if(Pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Re,ne.width,ne.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Re,ne.width,ne.height,0,fe,Me,null)}else if(ge){Pe&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,et,Re,ne.width,ne.height);for(let Ce=0;Ce<6;Ce++){ze=N[Ce].mipmaps;for(let at=0;at<ze.length;at++){const Rt=ze[at];T.format!==1023?fe!==null?Pe?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,at,0,0,Rt.width,Rt.height,fe,Rt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,at,Re,Rt.width,Rt.height,0,Rt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,at,0,0,Rt.width,Rt.height,fe,Me,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,at,Re,Rt.width,Rt.height,0,fe,Me,Rt.data)}}}else{if(ze=T.mipmaps,Pe&&Ke){ze.length>0&&et++;const Ce=Qe(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,et,Re,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Ie){Pe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,N[Ce].width,N[Ce].height,fe,Me,N[Ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Re,N[Ce].width,N[Ce].height,0,fe,Me,N[Ce].data);for(let at=0;at<ze.length;at++){const Wt=ze[at].image[Ce].image;Pe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,at+1,0,0,Wt.width,Wt.height,fe,Me,Wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,at+1,Re,Wt.width,Wt.height,0,fe,Me,Wt.data)}}else{Pe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,fe,Me,N[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Re,fe,Me,N[Ce]);for(let at=0;at<ze.length;at++){const Rt=ze[at];Pe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,at+1,0,0,fe,Me,Rt.image[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,at+1,Re,fe,Me,Rt.image[Ce])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Te.__version=oe.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function he(P,T,J,pe,oe,Te){const Ae=s.convert(J.format,J.colorSpace),ie=s.convert(J.type),$=S(J.internalFormat,Ae,ie,J.normalized,J.colorSpace),ge=i.get(T),Ie=i.get(J);if(Ie.__renderTarget=T,!ge.__hasExternalTextures){const N=Math.max(1,T.width>>Te),ne=Math.max(1,T.height>>Te);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,Te,$,N,ne,T.depth,0,Ae,ie,null):t.texImage2D(oe,Te,$,N,ne,0,Ae,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Se(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,oe,Ie.__webglTexture,0,dt(T)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,oe,Ie.__webglTexture,Te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(P,T,J){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){const pe=T.depthTexture,oe=pe&&pe.isDepthTexture?pe.type:null,Te=_(T.stencilBuffer,oe),Ae=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Se(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(T),Te,T.width,T.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(T),Te,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Te,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,P)}else{const pe=T.textures;for(let oe=0;oe<pe.length;oe++){const Te=pe[oe],Ae=s.convert(Te.format,Te.colorSpace),ie=s.convert(Te.type),$=S(Te.internalFormat,Ae,ie,Te.normalized,Te.colorSpace);Se(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(T),$,T.width,T.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(T),$,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,$,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(P,T,J){const pe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const oe=i.get(T.depthTexture);oe.__renderTarget=T;const Te=pe?T.depthTexture.image[0]:T.depthTexture.image;(!oe.__webglTexture||Te.width!==T.width||Te.height!==T.height)&&(Te.width=T.width,Te.height=T.height,T.depthTexture.needsUpdate=!0),pe?ae(T.depthTexture,0):ee(T.depthTexture,0);const Ae=oe.__webglTexture,ie=dt(T),$=pe?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,ge=T.depthTexture.format===1027?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===1026)Se(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,$,Ae,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,ge,$,Ae,0);else if(T.depthTexture.format===1027)Se(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,$,Ae,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,ge,$,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fe(P){const T=i.get(P),J=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const pe=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pe){const oe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pe.removeEventListener("dispose",oe)};pe.addEventListener("dispose",oe),T.__depthDisposeCallback=oe}T.__boundDepthTexture=pe}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(J)for(let pe=0;pe<6;pe++)Ne(T.__webglFramebuffer[pe],P,pe);else P.texture.mipmaps.length>0?Ne(T.__webglFramebuffer[0],P,0):Ne(T.__webglFramebuffer,P,0);else if(J){T.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[pe]),T.__webglDepthbuffer[pe]===void 0)T.__webglDepthbuffer[pe]=n.createRenderbuffer(),He(T.__webglDepthbuffer[pe],P,!1);else{const oe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer[pe];n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Te)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),He(T.__webglDepthbuffer,P,!1);else{const oe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(P,T,J){const pe=i.get(P);T!==void 0&&he(pe.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Fe(P)}function Oe(P){const T=P.texture,J=i.get(P),pe=i.get(T);P.addEventListener("dispose",I),R(P);const oe=P.textures,Te=P.isWebGLCubeRenderTarget===!0,Ae=oe.length>1;if(Ae||(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=T.version,a.memory.textures++),Te){J.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0){J.__webglFramebuffer[ie]=[];for(let $=0;$<T.mipmaps.length;$++)J.__webglFramebuffer[ie][$]=n.createFramebuffer()}else J.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(T.mipmaps.length>0){J.__webglFramebuffer=[];for(let ie=0;ie<T.mipmaps.length;ie++)J.__webglFramebuffer[ie]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let ie=0,$=oe.length;ie<$;ie++){const ge=i.get(oe[ie]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&Se(P)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ie=0;ie<oe.length;ie++){const $=oe[ie];J.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[ie]);const ge=s.convert($.format,$.colorSpace),Ie=s.convert($.type),N=S($.internalFormat,ge,Ie,$.normalized,$.colorSpace,P.isXRRenderTarget===!0),ne=dt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,N,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,J.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),He(J.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Te){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),ye(n.TEXTURE_CUBE_MAP,T);for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0)for(let $=0;$<T.mipmaps.length;$++)he(J.__webglFramebuffer[ie][$],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,$);else he(J.__webglFramebuffer[ie],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);y(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let ie=0,$=oe.length;ie<$;ie++){const ge=oe[ie],Ie=i.get(ge);let N=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,Ie.__webglTexture),ye(N,ge),he(J.__webglFramebuffer,P,ge,n.COLOR_ATTACHMENT0+ie,N,0),y(ge)&&M(N)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ie=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,pe.__webglTexture),ye(ie,T),T.mipmaps.length>0)for(let $=0;$<T.mipmaps.length;$++)he(J.__webglFramebuffer[$],P,T,n.COLOR_ATTACHMENT0,ie,$);else he(J.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,ie,0);y(T)?M(ie):T.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Fe(P)}function k(P){const T=P.textures;for(let J=0,pe=T.length;J<pe;J++){const oe=T[J];if(y(oe)&&oe.mipmapsAutoUpdate===!0){const Te=A(P),Ae=i.get(oe).__webglTexture;t.bindTexture(Te,Ae),M(Te),t.unbindTexture()}}}const We=[];function st(P){if(P.samples>0){if(Se(P)===!1){const T=P.textures,J=P.width,pe=P.height;let oe=n.COLOR_BUFFER_BIT;const Te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(P),ie=T.length>1;if(ie)for(let ge=0;ge<T.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ge=0;ge<T.length;ge++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[ge]);const Ie=i.get(T[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ie,0)}n.blitFramebuffer(0,0,J,pe,0,0,J,pe,oe,n.NEAREST),l===!0&&(We.length=0,We.push(n.COLOR_ATTACHMENT0+ge),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&We.push(Te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let ge=0;ge<T.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[ge]);const Ie=i.get(T[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,Ie,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function dt(P){return Math.min(r.maxSamples,P.samples)}function Se(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Et(P){const T=a.render.frame;c.get(P)!==T&&(c.set(P,T),P.update())}function qe(P,T){const J=P.colorSpace,pe=P.format,oe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==Is&&J!==ai&&(pt.getTransfer(J)===Mt?(pe!==1023||oe!==1009)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",J)),T}function Qe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=re,this.resetTextureUnits=z,this.getTextureUnits=j,this.setTextureUnits=X,this.setTexture2D=ee,this.setTexture2DArray=le,this.setTexture3D=_e,this.setTextureCube=ae,this.rebindTextures=Ge,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Se,this.dispose=H}function Jm(n,e){function t(i,r=ai){let s;const a=pt.getTransfer(r);if(i===1009)return n.UNSIGNED_BYTE;if(i===1017)return n.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return n.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return n.BYTE;if(i===1011)return n.SHORT;if(i===1012)return n.UNSIGNED_SHORT;if(i===1013)return n.INT;if(i===1014)return n.UNSIGNED_INT;if(i===1015)return n.FLOAT;if(i===1016)return n.HALF_FLOAT;if(i===1021)return n.ALPHA;if(i===1022)return n.RGB;if(i===1023)return n.RGBA;if(i===1026)return n.DEPTH_COMPONENT;if(i===1027)return n.DEPTH_STENCIL;if(i===1028)return n.RED;if(i===1029)return n.RED_INTEGER;if(i===1030)return n.RG;if(i===1031)return n.RG_INTEGER;if(i===1033)return n.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(a===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===36196||i===37492)return a===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===37496)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return s.COMPRESSED_R11_EAC;if(i===37489)return s.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return s.COMPRESSED_RG11_EAC;if(i===37491)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===37808)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===36492)return a===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Km=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$m=`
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

}`;class Qm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Lc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new en({vertexShader:Km,fragmentShader:$m,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new Nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jm extends bi{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,u=null,c=null,h=null,f=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",d=new Qm,m={},v=t.getContextAttributes();let y=null,M=null;const A=[],S=[],_=new ce;let b=null,R=null;const E=new hn;E.viewport=new At;const C=new hn;C.viewport=new At;const I=[E,C],D=new rf;let O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let ee=A[U];return ee===void 0&&(ee=new ga,A[U]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(U){let ee=A[U];return ee===void 0&&(ee=new ga,A[U]=ee),ee.getGripSpace()},this.getHand=function(U){let ee=A[U];return ee===void 0&&(ee=new ga,A[U]=ee),ee.getHandSpace()};function L(U){const ee=S.indexOf(U.inputSource);if(ee===-1)return;const le=A[ee];le!==void 0&&(le.update(U.inputSource,U.frame,u||a),le.dispatchEvent({type:U.type,data:U.inputSource}))}function F(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",q);for(let U=0;U<A.length;U++){const ee=S[U];ee!==null&&(S[U]=null,A[U].disconnect(ee))}O=null,H=null,d.reset();for(const U in m)delete m[U];if(e.setRenderTarget(y),p=null,f=null,h=null,r=null,M=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),R!==null){const U=R.camera;U.fov=R.fov,U.zoom=R.zoom,U.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){s=U,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(U){u=U},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(U){if(r=U,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",F),r.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,_e=null,ae=null;v.depth&&(ae=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=v.stencil?1027:1026,_e=v.stencil?1020:1014);const we={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(we),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Kt(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new Qi(f.textureWidth,f.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Kt(p.framebufferWidth,p.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function q(U){for(let ee=0;ee<U.removed.length;ee++){const le=U.removed[ee],_e=S.indexOf(le);_e>=0&&(S[_e]=null,A[_e].disconnect(le))}for(let ee=0;ee<U.added.length;ee++){const le=U.added[ee];let _e=S.indexOf(le);if(_e===-1){for(let we=0;we<A.length;we++)if(we>=S.length){S.push(le),_e=we;break}else if(S[we]===null){S[we]=le,_e=we;break}if(_e===-1)break}const ae=A[_e];ae&&ae.connect(le)}}function W(U,ee){ee===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(ee.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(r===null)return;let ee=U.near,le=U.far;d.texture!==null&&(d.depthNear>0&&(ee=d.depthNear),d.depthFar>0&&(le=d.depthFar)),D.near=C.near=E.near=ee,D.far=C.far=E.far=le,(O!==D.near||H!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,H=D.far),D.layers.mask=U.layers.mask|6,E.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;const _e=U.parent,ae=D.cameras;W(D,_e);for(let we=0;we<ae.length;we++)W(ae[we],_e);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&U.isPerspectiveCamera&&(R={camera:U,fov:U.fov,zoom:U.zoom}),z(U,D,_e)};function z(U,ee,le){le===null?U.matrix.copy(ee.matrixWorld):(U.matrix.copy(le.matrixWorld),U.matrix.invert(),U.matrix.multiply(ee.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(ee.projectionMatrix),U.projectionMatrixInverse.copy(ee.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Ir*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(U){l=U,f!==null&&(f.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(D)},this.getCameraTexture=function(U){return m[U]};let j=null;function X(U,ee){if(c=ee.getViewerPose(u||a),g=ee,c!==null){const le=c.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let _e=!1;le.length!==D.cameras.length&&(D.cameras.length=0,_e=!0);for(let se=0;se<le.length;se++){const ye=le[se];let Ze=null;if(p!==null)Ze=p.getViewport(ye);else{const xe=h.getViewSubImage(f,ye);Ze=xe.viewport,se===0&&(e.setRenderTargetTextures(M,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(M))}let te=I[se];te===void 0&&(te=new hn,te.layers.enable(se),te.viewport=new At,I[se]=te),te.matrix.fromArray(ye.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ye.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),se===0&&(D.matrix.copy(te.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),_e===!0&&D.cameras.push(te)}const ae=r.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const se=h.getDepthInformation(le[0]);se&&se.isValid&&se.texture&&d.init(se,r.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let se=0;se<le.length;se++){const ye=le[se].camera;if(ye){let Ze=m[ye];Ze||(Ze=new Lc,m[ye]=Ze);const te=h.getCameraImage(ye);Ze.sourceTexture=te}}}}for(let le=0;le<A.length;le++){const _e=S[le],ae=A[le];_e!==null&&ae!==void 0&&ae.update(_e,ee,u||a)}j&&j(U,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}const re=new Yc;re.setAnimationLoop(X),this.setAnimationLoop=function(U){j=U},this.dispose=function(){}}}const eg=new nt,ru=new it;ru.set(-1,0,0,0,1,0,0,0,1);function tg(n,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,Hc(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function r(d,m,v,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(d,m):m.isMeshLambertMaterial?(s(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(d,m),h(d,m)):m.isMeshPhongMaterial?(s(d,m),c(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,M)):m.isMeshMatcapMaterial?(s(d,m),g(d,m)):m.isMeshDepthMaterial?s(d,m):m.isMeshDistanceMaterial?(s(d,m),x(d,m)):m.isMeshNormalMaterial?s(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?l(d,m,v,y):m.isSpriteMaterial?u(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===1&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===1&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);const v=e.get(m),y=v.envMap,M=v.envMapRotation;y&&(d.envMap.value=y,d.envMapRotation.value.setFromMatrix4(eg.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(ru),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,v,y){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=y*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function h(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,v){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){const v=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ng(n,e,t,i){let r={},s={};function a(v,y){const M=y.program;i.uniformBlockBinding(v,M,r[v.id])}function o(v,y){let M=r[v.id];M===void 0&&(g(v),M=l(v),r[v.id]=M,v.addEventListener("dispose",d));const A=y.program;i.updateUBOMapping(v,A);const S=e.render.frame;s[v.id]!==S&&(u(v),s[v.id]=S)}function l(v){const y=n.createBuffer(),M=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function u(v){const y=r[v.id],M=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,_=M.length;S<_;S++){const b=M[S];if(Array.isArray(b))for(let R=0,E=b.length;R<E;R++)c(b[R],S,R,A);else c(b,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(v,y,M,A){if(f(v,y,M,A)===!0){const S=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let R=0;R<_.length;R++){const E=_[R],C=x(E,!0);h(E,v.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,v.__data)}}function h(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function f(v,y,M,A){const S=v.value,_=y+"_"+M;if(Array.isArray(S)){A[_]===void 0&&(A[_]=[]);const b=A[_];let R=!1;for(let E=0;E<S.length;E++)p(S[E],b,E)===!0&&(R=!0);return R}return p(S,A,_)}function p(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{const A=y[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){const y=v.uniforms;let M=0;const A=16;for(let _=0,b=y.length;_<b;_++){const R=Array.isArray(y[_])?y[_]:[y[_]];for(let E=0,C=R.length;E<C;E++){const I=R[E],D=Array.isArray(I.value)?I.value:[I.value],O=Array.isArray(y[_])||Array.isArray(I.value);let H=M;for(let F=0,q=D.length;F<q;F++){const W=D[F],z=x(W,O),j=M%A,X=j%z.boundary,re=j+X;M+=X,re!==0&&A-re<z.storage&&(M+=A-re),F===0&&(H=M),M+=z.storage}const L=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new L((M-H)/Float32Array.BYTES_PER_ELEMENT),I.__offset=H}}const S=M%A;return S>0&&(M+=A-S),v.__size=M,v.__cache={},this}function x(v,y){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):je("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(v){const y=v.target;y.removeEventListener("dispose",d),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function m(){for(const v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:m}}const ig=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wn=null;function rg(){return wn===null&&(wn=new Rc(ig,16,16,1030,1016),wn.name="DFG_LUT",wn.minFilter=1006,wn.magFilter=1006,wn.wrapS=1001,wn.wrapT=1001,wn.generateMipmaps=!1,wn.needsUpdate=!0),wn}class sg{constructor(e={}){const{canvas:t=Eu(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=1009}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const x=p,d=new Set([1033,1031,1029]),m=new Set([1009,1014,1012,1020,1017,1018]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,S=null;const _=[],b=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let C=!1,I=null,D=null,O=null,H=null;this._outputColorSpace=Yt;let L=0,F=0,q=null,W=-1,z=null;const j=new At,X=new At;let re=null;const U=new Xe(0);let ee=0,le=t.width,_e=t.height,ae=1,we=null,ke=null;const se=new At(0,0,le,_e),ye=new At(0,0,le,_e);let Ze=!1;const te=new Nr,xe=new co;let ue=!1,ve=!1;const he=new nt,He=new B,Ne=new At,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function Oe(){return q===null?ae:1}let k=i;function We(w,G){return t.getContext(w,G)}let st,dt,Se,Et,qe,Qe,P,T,J,pe,oe,Te,Ae,ie,$,ge,Ie,N,ne,fe,Me,Re,Pe;try{const w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${no}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),k===null){const G="webgl2";if(k=We(G,w),k===null)throw We(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(w){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),mt("WebGLRenderer: "+w.message),w}function Ke(){st=new l0(k),st.init(),Me=new Jm(k,st),dt=new $p(k,st,e,Me),Se=new Ym(k,st),dt.reversedDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),D=k.createFramebuffer(),O=k.createFramebuffer(),H=k.createFramebuffer(),Et=new h0(k),qe=new Im,Qe=new Zm(k,st,Se,qe,dt,Me,Et),P=new o0(E),T=new cf(k),Re=new Jp(k,T),J=new c0(k,T,Et,Re),pe=new d0(k,J,T,Re,Et),N=new f0(k,dt,Qe),$=new Qp(qe),oe=new Lm(E,P,st,dt,Re,$),Te=new tg(E,qe),Ae=new Fm,ie=new km(st),Ie=new Zp(E,P,Se,pe,g,l),ge=new qm(E,pe,dt),Pe=new ng(k,Et,dt,Se),ne=new Kp(k,st,Et),fe=new u0(k,st,Et),Et.programs=oe.programs,E.capabilities=dt,E.extensions=st,E.properties=qe,E.renderLists=Ae,E.shadowMap=ge,E.state=Se,E.info=Et}x!==1009&&(R=new m0(x,t.width,t.height,o,r,s));const de=new jm(E,k);this.xr=de,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const w=st.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=st.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(w){w===void 0||w===ae||(ae=w,this.setSize(le,_e,!1))},this.getSize=function(w){return w.set(le,_e)},this.setSize=function(w,G,Q=!0){if(de.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}le=w,_e=G,t.width=Math.floor(w*ae),t.height=Math.floor(G*ae),Q===!0&&(t.style.width=w+"px",t.style.height=G+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(le*ae,_e*ae).floor()},this.setDrawingBufferSize=function(w,G,Q){le=w,_e=G,ae=Q,t.width=Math.floor(w*Q),t.height=Math.floor(G*Q),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,G)},this.setEffects=function(w){if(x===1009){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let G=0;G<w.length;G++)if(w[G].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(j)},this.getViewport=function(w){return w.copy(se)},this.setViewport=function(w,G,Q,Z){w.isVector4?se.set(w.x,w.y,w.z,w.w):se.set(w,G,Q,Z),Se.viewport(j.copy(se).multiplyScalar(Oe()).round())},this.getScissor=function(w){return w.copy(ye)},this.setScissor=function(w,G,Q,Z){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,G,Q,Z),Se.scissor(X.copy(ye).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(w){Se.setScissorTest(Ze=w)},this.setOpaqueSort=function(w){we=w},this.setTransparentSort=function(w){ke=w},this.getClearColor=function(w){return w.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,Q=!0){let Z=0;if(w){let Y=!1;if(q!==null){const Ee=q.texture.format;Y=d.has(Ee)}if(Y){const Ee=q.texture.type,Ue=m.has(Ee),be=Ie.getClearColor(),De=Ie.getClearAlpha(),Ve=be.r,$e=be.g,ct=be.b;Ue?(v[0]=Ve,v[1]=$e,v[2]=ct,v[3]=De,k.clearBufferuiv(k.COLOR,0,v)):(y[0]=Ve,y[1]=$e,y[2]=ct,y[3]=De,k.clearBufferiv(k.COLOR,0,y))}else Z|=k.COLOR_BUFFER_BIT}G&&(Z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&k.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),I=w},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),R!==null&&R.dispose(),Ie.dispose(),Ae.dispose(),ie.dispose(),Qe.dispose(),qe.dispose(),P.dispose(),pe.dispose(),J.dispose(),Re.dispose(),Pe.dispose(),oe.dispose(),de.dispose(),de.removeEventListener("sessionstart",zr),de.removeEventListener("sessionend",or),yn.stop()};function et(w){w.preventDefault(),Us("WebGLRenderer: Context Lost."),C=!0}function ze(){Us("WebGLRenderer: Context Restored."),C=!1;const w=Et.autoReset,G=ge.enabled,Q=ge.autoUpdate,Z=ge.needsUpdate,Y=ge.type;Ke(),Et.autoReset=w,ge.enabled=G,ge.autoUpdate=Q,ge.needsUpdate=Z,ge.type=Y}function Ce(w){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function at(w){const G=w.target;G.removeEventListener("dispose",at),Rt(G)}function Rt(w){Wt(w),qe.remove(w)}function Wt(w){const G=qe.get(w).programs;G!==void 0&&(G.forEach(function(Q){oe.releaseProgram(Q)}),(w.isShaderMaterial||w.isNodeMaterial)&&oe.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,Q,Z,Y,Ee){G===null&&(G=Fe);const Ue=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,be=ea(w,G,Q,Z,Y);Se.setMaterial(Z,Ue);let De=Q.index,Ve=1;if(Z.wireframe===!0){if(De=J.getWireframeAttribute(Q),De===void 0)return;Ve=2}const $e=Q.drawRange,ct=Q.attributes.position;let Be=$e.start*Ve,ot=($e.start+$e.count)*Ve;Ee!==null&&(Be=Math.max(Be,Ee.start*Ve),ot=Math.min(ot,(Ee.start+Ee.count)*Ve)),De!==null?(Be=Math.max(Be,0),ot=Math.min(ot,De.count)):ct!=null&&(Be=Math.max(Be,0),ot=Math.min(ot,ct.count));const Tt=ot-Be;if(Tt<0||Tt===1/0)return;Re.setup(Y,Z,be,Q,De);let vt,V=ne;if(De!==null&&(vt=T.get(De),V=fe,V.setIndex(vt)),Y.isMesh)Z.wireframe===!0?(Se.setLineWidth(Z.wireframeLinewidth*Oe()),V.setMode(k.LINES)):V.setMode(k.TRIANGLES);else if(Y.isLine){let me=Z.linewidth;me===void 0&&(me=1),Se.setLineWidth(me*Oe()),Y.isLineSegments?V.setMode(k.LINES):Y.isLineLoop?V.setMode(k.LINE_LOOP):V.setMode(k.LINE_STRIP)}else Y.isPoints?V.setMode(k.POINTS):Y.isSprite&&V.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(st.get("WEBGL_multi_draw"))V.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const me=Y._multiDrawStarts,K=Y._multiDrawCounts,Ye=Y._multiDrawCount,Je=De?T.get(De).bytesPerElement:1,gt=qe.get(Z).currentProgram.getUniforms();for(let _t=0;_t<Ye;_t++)gt.setValue(k,"_gl_DrawID",_t),V.render(me[_t]/Je,K[_t])}else if(Y.isInstancedMesh)V.renderInstances(Be,Tt,Y.count);else if(Q.isInstancedBufferGeometry){const me=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,K=Math.min(Q.instanceCount,me);V.renderInstances(Be,Tt,K)}else V.render(Be,Tt)};function Ti(w,G,Q,Z){I!==null&&w.isNodeMaterial&&I.setObject(Z,w),ue===!0&&$.setState(w,Q,!1),w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=1,w.needsUpdate=!0,jn(w,G,Z),w.side=0,w.needsUpdate=!0,jn(w,G,Z),w.side=2):jn(w,G,Z)}this.compile=function(w,G,Q=null){Q===null&&(Q=w),I!==null&&I.renderStart(w,G,Q),S=ie.get(Q),S.init(G),b.push(S),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),w!==Q&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),ve=this.localClippingEnabled,ue=$.init(this.clippingPlanes,ve),ue===!0&&$.setGlobalState(this.clippingPlanes,G),I!==null&&ge.render(S.state.shadowsArray,Q,G);const Z=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Ee=Y.material;if(Ee)if(Array.isArray(Ee))for(let Ue=0;Ue<Ee.length;Ue++){const be=Ee[Ue];Ti(be,Q,G,Y),Z.add(be)}else Ti(Ee,Q,G,Y),Z.add(Ee)}),S=b.pop(),I!==null&&I.renderEnd(),Z},this.compileAsync=function(w,G,Q=null){const Z=this.compile(w,G,Q);return new Promise(Y=>{function Ee(){if(Z.forEach(function(Ue){const De=qe.get(Ue).currentProgram;(De===void 0||De.isReady())&&Z.delete(Ue)}),Z.size===0){Y(w);return}setTimeout(Ee,10)}st.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let wi=null;function On(w){wi&&wi(w)}function zr(){yn.stop()}function or(){yn.start()}const yn=new Yc;yn.setAnimationLoop(On),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(w){wi=w,de.setAnimationLoop(w),w===null?yn.stop():yn.start()},de.addEventListener("sessionstart",zr),de.addEventListener("sessionend",or),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(w,G);const Q=de.enabled===!0&&de.isPresenting===!0,Z=R!==null&&(q===null||Q)&&R.begin(E,q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(G),G=de.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,G,q),S=ie.get(w,b.length),S.init(G),S.state.textureUnits=Qe.getTextureUnits(),b.push(S),he.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?xe.setFromArrayCamera(G):te.setFromProjectionMatrix(he,2e3,G.reversedDepth),ve=this.localClippingEnabled,ue=$.init(this.clippingPlanes,ve),A=Ae.get(w,_.length),A.init(),_.push(A),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){const Ue=E.xr.getDepthSensingMesh();Ue!==null&&Qn(Ue,G,-1/0,E.sortObjects)}Qn(w,G,0,E.sortObjects),A.finish(),I!==null&&I.updateLights(S.state.lightsArray),E.sortObjects===!0&&A.sort(we,ke),Ge=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Ge&&Ie.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),ue===!0&&$.beginShadows();const Y=S.state.shadowsArray;if(ge.render(Y,w,G),ue===!0&&$.endShadows(),(Z&&R.hasRenderPass())===!1){const Ue=A.opaque,be=A.transmissive;if(S.setupLights(),G.isArrayCamera){const De=G.cameras;if(be.length>0)for(let Ve=0,$e=De.length;Ve<$e;Ve++){const ct=De[Ve];lr(Ue,be,w,ct)}Ge&&Ie.render(w);for(let Ve=0,$e=De.length;Ve<$e;Ve++){const ct=De[Ve];Ai(A,w,ct,ct.viewport)}}else be.length>0&&lr(Ue,be,w,G),Ge&&Ie.render(w),Ai(A,w,G)}q!==null&&F===0&&(Qe.updateMultisampleRenderTarget(q),Qe.updateRenderTargetMipmap(q)),Z&&R.end(E),w.isScene===!0&&w.onAfterRender(E,w,G),Re.resetDefaultState(),W=-1,z=null,b.pop(),b.length>0?(S=b[b.length-1],Qe.setTextureUnits(S.state.textureUnits),ue===!0&&$.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,I!==null&&I.renderEnd()};function Qn(w,G,Q,Z){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)Q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){const Ue=G.isArrayCamera?xe:te;if(!w.frustumCulled||w.intersectsFrustum(Ue)){Z&&Ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(he);const be=pe.update(w),De=w.material;De.visible&&A.push(w,be,De,Q,Ne.z,null,G)}}else if(w.isMesh||w.isLine||w.isPoints){const Ue=G.isArrayCamera?xe:te;if(!w.frustumCulled||w.intersectsFrustum(Ue)){const be=pe.update(w),De=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ne.copy(w.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ne.copy(be.boundingSphere.center)),Ne.applyMatrix4(w.matrixWorld).applyMatrix4(he)),Array.isArray(De)){const Ve=be.groups;for(let $e=0,ct=Ve.length;$e<ct;$e++){const Be=Ve[$e],ot=De[Be.materialIndex];ot&&ot.visible&&A.push(w,be,ot,Q,Ne.z,Be,G)}}else De.visible&&A.push(w,be,De,Q,Ne.z,null,G)}}}const Ee=w.children;for(let Ue=0,be=Ee.length;Ue<be;Ue++)Qn(Ee[Ue],G,Q,Z)}function Ai(w,G,Q,Z){const{opaque:Y,transmissive:Ee,transparent:Ue}=w;S.setupLightsView(Q),ue===!0&&$.setGlobalState(E.clippingPlanes,Q),Z&&Se.viewport(j.copy(Z)),Y.length>0&&Ri(Y,G,Q),Ee.length>0&&Ri(Ee,G,Q),Ue.length>0&&Ri(Ue,G,Q),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function lr(w,G,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){const Be=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new Kt(1,1,{generateMipmaps:!0,type:Be?1016:1009,minFilter:1008,samples:Math.max(4,dt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const Ee=S.state.transmissionRenderTarget[Z.id],Ue=Z.viewport||j;Ee.setSize(Ue.z*E.transmissionResolutionScale,Ue.w*E.transmissionResolutionScale);const be=E.getRenderTarget(),De=E.getActiveCubeFace(),Ve=E.getActiveMipmapLevel();E.setRenderTarget(Ee),E.getClearColor(U),ee=E.getClearAlpha(),ee<1&&E.setClearColor(16777215,.5),E.clear(),Ge&&Ie.render(Q);const $e=E.toneMapping;E.toneMapping=0;const ct=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),ue===!0&&$.setGlobalState(E.clippingPlanes,Z),Ri(w,Q,Z),Qe.updateMultisampleRenderTarget(Ee),Qe.updateRenderTargetMipmap(Ee),st.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ot=0,Tt=G.length;ot<Tt;ot++){const vt=G[ot],{object:V,geometry:me,material:K,group:Ye}=vt;if(K.side===2&&V.layers.test(Z.layers)){const Je=K.side;K.side=1,K.needsUpdate=!0,Gr(V,Q,Z,me,K,Ye),K.side=Je,K.needsUpdate=!0,Be=!0}}Be===!0&&(Qe.updateMultisampleRenderTarget(Ee),Qe.updateRenderTargetMipmap(Ee))}E.setRenderTarget(be,De,Ve),E.setClearColor(U,ee),ct!==void 0&&(Z.viewport=ct),E.toneMapping=$e}function Ri(w,G,Q){const Z=G.isScene===!0?G.overrideMaterial:null;for(let Y=0,Ee=w.length;Y<Ee;Y++){const Ue=w[Y],{object:be,geometry:De,group:Ve}=Ue;let $e=Ue.material;$e.allowOverride===!0&&Z!==null&&($e=Z),be.layers.test(Q.layers)&&Gr(be,G,Q,De,$e,Ve)}}function Gr(w,G,Q,Z,Y,Ee){I!==null&&Y.isNodeMaterial&&I.setObject(w,Y),w.onBeforeRender(E,G,Q,Z,Y,Ee),w.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(E,G,Q,Z,w,Ee),Y.transparent===!0&&Y.side===2&&Y.forceSinglePass===!1?(Y.side=1,Y.needsUpdate=!0,E.renderBufferDirect(Q,G,Z,Y,w,Ee),Y.side=0,Y.needsUpdate=!0,E.renderBufferDirect(Q,G,Z,Y,w,Ee),Y.side=2):E.renderBufferDirect(Q,G,Z,Y,w,Ee),w.onAfterRender(E,G,Q,Z,Y,Ee)}function ui(w){let G=0;for(const Q of w)Q.texture!==null&&G++;return G}function jn(w,G,Q){G.isScene!==!0&&(G=Fe);const Z=qe.get(w),Y=S.state.lights,Ee=S.state.shadowsArray,Ue=Y.state.version,be=oe.getParameters(w,Y.state,Ee,G,Q,S.state.lightProbeGridArray),De=oe.getProgramCacheKey(be);let Ve=Z.programs;Z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?G.environment:null,Z.fog=G.fog;const $e=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Z.envMap=P.get(w.envMap||Z.environment,$e),Z.envMapRotation=Z.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,Ve===void 0&&(w.addEventListener("dispose",at),Ve=new Map,Z.programs=Ve,Z.programVariants=new Map);let ct=Ve.get(De);if(ct!==void 0){if(Z.currentProgram===ct&&Z.lightsStateVersion===Ue)return ur(w,be),ct}else be.uniforms=oe.getUniforms(w),I!==null&&w.isNodeMaterial&&I.build(w,Q,be),w.onBeforeCompile(be,E),ct=oe.acquireProgram(be,De),Ve.set(De,ct),Z.uniforms=be.uniforms;const Be=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Be.clippingPlanes=$.uniform),ur(w,be),Z.needsLights=na(w),Z.lightsStateVersion=Ue,Z.needsLights&&(Be.ambientLightColor.value=Y.state.ambient,Be.sunLights.value=Y.state.sun,Be.sunLightShadows.value=Y.state.sunShadow,Be.directionalLights.value=Y.state.directional,Be.directionalLightShadows.value=Y.state.directionalShadow,Be.spotLights.value=Y.state.spot,Be.spotLightShadows.value=Y.state.spotShadow,Be.rectAreaLights.value=Y.state.rectArea,Be.ltc_1.value=Y.state.rectAreaLTC1,Be.ltc_2.value=Y.state.rectAreaLTC2,Be.pointLights.value=Y.state.point,Be.pointLightShadows.value=Y.state.pointShadow,Be.hemisphereLights.value=Y.state.hemi,Be.sunShadowMatrix.value=Y.state.sunShadowMatrix,Be.sunShadowCascade.value=Y.state.sunShadowCascade,Be.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Be.spotLightMatrix.value=Y.state.spotLightMatrix,Be.spotLightMap.value=Y.state.spotLightMap,Be.pointShadowMatrix.value=Y.state.pointShadowMatrix),Z.numLightProbeGrids=ui(S.state.lightProbeGridArray),Z.currentProgram=ct,Z.uniformsList=null,ct}function js(w,G,Q,Z,Y){const Ee=qe.get(w),Ue=Ee.currentProgram.id+","+Z+","+Y;let be=Ee.programVariants.get(Ue);return be===void 0?(be=jn(w,G,Q),Ee.programVariants.set(Ue,be)):(Ee.currentProgram=be,Ee.uniformsList=null,Ee.outputColorSpace=Z,Ee.toneMapping=Y),be}function cr(w){if(w.uniformsList===null){const G=w.currentProgram.getUniforms();w.uniformsList=Ps.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function ur(w,G){const Q=qe.get(w);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function ea(w,G,Q,Z,Y){G.isScene!==!0&&(G=Fe),Qe.resetTextureUnits();const Ee=G.fog,Ue=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?G.environment:null,be=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:pt.workingColorSpace,De=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ve=P.get(Z.envMap||Ue,De),$e=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ct=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Be=!!Q.morphAttributes.position,ot=!!Q.morphAttributes.normal,Tt=!!Q.morphAttributes.color;let vt=0;Z.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(vt=E.toneMapping);const V=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,me=V!==void 0?V.length:0,K=qe.get(Z),Ye=S.state.lights;if(ue===!0&&(ve===!0||w!==z)){const St=w===z&&Z.id===W;$.setState(Z,w,St)}let Je=!1,gt=!1;Z.version===K.__version?K.needsLights&&K.lightsStateVersion!==Ye.state.version||Y.isBatchedMesh&&K.batching===!1||!Y.isBatchedMesh&&K.batching===!0||Y.isBatchedMesh&&K.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&K.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&K.instancing===!1||!Y.isInstancedMesh&&K.instancing===!0||Y.isSkinnedMesh&&K.skinning===!1||!Y.isSkinnedMesh&&K.skinning===!0||Y.isInstancedMesh&&K.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&K.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&K.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&K.instancingMorph===!1&&Y.morphTexture!==null||K.envMap!==Ve||Z.fog===!0&&K.fog!==Ee||K.numClippingPlanes!==void 0&&(K.numClippingPlanes!==$.numPlanes||K.numIntersection!==$.numIntersection)||K.vertexAlphas!==$e||K.vertexTangents!==ct||K.morphTargets!==Be||K.morphNormals!==ot||K.morphColors!==Tt||K.morphTargetsCount!==me||K.numLightProbeGrids!==ui(S.state.lightProbeGridArray)?Je=!0:(K.outputColorSpace!==be||K.toneMapping!==vt)&&(gt=!0):(Je=!0,K.__version=Z.version);let _t=K.currentProgram;(Je===!0||gt===!0)&&(_t=gt===!0?js(Z,G,Y,be,vt):jn(Z,G,Y),I&&Z.isNodeMaterial&&I.onUpdateProgram(Z,_t,K));let Bn=!1,on=!1,dn=!1;const lt=_t.getUniforms(),It=K.uniforms;if(Se.useProgram(_t.program)&&(Bn=!0,on=!0,dn=!0),Z.id!==W&&(W=Z.id,on=!0),Bn||z!==w){Se.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),lt.setValue(k,"projectionMatrix",w.projectionMatrix),lt.setValue(k,"viewMatrix",w.matrixWorldInverse);const Nt=lt.map.cameraPosition;Nt!==void 0&&Nt.setValue(k,He.setFromMatrixPosition(w.matrixWorld)),dt.logarithmicDepthBuffer&&lt.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&lt.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),z!==w&&(z=w,on=!0,dn=!0)}if(K.needsLights&&(Ye.state.sunShadowMap.length>0&&lt.setValue(k,"sunShadowMap",Ye.state.sunShadowMap,Qe),Ye.state.directionalShadowMap.length>0&&lt.setValue(k,"directionalShadowMap",Ye.state.directionalShadowMap,Qe),Ye.state.spotShadowMap.length>0&&lt.setValue(k,"spotShadowMap",Ye.state.spotShadowMap,Qe),Ye.state.pointShadowMap.length>0&&lt.setValue(k,"pointShadowMap",Ye.state.pointShadowMap,Qe)),Y.isSkinnedMesh){lt.setOptional(k,Y,"bindMatrix"),lt.setOptional(k,Y,"bindMatrixInverse");const St=Y.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),lt.setValue(k,"boneTexture",St.boneTexture,Qe))}Y.isBatchedMesh&&(lt.setOptional(k,Y,"batchingTexture"),lt.setValue(k,"batchingTexture",Y._matricesTexture,Qe),lt.setOptional(k,Y,"batchingIdTexture"),lt.setValue(k,"batchingIdTexture",Y._indirectTexture,Qe),lt.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&lt.setValue(k,"batchingColorTexture",Y._colorsTexture,Qe));const Qt=Q.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&N.update(Y,Q,_t),(on||K.receiveShadow!==Y.receiveShadow)&&(K.receiveShadow=Y.receiveShadow,lt.setValue(k,"receiveShadow",Y.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&G.environment!==null&&(It.envMapIntensity.value=G.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=rg()),on){if(lt.setValue(k,"toneMappingExposure",E.toneMappingExposure),K.needsLights&&ta(It,dn),Ee&&Z.fog===!0&&Te.refreshFogUniforms(It,Ee),Te.refreshMaterialUniforms(It,Z,ae,_e,S.state.transmissionRenderTarget[w.id]),K.needsLights&&K.numLightProbeGrids>0){const St=M;let Nt=0;for(const kt of S.state.lightProbeGridArray)kt.texture!==null&&(St.textures[Nt]=kt.texture,St.min[Nt]=kt.boundingBox.min,St.max[Nt]=kt.boundingBox.max,St.resolution[Nt]=kt.resolution,St.intensity[Nt]=kt.intensity,Nt++);for(const kt in St)St[kt].length=Nt;It.probesSH.value=St.textures,It.probesMin.value=St.min,It.probesMax.value=St.max,It.probesResolution.value=St.resolution,It.probesIntensity.value=St.intensity}Ps.upload(k,cr(K),It,Qe)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ps.upload(k,cr(K),It,Qe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&lt.setValue(k,"center",Y.center),lt.setValue(k,"modelViewMatrix",Y.modelViewMatrix),lt.setValue(k,"normalMatrix",Y.normalMatrix),lt.setValue(k,"modelMatrix",Y.matrixWorld),Z.uniformsGroups!==void 0){const St=Z.uniformsGroups;for(let Nt=0,kt=St.length;Nt<kt;Nt++){const kr=St[Nt];Pe.update(kr,_t),Pe.bind(kr,_t)}}return _t}function ta(w,G){w.ambientLightColor.needsUpdate=G,w.sunLights.needsUpdate=G,w.sunLightShadows.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function na(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(w,G,Q){const Z=qe.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),qe.get(w.texture).__webglTexture=G,qe.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){const Q=qe.get(w);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,Q=0){q=w,L=G,F=Q;let Z=null,Y=!1,Ee=!1;if(w){const be=qe.get(w);if(be.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(k.FRAMEBUFFER,be.__webglFramebuffer),j.copy(w.viewport),X.copy(w.scissor),re=w.scissorTest,Se.viewport(j),Se.scissor(X),Se.setScissorTest(re),W=-1;return}else if(be.__webglFramebuffer===void 0)Qe.setupRenderTarget(w);else if(be.__hasExternalTextures)Qe.rebindTextures(w,qe.get(w.texture).__webglTexture,qe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const $e=w.depthTexture;if(be.__boundDepthTexture!==$e){if($e!==null&&qe.has($e)&&(w.width!==$e.image.width||w.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(w)}}const De=w.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ee=!0);const Ve=qe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ve[G])?Z=Ve[G][Q]:Z=Ve[G],Y=!0):w.samples>0&&Qe.useMultisampledRTT(w)===!1?Z=qe.get(w).__webglMultisampledFramebuffer:Array.isArray(Ve)?Z=Ve[Q]:Z=Ve,j.copy(w.viewport),X.copy(w.scissor),re=w.scissorTest}else j.copy(se).multiplyScalar(ae).round(),X.copy(ye).multiplyScalar(ae).round(),re=Ze;if(Q!==0&&(Z=D),Se.bindFramebuffer(k.FRAMEBUFFER,Z)&&Se.drawBuffers(w,Z),Se.viewport(j),Se.scissor(X),Se.setScissorTest(re),Y){const be=qe.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+G,be.__webglTexture,Q)}else if(Ee){const be=G;for(let De=0;De<w.textures.length;De++){const Ve=qe.get(w.textures[De]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+De,Ve.__webglTexture,Q,be)}}else if(w!==null&&Q!==0){const be=qe.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,Q)}W=-1};function hi(w){const G=qe.get(w);return(G.__readFormat!==w.format||G.__readType!==w.type)&&(G.__readFormat=w.format,G.__readType=w.type,G.__formatReadable=dt.textureFormatReadable(w.format),G.__typeReadable=dt.textureTypeReadable(w.type)),G}this.readRenderTargetPixels=function(w,G,Q,Z,Y,Ee,Ue,be=0){if(!(w&&w.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=qe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ue!==void 0&&(De=De[Ue]),Array.isArray(De)&&(De=De[0]),De){const Ve=Se.getBoundFramebuffer(k.READ_FRAMEBUFFER);Se.bindFramebuffer(k.READ_FRAMEBUFFER,De);try{const $e=w.textures[be],ct=$e.format,Be=$e.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);const ot=hi($e);if(ot.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-Z&&Q>=0&&Q<=w.height-Y&&k.readPixels(G,Q,Z,Y,Me.convert(ct),Me.convert(Be),Ee)}finally{Se.bindFramebuffer(k.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(w,G,Q,Z,Y,Ee,Ue,be=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=qe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ue!==void 0&&(De=De[Ue]),Array.isArray(De)&&(De=De[0]),De)if(G>=0&&G<=w.width-Z&&Q>=0&&Q<=w.height-Y){const Ve=Se.getBoundFramebuffer(k.READ_FRAMEBUFFER);Se.bindFramebuffer(k.READ_FRAMEBUFFER,De);const $e=w.textures[be],ct=$e.format,Be=$e.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);const ot=hi($e);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Tt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Tt),k.bufferData(k.PIXEL_PACK_BUFFER,Ee.byteLength,k.STREAM_READ),k.readPixels(G,Q,Z,Y,Me.convert(ct),Me.convert(Be),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Se.bindFramebuffer(k.READ_FRAMEBUFFER,Ve);const vt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Tu(k,vt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Tt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ee),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Tt),k.deleteSync(vt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,Q=0){const Z=Math.pow(2,-Q),Y=Math.floor(w.image.width*Z),Ee=Math.floor(w.image.height*Z),Ue=G!==null?G.x:0,be=G!==null?G.y:0;Qe.setTexture2D(w,0),Se.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Q,0,0,Ue,be,Y,Ee),Se.unbindTexture()},this.copyTextureToTexture=function(w,G,Q=null,Z=null,Y=0,Ee=0){let Ue,be,De,Ve,$e,ct,Be,ot,Tt;const vt=w.isCompressedTexture?w.mipmaps[Ee]:w.image;if(Q!==null)Ue=Q.max.x-Q.min.x,be=Q.max.y-Q.min.y,De=Q.isBox3?Q.max.z-Q.min.z:1,Ve=Q.min.x,$e=Q.min.y,ct=Q.isBox3?Q.min.z:0;else{const lt=Math.pow(2,-Y);Ue=Math.floor(w.width*lt),be=Math.floor(w.height*lt),w.isDataArrayTexture?De=vt.depth:w.isData3DTexture?De=Math.floor(vt.depth*lt):De=1,Ve=0,$e=0,ct=0}Z!==null?(Be=Z.x,ot=Z.y,Tt=Z.z):(Be=0,ot=0,Tt=0);const V=Me.convert(G.format),me=Me.convert(G.type);let K;G.isData3DTexture?(Qe.setTexture3D(G,0),K=k.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Qe.setTexture2DArray(G,0),K=k.TEXTURE_2D_ARRAY):(Qe.setTexture2D(G,0),K=k.TEXTURE_2D),Se.activeTexture(k.TEXTURE0),Se.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,G.flipY),Se.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Se.pixelStorei(k.UNPACK_ALIGNMENT,G.unpackAlignment);const Ye=Se.getParameter(k.UNPACK_ROW_LENGTH),Je=Se.getParameter(k.UNPACK_IMAGE_HEIGHT),gt=Se.getParameter(k.UNPACK_SKIP_PIXELS),_t=Se.getParameter(k.UNPACK_SKIP_ROWS),Bn=Se.getParameter(k.UNPACK_SKIP_IMAGES);Se.pixelStorei(k.UNPACK_ROW_LENGTH,vt.width),Se.pixelStorei(k.UNPACK_IMAGE_HEIGHT,vt.height),Se.pixelStorei(k.UNPACK_SKIP_PIXELS,Ve),Se.pixelStorei(k.UNPACK_SKIP_ROWS,$e),Se.pixelStorei(k.UNPACK_SKIP_IMAGES,ct);const on=w.isDataArrayTexture||w.isData3DTexture,dn=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){const lt=qe.get(w),It=qe.get(G),Qt=qe.get(lt.__renderTarget),St=qe.get(It.__renderTarget);Se.bindFramebuffer(k.READ_FRAMEBUFFER,Qt.__webglFramebuffer),Se.bindFramebuffer(k.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Nt=0;Nt<De;Nt++)on&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qe.get(w).__webglTexture,Y,ct+Nt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qe.get(G).__webglTexture,Ee,Tt+Nt)),k.blitFramebuffer(Ve,$e,Ve+Ue,$e+be,Be,ot,Be+Ue,ot+be,k.DEPTH_BUFFER_BIT,k.NEAREST);Se.bindFramebuffer(k.READ_FRAMEBUFFER,null),Se.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||qe.has(w)){const lt=qe.get(w),It=qe.get(G);Se.bindFramebuffer(k.READ_FRAMEBUFFER,O),Se.bindFramebuffer(k.DRAW_FRAMEBUFFER,H);for(let Qt=0;Qt<De;Qt++)on?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,lt.__webglTexture,Y,ct+Qt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,lt.__webglTexture,Y),dn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.__webglTexture,Ee,Tt+Qt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,It.__webglTexture,Ee),Y!==0?k.blitFramebuffer(Ve,$e,Ve+Ue,$e+be,Be,ot,Be+Ue,ot+be,k.COLOR_BUFFER_BIT,k.NEAREST):dn?k.copyTexSubImage3D(K,Ee,Be,ot,Tt+Qt,Ve,$e,Ue,be):k.copyTexSubImage2D(K,Ee,Be,ot,Ve,$e,Ue,be);Se.bindFramebuffer(k.READ_FRAMEBUFFER,null),Se.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else dn?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(K,Ee,Be,ot,Tt,Ue,be,De,V,me,vt.data):G.isCompressedArrayTexture?k.compressedTexSubImage3D(K,Ee,Be,ot,Tt,vt.width,vt.height,De,V,vt.data):k.texSubImage3D(K,Ee,Be,ot,Tt,Ue,be,De,V,me,vt):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ee,Be,ot,Ue,be,V,me,vt.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ee,Be,ot,vt.width,vt.height,V,vt.data):k.texSubImage2D(k.TEXTURE_2D,Ee,Be,ot,Ue,be,V,me,vt);Se.pixelStorei(k.UNPACK_ROW_LENGTH,Ye),Se.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Je),Se.pixelStorei(k.UNPACK_SKIP_PIXELS,gt),Se.pixelStorei(k.UNPACK_SKIP_ROWS,_t),Se.pixelStorei(k.UNPACK_SKIP_IMAGES,Bn),Ee===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&k.generateMipmap(K),Se.unbindTexture()},this.initRenderTarget=function(w){qe.get(w).__webglFramebuffer===void 0&&Qe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Qe.setTextureCube(w,0):w.isData3DTexture?Qe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Qe.setTexture2DArray(w,0):Qe.setTexture2D(w,0),Se.unbindTexture()},this.resetState=function(){L=0,F=0,q=null,Se.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}const Ds={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ar{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ag=new vo(-1,1,1,-1,0,1);class og extends Pt{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}}const lg=new og;class yo{constructor(e){this._mesh=new wt(lg,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ag)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class cg extends ar{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof en?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Br.clone(e.uniforms),this.material=new en({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new yo(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Jl extends ar{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class ug extends ar{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class hg{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ce);this._width=i.width,this._height=i.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:1016}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new cg(Ds),this.copyPass.material.blending=0,this.timer=new sf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Jl!==void 0&&(a instanceof Jl?i=!0:a instanceof ug&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const bs={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class fg extends ar{constructor(){super(),this.isOutputPass=!0,this.uniforms=Br.clone(bs.uniforms),this.material=new Vc({name:bs.name,uniforms:this.uniforms,vertexShader:bs.vertexShader,fragmentShader:bs.fragmentShader}),this._fsQuad=new yo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class dg extends ar{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Xe}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const pg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class nr extends ar{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new Xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Kt(s,a,{type:1016,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new Kt(s,a,{type:1016,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new Kt(s,a,{type:1016,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=pg;this.highPassUniforms=Br.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new en({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ce(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Br.clone(Ds.uniforms),this.blendMaterial=new en({uniforms:this.copyUniforms,vertexShader:Ds.vertexShader,fragmentShader:Ds.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xe,this._oldClearAlpha=1,this._basic=new Mn,this._fsQuad=new yo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ce(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=nr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=nr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,u=o+l;r.push((a*o+(a+1)*l)/u),s.push(u)}return new en({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new en({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}nr.BlurDirectionX=new ce(1,0);nr.BlurDirectionY=new ce(0,1);function su(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new Pt;l.morphTargetsRelative=o;let u=0;for(let c=0;c<n.length;++c){const h=n[c];let f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(h.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,g,c),u+=g}}if(t){let c=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+c);c+=n[f].attributes.position.count}l.setIndex(h)}for(const c in s){const h=Kl(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in a){const h=a[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<h;++f){const p=[];for(let x=0;x<a[c].length;++x)p.push(a[c][x][f]);const g=Kl(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}}return l}function Kl(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const h=c.isInterleavedBufferAttribute?1015:c.gpuType;if(r===-1&&(r=h),r!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const a=new e(s),o=new tn(a,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const h=l/t;for(let f=0,p=c.count;f<p;f++)for(let g=0;g<t;g++){const x=c.getComponent(f,g);o.setComponent(f+h,g,x)}}else a.set(c.array,l);l+=c.count*t}return r!==void 0&&(o.gpuType=r),o}const mg=new Float64Array(1);new Int32Array(mg.buffer);function gg(n,e=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);const i=n.index?n.toNonIndexed():n,r=i.attributes.position,s=r.count;let a;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)a=r.array;else{a=new Float64Array(s*3);for(let A=0;A<s;A++)a[3*A+0]=r.getX(A),a[3*A+1]=r.getY(A),a[3*A+2]=r.getZ(A)}const o=Math.cos(e),l=(1+1e-10)/t,u=s/3,c=new Float64Array(u*3);for(let A=0;A<u;A++){const S=9*A,_=a[S+0],b=a[S+1],R=a[S+2],E=a[S+3],C=a[S+4],I=a[S+5],D=a[S+6],O=a[S+7],H=a[S+8],L=D-E,F=O-C,q=H-I,W=_-E,z=b-C,j=R-I,X=F*j-q*z,re=q*W-L*j,U=L*z-F*W,ee=1/(Math.sqrt(X*X+re*re+U*U)||1);c[3*A+0]=X*ee,c[3*A+1]=re*ee,c[3*A+2]=U*ee}const h=new Int32Array(s),f=new Float64Array(s*3);let p=1;for(;p<s*2;)p<<=1;const g=p-1,x=new Int32Array(p);let d=0;for(let A=0;A<s;A++){const S=3*A,_=Math.trunc(a[S+0]*l),b=Math.trunc(a[S+1]*l),R=Math.trunc(a[S+2]*l);let E=(Math.imul(_,73856093)^Math.imul(b,19349663)^Math.imul(R,83492791))&g;for(;;){const C=x[E];if(C===0){const D=3*d;f[D+0]=_,f[D+1]=b,f[D+2]=R,x[E]=d+1,h[A]=d++;break}const I=3*(C-1);if(f[I+0]===_&&f[I+1]===b&&f[I+2]===R){h[A]=C-1;break}E=E+1&g}}const m=new Int32Array(d+1);for(let A=0;A<s;A++)m[h[A]+1]++;for(let A=0;A<d;A++)m[A+1]+=m[A];const v=new Int32Array(s),y=m.slice(0,d);for(let A=0;A<u;A++){const S=3*A;v[y[h[S+0]]++]=A,v[y[h[S+1]]++]=A,v[y[h[S+2]]++]=A}const M=new Float32Array(s*3);for(let A=0;A<u;A++){const S=3*A,_=c[S+0],b=c[S+1],R=c[S+2];for(let E=0;E<3;E++){const C=S+E,I=h[C];let D=0,O=0,H=0;for(let F=m[I],q=m[I+1];F<q;F++){const W=3*v[F],z=c[W+0],j=c[W+1],X=c[W+2];_*z+b*j+R*X>o&&(D+=z,O+=j,H+=X)}const L=1/(Math.sqrt(D*D+O*O+H*H)||1);M[3*C+0]=D*L,M[3*C+1]=O*L,M[3*C+2]=H*L}}return i.setAttribute("normal",new tn(M,3,!1)),i}const _g=new B(0,1,0),$l=new B(1,1,1),Hs=!window.matchMedia("(pointer: coarse)").matches,za=(()=>{const n=[],e=(...r)=>{const[s,a,o]=r.map(([c,h,f,p])=>new B(c,h,f).multiplyScalar(.8).setComponent(p,[c,h,f][p])),l=s.clone().add(a).add(o),u=a.clone().sub(s).cross(o.clone().sub(s));n.push(...u.dot(l)>0?r:[r[0],r[2],r[1]])},t=(r,s,a,o)=>{e(r,s,a),e(r,a,o)},i=(r,s,a,o,l=r)=>{const u=[0,0,0];return[u[r],u[(r+1)%3],u[(r+2)%3]]=[s,a,o],[u[0],u[1],u[2],l]};for(let r=0;r<3;r++){const[s,a]=[(r+1)%3,(r+2)%3];for(const o of[-1,1])t(i(r,o,-1,-1),i(r,o,1,-1),i(r,o,1,1),i(r,o,-1,1));for(const o of[-1,1])for(const l of[-1,1])t(i(r,-1,o,l,s),i(r,1,o,l,s),i(r,1,o,l,a),i(r,-1,o,l,a))}for(const r of[-1,1])for(const s of[-1,1])for(const a of[-1,1])e([r,s,a,0],[r,s,a,1],[r,s,a,2]);return n})();function Ql(n){const e=Math.min(...n);if(!Hs||e<.05)return new In(...n);const t=Math.min(.045,e*.2),i=new Float32Array(za.length*3),r=new Float32Array(za.length*3);za.forEach((a,o)=>{const l=a[3];for(let u=0;u<3;u++)i[o*3+u]=a[u]*(n[u]/2-(u===l?0:t));r[o*3+l]=a[l]});const s=new Pt;return s.setAttribute("position",new tn(i,3)),s.setAttribute("normal",new tn(r,3)),s}const jl=(n,e)=>Hs&&n>6?Math.max(n,e>.45?36:18):n;class tt{constructor(){Ci(this,"frame",new nt);Ci(this,"parts",new Map)}add(e,t,i){const r=t.index?t.toNonIndexed():t;r.deleteAttribute("uv"),r.applyMatrix4(i).applyMatrix4(this.frame);const s=this.parts.get(e);return s?s.push(r):this.parts.set(e,[r]),this}place(e,t,i,r=0){this.frame.makeRotationY(r).setPosition(e,t,i)}put(e,t,i=[0,0,0],r=[0,0,0]){const s=new Ln().setFromEuler(new fn(...r));return this.add(e,t,new nt().compose(new B(...i),s,$l))}box(e,t,i,r){return this.put(e,Ql(t),i,r)}cyl(e,t,i,r,s,a=16,o){return this.put(e,new ji(t,i,r,jl(a,Math.max(t,i))),s,o)}beam(e,t,i,r){const s=new B(...t),a=new B(...i),o=a.clone().sub(s),l=o.length(),u=new Ln().setFromUnitVectors(_g,o.normalize()),c=s.add(a).multiplyScalar(.5);return this.add(e,Ql([r,l,r]),new nt().compose(c,u,$l))}pipe(e,t,i,r=28,s=10){const a=new po(t.map(o=>new B(...o)),!1,"catmullrom",.35);return this.put(e,new _o(a,Hs?r*2:r,i,jl(s,i),!1))}lathe(e,t,i,r=20){const s=t.map(([a,o])=>new ce(a,o));return this.put(e,gg(new go(s,Hs?Math.max(r,40):r),.6),i)}build(e=!0){const t=new Bt;for(const[i,r]of this.parts){const s=new wt(su(r),i);s.castShadow=e,s.receiveShadow=e,t.add(s),r.forEach(a=>a.dispose())}return this.parts.clear(),t}}const xt=(n,e={})=>new Yh({color:n,roughness:.82,metalness:.05,...e}),Wn=(n,e)=>new Mn({color:new Xe(n).multiplyScalar(e)}),xg=()=>({rust:xt("#a63f28"),rustDark:xt("#74301f"),steel:xt("#3b6270",{metalness:.2,roughness:.6}),steelDark:xt("#213a44",{metalness:.2,roughness:.6}),yellow:xt("#eba921"),cream:xt("#efdfbd"),brick:xt("#b3563f"),roof:xt("#41505a"),concrete:xt("#a7a598"),ground:xt("#8c9b62",{roughness:1}),gravel:xt("#867d6e",{roughness:1}),leaf:xt("#5f7f45",{roughness:1}),leafDark:xt("#466a42",{roughness:1}),wood:xt("#8b5e3c"),paper:xt("#f7f2e6"),coal:xt("#1d2226",{roughness:.7}),signalRed:xt("#c9302a"),markerGlow:Wn("#ffc832",1.05),smoke:xt("#f7f3ea",{roughness:1}),denim:xt("#2f4468"),jacket:xt("#2468b8"),fur:xt("#26262c"),water:xt("#4d9dba",{roughness:.4}),asphalt:xt("#3c4348"),blossom:xt("#eda3b1",{roughness:1}),skin:xt("#e0a987"),hivis:xt("#f2701d"),gold:xt("#f0b429",{metalness:.35,roughness:.4}),teal:xt("#1f8f8a"),pink:xt("#e5007e"),blue:xt("#1450ff"),lamp:xt("#35505c",{emissive:"#ffc56b",emissiveIntensity:0}),molten:Wn("#ff6a00",1),signal:Wn("#ff3b2a",1),screen:Wn("#24465c",1),codeA:Wn("#58c7e8",1),codeB:Wn("#ffb547",1),codeC:Wn("#7fe0a8",1),heart:Wn("#ff5f7e",1.1),signalGreen:Wn("#4fe3a1",1.1)});class Dt{constructor(e,t){Ci(this,"velocity",0);Ci(this,"value");Ci(this,"time");this.value=e,this.time=t}to(e,t){const i=2/this.time,r=i*t,s=1/(1+r+.48*r*r+.235*r*r*r),a=this.value-e,o=(this.velocity+i*a)*t;return this.velocity=(this.velocity-i*o)*s,this.value=e+(a+o)*s,this.value}set(e){this.value=e,this.velocity=0}}const[Ga,Es,ec]=[.52,.107,.012],[ka,Xn]=[768,158],ja={height:1.84,depth:.45};function vg(n){var s;const e=document.createElement("canvas");e.width=ka*2,e.height=Xn*n.en.length;const t=e.getContext("2d"),i=()=>{t.fillStyle="#fffaf0",t.fillRect(0,0,e.width,e.height),t.textBaseline="middle",["en","cs"].forEach((a,o)=>n[a].forEach((l,u)=>{const[c,h]=[o*ka,u*Xn];t.fillStyle="#10222b",t.fillRect(c+18,h+18,Xn-36,Xn-36),t.font='800 78px Archivo, "Segoe UI", Arial, sans-serif',t.textAlign="left",t.fillText(l,c+Xn+14,h+Xn*.53,ka-Xn-40),t.fillStyle="#fffaf0",t.textAlign="center",t.fillText(String(n.en.length-1-u),c+Xn/2,h+Xn*.53)}))};i();const r=new Js(e);return r.colorSpace=Yt,r.anisotropy=8,(s=document.fonts)==null||s.load("800 78px Archivo","Žk").then(()=>{i(),r.needsUpdate=!0}).catch(()=>{}),r}function Mg(n,e){const t=e.en.length,i=vg(e),r=t*Es+(t-1)*ec,s=new tt().box(n.yellow,[Ga+.08,r+.08,.05],[0,0,-.055]).box(n.steelDark,[Ga+.04,r+.04,.05],[0,0,-.045]).build(!1);s.position.set(0,ja.height,-.45);const a=Array.from({length:t},(h,f)=>{const p=new Nn(Ga,Es),g=p.attributes.uv;for(let d=0;d<g.count;d++)g.setXY(d,g.getX(d)/2,1-(f+1-g.getY(d))/t);const x=new wt(p,new Mn({map:i}));return x.position.y=r/2-Es/2-f*(Es+ec),x.userData.floor=f,x.layers.enable(1),s.add(x),x}),[o,l,u]=[new Xe("#ddd3bb"),new Xe("#ffc21f"),new Xe("#85827a")],c=a.map(()=>0);return{group:s,find(h){var f;return((f=h.intersectObjects(a,!1)[0])==null?void 0:f.object.userData.floor)??null},press(h){c[h]=.3},update(h,f,p,g){a.forEach((x,d)=>{c[d]=Math.max(0,c[d]-h),x.position.z=c[d]>0?-.014:0,x.material.color.copy(d===f?l:d===p?u:o).multiplyScalar(1-g*.18)})},setLanguage(h){i.offset.x=h==="cs"?.5:0}}}const rt=[16.4,12.4,8.4,4.4],yi=[9.5,13.7,17.9,22.1],Sn=-20,Ut=12.5,eo=6.1,yt={left:4.3,right:6.6,back:1.5,edge:3.36,front:5,height:.8,steps:3,tread:.42},Sg={from:-17,to:24.3,near:9.7,far:7.9},xi={x:[-33,-25.5,-15,-7,7,14.5,22,29.5],z:10.1},Dn=11,Lt={left:-38,right:38,back:-21,front:22},vi={left:-50,right:50,back:-21,front:44,top:40,corner:14},_i=1.6,vn=[0,-6,-12,-18,-24,-30],an=[[-1,-1],[1,-1],[1,1],[-1,1]],au=n=>()=>(n=n*16807%2147483647,n/2147483647),to=()=>new Mn({color:"#000000"});function ou(n,e,t,i){for(const[r,s,a,o]of i){n.beam(e,[r,t+.95,s],[a,t+.95,o],.09);const l=Math.max(1,Math.round(Math.hypot(a-r,o-s)/1.7));for(let u=0;u<=l;u++){const c=u/l;n.beam(e,[r+(a-r)*c,t,s+(o-s)*c],[r+(a-r)*c,t+.95,s+(o-s)*c],.07)}}}function yg(n,e){const{left:t,right:i,back:r,edge:s,front:a,height:o,steps:l,tread:u}=yt,[c,h]=[(t+i)/2,i-t];n.box(e.concrete,[h,o,a-s],[c,o/2,(s+a)/2]),n.box(e.concrete,[h,o,.2],[c,o/2,r+.1]),n.box(e.concrete,[.24,o,s-r],[i-.12,o/2,(r+s)/2]),n.box(e.steelDark,[h,.1,s-r],[c,.1,(r+s)/2]),n.box(e.yellow,[h,.03,.14],[c,o+.01,s+.07]);const f=o/(l+1);for(let g=0;g<l;g++){const x=o-f*(g+1),d=a+u*(g+.5);n.box(e.concrete,[h,x,u],[c,x/2,d]),n.box(e.yellow,[h,.03,.08],[c,x+.01,d+u/2-.04])}n.box(e.yellow,[h,.03,.08],[c,o+.01,a-.04]);const p=a+u*l;for(const g of[t+.07,i-.07])n.beam(e.yellow,[g,o,a],[g,o+.95,a],.08),n.beam(e.yellow,[g,0,p],[g,1.05,p],.08),n.beam(e.yellow,[g,o+.95,a],[g,1.05,p],.09);n.beam(e.yellow,[i-.07,o+.95,s+.1],[i-.07,o+.95,a],.09),n.beam(e.yellow,[i-.07,o,s+.1],[i-.07,o+.95,s+.1],.08),n.beam(e.yellow,[i-.07,o+.5,s+.1],[i-.07,o+.5,a],.06),n.box(e.yellow,[1.5,.62,.1],[5.39,3.95,3.56]),n.put(e.steelDark,new ji(.22,.22,.06,3),[5.08,3.92,3.62],[-Math.PI/2,0,0]),n.put(e.steelDark,new ji(.22,.22,.06,3),[5.7,3.98,3.62],[Math.PI/2,0,0]),n.box(e.lamp,[1.5,.07,.24],[5.39,3.6,3.62])}function bg(n){const e=new tt,t=3.5,{left:i,back:r}=yt;e.box(n.concrete,[i+5.25,.7,10.5],[(i-5.25)/2,.35,0]),e.box(n.concrete,[5.25-i,.7,r+5.25],[(i+5.25)/2,.35,(r-5.25)/2]),yg(e,n),e.lathe(n.rust,[[0,.7],[2.35,.7],[2.35,3.2],[2.75,5],[2.65,6],[1.75,14.2],[1.45,15.2],[1.45,17.6],[0,17.9]],[0,0,0]);for(const[L,F]of[[2.5,2.8],[2.62,7],[2.3,9.8],[2,12.9]])e.cyl(n.rustDark,L,L,.32,[0,F,0],20);e.put(n.yellow,new li(3.15,.34,8,28),[0,2.9,0],[Math.PI/2,0,0]);for(const[L,F]of an)e.beam(n.steel,[L*t,.6,F*t],[L*t,20,F*t],.42);const s=[.7,...[...rt].reverse(),20];for(let L=0;L<s.length-1;L++)an.forEach(([F,q],W)=>{const[z,j]=an[(W+1)%4];q===1&&j===1||L===4&&F===-1&&z===-1||(e.beam(n.steel,[F*t,s[L],q*t],[z*t,s[L+1],j*t],.16),(F!==1||z!==1)&&e.beam(n.steel,[z*t,s[L],j*t],[F*t,s[L+1],q*t],.16))});const a=[],o=new Bt;rt.forEach((L,F)=>{const W=4.35+_i;for(const[ee,le,_e,ae]of[[4.35*2,1.7+_i,0,W-(1.7+_i)/2],[4.35*2,1.7,0,.85-4.35],[1.7,4.35*2,4.35-.85,0],[1.7,4.35*2,.85-4.35,0]])e.box(n.steelDark,[ee,.26,le],[_e,L,ae]);const z=4.35-.08,j=F===0?[[-z,W-.08,-z,1.7],[-z,-.4,-z,-z]]:[[-z,W-.08,-z,-z]];ou(e,n.yellow,L+.1,[...j,[-z,-z,z,-z],[z,-z,z,1.9],[z,3.35,z,W-.08],[z,W-.08,-z,W-.08]]);const X=new tt,re=to();for(const[ee,le,_e,ae]of[[4.35*2+.2,.14,0,W+.05],[4.35*2+.2,.14,0,-4.35-.05],[.14,4.35*2+_i,4.35+.05,_i/2],[.14,4.35*2+_i,-4.35-.05,_i/2]])X.box(re,[ee,.3,le],[_e,L,ae]);const U=X.build(!1).children[0];a.push(U),o.add(U);for(const[ee,le]of an)e.box(n.lamp,[.3,.3,.3],[ee*(4.35-.3),L+1.1,le>0?W-.25:.3-4.35])});for(const[L,F]of an)e.pipe(n.yellow,[[L*.9,17,F*.9],[L*1.9,18.6,F*1.9],[L*1.5,20.4,F*1.5],[0,21.6,0]],.36,16,8);e.pipe(n.yellow,[[0,21.4,0],[-2.4,22,-2],[-5.4,19,-4.4],[-7.2,13,-6],[-7.2,9.6,-6]],.68,34,12),e.lathe(n.steel,[[0,1.6],[.6,1.6],[2,4.2],[2,8],[.7,9.8],[0,9.8]],[-7.2,0,-6],14);for(const[L,F]of an)e.beam(n.steelDark,[-7.2+L*1.7,0,-6+F*1.7],[-7.2+L*1.5,5,-6+F*1.5],.24);e.cyl(n.steelDark,.62,.8,7.5,[0,24,0],10);const l=[];for(let L=0;L<=40;L++){const F=L/40*Math.PI*5,q=2.5-L*.012;l.push([Math.cos(F)*q,20.4+L/40*5.6,Math.sin(F)*q])}e.pipe(n.steel,l,.2,130,6);for(let L=0;L<=40;L+=4)e.beam(n.steel,[0,l[L][1],0],l[L],.1);e.cyl(n.steel,2.9,2.3,.5,[0,26.5,0],18),e.cyl(n.lamp,2.7,2.7,1.35,[0,27.4,0],18);for(let L=0;L<9;L++){const F=L/9*Math.PI*2;e.beam(n.steelDark,[Math.cos(F)*2.72,26.7,Math.sin(F)*2.72],[Math.cos(F)*2.72,28.1,Math.sin(F)*2.72],.12)}e.cyl(n.steelDark,2.3,3,.4,[0,28.25,0],18),e.beam(n.steelDark,[0,28.3,0],[0,32.4,0],.16),e.box(n.signal,[.34,.34,.34],[0,32.5,0]);for(const L of[-.9,.9])e.beam(n.steel,[-14.5,.4,2+L],[-3.4,18.4,.4+L],.26),e.beam(n.steel,[-14.5,1.7,2+L],[-3.4,19.7,.4+L],.16);for(let L=0;L<13;L++){const F=L/13,q=(L+1)/13,W=(z,j,X)=>[-14.5+11.1*z,.4+18*z+j,2-1.6*z+X];for(const z of[-.9,.9])e.beam(n.steel,W(F,0,z),W(q,1.3,z),.1);for(const z of[-.9,.9])e.beam(n.steel,W(F,0,z),W(F,-1.25,z),.1);e.beam(n.steel,W(F,-1.25,-.9),W(F,-1.25,.9),.12)}e.beam(n.steelDark,[-9,0,.4],[-8.8,9.5,.24],.26),e.beam(n.steelDark,[-9,0,2],[-8.8,9.5,2.12],.26),e.box(n.concrete,[1.7,.7,3],[1,.75,3.7]),e.box(n.molten,[.62,.12,3.1],[1,1.12,3.7]),e.box(n.molten,[.9,.9,.2],[1,1.5,2.35]),e.cyl(n.steelDark,1.25,.95,1.5,[1,.85,eo],14),e.cyl(n.molten,1.05,1.05,.08,[1,1.58,eo],14),o.add(e.build());const u=new tt().box(n.yellow,[1.5,.12,1.5],[0,.26,0]).box(n.yellow,[1.5,.75,.1],[0,.6,.7]).box(n.yellow,[1.5,.75,.1],[0,.6,-.7]).box(n.yellow,[.1,.75,1.5],[.7,.6,0]).box(n.yellow,[.1,.75,1.5],[-.7,.6,0]).cyl(n.steelDark,.26,.26,1.9,[-.45,.1,0],12,[Math.PI/2,0,0]).cyl(n.steelDark,.26,.26,1.9,[.45,.1,0],12,[Math.PI/2,0,0]).build();o.add(u);const c=to(),h=new tt().box(n.yellow,[1.5,.2,1.3],[0,0,0]).box(n.yellow,[1.5,.16,1.3],[0,2.65,0]).box(n.steelDark,[1.4,2.6,.08],[0,1.3,-.58]);for(const L of[-.7,.7])for(const F of[-.58,.58])h.beam(n.yellow,[L,0,F],[L,2.65,F],.09);h.box(c,[1.1,.06,.8],[0,2.54,0]);const f=h.build();f.position.set(5.3,rt[3],2.6),o.add(f);const[p,g,x,d,m]=[4.62,6.16,1.8,3.42,20.5],v=new tt;for(const L of[p,g])for(const F of[x,d])v.beam(n.steelDark,[L,0,F],[L,m,F],.14);const y=[.7,...[...rt].reverse(),m];y.forEach((L,F)=>{if(v.beam(n.steelDark,[p,L,x],[g,L,x],.12),v.beam(n.steelDark,[g,L,x],[g,L,d],.12),F>0&&v.beam(n.steelDark,[p,y[F-1],x],[g,L,x],.08),L!==m)for(const q of[x,d])v.beam(n.steelDark,[4.2,L,q],[p,L,q],.16)}),v.beam(n.steelDark,[p,m,d],[g,m,d],.12),v.beam(n.steelDark,[p,m,x],[p,m,d],.12);for(const L of[x,d])v.beam(n.steel,[3.5,19.8,3.5],[p,m,L],.16);const[M,A,S]=[5.3,6.46,21.5],_=(A-M)/2,b=M+_;for(const L of[x,d])for(const F of[p,g])v.beam(n.yellow,[F,m,L],[b,S,L],.16);v.beam(n.steelDark,[b,S,x-.1],[b,S,d+.1],.14),o.add(v.build());const R=new tt().put(n.yellow,new li(_,.09,8,24),[0,0,0]);for(let L=0;L<3;L++){const[F,q]=[Math.cos(L*Math.PI/3)*_,Math.sin(L*Math.PI/3)*_];R.beam(n.yellow,[-F,-q,0],[F,q,0],.09)}const E=R.build();E.position.set(b,S,2.6);const C=new tt().box(n.rustDark,[.3,1.6,.8],[0,0,0]).box(n.yellow,[.32,.16,.82],[0,.5,0]).build();C.position.set(A,0,2.6);const I=L=>{const F=new tt().box(n.steelDark,[.06,1,.06],[0,-.5,0]).build();return F.position.set(L,S,2.6),F},D=[I(M),I(A)],O=new Bt().add(E,C,...D);o.add(O);const H=L=>{f.position.y=L,C.position.y=18.5-L,D[0].scale.y=S-L-2.65,D[1].scale.y=S-C.position.y-.8,E.rotation.z=L/_};return H(rt[3]),{group:o,rings:a,skip:u,lift:f,hoist:O,setLift:H,liftMat:c}}function Eg(n){const e=new tt,t=new Bt,i=[];e.box(n.concrete,[17.6,.6,5.4],[15.8,.3,0]),yi.forEach(r=>{e.lathe(n.cream,[[0,.6],[1.7,.6],[1.7,11.4],[1.6,12.1],[1.28,12.8],[.75,13.25],[0,13.4]],[r,0,0],28);for(const l of[1.1,4.4,7.7,11])e.cyl(n.rust,1.78,1.78,.3,[r,l,0],28);e.cyl(n.rust,.3,.3,.9,[r,13.7,0],10),e.box(n.steelDark,[.86,8.7,.24],[r,6.05,1.72]),e.pipe(n.yellow,[[r,1.9,1.5],[r,1.9,2.5],[r,2.9,3]],.3,10,8);const s=to(),a=new In(.5,8.2,.14).translate(0,4.1,0),o=new wt(a,s);o.position.set(r,1.95,1.84),i.push(o),t.add(o)}),e.pipe(n.yellow,[[23.4,3.1,3],[9,3.1,3],[7.2,3.1,1.7],[5.9,3.1,.2],[4.3,3,-.9],[2.9,2.9,-1.2]],.46,64,12),e.box(n.steelDark,[14.4,.16,1],[15.8,11.4,2.2]),e.beam(n.yellow,[8.6,12.4,2.66],[23,12.4,2.66],.08);for(let r=8.6;r<=23;r+=1.44)e.beam(n.yellow,[r,11.4,2.66],[r,12.4,2.66],.07);return e.cyl(n.brick,.95,1.6,25,[15.8,12.5,-7],16),e.cyl(n.paper,1.07,1.12,1.4,[15.8,21,-7],16),e.cyl(n.paper,1,1.04,1.4,[15.8,24,-7],16),t.add(e.build()),{group:t,gauges:i}}function Tg(n){const e=new tt,t=Sn,i=12.5,r=(u,c,h)=>{const f=2.3-c/i*1.1;return[t+u*f,c,h*f]},s=[0,3.2,6.2,9.2,i];for(const[u,c]of an)e.beam(n.rust,r(u,0,c),r(u,i,c),.34);for(let u=0;u<s.length-1;u++)an.forEach(([c,h],f)=>{const[p,g]=an[(f+1)%4];e.beam(n.rust,r(c,s[u+1],h),r(p,s[u+1],g),.2),e.beam(n.rust,r(c,s[u],h),r(p,s[u+1],g),.14),e.beam(n.rust,r(p,s[u],g),r(c,s[u+1],h),.14)});for(const u of[-1.2,1.2])e.beam(n.rust,[t-1,i+.4,u],[t-9,0,u*2.1],.42),e.beam(n.rust,[t-3.1,8.9,u*1.25],[t-1.4,7.6,u],.18);e.beam(n.rust,[t-5,6.3,-1.9],[t-5,6.3,1.9],.22),e.box(n.steelDark,[4.2,.25,4.4],[t,i+.1,0]),ou(e,n.yellow,i+.2,an.map(([u,c],h)=>[t+u*2.05,c*2.05,t+an[(h+1)%4][0]*2.05,an[(h+1)%4][1]*2.05]));for(const[u,c]of an)e.beam(n.rust,[t+u*1.9,i,c*1.7],[t+u*.4,i+4.6,c*1.5],.2);e.box(n.rustDark,[2.4,.4,3.8],[t,i+4.7,0]),e.box(n.signal,[.3,.3,.3],[t,i+5.1,0]),e.box(n.concrete,[6.4,.4,6.4],[t,.2,0]),e.box(n.brick,[6.4,4.6,6.4],[t-13,2.3,0]),e.box(n.roof,[7,.4,7],[t-13,4.8,0]),e.box(n.roof,[4,1.2,4.4],[t-13,5.5,0]);for(const u of[-2,0,2])e.box(n.lamp,[1,2.4,.12],[t-13+u,2.5,3.22]);for(const u of[-2,0,2])e.box(n.lamp,[.12,2.4,1],[t-9.78,2.5,u]);for(const u of[-.7,.7])e.beam(n.steelDark,[t-.2,i+4.1,u],[t-9.9,3.6,u],.07),e.beam(n.steelDark,[t+1.75,i+2.3,u],[t+1.75,.4,u],.07);const a=e.build(),o=new Bt;o.position.set(t,i+2.35,0);const l=new tt;for(const u of[-.7,.7]){l.put(n.yellow,new li(1.75,.17,8,30),[0,0,u]);for(let c=0;c<4;c++){const h=c/4*Math.PI,f=Math.cos(h)*1.7,p=Math.sin(h)*1.7;l.beam(n.yellow,[-f,-p,u],[f,p,u],.12)}}return l.cyl(n.steelDark,.22,.22,3.4,[0,0,0],10,[Math.PI/2,0,0]),o.add(l.build()),a.add(o),{group:a,wheels:o}}function tc(n,e,t,[i,r,s],a=0,o=!0){n.box(e.steelDark,[.34,.8,.26],[i,r+.4,s],[0,a,0]),n.cyl(t,.24,.3,.75,[i,r+1.12,s],7),n.put(e.skin,new Un(.2,2),[i,r+1.66,s]),o&&n.cyl(e.yellow,.1,.24,.16,[i,r+1.82,s],8)}function lu(n,e,t,[i,r,s],a){n.cyl(e.wood,.05*a,.07*a,.5*a,[i,r+.25*a,s],5),n.put(t,new Un(.34*a,2),[i,r+.72*a,s],[0,i*7,0])}function wg(n,e,t,i){const r=[[0,3.15,0]];for(let h=0;h<6;h++){const f=h/6*Math.PI*2+.3;r.push([Math.cos(f)*1.05,3.15+Math.sin(f)*.85,Math.sin(h*2.1)*.5])}for(let h=0;h<11;h++){const f=h/11*Math.PI*2;r.push([Math.cos(f)*2.15,3.2+Math.sin(f)*1.42,Math.cos(h*2.7)*.75])}for(let h=1;h<=6;h++)n.beam(e.paper,r[0],r[h],.07),h%2&&n.beam(e.paper,r[h],r[h%6+1],.05);for(let h=0;h<11;h++){const f=1+Math.round(h/11*6-.3+6)%6;n.beam(e.paper,r[f],r[7+h],.05),h%3!==1&&n.beam(e.paper,r[7+h],r[7+(h+1)%11],.04)}n.box(e.steelDark,[4.5,.22,1.9],[0,1.64,0]),n.beam(e.steelDark,[0,1.6,0],[0,3.1,0],.16);for(const h of[-1.35,1.35])n.beam(e.steelDark,[h,1.7,0],[0,2.7,0],.1);const s=new Zs(new Un(1,2),new Mn,r.length),a=new nt,o=r.map(([h,f])=>Math.hypot(h,(f-3.15)*1.4)/2.3),l=new Xe("#35c2a8"),u=new Xe("#ff4a0c"),c=new Xe;return s.position.x=i,s.frustumCulled=!1,t.add(s),h=>{const f=h*.42%1.7;r.forEach((p,g)=>{const x=g===0?1:Math.max(0,1-Math.abs(f-o[g]-.18)*2.6),d=(g===0?.36:g<7?.21:.16)*(1+x*.3);s.setMatrixAt(g,a.makeScale(d,d,d).setPosition(...p)),s.setColorAt(g,c.copy(l).lerp(u,x))}),s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)}}function Ag(n,e,t,i){n.box(e.ground,[4.8,.22,2.4],[0,1.65,0]),n.box(e.water,[.62,.03,2.4],[-1,1.76+.01,0]),n.box(e.asphalt,[4.8,.03,.34],[0,1.76+.02,.42]),n.box(e.asphalt,[.34,.03,2.4],[.75,1.76+.02,0]),n.box(e.wood,[.86,.07,.44],[-1,1.76+.06,.42]);const s=(l,u,c,h,f,p)=>{n.box(p,[c,h,f],[l,1.76+h/2,u]),n.put(e.roof,new Ht(Math.max(c,f)*.78,.42,4),[l,1.76+h+.2,u],[0,Math.PI/4,0]);for(const g of[-c/4,c/4])n.box(e.lamp,[.13,.2,.03],[l+g,1.76+h*.55,u+f/2+.01])};s(1.55,-.45,.85,.75,.7,e.brick),s(-1.95,-.55,.6,.95,.6,e.cream),s(.15,-.65,.62,.6,.55,e.cream),s(2.05,.92,.42,.5,.36,e.rust);for(const[l,u,c]of[[-2.1,.85,.9],[-1.75,1,.7],[-.35,.95,.85],[.2,1,.7],[-.35,-.95,.8],[2.15,-.95,.7]])lu(n,e,e.leaf,[l,1.76,u],c);for(const[l,u,c]of[[1.25,.12,e.hivis],[1.5,.16,e.teal],[1.78,.1,e.yellow],[-.05,.75,e.rust]])n.cyl(c,.055,.08,.24,[l,1.76+.12,u],6),n.put(e.skin,new Un(.06,2),[l,1.76+.3,u]);const a=[[1.5,-.4,e.hivis,1.15],[-1.95,-.5,e.teal,1.35],[-.05,.8,e.yellow,.45]].map(([l,u,c,h])=>{const f=new tt().put(c,new bt(.36,14,10),[0,.98,0]).cyl(c,.31,.02,.8,[0,.42,0],14).put(e.paper,new bt(.17,12,8),[0,1,.25]).build();return f.position.set(i+l,1.76+h,u),t.add(f),f}),o=a.map(l=>l.position.y);return l=>a.forEach((u,c)=>{const h=(l*.13+.2+c*.31)%1,f=Math.min(1,h*9)*Math.min(1,(1-h)*9);u.scale.setScalar(Math.max(.001,f*(1+Math.max(0,.12-Math.abs(h-.12))*1.6))),u.position.y=o[c]+Math.abs(Math.sin(l*2+c))*.14,u.rotation.y=Math.sin(l*.7+c)*.4})}function Rg(n,e,t,i){const[r,s,a,o]=[1.56,3,1.2,2.1],l=new mo([new ce(-a,r),new ce(o-a,r+s),new ce(o-a+.25,r+s*.8),new ce(o-a+.3,r)]),u=new Ks(l,{depth:4.7,bevelEnabled:!1});n.put(e.leafDark,u,[-2.35,0,0],[0,Math.PI/2,0]);const c=new B(0,o,s).normalize(),h=(y,M,A=.05)=>new B(y*2.1,r+M*s,a-M*o).addScaledVector(c,A),f=[[-1.05,.05],[.2,.09],[.82,.14],[.86,.25],[.2,.31],[-.72,.38],[-.86,.5],[-.2,.56],[.66,.62],[.78,.74],[.2,.8],[-.45,.88],[-.6,.97]],p=new po(f.map(([y,M])=>h(y,M))),g=new nt,x=(y,M,A=1)=>{const S=p.getTangentAt(y).multiplyScalar(A),_=new B().crossVectors(c,S).normalize();return g.makeBasis(_,c,S).setPosition(p.getPointAt(y).addScaledVector(c,M))};for(let y=0;y<=96;y++)n.add(e.asphalt,new In(.36,.05,.2),x(y/96,0)),y%3===0&&n.add(e.yellow,new In(.03,.02,.1),x(y/96,.03));for(const[y,M]of f.slice(2,11)){if(Math.abs(y)<.7)continue;const A=h(y+Math.sign(y)*.12,M,.12);n.box(e.paper,[.05,.22,.42],[A.x,A.y,A.z],[-.6,0,0])}for(const[y,M,A,S]of[[-.95,.24,.8,1],[.05,.2,.7,0],[.98,.45,.8,1],[.1,.44,.75,1],[-.3,.7,.7,0],[.98,.88,.8,0],[-.98,.72,.85,1],[.6,.93,.7,1]]){const _=h(y,M,0);lu(n,e,S?e.blossom:e.leaf,[_.x,_.y,_.z],A)}const d=h(-.6,.97,0);for(const y of[-.3,.3])n.beam(e.rust,[d.x+y,d.y-.1,d.z],[d.x+y,d.y+.75,d.z],.07);n.box(e.rust,[.95,.09,.12],[d.x,d.y+.75,d.z]),n.box(e.rust,[.72,.06,.08],[d.x,d.y+.56,d.z]);const m=new tt().box(e.paper,[.24,.1,.5],[0,.11,0]).box(e.steelDark,[.2,.1,.24],[0,.2,-.03]).box(e.rust,[.25,.03,.1],[0,.18,-.24]).box(e.signal,[.2,.03,.02],[0,.12,-.26]).box(e.lamp,[.2,.04,.02],[0,.12,.26]).build(),v=new Bt;return v.position.x=i,v.add(m),m.matrixAutoUpdate=!1,t.add(v),y=>{const M=(y*.075+.2)%2,A=M<1,S=Ft.clamp(A?M:2-M,.005,.995);m.matrix.copy(x(S,.02,A?1:-1)),m.matrixWorldNeedsUpdate=!0}}function Cg(n,e,t,i){n.box(e.wood,[2.7,2.5,.12],[-.95,1.54+1.25,-.95]);for(const c of[-2.3,.4])n.box(e.wood,[.1,2.5,.66],[c,1.54+1.25,-.66]);for(let c=0;c<4;c++){if(n.box(e.wood,[2.7,.08,.66],[-.95,1.54+.06+c*.8,-.66]),c===3)continue;let h=-2.18;for(let f=0;h<.22;f++){const p=.13+(f*7+c*5)%4*.035,g=.46+(f*5+c*3)%4*.06;(f+c*4)%9!==7&&n.box([e.rust,e.teal,e.paper,e.yellow,e.steel][(f*3+c)%5],[p,g,.42],[h+p/2,1.54+.1+c*.8+g/2,-.62]),h+=p+.02}}n.box(e.yellow,[.42,1.25,.42],[.72,1.54+.62,.72]),n.box(e.steelDark,[.5,.1,.5],[.72,1.54+1.28,.72]),n.box(e.steelDark,[.04,.22,.16],[.94,1.54+.95,.72]),n.box(e.signal,[.14,.14,.14],[.72,1.54+1.42,.72]),n.box(e.steelDark,[.12,.85,.12],[-2.25,1.54+.42,.82]);const s=1.95;n.box(e.teal,[.62,.72,.5],[s,1.54+.92,.35]),n.box(e.paper,[.54,.44,.46],[s,1.54+1.58,.35]),n.box(e.steelDark,[.44,.22,.04],[s,1.54+1.6,.59]);for(const c of[-.11,.11])n.box(e.signalGreen,[.09,.09,.03],[s+c,1.54+1.61,.62]);n.beam(e.steelDark,[s,1.54+1.8,.35],[s,1.54+2.05,.35],.05),n.put(e.signal,new Un(.07,2),[s,1.54+2.1,.35]);for(const c of[-.17,.17])n.box(e.steelDark,[.16,.56,.22],[s+c,1.54+.28,.35]);n.beam(e.steelDark,[s-.3,1.54+1.15,.4],[s-.62,1.54+1,.66],.13),n.beam(e.steelDark,[s+.34,1.54+1.2,.35],[s+.42,1.54+.7,.42],.13);for(const[c,h,f]of[[1.3,-.6,9],[1.72,-.75,14],[2.15,-.6,6],[1.5,-.95,5]])for(let p=0;p<f;p++)n.cyl(e.gold,.19,.19,.07,[c+Math.sin(p*5)*.02,1.54+.05+p*.085,h],14);const a=new tt;for(let c=0;c<8;c++)a.box(c%2?e.paper:e.rust,[.37,.13,.09],[-.2-c*.36,0,0]);const o=a.build();o.position.set(i+.62,1.54+.98,.98);const l=new tt().cyl(e.gold,.17,.17,.06,[0,0,0],16,[Math.PI/2,0,0]).build();t.add(o,l);const u=c=>Ft.smoothstep(c,0,1);return c=>{const h=(c+2.2)%6,f=Ft.clamp(h/.9,0,1);l.position.set(i+s-.66-f*.36,1.54+1.1+Math.sin(f*Math.PI)*.75-f*.12,.7),l.rotation.y=c*7,l.visible=f<1,o.rotation.z=-1.25*(u((h-.95)/.7)-u((h-4.4)/.9))}}function Pg(n,e,t,i){for(const[s,a,o,l]of[[-1.75,-.35,12,.12],[-.45,.2,17,-.08],[.85,-.3,9,.2],[1.95,.1,5,-.15]]){for(let c=0;c<o;c++){const h=Math.sin(c*7.3+s)*.09,[f,p,g]=[s+h,1.6+c*.13,a-h];n.box(c%5===3?e.yellow:e.paper,[1.02,.11,1.4],[f,p,g],[0,l+h*1.6,0])}const u=1.6+o*.13-.06;for(let c=0;c<5;c++)n.box(e.steelDark,[c%2?.5:.68,.012,.06],[s-(c%2?.09:0),u,a-.42+c*.17],[0,l,0]);n.cyl(s>0?e.rust:e.leaf,.13,.13,.02,[s+.28,u,a+.5],12)}const r=new tt().put(e.rust,new li(.72,.12,8,26),[0,0,0]).cyl(e.gold,.1,.1,.24,[.6,-.6,0],10,[0,0,Math.PI/4]).beam(e.steelDark,[.66,-.66,0],[1.2,-1.2,0],.2).build();return t.add(r),s=>{r.position.set(i+.25+Math.sin(s*.6)*1.15,3.35+Math.sin(s*1.2)*.12,1.05),r.rotation.z=Math.sin(s*.6+.8)*.16}}function Dg(n,e){const t=new Bt,i=new tt,r=(c,h,f=.42)=>{i.cyl(n.steelDark,f,f,.22,[c,f+.32,h],14,[Math.PI/2,0,0]),i.cyl(n.concrete,f*.42,f*.42,.06,[c,f+.32,h+Math.sign(h)*.12],10,[Math.PI/2,0,0])},s=6.4;i.box(n.steelDark,[5.2,.4,2.3],[s,1.15,0]),i.box(n.rust,[3,1.5,1.7],[s+.9,2.1,0]),i.box(n.cream,[3.02,.2,1.73],[s+.9,2.1,0]),i.box(n.rust,[1.8,2.5,2.2],[s-1.5,2.6,0]),i.box(n.cream,[1.82,.2,2.23],[s-1.5,2.1,0]),i.box(n.steelDark,[2.1,.22,2.5],[s-1.5,3.95,0]),i.box(n.lamp,[1.2,.8,2.26],[s-1.5,3.1,0]),i.box(n.lamp,[.1,.8,1.5],[s-.56,3.15,0]),i.box(n.yellow,[.14,.5,1.74],[s+2.42,1.75,0]),i.box(n.lamp,[.2,.36,.36],[s+2.44,2.5,0]),i.cyl(n.steelDark,.2,.26,.8,[s+1.6,3.2,0],10);for(let c=0;c<5;c++)i.box(n.steelDark,[.08,.6,.04],[s+.2+c*.24,2.5,.87]);for(const c of[-1.05,1.05]){i.beam(n.yellow,[s-.4,2.35,c],[s+2.4,2.35,c],.06);for(const h of[.3,1.35,2.4])i.beam(n.yellow,[s+h,1.35,c],[s+h,2.35,c],.06)}for(const c of[-.6,.6])i.cyl(n.steelDark,.2,.14,.4,[s+2.75,1.2,c],10,[0,0,Math.PI/2]);for(const c of[-1.8,-.6,.7,1.9])for(const h of[-.95,.95])r(s+c,h,.48);const a=[[n.steelDark,n.rust],[n.steel,n.yellow],[n.rust,n.cream],[n.teal,n.yellow],[n.steel,n.rust],[n.rust,n.yellow]];vn.forEach((c,h)=>{const[f,p]=a[h];i.box(f,[5.1,.45,2.5],[c,1.2,0]),i.box(p,[5.14,.12,2.54],[c,1.48,0]),i.box(n.steelDark,[1,.2,.3],[c+3,1.05,0]),i.box(n.steelDark,[3.2,.34,1.5],[c,.86,0]);for(let g=0;g<7;g++)i.box(p,[.1,.3,.05],[c-2.2+g*.733,1.2,1.26]);for(const g of[-1.8,-.9,.9,1.8])for(const x of[-.95,.95])r(c+g,x)});const l=[wg,Ag,Rg,Cg,Pg].map((c,h)=>(i.place(vn[h],0,0),c(i,n,t,vn[h])));i.place(0,0,0),t.add(i.build());const u=new Bt;for(const c of e)u.add(c.clone());return u.scale.setScalar(.08),u.position.set(vn[5]+.48,1.55,0),t.add(u),t.position.set(0,0,Ut),{group:t,animate:c=>l.forEach(h=>h(c))}}function Lg(n){const e=new Bt,t=new tt;for(const d of xi.x)t.cyl(n.steelDark,.07,.11,4.6,[d,2.3,xi.z],6),t.beam(n.steelDark,[d,4.55,xi.z],[d,4.75,xi.z-.8],.09),t.box(n.lamp,[.34,.14,.6],[d,4.7,xi.z-.9]);const{from:i,to:r,near:s,far:a}=Sg;for(const d of[s,a])t.box(n.yellow,[r-i,.02,.13],[(i+r)/2,.085,d]);for(let d=i+1;d<r;d+=1.8)t.box(n.paper,[.5,.02,.1],[d,.085,(s+a)/2]);for(const[d,m,v]of[[32.3,.85,5.8],[34.1,.85,5.8],[35.9,.85,5.8],[33.2,2.35,5.8],[35,2.35,5.8]])t.put(n.concrete,new li(.58,.28,8,18),[d,m,v-.35]),t.put(n.concrete,new li(.58,.28,8,18),[d,m,v+.1]);for(let d=0;d<5;d++)t.box(d<3?n.molten:n.rustDark,[.55,.4,1.7],d<3?[-8.3+d*.95,.3,4.2]:[-7.83+(d-3)*.95,.7,4.2]);for(const[d,m,v]of[[-36,5.6,0],[-35.2,5.9,1],[-35.7,6.4,0],[-34.8,5.3,2],[-34.9,6.7,1]])t.cyl([n.teal,n.yellow,n.rust][v],.36,.36,1,[d,.55,m],12),t.cyl(n.steelDark,.38,.38,.06,[d,.75,m],12);for(const[d,m,v]of[[-27.5,7,3],[-29.6,7.3,2],[20.5,6.8,3]])for(let y=0;y<v;y++){t.box(n.wood,[1.6,.14,1.4],[d,.16+y*.95,m]);for(const M of[-.4,.4])t.box(y%2?n.cream:n.steel,[.72,.74,1.2],[d+M,.6+y*.95,m])}[[-1.7,.1,7.1,.6],[2.9,.1,6.8,-1.3],[-25.6,.1,5.6,.3],[-24.5,.1,6,-.4],[16.8,.1,5.2,.2],[24.9,.1,5,.9],[23.3,.1,19.6,-.3]].forEach(([d,m,v,y],M)=>tc(t,n,M%3===2?n.teal:n.hivis,[d,m,v],y)),tc(t,n,n.hivis,[12.4,11.45,2.1]);const l=(d,m,v,y)=>{for(const M of[-.22,.22])t.beam(n.steelDark,[d+M,v,m],[d+M,y,m],.06);for(let M=v+.3;M<y;M+=.42)t.beam(n.steelDark,[d-.22,M,m],[d+.22,M,m],.05)};l(8.9,2.2,.3,11.4),l(-3.1,6.2,.1,rt[3]);const u=27;t.box(n.asphalt,[5,.1,90],[u,.04,59.6]),t.box(n.asphalt,[5,.1,17],[u,.06,2]),t.box(n.asphalt,[5,.36,4.6],[u,.2,Ut]);for(let d=16.5;d<60;d+=2.6)t.box(n.paper,[.16,.02,1.4],[u,.1,d]);for(const[d,m]of[[-3,Ut+3.1],[3,Ut-3.1]]){t.cyl(n.paper,.09,.11,3.2,[u+d,1.6,m],8);for(const v of[.6,-.6])t.box(n.rust,[1.3,.2,.06],[u+d,2.95,m+.12],[0,0,v]);t.box(n.steelDark,[.9,.42,.12],[u+d,2.25,m+.08]);for(const v of[-.22,.22])t.cyl(n.signal,.13,.13,.06,[u+d+v,2.25,m+.17],12,[Math.PI/2,0,0])}const[c,h]=[u+1.2,1];t.box(n.teal,[2,1.9,1.7],[c,1.6,h-2.6]),t.box(n.lamp,[1.7,.7,.06],[c,2,h-3.47]),t.box(n.lamp,[2.04,.6,.8],[c,2,h-2.8]),t.box(n.cream,[2.2,2.5,4.6],[c,2.05,h+.7]),t.box(n.rust,[2.24,.3,4.64],[c,1.6,h+.7]);for(const d of[-.95,.95])for(const m of[-2.5,.9,2])t.cyl(n.asphalt,.48,.48,.34,[c+d,.5,h+m],14,[0,0,Math.PI/2]);e.add(t.build());const f=au(29),p=(d,m,v,y)=>{const M=new Zs(d,m,v),A=new nt;for(let S=0;S<v;){const _=(f()-.5)*88,b=15+f()**1.3*17;if(Math.abs(_-u)<3.4)continue;const R=y*(.6+f()*.8);M.setMatrixAt(S++,A.makeRotationY(f()*6).scale(new B(R,R,R)).setPosition(_,0,b))}e.add(M)},g=new tt;for(const[d,m,v]of[[0,0,0],[.12,.04,-.3],[-.11,.05,.3]])g.put(n.leaf,new Ht(.07,.55,3),[d,.26,m],[0,0,v]);p(g.build().children[0].geometry,n.leaf,480,1);const x=()=>new Un(.12,1).translate(0,.42,0);return p(x(),n.yellow,110,1),p(x(),n.paper,85,.9),p(x(),n.blossom,65,.9),e}function Ig(n,e){const t=new Bt,i=new tt,r=(x,d,m,v)=>{m.wrapS=m.wrapT=1e3,m.repeat.set(x[0]/v,x[1]/v),m.anisotropy=8;const y=new wt(new Nn(...x).rotateX(-Math.PI/2),new _l({map:m,color:"#d3d6c4"}));y.position.set(...d),y.receiveShadow=!0,t.add(y)},s=Lt.right-Lt.left;r([400,400],[0,0,60],e.grass,18),r([s,10.4-Lt.back],[0,.07,(10.4+Lt.back)/2],e.yard,18);const a=vi.right-vi.left;for(let x=Lt.left+1;x<Lt.right;x+=2.4)Math.abs(x-27)>3&&i.box(n.wood,[.14,.8,.14],[x,.4,Lt.front-.25]);i.box(n.wood,[61,.1,.07],[-7,.62,Lt.front-.25]),i.box(n.wood,[7,.1,.07],[34,.62,Lt.front-.25]);for(const[x,d]of[[-8.6,5.4],[-9.3,5.4]])i.pipe(x===-8.6?n.yellow:n.concrete,[[-19.5,d,x],[0,d,x],[19.5,d,x]],.3,24,10);for(const x of[-18.5,-4.5,6,19])i.beam(n.steel,[x,0,-8.95],[x,5,-8.95],.28),i.box(n.steel,[.3,.24,1.8],[x,5,-8.95]);i.put(n.coal,new Ht(2.7,2.2,9),[.5,1.1,-10.4]),i.box(n.gravel,[a,.24,4.2],[0,.06,Ut]);for(const x of[-.95,.95])i.box(n.steelDark,[a,.16,.16],[0,.32,Ut+x]);for(let x=vi.left+.6;x<vi.right;x+=1.35)i.box(n.wood,[.42,.12,3],[x,.22,Ut]);i.cyl(n.steel,5.4,5.4,7.6,[-12.5,3.8,-14],30),i.lathe(n.steelDark,[[5.5,7.6],[5,8.6],[3,9.6],[0,10]],[-12.5,0,-14],30);for(let x=0;x<15;x++){const d=x/15*Math.PI*2;i.beam(n.steelDark,[-12.5+Math.cos(d)*5.5,0,-14+Math.sin(d)*5.5],[-12.5+Math.cos(d)*5.5,8,-14+Math.sin(d)*5.5],.28)}for(let x=0;x<9;x++){const d=.35+x/9*2.5;i.box(n.lamp,[.8,1.7,.2],[-12.5+Math.cos(d)*5.45,2.2,-14+Math.sin(d)*5.45],[0,Math.PI/2-d,0])}const o=(x,d,m)=>{i.box(n.brick,[m*4.2,4.6,9],[x,2.3,d]);for(let v=0;v<m;v++){const y=x-m*4.2/2+v*4.2+2.1;i.beam(n.roof,[y-2.1,4.6,d],[y-2.1,7,d],.2),i.box(n.roof,[4.9,.25,9.3],[y,5.75,d],[0,0,-.52]),i.box(n.lamp,[.14,1.9,8.4],[y-2,5.65,d]);for(const M of[-.9,.9])i.box(n.lamp,[1,2,.12],[y+M,2.4,d+4.54])}};o(28.5,-14.5,4),o(-28.5,-14.5,4);for(const[x,d,m]of[[3,-16,27],[10,-16.5,31],[17.4,-16,26],[-4,-17,24]])i.cyl(n.brick,.85,1.5,m,[x,m/2,d],14),i.cyl(n.paper,.95,1,1.4,[x,m-3,d],14);t.add(i.build());const l=au(11),u=new _l({map:e.trees,color:"#b4c49c",alphaTest:.5,side:2}),c=[[],[],[],[]],h=[[-19.4,-19.4],[-7.6,-19.6],[-1,-19.8],[6.6,-19.6],[13.6,-19.7],[19.2,-19.4]];for(const x of[Lt.left+2.6,Lt.right-2.6])for(const d of[-8.4,-5.6,8.8])h.push([x,d]);h.push([Lt.left+3.6,15.8],[Lt.left+4,18.6]),h.push([Lt.right-1.8,3],[Lt.right-2.6,0],[Lt.right-1.6,-2.8]);for(let x=0;x<30;x++){const[d,m]=[(x%2?1:-1)*(40.5+l()*6),-17+x*1.55+l()*2];Math.abs(m-Ut)>2.6&&h.push([d,m])}h.forEach(([x,d],m)=>c[m%4].push([x+(l()-.5),d,6+l()*3.4]));const f=new Bt;t.add(f);const p=[...c,...[0,1,2,3].map(x=>Array.from({length:7},(d,m)=>[-46+(m*4+x)*3.4+l()*2,34+l()*7,7+l()*4]))].map((x,d)=>{const m=d%4,v=new Nn(1,1).translate(0,.485,0),y=v.attributes.uv;for(let S=0;S<4;S++)y.setX(S,(y.getX(S)+m)/4),v.attributes.normal.setXYZ(S,-.2,.75,.6);const M=new Zs(v,u,x.length),A=new nt;return x.forEach(([S,_,b],R)=>M.setMatrixAt(R,A.makeScale(b,b,b).setPosition(S,0,_))),M.castShadow=d<4,M.frustumCulled=!1,(d<4?t:f).add(M),v.attributes.position});return{group:t,front:f,faceCamera:x=>{for(const d of p){for(let m=0;m<4;m++){const v=m%2?.5:-.5;d.setX(m,v*Math.cos(x)),d.setZ(m,-v*Math.sin(x))}d.needsUpdate=!0}}}}const Ng={0:[[-3.95,-3.2,5,5.7],[2.65,3.4,4.95,5.7]],1:[[-3.15,-1.35,2.4,3.3],[-3.95,-3.35,5.05,5.7],[3.2,3.95,5.05,5.7]],2:[[-3.95,-1.7,4.75,5.75],[1.75,2.35,5.05,5.7]],3:[[-3.85,-2.95,4.95,5.7]]},Ls=5,[nc,ic]=[512,288];function rc(n,e){const t=document.createElement("canvas");t.width=n*Ls,t.height=e;const i=t.getContext("2d");return cu(t,()=>{const s=(u,c,h,f,p,g="left")=>{i.font=`800 ${f}px Archivo, "Segoe UI", Arial, sans-serif`,i.fillStyle=p,i.textAlign=g,i.fillText(u,c,h)},a=(u,c,h)=>{i.setTransform(1,0,0,1,u*n,0);const f=i.createLinearGradient(0,0,n,e);f.addColorStop(0,c),f.addColorStop(1,h),i.fillStyle=f,i.fillRect(0,0,n,e)};i.textBaseline="middle";const[o,l]=[n/2,e>n];a(0,"#0c2f3a","#17606c"),s("SCREENTIX",o,e*.4,42,"#ffffff","center"),i.fillStyle="#f0e500",i.fillRect(o-62,e*.4+34,124,8),s("● LIVE",o,e*.4+78,28,"#4fe3a1","center"),a(1,"#fff6df","#f6dfab"),s("MENU",26,48,50,"#7a2c1a"),[["Espresso","55"],["Latte","79"],["Svíčková","199"],["Kofola","45"]].forEach(([u,c],h)=>{const f=112+h*(l?72:44);s(u,26,f,30,"#2b2320"),s(c,n-26,f,30,"#c2412a","right")}),a(2,"#e5007e","#ff8a3c"),s("−30 %",o,e*.43,l?88:116,"#ffffff","center"),s("NEW 2026",o,e*.43+82,34,"#ffffff","center"),a(3,"#101a4a","#2b3fae"),s("HALL A",26,46,44,"#f0e500"),[["17:00","Keynote"],["18:30","Real-time UI"],["20:00","Cloud"],["21:00","Party"]].forEach(([u,c],h)=>{const f=110+h*(l?78:46);s(u,26,f,26,"#9db2ff"),s(c,108,f,26,"#ffffff")}),a(4,"#f0e500","#ffd000"),s("AHOJ!",o,e*.4,l?82:100,"#0c2f3a","center"),s("WELCOME",o,e*.4+76,36,"#0c2f3a","center"),i.setTransform(1,0,0,1,0,0)},"Š")}function Fg(){const n=document.createElement("canvas");n.width=1024,n.height=600;const e=n.getContext("2d");return cu(n,()=>{e.fillStyle="#1d3a34",e.fillRect(0,0,1024,600),e.lineCap=e.lineJoin="round";const i=(c,h,f,p,g="#f2efe2")=>{e.font=`700 ${p}px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive`,e.fillStyle=g,e.fillText(c,h,f)},r=(c,...h)=>{e.strokeStyle=c,e.lineWidth=6,e.beginPath(),h.forEach(([f,p],g)=>g?e.lineTo(f,p):e.moveTo(f,p)),e.stroke()},s=(c,h,f,p,g)=>r(c,[h,f],[h+p,f+3],[h+p-2,f+g],[h+2,f+g-2],[h,f]),[a,o,l,u]=["#f2efe2","#7fc4ff","#ffe07a","#ff9fb4"];s(a,50,50,400,480),r(a,[50,120],[450,122]),i("logo",72,100,34,l);for(const c of[78,90,102])r(a,[395,c],[428,c]);s(o,80,150,340,170),r(o,[80,320],[190,215],[260,285],[320,240],[420,318]);for(const c of[80,200,320])s(u,c,355,100,90);for(const c of[475,500])r(a,[80,c],[c===475?400:310,c]);i("<template>",520,105,46,o),i('v-for="web"',560,170,40,l),i("</template>",520,232,46,o),["design","code","deploy"].forEach((c,h)=>{const f=330+h*86;s(a,530,f-42,200,60),i(c,556,f,36,h===2?u:a),h<2&&r(l,[630,f+22],[630,f+40],[618,f+30],[630,f+40],[642,f+30])}),r(a,[820,520],[815,430],[838,395],[856,425],[890,425],[908,395],[930,430],[925,520],[820,520]);for(const c of[852,892])r(a,[c,458],[c,464]);r(a,[925,510],[975,490],[965,440])})}function cu(n,e,t){var r;e();const i=new Js(n);return i.colorSpace=Yt,i.anisotropy=8,i.wrapS=1e3,t&&((r=document.fonts)==null||r.load("800 40px Archivo",t).then(()=>{e(),i.needsUpdate=!0}).catch(()=>{})),i}function Ug(n){const e=new tt().cyl(n.steelDark,.04,.05,.3,[0,.27,0],12).box(n.coal,[.54,.1,.52],[0,.45,.04]).box(n.coal,[.5,.56,.09],[0,.88,-.29],[-.08,0,0]).beam(n.steelDark,[0,.42,-.2],[0,.72,-.31],.07).build(),t=new tt;for(let r=0;r<5;r++){const[s,a]=[Math.sin(r*1.2566)*.32,Math.cos(r*1.2566)*.32];t.beam(n.steelDark,[0,.13,0],[s,.09,a],.06).put(n.coal,new bt(.05,10,8),[s,.05,a])}e.add(t.build());const i=new tt().box(n.rust,[.4,.5,.2],[0,.84,-.47]).box(n.yellow,[.25,.17,.06],[0,.76,-.59]).build();return e.add(i),{group:e,pack:i}}function Og(n){const e=new Bt,t=new tt,i=(E,C,I,D=0)=>{const O=rt[E]+.13;return t.place(C,O,I,D),new nt().makeRotationY(D).setPosition(C,O,I)},r={map:rc(ic,nc),faces:[]},s={map:rc(nc,ic),faces:[]},a=(E,C,I,D,O,H=0,L=0,F=0)=>{const q=new Nn(I,D),W=q.attributes.uv;for(let j=0;j<W.count;j++)W.setX(j,(W.getX(j)*.998+.001+F)/Ls);const z=new nt().makeRotationFromEuler(new fn(H,L,0,"YXZ")).setPosition(...O);E.faces.push(q.applyMatrix4(C.clone().multiply(z)))},o=(E,C,I,D)=>{const O=i(0,E,C,I);t.box(n.steelDark,[.82,.07,.5],[0,.035,0]),t.box(n.coal,[.74,1.95,.14],[0,1.04,0]);for(const H of[1,-1])t.box(n.pink,[.62,.06,.02],[0,.5,H*.071]),a(r,O,.63,1.12,[0,1.3,H*.074],0,H>0?0:Math.PI,D)};o(-3.58,5.35,.45,0),o(-2.3,2.3,.12,2);let l=i(0,1.95,2.25,-.08);t.box(n.coal,[2.02,1.18,.12],[0,1.78,0]);for(const E of[-.75,.75])t.beam(n.steelDark,[E,0,-.02],[E,1.3,-.02],.09),t.box(n.steelDark,[.12,.06,.7],[E,.03,0]);a(s,l,1.92,1.08,[0,1.78,.066],0,0,3),l=i(0,3.02,5.32,-.4);for(const E of[1,-1]){const C=-.17*E;t.box(n.paper,[.68,1.24,.06],[0,.64,E*.14],[C,0,0]),a(r,l,.56,.995,[0,.67,E*.172],-.17,E>0?0:Math.PI,4)}l=i(0,-3.45,-1.3,.25),t.cyl(n.steelDark,.05,.05,2.1,[0,1.05,-.06],12),t.cyl(n.steelDark,.3,.34,.07,[0,.035,-.06],20),t.box(n.coal,[1.26,.74,.08],[0,2.2,0]),a(s,l,1.18,.664,[0,2.2,.046],0,0,1);const u=(E,C,I,D,O,H,L=0,F=0)=>{const q=new bt(.5,10,8).scale(C,E,.03).translate(0,E/2,0),W=new nt().makeRotationY(I).multiply(new nt().makeRotationX(D)).setPosition(L,O,F);t.add(H,q,W)},c=(E,C,I)=>{t.cyl(I,E,E*.72,C,[0,C/2,0],20),t.cyl(n.coal,E*.88,E*.88,.02,[0,C,0],20)},h=(E,C,I,D)=>{i(1,E,C,E*3),c(.24*I,.38*I,D);for(let O=0;O<14;O++)u((.75+O%4*.13)*I,.17*I,O*2.4,.18+O/14*.85,.36*I,O%3?n.leaf:n.leafDark)},f=(E,C,I,D)=>{i(1,E,C,C),c(.27,.42,D),t.beam(n.wood,[0,.4,0],[.05,I,.02],.055);for(let O=0;O<16;O++)u(.42,.27,O*2.4,.55+O%3*.32,.75+O/16*(I-.7),O%4?n.leafDark:n.leaf,.04,.01)};f(-3.62,5.38,2.05,n.paper),h(3.58,5.38,1.05,n.teal),f(2.95,2.25,1.75,n.brick),h(-1.05,2.45,.8,n.paper),h(-3.55,1.8,1.15,n.brick),i(1,.45,4.05),t.cyl(n.rust,1.45,1.45,.02,[0,.01,0],40),t.cyl(n.cream,1.25,1.25,.024,[0,.014,0],40),t.cyl(n.teal,.85,.85,.028,[0,.018,0],40),i(1,-2.25,2.8,.06),t.box(n.teal,[1.75,.3,.8],[0,.3,0]),t.box(n.teal,[1.75,.62,.22],[0,.62,-.33],[-.12,0,0]);for(const E of[-.8,.8])t.box(n.teal,[.2,.36,.8],[E,.52,0]);for(const E of[-.34,.34])t.box(n.cream,[.64,.12,.6],[E,.5,.07]);t.box(n.yellow,[.38,.38,.13],[-.48,.74,-.08],[-.25,.2,.15]),t.box(n.rust,[.36,.36,.13],[.5,.73,-.08],[-.25,-.2,-.1]),i(1,-3.42,2.75),t.cyl(n.steelDark,.2,.22,.05,[0,.025,0],20),t.cyl(n.steelDark,.025,.025,1.6,[0,.82,0],8),t.cyl(n.lamp,.17,.29,.34,[0,1.72,0],24),i(1,1.75,2.3,-.05);for(const E of[-.72,.72])t.box(n.wood,[.06,1.9,.34],[E,.95,0]);[.1,.68,1.26,1.87].forEach((E,C)=>{if(t.box(n.wood,[1.5,.05,.34],[0,E,0]),C!==3)for(let I=0;I<11-C*2;I++){const D=.28+(I*7+C*5)%5*.035;t.box([n.rust,n.jacket,n.cream,n.teal,n.yellow,n.brick][(I*5+C)%6],[.075,D,.24],[-.62+I*.086,E+.03+D/2,0])}});for(const[E,C,I]of[[.48,.71,.5],[.36,1.29,.55],[-.35,1.9,.75],[.4,1.9,.55]]){t.cyl(n.paper,.13*I,.1*I,.2*I,[E,C+.1*I,0],14);for(let D=0;D<9;D++)u(.42*I,.13*I,D*2.4,.3+D/9*1.1,C+.18*I,D%2?n.leaf:n.leafDark,E,0)}for(const E of[-2.4,-.4,1.6]){i(1,E,6.03),t.box(n.wood,[1.25,.24,.26],[0,.72,0]);for(let C=0;C<9;C++){const I=-.52+C*.13;u(.34,.11,C*1.9,.35,.8,C%2?n.leaf:n.leafDark,I,0),t.put([n.blossom,n.signalRed,n.yellow][(C+Math.round(E))%3<0?0:(C+Math.round(E+3))%3],new bt(.065,10,8),[I+.03,1.06+C%3*.05,.03*(C%3-1)])}}i(2,-2.82,5.25),t.box(n.gravel,[2.2,.06,.95],[0,.03,0]),t.put(n.gravel,new Ht(.36,.34,18),[.78,.2,.05]),t.put(n.gravel,new Ht(.24,.22,18),[.92,.15,-.22]);for(const E of[.08,.46,.84])t.box(n.concrete,[.62,.05,.56],[-.75,E,-.05]);for(const E of[-1.02,-.48])for(const C of[-.29,.19])t.box(n.concrete,[.06,sc(E,C),.06],[E,sc(E,C)/2+.08,C]);t.box(n.brick,[.5,.33,.05],[-.75,.27,-.29]),t.box(n.brick,[.05,.33,.42],[-1.02,.27,-.05]),t.box(n.brick,[.3,.2,.05],[-.86,.58,-.29]);const p=(E,C)=>{t.box(n.hivis,[.14,.02,.14],[E,.07,C]),t.put(n.hivis,new Ht(.05,.17,14),[E,.16,C]),t.cyl(n.paper,.026,.034,.035,[E,.16,C],14)};for(const[E,C]of[[-.35,.36],[.1,.38],[.55,.36]])p(E,C);const g=E=>{for(const C of[-.14,.14]){E.box(n.coal,[.46,.13,.09],[0,.07,C]);for(const I of[-.23,.23])E.cyl(n.coal,.065,.065,.09,[I,.07,C],14,[Math.PI/2,0,0])}},x=new tt().box(n.yellow,[.42,.15,.2],[.03,.2,0]).box(n.yellow,[.18,.18,.2],[-.12,.34,0]).box(n.screen,[.13,.11,.21],[-.11,.36,0]).cyl(n.steelDark,.014,.014,.13,[.14,.33,.05],8).box(n.steelDark,[.05,.2,.42],[.36,.13,0],[0,0,.15]);for(const E of[-.17,.17])x.beam(n.steelDark,[0,.12,E],[.34,.1,E],.03);g(x);const d=x.build();e.add(d);const m=(E,C,I,D)=>{const O=new tt;g(O);const H=O.build(),L=new tt().box(n.yellow,[.36,.15,.28],[-.06,.24,0]).box(n.yellow,[.16,.2,.13],[.06,.38,.07]).box(n.screen,[.12,.13,.135],[.085,.4,.07]).beam(n.yellow,[.08,.27,-.06],[.42,.62,-.06],.06).beam(n.yellow,[.42,.62,-.06],[.62,.3,-.06],.05).beam(n.steelDark,[.2,.27,-.06],[.33,.5,-.06],.03).box(n.steelDark,[.13,.13,.16],[.59,.24,-.06],[0,0,.5]).build();return H.add(L),H.position.set(E,rt[2]+.13,C),H.rotation.y=I,H.scale.setScalar(D),e.add(H),L},v=[m(2.05,5.38,2.5,1.1),m(-1.35,2.75,-.6,1)],y=(E,C,I,D)=>{i(2,E,C),t.box(n.concrete,[.55,.12,.55],[0,.06,0]);const O=.09;for(const[q,W]of[[-O,-O],[O,-O],[O,O],[-O,O]])t.beam(n.yellow,[q,.1,W],[q,I,W],.03);const H=Math.round(I/.26);for(let q=0;q<H;q++){const[W,z]=[.12+q/H*(I-.12),.12+(q+1)/H*(I-.12)],j=q%2?O:-O;for(const X of[-O,O])t.beam(n.yellow,[j,W,X],[-j,z,X],.018).beam(n.yellow,[X,W,j],[X,z,-j],.018)}const L=new tt().box(n.steelDark,[.24,.08,.24],[0,.04,0]).box(n.paper,[.16,.2,.16],[.04,-.1,.17]).beam(n.yellow,[0,.05,0],[0,.45,0],.05);for(const q of[-.06,.06])L.beam(n.yellow,[-D*.38,.09,q],[D,.09,q],.025);L.beam(n.yellow,[-.05,.2,0],[D,.2,0],.025);for(let q=0;q<12;q++)L.beam(n.yellow,[q/12*D,q%2?.2:.09,0],[(q+1)/12*D,q%2?.09:.2,0],.016);L.beam(n.steelDark,[0,.45,0],[D*.75,.2,0],.012).beam(n.steelDark,[0,.45,0],[-D*.36,.1,0],.012),L.box(n.concrete,[.2,.26,.18],[-D*.34,-.03,0]),L.beam(n.steelDark,[D*.72,.08,0],[D*.72,-.62,0],.014).box(n.brick,[.24,.13,.16],[D*.72,-.68,0]);const F=L.build();return F.position.set(E,rt[2]+.13+I,C),e.add(F),F},M=[y(2.35,2.35,2.35,1.25),y(-3.72,5.5,1.75,.95)],A=[],S=(E,C,I,D,O,H)=>{const L=D*.586,F=i(3,E,C,I);t.box(n.wood,[D+.12,L+.12,.06],[0,O,0]),t.box(n.wood,[D*.8,.04,.12],[0,O-L/2-.05,.07]);for(const[q,W]of[n.paper,n.codeA,n.yellow,n.blossom].entries())t.box(W,[.09,.025,.025],[-D*.25+q*.14,O-L/2-.02,.09]);if(H)for(const q of[-1,1]){t.beam(n.wood,[q*(D/2+.08),.08,0],[q*(D/2+.08),O+L/2+.05,0],.07),t.box(n.wood,[.08,.06,.62],[q*(D/2+.08),.09,0]);for(const W of[-.26,.26])t.put(n.coal,new bt(.045,10,8),[q*(D/2+.08),.045,W])}A.push(new Nn(D,L).applyMatrix4(F.multiply(new nt().makeTranslation(0,O,.034))))};S(-2.35,2.62,.16,1.85,1.5,!0),S(2.2,2.45,-.12,1.3,1.45,!0);for(const E of[0,Math.PI])S(-3.4+Math.sin(.5+E)*.05,5.32+Math.cos(.5+E)*.05,.5+E,.82,.86,!1);i(3,-3.4,5.32,.5);for(const E of[-.36,.36])for(const C of[-.2,.2])t.beam(n.wood,[E,0,C],[E,.65,0],.05);e.add(t.build());const _=[],b=(E,C)=>{const I=new Mn({map:C});return _.push(I),e.add(new wt(su(E),I)),E.forEach(D=>D.dispose()),I};b(r.faces,r.map),b(s.faces,s.map);const R=b(A,Fg());return{group:e,update(E,C){const[I,D]=[Math.floor(E/4),E/4%1],O=Math.min(1,D/.13),H=(I+O*O*(3-2*O))%Ls;r.map.offset.x=s.map.offset.x=H/Ls;for(const F of _)F.color.setScalar(.94);R.color.setScalar(.86-C*.42);const L=Math.sin(E*.55);d.position.set(-2.75+L*.28,rt[2]+.19,5.27+Math.sin(E*9)*.002),v.forEach((F,q)=>F.rotation.y=Math.sin(E*.4+q*2)*.8),M.forEach((F,q)=>F.rotation.y=q?-.3+Math.sin(E*.23)*.55:3.6+Math.sin(E*.19+1)*.6)}}}const sc=(n,e)=>n>-.6&&e<0?.95:.76,Bg={experience:[5.45,7],projects:[2,15.5],skills:[15.8,7],contact:[-18.4,6.5]},ac=[27,11],Ts=[-24.5,12.5],uu=[{at:[19.7,14.9],via:{experience:ac,skills:ac,contact:Ts}},{at:[8.9,10.2],via:{projects:[-1,11.5],contact:[-1,9]}},{at:[-12.2,10.2],via:{projects:[-6,11.5]}},{at:[-22.3,16],via:{experience:Ts,contact:Ts,skills:Ts}},{at:[6.6,-7.4],via:{experience:[8,-3],projects:[26,-4],skills:[26,-6],contact:[-6,-10]}}],Vs=["experience","projects","skills","contact"],yr=1.9,br=.4,oc=.28,lc=128;function zg(n){var s;const e=document.createElement("canvas");e.width=1024,e.height=lc*Vs.length;const t=e.getContext("2d"),i=()=>{t.fillStyle="#fbf5e2",t.fillRect(0,0,e.width,e.height),t.fillStyle="#10222b",t.textAlign="center",t.textBaseline="middle",t.font='800 66px Archivo, "Segoe UI", Arial, sans-serif',["en","cs"].forEach((a,o)=>Vs.forEach((l,u)=>t.fillText(n[a][l],o*512+256,(u+.53)*lc,370)))};i();const r=new Js(e);return r.colorSpace=Yt,r.anisotropy=8,(s=document.fonts)==null||s.load("800 66px Archivo","Žk").then(()=>{i(),r.needsUpdate=!0}).catch(()=>{}),r}function Gg(n,e){const t=new tt,i=zg(e),r=new Mn({map:i}),[s,a]=[new Xe("#f4ecd8"),new Xe("#a89a7c")],o=[],l=[],u=[],c=[[0,-br/2],[yr-oc,-br/2],[yr,0],[yr-oc,br/2],[0,br/2]],h=new mo(c.map(([g,x])=>new ce(g,x)));for(const{at:[g,x],via:d}of uu)t.place(g,0,x),t.cyl(n.concrete,.24,.3,.24,[0,.12,0],8),t.cyl(n.steelDark,.075,.09,3.4,[0,1.7,0],8),t.put(n.signalRed,new bt(.13,8,6),[0,3.45,0]),Vs.forEach((m,v)=>{const y=(d==null?void 0:d[m])??Bg[m],M=Math.atan2(-(y[1]-x),y[0]-g),A=3.12-v*.45;t.place(g,A,x,M),t.put(n.steelDark,new Ks(h,{depth:.06,bevelEnabled:!1}),[0,0,-.03]);const S=new nt().makeRotationY(M).setPosition(g,A,x);for(const _ of[1,-1]){const b=new B(0,0,_).transformDirection(S);for(let R=1;R<c.length-1;R++)for(const E of _>0?[0,R,R+1]:[0,R+1,R]){const[C,I]=c[E];o.push(...new B(C,I*.88,_*.034).applyMatrix4(S).toArray()),l.push(...b.toArray());const D=_>0?C/yr:1-C/yr;u.push(D/2,1-(v+.5-I/br*.96)/Vs.length)}}});const f=t.build(),p=new Pt;return p.setAttribute("position",new ft(o,3)),p.setAttribute("normal",new ft(l,3)),p.setAttribute("uv",new ft(u,2)),f.add(new wt(p,r)),{group:f,setLanguage(g){i.offset.x=g==="cs"?.5:0},setNight(g){r.color.copy(s).lerp(a,g)}}}const kg=uu.map(({at:[n,e]})=>[n,e,.2]),An=4,Ha=n=>n===An?.72:rt[n],cn=.36,Va=1.78,cc={x:21.8,z:17.4},Ws={x:19.4,z:16.4},Yi={x:5.3,z:2.6},ws=[4.62,5.98,2.12,3.18],uc=2.85,Mi=[32.6,17.6],xn=[-18.4,5.5],oi=[2.9,5.25],hu=[[23.3,19.6,-.3],[-1.7,7.1,.6],[16.8,5.2,.2],[-25.6,5.6,.3]],hc=[Dn+vn[vn.length-1]-2.7,Dn+9.3],fc=yt.front+yt.tread*yt.steps,Wa=[[.15,1.85,2.2,5.2],[-8.6,-6.1,3.3,5.1],[31.4,36.8,5,6.4],[-15.4,-12.7,.9,3.1],[7.6,24,-1.9,2.5],[-36.2,-29.8,-3.2,3.2],[-21.2,-18.8,-1.2,1.2],[-29.3,-27.4,-2.9,-2.1],[-29.3,-27.4,2.1,2.9],[20.1,36.9,-19,-10],[-36.9,-20.1,-19,-10],[-30.4,-26.7,6.3,8.1],[19.7,21.3,6.1,7.5],[27.1,29.3,-2.6,4.1],[-36.4,-34.4,5,7.1],[hc[0],hc[1],11.2,13.8],[Mi[0]-1.6,Mi[0]+1.6,Mi[1]-1.3,Mi[1]+1.1],[xn[0]-.6,xn[0]+.6,xn[1]-.6,xn[1]+.6],[yt.right-.1,yt.right,yt.edge,fc],[yt.left,yt.left+.1,yt.front,fc],[-9.1,-6.9,19.5,20.3],[4.9,7.1,19.5,20.3]],Xa=[[0,0,3.55],[1,eo,1.35],[-3.5,3.5,.25],[3.5,3.5,.25],[-3.5,-3.5,.25],[3.5,-3.5,.25],[-7.2,-6,2.1],[-9,.4,.25],[-9,2,.25],[15.8,-7,1.7],[-12.5,-14,5.7],[-22.3,2.3,.35],[-17.7,2.3,.35],[-22.3,-2.3,.35],[-17.7,-2.3,.35],[3,-16,1.6],[10,-16.5,1.6],[17.4,-16,1.6],[-4,-17,1.6],[.5,-10.4,2.6],[Sn+.9,3.1,.3],[24,Ut+3.1,.15],[30,Ut-3.1,.15],[Ws.x,Ws.z,.01],...xi.x.map(n=>[n,xi.z,.12]),...hu.map(([n,e])=>[n,e,.32]),...kg,[-24.5,6,.32],[2.9,6.8,.32],[24.9,5,.32]],Hg=[[-5.25,yt.left,-5.25,5.25,.7],[yt.left,5.25,-5.25,yt.back,.7],[yt.left,yt.right,yt.back,yt.front,yt.height],...Array.from({length:yt.steps},(n,e)=>{const t=yt.front+yt.tread*e;return[yt.left,yt.right,t,t+yt.tread,yt.height*(1-(e+1)/(yt.steps+1))]}),[7,24.6,-2.7,2.7,.6],[Sn-3.2,Sn+3.2,-3.2,3.2,.4],[24.5,29.5,10.2,14.8,.38],[Lt.left,Lt.right,10.4,14.6,.18]],Yn=(n,e,[t,i,r,s],a=0)=>n>t-a&&n<i+a&&e>r-a&&e<s+a;function As(n,e,t){for(const[i,r,s,a]of e){if(!Yn(n.x,n.z,[i,r,s,a],cn))continue;const o=[n.x-i+cn,r+cn-n.x,n.z-s+cn,a+cn-n.z],l=o.indexOf(Math.min(...o));l===0?n.x=i-cn:l===1?n.x=r+cn:l===2?n.z=s-cn:n.z=a+cn}for(const[i,r,s]of t){const a=n.x-i,o=n.z-r,l=Math.hypot(a,o);l>=s+cn||l===0||(n.x=i+a/l*(s+cn),n.z=r+o/l*(s+cn))}}function Vg(n,e){const[t,i]=Mi;e.place(t,0,i,-.25),e.box(n.brick,[3,2.6,2.2],[0,1.3,-.1]),e.box(n.steelDark,[1.9,1.05,.1],[0,1.65,1.02]),e.box(n.lamp,[1.7,.9,.06],[0,1.65,1.08]),e.box(n.wood,[2.3,.1,.5],[0,1.05,1.2]);for(let r=0;r<5;r++)e.box(n.paper,[.44,.02,.58],[.55,1.11+r*.024,1.2],[0,r*.09,0]);e.box(n.roof,[3.5,.22,2.9],[0,2.7,.05]),e.box(n.paper,[1.15,1.5,.12],[0,3.6,.2]),e.box(n.teal,[.36,.4,.03],[-.28,3.98,.28]);for(let r=0;r<6;r++)e.box(n.steelDark,[r<2?.42:.85,.055,.03],[r<2?.22:0,4.08-r*.15-(r>1?.08:0),.28]);e.place(xn[0],0,xn[1]),e.box(n.signalRed,[1.15,.24,1.15],[0,.12,0]),e.box(n.signalRed,[1.2,.34,1.2],[0,2.62,0]),e.box(n.signalRed,[.9,.16,.9],[0,2.86,0]);for(const r of[-.5,.5])for(const s of[-.5,.5])e.box(n.signalRed,[.12,2.4,.12],[r,1.3,s]);for(const[r,s,a,o]of[[.9,.04,0,-.5],[.04,.9,-.5,0],[.04,.9,.5,0]])e.box(n.lamp,[r,2,s],[a,1.4,o]);e.box(n.steelDark,[.4,.6,.2],[0,1.45,-.36]),e.beam(n.paper,[-.12,1.3,-.22],[-.12,1.65,-.22],.07),e.place(oi[0],rt[2]+.13,oi[1]),e.cyl(n.teal,.3,.3,.8,[0,.4,0],14),e.cyl(n.steelDark,.32,.32,.05,[0,.55,0],14);for(const r of[-8,6]){e.place(r,0,19.9),e.box(n.wood,[2,.1,.55],[0,.55,0]),e.box(n.wood,[2,.45,.08],[0,.95,.3],[.15,0,0]);for(const s of[-.8,.8])e.box(n.steelDark,[.1,.55,.5],[s,.27,0])}e.place(0,0,0)}function Wg(n,e){const t=new wt(new Ht(.2,.34,4).rotateX(Math.PI),n.markerGlow);t.visible=!1;const i=new tt().box(n.gold,[.13,.13,1.1],[0,0,.58]).box(n.paper,[.135,.135,.05],[0,0,.08]).box(n.skin,[.12,.06,.2],[0,-.01,-.06]).box(n.skin,[.04,.05,.1],[-.075,-.01,-.02],[0,.5,0]).build(!1);i.visible=!1;const r={x:cc.x,z:cc.z};let s="ground",a=.1,o=0,l=!1,u={x:0,z:0};const c={yaw:.95,pitch:0};let h=null,f=0,p=0,g=0,x={x:0,y:0,run:!1,turn:0},d=null,m=0,v=null,y=An,M=null;const A=new Dt(Ha(An),.55);let S=0,_=0,b=null;const R={x:Ws.x,y:.1,z:Ws.z,turn:.2,pace:0,stride:0,reach:0,following:!1},E=X=>{const re=.9*Ft.smoothstep(X,0,1);return[-14.1+10.3*re,1.2+16.7*re,2-1.5*re]},C=X=>y===X&&Math.abs(A.value-Ha(X))<.06,I=(X,re)=>Hg.reduce((U,ee)=>Yn(X,re,ee)?Math.max(U,ee[4]):U,.08),D={0:[[-1.9,3.2,.3]],1:[],2:[[-2.75,3.5,.3],[-1.85,3.7,.3],[oi[0],oi[1],.3]],3:[[-1.2,3.05,.3],[3.3,4.7,.3]]},O=(X,re)=>{b={t:0,from:[r.x,a,r.z],to:X,area:re},u={x:0,z:0}},H=(X,re,U,ee=r,le=a+Va)=>{const[_e,ae]=[X-ee.x,U-ee.z];h={yaw:Math.atan2(-_e,-ae),pitch:Math.atan2(re-le,Math.hypot(_e,ae))}},L=()=>{h={yaw:c.yaw,pitch:0}},F=({section:X,index:re})=>{if(X==="experience")return{area:re,x:1.15,z:5.6,at:[.35,rt[re]+1.5,3.4]};const U=X==="projects"?Dn+vn[re]:X==="skills"?yi[re]:xn[0];return X==="projects"?{area:"ground",x:U,z:s!=="ground"||r.z>Ut?17.6:re===1?10:7.4,at:[U,2.6,Ut]}:X==="skills"?{area:"ground",x:U,z:8.5,at:[U,6.4,0]}:{area:"ground",x:U,z:xn[1]+2.1,at:[U,1.6,xn[1]]}},q=()=>{s="lift",M={to:"buttons",left:.9}},W=(X,re)=>{let U=0,ee=0,le=x.run?8.2:4.7;if(d){const ke=d.x-r.x,se=d.z-r.z,ye=Math.hypot(ke,se);ye>.15&&([U,ee]=[ke/ye,se/ye],le=Math.min(5,ye*5))}else{const ke=Math.max(1,Math.hypot(x.x,x.y)),[se,ye]=[x.x/ke,x.y/ke];U=Math.cos(re)*se-Math.sin(re)*ye,ee=-Math.sin(re)*se-Math.cos(re)*ye}(typeof s=="number"||s==="lift")&&(le=Math.min(le,4));const _e=1-Math.exp(-X*13);u.x+=(U*le-u.x)*_e,u.z+=(ee*le-u.z)*_e;const ae={x:r.x+u.x*X,z:r.z+u.z*X};if(s==="ground"){ae.x=Ft.clamp(ae.x,Lt.left+.8,Lt.right-.8),ae.z=Ft.clamp(ae.z,Lt.back+.8,Lt.front-.8);const ke=C(An)?[]:[[4.6,6,2,3.2]];for(let se=0;se<2;se++)As(ae,[...Wa,...ke],Xa);Object.assign(r,ae),C(An)&&Yn(r.x,r.z,ws)&&q()}else{const ke=s==="lift"?y:s,se=C(ke),ye=(Ze,te)=>s==="lift"&&(!se||ke===An)?Yn(Ze,te,ws)||se&&Ze>4.4:Yn(Ze,te,[-4.02,4.02,2.75,5.7])||ke===0&&Yn(Ze,te,[-4.02,-2.75,-.4,2.8])||se&&Yn(Ze,te,[3,5.98,2.12,3.18]);s==="lift"&&ae.z<uc&&(ae.z=Math.min(uc,Math.max(ae.z,r.z)+X*1.6)),ke!==An&&As(ae,[[-1.05,.3,2.4,4.25],...Ng[ke]],[[un[0],un[1],.4],[3.5,3.5,.2],[-3.5,3.5,.2],...D[ke]]),ye(ae.x,r.z)?r.x=ae.x:u.x=0,ye(r.x,ae.z)?r.z=ae.z:u.z=0,s==="lift"?se&&!Yn(r.x,r.z,ws)&&(s=ke===An?"ground":ke):se&&Yn(r.x,r.z,ws)&&q()}const we=s==="ground"?I(r.x,r.z):s==="lift"?A.value+.1:rt[s]+.13;l?(o-=24*X,a+=o*X,a<=we&&o<0&&(a=we,l=!1)):a=s==="lift"?we:a+(we-a)*Math.min(1,X*16)},z=X=>{if(b||s==="trolley")return null;const re=[],U=(ee,le,_e,ae=0)=>{const[we,ke]=[le[0]-r.x,le[2]-r.z],se=Math.hypot(we,ke),ye=se<.6?1:(-Math.sin(c.yaw)*we-Math.cos(c.yaw)*ke)/se;se<_e&&ye>.35&&re.push({act:ee,at:le,score:se+(1-ye)*5+ae})};if(s==="lift")return C(y)?{act:{kind:"lift",floor:y},at:[Yi.x,-9,Yi.z]}:null;if(U({kind:"egg",egg:"cat"},[R.x,R.y+1.75,R.z],2.6,R.following?1.5:-1),s==="ground"){if(Math.abs(r.z-Ut)<5.6){const ee=Ut+Math.sign(r.z-Ut)*1.3;vn.forEach((le,_e)=>U({kind:"stop",section:"projects",index:_e},[Dn+le,4.9,ee],4.2)),U({kind:"egg",egg:"whistle"},[Dn+5.6,4.7,ee],4,.4)}yi.forEach((ee,le)=>U({kind:"stop",section:"skills",index:le},[ee,3.9,2.4],6.6)),U({kind:"stop",section:"contact",index:0},[xn[0],3.4,xn[1]],3),U({kind:"egg",egg:"permon"},[Sn+.9,2.5,3.1],2.8),U({kind:"cv"},[Mi[0],3.2,Mi[1]+1.2],3.4),hu.forEach(([ee,le],_e)=>U({kind:"talk",index:_e},[ee,2.6,le],2.8)),S===0&&U({kind:"trolley",up:!0},[-14.1,3.1,2],3.6)}else{const ee=s;U({kind:"stop",section:"experience",index:ee},[un[0],rt[ee]+2.7,un[1]],3),ee===2&&U({kind:"egg",egg:"duck"},[oi[0],rt[2]+1.9,oi[1]],2.2),ee===0&&(S===1&&U({kind:"trolley",up:!1},[-4.6,rt[0]+2.2,.65],2.4),X&&re.push({act:{kind:"egg",egg:"ufo"},at:[24,32.5,-9],score:9}))}return re.sort((ee,le)=>ee.score-le.score)[0]??null},j=X=>{if(R.pace=0,m>0){const he=(1.3/(Math.hypot(R.x-r.x,R.z-r.z)||1)-1)*(1-Math.exp(-X*8));R.x+=(R.x-r.x)*he,R.z+=(R.z-r.z)*he;return}if(!R.following)return;const re=s==="lift"||s==="trolley"||b!==null,U=Math.hypot(u.x,u.z),ee=U>.6,[le,_e]=ee?[u.x/U,u.z/U]:[-Math.sin(c.yaw),-Math.cos(c.yaw)],[ae,we]=[R.x-r.x,R.z-r.z],ke=Math.hypot(ae,we),se={x:R.x,z:R.z};if(re)Object.assign(se,{x:r.x-le*.35,z:r.z-_e*.35});else if(ee){const ve=ae*-_e+we*le<0?-1:1,[he,He]=ae*le+we*_e>-.4*ke?[1.5,.8]:[.5,2];Object.assign(se,{x:r.x-_e*ve*he-le*He,z:r.z+le*ve*he-_e*He})}else ke>2.6&&Object.assign(se,{x:r.x+ae/ke*1.9,z:r.z+we/ke*1.9});s==="ground"?As(se,Wa,Xa):typeof s=="number"&&Object.assign(se,{x:Ft.clamp(se.x,-3.8,3.8),z:Ft.clamp(se.z,4.5,5.6)});const[ye,Ze]=[se.x-R.x,se.z-R.z],te=Math.hypot(ye,Ze);if(re||te>9||Math.abs(a-R.y)>2.5){Object.assign(R,{...se,y:re?a:R.y}),Math.abs(a-R.y)>1&&(R.y=a);return}R.y+=((s==="ground"?I(R.x,R.z):rt[s]+.13)-R.y)*Math.min(1,X*14);const xe=(ve,he)=>{R.turn+=(Ft.euclideanModulo(ve-R.turn+Math.PI,Math.PI*2)-Math.PI)*(1-Math.exp(-X*he))};if(te<.5)return xe(Math.atan2(r.x-R.x,r.z-R.z),3);const ue=Math.min(te,Math.max(3,U*1.35,te*3.2)*X);R.x+=ye/te*ue,R.z+=Ze/te*ue,s==="ground"&&As(R,Wa,Xa),xe(Math.atan2(ye,Ze),10),R.pace=ue/X};return{marker:t,arm:i,look:c,at:r,cat:R,get y(){return a},get area(){return s},get action(){return(v==null?void 0:v.act)??null},get liftFloor(){return y},get lift(){return A.value},get trolley(){return E(S)},get x(){return r.x},get z(){return r.z},get talking(){return d&&typeof s=="number"?s:null},see(X){const re=e?0:1,U=Math.sin(f*5.2)*.012;X.position.set(r.x,a+Va+re*(Math.abs(Math.sin(p))*.075*g+U)-m*.25,r.z),X.rotation.set(c.pitch+re*U*.5,c.yaw,re*Math.sin(p)*.007*g,"YXZ")},turn(X,re){h&&(m>0||Math.abs(X)+Math.abs(re)<.008)||(h=null,(M==null?void 0:M.to)==="buttons"&&(M=null),c.yaw+=X,c.pitch=Ft.clamp(c.pitch+re,-1.2,1.25))},setInput(X,re,U,ee=0){x={x:X,y:re,run:U,turn:ee}},jump(){l||b||d||s==="trolley"||s==="lift"||(l=!0,o=7.6)},sendLift(X){return s==="lift"&&C(y)&&X!==y?(y=X,M={to:"exit",left:.55},!0):!1},rideTrolley(X){const[re,U,ee]=E(X?0:1);O([re,U+.35,ee],"trolley"),_=X?1:-1,h={yaw:X?-Math.PI/2:Math.PI/2,pitch:X?.12:-.2}},pet(){m=1.3,R.following=!0;const X=Math.hypot(R.x-r.x,R.z-r.z)||1;H(r.x+(R.x-r.x)/X*1.3,R.y+1.25,r.z+(R.z-r.z)/X*1.3),R.turn=Math.atan2(r.x-R.x,r.z-R.z)},visit(X,re=!1){if(!X&&d&&L(),d=null,!X)return;const U=F(X);if(re&&s===U.area)return d={x:r.x,z:r.z},H(...U.at);b=null;const ee=Math.hypot(U.x-r.x,U.z-r.z)>6||s==="ground"&&r.z>Ut!=U.z>Ut;(s!==U.area||ee)&&(s=U.area,Object.assign(r,{x:U.x,z:U.z}),a=s==="ground"?I(r.x,r.z):rt[s]+.13,l=!1,_=0,S>0&&(S=s===0?1:0),typeof s=="number"&&(y=s,A.set(rt[s])),R.following&&Object.assign(R,s==="ground"?{x:r.x+.9,y:a,z:r.z+1.6}:{x:r.x+1.5,y:a,z:r.z})),d=U,H(...U.at,U,(typeof s=="number"?rt[s]+.13:I(U.x,U.z))+Va)},update(X,re){if(f+=X,m>0&&m<=X&&L(),m=Math.max(0,m-X),A.to(Ha(y),X),b){b.t=Math.min(1,b.t+X/.5);const[le,_e,ae]=[b.t,b.from,b.to];r.x=_e[0]+(ae[0]-_e[0])*le,r.z=_e[2]+(ae[2]-_e[2])*le,a=_e[1]+(ae[1]-_e[1])*le+Math.sin(le*Math.PI)*1.1,le===1&&(s=b.area,b=null)}else if(s==="trolley"){S=Ft.clamp(S+_*X/6.5,0,1);const[le,_e,ae]=E(S);Object.assign(r,{x:le,z:ae}),a=_e+.35,_>0&&S===1?(O([-3.1,rt[0]+.13,.7],0),h={yaw:-2.5,pitch:-.05}):_<0&&S===0&&O([-14.1,.08,4.2],"ground")}else m===0||d?W(X,c.yaw):u={x:0,z:0};const U=s==="ground"?An:typeof s=="number"?s:null;if(U!==null&&Math.hypot(r.x-Yi.x,r.z-Yi.z)<5.5&&(y=U),s!=="trolley"&&!b&&S>0&&s!==0&&(S=Math.max(0,S-X/5)),M&&(M.left-=X,s!=="lift"?M=null:M.to==="buttons"?H(Yi.x,A.value+ja.height,Yi.z-ja.depth):M.left<=0&&(h={yaw:y===An?Math.PI:Math.PI/2,pitch:-.05}),M&&M.left<=0&&(M=null)),x.turn&&this.turn(-x.turn*X*2.1,0),h){const le=e?1:1-Math.exp(-X*5);c.yaw+=(Ft.euclideanModulo(h.yaw-c.yaw+Math.PI,Math.PI*2)-Math.PI)*le,c.pitch+=(h.pitch-c.pitch)*le,!d&&m===0&&s!=="trolley"&&Math.abs(h.pitch-c.pitch)<.01&&(h=null)}const ee=l||b||s==="trolley"?0:Math.hypot(u.x,u.z);p+=ee*X*1.9,g+=(Math.min(1,ee/4)-g)*Math.min(1,X*9),i.visible=m>0,i.position.set(.1,-.75+Math.min(1,m*4,(1.3-m)*5)*.83,-1.02+Math.sin(f*11)*.08),i.rotation.set(.42,.34,0),j(X),R.reach+=(Math.min(1,R.pace/7)*.45+(R.pace>.3?.35:0)-R.reach)*Math.min(1,X*10),R.stride+=Math.min(26,R.pace*Math.PI/(.94*Math.sin(Math.max(.35,R.reach))))*X,v=d?null:z(re),t.visible=v!==null,v&&(t.position.set(v.at[0],v.at[1]+Math.sin(f*4)*.06,v.at[2]),t.scale.setScalar(Ft.clamp(Math.hypot(v.at[0]-r.x,v.at[2]-r.z)/5,.3,1.3))),t.rotation.y=f*1.8}}}const Xg=["cat","duck","permon","whistle","ufo"],Rs=[5.3,2.75],Rn=[-.35,3.45],Pn=1.12,un=[Rn[0]+Math.sin(Pn)*1.15,Rn[1]+Math.cos(Pn)*1.15-.2],Ji=[[37,19,-18.5,.05],[-17,27,-19,.2],[32,21,-18.5,.42],[24,29,-9,1]],qg=[-8,38,-19,.03],Ar=.95,Xs=.35,qa=(Ji.length-1)*(Ar+Xs)-Xs,dc=1.4;function Rr(n,e,t,i){const r=new Bt,s=new tt().cyl(e,.25,.3,.72,[0,1.16,0],10).cyl(n.paper,.293,.298,.07,[0,1.02,0],10);s.put(n.skin,new bt(.2,12,9),[0,1.7,0]).put(t,new bt(.245,14,7,0,Math.PI*2,0,Math.PI/2),[0,1.74,-.01]).box(t,[.34,.04,.2],[0,1.76,.2]).box(n.steelDark,[.04,.05,.02],[-.07,1.7,.195]).box(n.steelDark,[.04,.05,.02],[.07,1.7,.195]),r.add(s.build());const a=i&&new tt().box(i,[.38,.5,.2],[0,1.24,-.32]).box(n.yellow,[.24,.16,.06],[0,1.16,-.44]).build();a&&r.add(a);const o=(c,h,f,p,g)=>{const x=new tt().box(c,[f,p,f],[0,-p/2,0]).box(h,[f*1.1,.13,f*1.5],[0,-p,f*.2]).build();return x.position.set(...g),r.add(x),x},l=[-.13,.13].map(c=>{const h=new tt().box(n.denim,[.19,.45,.19],[0,-.195,0]).build();h.position.set(c,.84,0);const f=new tt().box(n.denim,[.185,.43,.185],[0,-.185,0]).box(n.steelDark,[.209,.13,.285],[0,-.39,.038]).build();return f.position.y=-.39,h.add(f),r.add(h),{thigh:h,shin:f}}),u=[-.34,.34].map(c=>o(e,n.skin,.14,.58,[c,1.46,0]));return{group:r,pose(c,h,f,p=0){const g=Math.sin(c*9)*.7*h;l.forEach(({thigh:x,shin:d},m)=>{x.rotation.x=(m?-g:g)-p*Math.PI/2,d.rotation.x=p*Math.PI/2}),a&&(a.visible=p<.5),u[0].rotation.x=-g-f*(1.25+Math.sin(c*13)*.1),u[1].rotation.x=g-f*(1.25+Math.cos(c*11)*.1),r.position.y+=Math.abs(Math.sin(c*9))*.05*h-p*.4}}}function Yg(n,e){const t=a=>{e.box(n.wood,[a,.08,.7],[0,.95,0]);for(const o of[-a/2+.08,a/2-.08])e.box(n.steelDark,[.07,.92,.6],[o,.46,0])},i=(a,o,l,u,c=0)=>{e.box(n.steelDark,[l+.08,u+.08,.06],[a,o,-.15],[0,c,0]),e.box(n.screen,[l,u,.02],[a+Math.sin(c)*.04,o,-.11],[0,c,0]),e.beam(n.steelDark,[a,.98,-.18],[a,o-u/2,-.18],.07)},r=(a,o,l,u)=>{for(let c=0;c<l;c++){const h=.16+(c*7+u*3)%5*.07;e.box([n.codeA,n.codeB,n.codeC][(c+u)%3],[h,.035,.02],[a-.27+h/2+c%3*.07,o-c*.085,-.095])}},s=(a,o,l,u,c,h=n.yellow)=>{const f=Rr(n,c,h);return f.group.position.set(a,rt[l]+.13,o),f.group.rotation.y=u,f};e.place(Rn[0],rt[0]+.13,Rn[1],Pn),t(1.7),i(-.4,1.45,.68,.62),i(.42,1.45,.68,.62),r(-.4,1.68,6,1),r(.42,1.68,6,2),e.place(-1.9,rt[0]+.13,3.2,.5),e.box(n.teal,[.56,.56,.42],[0,.72,0]),e.box(n.paper,[.5,.38,.4],[0,1.26,0]),e.box(n.steelDark,[.4,.2,.03],[0,1.28,.2]);for(const a of[-.1,.1])e.box(n.signalGreen,[.08,.08,.02],[a,1.29,.22]);e.beam(n.steelDark,[0,1.45,0],[0,1.68,0],.04),e.box(n.signal,[.09,.09,.09],[0,1.7,0]);for(const a of[-.18,.18])e.cyl(n.steelDark,.2,.2,.12,[a,.2,0],12,[0,0,Math.PI/2]);e.box(n.steelDark,[.3,.3,.3],[0,.36,0]),e.place(Rn[0],rt[1]+.13,Rn[1],Pn),t(1.4),e.box(n.concrete,[.6,.04,.42],[-.05,1.01,.08]),e.box(n.steelDark,[.62,.42,.03],[-.05,1.22,-.17],[-.2,0,0]),e.box(n.screen,[.56,.36,.02],[-.05,1.22,-.148],[-.2,0,0]),e.cyl(n.rust,.07,.06,.15,[.48,1.07,.12],10),e.cyl(n.brick,.15,.11,.26,[-.56,1.12,-.08],8);for(let a=0;a<5;a++)e.put(n.leaf,new Ht(.06,.45,4),[-.56+Math.cos(a*1.3)*.08,1.42,-.08+Math.sin(a*1.3)*.08],[Math.sin(a*1.3)*.45,0,-Math.cos(a*1.3)*.45]);e.beam(n.wood,[-.85,0,-.25],[-.85,2.75,-.25],.07);for(let a=0;a<8;a++){const o=a/8*Math.PI*2,l=new Ht(1.25,.5,3,1,!0,o,Math.PI/4);e.put(a%2?n.paper:n.rust,l,[-.85,2.75,-.25])}e.place(Rn[0],rt[2]+.13,Rn[1],Pn),t(2),i(-.68,1.42,.6,.5,.25),i(0,1.5,.66,.62),i(.68,1.42,.6,.5,-.25);for(let a=0;a<5;a++){const o=.12+a*3%5*.075;e.box(a===3?n.codeB:n.codeA,[.08,o,.02],[-.22+a*.11,1.25+o/2,-.09])}for(let a=0;a<9;a++)e.box([n.signalGreen,n.yellow,n.signal][a%3],[.06,.03,.06],[-.6+a*.12,1,.24]);e.place(Rn[0],rt[3]+.13,Rn[1],Pn),t(1.6),e.box(n.paper,[.98,.7,.09],[0,1.5,-.15]),e.box(n.screen,[.88,.52,.02],[0,1.54,-.1]),e.box(n.blue,[.88,.06,.025],[0,1.77,-.098]),e.box(n.steelDark,[.1,.22,.05],[0,1.1,-.18]),e.box(n.steelDark,[.36,.03,.24],[0,1.005,-.15]),r(-.12,1.69,5,3),e.box(n.codeA,[.24,.3,.02],[.28,1.54,-.095]),e.box(n.paper,[.56,.03,.19],[0,1.005,.16]);for(let a=0;a<3;a++)e.box(n.concrete,[.5,.012,.035],[0,1.026,.11+a*.048]);return e.box(n.paper,[.07,.03,.11],[.4,1.005,.17]),e.box(n.paper,[.22,.5,.48],[.58,.27,0]),e.box(n.blue,[.16,.03,.02],[.58,.44,.245]),e.cyl(n.blue,.06,.05,.13,[-.58,1.06,.1],14),e.place(0,0,0),[s(-2.75,3.5,2,1.4,n.teal),s(-1.85,3.7,2,2.6,n.hivis),s(-1.2,3.05,3,-1.1,n.hivis),s(3.3,4.7,3,-2.4,n.teal)]}const Ya=.35;function Zg(n){const e=new Bt,t=u=>{const c=u.build();return e.add(c),c},i=t(new tt().add(n.fur,new bt(.26,14,10),new nt().makeScale(.92,1.25,1.05)).put(n.paper,new bt(.12,10,8),[0,.12,.21])),r=new tt().put(n.fur,new bt(.2,14,10)).put(n.fur,new Ht(.075,.16,4),[-.11,.2,-.02],[0,0,.18]).put(n.fur,new Ht(.075,.16,4),[.11,.2,-.02],[0,0,-.18]).box(n.blossom,[.04,.03,.02],[0,-.03,.195]);for(const u of[-.08,.08])r.put(n.signalGreen,new bt(.038,8,6),[u,.03,.165]),r.box(n.steelDark,[.014,.05,.02],[u,.03,.2]);const s=t(r),a=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([u,c])=>({side:u,front:c>0,phase:u*c>0?0:Math.PI,leg:t(new tt().cyl(n.fur,.065,.045,Ya,[0,-Ya/2,0],8).put(n.paper,new bt(.066,8,6),[0,-Ya,.02]))})),o=t(new tt().pipe(n.fur,[[0,0,0],[.22,.03,-.08],[.42,.16,-.06],[.46,.38,0]],.05,12,6).put(n.fur,new bt(.05,8,6),[.46,.38,0]));e.scale.setScalar(1.35);const l=Ft.lerp;return{group:e,pose(u,c,h,f){i.position.set(0,l(.3,.46,c)+Math.abs(Math.sin(h))*f*.04,l(-.05,-.03,c)),i.rotation.x=c*1.45,i.scale.set(l(1,.78,c),l(1,1.12,c),l(1,.74,c)),s.position.set(0,l(.72,.74,c)+Math.sin(h*2)*f*.02,l(.1,.4,c));for(const{leg:p,side:g,front:x,phase:d}of a){const m=h+d;x?p.position.set(g*l(.08,.11,c),.4,l(.18,.2,c)):p.position.set(g*l(.18,.11,c),l(.08,.4,c),l(-.22,-.27,c)),p.rotation.x=(x?0:l(-1.5,0,c))-Math.sin(m)*f,p.scale.y=1-Math.max(0,Math.cos(m))*Math.min(1,f*2)*.22}o.position.set(l(.1,0,c),l(.08,.5,c),l(-.22,-.34,c)),o.rotation.y=c*Math.PI/2+Math.sin(u*1.8)*l(.5,.25,c)}}}function Jg(n,e){const t=new Bt,i=new tt,r=Yg(n,i);Vg(n,i),t.add(...r.map(z=>z.group));const s=Rr(n,n.jacket,n.paper,n.rust);s.group.scale.setScalar(1.12),t.add(s.group);const a=rt.map(z=>{const j=Rr(n,n.jacket,n.paper,n.rust);return j.group.scale.setScalar(1.12),j.group.rotation.y=Pn-Math.PI,j.group.position.set(un[0],z+.13,un[1]),t.add(j.group),j}),o=rt.map(z=>{const j=Ug(n);return j.group.position.set(un[0],z+.13,un[1]),t.add(j.group),j}),l=Og(n);t.add(l.group);const u=Rr(n,n.hivis,n.yellow);t.add(u.group);const c=new tt;c.box(n.hivis,[1.7,.75,1.1],[0,.75,0]),c.box(n.steelDark,[.5,.5,1],[-.75,1.3,0]);for(const z of[-.45,.6])for(const j of[-.48,.48])c.beam(n.steelDark,[z,1,j],[z,2.5,j],.08);c.box(n.steelDark,[1.3,.1,1.15],[.08,2.55,0]);for(const z of[-.35,.35])c.beam(n.steelDark,[1,.25,z],[1,2.7,z],.12),c.box(n.steelDark,[1.1,.07,.16],[1.55,.6,z]);c.box(n.wood,[.95,.75,1.1],[1.6,1.02,0]);for(const z of[-.55,.6])for(const j of[-.55,.55])c.cyl(n.asphalt,.32,.32,.22,[z,.34,j],12,[Math.PI/2,0,0]);const h=c.build(),f=Rr(n,n.teal,n.yellow);f.group.position.set(-.05,.55,0),f.group.rotation.y=Math.PI/2,f.pose(0,0,.8),h.add(f.group),t.add(h);const p=new tt().add(n.gold,new bt(.15,12,9),new nt().makeScale(1,.8,1.2).setPosition(0,.12,0)).put(n.gold,new bt(.1,12,9),[0,.29,.09]).put(n.hivis,new Ht(.045,.1,6),[0,.28,.21],[Math.PI/2,0,0]).box(n.steelDark,[.025,.025,.02],[-.05,.32,.17]).box(n.steelDark,[.025,.025,.02],[.05,.32,.17]).build(),g=[oi[0],rt[2]+.93,oi[1]];p.scale.setScalar(1.5),p.position.set(...g),t.add(p);const x=new tt().cyl(n.rustDark,.16,.3,.56,[0,.36,0],10).put(n.skin,new bt(.17,12,9),[0,.76,.02]).put(n.paper,new Ht(.16,.42,8),[0,.56,.12],[Math.PI-.15,0,0]).put(n.rust,new Ht(.2,.46,10),[0,1.06,-.03],[-.18,0,0]).put(n.skin,new bt(.045,8,6),[0,.75,.2]).beam(n.rustDark,[.18,.56,.02],[.42,.5,.16],.1).beam(n.steelDark,[.42,.52,.16],[.42,.42,.16],.03).box(n.molten,[.11,.15,.11],[.42,.34,.16]).box(n.steelDark,[.15,.04,.15],[.42,.43,.16]).build(),d=[Sn+.9,.4,2.9];x.scale.setScalar(1.25),x.position.set(...d),t.add(x);const m=Zg(n),v=new Dt(0,.16);let y=9;t.add(m.group);const M=Array.from({length:5},(z,j)=>{const X=new tt().put(n.heart,new bt(.11,8,6),[-.075,.06,0]).put(n.heart,new bt(.11,8,6),[.075,.06,0]).put(n.heart,new Ht(.165,.26,8),[0,-.09,0],[Math.PI,0,0]).build(!1);return X.visible=!1,X.userData.side=Math.sin(j*2.4)*.6,t.add(X),X}),A=Array.from({length:7},()=>{const z=new wt(new Un(.5,2),n.smoke);return z.visible=!1,e.add(z),z}),S=new tt().add(n.concrete,new bt(2.6,24,12),new nt().makeScale(1,.24,1)).put(n.screen,new bt(1.15,16,10,0,Math.PI*2,0,Math.PI/2),[0,.45,0]).build(!1),_=new tt;for(let z=0;z<10;z++)_.put(z%2?n.signalGreen:n.signal,new bt(.2,8,6),[Math.cos(z/10*6.283)*2.3,-.16,Math.sin(z/10*6.283)*2.3]);const b=_.build(!1);S.add(b);const R=document.createElement("canvas");R.width=R.height=64;const E=R.getContext("2d");if(E){const z=E.createRadialGradient(32,32,0,32,32,32);z.addColorStop(0,"rgba(255,255,255,1)"),z.addColorStop(.16,"rgba(150,255,214,0.5)"),z.addColorStop(.45,"rgba(110,255,200,0.12)"),z.addColorStop(1,"rgba(90,255,190,0)"),E.fillStyle=z,E.fillRect(0,0,64,64)}const C=new ch(new wc({map:new Js(R),blending:2,depthWrite:!1,transparent:!0}));S.add(C),t.add(S),t.add(i.build());const I=matchMedia("(prefers-reduced-motion: reduce)").matches?1e-4:1,D=new Dt(0,.42*I),O=new Dt(0,.16*I),H=new Dt(rt[3],.55*I),L={cat:99,duck:99,permon:99,whistle:99,ufo:99};let F=rt[3];const q={wait:1.5,flown:0,left:-1,here:!1},W=(z,j,X)=>{const re=q;if(re.here?(re.flown+=I<1?0:j,re.left<0&&(!X||L.ufo<9)&&(re.left=0),re.left>=0&&(re.left+=j),re.left>(I<1?0:dc)&&Object.assign(re,{wait:.6,here:!1})):(re.wait=X&&L.ufo>9?re.wait-j:Math.max(re.wait,.6),re.wait<=0&&Object.assign(re,{flown:I<1?qa+9:0,left:-1,here:!0})),S.visible=re.here,!re.here)return;const U=Math.min(Ji.length-2,Math.floor(re.flown/(Ar+Xs))),ee=Math.min(1,re.flown/Ar-U*(Ar+Xs)/Ar),le=ee*ee*ee*(ee*(ee*6-15)+10),_e=Math.min(1,Math.max(0,re.left/dc)),ae=_e**3,[we,ke,se,ye]=Ji[U].map((Fe,Ge)=>{const Oe=Fe+(Ji[U+1][Ge]-Fe)*le;return Oe+(qg[Ge]-Oe)*(Ge===3?_e**.8:ae)}),Ze=-Math.sign(Ji[U+1][0]-Ji[U][0])*Math.sin(ee*Math.PI*2)*.6+Math.min(1,ae*8)*.45,te=Math.max(0,re.flown-qa),xe=Math.sin(te*6.5)*Math.exp(-te*2.2),ue=Math.min(1,te/3),ve=1-ae;S.position.set(we+Math.sin(te*.21)*6*ve,ke+(Math.sin(te*.9)*.8*ue-xe*1.1)*ve,se),S.rotation.set(Math.sin(z*.6)*.09,0,Ze+xe*.22+(.12+Math.sin(z*.47)*.1)*ue),b.rotation.y=z*1.4+re.flown*2;const he=1-ye,He=Math.max(te>0?0:(ee*(1-ee)*4)**2,Math.min(1,ae*4));S.scale.setScalar(ye),C.material.opacity=Math.min(1,he*1.3+He*.4),C.visible=C.material.opacity>.01;const Ne=(1.6+ye*7)/ye;C.scale.set(Ne*(1+He*1.8),Ne*(1-He*.45),1)};return{group:t,eggs:[{egg:"cat",parent:m.group,size:[1,1.2,1],at:[0,.5,0]},{egg:"duck",parent:p,size:[.7,.7,.7],at:[0,.2,0]},{egg:"permon",parent:x,size:[1.1,1.5,.9],at:[.1,.7,0]},{egg:"whistle",parent:e,size:[5.4,3.6,2.6],at:[6.4,2.2,0]},{egg:"ufo",parent:S,size:[6,3,6],at:[0,.2,0]}],react(z){L[z]=0},update(z,j,X,re,U){for(const Fe of Xg)L[Fe]+=j;const ee=(X==null?void 0:X.section)==="experience"?rt[X.index]:null;D.value<.05&&(F=ee??rt[3]+(rt[0]-rt[3])*(.5-.5*Math.cos(z*.22)));const le=H.to(F,j),_e=ee!==null&&Math.abs(le-ee)<.1,ae=D.value,we=D.to(_e?1:0,j),ke=j>0?Math.min(1,Math.abs(we-ae)/j/.5):0,se=_e?we>.93?Pn-Math.PI:-Math.PI/2-.2:we>.05?Math.PI/2:0;s.group.position.set(Rs[0]+(un[0]-Rs[0])*we,le+.13,Rs[1]+(un[1]-Rs[1])*Math.min(1,we*1.6)),s.group.rotation.y=O.to(se,j);const ye=Ft.smoothstep(we,.93,1);s.pose(z,ke,_e&&we>.93?1:0,ye),s.group.visible=!U,a.forEach((Fe,Ge)=>{Fe.group.visible=U!==null&&Math.abs(U.y-rt[Ge])<7;const Oe=(U==null?void 0:U.talking)===Ge,k=Oe?Math.atan2(U.x-un[0],U.z-un[1]):Pn-Math.PI,We=Ft.euclideanModulo(k-Fe.group.rotation.y+Math.PI,Math.PI*2)-Math.PI;Fe.group.rotation.y+=We*(1-Math.exp(-j*6)),Fe.group.position.y=rt[Ge]+.13,Fe.pose(z+Ge,0,Oe?.12:1,1),o[Ge].group.rotation.y=U?Fe.group.rotation.y:Pn-Math.PI,o[Ge].pack.visible=U!==null||ye>.5&&Math.abs(le-rt[Ge])<.5}),l.update(z,re),r.forEach((Fe,Ge)=>{const Oe=rt[[2,2,3,3][Ge]]+.13;Fe.group.position.y=Oe,Fe.pose(z*.6+Ge*1.7,0,.35+.35*Math.sin(z*.7+Ge*2))});const Ze=z*.045%2,te=Ze<1;u.group.position.set(9+10*(te?Ze:2-Ze),.1,9.7),u.group.rotation.y=te?Math.PI/2:-Math.PI/2,u.pose(z,j>0?.75:0,0);const xe=Math.sin(z*.28);h.position.set(-9+xe*3.6,.08,6.9),h.rotation.y=0;const ue=(X==null?void 0:X.index)??0;U?m.group.position.set(U.cat.x,U.cat.y,U.cat.z):X?X.section==="experience"?m.group.position.set(-3.55,rt[ue]+.13,3.75):X.section==="projects"?m.group.position.set(Dn+vn[ue]-3,1.15,Ut+.35):X.section==="skills"?m.group.position.set(yi[ue]+(ue===3?-1.9:1.9),11.48,2.2):m.group.position.set(Sn+2.4,.4,2.5):m.group.position.set(e.position.x+4.9,4.07,Ut);const ve=L.cat<.7?Math.sin(L.cat/.7*Math.PI):0;m.group.position.y+=ve*(U?.12:.8),m.group.rotation.y=((U==null?void 0:U.cat.turn)??.2)+(L.cat<.7&&!U?L.cat*8.98:0),y=U&&U.cat.pace>.3?0:y+j;const he=v.to(U&&y<1.2&&L.cat>1.3?1:0,j);m.pose(z,he,(U==null?void 0:U.cat.stride)??0,((U==null?void 0:U.cat.reach)??0)*he),M.forEach((Fe,Ge)=>{const Oe=L.cat-Ge*.16;Fe.visible=Oe>0&&Oe<1.7;const k=U?.32:1;Fe.position.copy(m.group.position).add(new B(Fe.userData.side*(.6+Oe)*(U?.7:1),1.3+Oe*(U?.45:1.1),U?0:.3)),Fe.scale.setScalar(Math.max(.01,1.5*k*Math.min(1,Oe*5)*(1-Oe/1.7)))});const He=Math.max(0,1-L.duck);p.position.y=g[1]+Math.abs(Math.sin(L.duck*12))*.25*He,p.rotation.y=.75+Math.sin(L.duck*20)*.5*He;const Ne=Math.max(0,1-L.permon/1.4);return x.position.y=d[1]+Math.abs(Math.sin(L.permon*9))*.45*Ne,x.rotation.y=.05-.4+Ne*L.permon*9,A.forEach((Fe,Ge)=>{const Oe=L.whistle-Ge*.09;Fe.visible=Oe>0&&Oe<1.5,Fe.position.set(8-Oe*1.6,3.7+Oe*3.2,Math.sin(Ge*2)*Oe*.5),Fe.scale.setScalar(Math.max(.01,(.4+Oe*1.5)*(1-(Oe/1.5)**3)))}),W(z,j,re>.6),le},ufo:S,ufoHovers:()=>q.here&&q.left<0&&q.flown>qa}}const Kg="/assets/grass-DaHW9ndz.webp",pc="/assets/panorama-day-CP77g5_R.webp",mc="/assets/panorama-night-dovAZD1y.webp",$g="/assets/trees-CtC8oyIO.webp",Qg="/assets/yard-CFTHLpgs.webp",Cs=30,jg=new ce(0,0),gc=new Xe("#ff6a00"),e_=new Xe("#1c2a30"),Zi={zenith:"#4c9fd3",sun:"#ffe9c4",sunPower:3.1,sky:"#cfe6f7",bounce:"#8f8a5c",ambient:1.5,lamp:0,furnace:45,focus:0},Er={zenith:"#050b1c",sun:"#9dbdf0",sunPower:1.7,sky:"#7ea3d6",bounce:"#38424f",ambient:1.5,lamp:1.2,furnace:150,focus:150},_c={experience:[0,34.2,0],skills:[18,15.6,0],contact:[Sn,18.6,0],projects:[-9,5.6,Ut]};function xc(n){if(!n)return{target:[0,15.4,0],azimuth:.06,elevation:.09,span:[66,42]};const e=n.index;switch(n.section){case"experience":return{target:[.3,rt[e]+1.4,1.5],azimuth:[.42,.12,-.16,.3][e],elevation:[.2,.13,.12,.16][e],span:[14.5,12.5]};case"projects":return{target:[Dn+vn[e],2.8,Ut],azimuth:[.3,-.26,.2,.3,-.24,-.38][e],elevation:[.12,.34,.2,.15,.24,.17][e],span:[8.4,6.2]};case"skills":return{target:[yi[e],6.9,.5],azimuth:[-.3,-.12,.12,.3][e],elevation:.2,span:[12,16.5]};case"contact":return{target:[Sn-1,8.4,0],azimuth:-.3,elevation:.2,span:[19,20]}}}async function vc(n){const e=new nf;e.setOptions({imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});const t=new Vt(await e.loadAsync(n));return t.flipY=!1,t.colorSpace=Yt,t.needsUpdate=!0,t}const t_=`#include <tonemapping_fragment>
#include <colorspace_fragment>`;function n_(n){const e={day:{value:n},night:{value:n},blend:{value:0},zenith:{value:new Xe}},t=new en({uniforms:e,vertexShader:`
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
				${t_}
			}`}),{right:i,back:r,front:s,top:a,corner:o}=vi,l=[[0,s]];for(const[d,m,v]of[[-1,s,.5],[-1,r,1],[1,r,1.5],[1,s,2]]){const y=[d*(i-o),m-Math.sign(m)*o];for(let M=0;M<=12;M++){const A=(v+M/24)*Math.PI;l.push([y[0]+Math.cos(A)*o,y[1]+Math.sin(A)*o])}}l.push([0,s]);const u=[0];for(let d=1;d<l.length;d++)u.push(u[d-1]+Math.hypot(l[d][0]-l[d-1][0],l[d][1]-l[d-1][1]));const c=u[u.length-1],h=[],f=[],p=[];l.forEach(([d,m],v)=>{const y=.5+(u[v]/c-.5)*2;h.push(d,0,m,d,a,m),f.push(y,-.12,y,a/33-.12),v>0&&p.push(v*2-2,v*2,v*2-1,v*2,v*2+1,v*2-1)});const g=new Pt;return g.setAttribute("position",new ft(h,3)),g.setAttribute("wall",new ft(f,2)),g.setIndex(p),{mesh:new wt(g,t),uniforms:e}}function Mc(n){return n.generateMipmaps=!1,n.minFilter=1006,n}const qn=()=>new Promise(n=>setTimeout(n));async function r_(n){const{canvas:e,reducedMotion:t}=n,i=window.matchMedia("(pointer: coarse)").matches||window.innerWidth<760,r=new sg({canvas:e,antialias:i,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.type=1,r.toneMapping=7,r.debug.checkShaderErrors=!1;const s=new Xo,a=new hn(Cs,1,1,1400),{onProgress:o}=n;o(.15);const l=Promise.all([n.night?mc:pc,$g,Kg,Qg].map(vc)),u=vc(n.night?pc:mc).catch(()=>null),c=xg();await qn();const h=bg(c);await qn();const f=Eg(c),p=Tg(c);await qn();const g=Dg(c,[h.group,f.group,p.group]);await qn();const x=Jg(c,g.group);await qn();const d=Wg(c,t),m=Gg(c,n.names);m.setLanguage(n.language);const v=Mg(c,n.floors);v.setLanguage(n.language),h.lift.add(v.group);let y=null;await qn(),o(.35);const[M,A,S,_]=await l;o(.45);const b=Ig(c,{trees:A,grass:S,yard:_});s.add(h.group,f.group,p.group,g.group,b.group,Lg(c),x.group,d.marker,m.group,a),a.add(d.arm),b.front.visible=!1,await qn();const R=n_(Mc(M)),E=new wt(new bt(600,12,8),new Mn({side:1,depthWrite:!1}));E.frustumCulled=!1,E.renderOrder=-1,s.add(R.mesh,E);const C=new Qh,I=new tf;I.position.set(-38,40,46),I.castShadow=!0,I.shadow.mapSize.setScalar(i?1024:2048),I.shadow.normalBias=.12,I.shadow.bias=-4e-4,Object.assign(I.shadow.camera,{left:-48,right:42,top:38,bottom:-34,near:1,far:150});const D=new bl("#ff7a2e",0,32,1.8);D.position.set(1,3.6,6.4);const O=new bl("#ffc98a",0,34,1.8);O.position.set(0,20,14),s.add(C,I,D,O);const H=[[15.8,25.4,-7],[3,27.4,-16],[10,31.4,-16.5],[17.4,26.4,-16],[-4,24.4,-17]],L=12,F=new Zs(new Un(1,2),c.smoke,H.length*L);F.frustumCulled=!1,s.add(F);const q=i?90:190,W=new Float32Array(q*3).fill(-50),z=new Float32Array(q*3),j=new Float32Array(q),X=new Pt;X.setAttribute("position",new tn(W,3));const re=new ol(X,new Cc({color:"#ffa030",size:.2,sizeAttenuation:!0}));re.frustumCulled=!1,s.add(re);const U=new Pt;U.setAttribute("position",new ft([0,0,.35,0,0,-.35,1.3,.35,-.1,0,0,-.35,0,0,.35,-1.3,.35,-.1],3)),U.computeVertexNormals();const ee=new Mn({color:"#24424c",side:2}),le=Array.from({length:7},()=>{const V=new wt(U,ee);return s.add(V),V}),_e=[],ae=new Mn({colorWrite:!1,depthWrite:!1}),we=(V,me,K,Ye,Je)=>{const gt=new wt(new In(...K),ae);gt.position.set(...Ye),gt.userData={section:V,index:me},gt.layers.set(1),Je.add(gt),_e.push(gt)};rt.forEach((V,me)=>we("experience",me,me===0?[9.6,16.5,9.6]:[9.6,4,9.6],[0,me===0?V+7.8:V+1.6,0],s)),yi.forEach((V,me)=>we("skills",me,[4.1,14,5],[V,7,.6],s)),vn.forEach((V,me)=>we("projects",me,[5.8,4.6,3],[V,2.6,0],g.group)),we("contact",0,[8,18,8],[Sn-1,9,0],s),we("contact",0,[8,6,8],[Sn-13,3,0],s);for(const{egg:V,parent:me,size:K,at:Ye}of x.eggs)we("projects",0,K,Ye,me),_e[_e.length-1].userData={egg:V};const ke=new of;ke.layers.set(1);let se=null,ye=!1,Ze=1,te="null",xe=n.night,ue={top:0,right:0,bottom:0,left:0},ve=1,he=1,He=0,Ne=0,Fe=!0,Ge=0,Oe=null;const k=new ce(0,0),We={active:!1,id:0,moved:0,x:0,y:0,azimuth:0,elevation:0},st=xc(null),dt=t?1e-4:.62,Se={x:new Dt(st.target[0],dt),y:new Dt(st.target[1]+(t?0:8),dt),z:new Dt(st.target[2],dt),azimuth:new Dt(t?st.azimuth:-.5,dt*1.15),elevation:new Dt(t?st.elevation:.3,dt),distance:new Dt(t?90:34,dt*1.1),shiftX:new Dt(0,dt),shiftY:new Dt(0,dt)},Et=new Dt(xe?1:0,t?1e-4:.8),qe=new Dt(Dn,t?1e-4:.6),Qe=new Dt(0,t?1e-4:.5),P={position:new B,quaternion:new Ln},T=rt.map(()=>new Dt(0,.35)),J=yi.map(()=>new Dt(.16,.55)),pe=new Dt(0,.5),oe=new Dt(0,.5),Te=new Dt(0,.22),Ae=new Dt(0,.22),ie=new B(0,20,14);let $=null,ge=null;if(!i){const V=new Kt(1,1,{type:1016,samples:4});$=new hg(r,V),$.addPass(new dg(s,a)),ge=new nr(new ce(1,1),.5,.55,1),$.addPass(ge),$.addPass(new fg)}let Ie=Math.min(window.devicePixelRatio,i?1.75:1.6);const N=()=>{ve=e.clientWidth||1,he=e.clientHeight||1,r.setPixelRatio(Ie),r.setSize(ve,he,!1),$==null||$.setPixelRatio(Ie),$==null||$.setSize(ve,he),ge==null||ge.setSize(ve*Ie/2,he*Ie/2),a.aspect=ve/he},ne=new ResizeObserver(N);ne.observe(e),N();const fe=(V,me)=>{const K=e.getBoundingClientRect(),Ye=new ce((V-K.left)/K.width*2-1,1-(me-K.top)/K.height*2);ke.setFromCamera(Ye,a);const Je=ke.intersectObjects(_e,!1).filter(_t=>_t.object.userData.egg!=="ufo"||x.ufo.visible),gt=Je.find(_t=>_t.object.userData.egg)??Je[0];return gt==null?void 0:gt.object.userData},Me=(V,me=V!==null)=>{e.style.cursor=me?"pointer":"grab",V!==Oe&&(Oe=V,n.onHover(V))},Re=V=>{x.react(V),V==="whistle"&&(Ne=.6),n.onEgg(V)},Pe=V=>{const me=ye&&!se?d.action:null;if(!(!me||V!==void 0&&me.kind!=="lift"))switch(me.kind){case"lift":V??(V=y??void 0),V!==void 0&&d.sendLift(V)&&v.press(V);return;case"trolley":return d.rideTrolley(me.up);case"egg":return me.egg==="cat"&&d.pet(),Re(me.egg);case"stop":return Ke=!0,n.onPick(me.section,me.index);case"talk":return n.onTalk(me.index);case"cv":return n.onCv()}};let Ke=!1;const de=window.matchMedia("(pointer: fine)").matches,et=()=>document.pointerLockElement===e,ze=()=>{var V;!de||et()||Promise.resolve((V=e.requestPointerLock)==null?void 0:V.call(e)).catch(()=>{})},Ce=()=>{et()&&document.exitPointerLock()};let at=!1,Rt=-1/0;const Wt=V=>{if(V.key!=="Escape")return;const me=at&&V.type==="keyup";at=V.type==="keydown",me&&performance.now()-Rt<5e3&&setTimeout(Ti,60)},Ti=()=>{Fe&&ye&&!se&&!at&&ze()};window.addEventListener("keydown",Wt,!0),window.addEventListener("keyup",Wt,!0);const wi=()=>{if(Object.assign(We,{active:!1}),Object.assign(On,{yaw:0,pitch:0}),et()){(!ye||se)&&Ce();return}performance.now()-Rt<700||setTimeout(()=>{Fe&&ye&&!se&&!et()&&document.hasFocus()&&n.onEscape()},80)};document.addEventListener("pointerlockchange",wi);const On={yaw:0,pitch:0},zr=V=>{const me=t?1:1-Math.exp(-V*30),[K,Ye]=[On.yaw*me,On.pitch*me];On.yaw-=K,On.pitch-=Ye,Math.abs(K)+Math.abs(Ye)>1e-5&&d.turn(K,Ye)},or=V=>{if(V.button===0){if(et())return Pe();We.active&&V.pointerId!==We.id||(Object.assign(We,{active:!0,id:V.pointerId,moved:0,x:V.clientX,y:V.clientY}),e.setPointerCapture(V.pointerId))}},yn=V=>{if(et()){const[me,K]=[V.movementX,V.movementY];if(Math.abs(me)>400||Math.abs(K)>400)return;On.yaw-=me*.0023,On.pitch-=K*.0021;return}if(We.active&&V.pointerId===We.id&&V.buttons===0&&Ai(),V.pointerType==="mouse"&&k.set(V.clientX/ve*2-1,V.clientY/he*2-1),!(We.active&&V.pointerId!==We.id)){if(We.active){const me=V.clientX-We.x,K=V.clientY-We.y;if(We.x=V.clientX,We.y=V.clientY,We.moved+=Math.abs(me)+Math.abs(K),ye)d.turn(me*.0042,K*.0036);else{const Ye=se?.9:.16;We.azimuth=Ft.clamp(We.azimuth-me*.0045,-Ye,Ye),We.elevation=Ft.clamp(We.elevation+K*.003,-.12,se?.75:.2)}We.moved>6&&(e.style.cursor="grabbing")}else if(V.pointerType==="mouse"){const me=fe(V.clientX,V.clientY);ye?Me(null):Me((me==null?void 0:me.section)??null,me!==void 0)}}},Qn=V=>{var me;if(!(!We.active||V.pointerId!==We.id)&&(We.active=!1,e.style.cursor=Oe?"pointer":"grab",V.type==="pointerup"&&We.moved<7)){const K=fe(V.clientX,V.clientY),Ye=ye&&!se&&((me=d.action)==null?void 0:me.kind)==="lift"?v.find(ke):null;Ye!==null?Pe(Ye):K!=null&&K.egg?Re(K.egg):ye&&!se?ze():K!=null&&K.section&&!ye&&n.onPick(K.section,K.index)}},Ai=()=>{We.active=!1,e.style.cursor=Oe?"pointer":"grab"},lr=()=>Me(null);e.addEventListener("pointerdown",or),e.addEventListener("pointermove",yn),e.addEventListener("pointerup",Qn),e.addEventListener("pointercancel",Qn),e.addEventListener("lostpointercapture",Ai),e.addEventListener("pointerleave",lr),e.style.cursor="grab";const Ri=new Xe,Gr=new Xe,ui=(V,me,K,Ye)=>V.copy(Ri.set(me).lerp(Gr.set(K),Ye)),jn=V=>{const me=K=>Zi[K]+(Er[K]-Zi[K])*V;return ui(E.material.color,Zi.zenith,Er.zenith,V),R.uniforms.zenith.value.copy(E.material.color),ui(I.color,Zi.sun,Er.sun,V),ui(C.color,Zi.sky,Er.sky,V),ui(C.groundColor,Zi.bounce,Er.bounce,V),I.intensity=me("sunPower"),C.intensity=me("ambient"),R.uniforms.blend.value=V,c.lamp.emissiveIntensity=me("lamp"),m.setNight(V),ge&&(ge.strength=.2+.16*V),{furnace:me("furnace"),focus:me("focus")}},js=new nt,cr=new Ln,ur=new B,ea=new B,ta=V=>{H.forEach(([me,K,Ye],Je)=>{for(let gt=0;gt<L;gt++){const _t=(V*.052+gt/L+Je*.137)%1,on=(.55+Math.sin(Math.min(_t*1.25,1)*Math.PI*.5)*(1-_t**4)*2.5)*(1-_t**3);ur.set(me+_t*_t*17+Math.sin(gt*2.4+V*.3)*_t,K+_t*11,Ye+Math.sin(gt*1.7)*_t*2),cr.setFromEuler(new fn(gt,V*.15+gt,0)),F.setMatrixAt(Je*L+gt,js.compose(ur,cr,ea.setScalar(on)))}}),F.instanceMatrix.needsUpdate=!0},na=V=>{let me=Ne>0?9:Math.random()<V*32?1:0;Ne>0&&(Ne-=V);for(let K=0;K<q;K++){const Ye=K*3;if(j[K]<=0){if(me--<=0){W[Ye+1]=-50;continue}const Je=Ne>0?1.7:1;j[K]=.7+Math.random()*1.1,W.set([1+(Math.random()-.5)*.7,1.7,2.8+Math.random()*.5],Ye),z.set([(Math.random()-.5)*6.5*Je,(3+Math.random()*6.5)*Je,(1.5+Math.random()*5)*Je],Ye)}j[K]-=V,z[Ye+1]-=11*V;for(let Je=0;Je<3;Je++)W[Ye+Je]+=z[Ye+Je]*V;W[Ye+1]<.2&&(j[K]=0)}X.attributes.position.needsUpdate=!0},hi=new Map,w=new ResizeObserver(V=>{for(const me of V)hi.set(me.target,me.borderBoxSize[0].inlineSize)}),G=new B,Q=()=>{if(se||ye)return;const V=n.labels();for(const me of Object.keys(_c)){const K=V[me];if(!K)continue;G.set(..._c[me]),G.project(a),G.z>1&&G.multiplyScalar(-1),hi.has(K)||(hi.set(K,K.offsetWidth),w.observe(K));const Ye=hi.get(K)/2+10,Je=Ft.clamp((G.x*.5+.5)*ve,Ye,ve-Ye),gt=(.5-G.y*.5)*he;K.style.transform=`translate(${Je.toFixed(1)}px, ${gt.toFixed(1)}px) translate(-50%, -100%)`}};let Z=performance.now(),Y=0,Ee=0,Ue=!1,be=null;const De=V=>{var Po,Do;if(!Fe)return;Ge=requestAnimationFrame(De);const me=(V-Z)/1e3;Z=V;const K=be?0:Math.min(me,.05);t||(Y+=K),Ee=me>.03&&me<.25?Ee+1:Math.max(0,Ee-.5),Ee>45&&Ie>.8&&(Ie=Math.max(.75,Ie*.78),Ee=0,N());const Ye=Et.to(xe?1:0,K),Je=jn(Ye),gt=se==null?void 0:se.section,_t=(se==null?void 0:se.index)??0;T.forEach((jt,nn)=>{const ei=gt==="experience"?_t===nn?1:0:Oe==="experience"&&!se?.7:.05+Ye*.12,hr=jt.to(ei,K);h.rings[nn].material.color.copy(e_).lerp(gc,hr).multiplyScalar(.8+hr*.2)}),J.forEach((jt,nn)=>{const ei=gt==="skills"?_t===nn?1:.1:Oe==="skills"&&!se?.8:.26+.12*Math.sin(Y*.8+nn*1.9),hr=Math.max(.02,jt.to(ei,K));f.gauges[nn].scale.y=hr,f.gauges[nn].material.color.copy(gc).multiplyScalar(.8+hr*.2)});const Bn=ye&&!se;Bn&&zr(K),ye&&d.update(K,x.ufoHovers());const on=x.update(Y,t?.05:K,se,Ye,ye?d:null);h.setLift(ye?d.lift:on),h.liftMat.color.set("#ffd58a").multiplyScalar(.9+Ye*.5);const dn=.5-.5*Math.cos(Y*.34);ye?h.skip.position.set(...d.trolley):h.skip.position.set(-14.1+10.3*dn,1.2+16.7*dn,2-1.5*dn);const lt=Bn&&((Po=d.action)==null?void 0:Po.kind)==="lift"?d.action:null;if(y=null,lt&&de){ke.setFromCamera(jg,a);const jt=v.find(ke);jt!==lt.floor&&(y=jt)}v.update(K,lt?y:ye&&d.area==="lift"?d.liftFloor:null,(lt==null?void 0:lt.floor)??null,Ye);const It=lt?{...lt,aimed:y}:Bn?d.action:null,Qt=JSON.stringify(It);Qt!==te&&(te=Qt,n.onAction(It)),He=Math.max(0,He-K*.45),p.wheels.rotation.z-=t?0:K*((gt==="contact"||Oe==="contact"?1.7:.55)+He*9);const St=Oe==="projects"&&!se&&!ye?Dn+1.2:Dn,Nt=qe.value;g.group.position.x=qe.to(St,K),g.animate(Y),g.group.position.y=Math.min(Math.abs(qe.value-Nt)*.06,.03)*Math.sin(Y*40),ta(Y+40),t||na(K),le.forEach((jt,nn)=>{const ei=Y*.09+nn*.13+nn%2*.05;jt.position.set(Math.cos(ei)*(20+nn*1.6)-2,26+nn*1.1+Math.sin(ei*3)*1.5,Math.sin(ei)*9-8),jt.rotation.set(0,-ei+Math.PI,0),jt.scale.set(.62,.62*(.4+Math.sin(Y*7+nn*2)),.62),jt.visible=Ye<.6});const kt=xc(ye?null:se),kr=Math.max(ve-ue.left-ue.right,120),fu=Math.max(he-ue.top-ue.bottom,120),Ro=2*Math.tan(Ft.degToRad(Cs/2)),Co=Math.max(kt.span[1]*he/fu,kt.span[0]*he/kr)/Ro,du=vi.front-22+(vi.right-7)*he/(Ro*(.5+Math.abs(ue.right-ue.left)/2/ve)*ve),pu=se&&!ye?Co:Math.min(Co*(ve<he?.78:1),du);if(!We.active){const jt=Math.exp(-K*(se?.9:.25));We.azimuth*=jt,We.elevation*=jt}const ia=t?0:1,mu=ia*.03*Math.sin(Y*.17),gu=pe.to(ia*k.x*.05,K),_u=oe.to(ia*k.y*.035,K),Hr=Se.azimuth.to(kt.azimuth,K)+Te.to(We.azimuth,K)+mu+gu,ra=Math.max(.015,Se.elevation.to(kt.elevation,K)+Ae.to(We.elevation,K)+_u),sa=Se.distance.to(pu,K),aa=Se.x.to(kt.target[0],K),oa=Se.y.to(kt.target[1],K),la=Se.z.to(kt.target[2],K);a.position.set(aa+sa*Math.sin(Hr)*Math.cos(ra),Math.max(1.2,oa+sa*Math.sin(ra)),la+sa*Math.cos(Hr)*Math.cos(ra)),a.lookAt(aa,oa,la);const bn=Qe.to(ye?1:0,K);bn>5e-4&&(P.position.copy(a.position),P.quaternion.copy(a.quaternion),d.see(a),a.position.lerpVectors(P.position,a.position,bn),a.quaternion.copy(P.quaternion.slerp(a.quaternion,bn))),b.front.visible=bn>.9,(Do=d.arm).visible&&(Do.visible=bn>.9),a.fov=Cs+((ve<he?82:64)*Ze-Cs)*bn,a.near=bn>.5?.12:1;const xu=Se.shiftX.to((ue.right-ue.left)/2/ve,K),vu=Se.shiftY.to((ue.bottom-ue.top)/2/he,K);a.setViewOffset(ve,he,xu*ve,vu*he,ve,he),a.updateMatrixWorld(),E.position.copy(a.position),b.faceCamera(bn>.5?d.look.yaw:Hr);const Mu=t?1:.86+.14*Math.sin(Y*9)*Math.sin(Y*5.3);D.intensity=Je.furnace*Mu*(1-.72*bn),ge&&(ge.strength*=1-.55*bn),ye?ie.set(d.x,d.y+4,d.z):ie.set(aa+Math.sin(Hr)*9+3,oa+4,la+9),O.position.lerp(ie,1-Math.exp(-K*4)),O.intensity=ye?Je.focus*.05:se?Je.focus:0,Q(),Ue=!Ue,r.shadowMap.needsUpdate=Ue,$?$.render(K):r.render(s,a),be&&(be.steady=me<.025?be.steady+1:0,(be.steady>=10||V-be.since>1200)&&(be.done(),be=null))},Ve=()=>{Z=performance.now(),Ge=requestAnimationFrame(De)};let $e=!1;const ct=()=>{cancelAnimationFrame(Ge),!document.hidden&&Fe&&!$e&&Ve()};if(jn(Et.value),a.position.set(0,40,200),a.lookAt(0,10,0),a.updateProjectionMatrix(),r.setRenderTarget(($==null?void 0:$.readBuffer)??null),o(.5),await r.compileAsync(s,a),o(.7),ge){const V=new Xo,me=new Nn(2,2);for(const K of[ge.materialHighPassFilter,...ge.separableBlurMaterials,ge.compositeMaterial])V.add(new wt(me,K));await r.compileAsync(V,a),me.dispose()}r.setRenderTarget(null);const Be=[];s.traverse(V=>{V.visible||Be.push(V)});for(const V of Be)V.visible=!0;const ot=[];s.traverse(V=>{V instanceof wt&&V.layers.test(a.layers)&&ot.push(V)});for(const V of ot)V.visible=!1;let Tt=performance.now();for(const[V,me]of ot.entries()){me.visible=!0;const K=me.frustumCulled;me.frustumCulled=!1,r.setRenderTarget(($==null?void 0:$.readBuffer)??null),r.render(s,a),me.frustumCulled=K,me.visible=!1,performance.now()-Tt>8&&(o(.7+.22*V/ot.length),await qn(),Tt=performance.now())}for(const V of ot)V.visible=!0;for(const V of Be)V.visible=!1;const vt=await u;if(vt&&(r.initTexture(Mc(vt)),R.uniforms[n.night?"day":"night"].value=vt),o(.95),r.setRenderTarget(null),$==null||$.render(0),await qn(),r.shadowMap.autoUpdate=!1,document.addEventListener("visibilitychange",ct),!document.hidden){const V=new Promise(me=>{be={since:performance.now(),steady:0,done:me}});Ve(),await V}return o(1),{setStop(V){((V==null?void 0:V.section)!==(se==null?void 0:se.section)||(V==null?void 0:V.index)!==(se==null?void 0:se.index))&&(We.azimuth=0,We.elevation=0,(V==null?void 0:V.section)==="experience"&&(Ne=.35),ye&&d.visit(V,Ke),Ke=!1),se&&!V&&(Rt=performance.now()),se=V,se||!ye?Ce():Ti()},setPlaying(V){V!==ye&&(ye=V,d.marker.visible=!1,d.arm.visible=!1,d.setInput(0,0,!1),V&&d.visit(se),V&&!se?ze():Ce(),We.azimuth=0,We.elevation=0,Me(null))},setInput(V,me,K,Ye=0){d.setInput(V,me,K,Ye),(V||me)&&Ti()},jump:d.jump,zoom(V){Ze=Ft.clamp(Ze*(1+V),.55,1.12)},act:Pe,setNight(V){xe=V},setLanguage(V){m.setLanguage(V),v.setLanguage(V)},setResting(V){V!==$e&&($e=V,ct())},setInsets(V){ue=V},celebrate(){He=1.6,Ne=1.6},stats:()=>({x:d.at.x,y:d.y,z:d.at.z,area:d.area,azimuth:d.look.yaw,calls:r.info.render.calls,triangles:r.info.render.triangles,pixelRatio:Ie}),dispose(){Fe=!1,cancelAnimationFrame(Ge),ne.disconnect(),w.disconnect(),document.removeEventListener("visibilitychange",ct),document.removeEventListener("pointerlockchange",wi),window.removeEventListener("keydown",Wt,!0),window.removeEventListener("keyup",Wt,!0),Ce(),e.removeEventListener("pointerdown",or),e.removeEventListener("pointermove",yn),e.removeEventListener("pointerup",Qn),e.removeEventListener("pointercancel",Qn),e.removeEventListener("lostpointercapture",Ai),e.removeEventListener("pointerleave",lr),s.traverse(V=>{(V instanceof wt||V instanceof ol)&&(V.geometry.dispose(),(Array.isArray(V.material)?V.material:[V.material]).forEach(me=>me.dispose()))}),$==null||$.dispose(),r.dispose()}}}export{r_ as createWorld};
