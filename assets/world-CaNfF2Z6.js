var hh=Object.defineProperty;var fh=(n,t,e)=>t in n?hh(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var ki=(n,t,e)=>fh(n,typeof t!="symbol"?t+"":t,e);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Uo="188";const mi="",He="srgb",sa="srgb-linear",ra="linear",ye="srgb";const gl="300 es";function dh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ph(){const n=aa("canvas");return n.style.display="block",n}const _l={};function oa(...n){const t="THREE."+n.shift();console.log(t,...n)}function cu(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function te(...n){n=cu(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ge(...n){n=cu(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function si(...n){const t=n.join(" ");t in _l||(_l[t]=!0,te(...n))}function mh(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const gh={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};class Ui{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xl=1234567;const Vs=Math.PI/180,Ks=180/Math.PI;function oi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function Oo(n,t){return(n%t+t)%t}function _h(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function xh(n,t,e){return n!==t?(e-n)/(t-n):0}function Ws(n,t,e){return(1-e)*n+e*t}function vh(n,t,e,i){return Ws(n,t,1-Math.exp(-e*i))}function Mh(n,t=1){return t-Math.abs(Oo(n,t*2)-t)}function Sh(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function yh(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function bh(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Eh(n,t){return n+Math.random()*(t-n)}function Th(n){return n*(.5-Math.random())}function wh(n){n!==void 0&&(xl=n);let t=xl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ah(n){return n*Vs}function Rh(n){return n*Ks}function Ch(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ph(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function la(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Dh(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),u=r((t+i)/2),l=a((t+i)/2),h=r((t-i)/2),f=a((t-i)/2),p=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*l,c*h,c*f,o*u);break;case"YZY":n.set(c*f,o*l,c*h,o*u);break;case"ZXZ":n.set(c*h,c*f,o*l,o*u);break;case"XZX":n.set(o*l,c*g,c*p,o*u);break;case"YXY":n.set(c*p,o*l,c*g,o*u);break;case"ZYZ":n.set(c*g,c*p,o*l,o*u);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xa(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bo(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;const e=xa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function zo(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;const e=xa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}const _e={DEG2RAD:Vs,RAD2DEG:Ks,generateUUID:oi,clamp:he,euclideanModulo:Oo,mapLinear:_h,inverseLerp:xh,lerp:Ws,damp:vh,pingpong:Mh,smoothstep:Sh,smootherstep:yh,randInt:bh,randFloat:Eh,randFloatSpread:Th,seededRandom:wh,degToRad:Ah,radToDeg:Rh,isPowerOfTwo:Ch,ceilPowerOfTwo:Ph,floorPowerOfTwo:la,setQuaternionFromProperEuler:Dh,normalize:zo,denormalize:Bo},il=class il{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};il.prototype.isVector2=!0;let ft=il;class sn{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],u=i[s+1],l=i[s+2],h=i[s+3],f=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(h!==_||c!==f||u!==p||l!==g){let d=c*f+u*p+l*g+h*_;d<0&&(f=-f,p=-p,g=-g,_=-_,d=-d);let m=1-o;if(d<.9995){const v=Math.acos(d),M=Math.sin(v);m=Math.sin(m*v)/M,o=Math.sin(o*v)/M,c=c*m+f*o,u=u*m+p*o,l=l*m+g*o,h=h*m+_*o}else{c=c*m+f*o,u=u*m+p*o,l=l*m+g*o,h=h*m+_*o;const v=1/Math.sqrt(c*c+u*u+l*l+h*h);c*=v,u*=v,l*=v,h*=v}}t[e]=c,t[e+1]=u,t[e+2]=l,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],c=i[s+1],u=i[s+2],l=i[s+3],h=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+l*h+c*p-u*f,t[e+1]=c*g+l*f+u*h-o*p,t[e+2]=u*g+l*p+o*f-c*h,t[e+3]=l*g-o*h-c*f-u*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,u=o(i/2),l=o(s/2),h=o(r/2),f=c(i/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*l*h+u*p*g,this._y=u*p*h-f*l*g,this._z=u*l*g+f*p*h,this._w=u*l*h-f*p*g;break;case"YXZ":this._x=f*l*h+u*p*g,this._y=u*p*h-f*l*g,this._z=u*l*g-f*p*h,this._w=u*l*h+f*p*g;break;case"ZXY":this._x=f*l*h-u*p*g,this._y=u*p*h+f*l*g,this._z=u*l*g+f*p*h,this._w=u*l*h-f*p*g;break;case"ZYX":this._x=f*l*h-u*p*g,this._y=u*p*h+f*l*g,this._z=u*l*g-f*p*h,this._w=u*l*h+f*p*g;break;case"YZX":this._x=f*l*h+u*p*g,this._y=u*p*h+f*l*g,this._z=u*l*g-f*p*h,this._w=u*l*h-f*p*g;break;case"XZY":this._x=f*l*h-u*p*g,this._y=u*p*h-f*l*g,this._z=u*l*g+f*p*h,this._w=u*l*h+f*p*g;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],u=e[2],l=e[6],h=e[10],f=i+o+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(l-c)*p,this._y=(r-u)*p,this._z=(a-s)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(l-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+u)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(r-u)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+l)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+u)/p,this._y=(c+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,u=e._z,l=e._w;return this._x=i*l+a*o+s*u-r*c,this._y=s*l+a*c+r*o-i*u,this._z=r*l+a*u+i*c-s*o,this._w=a*l-i*o-s*c-r*u,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){const u=Math.acos(o),l=Math.sin(u);c=Math.sin(c*u)/l,e=Math.sin(e*u)/l,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const sl=class sl{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,u=2*(a*s-o*i),l=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+c*u+a*h-o*l,this.y=i+c*l+o*u-r*h,this.z=s+c*h+r*l-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fa.copy(this).projectOnVector(t),this.sub(Fa)}reflect(t){return this.sub(Fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};sl.prototype.isVector3=!0;let O=sl;const Fa=new O,vl=new sn,rl=class rl{constructor(t,e,i,s,r,a,o,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,u)}set(t,e,i,s,r,a,o,c,u){const l=this.elements;return l[0]=t,l[1]=s,l[2]=o,l[3]=e,l[4]=r,l[5]=c,l[6]=i,l[7]=a,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],u=i[1],l=i[4],h=i[7],f=i[2],p=i[5],g=i[8],_=s[0],d=s[3],m=s[6],v=s[1],M=s[4],S=s[7],A=s[2],y=s[5],x=s[8];return r[0]=a*_+o*v+c*A,r[3]=a*d+o*M+c*y,r[6]=a*m+o*S+c*x,r[1]=u*_+l*v+h*A,r[4]=u*d+l*M+h*y,r[7]=u*m+l*S+h*x,r[2]=f*_+p*v+g*A,r[5]=f*d+p*M+g*y,r[8]=f*m+p*S+g*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],l=t[8];return e*a*l-e*o*u-i*r*l+i*o*c+s*r*u-s*a*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],l=t[8],h=l*a-o*u,f=o*c-l*r,p=u*r-a*c,g=e*h+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*u-l*i)*_,t[2]=(o*i-s*a)*_,t[3]=f*_,t[4]=(l*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(i*c-u*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const c=Math.cos(r),u=Math.sin(r);return this.set(i*c,i*u,-i*(c*a+u*o)+a+t,-s*u,s*c,-s*(-u*a+c*o)+o+e,0,0,1),this}scale(t,e){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ua.makeScale(t,e)),this}rotate(t){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ua.makeRotation(-t)),this}translate(t,e){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};rl.prototype.isMatrix3=!0;let ie=rl;const Ua=new ie,Ml=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sl=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lh(){const n={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[sa]:{primaries:t,whitePoint:i,transfer:ra,toXYZ:Ml,fromXYZ:Sl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:Ml,fromXYZ:Sl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),n}const de=Lh();function ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Hi;class Ih{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Hi===void 0&&(Hi=aa("canvas")),Hi.width=t.width,Hi.height=t.height;const s=Hi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Hi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=aa("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ai(e[i]/255)*255):e[i]=ai(e[i]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Nh=0;class Go{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oa(s[a].image)):r.push(Oa(s[a]))}else r=Oa(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Oa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ih.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}let Fh=0;const Ba=new O;class Ze extends Ui{constructor(t=Ze.DEFAULT_IMAGE,e=Ze.DEFAULT_MAPPING,i=1001,s=1001,r=1006,a=1008,o=1023,c=1009,u=Ze.DEFAULT_ANISOTROPY,l=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=oi(),this.name="",this.source=new Go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ba).x}get height(){return this.source.getSize(Ba).y}get depth(){return this.source.getSize(Ba).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=300;Ze.DEFAULT_ANISOTROPY=1;const al=class al{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=he(t.w,-1,1);this.w=2*Math.acos(e);const i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,u=c[0],l=c[4],h=c[8],f=c[1],p=c[5],g=c[9],_=c[2],d=c[6],m=c[10];if(Math.abs(l-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(l+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+d)<.1&&Math.abs(u+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(u+1)/2,S=(p+1)/2,A=(m+1)/2,y=(l+f)/4,x=(h+_)/4,E=(g+d)/4;return M>S&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=y/i,r=x/i):S>A?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=y/s,r=E/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=E/r),this.set(i,s,r,e),this}let v=Math.sqrt((d-g)*(d-g)+(h-_)*(h-_)+(f-l)*(f-l));return Math.abs(v)<.001&&(v=1),this.x=(d-g)/v,this.y=(h-_)/v,this.z=(f-l)/v,this.w=Math.acos((u+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};al.prototype.isVector4=!0;let De=al;class Uh extends Ui{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ze({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Go(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rn extends Uh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class uu extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Oh extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const _a=class _a{constructor(t,e,i,s,r,a,o,c,u,l,h,f,p,g,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,u,l,h,f,p,g,_,d)}set(t,e,i,s,r,a,o,c,u,l,h,f,p,g,_,d){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=u,m[6]=l,m[10]=h,m[14]=f,m[3]=p,m[7]=g,m[11]=_,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _a().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/Vi.setFromMatrixColumn(t,0).length(),r=1/Vi.setFromMatrixColumn(t,1).length(),a=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),u=Math.sin(s),l=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=a*l,p=a*h,g=o*l,_=o*h;e[0]=c*l,e[4]=-c*h,e[8]=u,e[1]=p+g*u,e[5]=f-_*u,e[9]=-o*c,e[2]=_-f*u,e[6]=g+p*u,e[10]=a*c}else if(t.order==="YXZ"){const f=c*l,p=c*h,g=u*l,_=u*h;e[0]=f+_*o,e[4]=g*o-p,e[8]=a*u,e[1]=a*h,e[5]=a*l,e[9]=-o,e[2]=p*o-g,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*l,p=c*h,g=u*l,_=u*h;e[0]=f-_*o,e[4]=-a*h,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*l,e[9]=_-f*o,e[2]=-a*u,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*l,p=a*h,g=o*l,_=o*h;e[0]=c*l,e[4]=g*u-p,e[8]=f*u+_,e[1]=c*h,e[5]=_*u+f,e[9]=p*u-g,e[2]=-u,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,p=a*u,g=o*c,_=o*u;e[0]=c*l,e[4]=_-f*h,e[8]=g*h+p,e[1]=h,e[5]=a*l,e[9]=-o*l,e[2]=-u*l,e[6]=p*h+g,e[10]=f-_*h}else if(t.order==="XZY"){const f=a*c,p=a*u,g=o*c,_=o*u;e[0]=c*l,e[4]=-h,e[8]=u*l,e[1]=f*h+_,e[5]=a*l,e[9]=p*h-g,e[2]=g*h-p,e[6]=o*l,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bh,t,zh)}lookAt(t,e,i){const s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ui.crossVectors(i,dn),ui.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ui.crossVectors(i,dn)),ui.normalize(),ur.crossVectors(dn,ui),s[0]=ui.x,s[4]=ur.x,s[8]=dn.x,s[1]=ui.y,s[5]=ur.y,s[9]=dn.y,s[2]=ui.z,s[6]=ur.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],u=i[12],l=i[1],h=i[5],f=i[9],p=i[13],g=i[2],_=i[6],d=i[10],m=i[14],v=i[3],M=i[7],S=i[11],A=i[15],y=s[0],x=s[4],E=s[8],L=s[12],b=s[1],P=s[5],I=s[9],C=s[13],N=s[2],F=s[6],X=s[10],D=s[14],G=s[3],W=s[7],J=s[11],H=s[15];return r[0]=a*y+o*b+c*N+u*G,r[4]=a*x+o*P+c*F+u*W,r[8]=a*E+o*I+c*X+u*J,r[12]=a*L+o*C+c*D+u*H,r[1]=l*y+h*b+f*N+p*G,r[5]=l*x+h*P+f*F+p*W,r[9]=l*E+h*I+f*X+p*J,r[13]=l*L+h*C+f*D+p*H,r[2]=g*y+_*b+d*N+m*G,r[6]=g*x+_*P+d*F+m*W,r[10]=g*E+_*I+d*X+m*J,r[14]=g*L+_*C+d*D+m*H,r[3]=v*y+M*b+S*N+A*G,r[7]=v*x+M*P+S*F+A*W,r[11]=v*E+M*I+S*X+A*J,r[15]=v*L+M*C+S*D+A*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],u=t[13],l=t[2],h=t[6],f=t[10],p=t[14],g=t[3],_=t[7],d=t[11],m=t[15],v=c*p-u*f,M=o*p-u*h,S=o*f-c*h,A=a*p-u*l,y=a*f-c*l,x=a*h-o*l;return e*(_*v-d*M+m*S)-i*(g*v-d*A+m*y)+s*(g*M-_*A+m*x)-r*(g*S-_*y+d*x)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],u=t[6],l=t[10];return e*(a*l-o*u)-i*(r*l-o*c)+s*(r*u-a*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],l=t[8],h=t[9],f=t[10],p=t[11],g=t[12],_=t[13],d=t[14],m=t[15],v=e*o-i*a,M=e*c-s*a,S=e*u-r*a,A=i*c-s*o,y=i*u-r*o,x=s*u-r*c,E=l*_-h*g,L=l*d-f*g,b=l*m-p*g,P=h*d-f*_,I=h*m-p*_,C=f*m-p*d,N=v*C-M*I+S*P+A*b-y*L+x*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/N;return t[0]=(o*C-c*I+u*P)*F,t[1]=(s*I-i*C-r*P)*F,t[2]=(_*x-d*y+m*A)*F,t[3]=(f*y-h*x-p*A)*F,t[4]=(c*b-a*C-u*L)*F,t[5]=(e*C-s*b+r*L)*F,t[6]=(d*S-g*x-m*M)*F,t[7]=(l*x-f*S+p*M)*F,t[8]=(a*I-o*b+u*E)*F,t[9]=(i*b-e*I-r*E)*F,t[10]=(g*y-_*S+m*v)*F,t[11]=(h*S-l*y-p*v)*F,t[12]=(o*L-a*P-c*E)*F,t[13]=(e*P-i*L+s*E)*F,t[14]=(_*M-g*A-d*v)*F,t[15]=(l*A-h*M+f*v)*F,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,u=r*a,l=r*o;return this.set(u*a+i,u*o-s*c,u*c+s*o,0,u*o+s*c,l*o+i,l*c-s*a,0,u*c-s*o,l*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,u=r+r,l=a+a,h=o+o,f=r*u,p=r*l,g=r*h,_=a*l,d=a*h,m=o*h,v=c*u,M=c*l,S=c*h,A=i.x,y=i.y,x=i.z;return s[0]=(1-(_+m))*A,s[1]=(p+S)*A,s[2]=(g-M)*A,s[3]=0,s[4]=(p-S)*y,s[5]=(1-(f+m))*y,s[6]=(d+v)*y,s[7]=0,s[8]=(g+M)*x,s[9]=(d-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Vi.set(s[0],s[1],s[2]).length();const o=Vi.set(s[4],s[5],s[6]).length(),c=Vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wn.copy(this);const u=1/a,l=1/o,h=1/c;return wn.elements[0]*=u,wn.elements[1]*=u,wn.elements[2]*=u,wn.elements[4]*=l,wn.elements[5]*=l,wn.elements[6]*=l,wn.elements[8]*=h,wn.elements[9]*=h,wn.elements[10]*=h,e.setFromRotationMatrix(wn),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=2e3,c=!1){const u=this.elements,l=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s);let g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===2e3)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===2001)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=2e3,c=!1){const u=this.elements,l=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s);let g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===2e3)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===2001)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=g,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};_a.prototype.isMatrix4=!0;let $t=_a;const Vi=new O,wn=new $t,Bh=new O(0,0,0),zh=new O(1,1,1),ui=new O,ur=new O,dn=new O,yl=new $t,bl=new sn;class Qe{constructor(t=0,e=0,i=0,s=Qe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],u=s[5],l=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-he(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,p),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return yl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bl.setFromEuler(this),this.setFromQuaternion(bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qe.DEFAULT_ORDER="XYZ";class ko{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gh=0;const El=new O,Wi=new sn,Yn=new $t,hr=new O,Ts=new O,kh=new O,Hh=new sn,Tl=new O(1,0,0),wl=new O(0,1,0),Al=new O(0,0,1),Rl={type:"added"},Vh={type:"removed"},Xi={type:"childadded",child:null},za={type:"childremoved",child:null};let Ga=!0,ka=!0;class an extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=an.DEFAULT_UP.clone();const t=new O,e=new Qe,i=new sn,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new ie}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=Ga,this.matrixWorldAutoUpdate=ka,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.premultiply(Wi),this}rotateX(t){return this.rotateOnAxis(Tl,t)}rotateY(t){return this.rotateOnAxis(wl,t)}rotateZ(t){return this.rotateOnAxis(Al,t)}translateOnAxis(t,e){return El.copy(t).applyQuaternion(this.quaternion),this.position.add(El.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tl,t)}translateY(t){return this.translateOnAxis(wl,t)}translateZ(t){return this.translateOnAxis(Al,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?hr.copy(t):hr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Ts,hr,this.up):Yn.lookAt(hr,Ts,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(Yn),this.quaternion.premultiply(Wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rl),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null):ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vh),za.child=t,this.dispatchEvent(za),za.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rl),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,t,kh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Hh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let u=0,l=c.length;u<l;u++){const h=c[u];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),u=a(t.textures),l=a(t.images),h=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),l.length>0&&(i.images=l),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const u in o){const l=o[u];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ga}static set DEFAULT_MATRIX_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ga=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ka}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ka=t}}an.DEFAULT_UP=new O(0,1,0);class ke extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wh={type:"move"};class Ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(const _ of t.hand.values()){const d=e.getJointPose(_,i),m=this._getHandJoint(u,_);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}const l=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=l.position.distanceTo(h.position),p=.02,g=.005;u.inputState.pinching&&f>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&f<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wh)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ke;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},bi={h:0,s:0,l:0};function Va(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Kt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=Oo(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Va(a,r,t+1/3),this.g=Va(a,r,t),this.b=Va(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function i(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){const i=hu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return de.workingToColorSpace(Je.copy(this),t),Math.round(he(Je.r*255,0,255))*65536+Math.round(he(Je.g*255,0,255))*256+Math.round(he(Je.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Je.copy(this),e);const i=Je.r,s=Je.g,r=Je.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,u;const l=(o+a)/2;if(o===a)c=0,u=0;else{const h=a-o;switch(u=l<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=u,t.l=l,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=He){de.workingToColorSpace(Je.copy(this),t);const e=Je.r,i=Je.g,s=Je.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(An),this.setHSL(An.h+t,An.s+e,An.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(An),t.getHSL(bi),An.s===0&&(An.h=bi.h),bi.s===0&&(bi.h=An.h);const i=Ws(An.h,bi.h,e),s=Ws(An.s,bi.s,e),r=Ws(An.l,bi.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new Kt;Kt.NAMES=hu;class Cl extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Rn=new O,Zn=new O,Wa=new O,Kn=new O,qi=new O,Yi=new O,Pl=new O,Xa=new O,qa=new O,Ya=new O,Za=new De,Ka=new De,Ja=new De;class ii{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Rn.subVectors(t,e),s.cross(Rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Rn.subVectors(s,e),Zn.subVectors(i,e),Wa.subVectors(t,e);const a=Rn.dot(Rn),o=Rn.dot(Zn),c=Rn.dot(Wa),u=Zn.dot(Zn),l=Zn.dot(Wa),h=a*u-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(u*c-o*l)*f,g=(a*l-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(a,Kn.y),c.addScaledVector(o,Kn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return Za.setScalar(0),Ka.setScalar(0),Ja.setScalar(0),Za.fromBufferAttribute(t,e),Ka.fromBufferAttribute(t,i),Ja.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Za,r.x),a.addScaledVector(Ka,r.y),a.addScaledVector(Ja,r.z),a}static isFrontFacing(t,e,i,s){return Rn.subVectors(i,e),Zn.subVectors(t,e),Rn.cross(Zn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Rn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ii.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ii.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return ii.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return ii.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ii.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;qi.subVectors(s,i),Yi.subVectors(r,i),Xa.subVectors(t,i);const c=qi.dot(Xa),u=Yi.dot(Xa);if(c<=0&&u<=0)return e.copy(i);qa.subVectors(t,s);const l=qi.dot(qa),h=Yi.dot(qa);if(l>=0&&h<=l)return e.copy(s);const f=c*h-l*u;if(f<=0&&c>=0&&l<=0&&c-l>0)return a=c/(c-l),e.copy(i).addScaledVector(qi,a);Ya.subVectors(t,r);const p=qi.dot(Ya),g=Yi.dot(Ya);if(g>=0&&p<=g)return e.copy(r);const _=p*u-c*g;if(_<=0&&u>=0&&g<=0)return o=u/(u-g),e.copy(i).addScaledVector(Yi,o);const d=l*g-p*h;if(d<=0&&h-l>=0&&p-g>=0)return Pl.subVectors(r,s),o=(h-l)/(h-l+(p-g)),e.copy(s).addScaledVector(Pl,o);const m=1/(d+_+f);return a=_*m,o=f*m,e.copy(i).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Oi{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fr.copy(i.boundingBox)),fr.applyMatrix4(t.matrixWorld),this.union(fr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ws),dr.subVectors(this.max,ws),Zi.subVectors(t.a,ws),Ki.subVectors(t.b,ws),Ji.subVectors(t.c,ws),!$a(Xh,Zi,Ki,Ji,dr)))return!1;hi.subVectors(Ki,Zi),fi.subVectors(Ji,Ki),Ei.subVectors(Zi,Ji);let e=[0,-hi.z,hi.y,0,-fi.z,fi.y,0,-Ei.z,Ei.y,hi.z,0,-hi.x,fi.z,0,-fi.x,Ei.z,0,-Ei.x,-hi.y,hi.x,0,-fi.y,fi.x,0,-Ei.y,Ei.x,0];return $a(e,Zi,Ki,Ji,dr)?(pr.crossVectors(hi,fi),e=[pr.x,pr.y,pr.z],$a(e,Zi,Ki,Ji,dr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Jn=[new O,new O,new O,new O,new O,new O,new O,new O],Cn=new O,fr=new Oi,Zi=new O,Ki=new O,Ji=new O,hi=new O,fi=new O,Ei=new O,ws=new O,dr=new O,pr=new O,Ti=new O,Xh=[1,0,0,0,1,0,0,0,1];function $a(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ti.fromArray(n,r);const o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),c=t.dot(Ti),u=e.dot(Ti),l=i.dot(Ti);if(Math.max(-Math.max(c,u,l),Math.min(c,u,l))>o)return!1}return!0}const Ge=new O,mr=new ft;let qh=0;class un extends Ui{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?xa(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)mr.fromBufferAttribute(this,e),mr.applyMatrix3(t),this.setXY(e,mr.x,mr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bo(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):zo(t,this.array)}}class fu extends un{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class du extends un{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ce extends un{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Yh=new Oi,As=new O,Qa=new O;class _s{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Yh.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);const e=As.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(As,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(Qa)),this.expandByPoint(As.copy(t.center).sub(Qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Zh=0;const _n=new $t,ja=new an,$i=new O,pn=new Oi,Rs=new Oi,Bn=new O,gr=new O,_r=new O;class Le extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dh(t)?du:fu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,i){return _n.makeTranslation(t,e,i),this.applyMatrix4(_n),this}scale(t,e,i){return _n.makeScale(t,e,i),this.applyMatrix4(_n),this}lookAt(t){return ja.lookAt(t),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(gr.addVectors(this.boundingBox.min,pn.min),_r.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(gr),this.boundingBox.expandByPoint(_r)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const i=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(gr.addVectors(pn.min,Rs.min),_r.addVectors(pn.max,Rs.max),pn.expandByPoint(gr),pn.expandByPoint(_r)):(pn.expandByPoint(Rs.min),pn.expandByPoint(Rs.max))}pn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Bn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Bn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let u=0,l=o.count;u<l;u++)Bn.fromBufferAttribute(o,u),c&&($i.fromBufferAttribute(t,u),Bn.add($i)),s=Math.max(s,i.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new un(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],u=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new O,c[L]=new O;const l=new O,h=new O,f=new O,p=new ft,g=new ft,_=new ft,d=new O,m=new O;function v(L,b,P){u[L]=u[b]=u[P]=1,l.fromBufferAttribute(i,L),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,P),p.fromBufferAttribute(r,L),g.fromBufferAttribute(r,b),_.fromBufferAttribute(r,P),h.sub(l),f.sub(l),g.sub(p),_.sub(p);const I=1/(g.x*_.y-_.x*g.y);isFinite(I)&&(d.copy(h).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(I),m.copy(f).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(I),o[L].add(d),o[b].add(d),o[P].add(d),c[L].add(m),c[b].add(m),c[P].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,b=M.length;L<b;++L){const P=M[L],I=P.start,C=P.count;for(let N=I,F=Math.min(t.count,I+C);N<F;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const S=new O,A=new O,y=new O,x=new O;function E(L){y.fromBufferAttribute(s,L),x.copy(y);const b=o[L];S.copy(b),S.sub(y.multiplyScalar(y.dot(b))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),A.crossVectors(x,b);const I=A.dot(c[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,I)}for(let L=0,b=i.count;L<b;++L)u[L]&&E(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new O,r=new O,a=new O,o=new O,c=new O,u=new O,l=new O,h=new O;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),_=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,d),l.subVectors(a,r),h.subVectors(s,r),l.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),u.fromBufferAttribute(i,d),o.add(l),c.add(l),u.add(l),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(d,u.x,u.y,u.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),l.subVectors(a,r),h.subVectors(s,r),l.cross(h),i.setXYZ(f+0,l.x,l.y,l.z),i.setXYZ(f+1,l.x,l.y,l.z),i.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Bn.fromBufferAttribute(t,e),Bn.normalize(),t.setXYZ(e,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function t(o,c){const u=o.array,l=o.itemSize,h=o.normalized,f=new u.constructor(c.length*l);let p=0,g=0;for(let _=0,d=c.length;_<d;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*l;for(let m=0;m<l;m++)f[g++]=u[p++]}return new un(f,l,h)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],u=t(c,i);e.setAttribute(o,u)}const r=this.morphAttributes;for(const o in r){const c=[],u=r[o];for(let l=0,h=u.length;l<h;l++){const f=u[l],p=t(f,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const u=a[o];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const u=i[c];t.data.attributes[c]=u.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],l=[];for(let h=0,f=u.length;h<f;h++){const p=u[h];l.push(p.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const u in s){const l=s[u];this.setAttribute(u,l.clone(e))}const r=t.morphAttributes;for(const u in r){const l=[],h=r[u];for(let f=0,p=h.length;f<p;f++)l.push(h[f].clone(e));this.morphAttributes[u]=l}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let u=0,l=a.length;u<l;u++){const h=a[u];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Dl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Dl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Dl(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=oi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const en=new O;class ca{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?xa(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ca(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bo(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):zo(t,this.data.array)}}const to=new O,Jh=new O,$h=new ie;class pi{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=to.subVectors(i,e).cross(Jh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(to),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||$h.getNormalMatrix(t),s=this.coplanarPoint(to).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Qh=0;class xi extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new pi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ft().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class To extends xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Qi;const Cs=new O,ji=new O,ts=new O,es=new ft,Ps=new ft,pu=new $t,xr=new O,Ds=new O,vr=new O,Ll=new ft,eo=new ft,Il=new ft;class Nl extends an{constructor(t=new To){if(super(),this.isSprite=!0,this.type="Sprite",Qi===void 0){Qi=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Kh(e,5);Qi.setIndex([0,1,2,0,2,3]),Qi.setAttribute("position",new ca(i,3,0,!1)),Qi.setAttribute("uv",new ca(i,2,3,!1))}this.geometry=Qi,this.material=t,this.center=new ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ji.setFromMatrixScale(this.matrixWorld),pu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ts.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ji.multiplyScalar(-ts.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Mr(xr.set(-.5,-.5,0),ts,a,ji,s,r),Mr(Ds.set(.5,-.5,0),ts,a,ji,s,r),Mr(vr.set(.5,.5,0),ts,a,ji,s,r),Ll.set(0,0),eo.set(1,0),Il.set(1,1);let o=t.ray.intersectTriangle(xr,Ds,vr,!1,Cs);if(o===null&&(Mr(Ds.set(-.5,.5,0),ts,a,ji,s,r),eo.set(0,1),o=t.ray.intersectTriangle(xr,vr,Ds,!1,Cs),o===null))return;const c=t.ray.origin.distanceTo(Cs);c<t.near||c>t.far||e.push({distance:c,point:Cs.clone(),uv:ii.getInterpolation(Cs,xr,Ds,vr,Ll,eo,Il,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function Mr(n,t,e,i,s,r){es.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ps.x=r*es.x-s*es.y,Ps.y=s*es.x+r*es.y):Ps.copy(es),n.copy(t),n.x+=Ps.x,n.y+=Ps.y,n.applyMatrix4(pu)}const $n=new O,no=new O,Sr=new O,yr=new O;class Ho{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){no.copy(t).add(e).multiplyScalar(.5),Sr.copy(e).sub(t).normalize(),yr.copy(this.origin).sub(no);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Sr),o=yr.dot(this.direction),c=-yr.dot(Sr),u=yr.lengthSq(),l=Math.abs(1-a*a);let h,f,p,g;if(l>0)if(h=a*c-o,f=a*o-c,g=r*l,h>=0)if(f>=-g)if(f<=g){const _=1/l;h*=_,f*=_,p=h*(h+a*f+2*o)+f*(a*h+f+2*c)+u}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+u;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+u;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+u):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+u):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+u);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(no).addScaledVector(Sr,f),p}intersectSphere(t,e){if(t.radius<0)return null;$n.subVectors(t.center,this.origin);const i=$n.dot(this.direction),s=$n.dot($n)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c;const u=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(t.min.x-f.x)*u,s=(t.max.x-f.x)*u):(i=(t.max.x-f.x)*u,s=(t.min.x-f.x)*u),l>=0?(r=(t.min.y-f.y)*l,a=(t.max.y-f.y)*l):(r=(t.max.y-f.y)*l,a=(t.min.y-f.y)*l),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,i,s,r){const a=this.origin,o=this.direction,c=o.x,u=o.y,l=o.z,h=t.x-a.x,f=t.y-a.y,p=t.z-a.z,g=e.x-a.x,_=e.y-a.y,d=e.z-a.z,m=i.x-a.x,v=i.y-a.y,M=i.z-a.z,S=Math.abs(c),A=Math.abs(u),y=Math.abs(l);let x,E,L,b,P,I,C,N,F,X,D,G;if(S>=A&&S>=y?(L=c,I=h,F=g,G=m,c>=0?(x=u,E=l,b=f,P=p,C=_,N=d,X=v,D=M):(x=l,E=u,b=p,P=f,C=d,N=_,X=M,D=v)):A>=y?(L=u,I=f,F=_,G=v,u>=0?(x=l,E=c,b=p,P=h,C=d,N=g,X=M,D=m):(x=c,E=l,b=h,P=p,C=g,N=d,X=m,D=M)):(L=l,I=p,F=d,G=M,l>=0?(x=c,E=u,b=h,P=f,C=g,N=_,X=m,D=v):(x=u,E=c,b=f,P=h,C=_,N=g,X=v,D=m)),L===0)return null;const W=x/L,J=E/L,H=1/L,rt=b-W*I,Et=P-J*I,q=C-W*F,mt=N-J*F,ht=X-W*G,Ot=D-J*G,Mt=ht*mt-Ot*q,kt=rt*Ot-Et*ht,dt=q*Et-mt*rt;if(s){if(Mt<0||kt<0||dt<0)return null}else if((Mt<0||kt<0||dt<0)&&(Mt>0||kt>0||dt>0))return null;const nt=Mt+kt+dt;if(nt===0)return null;const V=H*(Mt*I+kt*F+dt*G);return(nt>0?V<0:V>0)?null:this.at(V/nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yn extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fl=new $t,wi=new Ho,br=new _s,Ul=new O,Er=new O,Tr=new O,wr=new O,Ol=new O,Bl=new O,zl=new O,Ar=new ft,Rr=new ft,Cr=new ft,io=new De,Pr=new De,Gl=new O,Dr=new O;class Ee extends an{constructor(t=new Le,e=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);const c=this.morphTargetInfluences;if(a&&c){Pr.setScalar(0);for(let u=0,l=a.length;u<l;u++){const h=c[u];h!==0&&(io.fromBufferAttribute(a[u],e),o?Pr.addScaledVector(io,h):Pr.addScaledVector(io.sub(i),h))}i.add(Pr)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),br.copy(i.boundingSphere),br.applyMatrix4(r),wi.copy(t.ray).recast(t.near),!(br.containsPoint(wi.origin)===!1&&(wi.intersectSphere(br,Ul)===null||wi.origin.distanceToSquared(Ul)>(t.far-t.near)**2))&&(Fl.copy(r).invert(),wi.copy(t.ray).applyMatrix4(Fl),!(i.boundingBox!==null&&wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,wi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const d=f[g],m=a[d.materialIndex],v=Math.max(d.start,p.start),M=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let S=v,A=M;S<A;S+=3){const y=o.getX(S),x=o.getX(S+1),E=o.getX(S+2);s=Lr(this,m,t,i,u,l,h,y,x,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let d=g,m=_;d<m;d+=3){const v=o.getX(d),M=o.getX(d+1),S=o.getX(d+2);s=Lr(this,a,t,i,u,l,h,v,M,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const d=f[g],m=a[d.materialIndex],v=Math.max(d.start,p.start),M=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let S=v,A=M;S<A;S+=3){const y=S,x=S+1,E=S+2;s=Lr(this,m,t,i,u,l,h,y,x,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let d=g,m=_;d<m;d+=3){const v=d,M=d+1,S=d+2;s=Lr(this,a,t,i,u,l,h,v,M,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}}function jh(n,t,e,i,s,r,a,o){let c;if(t.side===1?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===0,o),c===null)return null;Dr.copy(o),Dr.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(Dr);return u<e.near||u>e.far?null:{distance:u,point:Dr.clone(),object:n}}function Lr(n,t,e,i,s,r,a,o,c,u){n.getVertexAttribute("position",o,Er),n.getVertexAttribute("position",c,Tr),n.getVertexAttribute("position",u,wr);const l=jh(n,t,e,i,Er,Tr,wr,Gl);if(l){const h=new O;ii.getBarycoord(Gl,Er,Tr,wr,h),s&&(n.getVertexAttribute("uv",o,Ar),n.getVertexAttribute("uv",c,Rr),n.getVertexAttribute("uv",u,Cr),l.uv=new ft().addScaledVector(Ar,h.x).addScaledVector(Rr,h.y).addScaledVector(Cr,h.z)),r&&(n.getVertexAttribute("uv1",o,Ar),n.getVertexAttribute("uv1",c,Rr),n.getVertexAttribute("uv1",u,Cr),l.uv1=new ft().addScaledVector(Ar,h.x).addScaledVector(Rr,h.y).addScaledVector(Cr,h.z)),a&&(n.getVertexAttribute("normal",o,Ol),n.getVertexAttribute("normal",c,Bl),n.getVertexAttribute("normal",u,zl),l.normal=new O().addScaledVector(Ol,h.x).addScaledVector(Bl,h.y).addScaledVector(zl,h.z),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));const f={a:o,b:c,c:u,normal:new O,materialIndex:0};ii.getNormal(Er,Tr,wr,f.normal),l.face=f,l.barycoord=h}return l}class mu extends Ze{constructor(t=null,e=1,i=1,s,r,a,o,c,u=1003,l=1003,h,f){super(null,a,o,c,u,l,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kl extends un{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ns=new $t,Hl=new $t,Ir=[],Vl=new Oi,tf=new $t,Ls=new Ee,Is=new _s;class er extends Ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,tf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ns),Vl.copy(t.boundingBox).applyMatrix4(ns),this.boundingBox.union(Vl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ns),Is.copy(t.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Is)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(i),t.ray.intersectsSphere(Is)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ns),Hl.multiplyMatrices(i,ns),Ls.matrixWorld=Hl,Ls.raycast(t,Ir);for(let a=0,o=Ir.length;a<o;a++){const c=Ir[a];c.instanceId=r,c.object=this,e.push(c)}Ir.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new kl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new mu(new Float32Array(s*this.count),s,this.count,1028,1015));const r=this.morphTexture.source.data.data;let a=0;for(let u=0;u<i.length;u++)a+=i[u];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Ai=new _s,ef=new ft(.5,.5),Nr=new O;class Js{constructor(t=new pi,e=new pi,i=new pi,s=new pi,r=new pi,a=new pi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=2e3,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],u=r[3],l=r[4],h=r[5],f=r[6],p=r[7],g=r[8],_=r[9],d=r[10],m=r[11],v=r[12],M=r[13],S=r[14],A=r[15];if(s[0].setComponents(u-a,p-l,m-g,A-v).normalize(),s[1].setComponents(u+a,p+l,m+g,A+v).normalize(),s[2].setComponents(u+o,p+h,m+_,A+M).normalize(),s[3].setComponents(u-o,p-h,m-_,A-M).normalize(),i)s[4].setComponents(c,f,d,S).normalize(),s[5].setComponents(u-c,p-f,m-d,A-S).normalize();else if(s[4].setComponents(u-c,p-f,m-d,A-S).normalize(),e===2e3)s[5].setComponents(u+c,p+f,m+d,A+S).normalize();else if(e===2001)s[5].setComponents(c,f,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){Ai.center.set(0,0,0);const e=ef.distanceTo(t.center);return Ai.radius=.7071067811865476+e,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Nr.x=s.normal.x>0?t.max.x:t.min.x,Nr.y=s.normal.y>0?t.max.y:t.min.y,Nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Wl=new $t;class Vo{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Wl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Js),i[s].setFromProjectionMatrix(Wl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Js),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new Vo().copy(this)}}class gu extends xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Xl=new $t,wo=new Ho,Fr=new _s,Ur=new O;class ql extends an{constructor(t=new Le,e=new gu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fr.copy(i.boundingSphere),Fr.applyMatrix4(s),Fr.radius+=r,t.ray.intersectsSphere(Fr)===!1)return;Xl.copy(s).invert(),wo.copy(t.ray).applyMatrix4(Xl);const o=r/s.getMaxScaleOnAxis(),c=o*o,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,_=p;g<_;g++){const d=u.getX(g);Ur.fromBufferAttribute(h,d),Yl(Ur,d,c,s,t,e,this)}}else{const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,_=p;g<_;g++)Ur.fromBufferAttribute(h,g),Yl(Ur,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Yl(n,t,e,i,s,r,a){const o=wo.distanceSqToPoint(n);if(o<e){const c=new O;wo.closestPointToPoint(n,c),c.applyMatrix4(i);const u=s.ray.origin.distanceTo(c);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class _u extends Ze{constructor(t=[],e=301,i,s,r,a,o,c,u,l){super(t,e,i,s,r,a,o,c,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class _i extends Ze{constructor(t,e,i,s,r,a,o,c,u){super(t,e,i,s,r,a,o,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ds extends Ze{constructor(t,e,i=1014,s,r,a,o=1003,c=1003,u,l=1026,h=1){if(l!==1026&&l!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,a,o,c,l,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Go(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class xu extends ds{constructor(t,e=1014,i=301,s,r,a=1003,o=1003,c,u=1026){const l={width:t,height:t,depth:1},h=[l,l,l,l,l,l];super(t,t,e,i,s,r,a,o,c,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class vu extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ln extends Le{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],u=[],l=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(h,2));function g(_,d,m,v,M,S,A,y,x,E,L){const b=S/x,P=A/E,I=S/2,C=A/2,N=y/2,F=x+1,X=E+1;let D=0,G=0;const W=new O;for(let J=0;J<X;J++){const H=J*P-C;for(let rt=0;rt<F;rt++){const Et=rt*b-I;W[_]=Et*v,W[d]=H*M,W[m]=N,u.push(W.x,W.y,W.z),W[_]=0,W[d]=0,W[m]=y>0?1:-1,l.push(W.x,W.y,W.z),h.push(rt/x),h.push(1-J/E),D+=1}}for(let J=0;J<E;J++)for(let H=0;H<x;H++){const rt=f+H+F*J,Et=f+H+F*(J+1),q=f+(H+1)+F*(J+1),mt=f+(H+1)+F*J;c.push(rt,Et,mt),c.push(Et,q,mt),G+=6}o.addGroup(p,G,L),p+=G,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Wo extends Le{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],u=[],l=e/2,h=Math.PI/2*t,f=e,p=2*h+f,g=i*2+r,_=s+1,d=new O,m=new O;for(let v=0;v<=g;v++){let M=0,S=0,A=0,y=0;if(v<=i){const L=v/i,b=L*Math.PI/2;S=-l-t*Math.cos(b),A=t*Math.sin(b),y=-t*Math.cos(b),M=L*h}else if(v<=i+r){const L=(v-i)/r;S=-l+L*e,A=t,y=0,M=h+L*f}else{const L=(v-i-r)/i,b=L*Math.PI/2;S=l+t*Math.sin(b),A=t*Math.cos(b),y=t*Math.sin(b),M=h+f+L*h}const x=Math.max(0,Math.min(1,M/p));let E=0;v===0?E=-.5/s:v===g&&(E=.5/s);for(let L=0;L<=s;L++){const b=L/s,P=b*Math.PI*2,I=Math.sin(P),C=Math.cos(P);m.x=-A*C,m.y=S,m.z=A*I,o.push(m.x,m.y,m.z),d.set(-A*C,y,A*I),d.normalize(),c.push(d.x,d.y,d.z),u.push(b+E,x)}if(v>0){const L=(v-1)*_;for(let b=0;b<s;b++){const P=L+b,I=L+b+1,C=v*_+b,N=v*_+b+1;a.push(P,I,C),a.push(I,N,C)}}}this.setIndex(a),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wo(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Vn extends Le{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const u=this;s=Math.floor(s),r=Math.floor(r);const l=[],h=[],f=[],p=[];let g=0;const _=[],d=i/2;let m=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(l),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(p,2));function v(){const S=new O,A=new O;let y=0;const x=(e-t)/i;for(let E=0;E<=r;E++){const L=[],b=E/r,P=b*(e-t)+t;for(let I=0;I<=s;I++){const C=I/s,N=C*c+o,F=Math.sin(N),X=Math.cos(N);A.x=P*F,A.y=-b*i+d,A.z=P*X,h.push(A.x,A.y,A.z),S.set(F,x,X).normalize(),f.push(S.x,S.y,S.z),p.push(C,1-b),L.push(g++)}_.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){const b=_[L][E],P=_[L+1][E],I=_[L+1][E+1],C=_[L][E+1];(t>0||L!==0)&&(l.push(b,P,C),y+=3),(e>0||L!==r-1)&&(l.push(P,I,C),y+=3)}u.addGroup(m,y,0),m+=y}function M(S){const A=g,y=new ft,x=new O;let E=0;const L=S===!0?t:e,b=S===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,d*b,0),f.push(0,b,0),p.push(.5,.5),g++;const P=g;for(let I=0;I<=s;I++){const N=I/s*c+o,F=Math.cos(N),X=Math.sin(N);x.x=L*X,x.y=d*b,x.z=L*F,h.push(x.x,x.y,x.z),f.push(0,b,0),y.x=F*.5+.5,y.y=X*.5*b+.5,p.push(y.x,y.y),g++}for(let I=0;I<s;I++){const C=A+I,N=P+I;S===!0?l.push(N,N+1,C):l.push(N+1,N,C),E+=3}u.addGroup(m,E,S===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ye extends Vn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ye(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xo extends Le{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),u(i),l(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const M=new O,S=new O,A=new O;for(let y=0;y<e.length;y+=3)p(e[y+0],M),p(e[y+1],S),p(e[y+2],A),c(M,S,A,v)}function c(v,M,S,A){const y=A+1,x=[];for(let E=0;E<=y;E++){x[E]=[];const L=v.clone().lerp(S,E/y),b=M.clone().lerp(S,E/y),P=y-E;for(let I=0;I<=P;I++)I===0&&E===y?x[E][I]=L:x[E][I]=L.clone().lerp(b,I/P)}for(let E=0;E<y;E++)for(let L=0;L<2*(y-E)-1;L++){const b=Math.floor(L/2);L%2===0?(f(x[E][b+1]),f(x[E+1][b]),f(x[E][b])):(f(x[E][b+1]),f(x[E+1][b+1]),f(x[E+1][b]))}}function u(v){const M=new O;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(v),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function l(){const v=new O;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];const S=d(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(S,1-A)}g(),h()}function h(){for(let v=0;v<a.length;v+=6){const M=a[v+0],S=a[v+2],A=a[v+4],y=Math.max(M,S,A),x=Math.min(M,S,A);y>.9&&x<.1&&(M<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,M){const S=v*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function g(){const v=new O,M=new O,S=new O,A=new O,y=new ft,x=new ft,E=new ft;for(let L=0,b=0;L<r.length;L+=9,b+=6){v.set(r[L+0],r[L+1],r[L+2]),M.set(r[L+3],r[L+4],r[L+5]),S.set(r[L+6],r[L+7],r[L+8]),y.set(a[b+0],a[b+1]),x.set(a[b+2],a[b+3]),E.set(a[b+4],a[b+5]),A.copy(v).add(M).add(S).divideScalar(3);const P=d(A);_(y,b+0,v,P),_(x,b+2,M,P),_(E,b+4,S,P)}}function _(v,M,S,A){A<0&&v.x===1&&(a[M]=v.x-1),S.x===0&&S.z===0&&(a[M]=A/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xo(t.vertices,t.indices,t.radius,t.detail)}}class Xn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,c=r-1,u;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),u=i[s]-a,u<0)o=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const l=i[s],f=i[s+1]-l,p=(a-l)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ft:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new O,s=[],r=[],a=[],o=new O,c=new $t;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let u=Number.MAX_VALUE;const l=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=u&&(u=l,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),f<=u&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(he(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(he(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class qo extends Xn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ft){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,p=u-this.aY;c=f*l-p*h+this.aX,u=f*h+p*l+this.aY}return i.set(c,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class nf extends qo{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Yo(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,u){s(a,o,u*(o-r),u*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,u,l,h){let f=(a-r)/u-(o-r)/(u+l)+(o-a)/l,p=(o-a)/l-(c-a)/(l+h)+(c-o)/h;f*=l,p*=l,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const Zl=new O,Kl=new O,so=new Yo,ro=new Yo,ao=new Yo;class va extends Xn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let u,l;this.closed||o>0?u=s[(o-1)%r]:(Kl.subVectors(s[0],s[1]).add(s[0]),u=Kl);const h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?l=s[(o+2)%r]:(Zl.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Zl),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(f),p),d=Math.pow(f.distanceToSquared(l),p);_<1e-4&&(_=1),g<1e-4&&(g=_),d<1e-4&&(d=_),so.initNonuniformCatmullRom(u.x,h.x,f.x,l.x,g,_,d),ro.initNonuniformCatmullRom(u.y,h.y,f.y,l.y,g,_,d),ao.initNonuniformCatmullRom(u.z,h.z,f.z,l.z,g,_,d)}else this.curveType==="catmullrom"&&(so.initCatmullRom(u.x,h.x,f.x,l.x,this.tension),ro.initCatmullRom(u.y,h.y,f.y,l.y,this.tension),ao.initCatmullRom(u.z,h.z,f.z,l.z,this.tension));return i.set(so.calc(c),ro.calc(c),ao.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Jl(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function sf(n,t){const e=1-n;return e*e*t}function rf(n,t){return 2*(1-n)*n*t}function af(n,t){return n*n*t}function Xs(n,t,e,i){return sf(n,t)+rf(n,e)+af(n,i)}function of(n,t){const e=1-n;return e*e*e*t}function lf(n,t){const e=1-n;return 3*e*e*n*t}function cf(n,t){return 3*(1-n)*n*n*t}function uf(n,t){return n*n*n*t}function qs(n,t,e,i,s){return of(n,t)+lf(n,e)+cf(n,i)+uf(n,s)}class Mu extends Xn{constructor(t=new ft,e=new ft,i=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ft){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(qs(t,s.x,r.x,a.x,o.x),qs(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hf extends Xn{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(qs(t,s.x,r.x,a.x,o.x),qs(t,s.y,r.y,a.y,o.y),qs(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Su extends Xn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ff extends Xn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yu extends Xn{constructor(t=new ft,e=new ft,i=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ft){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Xs(t,s.x,r.x,a.x),Xs(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bu extends Xn{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Xs(t,s.x,r.x,a.x),Xs(t,s.y,r.y,a.y),Xs(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eu extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],u=s[a],l=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Jl(o,c.x,u.x,l.x,h.x),Jl(o,c.y,u.y,l.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ft().fromArray(s))}return this}}var ua=Object.freeze({__proto__:null,ArcCurve:nf,CatmullRomCurve3:va,CubicBezierCurve:Mu,CubicBezierCurve3:hf,EllipseCurve:qo,LineCurve:Su,LineCurve3:ff,QuadraticBezierCurve:yu,QuadraticBezierCurve3:bu,SplineCurve:Eu});class df extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ua[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),u=c===0?0:1-a/c;return o.getPointAt(u,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let u=0;u<c.length;u++){const l=c[u];i&&i.equals(l)||(e.push(l),i=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new ua[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class $l extends df{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Su(this.currentPoint.clone(),new ft(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new yu(this.currentPoint.clone(),new ft(t,e),new ft(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){const o=new Mu(this.currentPoint.clone(),new ft(t,e),new ft(i,s),new ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Eu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){const u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+u,e+l,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){const u=new qo(t,e,i,s,r,a,o,c);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Zo extends $l{constructor(t){super(t),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new $l().fromJSON(s))}return this}}function pf(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Tu(n,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,u;if(i&&(r=vf(n,t,r,e)),n.length>80*e){o=n[0],c=n[1];let l=o,h=c;for(let f=e;f<s;f+=e){const p=n[f],g=n[f+1];p<o&&(o=p),g<c&&(c=g),p>l&&(l=p),g>h&&(h=g)}u=Math.max(l-o,h-c),u=u!==0?32767/u:0}return $s(r,a,e,o,c,u,0),a}function Tu(n,t,e,i,s){let r;if(s===Pf(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Ql(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Ql(a/i|0,n[a],n[a+1],r);return r&&ps(r,r.next)&&(js(r),r=r.next),r}function Ni(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ps(e,e.next)||Ne(e.prev,e,e.next)===0)){if(js(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function $s(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Ef(n,i,s,r);let o=n;for(;n.prev!==n.next;){const c=n.prev,u=n.next;if(r?gf(n,i,s,r):mf(n)){t.push(c.i,n.i,u.i),js(n),n=u.next,o=u.next;continue}if(n=u,n===o){a?a===1?(n=_f(Ni(n),t),$s(n,t,e,i,s,r,2)):a===2&&xf(n,t,e,i,s,r):$s(Ni(n),t,e,i,s,r,1);break}}}function mf(n){const t=n.prev,e=n,i=n.next;if(Ne(t,e,i)>=0)return!1;const s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,u=i.y,l=Math.min(s,r,a),h=Math.min(o,c,u),f=Math.max(s,r,a),p=Math.max(o,c,u);let g=i.next;for(;g!==t;){if(g.x>=l&&g.x<=f&&g.y>=h&&g.y<=p&&Gs(s,o,r,c,a,u,g.x,g.y)&&Ne(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function gf(n,t,e,i){const s=n.prev,r=n,a=n.next;if(Ne(s,r,a)>=0)return!1;const o=s.x,c=r.x,u=a.x,l=s.y,h=r.y,f=a.y,p=Math.min(o,c,u),g=Math.min(l,h,f),_=Math.max(o,c,u),d=Math.max(l,h,f),m=Ao(p,g,t,e,i),v=Ao(_,d,t,e,i);let M=n.prevZ,S=n.nextZ;for(;M&&M.z>=m&&S&&S.z<=v;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=d&&M!==s&&M!==a&&Gs(o,l,c,h,u,f,M.x,M.y)&&Ne(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=p&&S.x<=_&&S.y>=g&&S.y<=d&&S!==s&&S!==a&&Gs(o,l,c,h,u,f,S.x,S.y)&&Ne(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=m;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=d&&M!==s&&M!==a&&Gs(o,l,c,h,u,f,M.x,M.y)&&Ne(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=v;){if(S.x>=p&&S.x<=_&&S.y>=g&&S.y<=d&&S!==s&&S!==a&&Gs(o,l,c,h,u,f,S.x,S.y)&&Ne(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function _f(n,t){let e=n;do{const i=e.prev,s=e.next.next;!ps(i,s)&&Au(i,e,e.next,s)&&Qs(i,s)&&Qs(s,i)&&(t.push(i.i,e.i,s.i),js(e),js(e.next),e=n=s),e=e.next}while(e!==n);return Ni(e)}function xf(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Af(a,o)){let c=Ru(a,o);a=Ni(a,a.next),c=Ni(c,c.next),$s(a,t,e,i,s,r,0),$s(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function vf(n,t,e,i){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,u=Tu(n,o,c,i,!1);u===u.next&&(u.steiner=!0),s.push(wf(u))}s.sort(Mf);for(let r=0;r<s.length;r++)e=Sf(s[r],e);return e}function Mf(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Sf(n,t){const e=yf(n,t);if(!e)return t;const i=Ru(e,n);return Ni(i,i.next),Ni(e,e.next)}function yf(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,a;if(ps(n,e))return e;do{if(ps(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===i))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,u=a.y;let l=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&wu(s<u?i:r,s,c,u,s<u?r:i,s,e.x,e.y)){const h=Math.abs(s-e.y)/(i-e.x);Qs(e,n)&&(h<l||h===l&&(e.x>a.x||e.x===a.x&&bf(a,e)))&&(a=e,l=h)}e=e.next}while(e!==o);return a}function bf(n,t){return Ne(n.prev,n,t.prev)<0&&Ne(t.next,n,n.next)<0}function Ef(n,t,e,i){let s=n;do s.z===0&&(s.z=Ao(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Tf(s)}function Tf(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let u=0;u<e&&(o++,a=a.nextZ,!!a);u++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Ao(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function wf(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function wu(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Gs(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&wu(n,t,e,i,s,r,a,o)}function Af(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Rf(n,t)&&(Qs(n,t)&&Qs(t,n)&&Cf(n,t)&&(Ne(n.prev,n,t.prev)||Ne(n,t.prev,t))||ps(n,t)&&Ne(n.prev,n,n.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ps(n,t){return n.x===t.x&&n.y===t.y}function Au(n,t,e,i){const s=Br(Ne(n,t,e)),r=Br(Ne(n,t,i)),a=Br(Ne(e,i,n)),o=Br(Ne(e,i,t));return!!(s!==r&&a!==o||s===0&&Or(n,e,t)||r===0&&Or(n,i,t)||a===0&&Or(e,n,i)||o===0&&Or(e,t,i))}function Or(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Br(n){return n>0?1:n<0?-1:0}function Rf(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Au(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Qs(n,t){return Ne(n.prev,n,n.next)<0?Ne(n,t,n.next)>=0&&Ne(n,n.prev,t)>=0:Ne(n,t,n.prev)<0||Ne(n,n.next,t)<0}function Cf(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ru(n,t){const e=Ro(n.i,n.x,n.y),i=Ro(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ql(n,t,e,i){const s=Ro(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function js(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ro(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pf(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Df{static triangulate(t,e,i=2){return pf(t,e,i)}}class hs{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return hs.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];jl(t),tc(i,t);let a=t.length;e.forEach(jl);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,tc(i,e[c]);const o=Df.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function jl(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function tc(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Ma extends Le{constructor(t=new Zo([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const u=t[o];a(u)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function a(o){const c=[],u=e.curveSegments!==void 0?e.curveSegments:12,l=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Lf;let M,S=!1,A,y,x,E;if(m){M=m.getSpacedPoints(l),S=!0,f=!1;const B=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(l,B),y=new O,x=new O,E=new O}f||(d=0,p=0,g=0,_=0);const L=o.extractPoints(u);let b=L.shape;const P=L.holes;!hs.isClockWise(b)&&(b=b.reverse());for(let B=0,et=P.length;B<et;B++){const Q=P[B];hs.isClockWise(Q)&&(P[B]=Q.reverse())}function C(B){const Q=10000000000000001e-36;let ot=B[0];for(let st=1;st<=B.length;st++){const Gt=st%B.length,St=B[Gt],Ft=St.x-ot.x,Vt=St.y-ot.y,Jt=Ft*Ft+Vt*Vt,z=Math.max(Math.abs(St.x),Math.abs(St.y),Math.abs(ot.x),Math.abs(ot.y)),xe=Q*z*z;if(Jt<=xe){B.splice(Gt,1),st--;continue}ot=St}}C(b),P.forEach(C);const N=P.length,F=b;for(let B=0;B<N;B++){const et=P[B];b=b.concat(et)}function X(B,et,Q){return et||ge("ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(et,Q)}const D=b.length;function G(B,et,Q){let ot,st,Gt;const St=B.x-et.x,Ft=B.y-et.y,Vt=Q.x-B.x,Jt=Q.y-B.y,z=St*St+Ft*Ft,xe=St*Jt-Ft*Vt;if(Math.abs(xe)>Number.EPSILON){const Dt=Math.sqrt(z),se=Math.sqrt(Vt*Vt+Jt*Jt),gt=et.x-Ft/Dt,oe=et.y+St/Dt,Yt=Q.x-Jt/se,Ct=Q.y+Vt/se,R=((Yt-gt)*Jt-(Ct-oe)*Vt)/(St*Jt-Ft*Vt);ot=gt+St*R-B.x,st=oe+Ft*R-B.y;const T=ot*ot+st*st;if(T<=2)return new ft(ot,st);Gt=Math.sqrt(T/2)}else{let Dt=!1;St>Number.EPSILON?Vt>Number.EPSILON&&(Dt=!0):St<-Number.EPSILON?Vt<-Number.EPSILON&&(Dt=!0):Math.sign(Ft)===Math.sign(Jt)&&(Dt=!0),Dt?(ot=-Ft,st=St,Gt=Math.sqrt(z)):(ot=St,st=Ft,Gt=Math.sqrt(z/2))}return new ft(ot/Gt,st/Gt)}const W=[];for(let B=0,et=F.length,Q=et-1,ot=B+1;B<et;B++,Q++,ot++)Q===et&&(Q=0),ot===et&&(ot=0),W[B]=G(F[B],F[Q],F[ot]);const J=[];let H,rt=W.concat();for(let B=0,et=N;B<et;B++){const Q=P[B];H=[];for(let ot=0,st=Q.length,Gt=st-1,St=ot+1;ot<st;ot++,Gt++,St++)Gt===st&&(Gt=0),St===st&&(St=0),H[ot]=G(Q[ot],Q[Gt],Q[St]);J.push(H),rt=rt.concat(H)}let Et;if(d===0)Et=hs.triangulateShape(F,P);else{const B=[],et=[];for(let Q=0;Q<d;Q++){const ot=Q/d,st=p*Math.cos(ot*Math.PI/2),Gt=g*Math.sin(ot*Math.PI/2)+_;for(let St=0,Ft=F.length;St<Ft;St++){const Vt=X(F[St],W[St],Gt);kt(Vt.x,Vt.y,-st),ot===0&&B.push(Vt)}for(let St=0,Ft=N;St<Ft;St++){const Vt=P[St];H=J[St];const Jt=[];for(let z=0,xe=Vt.length;z<xe;z++){const Dt=X(Vt[z],H[z],Gt);kt(Dt.x,Dt.y,-st),ot===0&&Jt.push(Dt)}ot===0&&et.push(Jt)}}Et=hs.triangulateShape(B,et)}const q=Et.length,mt=g+_;for(let B=0;B<D;B++){const et=f?X(b[B],rt[B],mt):b[B];S?(x.copy(A.normals[0]).multiplyScalar(et.x),y.copy(A.binormals[0]).multiplyScalar(et.y),E.copy(M[0]).add(x).add(y),kt(E.x,E.y,E.z)):kt(et.x,et.y,0)}for(let B=1;B<=l;B++)for(let et=0;et<D;et++){const Q=f?X(b[et],rt[et],mt):b[et];S?(x.copy(A.normals[B]).multiplyScalar(Q.x),y.copy(A.binormals[B]).multiplyScalar(Q.y),E.copy(M[B]).add(x).add(y),kt(E.x,E.y,E.z)):kt(Q.x,Q.y,h/l*B)}for(let B=d-1;B>=0;B--){const et=B/d,Q=p*Math.cos(et*Math.PI/2),ot=g*Math.sin(et*Math.PI/2)+_;for(let st=0,Gt=F.length;st<Gt;st++){const St=X(F[st],W[st],ot);kt(St.x,St.y,h+Q)}for(let st=0,Gt=P.length;st<Gt;st++){const St=P[st];H=J[st];for(let Ft=0,Vt=St.length;Ft<Vt;Ft++){const Jt=X(St[Ft],H[Ft],ot);S?kt(Jt.x,Jt.y+M[l-1].y,M[l-1].x+Q):kt(Jt.x,Jt.y,h+Q)}}}ht(),Ot();function ht(){const B=s.length/3;if(f){let et=0,Q=D*et;for(let ot=0;ot<q;ot++){const st=Et[ot];dt(st[2]+Q,st[1]+Q,st[0]+Q)}et=l+d*2,Q=D*et;for(let ot=0;ot<q;ot++){const st=Et[ot];dt(st[0]+Q,st[1]+Q,st[2]+Q)}}else{for(let et=0;et<q;et++){const Q=Et[et];dt(Q[2],Q[1],Q[0])}for(let et=0;et<q;et++){const Q=Et[et];dt(Q[0]+D*l,Q[1]+D*l,Q[2]+D*l)}}i.addGroup(B,s.length/3-B,0)}function Ot(){const B=s.length/3;let et=0;Mt(F,et),et+=F.length;for(let Q=0,ot=P.length;Q<ot;Q++){const st=P[Q];Mt(st,et),et+=st.length}i.addGroup(B,s.length/3-B,1)}function Mt(B,et){let Q=B.length;for(;--Q>=0;){const ot=Q;let st=Q-1;st<0&&(st=B.length-1);for(let Gt=0,St=l+d*2;Gt<St;Gt++){const Ft=D*Gt,Vt=D*(Gt+1),Jt=et+ot+Ft,z=et+st+Ft,xe=et+st+Vt,Dt=et+ot+Vt;nt(Jt,z,xe,Dt)}}}function kt(B,et,Q){c.push(B),c.push(et),c.push(Q)}function dt(B,et,Q){V(B),V(et),V(Q);const ot=s.length/3,st=v.generateTopUV(i,s,ot-3,ot-2,ot-1);at(st[0]),at(st[1]),at(st[2])}function nt(B,et,Q,ot){V(B),V(et),V(ot),V(et),V(Q),V(ot);const st=s.length/3,Gt=v.generateSideWallUV(i,s,st-6,st-3,st-2,st-1);at(Gt[0]),at(Gt[1]),at(Gt[3]),at(Gt[1]),at(Gt[2]),at(Gt[3])}function V(B){s.push(c[B*3+0]),s.push(c[B*3+1]),s.push(c[B*3+2])}function at(B){r.push(B.x),r.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return If(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];i.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ua[s.type]().fromJSON(s)),new Ma(i,t.options)}}const Lf={generateTopUV:function(n,t,e,i,s){const r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],u=t[s*3],l=t[s*3+1];return[new ft(r,a),new ft(o,c),new ft(u,l)]},generateSideWallUV:function(n,t,e,i,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],u=t[i*3],l=t[i*3+1],h=t[i*3+2],f=t[s*3],p=t[s*3+1],g=t[s*3+2],_=t[r*3],d=t[r*3+1],m=t[r*3+2];return Math.abs(o-l)<Math.abs(a-u)?[new ft(a,1-c),new ft(u,1-h),new ft(f,1-g),new ft(_,1-m)]:[new ft(o,1-c),new ft(l,1-h),new ft(p,1-g),new ft(d,1-m)]}};function If(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Fn extends Xo{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fn(t.radius,t.detail)}}class Ko extends Le{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],u=[],l=1/e,h=new O,f=new ft,p=new O,g=new O,_=new O;let d=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:d=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-d,p.z=m*0,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:d=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-d,p.z=m*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(g)}for(let v=0;v<=e;v++){const M=i+v*l*s,S=Math.sin(M),A=Math.cos(M);for(let y=0;y<=t.length-1;y++){h.x=t[y].x*S,h.y=t[y].y,h.z=t[y].x*A,a.push(h.x,h.y,h.z),f.x=v/e,f.y=y/(t.length-1),o.push(f.x,f.y);const x=c[3*y+0]*S,E=c[3*y+1],L=c[3*y+0]*A;u.push(x,E,L)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){const S=M+v*t.length,A=S,y=S+t.length,x=S+t.length+1,E=S+1;r.push(A,y,E),r.push(x,E,y)}this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("uv",new ce(o,2)),this.setAttribute("normal",new ce(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ko(t.points,t.segments,t.phiStart,t.phiLength)}}class bn extends Le{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),u=o+1,l=c+1,h=t/o,f=e/c,p=[],g=[],_=[],d=[];for(let m=0;m<l;m++){const v=m*f-a;for(let M=0;M<u;M++){const S=M*h-r;g.push(S,-v,0),_.push(0,0,1),d.push(M/o),d.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){const M=v+u*m,S=v+u*(m+1),A=v+1+u*(m+1),y=v+1+u*m;p.push(M,S,y),p.push(S,A,y)}this.setIndex(p),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ae extends Le{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let u=0;const l=[],h=new O,f=new O,p=[],g=[],_=[],d=[];for(let m=0;m<=i;m++){const v=[],M=m/i,S=a+M*o,A=t*Math.cos(S),y=Math.sqrt(t*t-A*A);let x=0;m===0&&a===0?x=.5/e:m===i&&c===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){const L=E/e,b=s+L*r;h.x=-y*Math.cos(b),h.y=A,h.z=y*Math.sin(b),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),d.push(L+x,1-M),v.push(u++)}l.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){const M=l[m][v+1],S=l[m][v],A=l[m+1][v],y=l[m+1][v+1];(m!==0||a>0)&&p.push(M,S,y),(m!==i-1||c<Math.PI)&&p.push(S,A,y)}this.setIndex(p),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class In extends Le{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const c=[],u=[],l=[],h=[],f=new O,p=new O,g=new O;for(let _=0;_<=i;_++){const d=a+_/i*o;for(let m=0;m<=s;m++){const v=m/s*r;p.x=(t+e*Math.cos(d))*Math.cos(v),p.y=(t+e*Math.cos(d))*Math.sin(v),p.z=e*Math.sin(d),u.push(p.x,p.y,p.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),g.subVectors(p,f).normalize(),l.push(g.x,g.y,g.z),h.push(m/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let d=1;d<=s;d++){const m=(s+1)*_+d-1,v=(s+1)*(_-1)+d-1,M=(s+1)*(_-1)+d,S=(s+1)*_+d;c.push(m,v,S),c.push(v,M,S)}this.setIndex(c),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Jo extends Le{constructor(t=new bu(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new O,c=new O,u=new ft;let l=new O;const h=[],f=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(p,2));function _(){for(let M=0;M<e;M++)d(M);d(r===!1?e:0),v(),m()}function d(M){l=t.getPointAt(M/e,l);const S=a.normals[M],A=a.binormals[M];for(let y=0;y<=s;y++){const x=y/s*Math.PI*2,E=Math.sin(x),L=-Math.cos(x);c.x=L*S.x+E*A.x,c.y=L*S.y+E*A.y,c.z=L*S.z+E*A.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=l.x+i*c.x,o.y=l.y+i*c.y,o.z=l.z+i*c.z,h.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=e;M++)for(let S=1;S<=s;S++){const A=(s+1)*(M-1)+(S-1),y=(s+1)*M+(S-1),x=(s+1)*M+S,E=(s+1)*(M-1)+S;g.push(A,y,E),g.push(y,x,E)}}function v(){for(let M=0;M<=e;M++)for(let S=0;S<=s;S++)u.x=M/e,u.y=S/s,p.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Jo(new ua[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function ms(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(ec(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(ec(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function nn(n){const t={};for(let e=0;e<n.length;e++){const i=ms(n[e]);for(const s in i)t[s]=i[s]}return t}function ec(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Nf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Cu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const tr={clone:ms,merge:nn};var Ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cn extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ff,this.fragmentShader=Uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=Nf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new De().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[i].value=new $t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Pu extends cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Li extends xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class nc extends xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Of extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Bf extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const zr={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(ic(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!ic(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function ic(n){try{const t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class zf{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,c;const u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,h){return u.push(l,h),this},this.removeHandler=function(l){const h=u.indexOf(l);return h!==-1&&u.splice(h,2),this},this.getHandler=function(l){for(let h=0,f=u.length;h<f;h+=2){const p=u[h],g=u[h+1];if(p.global&&(p.lastIndex=0),p.test(l))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Gf=new zf;class Du{constructor(t){this.manager=t!==void 0?t:Gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Du.DEFAULT_MATERIAL_NAME="__DEFAULT";class $o extends an{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class kf extends $o{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const oo=new $t,sc=new O,rc=new O;class Lu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;sc.setFromMatrixPosition(t.matrixWorld),e.position.copy(sc),rc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){oo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(oo,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===2001||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),e.multiply(oo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Gr=new O,kr=new sn,zn=new O;class Iu extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Gr,kr,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,kr,zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){const s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Gr,kr,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,kr,zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const di=new O,ac=new ft,oc=new ft;class Sn extends Iu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,ac,oc),e.subVectors(oc,ac)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Vs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/u,s*=a.width/c,i*=a.height/u}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Hf extends Lu{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}}class lc extends $o{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Hf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Qo extends Iu{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Vf extends Lu{constructor(){super(new Qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wf extends $o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Vf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const lo=new WeakMap;class Xf extends Du{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&te("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&te("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=zr.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(u=>{lo.has(a)===!0?(s&&s(lo.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(u),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(t,o).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(u){return zr.add(`image-bitmap:${t}`,u),e&&e(u),r.manager.itemEnd(t),u}).catch(function(u){s&&s(u),lo.set(c,u),zr.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});zr.add(`image-bitmap:${t}`,c),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const is=-90,ss=1;class jo extends an{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(is,ss,t,e);s.layers=this.layers,this.add(s);const r=new Sn(is,ss,t,e);r.layers=this.layers,this.add(r);const a=new Sn(is,ss,t,e);a.layers=this.layers,this.add(a);const o=new Sn(is,ss,t,e);o.layers=this.layers,this.add(o);const c=new Sn(is,ss,t,e);c.layers=this.layers,this.add(c);const u=new Sn(is,ss,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(const u of e)this.remove(u);if(t===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,u,l]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(h,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class qf extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Yf{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Zf.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Zf(){this._document.hidden===!1&&this.reset()}const cc=new $t;class Kf{constructor(t,e,i=0,s=1/0){this.ray=new Ho(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ko,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ge("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cc),this}intersectObject(t,e=!0,i=[]){return Co(t,this,i,e),i.sort(uc),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Co(t[s],this,i,e);return i.sort(uc),i}}function uc(n,t){return n.distance-t.distance}function Co(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Co(r[a],t,e,!0)}}const ol=class ol{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){const r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};ol.prototype.isMatrix2=!0;let hc=ol;function fc(n,t,e,i){const s=Jf(i);switch(e){case 1021:return n*t;case 1028:return n*t/s.components*s.byteLength;case 1029:return n*t/s.components*s.byteLength;case 1030:return n*t*2/s.components*s.byteLength;case 1031:return n*t*2/s.components*s.byteLength;case 1022:return n*t*3/s.components*s.byteLength;case 1023:return n*t*4/s.components*s.byteLength;case 1033:return n*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jf(n){switch(n){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uo}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nu(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function $f(n){const t=new WeakMap;function e(c,u){const l=c.array,h=c.usage,f=l.byteLength,p=n.createBuffer();n.bindBuffer(u,p),n.bufferData(u,l,h),c.onUploadCallback();let g;if(l instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=n.HALF_FLOAT;else if(l instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=n.SHORT;else if(l instanceof Uint32Array)g=n.UNSIGNED_INT;else if(l instanceof Int32Array)g=n.INT;else if(l instanceof Int8Array)g=n.BYTE;else if(l instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,u,l){const h=u.array,f=u.updateRanges;if(n.bindBuffer(l,c),f.length===0)n.bufferSubData(l,0,h);else{f.sort(s);let p=0;for(let g=1;g<f.length;g++){const _=f[p],d=f[g];d.start<=_.start+_.count+1?_.count=Math.max(_.count,d.start+d.count-_.start):(++p,f[p]=d)}f.length=p+1;for(let g=0,_=f.length;g<_;g++){const d=f[g];n.bufferSubData(l,d.start*h.BYTES_PER_ELEMENT,h,d.start,d.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(c,u){return c.start-u.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=t.get(c);u&&(n.deleteBuffer(u.buffer),t.delete(c))}function o(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const l=t.get(c);if(l===void 0)t.set(c,e(c,u));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,c,u),l.version=c.version}}return{get:r,remove:a,update:o}}var Qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jf=`#ifdef USE_ALPHAHASH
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
#endif`,td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ed=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,id=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sd=`#ifdef USE_AOMAP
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
#endif`,rd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ad=`#ifdef USE_BATCHING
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
#endif`,od=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hd=`#ifdef USE_IRIDESCENCE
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
#endif`,fd=`#ifdef USE_BUMPMAP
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
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sd=`#define PI 3.141592653589793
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
} // validated`,yd=`vec3 transformedNormal = objectNormal;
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
#endif`,bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ed=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Td=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ad="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Ld=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ud=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Od=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bd=`#ifdef USE_GRADIENTMAP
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
}`,zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vd=`#ifdef USE_ANISOTROPY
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
#endif`,Wd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zd=`PhysicalMaterial material;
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
#endif`,Kd=`uniform sampler2D dfgLUT;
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
}`,Jd=`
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
#endif`,$d=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,op=`#if defined( USE_POINTS_UV )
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
#endif`,lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hp=`#if defined( USE_MORPHCOLORS )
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
#endif`,fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dp=`#ifdef USE_MORPHTARGETS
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
#endif`,pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mp=`#ifdef USE_NORMALMAP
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
#endif`,Sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Up=`float getShadowMask() {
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
}`,Op=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qp=`uniform sampler2D t2D;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`uniform float backgroundBlurriness;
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`#include <common>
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
}`,s0=`#if DEPTH_PACKING == 3200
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
}`,r0=`#define DISTANCE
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
}`,a0=`#define DISTANCE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`uniform float scale;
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
}`,u0=`uniform vec3 diffuse;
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
}`,h0=`#include <common>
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
}`,f0=`uniform vec3 diffuse;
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
}`,d0=`#define LAMBERT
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
}`,p0=`#define LAMBERT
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
}`,m0=`#define MATCAP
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
}`,g0=`#define MATCAP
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
}`,_0=`#define NORMAL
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
}`,x0=`#define NORMAL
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
}`,v0=`#define PHONG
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
}`,M0=`#define PHONG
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
}`,S0=`#define STANDARD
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
}`,y0=`#define STANDARD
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
}`,b0=`#define TOON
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
}`,E0=`#define TOON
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
}`,T0=`uniform float size;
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
}`,w0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,R0=`uniform vec3 color;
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
}`,C0=`uniform float rotation;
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
}`,P0=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Qf,alphahash_pars_fragment:jf,alphamap_fragment:td,alphamap_pars_fragment:ed,alphatest_fragment:nd,alphatest_pars_fragment:id,aomap_fragment:sd,aomap_pars_fragment:rd,batching_pars_vertex:ad,batching_vertex:od,begin_vertex:ld,beginnormal_vertex:cd,bsdfs:ud,iridescence_fragment:hd,bumpmap_pars_fragment:fd,clipping_planes_fragment:dd,clipping_planes_pars_fragment:pd,clipping_planes_pars_vertex:md,clipping_planes_vertex:gd,color_fragment:_d,color_pars_fragment:xd,color_pars_vertex:vd,color_vertex:Md,common:Sd,defaultnormal_vertex:yd,displacementmap_pars_vertex:bd,displacementmap_vertex:Ed,emissivemap_fragment:Td,emissivemap_pars_fragment:wd,colorspace_fragment:Ad,colorspace_pars_fragment:Rd,envmap_fragment:Cd,envmap_common_pars_fragment:Pd,envmap_pars_fragment:Dd,envmap_pars_vertex:Ld,envmap_physical_pars_fragment:Vd,envmap_vertex:Id,fog_vertex:Nd,fog_pars_vertex:Fd,fog_fragment:Ud,fog_pars_fragment:Od,gradientmap_pars_fragment:Bd,lightmap_pars_fragment:zd,lights_lambert_fragment:Gd,lights_lambert_pars_fragment:kd,lights_pars_begin:Hd,lights_toon_fragment:Wd,lights_toon_pars_fragment:Xd,lights_phong_fragment:qd,lights_phong_pars_fragment:Yd,lights_physical_fragment:Zd,lights_physical_pars_fragment:Kd,lights_fragment_begin:Jd,lights_fragment_maps:$d,lights_fragment_end:Qd,lightprobes_pars_fragment:jd,logdepthbuf_fragment:tp,logdepthbuf_pars_fragment:ep,logdepthbuf_pars_vertex:np,logdepthbuf_vertex:ip,map_fragment:sp,map_pars_fragment:rp,map_particle_fragment:ap,map_particle_pars_fragment:op,metalnessmap_fragment:lp,metalnessmap_pars_fragment:cp,morphinstance_vertex:up,morphcolor_vertex:hp,morphnormal_vertex:fp,morphtarget_pars_vertex:dp,morphtarget_vertex:pp,normal_fragment_begin:mp,normal_fragment_maps:gp,normal_pars_fragment:_p,normal_pars_vertex:xp,normal_vertex:vp,normalmap_pars_fragment:Mp,clearcoat_normal_fragment_begin:Sp,clearcoat_normal_fragment_maps:yp,clearcoat_pars_fragment:bp,iridescence_pars_fragment:Ep,opaque_fragment:Tp,packing:wp,premultiplied_alpha_fragment:Ap,project_vertex:Rp,dithering_fragment:Cp,dithering_pars_fragment:Pp,roughnessmap_fragment:Dp,roughnessmap_pars_fragment:Lp,shadowmap_pars_fragment:Ip,shadowmap_pars_vertex:Np,shadowmap_vertex:Fp,shadowmask_pars_fragment:Up,skinbase_vertex:Op,skinning_pars_vertex:Bp,skinning_vertex:zp,skinnormal_vertex:Gp,specularmap_fragment:kp,specularmap_pars_fragment:Hp,tonemapping_fragment:Vp,tonemapping_pars_fragment:Wp,transmission_fragment:Xp,transmission_pars_fragment:qp,uv_pars_fragment:Yp,uv_pars_vertex:Zp,uv_vertex:Kp,worldpos_vertex:Jp,background_vert:$p,background_frag:Qp,backgroundCube_vert:jp,backgroundCube_frag:t0,cube_vert:e0,cube_frag:n0,depth_vert:i0,depth_frag:s0,distance_vert:r0,distance_frag:a0,equirect_vert:o0,equirect_frag:l0,linedashed_vert:c0,linedashed_frag:u0,meshbasic_vert:h0,meshbasic_frag:f0,meshlambert_vert:d0,meshlambert_frag:p0,meshmatcap_vert:m0,meshmatcap_frag:g0,meshnormal_vert:_0,meshnormal_frag:x0,meshphong_vert:v0,meshphong_frag:M0,meshphysical_vert:S0,meshphysical_frag:y0,meshtoon_vert:b0,meshtoon_frag:E0,points_vert:T0,points_frag:w0,shadow_vert:A0,shadow_frag:R0,sprite_vert:C0,sprite_frag:P0};class tl extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new _u(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ln(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=e;const a=new Ee(s,r),o=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new jo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class Fu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new jo(1,10,null),this._boxMesh=new Ee(new Ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===301||t.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pc(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dc(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ha(n,t,e){return new tl(n,{minFilter:1008,generateMipmaps:t,type:1016,colorSpace:sa,depthBuffer:e})}function xs(n,t,e){return new cn({name:n,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:1,blending:0,depthTest:!1,depthWrite:!1})}function dc(n){return xs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pc(n){return xs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const D0=256,mc=256,L0=512;class I0{constructor(t){this._cubeMapGenerator=new Fu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(la(6/r),16),D0),o=Math.min(2*a,mc),c=2/o,u=2/a,l=Math.max(Math.sqrt(Math.max(r*r-u*u/3-c*c/6,0)),.25*u);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ha(a,!1,!1),i.texture.minFilter=1006);const h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=N0());const f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(l*l),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*l/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===301||t.mapping===302?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(la(s),mc),L0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ha(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function N0(){return xs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const zt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Hn={basic:{uniforms:nn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:nn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:nn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:nn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:nn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:nn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:nn([zt.points,zt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:nn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:nn([zt.common,zt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:nn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:nn([zt.sprite,zt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:nn([zt.common,zt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:nn([zt.lights,zt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Hn.physical={uniforms:nn([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const Hr={r:0,b:0,g:0},F0=new $t,Uu=new ie;Uu.set(-1,0,0,0,1,0,0,0,1);function U0(n,t,e,i,s,r){const a=new Kt(0);let o=s===!0?0:1,c,u,l=null,h=0,f=null,p=new WeakMap,g=null;function _(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){const x=y.mapping;(x===301||x===302||x===303||x===304)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=d(A):y=t.get(y)}return y}function d(A){const y=A.background;let x=p.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(A,x));const E=A.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==E){const L=y.image;if(!(L&&(y.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new I0(n)),x.renderTarget=g.fromTexture(y,E,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function m(A){let y=!1;const x=_(A);x===null?M(a,o):x&&x.isColor&&(M(x,1),y=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(A,y){const x=_(y);x&&x.isCubeTexture?(u===void 0&&(u=new Ee(new Ln(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:ms(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,L,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(F0.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Uu),u.material.toneMapped=de.getTransfer(x.colorSpace)!==ye,(l!==x||h!==x.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,l=x,h=x.version,f=n.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ee(new bn(2,2),new cn({name:"BackgroundMaterial",uniforms:ms(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=de.getTransfer(x.colorSpace)!==ye,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(l!==x||h!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,l=x,h=x.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function M(A,y){A.getRGB(Hr,Cu(n)),e.buffers.color.setClear(Hr.r,Hr.g,Hr.b,y,r)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,y=1){a.set(A),o=y,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(a,o)},render:m,addToRenderList:v,dispose:S}}function O0(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(P,I,C,N,F){let X=!1;const D=h(P,N,C,I);r!==D&&(r=D,u(r.object)),X=p(P,N,C,F),X&&g(P,N,C,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,S(P,I,C,N),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return n.createVertexArray()}function u(P){return n.bindVertexArray(P)}function l(P){return n.deleteVertexArray(P)}function h(P,I,C,N){const F=N.wireframe===!0;let X=i[I.id];X===void 0&&(X={},i[I.id]=X);const D=P.isInstancedMesh===!0?P.id:0;let G=X[D];G===void 0&&(G={},X[D]=G);let W=G[C.id];W===void 0&&(W={},G[C.id]=W);let J=W[F];return J===void 0&&(J=f(c()),W[F]=J),J}function f(P){const I=[],C=[],N=[];for(let F=0;F<e;F++)I[F]=0,C[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:N,object:P,attributes:{},index:null}}function p(P,I,C,N){const F=r.attributes,X=I.attributes;let D=0;const G=C.getAttributes();for(const W in G)if(G[W].location>=0){const H=F[W];let rt=X[W];if(rt===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(rt=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(rt=P.instanceColor)),H===void 0||H.attribute!==rt||rt&&H.data!==rt.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function g(P,I,C,N){const F={},X=I.attributes;let D=0;const G=C.getAttributes();for(const W in G)if(G[W].location>=0){let H=X[W];H===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(H=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(H=P.instanceColor));const rt={};rt.attribute=H,H&&H.data&&(rt.data=H.data),F[W]=rt,D++}r.attributes=F,r.attributesNum=D,r.index=N}function _(){const P=r.newAttributes;for(let I=0,C=P.length;I<C;I++)P[I]=0}function d(P){m(P,0)}function m(P,I){const C=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;C[P]=1,N[P]===0&&(n.enableVertexAttribArray(P),N[P]=1),F[P]!==I&&(n.vertexAttribDivisor(P,I),F[P]=I)}function v(){const P=r.newAttributes,I=r.enabledAttributes;for(let C=0,N=I.length;C<N;C++)I[C]!==P[C]&&(n.disableVertexAttribArray(C),I[C]=0)}function M(P,I,C,N,F,X,D){D===!0?n.vertexAttribIPointer(P,I,C,F,X):n.vertexAttribPointer(P,I,C,N,F,X)}function S(P,I,C,N){_();const F=N.attributes,X=C.getAttributes(),D=I.defaultAttributeValues;for(const G in X){const W=X[G];if(W.location>=0){let J=F[G];if(J===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){const H=J.normalized,rt=J.itemSize,Et=t.get(J);if(Et===void 0)continue;const q=Et.buffer,mt=Et.type,ht=Et.bytesPerElement,Ot=mt===n.INT||mt===n.UNSIGNED_INT||J.gpuType===1013;if(J.isInterleavedBufferAttribute){const Mt=J.data,kt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,dt=J.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let nt=0;nt<W.locationSize;nt++)m(W.location+nt,Mt.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let nt=0;nt<W.locationSize;nt++)d(W.location+nt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let nt=0;nt<W.locationSize;nt++)M(W.location+nt,rt/W.locationSize,mt,H,kt*ht,(dt+rt/W.locationSize*nt)*ht,Ot)}else{if(J.isInstancedBufferAttribute){for(let Mt=0;Mt<W.locationSize;Mt++)m(W.location+Mt,J.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Mt=0;Mt<W.locationSize;Mt++)d(W.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Mt=0;Mt<W.locationSize;Mt++)M(W.location+Mt,rt/W.locationSize,mt,H,rt*ht,rt/W.locationSize*Mt*ht,Ot)}}else if(D!==void 0){const H=D[G];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(W.location,H);break;case 3:n.vertexAttrib3fv(W.location,H);break;case 4:n.vertexAttrib4fv(W.location,H);break;default:n.vertexAttrib1fv(W.location,H)}}}}v()}function A(){L();for(const P in i){const I=i[P];for(const C in I){const N=I[C];for(const F in N){const X=N[F];for(const D in X)l(X[D].object),delete X[D];delete N[F]}}delete i[P]}}function y(P){if(i[P.id]===void 0)return;const I=i[P.id];for(const C in I){const N=I[C];for(const F in N){const X=N[F];for(const D in X)l(X[D].object),delete X[D];delete N[F]}}delete i[P.id]}function x(P){for(const I in i){const C=i[I];for(const N in C){const F=C[N];if(F[P.id]===void 0)continue;const X=F[P.id];for(const D in X)l(X[D].object),delete X[D];delete F[P.id]}}}function E(P){for(const I in i){const C=i[I],N=P.isInstancedMesh===!0?P.id:0,F=C[N];if(F!==void 0){for(const X in F){const D=F[X];for(const G in D)l(D[G].object),delete D[G];delete F[X]}delete C[N],Object.keys(C).length===0&&delete i[I]}}}function L(){b(),a=!0,r!==s&&(r=s,u(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:d,disableUnusedAttributes:v}}function B0(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function a(c,u,l){l!==0&&(n.drawArraysInstanced(i,c,u,l),e.update(u,i,l))}function o(c,u,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,l);let f=0;for(let p=0;p<l;p++)f+=u[p];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function z0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==1023&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const E=x===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==1009&&x!==1015&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const l=c(u);l!==u&&(te("WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:S,maxSamples:A,samples:y}}function G0(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new pi,o=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=l(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,_=h.clipIntersection,d=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!d)r?l(null):u();else{const v=r?0:i,M=v*4;let S=m.clippingState||null;c.value=S,S=l(g,f,M,p);for(let A=0;A!==M;++A)S[A]=e[A];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(h,f,p,g){const _=h!==null?h.length:0;let d=null;if(_!==0){if(d=c.value,g!==!0||d===null){const m=p+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let M=0,S=p;M!==_;++M,S+=4)a.copy(h[M]).applyMatrix4(v,o),a.normal.toArray(d,S),d[S+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}const gc=256,k0=3,H0=20,Ou=256,Bu=16,V0=3,W0=new O,X0=new Kt;class fa{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=W0}=r,c=this._renderer;this._setSize(a);const u=this._allocateTarget(),l=this._getSourceTarget(!0);e>0&&(l.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(X0));const d=new jo(i,s,l);return d.position.copy(o),d.update(c,t),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=g,t.background=_,e>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gc,la(t))}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?gc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=ha(t,!1,!1),i=Math.log2(t)-k0;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ha(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=q0(),this._integrationMaterial=Y0());const e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bu);for(let a=0;a<=i;a++){const o=fa.lodToRoughness(a,i);if(a>i-V0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(Ou*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Z0());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}}function q0(){return xs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ou}u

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
	`)}function Y0(){return xs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bu}},`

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
	`)}function Z0(){return xs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H0}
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
	`)}function K0(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){const p=f.mapping;if(p===303||p===304)if(t.has(f)){const g=t.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const _=new tl(g.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",u),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,g=p===303||p===304,_=p===301||p===302;if(g||_){let d=e.get(f);const m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new fa(n)),d=g?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{const v=f.image;return g&&v&&v.height>0||_&&v&&c(v)?(i===null&&(i=new fa(n)),d=g?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",l),d.texture):null}}}return f}function o(f,p){return p===303?f.mapping=301:p===304&&(f.mapping=302),f}function c(f){let p=0;const g=6;for(let _=0;_<g;_++)f[_]!==void 0&&p++;return p===g}function u(f){const p=f.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function l(f){const p=f.target;p.removeEventListener("dispose",l);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function J0(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&si("WebGLRenderer: "+i+" extension not supported."),s}}}function $0(n,t,e,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(const d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function u(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function l(g){const _=g.attributes;for(const d in _)t.update(_[d],n.ARRAY_BUFFER)}function h(g){const _=g.index,d=g.attributes.position;let m=0;if(d===void 0)return;const v=_!==null?_.count:d.count-1,M=d.count>=65535?du:fu,S=new M(Math.ceil(v/3)*6,1),A=S.array;if(_!==null){const x=_.array;m=_.version;for(let E=0,L=0;E<v;E+=3){const b=x[E+0],P=x[E+1],I=x[E+2];A[L++]=b,A[L++]=P,A[L++]=P,A[L++]=I,A[L++]=I,A[L++]=b}}else{m=d.version;for(let x=0,E=0;x<v;x+=3){const L=x+0,b=x+1,P=x+2;A[E++]=L,A[E++]=b,A[E++]=b,A[E++]=P,A[E++]=P,A[E++]=L}}S.version=m;const y=r.get(g);y&&t.remove(y),r.set(g,S)}function f(g){const _=r.get(g);if(_){const d=g.index;d!==null&&_.version<d.version&&h(g)}else h(g);return r.get(g)}function p(){for(const g in s){const _=s[g].deref();_!==void 0&&c(_)}}return{get:u,update:l,getWireframeAttribute:f,dispose:p}}function Q0(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*a),e.update(f,i,1)}function u(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,h*a,p),e.update(f,i,p))}function l(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let _=0;for(let d=0;d<p;d++)_+=f[d];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=l}function j0(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function tm(n,t,e){const i=new WeakMap,s=new De;function r(a,o,c){const u=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=l!==void 0?l.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let L=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let M=0;p===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let S=o.attributes.position.count*M,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const y=new Float32Array(S*A*4*h),x=new uu(y,S,A,h);x.type=1015,x.needsUpdate=!0;const E=M*4;for(let b=0;b<h;b++){const P=d[b],I=m[b],C=v[b],N=S*A*4*b;for(let F=0;F<P.count;F++){const X=F*E;p===!0&&(s.fromBufferAttribute(P,F),y[N+X+0]=s.x,y[N+X+1]=s.y,y[N+X+2]=s.z,y[N+X+3]=0),g===!0&&(s.fromBufferAttribute(I,F),y[N+X+4]=s.x,y[N+X+5]=s.y,y[N+X+6]=s.z,y[N+X+7]=0),_===!0&&(s.fromBufferAttribute(C,F),y[N+X+8]=s.x,y[N+X+9]=s.y,y[N+X+10]=s.z,y[N+X+11]=C.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new ft(S,A)},i.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<u.length;_++)p+=u[_];const g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",u)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function em(n,t,e,i,s){let r=new WeakMap;function a(u){const l=s.render.frame,h=u.geometry,f=t.get(u,h);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==l&&(e.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,l))),u.isSkinnedMesh){const p=u.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return f}function o(){r=new WeakMap}function c(u){const l=u.target;l.removeEventListener("dispose",c),i.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:o}}const nm={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function im(n,t,e,i,s,r){const a=new rn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,u=null;const l=new Le;l.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ce([0,2,0,0,2,0],2));const h=new Pu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ee(l,h),p=new Qo(-1,1,1,-1,0,1);let g=null,_=null,d=!1,m,v=null,M=[],S=!1,A=performance.now();this.setSize=function(y,x){a.setSize(y,x),o!==null&&o.setSize(y,x),c!==null&&c.setSize(y,x);for(let E=0;E<M.length;E++){const L=M[E];L.setSize&&L.setSize(y,x)}},this.setEffects=function(y){M=y,S=M.length>0&&M[0].isRenderPass===!0;const x=a.width,E=a.height;M.length>0&&o===null&&(o=new rn(x,E,{type:1016,depthBuffer:!1,stencilBuffer:!1}),c=new rn(x,E,{type:1016,depthBuffer:!1,stencilBuffer:!1}));const L=s===!0&&M.some(b=>b.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&u===null&&(u=new ds(x,E),r===!0&&(u.format=1027,u.type=1020)),a.dispose(),a.depthTexture=L?u:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let b=0;b<M.length;b++){const P=M[b];P.setSize&&P.setSize(x,E),L&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(u)}},this.begin=function(y,x){if(d||y.toneMapping===0&&M.length===0)return!1;if(v=x,x!==null){const E=x.width,L=x.height;(a.width!==E||a.height!==L)&&this.setSize(E,L)}return S===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=m,d=!0;const x=performance.now(),E=(x-A)/1e3;A=x;let L=a,b=o;for(let P=0;P<M.length;P++){const I=M[P];I.enabled!==!1&&(I.render(y,b,L,E),I.needsSwap!==!1&&(L=b,b=b===o?c:o))}if(g!==y.outputColorSpace||_!==y.toneMapping){g=y.outputColorSpace,_=y.toneMapping,h.defines={},de.getTransfer(g)===ye&&(h.defines.SRGB_TRANSFER="");const P=nm[_];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=L.texture,y.setRenderTarget(v),y.render(f,p),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),l.dispose(),h.dispose()}}const zu=new Ze,Gu=new ds(1,1),ku=new xu(1),Hu=new uu,Vu=new Oh,Wu=new _u,_c=[],xc=[],vc=new Float32Array(16),Mc=new Float32Array(9),Sc=new Float32Array(4);function vs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=_c[s];if(r===void 0&&(r=new Float32Array(s),_c[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ve(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Sa(n,t){let e=xc[t];e===void 0&&(e=new Int32Array(t),xc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function sm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function rm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function am(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function om(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function lm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;Sc.set(i),n.uniformMatrix2fv(this.addr,!1,Sc),We(e,i)}}function cm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;Mc.set(i),n.uniformMatrix3fv(this.addr,!1,Mc),We(e,i)}}function um(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;vc.set(i),n.uniformMatrix4fv(this.addr,!1,vc),We(e,i)}}function hm(n,t){const e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function fm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function dm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function pm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function mm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function gm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function _m(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function xm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function ya(n){return n.version===0&&(n.compareFunction=519,n.needsUpdate=!0),n}function vm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ya(Gu):r=zu,e.setTexture2D(t||r,s)}function Mm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Vu,s)}function Sm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ya(ku):r=Wu,e.setTextureCube(t||r,s)}function ym(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Hu,s)}function bm(n){switch(n){case 5126:return sm;case 35664:return rm;case 35665:return am;case 35666:return om;case 35674:return lm;case 35675:return cm;case 35676:return um;case 5124:case 35670:return hm;case 35667:case 35671:return fm;case 35668:case 35672:return dm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return gm;case 36295:return _m;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return vm;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return ym}}function Em(n,t){n.uniform1fv(this.addr,t)}function Tm(n,t){const e=vs(t,this.size,2);n.uniform2fv(this.addr,e)}function wm(n,t){const e=vs(t,this.size,3);n.uniform3fv(this.addr,e)}function Am(n,t){const e=vs(t,this.size,4);n.uniform4fv(this.addr,e)}function Rm(n,t){const e=vs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Cm(n,t){const e=vs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Pm(n,t){const e=vs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Dm(n,t){n.uniform1iv(this.addr,t)}function Lm(n,t){n.uniform2iv(this.addr,t)}function Im(n,t){n.uniform3iv(this.addr,t)}function Nm(n,t){n.uniform4iv(this.addr,t)}function Fm(n,t){n.uniform1uiv(this.addr,t)}function Um(n,t){n.uniform2uiv(this.addr,t)}function Om(n,t){n.uniform3uiv(this.addr,t)}function Bm(n,t){n.uniform4uiv(this.addr,t)}function zm(n,t,e){const i=this.cache,s=t.length,r=Sa(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ya(Gu):a=zu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Gm(n,t,e){const i=this.cache,s=t.length,r=Sa(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vu,r[a])}function km(n,t,e){const i=this.cache,s=t.length,r=Sa(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ya(ku):a=Wu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Hm(n,t,e){const i=this.cache,s=t.length,r=Sa(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hu,r[a])}function Vm(n){switch(n){case 5126:return Em;case 35664:return Tm;case 35665:return wm;case 35666:return Am;case 35674:return Rm;case 35675:return Cm;case 35676:return Pm;case 5124:case 35670:return Dm;case 35667:case 35671:return Lm;case 35668:case 35672:return Im;case 35669:case 35673:return Nm;case 5125:return Fm;case 36294:return Um;case 36295:return Om;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return Gm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Hm}}class Wm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=bm(e.type)}}class Xm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vm(e.type)}}class qm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const co=/(\w+)(\])?(\[|\.)?/g;function yc(n,t){n.seq.push(t),n.map[t.id]=t}function Ym(n,t,e){const i=n.name,s=i.length;for(co.lastIndex=0;;){const r=co.exec(i),a=co.lastIndex;let o=r[1];const c=r[2]==="]",u=r[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===s){yc(e,u===void 0?new Wm(o,n,t):new Xm(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new qm(o),yc(e,h)),e=h}}}class jr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Ym(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function bc(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Zm=37297;let Km=0;function Jm(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Ec=new ie;function $m(n){de._getMatrix(Ec,de.workingColorSpace,n);const t=`mat3( ${Ec.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case ra:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Tc(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Jm(n.getShaderSource(t),o)}else return r}function Qm(n,t){const e=$m(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const jm={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function tg(n,t){const e=jm[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Vr=new O;function eg(){de.getLuminanceCoefficients(Vr);const n=Vr.x.toFixed(4),t=Vr.y.toFixed(4),e=Vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ng(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function ig(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function sg(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ks(n){return n!==""}function wc(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ac(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Po(n){return n.replace(rg,ag)}function ag(n,t){const e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Po(e)}const og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rc(n){return n.replace(og,lg)}function lg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cc(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}const cg={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function ug(n){return cg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const hg={302:"ENVMAP_MODE_REFRACTION"};function fg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":hg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const dg={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function pg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":dg[n.combine]||"ENVMAP_BLENDING_NONE"}function mg(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=ug(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=fg(e),h=pg(e),f=ng(e),p=ig(r),g=s.createProgram();let _,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ks).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ks).join(`
`),d.length>0&&(d+=`
`)):(_=[Cc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),d=[Cc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?ue.tonemapping_pars_fragment:"",e.toneMapping!==0?tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Qm("linearToOutputTexel",e.outputColorSpace),eg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ks).join(`
`)),a=Po(a),a=wc(a,e),a=Ac(a,e),o=Po(o),o=wc(o,e),o=Ac(o,e),a=Rc(a),o=Rc(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",e.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=m+_+a,M=m+d+o,S=bc(s,s.VERTEX_SHADER,v),A=bc(s,s.FRAGMENT_SHADER,M);s.attachShader(g,S),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(b){if(n.debug.checkShaderErrors){const P=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(S)||"",C=s.getShaderInfoLog(A)||"",N=P.trim(),F=I.trim(),X=C.trim();let D=!0,G=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,A);else{const W=Tc(s,S,"vertex"),J=Tc(s,A,"fragment");ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+N+`
`+W+`
`+J)}else N!==""?te("WebGLProgram: Program Info Log:",N):(F===""||X==="")&&(G=!1);G&&(b.diagnostics={runnable:D,programLog:N,vertexShader:{log:F,prefix:_},fragmentShader:{log:X,prefix:d}})}s.deleteShader(S),s.deleteShader(A),x=new jr(s,g),E=sg(s,g)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,Zm)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Km++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=A,this}let gg=0;class _g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new xg(t),e.set(t,i)),i}}class xg{constructor(t){this.id=gg++,this.code=t,this.usedTimes=0}}function vg(n){return n===1030||n===37490||n===36285}function Mg(n,t,e,i,s,r){const a=new ko,o=new _g,c=new Set,u=[],l=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,E,L,b,P,I){const C=b.fog,N=P.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,D=t.get(x.envMap||F,X),G=f[x.type];let W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&te("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));const J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,H=J!==void 0?J.length:0;let rt=0;N.morphAttributes.position!==void 0&&(rt=1),N.morphAttributes.normal!==void 0&&(rt=2),N.morphAttributes.color!==void 0&&(rt=3);let Et,q,mt,ht;if(G){const Lt=Hn[G];Et=Lt.vertexShader,q=Lt.fragmentShader}else{Et=x.vertexShader,q=x.fragmentShader;const Lt=o.getVertexShaderStage(x),re=o.getFragmentShaderStage(x);o.update(x,Lt,re),mt=Lt.id,ht=re.id}const Ot=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),kt=P.isInstancedMesh===!0,dt=P.isBatchedMesh===!0,nt=!!x.map,V=!!x.matcap,at=!!D,B=at&&D.isPMREMTexture===!0,et=!!x.aoMap,Q=!!x.lightMap,ot=!!x.bumpMap&&x.wireframe===!1,st=!!x.normalMap,Gt=!!x.displacementMap,St=!!x.emissiveMap,Ft=!!x.metalnessMap,Vt=!!x.roughnessMap,Jt=x.anisotropy>0,z=x.clearcoat>0,xe=x.diffuseRoughness>0,Dt=x.dispersion>0,se=x.retroreflectivity>0,gt=x.iridescence>0,oe=x.sheen>0,Yt=x.transmission>0,Ct=Jt&&!!x.anisotropyMap,R=z&&!!x.clearcoatMap,T=z&&!!x.clearcoatNormalMap,Z=z&&!!x.clearcoatRoughnessMap,pt=xe&&!!x.diffuseRoughnessMap,ut=gt&&!!x.iridescenceMap,Tt=gt&&!!x.iridescenceThicknessMap,wt=oe&&!!x.sheenColorMap,lt=oe&&!!x.sheenRoughnessMap,ct=!!x.specularMap,At=!!x.specularColorMap,bt=!!x.specularIntensityMap,U=Yt&&!!x.transmissionMap,it=Yt&&!!x.thicknessMap,_t=!!x.gradientMap,yt=!!x.alphaMap,It=x.alphaTest>0,Nt=!!x.alphaHash,Qt=!!x.extensions;let xt=0;x.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(xt=n.toneMapping);const ne=B?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,qt={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:Et,fragmentShader:q,defines:x.defines,customVertexShaderID:mt,customFragmentShaderID:ht,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:dt,batchingColor:dt&&P._colorsTexture!==null,instancing:kt,instancingColor:kt&&P.instanceColor!==null,instancingMorph:kt&&P.morphTexture!==null,outputColorSpace:Ot===null?n.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:nt,matcap:V,envMap:at,envMapMode:at&&D.mapping,envMapPMREM:B,envMapMaxLod:B?ne.length-1:null,envMapSize:B?ne[0].width:null,aoMap:et,lightMap:Q,bumpMap:ot,normalMap:st,displacementMap:Gt,emissiveMap:St,normalMapObjectSpace:st&&x.normalMapType===1,normalMapTangentSpace:st&&x.normalMapType===0,packedNormalMap:st&&x.normalMapType===0&&vg(x.normalMap.format),metalnessMap:Ft,roughnessMap:Vt,anisotropy:Jt,anisotropyMap:Ct,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:xe,diffuseRoughnessMap:pt,dispersion:Dt,retroreflection:se,iridescence:gt,iridescenceMap:ut,iridescenceThicknessMap:Tt,sheen:oe,sheenColorMap:wt,sheenRoughnessMap:lt,specularMap:ct,specularColorMap:At,specularIntensityMap:bt,transmission:Yt,transmissionMap:U,thicknessMap:it,gradientMap:_t,opaque:x.transparent===!1&&x.blending===1&&x.alphaToCoverage===!1,alphaMap:yt,alphaTest:It,alphaHash:Nt,combine:x.combine,mapUv:nt&&p(x.map.channel),aoMapUv:et&&p(x.aoMap.channel),lightMapUv:Q&&p(x.lightMap.channel),bumpMapUv:ot&&p(x.bumpMap.channel),normalMapUv:st&&p(x.normalMap.channel),displacementMapUv:Gt&&p(x.displacementMap.channel),emissiveMapUv:St&&p(x.emissiveMap.channel),metalnessMapUv:Ft&&p(x.metalnessMap.channel),roughnessMapUv:Vt&&p(x.roughnessMap.channel),anisotropyMapUv:Ct&&p(x.anisotropyMap.channel),clearcoatMapUv:R&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:lt&&p(x.sheenRoughnessMap.channel),specularMapUv:ct&&p(x.specularMap.channel),specularColorMapUv:At&&p(x.specularColorMap.channel),specularIntensityMapUv:bt&&p(x.specularIntensityMap.channel),transmissionMapUv:U&&p(x.transmissionMap.channel),thicknessMapUv:it&&p(x.thicknessMap.channel),alphaMapUv:yt&&p(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(st||Jt),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(nt||yt),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&st===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Mt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:rt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,decodeVideoTexture:nt&&x.map.isVideoTexture===!0&&de.getTransfer(x.map.colorSpace)===ye,decodeVideoTextureEmissive:St&&x.emissiveMap.isVideoTexture===!0&&de.getTransfer(x.emissiveMap.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===2,flipSided:x.side===1,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&x.extensions.multiDraw===!0||dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function _(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)E.push(L),E.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(d(E,x),m(E,x)),E.push(x.customProgramCacheKey),E.join()}function d(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function m(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){const E=f[x.type];let L;if(E){const b=Hn[E];L=tr.clone(b.uniforms)}else L=x.uniforms;return L}function M(x,E){let L=l.get(E);return L!==void 0?++L.usedTimes:(L=new mg(n,E,x,s),u.push(L),l.set(E,L)),L}function S(x){if(--x.usedTimes===0){const E=u.indexOf(x);u[E]=u[u.length-1],u.pop(),l.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function y(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:y}}function Sg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function yg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Pc(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Dc(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,_,d,m){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:d,group:m},n[t]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=g,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=d,v.group=m),t++,v}function c(f,p,g,_,d,m,v){v.reversedDepth===!0&&(d=-d);const M=o(f,p,g,_,d,m);g.transmission>0?i.push(M):g.transparent===!0?s.push(M):e.push(M)}function u(f,p,g,_,d,m){const v=o(f,p,g,_,d,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function l(f,p){e.length>1&&e.sort(f||yg),i.length>1&&i.sort(p||Pc),s.length>1&&s.sort(p||Pc)}function h(){for(let f=t,p=n.length;f<p;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:u,finish:h,sort:l}}function bg(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Dc,n.set(i,[a])):s>=r.length?(a=new Dc,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Eg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Kt};break;case"SpotLight":e={position:new O,direction:new O,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function Tg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let wg=0;function Ag(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Rg(n){const t=new Eg,e=Tg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new $t,a=new $t;function o(u){let l=0,h=0,f=0,p=0,g=0,_=0,d=0,m=0,v=0,M=0,S=0,A=0,y=0,x=0,E=0,L=0;u.sort(Ag);for(let P=0,I=u.length;P<I;P++){const C=u[P],N=C.color,F=C.intensity,X=C.distance;let D=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===1030?D=C.shadow.map.texture:D=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)l+=N.r*F,h+=N.g*F,f+=N.b*F;else if(C.isSunLight){const G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,J=e.get(C);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=J,i.sunShadowMap[g]=D;const H=W.getViewportCount();for(let rt=0;rt<H;rt++)i.sunShadowMatrix[_+rt]=W.getMatrix(rt),i.sunShadowCascade[_+rt]=W._cascadeData[rt];_+=H,g++}i.sun[p]=G,p++}else if(C.isDirectionalLight){const G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,J=e.get(C);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.directionalShadow[d]=J,i.directionalShadowMap[d]=D,i.directionalShadowMatrix[d]=C.shadow.matrix,A++}i.directional[d]=G,d++}else if(C.isSpotLight){const G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(N).multiplyScalar(F),G.distance=X,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,i.spot[v]=G;const W=C.shadow;if(C.map&&(i.spotLightMap[E]=C.map,E++,W.updateMatrices(C),C.castShadow&&L++),i.spotLightMatrix[v]=W.matrix,C.castShadow){const J=e.get(C);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.spotShadow[v]=J,i.spotShadowMap[v]=D,x++}v++}else if(C.isRectAreaLight){const G=t.get(C);G.color.copy(N).multiplyScalar(F),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),i.rectArea[M]=G,M++}else if(C.isPointLight){const G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){const W=C.shadow,J=e.get(C);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,i.pointShadow[m]=J,i.pointShadowMap[m]=D,i.pointShadowMatrix[m]=C.shadow.matrix,y++}i.point[m]=G,m++}else if(C.isHemisphereLight){const G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(F),G.groundColor.copy(C.groundColor).multiplyScalar(F),i.hemi[S]=G,S++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=zt.LTC_FLOAT_1,i.rectAreaLTC2=zt.LTC_FLOAT_2):(i.rectAreaLTC1=zt.LTC_HALF_1,i.rectAreaLTC2=zt.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=h,i.ambient[2]=f;const b=i.hash;(b.sunLength!==p||b.directionalLength!==d||b.pointLength!==m||b.spotLength!==v||b.rectAreaLength!==M||b.hemiLength!==S||b.numSunShadows!==g||b.numDirectionalShadows!==A||b.numPointShadows!==y||b.numSpotShadows!==x||b.numSpotMaps!==E)&&(i.sun.length=p,i.directional.length=d,i.spot.length=v,i.rectArea.length=M,i.point.length=m,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-L,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=L,b.sunLength=p,b.directionalLength=d,b.pointLength=m,b.spotLength=v,b.rectAreaLength=M,b.hemiLength=S,b.numSunShadows=g,b.numDirectionalShadows=A,b.numPointShadows=y,b.numSpotShadows=x,b.numSpotMaps=E,i.version=wg++)}function c(u,l){let h=0,f=0,p=0,g=0,_=0,d=0;const m=l.matrixWorldInverse;for(let v=0,M=u.length;v<M;v++){const S=u[v];if(S.isSunLight){const A=i.sun[h];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),h++}else if(S.isDirectionalLight){const A=i.directional[f];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(S.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(S.isRectAreaLight){const A=i.rectArea[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){const A=i.point[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){const A=i.hemi[d];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),d++}}}return{setup:o,setupView:c,state:i}}function Lc(n){const t=new Rg(n),e=[],i=[],s=[];function r(h){l.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function c(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function u(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o}}function Cg(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Lc(n),t.set(s,[o])):r>=a.length?(o=new Lc(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const Pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dg=`uniform sampler2D shadow_pass;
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
}`,Lg=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Ig=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Ic=new $t,Ns=new O,uo=new O;function Ng(n,t,e){let i=new Js;const s=new ft,r=new ft,a=new De,o=new Of,c=new Bf,u={},l=e.maxTextureSize,h={0:1,1:0,2:2},f=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Pg,fragmentShader:Dg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Le;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ee(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(y,x,E){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||y.length===0)return;this.type===2&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const L=n.getRenderTarget(),b=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),I=n.state;I.setBlending(0),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const C=m!==this.type;C&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(F=>F.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,F=y.length;N<F;N++){const X=y[N],D=X.shadow;if(D===void 0){te("WebGLShadowMap:",X,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const G=D.getFrameExtents();s.multiply(G),r.copy(D.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/G.x),s.x=r.x*G.x,D.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/G.y),s.y=r.y*G.y,D.mapSize.y=r.y));const W=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=W,D.map===null||C===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===3){if(X.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new rn(s.x,s.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),D.map.texture.name=X.name+".shadowMap",D.map.depthTexture=new ds(s.x,s.y,1015),D.map.depthTexture.name=X.name+".shadowMapDepth",D.map.depthTexture.format=1026,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=1003,D.map.depthTexture.magFilter=1003}else X.isPointLight?(D.map=new tl(s.x),D.map.depthTexture=new xu(s.x,1014)):(D.map=new rn(s.x,s.y),D.map.depthTexture=new ds(s.x,s.y,1014)),D.map.depthTexture.name=X.name+".shadowMap",D.map.depthTexture.format=1026,this.type===1?(D.map.depthTexture.compareFunction=W?518:515,D.map.depthTexture.minFilter=1006,D.map.depthTexture.magFilter=1006):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=1003,D.map.depthTexture.magFilter=1003);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);const J=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();X.isPointLight!==!0&&D.updateMatrices(X,E);const H=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:E.layers;for(let rt=0;rt<J;rt++){const Et=D.getCamera(rt);if(X.isPointLight){const q=D.camera,mt=D.matrix,ht=X.distance||q.far;ht!==q.far&&(q.far=ht,q.updateProjectionMatrix()),Ns.setFromMatrixPosition(X.matrixWorld),q.position.copy(Ns),uo.copy(q.position),uo.add(Lg[rt]),q.up.copy(Ig[rt]),q.lookAt(uo),q.updateMatrixWorld(),mt.makeTranslation(-Ns.x,-Ns.y,-Ns.z),Ic.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Ic,q.coordinateSystem,q.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,rt),n.clear();else{rt===0&&(n.setRenderTarget(D.map),n.clear());const q=D.getViewport(rt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),I.viewport(a)}i=D.getFrustum(rt),S(x,E,Et,X,H,this.type)}D.isPointLightShadow!==!0&&this.type===3&&v(D,E),D.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(L,b,P)};function v(y,x){const E=t.update(_);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new rn(s.x,s.y,{format:1030,type:1016}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(x,null,E,f,_,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(x,null,E,p,_,null)}function M(y,x,E,L){let b=null;const P=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)b=P;else if(b=E.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const I=b.uuid,C=x.uuid;let N=u[I];N===void 0&&(N={},u[I]=N);let F=N[C];F===void 0&&(F=b.clone(),N[C]=F,x.addEventListener("dispose",A)),b=F}if(b.visible=x.visible,b.wireframe=x.wireframe,L===3?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:h[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const I=n.properties.get(b);I.light=E}return b}function S(y,x,E,L,b,P){if(y.visible===!1)return;if(y.layers.test(b)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&P===3)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);const N=t.update(y),F=y.material;if(Array.isArray(F)){const X=N.groups;for(let D=0,G=X.length;D<G;D++){const W=X[D],J=F[W.materialIndex];if(J&&J.visible){const H=M(y,J,L,P);y.onBeforeShadow(n,y,x,E,N,H,W),n.renderBufferDirect(E,null,N,H,y,W),y.onAfterShadow(n,y,x,E,N,H,W)}}}else if(F.visible){const X=M(y,F,L,P);y.onBeforeShadow(n,y,x,E,N,X,null),n.renderBufferDirect(E,null,N,X,y,null),y.onAfterShadow(n,y,x,E,N,X,null)}}const C=y.children;for(let N=0,F=C.length;N<F;N++)S(C[N],x,E,L,b,P)}function A(y){y.target.removeEventListener("dispose",A);for(const E in u){const L=u[E],b=y.target.uuid;b in L&&(L[b].dispose(),delete L[b])}}}function Fg(n,t){function e(){let U=!1;const it=new De;let _t=null;const yt=new De(0,0,0,0);return{setMask:function(It){_t!==It&&!U&&(n.colorMask(It,It,It,It),_t=It)},setLocked:function(It){U=It},setClear:function(It,Nt,Qt,xt,ne){ne===!0&&(It*=xt,Nt*=xt,Qt*=xt),it.set(It,Nt,Qt,xt),yt.equals(it)===!1&&(n.clearColor(It,Nt,Qt,xt),yt.copy(it))},reset:function(){U=!1,_t=null,yt.set(-1,0,0,0)}}}function i(){let U=!1,it=!1,_t=null,yt=null,It=null;return{setReversed:function(Nt){if(it!==Nt){const Qt=t.get("EXT_clip_control");Nt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),it=Nt;const xt=It;It=null,this.setClear(xt)}},getReversed:function(){return it},setTest:function(Nt){Nt?Mt(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(Nt){_t!==Nt&&!U&&(n.depthMask(Nt),_t=Nt)},setFunc:function(Nt){if(it&&(Nt=gh[Nt]),yt!==Nt){switch(Nt){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=Nt}},setLocked:function(Nt){U=Nt},setClear:function(Nt){It!==Nt&&(It=Nt,it&&(Nt=1-Nt),n.clearDepth(Nt))},reset:function(){U=!1,_t=null,yt=null,It=null,it=!1}}}function s(){let U=!1,it=null,_t=null,yt=null,It=null,Nt=null,Qt=null,xt=null,ne=null;return{setTest:function(qt){U||(qt?Mt(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(qt){it!==qt&&!U&&(n.stencilMask(qt),it=qt)},setFunc:function(qt,Lt,re){(_t!==qt||yt!==Lt||It!==re)&&(n.stencilFunc(qt,Lt,re),_t=qt,yt=Lt,It=re)},setOp:function(qt,Lt,re){(Nt!==qt||Qt!==Lt||xt!==re)&&(n.stencilOp(qt,Lt,re),Nt=qt,Qt=Lt,xt=re)},setLocked:function(qt){U=qt},setClear:function(qt){ne!==qt&&(n.clearStencil(qt),ne=qt)},reset:function(){U=!1,it=null,_t=null,yt=null,It=null,Nt=null,Qt=null,xt=null,ne=null}}}const r=new e,a=new i,o=new s;let c={};const u=new WeakMap;let l={},h={},f={},p=new WeakMap,g=[],_=null,d=!1,m=null,v=null,M=null,S=null,A=null,y=null,x=null,E=new Kt(0,0,0),L=0,b=!1,P=null,I=null,C=null,N=null,F=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,G=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(W)[1]),D=G>=1):W.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),D=G>=2);let J=null,H={};const rt=n.getParameter(n.SCISSOR_BOX),Et=n.getParameter(n.VIEWPORT),q=new De().fromArray(rt),mt=new De().fromArray(Et);function ht(U,it,_t,yt){const It=new Uint8Array(4),Nt=n.createTexture();n.bindTexture(U,Nt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<_t;Qt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,yt,0,n.RGBA,n.UNSIGNED_BYTE,It):n.texImage2D(it+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,It);return Nt}const Ot={};Ot[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),Ot[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ot[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(n.DEPTH_TEST),a.setFunc(3),st(!1),Gt(1),Mt(n.CULL_FACE),Q(0);function Mt(U){l[U]!==!0&&(n.enable(U),l[U]=!0)}function kt(U){l[U]!==!1&&(n.disable(U),l[U]=!1)}function dt(U,it){return U===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===it&&f[n.READ_FRAMEBUFFER]===it?!1:(n.bindFramebuffer(n.FRAMEBUFFER,it),f[n.DRAW_FRAMEBUFFER]=it,f[n.READ_FRAMEBUFFER]=it,!0):f[U]===it?!1:(n.bindFramebuffer(U,it),f[U]=it,!0)}function nt(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),f[U]||null}function V(U,it){let _t=g,yt=!1;if(U){_t=p.get(it),_t===void 0&&(_t=[],p.set(it,_t));const It=U.textures;if(_t.length!==It.length||_t[0]!==n.COLOR_ATTACHMENT0){for(let Nt=0,Qt=It.length;Nt<Qt;Nt++)_t[Nt]=n.COLOR_ATTACHMENT0+Nt;_t.length=It.length,yt=!0}}else _t[0]!==n.BACK&&(_t[0]=n.BACK,yt=!0);yt&&n.drawBuffers(_t)}function at(U){return _!==U?(n.useProgram(U),_=U,!0):!1}const B={100:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};B[103]=n.MIN,B[104]=n.MAX;const et={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,204:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,205:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function Q(U,it,_t,yt,It,Nt,Qt,xt,ne,qt){if(U===0){d===!0&&(kt(n.BLEND),d=!1);return}if(d===!1&&(Mt(n.BLEND),d=!0),U!==5){if(U!==m||qt!==b){if((v!==100||A!==100)&&(n.blendEquation(n.FUNC_ADD),v=100,A=100),qt)switch(U){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ge("WebGLState: Invalid blending: ",U);break}else switch(U){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case 3:ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ge("WebGLState: Invalid blending: ",U);break}M=null,S=null,y=null,x=null,E.set(0,0,0),L=0,m=U,b=qt}return}It=It||it,Nt=Nt||_t,Qt=Qt||yt,(it!==v||It!==A)&&(n.blendEquationSeparate(B[it],B[It]),v=it,A=It),(_t!==M||yt!==S||Nt!==y||Qt!==x)&&(n.blendFuncSeparate(et[_t],et[yt],et[Nt],et[Qt]),M=_t,S=yt,y=Nt,x=Qt),(xt.equals(E)===!1||ne!==L)&&(n.blendColor(xt.r,xt.g,xt.b,ne),E.copy(xt),L=ne),m=U,b=!1}function ot(U,it){U.side===2?kt(n.CULL_FACE):Mt(n.CULL_FACE);let _t=U.side===1;it&&(_t=!_t),st(_t),U.blending===1&&U.transparent===!1?Q(0):Q(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const yt=U.stencilWrite;o.setTest(yt),yt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ft(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function st(U){P!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),P=U)}function Gt(U){U!==0?(Mt(n.CULL_FACE),U!==I&&(U===1?n.cullFace(n.BACK):U===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),I=U}function St(U){U!==C&&(D&&n.lineWidth(U),C=U)}function Ft(U,it,_t){U?(Mt(n.POLYGON_OFFSET_FILL),(N!==it||F!==_t)&&(N=it,F=_t,a.getReversed()&&(it=-it,_t=-_t),n.polygonOffset(it,_t))):kt(n.POLYGON_OFFSET_FILL)}function Vt(U){U?Mt(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function Jt(U){U===void 0&&(U=n.TEXTURE0+X-1),J!==U&&(n.activeTexture(U),J=U)}function z(U,it,_t){_t===void 0&&(J===null?_t=n.TEXTURE0+X-1:_t=J);let yt=H[_t];yt===void 0&&(yt={type:void 0,texture:void 0},H[_t]=yt),(yt.type!==U||yt.texture!==it)&&(J!==_t&&(n.activeTexture(_t),J=_t),n.bindTexture(U,it||Ot[U]),yt.type=U,yt.texture=it)}function xe(){const U=H[J];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Dt(){try{n.compressedTexImage2D(...arguments)}catch(U){ge("WebGLState:",U)}}function se(){try{n.compressedTexImage3D(...arguments)}catch(U){ge("WebGLState:",U)}}function gt(){try{n.texSubImage2D(...arguments)}catch(U){ge("WebGLState:",U)}}function oe(){try{n.texSubImage3D(...arguments)}catch(U){ge("WebGLState:",U)}}function Yt(){try{n.compressedTexSubImage2D(...arguments)}catch(U){ge("WebGLState:",U)}}function Ct(){try{n.compressedTexSubImage3D(...arguments)}catch(U){ge("WebGLState:",U)}}function R(){try{n.texStorage2D(...arguments)}catch(U){ge("WebGLState:",U)}}function T(){try{n.texStorage3D(...arguments)}catch(U){ge("WebGLState:",U)}}function Z(){try{n.texImage2D(...arguments)}catch(U){ge("WebGLState:",U)}}function pt(){try{n.texImage3D(...arguments)}catch(U){ge("WebGLState:",U)}}function ut(U){return h[U]!==void 0?h[U]:n.getParameter(U)}function Tt(U,it){h[U]!==it&&(n.pixelStorei(U,it),h[U]=it)}function wt(U){q.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),q.copy(U))}function lt(U){mt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),mt.copy(U))}function ct(U,it){let _t=u.get(it);_t===void 0&&(_t=new WeakMap,u.set(it,_t));let yt=_t.get(U);yt===void 0&&(yt=n.getUniformBlockIndex(it,U.name),n.uniformBlockBinding(it,yt,yt),_t.set(U,yt))}function At(U,it,_t){const It=u.get(it).get(U);c[It]!==_t&&(n.bindBufferBase(n.UNIFORM_BUFFER,It,_t),c[It]=_t)}function bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),l={},h={},J=null,H={},f={},c={},p=new WeakMap,g=[],_=null,d=!1,m=null,v=null,M=null,S=null,A=null,y=null,x=null,E=new Kt(0,0,0),L=0,b=!1,P=null,I=null,C=null,N=null,F=null,q.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:kt,bindFramebuffer:dt,getBoundFramebuffer:nt,drawBuffers:V,useProgram:at,setBlending:Q,setMaterial:ot,setFlipSided:st,setCullFace:Gt,setLineWidth:St,setPolygonOffset:Ft,setScissorTest:Vt,activeTexture:Jt,bindTexture:z,unbindTexture:xe,compressedTexImage2D:Dt,compressedTexImage3D:se,texImage2D:Z,texImage3D:pt,pixelStorei:Tt,getParameter:ut,updateUBOMapping:ct,uniformBlockBinding:At,texStorage2D:R,texStorage3D:T,texSubImage2D:gt,texSubImage3D:oe,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Ct,scissor:wt,viewport:lt,reset:bt}}function Ug(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ft,l=new WeakMap,h=new Set;let f;const p=new WeakMap,g=new Set,_=new FinalizationRegistry(R=>g.delete(R));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,T){return d?new OffscreenCanvas(R,T):aa("canvas")}function v(R,T,Z){let pt=1;const ut=Ct(R);if((ut.width>Z||ut.height>Z)&&(pt=Z/Math.max(ut.width,ut.height)),pt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Tt=Math.floor(pt*ut.width),wt=Math.floor(pt*ut.height);f===void 0&&(f=m(Tt,wt));const lt=T?m(Tt,wt):f;return lt.width=Tt,lt.height=wt,lt.getContext("2d").drawImage(R,0,0,Tt,wt),te("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Tt+"x"+wt+")."),lt}else return"data"in R&&te("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),R;return R}function M(R){return R.type===1015&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,T,Z,pt,ut,Tt=!1){if(R!==null){if(n[R]!==void 0)return n[R];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let wt;pt&&(wt=t.get("EXT_texture_norm16"),wt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=T;if(T===n.RED&&(Z===n.FLOAT&&(lt=n.R32F),Z===n.HALF_FLOAT&&(lt=n.R16F),Z===n.UNSIGNED_BYTE&&(lt=n.R8),Z===n.UNSIGNED_SHORT&&wt&&(lt=wt.R16_EXT),Z===n.SHORT&&wt&&(lt=wt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(lt=n.R8UI),Z===n.UNSIGNED_SHORT&&(lt=n.R16UI),Z===n.UNSIGNED_INT&&(lt=n.R32UI),Z===n.BYTE&&(lt=n.R8I),Z===n.SHORT&&(lt=n.R16I),Z===n.INT&&(lt=n.R32I)),T===n.RG&&(Z===n.FLOAT&&(lt=n.RG32F),Z===n.HALF_FLOAT&&(lt=n.RG16F),Z===n.UNSIGNED_BYTE&&(lt=n.RG8),Z===n.UNSIGNED_SHORT&&wt&&(lt=wt.RG16_EXT),Z===n.SHORT&&wt&&(lt=wt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(lt=n.RG8UI),Z===n.UNSIGNED_SHORT&&(lt=n.RG16UI),Z===n.UNSIGNED_INT&&(lt=n.RG32UI),Z===n.BYTE&&(lt=n.RG8I),Z===n.SHORT&&(lt=n.RG16I),Z===n.INT&&(lt=n.RG32I)),T===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(lt=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(lt=n.RGB16UI),Z===n.UNSIGNED_INT&&(lt=n.RGB32UI),Z===n.BYTE&&(lt=n.RGB8I),Z===n.SHORT&&(lt=n.RGB16I),Z===n.INT&&(lt=n.RGB32I)),T===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(lt=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(lt=n.RGBA16UI),Z===n.UNSIGNED_INT&&(lt=n.RGBA32UI),Z===n.BYTE&&(lt=n.RGBA8I),Z===n.SHORT&&(lt=n.RGBA16I),Z===n.INT&&(lt=n.RGBA32I)),T===n.RGB&&(Z===n.UNSIGNED_SHORT&&wt&&(lt=wt.RGB16_EXT),Z===n.SHORT&&wt&&(lt=wt.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(lt=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(lt=n.R11F_G11F_B10F)),T===n.RGBA){const ct=Tt?ra:de.getTransfer(ut);Z===n.FLOAT&&(lt=n.RGBA32F),Z===n.HALF_FLOAT&&(lt=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(lt=ct===ye?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&wt&&(lt=wt.RGBA16_EXT),Z===n.SHORT&&wt&&(lt=wt.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function x(R,T){let Z;return R?T===null||T===1014||T===1020?Z=n.DEPTH24_STENCIL8:T===1015?Z=n.DEPTH32F_STENCIL8:T===1012&&(Z=n.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===1014||T===1020?Z=n.DEPTH_COMPONENT24:T===1015?Z=n.DEPTH_COMPONENT32F:T===1012&&(Z=n.DEPTH_COMPONENT16),Z}function E(R,T){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==1003&&R.minFilter!==1006?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function L(R){const T=new WeakRef(R);i.get(R).__ref=T,g.add(T),_.register(R,T,T)}function b(R){const T=i.get(R).__ref;T!==void 0&&(g.delete(T),_.unregister(T))}function P(R){C(R.target)}function I(R){N(R.target)}function C(R){R.removeEventListener("dispose",P),b(R),X(R),R.isVideoTexture&&l.delete(R),R.isHTMLTexture&&h.delete(R)}function N(R){R.removeEventListener("dispose",I),b(R),G(R)}function F(){for(const R of g){const T=R.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):C(T))}g.clear(),h.clear()}function X(R){const T=i.get(R);if(T.__webglInit===void 0)return;const Z=R.source,pt=p.get(Z);if(pt){const ut=pt[T.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&D(R),Object.keys(pt).length===0&&p.delete(Z)}i.remove(R)}function D(R){const T=i.get(R);n.deleteTexture(T.__webglTexture);const Z=R.source,pt=p.get(Z);delete pt[T.__cacheKey],a.memory.textures--}function G(R){const T=i.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Z=R.depthTexture;if(Z&&Z.renderTarget===R&&C(Z),R.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(T.__webglFramebuffer[ut]))for(let Tt=0;Tt<T.__webglFramebuffer[ut].length;Tt++)n.deleteFramebuffer(T.__webglFramebuffer[ut][Tt]);else n.deleteFramebuffer(T.__webglFramebuffer[ut]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ut])}else{if(Array.isArray(T.__webglFramebuffer))for(let ut=0;ut<T.__webglFramebuffer.length;ut++)n.deleteFramebuffer(T.__webglFramebuffer[ut]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ut=0;ut<T.__webglColorRenderbuffer.length;ut++)T.__webglColorRenderbuffer[ut]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ut]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const pt=R.textures;for(let ut=0,Tt=pt.length;ut<Tt;ut++){const wt=i.get(pt[ut]);wt.__webglTexture&&(n.deleteTexture(wt.__webglTexture),a.memory.textures--),i.remove(pt[ut])}i.remove(R)}let W=0;function J(){W=0}function H(){return W}function rt(R){W=R}function Et(){const R=W;return R>=s.maxTextures&&te("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function q(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function mt(R,T){const Z=i.get(R);if(R.isVideoTexture&&oe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Z.__version!==R.version){const pt=R.image;if(pt===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(Z,R,T);return}}else R.isExternalTexture&&(Z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+T)}function ht(R,T){const Z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){Q(Z,R,T);return}else R.isExternalTexture&&(Z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+T)}function Ot(R,T){const Z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){Q(Z,R,T);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+T)}function Mt(R,T){const Z=i.get(R);if(R.version>0&&Z.__version!==R.version){ot(Z,R,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+T)}const kt={1e3:n.REPEAT,1001:n.CLAMP_TO_EDGE,1002:n.MIRRORED_REPEAT},dt={1003:n.NEAREST,1004:n.NEAREST_MIPMAP_NEAREST,1005:n.NEAREST_MIPMAP_LINEAR,1006:n.LINEAR,1007:n.LINEAR_MIPMAP_NEAREST,1008:n.LINEAR_MIPMAP_LINEAR},nt={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function V(R,T){let Z=T.magFilter,pt=T.minFilter;if(T.type===1015&&T.format!==1026&&T.format!==1027&&t.has("OES_texture_float_linear")===!1&&((Z!==1003||pt!==1003&&pt!==1004)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=1003,pt=pt!==1003&&pt!==1006&&T.mipmaps.length>0?1004:1003),n.texParameteri(R,n.TEXTURE_WRAP_S,kt[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,kt[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,kt[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,dt[Z]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,dt[pt]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,nt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===1003||T.minFilter!==1005&&T.minFilter!==1008||T.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const ut=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function at(R,T){let Z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",P),L(T));const pt=T.source;let ut=p.get(pt);ut===void 0&&(ut={},p.set(pt,ut));const Tt=q(T);if(Tt!==R.__cacheKey){ut[Tt]===void 0&&(ut[Tt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ut[Tt].usedTimes++;const wt=ut[R.__cacheKey];wt!==void 0&&(ut[R.__cacheKey].usedTimes--,wt.usedTimes===0&&D(T)),R.__cacheKey=Tt,R.__webglTexture=ut[Tt].texture}return Z}function B(R,T,Z){return Math.floor(Math.floor(R/Z)/T)}function et(R,T,Z,pt){const Tt=R.updateRanges;if(Tt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Z,pt,T.data);else{Tt.sort((bt,U)=>bt.start-U.start);let wt=0;for(let bt=1;bt<Tt.length;bt++){const U=Tt[wt],it=Tt[bt],_t=U.start+U.count,yt=B(it.start,T.width,4),It=B(U.start,T.width,4);it.start<=_t+1&&yt===It&&B(it.start+it.count-1,T.width,4)===yt?U.count=Math.max(U.count,it.start+it.count-U.start):(++wt,Tt[wt]=it)}Tt.length=wt+1;const lt=e.getParameter(n.UNPACK_ROW_LENGTH),ct=e.getParameter(n.UNPACK_SKIP_PIXELS),At=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let bt=0,U=Tt.length;bt<U;bt++){const it=Tt[bt],_t=Math.floor(it.start/4),yt=Math.ceil(it.count/4),It=_t%T.width,Nt=Math.floor(_t/T.width),Qt=yt,xt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,It),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(n.TEXTURE_2D,0,It,Nt,Qt,xt,Z,pt,T.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,lt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,At)}}function Q(R,T,Z){let pt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pt=n.TEXTURE_3D);const ut=at(R,T),Tt=T.source;e.bindTexture(pt,R.__webglTexture,n.TEXTURE0+Z);const wt=i.get(Tt);if(Tt.version!==wt.__version||ut===!0){if(e.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const xt=de.getPrimaries(de.workingColorSpace),ne=T.colorSpace===mi?null:de.getPrimaries(T.colorSpace),qt=T.colorSpace===mi||xt===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ct=v(T.image,!1,s.maxTextureSize);ct=Yt(T,ct);const At=r.convert(T.format,T.colorSpace),bt=r.convert(T.type);let U=y(T.internalFormat,At,bt,T.normalized,T.colorSpace,T.isVideoTexture);V(pt,T);let it;const _t=T.mipmaps,yt=T.isVideoTexture!==!0,It=wt.__version===void 0||ut===!0,Nt=Tt.dataReady,Qt=E(T,ct);if(T.isDepthTexture)U=x(T.format===1027,T.type),It&&(yt?e.texStorage2D(n.TEXTURE_2D,1,U,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,U,ct.width,ct.height,0,At,bt,null));else if(T.isDataTexture)if(_t.length>0){yt&&It&&e.texStorage2D(n.TEXTURE_2D,Qt,U,_t[0].width,_t[0].height);for(let xt=0,ne=_t.length;xt<ne;xt++)it=_t[xt],yt?Nt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,it.width,it.height,At,bt,it.data):e.texImage2D(n.TEXTURE_2D,xt,U,it.width,it.height,0,At,bt,it.data);T.generateMipmaps=!1}else yt?(It&&e.texStorage2D(n.TEXTURE_2D,Qt,U,ct.width,ct.height),Nt&&et(T,ct,At,bt)):e.texImage2D(n.TEXTURE_2D,0,U,ct.width,ct.height,0,At,bt,ct.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){yt&&It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,U,_t[0].width,_t[0].height,ct.depth);for(let xt=0,ne=_t.length;xt<ne;xt++)if(it=_t[xt],T.format!==1023)if(At!==null)if(yt){if(Nt)if(T.layerUpdates.size>0){const qt=fc(it.width,it.height,T.format,T.type);for(const Lt of T.layerUpdates){const re=it.data.subarray(Lt*qt/it.data.BYTES_PER_ELEMENT,(Lt+1)*qt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,Lt,it.width,it.height,1,At,re)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,it.width,it.height,ct.depth,At,it.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,U,it.width,it.height,ct.depth,0,it.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,it.width,it.height,ct.depth,At,bt,it.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,U,it.width,it.height,ct.depth,0,At,bt,it.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{yt&&It&&e.texStorage2D(n.TEXTURE_2D,Qt,U,_t[0].width,_t[0].height);for(let xt=0,ne=_t.length;xt<ne;xt++)it=_t[xt],T.format!==1023?At!==null?yt?Nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,it.width,it.height,At,it.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,U,it.width,it.height,0,it.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Nt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,it.width,it.height,At,bt,it.data):e.texImage2D(n.TEXTURE_2D,xt,U,it.width,it.height,0,At,bt,it.data)}else if(T.isDataArrayTexture)if(yt){if(It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,U,ct.width,ct.height,ct.depth),Nt)if(T.layerUpdates.size>0){const xt=fc(ct.width,ct.height,T.format,T.type);for(const ne of T.layerUpdates){const qt=ct.data.subarray(ne*xt/ct.data.BYTES_PER_ELEMENT,(ne+1)*xt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,ct.width,ct.height,1,At,bt,qt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,At,bt,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,U,ct.width,ct.height,ct.depth,0,At,bt,ct.data);else if(T.isData3DTexture)yt?(It&&e.texStorage3D(n.TEXTURE_3D,Qt,U,ct.width,ct.height,ct.depth),Nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,At,bt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,U,ct.width,ct.height,ct.depth,0,At,bt,ct.data);else if(T.isFramebufferTexture){if(It)if(yt)e.texStorage2D(n.TEXTURE_2D,Qt,U,ct.width,ct.height);else{let xt=ct.width,ne=ct.height;for(let qt=0;qt<Qt;qt++)e.texImage2D(n.TEXTURE_2D,qt,U,xt,ne,0,At,bt,null),xt>>=1,ne>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const xt=n.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==xt){xt.appendChild(ct),h.add(T),xt.onpaint=re=>{const Pe=re.changedElements;for(const je of h)Pe.includes(je.image)&&(je.needsUpdate=!0)},xt.requestPaint();return}let ne;try{ne=xt.getElementImageDefaultSize(ct)}catch(re){if(re.name!=="InvalidStateError")throw re;xt.requestPaint();return}const qt=Math.ceil(ne.width),Lt=Math.ceil(ne.height);if(qt===0||Lt===0)return;(It||R.__width!==qt||R.__height!==Lt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,qt,Lt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=qt,R.__height=Lt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ct,{width:qt,height:Lt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_t.length>0){if(yt&&It){const xt=Ct(_t[0]);e.texStorage2D(n.TEXTURE_2D,Qt,U,xt.width,xt.height)}for(let xt=0,ne=_t.length;xt<ne;xt++)it=_t[xt],yt?Nt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,At,bt,it):e.texImage2D(n.TEXTURE_2D,xt,U,At,bt,it);T.generateMipmaps=!1}else if(yt){if(It){const xt=Ct(ct);e.texStorage2D(n.TEXTURE_2D,Qt,U,xt.width,xt.height)}Nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,bt,ct)}else e.texImage2D(n.TEXTURE_2D,0,U,At,bt,ct);M(T)&&T.mipmapsAutoUpdate===!0&&S(pt),wt.__version=Tt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ot(R,T,Z){if(T.image.length!==6)return;const pt=at(R,T),ut=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+Z);const Tt=i.get(ut);if(ut.version!==Tt.__version||pt===!0){e.activeTexture(n.TEXTURE0+Z);const wt=de.getPrimaries(de.workingColorSpace),lt=T.colorSpace===mi?null:de.getPrimaries(T.colorSpace),ct=T.colorSpace===mi||wt===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);const At=T.isCompressedTexture||T.image[0].isCompressedTexture,bt=T.image[0]&&T.image[0].isDataTexture,U=[];for(let Lt=0;Lt<6;Lt++)!At&&!bt?U[Lt]=v(T.image[Lt],!0,s.maxCubemapSize):U[Lt]=bt?T.image[Lt].image:T.image[Lt],U[Lt]=Yt(T,U[Lt]);const it=U[0],_t=r.convert(T.format,T.colorSpace),yt=r.convert(T.type);let It=y(T.internalFormat,_t,yt,T.normalized,T.colorSpace);const Nt=T.isVideoTexture!==!0,Qt=Tt.__version===void 0||pt===!0,xt=ut.dataReady;let ne=E(T,it);V(n.TEXTURE_CUBE_MAP,T);let qt;if(T.isDepthTexture){if(It=x(T.format===1027,T.type),Qt)if(Nt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,It,it.width,it.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,It,it.width,it.height,0,_t,yt,null)}else if(At){Nt&&Qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,It,it.width,it.height);for(let Lt=0;Lt<6;Lt++){qt=U[Lt].mipmaps;for(let re=0;re<qt.length;re++){const Pe=qt[re];T.format!==1023?_t!==null?Nt?xt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,re,0,0,Pe.width,Pe.height,_t,Pe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,re,It,Pe.width,Pe.height,0,Pe.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,re,0,0,Pe.width,Pe.height,_t,yt,Pe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,re,It,Pe.width,Pe.height,0,_t,yt,Pe.data)}}}else{if(qt=T.mipmaps,Nt&&Qt){qt.length>0&&ne++;const Lt=Ct(U[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,It,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(bt){Nt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,U[Lt].width,U[Lt].height,_t,yt,U[Lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,It,U[Lt].width,U[Lt].height,0,_t,yt,U[Lt].data);for(let re=0;re<qt.length;re++){const je=qt[re].image[Lt].image;Nt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,re+1,0,0,je.width,je.height,_t,yt,je.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,re+1,It,je.width,je.height,0,_t,yt,je.data)}}else{Nt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,_t,yt,U[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,It,_t,yt,U[Lt]);for(let re=0;re<qt.length;re++){const Pe=qt[re];Nt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,re+1,0,0,_t,yt,Pe.image[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,re+1,It,_t,yt,Pe.image[Lt])}}}M(T)&&T.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Tt.__version=ut.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function st(R,T,Z,pt,ut,Tt){const wt=r.convert(Z.format,Z.colorSpace),lt=r.convert(Z.type),ct=y(Z.internalFormat,wt,lt,Z.normalized,Z.colorSpace),At=i.get(T),bt=i.get(Z);if(bt.__renderTarget=T,!At.__hasExternalTextures){const U=Math.max(1,T.width>>Tt),it=Math.max(1,T.height>>Tt);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,Tt,ct,U,it,T.depth,0,wt,lt,null):e.texImage2D(ut,Tt,ct,U,it,0,wt,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),gt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,ut,bt.__webglTexture,0,se(T)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,ut,bt.__webglTexture,Tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(R,T,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){const pt=T.depthTexture,ut=pt&&pt.isDepthTexture?pt.type:null,Tt=x(T.stencilBuffer,ut),wt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;gt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se(T),Tt,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,se(T),Tt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,R)}else{const pt=T.textures;for(let ut=0;ut<pt.length;ut++){const Tt=pt[ut],wt=r.convert(Tt.format,Tt.colorSpace),lt=r.convert(Tt.type),ct=y(Tt.internalFormat,wt,lt,Tt.normalized,Tt.colorSpace);gt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se(T),ct,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,se(T),ct,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ct,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(R,T,Z){const pt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ut=i.get(T.depthTexture);ut.__renderTarget=T;const Tt=pt?T.depthTexture.image[0]:T.depthTexture.image;(!ut.__webglTexture||Tt.width!==T.width||Tt.height!==T.height)&&(Tt.width=T.width,Tt.height=T.height,T.depthTexture.needsUpdate=!0),pt?Mt(T.depthTexture,0):mt(T.depthTexture,0);const wt=ut.__webglTexture,lt=se(T),ct=pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,At=T.depthTexture.format===1027?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===1026)gt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,ct,wt,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,At,ct,wt,0);else if(T.depthTexture.format===1027)gt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,ct,wt,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,At,ct,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ft(R){const T=i.get(R),Z=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const pt=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pt){const ut=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pt.removeEventListener("dispose",ut)};pt.addEventListener("dispose",ut),T.__depthDisposeCallback=ut}T.__boundDepthTexture=pt}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let pt=0;pt<6;pt++)St(T.__webglFramebuffer[pt],R,pt);else R.texture.mipmaps.length>0?St(T.__webglFramebuffer[0],R,0):St(T.__webglFramebuffer,R,0);else if(Z){T.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[pt]),T.__webglDepthbuffer[pt]===void 0)T.__webglDepthbuffer[pt]=n.createRenderbuffer(),Gt(T.__webglDepthbuffer[pt],R,!1);else{const ut=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=T.__webglDepthbuffer[pt];n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,Tt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Gt(T.__webglDepthbuffer,R,!1);else{const ut=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,Tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vt(R,T,Z){const pt=i.get(R);T!==void 0&&st(pt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Ft(R)}function Jt(R){const T=R.texture,Z=i.get(R),pt=i.get(T);R.addEventListener("dispose",I),L(R);const ut=R.textures,Tt=R.isWebGLCubeRenderTarget===!0,wt=ut.length>1;if(wt||(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=T.version,a.memory.textures++),Tt){Z.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(T.mipmaps.length>0){Z.__webglFramebuffer[lt]=[];for(let ct=0;ct<T.mipmaps.length;ct++)Z.__webglFramebuffer[lt][ct]=n.createFramebuffer()}else Z.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let lt=0;lt<T.mipmaps.length;lt++)Z.__webglFramebuffer[lt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(wt)for(let lt=0,ct=ut.length;lt<ct;lt++){const At=i.get(ut[lt]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&gt(R)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let lt=0;lt<ut.length;lt++){const ct=ut[lt];Z.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[lt]);const At=r.convert(ct.format,ct.colorSpace),bt=r.convert(ct.type),U=y(ct.internalFormat,At,bt,ct.normalized,ct.colorSpace,R.isXRRenderTarget===!0),it=se(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,U,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),Gt(Z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),V(n.TEXTURE_CUBE_MAP,T);for(let lt=0;lt<6;lt++)if(T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)st(Z.__webglFramebuffer[lt][ct],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct);else st(Z.__webglFramebuffer[lt],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);M(T)?S(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let lt=0,ct=ut.length;lt<ct;lt++){const At=ut[lt],bt=i.get(At);let U=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(U=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(U,bt.__webglTexture),V(U,At),st(Z.__webglFramebuffer,R,At,n.COLOR_ATTACHMENT0+lt,U,0),M(At)&&S(U)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(lt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,pt.__webglTexture),V(lt,T),T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)st(Z.__webglFramebuffer[ct],R,T,n.COLOR_ATTACHMENT0,lt,ct);else st(Z.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,lt,0);M(T)?S(lt):T.mipmaps.length>0&&n.texParameteri(lt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Ft(R)}function z(R){const T=R.textures;for(let Z=0,pt=T.length;Z<pt;Z++){const ut=T[Z];if(M(ut)&&ut.mipmapsAutoUpdate===!0){const Tt=A(R),wt=i.get(ut).__webglTexture;e.bindTexture(Tt,wt),S(Tt),e.unbindTexture()}}}const xe=[];function Dt(R){if(R.samples>0){if(gt(R)===!1){const T=R.textures,Z=R.width,pt=R.height;let ut=n.COLOR_BUFFER_BIT;const Tt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(R),lt=T.length>1;if(lt)for(let At=0;At<T.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let At=0;At<T.length;At++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[At]);const bt=i.get(T[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,bt,0)}n.blitFramebuffer(0,0,Z,pt,0,0,Z,pt,ut,n.NEAREST),c===!0&&(xe.length=0,xe.push(n.COLOR_ATTACHMENT0+At),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&xe.push(Tt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let At=0;At<T.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,wt.__webglColorRenderbuffer[At]);const bt=i.get(T[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){const T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function se(R){return Math.min(s.maxSamples,R.samples)}function gt(R){const T=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function oe(R){const T=a.render.frame;l.get(R)!==T&&(l.set(R,T),R.update())}function Yt(R,T){const Z=R.colorSpace,pt=R.format,ut=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Z!==sa&&Z!==mi&&(de.getTransfer(Z)===ye?(pt!==1023||ut!==1009)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ge("WebGLTextures: Unsupported texture color space:",Z)),T}function Ct(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=Et,this.resetTextureUnits=J,this.getTextureUnits=H,this.setTextureUnits=rt,this.setTexture2D=mt,this.setTexture2DArray=ht,this.setTexture3D=Ot,this.setTextureCube=Mt,this.rebindTextures=Vt,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=st,this.useMultisampledRTT=gt,this.dispose=F}function Og(n,t){function e(i,s=mi){let r;const a=de.getTransfer(s);if(i===1009)return n.UNSIGNED_BYTE;if(i===1017)return n.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return n.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return n.BYTE;if(i===1011)return n.SHORT;if(i===1012)return n.UNSIGNED_SHORT;if(i===1013)return n.INT;if(i===1014)return n.UNSIGNED_INT;if(i===1015)return n.FLOAT;if(i===1016)return n.HALF_FLOAT;if(i===1021)return n.ALPHA;if(i===1022)return n.RGB;if(i===1023)return n.RGBA;if(i===1026)return n.DEPTH_COMPONENT;if(i===1027)return n.DEPTH_STENCIL;if(i===1028)return n.RED;if(i===1029)return n.RED_INTEGER;if(i===1030)return n.RG;if(i===1031)return n.RG_INTEGER;if(i===1033)return n.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===36196||i===37492)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===37496)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return r.COMPRESSED_R11_EAC;if(i===37489)return r.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return r.COMPRESSED_RG11_EAC;if(i===37491)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===37808)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===36492)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===36283)return r.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Bg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zg=`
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

}`;class Gg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new vu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new cn({vertexShader:Bg,fragmentShader:zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kg extends Ui{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,u=null,l=null,h=null,f=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",d=new Gg,m={},v=e.getContextAttributes();let M=null,S=null;const A=[],y=[],x=new ft;let E=null,L=null;const b=new Sn;b.viewport=new De;const P=new Sn;P.viewport=new De;const I=[b,P],C=new qf;let N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let mt=A[q];return mt===void 0&&(mt=new Ha,A[q]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(q){let mt=A[q];return mt===void 0&&(mt=new Ha,A[q]=mt),mt.getGripSpace()},this.getHand=function(q){let mt=A[q];return mt===void 0&&(mt=new Ha,A[q]=mt),mt.getHandSpace()};function X(q){const mt=y.indexOf(q.inputSource);if(mt===-1)return;const ht=A[mt];ht!==void 0&&(ht.update(q.inputSource,q.frame,u||a),ht.dispatchEvent({type:q.type,data:q.inputSource}))}function D(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",G);for(let q=0;q<A.length;q++){const mt=y[q];mt!==null&&(y[q]=null,A[q].disconnect(mt))}N=null,F=null,d.reset();for(const q in m)delete m[q];if(t.setRenderTarget(M),p=null,f=null,h=null,s=null,S=null,Et.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),L!==null){const q=L.camera;q.fov=L.fov,q.zoom=L.zoom,q.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",D),s.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Ot=null,Mt=null;v.depth&&(Mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=v.stencil?1027:1026,Ot=v.stencil?1020:1014);const kt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new rn(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new ds(f.textureWidth,f.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ht={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new rn(p.framebufferWidth,p.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await s.requestReferenceSpace(o),Et.setContext(s),Et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function G(q){for(let mt=0;mt<q.removed.length;mt++){const ht=q.removed[mt],Ot=y.indexOf(ht);Ot>=0&&(y[Ot]=null,A[Ot].disconnect(ht))}for(let mt=0;mt<q.added.length;mt++){const ht=q.added[mt];let Ot=y.indexOf(ht);if(Ot===-1){for(let kt=0;kt<A.length;kt++)if(kt>=y.length){y.push(ht),Ot=kt;break}else if(y[kt]===null){y[kt]=ht,Ot=kt;break}if(Ot===-1)break}const Mt=A[Ot];Mt&&Mt.connect(ht)}}function W(q,mt){mt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(mt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let mt=q.near,ht=q.far;d.texture!==null&&(d.depthNear>0&&(mt=d.depthNear),d.depthFar>0&&(ht=d.depthFar)),C.near=P.near=b.near=mt,C.far=P.far=b.far=ht,(N!==C.near||F!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,F=C.far),C.layers.mask=q.layers.mask|6,b.layers.mask=C.layers.mask&-5,P.layers.mask=C.layers.mask&-3;const Ot=q.parent,Mt=C.cameras;W(C,Ot);for(let kt=0;kt<Mt.length;kt++)W(Mt[kt],Ot);C.projectionMatrix.copy(b.projectionMatrix),C.projectionMatrixInverse.copy(b.projectionMatrixInverse),L===null&&q.isPerspectiveCamera&&(L={camera:q,fov:q.fov,zoom:q.zoom}),J(q,C,Ot)};function J(q,mt,ht){ht===null?q.matrix.copy(mt.matrixWorld):(q.matrix.copy(ht.matrixWorld),q.matrix.invert(),q.matrix.multiply(mt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(mt.projectionMatrix),q.projectionMatrixInverse.copy(mt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ks*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(C)},this.getCameraTexture=function(q){return m[q]};let H=null;function rt(q,mt){if(l=mt.getViewerPose(u||a),g=mt,l!==null){const ht=l.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Ot=!1;ht.length!==C.cameras.length&&(C.cameras.length=0,Ot=!0);for(let nt=0;nt<ht.length;nt++){const V=ht[nt];let at=null;if(p!==null)at=p.getViewport(V);else{const et=h.getViewSubImage(f,V);at=et.viewport,nt===0&&(t.setRenderTargetTextures(S,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(S))}let B=I[nt];B===void 0&&(B=new Sn,B.layers.enable(nt),B.viewport=new De,I[nt]=B),B.matrix.fromArray(V.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(V.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(at.x,at.y,at.width,at.height),nt===0&&(C.matrix.copy(B.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ot===!0&&C.cameras.push(B)}const Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const nt=h.getDepthInformation(ht[0]);nt&&nt.isValid&&nt.texture&&d.init(nt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let nt=0;nt<ht.length;nt++){const V=ht[nt].camera;if(V){let at=m[V];at||(at=new vu,m[V]=at);const B=h.getCameraImage(V);at.sourceTexture=B}}}}for(let ht=0;ht<A.length;ht++){const Ot=y[ht],Mt=A[ht];Ot!==null&&Mt!==void 0&&Mt.update(Ot,mt,u||a)}H&&H(q,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),g=null}const Et=new Nu;Et.setAnimationLoop(rt),this.setAnimationLoop=function(q){H=q},this.dispose=function(){}}}const Hg=new $t,Xu=new ie;Xu.set(-1,0,0,0,1,0,0,0,1);function Vg(n,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,Cu(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,v,M,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),h(d,m)):m.isMeshPhongMaterial?(r(d,m),l(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,S)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),_(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?c(d,m,v,M):m.isSpriteMaterial?u(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===1&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===1&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);const v=t.get(m),M=v.envMap,S=v.envMapRotation;M&&(d.envMap.value=M,d.envMapRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Xu),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function c(d,m,v,M){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=M*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function l(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function h(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,v){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function _(d,m){const v=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Wg(n,t,e,i){let s={},r={};function a(v,M){const S=M.program;i.uniformBlockBinding(v,S,s[v.id])}function o(v,M){let S=s[v.id];S===void 0&&(g(v),S=c(v),s[v.id]=S,v.addEventListener("dispose",d));const A=M.program;i.updateUBOMapping(v,A);const y=t.render.frame;r[v.id]!==y&&(u(v),r[v.id]=y)}function c(v){const M=n.createBuffer(),S=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function u(v){const M=s[v.id],S=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let y=0,x=S.length;y<x;y++){const E=S[y];if(Array.isArray(E))for(let L=0,b=E.length;L<b;L++)l(E[L],y,L,A);else l(E,y,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function l(v,M,S,A){if(f(v,M,S,A)===!0){const y=v.__offset,x=v.value;if(Array.isArray(x)){let E=0;for(let L=0;L<x.length;L++){const b=x[L],P=_(b,!0);h(b,v.__data,E),E+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function h(v,M,S){typeof v=="number"||typeof v=="boolean"?M[S]=v:v.isMatrix3?(M[S]=v.elements[0],M[S+1]=v.elements[1],M[S+2]=v.elements[2],M[S+3]=0,M[S+4]=v.elements[3],M[S+5]=v.elements[4],M[S+6]=v.elements[5],M[S+7]=0,M[S+8]=v.elements[6],M[S+9]=v.elements[7],M[S+10]=v.elements[8],M[S+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-S),S):v.toArray(M,S)}function f(v,M,S,A){const y=v.value,x=M+"_"+S;if(Array.isArray(y)){A[x]===void 0&&(A[x]=[]);const E=A[x];let L=!1;for(let b=0;b<y.length;b++)p(y[b],E,b)===!0&&(L=!0);return L}return p(y,A,x)}function p(v,M,S){if(M[S]===void 0)return typeof v=="number"||typeof v=="boolean"?M[S]=v:ArrayBuffer.isView(v)?M[S]=v.slice():M[S]=v.clone(),!0;{const A=M[S];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return M[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){const M=v.uniforms;let S=0;const A=16;for(let x=0,E=M.length;x<E;x++){const L=Array.isArray(M[x])?M[x]:[M[x]];for(let b=0,P=L.length;b<P;b++){const I=L[b],C=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(M[x])||Array.isArray(I.value);let F=S;for(let D=0,G=C.length;D<G;D++){const W=C[D],J=_(W,N),H=S%A,rt=H%J.boundary,Et=H+rt;S+=rt,Et!==0&&A-Et<J.storage&&(S+=A-Et),D===0&&(F=S),S+=J.storage}const X=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new X((S-F)/Float32Array.BYTES_PER_ELEMENT),I.__offset=F}}const y=S%A;return y>0&&(S+=A-y),v.__size=S,v.__cache={},this}function _(v,M){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):te("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(v){const M=v.target;M.removeEventListener("dispose",d),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(const v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}const Xg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gn=null;function qg(){return Gn===null&&(Gn=new mu(Xg,16,16,1030,1016),Gn.name="DFG_LUT",Gn.minFilter=1006,Gn.magFilter=1006,Gn.wrapS=1001,Gn.wrapT=1001,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}class Yg{constructor(t={}){const{canvas:e=ph(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=1009}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const _=p,d=new Set([1033,1031,1029]),m=new Set([1009,1014,1012,1020,1017,1018]),v=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,y=null;const x=[],E=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let P=!1,I=null,C=null,N=null,F=null;this._outputColorSpace=He;let X=0,D=0,G=null,W=-1,J=null;const H=new De,rt=new De;let Et=null;const q=new Kt(0);let mt=0,ht=e.width,Ot=e.height,Mt=1,kt=null,dt=null;const nt=new De(0,0,ht,Ot),V=new De(0,0,ht,Ot);let at=!1;const B=new Js,et=new Vo;let Q=!1,ot=!1;const st=new $t,Gt=new O,St=new De,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Vt=!1;function Jt(){return G===null?Mt:1}let z=i;function xe(w,k){return e.getContext(w,k)}let Dt,se,gt,oe,Yt,Ct,R,T,Z,pt,ut,Tt,wt,lt,ct,At,bt,U,it,_t,yt,It,Nt;try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Uo}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),z===null){const k="webgl2";if(z=xe(k,w),z===null)throw xe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(w){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),ge("WebGLRenderer: "+w.message),w}function Qt(){Dt=new J0(z),Dt.init(),yt=new Og(z,Dt),se=new z0(z,Dt,t,yt),gt=new Fg(z,Dt),se.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),C=z.createFramebuffer(),N=z.createFramebuffer(),F=z.createFramebuffer(),oe=new j0(z),Yt=new Sg,Ct=new Ug(z,Dt,gt,Yt,se,yt,oe),R=new K0(b),T=new $f(z),It=new O0(z,T),Z=new $0(z,T,oe,It),pt=new em(z,Z,T,It,oe),U=new tm(z,se,Ct),ct=new G0(Yt),ut=new Mg(b,R,Dt,se,It,ct),Tt=new Vg(b,Yt),wt=new bg,lt=new Cg(Dt),bt=new U0(b,R,gt,pt,g,c),At=new Ng(b,pt,se),Nt=new Wg(z,oe,se,gt),it=new B0(z,Dt,oe),_t=new Q0(z,Dt,oe),oe.programs=ut.programs,b.capabilities=se,b.extensions=Dt,b.properties=Yt,b.renderLists=wt,b.shadowMap=At,b.state=gt,b.info=oe}_!==1009&&(L=new im(_,e.width,e.height,o,s,r));const xt=new kg(b,z);this.xr=xt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const w=Dt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Dt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(w){w===void 0||w===Mt||(Mt=w,this.setSize(ht,Ot,!1))},this.getSize=function(w){return w.set(ht,Ot)},this.setSize=function(w,k,tt=!0){if(xt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=w,Ot=k,e.width=Math.floor(w*Mt),e.height=Math.floor(k*Mt),tt===!0&&(e.style.width=w+"px",e.style.height=k+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(ht*Mt,Ot*Mt).floor()},this.setDrawingBufferSize=function(w,k,tt){ht=w,Ot=k,Mt=tt,e.width=Math.floor(w*tt),e.height=Math.floor(k*tt),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(_===1009){ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(H)},this.getViewport=function(w){return w.copy(nt)},this.setViewport=function(w,k,tt,K){w.isVector4?nt.set(w.x,w.y,w.z,w.w):nt.set(w,k,tt,K),gt.viewport(H.copy(nt).multiplyScalar(Jt()).round())},this.getScissor=function(w){return w.copy(V)},this.setScissor=function(w,k,tt,K){w.isVector4?V.set(w.x,w.y,w.z,w.w):V.set(w,k,tt,K),gt.scissor(rt.copy(V).multiplyScalar(Jt()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(w){gt.setScissorTest(at=w)},this.setOpaqueSort=function(w){kt=w},this.setTransparentSort=function(w){dt=w},this.getClearColor=function(w){return w.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,tt=!0){let K=0;if(w){let $=!1;if(G!==null){const Pt=G.texture.format;$=d.has(Pt)}if($){const Pt=G.texture.type,Bt=m.has(Pt),Rt=bt.getClearColor(),Ut=bt.getClearAlpha(),Wt=Rt.r,jt=Rt.g,fe=Rt.b;Bt?(v[0]=Wt,v[1]=jt,v[2]=fe,v[3]=Ut,z.clearBufferuiv(z.COLOR,0,v)):(M[0]=Wt,M[1]=jt,M[2]=fe,M[3]=Ut,z.clearBufferiv(z.COLOR,0,M))}else K|=z.COLOR_BUFFER_BIT}k&&(K|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),I=w},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),L!==null&&L.dispose(),bt.dispose(),wt.dispose(),lt.dispose(),Ct.dispose(),Yt.dispose(),R.dispose(),pt.dispose(),Z.dispose(),It.dispose(),Nt.dispose(),ut.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Ss),xt.removeEventListener("sessionend",Un),qn.stop()};function ne(w){w.preventDefault(),oa("WebGLRenderer: Context Lost."),P=!0}function qt(){oa("WebGLRenderer: Context Restored."),P=!1;const w=oe.autoReset,k=At.enabled,tt=At.autoUpdate,K=At.needsUpdate,$=At.type;Qt(),oe.autoReset=w,At.enabled=k,At.autoUpdate=tt,At.needsUpdate=K,At.type=$}function Lt(w){ge("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function re(w){const k=w.target;k.removeEventListener("dispose",re),Pe(k)}function Pe(w){je(w),Yt.remove(w)}function je(w){const k=Yt.get(w).programs;k!==void 0&&(k.forEach(function(tt){ut.releaseProgram(tt)}),(w.isShaderMaterial||w.isNodeMaterial)&&ut.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,tt,K,$,Pt){k===null&&(k=Ft);const Bt=$.isMesh&&$.matrixWorld.determinantAffine()<0,Rt=sr(w,k,tt,K,$);gt.setMaterial(K,Bt);let Ut=tt.index,Wt=1;if(K.wireframe===!0){if(Ut=Z.getWireframeAttribute(tt),Ut===void 0)return;Wt=2}const jt=tt.drawRange,fe=tt.attributes.position;let Xt=jt.start*Wt,ae=(jt.start+jt.count)*Wt;Pt!==null&&(Xt=Math.max(Xt,Pt.start*Wt),ae=Math.min(ae,(Pt.start+Pt.count)*Wt)),Ut!==null?(Xt=Math.max(Xt,0),ae=Math.min(ae,Ut.count)):fe!=null&&(Xt=Math.max(Xt,0),ae=Math.min(ae,fe.count));const Te=ae-Xt;if(Te<0||Te===1/0)return;It.setup($,K,Rt,tt,Ut);let be,ve=it;if(Ut!==null&&(be=T.get(Ut),ve=_t,ve.setIndex(be)),$.isMesh)K.wireframe===!0?(gt.setLineWidth(K.wireframeLinewidth*Jt()),ve.setMode(z.LINES)):ve.setMode(z.TRIANGLES);else if($.isLine){let Y=K.linewidth;Y===void 0&&(Y=1),gt.setLineWidth(Y*Jt()),$.isLineSegments?ve.setMode(z.LINES):$.isLineLoop?ve.setMode(z.LINE_LOOP):ve.setMode(z.LINE_STRIP)}else $.isPoints?ve.setMode(z.POINTS):$.isSprite&&ve.setMode(z.TRIANGLES);if($.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))ve.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Y=$._multiDrawStarts,j=$._multiDrawCounts,vt=$._multiDrawCount,Ht=Ut?T.get(Ut).bytesPerElement:1,Se=Yt.get(K).currentProgram.getUniforms();for(let le=0;le<vt;le++)Se.setValue(z,"_gl_DrawID",le),ve.render(Y[le]/Ht,j[le])}else if($.isInstancedMesh)ve.renderInstances(Xt,Te,$.count);else if(tt.isInstancedBufferGeometry){const Y=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,j=Math.min(tt.instanceCount,Y);ve.renderInstances(Xt,Te,j)}else ve.render(Xt,Te)};function vi(w,k,tt,K){I!==null&&w.isNodeMaterial&&I.setObject(K,w),Q===!0&&ct.setState(w,tt,!1),w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=1,w.needsUpdate=!0,Si(w,k,K),w.side=0,w.needsUpdate=!0,Si(w,k,K),w.side=2):Si(w,k,K)}this.compile=function(w,k,tt=null){tt===null&&(tt=w),I!==null&&I.renderStart(w,k,tt),y=lt.get(tt),y.init(k),E.push(y),tt.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),w!==tt&&w.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights(),I!==null&&I.updateLights(y.state.lightsArray),ot=this.localClippingEnabled,Q=ct.init(this.clippingPlanes,ot),Q===!0&&ct.setGlobalState(this.clippingPlanes,k),I!==null&&At.render(y.state.shadowsArray,tt,k);const K=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Pt=$.material;if(Pt)if(Array.isArray(Pt))for(let Bt=0;Bt<Pt.length;Bt++){const Rt=Pt[Bt];vi(Rt,tt,k,$),K.add(Rt)}else vi(Pt,tt,k,$),K.add(Pt)}),y=E.pop(),I!==null&&I.renderEnd(),K},this.compileAsync=function(w,k,tt=null){const K=this.compile(w,k,tt);return new Promise($=>{function Pt(){if(K.forEach(function(Bt){const Ut=Yt.get(Bt).currentProgram;(Ut===void 0||Ut.isReady())&&K.delete(Bt)}),K.size===0){$(w);return}setTimeout(Pt,10)}Dt.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let li=null;function Bi(w){li&&li(w)}function Ss(){qn.stop()}function Un(){qn.start()}const qn=new Nu;qn.setAnimationLoop(Bi),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(w){li=w,xt.setAnimationLoop(w),w===null?qn.stop():qn.start()},xt.addEventListener("sessionstart",Ss),xt.addEventListener("sessionend",Un),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(w,k);const tt=xt.enabled===!0&&xt.isPresenting===!0,K=L!==null&&(G===null||tt)&&L.begin(b,G);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(k),k=xt.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,k,G),y=lt.get(w,E.length),y.init(k),y.state.textureUnits=Ct.getTextureUnits(),E.push(y),st.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?et.setFromArrayCamera(k):B.setFromProjectionMatrix(st,2e3,k.reversedDepth),ot=this.localClippingEnabled,Q=ct.init(this.clippingPlanes,ot),A=wt.get(w,x.length),A.init(),x.push(A),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){const Bt=b.xr.getDepthSensingMesh();Bt!==null&&zi(Bt,k,-1/0,b.sortObjects)}zi(w,k,0,b.sortObjects),A.finish(),I!==null&&I.updateLights(y.state.lightsArray),b.sortObjects===!0&&A.sort(kt,dt),Vt=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,Vt&&bt.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),Q===!0&&ct.beginShadows();const $=y.state.shadowsArray;if(At.render($,w,k),Q===!0&&ct.endShadows(),(K&&L.hasRenderPass())===!1){const Bt=A.opaque,Rt=A.transmissive;if(y.setupLights(),k.isArrayCamera){const Ut=k.cameras;if(Rt.length>0)for(let Wt=0,jt=Ut.length;Wt<jt;Wt++){const fe=Ut[Wt];Mi(Bt,Rt,w,fe)}Vt&&bt.render(w);for(let Wt=0,jt=Ut.length;Wt<jt;Wt++){const fe=Ut[Wt];ys(A,w,fe,fe.viewport)}}else Rt.length>0&&Mi(Bt,Rt,w,k),Vt&&bt.render(w),ys(A,w,k)}G!==null&&D===0&&(Ct.updateMultisampleRenderTarget(G),Ct.updateRenderTargetMipmap(G)),K&&L.end(b),w.isScene===!0&&w.onAfterRender(b,w,k),It.resetDefaultState(),W=-1,J=null,E.pop(),E.length>0?(y=E[E.length-1],Ct.setTextureUnits(y.state.textureUnits),Q===!0&&ct.setGlobalState(b.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,I!==null&&I.renderEnd()};function zi(w,k,tt,K){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)tt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){const Bt=k.isArrayCamera?et:B;if(!w.frustumCulled||w.intersectsFrustum(Bt)){K&&St.setFromMatrixPosition(w.matrixWorld).applyMatrix4(st);const Rt=pt.update(w),Ut=w.material;Ut.visible&&A.push(w,Rt,Ut,tt,St.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){const Bt=k.isArrayCamera?et:B;if(!w.frustumCulled||w.intersectsFrustum(Bt)){const Rt=pt.update(w),Ut=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),St.copy(w.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),St.copy(Rt.boundingSphere.center)),St.applyMatrix4(w.matrixWorld).applyMatrix4(st)),Array.isArray(Ut)){const Wt=Rt.groups;for(let jt=0,fe=Wt.length;jt<fe;jt++){const Xt=Wt[jt],ae=Ut[Xt.materialIndex];ae&&ae.visible&&A.push(w,Rt,ae,tt,St.z,Xt,k)}}else Ut.visible&&A.push(w,Rt,Ut,tt,St.z,null,k)}}}const Pt=w.children;for(let Bt=0,Rt=Pt.length;Bt<Rt;Bt++)zi(Pt[Bt],k,tt,K)}function ys(w,k,tt,K){const{opaque:$,transmissive:Pt,transparent:Bt}=w;y.setupLightsView(tt),Q===!0&&ct.setGlobalState(b.clippingPlanes,tt),K&&gt.viewport(H.copy(K)),$.length>0&&ci($,k,tt),Pt.length>0&&ci(Pt,k,tt),Bt.length>0&&ci(Bt,k,tt),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Mi(w,k,tt,K){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[K.id]===void 0){const Xt=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[K.id]=new rn(1,1,{generateMipmaps:!0,type:Xt?1016:1009,minFilter:1008,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}const Pt=y.state.transmissionRenderTarget[K.id],Bt=K.viewport||H;Pt.setSize(Bt.z*b.transmissionResolutionScale,Bt.w*b.transmissionResolutionScale);const Rt=b.getRenderTarget(),Ut=b.getActiveCubeFace(),Wt=b.getActiveMipmapLevel();b.setRenderTarget(Pt),b.getClearColor(q),mt=b.getClearAlpha(),mt<1&&b.setClearColor(16777215,.5),b.clear(),Vt&&bt.render(tt);const jt=b.toneMapping;b.toneMapping=0;const fe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),y.setupLightsView(K),Q===!0&&ct.setGlobalState(b.clippingPlanes,K),ci(w,tt,K),Ct.updateMultisampleRenderTarget(Pt),Ct.updateRenderTargetMipmap(Pt),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let ae=0,Te=k.length;ae<Te;ae++){const be=k[ae],{object:ve,geometry:Y,material:j,group:vt}=be;if(j.side===2&&ve.layers.test(K.layers)){const Ht=j.side;j.side=1,j.needsUpdate=!0,bs(ve,tt,K,Y,j,vt),j.side=Ht,j.needsUpdate=!0,Xt=!0}}Xt===!0&&(Ct.updateMultisampleRenderTarget(Pt),Ct.updateRenderTargetMipmap(Pt))}b.setRenderTarget(Rt,Ut,Wt),b.setClearColor(q,mt),fe!==void 0&&(K.viewport=fe),b.toneMapping=jt}function ci(w,k,tt){const K=k.isScene===!0?k.overrideMaterial:null;for(let $=0,Pt=w.length;$<Pt;$++){const Bt=w[$],{object:Rt,geometry:Ut,group:Wt}=Bt;let jt=Bt.material;jt.allowOverride===!0&&K!==null&&(jt=K),Rt.layers.test(tt.layers)&&bs(Rt,k,tt,Ut,jt,Wt)}}function bs(w,k,tt,K,$,Pt){I!==null&&$.isNodeMaterial&&I.setObject(w,$),w.onBeforeRender(b,k,tt,K,$,Pt),w.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(b,k,tt,K,w,Pt),$.transparent===!0&&$.side===2&&$.forceSinglePass===!1?($.side=1,$.needsUpdate=!0,b.renderBufferDirect(tt,k,K,$,w,Pt),$.side=0,$.needsUpdate=!0,b.renderBufferDirect(tt,k,K,$,w,Pt),$.side=2):b.renderBufferDirect(tt,k,K,$,w,Pt),w.onAfterRender(b,k,tt,K,$,Pt)}function nr(w){let k=0;for(const tt of w)tt.texture!==null&&k++;return k}function Si(w,k,tt){k.isScene!==!0&&(k=Ft);const K=Yt.get(w),$=y.state.lights,Pt=y.state.shadowsArray,Bt=$.state.version,Rt=ut.getParameters(w,$.state,Pt,k,tt,y.state.lightProbeGridArray),Ut=ut.getProgramCacheKey(Rt);let Wt=K.programs;K.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,K.fog=k.fog;const jt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;K.envMap=R.get(w.envMap||K.environment,jt),K.envMapRotation=K.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Wt===void 0&&(w.addEventListener("dispose",re),Wt=new Map,K.programs=Wt,K.programVariants=new Map);let fe=Wt.get(Ut);if(fe!==void 0){if(K.currentProgram===fe&&K.lightsStateVersion===Bt)return ir(w,Rt),fe}else Rt.uniforms=ut.getUniforms(w),I!==null&&w.isNodeMaterial&&I.build(w,tt,Rt),w.onBeforeCompile(Rt,b),fe=ut.acquireProgram(Rt,Ut),Wt.set(Ut,fe),K.uniforms=Rt.uniforms;const Xt=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Xt.clippingPlanes=ct.uniform),ir(w,Rt),K.needsLights=Ea(w),K.lightsStateVersion=Bt,K.needsLights&&(Xt.ambientLightColor.value=$.state.ambient,Xt.sunLights.value=$.state.sun,Xt.sunLightShadows.value=$.state.sunShadow,Xt.directionalLights.value=$.state.directional,Xt.directionalLightShadows.value=$.state.directionalShadow,Xt.spotLights.value=$.state.spot,Xt.spotLightShadows.value=$.state.spotShadow,Xt.rectAreaLights.value=$.state.rectArea,Xt.ltc_1.value=$.state.rectAreaLTC1,Xt.ltc_2.value=$.state.rectAreaLTC2,Xt.pointLights.value=$.state.point,Xt.pointLightShadows.value=$.state.pointShadow,Xt.hemisphereLights.value=$.state.hemi,Xt.sunShadowMatrix.value=$.state.sunShadowMatrix,Xt.sunShadowCascade.value=$.state.sunShadowCascade,Xt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Xt.spotLightMatrix.value=$.state.spotLightMatrix,Xt.spotLightMap.value=$.state.spotLightMap,Xt.pointShadowMatrix.value=$.state.pointShadowMatrix),K.numLightProbeGrids=nr(y.state.lightProbeGridArray),K.currentProgram=fe,K.uniformsList=null,fe}function Gi(w,k,tt,K,$){const Pt=Yt.get(w),Bt=Pt.currentProgram.id+","+K+","+$;let Rt=Pt.programVariants.get(Bt);return Rt===void 0?(Rt=Si(w,k,tt),Pt.programVariants.set(Bt,Rt)):(Pt.currentProgram=Rt,Pt.uniformsList=null,Pt.outputColorSpace=K,Pt.toneMapping=$),Rt}function Es(w){if(w.uniformsList===null){const k=w.currentProgram.getUniforms();w.uniformsList=jr.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function ir(w,k){const tt=Yt.get(w);tt.outputColorSpace=k.outputColorSpace,tt.batching=k.batching,tt.batchingColor=k.batchingColor,tt.instancing=k.instancing,tt.instancingColor=k.instancingColor,tt.instancingMorph=k.instancingMorph,tt.skinning=k.skinning,tt.morphTargets=k.morphTargets,tt.morphNormals=k.morphNormals,tt.morphColors=k.morphColors,tt.morphTargetsCount=k.morphTargetsCount,tt.numClippingPlanes=k.numClippingPlanes,tt.numIntersection=k.numClipIntersection,tt.vertexAlphas=k.vertexAlphas,tt.vertexTangents=k.vertexTangents,tt.toneMapping=k.toneMapping}function sr(w,k,tt,K,$){k.isScene!==!0&&(k=Ft),Ct.resetTextureUnits();const Pt=k.fog,Bt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?k.environment:null,Rt=G===null?b.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:de.workingColorSpace,Ut=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Wt=R.get(K.envMap||Bt,Ut),jt=K.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,fe=!!tt.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Xt=!!tt.morphAttributes.position,ae=!!tt.morphAttributes.normal,Te=!!tt.morphAttributes.color;let be=0;K.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(be=b.toneMapping);const ve=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Y=ve!==void 0?ve.length:0,j=Yt.get(K),vt=y.state.lights;if(Q===!0&&(ot===!0||w!==J)){const we=w===J&&K.id===W;ct.setState(K,w,we)}let Ht=!1,Se=!1;K.version===j.__version?j.needsLights&&j.lightsStateVersion!==vt.state.version||$.isBatchedMesh&&j.batching===!1||!$.isBatchedMesh&&j.batching===!0||$.isBatchedMesh&&j.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&j.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&j.instancing===!1||!$.isInstancedMesh&&j.instancing===!0||$.isSkinnedMesh&&j.skinning===!1||!$.isSkinnedMesh&&j.skinning===!0||$.isInstancedMesh&&j.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&j.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&j.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&j.instancingMorph===!1&&$.morphTexture!==null||j.envMap!==Wt||K.fog===!0&&j.fog!==Pt||j.numClippingPlanes!==void 0&&(j.numClippingPlanes!==ct.numPlanes||j.numIntersection!==ct.numIntersection)||j.vertexAlphas!==jt||j.vertexTangents!==fe||j.morphTargets!==Xt||j.morphNormals!==ae||j.morphColors!==Te||j.morphTargetsCount!==Y||j.numLightProbeGrids!==nr(y.state.lightProbeGridArray)?Ht=!0:(j.outputColorSpace!==Rt||j.toneMapping!==be)&&(Se=!0):(Ht=!0,j.__version=K.version);let le=j.currentProgram;(Ht===!0||Se===!0)&&(le=Se===!0?Gi(K,k,$,Rt,be):Si(K,k,$),I&&K.isNodeMaterial&&I.onUpdateProgram(K,le,j));let ze=!1,hn=!1,En=!1;const pe=le.getUniforms(),Re=j.uniforms;if(gt.useProgram(le.program)&&(ze=!0,hn=!0,En=!0),K.id!==W&&(W=K.id,hn=!0),ze||J!==w){gt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),pe.setValue(z,"projectionMatrix",w.projectionMatrix),pe.setValue(z,"viewMatrix",w.matrixWorldInverse);const Oe=pe.map.cameraPosition;Oe!==void 0&&Oe.setValue(z,Gt.setFromMatrixPosition(w.matrixWorld)),se.logarithmicDepthBuffer&&pe.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&pe.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),J!==w&&(J=w,hn=!0,En=!0)}if(j.needsLights&&(vt.state.sunShadowMap.length>0&&pe.setValue(z,"sunShadowMap",vt.state.sunShadowMap,Ct),vt.state.directionalShadowMap.length>0&&pe.setValue(z,"directionalShadowMap",vt.state.directionalShadowMap,Ct),vt.state.spotShadowMap.length>0&&pe.setValue(z,"spotShadowMap",vt.state.spotShadowMap,Ct),vt.state.pointShadowMap.length>0&&pe.setValue(z,"pointShadowMap",vt.state.pointShadowMap,Ct)),$.isSkinnedMesh){pe.setOptional(z,$,"bindMatrix"),pe.setOptional(z,$,"bindMatrixInverse");const we=$.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),pe.setValue(z,"boneTexture",we.boneTexture,Ct))}$.isBatchedMesh&&(pe.setOptional(z,$,"batchingTexture"),pe.setValue(z,"batchingTexture",$._matricesTexture,Ct),pe.setOptional(z,$,"batchingIdTexture"),pe.setValue(z,"batchingIdTexture",$._indirectTexture,Ct),pe.setOptional(z,$,"batchingColorTexture"),$._colorsTexture!==null&&pe.setValue(z,"batchingColorTexture",$._colorsTexture,Ct));const on=tt.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&U.update($,tt,le),(hn||j.receiveShadow!==$.receiveShadow)&&(j.receiveShadow=$.receiveShadow,pe.setValue(z,"receiveShadow",$.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&k.environment!==null&&(Re.envMapIntensity.value=k.environmentIntensity),Re.dfgLUT!==void 0&&(Re.dfgLUT.value=qg()),hn){if(pe.setValue(z,"toneMappingExposure",b.toneMappingExposure),j.needsLights&&rr(Re,En),Pt&&K.fog===!0&&Tt.refreshFogUniforms(Re,Pt),Tt.refreshMaterialUniforms(Re,K,Mt,Ot,y.state.transmissionRenderTarget[w.id]),j.needsLights&&j.numLightProbeGrids>0){const we=S;let Oe=0;for(const gn of y.state.lightProbeGridArray)gn.texture!==null&&(we.textures[Oe]=gn.texture,we.min[Oe]=gn.boundingBox.min,we.max[Oe]=gn.boundingBox.max,we.resolution[Oe]=gn.resolution,we.intensity[Oe]=gn.intensity,Oe++);for(const gn in we)we[gn].length=Oe;Re.probesSH.value=we.textures,Re.probesMin.value=we.min,Re.probesMax.value=we.max,Re.probesResolution.value=we.resolution,Re.probesIntensity.value=we.intensity}jr.upload(z,Es(j),Re,Ct)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(jr.upload(z,Es(j),Re,Ct),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&pe.setValue(z,"center",$.center),pe.setValue(z,"modelViewMatrix",$.modelViewMatrix),pe.setValue(z,"normalMatrix",$.normalMatrix),pe.setValue(z,"modelMatrix",$.matrixWorld),K.uniformsGroups!==void 0){const we=K.uniformsGroups;for(let Oe=0,gn=we.length;Oe<gn;Oe++){const On=we[Oe];Nt.update(On,le),Nt.bind(On,le)}}return le}function rr(w,k){w.ambientLightColor.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Ea(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(w,k,tt){const K=Yt.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Yt.get(w.texture).__webglTexture=k,Yt.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:tt,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){const tt=Yt.get(w);tt.__webglFramebuffer=k,tt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,tt=0){G=w,X=k,D=tt;let K=null,$=!1,Pt=!1;if(w){const Rt=Yt.get(w);if(Rt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(z.FRAMEBUFFER,Rt.__webglFramebuffer),H.copy(w.viewport),rt.copy(w.scissor),Et=w.scissorTest,gt.viewport(H),gt.scissor(rt),gt.setScissorTest(Et),W=-1;return}else if(Rt.__webglFramebuffer===void 0)Ct.setupRenderTarget(w);else if(Rt.__hasExternalTextures)Ct.rebindTextures(w,Yt.get(w.texture).__webglTexture,Yt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const jt=w.depthTexture;if(Rt.__boundDepthTexture!==jt){if(jt!==null&&Yt.has(jt)&&(w.width!==jt.image.width||w.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ct.setupDepthRenderbuffer(w)}}const Ut=w.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Pt=!0);const Wt=Yt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Wt[k])?K=Wt[k][tt]:K=Wt[k],$=!0):w.samples>0&&Ct.useMultisampledRTT(w)===!1?K=Yt.get(w).__webglMultisampledFramebuffer:Array.isArray(Wt)?K=Wt[tt]:K=Wt,H.copy(w.viewport),rt.copy(w.scissor),Et=w.scissorTest}else H.copy(nt).multiplyScalar(Mt).round(),rt.copy(V).multiplyScalar(Mt).round(),Et=at;if(tt!==0&&(K=C),gt.bindFramebuffer(z.FRAMEBUFFER,K)&&gt.drawBuffers(w,K),gt.viewport(H),gt.scissor(rt),gt.setScissorTest(Et),$){const Rt=Yt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Rt.__webglTexture,tt)}else if(Pt){const Rt=k;for(let Ut=0;Ut<w.textures.length;Ut++){const Wt=Yt.get(w.textures[Ut]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ut,Wt.__webglTexture,tt,Rt)}}else if(w!==null&&tt!==0){const Rt=Yt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Rt.__webglTexture,tt)}W=-1};function ar(w){const k=Yt.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=se.textureFormatReadable(w.format),k.__typeReadable=se.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,tt,K,$,Pt,Bt,Rt=0){if(!(w&&w.isWebGLRenderTarget)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ut=Ut[Bt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){const Wt=gt.getBoundFramebuffer(z.READ_FRAMEBUFFER);gt.bindFramebuffer(z.READ_FRAMEBUFFER,Ut);try{const jt=w.textures[Rt],fe=jt.format,Xt=jt.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Rt);const ae=ar(jt);if(ae.__formatReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-K&&tt>=0&&tt<=w.height-$&&z.readPixels(k,tt,K,$,yt.convert(fe),yt.convert(Xt),Pt)}finally{gt.bindFramebuffer(z.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(w,k,tt,K,$,Pt,Bt,Rt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ut=Ut[Bt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(k>=0&&k<=w.width-K&&tt>=0&&tt<=w.height-$){const Wt=gt.getBoundFramebuffer(z.READ_FRAMEBUFFER);gt.bindFramebuffer(z.READ_FRAMEBUFFER,Ut);const jt=w.textures[Rt],fe=jt.format,Xt=jt.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Rt);const ae=ar(jt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Te=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Te),z.bufferData(z.PIXEL_PACK_BUFFER,Pt.byteLength,z.STREAM_READ),z.readPixels(k,tt,K,$,yt.convert(fe),yt.convert(Xt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(z.READ_FRAMEBUFFER,Wt);const be=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await mh(z,be,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Te),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Pt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Te),z.deleteSync(be),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,tt=0){const K=Math.pow(2,-tt),$=Math.floor(w.image.width*K),Pt=Math.floor(w.image.height*K),Bt=k!==null?k.x:0,Rt=k!==null?k.y:0;Ct.setTexture2D(w,0),gt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,tt,0,0,Bt,Rt,$,Pt),gt.unbindTexture()},this.copyTextureToTexture=function(w,k,tt=null,K=null,$=0,Pt=0){let Bt,Rt,Ut,Wt,jt,fe,Xt,ae,Te;const be=w.isCompressedTexture?w.mipmaps[Pt]:w.image;if(tt!==null)Bt=tt.max.x-tt.min.x,Rt=tt.max.y-tt.min.y,Ut=tt.isBox3?tt.max.z-tt.min.z:1,Wt=tt.min.x,jt=tt.min.y,fe=tt.isBox3?tt.min.z:0;else{const pe=Math.pow(2,-$);Bt=Math.floor(w.width*pe),Rt=Math.floor(w.height*pe),w.isDataArrayTexture?Ut=be.depth:w.isData3DTexture?Ut=Math.floor(be.depth*pe):Ut=1,Wt=0,jt=0,fe=0}K!==null?(Xt=K.x,ae=K.y,Te=K.z):(Xt=0,ae=0,Te=0);const ve=yt.convert(k.format),Y=yt.convert(k.type);let j;k.isData3DTexture?(Ct.setTexture3D(k,0),j=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ct.setTexture2DArray(k,0),j=z.TEXTURE_2D_ARRAY):(Ct.setTexture2D(k,0),j=z.TEXTURE_2D),gt.activeTexture(z.TEXTURE0),gt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),gt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),gt.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);const vt=gt.getParameter(z.UNPACK_ROW_LENGTH),Ht=gt.getParameter(z.UNPACK_IMAGE_HEIGHT),Se=gt.getParameter(z.UNPACK_SKIP_PIXELS),le=gt.getParameter(z.UNPACK_SKIP_ROWS),ze=gt.getParameter(z.UNPACK_SKIP_IMAGES);gt.pixelStorei(z.UNPACK_ROW_LENGTH,be.width),gt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,be.height),gt.pixelStorei(z.UNPACK_SKIP_PIXELS,Wt),gt.pixelStorei(z.UNPACK_SKIP_ROWS,jt),gt.pixelStorei(z.UNPACK_SKIP_IMAGES,fe);const hn=w.isDataArrayTexture||w.isData3DTexture,En=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){const pe=Yt.get(w),Re=Yt.get(k),on=Yt.get(pe.__renderTarget),we=Yt.get(Re.__renderTarget);gt.bindFramebuffer(z.READ_FRAMEBUFFER,on.__webglFramebuffer),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Oe=0;Oe<Ut;Oe++)hn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Yt.get(w).__webglTexture,$,fe+Oe),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Yt.get(k).__webglTexture,Pt,Te+Oe)),z.blitFramebuffer(Wt,jt,Wt+Bt,jt+Rt,Xt,ae,Xt+Bt,ae+Rt,z.DEPTH_BUFFER_BIT,z.NEAREST);gt.bindFramebuffer(z.READ_FRAMEBUFFER,null),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||Yt.has(w)){const pe=Yt.get(w),Re=Yt.get(k);gt.bindFramebuffer(z.READ_FRAMEBUFFER,N),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,F);for(let on=0;on<Ut;on++)hn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pe.__webglTexture,$,fe+on):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pe.__webglTexture,$),En?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Re.__webglTexture,Pt,Te+on):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Re.__webglTexture,Pt),$!==0?z.blitFramebuffer(Wt,jt,Wt+Bt,jt+Rt,Xt,ae,Xt+Bt,ae+Rt,z.COLOR_BUFFER_BIT,z.NEAREST):En?z.copyTexSubImage3D(j,Pt,Xt,ae,Te+on,Wt,jt,Bt,Rt):z.copyTexSubImage2D(j,Pt,Xt,ae,Wt,jt,Bt,Rt);gt.bindFramebuffer(z.READ_FRAMEBUFFER,null),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else En?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(j,Pt,Xt,ae,Te,Bt,Rt,Ut,ve,Y,be.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(j,Pt,Xt,ae,Te,be.width,be.height,Ut,ve,be.data):z.texSubImage3D(j,Pt,Xt,ae,Te,Bt,Rt,Ut,ve,Y,be):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Pt,Xt,ae,Bt,Rt,ve,Y,be.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Pt,Xt,ae,be.width,be.height,ve,be.data):z.texSubImage2D(z.TEXTURE_2D,Pt,Xt,ae,Bt,Rt,ve,Y,be);gt.pixelStorei(z.UNPACK_ROW_LENGTH,vt),gt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ht),gt.pixelStorei(z.UNPACK_SKIP_PIXELS,Se),gt.pixelStorei(z.UNPACK_SKIP_ROWS,le),gt.pixelStorei(z.UNPACK_SKIP_IMAGES,ze),Pt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(j),gt.unbindTexture()},this.initRenderTarget=function(w){Yt.get(w).__webglFramebuffer===void 0&&Ct.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ct.setTextureCube(w,0):w.isData3DTexture?Ct.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ct.setTexture2DArray(w,0):Ct.setTexture2D(w,0),gt.unbindTexture()},this.resetState=function(){X=0,D=0,G=null,gt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}const ta={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ms{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Zg=new Qo(-1,1,1,-1,0,1);class Kg extends Le{constructor(){super(),this.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ce([0,2,0,0,2,0],2))}}const Jg=new Kg;class el{constructor(t){this._mesh=new Ee(Jg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Zg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class $g extends Ms{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof cn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=tr.clone(t.uniforms),this.material=new cn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new el(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Nc extends Ms{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Qg extends Ms{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class jg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new ft);this._width=i.width,this._height=i.height,e=new rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:1016}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $g(ta),this.copyPass.material.blending=0,this.timer=new Yf}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Nc!==void 0&&(a instanceof Nc?i=!0:a instanceof Qg&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ft);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Wr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class t_ extends Ms{constructor(){super(),this.isOutputPass=!0,this.uniforms=tr.clone(Wr.uniforms),this.material=new Pu({name:Wr.name,uniforms:this.uniforms,vertexShader:Wr.vertexShader,fragmentShader:Wr.fragmentShader}),this._fsQuad=new el(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},de.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class e_ extends Ms{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Kt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const n_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Kt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class gs extends Ms{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new ft(t.x,t.y):new ft(256,256),this.clearColor=new Kt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new rn(r,a,{type:1016,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const h=new rn(r,a,{type:1016,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+l,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new rn(r,a,{type:1016,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+l,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=n_;this.highPassUniforms=tr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new cn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new ft(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=tr.clone(ta.uniforms),this.blendMaterial=new cn({uniforms:this.copyUniforms,vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Kt,this._oldClearAlpha=1,this._basic=new yn,this._fsQuad=new el(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ft(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=gs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=gs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const s=[],r=[];for(let a=1;a<t;a+=2){const o=e[a],c=a+1<t?e[a+1]:0,u=o+c;s.push((a*o+(a+1)*c)/u),r.push(u)}return new cn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ft(.5,.5)},direction:{value:new ft(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new cn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}gs.BlurDirectionX=new ft(1,0);gs.BlurDirectionY=new ft(0,1);function ba(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new Le;c.morphTargetsRelative=o;let u=0;for(let l=0;l<n.length;++l){const h=n[l];let f=0,p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,g,l),u+=g}}if(e){let l=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+l);l+=n[f].attributes.position.count}c.setIndex(h)}for(const l in r){const h=Fc(r[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,h)}for(const l in a){const h=a[l][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let f=0;f<h;++f){const p=[];for(let _=0;_<a[l].length;++_)p.push(a[l][_][f]);const g=Fc(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(g)}}}return c}function Fc(n){let t,e,i,s=-1,r=0;for(let u=0;u<n.length;++u){const l=n[u];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=l.normalized),i!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const h=l.isInterleavedBufferAttribute?1015:l.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}const a=new t(r),o=new un(a,e,i);let c=0;for(let u=0;u<n.length;++u){const l=n[u];if(l.isInterleavedBufferAttribute){const h=c/e;for(let f=0,p=l.count;f<p;f++)for(let g=0;g<e;g++){const _=l.getComponent(f,g);o.setComponent(f+h,g,_)}}else a.set(l.array,c);c+=l.count*e}return s!==void 0&&(o.gpuType=s),o}const i_=new Float64Array(1);new Int32Array(i_.buffer);function s_(n,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);const i=n.index?n.toNonIndexed():n,s=i.attributes.position,r=s.count;let a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let A=0;A<r;A++)a[3*A+0]=s.getX(A),a[3*A+1]=s.getY(A),a[3*A+2]=s.getZ(A)}const o=Math.cos(t),c=(1+1e-10)/e,u=r/3,l=new Float64Array(u*3);for(let A=0;A<u;A++){const y=9*A,x=a[y+0],E=a[y+1],L=a[y+2],b=a[y+3],P=a[y+4],I=a[y+5],C=a[y+6],N=a[y+7],F=a[y+8],X=C-b,D=N-P,G=F-I,W=x-b,J=E-P,H=L-I,rt=D*H-G*J,Et=G*W-X*H,q=X*J-D*W,mt=1/(Math.sqrt(rt*rt+Et*Et+q*q)||1);l[3*A+0]=rt*mt,l[3*A+1]=Et*mt,l[3*A+2]=q*mt}const h=new Int32Array(r),f=new Float64Array(r*3);let p=1;for(;p<r*2;)p<<=1;const g=p-1,_=new Int32Array(p);let d=0;for(let A=0;A<r;A++){const y=3*A,x=Math.trunc(a[y+0]*c),E=Math.trunc(a[y+1]*c),L=Math.trunc(a[y+2]*c);let b=(Math.imul(x,73856093)^Math.imul(E,19349663)^Math.imul(L,83492791))&g;for(;;){const P=_[b];if(P===0){const C=3*d;f[C+0]=x,f[C+1]=E,f[C+2]=L,_[b]=d+1,h[A]=d++;break}const I=3*(P-1);if(f[I+0]===x&&f[I+1]===E&&f[I+2]===L){h[A]=P-1;break}b=b+1&g}}const m=new Int32Array(d+1);for(let A=0;A<r;A++)m[h[A]+1]++;for(let A=0;A<d;A++)m[A+1]+=m[A];const v=new Int32Array(r),M=m.slice(0,d);for(let A=0;A<u;A++){const y=3*A;v[M[h[y+0]]++]=A,v[M[h[y+1]]++]=A,v[M[h[y+2]]++]=A}const S=new Float32Array(r*3);for(let A=0;A<u;A++){const y=3*A,x=l[y+0],E=l[y+1],L=l[y+2];for(let b=0;b<3;b++){const P=y+b,I=h[P];let C=0,N=0,F=0;for(let D=m[I],G=m[I+1];D<G;D++){const W=3*v[D],J=l[W+0],H=l[W+1],rt=l[W+2];x*J+E*H+L*rt>o&&(C+=J,N+=H,F+=rt)}const X=1/(Math.sqrt(C*C+N*N+F*F)||1);S[3*P+0]=C*X,S[3*P+1]=N*X,S[3*P+2]=F*X}}return i.setAttribute("normal",new un(S,3,!1)),i}const r_=new O(0,1,0),Uc=new O(1,1,1),da=!window.matchMedia("(pointer: coarse)").matches,ho=(()=>{const n=[],t=(...s)=>{const[r,a,o]=s.map(([l,h,f,p])=>new O(l,h,f).multiplyScalar(.8).setComponent(p,[l,h,f][p])),c=r.clone().add(a).add(o),u=a.clone().sub(r).cross(o.clone().sub(r));n.push(...u.dot(c)>0?s:[s[0],s[2],s[1]])},e=(s,r,a,o)=>{t(s,r,a),t(s,a,o)},i=(s,r,a,o,c=s)=>{const u=[0,0,0];return[u[s],u[(s+1)%3],u[(s+2)%3]]=[r,a,o],[u[0],u[1],u[2],c]};for(let s=0;s<3;s++){const[r,a]=[(s+1)%3,(s+2)%3];for(const o of[-1,1])e(i(s,o,-1,-1),i(s,o,1,-1),i(s,o,1,1),i(s,o,-1,1));for(const o of[-1,1])for(const c of[-1,1])e(i(s,-1,o,c,r),i(s,1,o,c,r),i(s,1,o,c,a),i(s,-1,o,c,a))}for(const s of[-1,1])for(const r of[-1,1])for(const a of[-1,1])t([s,r,a,0],[s,r,a,1],[s,r,a,2]);return n})();function Oc(n){const t=Math.min(...n);if(!da||t<.05)return new Ln(...n);const e=Math.min(.045,t*.2),i=new Float32Array(ho.length*3),s=new Float32Array(ho.length*3);ho.forEach((a,o)=>{const c=a[3];for(let u=0;u<3;u++)i[o*3+u]=a[u]*(n[u]/2-(u===c?0:e));s[o*3+c]=a[c]});const r=new Le;return r.setAttribute("position",new un(i,3)),r.setAttribute("normal",new un(s,3)),r}const Bc=(n,t)=>da&&n>6?Math.max(n,t>.45?36:18):n;class Zt{constructor(){ki(this,"frame",new $t);ki(this,"parts",new Map)}add(t,e,i){const s=e.index?e.toNonIndexed():e;s.deleteAttribute("uv"),s.applyMatrix4(i).applyMatrix4(this.frame);const r=this.parts.get(t);return r?r.push(s):this.parts.set(t,[s]),this}place(t,e,i,s=0){this.frame.makeRotationY(s).setPosition(t,e,i)}put(t,e,i=[0,0,0],s=[0,0,0]){const r=new sn().setFromEuler(new Qe(...s));return this.add(t,e,new $t().compose(new O(...i),r,Uc))}box(t,e,i,s){return this.put(t,Oc(e),i,s)}cyl(t,e,i,s,r,a=16,o){return this.put(t,new Vn(e,i,s,Bc(a,Math.max(e,i))),r,o)}beam(t,e,i,s){const r=new O(...e),a=new O(...i),o=a.clone().sub(r),c=o.length(),u=new sn().setFromUnitVectors(r_,o.normalize()),l=r.add(a).multiplyScalar(.5);return this.add(t,Oc([s,c,s]),new $t().compose(l,u,Uc))}pipe(t,e,i,s=28,r=10){const a=new va(e.map(o=>new O(...o)),!1,"catmullrom",.35);return this.put(t,new Jo(a,da?s*2:s,i,Bc(r,i),!1))}lathe(t,e,i,s=20){const r=e.map(([a,o])=>new ft(a,o));return this.put(t,s_(new Ko(r,da?Math.max(s,40):s),.6),i)}build(t=!0){const e=new ke;for(const[i,s]of this.parts){const r=new Ee(ba(s),i);r.castShadow=t,r.receiveShadow=t,e.add(r),s.forEach(a=>a.dispose())}return this.parts.clear(),e}}const Me=(n,t={})=>new Li({color:n,roughness:.82,metalness:.05,...t}),Qn=(n,t)=>new yn({color:new Kt(n).multiplyScalar(t)}),a_=()=>({rust:Me("#a63f28"),rustDark:Me("#74301f"),steel:Me("#3b6270",{metalness:.2,roughness:.6}),steelDark:Me("#213a44",{metalness:.2,roughness:.6}),yellow:Me("#eba921"),cream:Me("#efdfbd"),brick:Me("#b3563f"),roof:Me("#41505a"),concrete:Me("#a7a598"),ground:Me("#8c9b62",{roughness:1}),gravel:Me("#867d6e",{roughness:1}),leaf:Me("#5f7f45",{roughness:1}),leafDark:Me("#466a42",{roughness:1}),wood:Me("#8b5e3c"),paper:Me("#f7f2e6"),coal:Me("#1d2226",{roughness:.7}),signalRed:Me("#c9302a"),markerGlow:Qn("#ffc832",1.05),smoke:Me("#f7f3ea",{roughness:1}),denim:Me("#2f4468"),jacket:Me("#2468b8"),fur:Me("#121215",{roughness:.58}),water:Me("#4d9dba",{roughness:.4}),asphalt:Me("#3c4348"),blossom:Me("#eda3b1",{roughness:1}),skin:Me("#e0a987"),hivis:Me("#f2701d"),gold:Me("#f0b429",{metalness:.35,roughness:.4}),teal:Me("#1f8f8a"),pink:Me("#e5007e"),blue:Me("#1450ff"),lamp:Me("#35505c",{emissive:"#ffc56b",emissiveIntensity:0}),molten:Qn("#ff6a00",1),signal:Qn("#ff3b2a",1),screen:Qn("#24465c",1),codeA:Qn("#58c7e8",1),codeB:Qn("#ffb547",1),codeC:Qn("#7fe0a8",1),heart:Qn("#ff5f7e",1.1),signalGreen:Qn("#4fe3a1",1.1)});class Fe{constructor(t,e){ki(this,"velocity",0);ki(this,"value");ki(this,"time");this.value=t,this.time=e}to(t,e){const i=2/this.time,s=i*e,r=1/(1+s+.48*s*s+.235*s*s*s),a=this.value-t,o=(this.velocity+i*a)*e;return this.velocity=(this.velocity-i*o)*r,this.value=t+(a+o)*r,this.value}set(t){this.value=t,this.velocity=0}}const[Xr,qr,zc]=[.52,.107,.012],[fo,jn]=[768,158],Do={height:1.84,depth:.45};function o_(n){var r;const t=document.createElement("canvas");t.width=fo*2,t.height=jn*n.en.length;const e=t.getContext("2d"),i=()=>{e.fillStyle="#fffaf0",e.fillRect(0,0,t.width,t.height),e.textBaseline="middle",["en","cs"].forEach((a,o)=>n[a].forEach((c,u)=>{const[l,h]=[o*fo,u*jn];e.fillStyle="#10222b",e.fillRect(l+18,h+18,jn-36,jn-36),e.font='800 78px Archivo, "Segoe UI", Arial, sans-serif',e.textAlign="left",e.fillText(c,l+jn+14,h+jn*.53,fo-jn-40),e.fillStyle="#fffaf0",e.textAlign="center",e.fillText(String(n.en.length-1-u),l+jn/2,h+jn*.53)}))};i();const s=new _i(t);return s.colorSpace=He,s.anisotropy=8,(r=document.fonts)==null||r.load("800 78px Archivo","Žk").then(()=>{i(),s.needsUpdate=!0}).catch(()=>{}),s}function l_(n,t){const e=t.en.length,i=o_(t),s=e*qr+(e-1)*zc,r=new Zt().box(n.yellow,[Xr+.08,s+.08,.05],[0,0,-.055]).box(n.steelDark,[Xr+.04,s+.04,.05],[0,0,-.045]).build(!1);r.position.set(0,Do.height,-.45);const a=Array.from({length:e},(h,f)=>{const p=new bn(Xr,qr),g=p.attributes.uv;for(let d=0;d<g.count;d++)g.setXY(d,g.getX(d)/2,1-(f+1-g.getY(d))/e);const _=new Ee(p,new yn({map:i}));return _.position.y=s/2-qr/2-f*(qr+zc),_.userData.floor=f,_.layers.enable(1),r.add(_),_}),[o,c,u]=[new Kt("#ddd3bb"),new Kt("#ffc21f"),new Kt("#85827a")],l=a.map(()=>0);return{group:r,find(h){var f;return((f=h.intersectObjects(a,!1)[0])==null?void 0:f.object.userData.floor)??null},spot(h){return a[h].localToWorld(new O(Xr*.36,0,l[h]>0?0:.004))},press(h){l[h]=.3},update(h,f,p,g){a.forEach((_,d)=>{l[d]=Math.max(0,l[d]-h),_.position.z=l[d]>0?-.014:0,_.material.color.copy(d===f?c:d===p?u:o).multiplyScalar(1-g*.18)})},setLanguage(h){i.offset.x=h==="cs"?.5:0}}}const ee=[16.4,12.4,8.4,4.4],Fi=[9.5,13.7,17.9,22.1],Nn=-20,Be=12.5,Lo=6.1,Ce={left:4.3,right:6.6,back:1.5,edge:3.36,front:5,height:.8,steps:3,tread:.42},c_={from:-17,to:24.3,near:9.7,far:7.9},Pi={x:[-33,-25.5,-15,-7,7,14.5,22,29.5],z:10.1},Wn=11,Ue={left:-38,right:38,back:-21,front:22},Ys={slope:Math.atan2(18,Math.hypot(11.1,1.6)),turn:Math.atan2(1.6,11.1)};function qu(n){const t=.04+.925*n,e=.13+.25;return[-14.5+11.1*t-Math.sin(Ys.slope)*e,.4+18*t+Math.cos(Ys.slope)*e-.45,2-1.6*t]}const Di={left:-50,right:50,back:-21,front:44,top:40,corner:14},Ri=1.6,Dn=[0,-6,-12,-18,-24,-30],mn=[[-1,-1],[1,-1],[1,1],[-1,1]],Yu=n=>()=>(n=n*16807%2147483647,n/2147483647),Io=()=>new yn({color:"#000000"});function Zu(n,t,e,i){for(const[s,r,a,o]of i){n.beam(t,[s,e+.95,r],[a,e+.95,o],.09);const c=Math.max(1,Math.round(Math.hypot(a-s,o-r)/1.7));for(let u=0;u<=c;u++){const l=u/c;n.beam(t,[s+(a-s)*l,e,r+(o-r)*l],[s+(a-s)*l,e+.95,r+(o-r)*l],.07)}}}function u_(n,t){const{left:e,right:i,back:s,edge:r,front:a,height:o,steps:c,tread:u}=Ce,[l,h]=[(e+i)/2,i-e];n.box(t.concrete,[h,o,a-r],[l,o/2,(r+a)/2]),n.box(t.concrete,[h,o,.2],[l,o/2,s+.1]),n.box(t.concrete,[.24,o,r-s],[i-.12,o/2,(s+r)/2]),n.box(t.steelDark,[h,.1,r-s],[l,.1,(s+r)/2]),n.box(t.yellow,[h,.03,.14],[l,o+.01,r+.07]);const f=o/(c+1);for(let g=0;g<c;g++){const _=o-f*(g+1),d=a+u*(g+.5);n.box(t.concrete,[h,_,u],[l,_/2,d]),n.box(t.yellow,[h,.03,.08],[l,_+.01,d+u/2-.04])}n.box(t.yellow,[h,.03,.08],[l,o+.01,a-.04]);const p=a+u*c;for(const g of[e+.07,i-.07])n.beam(t.yellow,[g,o,a],[g,o+.95,a],.08),n.beam(t.yellow,[g,0,p],[g,1.05,p],.08),n.beam(t.yellow,[g,o+.95,a],[g,1.05,p],.09);n.beam(t.yellow,[i-.07,o+.95,r+.1],[i-.07,o+.95,a],.09),n.beam(t.yellow,[i-.07,o,r+.1],[i-.07,o+.95,r+.1],.08),n.beam(t.yellow,[i-.07,o+.5,r+.1],[i-.07,o+.5,a],.06),n.box(t.yellow,[1.5,.62,.1],[5.39,3.95,3.56]),n.put(t.steelDark,new Vn(.22,.22,.06,3),[5.08,3.92,3.62],[-Math.PI/2,0,0]),n.put(t.steelDark,new Vn(.22,.22,.06,3),[5.7,3.98,3.62],[Math.PI/2,0,0]),n.box(t.lamp,[1.5,.07,.24],[5.39,3.6,3.62])}function h_(n){const t=new Zt,e=3.5,{left:i,back:s}=Ce;t.box(n.concrete,[i+5.25,.7,10.5],[(i-5.25)/2,.35,0]),t.box(n.concrete,[5.25-i,.7,s+5.25],[(i+5.25)/2,.35,(s-5.25)/2]),u_(t,n),t.lathe(n.rust,[[0,.7],[2.35,.7],[2.35,3.2],[2.75,5],[2.65,6],[1.75,14.2],[1.45,15.2],[1.45,17.6],[0,17.9]],[0,0,0]);for(const[D,G]of[[2.5,2.8],[2.62,7],[2.3,9.8],[2,12.9]])t.cyl(n.rustDark,D,D,.32,[0,G,0],20);t.put(n.yellow,new In(3.15,.34,8,28),[0,2.9,0],[Math.PI/2,0,0]);for(const[D,G]of mn)t.beam(n.steel,[D*e,.6,G*e],[D*e,20,G*e],.42);const r=[.7,...[...ee].reverse(),20];for(let D=0;D<r.length-1;D++)mn.forEach(([G,W],J)=>{const[H,rt]=mn[(J+1)%4];W===1&&rt===1||D===4&&G===-1&&H===-1||(t.beam(n.steel,[G*e,r[D],W*e],[H*e,r[D+1],rt*e],.16),(G!==1||H!==1)&&t.beam(n.steel,[H*e,r[D],rt*e],[G*e,r[D+1],W*e],.16))});const a=[],o=new ke;ee.forEach((D,G)=>{const J=4.35+Ri;for(const[ht,Ot,Mt,kt]of[[4.35*2,1.7+Ri,0,J-(1.7+Ri)/2],[4.35*2,1.7,0,.85-4.35],[1.7,4.35*2,4.35-.85,0],[1.7,4.35*2,.85-4.35,0]])t.box(n.steelDark,[ht,.26,Ot],[Mt,D,kt]);const H=4.35-.08,rt=G===0?[[-H,J-.08,-H,1.7],[-H,-.4,-H,-H]]:[[-H,J-.08,-H,-H]];Zu(t,n.yellow,D+.1,[...rt,[-H,-H,H,-H],[H,-H,H,1.9],[H,3.35,H,J-.08],[H,J-.08,-H,J-.08]]);const Et=new Zt,q=Io();for(const[ht,Ot,Mt,kt]of[[4.35*2+.2,.14,0,J+.05],[4.35*2+.2,.14,0,-4.35-.05],[.14,4.35*2+Ri,4.35+.05,Ri/2],[.14,4.35*2+Ri,-4.35-.05,Ri/2]])Et.box(q,[ht,.3,Ot],[Mt,D,kt]);const mt=Et.build(!1).children[0];a.push(mt),o.add(mt);for(const[ht,Ot]of mn)t.box(n.lamp,[.3,.3,.3],[ht*(4.35-.3),D+1.1,Ot>0?J-.25:.3-4.35])});for(const[D,G]of mn)t.pipe(n.yellow,[[D*.9,17,G*.9],[D*1.9,18.6,G*1.9],[D*1.5,20.4,G*1.5],[0,21.6,0]],.36,16,8);t.pipe(n.yellow,[[0,21.4,0],[-2.4,22,-2],[-5.4,19,-4.4],[-7.2,13,-6],[-7.2,9.6,-6]],.68,34,12),t.lathe(n.steel,[[0,1.6],[.6,1.6],[2,4.2],[2,8],[.7,9.8],[0,9.8]],[-7.2,0,-6],14);for(const[D,G]of mn)t.beam(n.steelDark,[-7.2+D*1.7,0,-6+G*1.7],[-7.2+D*1.5,5,-6+G*1.5],.24);t.cyl(n.steelDark,.62,.8,7.5,[0,24,0],10);const c=[];for(let D=0;D<=40;D++){const G=D/40*Math.PI*5,W=2.5-D*.012;c.push([Math.cos(G)*W,20.4+D/40*5.6,Math.sin(G)*W])}t.pipe(n.steel,c,.2,130,6);for(let D=0;D<=40;D+=4)t.beam(n.steel,[0,c[D][1],0],c[D],.1);t.cyl(n.steel,2.9,2.3,.5,[0,26.5,0],18),t.cyl(n.lamp,2.7,2.7,1.35,[0,27.4,0],18);for(let D=0;D<9;D++){const G=D/9*Math.PI*2;t.beam(n.steelDark,[Math.cos(G)*2.72,26.7,Math.sin(G)*2.72],[Math.cos(G)*2.72,28.1,Math.sin(G)*2.72],.12)}t.cyl(n.steelDark,2.3,3,.4,[0,28.25,0],18),t.beam(n.steelDark,[0,28.3,0],[0,32.4,0],.16),t.box(n.signal,[.34,.34,.34],[0,32.5,0]);for(const D of[-.9,.9])t.beam(n.steel,[-14.5,.4,2+D],[-3.4,18.4,.4+D],.26),t.beam(n.steel,[-14.5,1.7,2+D],[-3.4,19.7,.4+D],.16);for(let D=0;D<13;D++){const G=D/13,W=(D+1)/13,J=(H,rt,Et)=>[-14.5+11.1*H,.4+18*H+rt,2-1.6*H+Et];for(const H of[-.9,.9])t.beam(n.steel,J(G,0,H),J(W,1.3,H),.1);for(const H of[-.9,.9])t.beam(n.steel,J(G,0,H),J(G,-1.25,H),.1);t.beam(n.steel,J(G,-1.25,-.9),J(G,-1.25,.9),.12)}t.beam(n.steelDark,[-9,0,.4],[-8.8,9.5,.24],.26),t.beam(n.steelDark,[-9,0,2],[-8.8,9.5,2.12],.26),t.box(n.concrete,[1.7,.7,3],[1,.75,3.7]),t.box(n.molten,[.62,.12,3.1],[1,1.12,3.7]),t.box(n.molten,[.9,.9,.2],[1,1.5,2.35]),t.cyl(n.steelDark,1.25,.95,1.5,[1,.85,Lo],14),t.cyl(n.molten,1.05,1.05,.08,[1,1.58,Lo],14),o.add(t.build());const u=new Zt().box(n.yellow,[1.4,.12,1.4],[0,.26,0]);for(const D of[-1,1]){u.box(n.yellow,[1.4,.75,.1],[0,.6,D*.65]).box(n.yellow,[.1,.75,1.4],[D*.65,.6,0]);const[G,W]=[Math.cos(Ys.slope)*.6,Math.sin(Ys.slope)*.6];u.beam(n.steelDark,[-G*1.25,.45-W*1.25,D*.725],[G*1.25,.45+W*1.25,D*.725],.09);for(const J of[-1,1]){const[H,rt]=[J*G,.45+J*W];u.cyl(n.steel,.25,.25,.075,[H,rt,D*.805],24,[Math.PI/2,0,0]),u.cyl(n.steelDark,.29,.29,.02,[H,rt,D*.762],24,[Math.PI/2,0,0]),u.cyl(n.yellow,.07,.07,.1,[H,rt,D*.81],12,[Math.PI/2,0,0])}}const l=u.build();l.rotation.y=Ys.turn,o.add(l);const h=Io(),f=new Zt().box(n.yellow,[1.5,.2,1.3],[0,0,0]).box(n.yellow,[1.5,.16,1.3],[0,2.65,0]).box(n.steelDark,[1.4,2.6,.08],[0,1.3,-.58]);for(const D of[-.7,.7])for(const G of[-.58,.58])f.beam(n.yellow,[D,0,G],[D,2.65,G],.09);f.box(h,[1.1,.06,.8],[0,2.54,0]);const p=f.build();p.position.set(5.3,ee[3],2.6),o.add(p);const[g,_,d,m,v]=[4.62,6.16,1.8,3.42,20.5],M=new Zt;for(const D of[g,_])for(const G of[d,m])M.beam(n.steelDark,[D,0,G],[D,v,G],.14);const S=[.7,...[...ee].reverse(),v];S.forEach((D,G)=>{if(M.beam(n.steelDark,[g,D,d],[_,D,d],.12),M.beam(n.steelDark,[_,D,d],[_,D,m],.12),G>0&&M.beam(n.steelDark,[g,S[G-1],d],[_,D,d],.08),D!==v)for(const W of[d,m])M.beam(n.steelDark,[4.2,D,W],[g,D,W],.16)}),M.beam(n.steelDark,[g,v,m],[_,v,m],.12),M.beam(n.steelDark,[g,v,d],[g,v,m],.12);for(const D of[d,m])M.beam(n.steel,[3.5,19.8,3.5],[g,v,D],.16);const[A,y,x]=[5.3,6.46,21.5],E=(y-A)/2,L=A+E;for(const D of[d,m])for(const G of[g,_])M.beam(n.yellow,[G,v,D],[L,x,D],.16);M.beam(n.steelDark,[L,x,d-.1],[L,x,m+.1],.14),o.add(M.build());const b=new Zt().put(n.yellow,new In(E,.09,8,24),[0,0,0]);for(let D=0;D<3;D++){const[G,W]=[Math.cos(D*Math.PI/3)*E,Math.sin(D*Math.PI/3)*E];b.beam(n.yellow,[-G,-W,0],[G,W,0],.09)}const P=b.build();P.position.set(L,x,2.6);const I=new Zt().box(n.rustDark,[.3,1.6,.8],[0,0,0]).box(n.yellow,[.32,.16,.82],[0,.5,0]).build();I.position.set(y,0,2.6);const C=D=>{const G=new Zt().box(n.steelDark,[.06,1,.06],[0,-.5,0]).build();return G.position.set(D,x,2.6),G},N=[C(A),C(y)],F=new ke().add(P,I,...N);o.add(F);const X=D=>{p.position.y=D,I.position.y=18.5-D,N[0].scale.y=x-D-2.65,N[1].scale.y=x-I.position.y-.8,P.rotation.z=D/E};return X(ee[3]),{group:o,rings:a,skip:l,lift:p,hoist:F,setLift:X,liftMat:h}}function f_(n){const t=new Zt,e=new ke,i=[];t.box(n.concrete,[17.6,.6,5.4],[15.8,.3,0]),Fi.forEach(s=>{t.lathe(n.cream,[[0,.6],[1.7,.6],[1.7,11.4],[1.6,12.1],[1.28,12.8],[.75,13.25],[0,13.4]],[s,0,0],28);for(const c of[1.1,4.4,7.7,11])t.cyl(n.rust,1.78,1.78,.3,[s,c,0],28);t.cyl(n.rust,.3,.3,.9,[s,13.7,0],10),t.box(n.steelDark,[.86,8.7,.24],[s,6.05,1.72]),t.pipe(n.yellow,[[s,1.9,1.5],[s,1.9,2.5],[s,2.9,3]],.3,10,8);const r=Io(),a=new Ln(.5,8.2,.14).translate(0,4.1,0),o=new Ee(a,r);o.position.set(s,1.95,1.84),i.push(o),e.add(o)}),t.pipe(n.yellow,[[23.4,3.1,3],[9,3.1,3],[7.2,3.1,1.7],[5.9,3.1,.2],[4.3,3,-.9],[2.9,2.9,-1.2]],.46,64,12),t.box(n.steelDark,[14.4,.16,1],[15.8,11.4,2.2]),t.beam(n.yellow,[8.6,12.4,2.66],[23,12.4,2.66],.08);for(let s=8.6;s<=23;s+=1.44)t.beam(n.yellow,[s,11.4,2.66],[s,12.4,2.66],.07);return t.cyl(n.brick,.95,1.6,25,[15.8,12.5,-7],16),t.cyl(n.paper,1.07,1.12,1.4,[15.8,21,-7],16),t.cyl(n.paper,1,1.04,1.4,[15.8,24,-7],16),e.add(t.build()),{group:e,gauges:i}}function d_(n){const t=new Zt,e=Nn,i=12.5,s=(u,l,h)=>{const f=2.3-l/i*1.1;return[e+u*f,l,h*f]},r=[0,3.2,6.2,9.2,i];for(const[u,l]of mn)t.beam(n.rust,s(u,0,l),s(u,i,l),.34);for(let u=0;u<r.length-1;u++)mn.forEach(([l,h],f)=>{const[p,g]=mn[(f+1)%4];t.beam(n.rust,s(l,r[u+1],h),s(p,r[u+1],g),.2),t.beam(n.rust,s(l,r[u],h),s(p,r[u+1],g),.14),t.beam(n.rust,s(p,r[u],g),s(l,r[u+1],h),.14)});for(const u of[-1.2,1.2])t.beam(n.rust,[e-1,i+.4,u],[e-9,0,u*2.1],.42),t.beam(n.rust,[e-3.1,8.9,u*1.25],[e-1.4,7.6,u],.18);t.beam(n.rust,[e-5,6.3,-1.9],[e-5,6.3,1.9],.22),t.box(n.steelDark,[4.2,.25,4.4],[e,i+.1,0]),Zu(t,n.yellow,i+.2,mn.map(([u,l],h)=>[e+u*2.05,l*2.05,e+mn[(h+1)%4][0]*2.05,mn[(h+1)%4][1]*2.05]));for(const[u,l]of mn)t.beam(n.rust,[e+u*1.9,i,l*1.7],[e+u*.4,i+4.6,l*1.5],.2);t.box(n.rustDark,[2.4,.4,3.8],[e,i+4.7,0]),t.box(n.signal,[.3,.3,.3],[e,i+5.1,0]),t.box(n.concrete,[6.4,.4,6.4],[e,.2,0]),t.box(n.brick,[6.4,4.6,6.4],[e-13,2.3,0]),t.box(n.roof,[7,.4,7],[e-13,4.8,0]),t.box(n.roof,[4,1.2,4.4],[e-13,5.5,0]);for(const u of[-2,0,2])t.box(n.lamp,[1,2.4,.12],[e-13+u,2.5,3.22]);for(const u of[-2,0,2])t.box(n.lamp,[.12,2.4,1],[e-9.78,2.5,u]);for(const u of[-.7,.7])t.beam(n.steelDark,[e-.2,i+4.1,u],[e-9.9,3.6,u],.07),t.beam(n.steelDark,[e+1.75,i+2.3,u],[e+1.75,.4,u],.07);const a=t.build(),o=new ke;o.position.set(e,i+2.35,0);const c=new Zt;for(const u of[-.7,.7]){c.put(n.yellow,new In(1.75,.17,8,30),[0,0,u]);for(let l=0;l<4;l++){const h=l/4*Math.PI,f=Math.cos(h)*1.7,p=Math.sin(h)*1.7;c.beam(n.yellow,[-f,-p,u],[f,p,u],.12)}}return c.cyl(n.steelDark,.22,.22,3.4,[0,0,0],10,[Math.PI/2,0,0]),o.add(c.build()),a.add(o),{group:a,wheels:o}}function No(n,t,e,[i,s,r],a=0,o=!0){n.box(t.steelDark,[.34,.8,.26],[i,s+.4,r],[0,a,0]),n.cyl(e,.24,.3,.75,[i,s+1.12,r],7),n.put(t.skin,new Fn(.2,2),[i,s+1.66,r]),o&&n.cyl(t.yellow,.1,.24,.16,[i,s+1.82,r],8)}function Ku(n,t,e,[i,s,r],a){n.cyl(t.wood,.05*a,.07*a,.5*a,[i,s+.25*a,r],5),n.put(e,new Fn(.34*a,2),[i,s+.72*a,r],[0,i*7,0])}function p_(n,t,e,i){const s=[[0,3.15,0]];for(let h=0;h<6;h++){const f=h/6*Math.PI*2+.3;s.push([Math.cos(f)*1.05,3.15+Math.sin(f)*.85,Math.sin(h*2.1)*.5])}for(let h=0;h<11;h++){const f=h/11*Math.PI*2;s.push([Math.cos(f)*2.15,3.2+Math.sin(f)*1.42,Math.cos(h*2.7)*.75])}for(let h=1;h<=6;h++)n.beam(t.paper,s[0],s[h],.07),h%2&&n.beam(t.paper,s[h],s[h%6+1],.05);for(let h=0;h<11;h++){const f=1+Math.round(h/11*6-.3+6)%6;n.beam(t.paper,s[f],s[7+h],.05),h%3!==1&&n.beam(t.paper,s[7+h],s[7+(h+1)%11],.04)}n.box(t.steelDark,[4.5,.22,1.9],[0,1.64,0]),n.beam(t.steelDark,[0,1.6,0],[0,3.1,0],.16);for(const h of[-1.35,1.35])n.beam(t.steelDark,[h,1.7,0],[0,2.7,0],.1);const r=new er(new Fn(1,2),new yn,s.length),a=new $t,o=s.map(([h,f])=>Math.hypot(h,(f-3.15)*1.4)/2.3),c=new Kt("#35c2a8"),u=new Kt("#ff4a0c"),l=new Kt;return r.position.x=i,r.frustumCulled=!1,e.add(r),h=>{const f=h*.42%1.7;s.forEach((p,g)=>{const _=g===0?1:Math.max(0,1-Math.abs(f-o[g]-.18)*2.6),d=(g===0?.36:g<7?.21:.16)*(1+_*.3);r.setMatrixAt(g,a.makeScale(d,d,d).setPosition(...p)),r.setColorAt(g,l.copy(c).lerp(u,_))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}}function m_(n,t,e,i){n.box(t.ground,[4.8,.22,2.4],[0,1.65,0]),n.box(t.water,[.62,.03,2.4],[-1,1.76+.01,0]),n.box(t.asphalt,[4.8,.03,.34],[0,1.76+.02,.42]),n.box(t.asphalt,[.34,.03,2.4],[.75,1.76+.02,0]),n.box(t.wood,[.86,.07,.44],[-1,1.76+.06,.42]);const r=(c,u,l,h,f,p)=>{n.box(p,[l,h,f],[c,1.76+h/2,u]),n.put(t.roof,new Ye(Math.max(l,f)*.78,.42,4),[c,1.76+h+.2,u],[0,Math.PI/4,0]);for(const g of[-l/4,l/4])n.box(t.lamp,[.13,.2,.03],[c+g,1.76+h*.55,u+f/2+.01])};r(1.55,-.45,.85,.75,.7,t.brick),r(-1.95,-.55,.6,.95,.6,t.cream),r(.15,-.65,.62,.6,.55,t.cream),r(2.05,.92,.42,.5,.36,t.rust);for(const[c,u,l]of[[-2.1,.85,.9],[-1.75,1,.7],[-.35,.95,.85],[.2,1,.7],[-.35,-.95,.8],[2.15,-.95,.7]])Ku(n,t,t.leaf,[c,1.76,u],l);for(const[c,u,l]of[[1.25,.12,t.hivis],[1.5,.16,t.teal],[1.78,.1,t.yellow],[-.05,.75,t.rust]])n.cyl(l,.055,.08,.24,[c,1.76+.12,u],6),n.put(t.skin,new Fn(.06,2),[c,1.76+.3,u]);const a=[[1.5,-.4,t.hivis,1.15],[-1.95,-.5,t.teal,1.35],[-.05,.8,t.yellow,.45]].map(([c,u,l,h])=>{const f=new Zt().put(l,new Ae(.36,14,10),[0,.98,0]).cyl(l,.31,.02,.8,[0,.42,0],14).put(t.paper,new Ae(.17,12,8),[0,1,.25]).build();return f.position.set(i+c,1.76+h,u),e.add(f),f}),o=a.map(c=>c.position.y);return c=>a.forEach((u,l)=>{const h=(c*.13+.2+l*.31)%1,f=Math.min(1,h*9)*Math.min(1,(1-h)*9);u.scale.setScalar(Math.max(.001,f*(1+Math.max(0,.12-Math.abs(h-.12))*1.6))),u.position.y=o[l]+Math.abs(Math.sin(c*2+l))*.14,u.rotation.y=Math.sin(c*.7+l)*.4})}function g_(n,t,e,i){const[s,r,a,o]=[1.56,3,1.2,2.1],c=new Zo([new ft(-a,s),new ft(o-a,s+r),new ft(o-a+.25,s+r*.8),new ft(o-a+.3,s)]),u=new Ma(c,{depth:4.7,bevelEnabled:!1});n.put(t.leafDark,u,[-2.35,0,0],[0,Math.PI/2,0]);const l=new O(0,o,r).normalize(),h=(M,S,A=.05)=>new O(M*2.1,s+S*r,a-S*o).addScaledVector(l,A),f=[[-1.05,.05],[.2,.09],[.82,.14],[.86,.25],[.2,.31],[-.72,.38],[-.86,.5],[-.2,.56],[.66,.62],[.78,.74],[.2,.8],[-.45,.88],[-.6,.97]],p=new va(f.map(([M,S])=>h(M,S))),g=new $t,_=(M,S,A=1)=>{const y=p.getTangentAt(M).multiplyScalar(A),x=new O().crossVectors(l,y).normalize();return g.makeBasis(x,l,y).setPosition(p.getPointAt(M).addScaledVector(l,S))};for(let M=0;M<=96;M++)n.add(t.asphalt,new Ln(.36,.05,.2),_(M/96,0)),M%3===0&&n.add(t.yellow,new Ln(.03,.02,.1),_(M/96,.03));for(const[M,S]of f.slice(2,11)){if(Math.abs(M)<.7)continue;const A=h(M+Math.sign(M)*.12,S,.12);n.box(t.paper,[.05,.22,.42],[A.x,A.y,A.z],[-.6,0,0])}for(const[M,S,A,y]of[[-.95,.24,.8,1],[.05,.2,.7,0],[.98,.45,.8,1],[.1,.44,.75,1],[-.3,.7,.7,0],[.98,.88,.8,0],[-.98,.72,.85,1],[.6,.93,.7,1]]){const x=h(M,S,0);Ku(n,t,y?t.blossom:t.leaf,[x.x,x.y,x.z],A)}const d=h(-.6,.97,0);for(const M of[-.3,.3])n.beam(t.rust,[d.x+M,d.y-.1,d.z],[d.x+M,d.y+.75,d.z],.07);n.box(t.rust,[.95,.09,.12],[d.x,d.y+.75,d.z]),n.box(t.rust,[.72,.06,.08],[d.x,d.y+.56,d.z]);const m=new Zt().box(t.paper,[.24,.1,.5],[0,.11,0]).box(t.steelDark,[.2,.1,.24],[0,.2,-.03]).box(t.rust,[.25,.03,.1],[0,.18,-.24]).box(t.signal,[.2,.03,.02],[0,.12,-.26]).box(t.lamp,[.2,.04,.02],[0,.12,.26]).build(),v=new ke;return v.position.x=i,v.add(m),m.matrixAutoUpdate=!1,e.add(v),M=>{const S=(M*.075+.2)%2,A=S<1,y=_e.clamp(A?S:2-S,.005,.995);m.matrix.copy(_(y,.02,A?1:-1)),m.matrixWorldNeedsUpdate=!0}}function __(n,t,e,i){n.box(t.wood,[2.7,2.5,.12],[-.95,1.54+1.25,-.95]);for(const l of[-2.3,.4])n.box(t.wood,[.1,2.5,.66],[l,1.54+1.25,-.66]);for(let l=0;l<4;l++){if(n.box(t.wood,[2.7,.08,.66],[-.95,1.54+.06+l*.8,-.66]),l===3)continue;let h=-2.18;for(let f=0;h<.22;f++){const p=.13+(f*7+l*5)%4*.035,g=.46+(f*5+l*3)%4*.06;(f+l*4)%9!==7&&n.box([t.rust,t.teal,t.paper,t.yellow,t.steel][(f*3+l)%5],[p,g,.42],[h+p/2,1.54+.1+l*.8+g/2,-.62]),h+=p+.02}}n.box(t.yellow,[.42,1.25,.42],[.72,1.54+.62,.72]),n.box(t.steelDark,[.5,.1,.5],[.72,1.54+1.28,.72]),n.box(t.steelDark,[.04,.22,.16],[.94,1.54+.95,.72]),n.box(t.signal,[.14,.14,.14],[.72,1.54+1.42,.72]),n.box(t.steelDark,[.12,.85,.12],[-2.25,1.54+.42,.82]);const r=1.95;n.box(t.teal,[.62,.72,.5],[r,1.54+.92,.35]),n.box(t.paper,[.54,.44,.46],[r,1.54+1.58,.35]),n.box(t.steelDark,[.44,.22,.04],[r,1.54+1.6,.59]);for(const l of[-.11,.11])n.box(t.signalGreen,[.09,.09,.03],[r+l,1.54+1.61,.62]);n.beam(t.steelDark,[r,1.54+1.8,.35],[r,1.54+2.05,.35],.05),n.put(t.signal,new Fn(.07,2),[r,1.54+2.1,.35]);for(const l of[-.17,.17])n.box(t.steelDark,[.16,.56,.22],[r+l,1.54+.28,.35]);n.beam(t.steelDark,[r-.3,1.54+1.15,.4],[r-.62,1.54+1,.66],.13),n.beam(t.steelDark,[r+.34,1.54+1.2,.35],[r+.42,1.54+.7,.42],.13);for(const[l,h,f]of[[1.3,-.6,9],[1.72,-.75,14],[2.15,-.6,6],[1.5,-.95,5]])for(let p=0;p<f;p++)n.cyl(t.gold,.19,.19,.07,[l+Math.sin(p*5)*.02,1.54+.05+p*.085,h],14);const a=new Zt;for(let l=0;l<8;l++)a.box(l%2?t.paper:t.rust,[.37,.13,.09],[-.2-l*.36,0,0]);const o=a.build();o.position.set(i+.62,1.54+.98,.98);const c=new Zt().cyl(t.gold,.17,.17,.06,[0,0,0],16,[Math.PI/2,0,0]).build();e.add(o,c);const u=l=>_e.smoothstep(l,0,1);return l=>{const h=(l+2.2)%6,f=_e.clamp(h/.9,0,1);c.position.set(i+r-.66-f*.36,1.54+1.1+Math.sin(f*Math.PI)*.75-f*.12,.7),c.rotation.y=l*7,c.visible=f<1,o.rotation.z=-1.25*(u((h-.95)/.7)-u((h-4.4)/.9))}}function x_(n,t,e,i){for(const[r,a,o,c]of[[-1.75,-.35,12,.12],[-.45,.2,17,-.08],[.85,-.3,9,.2],[1.95,.1,5,-.15]]){for(let l=0;l<o;l++){const h=Math.sin(l*7.3+r)*.09,[f,p,g]=[r+h,1.6+l*.13,a-h];n.box(l%5===3?t.yellow:t.paper,[1.02,.11,1.4],[f,p,g],[0,c+h*1.6,0])}const u=1.6+o*.13-.06;for(let l=0;l<5;l++)n.box(t.steelDark,[l%2?.5:.68,.012,.06],[r-(l%2?.09:0),u,a-.42+l*.17],[0,c,0]);n.cyl(r>0?t.rust:t.leaf,.13,.13,.02,[r+.28,u,a+.5],12)}const s=new Zt().put(t.rust,new In(.72,.12,8,26),[0,0,0]).cyl(t.gold,.1,.1,.24,[.6,-.6,0],10,[0,0,Math.PI/4]).beam(t.steelDark,[.66,-.66,0],[1.2,-1.2,0],.2).build();return e.add(s),r=>{s.position.set(i+.25+Math.sin(r*.6)*1.15,3.35+Math.sin(r*1.2)*.12,1.05),s.rotation.z=Math.sin(r*.6+.8)*.16}}function v_(n,t){const e=new ke,i=new Zt,s=(l,h,f=.42)=>{i.cyl(n.steelDark,f,f,.22,[l,f+.32,h],14,[Math.PI/2,0,0]),i.cyl(n.concrete,f*.42,f*.42,.06,[l,f+.32,h+Math.sign(h)*.12],10,[Math.PI/2,0,0])},r=6.4;i.box(n.steelDark,[5.2,.4,2.3],[r,1.15,0]),i.box(n.rust,[3,1.5,1.7],[r+.9,2.1,0]),i.box(n.cream,[3.02,.2,1.73],[r+.9,2.1,0]),i.box(n.rust,[1.8,2.5,2.2],[r-1.5,2.6,0]),i.box(n.cream,[1.82,.2,2.23],[r-1.5,2.1,0]),i.box(n.steelDark,[2.1,.22,2.5],[r-1.5,3.95,0]),i.box(n.lamp,[1.2,.8,2.26],[r-1.5,3.1,0]),i.box(n.lamp,[.1,.8,1.5],[r-.56,3.15,0]),i.box(n.yellow,[.14,.5,1.74],[r+2.42,1.75,0]),i.box(n.lamp,[.2,.36,.36],[r+2.44,2.5,0]),i.cyl(n.steelDark,.2,.26,.8,[r+1.6,3.2,0],10);for(let l=0;l<5;l++)i.box(n.steelDark,[.08,.6,.04],[r+.2+l*.24,2.5,.87]);for(const l of[-1.05,1.05]){i.beam(n.yellow,[r-.4,2.35,l],[r+2.4,2.35,l],.06);for(const h of[.3,1.35,2.4])i.beam(n.yellow,[r+h,1.35,l],[r+h,2.35,l],.06)}for(const l of[-.6,.6])i.cyl(n.steelDark,.2,.14,.4,[r+2.75,1.2,l],10,[0,0,Math.PI/2]);for(const l of[-1.8,-.6,.7,1.9])for(const h of[-.95,.95])s(r+l,h,.48);const a=[[n.steelDark,n.rust],[n.steel,n.yellow],[n.rust,n.cream],[n.teal,n.yellow],[n.steel,n.rust],[n.rust,n.yellow]];Dn.forEach((l,h)=>{const[f,p]=a[h];i.box(f,[5.1,.45,2.5],[l,1.2,0]),i.box(p,[5.14,.12,2.54],[l,1.48,0]),i.box(n.steelDark,[1,.2,.3],[l+3,1.05,0]),i.box(n.steelDark,[3.2,.34,1.5],[l,.86,0]);for(let g=0;g<7;g++)i.box(p,[.1,.3,.05],[l-2.2+g*.733,1.2,1.26]);for(const g of[-1.8,-.9,.9,1.8])for(const _ of[-.95,.95])s(l+g,_)});const c=[p_,m_,g_,__,x_].map((l,h)=>(i.place(Dn[h],0,0),l(i,n,e,Dn[h])));i.place(0,0,0),e.add(i.build());const u=new ke;for(const l of t)u.add(l.clone());return u.scale.setScalar(.08),u.position.set(Dn[5]+.48,1.55,0),e.add(u),e.position.set(0,0,Be),{group:e,animate:l=>c.forEach(h=>h(l))}}function M_(n){const t=new ke,e=new Zt;for(const _ of Pi.x)e.cyl(n.steelDark,.07,.11,4.6,[_,2.3,Pi.z],6),e.beam(n.steelDark,[_,4.55,Pi.z],[_,4.75,Pi.z-.8],.09),e.box(n.lamp,[.34,.14,.6],[_,4.7,Pi.z-.9]);const{from:i,to:s,near:r,far:a}=c_;for(const _ of[r,a])e.box(n.yellow,[s-i,.02,.13],[(i+s)/2,.085,_]);for(let _=i+1;_<s;_+=1.8)e.box(n.paper,[.5,.02,.1],[_,.085,(r+a)/2]);for(const[_,d,m]of[[32.3,.85,5.8],[34.1,.85,5.8],[35.9,.85,5.8],[33.2,2.35,5.8],[35,2.35,5.8]])e.put(n.concrete,new In(.58,.28,8,18),[_,d,m-.35]),e.put(n.concrete,new In(.58,.28,8,18),[_,d,m+.1]);for(let _=0;_<5;_++)e.box(_<3?n.molten:n.rustDark,[.55,.4,1.7],_<3?[-8.3+_*.95,.3,4.2]:[-7.83+(_-3)*.95,.7,4.2]);for(const[_,d,m]of[[-36,5.6,0],[-35.2,5.9,1],[-35.7,6.4,0],[-34.8,5.3,2],[-34.9,6.7,1]])e.cyl([n.teal,n.yellow,n.rust][m],.36,.36,1,[_,.55,d],12),e.cyl(n.steelDark,.38,.38,.06,[_,.75,d],12);for(const[_,d,m]of[[-27.5,7,3],[-29.6,7.3,2],[20.5,6.8,3]])for(let v=0;v<m;v++){e.box(n.wood,[1.6,.14,1.4],[_,.16+v*.95,d]);for(const M of[-.4,.4])e.box(v%2?n.cream:n.steel,[.72,.74,1.2],[_+M,.6+v*.95,d])}for(const[_,d,m]of[[2.9,6.8,-1.3],[-24.5,6,-.4],[24.9,5,.9]])No(e,n,n.hivis,[_,.1,d],m);No(e,n,n.hivis,[12.4,11.45,2.1]);const o=(_,d,m,v)=>{for(const M of[-.22,.22])e.beam(n.steelDark,[_+M,m,d],[_+M,v,d],.06);for(let M=m+.3;M<v;M+=.42)e.beam(n.steelDark,[_-.22,M,d],[_+.22,M,d],.05)};o(8.9,2.2,.3,11.4),o(-3.1,6.2,.1,ee[3]);const c=27;e.box(n.asphalt,[5,.1,90],[c,.04,59.6]),e.box(n.asphalt,[5,.1,17],[c,.06,2]),e.box(n.asphalt,[5,.36,4.6],[c,.2,Be]);for(let _=16.5;_<60;_+=2.6)e.box(n.paper,[.16,.02,1.4],[c,.1,_]);for(const[_,d]of[[-3,Be+3.1],[3,Be-3.1]]){e.cyl(n.paper,.09,.11,3.2,[c+_,1.6,d],8);for(const m of[.6,-.6])e.box(n.rust,[1.3,.2,.06],[c+_,2.95,d+.12],[0,0,m]);e.box(n.steelDark,[.9,.42,.12],[c+_,2.25,d+.08]);for(const m of[-.22,.22])e.cyl(n.signal,.13,.13,.06,[c+_+m,2.25,d+.17],12,[Math.PI/2,0,0])}const[u,l]=[c+1.2,1];e.box(n.teal,[2,1.9,1.7],[u,1.6,l-2.6]),e.box(n.lamp,[1.7,.7,.06],[u,2,l-3.47]),e.box(n.lamp,[2.04,.6,.8],[u,2,l-2.8]),e.box(n.cream,[2.2,2.5,4.6],[u,2.05,l+.7]),e.box(n.rust,[2.24,.3,4.64],[u,1.6,l+.7]);for(const _ of[-.95,.95])for(const d of[-2.5,.9,2])e.cyl(n.asphalt,.48,.48,.34,[u+_,.5,l+d],14,[0,0,Math.PI/2]);t.add(e.build());const h=Yu(29),f=(_,d,m,v)=>{const M=new er(_,d,m),S=new $t;for(let A=0;A<m;){const y=(h()-.5)*88,x=15+h()**1.3*17;if(Math.abs(y-c)<3.4)continue;const E=v*(.6+h()*.8);M.setMatrixAt(A++,S.makeRotationY(h()*6).scale(new O(E,E,E)).setPosition(y,0,x))}t.add(M)},p=new Zt;for(const[_,d,m]of[[0,0,0],[.12,.04,-.3],[-.11,.05,.3]])p.put(n.leaf,new Ye(.07,.55,3),[_,.26,d],[0,0,m]);f(p.build().children[0].geometry,n.leaf,480,1);const g=()=>new Fn(.12,1).translate(0,.42,0);return f(g(),n.yellow,110,1),f(g(),n.paper,85,.9),f(g(),n.blossom,65,.9),t}function S_(n,t){const e=new ke,i=new Zt,s=(_,d,m,v)=>{m.wrapS=m.wrapT=1e3,m.repeat.set(_[0]/v,_[1]/v),m.anisotropy=8;const M=new Ee(new bn(..._).rotateX(-Math.PI/2),new nc({map:m,color:"#d3d6c4"}));M.position.set(...d),M.receiveShadow=!0,e.add(M)},r=Ue.right-Ue.left;s([400,400],[0,0,60],t.grass,18),s([r,10.4-Ue.back],[0,.07,(10.4+Ue.back)/2],t.yard,18);const a=Di.right-Di.left;for(let _=Ue.left+1;_<Ue.right;_+=2.4)Math.abs(_-27)>3&&i.box(n.wood,[.14,.8,.14],[_,.4,Ue.front-.25]);i.box(n.wood,[61,.1,.07],[-7,.62,Ue.front-.25]),i.box(n.wood,[7,.1,.07],[34,.62,Ue.front-.25]);for(const[_,d]of[[-8.6,5.4],[-9.3,5.4]])i.pipe(_===-8.6?n.yellow:n.concrete,[[-19.5,d,_],[0,d,_],[19.5,d,_]],.3,24,10);for(const _ of[-18.5,-4.5,6,19])i.beam(n.steel,[_,0,-8.95],[_,5,-8.95],.28),i.box(n.steel,[.3,.24,1.8],[_,5,-8.95]);i.put(n.coal,new Ye(2.7,2.2,9),[.5,1.1,-10.4]),i.box(n.gravel,[a,.24,4.2],[0,.06,Be]);for(const _ of[-.95,.95])i.box(n.steelDark,[a,.16,.16],[0,.32,Be+_]);for(let _=Di.left+.6;_<Di.right;_+=1.35)i.box(n.wood,[.42,.12,3],[_,.22,Be]);i.cyl(n.steel,5.4,5.4,7.6,[-12.5,3.8,-14],30),i.lathe(n.steelDark,[[5.5,7.6],[5,8.6],[3,9.6],[0,10]],[-12.5,0,-14],30);for(let _=0;_<15;_++){const d=_/15*Math.PI*2;i.beam(n.steelDark,[-12.5+Math.cos(d)*5.5,0,-14+Math.sin(d)*5.5],[-12.5+Math.cos(d)*5.5,8,-14+Math.sin(d)*5.5],.28)}for(let _=0;_<9;_++){const d=.35+_/9*2.5;i.box(n.lamp,[.8,1.7,.2],[-12.5+Math.cos(d)*5.45,2.2,-14+Math.sin(d)*5.45],[0,Math.PI/2-d,0])}const o=(_,d,m)=>{i.box(n.brick,[m*4.2,4.6,9],[_,2.3,d]);for(let v=0;v<m;v++){const M=_-m*4.2/2+v*4.2+2.1;i.beam(n.roof,[M-2.1,4.6,d],[M-2.1,7,d],.2),i.box(n.roof,[4.9,.25,9.3],[M,5.75,d],[0,0,-.52]),i.box(n.lamp,[.14,1.9,8.4],[M-2,5.65,d]);for(const S of[-.9,.9])i.box(n.lamp,[1,2,.12],[M+S,2.4,d+4.54])}};o(28.5,-14.5,4),o(-28.5,-14.5,4);for(const[_,d,m]of[[3,-16,27],[10,-16.5,31],[17.4,-16,26],[-4,-17,24]])i.cyl(n.brick,.85,1.5,m,[_,m/2,d],14),i.cyl(n.paper,.95,1,1.4,[_,m-3,d],14);e.add(i.build());const c=Yu(11),u=new nc({map:t.trees,color:"#b4c49c",alphaTest:.5,side:2}),l=[[],[],[],[]],h=[[-19.4,-19.4],[-7.6,-19.6],[-1,-19.8],[6.6,-19.6],[13.6,-19.7],[19.2,-19.4]];for(const _ of[Ue.left+2.6,Ue.right-2.6])for(const d of[-8.4,-5.6,8.8])h.push([_,d]);h.push([Ue.left+3.6,15.8],[Ue.left+4,18.6]),h.push([Ue.right-1.8,3],[Ue.right-2.6,0],[Ue.right-1.6,-2.8]);for(let _=0;_<30;_++){const[d,m]=[(_%2?1:-1)*(40.5+c()*6),-17+_*1.55+c()*2];Math.abs(m-Be)>2.6&&h.push([d,m])}h.forEach(([_,d],m)=>l[m%4].push([_+(c()-.5),d,6+c()*3.4]));const f=new ke;e.add(f);const p=[...l,...[0,1,2,3].map(_=>Array.from({length:7},(d,m)=>[-46+(m*4+_)*3.4+c()*2,34+c()*7,7+c()*4]))].map((_,d)=>{const m=d%4,v=new bn(1,1).translate(0,.485,0),M=v.attributes.uv;for(let y=0;y<4;y++)M.setX(y,(M.getX(y)+m)/4),v.attributes.normal.setXYZ(y,-.2,.75,.6);const S=new er(v,u,_.length),A=new $t;return _.forEach(([y,x,E],L)=>S.setMatrixAt(L,A.makeScale(E,E,E).setPosition(y,0,x))),S.castShadow=d<4,S.frustumCulled=!1,(d<4?e:f).add(S),v.attributes.position});return{group:e,front:f,faceCamera:_=>{for(const d of p){for(let m=0;m<4;m++){const v=m%2?.5:-.5;d.setX(m,v*Math.cos(_)),d.setZ(m,-v*Math.sin(_))}d.needsUpdate=!0}}}}const y_={0:[[-3.95,-3.2,5,5.7],[2.65,3.4,4.95,5.7]],1:[[-3.15,-1.35,2.4,3.3],[-3.95,-3.35,5.05,5.7],[3.2,3.95,5.05,5.7]],2:[[-3.95,-1.7,4.75,5.75],[1.75,2.35,5.05,5.7]],3:[[-3.85,-2.95,4.95,5.7]]},ea=5,[Gc,kc]=[512,288];function Hc(n,t){const e=document.createElement("canvas");e.width=n*ea,e.height=t;const i=e.getContext("2d");return Ju(e,()=>{const r=(u,l,h,f,p,g="left")=>{i.font=`800 ${f}px Archivo, "Segoe UI", Arial, sans-serif`,i.fillStyle=p,i.textAlign=g,i.fillText(u,l,h)},a=(u,l,h)=>{i.setTransform(1,0,0,1,u*n,0);const f=i.createLinearGradient(0,0,n,t);f.addColorStop(0,l),f.addColorStop(1,h),i.fillStyle=f,i.fillRect(0,0,n,t)};i.textBaseline="middle";const[o,c]=[n/2,t>n];a(0,"#0c2f3a","#17606c"),r("SCREENTIX",o,t*.4,42,"#ffffff","center"),i.fillStyle="#f0e500",i.fillRect(o-62,t*.4+34,124,8),r("● LIVE",o,t*.4+78,28,"#4fe3a1","center"),a(1,"#fff6df","#f6dfab"),r("MENU",26,48,50,"#7a2c1a"),[["Espresso","55"],["Latte","79"],["Svíčková","199"],["Kofola","45"]].forEach(([u,l],h)=>{const f=112+h*(c?72:44);r(u,26,f,30,"#2b2320"),r(l,n-26,f,30,"#c2412a","right")}),a(2,"#e5007e","#ff8a3c"),r("−30 %",o,t*.43,c?88:116,"#ffffff","center"),r("NEW 2026",o,t*.43+82,34,"#ffffff","center"),a(3,"#101a4a","#2b3fae"),r("HALL A",26,46,44,"#f0e500"),[["17:00","Keynote"],["18:30","Real-time UI"],["20:00","Cloud"],["21:00","Party"]].forEach(([u,l],h)=>{const f=110+h*(c?78:46);r(u,26,f,26,"#9db2ff"),r(l,108,f,26,"#ffffff")}),a(4,"#f0e500","#ffd000"),r("AHOJ!",o,t*.4,c?82:100,"#0c2f3a","center"),r("WELCOME",o,t*.4+76,36,"#0c2f3a","center"),i.setTransform(1,0,0,1,0,0)},"Š")}function b_(){const n=document.createElement("canvas");n.width=1024,n.height=600;const t=n.getContext("2d");return Ju(n,()=>{t.fillStyle="#1d3a34",t.fillRect(0,0,1024,600),t.lineCap=t.lineJoin="round";const i=(l,h,f,p,g="#f2efe2")=>{t.font=`700 ${p}px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive`,t.fillStyle=g,t.fillText(l,h,f)},s=(l,...h)=>{t.strokeStyle=l,t.lineWidth=6,t.beginPath(),h.forEach(([f,p],g)=>g?t.lineTo(f,p):t.moveTo(f,p)),t.stroke()},r=(l,h,f,p,g)=>s(l,[h,f],[h+p,f+3],[h+p-2,f+g],[h+2,f+g-2],[h,f]),[a,o,c,u]=["#f2efe2","#7fc4ff","#ffe07a","#ff9fb4"];r(a,50,50,400,480),s(a,[50,120],[450,122]),i("logo",72,100,34,c);for(const l of[78,90,102])s(a,[395,l],[428,l]);r(o,80,150,340,170),s(o,[80,320],[190,215],[260,285],[320,240],[420,318]);for(const l of[80,200,320])r(u,l,355,100,90);for(const l of[475,500])s(a,[80,l],[l===475?400:310,l]);i("<template>",520,105,46,o),i('v-for="web"',560,170,40,c),i("</template>",520,232,46,o),["design","code","deploy"].forEach((l,h)=>{const f=330+h*86;r(a,530,f-42,200,60),i(l,556,f,36,h===2?u:a),h<2&&s(c,[630,f+22],[630,f+40],[618,f+30],[630,f+40],[642,f+30])}),s(a,[820,520],[815,430],[838,395],[856,425],[890,425],[908,395],[930,430],[925,520],[820,520]);for(const l of[852,892])s(a,[l,458],[l,464]);s(a,[925,510],[975,490],[965,440])})}function Ju(n,t,e){var s;t();const i=new _i(n);return i.colorSpace=He,i.anisotropy=8,i.wrapS=1e3,e&&((s=document.fonts)==null||s.load("800 40px Archivo",e).then(()=>{t(),i.needsUpdate=!0}).catch(()=>{})),i}function E_(n){const t=new Zt().cyl(n.steelDark,.04,.05,.3,[0,.27,0],12).box(n.coal,[.54,.1,.52],[0,.45,.04]).box(n.coal,[.5,.56,.09],[0,.88,-.29],[-.08,0,0]).beam(n.steelDark,[0,.42,-.2],[0,.72,-.31],.07).build(),e=new Zt;for(let s=0;s<5;s++){const[r,a]=[Math.sin(s*1.2566)*.32,Math.cos(s*1.2566)*.32];e.beam(n.steelDark,[0,.13,0],[r,.09,a],.06).put(n.coal,new Ae(.05,10,8),[r,.05,a])}t.add(e.build());const i=new Zt().box(n.rust,[.4,.5,.2],[0,.84,-.47]).box(n.yellow,[.25,.17,.06],[0,.76,-.59]).build();return t.add(i),{group:t,pack:i}}function T_(n){const t=new ke,e=new Zt,i=(b,P,I,C=0)=>{const N=ee[b]+.13;return e.place(P,N,I,C),new $t().makeRotationY(C).setPosition(P,N,I)},s={map:Hc(kc,Gc),faces:[]},r={map:Hc(Gc,kc),faces:[]},a=(b,P,I,C,N,F=0,X=0,D=0)=>{const G=new bn(I,C),W=G.attributes.uv;for(let H=0;H<W.count;H++)W.setX(H,(W.getX(H)*.998+.001+D)/ea);const J=new $t().makeRotationFromEuler(new Qe(F,X,0,"YXZ")).setPosition(...N);b.faces.push(G.applyMatrix4(P.clone().multiply(J)))},o=(b,P,I,C)=>{const N=i(0,b,P,I);e.box(n.steelDark,[.82,.07,.5],[0,.035,0]),e.box(n.coal,[.74,1.95,.14],[0,1.04,0]);for(const F of[1,-1])e.box(n.pink,[.62,.06,.02],[0,.5,F*.071]),a(s,N,.63,1.12,[0,1.3,F*.074],0,F>0?0:Math.PI,C)};o(-3.58,5.35,.45,0),o(-2.3,2.3,.12,2);let c=i(0,1.95,2.25,-.08);e.box(n.coal,[2.02,1.18,.12],[0,1.78,0]);for(const b of[-.75,.75])e.beam(n.steelDark,[b,0,-.02],[b,1.3,-.02],.09),e.box(n.steelDark,[.12,.06,.7],[b,.03,0]);a(r,c,1.92,1.08,[0,1.78,.066],0,0,3),c=i(0,3.02,5.32,-.4);for(const b of[1,-1]){const P=-.17*b;e.box(n.coal,[.68,1.24,.06],[0,.64,b*.14],[P,0,0]),a(s,c,.56,.995,[0,.67,b*.172],-.17,b>0?0:Math.PI,4)}c=i(0,-3.45,-1.3,.25),e.cyl(n.steelDark,.05,.05,2.1,[0,1.05,-.06],12),e.cyl(n.steelDark,.3,.34,.07,[0,.035,-.06],20),e.box(n.coal,[1.26,.74,.08],[0,2.2,0]),a(r,c,1.18,.664,[0,2.2,.046],0,0,1);const u=(b,P,I,C,N,F,X=0,D=0)=>{const G=new Ae(.5,10,8).scale(P,b,.03).translate(0,b/2,0),W=new $t().makeRotationY(I).multiply(new $t().makeRotationX(C)).setPosition(X,N,D);e.add(F,G,W)},l=(b,P,I)=>{e.cyl(I,b,b*.72,P,[0,P/2,0],20),e.cyl(n.coal,b*.88,b*.88,.02,[0,P,0],20)},h=(b,P,I,C)=>{i(1,b,P,b*3),l(.24*I,.38*I,C);for(let N=0;N<14;N++)u((.75+N%4*.13)*I,.17*I,N*2.4,.18+N/14*.85,.36*I,N%3?n.leaf:n.leafDark)},f=(b,P,I,C)=>{i(1,b,P,P),l(.27,.42,C),e.beam(n.wood,[0,.4,0],[.05,I,.02],.055);for(let N=0;N<16;N++)u(.42,.27,N*2.4,.55+N%3*.32,.75+N/16*(I-.7),N%4?n.leafDark:n.leaf,.04,.01)};f(-3.62,5.38,2.05,n.paper),h(3.58,5.38,1.05,n.teal),f(2.95,2.25,1.75,n.brick),h(-1.05,2.45,.8,n.paper),h(-3.55,1.8,1.15,n.brick),i(1,.45,4.05),e.cyl(n.rust,1.45,1.45,.02,[0,.01,0],40),e.cyl(n.cream,1.25,1.25,.024,[0,.014,0],40),e.cyl(n.teal,.85,.85,.028,[0,.018,0],40),i(1,-2.25,2.8,.06),e.box(n.teal,[1.75,.3,.8],[0,.3,0]),e.box(n.teal,[1.75,.62,.22],[0,.62,-.33],[-.12,0,0]);for(const b of[-.8,.8])e.box(n.teal,[.2,.36,.8],[b,.52,0]);for(const b of[-.34,.34])e.box(n.cream,[.64,.12,.6],[b,.5,.07]);e.box(n.yellow,[.38,.38,.13],[-.48,.74,-.08],[-.25,.2,.15]),e.box(n.rust,[.36,.36,.13],[.5,.73,-.08],[-.25,-.2,-.1]),i(1,-3.42,2.75),e.cyl(n.steelDark,.2,.22,.05,[0,.025,0],20),e.cyl(n.steelDark,.025,.025,1.6,[0,.82,0],8),e.cyl(n.lamp,.17,.29,.34,[0,1.72,0],24),i(1,1.75,2.3,-.05);for(const b of[-.72,.72])e.box(n.wood,[.06,1.9,.34],[b,.95,0]);[.1,.68,1.26,1.87].forEach((b,P)=>{if(e.box(n.wood,[1.5,.05,.34],[0,b,0]),P!==3)for(let I=0;I<11-P*2;I++){const C=.28+(I*7+P*5)%5*.035;e.box([n.rust,n.jacket,n.cream,n.teal,n.yellow,n.brick][(I*5+P)%6],[.075,C,.24],[-.62+I*.086,b+.03+C/2,0])}});for(const[b,P,I]of[[.48,.71,.5],[.36,1.29,.55],[-.35,1.9,.75],[.4,1.9,.55]]){e.cyl(n.paper,.13*I,.1*I,.2*I,[b,P+.1*I,0],14);for(let C=0;C<9;C++)u(.42*I,.13*I,C*2.4,.3+C/9*1.1,P+.18*I,C%2?n.leaf:n.leafDark,b,0)}for(const b of[-2.4,-.4,1.6]){i(1,b,6.03),e.box(n.wood,[1.25,.24,.26],[0,.72,0]);for(let P=0;P<9;P++){const I=-.52+P*.13;u(.34,.11,P*1.9,.35,.8,P%2?n.leaf:n.leafDark,I,0),e.put([n.blossom,n.signalRed,n.yellow][(P+Math.round(b))%3<0?0:(P+Math.round(b+3))%3],new Ae(.065,10,8),[I+.03,1.06+P%3*.05,.03*(P%3-1)])}}i(2,-2.82,5.25),e.box(n.gravel,[2.2,.06,.95],[0,.03,0]),e.put(n.gravel,new Ye(.36,.34,18),[.78,.2,.05]),e.put(n.gravel,new Ye(.24,.22,18),[.92,.15,-.22]);for(const b of[.08,.46,.84])e.box(n.concrete,[.62,.05,.56],[-.75,b,-.05]);for(const b of[-1.02,-.48])for(const P of[-.29,.19])e.box(n.concrete,[.06,Vc(b,P),.06],[b,Vc(b,P)/2+.08,P]);e.box(n.brick,[.5,.33,.05],[-.75,.27,-.29]),e.box(n.brick,[.05,.33,.42],[-1.02,.27,-.05]),e.box(n.brick,[.3,.2,.05],[-.86,.58,-.29]);const p=(b,P)=>{e.box(n.hivis,[.14,.02,.14],[b,.07,P]),e.put(n.hivis,new Ye(.05,.17,14),[b,.16,P]),e.cyl(n.paper,.026,.034,.035,[b,.16,P],14)};for(const[b,P]of[[-.35,.36],[.1,.38],[.55,.36]])p(b,P);const g=b=>{for(const P of[-.14,.14]){b.box(n.coal,[.46,.13,.09],[0,.07,P]);for(const I of[-.23,.23])b.cyl(n.coal,.065,.065,.09,[I,.07,P],14,[Math.PI/2,0,0])}},_=new Zt().box(n.yellow,[.42,.15,.2],[.03,.2,0]).box(n.yellow,[.18,.18,.2],[-.12,.34,0]).box(n.screen,[.13,.11,.21],[-.11,.36,0]).cyl(n.steelDark,.014,.014,.13,[.14,.33,.05],8).box(n.steelDark,[.05,.2,.42],[.36,.13,0],[0,0,.15]);for(const b of[-.17,.17])_.beam(n.steelDark,[0,.12,b],[.34,.1,b],.03);g(_);const d=_.build();t.add(d);const m=(b,P,I,C)=>{const N=new Zt;g(N);const F=N.build(),X=new Zt().box(n.yellow,[.36,.15,.28],[-.06,.24,0]).box(n.yellow,[.16,.2,.13],[.06,.38,.07]).box(n.screen,[.12,.13,.135],[.085,.4,.07]).beam(n.yellow,[.08,.27,-.06],[.42,.62,-.06],.06).beam(n.yellow,[.42,.62,-.06],[.62,.3,-.06],.05).beam(n.steelDark,[.2,.27,-.06],[.33,.5,-.06],.03).box(n.steelDark,[.13,.13,.16],[.59,.24,-.06],[0,0,.5]).build();return F.add(X),F.position.set(b,ee[2]+.13,P),F.rotation.y=I,F.scale.setScalar(C),t.add(F),X},v=[m(2.05,5.38,2.5,1.1),m(-1.35,2.75,-.6,1)],M=(b,P,I,C)=>{i(2,b,P),e.box(n.concrete,[.55,.12,.55],[0,.06,0]);const N=.09;for(const[G,W]of[[-N,-N],[N,-N],[N,N],[-N,N]])e.beam(n.yellow,[G,.1,W],[G,I,W],.03);const F=Math.round(I/.26);for(let G=0;G<F;G++){const[W,J]=[.12+G/F*(I-.12),.12+(G+1)/F*(I-.12)],H=G%2?N:-N;for(const rt of[-N,N])e.beam(n.yellow,[H,W,rt],[-H,J,rt],.018).beam(n.yellow,[rt,W,H],[rt,J,-H],.018)}const X=new Zt().box(n.steelDark,[.24,.08,.24],[0,.04,0]).box(n.paper,[.16,.2,.16],[.04,-.1,.17]).beam(n.yellow,[0,.05,0],[0,.45,0],.05);for(const G of[-.06,.06])X.beam(n.yellow,[-C*.38,.09,G],[C,.09,G],.025);X.beam(n.yellow,[-.05,.2,0],[C,.2,0],.025);for(let G=0;G<12;G++)X.beam(n.yellow,[G/12*C,G%2?.2:.09,0],[(G+1)/12*C,G%2?.09:.2,0],.016);X.beam(n.steelDark,[0,.45,0],[C*.75,.2,0],.012).beam(n.steelDark,[0,.45,0],[-C*.36,.1,0],.012),X.box(n.concrete,[.2,.26,.18],[-C*.34,-.03,0]),X.beam(n.steelDark,[C*.72,.08,0],[C*.72,-.62,0],.014).box(n.brick,[.24,.13,.16],[C*.72,-.68,0]);const D=X.build();return D.position.set(b,ee[2]+.13+I,P),t.add(D),D},S=[M(2.35,2.35,2.35,1.25),M(-3.72,5.5,1.75,.95)],A=[],y=(b,P,I,C,N,F)=>{const X=C*.586,D=i(3,b,P,I);e.box(n.wood,[C+.12,X+.12,.06],[0,N,0]),e.box(n.wood,[C*.8,.04,.12],[0,N-X/2-.05,.07]);for(const[G,W]of[n.paper,n.codeA,n.yellow,n.blossom].entries())e.box(W,[.09,.025,.025],[-C*.25+G*.14,N-X/2-.02,.09]);if(F)for(const G of[-1,1]){e.beam(n.wood,[G*(C/2+.08),.08,0],[G*(C/2+.08),N+X/2+.05,0],.07),e.box(n.wood,[.08,.06,.62],[G*(C/2+.08),.09,0]);for(const W of[-.26,.26])e.put(n.coal,new Ae(.045,10,8),[G*(C/2+.08),.045,W])}A.push(new bn(C,X).applyMatrix4(D.multiply(new $t().makeTranslation(0,N,.034))))};y(-2.35,2.62,.16,1.85,1.5,!0),y(2.2,2.45,-.12,1.3,1.45,!0);for(const b of[0,Math.PI])y(-3.4+Math.sin(.5+b)*.05,5.32+Math.cos(.5+b)*.05,.5+b,.82,.86,!1);i(3,-3.4,5.32,.5);for(const b of[-.36,.36])for(const P of[-.2,.2])e.beam(n.wood,[b,0,P],[b,.65,0],.05);t.add(e.build());const x=[],E=(b,P)=>{const I=new yn({map:P});return x.push(I),t.add(new Ee(ba(b),I)),b.forEach(C=>C.dispose()),I};E(s.faces,s.map),E(r.faces,r.map);const L=E(A,b_());return{group:t,update(b,P){const[I,C]=[Math.floor(b/4),b/4%1],N=Math.min(1,C/.13),F=(I+N*N*(3-2*N))%ea;s.map.offset.x=r.map.offset.x=F/ea;for(const D of x)D.color.setScalar(.94);L.color.setScalar(.86-P*.42);const X=Math.sin(b*.55);d.position.set(-2.75+X*.28,ee[2]+.19,5.27+Math.sin(b*9)*.002),v.forEach((D,G)=>D.rotation.y=Math.sin(b*.4+G*2)*.8),S.forEach((D,G)=>D.rotation.y=G?-.3+Math.sin(b*.23)*.55:3.6+Math.sin(b*.19+1)*.6)}}}const Vc=(n,t)=>n>-.6&&t<0?.95:.76,[Wc,po]=[1200,460],mo="#1c2742",go="#eee6d2";function w_(){const n=document.createElement("canvas");n.width=Wc,n.height=po;const t=n.getContext("2d");t.lineCap=t.lineJoin="round";const e=l=>{t.beginPath(),t.moveTo(...l[0]);for(let h=1;h<l.length-1;h++){const[[f,p],[g,_]]=[l[h],l[h+1]];t.quadraticCurveTo(f,p,(f+g)/2,(p+_)/2)}t.lineTo(...l[l.length-1])},i=(l,...h)=>{e(h),t.closePath(),t.fillStyle=l,t.fill(),t.strokeStyle=mo,t.lineWidth=4,t.stroke()},s=(l,h,...f)=>{e(f),t.strokeStyle=l,t.lineWidth=h,t.stroke()},r=(l,h)=>{for(const[f,p]of[[4,mo],[0,h]]){t.fillStyle=p;for(const[g,_,d]of l)t.beginPath(),t.arc(g,_,d+f,0,Math.PI*2),t.fill()}},a=(l,h,f)=>{const p=new va(l.map(([m,v])=>new O(m,v,0))),g=Math.round(p.getLength()/(h*.8)),_=[],d=[];for(let m=0;m<=g;m++){const[v,M]=[p.getPointAt(m/g),p.getTangentAt(m/g)],S=h*(.75+m*7%5*.1);_.push([v.x,v.y,S]),d.push([v.x-M.y*-h*.5,v.y+M.x*h*.5,S*.42]);let A=Math.atan2(M.y,M.x)-1.35+m*3%4*.2,[y,x]=[v.x,v.y];const E=f*(.75+m*5%4*.17);for(let L=0;L<14;L++)y+=Math.cos(A)*E/14,x+=Math.sin(A)*E/14,A+=.1,_.push([y,x,h*.42*(1-L/16)])}r(_,go),t.fillStyle="#9cc3cb";for(const[m,v,M]of d)t.beginPath(),t.arc(m,v,M,0,Math.PI*2),t.fill()},o=(l,h,f,p,g)=>{r(Array.from({length:g},(_,d)=>[l+d*.618%1*f,h+(d*d*.137+d*.29)%1*p,2.5+d%3]),go)},c=t.createLinearGradient(0,0,0,po);c.addColorStop(0,"#e5a98f"),c.addColorStop(.45,"#ecc9ab"),c.addColorStop(1,"#e7dabb"),t.fillStyle=c,t.fillRect(0,0,Wc,po),t.fillStyle="#c9b8bf",t.beginPath(),t.ellipse(1010,40,210,46,0,0,Math.PI*2),t.ellipse(1130,86,150,38,0,0,Math.PI*2),t.fill(),i("#4d7693",[560,150],[610,118],[660,58],[672,46],[690,46],[702,58],[754,118],[810,150]),i(go,[642,82],[660,58],[672,46],[690,46],[702,58],[722,82],[704,74],[694,90],[681,76],[668,92],[658,76]),i("#2f5f86",[-20,480],[-20,330],[180,330],[380,230],[520,170],[700,210],[880,250],[1220,220],[1220,480]);for(let l=0;l<4;l++)s(l%2?"#9cc3cb":"#1f3f66",10,[330,300+l*42],[520,220+l*46],[720,262+l*46],[900,300+l*42]);i("#d9a03f",[880,236],[960,262],[1080,252],[1196,158],[1160,262],[1080,312],[950,306]),s(mo,4,[905,250],[980,282],[1080,276],[1170,200]),r([[985,252,11],[1018,252,11],[1051,248,11]],"#e9cfae"),i("#234a73",[800,480],[860,370],[960,300],[1050,318],[1120,300],[1220,236],[1220,480]);for(let l=0;l<3;l++)s(["#9cc3cb","#3f7fa6","#9cc3cb"][l],13,[880+l*34,470],[950+l*26,366+l*34],[1070,362+l*34],[1210,300+l*46]);a([[836,420],[880,352],[956,300],[1040,316],[1120,300],[1210,240]],17,62),i("#234a73",[-20,480],[-20,130],[60,92],[180,76],[290,100],[345,170],[300,168],[240,186],[206,250],[236,350],[330,480]);for(let l=0;l<5;l++){const h=l*40;s(l%2?"#3f7fa6":"#9cc3cb",l%2?16:11,[270-h*1.25,480],[204-h,370],[168-h*.9,270],[204-h,190],[262-h*.9,146])}a([[-10,112],[90,82],[190,78],[280,102],[336,160]],21,92),a([[336,160],[286,172],[240,200]],14,74),o(330,30,180,170,26),o(850,180,330,90,16);const u=new _i(n);return u.colorSpace=He,u.anisotropy=8,u}const Zs=.007;function A_(n){const[t,e]=[1.2,.46],i=new Zt().box(n.blossom,[t,Zs,e],[0,Zs/2,0]).build(),s=new Ee(new bn(t-.012,e-.012).rotateX(-Math.PI/2),new Li({map:w_(),roughness:.95}));return s.position.y=Zs+.0012,s.receiveShadow=!0,i.add(s),i}const ti=.99,Pn=.062;function Xc(n){const t=document.createElement("canvas");t.width=512,t.height=320;const e=t.getContext("2d");e.fillStyle="#14161a",e.fillRect(0,0,512,320),e.textAlign="center",e.textBaseline="middle";for(const s of[128,384])e.setTransform(1,0,0,1,s,160),n(e);const i=new _i(t);return i.colorSpace=He,i.anisotropy=8,new Li({map:i,roughness:.35,metalness:.25})}const R_=n=>{n.fillStyle="#8be321";for(const[t,e]of[[-46,.86],[0,1],[46,.8]])n.beginPath(),n.moveTo(t-17,-118),n.lineTo(t+15,-104),n.lineTo(t+9,-30),n.lineTo(t+19,-14),n.lineTo(t+2,112*e),n.lineTo(t-7,18),n.lineTo(t-15,2),n.closePath(),n.fill();n.fillStyle="#f4f6f2",n.font='800 25px Archivo, "Segoe UI", Arial, sans-serif',n.fillText("ENERGY",0,136)},C_=n=>{n.fillStyle="#e3141e",n.fillRect(-128,-128,256,12),n.fillRect(-128,116,256,12),n.font='italic 700 104px Georgia, "Times New Roman", serif',n.fillText("cola",0,-26),n.fillStyle="#f6f4f0",n.font='800 50px Archivo, "Segoe UI", Arial, sans-serif',n.fillText("ZERO",0,66)};function P_(n,t){const e=new ke,i=new Zt,s=new Li({color:"#c3c9cd",roughness:.35,metalness:.45}),r=(d,m,v,M)=>{const[S,A,y,x]=t[d],E=new $t().makeRotationY(x).setPosition(S,A,y);i.place(0,0,0);const L=[];for(const{x:P,z:I,turn:C,empty:N}of M){const F=new $t().makeRotationFromEuler(N?new Qe(Math.PI/2,0,C,"YXZ"):new Qe(0,C-Math.PI/2,0));N&&F.premultiply(new $t().makeRotationY(C*1.7)),F.setPosition(P,N?Pn:ti+v/2,I).premultiply(E),L.push(new Vn(Pn,Pn,v*.84,28,1,!0).applyMatrix4(F));for(const X of[1,-1]){const[D,G]=[Pn,Pn*.82];i.add(s,new Vn(X>0?G:D,X>0?D:G,v*.08,28).translate(0,X*v*.46,0),F)}i.add(n.coal,new Vn(Pn*.3,Pn*.3,.003,14).scale(1,1,.75).translate(0,v*.501,Pn*.38),F),i.add(s,new Vn(Pn*.26,Pn*.26,.007,14).scale(.8,1,1.3).translate(0,v*.505,-Pn*.12),F)}const b=new Ee(ba(L),m);b.castShadow=b.receiveShadow=!0,e.add(b)};r(0,Xc(C_),.235,[{x:.77,z:0,turn:.1},{x:-.46,z:.2,turn:.2},{x:-.62,z:.06,turn:-.4},{x:-1.02,z:.3,turn:.5,empty:!0},{x:-1.12,z:.02,turn:2.1,empty:!0}]),r(3,Xc(R_),.3,[{x:.72,z:-.02,turn:.1},{x:.6,z:-.16,turn:-.4},{x:-.42,z:.16,turn:.4},{x:-.98,z:.28,turn:.4,empty:!0},{x:-1.1,z:-.04,turn:1.9,empty:!0}]);const[a,o,c,u]=t[2];i.place(a,o,c,u);const[l,h]=[.85,.1];i.lathe(n.paper,[[0,.004],[.075,.004],[.135,.022],[.135,.028],[.07,.012],[0,.012]],[l,ti,h]),i.lathe(n.paper,[[0,.012],[.05,.012],[.07,.05],[.078,.14],[.07,.14],[.062,.06],[0,.05]],[l,ti,h]),i.put(n.paper,new In(.038,.011,10,24),[l+.095,ti+.082,h+.02],[0,-.2,0]),i.cyl(n.wood,.071,.071,.006,[l,ti+.121,h],28);const f=(d,m,v)=>{for(let M=0;M<v;M++)i.cyl(n.paper,.066,.05,.17,[d,ti+.085+M*.032,m],24);i.cyl(n.rust,.0625,.0565,.075,[d,ti+.09,m],24),i.cyl(n.coal,.057,.057,.004,[d,ti+.171+(v-1)*.032,m],24)};f(-.56,.16,4),f(-.76,.06,1),i.place(0,0,0),e.add(i.build());const p=new O(l,ti+.15,h).applyAxisAngle(new O(0,1,0),u).add(new O(a,o,c)),g=new yn({color:"#ffffff",transparent:!0,opacity:.16,depthWrite:!1}),_=Array.from({length:7},()=>{const d=new Ee(new Fn(.036,2),g);return e.add(d),d});return{group:e,update(d){_.forEach((m,v)=>{const M=(d*.22+v/_.length)%1;m.position.set(p.x+Math.sin(M*7-d*.8)*.02*M,p.y+M*.3,p.z+Math.cos(M*6-d*.6)*.016*M);const S=Math.sin(Math.sqrt(M)*Math.PI);m.scale.set(S,S*1.7,S)})}}}const Fs=new O;function xn(n,t,e,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Fs.copy(t),Fs[i]=0,Fs.normalize();const u=.5*a/(a+o),l=1-Fs.angleTo(n)/c;return Math.sign(Fs[e])===1?l*u:o/(a+o)+u+u*(1-l)}class nl extends Ln{constructor(t=1,e=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new O,u=new O,l=new O(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=h.length/6,_=new O,d=.5/a;for(let m=0,v=0;m<h.length;m+=3,v+=2)switch(c.fromArray(h,m),u.copy(c),u.x-=Math.sign(u.x)*d,u.y-=Math.sign(u.y)*d,u.z-=Math.sign(u.z)*d,u.normalize(),h[m+0]=l.x*Math.sign(c.x)+u.x*r,h[m+1]=l.y*Math.sign(c.y)+u.y*r,h[m+2]=l.z*Math.sign(c.z)+u.z*r,f[m+0]=u.x,f[m+1]=u.y,f[m+2]=u.z,Math.floor(m/g)){case 0:_.set(1,0,0),p[v+0]=xn(_,u,"z","y",r,i),p[v+1]=1-xn(_,u,"y","z",r,e);break;case 1:_.set(-1,0,0),p[v+0]=1-xn(_,u,"z","y",r,i),p[v+1]=1-xn(_,u,"y","z",r,e);break;case 2:_.set(0,1,0),p[v+0]=1-xn(_,u,"x","z",r,t),p[v+1]=xn(_,u,"z","x",r,i);break;case 3:_.set(0,-1,0),p[v+0]=1-xn(_,u,"x","z",r,t),p[v+1]=1-xn(_,u,"z","x",r,i);break;case 4:_.set(0,0,1),p[v+0]=1-xn(_,u,"x","y",r,t),p[v+1]=1-xn(_,u,"y","x",r,e);break;case 5:_.set(0,0,-1),p[v+0]=xn(_,u,"x","y",r,t),p[v+1]=1-xn(_,u,"y","x",r,e);break}}static fromJSON(t){return new nl(t.width,t.height,t.depth,t.segments,t.radius)}}const Ie=.04,[na,ia]=[16.25,6.55],_o=.4,rs=.034,Fo=.021,$u=.14,Qu=(()=>{const n=[],t=(e,i,s,r,a=[])=>{r.forEach((o,c)=>{const u=a[c]??1;n.push({x:e,y:i,w:u,label:o,tinted:s}),e+=u})};return t(0,0,!0,["ESC"]),t(2,0,!1,["F1","F2","F3","F4"]),t(6.5,0,!0,["F5","F6","F7","F8"]),t(11,0,!1,["F9","F10","F11","F12"]),t(15.25,0,!0,["DEL"]),t(0,1.3,!1,["~\n`",`!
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
=`]),t(13,1.3,!0,["BACKSPACE"],[2]),t(0,2.3,!0,["TAB"],[1.5]),t(1.5,2.3,!1,[..."QWERTYUIOP",`{
[`,`}
]`,`|
\\`],[...Array(12).fill(1),1.5]),t(0,3.3,!0,["CAPS LOCK"],[1.75]),t(1.75,3.3,!1,[..."ASDFGHJKL",`:
;`,`"
'`]),t(12.75,3.3,!0,["ENTER"],[2.25]),t(0,4.3,!0,["SHIFT"],[2.25]),t(2.25,4.3,!1,[..."ZXCVBNM",`<
,`,`>
.`,`?
/`]),t(12.25,4.3,!0,["SHIFT"],[1.75]),t(0,5.3,!0,["CTRL","WIN","ALT"],[1.25,1.25,1.25]),t(3.75,5.3,!1,[""],[6.25]),t(10,5.3,!0,["ALT","FN","CTRL"]),["HOME","END","PGUP","PGDN"].forEach((e,i)=>t(15.25,1.3+i,!0,[e])),t(14.25,4.55,!0,["▲"]),t(13.25,5.55,!0,["◀","▼","▶"]),n})();function D_(){var r;const t=document.createElement("canvas");t.width=na*88,t.height=ia*88;const e=t.getContext("2d"),i=()=>{e.textAlign="center",e.textBaseline="middle";for(const{x:a,y:o,w:c,label:u,tinted:l}of Qu){const[h,f,p]=[a*88,o*88,c*88],g=e.createLinearGradient(0,f,0,f+88);g.addColorStop(.1,l?"#6d8fa6":"#e6e1de"),g.addColorStop(.9,l?"#86a8bd":"#f8f5f2"),e.fillStyle=g,e.fillRect(h,f,p,88),e.fillStyle=l?"#f6f8f9":"#6590bd";const _=u.split(`
`),d=_.length>1?23:u.length===1?38:u.length>3&&c<1.2?18:21;e.font=`600 ${d}px Archivo, "Segoe UI", Arial, sans-serif`,_.forEach((m,v)=>e.fillText(m,h+p/2,f+88*(.5+(v-(_.length-1)/2)*.27),p*.72))}};i();const s=new _i(t);return s.colorSpace=He,s.anisotropy=8,(r=document.fonts)==null||r.load("600 40px Archivo","Q").then(()=>{i(),s.needsUpdate=!0}).catch(()=>{}),s}function L_(n){const[t,e]=[(n/2-.03)*Ie,.47*Ie],i=$u*Ie,[s,r]=[t-i,e-i],a=[[-t,-e],[t,-e],[t,e],[-t,e]],o=[[-s,-r],[s,-r],[s,r],[-s,r]],c=[];for(let l=0;l<4;l++){const h=(l+1)%4,[f,p,g,_]=[[a[l][0],0,a[l][1]],[a[h][0],0,a[h][1]],[o[h][0],Fo,o[h][1]],[o[l][0],Fo,o[l][1]]];c.push(...f,...g,...p,...f,..._,...g)}const u=new Le;return u.setAttribute("position",new ce(c,3)),u.computeVertexNormals(),u}function I_(n){const t=new Li({color:"#d9d4d0",roughness:.55}),e=new Li({color:"#587a91",roughness:.55}),[i,s]=[-na/2*Ie,-ia/2*Ie],r=new Zt;r.put(n.paper,new nl((na+_o*2)*Ie,rs,(ia+_o*2)*Ie,3,.01),[0,rs/2,0]);for(const[f,p,g,_]of[[0,0,1,1],[2,0,4,1],[6.5,0,4,1],[11,0,4,1],[15.25,0,1,1],[0,1.3,15,3],[0,4.3,14,1],[0,5.3,13,1],[15.25,1.3,1,4],[14.25,4.55,1,1],[13.25,5.55,3,1]])r.box(n.coal,[(g+.06)*Ie,.004,(_+.06)*Ie],[i+(f+g/2)*Ie,rs,s+(p+_/2)*Ie]);const a=[];for(const f of Qu){const[p,g]=[i+(f.x+f.w/2)*Ie,s+(f.y+.5)*Ie];r.put(f.tinted?e:t,L_(f.w),[p,rs+.002,g]);const _=.03+$u,d=new bn((f.w-_*2)*Ie,(1-_*2)*Ie).rotateX(-Math.PI/2),{position:m,uv:v}=d.attributes;for(let M=0;M<v.count;M++)v.setXY(M,(f.x+f.w/2+m.getX(M)/Ie)/na,1-(f.y+.5+m.getZ(M)/Ie)/ia);a.push(d.translate(p,rs+.002+Fo,g))}for(const f of[1.55,1.95,2.35])r.box(n.signalGreen,[.09*Ie,.003,.09*Ie],[i+15.12*Ie,rs+.002,s+f*Ie]);const o=r.build(),c=new Ee(ba(a),new Li({map:D_(),roughness:.5}));c.receiveShadow=!0,o.add(c),o.rotation.x=.08,o.position.y=.012;const u=s-_o*Ie,l=i+2.6*Ie,h=new Zt().box(n.coal,[.05,.026,.02],[i+.05,.013,u+.03]).box(n.coal,[.05,.026,.02],[-i-.05,.013,u+.03]).box(n.paper,[.03,.014,.04],[l,.04,u-.015]).pipe(n.paper,[[l,.04,u-.03],[l+.01,.02,u-.1],[l-.07,.008,u-.2],[l-.04,.008,u-.33],[l-.04,-.03,u-.4],[l-.04,-.4,u-.39]],.006,24,8).build();return h.add(o),h}function N_(n,t){const[e,i,s]=[.058,.056,.098],r=a=>[0,Math.sin(a)*i,-Math.cos(a)*s];return new Zt().put(t,new Ae(1,28,12,0,Math.PI*2,0,Math.PI/2).scale(e,i,s)).pipe(n.steelDark,[.15,.5,.85,1.2,1.5].map(r),.0022,12,6).cyl(n.concrete,.013,.013,.012,[0,Math.sin(.85)*i,-Math.cos(.85)*s],16,[0,0,Math.PI/2]).build()}const xo=[.1,.08,.1,.14,0],F_=[.35,.45,.55,.6,.2],U_=[.04,1.45,1.5,1.5,.9],qc=[1.05,1.1,1.12,1.15,.75],Yc=[-.02,-.02,-.02,-.02,.62],O_=new O(-.0375,0,-.227),me=(n,t,e)=>new O(n,t,e);function Us(n,t){const e=n.clone().normalize(),i=t.clone().addScaledVector(e,-t.dot(e)).normalize();return new sn().setFromRotationMatrix(new $t().makeBasis(i.clone().cross(e),i.clone().negate(),e.clone().negate()))}function B_(n,t){const e=new Zt().box(n.gold,[.13,.13,1.1],[0,0,.64]).box(n.paper,[.136,.136,.05],[0,0,.1]).box(n.skin,[.08,.055,.14],[0,0,.03]).box(n.skin,[.104,.05,.11],[0,0,-.05]).build(!1);e.visible=!1;const i=(H,rt,Et,q)=>{const mt=Mt=>new Zt().put(n.skin,new Wo(rt,Mt,4,10),[0,0,-Mt/2],[Math.PI/2,0,0]).build(!1),[ht,Ot]=[mt(Et),mt(q)];return ht.position.set(...H),Ot.position.z=-Et,ht.add(Ot),e.add(ht),{base:ht,end:Ot}},s=[[-.0375,.066,.046],[-.0125,.074,.05],[.0125,.068,.047],[.0375,.054,.038]].map(([H,rt,Et])=>i([H,0,-.1],.0125,rt,Et)),r=i([-.046,-.006,-.03],.0145,.045,.036),a=H=>{s.forEach(({base:rt,end:Et},q)=>{rt.rotation.set(-H[q],(1.5-q)*.05*(1-Math.min(1,H[q])),0),Et.rotation.x=-H[q]*1.05}),r.base.rotation.set(-H[4]*.9,.75-H[4]*.85,0,"YXZ"),r.end.rotation.set(-H[4]*.3,-H[4]*.7,0)},o=new Zt().box(n.paper,[.3,.42,.003],[0,0,0]).box(n.rust,[.13,.022,.002],[-.055,.165,.002]);for(let H=0;H<11;H++)o.box(H%4===0?n.rust:n.steel,[H%4===0?.08:.2+H*3%4*.015,.008,.002],[H%4===0?-.08:-.01,.125-H*.026,.002]);const c=o.build(!1),[u,l]=[me(-.9,0,-.44),me(.44,0,-.9)];c.quaternion.setFromRotationMatrix(new $t().makeBasis(l.clone().negate(),u,me(0,-1,0))),c.position.set(0,-.027,-.1).addScaledVector(u,.15).addScaledVector(l,.09),c.visible=!1,e.add(c);const h=new Zt().box(n.paper,[.036,.24,.036],[0,0,0]).cyl(n.paper,.036,.03,.045,[0,.105,-.026],18,[-Math.PI/2,0,0]).cyl(n.paper,.036,.03,.045,[0,-.105,-.026],18,[-Math.PI/2,0,0]).cyl(n.coal,.026,.026,.004,[0,.105,-.049],18,[Math.PI/2,0,0]).cyl(n.coal,.026,.026,.004,[0,-.105,-.049],18,[Math.PI/2,0,0]).build(!1),f=me(...t.cradle),p=me(...t.socket);h.position.copy(f);const g=new er(new In(.013,.0045,5,10),n.coal,56);g.frustumCulled=!1;const[_,d,m,v]=[new $t,new sn,me(1,1,1),me(0,0,1)],M=()=>{const H=me(0,-.125,0).applyQuaternion(h.quaternion).add(h.position),rt=Math.max(.05,.34-p.distanceTo(H)*.2),Et=q=>p.clone().lerp(H,q).add(me(0,-4*rt*q*(1-q),0));for(let q=0;q<g.count;q++){const mt=q/(g.count-1),ht=Et(mt);d.setFromUnitVectors(v,Et(mt+.01).sub(ht).normalize()),g.setMatrixAt(q,_.compose(ht,d,m))}g.instanceMatrix.needsUpdate=!0};M();const S={camera:null};let A="right",y=0;const x=H=>S.camera?S.camera.worldToLocal(H.clone()):H.clone(),E=H=>S.camera?Math.tan(_e.degToRad(S.camera.fov/2))*S.camera.aspect*Math.abs(H):1,L=H=>{var Et;const rt=(Et=S.camera)==null?void 0:Et.view;return rt?rt.offsetX/rt.fullWidth*2*E(H):0},b=(H,rt,Et=.62)=>Math.min(H,E(rt)*Et)*(A==="left"?-1:1),P=()=>me(A==="left"?-.3:.3,-.55,.12),I=(H,rt,Et,q)=>{const mt=x(H),ht=Us(mt.clone().sub(P()),Et);return{at:mt.sub(rt.clone().applyQuaternion(ht)),turn:ht,curl:q}},C={rest:()=>({at:me(b(.34,1),-.85,-.3),turn:Us(me(A==="left"?.15:-.15,.4,-.9),me(0,-1,0)),curl:F_}),stroke:()=>({at:me(.1,.06,-.98+Math.sin(y*11)*.08),turn:new sn().setFromEuler(new Qe(.42,.34,0)),curl:xo}),wave:H=>{const rt=H?0:Math.sin(y*10)*.3,Et=me(Math.sin(rt)-.08,Math.cos(rt),-.12);return{at:me(b(.36,.62,.86),-.45,-.62).addScaledVector(Et,.3),turn:Us(Et,me(0,-.1,-1)),curl:xo}},press:H=>I(H,O_,me(-.35,-1,0),U_),hook:H=>I(f,me(0,-.045,-.1),me(1,0,0),H?xo:qc),listen:()=>({at:me(b(.36,.55)+L(.55),-.2,-.5),turn:Us(me(.3,.55,-.6),me(1,0,.35)),curl:qc}),take:H=>I(H,me(0,-.01,-.17),me(0,-1,0),Yc),read:()=>({at:me(b(.3,.62),-.24,-.62),turn:Us(me(-.9,.44,0),me(0,0,1)),curl:Yc})};let N=[],F=0;const X=C.rest();let D={...C.rest(),lean:me(0,0,0)};const G=me(0,0,0);let W=0;const J=()=>{F=0,D={at:X.at.clone(),turn:X.turn.clone(),curl:[...X.curl],lean:G.clone()}};return{arm:e,receiver:h,cord:g,poses:C,lean:G,get busy(){return N.length>0},play(H,...rt){if(H!==A||N.length===0){A=H;const{at:Et,turn:q,curl:mt}=C.rest();X.at.copy(Et),X.turn.copy(q),X.curl=[...mt]}N=rt,J()},drop(){N=[],G.set(0,0,0),W=0,e.visible=!1,h.position.copy(f),h.quaternion.identity(),M()},update(H,rt,Et){var Mt,kt;S.camera=rt,y+=H;const q=N[0];if(e.visible=q!==void 0,q){F=Math.min(1,F+H/q.time);const dt=F*F*(3-2*F),nt=q.pose();X.at.lerpVectors(D.at,nt.at,dt),X.turn.slerpQuaternions(D.turn,nt.turn,dt),X.curl=nt.curl.map((at,B)=>D.curl[B]+(at-D.curl[B])*dt);const V=q.lean?me(q.lean.x-Et.x,0,q.lean.z-Et.z):me(0,0,0);V.setLength(_e.clamp(V.length()-.72,0,1.2)),G.lerpVectors(D.lean,V,dt),e.position.copy(X.at),e.quaternion.copy(X.turn),e.scale.x=A==="left"?-1:1,a(X.curl),c.visible=q.carry==="sheet",F===1&&(((Mt=q.until)==null?void 0:Mt.call(q))??!0)&&(J(),N.shift(),(kt=q.done)==null||kt.call(q))}else G.multiplyScalar(Math.exp(-H*10));const mt=(q==null?void 0:q.carry)==="receiver"?1:0;if(W===mt&&mt===0)return;W=_e.clamp(W+(mt?H:-H)/.22,0,1);const ht=rt.getWorldQuaternion(new sn).multiply(X.turn),Ot=me(0,-.045,-.1).applyQuaternion(X.turn).add(X.at).applyMatrix4(rt.matrixWorld);ht.multiply(new sn().setFromEuler(new Qe(0,0,-Math.PI/2))).multiply(new sn().setFromAxisAngle(me(0,1,0),-2.2*W)),h.position.lerpVectors(f,Ot,W),h.quaternion.identity().slerp(ht,W),M()}}}const z_={experience:[5.45,7],projects:[2,15.5],skills:[15.8,7],contact:[-18.4,6.5]},Zc=[27,11],Yr=[-24.5,12.5],ju=[{at:[19.7,14.9],via:{experience:Zc,skills:Zc,contact:Yr}},{at:[8.9,10.2],via:{projects:[-1,11.5],contact:[-1,9]}},{at:[-12.2,10.2],via:{projects:[-6,11.5]}},{at:[-22.3,16],via:{experience:Yr,contact:Yr,skills:Yr}},{at:[6.6,-7.4],via:{experience:[8,-3],projects:[26,-4],skills:[26,-6],contact:[-6,-10]}}],pa=["experience","projects","skills","contact"],Os=1.9,Bs=.4,Kc=.28,Jc=128;function G_(n){var r;const t=document.createElement("canvas");t.width=1024,t.height=Jc*pa.length;const e=t.getContext("2d"),i=()=>{e.fillStyle="#fbf5e2",e.fillRect(0,0,t.width,t.height),e.fillStyle="#10222b",e.textAlign="center",e.textBaseline="middle",e.font='800 66px Archivo, "Segoe UI", Arial, sans-serif',["en","cs"].forEach((a,o)=>pa.forEach((c,u)=>e.fillText(n[a][c],o*512+256,(u+.53)*Jc,370)))};i();const s=new _i(t);return s.colorSpace=He,s.anisotropy=8,(r=document.fonts)==null||r.load("800 66px Archivo","Žk").then(()=>{i(),s.needsUpdate=!0}).catch(()=>{}),s}function k_(n,t){const e=new Zt,i=G_(t),s=new yn({map:i}),[r,a]=[new Kt("#f4ecd8"),new Kt("#a89a7c")],o=[],c=[],u=[],l=[[0,-Bs/2],[Os-Kc,-Bs/2],[Os,0],[Os-Kc,Bs/2],[0,Bs/2]],h=new Zo(l.map(([g,_])=>new ft(g,_)));for(const{at:[g,_],via:d}of ju)e.place(g,0,_),e.cyl(n.concrete,.24,.3,.24,[0,.12,0],8),e.cyl(n.steelDark,.075,.09,3.4,[0,1.7,0],8),e.put(n.signalRed,new Ae(.13,8,6),[0,3.45,0]),pa.forEach((m,v)=>{const M=(d==null?void 0:d[m])??z_[m],S=Math.atan2(-(M[1]-_),M[0]-g),A=3.12-v*.45;e.place(g,A,_,S),e.put(n.steelDark,new Ma(h,{depth:.06,bevelEnabled:!1}),[0,0,-.03]);const y=new $t().makeRotationY(S).setPosition(g,A,_);for(const x of[1,-1]){const E=new O(0,0,x).transformDirection(y);for(let L=1;L<l.length-1;L++)for(const b of x>0?[0,L,L+1]:[0,L+1,L]){const[P,I]=l[b];o.push(...new O(P,I*.88,x*.034).applyMatrix4(y).toArray()),c.push(...E.toArray());const C=x>0?P/Os:1-P/Os;u.push(C/2,1-(v+.5-I/Bs*.96)/pa.length)}}});const f=e.build(),p=new Le;return p.setAttribute("position",new ce(o,3)),p.setAttribute("normal",new ce(c,3)),p.setAttribute("uv",new ce(u,2)),f.add(new Ee(p,s)),{group:f,setLanguage(g){i.offset.x=g==="cs"?.5:0},setNight(g){s.color.copy(r).lerp(a,g)}}}const H_=ju.map(({at:[n,t]})=>[n,t,.2]),kn=4,vo=n=>n===kn?.72:ee[n],vn=.36,Mo=1.78,$c={x:21.8,z:17.4},ma={x:19.4,z:16.4},as={x:5.3,z:2.6},Zr=[4.62,5.98,2.12,3.18],Qc=2.85,ri=[32.6,17.6],qe=[-18.4,5.5],gi=[2.9,5.25],Ci=[qe[0]-.12,1.5,qe[1]-.2],V_=[qe[0]+.12,1.2,qe[1]-.26],Kr=[ri[0]+.24,1.24,ri[1]+1.3],Ii=[[23.3,19.6,-.3],[-1.7,7.1,.6],[16.8,5.2,.2],[-25.6,5.6,.3]],jc=[Wn+Dn[Dn.length-1]-2.7,Wn+9.3],tu=Ce.front+Ce.tread*Ce.steps,So=[[.15,1.85,2.2,5.2],[-8.6,-6.1,3.3,5.1],[31.4,36.8,5,6.4],[-15.4,-12.7,.9,3.1],[7.6,24,-1.9,2.5],[-36.2,-29.8,-3.2,3.2],[-21.2,-18.8,-1.2,1.2],[-29.3,-27.4,-2.9,-2.1],[-29.3,-27.4,2.1,2.9],[20.1,36.9,-19,-10],[-36.9,-20.1,-19,-10],[-30.4,-26.7,6.3,8.1],[19.7,21.3,6.1,7.5],[27.1,29.3,-2.6,4.1],[-36.4,-34.4,5,7.1],[jc[0],jc[1],11.2,13.8],[ri[0]-1.6,ri[0]+1.6,ri[1]-1.3,ri[1]+1.1],[qe[0]-.6,qe[0]+.6,qe[1]-.6,qe[1]+.6],[Ce.right-.1,Ce.right,Ce.edge,tu],[Ce.left,Ce.left+.1,Ce.front,tu],[-9.1,-6.9,19.5,20.3],[4.9,7.1,19.5,20.3]],yo=[[0,0,3.55],[1,Lo,1.35],[-3.5,3.5,.25],[3.5,3.5,.25],[-3.5,-3.5,.25],[3.5,-3.5,.25],[-7.2,-6,2.1],[-9,.4,.25],[-9,2,.25],[15.8,-7,1.7],[-12.5,-14,5.7],[-22.3,2.3,.35],[-17.7,2.3,.35],[-22.3,-2.3,.35],[-17.7,-2.3,.35],[3,-16,1.6],[10,-16.5,1.6],[17.4,-16,1.6],[-4,-17,1.6],[.5,-10.4,2.6],[Nn+.9,3.1,.3],[24,Be+3.1,.15],[30,Be-3.1,.15],[ma.x,ma.z,.01],...Pi.x.map(n=>[n,Pi.z,.12]),...Ii.map(([n,t])=>[n,t,.32]),...H_,[-24.5,6,.32],[2.9,6.8,.32],[24.9,5,.32]],W_=[[-5.25,Ce.left,-5.25,5.25,.7],[Ce.left,5.25,-5.25,Ce.back,.7],[Ce.left,Ce.right,Ce.back,Ce.front,Ce.height],...Array.from({length:Ce.steps},(n,t)=>{const e=Ce.front+Ce.tread*t;return[Ce.left,Ce.right,e,e+Ce.tread,Ce.height*(1-(t+1)/(Ce.steps+1))]}),[7,24.6,-2.7,2.7,.6],[Nn-3.2,Nn+3.2,-3.2,3.2,.4],[24.5,29.5,10.2,14.8,.38],[Ue.left,Ue.right,10.4,14.6,.18]],ni=(n,t,[e,i,s,r],a=0)=>n>e-a&&n<i+a&&t>s-a&&t<r+a;function Jr(n,t,e){for(const[i,s,r,a]of t){if(!ni(n.x,n.z,[i,s,r,a],vn))continue;const o=[n.x-i+vn,s+vn-n.x,n.z-r+vn,a+vn-n.z],c=o.indexOf(Math.min(...o));c===0?n.x=i-vn:c===1?n.x=s+vn:c===2?n.z=r-vn:n.z=a+vn}for(const[i,s,r]of e){const a=n.x-i,o=n.z-s,c=Math.hypot(a,o);c>=r+vn||c===0||(n.x=i+a/c*(r+vn),n.z=s+o/c*(r+vn))}}function X_(n,t){const[e,i]=ri;t.place(e,0,i,-.25),t.box(n.brick,[3,2.6,2.2],[0,1.3,-.1]),t.box(n.steelDark,[1.9,1.05,.1],[0,1.65,1.02]),t.box(n.lamp,[1.7,.9,.06],[0,1.65,1.08]),t.box(n.wood,[2.3,.1,.5],[0,1.05,1.2]);for(let s=0;s<5;s++)t.box(n.paper,[.44,.02,.58],[.55,1.11+s*.024,1.2],[0,s*.09,0]);t.box(n.roof,[3.5,.22,2.9],[0,2.7,.05]),t.box(n.paper,[1.15,1.5,.12],[0,3.6,.2]),t.box(n.teal,[.36,.4,.03],[-.28,3.98,.28]);for(let s=0;s<6;s++)t.box(n.steelDark,[s<2?.42:.85,.055,.03],[s<2?.22:0,4.08-s*.15-(s>1?.08:0),.28]);t.place(qe[0],0,qe[1]),t.box(n.signalRed,[1.15,.24,1.15],[0,.12,0]),t.box(n.signalRed,[1.2,.34,1.2],[0,2.62,0]),t.box(n.signalRed,[.9,.16,.9],[0,2.86,0]);for(const s of[-.5,.5])for(const r of[-.5,.5])t.box(n.signalRed,[.12,2.4,.12],[s,1.3,r]);for(const[s,r,a,o]of[[.9,.04,0,-.5],[.04,.9,-.5,0],[.04,.9,.5,0]])t.box(n.lamp,[s,2,r],[a,1.4,o]);t.box(n.steelDark,[.4,.6,.2],[0,1.45,-.36]);for(const s of[1.42,1.58])t.box(n.coal,[.09,.03,.05],[-.12,s,-.24]);for(let s=0;s<12;s++)t.box(n.paper,[.035,.035,.012],[.03+s%3*.05,1.62-Math.floor(s/3)*.05,-.255]);t.place(gi[0],ee[2]+.13,gi[1]),t.cyl(n.teal,.3,.3,.8,[0,.4,0],14),t.cyl(n.steelDark,.32,.32,.05,[0,.55,0],14);for(const s of[-8,6]){t.place(s,0,19.9),t.box(n.wood,[2,.1,.55],[0,.55,0]),t.box(n.wood,[2,.45,.08],[0,.95,.3],[.15,0,0]);for(const r of[-.8,.8])t.box(n.steelDark,[.1,.55,.5],[r,.27,0])}t.place(0,0,0)}function q_(n,t){const e=new Ee(new Ye(.2,.34,4).rotateX(Math.PI),n.markerGlow);e.visible=!1;const i=B_(n,{cradle:Ci,socket:V_}),{poses:s}=i,r={x:$c.x,z:$c.z};let a="ground",o=.1,c=0,u=!1,l={x:0,z:0};const h={yaw:.95,pitch:0};let f=null,p=0,g=0,_=0,d={x:0,y:0,run:!1,turn:0},m=null,v=null,M=!1,S=!1,A=null,y=null,x=0,E=null,L=kn,b=null;const P=new Fe(vo(kn),.55);let I=0,C=0,N=null;const F={x:ma.x,y:.1,z:ma.z,turn:.2,pace:0,stride:0,reach:0,following:!1},X=V=>qu(.922*_e.smoothstep(V,0,1)),D=V=>L===V&&Math.abs(P.value-vo(V))<.06,G=(V,at)=>W_.reduce((B,et)=>ni(V,at,et)?Math.max(B,et[4]):B,.08),W={0:[[-1.9,3.2,.3]],1:[],2:[[-2.75,3.5,.3],[-1.85,3.7,.3],[gi[0],gi[1],.3]],3:[[-1.2,3.05,.3],[3.3,4.7,.3]]},J=(V,at)=>{N={t:0,from:[r.x,o,r.z],to:V,area:at},l={x:0,z:0}},H=(V,at,B,et=r,Q=o+Mo)=>{const[ot,st]=[V-et.x,B-et.z];f={yaw:Math.atan2(-ot,-st),pitch:Math.atan2(at-Q,Math.hypot(ot,st))}},rt=()=>{f={yaw:h.yaw,pitch:0}},Et=({section:V,index:at})=>{if(V==="experience")return{area:at,x:1.15,z:5.6,at:[.35,ee[at]+1.5,3.4]};const B=V==="projects"?Wn+Dn[at]:V==="skills"?Fi[at]:qe[0];return V==="projects"?{area:"ground",x:B,z:a!=="ground"||r.z>Be?17.6:at===1?10:7.4,at:[B,2.6,Be]}:V==="skills"?{area:"ground",x:B,z:8.5,at:[B,6.4,0]}:{area:"ground",x:B,z:qe[1]+1.6,at:[B,1.6,qe[1]]}},q=(V,at,B)=>{const et=V.x+(r.x<V.x?-1:1)*(at+.55),Q=r.z>V.z-.35?[]:[{x:et,z:V.z}];r.z<V.z-1.4&&Math.abs(r.x-V.x)<at+.4&&Q.unshift({x:et,z:r.z}),Q.push(V),m=Q.shift(),v={via:Q,left:3,then:B}},mt=new O(...Ci),ht=V=>{M=!0;let at=!1;i.play("left",{pose:()=>s.hook(!0),time:.4,lean:mt},{pose:()=>s.hook(!1),time:.12,lean:mt},{pose:s.listen,time:.42,carry:"receiver",done:V},{pose:s.listen,time:.01,carry:"receiver",until:()=>!M,done:()=>{at=Math.hypot(r.x-Ci[0],r.z-Ci[2])<2.4&&Math.hypot(d.x,d.y)===0}},{pose:()=>at?s.hook(!1):s.rest(),time:.42,get carry(){return at?"receiver":void 0},get lean(){return at?mt:void 0}},{pose:s.rest,time:.3})},Ot=()=>{v=null,M=!1,S=!1,A=null,y=null,i.drop()},Mt=()=>{a="lift",b={to:"buttons",left:.9}},kt=(V,at)=>{let B=0,et=0,Q=d.run?8.2:4.7;if(m){const St=m.x-r.x,Ft=m.z-r.z,Vt=Math.hypot(St,Ft);Vt>.15&&([B,et]=[St/Vt,Ft/Vt],Q=Math.min(5,Vt*5))}else{const St=Math.max(1,Math.hypot(d.x,d.y)),[Ft,Vt]=[d.x/St,d.y/St];B=Math.cos(at)*Ft-Math.sin(at)*Vt,et=-Math.sin(at)*Ft-Math.cos(at)*Vt}(typeof a=="number"||a==="lift")&&(Q=Math.min(Q,4));const ot=1-Math.exp(-V*13);l.x+=(B*Q-l.x)*ot,l.z+=(et*Q-l.z)*ot;const st={x:r.x+l.x*V,z:r.z+l.z*V};if(a==="ground"){st.x=_e.clamp(st.x,Ue.left+.8,Ue.right-.8),st.z=_e.clamp(st.z,Ue.back+.8,Ue.front-.8);const St=D(kn)?[]:[[4.6,6,2,3.2]];for(let Ft=0;Ft<2;Ft++)Jr(st,[...So,...St],yo);Object.assign(r,st),D(kn)&&ni(r.x,r.z,Zr)&&Mt()}else{const St=a==="lift"?L:a,Ft=D(St),Vt=(Jt,z)=>a==="lift"&&(!Ft||St===kn)?ni(Jt,z,Zr)||Ft&&Jt>4.4:ni(Jt,z,[-4.02,4.02,2.75,5.7])||St===0&&ni(Jt,z,[-4.02,-2.75,-.4,2.8])||Ft&&ni(Jt,z,[3,5.98,2.12,3.18]);a==="lift"&&st.z<Qc&&(st.z=Math.min(Qc,Math.max(st.z,r.z)+V*1.6)),St!==kn&&Jr(st,[[-1.05,.3,2.4,4.25],...y_[St]],[[Mn[0],Mn[1],.4],[3.5,3.5,.2],[-3.5,3.5,.2],...W[St]]),Vt(st.x,r.z)?r.x=st.x:l.x=0,Vt(r.x,st.z)?r.z=st.z:l.z=0,a==="lift"?Ft&&!ni(r.x,r.z,Zr)&&(a=St===kn?"ground":St):Ft&&ni(r.x,r.z,Zr)&&Mt()}const Gt=a==="ground"?G(r.x,r.z):a==="lift"?P.value+.1:ee[a]+.13;u?(c-=24*V,o+=c*V,o<=Gt&&c<0&&(o=Gt,u=!1)):o=a==="lift"?Gt:o+(Gt-o)*Math.min(1,V*16)},dt=V=>{if(N||a==="trolley")return null;const at=[],B=(et,Q,ot,st=0)=>{const[Gt,St]=[Q[0]-r.x,Q[2]-r.z],Ft=Math.hypot(Gt,St),Vt=Ft<.6?1:(-Math.sin(h.yaw)*Gt-Math.cos(h.yaw)*St)/Ft;Ft<ot&&Vt>.35&&at.push({act:et,at:Q,score:Ft+(1-Vt)*5+st})};if(i.busy)return null;if(a==="lift")return D(L)?{act:{kind:"lift",floor:L},at:[as.x,-9,as.z]}:null;if(B({kind:"egg",egg:"cat"},[F.x,F.y+1.75,F.z],2.6,F.following?1.5:-1),a==="ground"){if(Math.abs(r.z-Be)<5.6){const et=Be+Math.sign(r.z-Be)*1.3;Dn.forEach((Q,ot)=>B({kind:"stop",section:"projects",index:ot},[Wn+Q,4.9,et],4.2)),B({kind:"egg",egg:"whistle"},[Wn+5.6,4.7,et],4,.4)}Fi.forEach((et,Q)=>B({kind:"stop",section:"skills",index:Q},[et,3.9,2.4],6.6)),B({kind:"stop",section:"contact",index:0},[qe[0],3.4,qe[1]],3),B({kind:"egg",egg:"permon"},[Nn+.9,2.5,3.1],2.8),B({kind:"cv"},[ri[0],3.2,ri[1]+1.2],3.4),Ii.forEach(([et,Q],ot)=>B({kind:"talk",index:ot},[et,2.6,Q],2.8)),I===0&&B({kind:"trolley",up:!0},[-14.1,3.1,2],3.6)}else{const et=a;B({kind:"stop",section:"experience",index:et},[Mn[0],ee[et]+2.7,Mn[1]],3),et===2&&B({kind:"egg",egg:"duck"},[gi[0],ee[2]+1.9,gi[1]],2.2),et===0&&(I===1&&B({kind:"trolley",up:!1},[-4.6,ee[0]+2.2,.65],2.4),V&&at.push({act:{kind:"egg",egg:"ufo"},at:[24,32.5,-9],score:9}))}return at.sort((et,Q)=>et.score-Q.score)[0]??null},nt=V=>{if(F.pace=0,x>0){const gt=(1.3/(Math.hypot(F.x-r.x,F.z-r.z)||1)-1)*(1-Math.exp(-V*8));F.x+=(F.x-r.x)*gt,F.z+=(F.z-r.z)*gt;return}if(!F.following)return;const at=a==="lift"||a==="trolley"||N!==null,B=Math.hypot(l.x,l.z),et=B>.6,[Q,ot]=et?[l.x/B,l.z/B]:[-Math.sin(h.yaw),-Math.cos(h.yaw)],[st,Gt]=[F.x-r.x,F.z-r.z],St=Math.hypot(st,Gt),Ft={x:F.x,z:F.z};if(at)Object.assign(Ft,{x:r.x-Q*.35,z:r.z-ot*.35});else if(et){const se=st*-ot+Gt*Q<0?-1:1,[gt,oe]=st*Q+Gt*ot>-.4*St?[1.5,.8]:[.5,2];Object.assign(Ft,{x:r.x-ot*se*gt-Q*oe,z:r.z+Q*se*gt-ot*oe})}else St>2.6&&Object.assign(Ft,{x:r.x+st/St*1.9,z:r.z+Gt/St*1.9});a==="ground"?Jr(Ft,So,yo):typeof a=="number"&&Object.assign(Ft,{x:_e.clamp(Ft.x,-3.8,3.8),z:_e.clamp(Ft.z,4.5,5.6)});const[Vt,Jt]=[Ft.x-F.x,Ft.z-F.z],z=Math.hypot(Vt,Jt);if(at||z>9||Math.abs(o-F.y)>2.5){Object.assign(F,{...Ft,y:at?o:F.y}),Math.abs(o-F.y)>1&&(F.y=o);return}F.y+=((a==="ground"?G(F.x,F.z):ee[a]+.13)-F.y)*Math.min(1,V*14);const xe=(se,gt)=>{F.turn+=(_e.euclideanModulo(se-F.turn+Math.PI,Math.PI*2)-Math.PI)*(1-Math.exp(-V*gt))};if(z<.5)return xe(Math.atan2(r.x-F.x,r.z-F.z),3);const Dt=Math.min(z,Math.max(3,B*1.35,z*3.2)*V);F.x+=Vt/z*Dt,F.z+=Jt/z*Dt,a==="ground"&&Jr(F,So,yo),xe(Math.atan2(Vt,Jt),10),F.pace=Dt/V};return{marker:e,hands:i,look:h,at:r,cat:F,get y(){return o},get area(){return a},get action(){return(E==null?void 0:E.act)??null},get liftFloor(){return A??L},get lift(){return P.value},get trolley(){return X(I)},get x(){return r.x},get z(){return r.z},get talking(){return m&&typeof a=="number"?a:null},see(V){const at=t?0:1,B=Math.sin(p*5.2)*.012;V.position.set(r.x+i.lean.x,o+Mo+at*(Math.abs(Math.sin(g))*.075*_+B)-x*.25,r.z+i.lean.z),V.rotation.set(h.pitch+at*B*.5,h.yaw,at*Math.sin(g)*.007*_,"YXZ")},turn(V,at){f&&(x>0||y&&y.firm>0||Math.abs(V)+Math.abs(at)<.008)||(f=null,y=null,(b==null?void 0:b.to)==="buttons"&&(b=null),h.yaw+=V,h.pitch=_e.clamp(h.pitch+at,-1.2,1.25))},setInput(V,at,B,et=0){d={x:V,y:at,run:B,turn:et}},jump(){u||N||m||a==="trolley"||a==="lift"||(u=!0,c=7.6)},press(V,at,B,et){const Q=()=>a==="lift"&&D(L)&&V!==L;if(!Q()||i.busy)return;B&&(b={to:"buttons",left:.4}),A=V;const ot=()=>s.press(at());i.play("right",{pose:ot,time:.3,done:()=>{A=null,Q()&&(L=V,b={to:"exit",left:.55},et())}},{pose:ot,time:.14},{pose:s.rest,time:.32})},greet(V,at=!1){const B=()=>s.wave(t);if(i.play("right",{pose:B,time:.32},{pose:B,time:1.35},{pose:s.rest,time:.3}),at)y={on:V,left:3.1,firm:1.9};else{const{x:et,y:Q,z:ot}=V();H(et,Q,ot)}},call(V){const at={x:qe[0],z:qe[1]+1};M=!0,q(at,.6,()=>ht(V)),H(Ci[0]+.1,Ci[1],Ci[2],at)},takeCv(V){const at={x:Kr[0],z:Kr[2]+.62},B=new O(...Kr);q(at,1.6,()=>{S=!0,i.play("right",{pose:()=>s.take(B),time:.42},{pose:s.read,time:.5,carry:"sheet",done:()=>{f={yaw:0,pitch:0}}},{pose:s.read,time:.25,carry:"sheet",done:V},{pose:s.read,time:.01,carry:"sheet",until:()=>!S,done:()=>{m=null,rt()}},{pose:s.rest,time:.4,carry:"sheet"})}),H(...Kr,at)},putDown(){S=!1},settle:Ot,reach(V,at){i.update(V,at,r)},rideTrolley(V){const[at,B,et]=X(V?0:1);J([at,B+.35,et],"trolley"),C=V?1:-1,f={yaw:V?-Math.PI/2:Math.PI/2,pitch:V?.12:-.2}},pet(){x=1.3,F.following=!0;const V=Math.hypot(F.x-r.x,F.z-r.z)||1;H(r.x+(F.x-r.x)/V*1.3,F.y+1.25,r.z+(F.z-r.z)/V*1.3),F.turn=Math.atan2(r.x-F.x,r.z-F.z),i.play("right",{pose:s.stroke,time:.25},{pose:s.stroke,time:.8},{pose:s.rest,time:.25})},visit(V,at=!1){if(!V&&m&&rt(),m=null,v=null,(V==null?void 0:V.section)!=="contact"&&(V&&i.busy&&Ot(),M=!1),!V)return;const B=Et(V);if(V.section==="contact"&&!M)ht();else if(at&&a===B.area&&V.section!=="contact")return m={x:r.x,z:r.z},H(...B.at);N=null;const et=Math.hypot(B.x-r.x,B.z-r.z)>6||a==="ground"&&r.z>Be!=B.z>Be;(a!==B.area||et)&&(a=B.area,Object.assign(r,{x:B.x,z:B.z}),o=a==="ground"?G(r.x,r.z):ee[a]+.13,u=!1,C=0,I>0&&(I=a===0?1:0),typeof a=="number"&&(L=a,P.set(ee[a])),F.following&&Object.assign(F,a==="ground"?{x:r.x+.9,y:o,z:r.z+1.6}:{x:r.x+1.5,y:o,z:r.z})),m=B,H(...B.at,B,(typeof a=="number"?ee[a]+.13:G(B.x,B.z))+Mo)},update(V,at){if(p+=V,x>0&&x<=V&&rt(),x=Math.max(0,x-V),v&&m&&(v.left-=V,Math.hypot(m.x-r.x,m.z-r.z)<(v.via.length?.4:.2)||v.left<=0)){const Q=v.via.shift();if(Q)m=Q;else{const{then:ot}=v;v=null,ot()}}if(y){y.left-=V,y.firm-=V;const{x:Q,y:ot,z:st}=y.on();H(Q,ot,st),y.left<=0&&(y=null,rt())}if(P.to(vo(L),V),N){N.t=Math.min(1,N.t+V/.5);const[Q,ot,st]=[N.t,N.from,N.to];r.x=ot[0]+(st[0]-ot[0])*Q,r.z=ot[2]+(st[2]-ot[2])*Q,o=ot[1]+(st[1]-ot[1])*Q+Math.sin(Q*Math.PI)*1.1,Q===1&&(a=N.area,N=null)}else if(a==="trolley"){I=_e.clamp(I+C*V/6.5,0,1);const[Q,ot,st]=X(I);Object.assign(r,{x:Q,z:st}),o=ot+.35,C>0&&I===1?(J([-3.1,ee[0]+.13,.7],0),f={yaw:-2.5,pitch:-.05}):C<0&&I===0&&J([-14.1,.08,4.2],"ground")}else x===0||m?kt(V,h.yaw):l={x:0,z:0};const B=a==="ground"?kn:typeof a=="number"?a:null;if(B!==null&&Math.hypot(r.x-as.x,r.z-as.z)<5.5&&(L=B),a!=="trolley"&&!N&&I>0&&a!==0&&(I=Math.max(0,I-V/5)),b&&(b.left-=V,a!=="lift"?b=null:b.to==="buttons"?H(as.x,P.value+Do.height,as.z-Do.depth):b.left<=0&&(f={yaw:L===kn?Math.PI:Math.PI/2,pitch:-.05}),b&&b.left<=0&&(b=null)),d.turn&&this.turn(-d.turn*V*2.1,0),f){const Q=t?1:1-Math.exp(-V*5),ot=_e.euclideanModulo(f.yaw-h.yaw+Math.PI,Math.PI*2)-Math.PI;h.yaw+=ot*Q,h.pitch+=(f.pitch-h.pitch)*Q,!m&&x===0&&a!=="trolley"&&Math.abs(f.pitch-h.pitch)+Math.abs(ot)<.01&&(f=null)}const et=u||N||a==="trolley"?0:Math.hypot(l.x,l.z);g+=et*V*1.9,_+=(Math.min(1,et/4)-_)*Math.min(1,V*9),nt(V),F.reach+=(Math.min(1,F.pace/7)*.45+(F.pace>.3?.35:0)-F.reach)*Math.min(1,V*10),F.stride+=Math.min(26,F.pace*Math.PI/(.94*Math.sin(Math.max(.35,F.reach))))*V,E=m?null:dt(at),e.visible=E!==null,E&&(e.position.set(E.at[0],E.at[1]+Math.sin(p*4)*.06,E.at[2]),e.scale.setScalar(_e.clamp(Math.hypot(E.at[0]-r.x,E.at[2]-r.z)/5,.3,1.3))),e.rotation.y=p*1.8}}}const Y_=["cat","duck","permon","whistle","ufo"],$r=[5.3,2.75],ln=[-.35,3.45],$e=1.12,Mn=[ln[0]+Math.sin($e)*1.06,ln[1]+Math.cos($e)*1.06-.2],cs=[[37,19,-18.5,.05],[-17,27,-19,.2],[32,21,-18.5,.42],[24,29,-9,1]],Z_=[-8,38,-19,.03],Hs=.95,ga=.35,bo=(cs.length-1)*(Hs+ga)-ga,eu=1.4,os=1.9;function us(n,t,e,i){const s=new ke,r=new Zt().cyl(t,.25,.3,.72,[0,1.16,0],10).cyl(n.paper,.293,.298,.07,[0,1.02,0],10);r.put(n.skin,new Ae(.2,12,9),[0,1.7,0]).put(e,new Ae(.245,14,7,0,Math.PI*2,0,Math.PI/2),[0,1.74,-.01]).box(e,[.34,.04,.2],[0,1.76,.2]).box(n.steelDark,[.04,.05,.02],[-.07,1.7,.195]).box(n.steelDark,[.04,.05,.02],[.07,1.7,.195]),s.add(r.build());const a=i&&new Zt().box(i,[.38,.5,.2],[0,1.24,-.32]).box(n.yellow,[.24,.16,.06],[0,1.16,-.44]).build();if(a&&s.add(a),i){const l=new Zt().put(n.coal,new In(.272,.021,10,36,Math.PI),[0,1.72,-.03]);for(const h of[-1,1])l.cyl(n.coal,.088,.088,.06,[h*.25,1.69,-.03],24,[0,0,Math.PI/2]).cyl(n.steelDark,.076,.076,.05,[h*.212,1.69,-.03],24,[0,0,Math.PI/2]).cyl(n.concrete,.05,.05,.006,[h*.282,1.69,-.03],24,[0,0,Math.PI/2]);s.add(l.build())}const o=(l,h,f,p,g)=>{const _=new Zt().box(l,[f,p,f],[0,-p/2,0]).box(h,[f*1.1,.13,f*1.5],[0,-p,f*.2]).build();return _.position.set(...g),s.add(_),_},c=[-.13,.13].map(l=>{const h=new Zt().box(n.denim,[.19,.45,.19],[0,-.195,0]).build();h.position.set(l,.84,0);const f=new Zt().box(n.denim,[.185,.43,.185],[0,-.185,0]).box(n.steelDark,[.209,.13,.285],[0,-.39,.038]).build();return f.position.y=-.39,h.add(f),s.add(h),{thigh:h,shin:f}}),u=[-.34,.34].map(l=>o(t,n.skin,.14,.58,[l,1.46,0]));return{group:s,pose(l,h,f,p=0){const g=Math.sin(l*9)*.7*h;c.forEach(({thigh:v,shin:M},S)=>{v.rotation.x=(S?-g:g)-p*Math.PI/2,M.rotation.x=p*Math.PI/2}),a&&(a.visible=p<.5);const[_,d]=[1.25+p*.25,.1-p*.05],m=p*_e.smoothstep(Math.sin(l*.55),.35,.6);u[0].rotation.set(-g-f*(_+Math.sin(l*13)*d*(1-m)),f*p*(.28-m*(.4+Math.sin(l*2.6)*.035)),0,"YXZ"),u[1].rotation.set(g-f*(_+Math.cos(l*11)*d),f*p*-.28,0,"YXZ"),s.position.y+=Math.abs(Math.sin(l*9))*.05*h-p*.4},wave(l,h){u[0].rotation.x*=1-h,u[0].position.set(-.34+h*.14,1.46-h*.04,0),u[0].rotation.z=-h*(2.6+Math.sin(l*10)*.32)}}}function K_(n,t){const e=a=>{t.box(n.wood,[a,.08,.7],[0,.95,0]);for(const o of[-a/2+.08,a/2-.08])t.box(n.steelDark,[.07,.92,.6],[o,.46,0])},i=(a,o,c,u,l=0)=>{t.box(n.steelDark,[c+.08,u+.08,.06],[a,o,-.15],[0,l,0]),t.box(n.screen,[c,u,.02],[a+Math.sin(l)*.04,o,-.11],[0,l,0]),t.beam(n.steelDark,[a,.98,-.18],[a,o-u/2,-.18],.07)},s=(a,o,c,u)=>{for(let l=0;l<c;l++){const h=.16+(l*7+u*3)%5*.07;t.box([n.codeA,n.codeB,n.codeC][(l+u)%3],[h,.035,.02],[a-.27+h/2+l%3*.07,o-l*.085,-.095])}},r=(a,o,c,u,l,h=n.yellow)=>{const f=us(n,l,h);return f.group.position.set(a,ee[c]+.13,o),f.group.rotation.y=u,f};t.place(ln[0],ee[0]+.13,ln[1],$e),e(1.7),i(-.4,1.45,.68,.62),i(.42,1.45,.68,.62),s(-.4,1.68,6,1),s(.42,1.68,6,2),t.place(-1.9,ee[0]+.13,3.2,.5),t.box(n.teal,[.56,.56,.42],[0,.72,0]),t.box(n.paper,[.5,.38,.4],[0,1.26,0]),t.box(n.steelDark,[.4,.2,.03],[0,1.28,.2]);for(const a of[-.1,.1])t.box(n.signalGreen,[.08,.08,.02],[a,1.29,.22]);t.beam(n.steelDark,[0,1.45,0],[0,1.68,0],.04),t.box(n.signal,[.09,.09,.09],[0,1.7,0]);for(const a of[-.18,.18])t.cyl(n.steelDark,.2,.2,.12,[a,.2,0],12,[0,0,Math.PI/2]);t.box(n.steelDark,[.3,.3,.3],[0,.36,0]),t.place(ln[0],ee[1]+.13,ln[1],$e),e(1.6),i(.12,1.5,1.08,.62),t.box(n.steelDark,[.2,.58,.012],[-.3,1.5,-.1]);for(let a=0;a<6;a++)t.box(a===2?n.codeB:n.codeA,[.1+a*3%4*.015,.02,.012],[-.32+a%2*.02,1.73-a*.055,-.092]);s(.12,1.73,6,4);for(const a of[-1,1])t.beam(n.coal,[.12,1.008,-.2],[.12+a*.34,1.008,-.03],.034);t.cyl(n.rust,.07,.06,.15,[.68,1.07,-.22],10),t.cyl(n.brick,.13,.1,.24,[-.64,1.11,-.18],8);for(let a=0;a<5;a++)t.put(n.leaf,new Ye(.06,.45,4),[-.64+Math.cos(a*1.3)*.08,1.4,-.18+Math.sin(a*1.3)*.08],[Math.sin(a*1.3)*.45,0,-Math.cos(a*1.3)*.45]);t.beam(n.wood,[-.85,0,-.25],[-.85,2.75,-.25],.07);for(let a=0;a<8;a++){const o=a/8*Math.PI*2,c=new Ye(1.25,.5,3,1,!0,o,Math.PI/4);t.put(a%2?n.paper:n.rust,c,[-.85,2.75,-.25])}t.place(ln[0],ee[2]+.13,ln[1],$e),e(2),i(-.68,1.42,.6,.5,.25),i(0,1.5,.66,.62),i(.68,1.42,.6,.5,-.25);for(let a=0;a<5;a++){const o=.12+a*3%5*.075;t.box(a===3?n.codeB:n.codeA,[.08,o,.02],[-.22+a*.11,1.25+o/2,-.09])}t.place(ln[0],ee[3]+.13,ln[1],$e),e(1.6),t.box(n.paper,[.98,.7,.09],[0,1.5,-.15]),t.box(n.screen,[.88,.52,.02],[0,1.54,-.1]),t.box(n.blue,[.88,.06,.025],[0,1.77,-.098]),t.box(n.steelDark,[.1,.22,.05],[0,1.1,-.18]),t.box(n.steelDark,[.36,.03,.24],[0,1.005,-.15]),s(-.12,1.69,5,3),t.box(n.codeA,[.24,.3,.02],[.28,1.54,-.095]),t.box(n.paper,[.56,.03,.19],[0,1.005,.16]);for(let a=0;a<3;a++)t.box(n.concrete,[.5,.012,.035],[0,1.026,.11+a*.048]);return t.box(n.paper,[.22,.5,.48],[.58,.27,0]),t.box(n.blue,[.16,.03,.02],[.58,.44,.245]),t.cyl(n.blue,.06,.05,.13,[-.58,1.06,.1],14),t.place(0,0,0),[r(-2.75,3.5,2,1.4,n.teal),r(-1.85,3.7,2,2.6,n.hivis),r(-1.2,3.05,3,-1.1,n.hivis),r(3.3,4.7,3,-2.4,n.teal)]}const Eo=.35;function J_(n){const t=new ke,e=u=>{const l=u.build();return t.add(l),l},i=e(new Zt().add(n.fur,new Ae(.26,14,10),new $t().makeScale(.92,1.25,1.05)).put(n.fur,new Ae(.12,10,8),[0,.12,.21])),s=new Zt().put(n.fur,new Ae(.2,14,10)).put(n.fur,new Ye(.075,.16,4),[-.11,.2,-.02],[0,0,.18]).put(n.fur,new Ye(.075,.16,4),[.11,.2,-.02],[0,0,-.18]).box(n.blossom,[.04,.03,.02],[0,-.03,.195]);for(const u of[-.08,.08])s.put(n.signalGreen,new Ae(.038,8,6),[u,.03,.165]),s.box(n.steelDark,[.014,.05,.02],[u,.03,.2]);const r=e(s),a=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([u,l])=>({side:u,front:l>0,phase:u*l>0?0:Math.PI,leg:e(new Zt().cyl(n.fur,.065,.045,Eo,[0,-Eo/2,0],8).put(n.fur,new Ae(.066,8,6),[0,-Eo,.02]))})),o=e(new Zt().pipe(n.fur,[[0,0,0],[.22,.03,-.08],[.42,.16,-.06],[.46,.38,0]],.05,12,6).put(n.fur,new Ae(.05,8,6),[.46,.38,0]));t.scale.setScalar(1.35);const c=_e.lerp;return{group:t,pose(u,l,h,f){i.position.set(0,c(.3,.46,l)+Math.abs(Math.sin(h))*f*.04,c(-.05,-.03,l)),i.rotation.x=l*1.45,i.scale.set(c(1,.78,l),c(1,1.12,l),c(1,.74,l)),r.position.set(0,c(.72,.74,l)+Math.sin(h*2)*f*.02,c(.1,.4,l));for(const{leg:p,side:g,front:_,phase:d}of a){const m=h+d;_?p.position.set(g*c(.08,.11,l),.4,c(.18,.2,l)):p.position.set(g*c(.18,.11,l),c(.08,.4,l),c(-.22,-.27,l)),p.rotation.x=(_?0:c(-1.5,0,l))-Math.sin(m)*f,p.scale.y=1-Math.max(0,Math.cos(m))*Math.min(1,f*2)*.22}o.position.set(c(.1,0,l),c(.08,.5,l),c(-.22,-.34,l)),o.rotation.y=l*Math.PI/2+Math.sin(u*1.8)*c(.5,.25,l)}}}function $_(n,t){const e=new ke,i=new Zt,s=K_(n,i);X_(n,i),e.add(...s.map(dt=>dt.group));const r=us(n,n.jacket,n.paper,n.rust);r.group.scale.setScalar(1.12),e.add(r.group);const a=ee.map(dt=>{const nt=us(n,n.jacket,n.paper,n.rust);return nt.group.scale.setScalar(1.12),nt.group.rotation.y=$e-Math.PI,nt.group.position.set(Mn[0],dt+.13,Mn[1]),e.add(nt.group),nt}),o=ee.map(dt=>{const nt=E_(n);return nt.group.position.set(Mn[0],dt+.13,Mn[1]),e.add(nt.group),nt}),c=(dt,nt,V,at,B=0)=>{dt.position.set(ln[0]+V*Math.cos($e)+at*Math.sin($e),ee[nt]+.13+.99+B,ln[1]-V*Math.sin($e)+at*Math.cos($e)),dt.rotation.y=$e,e.add(dt)};c(A_(n),1,.13,.112);const u=I_(n);for(const dt of[1,0,2])c(dt===1?u:u.clone(),dt,.18,.17,dt===1?Zs:0);ee.forEach((dt,nt)=>c(N_(n,nt===3?n.paper:n.coal),nt,.635,.19,nt===1?Zs:0));const l=P_(n,ee.map(dt=>[ln[0],dt+.13,ln[1],$e]));e.add(l.group);const h=T_(n);e.add(h.group);const f=Ii.map(([dt,nt,V],at)=>{const B=us(n,at===3?n.teal:n.hivis,n.yellow);return B.group.position.set(dt,.1,nt),B.group.rotation.y=V,e.add(B.group),B}),p={index:-1,since:99},g=new Zt;Ii.forEach(([dt,nt,V],at)=>No(g,n,at===3?n.teal:n.hivis,[dt,.1,nt],V));const _=g.build();e.add(_);const d=us(n,n.hivis,n.yellow);e.add(d.group);const m=new Zt;m.box(n.hivis,[1.7,.75,1.1],[0,.75,0]),m.box(n.steelDark,[.5,.5,1],[-.75,1.3,0]);for(const dt of[-.45,.6])for(const nt of[-.48,.48])m.beam(n.steelDark,[dt,1,nt],[dt,2.5,nt],.08);m.box(n.steelDark,[1.3,.1,1.15],[.08,2.55,0]);for(const dt of[-.35,.35])m.beam(n.steelDark,[1,.25,dt],[1,2.7,dt],.12),m.box(n.steelDark,[1.1,.07,.16],[1.55,.6,dt]);m.box(n.wood,[.95,.75,1.1],[1.6,1.02,0]);for(const dt of[-.55,.6])for(const nt of[-.55,.55])m.cyl(n.asphalt,.32,.32,.22,[dt,.34,nt],12,[Math.PI/2,0,0]);const v=m.build(),M=us(n,n.teal,n.yellow);M.group.position.set(-.05,.55,0),M.group.rotation.y=Math.PI/2,M.pose(0,0,.8),v.add(M.group),e.add(v);const S=new Zt().add(n.gold,new Ae(.15,12,9),new $t().makeScale(1,.8,1.2).setPosition(0,.12,0)).put(n.gold,new Ae(.1,12,9),[0,.29,.09]).put(n.hivis,new Ye(.045,.1,6),[0,.28,.21],[Math.PI/2,0,0]).box(n.steelDark,[.025,.025,.02],[-.05,.32,.17]).box(n.steelDark,[.025,.025,.02],[.05,.32,.17]).build(),A=[gi[0],ee[2]+.93,gi[1]];S.scale.setScalar(1.5),S.position.set(...A),e.add(S);const y=new Zt().cyl(n.rustDark,.16,.3,.56,[0,.36,0],10).put(n.skin,new Ae(.17,12,9),[0,.76,.02]).put(n.paper,new Ye(.16,.42,8),[0,.56,.12],[Math.PI-.15,0,0]).put(n.rust,new Ye(.2,.46,10),[0,1.06,-.03],[-.18,0,0]).put(n.skin,new Ae(.045,8,6),[0,.75,.2]).beam(n.rustDark,[.18,.56,.02],[.42,.5,.16],.1).beam(n.steelDark,[.42,.52,.16],[.42,.42,.16],.03).box(n.molten,[.11,.15,.11],[.42,.34,.16]).box(n.steelDark,[.15,.04,.15],[.42,.43,.16]).build(),x=[Nn+.9,.4,2.9];y.scale.setScalar(1.25),y.position.set(...x),e.add(y);const E=J_(n),L=new Fe(0,.16);let b=9;e.add(E.group);const P=Array.from({length:5},(dt,nt)=>{const V=new Zt().put(n.heart,new Ae(.11,8,6),[-.075,.06,0]).put(n.heart,new Ae(.11,8,6),[.075,.06,0]).put(n.heart,new Ye(.165,.26,8),[0,-.09,0],[Math.PI,0,0]).build(!1);return V.visible=!1,V.userData.side=Math.sin(nt*2.4)*.6,e.add(V),V}),I=Array.from({length:7},()=>{const dt=new Ee(new Fn(.5,2),n.smoke);return dt.visible=!1,t.add(dt),dt}),C=new Zt().add(n.concrete,new Ae(2.6,24,12),new $t().makeScale(1,.24,1)).put(n.screen,new Ae(1.15,16,10,0,Math.PI*2,0,Math.PI/2),[0,.45,0]).build(!1),N=new Zt;for(let dt=0;dt<10;dt++)N.put(dt%2?n.signalGreen:n.signal,new Ae(.2,8,6),[Math.cos(dt/10*6.283)*2.3,-.16,Math.sin(dt/10*6.283)*2.3]);const F=N.build(!1);C.add(F);const X=document.createElement("canvas");X.width=X.height=64;const D=X.getContext("2d");if(D){const dt=D.createRadialGradient(32,32,0,32,32,32);dt.addColorStop(0,"rgba(255,255,255,1)"),dt.addColorStop(.16,"rgba(150,255,214,0.5)"),dt.addColorStop(.45,"rgba(110,255,200,0.12)"),dt.addColorStop(1,"rgba(90,255,190,0)"),D.fillStyle=dt,D.fillRect(0,0,64,64)}const G=new Nl(new To({map:new _i(X),blending:2,depthWrite:!1,transparent:!0}));C.add(G),e.add(C);const W=document.createElement("canvas");W.width=W.height=256;const J=W.getContext("2d");if(J){Object.assign(J,{strokeStyle:"#ffc21f",lineWidth:12,lineCap:"round",lineJoin:"round"});for(const[dt,nt]of[[1,1],[-1,1],[1,-1],[-1,-1]])J.setTransform(dt,0,0,nt,128,128),J.beginPath(),J.moveTo(-116,-62),J.lineTo(-116,-116),J.lineTo(-62,-116),J.stroke()}const H=new Nl(new To({map:new _i(W),depthTest:!1,depthWrite:!1,transparent:!0,fog:!1}));H.visible=!1,e.add(H),e.add(i.build());const rt=matchMedia("(prefers-reduced-motion: reduce)").matches?1e-4:1,Et=new Fe(0,.42*rt),q=new Fe(0,.16*rt),mt=new Fe(ee[3],.55*rt),ht={cat:99,duck:99,permon:99,whistle:99,ufo:99};let Ot=ee[3];const Mt={wait:1.5,flown:0,left:-1,here:!1},kt=(dt,nt,V)=>{const at=Mt;if(at.here?(at.flown+=rt<1?0:nt,at.left<0&&(!V||ht.ufo<9&&ht.ufo>os)&&(at.left=0),at.left>=0&&(at.left+=nt),at.left>(rt<1?0:eu)&&Object.assign(at,{wait:.6,here:!1})):(at.wait=V&&ht.ufo>9?at.wait-nt:Math.max(at.wait,.6),at.wait<=0&&Object.assign(at,{flown:rt<1?bo+9:0,left:-1,here:!0})),C.visible=at.here,!at.here)return;const B=Math.min(cs.length-2,Math.floor(at.flown/(Hs+ga))),et=Math.min(1,at.flown/Hs-B*(Hs+ga)/Hs),Q=et*et*et*(et*(et*6-15)+10),ot=Math.min(1,Math.max(0,at.left/eu)),st=ot**3,[Gt,St,Ft,Vt]=cs[B].map((Ct,R)=>{const T=Ct+(cs[B+1][R]-Ct)*Q;return T+(Z_[R]-T)*(R===3?ot**.8:st)}),Jt=-Math.sign(cs[B+1][0]-cs[B][0])*Math.sin(et*Math.PI*2)*.6+Math.min(1,st*8)*.45,z=Math.max(0,at.flown-bo),xe=Math.sin(z*6.5)*Math.exp(-z*2.2),Dt=Math.min(1,z/3),se=1-st;C.position.set(Gt+Math.sin(z*.21)*6*se,St+(Math.sin(z*.9)*.8*Dt-xe*1.1)*se,Ft),C.rotation.set(Math.sin(dt*.6)*.09,0,Jt+xe*.22+(.12+Math.sin(dt*.47)*.1)*Dt),rt===1&&ht.ufo<os&&(C.rotation.z+=Math.sin(ht.ufo*10)*.42*Math.sin(ht.ufo/os*Math.PI)),F.rotation.y=dt*1.4+at.flown*2;const gt=1-Vt,oe=Math.max(z>0?0:(et*(1-et)*4)**2,Math.min(1,st*4));C.scale.setScalar(Vt),G.material.opacity=Math.min(1,gt*1.3+oe*.4),G.visible=G.material.opacity>.01;const Yt=(1.6+Vt*7)/Vt;G.scale.set(Yt*(1+oe*1.8),Yt*(1-oe*.45),1)};return{group:e,eggs:[{egg:"cat",parent:E.group,size:[1,1.2,1],at:[0,.5,0]},{egg:"duck",parent:S,size:[.7,.7,.7],at:[0,.2,0]},{egg:"permon",parent:y,size:[1.1,1.5,.9],at:[.1,.7,0]},{egg:"whistle",parent:t,size:[5.4,3.6,2.6],at:[6.4,2.2,0]},{egg:"ufo",parent:C,size:[6,3,6],at:[0,.2,0]}],react(dt){ht[dt]=0},greet(dt){Object.assign(p,{index:dt,since:0})},update(dt,nt,V,at,B){for(const Ct of Y_)ht[Ct]+=nt;const et=(V==null?void 0:V.section)==="experience"?ee[V.index]:null;Et.value<.05&&(Ot=et??ee[3]+(ee[0]-ee[3])*(.5-.5*Math.cos(dt*.22)));const Q=mt.to(Ot,nt),ot=et!==null&&Math.abs(Q-et)<.1,st=Et.value,Gt=Et.to(ot?1:0,nt),St=nt>0?Math.min(1,Math.abs(Gt-st)/nt/.5):0,Ft=ot?Gt>.93?$e-Math.PI:-Math.PI/2-.2:Gt>.05?Math.PI/2:0;r.group.position.set($r[0]+(Mn[0]-$r[0])*Gt,Q+.13,$r[1]+(Mn[1]-$r[1])*Math.min(1,Gt*1.6)),r.group.rotation.y=q.to(Ft,nt);const Vt=_e.smoothstep(Gt,.93,1);r.pose(dt,St,ot&&Gt>.93?1:0,Vt),r.group.visible=!B,a.forEach((Ct,R)=>{Ct.group.visible=B!==null&&Math.abs(B.y-ee[R])<7;const T=(B==null?void 0:B.talking)===R,Z=T?Math.atan2(B.x-Mn[0],B.z-Mn[1]):$e-Math.PI,pt=_e.euclideanModulo(Z-Ct.group.rotation.y+Math.PI,Math.PI*2)-Math.PI;Ct.group.rotation.y+=pt*(1-Math.exp(-nt*6)),Ct.group.position.y=ee[R]+.13,Ct.pose(dt+R,0,T?.12:1,1),o[R].group.rotation.y=B?Ct.group.rotation.y:$e-Math.PI,o[R].pack.visible=B!==null||Vt>.5&&Math.abs(Q-ee[R])<.5}),h.update(dt,at),l.update(dt),s.forEach((Ct,R)=>{const T=ee[[2,2,3,3][R]]+.13;Ct.group.position.y=T,Ct.pose(dt*.6+R*1.7,0,.35+.35*Math.sin(dt*.7+R*2))}),p.since+=nt,_.visible=B===null,f.forEach((Ct,R)=>{if(Ct.group.visible=B!==null,!B)return;const[T,Z,pt]=Ii[R],ut=p.index===R&&p.since<5,Tt=ut?Math.atan2(B.x-T,B.z-Z):pt;Ct.group.rotation.y+=(_e.euclideanModulo(Tt-Ct.group.rotation.y+Math.PI,Math.PI*2)-Math.PI)*(1-Math.exp(-nt*7)),Ct.group.position.y=.1,Ct.pose(dt+R*2,0,.06+.04*Math.sin(dt*.8+R*2));const wt=p.since;Ct.wave(rt===1?wt:0,ut?_e.smoothstep(wt,.25,.6)*(1-_e.smoothstep(wt,2.1,2.5)):0)});const Jt=dt*.045%2,z=Jt<1;d.group.position.set(9+10*(z?Jt:2-Jt),.1,9.7),d.group.rotation.y=z?Math.PI/2:-Math.PI/2,d.pose(dt,nt>0?.75:0,0);const xe=Math.sin(dt*.28);v.position.set(-9+xe*3.6,.08,6.9),v.rotation.y=0;const Dt=(V==null?void 0:V.index)??0;B?E.group.position.set(B.cat.x,B.cat.y,B.cat.z):V?V.section==="experience"?E.group.position.set(-3.55,ee[Dt]+.13,3.75):V.section==="projects"?E.group.position.set(Wn+Dn[Dt]-3,1.15,Be+.35):V.section==="skills"?E.group.position.set(Fi[Dt]+(Dt===3?-1.9:1.9),11.48,2.2):E.group.position.set(Nn+2.4,.4,2.5):E.group.position.set(t.position.x+4.9,4.07,Be);const se=ht.cat<.7?Math.sin(ht.cat/.7*Math.PI):0;E.group.position.y+=se*(B?.12:.8),E.group.rotation.y=((B==null?void 0:B.cat.turn)??.2)+(ht.cat<.7&&!B?ht.cat*8.98:0),b=B&&B.cat.pace>.3?0:b+nt;const gt=L.to(B&&b<1.2&&ht.cat>1.3?1:0,nt);E.pose(dt,gt,(B==null?void 0:B.cat.stride)??0,((B==null?void 0:B.cat.reach)??0)*gt),P.forEach((Ct,R)=>{const T=ht.cat-R*.16;Ct.visible=T>0&&T<1.7;const Z=B?.32:1;Ct.position.copy(E.group.position).add(new O(Ct.userData.side*(.6+T)*(B?.7:1),1.3+T*(B?.45:1.1),B?0:.3)),Ct.scale.setScalar(Math.max(.01,1.5*Z*Math.min(1,T*5)*(1-T/1.7)))});const oe=Math.max(0,1-ht.duck);S.position.y=A[1]+Math.abs(Math.sin(ht.duck*12))*.25*oe,S.rotation.y=.75+Math.sin(ht.duck*20)*.5*oe;const Yt=Math.max(0,1-ht.permon/1.4);if(y.position.y=x[1]+Math.abs(Math.sin(ht.permon*9))*.45*Yt,y.rotation.y=.05-.4+Yt*ht.permon*9,I.forEach((Ct,R)=>{const T=ht.whistle-R*.09;Ct.visible=T>0&&T<1.5,Ct.position.set(8-T*1.6,3.7+T*3.2,Math.sin(R*2)*T*.5),Ct.scale.setScalar(Math.max(.01,(.4+T*1.5)*(1-(T/1.5)**3)))}),kt(dt,nt,at>.6),H.visible=C.visible&&B!==null&&ht.ufo<os+.7,H.visible){const Ct=rt===1?_e.smoothstep(ht.ufo,.1,.55):1;H.position.copy(C.position),H.scale.setScalar((20-11.5*Ct)*Math.max(.12,C.scale.x)),H.material.rotation=(1-Ct)*.9,H.material.opacity=Math.min(1,ht.ufo*5)*(1-_e.smoothstep(ht.ufo,os+.3,os+.7))}return Q},ufo:C,ufoHovers:()=>Mt.here&&Mt.left<0&&Mt.flown>bo&&ht.ufo>9}}const Q_="/assets/grass-DaHW9ndz.webp",nu="/assets/panorama-day-CP77g5_R.webp",iu="/assets/panorama-night-dovAZD1y.webp",j_="/assets/trees-CtC8oyIO.webp",tx="/assets/yard-CFTHLpgs.webp",Qr=30,ex=new ft(0,0),su=new Kt("#ff6a00"),nx=new Kt("#1c2a30"),ls={zenith:"#4c9fd3",sun:"#ffe9c4",sunPower:3.1,sky:"#cfe6f7",bounce:"#8f8a5c",ambient:1.5,lamp:0,furnace:45,focus:0},zs={zenith:"#050b1c",sun:"#9dbdf0",sunPower:1.7,sky:"#7ea3d6",bounce:"#38424f",ambient:1.5,lamp:1.2,furnace:150,focus:150},ru={experience:[0,34.2,0],skills:[18,15.6,0],contact:[Nn,18.6,0],projects:[-9,5.6,Be]};function au(n){if(!n)return{target:[0,15.4,0],azimuth:.06,elevation:.09,span:[66,42]};const t=n.index;switch(n.section){case"experience":return{target:[.3,ee[t]+1.4,1.5],azimuth:[.42,.12,-.16,.3][t],elevation:[.2,.13,.12,.16][t],span:[14.5,12.5]};case"projects":return{target:[Wn+Dn[t],2.8,Be],azimuth:[.3,-.26,.2,.3,-.24,-.38][t],elevation:[.12,.34,.2,.15,.24,.17][t],span:[8.4,6.2]};case"skills":return{target:[Fi[t],6.9,.5],azimuth:[-.3,-.12,.12,.3][t],elevation:.2,span:[12,16.5]};case"contact":return{target:[Nn-1,8.4,0],azimuth:-.3,elevation:.2,span:[19,20]}}}async function ou(n){const t=new Xf;t.setOptions({imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});const e=new Ze(await t.loadAsync(n));return e.flipY=!1,e.colorSpace=He,e.needsUpdate=!0,e}const ix=`#include <tonemapping_fragment>
#include <colorspace_fragment>`;function sx(n){const t={day:{value:n},night:{value:n},blend:{value:0},zenith:{value:new Kt}},e=new cn({uniforms:t,vertexShader:`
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
				${ix}
			}`}),{right:i,back:s,front:r,top:a,corner:o}=Di,c=[[0,r]];for(const[d,m,v]of[[-1,r,.5],[-1,s,1],[1,s,1.5],[1,r,2]]){const M=[d*(i-o),m-Math.sign(m)*o];for(let S=0;S<=12;S++){const A=(v+S/24)*Math.PI;c.push([M[0]+Math.cos(A)*o,M[1]+Math.sin(A)*o])}}c.push([0,r]);const u=[0];for(let d=1;d<c.length;d++)u.push(u[d-1]+Math.hypot(c[d][0]-c[d-1][0],c[d][1]-c[d-1][1]));const l=u[u.length-1],h=[],f=[],p=[];c.forEach(([d,m],v)=>{const M=.5+(u[v]/l-.5)*2;h.push(d,0,m,d,a,m),f.push(M,-.12,M,a/33-.12),v>0&&p.push(v*2-2,v*2,v*2-1,v*2,v*2+1,v*2-1)});const g=new Le;return g.setAttribute("position",new ce(h,3)),g.setAttribute("wall",new ce(f,2)),g.setIndex(p),{mesh:new Ee(g,e),uniforms:t}}function lu(n){return n.generateMipmaps=!1,n.minFilter=1006,n}const ei=()=>new Promise(n=>setTimeout(n));async function ax(n){const{canvas:t,reducedMotion:e}=n,i=window.matchMedia("(pointer: coarse)").matches||window.innerWidth<760,s=new Yg({canvas:t,antialias:i,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=1,s.toneMapping=7,s.debug.checkShaderErrors=!1;const r=new Cl,a=new Sn(Qr,1,1,1400),{onProgress:o}=n;o(.15);const c=Promise.all([n.night?iu:nu,j_,Q_,tx].map(ou)),u=ou(n.night?nu:iu).catch(()=>null),l=a_();await ei();const h=h_(l);await ei();const f=f_(l),p=d_(l);await ei();const g=v_(l,[h.group,f.group,p.group]);await ei();const _=$_(l,g.group);await ei();const d=q_(l,e),m=k_(l,n.names);m.setLanguage(n.language);const v=l_(l,n.floors);v.setLanguage(n.language),h.lift.add(v.group);let M=null;await ei(),o(.35);const[S,A,y,x]=await c;o(.45);const E=S_(l,{trees:A,grass:y,yard:x});r.add(h.group,f.group,p.group,g.group,E.group,M_(l),_.group,d.marker,m.group,d.hands.receiver,d.hands.cord,a),a.add(d.hands.arm),E.front.visible=!1,await ei();const L=sx(lu(S)),b=new Ee(new Ae(600,12,8),new yn({side:1,depthWrite:!1}));b.frustumCulled=!1,b.renderOrder=-1,r.add(L.mesh,b);const P=new kf,I=new Wf;I.position.set(-38,40,46),I.castShadow=!0,I.shadow.mapSize.setScalar(i?1024:2048),I.shadow.normalBias=.12,I.shadow.bias=-4e-4,Object.assign(I.shadow.camera,{left:-48,right:42,top:38,bottom:-34,near:1,far:150});const C=new lc("#ff7a2e",0,32,1.8);C.position.set(1,3.6,6.4);const N=new lc("#ffc98a",0,34,1.8);N.position.set(0,20,14),r.add(P,I,C,N);const F=[[15.8,25.4,-7],[3,27.4,-16],[10,31.4,-16.5],[17.4,26.4,-16],[-4,24.4,-17]],X=12,D=new er(new Fn(1,2),l.smoke,F.length*X);D.frustumCulled=!1,r.add(D);const G=i?90:190,W=new Float32Array(G*3).fill(-50),J=new Float32Array(G*3),H=new Float32Array(G),rt=new Le;rt.setAttribute("position",new un(W,3));const Et=new ql(rt,new gu({color:"#ffa030",size:.2,sizeAttenuation:!0}));Et.frustumCulled=!1,r.add(Et);const q=new Le;q.setAttribute("position",new ce([0,0,.35,0,0,-.35,1.3,.35,-.1,0,0,-.35,0,0,.35,-1.3,.35,-.1],3)),q.computeVertexNormals();const mt=new yn({color:"#24424c",side:2}),ht=Array.from({length:7},()=>{const Y=new Ee(q,mt);return r.add(Y),Y}),Ot=[],Mt=new yn({colorWrite:!1,depthWrite:!1}),kt=(Y,j,vt,Ht,Se)=>{const le=new Ee(new Ln(...vt),Mt);le.position.set(...Ht),le.userData={section:Y,index:j},le.layers.set(1),Se.add(le),Ot.push(le)};ee.forEach((Y,j)=>kt("experience",j,j===0?[9.6,16.5,9.6]:[9.6,4,9.6],[0,j===0?Y+7.8:Y+1.6,0],r)),Fi.forEach((Y,j)=>kt("skills",j,[4.1,14,5],[Y,7,.6],r)),Dn.forEach((Y,j)=>kt("projects",j,[5.8,4.6,3],[Y,2.6,0],g.group)),kt("contact",0,[8,18,8],[Nn-1,9,0],r),kt("contact",0,[8,6,8],[Nn-13,3,0],r);for(const{egg:Y,parent:j,size:vt,at:Ht}of _.eggs)kt("projects",0,vt,Ht,j),Ot[Ot.length-1].userData={egg:Y};const dt=new Kf;dt.layers.set(1);let nt=null,V=!1,at=1,B="null",et=n.night,Q={top:0,right:0,bottom:0,left:0},ot=1,st=1,Gt=0,St=0,Ft=!0,Vt=!1,Jt=0,z=null;const xe=new ft(0,0),Dt={active:!1,id:0,moved:0,x:0,y:0,azimuth:0,elevation:0},se=au(null),gt=e?1e-4:.62,oe={x:new Fe(se.target[0],gt),y:new Fe(se.target[1]+(e?0:8),gt),z:new Fe(se.target[2],gt),azimuth:new Fe(e?se.azimuth:-.5,gt*1.15),elevation:new Fe(e?se.elevation:.3,gt),distance:new Fe(e?90:34,gt*1.1),shiftX:new Fe(0,gt),shiftY:new Fe(0,gt)},Yt=new Fe(et?1:0,e?1e-4:.8),Ct=new Fe(Wn,e?1e-4:.6),R=new Fe(0,e?1e-4:.5),T={position:new O,direction:new O};let Z=0;const pt=ee.map(()=>new Fe(0,.35)),ut=Fi.map(()=>new Fe(.16,.55)),Tt=new Fe(0,.5),wt=new Fe(0,.5),lt=new Fe(0,.22),ct=new Fe(0,.22),At=new O(0,20,14);let bt=null,U=null;if(!i){const Y=new rn(1,1,{type:1016,samples:4});bt=new jg(s,Y),bt.addPass(new e_(r,a)),U=new gs(new ft(1,1),.5,.55,1),bt.addPass(U),bt.addPass(new t_)}let it=Math.min(window.devicePixelRatio,i?1.75:1.6);const _t=()=>{ot=t.clientWidth||1,st=t.clientHeight||1,s.setPixelRatio(it),s.setSize(ot,st,!1),bt==null||bt.setPixelRatio(it),bt==null||bt.setSize(ot,st),U==null||U.setSize(ot*it/2,st*it/2),a.aspect=ot/st},yt=new ResizeObserver(_t);yt.observe(t),_t();const It=(Y,j)=>{const vt=t.getBoundingClientRect(),Ht=new ft((Y-vt.left)/vt.width*2-1,1-(j-vt.top)/vt.height*2);dt.setFromCamera(Ht,a);const Se=dt.intersectObjects(Ot,!1).filter(ze=>ze.object.userData.egg!=="ufo"||_.ufo.visible),le=Se.find(ze=>ze.object.userData.egg)??Se[0];return le==null?void 0:le.object.userData},Nt=(Y,j=Y!==null)=>{t.style.cursor=j?"pointer":"grab",Y!==z&&(z=Y,n.onHover(Y))},Qt=Y=>{_.react(Y),Y==="whistle"&&(St=.6),n.onEgg(Y)},xt=Y=>{const j=V&&!nt?d.action:null;if(!(!j||Y!==void 0&&j.kind!=="lift"))switch(j.kind){case"lift":Y??(Y=M??void 0),Y!==void 0&&d.press(Y,()=>v.spot(Y),Y!==M,()=>v.press(Y));return;case"trolley":return d.rideTrolley(j.up);case"egg":return j.egg==="cat"&&d.pet(),j.egg==="ufo"&&d.greet(()=>_.ufo.position,!0),Qt(j.egg);case"stop":return j.section==="contact"?d.call(()=>{ne=!0,n.onPick("contact",0)}):(ne=!0,n.onPick(j.section,j.index));case"talk":return d.greet(()=>new O(Ii[j.index][0],1.8,Ii[j.index][1])),_.greet(j.index),n.onTalk(j.index);case"cv":return n.onTakeCv(),d.takeCv(n.onCv)}};let ne=!1;const qt=window.matchMedia("(pointer: fine)").matches,Lt=()=>document.pointerLockElement===t,re=()=>{var Y;!qt||Lt()||Promise.resolve((Y=t.requestPointerLock)==null?void 0:Y.call(t)).catch(()=>{})},Pe=()=>{Lt()&&document.exitPointerLock()};let je=!1,vi=-1/0;const li=Y=>{if(Y.key!=="Escape")return;const j=je&&Y.type==="keyup";je=Y.type==="keydown",j&&performance.now()-vi<5e3&&setTimeout(Bi,60)},Bi=()=>{Ft&&V&&!nt&&!Vt&&!je&&re()};window.addEventListener("keydown",li,!0),window.addEventListener("keyup",li,!0);const Ss=()=>{if(Object.assign(Dt,{active:!1}),Object.assign(Un,{yaw:0,pitch:0}),Lt()){(!V||nt||Vt)&&Pe();return}performance.now()-vi<700||setTimeout(()=>{Ft&&V&&!nt&&!Vt&&!Lt()&&document.hasFocus()&&n.onEscape()},80)};document.addEventListener("pointerlockchange",Ss);const Un={yaw:0,pitch:0},qn=Y=>{const j=e?1:1-Math.exp(-Y*30),[vt,Ht]=[Un.yaw*j,Un.pitch*j];Un.yaw-=vt,Un.pitch-=Ht,Math.abs(vt)+Math.abs(Ht)>1e-5&&d.turn(vt,Ht)},zi=Y=>{if(Y.button===0){if(Lt())return xt();Dt.active&&Y.pointerId!==Dt.id||(Object.assign(Dt,{active:!0,id:Y.pointerId,moved:0,x:Y.clientX,y:Y.clientY}),t.setPointerCapture(Y.pointerId))}},ys=Y=>{if(Lt()){const[j,vt]=[Y.movementX,Y.movementY];if(Math.abs(j)>400||Math.abs(vt)>400)return;Un.yaw-=j*.0023,Un.pitch-=vt*.0021;return}if(Dt.active&&Y.pointerId===Dt.id&&Y.buttons===0&&ci(),Y.pointerType==="mouse"&&xe.set(Y.clientX/ot*2-1,Y.clientY/st*2-1),!(Dt.active&&Y.pointerId!==Dt.id)){if(Dt.active){const j=Y.clientX-Dt.x,vt=Y.clientY-Dt.y;if(Dt.x=Y.clientX,Dt.y=Y.clientY,Dt.moved+=Math.abs(j)+Math.abs(vt),V)d.turn(j*.0042,vt*.0036);else{const Ht=nt?.9:.16;Dt.azimuth=_e.clamp(Dt.azimuth-j*.0045,-Ht,Ht),Dt.elevation=_e.clamp(Dt.elevation+vt*.003,-.12,nt?.75:.2)}Dt.moved>6&&(t.style.cursor="grabbing")}else if(Y.pointerType==="mouse"){const j=It(Y.clientX,Y.clientY);V?Nt(null):Nt((j==null?void 0:j.section)??null,j!==void 0)}}},Mi=Y=>{var j;if(!(!Dt.active||Y.pointerId!==Dt.id)&&(Dt.active=!1,t.style.cursor=z?"pointer":"grab",Y.type==="pointerup"&&Dt.moved<7)){const vt=It(Y.clientX,Y.clientY),Ht=V&&!nt&&((j=d.action)==null?void 0:j.kind)==="lift"?v.find(dt):null;Ht!==null?xt(Ht):vt!=null&&vt.egg?Qt(vt.egg):V&&!nt?re():vt!=null&&vt.section&&!V&&n.onPick(vt.section,vt.index)}},ci=()=>{Dt.active=!1,t.style.cursor=z?"pointer":"grab"},bs=()=>Nt(null);t.addEventListener("pointerdown",zi),t.addEventListener("pointermove",ys),t.addEventListener("pointerup",Mi),t.addEventListener("pointercancel",Mi),t.addEventListener("lostpointercapture",ci),t.addEventListener("pointerleave",bs),t.style.cursor="grab";const nr=new Kt,Si=new Kt,Gi=(Y,j,vt,Ht)=>Y.copy(nr.set(j).lerp(Si.set(vt),Ht)),Es=Y=>{const j=vt=>ls[vt]+(zs[vt]-ls[vt])*Y;return Gi(b.material.color,ls.zenith,zs.zenith,Y),L.uniforms.zenith.value.copy(b.material.color),Gi(I.color,ls.sun,zs.sun,Y),Gi(P.color,ls.sky,zs.sky,Y),Gi(P.groundColor,ls.bounce,zs.bounce,Y),I.intensity=j("sunPower"),P.intensity=j("ambient"),L.uniforms.blend.value=Y,l.lamp.emissiveIntensity=j("lamp"),m.setNight(Y),U&&(U.strength=.2+.16*Y),{furnace:j("furnace"),focus:j("focus")}},ir=new $t,sr=new sn,rr=new O,Ea=new O,ar=Y=>{F.forEach(([j,vt,Ht],Se)=>{for(let le=0;le<X;le++){const ze=(Y*.052+le/X+Se*.137)%1,En=(.55+Math.sin(Math.min(ze*1.25,1)*Math.PI*.5)*(1-ze**4)*2.5)*(1-ze**3);rr.set(j+ze*ze*17+Math.sin(le*2.4+Y*.3)*ze,vt+ze*11,Ht+Math.sin(le*1.7)*ze*2),sr.setFromEuler(new Qe(le,Y*.15+le,0)),D.setMatrixAt(Se*X+le,ir.compose(rr,sr,Ea.setScalar(En)))}}),D.instanceMatrix.needsUpdate=!0},w=Y=>{let j=St>0?9:Math.random()<Y*32?1:0;St>0&&(St-=Y);for(let vt=0;vt<G;vt++){const Ht=vt*3;if(H[vt]<=0){if(j--<=0){W[Ht+1]=-50;continue}const Se=St>0?1.7:1;H[vt]=.7+Math.random()*1.1,W.set([1+(Math.random()-.5)*.7,1.7,2.8+Math.random()*.5],Ht),J.set([(Math.random()-.5)*6.5*Se,(3+Math.random()*6.5)*Se,(1.5+Math.random()*5)*Se],Ht)}H[vt]-=Y,J[Ht+1]-=11*Y;for(let Se=0;Se<3;Se++)W[Ht+Se]+=J[Ht+Se]*Y;W[Ht+1]<.2&&(H[vt]=0)}rt.attributes.position.needsUpdate=!0},k=new Map,tt=new ResizeObserver(Y=>{for(const j of Y)k.set(j.target,j.borderBoxSize[0].inlineSize)}),K=new O,$=()=>{if(nt||V)return;const Y=n.labels();for(const j of Object.keys(ru)){const vt=Y[j];if(!vt)continue;vt.style.visibility=R.value>.25?"hidden":"",K.set(...ru[j]),K.project(a),K.z>1&&K.multiplyScalar(-1),k.has(vt)||(k.set(vt,vt.offsetWidth),tt.observe(vt));const Ht=k.get(vt)/2+10,Se=_e.clamp((K.x*.5+.5)*ot,Ht,ot-Ht),le=(.5-K.y*.5)*st;vt.style.transform=`translate(${Se.toFixed(1)}px, ${le.toFixed(1)}px) translate(-50%, -100%)`}};let Pt=performance.now(),Bt=0,Rt=0,Ut=!1,Wt=null;const jt=Y=>{var ul,hl;if(!Ft)return;Jt=requestAnimationFrame(jt);const j=(Y-Pt)/1e3;Pt=Y;const vt=Wt?0:Math.min(j,.05);e||(Bt+=vt),Rt=j>.03&&j<.25?Rt+1:Math.max(0,Rt-.5),Rt>45&&it>.8&&(it=Math.max(.75,it*.78),Rt=0,_t());const Ht=Yt.to(et?1:0,vt),Se=Es(Ht),le=nt==null?void 0:nt.section,ze=(nt==null?void 0:nt.index)??0;pt.forEach((Xe,tn)=>{const fn=le==="experience"?ze===tn?1:0:z==="experience"&&!nt?.7:.05+Ht*.12,yi=Xe.to(fn,vt);h.rings[tn].material.color.copy(nx).lerp(su,yi).multiplyScalar(.8+yi*.2)}),ut.forEach((Xe,tn)=>{const fn=le==="skills"?ze===tn?1:.1:z==="skills"&&!nt?.8:.26+.12*Math.sin(Bt*.8+tn*1.9),yi=Math.max(.02,Xe.to(fn,vt));f.gauges[tn].scale.y=yi,f.gauges[tn].material.color.copy(su).multiplyScalar(.8+yi*.2)});const hn=V&&!nt;hn&&qn(vt),V&&d.update(vt,_.ufoHovers());const En=_.update(Bt,e?.05:vt,nt,Ht,V?d:null);h.setLift(V?d.lift:En),h.liftMat.color.set("#ffd58a").multiplyScalar(.9+Ht*.5);const pe=.5-.5*Math.cos(Bt*.34);V?h.skip.position.set(...d.trolley):h.skip.position.set(...qu(pe));const Re=hn&&((ul=d.action)==null?void 0:ul.kind)==="lift"?d.action:null;if(M=null,Re&&qt){dt.setFromCamera(ex,a);const Xe=v.find(dt);Xe!==Re.floor&&(M=Xe)}v.update(vt,Re?M:V&&d.area==="lift"?d.liftFloor:null,(Re==null?void 0:Re.floor)??null,Ht);const on=Re?{...Re,aimed:M}:hn?d.action:null,we=JSON.stringify(on);we!==B&&(B=we,n.onAction(on)),Gt=Math.max(0,Gt-vt*.45),p.wheels.rotation.z-=e?0:vt*((le==="contact"||z==="contact"?1.7:.55)+Gt*9);const Oe=z==="projects"&&!nt&&!V?Wn+1.2:Wn,gn=Ct.value;g.group.position.x=Ct.to(Oe,vt),g.animate(Bt),g.group.position.y=Math.min(Math.abs(Ct.value-gn)*.06,.03)*Math.sin(Bt*40),ar(Bt+40),e||w(vt),ht.forEach((Xe,tn)=>{const fn=Bt*.09+tn*.13+tn%2*.05;Xe.position.set(Math.cos(fn)*(20+tn*1.6)-2,26+tn*1.1+Math.sin(fn*3)*1.5,Math.sin(fn)*9-8),Xe.rotation.set(0,-fn+Math.PI,0),Xe.scale.set(.62,.62*(.4+Math.sin(Bt*7+tn*2)),.62),Xe.visible=Ht<.6});const On=au(V?null:nt),th=Math.max(ot-Q.left-Q.right,120),eh=Math.max(st-Q.top-Q.bottom,120),ll=2*Math.tan(_e.degToRad(Qr/2)),cl=Math.max(On.span[1]*st/eh,On.span[0]*st/th)/ll,nh=Di.front-22+(Di.right-7)*st/(ll*(.5+Math.abs(Q.right-Q.left)/2/ot)*ot),ih=nt&&!V?cl:Math.min(cl*(ot<st?.78:1),nh);if(!Dt.active){const Xe=Math.exp(-vt*(nt?.9:.25));Dt.azimuth*=Xe,Dt.elevation*=Xe}const Ta=e?0:1,sh=Ta*.03*Math.sin(Bt*.17),rh=Tt.to(Ta*xe.x*.05,vt),ah=wt.to(Ta*xe.y*.035,vt),or=oe.azimuth.to(On.azimuth,vt)+lt.to(Dt.azimuth,vt)+sh+rh,wa=Math.max(.015,oe.elevation.to(On.elevation,vt)+ct.to(Dt.elevation,vt)+ah),Aa=oe.distance.to(ih,vt),Ra=oe.x.to(On.target[0],vt),Ca=oe.y.to(On.target[1],vt),Pa=oe.z.to(On.target[2],vt);a.position.set(Ra+Aa*Math.sin(or)*Math.cos(wa),Math.max(1.2,Ca+Aa*Math.sin(wa)),Pa+Aa*Math.cos(or)*Math.cos(wa)),a.lookAt(Ra,Ca,Pa);const Tn=R.to(V?1:0,vt);if(Tn>5e-4){T.position.copy(a.position),a.getWorldDirection(T.direction);const Xe=Math.atan2(-T.direction.x,-T.direction.z),tn=Math.asin(T.direction.y);d.see(a);const fn=a.rotation,yi=fn.y-Xe-(Tn>.97?0:Z);Z=fn.y-Xe-Math.round(yi/(Math.PI*2))*Math.PI*2;const lr=1-Tn,fl=Math.min(1,Math.abs(Z)/(Math.PI/2)),Da=_e.lerp(lr,_e.smoothstep(lr,0,.55),fl),cr=_e.lerp(lr,Math.max(0,(lr-.15)/.85)**1.6,fl),dl=d.area==="ground"?{up:12,front:2}:{up:0,front:10},[La,Ia,Na]=[(1-cr)**2,2*cr*(1-cr),cr**2],{x:uh,y:pl,z:ml}=a.position;a.position.set(uh*(La+Ia)+T.position.x*Na,pl*La+(pl+dl.up)*Ia+T.position.y*Na,ml*La+(ml+dl.front)*Ia+T.position.z*Na),a.rotation.set(_e.lerp(fn.x,tn,Da),Xe+Z*(1-Da),fn.z*Tn,"YXZ"),E.front.visible=Tn>.9||Math.abs(Z*(1-Da))>.6}else Z=0,E.front.visible=!1;a.fov=Qr+((ot<st?82:64)*at-Qr)*Tn,a.near=Tn>.5?.12:1;const oh=oe.shiftX.to((Q.right-Q.left)/2/ot,vt),lh=oe.shiftY.to((Q.bottom-Q.top)/2/st,vt);a.setViewOffset(ot,st,oh*ot,lh*st,ot,st),a.updateMatrixWorld(),d.hands.cord.visible=V,V&&d.reach(vt,a),(hl=d.hands.arm).visible&&(hl.visible=Tn>.9),b.position.copy(a.position),E.faceCamera(Tn>5e-4?a.rotation.y:or);const ch=e?1:.86+.14*Math.sin(Bt*9)*Math.sin(Bt*5.3);C.intensity=Se.furnace*ch*(1-.72*Tn),U&&(U.strength*=1-.55*Tn),V?At.set(d.x,d.y+4,d.z):At.set(Ra+Math.sin(or)*9+3,Ca+4,Pa+9),N.position.lerp(At,1-Math.exp(-vt*4)),N.intensity=V?Se.focus*.05:nt?Se.focus:0,$(),Ut=!Ut,s.shadowMap.needsUpdate=Ut,bt?bt.render(vt):s.render(r,a),Wt&&(Wt.steady=j<.025?Wt.steady+1:0,(Wt.steady>=10||Y-Wt.since>1200)&&(Wt.done(),Wt=null))},fe=()=>{Pt=performance.now(),Jt=requestAnimationFrame(jt)},Xt=()=>{cancelAnimationFrame(Jt),!document.hidden&&Ft&&!Vt&&fe()};if(Es(Yt.value),a.position.set(0,40,200),a.lookAt(0,10,0),a.updateProjectionMatrix(),s.setRenderTarget((bt==null?void 0:bt.readBuffer)??null),o(.5),await s.compileAsync(r,a),o(.7),U){const Y=new Cl,j=new bn(2,2);for(const vt of[U.materialHighPassFilter,...U.separableBlurMaterials,U.compositeMaterial])Y.add(new Ee(j,vt));await s.compileAsync(Y,a),j.dispose()}s.setRenderTarget(null);const ae=[];r.traverse(Y=>{Y.visible||ae.push(Y)});for(const Y of ae)Y.visible=!0;const Te=[];r.traverse(Y=>{Y instanceof Ee&&Y.layers.test(a.layers)&&Te.push(Y)});for(const Y of Te)Y.visible=!1;let be=performance.now();for(const[Y,j]of Te.entries()){j.visible=!0;const vt=j.frustumCulled;j.frustumCulled=!1,s.setRenderTarget((bt==null?void 0:bt.readBuffer)??null),s.render(r,a),j.frustumCulled=vt,j.visible=!1,performance.now()-be>8&&(o(.7+.22*Y/Te.length),await ei(),be=performance.now())}for(const Y of Te)Y.visible=!0;for(const Y of ae)Y.visible=!1;const ve=await u;if(ve&&(s.initTexture(lu(ve)),L.uniforms[n.night?"day":"night"].value=ve),o(.95),s.setRenderTarget(null),bt==null||bt.render(0),await ei(),s.shadowMap.autoUpdate=!1,document.addEventListener("visibilitychange",Xt),!document.hidden){const Y=new Promise(j=>{Wt={since:performance.now(),steady:0,done:j}});fe(),await Y}return o(1),{setStop(Y){((Y==null?void 0:Y.section)!==(nt==null?void 0:nt.section)||(Y==null?void 0:Y.index)!==(nt==null?void 0:nt.index))&&(Dt.azimuth=0,Dt.elevation=0,(Y==null?void 0:Y.section)==="experience"&&(St=.35),V&&d.visit(Y,ne),ne=!1),nt&&!Y&&(vi=performance.now()),nt=Y,nt||!V?Pe():Bi()},setPlaying(Y){Y!==V&&(V=Y,e||(R.time=.5+.3*Math.min(1,Math.abs(Math.sin(d.look.yaw/2)))),d.marker.visible=!1,d.settle(),d.setInput(0,0,!1),Y&&d.visit(nt),Y&&!nt?re():Pe(),Dt.azimuth=0,Dt.elevation=0,Nt(null))},setInput(Y,j,vt,Ht=0){d.setInput(Y,j,vt,Ht),(Y||j)&&Bi()},jump:d.jump,zoom(Y){at=_e.clamp(at*(1+Y),.55,1.12)},act:xt,setNight(Y){et=Y},setLanguage(Y){m.setLanguage(Y),v.setLanguage(Y)},setResting(Y){Y!==Vt&&(Vt=Y,Y?Pe():(vi=performance.now(),d.putDown(),Bi()),Xt())},setInsets(Y){Q=Y},celebrate(){Gt=1.6,St=1.6},stats:()=>({x:d.at.x,y:d.y,z:d.at.z,area:d.area,azimuth:d.look.yaw,calls:s.info.render.calls,triangles:s.info.render.triangles,pixelRatio:it}),dispose(){Ft=!1,cancelAnimationFrame(Jt),yt.disconnect(),tt.disconnect(),document.removeEventListener("visibilitychange",Xt),document.removeEventListener("pointerlockchange",Ss),window.removeEventListener("keydown",li,!0),window.removeEventListener("keyup",li,!0),Pe(),t.removeEventListener("pointerdown",zi),t.removeEventListener("pointermove",ys),t.removeEventListener("pointerup",Mi),t.removeEventListener("pointercancel",Mi),t.removeEventListener("lostpointercapture",ci),t.removeEventListener("pointerleave",bs),r.traverse(Y=>{(Y instanceof Ee||Y instanceof ql)&&(Y.geometry.dispose(),(Array.isArray(Y.material)?Y.material:[Y.material]).forEach(j=>j.dispose()))}),bt==null||bt.dispose(),s.dispose()}}}export{ax as createWorld};
