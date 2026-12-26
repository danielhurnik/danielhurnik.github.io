var ju=Object.defineProperty;var th=(n,t,e)=>t in n?ju(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Oi=(n,t,e)=>th(n,typeof t!="symbol"?t+"":t,e);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wo="188";const fi="",ke="srgb",Zr="srgb-linear",Kr="linear",ve="srgb";const rl="300 es";function eh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nh(){const n=Jr("canvas");return n.style.display="block",n}const al={};function $r(...n){const t="THREE."+n.shift();console.log(t,...n)}function Jc(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function jt(...n){n=Jc(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function me(...n){n=Jc(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ii(...n){const t=n.join(" ");t in al||(al[t]=!0,jt(...n))}function ih(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const sh={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};class Li{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ol=1234567;const Ns=Math.PI/180,zs=180/Math.PI;function ai(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function Ao(n,t){return(n%t+t)%t}function rh(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function ah(n,t,e){return n!==t?(e-n)/(t-n):0}function Fs(n,t,e){return(1-e)*n+e*t}function oh(n,t,e,i){return Fs(n,t,1-Math.exp(-e*i))}function lh(n,t=1){return t-Math.abs(Ao(n,t*2)-t)}function ch(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function uh(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function hh(n,t){return n+Math.floor(Math.random()*(t-n+1))}function fh(n,t){return n+Math.random()*(t-n)}function dh(n){return n*(.5-Math.random())}function ph(n){n!==void 0&&(ol=n);let t=ol+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mh(n){return n*Ns}function gh(n){return n*zs}function _h(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function xh(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Qr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function vh(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),u=r((t+i)/2),l=a((t+i)/2),h=r((t-i)/2),f=a((t-i)/2),p=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*l,c*h,c*f,o*u);break;case"YZY":n.set(c*f,o*l,c*h,o*u);break;case"ZXZ":n.set(c*h,c*f,o*l,o*u);break;case"XZX":n.set(o*l,c*g,c*p,o*u);break;case"YXY":n.set(c*p,o*l,c*g,o*u);break;case"ZYZ":n.set(c*g,c*p,o*l,o*u);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function la(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ro(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;const e=la(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Co(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;const e=la(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}const Ae={DEG2RAD:Ns,RAD2DEG:zs,generateUUID:ai,clamp:he,euclideanModulo:Ao,mapLinear:rh,inverseLerp:ah,lerp:Fs,damp:oh,pingpong:lh,smoothstep:ch,smootherstep:uh,randInt:hh,randFloat:fh,randFloatSpread:dh,seededRandom:ph,degToRad:mh,radToDeg:gh,isPowerOfTwo:_h,ceilPowerOfTwo:xh,floorPowerOfTwo:Qr,setQuaternionFromProperEuler:vh,normalize:Co,denormalize:Ro},qo=class qo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qo.prototype.isVector2=!0;let ut=qo;class ri{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],u=i[s+1],l=i[s+2],h=i[s+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(h!==x||c!==f||u!==p||l!==g){let d=c*f+u*p+l*g+h*x;d<0&&(f=-f,p=-p,g=-g,x=-x,d=-d);let m=1-o;if(d<.9995){const v=Math.acos(d),S=Math.sin(v);m=Math.sin(m*v)/S,o=Math.sin(o*v)/S,c=c*m+f*o,u=u*m+p*o,l=l*m+g*o,h=h*m+x*o}else{c=c*m+f*o,u=u*m+p*o,l=l*m+g*o,h=h*m+x*o;const v=1/Math.sqrt(c*c+u*u+l*l+h*h);c*=v,u*=v,l*=v,h*=v}}t[e]=c,t[e+1]=u,t[e+2]=l,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],c=i[s+1],u=i[s+2],l=i[s+3],h=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+l*h+c*p-u*f,t[e+1]=c*g+l*f+u*h-o*p,t[e+2]=u*g+l*p+o*f-c*h,t[e+3]=l*g-o*h-c*f-u*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,u=o(i/2),l=o(s/2),h=o(r/2),f=c(i/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*l*h+u*p*g,this._y=u*p*h-f*l*g,this._z=u*l*g+f*p*h,this._w=u*l*h-f*p*g;break;case"YXZ":this._x=f*l*h+u*p*g,this._y=u*p*h-f*l*g,this._z=u*l*g-f*p*h,this._w=u*l*h+f*p*g;break;case"ZXY":this._x=f*l*h-u*p*g,this._y=u*p*h+f*l*g,this._z=u*l*g+f*p*h,this._w=u*l*h-f*p*g;break;case"ZYX":this._x=f*l*h-u*p*g,this._y=u*p*h+f*l*g,this._z=u*l*g-f*p*h,this._w=u*l*h+f*p*g;break;case"YZX":this._x=f*l*h+u*p*g,this._y=u*p*h+f*l*g,this._z=u*l*g-f*p*h,this._w=u*l*h-f*p*g;break;case"XZY":this._x=f*l*h-u*p*g,this._y=u*p*h-f*l*g,this._z=u*l*g+f*p*h,this._w=u*l*h+f*p*g;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],u=e[2],l=e[6],h=e[10],f=i+o+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(l-c)*p,this._y=(r-u)*p,this._z=(a-s)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(l-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+u)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(r-u)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+l)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+u)/p,this._y=(c+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,u=e._z,l=e._w;return this._x=i*l+a*o+s*u-r*c,this._y=s*l+a*c+r*o-i*u,this._z=r*l+a*u+i*c-s*o,this._w=a*l-i*o-s*c-r*u,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){const u=Math.acos(o),l=Math.sin(u);c=Math.sin(c*u)/l,e=Math.sin(e*u)/l,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Yo=class Yo{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ll.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ll.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,u=2*(a*s-o*i),l=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+c*u+a*h-o*l,this.y=i+c*l+o*u-r*h,this.z=s+c*h+r*l-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Aa.copy(this).projectOnVector(t),this.sub(Aa)}reflect(t){return this.sub(Aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yo.prototype.isVector3=!0;let U=Yo;const Aa=new U,ll=new ri,Zo=class Zo{constructor(t,e,i,s,r,a,o,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,u)}set(t,e,i,s,r,a,o,c,u){const l=this.elements;return l[0]=t,l[1]=s,l[2]=o,l[3]=e,l[4]=r,l[5]=c,l[6]=i,l[7]=a,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],u=i[1],l=i[4],h=i[7],f=i[2],p=i[5],g=i[8],x=s[0],d=s[3],m=s[6],v=s[1],S=s[4],M=s[7],A=s[2],y=s[5],_=s[8];return r[0]=a*x+o*v+c*A,r[3]=a*d+o*S+c*y,r[6]=a*m+o*M+c*_,r[1]=u*x+l*v+h*A,r[4]=u*d+l*S+h*y,r[7]=u*m+l*M+h*_,r[2]=f*x+p*v+g*A,r[5]=f*d+p*S+g*y,r[8]=f*m+p*M+g*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],l=t[8];return e*a*l-e*o*u-i*r*l+i*o*c+s*r*u-s*a*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],l=t[8],h=l*a-o*u,f=o*c-l*r,p=u*r-a*c,g=e*h+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(s*u-l*i)*x,t[2]=(o*i-s*a)*x,t[3]=f*x,t[4]=(l*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(i*c-u*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const c=Math.cos(r),u=Math.sin(r);return this.set(i*c,i*u,-i*(c*a+u*o)+a+t,-s*u,s*c,-s*(-u*a+c*o)+o+e,0,0,1),this}scale(t,e){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ra.makeScale(t,e)),this}rotate(t){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ra.makeRotation(-t)),this}translate(t,e){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ra.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Zo.prototype.isMatrix3=!0;let se=Zo;const Ra=new se,cl=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ul=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mh(){const n={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zr]:{primaries:t,whitePoint:i,transfer:Kr,toXYZ:cl,fromXYZ:ul,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:cl,fromXYZ:ul,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),n}const pe=Mh();function si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function as(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Bi;class Sh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Bi===void 0&&(Bi=Jr("canvas")),Bi.width=t.width,Bi.height=t.height;const s=Bi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Bi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Jr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(si(e[i]/255)*255):e[i]=si(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let yh=0;class Po{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=ai(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ca(s[a].image)):r.push(Ca(s[a]))}else r=Ca(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Ca(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Sh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}let bh=0;const Pa=new U;class qe extends Li{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,i=1001,s=1001,r=1006,a=1008,o=1023,c=1009,u=qe.DEFAULT_ANISOTROPY,l=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=ai(),this.name="",this.source=new Po(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pa).x}get height(){return this.source.getSize(Pa).y}get depth(){return this.source.getSize(Pa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=300;qe.DEFAULT_ANISOTROPY=1;const Ko=class Ko{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=he(t.w,-1,1);this.w=2*Math.acos(e);const i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,u=c[0],l=c[4],h=c[8],f=c[1],p=c[5],g=c[9],x=c[2],d=c[6],m=c[10];if(Math.abs(l-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(l+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+d)<.1&&Math.abs(u+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(u+1)/2,M=(p+1)/2,A=(m+1)/2,y=(l+f)/4,_=(h+x)/4,b=(g+d)/4;return S>M&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=y/i,r=_/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=y/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=_/r,s=b/r),this.set(i,s,r,e),this}let v=Math.sqrt((d-g)*(d-g)+(h-x)*(h-x)+(f-l)*(f-l));return Math.abs(v)<.001&&(v=1),this.x=(d-g)/v,this.y=(h-x)/v,this.z=(f-l)/v,this.w=Math.acos((u+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ko.prototype.isVector4=!0;let Ce=Ko;class Eh extends Li{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new qe({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Po(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tn extends Eh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class $c extends qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Th extends qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const oa=class oa{constructor(t,e,i,s,r,a,o,c,u,l,h,f,p,g,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,u,l,h,f,p,g,x,d)}set(t,e,i,s,r,a,o,c,u,l,h,f,p,g,x,d){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=u,m[6]=l,m[10]=h,m[14]=f,m[3]=p,m[7]=g,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oa().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/zi.setFromMatrixColumn(t,0).length(),r=1/zi.setFromMatrixColumn(t,1).length(),a=1/zi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),u=Math.sin(s),l=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=a*l,p=a*h,g=o*l,x=o*h;e[0]=c*l,e[4]=-c*h,e[8]=u,e[1]=p+g*u,e[5]=f-x*u,e[9]=-o*c,e[2]=x-f*u,e[6]=g+p*u,e[10]=a*c}else if(t.order==="YXZ"){const f=c*l,p=c*h,g=u*l,x=u*h;e[0]=f+x*o,e[4]=g*o-p,e[8]=a*u,e[1]=a*h,e[5]=a*l,e[9]=-o,e[2]=p*o-g,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*l,p=c*h,g=u*l,x=u*h;e[0]=f-x*o,e[4]=-a*h,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*l,e[9]=x-f*o,e[2]=-a*u,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*l,p=a*h,g=o*l,x=o*h;e[0]=c*l,e[4]=g*u-p,e[8]=f*u+x,e[1]=c*h,e[5]=x*u+f,e[9]=p*u-g,e[2]=-u,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,p=a*u,g=o*c,x=o*u;e[0]=c*l,e[4]=x-f*h,e[8]=g*h+p,e[1]=h,e[5]=a*l,e[9]=-o*l,e[2]=-u*l,e[6]=p*h+g,e[10]=f-x*h}else if(t.order==="XZY"){const f=a*c,p=a*u,g=o*c,x=o*u;e[0]=c*l,e[4]=-h,e[8]=u*l,e[1]=f*h+x,e[5]=a*l,e[9]=p*h-g,e[2]=g*h-p,e[6]=o*l,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wh,t,Ah)}lookAt(t,e,i){const s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),oi.crossVectors(i,un),oi.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),oi.crossVectors(i,un)),oi.normalize(),nr.crossVectors(un,oi),s[0]=oi.x,s[4]=nr.x,s[8]=un.x,s[1]=oi.y,s[5]=nr.y,s[9]=un.y,s[2]=oi.z,s[6]=nr.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],u=i[12],l=i[1],h=i[5],f=i[9],p=i[13],g=i[2],x=i[6],d=i[10],m=i[14],v=i[3],S=i[7],M=i[11],A=i[15],y=s[0],_=s[4],b=s[8],R=s[12],T=s[1],P=s[5],L=s[9],D=s[13],F=s[2],k=s[6],I=s[10],O=s[14],V=s[3],H=s[7],X=s[11],ct=s[15];return r[0]=a*y+o*T+c*F+u*V,r[4]=a*_+o*P+c*k+u*H,r[8]=a*b+o*L+c*I+u*X,r[12]=a*R+o*D+c*O+u*ct,r[1]=l*y+h*T+f*F+p*V,r[5]=l*_+h*P+f*k+p*H,r[9]=l*b+h*L+f*I+p*X,r[13]=l*R+h*D+f*O+p*ct,r[2]=g*y+x*T+d*F+m*V,r[6]=g*_+x*P+d*k+m*H,r[10]=g*b+x*L+d*I+m*X,r[14]=g*R+x*D+d*O+m*ct,r[3]=v*y+S*T+M*F+A*V,r[7]=v*_+S*P+M*k+A*H,r[11]=v*b+S*L+M*I+A*X,r[15]=v*R+S*D+M*O+A*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],u=t[13],l=t[2],h=t[6],f=t[10],p=t[14],g=t[3],x=t[7],d=t[11],m=t[15],v=c*p-u*f,S=o*p-u*h,M=o*f-c*h,A=a*p-u*l,y=a*f-c*l,_=a*h-o*l;return e*(x*v-d*S+m*M)-i*(g*v-d*A+m*y)+s*(g*S-x*A+m*_)-r*(g*M-x*y+d*_)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],u=t[6],l=t[10];return e*(a*l-o*u)-i*(r*l-o*c)+s*(r*u-a*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],l=t[8],h=t[9],f=t[10],p=t[11],g=t[12],x=t[13],d=t[14],m=t[15],v=e*o-i*a,S=e*c-s*a,M=e*u-r*a,A=i*c-s*o,y=i*u-r*o,_=s*u-r*c,b=l*x-h*g,R=l*d-f*g,T=l*m-p*g,P=h*d-f*x,L=h*m-p*x,D=f*m-p*d,F=v*D-S*L+M*P+A*T-y*R+_*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/F;return t[0]=(o*D-c*L+u*P)*k,t[1]=(s*L-i*D-r*P)*k,t[2]=(x*_-d*y+m*A)*k,t[3]=(f*y-h*_-p*A)*k,t[4]=(c*T-a*D-u*R)*k,t[5]=(e*D-s*T+r*R)*k,t[6]=(d*M-g*_-m*S)*k,t[7]=(l*_-f*M+p*S)*k,t[8]=(a*L-o*T+u*b)*k,t[9]=(i*T-e*L-r*b)*k,t[10]=(g*y-x*M+m*v)*k,t[11]=(h*M-l*y-p*v)*k,t[12]=(o*R-a*P-c*b)*k,t[13]=(e*P-i*R+s*b)*k,t[14]=(x*S-g*A-d*v)*k,t[15]=(l*A-h*S+f*v)*k,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,u=r*a,l=r*o;return this.set(u*a+i,u*o-s*c,u*c+s*o,0,u*o+s*c,l*o+i,l*c-s*a,0,u*c-s*o,l*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,u=r+r,l=a+a,h=o+o,f=r*u,p=r*l,g=r*h,x=a*l,d=a*h,m=o*h,v=c*u,S=c*l,M=c*h,A=i.x,y=i.y,_=i.z;return s[0]=(1-(x+m))*A,s[1]=(p+M)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(p-M)*y,s[5]=(1-(f+m))*y,s[6]=(d+v)*y,s[7]=0,s[8]=(g+S)*_,s[9]=(d-v)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=zi.set(s[0],s[1],s[2]).length();const o=zi.set(s[4],s[5],s[6]).length(),c=zi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bn.copy(this);const u=1/a,l=1/o,h=1/c;return bn.elements[0]*=u,bn.elements[1]*=u,bn.elements[2]*=u,bn.elements[4]*=l,bn.elements[5]*=l,bn.elements[6]*=l,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,e.setFromRotationMatrix(bn),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=2e3,c=!1){const u=this.elements,l=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s);let g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===2e3)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===2001)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=2e3,c=!1){const u=this.elements,l=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s);let g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===2e3)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===2001)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=g,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};oa.prototype.isMatrix4=!0;let $t=oa;const zi=new U,bn=new $t,wh=new U(0,0,0),Ah=new U(1,1,1),oi=new U,nr=new U,un=new U,hl=new $t,fl=new ri;class on{constructor(t=0,e=0,i=0,s=on.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],u=s[5],l=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-he(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,p),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fl.setFromEuler(this),this.setFromQuaternion(fl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}on.DEFAULT_ORDER="XYZ";class Do{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Rh=0;const dl=new U,Gi=new ri,qn=new $t,ir=new U,gs=new U,Ch=new U,Ph=new ri,pl=new U(1,0,0),ml=new U(0,1,0),gl=new U(0,0,1),_l={type:"added"},Dh={type:"removed"},ki={type:"childadded",child:null},Da={type:"childremoved",child:null};let La=!0,Ia=!0;class en extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const t=new U,e=new on,i=new ri,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new se}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=La,this.matrixWorldAutoUpdate=Ia,this.matrixWorldNeedsUpdate=!1,this.layers=new Do,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.premultiply(Gi),this}rotateX(t){return this.rotateOnAxis(pl,t)}rotateY(t){return this.rotateOnAxis(ml,t)}rotateZ(t){return this.rotateOnAxis(gl,t)}translateOnAxis(t,e){return dl.copy(t).applyQuaternion(this.quaternion),this.position.add(dl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pl,t)}translateY(t){return this.translateOnAxis(ml,t)}translateZ(t){return this.translateOnAxis(gl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ir.copy(t):ir.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(gs,ir,this.up):qn.lookAt(ir,gs,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(qn),this.quaternion.premultiply(Gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_l),ki.child=t,this.dispatchEvent(ki),ki.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dh),Da.child=t,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_l),ki.child=t,this.dispatchEvent(ki),ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,t,Ch),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,Ph,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let u=0,l=c.length;u<l;u++){const h=c[u];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),u=a(t.textures),l=a(t.images),h=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),l.length>0&&(i.images=l),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const u in o){const l=o[u];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),La}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),La=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ia}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ia=t}}en.DEFAULT_UP=new U(0,1,0);class Ge extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lh={type:"move"};class Na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(const x of t.hand.values()){const d=e.getJointPose(x,i),m=this._getHandJoint(u,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}const l=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=l.position.distanceTo(h.position),p=.02,g=.005;u.inputState.pinching&&f>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&f<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lh)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ge;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},Mi={h:0,s:0,l:0};function Fa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Wt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=Ao(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Fa(a,r,t+1/3),this.g=Fa(a,r,t),this.b=Fa(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=ke){function i(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){const i=Qc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return pe.workingToColorSpace(Ze.copy(this),t),Math.round(he(Ze.r*255,0,255))*65536+Math.round(he(Ze.g*255,0,255))*256+Math.round(he(Ze.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(Ze.copy(this),e);const i=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,u;const l=(o+a)/2;if(o===a)c=0,u=0;else{const h=a-o;switch(u=l<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=u,t.l=l,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=ke){pe.workingToColorSpace(Ze.copy(this),t);const e=Ze.r,i=Ze.g,s=Ze.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(En),this.setHSL(En.h+t,En.s+e,En.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(En),t.getHSL(Mi),En.s===0&&(En.h=Mi.h),Mi.s===0&&(Mi.h=En.h);const i=Fs(En.h,Mi.h,e),s=Fs(En.s,Mi.s,e),r=Fs(En.l,Mi.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new Wt;Wt.NAMES=Qc;class xl extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Tn=new U,Yn=new U,Ua=new U,Zn=new U,Hi=new U,Vi=new U,vl=new U,Oa=new U,Ba=new U,za=new U,Ga=new Ce,ka=new Ce,Ha=new Ce;class ni{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Tn.subVectors(t,e),s.cross(Tn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Tn.subVectors(s,e),Yn.subVectors(i,e),Ua.subVectors(t,e);const a=Tn.dot(Tn),o=Tn.dot(Yn),c=Tn.dot(Ua),u=Yn.dot(Yn),l=Yn.dot(Ua),h=a*u-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(u*c-o*l)*f,g=(a*l-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zn.x),c.addScaledVector(a,Zn.y),c.addScaledVector(o,Zn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ga.setScalar(0),ka.setScalar(0),Ha.setScalar(0),Ga.fromBufferAttribute(t,e),ka.fromBufferAttribute(t,i),Ha.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ga,r.x),a.addScaledVector(ka,r.y),a.addScaledVector(Ha,r.z),a}static isFrontFacing(t,e,i,s){return Tn.subVectors(i,e),Yn.subVectors(t,e),Tn.cross(Yn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Tn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ni.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ni.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return ni.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return ni.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ni.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;Hi.subVectors(s,i),Vi.subVectors(r,i),Oa.subVectors(t,i);const c=Hi.dot(Oa),u=Vi.dot(Oa);if(c<=0&&u<=0)return e.copy(i);Ba.subVectors(t,s);const l=Hi.dot(Ba),h=Vi.dot(Ba);if(l>=0&&h<=l)return e.copy(s);const f=c*h-l*u;if(f<=0&&c>=0&&l<=0&&c-l>0)return a=c/(c-l),e.copy(i).addScaledVector(Hi,a);za.subVectors(t,r);const p=Hi.dot(za),g=Vi.dot(za);if(g>=0&&p<=g)return e.copy(r);const x=p*u-c*g;if(x<=0&&u>=0&&g<=0)return o=u/(u-g),e.copy(i).addScaledVector(Vi,o);const d=l*g-p*h;if(d<=0&&h-l>=0&&p-g>=0)return vl.subVectors(r,s),o=(h-l)/(h-l+(p-g)),e.copy(s).addScaledVector(vl,o);const m=1/(d+x+f);return a=x*m,o=f*m,e.copy(i).addScaledVector(Hi,a).addScaledVector(Vi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ii{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sr.copy(i.boundingBox)),sr.applyMatrix4(t.matrixWorld),this.union(sr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(_s),rr.subVectors(this.max,_s),Wi.subVectors(t.a,_s),Xi.subVectors(t.b,_s),qi.subVectors(t.c,_s),!Va(Ih,Wi,Xi,qi,rr)))return!1;li.subVectors(Xi,Wi),ci.subVectors(qi,Xi),Si.subVectors(Wi,qi);let e=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Si.z,Si.y,li.z,0,-li.x,ci.z,0,-ci.x,Si.z,0,-Si.x,-li.y,li.x,0,-ci.y,ci.x,0,-Si.y,Si.x,0];return Va(e,Wi,Xi,qi,rr)?(ar.crossVectors(li,ci),e=[ar.x,ar.y,ar.z],Va(e,Wi,Xi,qi,rr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Kn=[new U,new U,new U,new U,new U,new U,new U,new U],wn=new U,sr=new Ii,Wi=new U,Xi=new U,qi=new U,li=new U,ci=new U,Si=new U,_s=new U,rr=new U,ar=new U,yi=new U,Ih=[1,0,0,0,1,0,0,0,1];function Va(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){yi.fromArray(n,r);const o=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),c=t.dot(yi),u=e.dot(yi),l=i.dot(yi);if(Math.max(-Math.max(c,u,l),Math.min(c,u,l))>o)return!1}return!0}const ze=new U,or=new ut;let Nh=0;class an extends Li{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?la(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)or.fromBufferAttribute(this,e),or.applyMatrix3(t),this.setXY(e,or.x,or.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ro(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Co(t,this.array)}}class jc extends an{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class tu extends an{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class fe extends an{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Fh=new Ii,xs=new U,Wa=new U;class hs{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Fh.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xs.subVectors(t,this.center);const e=xs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(xs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xs.copy(t.center).add(Wa)),this.expandByPoint(xs.copy(t.center).sub(Wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Uh=0;const pn=new $t,Xa=new en,Yi=new U,hn=new Ii,vs=new Ii,On=new U,lr=new U,cr=new U;class De extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eh(t)?tu:jc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,i){return pn.makeTranslation(t,e,i),this.applyMatrix4(pn),this}scale(t,e,i){return pn.makeScale(t,e,i),this.applyMatrix4(pn),this}lookAt(t){return Xa.lookAt(t),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(lr.addVectors(this.boundingBox.min,hn.min),cr.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(lr),this.boundingBox.expandByPoint(cr)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];vs.setFromBufferAttribute(o),this.morphTargetsRelative?(lr.addVectors(hn.min,vs.min),cr.addVectors(hn.max,vs.max),hn.expandByPoint(lr),hn.expandByPoint(cr)):(hn.expandByPoint(vs.min),hn.expandByPoint(vs.max))}hn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)On.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(On));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let u=0,l=o.count;u<l;u++)On.fromBufferAttribute(o,u),c&&(Yi.fromBufferAttribute(t,u),On.add(Yi)),s=Math.max(s,i.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new an(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new U,c[R]=new U;const l=new U,h=new U,f=new U,p=new ut,g=new ut,x=new ut,d=new U,m=new U;function v(R,T,P){u[R]=u[T]=u[P]=1,l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,T),f.fromBufferAttribute(i,P),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,T),x.fromBufferAttribute(r,P),h.sub(l),f.sub(l),g.sub(p),x.sub(p);const L=1/(g.x*x.y-x.x*g.y);isFinite(L)&&(d.copy(h).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(L),m.copy(f).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(L),o[R].add(d),o[T].add(d),o[P].add(d),c[R].add(m),c[T].add(m),c[P].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,T=S.length;R<T;++R){const P=S[R],L=P.start,D=P.count;for(let F=L,k=Math.min(t.count,L+D);F<k;F+=3)v(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const M=new U,A=new U,y=new U,_=new U;function b(R){y.fromBufferAttribute(s,R),_.copy(y);const T=o[R];M.copy(T),M.sub(y.multiplyScalar(y.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),A.crossVectors(_,T);const L=A.dot(c[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,L)}for(let R=0,T=i.count;R<T;++R)u[R]&&b(R);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new U,r=new U,a=new U,o=new U,c=new U,u=new U,l=new U,h=new U;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),x=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,d),l.subVectors(a,r),h.subVectors(s,r),l.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),u.fromBufferAttribute(i,d),o.add(l),c.add(l),u.add(l),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(d,u.x,u.y,u.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),l.subVectors(a,r),h.subVectors(s,r),l.cross(h),i.setXYZ(f+0,l.x,l.y,l.z),i.setXYZ(f+1,l.x,l.y,l.z),i.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)On.fromBufferAttribute(t,e),On.normalize(),t.setXYZ(e,On.x,On.y,On.z)}toNonIndexed(){function t(o,c){const u=o.array,l=o.itemSize,h=o.normalized,f=new u.constructor(c.length*l);let p=0,g=0;for(let x=0,d=c.length;x<d;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*l;for(let m=0;m<l;m++)f[g++]=u[p++]}return new an(f,l,h)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],u=t(c,i);e.setAttribute(o,u)}const r=this.morphAttributes;for(const o in r){const c=[],u=r[o];for(let l=0,h=u.length;l<h;l++){const f=u[l],p=t(f,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const u=a[o];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const u=i[c];t.data.attributes[c]=u.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],l=[];for(let h=0,f=u.length;h<f;h++){const p=u[h];l.push(p.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const u in s){const l=s[u];this.setAttribute(u,l.clone(e))}const r=t.morphAttributes;for(const u in r){const l=[],h=r[u];for(let f=0,p=h.length;f<p;f++)l.push(h[f].clone(e));this.morphAttributes[u]=l}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let u=0,l=a.length;u<l;u++){const h=a[u];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Oh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ml(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ml(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Ml(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ai()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Qe=new U;class jr{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?la(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){$r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new an(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new jr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){$r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ro(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Co(t,this.data.array)}}const qa=new U,Bh=new U,zh=new se;class hi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=qa.subVectors(i,e).cross(Bh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(qa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||zh.getNormalMatrix(t),s=this.coplanarPoint(qa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Gh=0;class pi extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new hi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class eu extends pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Zi;const Ms=new U,Ki=new U,Ji=new U,$i=new ut,Ss=new ut,nu=new $t,ur=new U,ys=new U,hr=new U,Sl=new ut,Ya=new ut,yl=new ut;class kh extends en{constructor(t=new eu){if(super(),this.isSprite=!0,this.type="Sprite",Zi===void 0){Zi=new De;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Oh(e,5);Zi.setIndex([0,1,2,0,2,3]),Zi.setAttribute("position",new jr(i,3,0,!1)),Zi.setAttribute("uv",new jr(i,2,3,!1))}this.geometry=Zi,this.material=t,this.center=new ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&me('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ki.setFromMatrixScale(this.matrixWorld),nu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ji.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ki.multiplyScalar(-Ji.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;fr(ur.set(-.5,-.5,0),Ji,a,Ki,s,r),fr(ys.set(.5,-.5,0),Ji,a,Ki,s,r),fr(hr.set(.5,.5,0),Ji,a,Ki,s,r),Sl.set(0,0),Ya.set(1,0),yl.set(1,1);let o=t.ray.intersectTriangle(ur,ys,hr,!1,Ms);if(o===null&&(fr(ys.set(-.5,.5,0),Ji,a,Ki,s,r),Ya.set(0,1),o=t.ray.intersectTriangle(ur,hr,ys,!1,Ms),o===null))return;const c=t.ray.origin.distanceTo(Ms);c<t.near||c>t.far||e.push({distance:c,point:Ms.clone(),uv:ni.getInterpolation(Ms,ur,ys,hr,Sl,Ya,yl,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function fr(n,t,e,i,s,r){$i.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ss.x=r*$i.x-s*$i.y,Ss.y=s*$i.x+r*$i.y):Ss.copy($i),n.copy(t),n.x+=Ss.x,n.y+=Ss.y,n.applyMatrix4(nu)}const Jn=new U,Za=new U,dr=new U,pr=new U;class Lo{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Za.copy(t).add(e).multiplyScalar(.5),dr.copy(e).sub(t).normalize(),pr.copy(this.origin).sub(Za);const r=t.distanceTo(e)*.5,a=-this.direction.dot(dr),o=pr.dot(this.direction),c=-pr.dot(dr),u=pr.lengthSq(),l=Math.abs(1-a*a);let h,f,p,g;if(l>0)if(h=a*c-o,f=a*o-c,g=r*l,h>=0)if(f>=-g)if(f<=g){const x=1/l;h*=x,f*=x,p=h*(h+a*f+2*o)+f*(a*h+f+2*c)+u}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+u;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+u;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+u):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+u):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+u);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Za).addScaledVector(dr,f),p}intersectSphere(t,e){if(t.radius<0)return null;Jn.subVectors(t.center,this.origin);const i=Jn.dot(this.direction),s=Jn.dot(Jn)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c;const u=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(t.min.x-f.x)*u,s=(t.max.x-f.x)*u):(i=(t.max.x-f.x)*u,s=(t.min.x-f.x)*u),l>=0?(r=(t.min.y-f.y)*l,a=(t.max.y-f.y)*l):(r=(t.max.y-f.y)*l,a=(t.min.y-f.y)*l),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,i,s,r){const a=this.origin,o=this.direction,c=o.x,u=o.y,l=o.z,h=t.x-a.x,f=t.y-a.y,p=t.z-a.z,g=e.x-a.x,x=e.y-a.y,d=e.z-a.z,m=i.x-a.x,v=i.y-a.y,S=i.z-a.z,M=Math.abs(c),A=Math.abs(u),y=Math.abs(l);let _,b,R,T,P,L,D,F,k,I,O,V;if(M>=A&&M>=y?(R=c,L=h,k=g,V=m,c>=0?(_=u,b=l,T=f,P=p,D=x,F=d,I=v,O=S):(_=l,b=u,T=p,P=f,D=d,F=x,I=S,O=v)):A>=y?(R=u,L=f,k=x,V=v,u>=0?(_=l,b=c,T=p,P=h,D=d,F=g,I=S,O=m):(_=c,b=l,T=h,P=p,D=g,F=d,I=m,O=S)):(R=l,L=p,k=d,V=S,l>=0?(_=c,b=u,T=h,P=f,D=g,F=x,I=m,O=v):(_=u,b=c,T=f,P=h,D=x,F=g,I=v,O=m)),R===0)return null;const H=_/R,X=b/R,ct=1/R,q=T-H*L,J=P-X*L,B=D-H*k,Q=F-X*k,tt=I-H*V,it=O-X*V,at=tt*Q-it*B,Ct=q*it-J*tt,Gt=B*J-Q*q;if(s){if(at<0||Ct<0||Gt<0)return null}else if((at<0||Ct<0||Gt<0)&&(at>0||Ct>0||Gt>0))return null;const ot=at+Ct+Gt;if(ot===0)return null;const St=ct*(at*L+Ct*k+Gt*V);return(ot>0?St<0:St>0)?null:this.at(St/ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vn extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const bl=new $t,bi=new Lo,mr=new hs,El=new U,gr=new U,_r=new U,xr=new U,Tl=new U,wl=new U,Al=new U,vr=new ut,Mr=new ut,Sr=new ut,Ka=new Ce,yr=new Ce,Rl=new U,br=new U;class Se extends en{constructor(t=new De,e=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);const c=this.morphTargetInfluences;if(a&&c){yr.setScalar(0);for(let u=0,l=a.length;u<l;u++){const h=c[u];h!==0&&(Ka.fromBufferAttribute(a[u],e),o?yr.addScaledVector(Ka,h):yr.addScaledVector(Ka.sub(i),h))}i.add(yr)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mr.copy(i.boundingSphere),mr.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!(mr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(mr,El)===null||bi.origin.distanceToSquared(El)>(t.far-t.near)**2))&&(bl.copy(r).invert(),bi.copy(t.ray).applyMatrix4(bl),!(i.boundingBox!==null&&bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const d=f[g],m=a[d.materialIndex],v=Math.max(d.start,p.start),S=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let M=v,A=S;M<A;M+=3){const y=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);s=Er(this,m,t,i,u,l,h,y,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){const v=o.getX(d),S=o.getX(d+1),M=o.getX(d+2);s=Er(this,a,t,i,u,l,h,v,S,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const d=f[g],m=a[d.materialIndex],v=Math.max(d.start,p.start),S=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let M=v,A=S;M<A;M+=3){const y=M,_=M+1,b=M+2;s=Er(this,m,t,i,u,l,h,y,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){const v=d,S=d+1,M=d+2;s=Er(this,a,t,i,u,l,h,v,S,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}}function Hh(n,t,e,i,s,r,a,o){let c;if(t.side===1?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===0,o),c===null)return null;br.copy(o),br.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(br);return u<e.near||u>e.far?null:{distance:u,point:br.clone(),object:n}}function Er(n,t,e,i,s,r,a,o,c,u){n.getVertexAttribute("position",o,gr),n.getVertexAttribute("position",c,_r),n.getVertexAttribute("position",u,xr);const l=Hh(n,t,e,i,gr,_r,xr,Rl);if(l){const h=new U;ni.getBarycoord(Rl,gr,_r,xr,h),s&&(n.getVertexAttribute("uv",o,vr),n.getVertexAttribute("uv",c,Mr),n.getVertexAttribute("uv",u,Sr),l.uv=new ut().addScaledVector(vr,h.x).addScaledVector(Mr,h.y).addScaledVector(Sr,h.z)),r&&(n.getVertexAttribute("uv1",o,vr),n.getVertexAttribute("uv1",c,Mr),n.getVertexAttribute("uv1",u,Sr),l.uv1=new ut().addScaledVector(vr,h.x).addScaledVector(Mr,h.y).addScaledVector(Sr,h.z)),a&&(n.getVertexAttribute("normal",o,Tl),n.getVertexAttribute("normal",c,wl),n.getVertexAttribute("normal",u,Al),l.normal=new U().addScaledVector(Tl,h.x).addScaledVector(wl,h.y).addScaledVector(Al,h.z),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));const f={a:o,b:c,c:u,normal:new U,materialIndex:0};ni.getNormal(gr,_r,xr,f.normal),l.face=f,l.barycoord=h}return l}class iu extends qe{constructor(t=null,e=1,i=1,s,r,a,o,c,u=1003,l=1003,h,f){super(null,a,o,c,u,l,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cl extends an{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Qi=new $t,Pl=new $t,Tr=[],Dl=new Ii,Vh=new $t,bs=new Se,Es=new hs;class ca extends Se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qi),Dl.copy(t.boundingBox).applyMatrix4(Qi),this.boundingBox.union(Dl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qi),Es.copy(t.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(Es)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(i),t.ray.intersectsSphere(Es)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qi),Pl.multiplyMatrices(i,Qi),bs.matrixWorld=Pl,bs.raycast(t,Tr);for(let a=0,o=Tr.length;a<o;a++){const c=Tr[a];c.instanceId=r,c.object=this,e.push(c)}Tr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new iu(new Float32Array(s*this.count),s,this.count,1028,1015));const r=this.morphTexture.source.data.data;let a=0;for(let u=0;u<i.length;u++)a+=i[u];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Ei=new hs,Wh=new ut(.5,.5),wr=new U;class Gs{constructor(t=new hi,e=new hi,i=new hi,s=new hi,r=new hi,a=new hi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=2e3,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],u=r[3],l=r[4],h=r[5],f=r[6],p=r[7],g=r[8],x=r[9],d=r[10],m=r[11],v=r[12],S=r[13],M=r[14],A=r[15];if(s[0].setComponents(u-a,p-l,m-g,A-v).normalize(),s[1].setComponents(u+a,p+l,m+g,A+v).normalize(),s[2].setComponents(u+o,p+h,m+x,A+S).normalize(),s[3].setComponents(u-o,p-h,m-x,A-S).normalize(),i)s[4].setComponents(c,f,d,M).normalize(),s[5].setComponents(u-c,p-f,m-d,A-M).normalize();else if(s[4].setComponents(u-c,p-f,m-d,A-M).normalize(),e===2e3)s[5].setComponents(u+c,p+f,m+d,A+M).normalize();else if(e===2001)s[5].setComponents(c,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){Ei.center.set(0,0,0);const e=Wh.distanceTo(t.center);return Ei.radius=.7071067811865476+e,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(wr.x=s.normal.x>0?t.max.x:t.min.x,wr.y=s.normal.y>0?t.max.y:t.min.y,wr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ll=new $t;class Io{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Ll.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Gs),i[s].setFromProjectionMatrix(Ll,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new Io().copy(this)}}class su extends pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Il=new $t,_o=new Lo,Ar=new hs,Rr=new U;class Nl extends en{constructor(t=new De,e=new su){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ar.copy(i.boundingSphere),Ar.applyMatrix4(s),Ar.radius+=r,t.ray.intersectsSphere(Ar)===!1)return;Il.copy(s).invert(),_o.copy(t.ray).applyMatrix4(Il);const o=r/s.getMaxScaleOnAxis(),c=o*o,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,x=p;g<x;g++){const d=u.getX(g);Rr.fromBufferAttribute(h,d),Fl(Rr,d,c,s,t,e,this)}}else{const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,x=p;g<x;g++)Rr.fromBufferAttribute(h,g),Fl(Rr,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Fl(n,t,e,i,s,r,a){const o=_o.distanceSqToPoint(n);if(o<e){const c=new U;_o.closestPointToPoint(n,c),c.applyMatrix4(i);const u=s.ray.origin.distanceTo(c);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ru extends qe{constructor(t=[],e=301,i,s,r,a,o,c,u,l){super(t,e,i,s,r,a,o,c,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ni extends qe{constructor(t,e,i,s,r,a,o,c,u){super(t,e,i,s,r,a,o,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class os extends qe{constructor(t,e,i=1014,s,r,a,o=1003,c=1003,u,l=1026,h=1){if(l!==1026&&l!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,a,o,c,l,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Po(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class au extends os{constructor(t,e=1014,i=301,s,r,a=1003,o=1003,c,u=1026){const l={width:t,height:t,depth:1},h=[l,l,l,l,l,l];super(t,t,e,i,s,r,a,o,c,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class ou extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Pn extends De{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],u=[],l=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(h,2));function g(x,d,m,v,S,M,A,y,_,b,R){const T=M/_,P=A/b,L=M/2,D=A/2,F=y/2,k=_+1,I=b+1;let O=0,V=0;const H=new U;for(let X=0;X<I;X++){const ct=X*P-D;for(let q=0;q<k;q++){const J=q*T-L;H[x]=J*v,H[d]=ct*S,H[m]=F,u.push(H.x,H.y,H.z),H[x]=0,H[d]=0,H[m]=y>0?1:-1,l.push(H.x,H.y,H.z),h.push(q/_),h.push(1-X/b),O+=1}}for(let X=0;X<b;X++)for(let ct=0;ct<_;ct++){const q=f+ct+k*X,J=f+ct+k*(X+1),B=f+(ct+1)+k*(X+1),Q=f+(ct+1)+k*X;c.push(q,J,Q),c.push(J,B,Q),V+=6}o.addGroup(p,V,R),p+=V,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Hn extends De{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const u=this;s=Math.floor(s),r=Math.floor(r);const l=[],h=[],f=[],p=[];let g=0;const x=[],d=i/2;let m=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(l),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(p,2));function v(){const M=new U,A=new U;let y=0;const _=(e-t)/i;for(let b=0;b<=r;b++){const R=[],T=b/r,P=T*(e-t)+t;for(let L=0;L<=s;L++){const D=L/s,F=D*c+o,k=Math.sin(F),I=Math.cos(F);A.x=P*k,A.y=-T*i+d,A.z=P*I,h.push(A.x,A.y,A.z),M.set(k,_,I).normalize(),f.push(M.x,M.y,M.z),p.push(D,1-T),R.push(g++)}x.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){const T=x[R][b],P=x[R+1][b],L=x[R+1][b+1],D=x[R][b+1];(t>0||R!==0)&&(l.push(T,P,D),y+=3),(e>0||R!==r-1)&&(l.push(P,L,D),y+=3)}u.addGroup(m,y,0),m+=y}function S(M){const A=g,y=new ut,_=new U;let b=0;const R=M===!0?t:e,T=M===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,d*T,0),f.push(0,T,0),p.push(.5,.5),g++;const P=g;for(let L=0;L<=s;L++){const F=L/s*c+o,k=Math.cos(F),I=Math.sin(F);_.x=R*I,_.y=d*T,_.z=R*k,h.push(_.x,_.y,_.z),f.push(0,T,0),y.x=k*.5+.5,y.y=I*.5*T+.5,p.push(y.x,y.y),g++}for(let L=0;L<s;L++){const D=A+L,F=P+L;M===!0?l.push(F,F+1,D):l.push(F+1,F,D),b+=3}u.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xe extends Hn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Xe(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class No extends De{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),u(i),l(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const S=new U,M=new U,A=new U;for(let y=0;y<e.length;y+=3)p(e[y+0],S),p(e[y+1],M),p(e[y+2],A),c(S,M,A,v)}function c(v,S,M,A){const y=A+1,_=[];for(let b=0;b<=y;b++){_[b]=[];const R=v.clone().lerp(M,b/y),T=S.clone().lerp(M,b/y),P=y-b;for(let L=0;L<=P;L++)L===0&&b===y?_[b][L]=R:_[b][L]=R.clone().lerp(T,L/P)}for(let b=0;b<y;b++)for(let R=0;R<2*(y-b)-1;R++){const T=Math.floor(R/2);R%2===0?(f(_[b][T+1]),f(_[b+1][T]),f(_[b][T])):(f(_[b][T+1]),f(_[b+1][T+1]),f(_[b+1][T]))}}function u(v){const S=new U;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function l(){const v=new U;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];const M=d(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(M,1-A)}g(),h()}function h(){for(let v=0;v<a.length;v+=6){const S=a[v+0],M=a[v+2],A=a[v+4],y=Math.max(S,M,A),_=Math.min(S,M,A);y>.9&&_<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,S){const M=v*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function g(){const v=new U,S=new U,M=new U,A=new U,y=new ut,_=new ut,b=new ut;for(let R=0,T=0;R<r.length;R+=9,T+=6){v.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),y.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),b.set(a[T+4],a[T+5]),A.copy(v).add(S).add(M).divideScalar(3);const P=d(A);x(y,T+0,v,P),x(_,T+2,S,P),x(b,T+4,M,P)}}function x(v,S,M,A){A<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=A/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new No(t.vertices,t.indices,t.radius,t.detail)}}class Xn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,c=r-1,u;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),u=i[s]-a,u<0)o=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const l=i[s],f=i[s+1]-l,p=(a-l)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ut:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new U,s=[],r=[],a=[],o=new U,c=new $t;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let u=Number.MAX_VALUE;const l=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=u&&(u=l,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),f<=u&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(he(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(he(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Fo extends Xn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ut){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,p=u-this.aY;c=f*l-p*h+this.aX,u=f*h+p*l+this.aY}return i.set(c,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Xh extends Fo{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Uo(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,u){s(a,o,u*(o-r),u*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,u,l,h){let f=(a-r)/u-(o-r)/(u+l)+(o-a)/l,p=(o-a)/l-(c-a)/(l+h)+(c-o)/h;f*=l,p*=l,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const Ul=new U,Ol=new U,Ja=new Uo,$a=new Uo,Qa=new Uo;class ua extends Xn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let u,l;this.closed||o>0?u=s[(o-1)%r]:(Ol.subVectors(s[0],s[1]).add(s[0]),u=Ol);const h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?l=s[(o+2)%r]:(Ul.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Ul),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(f),p),d=Math.pow(f.distanceToSquared(l),p);x<1e-4&&(x=1),g<1e-4&&(g=x),d<1e-4&&(d=x),Ja.initNonuniformCatmullRom(u.x,h.x,f.x,l.x,g,x,d),$a.initNonuniformCatmullRom(u.y,h.y,f.y,l.y,g,x,d),Qa.initNonuniformCatmullRom(u.z,h.z,f.z,l.z,g,x,d)}else this.curveType==="catmullrom"&&(Ja.initCatmullRom(u.x,h.x,f.x,l.x,this.tension),$a.initCatmullRom(u.y,h.y,f.y,l.y,this.tension),Qa.initCatmullRom(u.z,h.z,f.z,l.z,this.tension));return i.set(Ja.calc(c),$a.calc(c),Qa.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bl(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function qh(n,t){const e=1-n;return e*e*t}function Yh(n,t){return 2*(1-n)*n*t}function Zh(n,t){return n*n*t}function Us(n,t,e,i){return qh(n,t)+Yh(n,e)+Zh(n,i)}function Kh(n,t){const e=1-n;return e*e*e*t}function Jh(n,t){const e=1-n;return 3*e*e*n*t}function $h(n,t){return 3*(1-n)*n*n*t}function Qh(n,t){return n*n*n*t}function Os(n,t,e,i,s){return Kh(n,t)+Jh(n,e)+$h(n,i)+Qh(n,s)}class lu extends Xn{constructor(t=new ut,e=new ut,i=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ut){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Os(t,s.x,r.x,a.x,o.x),Os(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class jh extends Xn{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Os(t,s.x,r.x,a.x,o.x),Os(t,s.y,r.y,a.y,o.y),Os(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class cu extends Xn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tf extends Xn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uu extends Xn{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Us(t,s.x,r.x,a.x),Us(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hu extends Xn{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Us(t,s.x,r.x,a.x),Us(t,s.y,r.y,a.y),Us(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fu extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],u=s[a],l=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Bl(o,c.x,u.x,l.x,h.x),Bl(o,c.y,u.y,l.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var ta=Object.freeze({__proto__:null,ArcCurve:Xh,CatmullRomCurve3:ua,CubicBezierCurve:lu,CubicBezierCurve3:jh,EllipseCurve:Fo,LineCurve:cu,LineCurve3:tf,QuadraticBezierCurve:uu,QuadraticBezierCurve3:hu,SplineCurve:fu});class ef extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ta[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),u=c===0?0:1-a/c;return o.getPointAt(u,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let u=0;u<c.length;u++){const l=c[u];i&&i.equals(l)||(e.push(l),i=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new ta[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class zl extends ef{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new cu(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new uu(this.currentPoint.clone(),new ut(t,e),new ut(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){const o=new lu(this.currentPoint.clone(),new ut(t,e),new ut(i,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new fu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){const u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+u,e+l,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){const u=new Fo(t,e,i,s,r,a,o,c);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Oo extends zl{constructor(t){super(t),this.uuid=ai(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new zl().fromJSON(s))}return this}}function nf(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=du(n,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,u;if(i&&(r=lf(n,t,r,e)),n.length>80*e){o=n[0],c=n[1];let l=o,h=c;for(let f=e;f<s;f+=e){const p=n[f],g=n[f+1];p<o&&(o=p),g<c&&(c=g),p>l&&(l=p),g>h&&(h=g)}u=Math.max(l-o,h-c),u=u!==0?32767/u:0}return ks(r,a,e,o,c,u,0),a}function du(n,t,e,i,s){let r;if(s===vf(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Gl(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Gl(a/i|0,n[a],n[a+1],r);return r&&ls(r,r.next)&&(Vs(r),r=r.next),r}function Pi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ls(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Vs(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ks(n,t,e,i,s,r,a){if(!n)return;!a&&r&&df(n,i,s,r);let o=n;for(;n.prev!==n.next;){const c=n.prev,u=n.next;if(r?rf(n,i,s,r):sf(n)){t.push(c.i,n.i,u.i),Vs(n),n=u.next,o=u.next;continue}if(n=u,n===o){a?a===1?(n=af(Pi(n),t),ks(n,t,e,i,s,r,2)):a===2&&of(n,t,e,i,s,r):ks(Pi(n),t,e,i,s,r,1);break}}}function sf(n){const t=n.prev,e=n,i=n.next;if(Ie(t,e,i)>=0)return!1;const s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,u=i.y,l=Math.min(s,r,a),h=Math.min(o,c,u),f=Math.max(s,r,a),p=Math.max(o,c,u);let g=i.next;for(;g!==t;){if(g.x>=l&&g.x<=f&&g.y>=h&&g.y<=p&&Ps(s,o,r,c,a,u,g.x,g.y)&&Ie(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function rf(n,t,e,i){const s=n.prev,r=n,a=n.next;if(Ie(s,r,a)>=0)return!1;const o=s.x,c=r.x,u=a.x,l=s.y,h=r.y,f=a.y,p=Math.min(o,c,u),g=Math.min(l,h,f),x=Math.max(o,c,u),d=Math.max(l,h,f),m=xo(p,g,t,e,i),v=xo(x,d,t,e,i);let S=n.prevZ,M=n.nextZ;for(;S&&S.z>=m&&M&&M.z<=v;){if(S.x>=p&&S.x<=x&&S.y>=g&&S.y<=d&&S!==s&&S!==a&&Ps(o,l,c,h,u,f,S.x,S.y)&&Ie(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=p&&M.x<=x&&M.y>=g&&M.y<=d&&M!==s&&M!==a&&Ps(o,l,c,h,u,f,M.x,M.y)&&Ie(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=p&&S.x<=x&&S.y>=g&&S.y<=d&&S!==s&&S!==a&&Ps(o,l,c,h,u,f,S.x,S.y)&&Ie(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=d&&M!==s&&M!==a&&Ps(o,l,c,h,u,f,M.x,M.y)&&Ie(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function af(n,t){let e=n;do{const i=e.prev,s=e.next.next;!ls(i,s)&&mu(i,e,e.next,s)&&Hs(i,s)&&Hs(s,i)&&(t.push(i.i,e.i,s.i),Vs(e),Vs(e.next),e=n=s),e=e.next}while(e!==n);return Pi(e)}function of(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gf(a,o)){let c=gu(a,o);a=Pi(a,a.next),c=Pi(c,c.next),ks(a,t,e,i,s,r,0),ks(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function lf(n,t,e,i){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,u=du(n,o,c,i,!1);u===u.next&&(u.steiner=!0),s.push(mf(u))}s.sort(cf);for(let r=0;r<s.length;r++)e=uf(s[r],e);return e}function cf(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function uf(n,t){const e=hf(n,t);if(!e)return t;const i=gu(e,n);return Pi(i,i.next),Pi(e,e.next)}function hf(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,a;if(ls(n,e))return e;do{if(ls(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===i))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,u=a.y;let l=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&pu(s<u?i:r,s,c,u,s<u?r:i,s,e.x,e.y)){const h=Math.abs(s-e.y)/(i-e.x);Hs(e,n)&&(h<l||h===l&&(e.x>a.x||e.x===a.x&&ff(a,e)))&&(a=e,l=h)}e=e.next}while(e!==o);return a}function ff(n,t){return Ie(n.prev,n,t.prev)<0&&Ie(t.next,n,n.next)<0}function df(n,t,e,i){let s=n;do s.z===0&&(s.z=xo(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,pf(s)}function pf(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let u=0;u<e&&(o++,a=a.nextZ,!!a);u++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function xo(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function mf(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function pu(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Ps(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&pu(n,t,e,i,s,r,a,o)}function gf(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!_f(n,t)&&(Hs(n,t)&&Hs(t,n)&&xf(n,t)&&(Ie(n.prev,n,t.prev)||Ie(n,t.prev,t))||ls(n,t)&&Ie(n.prev,n,n.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ls(n,t){return n.x===t.x&&n.y===t.y}function mu(n,t,e,i){const s=Pr(Ie(n,t,e)),r=Pr(Ie(n,t,i)),a=Pr(Ie(e,i,n)),o=Pr(Ie(e,i,t));return!!(s!==r&&a!==o||s===0&&Cr(n,e,t)||r===0&&Cr(n,i,t)||a===0&&Cr(e,n,i)||o===0&&Cr(e,t,i))}function Cr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Pr(n){return n>0?1:n<0?-1:0}function _f(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&mu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Hs(n,t){return Ie(n.prev,n,n.next)<0?Ie(n,t,n.next)>=0&&Ie(n,n.prev,t)>=0:Ie(n,t,n.prev)<0||Ie(n,n.next,t)<0}function xf(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function gu(n,t){const e=vo(n.i,n.x,n.y),i=vo(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Gl(n,t,e,i){const s=vo(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Vs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vo(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vf(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Mf{static triangulate(t,e,i=2){return nf(t,e,i)}}class rs{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return rs.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];kl(t),Hl(i,t);let a=t.length;e.forEach(kl);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Hl(i,e[c]);const o=Mf.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function kl(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Hl(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class ha extends De{constructor(t=new Oo([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const u=t[o];a(u)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function a(o){const c=[],u=e.curveSegments!==void 0?e.curveSegments:12,l=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Sf;let S,M=!1,A,y,_,b;if(m){S=m.getSpacedPoints(l),M=!0,f=!1;const nt=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(l,nt),y=new U,_=new U,b=new U}f||(d=0,p=0,g=0,x=0);const R=o.extractPoints(u);let T=R.shape;const P=R.holes;!rs.isClockWise(T)&&(T=T.reverse());for(let nt=0,vt=P.length;nt<vt;nt++){const ft=P[nt];rs.isClockWise(ft)&&(P[nt]=ft.reverse())}function D(nt){const ft=10000000000000001e-36;let xt=nt[0];for(let ht=1;ht<=nt.length;ht++){const Ht=ht%nt.length,Ut=nt[Ht],Qt=Ut.x-xt.x,te=Ut.y-xt.y,ne=Qt*Qt+te*te,z=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(xt.x),Math.abs(xt.y)),It=ft*z*z;if(ne<=It){nt.splice(Ht,1),ht--;continue}xt=Ut}}D(T),P.forEach(D);const F=P.length,k=T;for(let nt=0;nt<F;nt++){const vt=P[nt];T=T.concat(vt)}function I(nt,vt,ft){return vt||me("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(vt,ft)}const O=T.length;function V(nt,vt,ft){let xt,ht,Ht;const Ut=nt.x-vt.x,Qt=nt.y-vt.y,te=ft.x-nt.x,ne=ft.y-nt.y,z=Ut*Ut+Qt*Qt,It=Ut*ne-Qt*te;if(Math.abs(It)>Number.EPSILON){const Bt=Math.sqrt(z),le=Math.sqrt(te*te+ne*ne),Mt=vt.x-Qt/Bt,Re=vt.y+Ut/Bt,Xt=ft.x-ne/le,Kt=ft.y+te/le,C=((Xt-Mt)*ne-(Kt-Re)*te)/(Ut*ne-Qt*te);xt=Mt+Ut*C-nt.x,ht=Re+Qt*C-nt.y;const E=xt*xt+ht*ht;if(E<=2)return new ut(xt,ht);Ht=Math.sqrt(E/2)}else{let Bt=!1;Ut>Number.EPSILON?te>Number.EPSILON&&(Bt=!0):Ut<-Number.EPSILON?te<-Number.EPSILON&&(Bt=!0):Math.sign(Qt)===Math.sign(ne)&&(Bt=!0),Bt?(xt=-Qt,ht=Ut,Ht=Math.sqrt(z)):(xt=Ut,ht=Qt,Ht=Math.sqrt(z/2))}return new ut(xt/Ht,ht/Ht)}const H=[];for(let nt=0,vt=k.length,ft=vt-1,xt=nt+1;nt<vt;nt++,ft++,xt++)ft===vt&&(ft=0),xt===vt&&(xt=0),H[nt]=V(k[nt],k[ft],k[xt]);const X=[];let ct,q=H.concat();for(let nt=0,vt=F;nt<vt;nt++){const ft=P[nt];ct=[];for(let xt=0,ht=ft.length,Ht=ht-1,Ut=xt+1;xt<ht;xt++,Ht++,Ut++)Ht===ht&&(Ht=0),Ut===ht&&(Ut=0),ct[xt]=V(ft[xt],ft[Ht],ft[Ut]);X.push(ct),q=q.concat(ct)}let J;if(d===0)J=rs.triangulateShape(k,P);else{const nt=[],vt=[];for(let ft=0;ft<d;ft++){const xt=ft/d,ht=p*Math.cos(xt*Math.PI/2),Ht=g*Math.sin(xt*Math.PI/2)+x;for(let Ut=0,Qt=k.length;Ut<Qt;Ut++){const te=I(k[Ut],H[Ut],Ht);Ct(te.x,te.y,-ht),xt===0&&nt.push(te)}for(let Ut=0,Qt=F;Ut<Qt;Ut++){const te=P[Ut];ct=X[Ut];const ne=[];for(let z=0,It=te.length;z<It;z++){const Bt=I(te[z],ct[z],Ht);Ct(Bt.x,Bt.y,-ht),xt===0&&ne.push(Bt)}xt===0&&vt.push(ne)}}J=rs.triangulateShape(nt,vt)}const B=J.length,Q=g+x;for(let nt=0;nt<O;nt++){const vt=f?I(T[nt],q[nt],Q):T[nt];M?(_.copy(A.normals[0]).multiplyScalar(vt.x),y.copy(A.binormals[0]).multiplyScalar(vt.y),b.copy(S[0]).add(_).add(y),Ct(b.x,b.y,b.z)):Ct(vt.x,vt.y,0)}for(let nt=1;nt<=l;nt++)for(let vt=0;vt<O;vt++){const ft=f?I(T[vt],q[vt],Q):T[vt];M?(_.copy(A.normals[nt]).multiplyScalar(ft.x),y.copy(A.binormals[nt]).multiplyScalar(ft.y),b.copy(S[nt]).add(_).add(y),Ct(b.x,b.y,b.z)):Ct(ft.x,ft.y,h/l*nt)}for(let nt=d-1;nt>=0;nt--){const vt=nt/d,ft=p*Math.cos(vt*Math.PI/2),xt=g*Math.sin(vt*Math.PI/2)+x;for(let ht=0,Ht=k.length;ht<Ht;ht++){const Ut=I(k[ht],H[ht],xt);Ct(Ut.x,Ut.y,h+ft)}for(let ht=0,Ht=P.length;ht<Ht;ht++){const Ut=P[ht];ct=X[ht];for(let Qt=0,te=Ut.length;Qt<te;Qt++){const ne=I(Ut[Qt],ct[Qt],xt);M?Ct(ne.x,ne.y+S[l-1].y,S[l-1].x+ft):Ct(ne.x,ne.y,h+ft)}}}tt(),it();function tt(){const nt=s.length/3;if(f){let vt=0,ft=O*vt;for(let xt=0;xt<B;xt++){const ht=J[xt];Gt(ht[2]+ft,ht[1]+ft,ht[0]+ft)}vt=l+d*2,ft=O*vt;for(let xt=0;xt<B;xt++){const ht=J[xt];Gt(ht[0]+ft,ht[1]+ft,ht[2]+ft)}}else{for(let vt=0;vt<B;vt++){const ft=J[vt];Gt(ft[2],ft[1],ft[0])}for(let vt=0;vt<B;vt++){const ft=J[vt];Gt(ft[0]+O*l,ft[1]+O*l,ft[2]+O*l)}}i.addGroup(nt,s.length/3-nt,0)}function it(){const nt=s.length/3;let vt=0;at(k,vt),vt+=k.length;for(let ft=0,xt=P.length;ft<xt;ft++){const ht=P[ft];at(ht,vt),vt+=ht.length}i.addGroup(nt,s.length/3-nt,1)}function at(nt,vt){let ft=nt.length;for(;--ft>=0;){const xt=ft;let ht=ft-1;ht<0&&(ht=nt.length-1);for(let Ht=0,Ut=l+d*2;Ht<Ut;Ht++){const Qt=O*Ht,te=O*(Ht+1),ne=vt+xt+Qt,z=vt+ht+Qt,It=vt+ht+te,Bt=vt+xt+te;ot(ne,z,It,Bt)}}}function Ct(nt,vt,ft){c.push(nt),c.push(vt),c.push(ft)}function Gt(nt,vt,ft){St(nt),St(vt),St(ft);const xt=s.length/3,ht=v.generateTopUV(i,s,xt-3,xt-2,xt-1);Zt(ht[0]),Zt(ht[1]),Zt(ht[2])}function ot(nt,vt,ft,xt){St(nt),St(vt),St(xt),St(vt),St(ft),St(xt);const ht=s.length/3,Ht=v.generateSideWallUV(i,s,ht-6,ht-3,ht-2,ht-1);Zt(Ht[0]),Zt(Ht[1]),Zt(Ht[3]),Zt(Ht[1]),Zt(Ht[2]),Zt(Ht[3])}function St(nt){s.push(c[nt*3+0]),s.push(c[nt*3+1]),s.push(c[nt*3+2])}function Zt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return yf(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];i.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ta[s.type]().fromJSON(s)),new ha(i,t.options)}}const Sf={generateTopUV:function(n,t,e,i,s){const r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],u=t[s*3],l=t[s*3+1];return[new ut(r,a),new ut(o,c),new ut(u,l)]},generateSideWallUV:function(n,t,e,i,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],u=t[i*3],l=t[i*3+1],h=t[i*3+2],f=t[s*3],p=t[s*3+1],g=t[s*3+2],x=t[r*3],d=t[r*3+1],m=t[r*3+2];return Math.abs(o-l)<Math.abs(a-u)?[new ut(a,1-c),new ut(u,1-h),new ut(f,1-g),new ut(x,1-m)]:[new ut(o,1-c),new ut(l,1-h),new ut(p,1-g),new ut(d,1-m)]}};function yf(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ln extends No{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ln(t.radius,t.detail)}}class Bo extends De{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],u=[],l=1/e,h=new U,f=new ut,p=new U,g=new U,x=new U;let d=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:d=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-d,p.z=m*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:d=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-d,p.z=m*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(g)}for(let v=0;v<=e;v++){const S=i+v*l*s,M=Math.sin(S),A=Math.cos(S);for(let y=0;y<=t.length-1;y++){h.x=t[y].x*M,h.y=t[y].y,h.z=t[y].x*A,a.push(h.x,h.y,h.z),f.x=v/e,f.y=y/(t.length-1),o.push(f.x,f.y);const _=c[3*y+0]*M,b=c[3*y+1],R=c[3*y+0]*A;u.push(_,b,R)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){const M=S+v*t.length,A=M,y=M+t.length,_=M+t.length+1,b=M+1;r.push(A,y,b),r.push(_,b,y)}this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("uv",new fe(o,2)),this.setAttribute("normal",new fe(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bo(t.points,t.segments,t.phiStart,t.phiLength)}}class Mn extends De{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),u=o+1,l=c+1,h=t/o,f=e/c,p=[],g=[],x=[],d=[];for(let m=0;m<l;m++){const v=m*f-a;for(let S=0;S<u;S++){const M=S*h-r;g.push(M,-v,0),x.push(0,0,1),d.push(S/o),d.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){const S=v+u*m,M=v+u*(m+1),A=v+1+u*(m+1),y=v+1+u*m;p.push(S,M,y),p.push(M,A,y)}this.setIndex(p),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ee extends De{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let u=0;const l=[],h=new U,f=new U,p=[],g=[],x=[],d=[];for(let m=0;m<=i;m++){const v=[],S=m/i,M=a+S*o,A=t*Math.cos(M),y=Math.sqrt(t*t-A*A);let _=0;m===0&&a===0?_=.5/e:m===i&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const R=b/e,T=s+R*r;h.x=-y*Math.cos(T),h.y=A,h.z=y*Math.sin(T),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),d.push(R+_,1-S),v.push(u++)}l.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){const S=l[m][v+1],M=l[m][v],A=l[m+1][v],y=l[m+1][v+1];(m!==0||a>0)&&p.push(S,M,y),(m!==i-1||c<Math.PI)&&p.push(M,A,y)}this.setIndex(p),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Wn extends De{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const c=[],u=[],l=[],h=[],f=new U,p=new U,g=new U;for(let x=0;x<=i;x++){const d=a+x/i*o;for(let m=0;m<=s;m++){const v=m/s*r;p.x=(t+e*Math.cos(d))*Math.cos(v),p.y=(t+e*Math.cos(d))*Math.sin(v),p.z=e*Math.sin(d),u.push(p.x,p.y,p.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),g.subVectors(p,f).normalize(),l.push(g.x,g.y,g.z),h.push(m/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let d=1;d<=s;d++){const m=(s+1)*x+d-1,v=(s+1)*(x-1)+d-1,S=(s+1)*(x-1)+d,M=(s+1)*x+d;c.push(m,v,M),c.push(v,S,M)}this.setIndex(c),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class zo extends De{constructor(t=new hu(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new U,c=new U,u=new ut;let l=new U;const h=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(p,2));function x(){for(let S=0;S<e;S++)d(S);d(r===!1?e:0),v(),m()}function d(S){l=t.getPointAt(S/e,l);const M=a.normals[S],A=a.binormals[S];for(let y=0;y<=s;y++){const _=y/s*Math.PI*2,b=Math.sin(_),R=-Math.cos(_);c.x=R*M.x+b*A.x,c.y=R*M.y+b*A.y,c.z=R*M.z+b*A.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=l.x+i*c.x,o.y=l.y+i*c.y,o.z=l.z+i*c.z,h.push(o.x,o.y,o.z)}}function m(){for(let S=1;S<=e;S++)for(let M=1;M<=s;M++){const A=(s+1)*(S-1)+(M-1),y=(s+1)*S+(M-1),_=(s+1)*S+M,b=(s+1)*(S-1)+M;g.push(A,y,b),g.push(y,_,b)}}function v(){for(let S=0;S<=e;S++)for(let M=0;M<=s;M++)u.x=S/e,u.y=M/s,p.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new zo(new ta[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function cs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(Vl(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Vl(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function je(n){const t={};for(let e=0;e<n.length;e++){const i=cs(n[e]);for(const s in i)t[s]=i[s]}return t}function Vl(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function bf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function _u(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const Ws={clone:cs,merge:je};var Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rn extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=Tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=bf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[i].value=new se().fromArray(s.value);break;case"m4":this.uniforms[i].value=new $t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class xu extends rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ci extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wl extends pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class wf extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Af extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Dr={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Xl(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Xl(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Xl(n){try{const t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Rf{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,c;const u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,h){return u.push(l,h),this},this.removeHandler=function(l){const h=u.indexOf(l);return h!==-1&&u.splice(h,2),this},this.getHandler=function(l){for(let h=0,f=u.length;h<f;h+=2){const p=u[h],g=u[h+1];if(p.global&&(p.lastIndex=0),p.test(l))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Cf=new Rf;class vu{constructor(t){this.manager=t!==void 0?t:Cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}vu.DEFAULT_MATERIAL_NAME="__DEFAULT";class Go extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Pf extends Go{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const ja=new $t,ql=new U,Yl=new U;class Mu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;ql.setFromMatrixPosition(t.matrixWorld),e.position.copy(ql),Yl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ja.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ja,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===2001||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),e.multiply(ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Lr=new U,Ir=new ri,Bn=new U;class Su extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Lr,Ir,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Ir,Bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){const s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Lr,Ir,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Ir,Bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const ui=new U,Zl=new ut,Kl=new ut;class xn extends Su{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,Zl,Kl),e.subVectors(Kl,Zl)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ns*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/u,s*=a.width/c,i*=a.height/u}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Df extends Mu{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}}class Jl extends Go{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Df}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class ko extends Su{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Lf extends Mu{constructor(){super(new ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class If extends Go{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Lf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const to=new WeakMap;class Nf extends vu{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&jt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&jt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Dr.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(u=>{to.has(a)===!0?(s&&s(to.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(u),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(t,o).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(u){return Dr.add(`image-bitmap:${t}`,u),e&&e(u),r.manager.itemEnd(t),u}).catch(function(u){s&&s(u),to.set(c,u),Dr.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Dr.add(`image-bitmap:${t}`,c),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ji=-90,ts=1;class Ho extends en{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xn(ji,ts,t,e);s.layers=this.layers,this.add(s);const r=new xn(ji,ts,t,e);r.layers=this.layers,this.add(r);const a=new xn(ji,ts,t,e);a.layers=this.layers,this.add(a);const o=new xn(ji,ts,t,e);o.layers=this.layers,this.add(o);const c=new xn(ji,ts,t,e);c.layers=this.layers,this.add(c);const u=new xn(ji,ts,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(const u of e)this.remove(u);if(t===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,u,l]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(h,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ff extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Uf{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Of.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Of(){this._document.hidden===!1&&this.reset()}const $l=new $t;class Bf{constructor(t,e,i=0,s=1/0){this.ray=new Lo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Do,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):me("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $l.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($l),this}intersectObject(t,e=!0,i=[]){return Mo(t,this,i,e),i.sort(Ql),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Mo(t[s],this,i,e);return i.sort(Ql),i}}function Ql(n,t){return n.distance-t.distance}function Mo(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Mo(r[a],t,e,!0)}}const Jo=class Jo{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){const r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Jo.prototype.isMatrix2=!0;let jl=Jo;function tc(n,t,e,i){const s=zf(i);switch(e){case 1021:return n*t;case 1028:return n*t/s.components*s.byteLength;case 1029:return n*t/s.components*s.byteLength;case 1030:return n*t*2/s.components*s.byteLength;case 1031:return n*t*2/s.components*s.byteLength;case 1022:return n*t*3/s.components*s.byteLength;case 1023:return n*t*4/s.components*s.byteLength;case 1033:return n*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zf(n){switch(n){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wo}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yu(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Gf(n){const t=new WeakMap;function e(c,u){const l=c.array,h=c.usage,f=l.byteLength,p=n.createBuffer();n.bindBuffer(u,p),n.bufferData(u,l,h),c.onUploadCallback();let g;if(l instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=n.HALF_FLOAT;else if(l instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=n.SHORT;else if(l instanceof Uint32Array)g=n.UNSIGNED_INT;else if(l instanceof Int32Array)g=n.INT;else if(l instanceof Int8Array)g=n.BYTE;else if(l instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,u,l){const h=u.array,f=u.updateRanges;if(n.bindBuffer(l,c),f.length===0)n.bufferSubData(l,0,h);else{f.sort(s);let p=0;for(let g=1;g<f.length;g++){const x=f[p],d=f[g];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++p,f[p]=d)}f.length=p+1;for(let g=0,x=f.length;g<x;g++){const d=f[g];n.bufferSubData(l,d.start*h.BYTES_PER_ELEMENT,h,d.start,d.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(c,u){return c.start-u.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=t.get(c);u&&(n.deleteBuffer(u.buffer),t.delete(c))}function o(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const l=t.get(c);if(l===void 0)t.set(c,e(c,u));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,c,u),l.version=c.version}}return{get:r,remove:a,update:o}}var kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hf=`#ifdef USE_ALPHAHASH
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
#endif`,Vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yf=`#ifdef USE_AOMAP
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
#endif`,Zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kf=`#ifdef USE_BATCHING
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
#endif`,Jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,td=`#ifdef USE_IRIDESCENCE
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
#endif`,ed=`#ifdef USE_BUMPMAP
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
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ad=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,od=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ld=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ud=`#define PI 3.141592653589793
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
} // validated`,hd=`vec3 transformedNormal = objectNormal;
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
#endif`,fd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,md=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",_d=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xd=`#ifdef USE_ENVMAP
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
#endif`,vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Md=`#ifdef USE_ENVMAP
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
#endif`,Sd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yd=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ed=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Td=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ad=`#ifdef USE_GRADIENTMAP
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
}`,Rd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ld=`#ifdef USE_ANISOTROPY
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
#endif`,Id=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Od=`PhysicalMaterial material;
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
#endif`,Bd=`uniform sampler2D dfgLUT;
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
}`,zd=`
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
#endif`,Gd=`#if defined( RE_IndirectDiffuse )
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
#endif`,kd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jd=`#if defined( USE_POINTS_UV )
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
#endif`,$d=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tp=`#if defined( USE_MORPHCOLORS )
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
#endif`,ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`#ifdef USE_MORPHTARGETS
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
#endif`,ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cp=`#ifdef USE_NORMALMAP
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
#endif`,up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tp=`float getShadowMask() {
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
}`,wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,Rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Np=`#ifdef USE_TRANSMISSION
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
#endif`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kp=`uniform sampler2D t2D;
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`uniform float backgroundBlurriness;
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`#include <common>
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
}`,Yp=`#if DEPTH_PACKING == 3200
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
}`,Zp=`#define DISTANCE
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
}`,Kp=`#define DISTANCE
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`uniform float scale;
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
}`,jp=`uniform vec3 diffuse;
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
}`,t0=`#include <common>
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
}`,e0=`uniform vec3 diffuse;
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define MATCAP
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
}`,r0=`#define MATCAP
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
}`,a0=`#define NORMAL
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
}`,o0=`#define NORMAL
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
}`,l0=`#define PHONG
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
}`,c0=`#define PHONG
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
}`,u0=`#define STANDARD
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
}`,h0=`#define STANDARD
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
}`,f0=`#define TOON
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
}`,d0=`#define TOON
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
}`,p0=`uniform float size;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,x0=`uniform float rotation;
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
}`,v0=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:kf,alphahash_pars_fragment:Hf,alphamap_fragment:Vf,alphamap_pars_fragment:Wf,alphatest_fragment:Xf,alphatest_pars_fragment:qf,aomap_fragment:Yf,aomap_pars_fragment:Zf,batching_pars_vertex:Kf,batching_vertex:Jf,begin_vertex:$f,beginnormal_vertex:Qf,bsdfs:jf,iridescence_fragment:td,bumpmap_pars_fragment:ed,clipping_planes_fragment:nd,clipping_planes_pars_fragment:id,clipping_planes_pars_vertex:sd,clipping_planes_vertex:rd,color_fragment:ad,color_pars_fragment:od,color_pars_vertex:ld,color_vertex:cd,common:ud,defaultnormal_vertex:hd,displacementmap_pars_vertex:fd,displacementmap_vertex:dd,emissivemap_fragment:pd,emissivemap_pars_fragment:md,colorspace_fragment:gd,colorspace_pars_fragment:_d,envmap_fragment:xd,envmap_common_pars_fragment:vd,envmap_pars_fragment:Md,envmap_pars_vertex:Sd,envmap_physical_pars_fragment:Ld,envmap_vertex:yd,fog_vertex:bd,fog_pars_vertex:Ed,fog_fragment:Td,fog_pars_fragment:wd,gradientmap_pars_fragment:Ad,lightmap_pars_fragment:Rd,lights_lambert_fragment:Cd,lights_lambert_pars_fragment:Pd,lights_pars_begin:Dd,lights_toon_fragment:Id,lights_toon_pars_fragment:Nd,lights_phong_fragment:Fd,lights_phong_pars_fragment:Ud,lights_physical_fragment:Od,lights_physical_pars_fragment:Bd,lights_fragment_begin:zd,lights_fragment_maps:Gd,lights_fragment_end:kd,lightprobes_pars_fragment:Hd,logdepthbuf_fragment:Vd,logdepthbuf_pars_fragment:Wd,logdepthbuf_pars_vertex:Xd,logdepthbuf_vertex:qd,map_fragment:Yd,map_pars_fragment:Zd,map_particle_fragment:Kd,map_particle_pars_fragment:Jd,metalnessmap_fragment:$d,metalnessmap_pars_fragment:Qd,morphinstance_vertex:jd,morphcolor_vertex:tp,morphnormal_vertex:ep,morphtarget_pars_vertex:np,morphtarget_vertex:ip,normal_fragment_begin:sp,normal_fragment_maps:rp,normal_pars_fragment:ap,normal_pars_vertex:op,normal_vertex:lp,normalmap_pars_fragment:cp,clearcoat_normal_fragment_begin:up,clearcoat_normal_fragment_maps:hp,clearcoat_pars_fragment:fp,iridescence_pars_fragment:dp,opaque_fragment:pp,packing:mp,premultiplied_alpha_fragment:gp,project_vertex:_p,dithering_fragment:xp,dithering_pars_fragment:vp,roughnessmap_fragment:Mp,roughnessmap_pars_fragment:Sp,shadowmap_pars_fragment:yp,shadowmap_pars_vertex:bp,shadowmap_vertex:Ep,shadowmask_pars_fragment:Tp,skinbase_vertex:wp,skinning_pars_vertex:Ap,skinning_vertex:Rp,skinnormal_vertex:Cp,specularmap_fragment:Pp,specularmap_pars_fragment:Dp,tonemapping_fragment:Lp,tonemapping_pars_fragment:Ip,transmission_fragment:Np,transmission_pars_fragment:Fp,uv_pars_fragment:Up,uv_pars_vertex:Op,uv_vertex:Bp,worldpos_vertex:zp,background_vert:Gp,background_frag:kp,backgroundCube_vert:Hp,backgroundCube_frag:Vp,cube_vert:Wp,cube_frag:Xp,depth_vert:qp,depth_frag:Yp,distance_vert:Zp,distance_frag:Kp,equirect_vert:Jp,equirect_frag:$p,linedashed_vert:Qp,linedashed_frag:jp,meshbasic_vert:t0,meshbasic_frag:e0,meshlambert_vert:n0,meshlambert_frag:i0,meshmatcap_vert:s0,meshmatcap_frag:r0,meshnormal_vert:a0,meshnormal_frag:o0,meshphong_vert:l0,meshphong_frag:c0,meshphysical_vert:u0,meshphysical_frag:h0,meshtoon_vert:f0,meshtoon_frag:d0,points_vert:p0,points_frag:m0,shadow_vert:g0,shadow_frag:_0,sprite_vert:x0,sprite_frag:v0};class Vo extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ru(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=e;const a=new Se(s,r),o=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new Ho(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class bu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ho(1,10,null),this._boxMesh=new Se(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===301||t.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=nc(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ec(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ec(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ea(n,t,e){return new Vo(n,{minFilter:1008,generateMipmaps:t,type:1016,colorSpace:Zr,depthBuffer:e})}function fs(n,t,e){return new rn({name:n,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ec(n){return fs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nc(n){return fs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const M0=256,ic=256,S0=512;class y0{constructor(t){this._cubeMapGenerator=new bu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Qr(6/r),16),M0),o=Math.min(2*a,ic),c=2/o,u=2/a,l=Math.max(Math.sqrt(Math.max(r*r-u*u/3-c*c/6,0)),.25*u);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ea(a,!1,!1),i.texture.minFilter=1006);const h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=b0());const f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(l*l),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*l/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===301||t.mapping===302?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Qr(s),ic),S0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ea(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function b0(){return fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Nt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},kn={basic:{uniforms:je([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:je([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:je([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:je([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:je([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:je([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:je([Nt.points,Nt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:je([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:je([Nt.common,Nt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:je([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:je([Nt.sprite,Nt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:je([Nt.common,Nt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:je([Nt.lights,Nt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};kn.physical={uniforms:je([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const Nr={r:0,b:0,g:0},E0=new $t,Eu=new se;Eu.set(-1,0,0,0,1,0,0,0,1);function T0(n,t,e,i,s,r){const a=new Wt(0);let o=s===!0?0:1,c,u,l=null,h=0,f=null,p=new WeakMap,g=null;function x(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){const _=y.mapping;(_===301||_===302||_===303||_===304)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=d(A):y=t.get(y)}return y}function d(A){const y=A.background;let _=p.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(A,_));const b=A.backgroundBlurriness;if(_.texture!==y||_.version!==y.pmremVersion||_.blurriness!==b){const R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new y0(n)),_.renderTarget=g.fromTexture(y,b,_.renderTarget),_.texture!==y&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),y.addEventListener("dispose",_.onTextureDispose),_.texture=y),_.version=y.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function m(A){let y=!1;const _=x(A);_===null?S(a,o):_&&_.isColor&&(S(_,1),y=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(A,y){const _=x(y);_&&_.isCubeTexture?(u===void 0&&(u=new Se(new Pn(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:cs(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(E0.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Eu),u.material.toneMapped=pe.getTransfer(_.colorSpace)!==ve,(l!==_||h!==_.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,l=_,h=_.version,f=n.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Se(new Mn(2,2),new rn({name:"BackgroundMaterial",uniforms:cs(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=pe.getTransfer(_.colorSpace)!==ve,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(l!==_||h!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,l=_,h=_.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function S(A,y){A.getRGB(Nr,_u(n)),e.buffers.color.setClear(Nr.r,Nr.g,Nr.b,y,r)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,y=1){a.set(A),o=y,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,S(a,o)},render:m,addToRenderList:v,dispose:M}}function w0(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(P,L,D,F,k){let I=!1;const O=h(P,F,D,L);r!==O&&(r=O,u(r.object)),I=p(P,F,D,k),I&&g(P,F,D,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,M(P,L,D,F),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return n.createVertexArray()}function u(P){return n.bindVertexArray(P)}function l(P){return n.deleteVertexArray(P)}function h(P,L,D,F){const k=F.wireframe===!0;let I=i[L.id];I===void 0&&(I={},i[L.id]=I);const O=P.isInstancedMesh===!0?P.id:0;let V=I[O];V===void 0&&(V={},I[O]=V);let H=V[D.id];H===void 0&&(H={},V[D.id]=H);let X=H[k];return X===void 0&&(X=f(c()),H[k]=X),X}function f(P){const L=[],D=[],F=[];for(let k=0;k<e;k++)L[k]=0,D[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:F,object:P,attributes:{},index:null}}function p(P,L,D,F){const k=r.attributes,I=L.attributes;let O=0;const V=D.getAttributes();for(const H in V)if(V[H].location>=0){const ct=k[H];let q=I[H];if(q===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),ct===void 0||ct.attribute!==q||q&&ct.data!==q.data)return!0;O++}return r.attributesNum!==O||r.index!==F}function g(P,L,D,F){const k={},I=L.attributes;let O=0;const V=D.getAttributes();for(const H in V)if(V[H].location>=0){let ct=I[H];ct===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(ct=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(ct=P.instanceColor));const q={};q.attribute=ct,ct&&ct.data&&(q.data=ct.data),k[H]=q,O++}r.attributes=k,r.attributesNum=O,r.index=F}function x(){const P=r.newAttributes;for(let L=0,D=P.length;L<D;L++)P[L]=0}function d(P){m(P,0)}function m(P,L){const D=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;D[P]=1,F[P]===0&&(n.enableVertexAttribArray(P),F[P]=1),k[P]!==L&&(n.vertexAttribDivisor(P,L),k[P]=L)}function v(){const P=r.newAttributes,L=r.enabledAttributes;for(let D=0,F=L.length;D<F;D++)L[D]!==P[D]&&(n.disableVertexAttribArray(D),L[D]=0)}function S(P,L,D,F,k,I,O){O===!0?n.vertexAttribIPointer(P,L,D,k,I):n.vertexAttribPointer(P,L,D,F,k,I)}function M(P,L,D,F){x();const k=F.attributes,I=D.getAttributes(),O=L.defaultAttributeValues;for(const V in I){const H=I[V];if(H.location>=0){let X=k[V];if(X===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),X!==void 0){const ct=X.normalized,q=X.itemSize,J=t.get(X);if(J===void 0)continue;const B=J.buffer,Q=J.type,tt=J.bytesPerElement,it=Q===n.INT||Q===n.UNSIGNED_INT||X.gpuType===1013;if(X.isInterleavedBufferAttribute){const at=X.data,Ct=at.isInterleavedBuffer===!0?at.stride:at.itemSize,Gt=X.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let ot=0;ot<H.locationSize;ot++)m(H.location+ot,at.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ot=0;ot<H.locationSize;ot++)d(H.location+ot);n.bindBuffer(n.ARRAY_BUFFER,B);for(let ot=0;ot<H.locationSize;ot++)S(H.location+ot,q/H.locationSize,Q,ct,Ct*tt,(Gt+q/H.locationSize*ot)*tt,it)}else{if(X.isInstancedBufferAttribute){for(let at=0;at<H.locationSize;at++)m(H.location+at,X.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let at=0;at<H.locationSize;at++)d(H.location+at);n.bindBuffer(n.ARRAY_BUFFER,B);for(let at=0;at<H.locationSize;at++)S(H.location+at,q/H.locationSize,Q,ct,q*tt,q/H.locationSize*at*tt,it)}}else if(O!==void 0){const ct=O[V];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(H.location,ct);break;case 3:n.vertexAttrib3fv(H.location,ct);break;case 4:n.vertexAttrib4fv(H.location,ct);break;default:n.vertexAttrib1fv(H.location,ct)}}}}v()}function A(){R();for(const P in i){const L=i[P];for(const D in L){const F=L[D];for(const k in F){const I=F[k];for(const O in I)l(I[O].object),delete I[O];delete F[k]}}delete i[P]}}function y(P){if(i[P.id]===void 0)return;const L=i[P.id];for(const D in L){const F=L[D];for(const k in F){const I=F[k];for(const O in I)l(I[O].object),delete I[O];delete F[k]}}delete i[P.id]}function _(P){for(const L in i){const D=i[L];for(const F in D){const k=D[F];if(k[P.id]===void 0)continue;const I=k[P.id];for(const O in I)l(I[O].object),delete I[O];delete k[P.id]}}}function b(P){for(const L in i){const D=i[L],F=P.isInstancedMesh===!0?P.id:0,k=D[F];if(k!==void 0){for(const I in k){const O=k[I];for(const V in O)l(O[V].object),delete O[V];delete k[I]}delete D[F],Object.keys(D).length===0&&delete i[L]}}}function R(){T(),a=!0,r!==s&&(r=s,u(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:d,disableUnusedAttributes:v}}function A0(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function a(c,u,l){l!==0&&(n.drawArraysInstanced(i,c,u,l),e.update(u,i,l))}function o(c,u,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,l);let f=0;for(let p=0;p<l;p++)f+=u[p];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function R0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==1023&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const b=_===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==1009&&_!==1015&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const l=c(u);l!==u&&(jt("WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:A,samples:y}}function C0(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new hi,o=new se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=l(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,x=h.clipIntersection,d=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!d)r?l(null):u();else{const v=r?0:i,S=v*4;let M=m.clippingState||null;c.value=M,M=l(g,f,S,p);for(let A=0;A!==S;++A)M[A]=e[A];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(h,f,p,g){const x=h!==null?h.length:0;let d=null;if(x!==0){if(d=c.value,g!==!0||d===null){const m=p+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let S=0,M=p;S!==x;++S,M+=4)a.copy(h[S]).applyMatrix4(v,o),a.normal.toArray(d,M),d[M+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}const sc=256,P0=3,D0=20,Tu=256,wu=16,L0=3,I0=new U,N0=new Wt;class na{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=I0}=r,c=this._renderer;this._setSize(a);const u=this._allocateTarget(),l=this._getSourceTarget(!0);e>0&&(l.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(N0));const d=new Ho(i,s,l);return d.position.copy(o),d.update(c,t),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=g,t.background=x,e>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(sc,Qr(t))}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?sc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=ea(t,!1,!1),i=Math.log2(t)-P0;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ea(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=F0(),this._integrationMaterial=U0());const e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wu);for(let a=0;a<=i;a++){const o=na.lodToRoughness(a,i);if(a>i-L0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(Tu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=O0());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}}function F0(){return fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tu}u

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
	`)}function U0(){return fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wu}},`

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
	`)}function O0(){return fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${D0}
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
	`)}function B0(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){const p=f.mapping;if(p===303||p===304)if(t.has(f)){const g=t.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const x=new Vo(g.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",u),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,g=p===303||p===304,x=p===301||p===302;if(g||x){let d=e.get(f);const m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new na(n)),d=g?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{const v=f.image;return g&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new na(n)),d=g?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",l),d.texture):null}}}return f}function o(f,p){return p===303?f.mapping=301:p===304&&(f.mapping=302),f}function c(f){let p=0;const g=6;for(let x=0;x<g;x++)f[x]!==void 0&&p++;return p===g}function u(f){const p=f.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function l(f){const p=f.target;p.removeEventListener("dispose",l);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function z0(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&ii("WebGLRenderer: "+i+" extension not supported."),s}}}function G0(n,t,e,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(const d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function u(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function l(g){const x=g.attributes;for(const d in x)t.update(x[d],n.ARRAY_BUFFER)}function h(g){const x=g.index,d=g.attributes.position;let m=0;if(d===void 0)return;const v=x!==null?x.count:d.count-1,S=d.count>=65535?tu:jc,M=new S(Math.ceil(v/3)*6,1),A=M.array;if(x!==null){const _=x.array;m=x.version;for(let b=0,R=0;b<v;b+=3){const T=_[b+0],P=_[b+1],L=_[b+2];A[R++]=T,A[R++]=P,A[R++]=P,A[R++]=L,A[R++]=L,A[R++]=T}}else{m=d.version;for(let _=0,b=0;_<v;_+=3){const R=_+0,T=_+1,P=_+2;A[b++]=R,A[b++]=T,A[b++]=T,A[b++]=P,A[b++]=P,A[b++]=R}}M.version=m;const y=r.get(g);y&&t.remove(y),r.set(g,M)}function f(g){const x=r.get(g);if(x){const d=g.index;d!==null&&x.version<d.version&&h(g)}else h(g);return r.get(g)}function p(){for(const g in s){const x=s[g].deref();x!==void 0&&c(x)}}return{get:u,update:l,getWireframeAttribute:f,dispose:p}}function k0(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*a),e.update(f,i,1)}function u(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,h*a,p),e.update(f,i,p))}function l(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let x=0;for(let d=0;d<p;d++)x+=f[d];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=l}function H0(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:me("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function V0(n,t,e){const i=new WeakMap,s=new Ce;function r(a,o,c){const u=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=l!==void 0?l.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let R=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let S=0;p===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const y=new Float32Array(M*A*4*h),_=new $c(y,M,A,h);_.type=1015,_.needsUpdate=!0;const b=S*4;for(let T=0;T<h;T++){const P=d[T],L=m[T],D=v[T],F=M*A*4*T;for(let k=0;k<P.count;k++){const I=k*b;p===!0&&(s.fromBufferAttribute(P,k),y[F+I+0]=s.x,y[F+I+1]=s.y,y[F+I+2]=s.z,y[F+I+3]=0),g===!0&&(s.fromBufferAttribute(L,k),y[F+I+4]=s.x,y[F+I+5]=s.y,y[F+I+6]=s.z,y[F+I+7]=0),x===!0&&(s.fromBufferAttribute(D,k),y[F+I+8]=s.x,y[F+I+9]=s.y,y[F+I+10]=s.z,y[F+I+11]=D.itemSize===4?s.w:1)}}f={count:h,texture:_,size:new ut(M,A)},i.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<u.length;x++)p+=u[x];const g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",u)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function W0(n,t,e,i,s){let r=new WeakMap;function a(u){const l=s.render.frame,h=u.geometry,f=t.get(u,h);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==l&&(e.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,l))),u.isSkinnedMesh){const p=u.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return f}function o(){r=new WeakMap}function c(u){const l=u.target;l.removeEventListener("dispose",c),i.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:o}}const X0={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function q0(n,t,e,i,s,r){const a=new tn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,u=null;const l=new De;l.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new fe([0,2,0,0,2,0],2));const h=new xu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Se(l,h),p=new ko(-1,1,1,-1,0,1);let g=null,x=null,d=!1,m,v=null,S=[],M=!1,A=performance.now();this.setSize=function(y,_){a.setSize(y,_),o!==null&&o.setSize(y,_),c!==null&&c.setSize(y,_);for(let b=0;b<S.length;b++){const R=S[b];R.setSize&&R.setSize(y,_)}},this.setEffects=function(y){S=y,M=S.length>0&&S[0].isRenderPass===!0;const _=a.width,b=a.height;S.length>0&&o===null&&(o=new tn(_,b,{type:1016,depthBuffer:!1,stencilBuffer:!1}),c=new tn(_,b,{type:1016,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&S.some(T=>T.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&u===null&&(u=new os(_,b),r===!0&&(u.format=1027,u.type=1020)),a.dispose(),a.depthTexture=R?u:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let T=0;T<S.length;T++){const P=S[T];P.setSize&&P.setSize(_,b),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(u)}},this.begin=function(y,_){if(d||y.toneMapping===0&&S.length===0)return!1;if(v=_,_!==null){const b=_.width,R=_.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return M===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=0,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=m,d=!0;const _=performance.now(),b=(_-A)/1e3;A=_;let R=a,T=o;for(let P=0;P<S.length;P++){const L=S[P];L.enabled!==!1&&(L.render(y,T,R,b),L.needsSwap!==!1&&(R=T,T=T===o?c:o))}if(g!==y.outputColorSpace||x!==y.toneMapping){g=y.outputColorSpace,x=y.toneMapping,h.defines={},pe.getTransfer(g)===ve&&(h.defines.SRGB_TRANSFER="");const P=X0[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(v),y.render(f,p),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),l.dispose(),h.dispose()}}const Au=new qe,Ru=new os(1,1),Cu=new au(1),Pu=new $c,Du=new Th,Lu=new ru,rc=[],ac=[],oc=new Float32Array(16),lc=new Float32Array(9),cc=new Float32Array(4);function ds(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=rc[s];if(r===void 0&&(r=new Float32Array(s),rc[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function fa(n,t){let e=ac[t];e===void 0&&(e=new Int32Array(t),ac[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Y0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Z0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),Ve(e,t)}}function K0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),Ve(e,t)}}function J0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),Ve(e,t)}}function $0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;cc.set(i),n.uniformMatrix2fv(this.addr,!1,cc),Ve(e,i)}}function Q0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;lc.set(i),n.uniformMatrix3fv(this.addr,!1,lc),Ve(e,i)}}function j0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;oc.set(i),n.uniformMatrix4fv(this.addr,!1,oc),Ve(e,i)}}function tm(n,t){const e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function em(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),Ve(e,t)}}function nm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),Ve(e,t)}}function im(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),Ve(e,t)}}function sm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function rm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),Ve(e,t)}}function am(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),Ve(e,t)}}function om(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),Ve(e,t)}}function da(n){return n.version===0&&(n.compareFunction=519,n.needsUpdate=!0),n}function lm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=da(Ru):r=Au,e.setTexture2D(t||r,s)}function cm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Du,s)}function um(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=da(Cu):r=Lu,e.setTextureCube(t||r,s)}function hm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Pu,s)}function fm(n){switch(n){case 5126:return Y0;case 35664:return Z0;case 35665:return K0;case 35666:return J0;case 35674:return $0;case 35675:return Q0;case 35676:return j0;case 5124:case 35670:return tm;case 35667:case 35671:return em;case 35668:case 35672:return nm;case 35669:case 35673:return im;case 5125:return sm;case 36294:return rm;case 36295:return am;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return cm;case 35680:case 36300:case 36308:case 36293:return um;case 36289:case 36303:case 36311:case 36292:return hm}}function dm(n,t){n.uniform1fv(this.addr,t)}function pm(n,t){const e=ds(t,this.size,2);n.uniform2fv(this.addr,e)}function mm(n,t){const e=ds(t,this.size,3);n.uniform3fv(this.addr,e)}function gm(n,t){const e=ds(t,this.size,4);n.uniform4fv(this.addr,e)}function _m(n,t){const e=ds(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function xm(n,t){const e=ds(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function vm(n,t){const e=ds(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Mm(n,t){n.uniform1iv(this.addr,t)}function Sm(n,t){n.uniform2iv(this.addr,t)}function ym(n,t){n.uniform3iv(this.addr,t)}function bm(n,t){n.uniform4iv(this.addr,t)}function Em(n,t){n.uniform1uiv(this.addr,t)}function Tm(n,t){n.uniform2uiv(this.addr,t)}function wm(n,t){n.uniform3uiv(this.addr,t)}function Am(n,t){n.uniform4uiv(this.addr,t)}function Rm(n,t,e){const i=this.cache,s=t.length,r=fa(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=da(Ru):a=Au;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Cm(n,t,e){const i=this.cache,s=t.length,r=fa(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Du,r[a])}function Pm(n,t,e){const i=this.cache,s=t.length,r=fa(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=da(Cu):a=Lu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Dm(n,t,e){const i=this.cache,s=t.length,r=fa(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Pu,r[a])}function Lm(n){switch(n){case 5126:return dm;case 35664:return pm;case 35665:return mm;case 35666:return gm;case 35674:return _m;case 35675:return xm;case 35676:return vm;case 5124:case 35670:return Mm;case 35667:case 35671:return Sm;case 35668:case 35672:return ym;case 35669:case 35673:return bm;case 5125:return Em;case 36294:return Tm;case 36295:return wm;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return Rm;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Pm;case 36289:case 36303:case 36311:case 36292:return Dm}}class Im{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=fm(e.type)}}class Nm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lm(e.type)}}class Fm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const eo=/(\w+)(\])?(\[|\.)?/g;function uc(n,t){n.seq.push(t),n.map[t.id]=t}function Um(n,t,e){const i=n.name,s=i.length;for(eo.lastIndex=0;;){const r=eo.exec(i),a=eo.lastIndex;let o=r[1];const c=r[2]==="]",u=r[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===s){uc(e,u===void 0?new Im(o,n,t):new Nm(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Fm(o),uc(e,h)),e=h}}}class Vr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Um(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function hc(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Om=37297;let Bm=0;function zm(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const fc=new se;function Gm(n){pe._getMatrix(fc,pe.workingColorSpace,n);const t=`mat3( ${fc.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(n)){case Kr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function dc(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+zm(n.getShaderSource(t),o)}else return r}function km(n,t){const e=Gm(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Hm={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function Vm(n,t){const e=Hm[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fr=new U;function Wm(){pe.getLuminanceCoefficients(Fr);const n=Fr.x.toFixed(4),t=Fr.y.toFixed(4),e=Fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function qm(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ym(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ds(n){return n!==""}function pc(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function So(n){return n.replace(Zm,Km)}function Km(n,t){const e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return So(e)}const Jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gc(n){return n.replace(Jm,$m)}function $m(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _c(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}const Qm={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function jm(n){return Qm[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const tg={302:"ENVMAP_MODE_REFRACTION"};function eg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":tg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ng={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function ig(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ng[n.combine]||"ENVMAP_BLENDING_NONE"}function sg(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=jm(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=eg(e),h=ig(e),f=Xm(e),p=qm(r),g=s.createProgram();let x,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ds).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ds).join(`
`),d.length>0&&(d+=`
`)):(x=[_c(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),d=[_c(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?ue.tonemapping_pars_fragment:"",e.toneMapping!==0?Vm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,km("linearToOutputTexel",e.outputColorSpace),Wm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ds).join(`
`)),a=So(a),a=pc(a,e),a=mc(a,e),o=So(o),o=pc(o,e),o=mc(o,e),a=gc(a),o=gc(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=m+x+a,S=m+d+o,M=hc(s,s.VERTEX_SHADER,v),A=hc(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(T){if(n.debug.checkShaderErrors){const P=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(A)||"",F=P.trim(),k=L.trim(),I=D.trim();let O=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,A);else{const H=dc(s,M,"vertex"),X=dc(s,A,"fragment");me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+H+`
`+X)}else F!==""?jt("WebGLProgram: Program Info Log:",F):(k===""||I==="")&&(V=!1);V&&(T.diagnostics={runnable:O,programLog:F,vertexShader:{log:k,prefix:x},fragmentShader:{log:I,prefix:d}})}s.deleteShader(M),s.deleteShader(A),_=new Vr(s,g),b=Ym(s,g)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,Om)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bm++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}let rg=0;class ag{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new og(t),e.set(t,i)),i}}class og{constructor(t){this.id=rg++,this.code=t,this.usedTimes=0}}function lg(n){return n===1030||n===37490||n===36285}function cg(n,t,e,i,s,r){const a=new Do,o=new ag,c=new Set,u=[],l=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,b,R,T,P,L){const D=T.fog,F=P.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=t.get(_.envMap||k,I),V=f[_.type];let H=i.precision;_.precision!==null&&(H=i.getMaxPrecision(_.precision),H!==_.precision&&jt("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));const X=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ct=X!==void 0?X.length:0;let q=0;F.morphAttributes.position!==void 0&&(q=1),F.morphAttributes.normal!==void 0&&(q=2),F.morphAttributes.color!==void 0&&(q=3);let J,B,Q,tt;if(V){const Pt=kn[V];J=Pt.vertexShader,B=Pt.fragmentShader}else{J=_.vertexShader,B=_.fragmentShader;const Pt=o.getVertexShaderStage(_),ie=o.getFragmentShaderStage(_);o.update(_,Pt,ie),Q=Pt.id,tt=ie.id}const it=n.getRenderTarget(),at=n.state.buffers.depth.getReversed(),Ct=P.isInstancedMesh===!0,Gt=P.isBatchedMesh===!0,ot=!!_.map,St=!!_.matcap,Zt=!!O,nt=Zt&&O.isPMREMTexture===!0,vt=!!_.aoMap,ft=!!_.lightMap,xt=!!_.bumpMap&&_.wireframe===!1,ht=!!_.normalMap,Ht=!!_.displacementMap,Ut=!!_.emissiveMap,Qt=!!_.metalnessMap,te=!!_.roughnessMap,ne=_.anisotropy>0,z=_.clearcoat>0,It=_.diffuseRoughness>0,Bt=_.dispersion>0,le=_.retroreflectivity>0,Mt=_.iridescence>0,Re=_.sheen>0,Xt=_.transmission>0,Kt=ne&&!!_.anisotropyMap,C=z&&!!_.clearcoatMap,E=z&&!!_.clearcoatNormalMap,Y=z&&!!_.clearcoatRoughnessMap,_t=It&&!!_.diffuseRoughnessMap,lt=Mt&&!!_.iridescenceMap,Et=Mt&&!!_.iridescenceThicknessMap,At=Re&&!!_.sheenColorMap,rt=Re&&!!_.sheenRoughnessMap,st=!!_.specularMap,dt=!!_.specularColorMap,Lt=!!_.specularIntensityMap,N=Xt&&!!_.transmissionMap,et=Xt&&!!_.thicknessMap,mt=!!_.gradientMap,bt=!!_.alphaMap,wt=_.alphaTest>0,Dt=!!_.alphaHash,qt=!!_.extensions;let pt=0;_.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(pt=n.toneMapping);const re=nt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,zt={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:J,fragmentShader:B,defines:_.defines,customVertexShaderID:Q,customFragmentShaderID:tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:Gt,batchingColor:Gt&&P._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&P.instanceColor!==null,instancingMorph:Ct&&P.morphTexture!==null,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ot,matcap:St,envMap:Zt,envMapMode:Zt&&O.mapping,envMapPMREM:nt,envMapMaxLod:nt?re.length-1:null,envMapSize:nt?re[0].width:null,aoMap:vt,lightMap:ft,bumpMap:xt,normalMap:ht,displacementMap:Ht,emissiveMap:Ut,normalMapObjectSpace:ht&&_.normalMapType===1,normalMapTangentSpace:ht&&_.normalMapType===0,packedNormalMap:ht&&_.normalMapType===0&&lg(_.normalMap.format),metalnessMap:Qt,roughnessMap:te,anisotropy:ne,anisotropyMap:Kt,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:Y,diffuseRoughness:It,diffuseRoughnessMap:_t,dispersion:Bt,retroreflection:le,iridescence:Mt,iridescenceMap:lt,iridescenceThicknessMap:Et,sheen:Re,sheenColorMap:At,sheenRoughnessMap:rt,specularMap:st,specularColorMap:dt,specularIntensityMap:Lt,transmission:Xt,transmissionMap:N,thicknessMap:et,gradientMap:mt,opaque:_.transparent===!1&&_.blending===1&&_.alphaToCoverage===!1,alphaMap:bt,alphaTest:wt,alphaHash:Dt,combine:_.combine,mapUv:ot&&p(_.map.channel),aoMapUv:vt&&p(_.aoMap.channel),lightMapUv:ft&&p(_.lightMap.channel),bumpMapUv:xt&&p(_.bumpMap.channel),normalMapUv:ht&&p(_.normalMap.channel),displacementMapUv:Ht&&p(_.displacementMap.channel),emissiveMapUv:Ut&&p(_.emissiveMap.channel),metalnessMapUv:Qt&&p(_.metalnessMap.channel),roughnessMapUv:te&&p(_.roughnessMap.channel),anisotropyMapUv:Kt&&p(_.anisotropyMap.channel),clearcoatMapUv:C&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:At&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(_.sheenRoughnessMap.channel),specularMapUv:st&&p(_.specularMap.channel),specularColorMapUv:dt&&p(_.specularColorMap.channel),specularIntensityMapUv:Lt&&p(_.specularIntensityMap.channel),transmissionMapUv:N&&p(_.transmissionMap.channel),thicknessMapUv:et&&p(_.thicknessMap.channel),alphaMapUv:bt&&p(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ht||ne),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(ot||bt),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&ht===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:at,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,decodeVideoTexture:ot&&_.map.isVideoTexture===!0&&pe.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&pe.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===2,flipSided:_.side===1,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:qt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&_.extensions.multiDraw===!0||Gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)b.push(R),b.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(d(b,_),m(b,_)),b.push(_.customProgramCacheKey),b.join()}function d(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const b=f[_.type];let R;if(b){const T=kn[b];R=Ws.clone(T.uniforms)}else R=_.uniforms;return R}function S(_,b){let R=l.get(b);return R!==void 0?++R.usedTimes:(R=new sg(n,b,_,s),u.push(R),l.set(b,R)),R}function M(_){if(--_.usedTimes===0){const b=u.indexOf(_);u[b]=u[u.length-1],u.pop(),l.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function y(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:u,dispose:y}}function ug(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function hg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function xc(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function vc(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,x,d,m){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:d,group:m},n[t]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=g,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=d,v.group=m),t++,v}function c(f,p,g,x,d,m,v){v.reversedDepth===!0&&(d=-d);const S=o(f,p,g,x,d,m);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):e.push(S)}function u(f,p,g,x,d,m){const v=o(f,p,g,x,d,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function l(f,p){e.length>1&&e.sort(f||hg),i.length>1&&i.sort(p||xc),s.length>1&&s.sort(p||xc)}function h(){for(let f=t,p=n.length;f<p;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:u,finish:h,sort:l}}function fg(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new vc,n.set(i,[a])):s>=r.length?(a=new vc,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function dg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Wt};break;case"SpotLight":e={position:new U,direction:new U,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function pg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let mg=0;function gg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _g(n){const t=new dg,e=pg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new $t,a=new $t;function o(u){let l=0,h=0,f=0,p=0,g=0,x=0,d=0,m=0,v=0,S=0,M=0,A=0,y=0,_=0,b=0,R=0;u.sort(gg);for(let P=0,L=u.length;P<L;P++){const D=u[P],F=D.color,k=D.intensity,I=D.distance;let O=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===1030?O=D.shadow.map.texture:O=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)l+=F.r*k,h+=F.g*k,f+=F.b*k;else if(D.isSunLight){const V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const H=D.shadow,X=e.get(D);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[g]=X,i.sunShadowMap[g]=O;const ct=H.getViewportCount();for(let q=0;q<ct;q++)i.sunShadowMatrix[x+q]=H.getMatrix(q),i.sunShadowCascade[x+q]=H._cascadeData[q];x+=ct,g++}i.sun[p]=V,p++}else if(D.isDirectionalLight){const V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const H=D.shadow,X=e.get(D);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=O,i.directionalShadowMatrix[d]=D.shadow.matrix,A++}i.directional[d]=V,d++}else if(D.isSpotLight){const V=t.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(F).multiplyScalar(k),V.distance=I,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,i.spot[v]=V;const H=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,H.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[v]=H.matrix,D.castShadow){const X=e.get(D);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=O,_++}v++}else if(D.isRectAreaLight){const V=t.get(D);V.color.copy(F).multiplyScalar(k),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),i.rectArea[S]=V,S++}else if(D.isPointLight){const V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){const H=D.shadow,X=e.get(D);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,X.shadowCameraNear=H.camera.near,X.shadowCameraFar=H.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=D.shadow.matrix,y++}i.point[m]=V,m++}else if(D.isHemisphereLight){const V=t.get(D);V.skyColor.copy(D.color).multiplyScalar(k),V.groundColor.copy(D.groundColor).multiplyScalar(k),i.hemi[M]=V,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=h,i.ambient[2]=f;const T=i.hash;(T.sunLength!==p||T.directionalLength!==d||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==S||T.hemiLength!==M||T.numSunShadows!==g||T.numDirectionalShadows!==A||T.numPointShadows!==y||T.numSpotShadows!==_||T.numSpotMaps!==b)&&(i.sun.length=p,i.directional.length=d,i.spot.length=v,i.rectArea.length=S,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-R,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=R,T.sunLength=p,T.directionalLength=d,T.pointLength=m,T.spotLength=v,T.rectAreaLength=S,T.hemiLength=M,T.numSunShadows=g,T.numDirectionalShadows=A,T.numPointShadows=y,T.numSpotShadows=_,T.numSpotMaps=b,i.version=mg++)}function c(u,l){let h=0,f=0,p=0,g=0,x=0,d=0;const m=l.matrixWorldInverse;for(let v=0,S=u.length;v<S;v++){const M=u[v];if(M.isSunLight){const A=i.sun[h];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),h++}else if(M.isDirectionalLight){const A=i.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(M.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const A=i.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const A=i.point[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const A=i.hemi[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),d++}}}return{setup:o,setupView:c,state:i}}function Mc(n){const t=new _g(n),e=[],i=[],s=[];function r(h){l.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function c(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function u(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o}}function xg(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Mc(n),t.set(s,[o])):r>=a.length?(o=new Mc(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mg=`uniform sampler2D shadow_pass;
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
}`,Sg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],yg=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Sc=new $t,Ts=new U,no=new U;function bg(n,t,e){let i=new Gs;const s=new ut,r=new ut,a=new Ce,o=new wf,c=new Af,u={},l=e.maxTextureSize,h={0:1,1:0,2:2},f=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:vg,fragmentShader:Mg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new De;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Se(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(y,_,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||y.length===0)return;this.type===2&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const R=n.getRenderTarget(),T=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),L=n.state;L.setBlending(0),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=m!==this.type;D&&_.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(k=>k.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,k=y.length;F<k;F++){const I=y[F],O=I.shadow;if(O===void 0){jt("WebGLShadowMap:",I,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const V=O.getFrameExtents();s.multiply(V),r.copy(O.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/V.x),s.x=r.x*V.x,O.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/V.y),s.y=r.y*V.y,O.mapSize.y=r.y));const H=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=H,O.map===null||D===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===3){if(I.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new tn(s.x,s.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),O.map.texture.name=I.name+".shadowMap",O.map.depthTexture=new os(s.x,s.y,1015),O.map.depthTexture.name=I.name+".shadowMapDepth",O.map.depthTexture.format=1026,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=1003,O.map.depthTexture.magFilter=1003}else I.isPointLight?(O.map=new Vo(s.x),O.map.depthTexture=new au(s.x,1014)):(O.map=new tn(s.x,s.y),O.map.depthTexture=new os(s.x,s.y,1014)),O.map.depthTexture.name=I.name+".shadowMap",O.map.depthTexture.format=1026,this.type===1?(O.map.depthTexture.compareFunction=H?518:515,O.map.depthTexture.minFilter=1006,O.map.depthTexture.magFilter=1006):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=1003,O.map.depthTexture.magFilter=1003);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);const X=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();I.isPointLight!==!0&&O.updateMatrices(I,b);const ct=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let q=0;q<X;q++){const J=O.getCamera(q);if(I.isPointLight){const B=O.camera,Q=O.matrix,tt=I.distance||B.far;tt!==B.far&&(B.far=tt,B.updateProjectionMatrix()),Ts.setFromMatrixPosition(I.matrixWorld),B.position.copy(Ts),no.copy(B.position),no.add(Sg[q]),B.up.copy(yg[q]),B.lookAt(no),B.updateMatrixWorld(),Q.makeTranslation(-Ts.x,-Ts.y,-Ts.z),Sc.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Sc,B.coordinateSystem,B.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,q),n.clear();else{q===0&&(n.setRenderTarget(O.map),n.clear());const B=O.getViewport(q);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),L.viewport(a)}i=O.getFrustum(q),M(_,b,J,I,ct,this.type)}O.isPointLightShadow!==!0&&this.type===3&&v(O,b),O.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(R,T,P)};function v(y,_){const b=t.update(x);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new tn(s.x,s.y,{format:1030,type:1016}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(_,null,b,f,x,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(_,null,b,p,x,null)}function S(y,_,b,R){let T=null;const P=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)T=P;else if(T=b.isPointLight===!0?c:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const L=T.uuid,D=_.uuid;let F=u[L];F===void 0&&(F={},u[L]=F);let k=F[D];k===void 0&&(k=T.clone(),F[D]=k,_.addEventListener("dispose",A)),T=k}if(T.visible=_.visible,T.wireframe=_.wireframe,R===3?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:h[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const L=n.properties.get(T);L.light=b}return T}function M(y,_,b,R,T,P){if(y.visible===!1)return;if(y.layers.test(T)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&P===3)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);const F=t.update(y),k=y.material;if(Array.isArray(k)){const I=F.groups;for(let O=0,V=I.length;O<V;O++){const H=I[O],X=k[H.materialIndex];if(X&&X.visible){const ct=S(y,X,R,P);y.onBeforeShadow(n,y,_,b,F,ct,H),n.renderBufferDirect(b,null,F,ct,y,H),y.onAfterShadow(n,y,_,b,F,ct,H)}}}else if(k.visible){const I=S(y,k,R,P);y.onBeforeShadow(n,y,_,b,F,I,null),n.renderBufferDirect(b,null,F,I,y,null),y.onAfterShadow(n,y,_,b,F,I,null)}}const D=y.children;for(let F=0,k=D.length;F<k;F++)M(D[F],_,b,R,T,P)}function A(y){y.target.removeEventListener("dispose",A);for(const b in u){const R=u[b],T=y.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function Eg(n,t){function e(){let N=!1;const et=new Ce;let mt=null;const bt=new Ce(0,0,0,0);return{setMask:function(wt){mt!==wt&&!N&&(n.colorMask(wt,wt,wt,wt),mt=wt)},setLocked:function(wt){N=wt},setClear:function(wt,Dt,qt,pt,re){re===!0&&(wt*=pt,Dt*=pt,qt*=pt),et.set(wt,Dt,qt,pt),bt.equals(et)===!1&&(n.clearColor(wt,Dt,qt,pt),bt.copy(et))},reset:function(){N=!1,mt=null,bt.set(-1,0,0,0)}}}function i(){let N=!1,et=!1,mt=null,bt=null,wt=null;return{setReversed:function(Dt){if(et!==Dt){const qt=t.get("EXT_clip_control");Dt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),et=Dt;const pt=wt;wt=null,this.setClear(pt)}},getReversed:function(){return et},setTest:function(Dt){Dt?at(n.DEPTH_TEST):Ct(n.DEPTH_TEST)},setMask:function(Dt){mt!==Dt&&!N&&(n.depthMask(Dt),mt=Dt)},setFunc:function(Dt){if(et&&(Dt=sh[Dt]),bt!==Dt){switch(Dt){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=Dt}},setLocked:function(Dt){N=Dt},setClear:function(Dt){wt!==Dt&&(wt=Dt,et&&(Dt=1-Dt),n.clearDepth(Dt))},reset:function(){N=!1,mt=null,bt=null,wt=null,et=!1}}}function s(){let N=!1,et=null,mt=null,bt=null,wt=null,Dt=null,qt=null,pt=null,re=null;return{setTest:function(zt){N||(zt?at(n.STENCIL_TEST):Ct(n.STENCIL_TEST))},setMask:function(zt){et!==zt&&!N&&(n.stencilMask(zt),et=zt)},setFunc:function(zt,Pt,ie){(mt!==zt||bt!==Pt||wt!==ie)&&(n.stencilFunc(zt,Pt,ie),mt=zt,bt=Pt,wt=ie)},setOp:function(zt,Pt,ie){(Dt!==zt||qt!==Pt||pt!==ie)&&(n.stencilOp(zt,Pt,ie),Dt=zt,qt=Pt,pt=ie)},setLocked:function(zt){N=zt},setClear:function(zt){re!==zt&&(n.clearStencil(zt),re=zt)},reset:function(){N=!1,et=null,mt=null,bt=null,wt=null,Dt=null,qt=null,pt=null,re=null}}}const r=new e,a=new i,o=new s;let c={};const u=new WeakMap;let l={},h={},f={},p=new WeakMap,g=[],x=null,d=!1,m=null,v=null,S=null,M=null,A=null,y=null,_=null,b=new Wt(0,0,0),R=0,T=!1,P=null,L=null,D=null,F=null,k=null;const I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,V=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=V>=2);let X=null,ct={};const q=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),B=new Ce().fromArray(q),Q=new Ce().fromArray(J);function tt(N,et,mt,bt){const wt=new Uint8Array(4),Dt=n.createTexture();n.bindTexture(N,Dt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<mt;qt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(et+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return Dt}const it={};it[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),it[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),it[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(n.DEPTH_TEST),a.setFunc(3),ht(!1),Ht(1),at(n.CULL_FACE),ft(0);function at(N){l[N]!==!0&&(n.enable(N),l[N]=!0)}function Ct(N){l[N]!==!1&&(n.disable(N),l[N]=!1)}function Gt(N,et){return N===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===et&&f[n.READ_FRAMEBUFFER]===et?!1:(n.bindFramebuffer(n.FRAMEBUFFER,et),f[n.DRAW_FRAMEBUFFER]=et,f[n.READ_FRAMEBUFFER]=et,!0):f[N]===et?!1:(n.bindFramebuffer(N,et),f[N]=et,!0)}function ot(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),f[N]||null}function St(N,et){let mt=g,bt=!1;if(N){mt=p.get(et),mt===void 0&&(mt=[],p.set(et,mt));const wt=N.textures;if(mt.length!==wt.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let Dt=0,qt=wt.length;Dt<qt;Dt++)mt[Dt]=n.COLOR_ATTACHMENT0+Dt;mt.length=wt.length,bt=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,bt=!0);bt&&n.drawBuffers(mt)}function Zt(N){return x!==N?(n.useProgram(N),x=N,!0):!1}const nt={100:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};nt[103]=n.MIN,nt[104]=n.MAX;const vt={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,204:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,205:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function ft(N,et,mt,bt,wt,Dt,qt,pt,re,zt){if(N===0){d===!0&&(Ct(n.BLEND),d=!1);return}if(d===!1&&(at(n.BLEND),d=!0),N!==5){if(N!==m||zt!==T){if((v!==100||A!==100)&&(n.blendEquation(n.FUNC_ADD),v=100,A=100),zt)switch(N){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:me("WebGLState: Invalid blending: ",N);break}else switch(N){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case 3:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",N);break}S=null,M=null,y=null,_=null,b.set(0,0,0),R=0,m=N,T=zt}return}wt=wt||et,Dt=Dt||mt,qt=qt||bt,(et!==v||wt!==A)&&(n.blendEquationSeparate(nt[et],nt[wt]),v=et,A=wt),(mt!==S||bt!==M||Dt!==y||qt!==_)&&(n.blendFuncSeparate(vt[mt],vt[bt],vt[Dt],vt[qt]),S=mt,M=bt,y=Dt,_=qt),(pt.equals(b)===!1||re!==R)&&(n.blendColor(pt.r,pt.g,pt.b,re),b.copy(pt),R=re),m=N,T=!1}function xt(N,et){N.side===2?Ct(n.CULL_FACE):at(n.CULL_FACE);let mt=N.side===1;et&&(mt=!mt),ht(mt),N.blending===1&&N.transparent===!1?ft(0):ft(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const bt=N.stencilWrite;o.setTest(bt),bt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Qt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):Ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function ht(N){P!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),P=N)}function Ht(N){N!==0?(at(n.CULL_FACE),N!==L&&(N===1?n.cullFace(n.BACK):N===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ct(n.CULL_FACE),L=N}function Ut(N){N!==D&&(O&&n.lineWidth(N),D=N)}function Qt(N,et,mt){N?(at(n.POLYGON_OFFSET_FILL),(F!==et||k!==mt)&&(F=et,k=mt,a.getReversed()&&(et=-et,mt=-mt),n.polygonOffset(et,mt))):Ct(n.POLYGON_OFFSET_FILL)}function te(N){N?at(n.SCISSOR_TEST):Ct(n.SCISSOR_TEST)}function ne(N){N===void 0&&(N=n.TEXTURE0+I-1),X!==N&&(n.activeTexture(N),X=N)}function z(N,et,mt){mt===void 0&&(X===null?mt=n.TEXTURE0+I-1:mt=X);let bt=ct[mt];bt===void 0&&(bt={type:void 0,texture:void 0},ct[mt]=bt),(bt.type!==N||bt.texture!==et)&&(X!==mt&&(n.activeTexture(mt),X=mt),n.bindTexture(N,et||it[N]),bt.type=N,bt.texture=et)}function It(){const N=ct[X];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Bt(){try{n.compressedTexImage2D(...arguments)}catch(N){me("WebGLState:",N)}}function le(){try{n.compressedTexImage3D(...arguments)}catch(N){me("WebGLState:",N)}}function Mt(){try{n.texSubImage2D(...arguments)}catch(N){me("WebGLState:",N)}}function Re(){try{n.texSubImage3D(...arguments)}catch(N){me("WebGLState:",N)}}function Xt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){me("WebGLState:",N)}}function Kt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){me("WebGLState:",N)}}function C(){try{n.texStorage2D(...arguments)}catch(N){me("WebGLState:",N)}}function E(){try{n.texStorage3D(...arguments)}catch(N){me("WebGLState:",N)}}function Y(){try{n.texImage2D(...arguments)}catch(N){me("WebGLState:",N)}}function _t(){try{n.texImage3D(...arguments)}catch(N){me("WebGLState:",N)}}function lt(N){return h[N]!==void 0?h[N]:n.getParameter(N)}function Et(N,et){h[N]!==et&&(n.pixelStorei(N,et),h[N]=et)}function At(N){B.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),B.copy(N))}function rt(N){Q.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Q.copy(N))}function st(N,et){let mt=u.get(et);mt===void 0&&(mt=new WeakMap,u.set(et,mt));let bt=mt.get(N);bt===void 0&&(bt=n.getUniformBlockIndex(et,N.name),n.uniformBlockBinding(et,bt,bt),mt.set(N,bt))}function dt(N,et,mt){const wt=u.get(et).get(N);c[wt]!==mt&&(n.bindBufferBase(n.UNIFORM_BUFFER,wt,mt),c[wt]=mt)}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),l={},h={},X=null,ct={},f={},c={},p=new WeakMap,g=[],x=null,d=!1,m=null,v=null,S=null,M=null,A=null,y=null,_=null,b=new Wt(0,0,0),R=0,T=!1,P=null,L=null,D=null,F=null,k=null,B.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:Ct,bindFramebuffer:Gt,getBoundFramebuffer:ot,drawBuffers:St,useProgram:Zt,setBlending:ft,setMaterial:xt,setFlipSided:ht,setCullFace:Ht,setLineWidth:Ut,setPolygonOffset:Qt,setScissorTest:te,activeTexture:ne,bindTexture:z,unbindTexture:It,compressedTexImage2D:Bt,compressedTexImage3D:le,texImage2D:Y,texImage3D:_t,pixelStorei:Et,getParameter:lt,updateUBOMapping:st,uniformBlockBinding:dt,texStorage2D:C,texStorage3D:E,texSubImage2D:Mt,texSubImage3D:Re,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Kt,scissor:At,viewport:rt,reset:Lt}}function Tg(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ut,l=new WeakMap,h=new Set;let f;const p=new WeakMap,g=new Set,x=new FinalizationRegistry(C=>g.delete(C));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,E){return d?new OffscreenCanvas(C,E):Jr("canvas")}function v(C,E,Y){let _t=1;const lt=Kt(C);if((lt.width>Y||lt.height>Y)&&(_t=Y/Math.max(lt.width,lt.height)),_t<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Et=Math.floor(_t*lt.width),At=Math.floor(_t*lt.height);f===void 0&&(f=m(Et,At));const rt=E?m(Et,At):f;return rt.width=Et,rt.height=At,rt.getContext("2d").drawImage(C,0,0,Et,At),jt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Et+"x"+At+")."),rt}else return"data"in C&&jt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),C;return C}function S(C){return C.type===1015&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(C,E,Y,_t,lt,Et=!1){if(C!==null){if(n[C]!==void 0)return n[C];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let At;_t&&(At=t.get("EXT_texture_norm16"),At||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=E;if(E===n.RED&&(Y===n.FLOAT&&(rt=n.R32F),Y===n.HALF_FLOAT&&(rt=n.R16F),Y===n.UNSIGNED_BYTE&&(rt=n.R8),Y===n.UNSIGNED_SHORT&&At&&(rt=At.R16_EXT),Y===n.SHORT&&At&&(rt=At.R16_SNORM_EXT)),E===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.R8UI),Y===n.UNSIGNED_SHORT&&(rt=n.R16UI),Y===n.UNSIGNED_INT&&(rt=n.R32UI),Y===n.BYTE&&(rt=n.R8I),Y===n.SHORT&&(rt=n.R16I),Y===n.INT&&(rt=n.R32I)),E===n.RG&&(Y===n.FLOAT&&(rt=n.RG32F),Y===n.HALF_FLOAT&&(rt=n.RG16F),Y===n.UNSIGNED_BYTE&&(rt=n.RG8),Y===n.UNSIGNED_SHORT&&At&&(rt=At.RG16_EXT),Y===n.SHORT&&At&&(rt=At.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.RG8UI),Y===n.UNSIGNED_SHORT&&(rt=n.RG16UI),Y===n.UNSIGNED_INT&&(rt=n.RG32UI),Y===n.BYTE&&(rt=n.RG8I),Y===n.SHORT&&(rt=n.RG16I),Y===n.INT&&(rt=n.RG32I)),E===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),Y===n.UNSIGNED_INT&&(rt=n.RGB32UI),Y===n.BYTE&&(rt=n.RGB8I),Y===n.SHORT&&(rt=n.RGB16I),Y===n.INT&&(rt=n.RGB32I)),E===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),Y===n.UNSIGNED_INT&&(rt=n.RGBA32UI),Y===n.BYTE&&(rt=n.RGBA8I),Y===n.SHORT&&(rt=n.RGBA16I),Y===n.INT&&(rt=n.RGBA32I)),E===n.RGB&&(Y===n.UNSIGNED_SHORT&&At&&(rt=At.RGB16_EXT),Y===n.SHORT&&At&&(rt=At.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(rt=n.R11F_G11F_B10F)),E===n.RGBA){const st=Et?Kr:pe.getTransfer(lt);Y===n.FLOAT&&(rt=n.RGBA32F),Y===n.HALF_FLOAT&&(rt=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(rt=st===ve?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&At&&(rt=At.RGBA16_EXT),Y===n.SHORT&&At&&(rt=At.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function _(C,E){let Y;return C?E===null||E===1014||E===1020?Y=n.DEPTH24_STENCIL8:E===1015?Y=n.DEPTH32F_STENCIL8:E===1012&&(Y=n.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===1014||E===1020?Y=n.DEPTH_COMPONENT24:E===1015?Y=n.DEPTH_COMPONENT32F:E===1012&&(Y=n.DEPTH_COMPONENT16),Y}function b(C,E){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==1003&&C.minFilter!==1006?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){const E=new WeakRef(C);i.get(C).__ref=E,g.add(E),x.register(C,E,E)}function T(C){const E=i.get(C).__ref;E!==void 0&&(g.delete(E),x.unregister(E))}function P(C){D(C.target)}function L(C){F(C.target)}function D(C){C.removeEventListener("dispose",P),T(C),I(C),C.isVideoTexture&&l.delete(C),C.isHTMLTexture&&h.delete(C)}function F(C){C.removeEventListener("dispose",L),T(C),V(C)}function k(){for(const C of g){const E=C.deref();E!==void 0&&(E.isRenderTarget===!0?F(E):D(E))}g.clear(),h.clear()}function I(C){const E=i.get(C);if(E.__webglInit===void 0)return;const Y=C.source,_t=p.get(Y);if(_t){const lt=_t[E.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&O(C),Object.keys(_t).length===0&&p.delete(Y)}i.remove(C)}function O(C){const E=i.get(C);n.deleteTexture(E.__webglTexture);const Y=C.source,_t=p.get(Y);delete _t[E.__cacheKey],a.memory.textures--}function V(C){const E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();const Y=C.depthTexture;if(Y&&Y.renderTarget===C&&D(Y),C.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(E.__webglFramebuffer[lt]))for(let Et=0;Et<E.__webglFramebuffer[lt].length;Et++)n.deleteFramebuffer(E.__webglFramebuffer[lt][Et]);else n.deleteFramebuffer(E.__webglFramebuffer[lt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[lt])}else{if(Array.isArray(E.__webglFramebuffer))for(let lt=0;lt<E.__webglFramebuffer.length;lt++)n.deleteFramebuffer(E.__webglFramebuffer[lt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let lt=0;lt<E.__webglColorRenderbuffer.length;lt++)E.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[lt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const _t=C.textures;for(let lt=0,Et=_t.length;lt<Et;lt++){const At=i.get(_t[lt]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),a.memory.textures--),i.remove(_t[lt])}i.remove(C)}let H=0;function X(){H=0}function ct(){return H}function q(C){H=C}function J(){const C=H;return C>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,C}function B(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function Q(C,E){const Y=i.get(C);if(C.isVideoTexture&&Re(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){const _t=C.image;if(_t===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(Y,C,E);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+E)}function tt(C,E){const Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){ft(Y,C,E);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+E)}function it(C,E){const Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){ft(Y,C,E);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+E)}function at(C,E){const Y=i.get(C);if(C.version>0&&Y.__version!==C.version){xt(Y,C,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+E)}const Ct={1e3:n.REPEAT,1001:n.CLAMP_TO_EDGE,1002:n.MIRRORED_REPEAT},Gt={1003:n.NEAREST,1004:n.NEAREST_MIPMAP_NEAREST,1005:n.NEAREST_MIPMAP_LINEAR,1006:n.LINEAR,1007:n.LINEAR_MIPMAP_NEAREST,1008:n.LINEAR_MIPMAP_LINEAR},ot={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function St(C,E){let Y=E.magFilter,_t=E.minFilter;if(E.type===1015&&E.format!==1026&&E.format!==1027&&t.has("OES_texture_float_linear")===!1&&((Y!==1003||_t!==1003&&_t!==1004)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=1003,_t=_t!==1003&&_t!==1006&&E.mipmaps.length>0?1004:1003),n.texParameteri(C,n.TEXTURE_WRAP_S,Ct[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ct[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ct[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Gt[Y]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Gt[_t]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ot[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===1003||E.minFilter!==1005&&E.minFilter!==1008||E.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const lt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Zt(C,E){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",P),R(E));const _t=E.source;let lt=p.get(_t);lt===void 0&&(lt={},p.set(_t,lt));const Et=B(E);if(Et!==C.__cacheKey){lt[Et]===void 0&&(lt[Et]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),lt[Et].usedTimes++;const At=lt[C.__cacheKey];At!==void 0&&(lt[C.__cacheKey].usedTimes--,At.usedTimes===0&&O(E)),C.__cacheKey=Et,C.__webglTexture=lt[Et].texture}return Y}function nt(C,E,Y){return Math.floor(Math.floor(C/Y)/E)}function vt(C,E,Y,_t){const Et=C.updateRanges;if(Et.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,Y,_t,E.data);else{Et.sort((Lt,N)=>Lt.start-N.start);let At=0;for(let Lt=1;Lt<Et.length;Lt++){const N=Et[At],et=Et[Lt],mt=N.start+N.count,bt=nt(et.start,E.width,4),wt=nt(N.start,E.width,4);et.start<=mt+1&&bt===wt&&nt(et.start+et.count-1,E.width,4)===bt?N.count=Math.max(N.count,et.start+et.count-N.start):(++At,Et[At]=et)}Et.length=At+1;const rt=e.getParameter(n.UNPACK_ROW_LENGTH),st=e.getParameter(n.UNPACK_SKIP_PIXELS),dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Lt=0,N=Et.length;Lt<N;Lt++){const et=Et[Lt],mt=Math.floor(et.start/4),bt=Math.ceil(et.count/4),wt=mt%E.width,Dt=Math.floor(mt/E.width),qt=bt,pt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(n.TEXTURE_2D,0,wt,Dt,qt,pt,Y,_t,E.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,rt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,st),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt)}}function ft(C,E,Y){let _t=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(_t=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(_t=n.TEXTURE_3D);const lt=Zt(C,E),Et=E.source;e.bindTexture(_t,C.__webglTexture,n.TEXTURE0+Y);const At=i.get(Et);if(Et.version!==At.__version||lt===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const pt=pe.getPrimaries(pe.workingColorSpace),re=E.colorSpace===fi?null:pe.getPrimaries(E.colorSpace),zt=E.colorSpace===fi||pt===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let st=v(E.image,!1,s.maxTextureSize);st=Xt(E,st);const dt=r.convert(E.format,E.colorSpace),Lt=r.convert(E.type);let N=y(E.internalFormat,dt,Lt,E.normalized,E.colorSpace,E.isVideoTexture);St(_t,E);let et;const mt=E.mipmaps,bt=E.isVideoTexture!==!0,wt=At.__version===void 0||lt===!0,Dt=Et.dataReady,qt=b(E,st);if(E.isDepthTexture)N=_(E.format===1027,E.type),wt&&(bt?e.texStorage2D(n.TEXTURE_2D,1,N,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,N,st.width,st.height,0,dt,Lt,null));else if(E.isDataTexture)if(mt.length>0){bt&&wt&&e.texStorage2D(n.TEXTURE_2D,qt,N,mt[0].width,mt[0].height);for(let pt=0,re=mt.length;pt<re;pt++)et=mt[pt],bt?Dt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,et.width,et.height,dt,Lt,et.data):e.texImage2D(n.TEXTURE_2D,pt,N,et.width,et.height,0,dt,Lt,et.data);E.generateMipmaps=!1}else bt?(wt&&e.texStorage2D(n.TEXTURE_2D,qt,N,st.width,st.height),Dt&&vt(E,st,dt,Lt)):e.texImage2D(n.TEXTURE_2D,0,N,st.width,st.height,0,dt,Lt,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){bt&&wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,N,mt[0].width,mt[0].height,st.depth);for(let pt=0,re=mt.length;pt<re;pt++)if(et=mt[pt],E.format!==1023)if(dt!==null)if(bt){if(Dt)if(E.layerUpdates.size>0){const zt=tc(et.width,et.height,E.format,E.type);for(const Pt of E.layerUpdates){const ie=et.data.subarray(Pt*zt/et.data.BYTES_PER_ELEMENT,(Pt+1)*zt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,Pt,et.width,et.height,1,dt,ie)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,et.width,et.height,st.depth,dt,et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,N,et.width,et.height,st.depth,0,et.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,et.width,et.height,st.depth,dt,Lt,et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,N,et.width,et.height,st.depth,0,dt,Lt,et.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{bt&&wt&&e.texStorage2D(n.TEXTURE_2D,qt,N,mt[0].width,mt[0].height);for(let pt=0,re=mt.length;pt<re;pt++)et=mt[pt],E.format!==1023?dt!==null?bt?Dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,et.width,et.height,dt,et.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,N,et.width,et.height,0,et.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Dt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,et.width,et.height,dt,Lt,et.data):e.texImage2D(n.TEXTURE_2D,pt,N,et.width,et.height,0,dt,Lt,et.data)}else if(E.isDataArrayTexture)if(bt){if(wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,N,st.width,st.height,st.depth),Dt)if(E.layerUpdates.size>0){const pt=tc(st.width,st.height,E.format,E.type);for(const re of E.layerUpdates){const zt=st.data.subarray(re*pt/st.data.BYTES_PER_ELEMENT,(re+1)*pt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,st.width,st.height,1,dt,Lt,zt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,dt,Lt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,st.width,st.height,st.depth,0,dt,Lt,st.data);else if(E.isData3DTexture)bt?(wt&&e.texStorage3D(n.TEXTURE_3D,qt,N,st.width,st.height,st.depth),Dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,dt,Lt,st.data)):e.texImage3D(n.TEXTURE_3D,0,N,st.width,st.height,st.depth,0,dt,Lt,st.data);else if(E.isFramebufferTexture){if(wt)if(bt)e.texStorage2D(n.TEXTURE_2D,qt,N,st.width,st.height);else{let pt=st.width,re=st.height;for(let zt=0;zt<qt;zt++)e.texImage2D(n.TEXTURE_2D,zt,N,pt,re,0,dt,Lt,null),pt>>=1,re>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const pt=n.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==pt){pt.appendChild(st),h.add(E),pt.onpaint=ie=>{const Pe=ie.changedElements;for(const Je of h)Pe.includes(Je.image)&&(Je.needsUpdate=!0)},pt.requestPaint();return}let re;try{re=pt.getElementImageDefaultSize(st)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;pt.requestPaint();return}const zt=Math.ceil(re.width),Pt=Math.ceil(re.height);if(zt===0||Pt===0)return;(wt||C.__width!==zt||C.__height!==Pt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,zt,Pt,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=zt,C.__height=Pt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,st,{width:zt,height:Pt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(mt.length>0){if(bt&&wt){const pt=Kt(mt[0]);e.texStorage2D(n.TEXTURE_2D,qt,N,pt.width,pt.height)}for(let pt=0,re=mt.length;pt<re;pt++)et=mt[pt],bt?Dt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,dt,Lt,et):e.texImage2D(n.TEXTURE_2D,pt,N,dt,Lt,et);E.generateMipmaps=!1}else if(bt){if(wt){const pt=Kt(st);e.texStorage2D(n.TEXTURE_2D,qt,N,pt.width,pt.height)}Dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Lt,st)}else e.texImage2D(n.TEXTURE_2D,0,N,dt,Lt,st);S(E)&&E.mipmapsAutoUpdate===!0&&M(_t),At.__version=Et.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function xt(C,E,Y){if(E.image.length!==6)return;const _t=Zt(C,E),lt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+Y);const Et=i.get(lt);if(lt.version!==Et.__version||_t===!0){e.activeTexture(n.TEXTURE0+Y);const At=pe.getPrimaries(pe.workingColorSpace),rt=E.colorSpace===fi?null:pe.getPrimaries(E.colorSpace),st=E.colorSpace===fi||At===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);const dt=E.isCompressedTexture||E.image[0].isCompressedTexture,Lt=E.image[0]&&E.image[0].isDataTexture,N=[];for(let Pt=0;Pt<6;Pt++)!dt&&!Lt?N[Pt]=v(E.image[Pt],!0,s.maxCubemapSize):N[Pt]=Lt?E.image[Pt].image:E.image[Pt],N[Pt]=Xt(E,N[Pt]);const et=N[0],mt=r.convert(E.format,E.colorSpace),bt=r.convert(E.type);let wt=y(E.internalFormat,mt,bt,E.normalized,E.colorSpace);const Dt=E.isVideoTexture!==!0,qt=Et.__version===void 0||_t===!0,pt=lt.dataReady;let re=b(E,et);St(n.TEXTURE_CUBE_MAP,E);let zt;if(E.isDepthTexture){if(wt=_(E.format===1027,E.type),qt)if(Dt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,wt,et.width,et.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,wt,et.width,et.height,0,mt,bt,null)}else if(dt){Dt&&qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,re,wt,et.width,et.height);for(let Pt=0;Pt<6;Pt++){zt=N[Pt].mipmaps;for(let ie=0;ie<zt.length;ie++){const Pe=zt[ie];E.format!==1023?mt!==null?Dt?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ie,0,0,Pe.width,Pe.height,mt,Pe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ie,wt,Pe.width,Pe.height,0,Pe.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ie,0,0,Pe.width,Pe.height,mt,bt,Pe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ie,wt,Pe.width,Pe.height,0,mt,bt,Pe.data)}}}else{if(zt=E.mipmaps,Dt&&qt){zt.length>0&&re++;const Pt=Kt(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,re,wt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Lt){Dt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,N[Pt].width,N[Pt].height,mt,bt,N[Pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,wt,N[Pt].width,N[Pt].height,0,mt,bt,N[Pt].data);for(let ie=0;ie<zt.length;ie++){const Je=zt[ie].image[Pt].image;Dt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ie+1,0,0,Je.width,Je.height,mt,bt,Je.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ie+1,wt,Je.width,Je.height,0,mt,bt,Je.data)}}else{Dt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,mt,bt,N[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,wt,mt,bt,N[Pt]);for(let ie=0;ie<zt.length;ie++){const Pe=zt[ie];Dt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ie+1,0,0,mt,bt,Pe.image[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ie+1,wt,mt,bt,Pe.image[Pt])}}}S(E)&&E.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Et.__version=lt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function ht(C,E,Y,_t,lt,Et){const At=r.convert(Y.format,Y.colorSpace),rt=r.convert(Y.type),st=y(Y.internalFormat,At,rt,Y.normalized,Y.colorSpace),dt=i.get(E),Lt=i.get(Y);if(Lt.__renderTarget=E,!dt.__hasExternalTextures){const N=Math.max(1,E.width>>Et),et=Math.max(1,E.height>>Et);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,Et,st,N,et,E.depth,0,At,rt,null):e.texImage2D(lt,Et,st,N,et,0,At,rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Mt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,lt,Lt.__webglTexture,0,le(E)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_t,lt,Lt.__webglTexture,Et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(C,E,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){const _t=E.depthTexture,lt=_t&&_t.isDepthTexture?_t.type:null,Et=_(E.stencilBuffer,lt),At=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Mt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le(E),Et,E.width,E.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,le(E),Et,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Et,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,C)}else{const _t=E.textures;for(let lt=0;lt<_t.length;lt++){const Et=_t[lt],At=r.convert(Et.format,Et.colorSpace),rt=r.convert(Et.type),st=y(Et.internalFormat,At,rt,Et.normalized,Et.colorSpace);Mt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le(E),st,E.width,E.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,le(E),st,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,st,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(C,E,Y){const _t=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const lt=i.get(E.depthTexture);lt.__renderTarget=E;const Et=_t?E.depthTexture.image[0]:E.depthTexture.image;(!lt.__webglTexture||Et.width!==E.width||Et.height!==E.height)&&(Et.width=E.width,Et.height=E.height,E.depthTexture.needsUpdate=!0),_t?at(E.depthTexture,0):Q(E.depthTexture,0);const At=lt.__webglTexture,rt=le(E),st=_t?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,dt=E.depthTexture.format===1027?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===1026)Mt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,st,At,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,dt,st,At,0);else if(E.depthTexture.format===1027)Mt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,st,At,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,dt,st,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(C){const E=i.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const _t=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),_t){const lt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,_t.removeEventListener("dispose",lt)};_t.addEventListener("dispose",lt),E.__depthDisposeCallback=lt}E.__boundDepthTexture=_t}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(Y)for(let _t=0;_t<6;_t++)Ut(E.__webglFramebuffer[_t],C,_t);else C.texture.mipmaps.length>0?Ut(E.__webglFramebuffer[0],C,0):Ut(E.__webglFramebuffer,C,0);else if(Y){E.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[_t]),E.__webglDepthbuffer[_t]===void 0)E.__webglDepthbuffer[_t]=n.createRenderbuffer(),Ht(E.__webglDepthbuffer[_t],C,!1);else{const lt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=E.__webglDepthbuffer[_t];n.bindRenderbuffer(n.RENDERBUFFER,Et),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,Et)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Ht(E.__webglDepthbuffer,C,!1);else{const lt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Et),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,Et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function te(C,E,Y){const _t=i.get(C);E!==void 0&&ht(_t.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Qt(C)}function ne(C){const E=C.texture,Y=i.get(C),_t=i.get(E);C.addEventListener("dispose",L),R(C);const lt=C.textures,Et=C.isWebGLCubeRenderTarget===!0,At=lt.length>1;if(At||(_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture()),_t.__version=E.version,a.memory.textures++),Et){Y.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(E.mipmaps.length>0){Y.__webglFramebuffer[rt]=[];for(let st=0;st<E.mipmaps.length;st++)Y.__webglFramebuffer[rt][st]=n.createFramebuffer()}else Y.__webglFramebuffer[rt]=n.createFramebuffer()}else{if(E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let rt=0;rt<E.mipmaps.length;rt++)Y.__webglFramebuffer[rt]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(At)for(let rt=0,st=lt.length;rt<st;rt++){const dt=i.get(lt[rt]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&Mt(C)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let rt=0;rt<lt.length;rt++){const st=lt[rt];Y.__webglColorRenderbuffer[rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[rt]);const dt=r.convert(st.format,st.colorSpace),Lt=r.convert(st.type),N=y(st.internalFormat,dt,Lt,st.normalized,st.colorSpace,C.isXRRenderTarget===!0),et=le(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,N,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,Y.__webglColorRenderbuffer[rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Ht(Y.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Et){e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),St(n.TEXTURE_CUBE_MAP,E);for(let rt=0;rt<6;rt++)if(E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)ht(Y.__webglFramebuffer[rt][st],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,st);else ht(Y.__webglFramebuffer[rt],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);S(E)?M(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(At){for(let rt=0,st=lt.length;rt<st;rt++){const dt=lt[rt],Lt=i.get(dt);let N=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,Lt.__webglTexture),St(N,dt),ht(Y.__webglFramebuffer,C,dt,n.COLOR_ATTACHMENT0+rt,N,0),S(dt)&&M(N)}e.unbindTexture()}else{let rt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(rt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,_t.__webglTexture),St(rt,E),E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)ht(Y.__webglFramebuffer[st],C,E,n.COLOR_ATTACHMENT0,rt,st);else ht(Y.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,rt,0);S(E)?M(rt):E.mipmaps.length>0&&n.texParameteri(rt,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Qt(C)}function z(C){const E=C.textures;for(let Y=0,_t=E.length;Y<_t;Y++){const lt=E[Y];if(S(lt)&&lt.mipmapsAutoUpdate===!0){const Et=A(C),At=i.get(lt).__webglTexture;e.bindTexture(Et,At),M(Et),e.unbindTexture()}}}const It=[];function Bt(C){if(C.samples>0){if(Mt(C)===!1){const E=C.textures,Y=C.width,_t=C.height;let lt=n.COLOR_BUFFER_BIT;const Et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(C),rt=E.length>1;if(rt)for(let dt=0;dt<E.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let dt=0;dt<E.length;dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[dt]);const Lt=i.get(E[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Lt,0)}n.blitFramebuffer(0,0,Y,_t,0,0,Y,_t,lt,n.NEAREST),c===!0&&(It.length=0,It.push(n.COLOR_ATTACHMENT0+dt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&It.push(Et),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),rt)for(let dt=0;dt<E.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,At.__webglColorRenderbuffer[dt]);const Lt=i.get(E[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,Lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){const E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function le(C){return Math.min(s.maxSamples,C.samples)}function Mt(C){const E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Re(C){const E=a.render.frame;l.get(C)!==E&&(l.set(C,E),C.update())}function Xt(C,E){const Y=C.colorSpace,_t=C.format,lt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==Zr&&Y!==fi&&(pe.getTransfer(Y)===ve?(_t!==1023||lt!==1009)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",Y)),E}function Kt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=J,this.resetTextureUnits=X,this.getTextureUnits=ct,this.setTextureUnits=q,this.setTexture2D=Q,this.setTexture2DArray=tt,this.setTexture3D=it,this.setTextureCube=at,this.rebindTextures=te,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Mt,this.dispose=k}function wg(n,t){function e(i,s=fi){let r;const a=pe.getTransfer(s);if(i===1009)return n.UNSIGNED_BYTE;if(i===1017)return n.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return n.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return n.BYTE;if(i===1011)return n.SHORT;if(i===1012)return n.UNSIGNED_SHORT;if(i===1013)return n.INT;if(i===1014)return n.UNSIGNED_INT;if(i===1015)return n.FLOAT;if(i===1016)return n.HALF_FLOAT;if(i===1021)return n.ALPHA;if(i===1022)return n.RGB;if(i===1023)return n.RGBA;if(i===1026)return n.DEPTH_COMPONENT;if(i===1027)return n.DEPTH_STENCIL;if(i===1028)return n.RED;if(i===1029)return n.RED_INTEGER;if(i===1030)return n.RG;if(i===1031)return n.RG_INTEGER;if(i===1033)return n.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===36196||i===37492)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===37496)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return r.COMPRESSED_R11_EAC;if(i===37489)return r.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return r.COMPRESSED_RG11_EAC;if(i===37491)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===37808)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===36492)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===36283)return r.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rg=`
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

}`;class Cg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new ou(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new rn({vertexShader:Ag,fragmentShader:Rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pg extends Li{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,u=null,l=null,h=null,f=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",d=new Cg,m={},v=e.getContextAttributes();let S=null,M=null;const A=[],y=[],_=new ut;let b=null,R=null;const T=new xn;T.viewport=new Ce;const P=new xn;P.viewport=new Ce;const L=[T,P],D=new Ff;let F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Q=A[B];return Q===void 0&&(Q=new Na,A[B]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(B){let Q=A[B];return Q===void 0&&(Q=new Na,A[B]=Q),Q.getGripSpace()},this.getHand=function(B){let Q=A[B];return Q===void 0&&(Q=new Na,A[B]=Q),Q.getHandSpace()};function I(B){const Q=y.indexOf(B.inputSource);if(Q===-1)return;const tt=A[Q];tt!==void 0&&(tt.update(B.inputSource,B.frame,u||a),tt.dispatchEvent({type:B.type,data:B.inputSource}))}function O(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",V);for(let B=0;B<A.length;B++){const Q=y[B];Q!==null&&(y[B]=null,A[B].disconnect(Q))}F=null,k=null,d.reset();for(const B in m)delete m[B];if(t.setRenderTarget(S),p=null,f=null,h=null,s=null,M=null,J.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),R!==null){const B=R.camera;B.fov=R.fov,B.zoom=R.zoom,B.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(B){u=B},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",O),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,it=null,at=null;v.depth&&(at=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=v.stencil?1027:1026,it=v.stencil?1020:1014);const Ct={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ct),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new tn(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new os(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const tt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new tn(p.framebufferWidth,p.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await s.requestReferenceSpace(o),J.setContext(s),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function V(B){for(let Q=0;Q<B.removed.length;Q++){const tt=B.removed[Q],it=y.indexOf(tt);it>=0&&(y[it]=null,A[it].disconnect(tt))}for(let Q=0;Q<B.added.length;Q++){const tt=B.added[Q];let it=y.indexOf(tt);if(it===-1){for(let Ct=0;Ct<A.length;Ct++)if(Ct>=y.length){y.push(tt),it=Ct;break}else if(y[Ct]===null){y[Ct]=tt,it=Ct;break}if(it===-1)break}const at=A[it];at&&at.connect(tt)}}function H(B,Q){Q===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Q.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let Q=B.near,tt=B.far;d.texture!==null&&(d.depthNear>0&&(Q=d.depthNear),d.depthFar>0&&(tt=d.depthFar)),D.near=P.near=T.near=Q,D.far=P.far=T.far=tt,(F!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,k=D.far),D.layers.mask=B.layers.mask|6,T.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;const it=B.parent,at=D.cameras;H(D,it);for(let Ct=0;Ct<at.length;Ct++)H(at[Ct],it);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&B.isPerspectiveCamera&&(R={camera:B,fov:B.fov,zoom:B.zoom}),X(B,D,it)};function X(B,Q,tt){tt===null?B.matrix.copy(Q.matrixWorld):(B.matrix.copy(tt.matrixWorld),B.matrix.invert(),B.matrix.multiply(Q.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Q.projectionMatrix),B.projectionMatrixInverse.copy(Q.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=zs*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(D)},this.getCameraTexture=function(B){return m[B]};let ct=null;function q(B,Q){if(l=Q.getViewerPose(u||a),g=Q,l!==null){const tt=l.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let it=!1;tt.length!==D.cameras.length&&(D.cameras.length=0,it=!0);for(let ot=0;ot<tt.length;ot++){const St=tt[ot];let Zt=null;if(p!==null)Zt=p.getViewport(St);else{const vt=h.getViewSubImage(f,St);Zt=vt.viewport,ot===0&&(t.setRenderTargetTextures(M,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(M))}let nt=L[ot];nt===void 0&&(nt=new xn,nt.layers.enable(ot),nt.viewport=new Ce,L[ot]=nt),nt.matrix.fromArray(St.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(St.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),ot===0&&(D.matrix.copy(nt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),it===!0&&D.cameras.push(nt)}const at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const ot=h.getDepthInformation(tt[0]);ot&&ot.isValid&&ot.texture&&d.init(ot,s.renderState)}if(at&&at.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let ot=0;ot<tt.length;ot++){const St=tt[ot].camera;if(St){let Zt=m[St];Zt||(Zt=new ou,m[St]=Zt);const nt=h.getCameraImage(St);Zt.sourceTexture=nt}}}}for(let tt=0;tt<A.length;tt++){const it=y[tt],at=A[tt];it!==null&&at!==void 0&&at.update(it,Q,u||a)}ct&&ct(B,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}const J=new yu;J.setAnimationLoop(q),this.setAnimationLoop=function(B){ct=B},this.dispose=function(){}}}const Dg=new $t,Iu=new se;Iu.set(-1,0,0,0,1,0,0,0,1);function Lg(n,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,_u(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,v,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),h(d,m)):m.isMeshPhongMaterial?(r(d,m),l(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,M)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),x(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?c(d,m,v,S):m.isSpriteMaterial?u(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===1&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===1&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);const v=t.get(m),S=v.envMap,M=v.envMapRotation;S&&(d.envMap.value=S,d.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Iu),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function c(d,m,v,S){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=S*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function l(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function h(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,v){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){const v=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ig(n,t,e,i){let s={},r={};function a(v,S){const M=S.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,S){let M=s[v.id];M===void 0&&(g(v),M=c(v),s[v.id]=M,v.addEventListener("dispose",d));const A=S.program;i.updateUBOMapping(v,A);const y=t.render.frame;r[v.id]!==y&&(u(v),r[v.id]=y)}function c(v){const S=n.createBuffer(),M=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function u(v){const S=s[v.id],M=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let y=0,_=M.length;y<_;y++){const b=M[y];if(Array.isArray(b))for(let R=0,T=b.length;R<T;R++)l(b[R],y,R,A);else l(b,y,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function l(v,S,M,A){if(f(v,S,M,A)===!0){const y=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let R=0;R<_.length;R++){const T=_[R],P=x(T,!0);h(T,v.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function h(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function f(v,S,M,A){const y=v.value,_=S+"_"+M;if(Array.isArray(y)){A[_]===void 0&&(A[_]=[]);const b=A[_];let R=!1;for(let T=0;T<y.length;T++)p(y[T],b,T)===!0&&(R=!0);return R}return p(y,A,_)}function p(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{const A=S[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){const S=v.uniforms;let M=0;const A=16;for(let _=0,b=S.length;_<b;_++){const R=Array.isArray(S[_])?S[_]:[S[_]];for(let T=0,P=R.length;T<P;T++){const L=R[T],D=Array.isArray(L.value)?L.value:[L.value],F=Array.isArray(S[_])||Array.isArray(L.value);let k=M;for(let O=0,V=D.length;O<V;O++){const H=D[O],X=x(H,F),ct=M%A,q=ct%X.boundary,J=ct+q;M+=q,J!==0&&A-J<X.storage&&(M+=A-J),O===0&&(k=M),M+=X.storage}const I=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new I((M-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}const y=M%A;return y>0&&(M+=A-y),v.__size=M,v.__cache={},this}function x(v,S){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(v){const S=v.target;S.removeEventListener("dispose",d),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(const v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}const Ng=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zn=null;function Fg(){return zn===null&&(zn=new iu(Ng,16,16,1030,1016),zn.name="DFG_LUT",zn.minFilter=1006,zn.magFilter=1006,zn.wrapS=1001,zn.wrapT=1001,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}class Ug{constructor(t={}){const{canvas:e=nh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=1009}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const x=p,d=new Set([1033,1031,1029]),m=new Set([1009,1014,1012,1020,1017,1018]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,y=null;const _=[],b=[];let R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let P=!1,L=null,D=null,F=null,k=null;this._outputColorSpace=ke;let I=0,O=0,V=null,H=-1,X=null;const ct=new Ce,q=new Ce;let J=null;const B=new Wt(0);let Q=0,tt=e.width,it=e.height,at=1,Ct=null,Gt=null;const ot=new Ce(0,0,tt,it),St=new Ce(0,0,tt,it);let Zt=!1;const nt=new Gs,vt=new Io;let ft=!1,xt=!1;const ht=new $t,Ht=new U,Ut=new Ce,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function ne(){return V===null?at:1}let z=i;function It(w,G){return e.getContext(w,G)}let Bt,le,Mt,Re,Xt,Kt,C,E,Y,_t,lt,Et,At,rt,st,dt,Lt,N,et,mt,bt,wt,Dt;try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wo}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),z===null){const G="webgl2";if(z=It(G,w),z===null)throw It(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(w){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),me("WebGLRenderer: "+w.message),w}function qt(){Bt=new z0(z),Bt.init(),bt=new wg(z,Bt),le=new R0(z,Bt,t,bt),Mt=new Eg(z,Bt),le.reversedDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),D=z.createFramebuffer(),F=z.createFramebuffer(),k=z.createFramebuffer(),Re=new H0(z),Xt=new ug,Kt=new Tg(z,Bt,Mt,Xt,le,bt,Re),C=new B0(T),E=new Gf(z),wt=new w0(z,E),Y=new G0(z,E,Re,wt),_t=new W0(z,Y,E,wt,Re),N=new V0(z,le,Kt),st=new C0(Xt),lt=new cg(T,C,Bt,le,wt,st),Et=new Lg(T,Xt),At=new fg,rt=new xg(Bt),Lt=new T0(T,C,Mt,_t,g,c),dt=new bg(T,_t,le),Dt=new Ig(z,Re,le,Mt),et=new A0(z,Bt,Re),mt=new k0(z,Bt,Re),Re.programs=lt.programs,T.capabilities=le,T.extensions=Bt,T.properties=Xt,T.renderLists=At,T.shadowMap=dt,T.state=Mt,T.info=Re}x!==1009&&(R=new q0(x,e.width,e.height,o,s,r));const pt=new Pg(T,z);this.xr=pt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const w=Bt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Bt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(w){w===void 0||w===at||(at=w,this.setSize(tt,it,!1))},this.getSize=function(w){return w.set(tt,it)},this.setSize=function(w,G,$=!0){if(pt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=w,it=G,e.width=Math.floor(w*at),e.height=Math.floor(G*at),$===!0&&(e.style.width=w+"px",e.style.height=G+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(tt*at,it*at).floor()},this.setDrawingBufferSize=function(w,G,$){tt=w,it=G,at=$,e.width=Math.floor(w*$),e.height=Math.floor(G*$),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,G)},this.setEffects=function(w){if(x===1009){me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let G=0;G<w.length;G++)if(w[G].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ct)},this.getViewport=function(w){return w.copy(ot)},this.setViewport=function(w,G,$,Z){w.isVector4?ot.set(w.x,w.y,w.z,w.w):ot.set(w,G,$,Z),Mt.viewport(ct.copy(ot).multiplyScalar(ne()).round())},this.getScissor=function(w){return w.copy(St)},this.setScissor=function(w,G,$,Z){w.isVector4?St.set(w.x,w.y,w.z,w.w):St.set(w,G,$,Z),Mt.scissor(q.copy(St).multiplyScalar(ne()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(w){Mt.setScissorTest(Zt=w)},this.setOpaqueSort=function(w){Ct=w},this.setTransparentSort=function(w){Gt=w},this.getClearColor=function(w){return w.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,$=!0){let Z=0;if(w){let K=!1;if(V!==null){const yt=V.texture.format;K=d.has(yt)}if(K){const yt=V.texture.type,Ot=m.has(yt),Tt=Lt.getClearColor(),Rt=Lt.getClearAlpha(),Vt=Tt.r,Jt=Tt.g,ce=Tt.b;Ot?(v[0]=Vt,v[1]=Jt,v[2]=ce,v[3]=Rt,z.clearBufferuiv(z.COLOR,0,v)):(S[0]=Vt,S[1]=Jt,S[2]=ce,S[3]=Rt,z.clearBufferiv(z.COLOR,0,S))}else Z|=z.COLOR_BUFFER_BIT}G&&(Z|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),R!==null&&R.dispose(),Lt.dispose(),At.dispose(),rt.dispose(),Kt.dispose(),Xt.dispose(),C.dispose(),_t.dispose(),Y.dispose(),wt.dispose(),Dt.dispose(),lt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",In),pt.removeEventListener("sessionend",qs),Nn.stop()};function re(w){w.preventDefault(),$r("WebGLRenderer: Context Lost."),P=!0}function zt(){$r("WebGLRenderer: Context Restored."),P=!1;const w=Re.autoReset,G=dt.enabled,$=dt.autoUpdate,Z=dt.needsUpdate,K=dt.type;qt(),Re.autoReset=w,dt.enabled=G,dt.autoUpdate=$,dt.needsUpdate=Z,dt.type=K}function Pt(w){me("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ie(w){const G=w.target;G.removeEventListener("dispose",ie),Pe(G)}function Pe(w){Je(w),Xt.remove(w)}function Je(w){const G=Xt.get(w).programs;G!==void 0&&(G.forEach(function($){lt.releaseProgram($)}),(w.isShaderMaterial||w.isNodeMaterial)&&lt.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,$,Z,K,yt){G===null&&(G=Qt);const Ot=K.isMesh&&K.matrixWorld.determinantAffine()<0,Tt=$s(w,G,$,Z,K);Mt.setMaterial(Z,Ot);let Rt=$.index,Vt=1;if(Z.wireframe===!0){if(Rt=Y.getWireframeAttribute($),Rt===void 0)return;Vt=2}const Jt=$.drawRange,ce=$.attributes.position;let kt=Jt.start*Vt,ae=(Jt.start+Jt.count)*Vt;yt!==null&&(kt=Math.max(kt,yt.start*Vt),ae=Math.min(ae,(yt.start+yt.count)*Vt)),Rt!==null?(kt=Math.max(kt,0),ae=Math.min(ae,Rt.count)):ce!=null&&(kt=Math.max(kt,0),ae=Math.min(ae,ce.count));const ye=ae-kt;if(ye<0||ye===1/0)return;wt.setup(K,Z,Tt,$,Rt);let Me,ge=et;if(Rt!==null&&(Me=E.get(Rt),ge=mt,ge.setIndex(Me)),K.isMesh)Z.wireframe===!0?(Mt.setLineWidth(Z.wireframeLinewidth*ne()),ge.setMode(z.LINES)):ge.setMode(z.TRIANGLES);else if(K.isLine){let W=Z.linewidth;W===void 0&&(W=1),Mt.setLineWidth(W*ne()),K.isLineSegments?ge.setMode(z.LINES):K.isLineLoop?ge.setMode(z.LINE_LOOP):ge.setMode(z.LINE_STRIP)}else K.isPoints?ge.setMode(z.POINTS):K.isSprite&&ge.setMode(z.TRIANGLES);if(K.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))ge.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const W=K._multiDrawStarts,j=K._multiDrawCounts,gt=K._multiDrawCount,Ft=Rt?E.get(Rt).bytesPerElement:1,xe=Xt.get(Z).currentProgram.getUniforms();for(let oe=0;oe<gt;oe++)xe.setValue(z,"_gl_DrawID",oe),ge.render(W[oe]/Ft,j[oe])}else if(K.isInstancedMesh)ge.renderInstances(kt,ye,K.count);else if($.isInstancedBufferGeometry){const W=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,j=Math.min($.instanceCount,W);ge.renderInstances(kt,ye,j)}else ge.render(kt,ye)};function mi(w,G,$,Z){L!==null&&w.isNodeMaterial&&L.setObject(Z,w),ft===!0&&st.setState(w,$,!1),w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=1,w.needsUpdate=!0,Fn(w,G,Z),w.side=0,w.needsUpdate=!0,Fn(w,G,Z),w.side=2):Fn(w,G,Z)}this.compile=function(w,G,$=null){$===null&&($=w),L!==null&&L.renderStart(w,G,$),y=rt.get($),y.init(G),b.push(y),$.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),w!==$&&w.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),y.setupLights(),L!==null&&L.updateLights(y.state.lightsArray),xt=this.localClippingEnabled,ft=st.init(this.clippingPlanes,xt),ft===!0&&st.setGlobalState(this.clippingPlanes,G),L!==null&&dt.render(y.state.shadowsArray,$,G);const Z=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const yt=K.material;if(yt)if(Array.isArray(yt))for(let Ot=0;Ot<yt.length;Ot++){const Tt=yt[Ot];mi(Tt,$,G,K),Z.add(Tt)}else mi(yt,$,G,K),Z.add(yt)}),y=b.pop(),L!==null&&L.renderEnd(),Z},this.compileAsync=function(w,G,$=null){const Z=this.compile(w,G,$);return new Promise(K=>{function yt(){if(Z.forEach(function(Ot){const Rt=Xt.get(Ot).currentProgram;(Rt===void 0||Rt.isReady())&&Z.delete(Ot)}),Z.size===0){K(w);return}setTimeout(yt,10)}Bt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let gi=null;function Xs(w){gi&&gi(w)}function In(){Nn.stop()}function qs(){Nn.start()}const Nn=new yu;Nn.setAnimationLoop(Xs),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(w){gi=w,pt.setAnimationLoop(w),w===null?Nn.stop():Nn.start()},pt.addEventListener("sessionstart",In),pt.addEventListener("sessionend",qs),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(w,G);const $=pt.enabled===!0&&pt.isPresenting===!0,Z=R!==null&&(V===null||$)&&R.begin(T,V);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(G),G=pt.getCamera()),w.isScene===!0&&w.onBeforeRender(T,w,G,V),y=rt.get(w,b.length),y.init(G),y.state.textureUnits=Kt.getTextureUnits(),b.push(y),ht.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?vt.setFromArrayCamera(G):nt.setFromProjectionMatrix(ht,2e3,G.reversedDepth),xt=this.localClippingEnabled,ft=st.init(this.clippingPlanes,xt),A=At.get(w,_.length),A.init(),_.push(A),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){const Ot=T.xr.getDepthSensingMesh();Ot!==null&&Fi(Ot,G,-1/0,T.sortObjects)}Fi(w,G,0,T.sortObjects),A.finish(),L!==null&&L.updateLights(y.state.lightsArray),T.sortObjects===!0&&A.sort(Ct,Gt),te=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,te&&Lt.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),ft===!0&&st.beginShadows();const K=y.state.shadowsArray;if(dt.render(K,w,G),ft===!0&&st.endShadows(),(Z&&R.hasRenderPass())===!1){const Ot=A.opaque,Tt=A.transmissive;if(y.setupLights(),G.isArrayCamera){const Rt=G.cameras;if(Tt.length>0)for(let Vt=0,Jt=Rt.length;Vt<Jt;Vt++){const ce=Rt[Vt];Ui(Ot,Tt,w,ce)}te&&Lt.render(w);for(let Vt=0,Jt=Rt.length;Vt<Jt;Vt++){const ce=Rt[Vt];_i(A,w,ce,ce.viewport)}}else Tt.length>0&&Ui(Ot,Tt,w,G),te&&Lt.render(w),_i(A,w,G)}V!==null&&O===0&&(Kt.updateMultisampleRenderTarget(V),Kt.updateRenderTargetMipmap(V)),Z&&R.end(T),w.isScene===!0&&w.onAfterRender(T,w,G),wt.resetDefaultState(),H=-1,X=null,b.pop(),b.length>0?(y=b[b.length-1],Kt.setTextureUnits(y.state.textureUnits),ft===!0&&st.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,L!==null&&L.renderEnd()};function Fi(w,G,$,Z){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){const Ot=G.isArrayCamera?vt:nt;if(!w.frustumCulled||w.intersectsFrustum(Ot)){Z&&Ut.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ht);const Tt=_t.update(w),Rt=w.material;Rt.visible&&A.push(w,Tt,Rt,$,Ut.z,null,G)}}else if(w.isMesh||w.isLine||w.isPoints){const Ot=G.isArrayCamera?vt:nt;if(!w.frustumCulled||w.intersectsFrustum(Ot)){const Tt=_t.update(w),Rt=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ut.copy(w.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Ut.copy(Tt.boundingSphere.center)),Ut.applyMatrix4(w.matrixWorld).applyMatrix4(ht)),Array.isArray(Rt)){const Vt=Tt.groups;for(let Jt=0,ce=Vt.length;Jt<ce;Jt++){const kt=Vt[Jt],ae=Rt[kt.materialIndex];ae&&ae.visible&&A.push(w,Tt,ae,$,Ut.z,kt,G)}}else Rt.visible&&A.push(w,Tt,Rt,$,Ut.z,null,G)}}}const yt=w.children;for(let Ot=0,Tt=yt.length;Ot<Tt;Ot++)Fi(yt[Ot],G,$,Z)}function _i(w,G,$,Z){const{opaque:K,transmissive:yt,transparent:Ot}=w;y.setupLightsView($),ft===!0&&st.setGlobalState(T.clippingPlanes,$),Z&&Mt.viewport(ct.copy(Z)),K.length>0&&xi(K,G,$),yt.length>0&&xi(yt,G,$),Ot.length>0&&xi(Ot,G,$),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Ui(w,G,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Z.id]===void 0){const kt=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Z.id]=new tn(1,1,{generateMipmaps:!0,type:kt?1016:1009,minFilter:1008,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}const yt=y.state.transmissionRenderTarget[Z.id],Ot=Z.viewport||ct;yt.setSize(Ot.z*T.transmissionResolutionScale,Ot.w*T.transmissionResolutionScale);const Tt=T.getRenderTarget(),Rt=T.getActiveCubeFace(),Vt=T.getActiveMipmapLevel();T.setRenderTarget(yt),T.getClearColor(B),Q=T.getClearAlpha(),Q<1&&T.setClearColor(16777215,.5),T.clear(),te&&Lt.render($);const Jt=T.toneMapping;T.toneMapping=0;const ce=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),y.setupLightsView(Z),ft===!0&&st.setGlobalState(T.clippingPlanes,Z),xi(w,$,Z),Kt.updateMultisampleRenderTarget(yt),Kt.updateRenderTargetMipmap(yt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ae=0,ye=G.length;ae<ye;ae++){const Me=G[ae],{object:ge,geometry:W,material:j,group:gt}=Me;if(j.side===2&&ge.layers.test(Z.layers)){const Ft=j.side;j.side=1,j.needsUpdate=!0,Ys(ge,$,Z,W,j,gt),j.side=Ft,j.needsUpdate=!0,kt=!0}}kt===!0&&(Kt.updateMultisampleRenderTarget(yt),Kt.updateRenderTargetMipmap(yt))}T.setRenderTarget(Tt,Rt,Vt),T.setClearColor(B,Q),ce!==void 0&&(Z.viewport=ce),T.toneMapping=Jt}function xi(w,G,$){const Z=G.isScene===!0?G.overrideMaterial:null;for(let K=0,yt=w.length;K<yt;K++){const Ot=w[K],{object:Tt,geometry:Rt,group:Vt}=Ot;let Jt=Ot.material;Jt.allowOverride===!0&&Z!==null&&(Jt=Z),Tt.layers.test($.layers)&&Ys(Tt,G,$,Rt,Jt,Vt)}}function Ys(w,G,$,Z,K,yt){L!==null&&K.isNodeMaterial&&L.setObject(w,K),w.onBeforeRender(T,G,$,Z,K,yt),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(T,G,$,Z,w,yt),K.transparent===!0&&K.side===2&&K.forceSinglePass===!1?(K.side=1,K.needsUpdate=!0,T.renderBufferDirect($,G,Z,K,w,yt),K.side=0,K.needsUpdate=!0,T.renderBufferDirect($,G,Z,K,w,yt),K.side=2):T.renderBufferDirect($,G,Z,K,w,yt),w.onAfterRender(T,G,$,Z,K,yt)}function Zs(w){let G=0;for(const $ of w)$.texture!==null&&G++;return G}function Fn(w,G,$){G.isScene!==!0&&(G=Qt);const Z=Xt.get(w),K=y.state.lights,yt=y.state.shadowsArray,Ot=K.state.version,Tt=lt.getParameters(w,K.state,yt,G,$,y.state.lightProbeGridArray),Rt=lt.getProgramCacheKey(Tt);let Vt=Z.programs;Z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?G.environment:null,Z.fog=G.fog;const Jt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Z.envMap=C.get(w.envMap||Z.environment,Jt),Z.envMapRotation=Z.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,Vt===void 0&&(w.addEventListener("dispose",ie),Vt=new Map,Z.programs=Vt,Z.programVariants=new Map);let ce=Vt.get(Rt);if(ce!==void 0){if(Z.currentProgram===ce&&Z.lightsStateVersion===Ot)return ms(w,Tt),ce}else Tt.uniforms=lt.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,$,Tt),w.onBeforeCompile(Tt,T),ce=lt.acquireProgram(Tt,Rt),Vt.set(Rt,ce),Z.uniforms=Tt.uniforms;const kt=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(kt.clippingPlanes=st.uniform),ms(w,Tt),Z.needsLights=ga(w),Z.lightsStateVersion=Ot,Z.needsLights&&(kt.ambientLightColor.value=K.state.ambient,kt.sunLights.value=K.state.sun,kt.sunLightShadows.value=K.state.sunShadow,kt.directionalLights.value=K.state.directional,kt.directionalLightShadows.value=K.state.directionalShadow,kt.spotLights.value=K.state.spot,kt.spotLightShadows.value=K.state.spotShadow,kt.rectAreaLights.value=K.state.rectArea,kt.ltc_1.value=K.state.rectAreaLTC1,kt.ltc_2.value=K.state.rectAreaLTC2,kt.pointLights.value=K.state.point,kt.pointLightShadows.value=K.state.pointShadow,kt.hemisphereLights.value=K.state.hemi,kt.sunShadowMatrix.value=K.state.sunShadowMatrix,kt.sunShadowCascade.value=K.state.sunShadowCascade,kt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,kt.spotLightMatrix.value=K.state.spotLightMatrix,kt.spotLightMap.value=K.state.spotLightMap,kt.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=Zs(y.state.lightProbeGridArray),Z.currentProgram=ce,Z.uniformsList=null,ce}function Ks(w,G,$,Z,K){const yt=Xt.get(w),Ot=yt.currentProgram.id+","+Z+","+K;let Tt=yt.programVariants.get(Ot);return Tt===void 0?(Tt=Fn(w,G,$),yt.programVariants.set(Ot,Tt)):(yt.currentProgram=Tt,yt.uniformsList=null,yt.outputColorSpace=Z,yt.toneMapping=K),Tt}function Js(w){if(w.uniformsList===null){const G=w.currentProgram.getUniforms();w.uniformsList=Vr.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function ms(w,G){const $=Xt.get(w);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function $s(w,G,$,Z,K){G.isScene!==!0&&(G=Qt),Kt.resetTextureUnits();const yt=G.fog,Ot=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?G.environment:null,Tt=V===null?T.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:pe.workingColorSpace,Rt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Vt=C.get(Z.envMap||Ot,Rt),Jt=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ce=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),kt=!!$.morphAttributes.position,ae=!!$.morphAttributes.normal,ye=!!$.morphAttributes.color;let Me=0;Z.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Me=T.toneMapping);const ge=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,W=ge!==void 0?ge.length:0,j=Xt.get(Z),gt=y.state.lights;if(ft===!0&&(xt===!0||w!==X)){const be=w===X&&Z.id===H;st.setState(Z,w,be)}let Ft=!1,xe=!1;Z.version===j.__version?j.needsLights&&j.lightsStateVersion!==gt.state.version||K.isBatchedMesh&&j.batching===!1||!K.isBatchedMesh&&j.batching===!0||K.isBatchedMesh&&j.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&j.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&j.instancing===!1||!K.isInstancedMesh&&j.instancing===!0||K.isSkinnedMesh&&j.skinning===!1||!K.isSkinnedMesh&&j.skinning===!0||K.isInstancedMesh&&j.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&j.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&j.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&j.instancingMorph===!1&&K.morphTexture!==null||j.envMap!==Vt||Z.fog===!0&&j.fog!==yt||j.numClippingPlanes!==void 0&&(j.numClippingPlanes!==st.numPlanes||j.numIntersection!==st.numIntersection)||j.vertexAlphas!==Jt||j.vertexTangents!==ce||j.morphTargets!==kt||j.morphNormals!==ae||j.morphColors!==ye||j.morphTargetsCount!==W||j.numLightProbeGrids!==Zs(y.state.lightProbeGridArray)?Ft=!0:(j.outputColorSpace!==Tt||j.toneMapping!==Me)&&(xe=!0):(Ft=!0,j.__version=Z.version);let oe=j.currentProgram;(Ft===!0||xe===!0)&&(oe=xe===!0?Ks(Z,G,K,Tt,Me):Fn(Z,G,K),L&&Z.isNodeMaterial&&L.onUpdateProgram(Z,oe,j));let Be=!1,ln=!1,Sn=!1;const de=oe.getUniforms(),Te=j.uniforms;if(Mt.useProgram(oe.program)&&(Be=!0,ln=!0,Sn=!0),Z.id!==H&&(H=Z.id,ln=!0),Be||X!==w){Mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),de.setValue(z,"projectionMatrix",w.projectionMatrix),de.setValue(z,"viewMatrix",w.matrixWorldInverse);const Ue=de.map.cameraPosition;Ue!==void 0&&Ue.setValue(z,Ht.setFromMatrixPosition(w.matrixWorld)),le.logarithmicDepthBuffer&&de.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&de.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),X!==w&&(X=w,ln=!0,Sn=!0)}if(j.needsLights&&(gt.state.sunShadowMap.length>0&&de.setValue(z,"sunShadowMap",gt.state.sunShadowMap,Kt),gt.state.directionalShadowMap.length>0&&de.setValue(z,"directionalShadowMap",gt.state.directionalShadowMap,Kt),gt.state.spotShadowMap.length>0&&de.setValue(z,"spotShadowMap",gt.state.spotShadowMap,Kt),gt.state.pointShadowMap.length>0&&de.setValue(z,"pointShadowMap",gt.state.pointShadowMap,Kt)),K.isSkinnedMesh){de.setOptional(z,K,"bindMatrix"),de.setOptional(z,K,"bindMatrixInverse");const be=K.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),de.setValue(z,"boneTexture",be.boneTexture,Kt))}K.isBatchedMesh&&(de.setOptional(z,K,"batchingTexture"),de.setValue(z,"batchingTexture",K._matricesTexture,Kt),de.setOptional(z,K,"batchingIdTexture"),de.setValue(z,"batchingIdTexture",K._indirectTexture,Kt),de.setOptional(z,K,"batchingColorTexture"),K._colorsTexture!==null&&de.setValue(z,"batchingColorTexture",K._colorsTexture,Kt));const nn=$.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&N.update(K,$,oe),(ln||j.receiveShadow!==K.receiveShadow)&&(j.receiveShadow=K.receiveShadow,de.setValue(z,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&G.environment!==null&&(Te.envMapIntensity.value=G.environmentIntensity),Te.dfgLUT!==void 0&&(Te.dfgLUT.value=Fg()),ln){if(de.setValue(z,"toneMappingExposure",T.toneMappingExposure),j.needsLights&&ma(Te,Sn),yt&&Z.fog===!0&&Et.refreshFogUniforms(Te,yt),Et.refreshMaterialUniforms(Te,Z,at,it,y.state.transmissionRenderTarget[w.id]),j.needsLights&&j.numLightProbeGrids>0){const be=M;let Ue=0;for(const dn of y.state.lightProbeGridArray)dn.texture!==null&&(be.textures[Ue]=dn.texture,be.min[Ue]=dn.boundingBox.min,be.max[Ue]=dn.boundingBox.max,be.resolution[Ue]=dn.resolution,be.intensity[Ue]=dn.intensity,Ue++);for(const dn in be)be[dn].length=Ue;Te.probesSH.value=be.textures,Te.probesMin.value=be.min,Te.probesMax.value=be.max,Te.probesResolution.value=be.resolution,Te.probesIntensity.value=be.intensity}Vr.upload(z,Js(j),Te,Kt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Vr.upload(z,Js(j),Te,Kt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&de.setValue(z,"center",K.center),de.setValue(z,"modelViewMatrix",K.modelViewMatrix),de.setValue(z,"normalMatrix",K.normalMatrix),de.setValue(z,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){const be=Z.uniformsGroups;for(let Ue=0,dn=be.length;Ue<dn;Ue++){const Un=be[Ue];Dt.update(Un,oe),Dt.bind(Un,oe)}}return oe}function ma(w,G){w.ambientLightColor.needsUpdate=G,w.sunLights.needsUpdate=G,w.sunLightShadows.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function ga(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(w,G,$){const Z=Xt.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Xt.get(w.texture).__webglTexture=G,Xt.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:$,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){const $=Xt.get(w);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,$=0){V=w,I=G,O=$;let Z=null,K=!1,yt=!1;if(w){const Tt=Xt.get(w);if(Tt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(z.FRAMEBUFFER,Tt.__webglFramebuffer),ct.copy(w.viewport),q.copy(w.scissor),J=w.scissorTest,Mt.viewport(ct),Mt.scissor(q),Mt.setScissorTest(J),H=-1;return}else if(Tt.__webglFramebuffer===void 0)Kt.setupRenderTarget(w);else if(Tt.__hasExternalTextures)Kt.rebindTextures(w,Xt.get(w.texture).__webglTexture,Xt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Jt=w.depthTexture;if(Tt.__boundDepthTexture!==Jt){if(Jt!==null&&Xt.has(Jt)&&(w.width!==Jt.image.width||w.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(w)}}const Rt=w.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(yt=!0);const Vt=Xt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Vt[G])?Z=Vt[G][$]:Z=Vt[G],K=!0):w.samples>0&&Kt.useMultisampledRTT(w)===!1?Z=Xt.get(w).__webglMultisampledFramebuffer:Array.isArray(Vt)?Z=Vt[$]:Z=Vt,ct.copy(w.viewport),q.copy(w.scissor),J=w.scissorTest}else ct.copy(ot).multiplyScalar(at).round(),q.copy(St).multiplyScalar(at).round(),J=Zt;if($!==0&&(Z=D),Mt.bindFramebuffer(z.FRAMEBUFFER,Z)&&Mt.drawBuffers(w,Z),Mt.viewport(ct),Mt.scissor(q),Mt.setScissorTest(J),K){const Tt=Xt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,Tt.__webglTexture,$)}else if(yt){const Tt=G;for(let Rt=0;Rt<w.textures.length;Rt++){const Vt=Xt.get(w.textures[Rt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Rt,Vt.__webglTexture,$,Tt)}}else if(w!==null&&$!==0){const Tt=Xt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Tt.__webglTexture,$)}H=-1};function Qs(w){const G=Xt.get(w);return(G.__readFormat!==w.format||G.__readType!==w.type)&&(G.__readFormat=w.format,G.__readType=w.type,G.__formatReadable=le.textureFormatReadable(w.format),G.__typeReadable=le.textureTypeReadable(w.type)),G}this.readRenderTargetPixels=function(w,G,$,Z,K,yt,Ot,Tt=0){if(!(w&&w.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ot!==void 0&&(Rt=Rt[Ot]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){const Vt=Mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Rt);try{const Jt=w.textures[Tt],ce=Jt.format,kt=Jt.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Tt);const ae=Qs(Jt);if(ae.__formatReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-Z&&$>=0&&$<=w.height-K&&z.readPixels(G,$,Z,K,bt.convert(ce),bt.convert(kt),yt)}finally{Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(w,G,$,Z,K,yt,Ot,Tt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ot!==void 0&&(Rt=Rt[Ot]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(G>=0&&G<=w.width-Z&&$>=0&&$<=w.height-K){const Vt=Mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Rt);const Jt=w.textures[Tt],ce=Jt.format,kt=Jt.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Tt);const ae=Qs(Jt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ye=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ye),z.bufferData(z.PIXEL_PACK_BUFFER,yt.byteLength,z.STREAM_READ),z.readPixels(G,$,Z,K,bt.convert(ce),bt.convert(kt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Vt);const Me=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ih(z,Me,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ye),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,yt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ye),z.deleteSync(Me),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,$=0){const Z=Math.pow(2,-$),K=Math.floor(w.image.width*Z),yt=Math.floor(w.image.height*Z),Ot=G!==null?G.x:0,Tt=G!==null?G.y:0;Kt.setTexture2D(w,0),Mt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Ot,Tt,K,yt),Mt.unbindTexture()},this.copyTextureToTexture=function(w,G,$=null,Z=null,K=0,yt=0){let Ot,Tt,Rt,Vt,Jt,ce,kt,ae,ye;const Me=w.isCompressedTexture?w.mipmaps[yt]:w.image;if($!==null)Ot=$.max.x-$.min.x,Tt=$.max.y-$.min.y,Rt=$.isBox3?$.max.z-$.min.z:1,Vt=$.min.x,Jt=$.min.y,ce=$.isBox3?$.min.z:0;else{const de=Math.pow(2,-K);Ot=Math.floor(w.width*de),Tt=Math.floor(w.height*de),w.isDataArrayTexture?Rt=Me.depth:w.isData3DTexture?Rt=Math.floor(Me.depth*de):Rt=1,Vt=0,Jt=0,ce=0}Z!==null?(kt=Z.x,ae=Z.y,ye=Z.z):(kt=0,ae=0,ye=0);const ge=bt.convert(G.format),W=bt.convert(G.type);let j;G.isData3DTexture?(Kt.setTexture3D(G,0),j=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Kt.setTexture2DArray(G,0),j=z.TEXTURE_2D_ARRAY):(Kt.setTexture2D(G,0),j=z.TEXTURE_2D),Mt.activeTexture(z.TEXTURE0),Mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),Mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Mt.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);const gt=Mt.getParameter(z.UNPACK_ROW_LENGTH),Ft=Mt.getParameter(z.UNPACK_IMAGE_HEIGHT),xe=Mt.getParameter(z.UNPACK_SKIP_PIXELS),oe=Mt.getParameter(z.UNPACK_SKIP_ROWS),Be=Mt.getParameter(z.UNPACK_SKIP_IMAGES);Mt.pixelStorei(z.UNPACK_ROW_LENGTH,Me.width),Mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Me.height),Mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Vt),Mt.pixelStorei(z.UNPACK_SKIP_ROWS,Jt),Mt.pixelStorei(z.UNPACK_SKIP_IMAGES,ce);const ln=w.isDataArrayTexture||w.isData3DTexture,Sn=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){const de=Xt.get(w),Te=Xt.get(G),nn=Xt.get(de.__renderTarget),be=Xt.get(Te.__renderTarget);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,nn.__webglFramebuffer),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ue=0;Ue<Rt;Ue++)ln&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.get(w).__webglTexture,K,ce+Ue),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.get(G).__webglTexture,yt,ye+Ue)),z.blitFramebuffer(Vt,Jt,Vt+Ot,Jt+Tt,kt,ae,kt+Ot,ae+Tt,z.DEPTH_BUFFER_BIT,z.NEAREST);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||Xt.has(w)){const de=Xt.get(w),Te=Xt.get(G);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,F),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let nn=0;nn<Rt;nn++)ln?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,de.__webglTexture,K,ce+nn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,de.__webglTexture,K),Sn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Te.__webglTexture,yt,ye+nn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Te.__webglTexture,yt),K!==0?z.blitFramebuffer(Vt,Jt,Vt+Ot,Jt+Tt,kt,ae,kt+Ot,ae+Tt,z.COLOR_BUFFER_BIT,z.NEAREST):Sn?z.copyTexSubImage3D(j,yt,kt,ae,ye+nn,Vt,Jt,Ot,Tt):z.copyTexSubImage2D(j,yt,kt,ae,Vt,Jt,Ot,Tt);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Sn?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(j,yt,kt,ae,ye,Ot,Tt,Rt,ge,W,Me.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(j,yt,kt,ae,ye,Me.width,Me.height,Rt,ge,Me.data):z.texSubImage3D(j,yt,kt,ae,ye,Ot,Tt,Rt,ge,W,Me):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,yt,kt,ae,Ot,Tt,ge,W,Me.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,yt,kt,ae,Me.width,Me.height,ge,Me.data):z.texSubImage2D(z.TEXTURE_2D,yt,kt,ae,Ot,Tt,ge,W,Me);Mt.pixelStorei(z.UNPACK_ROW_LENGTH,gt),Mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ft),Mt.pixelStorei(z.UNPACK_SKIP_PIXELS,xe),Mt.pixelStorei(z.UNPACK_SKIP_ROWS,oe),Mt.pixelStorei(z.UNPACK_SKIP_IMAGES,Be),yt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&z.generateMipmap(j),Mt.unbindTexture()},this.initRenderTarget=function(w){Xt.get(w).__webglFramebuffer===void 0&&Kt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Kt.setTextureCube(w,0):w.isData3DTexture?Kt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Kt.setTexture2DArray(w,0):Kt.setTexture2D(w,0),Mt.unbindTexture()},this.resetState=function(){I=0,O=0,V=null,Mt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}const Wr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ps{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Og=new ko(-1,1,1,-1,0,1);class Bg extends De{constructor(){super(),this.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new fe([0,2,0,0,2,0],2))}}const zg=new Bg;class Wo{constructor(t){this._mesh=new Se(zg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Og)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Gg extends ps{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof rn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ws.clone(t.uniforms),this.material=new rn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Wo(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class yc extends ps{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class kg extends ps{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Hg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new ut);this._width=i.width,this._height=i.height,e=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:1016}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gg(Wr),this.copyPass.material.blending=0,this.timer=new Uf}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}yc!==void 0&&(a instanceof yc?i=!0:a instanceof kg&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Ur={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Vg extends ps{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ws.clone(Ur.uniforms),this.material=new xu({name:Ur.name,uniforms:this.uniforms,vertexShader:Ur.vertexShader,fragmentShader:Ur.fragmentShader}),this._fsQuad=new Wo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},pe.getTransfer(this._outputColorSpace)===ve&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Wg extends ps{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Wt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const Xg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class us extends ps{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new ut(t.x,t.y):new ut(256,256),this.clearColor=new Wt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,a,{type:1016,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const h=new tn(r,a,{type:1016,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+l,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new tn(r,a,{type:1016,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+l,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=Xg;this.highPassUniforms=Ws.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new ut(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ws.clone(Wr.uniforms),this.blendMaterial=new rn({uniforms:this.copyUniforms,vertexShader:Wr.vertexShader,fragmentShader:Wr.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Wt,this._oldClearAlpha=1,this._basic=new vn,this._fsQuad=new Wo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ut(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=us.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=us.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const s=[],r=[];for(let a=1;a<t;a+=2){const o=e[a],c=a+1<t?e[a+1]:0,u=o+c;s.push((a*o+(a+1)*c)/u),r.push(u)}return new rn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ut(.5,.5)},direction:{value:new ut(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new rn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}us.BlurDirectionX=new ut(1,0);us.BlurDirectionY=new ut(0,1);function pa(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new De;c.morphTargetsRelative=o;let u=0;for(let l=0;l<n.length;++l){const h=n[l];let f=0,p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,g,l),u+=g}}if(e){let l=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+l);l+=n[f].attributes.position.count}c.setIndex(h)}for(const l in r){const h=bc(r[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,h)}for(const l in a){const h=a[l][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let f=0;f<h;++f){const p=[];for(let x=0;x<a[l].length;++x)p.push(a[l][x][f]);const g=bc(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(g)}}}return c}function bc(n){let t,e,i,s=-1,r=0;for(let u=0;u<n.length;++u){const l=n[u];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=l.normalized),i!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const h=l.isInterleavedBufferAttribute?1015:l.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}const a=new t(r),o=new an(a,e,i);let c=0;for(let u=0;u<n.length;++u){const l=n[u];if(l.isInterleavedBufferAttribute){const h=c/e;for(let f=0,p=l.count;f<p;f++)for(let g=0;g<e;g++){const x=l.getComponent(f,g);o.setComponent(f+h,g,x)}}else a.set(l.array,c);c+=l.count*e}return s!==void 0&&(o.gpuType=s),o}const qg=new Float64Array(1);new Int32Array(qg.buffer);function Yg(n,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);const i=n.index?n.toNonIndexed():n,s=i.attributes.position,r=s.count;let a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let A=0;A<r;A++)a[3*A+0]=s.getX(A),a[3*A+1]=s.getY(A),a[3*A+2]=s.getZ(A)}const o=Math.cos(t),c=(1+1e-10)/e,u=r/3,l=new Float64Array(u*3);for(let A=0;A<u;A++){const y=9*A,_=a[y+0],b=a[y+1],R=a[y+2],T=a[y+3],P=a[y+4],L=a[y+5],D=a[y+6],F=a[y+7],k=a[y+8],I=D-T,O=F-P,V=k-L,H=_-T,X=b-P,ct=R-L,q=O*ct-V*X,J=V*H-I*ct,B=I*X-O*H,Q=1/(Math.sqrt(q*q+J*J+B*B)||1);l[3*A+0]=q*Q,l[3*A+1]=J*Q,l[3*A+2]=B*Q}const h=new Int32Array(r),f=new Float64Array(r*3);let p=1;for(;p<r*2;)p<<=1;const g=p-1,x=new Int32Array(p);let d=0;for(let A=0;A<r;A++){const y=3*A,_=Math.trunc(a[y+0]*c),b=Math.trunc(a[y+1]*c),R=Math.trunc(a[y+2]*c);let T=(Math.imul(_,73856093)^Math.imul(b,19349663)^Math.imul(R,83492791))&g;for(;;){const P=x[T];if(P===0){const D=3*d;f[D+0]=_,f[D+1]=b,f[D+2]=R,x[T]=d+1,h[A]=d++;break}const L=3*(P-1);if(f[L+0]===_&&f[L+1]===b&&f[L+2]===R){h[A]=P-1;break}T=T+1&g}}const m=new Int32Array(d+1);for(let A=0;A<r;A++)m[h[A]+1]++;for(let A=0;A<d;A++)m[A+1]+=m[A];const v=new Int32Array(r),S=m.slice(0,d);for(let A=0;A<u;A++){const y=3*A;v[S[h[y+0]]++]=A,v[S[h[y+1]]++]=A,v[S[h[y+2]]++]=A}const M=new Float32Array(r*3);for(let A=0;A<u;A++){const y=3*A,_=l[y+0],b=l[y+1],R=l[y+2];for(let T=0;T<3;T++){const P=y+T,L=h[P];let D=0,F=0,k=0;for(let O=m[L],V=m[L+1];O<V;O++){const H=3*v[O],X=l[H+0],ct=l[H+1],q=l[H+2];_*X+b*ct+R*q>o&&(D+=X,F+=ct,k+=q)}const I=1/(Math.sqrt(D*D+F*F+k*k)||1);M[3*P+0]=D*I,M[3*P+1]=F*I,M[3*P+2]=k*I}}return i.setAttribute("normal",new an(M,3,!1)),i}const Zg=new U(0,1,0),Ec=new U(1,1,1),ia=!window.matchMedia("(pointer: coarse)").matches,io=(()=>{const n=[],t=(...s)=>{const[r,a,o]=s.map(([l,h,f,p])=>new U(l,h,f).multiplyScalar(.8).setComponent(p,[l,h,f][p])),c=r.clone().add(a).add(o),u=a.clone().sub(r).cross(o.clone().sub(r));n.push(...u.dot(c)>0?s:[s[0],s[2],s[1]])},e=(s,r,a,o)=>{t(s,r,a),t(s,a,o)},i=(s,r,a,o,c=s)=>{const u=[0,0,0];return[u[s],u[(s+1)%3],u[(s+2)%3]]=[r,a,o],[u[0],u[1],u[2],c]};for(let s=0;s<3;s++){const[r,a]=[(s+1)%3,(s+2)%3];for(const o of[-1,1])e(i(s,o,-1,-1),i(s,o,1,-1),i(s,o,1,1),i(s,o,-1,1));for(const o of[-1,1])for(const c of[-1,1])e(i(s,-1,o,c,r),i(s,1,o,c,r),i(s,1,o,c,a),i(s,-1,o,c,a))}for(const s of[-1,1])for(const r of[-1,1])for(const a of[-1,1])t([s,r,a,0],[s,r,a,1],[s,r,a,2]);return n})();function Tc(n){const t=Math.min(...n);if(!ia||t<.05)return new Pn(...n);const e=Math.min(.045,t*.2),i=new Float32Array(io.length*3),s=new Float32Array(io.length*3);io.forEach((a,o)=>{const c=a[3];for(let u=0;u<3;u++)i[o*3+u]=a[u]*(n[u]/2-(u===c?0:e));s[o*3+c]=a[c]});const r=new De;return r.setAttribute("position",new an(i,3)),r.setAttribute("normal",new an(s,3)),r}const wc=(n,t)=>ia&&n>6?Math.max(n,t>.45?36:18):n;class Yt{constructor(){Oi(this,"frame",new $t);Oi(this,"parts",new Map)}add(t,e,i){const s=e.index?e.toNonIndexed():e;s.deleteAttribute("uv"),s.applyMatrix4(i).applyMatrix4(this.frame);const r=this.parts.get(t);return r?r.push(s):this.parts.set(t,[s]),this}place(t,e,i,s=0){this.frame.makeRotationY(s).setPosition(t,e,i)}put(t,e,i=[0,0,0],s=[0,0,0]){const r=new ri().setFromEuler(new on(...s));return this.add(t,e,new $t().compose(new U(...i),r,Ec))}box(t,e,i,s){return this.put(t,Tc(e),i,s)}cyl(t,e,i,s,r,a=16,o){return this.put(t,new Hn(e,i,s,wc(a,Math.max(e,i))),r,o)}beam(t,e,i,s){const r=new U(...e),a=new U(...i),o=a.clone().sub(r),c=o.length(),u=new ri().setFromUnitVectors(Zg,o.normalize()),l=r.add(a).multiplyScalar(.5);return this.add(t,Tc([s,c,s]),new $t().compose(l,u,Ec))}pipe(t,e,i,s=28,r=10){const a=new ua(e.map(o=>new U(...o)),!1,"catmullrom",.35);return this.put(t,new zo(a,ia?s*2:s,i,wc(r,i),!1))}lathe(t,e,i,s=20){const r=e.map(([a,o])=>new ut(a,o));return this.put(t,Yg(new Bo(r,ia?Math.max(s,40):s),.6),i)}build(t=!0){const e=new Ge;for(const[i,s]of this.parts){const r=new Se(pa(s),i);r.castShadow=t,r.receiveShadow=t,e.add(r),s.forEach(a=>a.dispose())}return this.parts.clear(),e}}const _e=(n,t={})=>new Ci({color:n,roughness:.82,metalness:.05,...t}),$n=(n,t)=>new vn({color:new Wt(n).multiplyScalar(t)}),Kg=()=>({rust:_e("#a63f28"),rustDark:_e("#74301f"),steel:_e("#3b6270",{metalness:.2,roughness:.6}),steelDark:_e("#213a44",{metalness:.2,roughness:.6}),yellow:_e("#eba921"),cream:_e("#efdfbd"),brick:_e("#b3563f"),roof:_e("#41505a"),concrete:_e("#a7a598"),ground:_e("#8c9b62",{roughness:1}),gravel:_e("#867d6e",{roughness:1}),leaf:_e("#5f7f45",{roughness:1}),leafDark:_e("#466a42",{roughness:1}),wood:_e("#8b5e3c"),paper:_e("#f7f2e6"),coal:_e("#1d2226",{roughness:.7}),signalRed:_e("#c9302a"),markerGlow:$n("#ffc832",1.05),smoke:_e("#f7f3ea",{roughness:1}),denim:_e("#2f4468"),jacket:_e("#2468b8"),fur:_e("#26262c"),water:_e("#4d9dba",{roughness:.4}),asphalt:_e("#3c4348"),blossom:_e("#eda3b1",{roughness:1}),skin:_e("#e0a987"),hivis:_e("#f2701d"),gold:_e("#f0b429",{metalness:.35,roughness:.4}),teal:_e("#1f8f8a"),pink:_e("#e5007e"),blue:_e("#1450ff"),lamp:_e("#35505c",{emissive:"#ffc56b",emissiveIntensity:0}),molten:$n("#ff6a00",1),signal:$n("#ff3b2a",1),screen:$n("#24465c",1),codeA:$n("#58c7e8",1),codeB:$n("#ffb547",1),codeC:$n("#7fe0a8",1),heart:$n("#ff5f7e",1.1),signalGreen:$n("#4fe3a1",1.1)});class Ne{constructor(t,e){Oi(this,"velocity",0);Oi(this,"value");Oi(this,"time");this.value=t,this.time=e}to(t,e){const i=2/this.time,s=i*e,r=1/(1+s+.48*s*s+.235*s*s*s),a=this.value-t,o=(this.velocity+i*a)*e;return this.velocity=(this.velocity-i*o)*r,this.value=t+(a+o)*r,this.value}set(t){this.value=t,this.velocity=0}}const[so,Or,Ac]=[.52,.107,.012],[ro,Qn]=[768,158],yo={height:1.84,depth:.45};function Jg(n){var r;const t=document.createElement("canvas");t.width=ro*2,t.height=Qn*n.en.length;const e=t.getContext("2d"),i=()=>{e.fillStyle="#fffaf0",e.fillRect(0,0,t.width,t.height),e.textBaseline="middle",["en","cs"].forEach((a,o)=>n[a].forEach((c,u)=>{const[l,h]=[o*ro,u*Qn];e.fillStyle="#10222b",e.fillRect(l+18,h+18,Qn-36,Qn-36),e.font='800 78px Archivo, "Segoe UI", Arial, sans-serif',e.textAlign="left",e.fillText(c,l+Qn+14,h+Qn*.53,ro-Qn-40),e.fillStyle="#fffaf0",e.textAlign="center",e.fillText(String(n.en.length-1-u),l+Qn/2,h+Qn*.53)}))};i();const s=new Ni(t);return s.colorSpace=ke,s.anisotropy=8,(r=document.fonts)==null||r.load("800 78px Archivo","Žk").then(()=>{i(),s.needsUpdate=!0}).catch(()=>{}),s}function $g(n,t){const e=t.en.length,i=Jg(t),s=e*Or+(e-1)*Ac,r=new Yt().box(n.yellow,[so+.08,s+.08,.05],[0,0,-.055]).box(n.steelDark,[so+.04,s+.04,.05],[0,0,-.045]).build(!1);r.position.set(0,yo.height,-.45);const a=Array.from({length:e},(h,f)=>{const p=new Mn(so,Or),g=p.attributes.uv;for(let d=0;d<g.count;d++)g.setXY(d,g.getX(d)/2,1-(f+1-g.getY(d))/e);const x=new Se(p,new vn({map:i}));return x.position.y=s/2-Or/2-f*(Or+Ac),x.userData.floor=f,x.layers.enable(1),r.add(x),x}),[o,c,u]=[new Wt("#ddd3bb"),new Wt("#ffc21f"),new Wt("#85827a")],l=a.map(()=>0);return{group:r,find(h){var f;return((f=h.intersectObjects(a,!1)[0])==null?void 0:f.object.userData.floor)??null},press(h){l[h]=.3},update(h,f,p,g){a.forEach((x,d)=>{l[d]=Math.max(0,l[d]-h),x.position.z=l[d]>0?-.014:0,x.material.color.copy(d===f?c:d===p?u:o).multiplyScalar(1-g*.18)})},setLanguage(h){i.offset.x=h==="cs"?.5:0}}}const ee=[16.4,12.4,8.4,4.4],Di=[9.5,13.7,17.9,22.1],Dn=-20,Oe=12.5,bo=6.1,we={left:4.3,right:6.6,back:1.5,edge:3.36,front:5,height:.8,steps:3,tread:.42},Qg={from:-17,to:24.3,near:9.7,far:7.9},wi={x:[-33,-25.5,-15,-7,7,14.5,22,29.5],z:10.1},Vn=11,Fe={left:-38,right:38,back:-21,front:22},Ai={left:-50,right:50,back:-21,front:44,top:40,corner:14},Ti=1.6,Cn=[0,-6,-12,-18,-24,-30],fn=[[-1,-1],[1,-1],[1,1],[-1,1]],Nu=n=>()=>(n=n*16807%2147483647,n/2147483647),Eo=()=>new vn({color:"#000000"});function Fu(n,t,e,i){for(const[s,r,a,o]of i){n.beam(t,[s,e+.95,r],[a,e+.95,o],.09);const c=Math.max(1,Math.round(Math.hypot(a-s,o-r)/1.7));for(let u=0;u<=c;u++){const l=u/c;n.beam(t,[s+(a-s)*l,e,r+(o-r)*l],[s+(a-s)*l,e+.95,r+(o-r)*l],.07)}}}function jg(n,t){const{left:e,right:i,back:s,edge:r,front:a,height:o,steps:c,tread:u}=we,[l,h]=[(e+i)/2,i-e];n.box(t.concrete,[h,o,a-r],[l,o/2,(r+a)/2]),n.box(t.concrete,[h,o,.2],[l,o/2,s+.1]),n.box(t.concrete,[.24,o,r-s],[i-.12,o/2,(s+r)/2]),n.box(t.steelDark,[h,.1,r-s],[l,.1,(s+r)/2]),n.box(t.yellow,[h,.03,.14],[l,o+.01,r+.07]);const f=o/(c+1);for(let g=0;g<c;g++){const x=o-f*(g+1),d=a+u*(g+.5);n.box(t.concrete,[h,x,u],[l,x/2,d]),n.box(t.yellow,[h,.03,.08],[l,x+.01,d+u/2-.04])}n.box(t.yellow,[h,.03,.08],[l,o+.01,a-.04]);const p=a+u*c;for(const g of[e+.07,i-.07])n.beam(t.yellow,[g,o,a],[g,o+.95,a],.08),n.beam(t.yellow,[g,0,p],[g,1.05,p],.08),n.beam(t.yellow,[g,o+.95,a],[g,1.05,p],.09);n.beam(t.yellow,[i-.07,o+.95,r+.1],[i-.07,o+.95,a],.09),n.beam(t.yellow,[i-.07,o,r+.1],[i-.07,o+.95,r+.1],.08),n.beam(t.yellow,[i-.07,o+.5,r+.1],[i-.07,o+.5,a],.06),n.box(t.yellow,[1.5,.62,.1],[5.39,3.95,3.56]),n.put(t.steelDark,new Hn(.22,.22,.06,3),[5.08,3.92,3.62],[-Math.PI/2,0,0]),n.put(t.steelDark,new Hn(.22,.22,.06,3),[5.7,3.98,3.62],[Math.PI/2,0,0]),n.box(t.lamp,[1.5,.07,.24],[5.39,3.6,3.62])}function t_(n){const t=new Yt,e=3.5,{left:i,back:s}=we;t.box(n.concrete,[i+5.25,.7,10.5],[(i-5.25)/2,.35,0]),t.box(n.concrete,[5.25-i,.7,s+5.25],[(i+5.25)/2,.35,(s-5.25)/2]),jg(t,n),t.lathe(n.rust,[[0,.7],[2.35,.7],[2.35,3.2],[2.75,5],[2.65,6],[1.75,14.2],[1.45,15.2],[1.45,17.6],[0,17.9]],[0,0,0]);for(const[I,O]of[[2.5,2.8],[2.62,7],[2.3,9.8],[2,12.9]])t.cyl(n.rustDark,I,I,.32,[0,O,0],20);t.put(n.yellow,new Wn(3.15,.34,8,28),[0,2.9,0],[Math.PI/2,0,0]);for(const[I,O]of fn)t.beam(n.steel,[I*e,.6,O*e],[I*e,20,O*e],.42);const r=[.7,...[...ee].reverse(),20];for(let I=0;I<r.length-1;I++)fn.forEach(([O,V],H)=>{const[X,ct]=fn[(H+1)%4];V===1&&ct===1||I===4&&O===-1&&X===-1||(t.beam(n.steel,[O*e,r[I],V*e],[X*e,r[I+1],ct*e],.16),(O!==1||X!==1)&&t.beam(n.steel,[X*e,r[I],ct*e],[O*e,r[I+1],V*e],.16))});const a=[],o=new Ge;ee.forEach((I,O)=>{const H=4.35+Ti;for(const[Q,tt,it,at]of[[4.35*2,1.7+Ti,0,H-(1.7+Ti)/2],[4.35*2,1.7,0,.85-4.35],[1.7,4.35*2,4.35-.85,0],[1.7,4.35*2,.85-4.35,0]])t.box(n.steelDark,[Q,.26,tt],[it,I,at]);const X=4.35-.08,ct=O===0?[[-X,H-.08,-X,1.7],[-X,-.4,-X,-X]]:[[-X,H-.08,-X,-X]];Fu(t,n.yellow,I+.1,[...ct,[-X,-X,X,-X],[X,-X,X,1.9],[X,3.35,X,H-.08],[X,H-.08,-X,H-.08]]);const q=new Yt,J=Eo();for(const[Q,tt,it,at]of[[4.35*2+.2,.14,0,H+.05],[4.35*2+.2,.14,0,-4.35-.05],[.14,4.35*2+Ti,4.35+.05,Ti/2],[.14,4.35*2+Ti,-4.35-.05,Ti/2]])q.box(J,[Q,.3,tt],[it,I,at]);const B=q.build(!1).children[0];a.push(B),o.add(B);for(const[Q,tt]of fn)t.box(n.lamp,[.3,.3,.3],[Q*(4.35-.3),I+1.1,tt>0?H-.25:.3-4.35])});for(const[I,O]of fn)t.pipe(n.yellow,[[I*.9,17,O*.9],[I*1.9,18.6,O*1.9],[I*1.5,20.4,O*1.5],[0,21.6,0]],.36,16,8);t.pipe(n.yellow,[[0,21.4,0],[-2.4,22,-2],[-5.4,19,-4.4],[-7.2,13,-6],[-7.2,9.6,-6]],.68,34,12),t.lathe(n.steel,[[0,1.6],[.6,1.6],[2,4.2],[2,8],[.7,9.8],[0,9.8]],[-7.2,0,-6],14);for(const[I,O]of fn)t.beam(n.steelDark,[-7.2+I*1.7,0,-6+O*1.7],[-7.2+I*1.5,5,-6+O*1.5],.24);t.cyl(n.steelDark,.62,.8,7.5,[0,24,0],10);const c=[];for(let I=0;I<=40;I++){const O=I/40*Math.PI*5,V=2.5-I*.012;c.push([Math.cos(O)*V,20.4+I/40*5.6,Math.sin(O)*V])}t.pipe(n.steel,c,.2,130,6);for(let I=0;I<=40;I+=4)t.beam(n.steel,[0,c[I][1],0],c[I],.1);t.cyl(n.steel,2.9,2.3,.5,[0,26.5,0],18),t.cyl(n.lamp,2.7,2.7,1.35,[0,27.4,0],18);for(let I=0;I<9;I++){const O=I/9*Math.PI*2;t.beam(n.steelDark,[Math.cos(O)*2.72,26.7,Math.sin(O)*2.72],[Math.cos(O)*2.72,28.1,Math.sin(O)*2.72],.12)}t.cyl(n.steelDark,2.3,3,.4,[0,28.25,0],18),t.beam(n.steelDark,[0,28.3,0],[0,32.4,0],.16),t.box(n.signal,[.34,.34,.34],[0,32.5,0]);for(const I of[-.9,.9])t.beam(n.steel,[-14.5,.4,2+I],[-3.4,18.4,.4+I],.26),t.beam(n.steel,[-14.5,1.7,2+I],[-3.4,19.7,.4+I],.16);for(let I=0;I<13;I++){const O=I/13,V=(I+1)/13,H=(X,ct,q)=>[-14.5+11.1*X,.4+18*X+ct,2-1.6*X+q];for(const X of[-.9,.9])t.beam(n.steel,H(O,0,X),H(V,1.3,X),.1);for(const X of[-.9,.9])t.beam(n.steel,H(O,0,X),H(O,-1.25,X),.1);t.beam(n.steel,H(O,-1.25,-.9),H(O,-1.25,.9),.12)}t.beam(n.steelDark,[-9,0,.4],[-8.8,9.5,.24],.26),t.beam(n.steelDark,[-9,0,2],[-8.8,9.5,2.12],.26),t.box(n.concrete,[1.7,.7,3],[1,.75,3.7]),t.box(n.molten,[.62,.12,3.1],[1,1.12,3.7]),t.box(n.molten,[.9,.9,.2],[1,1.5,2.35]),t.cyl(n.steelDark,1.25,.95,1.5,[1,.85,bo],14),t.cyl(n.molten,1.05,1.05,.08,[1,1.58,bo],14),o.add(t.build());const u=new Yt().box(n.yellow,[1.5,.12,1.5],[0,.26,0]).box(n.yellow,[1.5,.75,.1],[0,.6,.7]).box(n.yellow,[1.5,.75,.1],[0,.6,-.7]).box(n.yellow,[.1,.75,1.5],[.7,.6,0]).box(n.yellow,[.1,.75,1.5],[-.7,.6,0]).cyl(n.steelDark,.26,.26,1.9,[-.45,.1,0],12,[Math.PI/2,0,0]).cyl(n.steelDark,.26,.26,1.9,[.45,.1,0],12,[Math.PI/2,0,0]).build();o.add(u);const l=Eo(),h=new Yt().box(n.yellow,[1.5,.2,1.3],[0,0,0]).box(n.yellow,[1.5,.16,1.3],[0,2.65,0]).box(n.steelDark,[1.4,2.6,.08],[0,1.3,-.58]);for(const I of[-.7,.7])for(const O of[-.58,.58])h.beam(n.yellow,[I,0,O],[I,2.65,O],.09);h.box(l,[1.1,.06,.8],[0,2.54,0]);const f=h.build();f.position.set(5.3,ee[3],2.6),o.add(f);const[p,g,x,d,m]=[4.62,6.16,1.8,3.42,20.5],v=new Yt;for(const I of[p,g])for(const O of[x,d])v.beam(n.steelDark,[I,0,O],[I,m,O],.14);const S=[.7,...[...ee].reverse(),m];S.forEach((I,O)=>{if(v.beam(n.steelDark,[p,I,x],[g,I,x],.12),v.beam(n.steelDark,[g,I,x],[g,I,d],.12),O>0&&v.beam(n.steelDark,[p,S[O-1],x],[g,I,x],.08),I!==m)for(const V of[x,d])v.beam(n.steelDark,[4.2,I,V],[p,I,V],.16)}),v.beam(n.steelDark,[p,m,d],[g,m,d],.12),v.beam(n.steelDark,[p,m,x],[p,m,d],.12);for(const I of[x,d])v.beam(n.steel,[3.5,19.8,3.5],[p,m,I],.16);const[M,A,y]=[5.3,6.46,21.5],_=(A-M)/2,b=M+_;for(const I of[x,d])for(const O of[p,g])v.beam(n.yellow,[O,m,I],[b,y,I],.16);v.beam(n.steelDark,[b,y,x-.1],[b,y,d+.1],.14),o.add(v.build());const R=new Yt().put(n.yellow,new Wn(_,.09,8,24),[0,0,0]);for(let I=0;I<3;I++){const[O,V]=[Math.cos(I*Math.PI/3)*_,Math.sin(I*Math.PI/3)*_];R.beam(n.yellow,[-O,-V,0],[O,V,0],.09)}const T=R.build();T.position.set(b,y,2.6);const P=new Yt().box(n.rustDark,[.3,1.6,.8],[0,0,0]).box(n.yellow,[.32,.16,.82],[0,.5,0]).build();P.position.set(A,0,2.6);const L=I=>{const O=new Yt().box(n.steelDark,[.06,1,.06],[0,-.5,0]).build();return O.position.set(I,y,2.6),O},D=[L(M),L(A)],F=new Ge().add(T,P,...D);o.add(F);const k=I=>{f.position.y=I,P.position.y=18.5-I,D[0].scale.y=y-I-2.65,D[1].scale.y=y-P.position.y-.8,T.rotation.z=I/_};return k(ee[3]),{group:o,rings:a,skip:u,lift:f,hoist:F,setLift:k,liftMat:l}}function e_(n){const t=new Yt,e=new Ge,i=[];t.box(n.concrete,[17.6,.6,5.4],[15.8,.3,0]),Di.forEach(s=>{t.lathe(n.cream,[[0,.6],[1.7,.6],[1.7,11.4],[1.6,12.1],[1.28,12.8],[.75,13.25],[0,13.4]],[s,0,0],28);for(const c of[1.1,4.4,7.7,11])t.cyl(n.rust,1.78,1.78,.3,[s,c,0],28);t.cyl(n.rust,.3,.3,.9,[s,13.7,0],10),t.box(n.steelDark,[.86,8.7,.24],[s,6.05,1.72]),t.pipe(n.yellow,[[s,1.9,1.5],[s,1.9,2.5],[s,2.9,3]],.3,10,8);const r=Eo(),a=new Pn(.5,8.2,.14).translate(0,4.1,0),o=new Se(a,r);o.position.set(s,1.95,1.84),i.push(o),e.add(o)}),t.pipe(n.yellow,[[23.4,3.1,3],[9,3.1,3],[7.2,3.1,1.7],[5.9,3.1,.2],[4.3,3,-.9],[2.9,2.9,-1.2]],.46,64,12),t.box(n.steelDark,[14.4,.16,1],[15.8,11.4,2.2]),t.beam(n.yellow,[8.6,12.4,2.66],[23,12.4,2.66],.08);for(let s=8.6;s<=23;s+=1.44)t.beam(n.yellow,[s,11.4,2.66],[s,12.4,2.66],.07);return t.cyl(n.brick,.95,1.6,25,[15.8,12.5,-7],16),t.cyl(n.paper,1.07,1.12,1.4,[15.8,21,-7],16),t.cyl(n.paper,1,1.04,1.4,[15.8,24,-7],16),e.add(t.build()),{group:e,gauges:i}}function n_(n){const t=new Yt,e=Dn,i=12.5,s=(u,l,h)=>{const f=2.3-l/i*1.1;return[e+u*f,l,h*f]},r=[0,3.2,6.2,9.2,i];for(const[u,l]of fn)t.beam(n.rust,s(u,0,l),s(u,i,l),.34);for(let u=0;u<r.length-1;u++)fn.forEach(([l,h],f)=>{const[p,g]=fn[(f+1)%4];t.beam(n.rust,s(l,r[u+1],h),s(p,r[u+1],g),.2),t.beam(n.rust,s(l,r[u],h),s(p,r[u+1],g),.14),t.beam(n.rust,s(p,r[u],g),s(l,r[u+1],h),.14)});for(const u of[-1.2,1.2])t.beam(n.rust,[e-1,i+.4,u],[e-9,0,u*2.1],.42),t.beam(n.rust,[e-3.1,8.9,u*1.25],[e-1.4,7.6,u],.18);t.beam(n.rust,[e-5,6.3,-1.9],[e-5,6.3,1.9],.22),t.box(n.steelDark,[4.2,.25,4.4],[e,i+.1,0]),Fu(t,n.yellow,i+.2,fn.map(([u,l],h)=>[e+u*2.05,l*2.05,e+fn[(h+1)%4][0]*2.05,fn[(h+1)%4][1]*2.05]));for(const[u,l]of fn)t.beam(n.rust,[e+u*1.9,i,l*1.7],[e+u*.4,i+4.6,l*1.5],.2);t.box(n.rustDark,[2.4,.4,3.8],[e,i+4.7,0]),t.box(n.signal,[.3,.3,.3],[e,i+5.1,0]),t.box(n.concrete,[6.4,.4,6.4],[e,.2,0]),t.box(n.brick,[6.4,4.6,6.4],[e-13,2.3,0]),t.box(n.roof,[7,.4,7],[e-13,4.8,0]),t.box(n.roof,[4,1.2,4.4],[e-13,5.5,0]);for(const u of[-2,0,2])t.box(n.lamp,[1,2.4,.12],[e-13+u,2.5,3.22]);for(const u of[-2,0,2])t.box(n.lamp,[.12,2.4,1],[e-9.78,2.5,u]);for(const u of[-.7,.7])t.beam(n.steelDark,[e-.2,i+4.1,u],[e-9.9,3.6,u],.07),t.beam(n.steelDark,[e+1.75,i+2.3,u],[e+1.75,.4,u],.07);const a=t.build(),o=new Ge;o.position.set(e,i+2.35,0);const c=new Yt;for(const u of[-.7,.7]){c.put(n.yellow,new Wn(1.75,.17,8,30),[0,0,u]);for(let l=0;l<4;l++){const h=l/4*Math.PI,f=Math.cos(h)*1.7,p=Math.sin(h)*1.7;c.beam(n.yellow,[-f,-p,u],[f,p,u],.12)}}return c.cyl(n.steelDark,.22,.22,3.4,[0,0,0],10,[Math.PI/2,0,0]),o.add(c.build()),a.add(o),{group:a,wheels:o}}function Rc(n,t,e,[i,s,r],a=0,o=!0){n.box(t.steelDark,[.34,.8,.26],[i,s+.4,r],[0,a,0]),n.cyl(e,.24,.3,.75,[i,s+1.12,r],7),n.put(t.skin,new Ln(.2,2),[i,s+1.66,r]),o&&n.cyl(t.yellow,.1,.24,.16,[i,s+1.82,r],8)}function Uu(n,t,e,[i,s,r],a){n.cyl(t.wood,.05*a,.07*a,.5*a,[i,s+.25*a,r],5),n.put(e,new Ln(.34*a,2),[i,s+.72*a,r],[0,i*7,0])}function i_(n,t,e,i){const s=[[0,3.15,0]];for(let h=0;h<6;h++){const f=h/6*Math.PI*2+.3;s.push([Math.cos(f)*1.05,3.15+Math.sin(f)*.85,Math.sin(h*2.1)*.5])}for(let h=0;h<11;h++){const f=h/11*Math.PI*2;s.push([Math.cos(f)*2.15,3.2+Math.sin(f)*1.42,Math.cos(h*2.7)*.75])}for(let h=1;h<=6;h++)n.beam(t.paper,s[0],s[h],.07),h%2&&n.beam(t.paper,s[h],s[h%6+1],.05);for(let h=0;h<11;h++){const f=1+Math.round(h/11*6-.3+6)%6;n.beam(t.paper,s[f],s[7+h],.05),h%3!==1&&n.beam(t.paper,s[7+h],s[7+(h+1)%11],.04)}n.box(t.steelDark,[4.5,.22,1.9],[0,1.64,0]),n.beam(t.steelDark,[0,1.6,0],[0,3.1,0],.16);for(const h of[-1.35,1.35])n.beam(t.steelDark,[h,1.7,0],[0,2.7,0],.1);const r=new ca(new Ln(1,2),new vn,s.length),a=new $t,o=s.map(([h,f])=>Math.hypot(h,(f-3.15)*1.4)/2.3),c=new Wt("#35c2a8"),u=new Wt("#ff4a0c"),l=new Wt;return r.position.x=i,r.frustumCulled=!1,e.add(r),h=>{const f=h*.42%1.7;s.forEach((p,g)=>{const x=g===0?1:Math.max(0,1-Math.abs(f-o[g]-.18)*2.6),d=(g===0?.36:g<7?.21:.16)*(1+x*.3);r.setMatrixAt(g,a.makeScale(d,d,d).setPosition(...p)),r.setColorAt(g,l.copy(c).lerp(u,x))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}}function s_(n,t,e,i){n.box(t.ground,[4.8,.22,2.4],[0,1.65,0]),n.box(t.water,[.62,.03,2.4],[-1,1.76+.01,0]),n.box(t.asphalt,[4.8,.03,.34],[0,1.76+.02,.42]),n.box(t.asphalt,[.34,.03,2.4],[.75,1.76+.02,0]),n.box(t.wood,[.86,.07,.44],[-1,1.76+.06,.42]);const r=(c,u,l,h,f,p)=>{n.box(p,[l,h,f],[c,1.76+h/2,u]),n.put(t.roof,new Xe(Math.max(l,f)*.78,.42,4),[c,1.76+h+.2,u],[0,Math.PI/4,0]);for(const g of[-l/4,l/4])n.box(t.lamp,[.13,.2,.03],[c+g,1.76+h*.55,u+f/2+.01])};r(1.55,-.45,.85,.75,.7,t.brick),r(-1.95,-.55,.6,.95,.6,t.cream),r(.15,-.65,.62,.6,.55,t.cream),r(2.05,.92,.42,.5,.36,t.rust);for(const[c,u,l]of[[-2.1,.85,.9],[-1.75,1,.7],[-.35,.95,.85],[.2,1,.7],[-.35,-.95,.8],[2.15,-.95,.7]])Uu(n,t,t.leaf,[c,1.76,u],l);for(const[c,u,l]of[[1.25,.12,t.hivis],[1.5,.16,t.teal],[1.78,.1,t.yellow],[-.05,.75,t.rust]])n.cyl(l,.055,.08,.24,[c,1.76+.12,u],6),n.put(t.skin,new Ln(.06,2),[c,1.76+.3,u]);const a=[[1.5,-.4,t.hivis,1.15],[-1.95,-.5,t.teal,1.35],[-.05,.8,t.yellow,.45]].map(([c,u,l,h])=>{const f=new Yt().put(l,new Ee(.36,14,10),[0,.98,0]).cyl(l,.31,.02,.8,[0,.42,0],14).put(t.paper,new Ee(.17,12,8),[0,1,.25]).build();return f.position.set(i+c,1.76+h,u),e.add(f),f}),o=a.map(c=>c.position.y);return c=>a.forEach((u,l)=>{const h=(c*.13+.2+l*.31)%1,f=Math.min(1,h*9)*Math.min(1,(1-h)*9);u.scale.setScalar(Math.max(.001,f*(1+Math.max(0,.12-Math.abs(h-.12))*1.6))),u.position.y=o[l]+Math.abs(Math.sin(c*2+l))*.14,u.rotation.y=Math.sin(c*.7+l)*.4})}function r_(n,t,e,i){const[s,r,a,o]=[1.56,3,1.2,2.1],c=new Oo([new ut(-a,s),new ut(o-a,s+r),new ut(o-a+.25,s+r*.8),new ut(o-a+.3,s)]),u=new ha(c,{depth:4.7,bevelEnabled:!1});n.put(t.leafDark,u,[-2.35,0,0],[0,Math.PI/2,0]);const l=new U(0,o,r).normalize(),h=(S,M,A=.05)=>new U(S*2.1,s+M*r,a-M*o).addScaledVector(l,A),f=[[-1.05,.05],[.2,.09],[.82,.14],[.86,.25],[.2,.31],[-.72,.38],[-.86,.5],[-.2,.56],[.66,.62],[.78,.74],[.2,.8],[-.45,.88],[-.6,.97]],p=new ua(f.map(([S,M])=>h(S,M))),g=new $t,x=(S,M,A=1)=>{const y=p.getTangentAt(S).multiplyScalar(A),_=new U().crossVectors(l,y).normalize();return g.makeBasis(_,l,y).setPosition(p.getPointAt(S).addScaledVector(l,M))};for(let S=0;S<=96;S++)n.add(t.asphalt,new Pn(.36,.05,.2),x(S/96,0)),S%3===0&&n.add(t.yellow,new Pn(.03,.02,.1),x(S/96,.03));for(const[S,M]of f.slice(2,11)){if(Math.abs(S)<.7)continue;const A=h(S+Math.sign(S)*.12,M,.12);n.box(t.paper,[.05,.22,.42],[A.x,A.y,A.z],[-.6,0,0])}for(const[S,M,A,y]of[[-.95,.24,.8,1],[.05,.2,.7,0],[.98,.45,.8,1],[.1,.44,.75,1],[-.3,.7,.7,0],[.98,.88,.8,0],[-.98,.72,.85,1],[.6,.93,.7,1]]){const _=h(S,M,0);Uu(n,t,y?t.blossom:t.leaf,[_.x,_.y,_.z],A)}const d=h(-.6,.97,0);for(const S of[-.3,.3])n.beam(t.rust,[d.x+S,d.y-.1,d.z],[d.x+S,d.y+.75,d.z],.07);n.box(t.rust,[.95,.09,.12],[d.x,d.y+.75,d.z]),n.box(t.rust,[.72,.06,.08],[d.x,d.y+.56,d.z]);const m=new Yt().box(t.paper,[.24,.1,.5],[0,.11,0]).box(t.steelDark,[.2,.1,.24],[0,.2,-.03]).box(t.rust,[.25,.03,.1],[0,.18,-.24]).box(t.signal,[.2,.03,.02],[0,.12,-.26]).box(t.lamp,[.2,.04,.02],[0,.12,.26]).build(),v=new Ge;return v.position.x=i,v.add(m),m.matrixAutoUpdate=!1,e.add(v),S=>{const M=(S*.075+.2)%2,A=M<1,y=Ae.clamp(A?M:2-M,.005,.995);m.matrix.copy(x(y,.02,A?1:-1)),m.matrixWorldNeedsUpdate=!0}}function a_(n,t,e,i){n.box(t.wood,[2.7,2.5,.12],[-.95,1.54+1.25,-.95]);for(const l of[-2.3,.4])n.box(t.wood,[.1,2.5,.66],[l,1.54+1.25,-.66]);for(let l=0;l<4;l++){if(n.box(t.wood,[2.7,.08,.66],[-.95,1.54+.06+l*.8,-.66]),l===3)continue;let h=-2.18;for(let f=0;h<.22;f++){const p=.13+(f*7+l*5)%4*.035,g=.46+(f*5+l*3)%4*.06;(f+l*4)%9!==7&&n.box([t.rust,t.teal,t.paper,t.yellow,t.steel][(f*3+l)%5],[p,g,.42],[h+p/2,1.54+.1+l*.8+g/2,-.62]),h+=p+.02}}n.box(t.yellow,[.42,1.25,.42],[.72,1.54+.62,.72]),n.box(t.steelDark,[.5,.1,.5],[.72,1.54+1.28,.72]),n.box(t.steelDark,[.04,.22,.16],[.94,1.54+.95,.72]),n.box(t.signal,[.14,.14,.14],[.72,1.54+1.42,.72]),n.box(t.steelDark,[.12,.85,.12],[-2.25,1.54+.42,.82]);const r=1.95;n.box(t.teal,[.62,.72,.5],[r,1.54+.92,.35]),n.box(t.paper,[.54,.44,.46],[r,1.54+1.58,.35]),n.box(t.steelDark,[.44,.22,.04],[r,1.54+1.6,.59]);for(const l of[-.11,.11])n.box(t.signalGreen,[.09,.09,.03],[r+l,1.54+1.61,.62]);n.beam(t.steelDark,[r,1.54+1.8,.35],[r,1.54+2.05,.35],.05),n.put(t.signal,new Ln(.07,2),[r,1.54+2.1,.35]);for(const l of[-.17,.17])n.box(t.steelDark,[.16,.56,.22],[r+l,1.54+.28,.35]);n.beam(t.steelDark,[r-.3,1.54+1.15,.4],[r-.62,1.54+1,.66],.13),n.beam(t.steelDark,[r+.34,1.54+1.2,.35],[r+.42,1.54+.7,.42],.13);for(const[l,h,f]of[[1.3,-.6,9],[1.72,-.75,14],[2.15,-.6,6],[1.5,-.95,5]])for(let p=0;p<f;p++)n.cyl(t.gold,.19,.19,.07,[l+Math.sin(p*5)*.02,1.54+.05+p*.085,h],14);const a=new Yt;for(let l=0;l<8;l++)a.box(l%2?t.paper:t.rust,[.37,.13,.09],[-.2-l*.36,0,0]);const o=a.build();o.position.set(i+.62,1.54+.98,.98);const c=new Yt().cyl(t.gold,.17,.17,.06,[0,0,0],16,[Math.PI/2,0,0]).build();e.add(o,c);const u=l=>Ae.smoothstep(l,0,1);return l=>{const h=(l+2.2)%6,f=Ae.clamp(h/.9,0,1);c.position.set(i+r-.66-f*.36,1.54+1.1+Math.sin(f*Math.PI)*.75-f*.12,.7),c.rotation.y=l*7,c.visible=f<1,o.rotation.z=-1.25*(u((h-.95)/.7)-u((h-4.4)/.9))}}function o_(n,t,e,i){for(const[r,a,o,c]of[[-1.75,-.35,12,.12],[-.45,.2,17,-.08],[.85,-.3,9,.2],[1.95,.1,5,-.15]]){for(let l=0;l<o;l++){const h=Math.sin(l*7.3+r)*.09,[f,p,g]=[r+h,1.6+l*.13,a-h];n.box(l%5===3?t.yellow:t.paper,[1.02,.11,1.4],[f,p,g],[0,c+h*1.6,0])}const u=1.6+o*.13-.06;for(let l=0;l<5;l++)n.box(t.steelDark,[l%2?.5:.68,.012,.06],[r-(l%2?.09:0),u,a-.42+l*.17],[0,c,0]);n.cyl(r>0?t.rust:t.leaf,.13,.13,.02,[r+.28,u,a+.5],12)}const s=new Yt().put(t.rust,new Wn(.72,.12,8,26),[0,0,0]).cyl(t.gold,.1,.1,.24,[.6,-.6,0],10,[0,0,Math.PI/4]).beam(t.steelDark,[.66,-.66,0],[1.2,-1.2,0],.2).build();return e.add(s),r=>{s.position.set(i+.25+Math.sin(r*.6)*1.15,3.35+Math.sin(r*1.2)*.12,1.05),s.rotation.z=Math.sin(r*.6+.8)*.16}}function l_(n,t){const e=new Ge,i=new Yt,s=(l,h,f=.42)=>{i.cyl(n.steelDark,f,f,.22,[l,f+.32,h],14,[Math.PI/2,0,0]),i.cyl(n.concrete,f*.42,f*.42,.06,[l,f+.32,h+Math.sign(h)*.12],10,[Math.PI/2,0,0])},r=6.4;i.box(n.steelDark,[5.2,.4,2.3],[r,1.15,0]),i.box(n.rust,[3,1.5,1.7],[r+.9,2.1,0]),i.box(n.cream,[3.02,.2,1.73],[r+.9,2.1,0]),i.box(n.rust,[1.8,2.5,2.2],[r-1.5,2.6,0]),i.box(n.cream,[1.82,.2,2.23],[r-1.5,2.1,0]),i.box(n.steelDark,[2.1,.22,2.5],[r-1.5,3.95,0]),i.box(n.lamp,[1.2,.8,2.26],[r-1.5,3.1,0]),i.box(n.lamp,[.1,.8,1.5],[r-.56,3.15,0]),i.box(n.yellow,[.14,.5,1.74],[r+2.42,1.75,0]),i.box(n.lamp,[.2,.36,.36],[r+2.44,2.5,0]),i.cyl(n.steelDark,.2,.26,.8,[r+1.6,3.2,0],10);for(let l=0;l<5;l++)i.box(n.steelDark,[.08,.6,.04],[r+.2+l*.24,2.5,.87]);for(const l of[-1.05,1.05]){i.beam(n.yellow,[r-.4,2.35,l],[r+2.4,2.35,l],.06);for(const h of[.3,1.35,2.4])i.beam(n.yellow,[r+h,1.35,l],[r+h,2.35,l],.06)}for(const l of[-.6,.6])i.cyl(n.steelDark,.2,.14,.4,[r+2.75,1.2,l],10,[0,0,Math.PI/2]);for(const l of[-1.8,-.6,.7,1.9])for(const h of[-.95,.95])s(r+l,h,.48);const a=[[n.steelDark,n.rust],[n.steel,n.yellow],[n.rust,n.cream],[n.teal,n.yellow],[n.steel,n.rust],[n.rust,n.yellow]];Cn.forEach((l,h)=>{const[f,p]=a[h];i.box(f,[5.1,.45,2.5],[l,1.2,0]),i.box(p,[5.14,.12,2.54],[l,1.48,0]),i.box(n.steelDark,[1,.2,.3],[l+3,1.05,0]),i.box(n.steelDark,[3.2,.34,1.5],[l,.86,0]);for(let g=0;g<7;g++)i.box(p,[.1,.3,.05],[l-2.2+g*.733,1.2,1.26]);for(const g of[-1.8,-.9,.9,1.8])for(const x of[-.95,.95])s(l+g,x)});const c=[i_,s_,r_,a_,o_].map((l,h)=>(i.place(Cn[h],0,0),l(i,n,e,Cn[h])));i.place(0,0,0),e.add(i.build());const u=new Ge;for(const l of t)u.add(l.clone());return u.scale.setScalar(.08),u.position.set(Cn[5]+.48,1.55,0),e.add(u),e.position.set(0,0,Oe),{group:e,animate:l=>c.forEach(h=>h(l))}}function c_(n){const t=new Ge,e=new Yt;for(const d of wi.x)e.cyl(n.steelDark,.07,.11,4.6,[d,2.3,wi.z],6),e.beam(n.steelDark,[d,4.55,wi.z],[d,4.75,wi.z-.8],.09),e.box(n.lamp,[.34,.14,.6],[d,4.7,wi.z-.9]);const{from:i,to:s,near:r,far:a}=Qg;for(const d of[r,a])e.box(n.yellow,[s-i,.02,.13],[(i+s)/2,.085,d]);for(let d=i+1;d<s;d+=1.8)e.box(n.paper,[.5,.02,.1],[d,.085,(r+a)/2]);for(const[d,m,v]of[[32.3,.85,5.8],[34.1,.85,5.8],[35.9,.85,5.8],[33.2,2.35,5.8],[35,2.35,5.8]])e.put(n.concrete,new Wn(.58,.28,8,18),[d,m,v-.35]),e.put(n.concrete,new Wn(.58,.28,8,18),[d,m,v+.1]);for(let d=0;d<5;d++)e.box(d<3?n.molten:n.rustDark,[.55,.4,1.7],d<3?[-8.3+d*.95,.3,4.2]:[-7.83+(d-3)*.95,.7,4.2]);for(const[d,m,v]of[[-36,5.6,0],[-35.2,5.9,1],[-35.7,6.4,0],[-34.8,5.3,2],[-34.9,6.7,1]])e.cyl([n.teal,n.yellow,n.rust][v],.36,.36,1,[d,.55,m],12),e.cyl(n.steelDark,.38,.38,.06,[d,.75,m],12);for(const[d,m,v]of[[-27.5,7,3],[-29.6,7.3,2],[20.5,6.8,3]])for(let S=0;S<v;S++){e.box(n.wood,[1.6,.14,1.4],[d,.16+S*.95,m]);for(const M of[-.4,.4])e.box(S%2?n.cream:n.steel,[.72,.74,1.2],[d+M,.6+S*.95,m])}[[-1.7,.1,7.1,.6],[2.9,.1,6.8,-1.3],[-25.6,.1,5.6,.3],[-24.5,.1,6,-.4],[16.8,.1,5.2,.2],[24.9,.1,5,.9],[23.3,.1,19.6,-.3]].forEach(([d,m,v,S],M)=>Rc(e,n,M%3===2?n.teal:n.hivis,[d,m,v],S)),Rc(e,n,n.hivis,[12.4,11.45,2.1]);const c=(d,m,v,S)=>{for(const M of[-.22,.22])e.beam(n.steelDark,[d+M,v,m],[d+M,S,m],.06);for(let M=v+.3;M<S;M+=.42)e.beam(n.steelDark,[d-.22,M,m],[d+.22,M,m],.05)};c(8.9,2.2,.3,11.4),c(-3.1,6.2,.1,ee[3]);const u=27;e.box(n.asphalt,[5,.1,90],[u,.04,59.6]),e.box(n.asphalt,[5,.1,17],[u,.06,2]),e.box(n.asphalt,[5,.36,4.6],[u,.2,Oe]);for(let d=16.5;d<60;d+=2.6)e.box(n.paper,[.16,.02,1.4],[u,.1,d]);for(const[d,m]of[[-3,Oe+3.1],[3,Oe-3.1]]){e.cyl(n.paper,.09,.11,3.2,[u+d,1.6,m],8);for(const v of[.6,-.6])e.box(n.rust,[1.3,.2,.06],[u+d,2.95,m+.12],[0,0,v]);e.box(n.steelDark,[.9,.42,.12],[u+d,2.25,m+.08]);for(const v of[-.22,.22])e.cyl(n.signal,.13,.13,.06,[u+d+v,2.25,m+.17],12,[Math.PI/2,0,0])}const[l,h]=[u+1.2,1];e.box(n.teal,[2,1.9,1.7],[l,1.6,h-2.6]),e.box(n.lamp,[1.7,.7,.06],[l,2,h-3.47]),e.box(n.lamp,[2.04,.6,.8],[l,2,h-2.8]),e.box(n.cream,[2.2,2.5,4.6],[l,2.05,h+.7]),e.box(n.rust,[2.24,.3,4.64],[l,1.6,h+.7]);for(const d of[-.95,.95])for(const m of[-2.5,.9,2])e.cyl(n.asphalt,.48,.48,.34,[l+d,.5,h+m],14,[0,0,Math.PI/2]);t.add(e.build());const f=Nu(29),p=(d,m,v,S)=>{const M=new ca(d,m,v),A=new $t;for(let y=0;y<v;){const _=(f()-.5)*88,b=15+f()**1.3*17;if(Math.abs(_-u)<3.4)continue;const R=S*(.6+f()*.8);M.setMatrixAt(y++,A.makeRotationY(f()*6).scale(new U(R,R,R)).setPosition(_,0,b))}t.add(M)},g=new Yt;for(const[d,m,v]of[[0,0,0],[.12,.04,-.3],[-.11,.05,.3]])g.put(n.leaf,new Xe(.07,.55,3),[d,.26,m],[0,0,v]);p(g.build().children[0].geometry,n.leaf,480,1);const x=()=>new Ln(.12,1).translate(0,.42,0);return p(x(),n.yellow,110,1),p(x(),n.paper,85,.9),p(x(),n.blossom,65,.9),t}function u_(n,t){const e=new Ge,i=new Yt,s=(x,d,m,v)=>{m.wrapS=m.wrapT=1e3,m.repeat.set(x[0]/v,x[1]/v),m.anisotropy=8;const S=new Se(new Mn(...x).rotateX(-Math.PI/2),new Wl({map:m,color:"#d3d6c4"}));S.position.set(...d),S.receiveShadow=!0,e.add(S)},r=Fe.right-Fe.left;s([400,400],[0,0,60],t.grass,18),s([r,10.4-Fe.back],[0,.07,(10.4+Fe.back)/2],t.yard,18);const a=Ai.right-Ai.left;for(let x=Fe.left+1;x<Fe.right;x+=2.4)Math.abs(x-27)>3&&i.box(n.wood,[.14,.8,.14],[x,.4,Fe.front-.25]);i.box(n.wood,[61,.1,.07],[-7,.62,Fe.front-.25]),i.box(n.wood,[7,.1,.07],[34,.62,Fe.front-.25]);for(const[x,d]of[[-8.6,5.4],[-9.3,5.4]])i.pipe(x===-8.6?n.yellow:n.concrete,[[-19.5,d,x],[0,d,x],[19.5,d,x]],.3,24,10);for(const x of[-18.5,-4.5,6,19])i.beam(n.steel,[x,0,-8.95],[x,5,-8.95],.28),i.box(n.steel,[.3,.24,1.8],[x,5,-8.95]);i.put(n.coal,new Xe(2.7,2.2,9),[.5,1.1,-10.4]),i.box(n.gravel,[a,.24,4.2],[0,.06,Oe]);for(const x of[-.95,.95])i.box(n.steelDark,[a,.16,.16],[0,.32,Oe+x]);for(let x=Ai.left+.6;x<Ai.right;x+=1.35)i.box(n.wood,[.42,.12,3],[x,.22,Oe]);i.cyl(n.steel,5.4,5.4,7.6,[-12.5,3.8,-14],30),i.lathe(n.steelDark,[[5.5,7.6],[5,8.6],[3,9.6],[0,10]],[-12.5,0,-14],30);for(let x=0;x<15;x++){const d=x/15*Math.PI*2;i.beam(n.steelDark,[-12.5+Math.cos(d)*5.5,0,-14+Math.sin(d)*5.5],[-12.5+Math.cos(d)*5.5,8,-14+Math.sin(d)*5.5],.28)}for(let x=0;x<9;x++){const d=.35+x/9*2.5;i.box(n.lamp,[.8,1.7,.2],[-12.5+Math.cos(d)*5.45,2.2,-14+Math.sin(d)*5.45],[0,Math.PI/2-d,0])}const o=(x,d,m)=>{i.box(n.brick,[m*4.2,4.6,9],[x,2.3,d]);for(let v=0;v<m;v++){const S=x-m*4.2/2+v*4.2+2.1;i.beam(n.roof,[S-2.1,4.6,d],[S-2.1,7,d],.2),i.box(n.roof,[4.9,.25,9.3],[S,5.75,d],[0,0,-.52]),i.box(n.lamp,[.14,1.9,8.4],[S-2,5.65,d]);for(const M of[-.9,.9])i.box(n.lamp,[1,2,.12],[S+M,2.4,d+4.54])}};o(28.5,-14.5,4),o(-28.5,-14.5,4);for(const[x,d,m]of[[3,-16,27],[10,-16.5,31],[17.4,-16,26],[-4,-17,24]])i.cyl(n.brick,.85,1.5,m,[x,m/2,d],14),i.cyl(n.paper,.95,1,1.4,[x,m-3,d],14);e.add(i.build());const c=Nu(11),u=new Wl({map:t.trees,color:"#b4c49c",alphaTest:.5,side:2}),l=[[],[],[],[]],h=[[-19.4,-19.4],[-7.6,-19.6],[-1,-19.8],[6.6,-19.6],[13.6,-19.7],[19.2,-19.4]];for(const x of[Fe.left+2.6,Fe.right-2.6])for(const d of[-8.4,-5.6,8.8])h.push([x,d]);h.push([Fe.left+3.6,15.8],[Fe.left+4,18.6]),h.push([Fe.right-1.8,3],[Fe.right-2.6,0],[Fe.right-1.6,-2.8]);for(let x=0;x<30;x++){const[d,m]=[(x%2?1:-1)*(40.5+c()*6),-17+x*1.55+c()*2];Math.abs(m-Oe)>2.6&&h.push([d,m])}h.forEach(([x,d],m)=>l[m%4].push([x+(c()-.5),d,6+c()*3.4]));const f=new Ge;e.add(f);const p=[...l,...[0,1,2,3].map(x=>Array.from({length:7},(d,m)=>[-46+(m*4+x)*3.4+c()*2,34+c()*7,7+c()*4]))].map((x,d)=>{const m=d%4,v=new Mn(1,1).translate(0,.485,0),S=v.attributes.uv;for(let y=0;y<4;y++)S.setX(y,(S.getX(y)+m)/4),v.attributes.normal.setXYZ(y,-.2,.75,.6);const M=new ca(v,u,x.length),A=new $t;return x.forEach(([y,_,b],R)=>M.setMatrixAt(R,A.makeScale(b,b,b).setPosition(y,0,_))),M.castShadow=d<4,M.frustumCulled=!1,(d<4?e:f).add(M),v.attributes.position});return{group:e,front:f,faceCamera:x=>{for(const d of p){for(let m=0;m<4;m++){const v=m%2?.5:-.5;d.setX(m,v*Math.cos(x)),d.setZ(m,-v*Math.sin(x))}d.needsUpdate=!0}}}}const h_={0:[[-3.95,-3.2,5,5.7],[2.65,3.4,4.95,5.7]],1:[[-3.15,-1.35,2.4,3.3],[-3.95,-3.35,5.05,5.7],[3.2,3.95,5.05,5.7]],2:[[-3.95,-1.7,4.75,5.75],[1.75,2.35,5.05,5.7]],3:[[-3.85,-2.95,4.95,5.7]]},Xr=5,[Cc,Pc]=[512,288];function Dc(n,t){const e=document.createElement("canvas");e.width=n*Xr,e.height=t;const i=e.getContext("2d");return Ou(e,()=>{const r=(u,l,h,f,p,g="left")=>{i.font=`800 ${f}px Archivo, "Segoe UI", Arial, sans-serif`,i.fillStyle=p,i.textAlign=g,i.fillText(u,l,h)},a=(u,l,h)=>{i.setTransform(1,0,0,1,u*n,0);const f=i.createLinearGradient(0,0,n,t);f.addColorStop(0,l),f.addColorStop(1,h),i.fillStyle=f,i.fillRect(0,0,n,t)};i.textBaseline="middle";const[o,c]=[n/2,t>n];a(0,"#0c2f3a","#17606c"),r("SCREENTIX",o,t*.4,42,"#ffffff","center"),i.fillStyle="#f0e500",i.fillRect(o-62,t*.4+34,124,8),r("● LIVE",o,t*.4+78,28,"#4fe3a1","center"),a(1,"#fff6df","#f6dfab"),r("MENU",26,48,50,"#7a2c1a"),[["Espresso","55"],["Latte","79"],["Svíčková","199"],["Kofola","45"]].forEach(([u,l],h)=>{const f=112+h*(c?72:44);r(u,26,f,30,"#2b2320"),r(l,n-26,f,30,"#c2412a","right")}),a(2,"#e5007e","#ff8a3c"),r("−30 %",o,t*.43,c?88:116,"#ffffff","center"),r("NEW 2026",o,t*.43+82,34,"#ffffff","center"),a(3,"#101a4a","#2b3fae"),r("HALL A",26,46,44,"#f0e500"),[["17:00","Keynote"],["18:30","Real-time UI"],["20:00","Cloud"],["21:00","Party"]].forEach(([u,l],h)=>{const f=110+h*(c?78:46);r(u,26,f,26,"#9db2ff"),r(l,108,f,26,"#ffffff")}),a(4,"#f0e500","#ffd000"),r("AHOJ!",o,t*.4,c?82:100,"#0c2f3a","center"),r("WELCOME",o,t*.4+76,36,"#0c2f3a","center"),i.setTransform(1,0,0,1,0,0)},"Š")}function f_(){const n=document.createElement("canvas");n.width=1024,n.height=600;const t=n.getContext("2d");return Ou(n,()=>{t.fillStyle="#1d3a34",t.fillRect(0,0,1024,600),t.lineCap=t.lineJoin="round";const i=(l,h,f,p,g="#f2efe2")=>{t.font=`700 ${p}px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive`,t.fillStyle=g,t.fillText(l,h,f)},s=(l,...h)=>{t.strokeStyle=l,t.lineWidth=6,t.beginPath(),h.forEach(([f,p],g)=>g?t.lineTo(f,p):t.moveTo(f,p)),t.stroke()},r=(l,h,f,p,g)=>s(l,[h,f],[h+p,f+3],[h+p-2,f+g],[h+2,f+g-2],[h,f]),[a,o,c,u]=["#f2efe2","#7fc4ff","#ffe07a","#ff9fb4"];r(a,50,50,400,480),s(a,[50,120],[450,122]),i("logo",72,100,34,c);for(const l of[78,90,102])s(a,[395,l],[428,l]);r(o,80,150,340,170),s(o,[80,320],[190,215],[260,285],[320,240],[420,318]);for(const l of[80,200,320])r(u,l,355,100,90);for(const l of[475,500])s(a,[80,l],[l===475?400:310,l]);i("<template>",520,105,46,o),i('v-for="web"',560,170,40,c),i("</template>",520,232,46,o),["design","code","deploy"].forEach((l,h)=>{const f=330+h*86;r(a,530,f-42,200,60),i(l,556,f,36,h===2?u:a),h<2&&s(c,[630,f+22],[630,f+40],[618,f+30],[630,f+40],[642,f+30])}),s(a,[820,520],[815,430],[838,395],[856,425],[890,425],[908,395],[930,430],[925,520],[820,520]);for(const l of[852,892])s(a,[l,458],[l,464]);s(a,[925,510],[975,490],[965,440])})}function Ou(n,t,e){var s;t();const i=new Ni(n);return i.colorSpace=ke,i.anisotropy=8,i.wrapS=1e3,e&&((s=document.fonts)==null||s.load("800 40px Archivo",e).then(()=>{t(),i.needsUpdate=!0}).catch(()=>{})),i}function d_(n){const t=new Yt().cyl(n.steelDark,.04,.05,.3,[0,.27,0],12).box(n.coal,[.54,.1,.52],[0,.45,.04]).box(n.coal,[.5,.56,.09],[0,.88,-.29],[-.08,0,0]).beam(n.steelDark,[0,.42,-.2],[0,.72,-.31],.07).build(),e=new Yt;for(let s=0;s<5;s++){const[r,a]=[Math.sin(s*1.2566)*.32,Math.cos(s*1.2566)*.32];e.beam(n.steelDark,[0,.13,0],[r,.09,a],.06).put(n.coal,new Ee(.05,10,8),[r,.05,a])}t.add(e.build());const i=new Yt().box(n.rust,[.4,.5,.2],[0,.84,-.47]).box(n.yellow,[.25,.17,.06],[0,.76,-.59]).build();return t.add(i),{group:t,pack:i}}function p_(n){const t=new Ge,e=new Yt,i=(T,P,L,D=0)=>{const F=ee[T]+.13;return e.place(P,F,L,D),new $t().makeRotationY(D).setPosition(P,F,L)},s={map:Dc(Pc,Cc),faces:[]},r={map:Dc(Cc,Pc),faces:[]},a=(T,P,L,D,F,k=0,I=0,O=0)=>{const V=new Mn(L,D),H=V.attributes.uv;for(let ct=0;ct<H.count;ct++)H.setX(ct,(H.getX(ct)*.998+.001+O)/Xr);const X=new $t().makeRotationFromEuler(new on(k,I,0,"YXZ")).setPosition(...F);T.faces.push(V.applyMatrix4(P.clone().multiply(X)))},o=(T,P,L,D)=>{const F=i(0,T,P,L);e.box(n.steelDark,[.82,.07,.5],[0,.035,0]),e.box(n.coal,[.74,1.95,.14],[0,1.04,0]);for(const k of[1,-1])e.box(n.pink,[.62,.06,.02],[0,.5,k*.071]),a(s,F,.63,1.12,[0,1.3,k*.074],0,k>0?0:Math.PI,D)};o(-3.58,5.35,.45,0),o(-2.3,2.3,.12,2);let c=i(0,1.95,2.25,-.08);e.box(n.coal,[2.02,1.18,.12],[0,1.78,0]);for(const T of[-.75,.75])e.beam(n.steelDark,[T,0,-.02],[T,1.3,-.02],.09),e.box(n.steelDark,[.12,.06,.7],[T,.03,0]);a(r,c,1.92,1.08,[0,1.78,.066],0,0,3),c=i(0,3.02,5.32,-.4);for(const T of[1,-1]){const P=-.17*T;e.box(n.coal,[.68,1.24,.06],[0,.64,T*.14],[P,0,0]),a(s,c,.56,.995,[0,.67,T*.172],-.17,T>0?0:Math.PI,4)}c=i(0,-3.45,-1.3,.25),e.cyl(n.steelDark,.05,.05,2.1,[0,1.05,-.06],12),e.cyl(n.steelDark,.3,.34,.07,[0,.035,-.06],20),e.box(n.coal,[1.26,.74,.08],[0,2.2,0]),a(r,c,1.18,.664,[0,2.2,.046],0,0,1);const u=(T,P,L,D,F,k,I=0,O=0)=>{const V=new Ee(.5,10,8).scale(P,T,.03).translate(0,T/2,0),H=new $t().makeRotationY(L).multiply(new $t().makeRotationX(D)).setPosition(I,F,O);e.add(k,V,H)},l=(T,P,L)=>{e.cyl(L,T,T*.72,P,[0,P/2,0],20),e.cyl(n.coal,T*.88,T*.88,.02,[0,P,0],20)},h=(T,P,L,D)=>{i(1,T,P,T*3),l(.24*L,.38*L,D);for(let F=0;F<14;F++)u((.75+F%4*.13)*L,.17*L,F*2.4,.18+F/14*.85,.36*L,F%3?n.leaf:n.leafDark)},f=(T,P,L,D)=>{i(1,T,P,P),l(.27,.42,D),e.beam(n.wood,[0,.4,0],[.05,L,.02],.055);for(let F=0;F<16;F++)u(.42,.27,F*2.4,.55+F%3*.32,.75+F/16*(L-.7),F%4?n.leafDark:n.leaf,.04,.01)};f(-3.62,5.38,2.05,n.paper),h(3.58,5.38,1.05,n.teal),f(2.95,2.25,1.75,n.brick),h(-1.05,2.45,.8,n.paper),h(-3.55,1.8,1.15,n.brick),i(1,.45,4.05),e.cyl(n.rust,1.45,1.45,.02,[0,.01,0],40),e.cyl(n.cream,1.25,1.25,.024,[0,.014,0],40),e.cyl(n.teal,.85,.85,.028,[0,.018,0],40),i(1,-2.25,2.8,.06),e.box(n.teal,[1.75,.3,.8],[0,.3,0]),e.box(n.teal,[1.75,.62,.22],[0,.62,-.33],[-.12,0,0]);for(const T of[-.8,.8])e.box(n.teal,[.2,.36,.8],[T,.52,0]);for(const T of[-.34,.34])e.box(n.cream,[.64,.12,.6],[T,.5,.07]);e.box(n.yellow,[.38,.38,.13],[-.48,.74,-.08],[-.25,.2,.15]),e.box(n.rust,[.36,.36,.13],[.5,.73,-.08],[-.25,-.2,-.1]),i(1,-3.42,2.75),e.cyl(n.steelDark,.2,.22,.05,[0,.025,0],20),e.cyl(n.steelDark,.025,.025,1.6,[0,.82,0],8),e.cyl(n.lamp,.17,.29,.34,[0,1.72,0],24),i(1,1.75,2.3,-.05);for(const T of[-.72,.72])e.box(n.wood,[.06,1.9,.34],[T,.95,0]);[.1,.68,1.26,1.87].forEach((T,P)=>{if(e.box(n.wood,[1.5,.05,.34],[0,T,0]),P!==3)for(let L=0;L<11-P*2;L++){const D=.28+(L*7+P*5)%5*.035;e.box([n.rust,n.jacket,n.cream,n.teal,n.yellow,n.brick][(L*5+P)%6],[.075,D,.24],[-.62+L*.086,T+.03+D/2,0])}});for(const[T,P,L]of[[.48,.71,.5],[.36,1.29,.55],[-.35,1.9,.75],[.4,1.9,.55]]){e.cyl(n.paper,.13*L,.1*L,.2*L,[T,P+.1*L,0],14);for(let D=0;D<9;D++)u(.42*L,.13*L,D*2.4,.3+D/9*1.1,P+.18*L,D%2?n.leaf:n.leafDark,T,0)}for(const T of[-2.4,-.4,1.6]){i(1,T,6.03),e.box(n.wood,[1.25,.24,.26],[0,.72,0]);for(let P=0;P<9;P++){const L=-.52+P*.13;u(.34,.11,P*1.9,.35,.8,P%2?n.leaf:n.leafDark,L,0),e.put([n.blossom,n.signalRed,n.yellow][(P+Math.round(T))%3<0?0:(P+Math.round(T+3))%3],new Ee(.065,10,8),[L+.03,1.06+P%3*.05,.03*(P%3-1)])}}i(2,-2.82,5.25),e.box(n.gravel,[2.2,.06,.95],[0,.03,0]),e.put(n.gravel,new Xe(.36,.34,18),[.78,.2,.05]),e.put(n.gravel,new Xe(.24,.22,18),[.92,.15,-.22]);for(const T of[.08,.46,.84])e.box(n.concrete,[.62,.05,.56],[-.75,T,-.05]);for(const T of[-1.02,-.48])for(const P of[-.29,.19])e.box(n.concrete,[.06,Lc(T,P),.06],[T,Lc(T,P)/2+.08,P]);e.box(n.brick,[.5,.33,.05],[-.75,.27,-.29]),e.box(n.brick,[.05,.33,.42],[-1.02,.27,-.05]),e.box(n.brick,[.3,.2,.05],[-.86,.58,-.29]);const p=(T,P)=>{e.box(n.hivis,[.14,.02,.14],[T,.07,P]),e.put(n.hivis,new Xe(.05,.17,14),[T,.16,P]),e.cyl(n.paper,.026,.034,.035,[T,.16,P],14)};for(const[T,P]of[[-.35,.36],[.1,.38],[.55,.36]])p(T,P);const g=T=>{for(const P of[-.14,.14]){T.box(n.coal,[.46,.13,.09],[0,.07,P]);for(const L of[-.23,.23])T.cyl(n.coal,.065,.065,.09,[L,.07,P],14,[Math.PI/2,0,0])}},x=new Yt().box(n.yellow,[.42,.15,.2],[.03,.2,0]).box(n.yellow,[.18,.18,.2],[-.12,.34,0]).box(n.screen,[.13,.11,.21],[-.11,.36,0]).cyl(n.steelDark,.014,.014,.13,[.14,.33,.05],8).box(n.steelDark,[.05,.2,.42],[.36,.13,0],[0,0,.15]);for(const T of[-.17,.17])x.beam(n.steelDark,[0,.12,T],[.34,.1,T],.03);g(x);const d=x.build();t.add(d);const m=(T,P,L,D)=>{const F=new Yt;g(F);const k=F.build(),I=new Yt().box(n.yellow,[.36,.15,.28],[-.06,.24,0]).box(n.yellow,[.16,.2,.13],[.06,.38,.07]).box(n.screen,[.12,.13,.135],[.085,.4,.07]).beam(n.yellow,[.08,.27,-.06],[.42,.62,-.06],.06).beam(n.yellow,[.42,.62,-.06],[.62,.3,-.06],.05).beam(n.steelDark,[.2,.27,-.06],[.33,.5,-.06],.03).box(n.steelDark,[.13,.13,.16],[.59,.24,-.06],[0,0,.5]).build();return k.add(I),k.position.set(T,ee[2]+.13,P),k.rotation.y=L,k.scale.setScalar(D),t.add(k),I},v=[m(2.05,5.38,2.5,1.1),m(-1.35,2.75,-.6,1)],S=(T,P,L,D)=>{i(2,T,P),e.box(n.concrete,[.55,.12,.55],[0,.06,0]);const F=.09;for(const[V,H]of[[-F,-F],[F,-F],[F,F],[-F,F]])e.beam(n.yellow,[V,.1,H],[V,L,H],.03);const k=Math.round(L/.26);for(let V=0;V<k;V++){const[H,X]=[.12+V/k*(L-.12),.12+(V+1)/k*(L-.12)],ct=V%2?F:-F;for(const q of[-F,F])e.beam(n.yellow,[ct,H,q],[-ct,X,q],.018).beam(n.yellow,[q,H,ct],[q,X,-ct],.018)}const I=new Yt().box(n.steelDark,[.24,.08,.24],[0,.04,0]).box(n.paper,[.16,.2,.16],[.04,-.1,.17]).beam(n.yellow,[0,.05,0],[0,.45,0],.05);for(const V of[-.06,.06])I.beam(n.yellow,[-D*.38,.09,V],[D,.09,V],.025);I.beam(n.yellow,[-.05,.2,0],[D,.2,0],.025);for(let V=0;V<12;V++)I.beam(n.yellow,[V/12*D,V%2?.2:.09,0],[(V+1)/12*D,V%2?.09:.2,0],.016);I.beam(n.steelDark,[0,.45,0],[D*.75,.2,0],.012).beam(n.steelDark,[0,.45,0],[-D*.36,.1,0],.012),I.box(n.concrete,[.2,.26,.18],[-D*.34,-.03,0]),I.beam(n.steelDark,[D*.72,.08,0],[D*.72,-.62,0],.014).box(n.brick,[.24,.13,.16],[D*.72,-.68,0]);const O=I.build();return O.position.set(T,ee[2]+.13+L,P),t.add(O),O},M=[S(2.35,2.35,2.35,1.25),S(-3.72,5.5,1.75,.95)],A=[],y=(T,P,L,D,F,k)=>{const I=D*.586,O=i(3,T,P,L);e.box(n.wood,[D+.12,I+.12,.06],[0,F,0]),e.box(n.wood,[D*.8,.04,.12],[0,F-I/2-.05,.07]);for(const[V,H]of[n.paper,n.codeA,n.yellow,n.blossom].entries())e.box(H,[.09,.025,.025],[-D*.25+V*.14,F-I/2-.02,.09]);if(k)for(const V of[-1,1]){e.beam(n.wood,[V*(D/2+.08),.08,0],[V*(D/2+.08),F+I/2+.05,0],.07),e.box(n.wood,[.08,.06,.62],[V*(D/2+.08),.09,0]);for(const H of[-.26,.26])e.put(n.coal,new Ee(.045,10,8),[V*(D/2+.08),.045,H])}A.push(new Mn(D,I).applyMatrix4(O.multiply(new $t().makeTranslation(0,F,.034))))};y(-2.35,2.62,.16,1.85,1.5,!0),y(2.2,2.45,-.12,1.3,1.45,!0);for(const T of[0,Math.PI])y(-3.4+Math.sin(.5+T)*.05,5.32+Math.cos(.5+T)*.05,.5+T,.82,.86,!1);i(3,-3.4,5.32,.5);for(const T of[-.36,.36])for(const P of[-.2,.2])e.beam(n.wood,[T,0,P],[T,.65,0],.05);t.add(e.build());const _=[],b=(T,P)=>{const L=new vn({map:P});return _.push(L),t.add(new Se(pa(T),L)),T.forEach(D=>D.dispose()),L};b(s.faces,s.map),b(r.faces,r.map);const R=b(A,f_());return{group:t,update(T,P){const[L,D]=[Math.floor(T/4),T/4%1],F=Math.min(1,D/.13),k=(L+F*F*(3-2*F))%Xr;s.map.offset.x=r.map.offset.x=k/Xr;for(const O of _)O.color.setScalar(.94);R.color.setScalar(.86-P*.42);const I=Math.sin(T*.55);d.position.set(-2.75+I*.28,ee[2]+.19,5.27+Math.sin(T*9)*.002),v.forEach((O,V)=>O.rotation.y=Math.sin(T*.4+V*2)*.8),M.forEach((O,V)=>O.rotation.y=V?-.3+Math.sin(T*.23)*.55:3.6+Math.sin(T*.19+1)*.6)}}}const Lc=(n,t)=>n>-.6&&t<0?.95:.76,[Ic,ao]=[1200,460],oo="#1c2742",lo="#eee6d2";function m_(){const n=document.createElement("canvas");n.width=Ic,n.height=ao;const t=n.getContext("2d");t.lineCap=t.lineJoin="round";const e=l=>{t.beginPath(),t.moveTo(...l[0]);for(let h=1;h<l.length-1;h++){const[[f,p],[g,x]]=[l[h],l[h+1]];t.quadraticCurveTo(f,p,(f+g)/2,(p+x)/2)}t.lineTo(...l[l.length-1])},i=(l,...h)=>{e(h),t.closePath(),t.fillStyle=l,t.fill(),t.strokeStyle=oo,t.lineWidth=4,t.stroke()},s=(l,h,...f)=>{e(f),t.strokeStyle=l,t.lineWidth=h,t.stroke()},r=(l,h)=>{for(const[f,p]of[[4,oo],[0,h]]){t.fillStyle=p;for(const[g,x,d]of l)t.beginPath(),t.arc(g,x,d+f,0,Math.PI*2),t.fill()}},a=(l,h,f)=>{const p=new ua(l.map(([m,v])=>new U(m,v,0))),g=Math.round(p.getLength()/(h*.8)),x=[],d=[];for(let m=0;m<=g;m++){const[v,S]=[p.getPointAt(m/g),p.getTangentAt(m/g)],M=h*(.75+m*7%5*.1);x.push([v.x,v.y,M]),d.push([v.x-S.y*-h*.5,v.y+S.x*h*.5,M*.42]);let A=Math.atan2(S.y,S.x)-1.35+m*3%4*.2,[y,_]=[v.x,v.y];const b=f*(.75+m*5%4*.17);for(let R=0;R<14;R++)y+=Math.cos(A)*b/14,_+=Math.sin(A)*b/14,A+=.1,x.push([y,_,h*.42*(1-R/16)])}r(x,lo),t.fillStyle="#9cc3cb";for(const[m,v,S]of d)t.beginPath(),t.arc(m,v,S,0,Math.PI*2),t.fill()},o=(l,h,f,p,g)=>{r(Array.from({length:g},(x,d)=>[l+d*.618%1*f,h+(d*d*.137+d*.29)%1*p,2.5+d%3]),lo)},c=t.createLinearGradient(0,0,0,ao);c.addColorStop(0,"#e5a98f"),c.addColorStop(.45,"#ecc9ab"),c.addColorStop(1,"#e7dabb"),t.fillStyle=c,t.fillRect(0,0,Ic,ao),t.fillStyle="#c9b8bf",t.beginPath(),t.ellipse(1010,40,210,46,0,0,Math.PI*2),t.ellipse(1130,86,150,38,0,0,Math.PI*2),t.fill(),i("#4d7693",[560,150],[610,118],[660,58],[672,46],[690,46],[702,58],[754,118],[810,150]),i(lo,[642,82],[660,58],[672,46],[690,46],[702,58],[722,82],[704,74],[694,90],[681,76],[668,92],[658,76]),i("#2f5f86",[-20,480],[-20,330],[180,330],[380,230],[520,170],[700,210],[880,250],[1220,220],[1220,480]);for(let l=0;l<4;l++)s(l%2?"#9cc3cb":"#1f3f66",10,[330,300+l*42],[520,220+l*46],[720,262+l*46],[900,300+l*42]);i("#d9a03f",[880,236],[960,262],[1080,252],[1196,158],[1160,262],[1080,312],[950,306]),s(oo,4,[905,250],[980,282],[1080,276],[1170,200]),r([[985,252,11],[1018,252,11],[1051,248,11]],"#e9cfae"),i("#234a73",[800,480],[860,370],[960,300],[1050,318],[1120,300],[1220,236],[1220,480]);for(let l=0;l<3;l++)s(["#9cc3cb","#3f7fa6","#9cc3cb"][l],13,[880+l*34,470],[950+l*26,366+l*34],[1070,362+l*34],[1210,300+l*46]);a([[836,420],[880,352],[956,300],[1040,316],[1120,300],[1210,240]],17,62),i("#234a73",[-20,480],[-20,130],[60,92],[180,76],[290,100],[345,170],[300,168],[240,186],[206,250],[236,350],[330,480]);for(let l=0;l<5;l++){const h=l*40;s(l%2?"#3f7fa6":"#9cc3cb",l%2?16:11,[270-h*1.25,480],[204-h,370],[168-h*.9,270],[204-h,190],[262-h*.9,146])}a([[-10,112],[90,82],[190,78],[280,102],[336,160]],21,92),a([[336,160],[286,172],[240,200]],14,74),o(330,30,180,170,26),o(850,180,330,90,16);const u=new Ni(n);return u.colorSpace=ke,u.anisotropy=8,u}const Bs=.007;function g_(n){const[t,e]=[1.2,.46],i=new Yt().box(n.blossom,[t,Bs,e],[0,Bs/2,0]).build(),s=new Se(new Mn(t-.012,e-.012).rotateX(-Math.PI/2),new Ci({map:m_(),roughness:.95}));return s.position.y=Bs+.0012,s.receiveShadow=!0,i.add(s),i}const jn=.99,An=.062;function Nc(n){const t=document.createElement("canvas");t.width=512,t.height=320;const e=t.getContext("2d");e.fillStyle="#14161a",e.fillRect(0,0,512,320),e.textAlign="center",e.textBaseline="middle";for(const s of[128,384])e.setTransform(1,0,0,1,s,160),n(e);const i=new Ni(t);return i.colorSpace=ke,i.anisotropy=8,new Ci({map:i,roughness:.35,metalness:.25})}const __=n=>{n.fillStyle="#8be321";for(const[t,e]of[[-46,.86],[0,1],[46,.8]])n.beginPath(),n.moveTo(t-17,-118),n.lineTo(t+15,-104),n.lineTo(t+9,-30),n.lineTo(t+19,-14),n.lineTo(t+2,112*e),n.lineTo(t-7,18),n.lineTo(t-15,2),n.closePath(),n.fill();n.fillStyle="#f4f6f2",n.font='800 25px Archivo, "Segoe UI", Arial, sans-serif',n.fillText("ENERGY",0,136)},x_=n=>{n.fillStyle="#e3141e",n.fillRect(-128,-128,256,12),n.fillRect(-128,116,256,12),n.font='italic 700 104px Georgia, "Times New Roman", serif',n.fillText("cola",0,-26),n.fillStyle="#f6f4f0",n.font='800 50px Archivo, "Segoe UI", Arial, sans-serif',n.fillText("ZERO",0,66)};function v_(n,t){const e=new Ge,i=new Yt,s=new Ci({color:"#c3c9cd",roughness:.35,metalness:.45}),r=(d,m,v,S)=>{const[M,A,y,_]=t[d],b=new $t().makeRotationY(_).setPosition(M,A,y);i.place(0,0,0);const R=[];for(const{x:P,z:L,turn:D,empty:F}of S){const k=new $t().makeRotationFromEuler(F?new on(Math.PI/2,0,D,"YXZ"):new on(0,D-Math.PI/2,0));F&&k.premultiply(new $t().makeRotationY(D*1.7)),k.setPosition(P,F?An:jn+v/2,L).premultiply(b),R.push(new Hn(An,An,v*.84,28,1,!0).applyMatrix4(k));for(const I of[1,-1]){const[O,V]=[An,An*.82];i.add(s,new Hn(I>0?V:O,I>0?O:V,v*.08,28).translate(0,I*v*.46,0),k)}i.add(n.coal,new Hn(An*.3,An*.3,.003,14).scale(1,1,.75).translate(0,v*.501,An*.38),k),i.add(s,new Hn(An*.26,An*.26,.007,14).scale(.8,1,1.3).translate(0,v*.505,-An*.12),k)}const T=new Se(pa(R),m);T.castShadow=T.receiveShadow=!0,e.add(T)};r(0,Nc(x_),.235,[{x:.77,z:0,turn:.1},{x:-.46,z:.2,turn:.2},{x:-.62,z:.06,turn:-.4},{x:-1.02,z:.3,turn:.5,empty:!0},{x:-1.12,z:.02,turn:2.1,empty:!0}]),r(3,Nc(__),.3,[{x:.72,z:-.02,turn:.1},{x:.6,z:-.16,turn:-.4},{x:-.42,z:.16,turn:.4},{x:-.98,z:.28,turn:.4,empty:!0},{x:-1.1,z:-.04,turn:1.9,empty:!0}]);const[a,o,c,u]=t[2];i.place(a,o,c,u);const[l,h]=[.85,.1];i.lathe(n.paper,[[0,.004],[.075,.004],[.135,.022],[.135,.028],[.07,.012],[0,.012]],[l,jn,h]),i.lathe(n.paper,[[0,.012],[.05,.012],[.07,.05],[.078,.14],[.07,.14],[.062,.06],[0,.05]],[l,jn,h]),i.put(n.paper,new Wn(.038,.011,10,24),[l+.095,jn+.082,h+.02],[0,-.2,0]),i.cyl(n.wood,.071,.071,.006,[l,jn+.121,h],28);const f=(d,m,v)=>{for(let S=0;S<v;S++)i.cyl(n.paper,.066,.05,.17,[d,jn+.085+S*.032,m],24);i.cyl(n.rust,.0625,.0565,.075,[d,jn+.09,m],24),i.cyl(n.coal,.057,.057,.004,[d,jn+.171+(v-1)*.032,m],24)};f(-.56,.16,4),f(-.76,.06,1),i.place(0,0,0),e.add(i.build());const p=new U(l,jn+.15,h).applyAxisAngle(new U(0,1,0),u).add(new U(a,o,c)),g=new vn({color:"#ffffff",transparent:!0,opacity:.16,depthWrite:!1}),x=Array.from({length:7},()=>{const d=new Se(new Ln(.036,2),g);return e.add(d),d});return{group:e,update(d){x.forEach((m,v)=>{const S=(d*.22+v/x.length)%1;m.position.set(p.x+Math.sin(S*7-d*.8)*.02*S,p.y+S*.3,p.z+Math.cos(S*6-d*.6)*.016*S);const M=Math.sin(Math.sqrt(S)*Math.PI);m.scale.set(M,M*1.7,M)})}}}const ws=new U;function mn(n,t,e,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;ws.copy(t),ws[i]=0,ws.normalize();const u=.5*a/(a+o),l=1-ws.angleTo(n)/c;return Math.sign(ws[e])===1?l*u:o/(a+o)+u+u*(1-l)}class Xo extends Pn{constructor(t=1,e=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new U,u=new U,l=new U(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=h.length/6,x=new U,d=.5/a;for(let m=0,v=0;m<h.length;m+=3,v+=2)switch(c.fromArray(h,m),u.copy(c),u.x-=Math.sign(u.x)*d,u.y-=Math.sign(u.y)*d,u.z-=Math.sign(u.z)*d,u.normalize(),h[m+0]=l.x*Math.sign(c.x)+u.x*r,h[m+1]=l.y*Math.sign(c.y)+u.y*r,h[m+2]=l.z*Math.sign(c.z)+u.z*r,f[m+0]=u.x,f[m+1]=u.y,f[m+2]=u.z,Math.floor(m/g)){case 0:x.set(1,0,0),p[v+0]=mn(x,u,"z","y",r,i),p[v+1]=1-mn(x,u,"y","z",r,e);break;case 1:x.set(-1,0,0),p[v+0]=1-mn(x,u,"z","y",r,i),p[v+1]=1-mn(x,u,"y","z",r,e);break;case 2:x.set(0,1,0),p[v+0]=1-mn(x,u,"x","z",r,t),p[v+1]=mn(x,u,"z","x",r,i);break;case 3:x.set(0,-1,0),p[v+0]=1-mn(x,u,"x","z",r,t),p[v+1]=1-mn(x,u,"z","x",r,i);break;case 4:x.set(0,0,1),p[v+0]=1-mn(x,u,"x","y",r,t),p[v+1]=1-mn(x,u,"y","x",r,e);break;case 5:x.set(0,0,-1),p[v+0]=mn(x,u,"x","y",r,t),p[v+1]=1-mn(x,u,"y","x",r,e);break}}static fromJSON(t){return new Xo(t.width,t.height,t.depth,t.segments,t.radius)}}const Le=.04,[qr,Yr]=[16.25,6.55],co=.4,es=.034,To=.021,Bu=.14,zu=(()=>{const n=[],t=(e,i,s,r,a=[])=>{r.forEach((o,c)=>{const u=a[c]??1;n.push({x:e,y:i,w:u,label:o,tinted:s}),e+=u})};return t(0,0,!0,["ESC"]),t(2,0,!1,["F1","F2","F3","F4"]),t(6.5,0,!0,["F5","F6","F7","F8"]),t(11,0,!1,["F9","F10","F11","F12"]),t(15.25,0,!0,["DEL"]),t(0,1.3,!1,["~\n`",`!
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
/`]),t(12.25,4.3,!0,["SHIFT"],[1.75]),t(0,5.3,!0,["CTRL","WIN","ALT"],[1.25,1.25,1.25]),t(3.75,5.3,!1,[""],[6.25]),t(10,5.3,!0,["ALT","FN","CTRL"]),["HOME","END","PGUP","PGDN"].forEach((e,i)=>t(15.25,1.3+i,!0,[e])),t(14.25,4.55,!0,["▲"]),t(13.25,5.55,!0,["◀","▼","▶"]),n})();function M_(){var r;const t=document.createElement("canvas");t.width=qr*88,t.height=Yr*88;const e=t.getContext("2d"),i=()=>{e.textAlign="center",e.textBaseline="middle";for(const{x:a,y:o,w:c,label:u,tinted:l}of zu){const[h,f,p]=[a*88,o*88,c*88],g=e.createLinearGradient(0,f,0,f+88);g.addColorStop(.1,l?"#6d8fa6":"#e6e1de"),g.addColorStop(.9,l?"#86a8bd":"#f8f5f2"),e.fillStyle=g,e.fillRect(h,f,p,88),e.fillStyle=l?"#f6f8f9":"#6590bd";const x=u.split(`
`),d=x.length>1?23:u.length===1?38:u.length>3&&c<1.2?18:21;e.font=`600 ${d}px Archivo, "Segoe UI", Arial, sans-serif`,x.forEach((m,v)=>e.fillText(m,h+p/2,f+88*(.5+(v-(x.length-1)/2)*.27),p*.72))}};i();const s=new Ni(t);return s.colorSpace=ke,s.anisotropy=8,(r=document.fonts)==null||r.load("600 40px Archivo","Q").then(()=>{i(),s.needsUpdate=!0}).catch(()=>{}),s}function S_(n){const[t,e]=[(n/2-.03)*Le,.47*Le],i=Bu*Le,[s,r]=[t-i,e-i],a=[[-t,-e],[t,-e],[t,e],[-t,e]],o=[[-s,-r],[s,-r],[s,r],[-s,r]],c=[];for(let l=0;l<4;l++){const h=(l+1)%4,[f,p,g,x]=[[a[l][0],0,a[l][1]],[a[h][0],0,a[h][1]],[o[h][0],To,o[h][1]],[o[l][0],To,o[l][1]]];c.push(...f,...g,...p,...f,...x,...g)}const u=new De;return u.setAttribute("position",new fe(c,3)),u.computeVertexNormals(),u}function y_(n){const t=new Ci({color:"#d9d4d0",roughness:.55}),e=new Ci({color:"#587a91",roughness:.55}),[i,s]=[-qr/2*Le,-Yr/2*Le],r=new Yt;r.put(n.paper,new Xo((qr+co*2)*Le,es,(Yr+co*2)*Le,3,.01),[0,es/2,0]);for(const[f,p,g,x]of[[0,0,1,1],[2,0,4,1],[6.5,0,4,1],[11,0,4,1],[15.25,0,1,1],[0,1.3,15,3],[0,4.3,14,1],[0,5.3,13,1],[15.25,1.3,1,4],[14.25,4.55,1,1],[13.25,5.55,3,1]])r.box(n.coal,[(g+.06)*Le,.004,(x+.06)*Le],[i+(f+g/2)*Le,es,s+(p+x/2)*Le]);const a=[];for(const f of zu){const[p,g]=[i+(f.x+f.w/2)*Le,s+(f.y+.5)*Le];r.put(f.tinted?e:t,S_(f.w),[p,es+.002,g]);const x=.03+Bu,d=new Mn((f.w-x*2)*Le,(1-x*2)*Le).rotateX(-Math.PI/2),{position:m,uv:v}=d.attributes;for(let S=0;S<v.count;S++)v.setXY(S,(f.x+f.w/2+m.getX(S)/Le)/qr,1-(f.y+.5+m.getZ(S)/Le)/Yr);a.push(d.translate(p,es+.002+To,g))}for(const f of[1.55,1.95,2.35])r.box(n.signalGreen,[.09*Le,.003,.09*Le],[i+15.12*Le,es+.002,s+f*Le]);const o=r.build(),c=new Se(pa(a),new Ci({map:M_(),roughness:.5}));c.receiveShadow=!0,o.add(c),o.rotation.x=.08,o.position.y=.012;const u=s-co*Le,l=i+2.6*Le,h=new Yt().box(n.coal,[.05,.026,.02],[i+.05,.013,u+.03]).box(n.coal,[.05,.026,.02],[-i-.05,.013,u+.03]).box(n.paper,[.03,.014,.04],[l,.04,u-.015]).pipe(n.paper,[[l,.04,u-.03],[l+.01,.02,u-.1],[l-.07,.008,u-.2],[l-.04,.008,u-.33],[l-.04,-.03,u-.4],[l-.04,-.4,u-.39]],.006,24,8).build();return h.add(o),h}function b_(n,t){const[e,i,s]=[.058,.056,.098],r=a=>[0,Math.sin(a)*i,-Math.cos(a)*s];return new Yt().put(t,new Ee(1,28,12,0,Math.PI*2,0,Math.PI/2).scale(e,i,s)).pipe(n.steelDark,[.15,.5,.85,1.2,1.5].map(r),.0022,12,6).cyl(n.concrete,.013,.013,.012,[0,Math.sin(.85)*i,-Math.cos(.85)*s],16,[0,0,Math.PI/2]).build()}const E_={experience:[5.45,7],projects:[2,15.5],skills:[15.8,7],contact:[-18.4,6.5]},Fc=[27,11],Br=[-24.5,12.5],Gu=[{at:[19.7,14.9],via:{experience:Fc,skills:Fc,contact:Br}},{at:[8.9,10.2],via:{projects:[-1,11.5],contact:[-1,9]}},{at:[-12.2,10.2],via:{projects:[-6,11.5]}},{at:[-22.3,16],via:{experience:Br,contact:Br,skills:Br}},{at:[6.6,-7.4],via:{experience:[8,-3],projects:[26,-4],skills:[26,-6],contact:[-6,-10]}}],sa=["experience","projects","skills","contact"],As=1.9,Rs=.4,Uc=.28,Oc=128;function T_(n){var r;const t=document.createElement("canvas");t.width=1024,t.height=Oc*sa.length;const e=t.getContext("2d"),i=()=>{e.fillStyle="#fbf5e2",e.fillRect(0,0,t.width,t.height),e.fillStyle="#10222b",e.textAlign="center",e.textBaseline="middle",e.font='800 66px Archivo, "Segoe UI", Arial, sans-serif',["en","cs"].forEach((a,o)=>sa.forEach((c,u)=>e.fillText(n[a][c],o*512+256,(u+.53)*Oc,370)))};i();const s=new Ni(t);return s.colorSpace=ke,s.anisotropy=8,(r=document.fonts)==null||r.load("800 66px Archivo","Žk").then(()=>{i(),s.needsUpdate=!0}).catch(()=>{}),s}function w_(n,t){const e=new Yt,i=T_(t),s=new vn({map:i}),[r,a]=[new Wt("#f4ecd8"),new Wt("#a89a7c")],o=[],c=[],u=[],l=[[0,-Rs/2],[As-Uc,-Rs/2],[As,0],[As-Uc,Rs/2],[0,Rs/2]],h=new Oo(l.map(([g,x])=>new ut(g,x)));for(const{at:[g,x],via:d}of Gu)e.place(g,0,x),e.cyl(n.concrete,.24,.3,.24,[0,.12,0],8),e.cyl(n.steelDark,.075,.09,3.4,[0,1.7,0],8),e.put(n.signalRed,new Ee(.13,8,6),[0,3.45,0]),sa.forEach((m,v)=>{const S=(d==null?void 0:d[m])??E_[m],M=Math.atan2(-(S[1]-x),S[0]-g),A=3.12-v*.45;e.place(g,A,x,M),e.put(n.steelDark,new ha(h,{depth:.06,bevelEnabled:!1}),[0,0,-.03]);const y=new $t().makeRotationY(M).setPosition(g,A,x);for(const _ of[1,-1]){const b=new U(0,0,_).transformDirection(y);for(let R=1;R<l.length-1;R++)for(const T of _>0?[0,R,R+1]:[0,R+1,R]){const[P,L]=l[T];o.push(...new U(P,L*.88,_*.034).applyMatrix4(y).toArray()),c.push(...b.toArray());const D=_>0?P/As:1-P/As;u.push(D/2,1-(v+.5-L/Rs*.96)/sa.length)}}});const f=e.build(),p=new De;return p.setAttribute("position",new fe(o,3)),p.setAttribute("normal",new fe(c,3)),p.setAttribute("uv",new fe(u,2)),f.add(new Se(p,s)),{group:f,setLanguage(g){i.offset.x=g==="cs"?.5:0},setNight(g){s.color.copy(r).lerp(a,g)}}}const A_=Gu.map(({at:[n,t]})=>[n,t,.2]),Gn=4,uo=n=>n===Gn?.72:ee[n],gn=.36,ho=1.78,Bc={x:21.8,z:17.4},ra={x:19.4,z:16.4},ns={x:5.3,z:2.6},zr=[4.62,5.98,2.12,3.18],zc=2.85,Ri=[32.6,17.6],Rn=[-18.4,5.5],di=[2.9,5.25],ku=[[23.3,19.6,-.3],[-1.7,7.1,.6],[16.8,5.2,.2],[-25.6,5.6,.3]],Gc=[Vn+Cn[Cn.length-1]-2.7,Vn+9.3],kc=we.front+we.tread*we.steps,fo=[[.15,1.85,2.2,5.2],[-8.6,-6.1,3.3,5.1],[31.4,36.8,5,6.4],[-15.4,-12.7,.9,3.1],[7.6,24,-1.9,2.5],[-36.2,-29.8,-3.2,3.2],[-21.2,-18.8,-1.2,1.2],[-29.3,-27.4,-2.9,-2.1],[-29.3,-27.4,2.1,2.9],[20.1,36.9,-19,-10],[-36.9,-20.1,-19,-10],[-30.4,-26.7,6.3,8.1],[19.7,21.3,6.1,7.5],[27.1,29.3,-2.6,4.1],[-36.4,-34.4,5,7.1],[Gc[0],Gc[1],11.2,13.8],[Ri[0]-1.6,Ri[0]+1.6,Ri[1]-1.3,Ri[1]+1.1],[Rn[0]-.6,Rn[0]+.6,Rn[1]-.6,Rn[1]+.6],[we.right-.1,we.right,we.edge,kc],[we.left,we.left+.1,we.front,kc],[-9.1,-6.9,19.5,20.3],[4.9,7.1,19.5,20.3]],po=[[0,0,3.55],[1,bo,1.35],[-3.5,3.5,.25],[3.5,3.5,.25],[-3.5,-3.5,.25],[3.5,-3.5,.25],[-7.2,-6,2.1],[-9,.4,.25],[-9,2,.25],[15.8,-7,1.7],[-12.5,-14,5.7],[-22.3,2.3,.35],[-17.7,2.3,.35],[-22.3,-2.3,.35],[-17.7,-2.3,.35],[3,-16,1.6],[10,-16.5,1.6],[17.4,-16,1.6],[-4,-17,1.6],[.5,-10.4,2.6],[Dn+.9,3.1,.3],[24,Oe+3.1,.15],[30,Oe-3.1,.15],[ra.x,ra.z,.01],...wi.x.map(n=>[n,wi.z,.12]),...ku.map(([n,t])=>[n,t,.32]),...A_,[-24.5,6,.32],[2.9,6.8,.32],[24.9,5,.32]],R_=[[-5.25,we.left,-5.25,5.25,.7],[we.left,5.25,-5.25,we.back,.7],[we.left,we.right,we.back,we.front,we.height],...Array.from({length:we.steps},(n,t)=>{const e=we.front+we.tread*t;return[we.left,we.right,e,e+we.tread,we.height*(1-(t+1)/(we.steps+1))]}),[7,24.6,-2.7,2.7,.6],[Dn-3.2,Dn+3.2,-3.2,3.2,.4],[24.5,29.5,10.2,14.8,.38],[Fe.left,Fe.right,10.4,14.6,.18]],ei=(n,t,[e,i,s,r],a=0)=>n>e-a&&n<i+a&&t>s-a&&t<r+a;function Gr(n,t,e){for(const[i,s,r,a]of t){if(!ei(n.x,n.z,[i,s,r,a],gn))continue;const o=[n.x-i+gn,s+gn-n.x,n.z-r+gn,a+gn-n.z],c=o.indexOf(Math.min(...o));c===0?n.x=i-gn:c===1?n.x=s+gn:c===2?n.z=r-gn:n.z=a+gn}for(const[i,s,r]of e){const a=n.x-i,o=n.z-s,c=Math.hypot(a,o);c>=r+gn||c===0||(n.x=i+a/c*(r+gn),n.z=s+o/c*(r+gn))}}function C_(n,t){const[e,i]=Ri;t.place(e,0,i,-.25),t.box(n.brick,[3,2.6,2.2],[0,1.3,-.1]),t.box(n.steelDark,[1.9,1.05,.1],[0,1.65,1.02]),t.box(n.lamp,[1.7,.9,.06],[0,1.65,1.08]),t.box(n.wood,[2.3,.1,.5],[0,1.05,1.2]);for(let s=0;s<5;s++)t.box(n.paper,[.44,.02,.58],[.55,1.11+s*.024,1.2],[0,s*.09,0]);t.box(n.roof,[3.5,.22,2.9],[0,2.7,.05]),t.box(n.paper,[1.15,1.5,.12],[0,3.6,.2]),t.box(n.teal,[.36,.4,.03],[-.28,3.98,.28]);for(let s=0;s<6;s++)t.box(n.steelDark,[s<2?.42:.85,.055,.03],[s<2?.22:0,4.08-s*.15-(s>1?.08:0),.28]);t.place(Rn[0],0,Rn[1]),t.box(n.signalRed,[1.15,.24,1.15],[0,.12,0]),t.box(n.signalRed,[1.2,.34,1.2],[0,2.62,0]),t.box(n.signalRed,[.9,.16,.9],[0,2.86,0]);for(const s of[-.5,.5])for(const r of[-.5,.5])t.box(n.signalRed,[.12,2.4,.12],[s,1.3,r]);for(const[s,r,a,o]of[[.9,.04,0,-.5],[.04,.9,-.5,0],[.04,.9,.5,0]])t.box(n.lamp,[s,2,r],[a,1.4,o]);t.box(n.steelDark,[.4,.6,.2],[0,1.45,-.36]),t.beam(n.paper,[-.12,1.3,-.22],[-.12,1.65,-.22],.07),t.place(di[0],ee[2]+.13,di[1]),t.cyl(n.teal,.3,.3,.8,[0,.4,0],14),t.cyl(n.steelDark,.32,.32,.05,[0,.55,0],14);for(const s of[-8,6]){t.place(s,0,19.9),t.box(n.wood,[2,.1,.55],[0,.55,0]),t.box(n.wood,[2,.45,.08],[0,.95,.3],[.15,0,0]);for(const r of[-.8,.8])t.box(n.steelDark,[.1,.55,.5],[r,.27,0])}t.place(0,0,0)}function P_(n,t){const e=new Se(new Xe(.2,.34,4).rotateX(Math.PI),n.markerGlow);e.visible=!1;const i=new Yt().box(n.gold,[.13,.13,1.1],[0,0,.58]).box(n.paper,[.135,.135,.05],[0,0,.08]).box(n.skin,[.12,.06,.2],[0,-.01,-.06]).box(n.skin,[.04,.05,.1],[-.075,-.01,-.02],[0,.5,0]).build(!1);i.visible=!1;const s={x:Bc.x,z:Bc.z};let r="ground",a=.1,o=0,c=!1,u={x:0,z:0};const l={yaw:.95,pitch:0};let h=null,f=0,p=0,g=0,x={x:0,y:0,run:!1,turn:0},d=null,m=0,v=null,S=Gn,M=null;const A=new Ne(uo(Gn),.55);let y=0,_=0,b=null;const R={x:ra.x,y:.1,z:ra.z,turn:.2,pace:0,stride:0,reach:0,following:!1},T=q=>{const J=.9*Ae.smoothstep(q,0,1);return[-14.1+10.3*J,1.2+16.7*J,2-1.5*J]},P=q=>S===q&&Math.abs(A.value-uo(q))<.06,L=(q,J)=>R_.reduce((B,Q)=>ei(q,J,Q)?Math.max(B,Q[4]):B,.08),D={0:[[-1.9,3.2,.3]],1:[],2:[[-2.75,3.5,.3],[-1.85,3.7,.3],[di[0],di[1],.3]],3:[[-1.2,3.05,.3],[3.3,4.7,.3]]},F=(q,J)=>{b={t:0,from:[s.x,a,s.z],to:q,area:J},u={x:0,z:0}},k=(q,J,B,Q=s,tt=a+ho)=>{const[it,at]=[q-Q.x,B-Q.z];h={yaw:Math.atan2(-it,-at),pitch:Math.atan2(J-tt,Math.hypot(it,at))}},I=()=>{h={yaw:l.yaw,pitch:0}},O=({section:q,index:J})=>{if(q==="experience")return{area:J,x:1.15,z:5.6,at:[.35,ee[J]+1.5,3.4]};const B=q==="projects"?Vn+Cn[J]:q==="skills"?Di[J]:Rn[0];return q==="projects"?{area:"ground",x:B,z:r!=="ground"||s.z>Oe?17.6:J===1?10:7.4,at:[B,2.6,Oe]}:q==="skills"?{area:"ground",x:B,z:8.5,at:[B,6.4,0]}:{area:"ground",x:B,z:Rn[1]+2.1,at:[B,1.6,Rn[1]]}},V=()=>{r="lift",M={to:"buttons",left:.9}},H=(q,J)=>{let B=0,Q=0,tt=x.run?8.2:4.7;if(d){const Gt=d.x-s.x,ot=d.z-s.z,St=Math.hypot(Gt,ot);St>.15&&([B,Q]=[Gt/St,ot/St],tt=Math.min(5,St*5))}else{const Gt=Math.max(1,Math.hypot(x.x,x.y)),[ot,St]=[x.x/Gt,x.y/Gt];B=Math.cos(J)*ot-Math.sin(J)*St,Q=-Math.sin(J)*ot-Math.cos(J)*St}(typeof r=="number"||r==="lift")&&(tt=Math.min(tt,4));const it=1-Math.exp(-q*13);u.x+=(B*tt-u.x)*it,u.z+=(Q*tt-u.z)*it;const at={x:s.x+u.x*q,z:s.z+u.z*q};if(r==="ground"){at.x=Ae.clamp(at.x,Fe.left+.8,Fe.right-.8),at.z=Ae.clamp(at.z,Fe.back+.8,Fe.front-.8);const Gt=P(Gn)?[]:[[4.6,6,2,3.2]];for(let ot=0;ot<2;ot++)Gr(at,[...fo,...Gt],po);Object.assign(s,at),P(Gn)&&ei(s.x,s.z,zr)&&V()}else{const Gt=r==="lift"?S:r,ot=P(Gt),St=(Zt,nt)=>r==="lift"&&(!ot||Gt===Gn)?ei(Zt,nt,zr)||ot&&Zt>4.4:ei(Zt,nt,[-4.02,4.02,2.75,5.7])||Gt===0&&ei(Zt,nt,[-4.02,-2.75,-.4,2.8])||ot&&ei(Zt,nt,[3,5.98,2.12,3.18]);r==="lift"&&at.z<zc&&(at.z=Math.min(zc,Math.max(at.z,s.z)+q*1.6)),Gt!==Gn&&Gr(at,[[-1.05,.3,2.4,4.25],...h_[Gt]],[[_n[0],_n[1],.4],[3.5,3.5,.2],[-3.5,3.5,.2],...D[Gt]]),St(at.x,s.z)?s.x=at.x:u.x=0,St(s.x,at.z)?s.z=at.z:u.z=0,r==="lift"?ot&&!ei(s.x,s.z,zr)&&(r=Gt===Gn?"ground":Gt):ot&&ei(s.x,s.z,zr)&&V()}const Ct=r==="ground"?L(s.x,s.z):r==="lift"?A.value+.1:ee[r]+.13;c?(o-=24*q,a+=o*q,a<=Ct&&o<0&&(a=Ct,c=!1)):a=r==="lift"?Ct:a+(Ct-a)*Math.min(1,q*16)},X=q=>{if(b||r==="trolley")return null;const J=[],B=(Q,tt,it,at=0)=>{const[Ct,Gt]=[tt[0]-s.x,tt[2]-s.z],ot=Math.hypot(Ct,Gt),St=ot<.6?1:(-Math.sin(l.yaw)*Ct-Math.cos(l.yaw)*Gt)/ot;ot<it&&St>.35&&J.push({act:Q,at:tt,score:ot+(1-St)*5+at})};if(r==="lift")return P(S)?{act:{kind:"lift",floor:S},at:[ns.x,-9,ns.z]}:null;if(B({kind:"egg",egg:"cat"},[R.x,R.y+1.75,R.z],2.6,R.following?1.5:-1),r==="ground"){if(Math.abs(s.z-Oe)<5.6){const Q=Oe+Math.sign(s.z-Oe)*1.3;Cn.forEach((tt,it)=>B({kind:"stop",section:"projects",index:it},[Vn+tt,4.9,Q],4.2)),B({kind:"egg",egg:"whistle"},[Vn+5.6,4.7,Q],4,.4)}Di.forEach((Q,tt)=>B({kind:"stop",section:"skills",index:tt},[Q,3.9,2.4],6.6)),B({kind:"stop",section:"contact",index:0},[Rn[0],3.4,Rn[1]],3),B({kind:"egg",egg:"permon"},[Dn+.9,2.5,3.1],2.8),B({kind:"cv"},[Ri[0],3.2,Ri[1]+1.2],3.4),ku.forEach(([Q,tt],it)=>B({kind:"talk",index:it},[Q,2.6,tt],2.8)),y===0&&B({kind:"trolley",up:!0},[-14.1,3.1,2],3.6)}else{const Q=r;B({kind:"stop",section:"experience",index:Q},[_n[0],ee[Q]+2.7,_n[1]],3),Q===2&&B({kind:"egg",egg:"duck"},[di[0],ee[2]+1.9,di[1]],2.2),Q===0&&(y===1&&B({kind:"trolley",up:!1},[-4.6,ee[0]+2.2,.65],2.4),q&&J.push({act:{kind:"egg",egg:"ufo"},at:[24,32.5,-9],score:9}))}return J.sort((Q,tt)=>Q.score-tt.score)[0]??null},ct=q=>{if(R.pace=0,m>0){const ht=(1.3/(Math.hypot(R.x-s.x,R.z-s.z)||1)-1)*(1-Math.exp(-q*8));R.x+=(R.x-s.x)*ht,R.z+=(R.z-s.z)*ht;return}if(!R.following)return;const J=r==="lift"||r==="trolley"||b!==null,B=Math.hypot(u.x,u.z),Q=B>.6,[tt,it]=Q?[u.x/B,u.z/B]:[-Math.sin(l.yaw),-Math.cos(l.yaw)],[at,Ct]=[R.x-s.x,R.z-s.z],Gt=Math.hypot(at,Ct),ot={x:R.x,z:R.z};if(J)Object.assign(ot,{x:s.x-tt*.35,z:s.z-it*.35});else if(Q){const xt=at*-it+Ct*tt<0?-1:1,[ht,Ht]=at*tt+Ct*it>-.4*Gt?[1.5,.8]:[.5,2];Object.assign(ot,{x:s.x-it*xt*ht-tt*Ht,z:s.z+tt*xt*ht-it*Ht})}else Gt>2.6&&Object.assign(ot,{x:s.x+at/Gt*1.9,z:s.z+Ct/Gt*1.9});r==="ground"?Gr(ot,fo,po):typeof r=="number"&&Object.assign(ot,{x:Ae.clamp(ot.x,-3.8,3.8),z:Ae.clamp(ot.z,4.5,5.6)});const[St,Zt]=[ot.x-R.x,ot.z-R.z],nt=Math.hypot(St,Zt);if(J||nt>9||Math.abs(a-R.y)>2.5){Object.assign(R,{...ot,y:J?a:R.y}),Math.abs(a-R.y)>1&&(R.y=a);return}R.y+=((r==="ground"?L(R.x,R.z):ee[r]+.13)-R.y)*Math.min(1,q*14);const vt=(xt,ht)=>{R.turn+=(Ae.euclideanModulo(xt-R.turn+Math.PI,Math.PI*2)-Math.PI)*(1-Math.exp(-q*ht))};if(nt<.5)return vt(Math.atan2(s.x-R.x,s.z-R.z),3);const ft=Math.min(nt,Math.max(3,B*1.35,nt*3.2)*q);R.x+=St/nt*ft,R.z+=Zt/nt*ft,r==="ground"&&Gr(R,fo,po),vt(Math.atan2(St,Zt),10),R.pace=ft/q};return{marker:e,arm:i,look:l,at:s,cat:R,get y(){return a},get area(){return r},get action(){return(v==null?void 0:v.act)??null},get liftFloor(){return S},get lift(){return A.value},get trolley(){return T(y)},get x(){return s.x},get z(){return s.z},get talking(){return d&&typeof r=="number"?r:null},see(q){const J=t?0:1,B=Math.sin(f*5.2)*.012;q.position.set(s.x,a+ho+J*(Math.abs(Math.sin(p))*.075*g+B)-m*.25,s.z),q.rotation.set(l.pitch+J*B*.5,l.yaw,J*Math.sin(p)*.007*g,"YXZ")},turn(q,J){h&&(m>0||Math.abs(q)+Math.abs(J)<.008)||(h=null,(M==null?void 0:M.to)==="buttons"&&(M=null),l.yaw+=q,l.pitch=Ae.clamp(l.pitch+J,-1.2,1.25))},setInput(q,J,B,Q=0){x={x:q,y:J,run:B,turn:Q}},jump(){c||b||d||r==="trolley"||r==="lift"||(c=!0,o=7.6)},sendLift(q){return r==="lift"&&P(S)&&q!==S?(S=q,M={to:"exit",left:.55},!0):!1},rideTrolley(q){const[J,B,Q]=T(q?0:1);F([J,B+.35,Q],"trolley"),_=q?1:-1,h={yaw:q?-Math.PI/2:Math.PI/2,pitch:q?.12:-.2}},pet(){m=1.3,R.following=!0;const q=Math.hypot(R.x-s.x,R.z-s.z)||1;k(s.x+(R.x-s.x)/q*1.3,R.y+1.25,s.z+(R.z-s.z)/q*1.3),R.turn=Math.atan2(s.x-R.x,s.z-R.z)},visit(q,J=!1){if(!q&&d&&I(),d=null,!q)return;const B=O(q);if(J&&r===B.area)return d={x:s.x,z:s.z},k(...B.at);b=null;const Q=Math.hypot(B.x-s.x,B.z-s.z)>6||r==="ground"&&s.z>Oe!=B.z>Oe;(r!==B.area||Q)&&(r=B.area,Object.assign(s,{x:B.x,z:B.z}),a=r==="ground"?L(s.x,s.z):ee[r]+.13,c=!1,_=0,y>0&&(y=r===0?1:0),typeof r=="number"&&(S=r,A.set(ee[r])),R.following&&Object.assign(R,r==="ground"?{x:s.x+.9,y:a,z:s.z+1.6}:{x:s.x+1.5,y:a,z:s.z})),d=B,k(...B.at,B,(typeof r=="number"?ee[r]+.13:L(B.x,B.z))+ho)},update(q,J){if(f+=q,m>0&&m<=q&&I(),m=Math.max(0,m-q),A.to(uo(S),q),b){b.t=Math.min(1,b.t+q/.5);const[tt,it,at]=[b.t,b.from,b.to];s.x=it[0]+(at[0]-it[0])*tt,s.z=it[2]+(at[2]-it[2])*tt,a=it[1]+(at[1]-it[1])*tt+Math.sin(tt*Math.PI)*1.1,tt===1&&(r=b.area,b=null)}else if(r==="trolley"){y=Ae.clamp(y+_*q/6.5,0,1);const[tt,it,at]=T(y);Object.assign(s,{x:tt,z:at}),a=it+.35,_>0&&y===1?(F([-3.1,ee[0]+.13,.7],0),h={yaw:-2.5,pitch:-.05}):_<0&&y===0&&F([-14.1,.08,4.2],"ground")}else m===0||d?H(q,l.yaw):u={x:0,z:0};const B=r==="ground"?Gn:typeof r=="number"?r:null;if(B!==null&&Math.hypot(s.x-ns.x,s.z-ns.z)<5.5&&(S=B),r!=="trolley"&&!b&&y>0&&r!==0&&(y=Math.max(0,y-q/5)),M&&(M.left-=q,r!=="lift"?M=null:M.to==="buttons"?k(ns.x,A.value+yo.height,ns.z-yo.depth):M.left<=0&&(h={yaw:S===Gn?Math.PI:Math.PI/2,pitch:-.05}),M&&M.left<=0&&(M=null)),x.turn&&this.turn(-x.turn*q*2.1,0),h){const tt=t?1:1-Math.exp(-q*5);l.yaw+=(Ae.euclideanModulo(h.yaw-l.yaw+Math.PI,Math.PI*2)-Math.PI)*tt,l.pitch+=(h.pitch-l.pitch)*tt,!d&&m===0&&r!=="trolley"&&Math.abs(h.pitch-l.pitch)<.01&&(h=null)}const Q=c||b||r==="trolley"?0:Math.hypot(u.x,u.z);p+=Q*q*1.9,g+=(Math.min(1,Q/4)-g)*Math.min(1,q*9),i.visible=m>0,i.position.set(.1,-.75+Math.min(1,m*4,(1.3-m)*5)*.83,-1.02+Math.sin(f*11)*.08),i.rotation.set(.42,.34,0),ct(q),R.reach+=(Math.min(1,R.pace/7)*.45+(R.pace>.3?.35:0)-R.reach)*Math.min(1,q*10),R.stride+=Math.min(26,R.pace*Math.PI/(.94*Math.sin(Math.max(.35,R.reach))))*q,v=d?null:X(J),e.visible=v!==null,v&&(e.position.set(v.at[0],v.at[1]+Math.sin(f*4)*.06,v.at[2]),e.scale.setScalar(Ae.clamp(Math.hypot(v.at[0]-s.x,v.at[2]-s.z)/5,.3,1.3))),e.rotation.y=f*1.8}}}const D_=["cat","duck","permon","whistle","ufo"],kr=[5.3,2.75],sn=[-.35,3.45],Ke=1.12,_n=[sn[0]+Math.sin(Ke)*1.06,sn[1]+Math.cos(Ke)*1.06-.2],ss=[[37,19,-18.5,.05],[-17,27,-19,.2],[32,21,-18.5,.42],[24,29,-9,1]],L_=[-8,38,-19,.03],Ls=.95,aa=.35,mo=(ss.length-1)*(Ls+aa)-aa,Hc=1.4;function Is(n,t,e,i){const s=new Ge,r=new Yt().cyl(t,.25,.3,.72,[0,1.16,0],10).cyl(n.paper,.293,.298,.07,[0,1.02,0],10);r.put(n.skin,new Ee(.2,12,9),[0,1.7,0]).put(e,new Ee(.245,14,7,0,Math.PI*2,0,Math.PI/2),[0,1.74,-.01]).box(e,[.34,.04,.2],[0,1.76,.2]).box(n.steelDark,[.04,.05,.02],[-.07,1.7,.195]).box(n.steelDark,[.04,.05,.02],[.07,1.7,.195]),s.add(r.build());const a=i&&new Yt().box(i,[.38,.5,.2],[0,1.24,-.32]).box(n.yellow,[.24,.16,.06],[0,1.16,-.44]).build();if(a&&s.add(a),i){const l=new Yt().put(n.coal,new Wn(.272,.021,10,36,Math.PI),[0,1.72,-.03]);for(const h of[-1,1])l.cyl(n.coal,.088,.088,.06,[h*.25,1.69,-.03],24,[0,0,Math.PI/2]).cyl(n.steelDark,.076,.076,.05,[h*.212,1.69,-.03],24,[0,0,Math.PI/2]).cyl(n.concrete,.05,.05,.006,[h*.282,1.69,-.03],24,[0,0,Math.PI/2]);s.add(l.build())}const o=(l,h,f,p,g)=>{const x=new Yt().box(l,[f,p,f],[0,-p/2,0]).box(h,[f*1.1,.13,f*1.5],[0,-p,f*.2]).build();return x.position.set(...g),s.add(x),x},c=[-.13,.13].map(l=>{const h=new Yt().box(n.denim,[.19,.45,.19],[0,-.195,0]).build();h.position.set(l,.84,0);const f=new Yt().box(n.denim,[.185,.43,.185],[0,-.185,0]).box(n.steelDark,[.209,.13,.285],[0,-.39,.038]).build();return f.position.y=-.39,h.add(f),s.add(h),{thigh:h,shin:f}}),u=[-.34,.34].map(l=>o(t,n.skin,.14,.58,[l,1.46,0]));return{group:s,pose(l,h,f,p=0){const g=Math.sin(l*9)*.7*h;c.forEach(({thigh:v,shin:S},M)=>{v.rotation.x=(M?-g:g)-p*Math.PI/2,S.rotation.x=p*Math.PI/2}),a&&(a.visible=p<.5);const[x,d]=[1.25+p*.25,.1-p*.05],m=p*Ae.smoothstep(Math.sin(l*.55),.35,.6);u[0].rotation.set(-g-f*(x+Math.sin(l*13)*d*(1-m)),f*p*(.28-m*(.4+Math.sin(l*2.6)*.035)),0,"YXZ"),u[1].rotation.set(g-f*(x+Math.cos(l*11)*d),f*p*-.28,0,"YXZ"),s.position.y+=Math.abs(Math.sin(l*9))*.05*h-p*.4}}}function I_(n,t){const e=a=>{t.box(n.wood,[a,.08,.7],[0,.95,0]);for(const o of[-a/2+.08,a/2-.08])t.box(n.steelDark,[.07,.92,.6],[o,.46,0])},i=(a,o,c,u,l=0)=>{t.box(n.steelDark,[c+.08,u+.08,.06],[a,o,-.15],[0,l,0]),t.box(n.screen,[c,u,.02],[a+Math.sin(l)*.04,o,-.11],[0,l,0]),t.beam(n.steelDark,[a,.98,-.18],[a,o-u/2,-.18],.07)},s=(a,o,c,u)=>{for(let l=0;l<c;l++){const h=.16+(l*7+u*3)%5*.07;t.box([n.codeA,n.codeB,n.codeC][(l+u)%3],[h,.035,.02],[a-.27+h/2+l%3*.07,o-l*.085,-.095])}},r=(a,o,c,u,l,h=n.yellow)=>{const f=Is(n,l,h);return f.group.position.set(a,ee[c]+.13,o),f.group.rotation.y=u,f};t.place(sn[0],ee[0]+.13,sn[1],Ke),e(1.7),i(-.4,1.45,.68,.62),i(.42,1.45,.68,.62),s(-.4,1.68,6,1),s(.42,1.68,6,2),t.place(-1.9,ee[0]+.13,3.2,.5),t.box(n.teal,[.56,.56,.42],[0,.72,0]),t.box(n.paper,[.5,.38,.4],[0,1.26,0]),t.box(n.steelDark,[.4,.2,.03],[0,1.28,.2]);for(const a of[-.1,.1])t.box(n.signalGreen,[.08,.08,.02],[a,1.29,.22]);t.beam(n.steelDark,[0,1.45,0],[0,1.68,0],.04),t.box(n.signal,[.09,.09,.09],[0,1.7,0]);for(const a of[-.18,.18])t.cyl(n.steelDark,.2,.2,.12,[a,.2,0],12,[0,0,Math.PI/2]);t.box(n.steelDark,[.3,.3,.3],[0,.36,0]),t.place(sn[0],ee[1]+.13,sn[1],Ke),e(1.6),i(.12,1.5,1.08,.62),t.box(n.steelDark,[.2,.58,.012],[-.3,1.5,-.1]);for(let a=0;a<6;a++)t.box(a===2?n.codeB:n.codeA,[.1+a*3%4*.015,.02,.012],[-.32+a%2*.02,1.73-a*.055,-.092]);s(.12,1.73,6,4);for(const a of[-1,1])t.beam(n.coal,[.12,1.008,-.2],[.12+a*.34,1.008,-.03],.034);t.cyl(n.rust,.07,.06,.15,[.68,1.07,-.22],10),t.cyl(n.brick,.13,.1,.24,[-.64,1.11,-.18],8);for(let a=0;a<5;a++)t.put(n.leaf,new Xe(.06,.45,4),[-.64+Math.cos(a*1.3)*.08,1.4,-.18+Math.sin(a*1.3)*.08],[Math.sin(a*1.3)*.45,0,-Math.cos(a*1.3)*.45]);t.beam(n.wood,[-.85,0,-.25],[-.85,2.75,-.25],.07);for(let a=0;a<8;a++){const o=a/8*Math.PI*2,c=new Xe(1.25,.5,3,1,!0,o,Math.PI/4);t.put(a%2?n.paper:n.rust,c,[-.85,2.75,-.25])}t.place(sn[0],ee[2]+.13,sn[1],Ke),e(2),i(-.68,1.42,.6,.5,.25),i(0,1.5,.66,.62),i(.68,1.42,.6,.5,-.25);for(let a=0;a<5;a++){const o=.12+a*3%5*.075;t.box(a===3?n.codeB:n.codeA,[.08,o,.02],[-.22+a*.11,1.25+o/2,-.09])}t.place(sn[0],ee[3]+.13,sn[1],Ke),e(1.6),t.box(n.paper,[.98,.7,.09],[0,1.5,-.15]),t.box(n.screen,[.88,.52,.02],[0,1.54,-.1]),t.box(n.blue,[.88,.06,.025],[0,1.77,-.098]),t.box(n.steelDark,[.1,.22,.05],[0,1.1,-.18]),t.box(n.steelDark,[.36,.03,.24],[0,1.005,-.15]),s(-.12,1.69,5,3),t.box(n.codeA,[.24,.3,.02],[.28,1.54,-.095]),t.box(n.paper,[.56,.03,.19],[0,1.005,.16]);for(let a=0;a<3;a++)t.box(n.concrete,[.5,.012,.035],[0,1.026,.11+a*.048]);return t.box(n.paper,[.22,.5,.48],[.58,.27,0]),t.box(n.blue,[.16,.03,.02],[.58,.44,.245]),t.cyl(n.blue,.06,.05,.13,[-.58,1.06,.1],14),t.place(0,0,0),[r(-2.75,3.5,2,1.4,n.teal),r(-1.85,3.7,2,2.6,n.hivis),r(-1.2,3.05,3,-1.1,n.hivis),r(3.3,4.7,3,-2.4,n.teal)]}const go=.35;function N_(n){const t=new Ge,e=u=>{const l=u.build();return t.add(l),l},i=e(new Yt().add(n.fur,new Ee(.26,14,10),new $t().makeScale(.92,1.25,1.05)).put(n.paper,new Ee(.12,10,8),[0,.12,.21])),s=new Yt().put(n.fur,new Ee(.2,14,10)).put(n.fur,new Xe(.075,.16,4),[-.11,.2,-.02],[0,0,.18]).put(n.fur,new Xe(.075,.16,4),[.11,.2,-.02],[0,0,-.18]).box(n.blossom,[.04,.03,.02],[0,-.03,.195]);for(const u of[-.08,.08])s.put(n.signalGreen,new Ee(.038,8,6),[u,.03,.165]),s.box(n.steelDark,[.014,.05,.02],[u,.03,.2]);const r=e(s),a=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([u,l])=>({side:u,front:l>0,phase:u*l>0?0:Math.PI,leg:e(new Yt().cyl(n.fur,.065,.045,go,[0,-go/2,0],8).put(n.paper,new Ee(.066,8,6),[0,-go,.02]))})),o=e(new Yt().pipe(n.fur,[[0,0,0],[.22,.03,-.08],[.42,.16,-.06],[.46,.38,0]],.05,12,6).put(n.fur,new Ee(.05,8,6),[.46,.38,0]));t.scale.setScalar(1.35);const c=Ae.lerp;return{group:t,pose(u,l,h,f){i.position.set(0,c(.3,.46,l)+Math.abs(Math.sin(h))*f*.04,c(-.05,-.03,l)),i.rotation.x=l*1.45,i.scale.set(c(1,.78,l),c(1,1.12,l),c(1,.74,l)),r.position.set(0,c(.72,.74,l)+Math.sin(h*2)*f*.02,c(.1,.4,l));for(const{leg:p,side:g,front:x,phase:d}of a){const m=h+d;x?p.position.set(g*c(.08,.11,l),.4,c(.18,.2,l)):p.position.set(g*c(.18,.11,l),c(.08,.4,l),c(-.22,-.27,l)),p.rotation.x=(x?0:c(-1.5,0,l))-Math.sin(m)*f,p.scale.y=1-Math.max(0,Math.cos(m))*Math.min(1,f*2)*.22}o.position.set(c(.1,0,l),c(.08,.5,l),c(-.22,-.34,l)),o.rotation.y=l*Math.PI/2+Math.sin(u*1.8)*c(.5,.25,l)}}}function F_(n,t){const e=new Ge,i=new Yt,s=I_(n,i);C_(n,i),e.add(...s.map(J=>J.group));const r=Is(n,n.jacket,n.paper,n.rust);r.group.scale.setScalar(1.12),e.add(r.group);const a=ee.map(J=>{const B=Is(n,n.jacket,n.paper,n.rust);return B.group.scale.setScalar(1.12),B.group.rotation.y=Ke-Math.PI,B.group.position.set(_n[0],J+.13,_n[1]),e.add(B.group),B}),o=ee.map(J=>{const B=d_(n);return B.group.position.set(_n[0],J+.13,_n[1]),e.add(B.group),B}),c=(J,B,Q,tt,it=0)=>{J.position.set(sn[0]+Q*Math.cos(Ke)+tt*Math.sin(Ke),ee[B]+.13+.99+it,sn[1]-Q*Math.sin(Ke)+tt*Math.cos(Ke)),J.rotation.y=Ke,e.add(J)};c(g_(n),1,.13,.112);const u=y_(n);for(const J of[1,0,2])c(J===1?u:u.clone(),J,.18,.17,J===1?Bs:0);ee.forEach((J,B)=>c(b_(n,B===3?n.paper:n.coal),B,.635,.19,B===1?Bs:0));const l=v_(n,ee.map(J=>[sn[0],J+.13,sn[1],Ke]));e.add(l.group);const h=p_(n);e.add(h.group);const f=Is(n,n.hivis,n.yellow);e.add(f.group);const p=new Yt;p.box(n.hivis,[1.7,.75,1.1],[0,.75,0]),p.box(n.steelDark,[.5,.5,1],[-.75,1.3,0]);for(const J of[-.45,.6])for(const B of[-.48,.48])p.beam(n.steelDark,[J,1,B],[J,2.5,B],.08);p.box(n.steelDark,[1.3,.1,1.15],[.08,2.55,0]);for(const J of[-.35,.35])p.beam(n.steelDark,[1,.25,J],[1,2.7,J],.12),p.box(n.steelDark,[1.1,.07,.16],[1.55,.6,J]);p.box(n.wood,[.95,.75,1.1],[1.6,1.02,0]);for(const J of[-.55,.6])for(const B of[-.55,.55])p.cyl(n.asphalt,.32,.32,.22,[J,.34,B],12,[Math.PI/2,0,0]);const g=p.build(),x=Is(n,n.teal,n.yellow);x.group.position.set(-.05,.55,0),x.group.rotation.y=Math.PI/2,x.pose(0,0,.8),g.add(x.group),e.add(g);const d=new Yt().add(n.gold,new Ee(.15,12,9),new $t().makeScale(1,.8,1.2).setPosition(0,.12,0)).put(n.gold,new Ee(.1,12,9),[0,.29,.09]).put(n.hivis,new Xe(.045,.1,6),[0,.28,.21],[Math.PI/2,0,0]).box(n.steelDark,[.025,.025,.02],[-.05,.32,.17]).box(n.steelDark,[.025,.025,.02],[.05,.32,.17]).build(),m=[di[0],ee[2]+.93,di[1]];d.scale.setScalar(1.5),d.position.set(...m),e.add(d);const v=new Yt().cyl(n.rustDark,.16,.3,.56,[0,.36,0],10).put(n.skin,new Ee(.17,12,9),[0,.76,.02]).put(n.paper,new Xe(.16,.42,8),[0,.56,.12],[Math.PI-.15,0,0]).put(n.rust,new Xe(.2,.46,10),[0,1.06,-.03],[-.18,0,0]).put(n.skin,new Ee(.045,8,6),[0,.75,.2]).beam(n.rustDark,[.18,.56,.02],[.42,.5,.16],.1).beam(n.steelDark,[.42,.52,.16],[.42,.42,.16],.03).box(n.molten,[.11,.15,.11],[.42,.34,.16]).box(n.steelDark,[.15,.04,.15],[.42,.43,.16]).build(),S=[Dn+.9,.4,2.9];v.scale.setScalar(1.25),v.position.set(...S),e.add(v);const M=N_(n),A=new Ne(0,.16);let y=9;e.add(M.group);const _=Array.from({length:5},(J,B)=>{const Q=new Yt().put(n.heart,new Ee(.11,8,6),[-.075,.06,0]).put(n.heart,new Ee(.11,8,6),[.075,.06,0]).put(n.heart,new Xe(.165,.26,8),[0,-.09,0],[Math.PI,0,0]).build(!1);return Q.visible=!1,Q.userData.side=Math.sin(B*2.4)*.6,e.add(Q),Q}),b=Array.from({length:7},()=>{const J=new Se(new Ln(.5,2),n.smoke);return J.visible=!1,t.add(J),J}),R=new Yt().add(n.concrete,new Ee(2.6,24,12),new $t().makeScale(1,.24,1)).put(n.screen,new Ee(1.15,16,10,0,Math.PI*2,0,Math.PI/2),[0,.45,0]).build(!1),T=new Yt;for(let J=0;J<10;J++)T.put(J%2?n.signalGreen:n.signal,new Ee(.2,8,6),[Math.cos(J/10*6.283)*2.3,-.16,Math.sin(J/10*6.283)*2.3]);const P=T.build(!1);R.add(P);const L=document.createElement("canvas");L.width=L.height=64;const D=L.getContext("2d");if(D){const J=D.createRadialGradient(32,32,0,32,32,32);J.addColorStop(0,"rgba(255,255,255,1)"),J.addColorStop(.16,"rgba(150,255,214,0.5)"),J.addColorStop(.45,"rgba(110,255,200,0.12)"),J.addColorStop(1,"rgba(90,255,190,0)"),D.fillStyle=J,D.fillRect(0,0,64,64)}const F=new kh(new eu({map:new Ni(L),blending:2,depthWrite:!1,transparent:!0}));R.add(F),e.add(R),e.add(i.build());const k=matchMedia("(prefers-reduced-motion: reduce)").matches?1e-4:1,I=new Ne(0,.42*k),O=new Ne(0,.16*k),V=new Ne(ee[3],.55*k),H={cat:99,duck:99,permon:99,whistle:99,ufo:99};let X=ee[3];const ct={wait:1.5,flown:0,left:-1,here:!1},q=(J,B,Q)=>{const tt=ct;if(tt.here?(tt.flown+=k<1?0:B,tt.left<0&&(!Q||H.ufo<9)&&(tt.left=0),tt.left>=0&&(tt.left+=B),tt.left>(k<1?0:Hc)&&Object.assign(tt,{wait:.6,here:!1})):(tt.wait=Q&&H.ufo>9?tt.wait-B:Math.max(tt.wait,.6),tt.wait<=0&&Object.assign(tt,{flown:k<1?mo+9:0,left:-1,here:!0})),R.visible=tt.here,!tt.here)return;const it=Math.min(ss.length-2,Math.floor(tt.flown/(Ls+aa))),at=Math.min(1,tt.flown/Ls-it*(Ls+aa)/Ls),Ct=at*at*at*(at*(at*6-15)+10),Gt=Math.min(1,Math.max(0,tt.left/Hc)),ot=Gt**3,[St,Zt,nt,vt]=ss[it].map((z,It)=>{const Bt=z+(ss[it+1][It]-z)*Ct;return Bt+(L_[It]-Bt)*(It===3?Gt**.8:ot)}),ft=-Math.sign(ss[it+1][0]-ss[it][0])*Math.sin(at*Math.PI*2)*.6+Math.min(1,ot*8)*.45,xt=Math.max(0,tt.flown-mo),ht=Math.sin(xt*6.5)*Math.exp(-xt*2.2),Ht=Math.min(1,xt/3),Ut=1-ot;R.position.set(St+Math.sin(xt*.21)*6*Ut,Zt+(Math.sin(xt*.9)*.8*Ht-ht*1.1)*Ut,nt),R.rotation.set(Math.sin(J*.6)*.09,0,ft+ht*.22+(.12+Math.sin(J*.47)*.1)*Ht),P.rotation.y=J*1.4+tt.flown*2;const Qt=1-vt,te=Math.max(xt>0?0:(at*(1-at)*4)**2,Math.min(1,ot*4));R.scale.setScalar(vt),F.material.opacity=Math.min(1,Qt*1.3+te*.4),F.visible=F.material.opacity>.01;const ne=(1.6+vt*7)/vt;F.scale.set(ne*(1+te*1.8),ne*(1-te*.45),1)};return{group:e,eggs:[{egg:"cat",parent:M.group,size:[1,1.2,1],at:[0,.5,0]},{egg:"duck",parent:d,size:[.7,.7,.7],at:[0,.2,0]},{egg:"permon",parent:v,size:[1.1,1.5,.9],at:[.1,.7,0]},{egg:"whistle",parent:t,size:[5.4,3.6,2.6],at:[6.4,2.2,0]},{egg:"ufo",parent:R,size:[6,3,6],at:[0,.2,0]}],react(J){H[J]=0},update(J,B,Q,tt,it){for(const z of D_)H[z]+=B;const at=(Q==null?void 0:Q.section)==="experience"?ee[Q.index]:null;I.value<.05&&(X=at??ee[3]+(ee[0]-ee[3])*(.5-.5*Math.cos(J*.22)));const Ct=V.to(X,B),Gt=at!==null&&Math.abs(Ct-at)<.1,ot=I.value,St=I.to(Gt?1:0,B),Zt=B>0?Math.min(1,Math.abs(St-ot)/B/.5):0,nt=Gt?St>.93?Ke-Math.PI:-Math.PI/2-.2:St>.05?Math.PI/2:0;r.group.position.set(kr[0]+(_n[0]-kr[0])*St,Ct+.13,kr[1]+(_n[1]-kr[1])*Math.min(1,St*1.6)),r.group.rotation.y=O.to(nt,B);const vt=Ae.smoothstep(St,.93,1);r.pose(J,Zt,Gt&&St>.93?1:0,vt),r.group.visible=!it,a.forEach((z,It)=>{z.group.visible=it!==null&&Math.abs(it.y-ee[It])<7;const Bt=(it==null?void 0:it.talking)===It,le=Bt?Math.atan2(it.x-_n[0],it.z-_n[1]):Ke-Math.PI,Mt=Ae.euclideanModulo(le-z.group.rotation.y+Math.PI,Math.PI*2)-Math.PI;z.group.rotation.y+=Mt*(1-Math.exp(-B*6)),z.group.position.y=ee[It]+.13,z.pose(J+It,0,Bt?.12:1,1),o[It].group.rotation.y=it?z.group.rotation.y:Ke-Math.PI,o[It].pack.visible=it!==null||vt>.5&&Math.abs(Ct-ee[It])<.5}),h.update(J,tt),l.update(J),s.forEach((z,It)=>{const Bt=ee[[2,2,3,3][It]]+.13;z.group.position.y=Bt,z.pose(J*.6+It*1.7,0,.35+.35*Math.sin(J*.7+It*2))});const ft=J*.045%2,xt=ft<1;f.group.position.set(9+10*(xt?ft:2-ft),.1,9.7),f.group.rotation.y=xt?Math.PI/2:-Math.PI/2,f.pose(J,B>0?.75:0,0);const ht=Math.sin(J*.28);g.position.set(-9+ht*3.6,.08,6.9),g.rotation.y=0;const Ht=(Q==null?void 0:Q.index)??0;it?M.group.position.set(it.cat.x,it.cat.y,it.cat.z):Q?Q.section==="experience"?M.group.position.set(-3.55,ee[Ht]+.13,3.75):Q.section==="projects"?M.group.position.set(Vn+Cn[Ht]-3,1.15,Oe+.35):Q.section==="skills"?M.group.position.set(Di[Ht]+(Ht===3?-1.9:1.9),11.48,2.2):M.group.position.set(Dn+2.4,.4,2.5):M.group.position.set(t.position.x+4.9,4.07,Oe);const Ut=H.cat<.7?Math.sin(H.cat/.7*Math.PI):0;M.group.position.y+=Ut*(it?.12:.8),M.group.rotation.y=((it==null?void 0:it.cat.turn)??.2)+(H.cat<.7&&!it?H.cat*8.98:0),y=it&&it.cat.pace>.3?0:y+B;const Qt=A.to(it&&y<1.2&&H.cat>1.3?1:0,B);M.pose(J,Qt,(it==null?void 0:it.cat.stride)??0,((it==null?void 0:it.cat.reach)??0)*Qt),_.forEach((z,It)=>{const Bt=H.cat-It*.16;z.visible=Bt>0&&Bt<1.7;const le=it?.32:1;z.position.copy(M.group.position).add(new U(z.userData.side*(.6+Bt)*(it?.7:1),1.3+Bt*(it?.45:1.1),it?0:.3)),z.scale.setScalar(Math.max(.01,1.5*le*Math.min(1,Bt*5)*(1-Bt/1.7)))});const te=Math.max(0,1-H.duck);d.position.y=m[1]+Math.abs(Math.sin(H.duck*12))*.25*te,d.rotation.y=.75+Math.sin(H.duck*20)*.5*te;const ne=Math.max(0,1-H.permon/1.4);return v.position.y=S[1]+Math.abs(Math.sin(H.permon*9))*.45*ne,v.rotation.y=.05-.4+ne*H.permon*9,b.forEach((z,It)=>{const Bt=H.whistle-It*.09;z.visible=Bt>0&&Bt<1.5,z.position.set(8-Bt*1.6,3.7+Bt*3.2,Math.sin(It*2)*Bt*.5),z.scale.setScalar(Math.max(.01,(.4+Bt*1.5)*(1-(Bt/1.5)**3)))}),q(J,B,tt>.6),Ct},ufo:R,ufoHovers:()=>ct.here&&ct.left<0&&ct.flown>mo}}const U_="/assets/grass-DaHW9ndz.webp",Vc="/assets/panorama-day-CP77g5_R.webp",Wc="/assets/panorama-night-dovAZD1y.webp",O_="/assets/trees-CtC8oyIO.webp",B_="/assets/yard-CFTHLpgs.webp",Hr=30,z_=new ut(0,0),Xc=new Wt("#ff6a00"),G_=new Wt("#1c2a30"),is={zenith:"#4c9fd3",sun:"#ffe9c4",sunPower:3.1,sky:"#cfe6f7",bounce:"#8f8a5c",ambient:1.5,lamp:0,furnace:45,focus:0},Cs={zenith:"#050b1c",sun:"#9dbdf0",sunPower:1.7,sky:"#7ea3d6",bounce:"#38424f",ambient:1.5,lamp:1.2,furnace:150,focus:150},qc={experience:[0,34.2,0],skills:[18,15.6,0],contact:[Dn,18.6,0],projects:[-9,5.6,Oe]};function Yc(n){if(!n)return{target:[0,15.4,0],azimuth:.06,elevation:.09,span:[66,42]};const t=n.index;switch(n.section){case"experience":return{target:[.3,ee[t]+1.4,1.5],azimuth:[.42,.12,-.16,.3][t],elevation:[.2,.13,.12,.16][t],span:[14.5,12.5]};case"projects":return{target:[Vn+Cn[t],2.8,Oe],azimuth:[.3,-.26,.2,.3,-.24,-.38][t],elevation:[.12,.34,.2,.15,.24,.17][t],span:[8.4,6.2]};case"skills":return{target:[Di[t],6.9,.5],azimuth:[-.3,-.12,.12,.3][t],elevation:.2,span:[12,16.5]};case"contact":return{target:[Dn-1,8.4,0],azimuth:-.3,elevation:.2,span:[19,20]}}}async function Zc(n){const t=new Nf;t.setOptions({imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});const e=new qe(await t.loadAsync(n));return e.flipY=!1,e.colorSpace=ke,e.needsUpdate=!0,e}const k_=`#include <tonemapping_fragment>
#include <colorspace_fragment>`;function H_(n){const t={day:{value:n},night:{value:n},blend:{value:0},zenith:{value:new Wt}},e=new rn({uniforms:t,vertexShader:`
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
				${k_}
			}`}),{right:i,back:s,front:r,top:a,corner:o}=Ai,c=[[0,r]];for(const[d,m,v]of[[-1,r,.5],[-1,s,1],[1,s,1.5],[1,r,2]]){const S=[d*(i-o),m-Math.sign(m)*o];for(let M=0;M<=12;M++){const A=(v+M/24)*Math.PI;c.push([S[0]+Math.cos(A)*o,S[1]+Math.sin(A)*o])}}c.push([0,r]);const u=[0];for(let d=1;d<c.length;d++)u.push(u[d-1]+Math.hypot(c[d][0]-c[d-1][0],c[d][1]-c[d-1][1]));const l=u[u.length-1],h=[],f=[],p=[];c.forEach(([d,m],v)=>{const S=.5+(u[v]/l-.5)*2;h.push(d,0,m,d,a,m),f.push(S,-.12,S,a/33-.12),v>0&&p.push(v*2-2,v*2,v*2-1,v*2,v*2+1,v*2-1)});const g=new De;return g.setAttribute("position",new fe(h,3)),g.setAttribute("wall",new fe(f,2)),g.setIndex(p),{mesh:new Se(g,e),uniforms:t}}function Kc(n){return n.generateMipmaps=!1,n.minFilter=1006,n}const ti=()=>new Promise(n=>setTimeout(n));async function W_(n){const{canvas:t,reducedMotion:e}=n,i=window.matchMedia("(pointer: coarse)").matches||window.innerWidth<760,s=new Ug({canvas:t,antialias:i,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=1,s.toneMapping=7,s.debug.checkShaderErrors=!1;const r=new xl,a=new xn(Hr,1,1,1400),{onProgress:o}=n;o(.15);const c=Promise.all([n.night?Wc:Vc,O_,U_,B_].map(Zc)),u=Zc(n.night?Vc:Wc).catch(()=>null),l=Kg();await ti();const h=t_(l);await ti();const f=e_(l),p=n_(l);await ti();const g=l_(l,[h.group,f.group,p.group]);await ti();const x=F_(l,g.group);await ti();const d=P_(l,e),m=w_(l,n.names);m.setLanguage(n.language);const v=$g(l,n.floors);v.setLanguage(n.language),h.lift.add(v.group);let S=null;await ti(),o(.35);const[M,A,y,_]=await c;o(.45);const b=u_(l,{trees:A,grass:y,yard:_});r.add(h.group,f.group,p.group,g.group,b.group,c_(l),x.group,d.marker,m.group,a),a.add(d.arm),b.front.visible=!1,await ti();const R=H_(Kc(M)),T=new Se(new Ee(600,12,8),new vn({side:1,depthWrite:!1}));T.frustumCulled=!1,T.renderOrder=-1,r.add(R.mesh,T);const P=new Pf,L=new If;L.position.set(-38,40,46),L.castShadow=!0,L.shadow.mapSize.setScalar(i?1024:2048),L.shadow.normalBias=.12,L.shadow.bias=-4e-4,Object.assign(L.shadow.camera,{left:-48,right:42,top:38,bottom:-34,near:1,far:150});const D=new Jl("#ff7a2e",0,32,1.8);D.position.set(1,3.6,6.4);const F=new Jl("#ffc98a",0,34,1.8);F.position.set(0,20,14),r.add(P,L,D,F);const k=[[15.8,25.4,-7],[3,27.4,-16],[10,31.4,-16.5],[17.4,26.4,-16],[-4,24.4,-17]],I=12,O=new ca(new Ln(1,2),l.smoke,k.length*I);O.frustumCulled=!1,r.add(O);const V=i?90:190,H=new Float32Array(V*3).fill(-50),X=new Float32Array(V*3),ct=new Float32Array(V),q=new De;q.setAttribute("position",new an(H,3));const J=new Nl(q,new su({color:"#ffa030",size:.2,sizeAttenuation:!0}));J.frustumCulled=!1,r.add(J);const B=new De;B.setAttribute("position",new fe([0,0,.35,0,0,-.35,1.3,.35,-.1,0,0,-.35,0,0,.35,-1.3,.35,-.1],3)),B.computeVertexNormals();const Q=new vn({color:"#24424c",side:2}),tt=Array.from({length:7},()=>{const W=new Se(B,Q);return r.add(W),W}),it=[],at=new vn({colorWrite:!1,depthWrite:!1}),Ct=(W,j,gt,Ft,xe)=>{const oe=new Se(new Pn(...gt),at);oe.position.set(...Ft),oe.userData={section:W,index:j},oe.layers.set(1),xe.add(oe),it.push(oe)};ee.forEach((W,j)=>Ct("experience",j,j===0?[9.6,16.5,9.6]:[9.6,4,9.6],[0,j===0?W+7.8:W+1.6,0],r)),Di.forEach((W,j)=>Ct("skills",j,[4.1,14,5],[W,7,.6],r)),Cn.forEach((W,j)=>Ct("projects",j,[5.8,4.6,3],[W,2.6,0],g.group)),Ct("contact",0,[8,18,8],[Dn-1,9,0],r),Ct("contact",0,[8,6,8],[Dn-13,3,0],r);for(const{egg:W,parent:j,size:gt,at:Ft}of x.eggs)Ct("projects",0,gt,Ft,j),it[it.length-1].userData={egg:W};const Gt=new Bf;Gt.layers.set(1);let ot=null,St=!1,Zt=1,nt="null",vt=n.night,ft={top:0,right:0,bottom:0,left:0},xt=1,ht=1,Ht=0,Ut=0,Qt=!0,te=0,ne=null;const z=new ut(0,0),It={active:!1,id:0,moved:0,x:0,y:0,azimuth:0,elevation:0},Bt=Yc(null),le=e?1e-4:.62,Mt={x:new Ne(Bt.target[0],le),y:new Ne(Bt.target[1]+(e?0:8),le),z:new Ne(Bt.target[2],le),azimuth:new Ne(e?Bt.azimuth:-.5,le*1.15),elevation:new Ne(e?Bt.elevation:.3,le),distance:new Ne(e?90:34,le*1.1),shiftX:new Ne(0,le),shiftY:new Ne(0,le)},Re=new Ne(vt?1:0,e?1e-4:.8),Xt=new Ne(Vn,e?1e-4:.6),Kt=new Ne(0,e?1e-4:.5),C={position:new U,direction:new U};let E=0;const Y=ee.map(()=>new Ne(0,.35)),_t=Di.map(()=>new Ne(.16,.55)),lt=new Ne(0,.5),Et=new Ne(0,.5),At=new Ne(0,.22),rt=new Ne(0,.22),st=new U(0,20,14);let dt=null,Lt=null;if(!i){const W=new tn(1,1,{type:1016,samples:4});dt=new Hg(s,W),dt.addPass(new Wg(r,a)),Lt=new us(new ut(1,1),.5,.55,1),dt.addPass(Lt),dt.addPass(new Vg)}let N=Math.min(window.devicePixelRatio,i?1.75:1.6);const et=()=>{xt=t.clientWidth||1,ht=t.clientHeight||1,s.setPixelRatio(N),s.setSize(xt,ht,!1),dt==null||dt.setPixelRatio(N),dt==null||dt.setSize(xt,ht),Lt==null||Lt.setSize(xt*N/2,ht*N/2),a.aspect=xt/ht},mt=new ResizeObserver(et);mt.observe(t),et();const bt=(W,j)=>{const gt=t.getBoundingClientRect(),Ft=new ut((W-gt.left)/gt.width*2-1,1-(j-gt.top)/gt.height*2);Gt.setFromCamera(Ft,a);const xe=Gt.intersectObjects(it,!1).filter(Be=>Be.object.userData.egg!=="ufo"||x.ufo.visible),oe=xe.find(Be=>Be.object.userData.egg)??xe[0];return oe==null?void 0:oe.object.userData},wt=(W,j=W!==null)=>{t.style.cursor=j?"pointer":"grab",W!==ne&&(ne=W,n.onHover(W))},Dt=W=>{x.react(W),W==="whistle"&&(Ut=.6),n.onEgg(W)},qt=W=>{const j=St&&!ot?d.action:null;if(!(!j||W!==void 0&&j.kind!=="lift"))switch(j.kind){case"lift":W??(W=S??void 0),W!==void 0&&d.sendLift(W)&&v.press(W);return;case"trolley":return d.rideTrolley(j.up);case"egg":return j.egg==="cat"&&d.pet(),Dt(j.egg);case"stop":return pt=!0,n.onPick(j.section,j.index);case"talk":return n.onTalk(j.index);case"cv":return n.onCv()}};let pt=!1;const re=window.matchMedia("(pointer: fine)").matches,zt=()=>document.pointerLockElement===t,Pt=()=>{var W;!re||zt()||Promise.resolve((W=t.requestPointerLock)==null?void 0:W.call(t)).catch(()=>{})},ie=()=>{zt()&&document.exitPointerLock()};let Pe=!1,Je=-1/0;const mi=W=>{if(W.key!=="Escape")return;const j=Pe&&W.type==="keyup";Pe=W.type==="keydown",j&&performance.now()-Je<5e3&&setTimeout(gi,60)},gi=()=>{Qt&&St&&!ot&&!Pe&&Pt()};window.addEventListener("keydown",mi,!0),window.addEventListener("keyup",mi,!0);const Xs=()=>{if(Object.assign(It,{active:!1}),Object.assign(In,{yaw:0,pitch:0}),zt()){(!St||ot)&&ie();return}performance.now()-Je<700||setTimeout(()=>{Qt&&St&&!ot&&!zt()&&document.hasFocus()&&n.onEscape()},80)};document.addEventListener("pointerlockchange",Xs);const In={yaw:0,pitch:0},qs=W=>{const j=e?1:1-Math.exp(-W*30),[gt,Ft]=[In.yaw*j,In.pitch*j];In.yaw-=gt,In.pitch-=Ft,Math.abs(gt)+Math.abs(Ft)>1e-5&&d.turn(gt,Ft)},Nn=W=>{if(W.button===0){if(zt())return qt();It.active&&W.pointerId!==It.id||(Object.assign(It,{active:!0,id:W.pointerId,moved:0,x:W.clientX,y:W.clientY}),t.setPointerCapture(W.pointerId))}},Fi=W=>{if(zt()){const[j,gt]=[W.movementX,W.movementY];if(Math.abs(j)>400||Math.abs(gt)>400)return;In.yaw-=j*.0023,In.pitch-=gt*.0021;return}if(It.active&&W.pointerId===It.id&&W.buttons===0&&Ui(),W.pointerType==="mouse"&&z.set(W.clientX/xt*2-1,W.clientY/ht*2-1),!(It.active&&W.pointerId!==It.id)){if(It.active){const j=W.clientX-It.x,gt=W.clientY-It.y;if(It.x=W.clientX,It.y=W.clientY,It.moved+=Math.abs(j)+Math.abs(gt),St)d.turn(j*.0042,gt*.0036);else{const Ft=ot?.9:.16;It.azimuth=Ae.clamp(It.azimuth-j*.0045,-Ft,Ft),It.elevation=Ae.clamp(It.elevation+gt*.003,-.12,ot?.75:.2)}It.moved>6&&(t.style.cursor="grabbing")}else if(W.pointerType==="mouse"){const j=bt(W.clientX,W.clientY);St?wt(null):wt((j==null?void 0:j.section)??null,j!==void 0)}}},_i=W=>{var j;if(!(!It.active||W.pointerId!==It.id)&&(It.active=!1,t.style.cursor=ne?"pointer":"grab",W.type==="pointerup"&&It.moved<7)){const gt=bt(W.clientX,W.clientY),Ft=St&&!ot&&((j=d.action)==null?void 0:j.kind)==="lift"?v.find(Gt):null;Ft!==null?qt(Ft):gt!=null&&gt.egg?Dt(gt.egg):St&&!ot?Pt():gt!=null&&gt.section&&!St&&n.onPick(gt.section,gt.index)}},Ui=()=>{It.active=!1,t.style.cursor=ne?"pointer":"grab"},xi=()=>wt(null);t.addEventListener("pointerdown",Nn),t.addEventListener("pointermove",Fi),t.addEventListener("pointerup",_i),t.addEventListener("pointercancel",_i),t.addEventListener("lostpointercapture",Ui),t.addEventListener("pointerleave",xi),t.style.cursor="grab";const Ys=new Wt,Zs=new Wt,Fn=(W,j,gt,Ft)=>W.copy(Ys.set(j).lerp(Zs.set(gt),Ft)),Ks=W=>{const j=gt=>is[gt]+(Cs[gt]-is[gt])*W;return Fn(T.material.color,is.zenith,Cs.zenith,W),R.uniforms.zenith.value.copy(T.material.color),Fn(L.color,is.sun,Cs.sun,W),Fn(P.color,is.sky,Cs.sky,W),Fn(P.groundColor,is.bounce,Cs.bounce,W),L.intensity=j("sunPower"),P.intensity=j("ambient"),R.uniforms.blend.value=W,l.lamp.emissiveIntensity=j("lamp"),m.setNight(W),Lt&&(Lt.strength=.2+.16*W),{furnace:j("furnace"),focus:j("focus")}},Js=new $t,ms=new ri,$s=new U,ma=new U,ga=W=>{k.forEach(([j,gt,Ft],xe)=>{for(let oe=0;oe<I;oe++){const Be=(W*.052+oe/I+xe*.137)%1,Sn=(.55+Math.sin(Math.min(Be*1.25,1)*Math.PI*.5)*(1-Be**4)*2.5)*(1-Be**3);$s.set(j+Be*Be*17+Math.sin(oe*2.4+W*.3)*Be,gt+Be*11,Ft+Math.sin(oe*1.7)*Be*2),ms.setFromEuler(new on(oe,W*.15+oe,0)),O.setMatrixAt(xe*I+oe,Js.compose($s,ms,ma.setScalar(Sn)))}}),O.instanceMatrix.needsUpdate=!0},Qs=W=>{let j=Ut>0?9:Math.random()<W*32?1:0;Ut>0&&(Ut-=W);for(let gt=0;gt<V;gt++){const Ft=gt*3;if(ct[gt]<=0){if(j--<=0){H[Ft+1]=-50;continue}const xe=Ut>0?1.7:1;ct[gt]=.7+Math.random()*1.1,H.set([1+(Math.random()-.5)*.7,1.7,2.8+Math.random()*.5],Ft),X.set([(Math.random()-.5)*6.5*xe,(3+Math.random()*6.5)*xe,(1.5+Math.random()*5)*xe],Ft)}ct[gt]-=W,X[Ft+1]-=11*W;for(let xe=0;xe<3;xe++)H[Ft+xe]+=X[Ft+xe]*W;H[Ft+1]<.2&&(ct[gt]=0)}q.attributes.position.needsUpdate=!0},w=new Map,G=new ResizeObserver(W=>{for(const j of W)w.set(j.target,j.borderBoxSize[0].inlineSize)}),$=new U,Z=()=>{if(ot||St)return;const W=n.labels();for(const j of Object.keys(qc)){const gt=W[j];if(!gt)continue;gt.style.visibility=Kt.value>.25?"hidden":"",$.set(...qc[j]),$.project(a),$.z>1&&$.multiplyScalar(-1),w.has(gt)||(w.set(gt,gt.offsetWidth),G.observe(gt));const Ft=w.get(gt)/2+10,xe=Ae.clamp(($.x*.5+.5)*xt,Ft,xt-Ft),oe=(.5-$.y*.5)*ht;gt.style.transform=`translate(${xe.toFixed(1)}px, ${oe.toFixed(1)}px) translate(-50%, -100%)`}};let K=performance.now(),yt=0,Ot=0,Tt=!1,Rt=null;const Vt=W=>{var jo,tl;if(!Qt)return;te=requestAnimationFrame(Vt);const j=(W-K)/1e3;K=W;const gt=Rt?0:Math.min(j,.05);e||(yt+=gt),Ot=j>.03&&j<.25?Ot+1:Math.max(0,Ot-.5),Ot>45&&N>.8&&(N=Math.max(.75,N*.78),Ot=0,et());const Ft=Re.to(vt?1:0,gt),xe=Ks(Ft),oe=ot==null?void 0:ot.section,Be=(ot==null?void 0:ot.index)??0;Y.forEach((We,$e)=>{const cn=oe==="experience"?Be===$e?1:0:ne==="experience"&&!ot?.7:.05+Ft*.12,vi=We.to(cn,gt);h.rings[$e].material.color.copy(G_).lerp(Xc,vi).multiplyScalar(.8+vi*.2)}),_t.forEach((We,$e)=>{const cn=oe==="skills"?Be===$e?1:.1:ne==="skills"&&!ot?.8:.26+.12*Math.sin(yt*.8+$e*1.9),vi=Math.max(.02,We.to(cn,gt));f.gauges[$e].scale.y=vi,f.gauges[$e].material.color.copy(Xc).multiplyScalar(.8+vi*.2)});const ln=St&&!ot;ln&&qs(gt),St&&d.update(gt,x.ufoHovers());const Sn=x.update(yt,e?.05:gt,ot,Ft,St?d:null);h.setLift(St?d.lift:Sn),h.liftMat.color.set("#ffd58a").multiplyScalar(.9+Ft*.5);const de=.5-.5*Math.cos(yt*.34);St?h.skip.position.set(...d.trolley):h.skip.position.set(-14.1+10.3*de,1.2+16.7*de,2-1.5*de);const Te=ln&&((jo=d.action)==null?void 0:jo.kind)==="lift"?d.action:null;if(S=null,Te&&re){Gt.setFromCamera(z_,a);const We=v.find(Gt);We!==Te.floor&&(S=We)}v.update(gt,Te?S:St&&d.area==="lift"?d.liftFloor:null,(Te==null?void 0:Te.floor)??null,Ft);const nn=Te?{...Te,aimed:S}:ln?d.action:null,be=JSON.stringify(nn);be!==nt&&(nt=be,n.onAction(nn)),Ht=Math.max(0,Ht-gt*.45),p.wheels.rotation.z-=e?0:gt*((oe==="contact"||ne==="contact"?1.7:.55)+Ht*9);const Ue=ne==="projects"&&!ot&&!St?Vn+1.2:Vn,dn=Xt.value;g.group.position.x=Xt.to(Ue,gt),g.animate(yt),g.group.position.y=Math.min(Math.abs(Xt.value-dn)*.06,.03)*Math.sin(yt*40),ga(yt+40),e||Qs(gt),tt.forEach((We,$e)=>{const cn=yt*.09+$e*.13+$e%2*.05;We.position.set(Math.cos(cn)*(20+$e*1.6)-2,26+$e*1.1+Math.sin(cn*3)*1.5,Math.sin(cn)*9-8),We.rotation.set(0,-cn+Math.PI,0),We.scale.set(.62,.62*(.4+Math.sin(yt*7+$e*2)),.62),We.visible=Ft<.6});const Un=Yc(St?null:ot),Hu=Math.max(xt-ft.left-ft.right,120),Vu=Math.max(ht-ft.top-ft.bottom,120),$o=2*Math.tan(Ae.degToRad(Hr/2)),Qo=Math.max(Un.span[1]*ht/Vu,Un.span[0]*ht/Hu)/$o,Wu=Ai.front-22+(Ai.right-7)*ht/($o*(.5+Math.abs(ft.right-ft.left)/2/xt)*xt),Xu=ot&&!St?Qo:Math.min(Qo*(xt<ht?.78:1),Wu);if(!It.active){const We=Math.exp(-gt*(ot?.9:.25));It.azimuth*=We,It.elevation*=We}const _a=e?0:1,qu=_a*.03*Math.sin(yt*.17),Yu=lt.to(_a*z.x*.05,gt),Zu=Et.to(_a*z.y*.035,gt),js=Mt.azimuth.to(Un.azimuth,gt)+At.to(It.azimuth,gt)+qu+Yu,xa=Math.max(.015,Mt.elevation.to(Un.elevation,gt)+rt.to(It.elevation,gt)+Zu),va=Mt.distance.to(Xu,gt),Ma=Mt.x.to(Un.target[0],gt),Sa=Mt.y.to(Un.target[1],gt),ya=Mt.z.to(Un.target[2],gt);a.position.set(Ma+va*Math.sin(js)*Math.cos(xa),Math.max(1.2,Sa+va*Math.sin(xa)),ya+va*Math.cos(js)*Math.cos(xa)),a.lookAt(Ma,Sa,ya);const yn=Kt.to(St?1:0,gt);if(yn>5e-4){C.position.copy(a.position),a.getWorldDirection(C.direction);const We=Math.atan2(-C.direction.x,-C.direction.z),$e=Math.asin(C.direction.y);d.see(a);const cn=a.rotation,vi=cn.y-We-(yn>.97?0:E);E=cn.y-We-Math.round(vi/(Math.PI*2))*Math.PI*2;const tr=1-yn,el=Math.min(1,Math.abs(E)/(Math.PI/2)),ba=Ae.lerp(tr,Ae.smoothstep(tr,0,.55),el),er=Ae.lerp(tr,Math.max(0,(tr-.15)/.85)**1.6,el),nl=d.area==="ground"?{up:12,front:2}:{up:0,front:10},[Ea,Ta,wa]=[(1-er)**2,2*er*(1-er),er**2],{x:Qu,y:il,z:sl}=a.position;a.position.set(Qu*(Ea+Ta)+C.position.x*wa,il*Ea+(il+nl.up)*Ta+C.position.y*wa,sl*Ea+(sl+nl.front)*Ta+C.position.z*wa),a.rotation.set(Ae.lerp(cn.x,$e,ba),We+E*(1-ba),cn.z*yn,"YXZ"),b.front.visible=yn>.9||Math.abs(E*(1-ba))>.6}else E=0,b.front.visible=!1;(tl=d.arm).visible&&(tl.visible=yn>.9),a.fov=Hr+((xt<ht?82:64)*Zt-Hr)*yn,a.near=yn>.5?.12:1;const Ku=Mt.shiftX.to((ft.right-ft.left)/2/xt,gt),Ju=Mt.shiftY.to((ft.bottom-ft.top)/2/ht,gt);a.setViewOffset(xt,ht,Ku*xt,Ju*ht,xt,ht),a.updateMatrixWorld(),T.position.copy(a.position),b.faceCamera(yn>5e-4?a.rotation.y:js);const $u=e?1:.86+.14*Math.sin(yt*9)*Math.sin(yt*5.3);D.intensity=xe.furnace*$u*(1-.72*yn),Lt&&(Lt.strength*=1-.55*yn),St?st.set(d.x,d.y+4,d.z):st.set(Ma+Math.sin(js)*9+3,Sa+4,ya+9),F.position.lerp(st,1-Math.exp(-gt*4)),F.intensity=St?xe.focus*.05:ot?xe.focus:0,Z(),Tt=!Tt,s.shadowMap.needsUpdate=Tt,dt?dt.render(gt):s.render(r,a),Rt&&(Rt.steady=j<.025?Rt.steady+1:0,(Rt.steady>=10||W-Rt.since>1200)&&(Rt.done(),Rt=null))},Jt=()=>{K=performance.now(),te=requestAnimationFrame(Vt)};let ce=!1;const kt=()=>{cancelAnimationFrame(te),!document.hidden&&Qt&&!ce&&Jt()};if(Ks(Re.value),a.position.set(0,40,200),a.lookAt(0,10,0),a.updateProjectionMatrix(),s.setRenderTarget((dt==null?void 0:dt.readBuffer)??null),o(.5),await s.compileAsync(r,a),o(.7),Lt){const W=new xl,j=new Mn(2,2);for(const gt of[Lt.materialHighPassFilter,...Lt.separableBlurMaterials,Lt.compositeMaterial])W.add(new Se(j,gt));await s.compileAsync(W,a),j.dispose()}s.setRenderTarget(null);const ae=[];r.traverse(W=>{W.visible||ae.push(W)});for(const W of ae)W.visible=!0;const ye=[];r.traverse(W=>{W instanceof Se&&W.layers.test(a.layers)&&ye.push(W)});for(const W of ye)W.visible=!1;let Me=performance.now();for(const[W,j]of ye.entries()){j.visible=!0;const gt=j.frustumCulled;j.frustumCulled=!1,s.setRenderTarget((dt==null?void 0:dt.readBuffer)??null),s.render(r,a),j.frustumCulled=gt,j.visible=!1,performance.now()-Me>8&&(o(.7+.22*W/ye.length),await ti(),Me=performance.now())}for(const W of ye)W.visible=!0;for(const W of ae)W.visible=!1;const ge=await u;if(ge&&(s.initTexture(Kc(ge)),R.uniforms[n.night?"day":"night"].value=ge),o(.95),s.setRenderTarget(null),dt==null||dt.render(0),await ti(),s.shadowMap.autoUpdate=!1,document.addEventListener("visibilitychange",kt),!document.hidden){const W=new Promise(j=>{Rt={since:performance.now(),steady:0,done:j}});Jt(),await W}return o(1),{setStop(W){((W==null?void 0:W.section)!==(ot==null?void 0:ot.section)||(W==null?void 0:W.index)!==(ot==null?void 0:ot.index))&&(It.azimuth=0,It.elevation=0,(W==null?void 0:W.section)==="experience"&&(Ut=.35),St&&d.visit(W,pt),pt=!1),ot&&!W&&(Je=performance.now()),ot=W,ot||!St?ie():gi()},setPlaying(W){W!==St&&(St=W,e||(Kt.time=.5+.3*Math.min(1,Math.abs(Math.sin(d.look.yaw/2)))),d.marker.visible=!1,d.arm.visible=!1,d.setInput(0,0,!1),W&&d.visit(ot),W&&!ot?Pt():ie(),It.azimuth=0,It.elevation=0,wt(null))},setInput(W,j,gt,Ft=0){d.setInput(W,j,gt,Ft),(W||j)&&gi()},jump:d.jump,zoom(W){Zt=Ae.clamp(Zt*(1+W),.55,1.12)},act:qt,setNight(W){vt=W},setLanguage(W){m.setLanguage(W),v.setLanguage(W)},setResting(W){W!==ce&&(ce=W,kt())},setInsets(W){ft=W},celebrate(){Ht=1.6,Ut=1.6},stats:()=>({x:d.at.x,y:d.y,z:d.at.z,area:d.area,azimuth:d.look.yaw,calls:s.info.render.calls,triangles:s.info.render.triangles,pixelRatio:N}),dispose(){Qt=!1,cancelAnimationFrame(te),mt.disconnect(),G.disconnect(),document.removeEventListener("visibilitychange",kt),document.removeEventListener("pointerlockchange",Xs),window.removeEventListener("keydown",mi,!0),window.removeEventListener("keyup",mi,!0),ie(),t.removeEventListener("pointerdown",Nn),t.removeEventListener("pointermove",Fi),t.removeEventListener("pointerup",_i),t.removeEventListener("pointercancel",_i),t.removeEventListener("lostpointercapture",Ui),t.removeEventListener("pointerleave",xi),r.traverse(W=>{(W instanceof Se||W instanceof Nl)&&(W.geometry.dispose(),(Array.isArray(W.material)?W.material:[W.material]).forEach(j=>j.dispose()))}),dt==null||dt.dispose(),s.dispose()}}}export{W_ as createWorld};
