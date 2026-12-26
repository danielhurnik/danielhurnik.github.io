var ku=Object.defineProperty;var Hu=(n,e,t)=>e in n?ku(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Ui=(n,e,t)=>Hu(n,typeof e!="symbol"?e+"":e,t);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mo="188";const fi="",Gt="srgb",Wr="srgb-linear",Xr="linear",Mt="srgb";const Ko="300 es";function Vu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wu(){const n=qr("canvas");return n.style.display="block",n}const Jo={};function Yr(...n){const e="THREE."+n.shift();console.log(e,...n)}function Gc(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=Gc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function mt(...n){n=Gc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ti(...n){const e=n.join(" ");e in Jo||(Jo[e]=!0,et(...n))}function Xu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const qu={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};class Ci{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $o=1234567;const Os=Math.PI/180,Hs=180/Math.PI;function ii(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function So(n,e){return(n%e+e)%e}function Yu(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Zu(n,e,t){return n!==e?(t-n)/(e-n):0}function Bs(n,e,t){return(1-t)*n+t*e}function Ku(n,e,t,i){return Bs(n,e,1-Math.exp(-t*i))}function Ju(n,e=1){return e-Math.abs(So(n,e*2)-e)}function $u(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Qu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ju(n,e){return n+Math.floor(Math.random()*(e-n+1))}function eh(n,e){return n+Math.random()*(e-n)}function th(n){return n*(.5-Math.random())}function nh(n){n!==void 0&&($o=n);let e=$o+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ih(n){return n*Os}function sh(n){return n*Hs}function rh(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function ah(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Zr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function oh(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),u=r((e+i)/2),l=a((e+i)/2),h=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*l,c*h,c*f,o*u);break;case"YZY":n.set(c*f,o*l,c*h,o*u);break;case"ZXZ":n.set(c*h,c*f,o*l,o*u);break;case"XZX":n.set(o*l,c*g,c*p,o*u);break;case"YXY":n.set(c*p,o*l,c*g,o*u);break;case"ZYZ":n.set(c*g,c*p,o*l,o*u);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sa(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yo(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=sa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function bo(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=sa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Nt={DEG2RAD:Os,RAD2DEG:Hs,generateUUID:ii,clamp:ft,euclideanModulo:So,mapLinear:Yu,inverseLerp:Zu,lerp:Bs,damp:Ku,pingpong:Ju,smoothstep:$u,smootherstep:Qu,randInt:ju,randFloat:eh,randFloatSpread:th,seededRandom:nh,degToRad:ih,radToDeg:sh,isPowerOfTwo:rh,ceilPowerOfTwo:ah,floorPowerOfTwo:Zr,setQuaternionFromProperEuler:oh,normalize:bo,denormalize:yo},Go=class Go{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Go.prototype.isVector2=!0;let ue=Go;class zn{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],u=i[s+1],l=i[s+2],h=i[s+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(h!==x||c!==f||u!==p||l!==g){let d=c*f+u*p+l*g+h*x;d<0&&(f=-f,p=-p,g=-g,x=-x,d=-d);let m=1-o;if(d<.9995){const v=Math.acos(d),S=Math.sin(v);m=Math.sin(m*v)/S,o=Math.sin(o*v)/S,c=c*m+f*o,u=u*m+p*o,l=l*m+g*o,h=h*m+x*o}else{c=c*m+f*o,u=u*m+p*o,l=l*m+g*o,h=h*m+x*o;const v=1/Math.sqrt(c*c+u*u+l*l+h*h);c*=v,u*=v,l*=v,h*=v}}e[t]=c,e[t+1]=u,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],c=i[s+1],u=i[s+2],l=i[s+3],h=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+l*h+c*p-u*f,e[t+1]=c*g+l*f+u*h-o*p,e[t+2]=u*g+l*p+o*f-c*h,e[t+3]=l*g-o*h-c*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,u=o(i/2),l=o(s/2),h=o(r/2),f=c(i/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*l*h+u*p*g,this._y=u*p*h-f*l*g,this._z=u*l*g+f*p*h,this._w=u*l*h-f*p*g;break;case"YXZ":this._x=f*l*h+u*p*g,this._y=u*p*h-f*l*g,this._z=u*l*g-f*p*h,this._w=u*l*h+f*p*g;break;case"ZXY":this._x=f*l*h-u*p*g,this._y=u*p*h+f*l*g,this._z=u*l*g+f*p*h,this._w=u*l*h-f*p*g;break;case"ZYX":this._x=f*l*h-u*p*g,this._y=u*p*h+f*l*g,this._z=u*l*g-f*p*h,this._w=u*l*h+f*p*g;break;case"YZX":this._x=f*l*h+u*p*g,this._y=u*p*h+f*l*g,this._z=u*l*g-f*p*h,this._w=u*l*h-f*p*g;break;case"XZY":this._x=f*l*h-u*p*g,this._y=u*p*h-f*l*g,this._z=u*l*g+f*p*h,this._w=u*l*h+f*p*g;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],u=t[2],l=t[6],h=t[10],f=i+o+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(l-c)*p,this._y=(r-u)*p,this._z=(a-s)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(l-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+u)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(r-u)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+l)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+u)/p,this._y=(c+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,u=t._z,l=t._w;return this._x=i*l+a*o+s*u-r*c,this._y=s*l+a*c+r*o-i*u,this._z=r*l+a*u+i*c-s*o,this._w=a*l-i*o-s*c-r*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const u=Math.acos(o),l=Math.sin(u);c=Math.sin(c*u)/l,t=Math.sin(t*u)/l,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ko=class ko{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,u=2*(a*s-o*i),l=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+c*u+a*h-o*l,this.y=i+c*l+o*u-r*h,this.z=s+c*h+r*l-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sa.copy(this).projectOnVector(e),this.sub(Sa)}reflect(e){return this.sub(Sa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ko.prototype.isVector3=!0;let U=ko;const Sa=new U,Qo=new zn,Ho=class Ho{constructor(e,t,i,s,r,a,o,c,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,u)}set(e,t,i,s,r,a,o,c,u){const l=this.elements;return l[0]=e,l[1]=s,l[2]=o,l[3]=t,l[4]=r,l[5]=c,l[6]=i,l[7]=a,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],u=i[1],l=i[4],h=i[7],f=i[2],p=i[5],g=i[8],x=s[0],d=s[3],m=s[6],v=s[1],S=s[4],M=s[7],A=s[2],y=s[5],_=s[8];return r[0]=a*x+o*v+c*A,r[3]=a*d+o*S+c*y,r[6]=a*m+o*M+c*_,r[1]=u*x+l*v+h*A,r[4]=u*d+l*S+h*y,r[7]=u*m+l*M+h*_,r[2]=f*x+p*v+g*A,r[5]=f*d+p*S+g*y,r[8]=f*m+p*M+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],l=e[8];return t*a*l-t*o*u-i*r*l+i*o*c+s*r*u-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],l=e[8],h=l*a-o*u,f=o*c-l*r,p=u*r-a*c,g=t*h+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(s*u-l*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(l*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*c-u*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const c=Math.cos(r),u=Math.sin(r);return this.set(i*c,i*u,-i*(c*a+u*o)+a+e,-s*u,s*c,-s*(-u*a+c*o)+o+t,0,0,1),this}scale(e,t){return ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ya.makeScale(e,t)),this}rotate(e){return ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ya.makeRotation(-e)),this}translate(e,t){return ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ya.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ho.prototype.isMatrix3=!0;let rt=Ho;const ya=new rt,jo=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),el=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lh(){const n={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wr]:{primaries:e,whitePoint:i,transfer:Xr,toXYZ:jo,fromXYZ:el,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:jo,fromXYZ:el,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),n}const pt=lh();function ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Oi;class ch{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Oi===void 0&&(Oi=qr("canvas")),Oi.width=e.width,Oi.height=e.height;const s=Oi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Oi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ni(t[i]/255)*255):t[i]=ni(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let uh=0;class Eo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ba(s[a].image)):r.push(ba(s[a]))}else r=ba(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function ba(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ch.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}let hh=0;const Ea=new U;class Xt extends Ci{constructor(e=Xt.DEFAULT_IMAGE,t=Xt.DEFAULT_MAPPING,i=1001,s=1001,r=1006,a=1008,o=1023,c=1009,u=Xt.DEFAULT_ANISOTROPY,l=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=ii(),this.name="",this.source=new Eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ea).x}get height(){return this.source.getSize(Ea).y}get depth(){return this.source.getSize(Ea).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=300;Xt.DEFAULT_ANISOTROPY=1;const Vo=class Vo{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=ft(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,u=c[0],l=c[4],h=c[8],f=c[1],p=c[5],g=c[9],x=c[2],d=c[6],m=c[10];if(Math.abs(l-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(l+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+d)<.1&&Math.abs(u+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(u+1)/2,M=(p+1)/2,A=(m+1)/2,y=(l+f)/4,_=(h+x)/4,b=(g+d)/4;return S>M&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=y/i,r=_/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=y/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=_/r,s=b/r),this.set(i,s,r,t),this}let v=Math.sqrt((d-g)*(d-g)+(h-x)*(h-x)+(f-l)*(f-l));return Math.abs(v)<.001&&(v=1),this.x=(d-g)/v,this.y=(h-x)/v,this.z=(f-l)/v,this.w=Math.acos((u+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vo.prototype.isVector4=!0;let At=Vo;class fh extends Ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Xt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Eo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qt extends fh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class kc extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class dh extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ia=class ia{constructor(e,t,i,s,r,a,o,c,u,l,h,f,p,g,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,u,l,h,f,p,g,x,d)}set(e,t,i,s,r,a,o,c,u,l,h,f,p,g,x,d){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=u,m[6]=l,m[10]=h,m[14]=f,m[3]=p,m[7]=g,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ia().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Bi.setFromMatrixColumn(e,0).length(),r=1/Bi.setFromMatrixColumn(e,1).length(),a=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),u=Math.sin(s),l=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*l,p=a*h,g=o*l,x=o*h;t[0]=c*l,t[4]=-c*h,t[8]=u,t[1]=p+g*u,t[5]=f-x*u,t[9]=-o*c,t[2]=x-f*u,t[6]=g+p*u,t[10]=a*c}else if(e.order==="YXZ"){const f=c*l,p=c*h,g=u*l,x=u*h;t[0]=f+x*o,t[4]=g*o-p,t[8]=a*u,t[1]=a*h,t[5]=a*l,t[9]=-o,t[2]=p*o-g,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*l,p=c*h,g=u*l,x=u*h;t[0]=f-x*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*l,t[9]=x-f*o,t[2]=-a*u,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*l,p=a*h,g=o*l,x=o*h;t[0]=c*l,t[4]=g*u-p,t[8]=f*u+x,t[1]=c*h,t[5]=x*u+f,t[9]=p*u-g,t[2]=-u,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,p=a*u,g=o*c,x=o*u;t[0]=c*l,t[4]=x-f*h,t[8]=g*h+p,t[1]=h,t[5]=a*l,t[9]=-o*l,t[2]=-u*l,t[6]=p*h+g,t[10]=f-x*h}else if(e.order==="XZY"){const f=a*c,p=a*u,g=o*c,x=o*u;t[0]=c*l,t[4]=-h,t[8]=u*l,t[1]=f*h+x,t[5]=a*l,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*l,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ph,e,mh)}lookAt(e,t,i){const s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),oi.crossVectors(i,ln),oi.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),oi.crossVectors(i,ln)),oi.normalize(),Qs.crossVectors(ln,oi),s[0]=oi.x,s[4]=Qs.x,s[8]=ln.x,s[1]=oi.y,s[5]=Qs.y,s[9]=ln.y,s[2]=oi.z,s[6]=Qs.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],u=i[12],l=i[1],h=i[5],f=i[9],p=i[13],g=i[2],x=i[6],d=i[10],m=i[14],v=i[3],S=i[7],M=i[11],A=i[15],y=s[0],_=s[4],b=s[8],R=s[12],E=s[1],C=s[5],L=s[9],D=s[13],N=s[2],k=s[6],I=s[10],F=s[14],W=s[3],H=s[7],q=s[11],ce=s[15];return r[0]=a*y+o*E+c*N+u*W,r[4]=a*_+o*C+c*k+u*H,r[8]=a*b+o*L+c*I+u*q,r[12]=a*R+o*D+c*F+u*ce,r[1]=l*y+h*E+f*N+p*W,r[5]=l*_+h*C+f*k+p*H,r[9]=l*b+h*L+f*I+p*q,r[13]=l*R+h*D+f*F+p*ce,r[2]=g*y+x*E+d*N+m*W,r[6]=g*_+x*C+d*k+m*H,r[10]=g*b+x*L+d*I+m*q,r[14]=g*R+x*D+d*F+m*ce,r[3]=v*y+S*E+M*N+A*W,r[7]=v*_+S*C+M*k+A*H,r[11]=v*b+S*L+M*I+A*q,r[15]=v*R+S*D+M*F+A*ce,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],u=e[13],l=e[2],h=e[6],f=e[10],p=e[14],g=e[3],x=e[7],d=e[11],m=e[15],v=c*p-u*f,S=o*p-u*h,M=o*f-c*h,A=a*p-u*l,y=a*f-c*l,_=a*h-o*l;return t*(x*v-d*S+m*M)-i*(g*v-d*A+m*y)+s*(g*S-x*A+m*_)-r*(g*M-x*y+d*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],u=e[6],l=e[10];return t*(a*l-o*u)-i*(r*l-o*c)+s*(r*u-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],l=e[8],h=e[9],f=e[10],p=e[11],g=e[12],x=e[13],d=e[14],m=e[15],v=t*o-i*a,S=t*c-s*a,M=t*u-r*a,A=i*c-s*o,y=i*u-r*o,_=s*u-r*c,b=l*x-h*g,R=l*d-f*g,E=l*m-p*g,C=h*d-f*x,L=h*m-p*x,D=f*m-p*d,N=v*D-S*L+M*C+A*E-y*R+_*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/N;return e[0]=(o*D-c*L+u*C)*k,e[1]=(s*L-i*D-r*C)*k,e[2]=(x*_-d*y+m*A)*k,e[3]=(f*y-h*_-p*A)*k,e[4]=(c*E-a*D-u*R)*k,e[5]=(t*D-s*E+r*R)*k,e[6]=(d*M-g*_-m*S)*k,e[7]=(l*_-f*M+p*S)*k,e[8]=(a*L-o*E+u*b)*k,e[9]=(i*E-t*L-r*b)*k,e[10]=(g*y-x*M+m*v)*k,e[11]=(h*M-l*y-p*v)*k,e[12]=(o*R-a*C-c*b)*k,e[13]=(t*C-i*R+s*b)*k,e[14]=(x*S-g*A-d*v)*k,e[15]=(l*A-h*S+f*v)*k,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,u=r*a,l=r*o;return this.set(u*a+i,u*o-s*c,u*c+s*o,0,u*o+s*c,l*o+i,l*c-s*a,0,u*c-s*o,l*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,u=r+r,l=a+a,h=o+o,f=r*u,p=r*l,g=r*h,x=a*l,d=a*h,m=o*h,v=c*u,S=c*l,M=c*h,A=i.x,y=i.y,_=i.z;return s[0]=(1-(x+m))*A,s[1]=(p+M)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(p-M)*y,s[5]=(1-(f+m))*y,s[6]=(d+v)*y,s[7]=0,s[8]=(g+S)*_,s[9]=(d-v)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Bi.set(s[0],s[1],s[2]).length();const o=Bi.set(s[4],s[5],s[6]).length(),c=Bi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mn.copy(this);const u=1/a,l=1/o,h=1/c;return Mn.elements[0]*=u,Mn.elements[1]*=u,Mn.elements[2]*=u,Mn.elements[4]*=l,Mn.elements[5]*=l,Mn.elements[6]*=l,Mn.elements[8]*=h,Mn.elements[9]*=h,Mn.elements[10]*=h,t.setFromRotationMatrix(Mn),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=2e3,c=!1){const u=this.elements,l=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s);let g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===2e3)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===2001)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=2e3,c=!1){const u=this.elements,l=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s);let g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===2e3)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===2001)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=g,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ia.prototype.isMatrix4=!0;let $e=ia;const Bi=new U,Mn=new $e,ph=new U(0,0,0),mh=new U(1,1,1),oi=new U,Qs=new U,ln=new U,tl=new $e,nl=new zn;class an{constructor(e=0,t=0,i=0,s=an.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],u=s[5],l=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return tl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nl.setFromEuler(this),this.setFromQuaternion(nl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class To{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let gh=0;const il=new U,zi=new zn,Wn=new $e,js=new U,vs=new U,_h=new U,xh=new zn,sl=new U(1,0,0),rl=new U(0,1,0),al=new U(0,0,1),ol={type:"added"},vh={type:"removed"},Gi={type:"childadded",child:null},Ta={type:"childremoved",child:null};let wa=!0,Aa=!0;class jt extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new U,t=new an,i=new zn,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new rt}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=wa,this.matrixWorldAutoUpdate=Aa,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.multiply(zi),this}rotateOnWorldAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.premultiply(zi),this}rotateX(e){return this.rotateOnAxis(sl,e)}rotateY(e){return this.rotateOnAxis(rl,e)}rotateZ(e){return this.rotateOnAxis(al,e)}translateOnAxis(e,t){return il.copy(e).applyQuaternion(this.quaternion),this.position.add(il.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sl,e)}translateY(e){return this.translateOnAxis(rl,e)}translateZ(e){return this.translateOnAxis(al,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?js.copy(e):js.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(vs,js,this.up):Wn.lookAt(js,vs,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(Wn),this.quaternion.premultiply(zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ol),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vh),Ta.child=e,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ol),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,e,_h),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,xh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let u=0,l=c.length;u<l;u++){const h=c[u];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),u=a(e.textures),l=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),l.length>0&&(i.images=l),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const u in o){const l=o[u];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Aa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Aa=e}}jt.DEFAULT_UP=new U(0,1,0);class zt extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mh={type:"move"};class Ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const x of e.hand.values()){const d=t.getJointPose(x,i),m=this._getHandJoint(u,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}const l=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=l.position.distanceTo(h.position),p=.02,g=.005;u.inputState.pinching&&f>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mh)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new zt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Hc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},_i={h:0,s:0,l:0};function Ca(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ve{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=pt.workingColorSpace){if(e=So(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ca(a,r,e+1/3),this.g=Ca(a,r,e),this.b=Ca(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function i(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const i=Hc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return pt.workingToColorSpace(Zt.copy(this),e),Math.round(ft(Zt.r*255,0,255))*65536+Math.round(ft(Zt.g*255,0,255))*256+Math.round(ft(Zt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Zt.copy(this),t);const i=Zt.r,s=Zt.g,r=Zt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,u;const l=(o+a)/2;if(o===a)c=0,u=0;else{const h=a-o;switch(u=l<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=u,e.l=l,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=Gt){pt.workingToColorSpace(Zt.copy(this),e);const t=Zt.r,i=Zt.g,s=Zt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Sn),this.setHSL(Sn.h+e,Sn.s+t,Sn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Sn),e.getHSL(_i),Sn.s===0&&(Sn.h=_i.h),_i.s===0&&(_i.h=Sn.h);const i=Bs(Sn.h,_i.h,t),s=Bs(Sn.s,_i.s,t),r=Bs(Sn.l,_i.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Zt=new Ve;Ve.NAMES=Hc;class ll extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const yn=new U,Xn=new U,Pa=new U,qn=new U,ki=new U,Hi=new U,cl=new U,Da=new U,La=new U,Ia=new U,Na=new At,Fa=new At,Ua=new At;class ei{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),yn.subVectors(e,t),s.cross(yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){yn.subVectors(s,t),Xn.subVectors(i,t),Pa.subVectors(e,t);const a=yn.dot(yn),o=yn.dot(Xn),c=yn.dot(Pa),u=Xn.dot(Xn),l=Xn.dot(Pa),h=a*u-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(u*c-o*l)*f,g=(a*l-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qn.x),c.addScaledVector(a,qn.y),c.addScaledVector(o,qn.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Na.setScalar(0),Fa.setScalar(0),Ua.setScalar(0),Na.fromBufferAttribute(e,t),Fa.fromBufferAttribute(e,i),Ua.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Na,r.x),a.addScaledVector(Fa,r.y),a.addScaledVector(Ua,r.z),a}static isFrontFacing(e,t,i,s){return yn.subVectors(i,t),Xn.subVectors(e,t),yn.cross(Xn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),yn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return ei.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;ki.subVectors(s,i),Hi.subVectors(r,i),Da.subVectors(e,i);const c=ki.dot(Da),u=Hi.dot(Da);if(c<=0&&u<=0)return t.copy(i);La.subVectors(e,s);const l=ki.dot(La),h=Hi.dot(La);if(l>=0&&h<=l)return t.copy(s);const f=c*h-l*u;if(f<=0&&c>=0&&l<=0&&c-l>0)return a=c/(c-l),t.copy(i).addScaledVector(ki,a);Ia.subVectors(e,r);const p=ki.dot(Ia),g=Hi.dot(Ia);if(g>=0&&p<=g)return t.copy(r);const x=p*u-c*g;if(x<=0&&u>=0&&g<=0)return o=u/(u-g),t.copy(i).addScaledVector(Hi,o);const d=l*g-p*h;if(d<=0&&h-l>=0&&p-g>=0)return cl.subVectors(r,s),o=(h-l)/(h-l+(p-g)),t.copy(s).addScaledVector(cl,o);const m=1/(d+x+f);return a=x*m,o=f*m,t.copy(i).addScaledVector(ki,a).addScaledVector(Hi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Pi{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),er.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),er.copy(i.boundingBox)),er.applyMatrix4(e.matrixWorld),this.union(er)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ms),tr.subVectors(this.max,Ms),Vi.subVectors(e.a,Ms),Wi.subVectors(e.b,Ms),Xi.subVectors(e.c,Ms),!Oa(Sh,Vi,Wi,Xi,tr)))return!1;li.subVectors(Wi,Vi),ci.subVectors(Xi,Wi),xi.subVectors(Vi,Xi);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-xi.z,xi.y,li.z,0,-li.x,ci.z,0,-ci.x,xi.z,0,-xi.x,-li.y,li.x,0,-ci.y,ci.x,0,-xi.y,xi.x,0];return Oa(t,Vi,Wi,Xi,tr)?(nr.crossVectors(li,ci),t=[nr.x,nr.y,nr.z],Oa(t,Vi,Wi,Xi,tr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Yn=[new U,new U,new U,new U,new U,new U,new U,new U],bn=new U,er=new Pi,Vi=new U,Wi=new U,Xi=new U,li=new U,ci=new U,xi=new U,Ms=new U,tr=new U,nr=new U,vi=new U,Sh=[1,0,0,0,1,0,0,0,1];function Oa(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){vi.fromArray(n,r);const o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),c=e.dot(vi),u=t.dot(vi),l=i.dot(vi);if(Math.max(-Math.max(c,u,l),Math.min(c,u,l))>o)return!1}return!0}const Bt=new U,ir=new ue;let yh=0;class rn extends Ci{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?sa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ir.fromBufferAttribute(this,t),ir.applyMatrix3(e),this.setXY(t,ir.x,ir.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yo(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):bo(e,this.array)}}class Vc extends rn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Wc extends rn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class dt extends rn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const bh=new Pi,Ss=new U,Ba=new U;class us{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):bh.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);const t=Ss.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ss,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(Ba)),this.expandByPoint(Ss.copy(e.center).sub(Ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Eh=0;const fn=new $e,za=new jt,qi=new U,cn=new Pi,ys=new Pi,Ln=new U,sr=new U,rr=new U;class Ct extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vu(e)?Wc:Vc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,i){return fn.makeTranslation(e,t,i),this.applyMatrix4(fn),this}scale(e,t,i){return fn.makeScale(e,t,i),this.applyMatrix4(fn),this}lookAt(e){return za.lookAt(e),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(sr.addVectors(this.boundingBox.min,cn.min),rr.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(sr),this.boundingBox.expandByPoint(rr)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ys.setFromBufferAttribute(o),this.morphTargetsRelative?(sr.addVectors(cn.min,ys.min),rr.addVectors(cn.max,ys.max),cn.expandByPoint(sr),cn.expandByPoint(rr)):(cn.expandByPoint(ys.min),cn.expandByPoint(ys.max))}cn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ln.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ln));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let u=0,l=o.count;u<l;u++)Ln.fromBufferAttribute(o,u),c&&(qi.fromBufferAttribute(e,u),Ln.add(qi)),s=Math.max(s,i.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new rn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new U,c[R]=new U;const l=new U,h=new U,f=new U,p=new ue,g=new ue,x=new ue,d=new U,m=new U;function v(R,E,C){u[R]=u[E]=u[C]=1,l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,C),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,E),x.fromBufferAttribute(r,C),h.sub(l),f.sub(l),g.sub(p),x.sub(p);const L=1/(g.x*x.y-x.x*g.y);isFinite(L)&&(d.copy(h).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(L),m.copy(f).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(L),o[R].add(d),o[E].add(d),o[C].add(d),c[R].add(m),c[E].add(m),c[C].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,E=S.length;R<E;++R){const C=S[R],L=C.start,D=C.count;for(let N=L,k=Math.min(e.count,L+D);N<k;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const M=new U,A=new U,y=new U,_=new U;function b(R){y.fromBufferAttribute(s,R),_.copy(y);const E=o[R];M.copy(E),M.sub(y.multiplyScalar(y.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),A.crossVectors(_,E);const L=A.dot(c[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,L)}for(let R=0,E=i.count;R<E;++R)u[R]&&b(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new U,r=new U,a=new U,o=new U,c=new U,u=new U,l=new U,h=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),x=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,d),l.subVectors(a,r),h.subVectors(s,r),l.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),u.fromBufferAttribute(i,d),o.add(l),c.add(l),u.add(l),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(d,u.x,u.y,u.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),l.subVectors(a,r),h.subVectors(s,r),l.cross(h),i.setXYZ(f+0,l.x,l.y,l.z),i.setXYZ(f+1,l.x,l.y,l.z),i.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ln.fromBufferAttribute(e,t),Ln.normalize(),e.setXYZ(t,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function e(o,c){const u=o.array,l=o.itemSize,h=o.normalized,f=new u.constructor(c.length*l);let p=0,g=0;for(let x=0,d=c.length;x<d;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*l;for(let m=0;m<l;m++)f[g++]=u[p++]}return new rn(f,l,h)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],u=e(c,i);t.setAttribute(o,u)}const r=this.morphAttributes;for(const o in r){const c=[],u=r[o];for(let l=0,h=u.length;l<h;l++){const f=u[l],p=e(f,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const u=i[c];e.data.attributes[c]=u.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],l=[];for(let h=0,f=u.length;h<f;h++){const p=u[h];l.push(p.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const u in s){const l=s[u];this.setAttribute(u,l.clone(t))}const r=e.morphAttributes;for(const u in r){const l=[],h=r[u];for(let f=0,p=h.length;f<p;f++)l.push(h[f].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,l=a.length;u<l;u++){const h=a[u];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Th{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ul(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ul(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function ul(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ii()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Jt=new U;class Kr{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?sa(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Yr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new rn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Kr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Yr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yo(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):bo(e,this.data.array)}}const Ga=new U,wh=new U,Ah=new rt;class hi{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ga.subVectors(i,t).cross(wh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Ga),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ah.getNormalMatrix(e),s=this.coplanarPoint(Ga).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Rh=0;class pi extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new hi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Xc extends pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Yi;const bs=new U,Zi=new U,Ki=new U,Ji=new ue,Es=new ue,qc=new $e,ar=new U,Ts=new U,or=new U,hl=new ue,ka=new ue,fl=new ue;class Ch extends jt{constructor(e=new Xc){if(super(),this.isSprite=!0,this.type="Sprite",Yi===void 0){Yi=new Ct;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Th(t,5);Yi.setIndex([0,1,2,0,2,3]),Yi.setAttribute("position",new Kr(i,3,0,!1)),Yi.setAttribute("uv",new Kr(i,2,3,!1))}this.geometry=Yi,this.material=e,this.center=new ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zi.setFromMatrixScale(this.matrixWorld),qc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ki.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zi.multiplyScalar(-Ki.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;lr(ar.set(-.5,-.5,0),Ki,a,Zi,s,r),lr(Ts.set(.5,-.5,0),Ki,a,Zi,s,r),lr(or.set(.5,.5,0),Ki,a,Zi,s,r),hl.set(0,0),ka.set(1,0),fl.set(1,1);let o=e.ray.intersectTriangle(ar,Ts,or,!1,bs);if(o===null&&(lr(Ts.set(-.5,.5,0),Ki,a,Zi,s,r),ka.set(0,1),o=e.ray.intersectTriangle(ar,or,Ts,!1,bs),o===null))return;const c=e.ray.origin.distanceTo(bs);c<e.near||c>e.far||t.push({distance:c,point:bs.clone(),uv:ei.getInterpolation(bs,ar,Ts,or,hl,ka,fl,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function lr(n,e,t,i,s,r){Ji.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Es.x=r*Ji.x-s*Ji.y,Es.y=s*Ji.x+r*Ji.y):Es.copy(Ji),n.copy(e),n.x+=Es.x,n.y+=Es.y,n.applyMatrix4(qc)}const Zn=new U,Ha=new U,cr=new U,ur=new U;class wo{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ha.copy(e).add(t).multiplyScalar(.5),cr.copy(t).sub(e).normalize(),ur.copy(this.origin).sub(Ha);const r=e.distanceTo(t)*.5,a=-this.direction.dot(cr),o=ur.dot(this.direction),c=-ur.dot(cr),u=ur.lengthSq(),l=Math.abs(1-a*a);let h,f,p,g;if(l>0)if(h=a*c-o,f=a*o-c,g=r*l,h>=0)if(f>=-g)if(f<=g){const x=1/l;h*=x,f*=x,p=h*(h+a*f+2*o)+f*(a*h+f+2*c)+u}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+u;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+u;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+u):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+u):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+u);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ha).addScaledVector(cr,f),p}intersectSphere(e,t){if(e.radius<0)return null;Zn.subVectors(e.center,this.origin);const i=Zn.dot(this.direction),s=Zn.dot(Zn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c;const u=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),l>=0?(r=(e.min.y-f.y)*l,a=(e.max.y-f.y)*l):(r=(e.max.y-f.y)*l,a=(e.min.y-f.y)*l),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,c=o.x,u=o.y,l=o.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,g=t.x-a.x,x=t.y-a.y,d=t.z-a.z,m=i.x-a.x,v=i.y-a.y,S=i.z-a.z,M=Math.abs(c),A=Math.abs(u),y=Math.abs(l);let _,b,R,E,C,L,D,N,k,I,F,W;if(M>=A&&M>=y?(R=c,L=h,k=g,W=m,c>=0?(_=u,b=l,E=f,C=p,D=x,N=d,I=v,F=S):(_=l,b=u,E=p,C=f,D=d,N=x,I=S,F=v)):A>=y?(R=u,L=f,k=x,W=v,u>=0?(_=l,b=c,E=p,C=h,D=d,N=g,I=S,F=m):(_=c,b=l,E=h,C=p,D=g,N=d,I=m,F=S)):(R=l,L=p,k=d,W=S,l>=0?(_=c,b=u,E=h,C=f,D=g,N=x,I=m,F=v):(_=u,b=c,E=f,C=h,D=x,N=g,I=v,F=m)),R===0)return null;const H=_/R,q=b/R,ce=1/R,Z=E-H*L,J=C-q*L,B=D-H*k,j=N-q*k,te=I-H*W,re=F-q*W,ae=te*j-re*B,Ce=Z*re-J*te,Be=B*J-j*Z;if(s){if(ae<0||Ce<0||Be<0)return null}else if((ae<0||Ce<0||Be<0)&&(ae>0||Ce>0||Be>0))return null;const oe=ae+Ce+Be;if(oe===0)return null;const Se=ce*(ae*L+Ce*k+Be*W);return(oe>0?Se<0:Se>0)?null:this.at(Se/oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _n extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dl=new $e,Mi=new wo,hr=new us,pl=new U,fr=new U,dr=new U,pr=new U,ml=new U,gl=new U,_l=new U,mr=new ue,gr=new ue,_r=new ue,Va=new At,xr=new At,xl=new U,vr=new U;class St extends jt{constructor(e=new Ct,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);const c=this.morphTargetInfluences;if(a&&c){xr.setScalar(0);for(let u=0,l=a.length;u<l;u++){const h=c[u];h!==0&&(Va.fromBufferAttribute(a[u],t),o?xr.addScaledVector(Va,h):xr.addScaledVector(Va.sub(i),h))}i.add(xr)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hr.copy(i.boundingSphere),hr.applyMatrix4(r),Mi.copy(e.ray).recast(e.near),!(hr.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(hr,pl)===null||Mi.origin.distanceToSquared(pl)>(e.far-e.near)**2))&&(dl.copy(r).invert(),Mi.copy(e.ray).applyMatrix4(dl),!(i.boundingBox!==null&&Mi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Mi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const d=f[g],m=a[d.materialIndex],v=Math.max(d.start,p.start),S=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let M=v,A=S;M<A;M+=3){const y=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);s=Mr(this,m,e,i,u,l,h,y,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){const v=o.getX(d),S=o.getX(d+1),M=o.getX(d+2);s=Mr(this,a,e,i,u,l,h,v,S,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const d=f[g],m=a[d.materialIndex],v=Math.max(d.start,p.start),S=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let M=v,A=S;M<A;M+=3){const y=M,_=M+1,b=M+2;s=Mr(this,m,e,i,u,l,h,y,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){const v=d,S=d+1,M=d+2;s=Mr(this,a,e,i,u,l,h,v,S,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}}function Ph(n,e,t,i,s,r,a,o){let c;if(e.side===1?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===0,o),c===null)return null;vr.copy(o),vr.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(vr);return u<t.near||u>t.far?null:{distance:u,point:vr.clone(),object:n}}function Mr(n,e,t,i,s,r,a,o,c,u){n.getVertexAttribute("position",o,fr),n.getVertexAttribute("position",c,dr),n.getVertexAttribute("position",u,pr);const l=Ph(n,e,t,i,fr,dr,pr,xl);if(l){const h=new U;ei.getBarycoord(xl,fr,dr,pr,h),s&&(n.getVertexAttribute("uv",o,mr),n.getVertexAttribute("uv",c,gr),n.getVertexAttribute("uv",u,_r),l.uv=new ue().addScaledVector(mr,h.x).addScaledVector(gr,h.y).addScaledVector(_r,h.z)),r&&(n.getVertexAttribute("uv1",o,mr),n.getVertexAttribute("uv1",c,gr),n.getVertexAttribute("uv1",u,_r),l.uv1=new ue().addScaledVector(mr,h.x).addScaledVector(gr,h.y).addScaledVector(_r,h.z)),a&&(n.getVertexAttribute("normal",o,ml),n.getVertexAttribute("normal",c,gl),n.getVertexAttribute("normal",u,_l),l.normal=new U().addScaledVector(ml,h.x).addScaledVector(gl,h.y).addScaledVector(_l,h.z),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));const f={a:o,b:c,c:u,normal:new U,materialIndex:0};ei.getNormal(fr,dr,pr,f.normal),l.face=f,l.barycoord=h}return l}class Yc extends Xt{constructor(e=null,t=1,i=1,s,r,a,o,c,u=1003,l=1003,h,f){super(null,a,o,c,u,l,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vl extends rn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const $i=new $e,Ml=new $e,Sr=[],Sl=new Pi,Dh=new $e,ws=new St,As=new us;class ra extends St{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Dh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$i),Sl.copy(e.boundingBox).applyMatrix4($i),this.boundingBox.union(Sl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$i),As.copy(e.boundingSphere).applyMatrix4($i),this.boundingSphere.union(As)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),As.copy(this.boundingSphere),As.applyMatrix4(i),e.ray.intersectsSphere(As)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$i),Ml.multiplyMatrices(i,$i),ws.matrixWorld=Ml,ws.raycast(e,Sr);for(let a=0,o=Sr.length;a<o;a++){const c=Sr[a];c.instanceId=r,c.object=this,t.push(c)}Sr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yc(new Float32Array(s*this.count),s,this.count,1028,1015));const r=this.morphTexture.source.data.data;let a=0;for(let u=0;u<i.length;u++)a+=i[u];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Si=new us,Lh=new ue(.5,.5),yr=new U;class Vs{constructor(e=new hi,t=new hi,i=new hi,s=new hi,r=new hi,a=new hi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],u=r[3],l=r[4],h=r[5],f=r[6],p=r[7],g=r[8],x=r[9],d=r[10],m=r[11],v=r[12],S=r[13],M=r[14],A=r[15];if(s[0].setComponents(u-a,p-l,m-g,A-v).normalize(),s[1].setComponents(u+a,p+l,m+g,A+v).normalize(),s[2].setComponents(u+o,p+h,m+x,A+S).normalize(),s[3].setComponents(u-o,p-h,m-x,A-S).normalize(),i)s[4].setComponents(c,f,d,M).normalize(),s[5].setComponents(u-c,p-f,m-d,A-M).normalize();else if(s[4].setComponents(u-c,p-f,m-d,A-M).normalize(),t===2e3)s[5].setComponents(u+c,p+f,m+d,A+M).normalize();else if(t===2001)s[5].setComponents(c,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(e){Si.center.set(0,0,0);const t=Lh.distanceTo(e.center);return Si.radius=.7071067811865476+t,Si.applyMatrix4(e.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(yr.x=s.normal.x>0?e.max.x:e.min.x,yr.y=s.normal.y>0?e.max.y:e.min.y,yr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const yl=new $e;class Ao{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];yl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Vs),i[s].setFromProjectionMatrix(yl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Ao().copy(this)}}class Zc extends pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const bl=new $e,uo=new wo,br=new us,Er=new U;class El extends jt{constructor(e=new Ct,t=new Zc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),br.copy(i.boundingSphere),br.applyMatrix4(s),br.radius+=r,e.ray.intersectsSphere(br)===!1)return;bl.copy(s).invert(),uo.copy(e.ray).applyMatrix4(bl);const o=r/s.getMaxScaleOnAxis(),c=o*o,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,x=p;g<x;g++){const d=u.getX(g);Er.fromBufferAttribute(h,d),Tl(Er,d,c,s,e,t,this)}}else{const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,x=p;g<x;g++)Er.fromBufferAttribute(h,g),Tl(Er,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Tl(n,e,t,i,s,r,a){const o=uo.distanceSqToPoint(n);if(o<t){const c=new U;uo.closestPointToPoint(n,c),c.applyMatrix4(i);const u=s.ray.origin.distanceTo(c);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Kc extends Xt{constructor(e=[],t=301,i,s,r,a,o,c,u,l){super(e,t,i,s,r,a,o,c,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Di extends Xt{constructor(e,t,i,s,r,a,o,c,u){super(e,t,i,s,r,a,o,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class as extends Xt{constructor(e,t,i=1014,s,r,a,o=1003,c=1003,u,l=1026,h=1){if(l!==1026&&l!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,a,o,c,l,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Eo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Jc extends as{constructor(e,t=1014,i=301,s,r,a=1003,o=1003,c,u=1026){const l={width:e,height:e,depth:1},h=[l,l,l,l,l,l];super(e,e,t,i,s,r,a,o,c,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class $c extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class An extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],u=[],l=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(h,2));function g(x,d,m,v,S,M,A,y,_,b,R){const E=M/_,C=A/b,L=M/2,D=A/2,N=y/2,k=_+1,I=b+1;let F=0,W=0;const H=new U;for(let q=0;q<I;q++){const ce=q*C-D;for(let Z=0;Z<k;Z++){const J=Z*E-L;H[x]=J*v,H[d]=ce*S,H[m]=N,u.push(H.x,H.y,H.z),H[x]=0,H[d]=0,H[m]=y>0?1:-1,l.push(H.x,H.y,H.z),h.push(Z/_),h.push(1-q/b),F+=1}}for(let q=0;q<b;q++)for(let ce=0;ce<_;ce++){const Z=f+ce+k*q,J=f+ce+k*(q+1),B=f+(ce+1)+k*(q+1),j=f+(ce+1)+k*q;c.push(Z,J,j),c.push(J,B,j),W+=6}o.addGroup(p,W,R),p+=W,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class On extends Ct{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const u=this;s=Math.floor(s),r=Math.floor(r);const l=[],h=[],f=[],p=[];let g=0;const x=[],d=i/2;let m=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(l),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(p,2));function v(){const M=new U,A=new U;let y=0;const _=(t-e)/i;for(let b=0;b<=r;b++){const R=[],E=b/r,C=E*(t-e)+e;for(let L=0;L<=s;L++){const D=L/s,N=D*c+o,k=Math.sin(N),I=Math.cos(N);A.x=C*k,A.y=-E*i+d,A.z=C*I,h.push(A.x,A.y,A.z),M.set(k,_,I).normalize(),f.push(M.x,M.y,M.z),p.push(D,1-E),R.push(g++)}x.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){const E=x[R][b],C=x[R+1][b],L=x[R+1][b+1],D=x[R][b+1];(e>0||R!==0)&&(l.push(E,C,D),y+=3),(t>0||R!==r-1)&&(l.push(C,L,D),y+=3)}u.addGroup(m,y,0),m+=y}function S(M){const A=g,y=new ue,_=new U;let b=0;const R=M===!0?e:t,E=M===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,d*E,0),f.push(0,E,0),p.push(.5,.5),g++;const C=g;for(let L=0;L<=s;L++){const N=L/s*c+o,k=Math.cos(N),I=Math.sin(N);_.x=R*I,_.y=d*E,_.z=R*k,h.push(_.x,_.y,_.z),f.push(0,E,0),y.x=k*.5+.5,y.y=I*.5*E+.5,p.push(y.x,y.y),g++}for(let L=0;L<s;L++){const D=A+L,N=C+L;M===!0?l.push(N,N+1,D):l.push(N+1,N,D),b+=3}u.addGroup(m,b,M===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new On(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wt extends On{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Wt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ro extends Ct{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),u(i),l(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const S=new U,M=new U,A=new U;for(let y=0;y<t.length;y+=3)p(t[y+0],S),p(t[y+1],M),p(t[y+2],A),c(S,M,A,v)}function c(v,S,M,A){const y=A+1,_=[];for(let b=0;b<=y;b++){_[b]=[];const R=v.clone().lerp(M,b/y),E=S.clone().lerp(M,b/y),C=y-b;for(let L=0;L<=C;L++)L===0&&b===y?_[b][L]=R:_[b][L]=R.clone().lerp(E,L/C)}for(let b=0;b<y;b++)for(let R=0;R<2*(y-b)-1;R++){const E=Math.floor(R/2);R%2===0?(f(_[b][E+1]),f(_[b+1][E]),f(_[b][E])):(f(_[b][E+1]),f(_[b+1][E+1]),f(_[b+1][E]))}}function u(v){const S=new U;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function l(){const v=new U;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];const M=d(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(M,1-A)}g(),h()}function h(){for(let v=0;v<a.length;v+=6){const S=a[v+0],M=a[v+2],A=a[v+4],y=Math.max(S,M,A),_=Math.min(S,M,A);y>.9&&_<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,S){const M=v*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function g(){const v=new U,S=new U,M=new U,A=new U,y=new ue,_=new ue,b=new ue;for(let R=0,E=0;R<r.length;R+=9,E+=6){v.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),y.set(a[E+0],a[E+1]),_.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),A.copy(v).add(S).add(M).divideScalar(3);const C=d(A);x(y,E+0,v,C),x(_,E+2,S,C),x(b,E+4,M,C)}}function x(v,S,M,A){A<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=A/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ro(e.vertices,e.indices,e.radius,e.detail)}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,c=r-1,u;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),u=i[s]-a,u<0)o=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const l=i[s],f=i[s+1]-l,p=(a-l)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ue:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new U,s=[],r=[],a=[],o=new U,c=new $e;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let u=Number.MAX_VALUE;const l=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=u&&(u=l,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),f<=u&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ft(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ft(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Co extends kn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ue){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,p=u-this.aY;c=f*l-p*h+this.aX,u=f*h+p*l+this.aY}return i.set(c,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ih extends Co{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Po(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,u){s(a,o,u*(o-r),u*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,u,l,h){let f=(a-r)/u-(o-r)/(u+l)+(o-a)/l,p=(o-a)/l-(c-a)/(l+h)+(c-o)/h;f*=l,p*=l,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const wl=new U,Al=new U,Wa=new Po,Xa=new Po,qa=new Po;class aa extends kn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let u,l;this.closed||o>0?u=s[(o-1)%r]:(Al.subVectors(s[0],s[1]).add(s[0]),u=Al);const h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?l=s[(o+2)%r]:(wl.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=wl),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(f),p),d=Math.pow(f.distanceToSquared(l),p);x<1e-4&&(x=1),g<1e-4&&(g=x),d<1e-4&&(d=x),Wa.initNonuniformCatmullRom(u.x,h.x,f.x,l.x,g,x,d),Xa.initNonuniformCatmullRom(u.y,h.y,f.y,l.y,g,x,d),qa.initNonuniformCatmullRom(u.z,h.z,f.z,l.z,g,x,d)}else this.curveType==="catmullrom"&&(Wa.initCatmullRom(u.x,h.x,f.x,l.x,this.tension),Xa.initCatmullRom(u.y,h.y,f.y,l.y,this.tension),qa.initCatmullRom(u.z,h.z,f.z,l.z,this.tension));return i.set(Wa.calc(c),Xa.calc(c),qa.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Rl(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function Nh(n,e){const t=1-n;return t*t*e}function Fh(n,e){return 2*(1-n)*n*e}function Uh(n,e){return n*n*e}function zs(n,e,t,i){return Nh(n,e)+Fh(n,t)+Uh(n,i)}function Oh(n,e){const t=1-n;return t*t*t*e}function Bh(n,e){const t=1-n;return 3*t*t*n*e}function zh(n,e){return 3*(1-n)*n*n*e}function Gh(n,e){return n*n*n*e}function Gs(n,e,t,i,s){return Oh(n,e)+Bh(n,t)+zh(n,i)+Gh(n,s)}class Qc extends kn{constructor(e=new ue,t=new ue,i=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ue){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Gs(e,s.x,r.x,a.x,o.x),Gs(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class kh extends kn{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Gs(e,s.x,r.x,a.x,o.x),Gs(e,s.y,r.y,a.y,o.y),Gs(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jc extends kn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hh extends kn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eu extends kn{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(zs(e,s.x,r.x,a.x),zs(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tu extends kn{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(zs(e,s.x,r.x,a.x),zs(e,s.y,r.y,a.y),zs(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nu extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],u=s[a],l=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Rl(o,c.x,u.x,l.x,h.x),Rl(o,c.y,u.y,l.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ue().fromArray(s))}return this}}var Jr=Object.freeze({__proto__:null,ArcCurve:Ih,CatmullRomCurve3:aa,CubicBezierCurve:Qc,CubicBezierCurve3:kh,EllipseCurve:Co,LineCurve:jc,LineCurve3:Hh,QuadraticBezierCurve:eu,QuadraticBezierCurve3:tu,SplineCurve:nu});class Vh extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jr[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),u=c===0?0:1-a/c;return o.getPointAt(u,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let u=0;u<c.length;u++){const l=c[u];i&&i.equals(l)||(t.push(l),i=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Jr[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Cl extends Vh{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new jc(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new eu(this.currentPoint.clone(),new ue(e,t),new ue(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new Qc(this.currentPoint.clone(),new ue(e,t),new ue(i,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new nu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){const u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+u,t+l,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){const u=new Co(e,t,i,s,r,a,o,c);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Do extends Cl{constructor(e){super(e),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new Cl().fromJSON(s))}return this}}function Wh(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=iu(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,u;if(i&&(r=Kh(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let l=o,h=c;for(let f=t;f<s;f+=t){const p=n[f],g=n[f+1];p<o&&(o=p),g<c&&(c=g),p>l&&(l=p),g>h&&(h=g)}u=Math.max(l-o,h-c),u=u!==0?32767/u:0}return Ws(r,a,t,o,c,u,0),a}function iu(n,e,t,i,s){let r;if(s===of(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Pl(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Pl(a/i|0,n[a],n[a+1],r);return r&&os(r,r.next)&&(qs(r),r=r.next),r}function Ai(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(os(t,t.next)||Dt(t.prev,t,t.next)===0)){if(qs(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ws(n,e,t,i,s,r,a){if(!n)return;!a&&r&&ef(n,i,s,r);let o=n;for(;n.prev!==n.next;){const c=n.prev,u=n.next;if(r?qh(n,i,s,r):Xh(n)){e.push(c.i,n.i,u.i),qs(n),n=u.next,o=u.next;continue}if(n=u,n===o){a?a===1?(n=Yh(Ai(n),e),Ws(n,e,t,i,s,r,2)):a===2&&Zh(n,e,t,i,s,r):Ws(Ai(n),e,t,i,s,r,1);break}}}function Xh(n){const e=n.prev,t=n,i=n.next;if(Dt(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,u=i.y,l=Math.min(s,r,a),h=Math.min(o,c,u),f=Math.max(s,r,a),p=Math.max(o,c,u);let g=i.next;for(;g!==e;){if(g.x>=l&&g.x<=f&&g.y>=h&&g.y<=p&&Is(s,o,r,c,a,u,g.x,g.y)&&Dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qh(n,e,t,i){const s=n.prev,r=n,a=n.next;if(Dt(s,r,a)>=0)return!1;const o=s.x,c=r.x,u=a.x,l=s.y,h=r.y,f=a.y,p=Math.min(o,c,u),g=Math.min(l,h,f),x=Math.max(o,c,u),d=Math.max(l,h,f),m=ho(p,g,e,t,i),v=ho(x,d,e,t,i);let S=n.prevZ,M=n.nextZ;for(;S&&S.z>=m&&M&&M.z<=v;){if(S.x>=p&&S.x<=x&&S.y>=g&&S.y<=d&&S!==s&&S!==a&&Is(o,l,c,h,u,f,S.x,S.y)&&Dt(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=p&&M.x<=x&&M.y>=g&&M.y<=d&&M!==s&&M!==a&&Is(o,l,c,h,u,f,M.x,M.y)&&Dt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=p&&S.x<=x&&S.y>=g&&S.y<=d&&S!==s&&S!==a&&Is(o,l,c,h,u,f,S.x,S.y)&&Dt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=d&&M!==s&&M!==a&&Is(o,l,c,h,u,f,M.x,M.y)&&Dt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Yh(n,e){let t=n;do{const i=t.prev,s=t.next.next;!os(i,s)&&ru(i,t,t.next,s)&&Xs(i,s)&&Xs(s,i)&&(e.push(i.i,t.i,s.i),qs(t),qs(t.next),t=n=s),t=t.next}while(t!==n);return Ai(t)}function Zh(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sf(a,o)){let c=au(a,o);a=Ai(a,a.next),c=Ai(c,c.next),Ws(a,e,t,i,s,r,0),Ws(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Kh(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,u=iu(n,o,c,i,!1);u===u.next&&(u.steiner=!0),s.push(nf(u))}s.sort(Jh);for(let r=0;r<s.length;r++)t=$h(s[r],t);return t}function Jh(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function $h(n,e){const t=Qh(n,e);if(!t)return e;const i=au(t,n);return Ai(i,i.next),Ai(t,t.next)}function Qh(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(os(n,t))return t;do{if(os(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,u=a.y;let l=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&su(s<u?i:r,s,c,u,s<u?r:i,s,t.x,t.y)){const h=Math.abs(s-t.y)/(i-t.x);Xs(t,n)&&(h<l||h===l&&(t.x>a.x||t.x===a.x&&jh(a,t)))&&(a=t,l=h)}t=t.next}while(t!==o);return a}function jh(n,e){return Dt(n.prev,n,e.prev)<0&&Dt(e.next,n,n.next)<0}function ef(n,e,t,i){let s=n;do s.z===0&&(s.z=ho(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,tf(s)}function tf(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let u=0;u<t&&(o++,a=a.nextZ,!!a);u++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function ho(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function nf(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function su(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Is(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&su(n,e,t,i,s,r,a,o)}function sf(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!rf(n,e)&&(Xs(n,e)&&Xs(e,n)&&af(n,e)&&(Dt(n.prev,n,e.prev)||Dt(n,e.prev,e))||os(n,e)&&Dt(n.prev,n,n.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function os(n,e){return n.x===e.x&&n.y===e.y}function ru(n,e,t,i){const s=wr(Dt(n,e,t)),r=wr(Dt(n,e,i)),a=wr(Dt(t,i,n)),o=wr(Dt(t,i,e));return!!(s!==r&&a!==o||s===0&&Tr(n,t,e)||r===0&&Tr(n,i,e)||a===0&&Tr(t,n,i)||o===0&&Tr(t,e,i))}function Tr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function wr(n){return n>0?1:n<0?-1:0}function rf(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ru(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Xs(n,e){return Dt(n.prev,n,n.next)<0?Dt(n,e,n.next)>=0&&Dt(n,n.prev,e)>=0:Dt(n,e,n.prev)<0||Dt(n,n.next,e)<0}function af(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function au(n,e){const t=fo(n.i,n.x,n.y),i=fo(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Pl(n,e,t,i){const s=fo(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function qs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function fo(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function of(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class lf{static triangulate(e,t,i=2){return Wh(e,t,i)}}class ss{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return ss.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Dl(e),Ll(i,e);let a=e.length;t.forEach(Dl);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Ll(i,t[c]);const o=lf.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Dl(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ll(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class oa extends Ct{constructor(e=new Do([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const u=e[o];a(u)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function a(o){const c=[],u=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:cf;let S,M=!1,A,y,_,b;if(m){S=m.getSpacedPoints(l),M=!0,f=!1;const ie=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(l,ie),y=new U,_=new U,b=new U}f||(d=0,p=0,g=0,x=0);const R=o.extractPoints(u);let E=R.shape;const C=R.holes;!ss.isClockWise(E)&&(E=E.reverse());for(let ie=0,xe=C.length;ie<xe;ie++){const fe=C[ie];ss.isClockWise(fe)&&(C[ie]=fe.reverse())}function D(ie){const fe=10000000000000001e-36;let _e=ie[0];for(let he=1;he<=ie.length;he++){const ke=he%ie.length,Fe=ie[ke],Qe=Fe.x-_e.x,tt=Fe.y-_e.y,st=Qe*Qe+tt*tt,z=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(_e.x),Math.abs(_e.y)),Le=fe*z*z;if(st<=Le){ie.splice(ke,1),he--;continue}_e=Fe}}D(E),C.forEach(D);const N=C.length,k=E;for(let ie=0;ie<N;ie++){const xe=C[ie];E=E.concat(xe)}function I(ie,xe,fe){return xe||mt("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(xe,fe)}const F=E.length;function W(ie,xe,fe){let _e,he,ke;const Fe=ie.x-xe.x,Qe=ie.y-xe.y,tt=fe.x-ie.x,st=fe.y-ie.y,z=Fe*Fe+Qe*Qe,Le=Fe*st-Qe*tt;if(Math.abs(Le)>Number.EPSILON){const Ue=Math.sqrt(z),ct=Math.sqrt(tt*tt+st*st),Me=xe.x-Qe/Ue,Tt=xe.y+Fe/Ue,We=fe.x-st/ct,je=fe.y+tt/ct,P=((We-Me)*st-(je-Tt)*tt)/(Fe*st-Qe*tt);_e=Me+Fe*P-ie.x,he=Tt+Qe*P-ie.y;const T=_e*_e+he*he;if(T<=2)return new ue(_e,he);ke=Math.sqrt(T/2)}else{let Ue=!1;Fe>Number.EPSILON?tt>Number.EPSILON&&(Ue=!0):Fe<-Number.EPSILON?tt<-Number.EPSILON&&(Ue=!0):Math.sign(Qe)===Math.sign(st)&&(Ue=!0),Ue?(_e=-Qe,he=Fe,ke=Math.sqrt(z)):(_e=Fe,he=Qe,ke=Math.sqrt(z/2))}return new ue(_e/ke,he/ke)}const H=[];for(let ie=0,xe=k.length,fe=xe-1,_e=ie+1;ie<xe;ie++,fe++,_e++)fe===xe&&(fe=0),_e===xe&&(_e=0),H[ie]=W(k[ie],k[fe],k[_e]);const q=[];let ce,Z=H.concat();for(let ie=0,xe=N;ie<xe;ie++){const fe=C[ie];ce=[];for(let _e=0,he=fe.length,ke=he-1,Fe=_e+1;_e<he;_e++,ke++,Fe++)ke===he&&(ke=0),Fe===he&&(Fe=0),ce[_e]=W(fe[_e],fe[ke],fe[Fe]);q.push(ce),Z=Z.concat(ce)}let J;if(d===0)J=ss.triangulateShape(k,C);else{const ie=[],xe=[];for(let fe=0;fe<d;fe++){const _e=fe/d,he=p*Math.cos(_e*Math.PI/2),ke=g*Math.sin(_e*Math.PI/2)+x;for(let Fe=0,Qe=k.length;Fe<Qe;Fe++){const tt=I(k[Fe],H[Fe],ke);Ce(tt.x,tt.y,-he),_e===0&&ie.push(tt)}for(let Fe=0,Qe=N;Fe<Qe;Fe++){const tt=C[Fe];ce=q[Fe];const st=[];for(let z=0,Le=tt.length;z<Le;z++){const Ue=I(tt[z],ce[z],ke);Ce(Ue.x,Ue.y,-he),_e===0&&st.push(Ue)}_e===0&&xe.push(st)}}J=ss.triangulateShape(ie,xe)}const B=J.length,j=g+x;for(let ie=0;ie<F;ie++){const xe=f?I(E[ie],Z[ie],j):E[ie];M?(_.copy(A.normals[0]).multiplyScalar(xe.x),y.copy(A.binormals[0]).multiplyScalar(xe.y),b.copy(S[0]).add(_).add(y),Ce(b.x,b.y,b.z)):Ce(xe.x,xe.y,0)}for(let ie=1;ie<=l;ie++)for(let xe=0;xe<F;xe++){const fe=f?I(E[xe],Z[xe],j):E[xe];M?(_.copy(A.normals[ie]).multiplyScalar(fe.x),y.copy(A.binormals[ie]).multiplyScalar(fe.y),b.copy(S[ie]).add(_).add(y),Ce(b.x,b.y,b.z)):Ce(fe.x,fe.y,h/l*ie)}for(let ie=d-1;ie>=0;ie--){const xe=ie/d,fe=p*Math.cos(xe*Math.PI/2),_e=g*Math.sin(xe*Math.PI/2)+x;for(let he=0,ke=k.length;he<ke;he++){const Fe=I(k[he],H[he],_e);Ce(Fe.x,Fe.y,h+fe)}for(let he=0,ke=C.length;he<ke;he++){const Fe=C[he];ce=q[he];for(let Qe=0,tt=Fe.length;Qe<tt;Qe++){const st=I(Fe[Qe],ce[Qe],_e);M?Ce(st.x,st.y+S[l-1].y,S[l-1].x+fe):Ce(st.x,st.y,h+fe)}}}te(),re();function te(){const ie=s.length/3;if(f){let xe=0,fe=F*xe;for(let _e=0;_e<B;_e++){const he=J[_e];Be(he[2]+fe,he[1]+fe,he[0]+fe)}xe=l+d*2,fe=F*xe;for(let _e=0;_e<B;_e++){const he=J[_e];Be(he[0]+fe,he[1]+fe,he[2]+fe)}}else{for(let xe=0;xe<B;xe++){const fe=J[xe];Be(fe[2],fe[1],fe[0])}for(let xe=0;xe<B;xe++){const fe=J[xe];Be(fe[0]+F*l,fe[1]+F*l,fe[2]+F*l)}}i.addGroup(ie,s.length/3-ie,0)}function re(){const ie=s.length/3;let xe=0;ae(k,xe),xe+=k.length;for(let fe=0,_e=C.length;fe<_e;fe++){const he=C[fe];ae(he,xe),xe+=he.length}i.addGroup(ie,s.length/3-ie,1)}function ae(ie,xe){let fe=ie.length;for(;--fe>=0;){const _e=fe;let he=fe-1;he<0&&(he=ie.length-1);for(let ke=0,Fe=l+d*2;ke<Fe;ke++){const Qe=F*ke,tt=F*(ke+1),st=xe+_e+Qe,z=xe+he+Qe,Le=xe+he+tt,Ue=xe+_e+tt;oe(st,z,Le,Ue)}}}function Ce(ie,xe,fe){c.push(ie),c.push(xe),c.push(fe)}function Be(ie,xe,fe){Se(ie),Se(xe),Se(fe);const _e=s.length/3,he=v.generateTopUV(i,s,_e-3,_e-2,_e-1);Ke(he[0]),Ke(he[1]),Ke(he[2])}function oe(ie,xe,fe,_e){Se(ie),Se(xe),Se(_e),Se(xe),Se(fe),Se(_e);const he=s.length/3,ke=v.generateSideWallUV(i,s,he-6,he-3,he-2,he-1);Ke(ke[0]),Ke(ke[1]),Ke(ke[3]),Ke(ke[1]),Ke(ke[2]),Ke(ke[3])}function Se(ie){s.push(c[ie*3+0]),s.push(c[ie*3+1]),s.push(c[ie*3+2])}function Ke(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return uf(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Jr[s.type]().fromJSON(s)),new oa(i,e.options)}}const cf={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],u=e[s*3],l=e[s*3+1];return[new ue(r,a),new ue(o,c),new ue(u,l)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],u=e[i*3],l=e[i*3+1],h=e[i*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],d=e[r*3+1],m=e[r*3+2];return Math.abs(o-l)<Math.abs(a-u)?[new ue(a,1-c),new ue(u,1-h),new ue(f,1-g),new ue(x,1-m)]:[new ue(o,1-c),new ue(l,1-h),new ue(p,1-g),new ue(d,1-m)]}};function uf(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Cn extends Ro{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Cn(e.radius,e.detail)}}class Lo extends Ct{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],u=[],l=1/t,h=new U,f=new ue,p=new U,g=new U,x=new U;let d=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:d=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=m*1,p.y=-d,p.z=m*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:d=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=m*1,p.y=-d,p.z=m*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(g)}for(let v=0;v<=t;v++){const S=i+v*l*s,M=Math.sin(S),A=Math.cos(S);for(let y=0;y<=e.length-1;y++){h.x=e[y].x*M,h.y=e[y].y,h.z=e[y].x*A,a.push(h.x,h.y,h.z),f.x=v/t,f.y=y/(e.length-1),o.push(f.x,f.y);const _=c[3*y+0]*M,b=c[3*y+1],R=c[3*y+0]*A;u.push(_,b,R)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){const M=S+v*e.length,A=M,y=M+e.length,_=M+e.length+1,b=M+1;r.push(A,y,b),r.push(_,b,y)}this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("uv",new dt(o,2)),this.setAttribute("normal",new dt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lo(e.points,e.segments,e.phiStart,e.phiLength)}}class xn extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),u=o+1,l=c+1,h=e/o,f=t/c,p=[],g=[],x=[],d=[];for(let m=0;m<l;m++){const v=m*f-a;for(let S=0;S<u;S++){const M=S*h-r;g.push(M,-v,0),x.push(0,0,1),d.push(S/o),d.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){const S=v+u*m,M=v+u*(m+1),A=v+1+u*(m+1),y=v+1+u*m;p.push(S,M,y),p.push(M,A,y)}this.setIndex(p),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.width,e.height,e.widthSegments,e.heightSegments)}}class yt extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let u=0;const l=[],h=new U,f=new U,p=[],g=[],x=[],d=[];for(let m=0;m<=i;m++){const v=[],S=m/i,M=a+S*o,A=e*Math.cos(M),y=Math.sqrt(e*e-A*A);let _=0;m===0&&a===0?_=.5/t:m===i&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){const R=b/t,E=s+R*r;h.x=-y*Math.cos(E),h.y=A,h.z=y*Math.sin(E),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),d.push(R+_,1-S),v.push(u++)}l.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){const S=l[m][v+1],M=l[m][v],A=l[m+1][v],y=l[m+1][v+1];(m!==0||a>0)&&p.push(S,M,y),(m!==i-1||c<Math.PI)&&p.push(M,A,y)}this.setIndex(p),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Gn extends Ct{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const c=[],u=[],l=[],h=[],f=new U,p=new U,g=new U;for(let x=0;x<=i;x++){const d=a+x/i*o;for(let m=0;m<=s;m++){const v=m/s*r;p.x=(e+t*Math.cos(d))*Math.cos(v),p.y=(e+t*Math.cos(d))*Math.sin(v),p.z=t*Math.sin(d),u.push(p.x,p.y,p.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),g.subVectors(p,f).normalize(),l.push(g.x,g.y,g.z),h.push(m/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let d=1;d<=s;d++){const m=(s+1)*x+d-1,v=(s+1)*(x-1)+d-1,S=(s+1)*(x-1)+d,M=(s+1)*x+d;c.push(m,v,M),c.push(v,S,M)}this.setIndex(c),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Io extends Ct{constructor(e=new tu(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new U,c=new U,u=new ue;let l=new U;const h=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(p,2));function x(){for(let S=0;S<t;S++)d(S);d(r===!1?t:0),v(),m()}function d(S){l=e.getPointAt(S/t,l);const M=a.normals[S],A=a.binormals[S];for(let y=0;y<=s;y++){const _=y/s*Math.PI*2,b=Math.sin(_),R=-Math.cos(_);c.x=R*M.x+b*A.x,c.y=R*M.y+b*A.y,c.z=R*M.z+b*A.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=l.x+i*c.x,o.y=l.y+i*c.y,o.z=l.z+i*c.z,h.push(o.x,o.y,o.z)}}function m(){for(let S=1;S<=t;S++)for(let M=1;M<=s;M++){const A=(s+1)*(S-1)+(M-1),y=(s+1)*S+(M-1),_=(s+1)*S+M,b=(s+1)*(S-1)+M;g.push(A,y,b),g.push(y,_,b)}}function v(){for(let S=0;S<=t;S++)for(let M=0;M<=s;M++)u.x=S/t,u.y=M/s,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Io(new Jr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ls(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Il(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Il(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function $t(n){const e={};for(let t=0;t<n.length;t++){const i=ls(n[t]);for(const s in i)e[s]=i[s]}return e}function Il(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function hf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ou(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const Ys={clone:ls,merge:$t};var ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sn extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ff,this.fragmentShader=df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=hf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[i].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new At().fromArray(s.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new $e().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class lu extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wi extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nl extends pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pf extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class mf extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ar={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Fl(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Fl(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Fl(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class gf{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,c;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,h){return u.push(l,h),this},this.removeHandler=function(l){const h=u.indexOf(l);return h!==-1&&u.splice(h,2),this},this.getHandler=function(l){for(let h=0,f=u.length;h<f;h+=2){const p=u[h],g=u[h+1];if(p.global&&(p.lastIndex=0),p.test(l))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const _f=new gf;class cu{constructor(e){this.manager=e!==void 0?e:_f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}cu.DEFAULT_MATERIAL_NAME="__DEFAULT";class No extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class xf extends No{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ya=new $e,Ul=new U,Ol=new U;class uu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ul.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ul),Ol.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ol),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ya,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,u=s?s.y/r.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(Ya)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Rr=new U,Cr=new zn,In=new U;class hu extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Rr,Cr,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Cr,In.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Rr,Cr,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Cr,In.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const ui=new U,Bl=new ue,zl=new ue;class gn extends hu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,Bl,zl),t.subVectors(zl,Bl)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Os*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/u,s*=a.width/c,i*=a.height/u}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class vf extends uu{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}}class Gl extends No{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new vf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Fo extends hu{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Mf extends uu{constructor(){super(new Fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sf extends No{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Mf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Za=new WeakMap;class yf extends cu{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&et("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&et("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ar.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(u=>{Za.has(a)===!0?(s&&s(Za.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(u),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(u){return Ar.add(`image-bitmap:${e}`,u),t&&t(u),r.manager.itemEnd(e),u}).catch(function(u){s&&s(u),Za.set(c,u),Ar.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ar.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Qi=-90,ji=1;class Uo extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new gn(Qi,ji,e,t);s.layers=this.layers,this.add(s);const r=new gn(Qi,ji,e,t);r.layers=this.layers,this.add(r);const a=new gn(Qi,ji,e,t);a.layers=this.layers,this.add(a);const o=new gn(Qi,ji,e,t);o.layers=this.layers,this.add(o);const c=new gn(Qi,ji,e,t);c.layers=this.layers,this.add(c);const u=new gn(Qi,ji,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(const u of t)this.remove(u);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,u,l]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class bf extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Ef{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Tf.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Tf(){this._document.hidden===!1&&this.reset()}const kl=new $e;class wf{constructor(e,t,i=0,s=1/0){this.ray=new wo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new To,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kl),this}intersectObject(e,t=!0,i=[]){return po(e,this,i,t),i.sort(Hl),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)po(e[s],this,i,t);return i.sort(Hl),i}}function Hl(n,e){return n.distance-e.distance}function po(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)po(r[a],e,t,!0)}}const Wo=class Wo{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Wo.prototype.isMatrix2=!0;let Vl=Wo;function Wl(n,e,t,i){const s=Af(i);switch(t){case 1021:return n*e;case 1028:return n*e/s.components*s.byteLength;case 1029:return n*e/s.components*s.byteLength;case 1030:return n*e*2/s.components*s.byteLength;case 1031:return n*e*2/s.components*s.byteLength;case 1022:return n*e*3/s.components*s.byteLength;case 1023:return n*e*4/s.components*s.byteLength;case 1033:return n*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Af(n){switch(n){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mo}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fu(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Rf(n){const e=new WeakMap;function t(c,u){const l=c.array,h=c.usage,f=l.byteLength,p=n.createBuffer();n.bindBuffer(u,p),n.bufferData(u,l,h),c.onUploadCallback();let g;if(l instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=n.HALF_FLOAT;else if(l instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=n.SHORT;else if(l instanceof Uint32Array)g=n.UNSIGNED_INT;else if(l instanceof Int32Array)g=n.INT;else if(l instanceof Int8Array)g=n.BYTE;else if(l instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,u,l){const h=u.array,f=u.updateRanges;if(n.bindBuffer(l,c),f.length===0)n.bufferSubData(l,0,h);else{f.sort(s);let p=0;for(let g=1;g<f.length;g++){const x=f[p],d=f[g];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++p,f[p]=d)}f.length=p+1;for(let g=0,x=f.length;g<x;g++){const d=f[g];n.bufferSubData(l,d.start*h.BYTES_PER_ELEMENT,h,d.start,d.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(c,u){return c.start-u.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=e.get(c);u&&(n.deleteBuffer(u.buffer),e.delete(c))}function o(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const l=e.get(c);if(l===void 0)e.set(c,t(c,u));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,c,u),l.version=c.version}}return{get:r,remove:a,update:o}}var Cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pf=`#ifdef USE_ALPHAHASH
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
#endif`,Df=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,If=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ff=`#ifdef USE_AOMAP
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
#endif`,Uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Of=`#ifdef USE_BATCHING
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
#endif`,Bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hf=`#ifdef USE_IRIDESCENCE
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
#endif`,Vf=`#ifdef USE_BUMPMAP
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qf=`#define PI 3.141592653589793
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
} // validated`,jf=`vec3 transformedNormal = objectNormal;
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
#endif`,ed=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,td=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,id=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sd="gl_FragColor = linearToOutputTexel( gl_FragColor );",rd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ad=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ld=`#ifdef USE_ENVMAP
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
#endif`,cd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ud=`#ifdef USE_ENVMAP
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
#endif`,hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,md=`#ifdef USE_GRADIENTMAP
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
}`,gd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_d=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Md=`#ifdef USE_ANISOTROPY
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
#endif`,Sd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Td=`PhysicalMaterial material;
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
#endif`,wd=`uniform sampler2D dfgLUT;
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
}`,Ad=`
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
#endif`,Rd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ld=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Id=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ud=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Od=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bd=`#if defined( USE_POINTS_UV )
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
#endif`,zd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wd=`#ifdef USE_MORPHTARGETS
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
#endif`,Xd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$d=`#ifdef USE_NORMALMAP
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
#endif`,Qd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dp=`float getShadowMask() {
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
}`,pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mp=`#ifdef USE_SKINNING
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
#endif`,gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_p=`#ifdef USE_SKINNING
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
#endif`,xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,bp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cp=`uniform sampler2D t2D;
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
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dp=`uniform float backgroundBlurriness;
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ip=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`#include <common>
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
}`,Fp=`#if DEPTH_PACKING == 3200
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
}`,Up=`#define DISTANCE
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
}`,Op=`#define DISTANCE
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`uniform float scale;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Wp=`#define LAMBERT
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
}`,Xp=`#define LAMBERT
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
}`,qp=`#define MATCAP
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
}`,Yp=`#define MATCAP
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
}`,Zp=`#define NORMAL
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
}`,Kp=`#define NORMAL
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
}`,Jp=`#define PHONG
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
}`,$p=`#define PHONG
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
}`,Qp=`#define STANDARD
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
}`,jp=`#define STANDARD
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
}`,e0=`#define TOON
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
}`,t0=`#define TOON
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
}`,n0=`uniform float size;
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,r0=`uniform vec3 color;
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
}`,a0=`uniform float rotation;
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
}`,o0=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Cf,alphahash_pars_fragment:Pf,alphamap_fragment:Df,alphamap_pars_fragment:Lf,alphatest_fragment:If,alphatest_pars_fragment:Nf,aomap_fragment:Ff,aomap_pars_fragment:Uf,batching_pars_vertex:Of,batching_vertex:Bf,begin_vertex:zf,beginnormal_vertex:Gf,bsdfs:kf,iridescence_fragment:Hf,bumpmap_pars_fragment:Vf,clipping_planes_fragment:Wf,clipping_planes_pars_fragment:Xf,clipping_planes_pars_vertex:qf,clipping_planes_vertex:Yf,color_fragment:Zf,color_pars_fragment:Kf,color_pars_vertex:Jf,color_vertex:$f,common:Qf,defaultnormal_vertex:jf,displacementmap_pars_vertex:ed,displacementmap_vertex:td,emissivemap_fragment:nd,emissivemap_pars_fragment:id,colorspace_fragment:sd,colorspace_pars_fragment:rd,envmap_fragment:ad,envmap_common_pars_fragment:od,envmap_pars_fragment:ld,envmap_pars_vertex:cd,envmap_physical_pars_fragment:Md,envmap_vertex:ud,fog_vertex:hd,fog_pars_vertex:fd,fog_fragment:dd,fog_pars_fragment:pd,gradientmap_pars_fragment:md,lightmap_pars_fragment:gd,lights_lambert_fragment:_d,lights_lambert_pars_fragment:xd,lights_pars_begin:vd,lights_toon_fragment:Sd,lights_toon_pars_fragment:yd,lights_phong_fragment:bd,lights_phong_pars_fragment:Ed,lights_physical_fragment:Td,lights_physical_pars_fragment:wd,lights_fragment_begin:Ad,lights_fragment_maps:Rd,lights_fragment_end:Cd,lightprobes_pars_fragment:Pd,logdepthbuf_fragment:Dd,logdepthbuf_pars_fragment:Ld,logdepthbuf_pars_vertex:Id,logdepthbuf_vertex:Nd,map_fragment:Fd,map_pars_fragment:Ud,map_particle_fragment:Od,map_particle_pars_fragment:Bd,metalnessmap_fragment:zd,metalnessmap_pars_fragment:Gd,morphinstance_vertex:kd,morphcolor_vertex:Hd,morphnormal_vertex:Vd,morphtarget_pars_vertex:Wd,morphtarget_vertex:Xd,normal_fragment_begin:qd,normal_fragment_maps:Yd,normal_pars_fragment:Zd,normal_pars_vertex:Kd,normal_vertex:Jd,normalmap_pars_fragment:$d,clearcoat_normal_fragment_begin:Qd,clearcoat_normal_fragment_maps:jd,clearcoat_pars_fragment:ep,iridescence_pars_fragment:tp,opaque_fragment:np,packing:ip,premultiplied_alpha_fragment:sp,project_vertex:rp,dithering_fragment:ap,dithering_pars_fragment:op,roughnessmap_fragment:lp,roughnessmap_pars_fragment:cp,shadowmap_pars_fragment:up,shadowmap_pars_vertex:hp,shadowmap_vertex:fp,shadowmask_pars_fragment:dp,skinbase_vertex:pp,skinning_pars_vertex:mp,skinning_vertex:gp,skinnormal_vertex:_p,specularmap_fragment:xp,specularmap_pars_fragment:vp,tonemapping_fragment:Mp,tonemapping_pars_fragment:Sp,transmission_fragment:yp,transmission_pars_fragment:bp,uv_pars_fragment:Ep,uv_pars_vertex:Tp,uv_vertex:wp,worldpos_vertex:Ap,background_vert:Rp,background_frag:Cp,backgroundCube_vert:Pp,backgroundCube_frag:Dp,cube_vert:Lp,cube_frag:Ip,depth_vert:Np,depth_frag:Fp,distance_vert:Up,distance_frag:Op,equirect_vert:Bp,equirect_frag:zp,linedashed_vert:Gp,linedashed_frag:kp,meshbasic_vert:Hp,meshbasic_frag:Vp,meshlambert_vert:Wp,meshlambert_frag:Xp,meshmatcap_vert:qp,meshmatcap_frag:Yp,meshnormal_vert:Zp,meshnormal_frag:Kp,meshphong_vert:Jp,meshphong_frag:$p,meshphysical_vert:Qp,meshphysical_frag:jp,meshtoon_vert:e0,meshtoon_frag:t0,points_vert:n0,points_frag:i0,shadow_vert:s0,shadow_frag:r0,sprite_vert:a0,sprite_frag:o0};class Oo extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Kc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;const a=new St(s,r),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new Uo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class du{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Uo(1,10,null),this._boxMesh=new St(new An(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ql(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xl(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ql(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function $r(n,e,t){return new Oo(n,{minFilter:1008,generateMipmaps:e,type:1016,colorSpace:Wr,depthBuffer:t})}function hs(n,e,t){return new sn({name:n,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Xl(n){return hs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ql(n){return hs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const l0=256,Yl=256,c0=512;class u0{constructor(e){this._cubeMapGenerator=new du(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Zr(6/r),16),l0),o=Math.min(2*a,Yl),c=2/o,u=2/a,l=Math.max(Math.sqrt(Math.max(r*r-u*u/3-c*c/6,0)),.25*u);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=$r(a,!1,!1),i.texture.minFilter=1006);const h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=h0());const f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(l*l),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*l/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Zr(s),Yl),c0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$r(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function h0(){return hs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ie={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Un={basic:{uniforms:$t([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:$t([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:$t([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:$t([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:$t([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:$t([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:$t([Ie.points,Ie.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:$t([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:$t([Ie.common,Ie.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:$t([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:$t([Ie.sprite,Ie.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:$t([Ie.common,Ie.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:$t([Ie.lights,Ie.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Un.physical={uniforms:$t([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const Pr={r:0,b:0,g:0},f0=new $e,pu=new rt;pu.set(-1,0,0,0,1,0,0,0,1);function d0(n,e,t,i,s,r){const a=new Ve(0);let o=s===!0?0:1,c,u,l=null,h=0,f=null,p=new WeakMap,g=null;function x(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){const _=y.mapping;(_===301||_===302||_===303||_===304)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=d(A):y=e.get(y)}return y}function d(A){const y=A.background;let _=p.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(A,_));const b=A.backgroundBlurriness;if(_.texture!==y||_.version!==y.pmremVersion||_.blurriness!==b){const R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new u0(n)),_.renderTarget=g.fromTexture(y,b,_.renderTarget),_.texture!==y&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),y.addEventListener("dispose",_.onTextureDispose),_.texture=y),_.version=y.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function m(A){let y=!1;const _=x(A);_===null?S(a,o):_&&_.isColor&&(S(_,1),y=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(A,y){const _=x(y);_&&_.isCubeTexture?(u===void 0&&(u=new St(new An(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:ls(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(f0.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(pu),u.material.toneMapped=pt.getTransfer(_.colorSpace)!==Mt,(l!==_||h!==_.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,l=_,h=_.version,f=n.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new St(new xn(2,2),new sn({name:"BackgroundMaterial",uniforms:ls(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=pt.getTransfer(_.colorSpace)!==Mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(l!==_||h!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,l=_,h=_.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function S(A,y){A.getRGB(Pr,ou(n)),t.buffers.color.setClear(Pr.r,Pr.g,Pr.b,y,r)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,y=1){a.set(A),o=y,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,S(a,o)},render:m,addToRenderList:v,dispose:M}}function p0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(C,L,D,N,k){let I=!1;const F=h(C,N,D,L);r!==F&&(r=F,u(r.object)),I=p(C,N,D,k),I&&g(C,N,D,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,M(C,L,D,N),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function u(C){return n.bindVertexArray(C)}function l(C){return n.deleteVertexArray(C)}function h(C,L,D,N){const k=N.wireframe===!0;let I=i[L.id];I===void 0&&(I={},i[L.id]=I);const F=C.isInstancedMesh===!0?C.id:0;let W=I[F];W===void 0&&(W={},I[F]=W);let H=W[D.id];H===void 0&&(H={},W[D.id]=H);let q=H[k];return q===void 0&&(q=f(c()),H[k]=q),q}function f(C){const L=[],D=[],N=[];for(let k=0;k<t;k++)L[k]=0,D[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:N,object:C,attributes:{},index:null}}function p(C,L,D,N){const k=r.attributes,I=L.attributes;let F=0;const W=D.getAttributes();for(const H in W)if(W[H].location>=0){const ce=k[H];let Z=I[H];if(Z===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor)),ce===void 0||ce.attribute!==Z||Z&&ce.data!==Z.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function g(C,L,D,N){const k={},I=L.attributes;let F=0;const W=D.getAttributes();for(const H in W)if(W[H].location>=0){let ce=I[H];ce===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(ce=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(ce=C.instanceColor));const Z={};Z.attribute=ce,ce&&ce.data&&(Z.data=ce.data),k[H]=Z,F++}r.attributes=k,r.attributesNum=F,r.index=N}function x(){const C=r.newAttributes;for(let L=0,D=C.length;L<D;L++)C[L]=0}function d(C){m(C,0)}function m(C,L){const D=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;D[C]=1,N[C]===0&&(n.enableVertexAttribArray(C),N[C]=1),k[C]!==L&&(n.vertexAttribDivisor(C,L),k[C]=L)}function v(){const C=r.newAttributes,L=r.enabledAttributes;for(let D=0,N=L.length;D<N;D++)L[D]!==C[D]&&(n.disableVertexAttribArray(D),L[D]=0)}function S(C,L,D,N,k,I,F){F===!0?n.vertexAttribIPointer(C,L,D,k,I):n.vertexAttribPointer(C,L,D,N,k,I)}function M(C,L,D,N){x();const k=N.attributes,I=D.getAttributes(),F=L.defaultAttributeValues;for(const W in I){const H=I[W];if(H.location>=0){let q=k[W];if(q===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){const ce=q.normalized,Z=q.itemSize,J=e.get(q);if(J===void 0)continue;const B=J.buffer,j=J.type,te=J.bytesPerElement,re=j===n.INT||j===n.UNSIGNED_INT||q.gpuType===1013;if(q.isInterleavedBufferAttribute){const ae=q.data,Ce=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Be=q.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let oe=0;oe<H.locationSize;oe++)m(H.location+oe,ae.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let oe=0;oe<H.locationSize;oe++)d(H.location+oe);n.bindBuffer(n.ARRAY_BUFFER,B);for(let oe=0;oe<H.locationSize;oe++)S(H.location+oe,Z/H.locationSize,j,ce,Ce*te,(Be+Z/H.locationSize*oe)*te,re)}else{if(q.isInstancedBufferAttribute){for(let ae=0;ae<H.locationSize;ae++)m(H.location+ae,q.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ae=0;ae<H.locationSize;ae++)d(H.location+ae);n.bindBuffer(n.ARRAY_BUFFER,B);for(let ae=0;ae<H.locationSize;ae++)S(H.location+ae,Z/H.locationSize,j,ce,Z*te,Z/H.locationSize*ae*te,re)}}else if(F!==void 0){const ce=F[W];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(H.location,ce);break;case 3:n.vertexAttrib3fv(H.location,ce);break;case 4:n.vertexAttrib4fv(H.location,ce);break;default:n.vertexAttrib1fv(H.location,ce)}}}}v()}function A(){R();for(const C in i){const L=i[C];for(const D in L){const N=L[D];for(const k in N){const I=N[k];for(const F in I)l(I[F].object),delete I[F];delete N[k]}}delete i[C]}}function y(C){if(i[C.id]===void 0)return;const L=i[C.id];for(const D in L){const N=L[D];for(const k in N){const I=N[k];for(const F in I)l(I[F].object),delete I[F];delete N[k]}}delete i[C.id]}function _(C){for(const L in i){const D=i[L];for(const N in D){const k=D[N];if(k[C.id]===void 0)continue;const I=k[C.id];for(const F in I)l(I[F].object),delete I[F];delete k[C.id]}}}function b(C){for(const L in i){const D=i[L],N=C.isInstancedMesh===!0?C.id:0,k=D[N];if(k!==void 0){for(const I in k){const F=k[I];for(const W in F)l(F[W].object),delete F[W];delete k[I]}delete D[N],Object.keys(D).length===0&&delete i[L]}}}function R(){E(),a=!0,r!==s&&(r=s,u(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:d,disableUnusedAttributes:v}}function m0(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,l){l!==0&&(n.drawArraysInstanced(i,c,u,l),t.update(u,i,l))}function o(c,u,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,l);let f=0;for(let p=0;p<l;p++)f+=u[p];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function g0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==1023&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const b=_===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==1009&&_!==1015&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const l=c(u);l!==u&&(et("WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:A,samples:y}}function _0(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new hi,o=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=l(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,x=h.clipIntersection,d=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!d)r?l(null):u();else{const v=r?0:i,S=v*4;let M=m.clippingState||null;c.value=M,M=l(g,f,S,p);for(let A=0;A!==S;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function l(h,f,p,g){const x=h!==null?h.length:0;let d=null;if(x!==0){if(d=c.value,g!==!0||d===null){const m=p+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let S=0,M=p;S!==x;++S,M+=4)a.copy(h[S]).applyMatrix4(v,o),a.normal.toArray(d,M),d[M+3]=a.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}const Zl=256,x0=3,v0=20,mu=256,gu=16,M0=3,S0=new U,y0=new Ve;class Qr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new du(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=S0}=r,c=this._renderer;this._setSize(a);const u=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(y0));const d=new Uo(i,s,l);return d.position.copy(o),d.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=g,e.background=x,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zl,Zr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Zl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=$r(e,!1,!1),i=Math.log2(e)-x0;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$r(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=b0(),this._integrationMaterial=E0());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/gu);for(let a=0;a<=i;a++){const o=Qr.lodToRoughness(a,i);if(a>i-M0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(mu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=T0());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function b0(){return hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mu}u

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
	`)}function E0(){return hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gu}},`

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
	`)}function T0(){return hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v0}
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
	`)}function w0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){const p=f.mapping;if(p===303||p===304)if(e.has(f)){const g=e.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const x=new Oo(g.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",u),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,g=p===303||p===304,x=p===301||p===302;if(g||x){let d=t.get(f);const m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Qr(n)),d=g?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{const v=f.image;return g&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new Qr(n)),d=g?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",l),d.texture):null}}}return f}function o(f,p){return p===303?f.mapping=301:p===304&&(f.mapping=302),f}function c(f){let p=0;const g=6;for(let x=0;x<g;x++)f[x]!==void 0&&p++;return p===g}function u(f){const p=f.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function l(f){const p=f.target;p.removeEventListener("dispose",l);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function A0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ti("WebGLRenderer: "+i+" extension not supported."),s}}}function R0(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const d in g.attributes)e.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const x=r.get(g);x&&(e.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function l(g){const x=g.attributes;for(const d in x)e.update(x[d],n.ARRAY_BUFFER)}function h(g){const x=g.index,d=g.attributes.position;let m=0;if(d===void 0)return;const v=x!==null?x.count:d.count-1,S=d.count>=65535?Wc:Vc,M=new S(Math.ceil(v/3)*6,1),A=M.array;if(x!==null){const _=x.array;m=x.version;for(let b=0,R=0;b<v;b+=3){const E=_[b+0],C=_[b+1],L=_[b+2];A[R++]=E,A[R++]=C,A[R++]=C,A[R++]=L,A[R++]=L,A[R++]=E}}else{m=d.version;for(let _=0,b=0;_<v;_+=3){const R=_+0,E=_+1,C=_+2;A[b++]=R,A[b++]=E,A[b++]=E,A[b++]=C,A[b++]=C,A[b++]=R}}M.version=m;const y=r.get(g);y&&e.remove(y),r.set(g,M)}function f(g){const x=r.get(g);if(x){const d=g.index;d!==null&&x.version<d.version&&h(g)}else h(g);return r.get(g)}function p(){for(const g in s){const x=s[g].deref();x!==void 0&&c(x)}}return{get:u,update:l,getWireframeAttribute:f,dispose:p}}function C0(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*a),t.update(f,i,1)}function u(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,h*a,p),t.update(f,i,p))}function l(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let x=0;for(let d=0;d<p;d++)x+=f[d];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=l}function P0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function D0(n,e,t){const i=new WeakMap,s=new At;function r(a,o,c){const u=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=l!==void 0?l.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let R=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let S=0;p===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const y=new Float32Array(M*A*4*h),_=new kc(y,M,A,h);_.type=1015,_.needsUpdate=!0;const b=S*4;for(let E=0;E<h;E++){const C=d[E],L=m[E],D=v[E],N=M*A*4*E;for(let k=0;k<C.count;k++){const I=k*b;p===!0&&(s.fromBufferAttribute(C,k),y[N+I+0]=s.x,y[N+I+1]=s.y,y[N+I+2]=s.z,y[N+I+3]=0),g===!0&&(s.fromBufferAttribute(L,k),y[N+I+4]=s.x,y[N+I+5]=s.y,y[N+I+6]=s.z,y[N+I+7]=0),x===!0&&(s.fromBufferAttribute(D,k),y[N+I+8]=s.x,y[N+I+9]=s.y,y[N+I+10]=s.z,y[N+I+11]=D.itemSize===4?s.w:1)}}f={count:h,texture:_,size:new ue(M,A)},i.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<u.length;x++)p+=u[x];const g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",u)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function L0(n,e,t,i,s){let r=new WeakMap;function a(u){const l=s.render.frame,h=u.geometry,f=e.get(u,h);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==l&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,l))),u.isSkinnedMesh){const p=u.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return f}function o(){r=new WeakMap}function c(u){const l=u.target;l.removeEventListener("dispose",c),i.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:o}}const I0={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function N0(n,e,t,i,s,r){const a=new Qt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,u=null;const l=new Ct;l.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new dt([0,2,0,0,2,0],2));const h=new lu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new St(l,h),p=new Fo(-1,1,1,-1,0,1);let g=null,x=null,d=!1,m,v=null,S=[],M=!1,A=performance.now();this.setSize=function(y,_){a.setSize(y,_),o!==null&&o.setSize(y,_),c!==null&&c.setSize(y,_);for(let b=0;b<S.length;b++){const R=S[b];R.setSize&&R.setSize(y,_)}},this.setEffects=function(y){S=y,M=S.length>0&&S[0].isRenderPass===!0;const _=a.width,b=a.height;S.length>0&&o===null&&(o=new Qt(_,b,{type:1016,depthBuffer:!1,stencilBuffer:!1}),c=new Qt(_,b,{type:1016,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&S.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&u===null&&(u=new as(_,b),r===!0&&(u.format=1027,u.type=1020)),a.dispose(),a.depthTexture=R?u:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<S.length;E++){const C=S[E];C.setSize&&C.setSize(_,b),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(u)}},this.begin=function(y,_){if(d||y.toneMapping===0&&S.length===0)return!1;if(v=_,_!==null){const b=_.width,R=_.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return M===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=0,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=m,d=!0;const _=performance.now(),b=(_-A)/1e3;A=_;let R=a,E=o;for(let C=0;C<S.length;C++){const L=S[C];L.enabled!==!1&&(L.render(y,E,R,b),L.needsSwap!==!1&&(R=E,E=E===o?c:o))}if(g!==y.outputColorSpace||x!==y.toneMapping){g=y.outputColorSpace,x=y.toneMapping,h.defines={},pt.getTransfer(g)===Mt&&(h.defines.SRGB_TRANSFER="");const C=I0[x];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(v),y.render(f,p),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),l.dispose(),h.dispose()}}const _u=new Xt,xu=new as(1,1),vu=new Jc(1),Mu=new kc,Su=new dh,yu=new Kc,Kl=[],Jl=[],$l=new Float32Array(16),Ql=new Float32Array(9),jl=new Float32Array(4);function fs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Kl[s];if(r===void 0&&(r=new Float32Array(s),Kl[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ht(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function la(n,e){let t=Jl[e];t===void 0&&(t=new Int32Array(e),Jl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function F0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function U0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),Ht(t,e)}}function O0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),Ht(t,e)}}function B0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),Ht(t,e)}}function z0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,i))return;jl.set(i),n.uniformMatrix2fv(this.addr,!1,jl),Ht(t,i)}}function G0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,i))return;Ql.set(i),n.uniformMatrix3fv(this.addr,!1,Ql),Ht(t,i)}}function k0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,i))return;$l.set(i),n.uniformMatrix4fv(this.addr,!1,$l),Ht(t,i)}}function H0(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function V0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),Ht(t,e)}}function W0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),Ht(t,e)}}function X0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),Ht(t,e)}}function q0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Y0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),Ht(t,e)}}function Z0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),Ht(t,e)}}function K0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),Ht(t,e)}}function ca(n){return n.version===0&&(n.compareFunction=519,n.needsUpdate=!0),n}function J0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ca(xu):r=_u,t.setTexture2D(e||r,s)}function $0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Su,s)}function Q0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ca(vu):r=yu,t.setTextureCube(e||r,s)}function j0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Mu,s)}function em(n){switch(n){case 5126:return F0;case 35664:return U0;case 35665:return O0;case 35666:return B0;case 35674:return z0;case 35675:return G0;case 35676:return k0;case 5124:case 35670:return H0;case 35667:case 35671:return V0;case 35668:case 35672:return W0;case 35669:case 35673:return X0;case 5125:return q0;case 36294:return Y0;case 36295:return Z0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return j0}}function tm(n,e){n.uniform1fv(this.addr,e)}function nm(n,e){const t=fs(e,this.size,2);n.uniform2fv(this.addr,t)}function im(n,e){const t=fs(e,this.size,3);n.uniform3fv(this.addr,t)}function sm(n,e){const t=fs(e,this.size,4);n.uniform4fv(this.addr,t)}function rm(n,e){const t=fs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function am(n,e){const t=fs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function om(n,e){const t=fs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function lm(n,e){n.uniform1iv(this.addr,e)}function cm(n,e){n.uniform2iv(this.addr,e)}function um(n,e){n.uniform3iv(this.addr,e)}function hm(n,e){n.uniform4iv(this.addr,e)}function fm(n,e){n.uniform1uiv(this.addr,e)}function dm(n,e){n.uniform2uiv(this.addr,e)}function pm(n,e){n.uniform3uiv(this.addr,e)}function mm(n,e){n.uniform4uiv(this.addr,e)}function gm(n,e,t){const i=this.cache,s=e.length,r=la(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ca(xu):a=_u;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function _m(n,e,t){const i=this.cache,s=e.length,r=la(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Su,r[a])}function xm(n,e,t){const i=this.cache,s=e.length,r=la(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ca(vu):a=yu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function vm(n,e,t){const i=this.cache,s=e.length,r=la(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Mu,r[a])}function Mm(n){switch(n){case 5126:return tm;case 35664:return nm;case 35665:return im;case 35666:return sm;case 35674:return rm;case 35675:return am;case 35676:return om;case 5124:case 35670:return lm;case 35667:case 35671:return cm;case 35668:case 35672:return um;case 35669:case 35673:return hm;case 5125:return fm;case 36294:return dm;case 36295:return pm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return gm;case 35679:case 36299:case 36307:return _m;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return vm}}class Sm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=em(t.type)}}class ym{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mm(t.type)}}class bm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Ka=/(\w+)(\])?(\[|\.)?/g;function ec(n,e){n.seq.push(e),n.map[e.id]=e}function Em(n,e,t){const i=n.name,s=i.length;for(Ka.lastIndex=0;;){const r=Ka.exec(i),a=Ka.lastIndex;let o=r[1];const c=r[2]==="]",u=r[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===s){ec(t,u===void 0?new Sm(o,n,e):new ym(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new bm(o),ec(t,h)),t=h}}}class zr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Em(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function tc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Tm=37297;let wm=0;function Am(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const nc=new rt;function Rm(n){pt._getMatrix(nc,pt.workingColorSpace,n);const e=`mat3( ${nc.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case Xr:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ic(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Am(n.getShaderSource(e),o)}else return r}function Cm(n,e){const t=Rm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Pm={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function Dm(n,e){const t=Pm[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Dr=new U;function Lm(){pt.getLuminanceCoefficients(Dr);const n=Dr.x.toFixed(4),e=Dr.y.toFixed(4),t=Dr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Im(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function Nm(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Fm(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ns(n){return n!==""}function sc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function rc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Um=/^[ \t]*#include +<([\w\d./]+)>/gm;function mo(n){return n.replace(Um,Om)}function Om(n,e){const t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mo(t)}const Bm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ac(n){return n.replace(Bm,zm)}function zm(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function oc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Gm={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function km(n){return Gm[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Hm={302:"ENVMAP_MODE_REFRACTION"};function Vm(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Hm[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Wm={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function Xm(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Wm[n.combine]||"ENVMAP_BLENDING_NONE"}function qm(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=km(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=Vm(t),h=Xm(t),f=Im(t),p=Nm(r),g=s.createProgram();let x,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ns).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ns).join(`
`),d.length>0&&(d+=`
`)):(x=[oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),d=[oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?ht.tonemapping_pars_fragment:"",t.toneMapping!==0?Dm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,Cm("linearToOutputTexel",t.outputColorSpace),Lm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ns).join(`
`)),a=mo(a),a=sc(a,t),a=rc(a,t),o=mo(o),o=sc(o,t),o=rc(o,t),a=ac(a),o=ac(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",t.glslVersion===Ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=m+x+a,S=m+d+o,M=tc(s,s.VERTEX_SHADER,v),A=tc(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(E){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(A)||"",N=C.trim(),k=L.trim(),I=D.trim();let F=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,A);else{const H=ic(s,M,"vertex"),q=ic(s,A,"fragment");mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+H+`
`+q)}else N!==""?et("WebGLProgram: Program Info Log:",N):(k===""||I==="")&&(W=!1);W&&(E.diagnostics={runnable:F,programLog:N,vertexShader:{log:k,prefix:x},fragmentShader:{log:I,prefix:d}})}s.deleteShader(M),s.deleteShader(A),_=new zr(s,g),b=Fm(s,g)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,Tm)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wm++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}let Ym=0;class Zm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Km(e),t.set(e,i)),i}}class Km{constructor(e){this.id=Ym++,this.code=e,this.usedTimes=0}}function Jm(n){return n===1030||n===37490||n===36285}function $m(n,e,t,i,s,r){const a=new To,o=new Zm,c=new Set,u=[],l=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,b,R,E,C,L){const D=E.fog,N=C.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=e.get(_.envMap||k,I),W=f[_.type];let H=i.precision;_.precision!==null&&(H=i.getMaxPrecision(_.precision),H!==_.precision&&et("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));const q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ce=q!==void 0?q.length:0;let Z=0;N.morphAttributes.position!==void 0&&(Z=1),N.morphAttributes.normal!==void 0&&(Z=2),N.morphAttributes.color!==void 0&&(Z=3);let J,B,j,te;if(W){const Re=Un[W];J=Re.vertexShader,B=Re.fragmentShader}else{J=_.vertexShader,B=_.fragmentShader;const Re=o.getVertexShaderStage(_),at=o.getFragmentShaderStage(_);o.update(_,Re,at),j=Re.id,te=at.id}const re=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),Ce=C.isInstancedMesh===!0,Be=C.isBatchedMesh===!0,oe=!!_.map,Se=!!_.matcap,Ke=!!F,ie=Ke&&F.isPMREMTexture===!0,xe=!!_.aoMap,fe=!!_.lightMap,_e=!!_.bumpMap&&_.wireframe===!1,he=!!_.normalMap,ke=!!_.displacementMap,Fe=!!_.emissiveMap,Qe=!!_.metalnessMap,tt=!!_.roughnessMap,st=_.anisotropy>0,z=_.clearcoat>0,Le=_.diffuseRoughness>0,Ue=_.dispersion>0,ct=_.retroreflectivity>0,Me=_.iridescence>0,Tt=_.sheen>0,We=_.transmission>0,je=st&&!!_.anisotropyMap,P=z&&!!_.clearcoatMap,T=z&&!!_.clearcoatNormalMap,K=z&&!!_.clearcoatRoughnessMap,me=Le&&!!_.diffuseRoughnessMap,le=Me&&!!_.iridescenceMap,Te=Me&&!!_.iridescenceThicknessMap,we=Tt&&!!_.sheenColorMap,se=Tt&&!!_.sheenRoughnessMap,Q=!!_.specularMap,ve=!!_.specularColorMap,Ne=!!_.specularIntensityMap,O=We&&!!_.transmissionMap,ne=We&&!!_.thicknessMap,de=!!_.gradientMap,ye=!!_.alphaMap,Ae=_.alphaTest>0,Pe=!!_.alphaHash,Ye=!!_.extensions;let pe=0;_.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(pe=n.toneMapping);const nt=ie?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ge={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:J,fragmentShader:B,defines:_.defines,customVertexShaderID:j,customFragmentShaderID:te,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:Be,batchingColor:Be&&C._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&C.instanceColor!==null,instancingMorph:Ce&&C.morphTexture!==null,outputColorSpace:re===null?n.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:oe,matcap:Se,envMap:Ke,envMapMode:Ke&&F.mapping,envMapPMREM:ie,envMapMaxLod:ie?nt.length-1:null,envMapSize:ie?nt[0].width:null,aoMap:xe,lightMap:fe,bumpMap:_e,normalMap:he,displacementMap:ke,emissiveMap:Fe,normalMapObjectSpace:he&&_.normalMapType===1,normalMapTangentSpace:he&&_.normalMapType===0,packedNormalMap:he&&_.normalMapType===0&&Jm(_.normalMap.format),metalnessMap:Qe,roughnessMap:tt,anisotropy:st,anisotropyMap:je,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:Le,diffuseRoughnessMap:me,dispersion:Ue,retroreflection:ct,iridescence:Me,iridescenceMap:le,iridescenceThicknessMap:Te,sheen:Tt,sheenColorMap:we,sheenRoughnessMap:se,specularMap:Q,specularColorMap:ve,specularIntensityMap:Ne,transmission:We,transmissionMap:O,thicknessMap:ne,gradientMap:de,opaque:_.transparent===!1&&_.blending===1&&_.alphaToCoverage===!1,alphaMap:ye,alphaTest:Ae,alphaHash:Pe,combine:_.combine,mapUv:oe&&p(_.map.channel),aoMapUv:xe&&p(_.aoMap.channel),lightMapUv:fe&&p(_.lightMap.channel),bumpMapUv:_e&&p(_.bumpMap.channel),normalMapUv:he&&p(_.normalMap.channel),displacementMapUv:ke&&p(_.displacementMap.channel),emissiveMapUv:Fe&&p(_.emissiveMap.channel),metalnessMapUv:Qe&&p(_.metalnessMap.channel),roughnessMapUv:tt&&p(_.roughnessMap.channel),anisotropyMapUv:je&&p(_.anisotropyMap.channel),clearcoatMapUv:P&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:le&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&p(_.sheenRoughnessMap.channel),specularMapUv:Q&&p(_.specularMap.channel),specularColorMapUv:ve&&p(_.specularColorMap.channel),specularIntensityMapUv:Ne&&p(_.specularIntensityMap.channel),transmissionMapUv:O&&p(_.transmissionMap.channel),thicknessMapUv:ne&&p(_.thicknessMap.channel),alphaMapUv:ye&&p(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(he||st),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(oe||ye),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&he===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Z,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:pe,decodeVideoTexture:oe&&_.map.isVideoTexture===!0&&pt.getTransfer(_.map.colorSpace)===Mt,decodeVideoTextureEmissive:Fe&&_.emissiveMap.isVideoTexture===!0&&pt.getTransfer(_.emissiveMap.colorSpace)===Mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===2,flipSided:_.side===1,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ye&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&_.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)b.push(R),b.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(d(b,_),m(b,_)),b.push(_.customProgramCacheKey),b.join()}function d(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const b=f[_.type];let R;if(b){const E=Un[b];R=Ys.clone(E.uniforms)}else R=_.uniforms;return R}function S(_,b){let R=l.get(b);return R!==void 0?++R.usedTimes:(R=new qm(n,b,_,s),u.push(R),l.set(b,R)),R}function M(_){if(--_.usedTimes===0){const b=u.indexOf(_);u[b]=u[u.length-1],u.pop(),l.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function y(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:u,dispose:y}}function Qm(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function jm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function lc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function cc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,x,d,m){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:d,group:m},n[e]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=g,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=d,v.group=m),e++,v}function c(f,p,g,x,d,m,v){v.reversedDepth===!0&&(d=-d);const S=o(f,p,g,x,d,m);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):t.push(S)}function u(f,p,g,x,d,m){const v=o(f,p,g,x,d,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function l(f,p){t.length>1&&t.sort(f||jm),i.length>1&&i.sort(p||lc),s.length>1&&s.sort(p||lc)}function h(){for(let f=e,p=n.length;f<p;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:u,finish:h,sort:l}}function eg(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new cc,n.set(i,[a])):s>=r.length?(a=new cc,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function tg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ve};break;case"SpotLight":t={position:new U,direction:new U,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function ng(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let ig=0;function sg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rg(n){const e=new tg,t=ng(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new $e,a=new $e;function o(u){let l=0,h=0,f=0,p=0,g=0,x=0,d=0,m=0,v=0,S=0,M=0,A=0,y=0,_=0,b=0,R=0;u.sort(sg);for(let C=0,L=u.length;C<L;C++){const D=u[C],N=D.color,k=D.intensity,I=D.distance;let F=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===1030?F=D.shadow.map.texture:F=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)l+=N.r*k,h+=N.g*k,f+=N.b*k;else if(D.isSunLight){const W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const H=D.shadow,q=t.get(D);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[g]=q,i.sunShadowMap[g]=F;const ce=H.getViewportCount();for(let Z=0;Z<ce;Z++)i.sunShadowMatrix[x+Z]=H.getMatrix(Z),i.sunShadowCascade[x+Z]=H._cascadeData[Z];x+=ce,g++}i.sun[p]=W,p++}else if(D.isDirectionalLight){const W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const H=D.shadow,q=t.get(D);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=D.shadow.matrix,A++}i.directional[d]=W,d++}else if(D.isSpotLight){const W=e.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(N).multiplyScalar(k),W.distance=I,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,i.spot[v]=W;const H=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,H.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[v]=H.matrix,D.castShadow){const q=t.get(D);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=F,_++}v++}else if(D.isRectAreaLight){const W=e.get(D);W.color.copy(N).multiplyScalar(k),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),i.rectArea[S]=W,S++}else if(D.isPointLight){const W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){const H=D.shadow,q=t.get(D);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,q.shadowCameraNear=H.camera.near,q.shadowCameraFar=H.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=D.shadow.matrix,y++}i.point[m]=W,m++}else if(D.isHemisphereLight){const W=e.get(D);W.skyColor.copy(D.color).multiplyScalar(k),W.groundColor.copy(D.groundColor).multiplyScalar(k),i.hemi[M]=W,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=h,i.ambient[2]=f;const E=i.hash;(E.sunLength!==p||E.directionalLength!==d||E.pointLength!==m||E.spotLength!==v||E.rectAreaLength!==S||E.hemiLength!==M||E.numSunShadows!==g||E.numDirectionalShadows!==A||E.numPointShadows!==y||E.numSpotShadows!==_||E.numSpotMaps!==b)&&(i.sun.length=p,i.directional.length=d,i.spot.length=v,i.rectArea.length=S,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-R,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=R,E.sunLength=p,E.directionalLength=d,E.pointLength=m,E.spotLength=v,E.rectAreaLength=S,E.hemiLength=M,E.numSunShadows=g,E.numDirectionalShadows=A,E.numPointShadows=y,E.numSpotShadows=_,E.numSpotMaps=b,i.version=ig++)}function c(u,l){let h=0,f=0,p=0,g=0,x=0,d=0;const m=l.matrixWorldInverse;for(let v=0,S=u.length;v<S;v++){const M=u[v];if(M.isSunLight){const A=i.sun[h];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),h++}else if(M.isDirectionalLight){const A=i.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(M.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const A=i.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const A=i.point[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const A=i.hemi[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),d++}}}return{setup:o,setupView:c,state:i}}function uc(n){const e=new rg(n),t=[],i=[],s=[];function r(h){l.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function u(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o}}function ag(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new uc(n),e.set(s,[o])):r>=a.length?(o=new uc(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lg=`uniform sampler2D shadow_pass;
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
}`,cg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ug=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],hc=new $e,Rs=new U,Ja=new U;function hg(n,e,t){let i=new Vs;const s=new ue,r=new ue,a=new At,o=new pf,c=new mf,u={},l=t.maxTextureSize,h={0:1,1:0,2:2},f=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:og,fragmentShader:lg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ct;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new St(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(y,_,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||y.length===0)return;this.type===2&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const R=n.getRenderTarget(),E=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(0),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=m!==this.type;D&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(k=>k.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,k=y.length;N<k;N++){const I=y[N],F=I.shadow;if(F===void 0){et("WebGLShadowMap:",I,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const W=F.getFrameExtents();s.multiply(W),r.copy(F.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/W.x),s.x=r.x*W.x,F.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/W.y),s.y=r.y*W.y,F.mapSize.y=r.y));const H=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=H,F.map===null||D===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===3){if(I.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Qt(s.x,s.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),F.map.texture.name=I.name+".shadowMap",F.map.depthTexture=new as(s.x,s.y,1015),F.map.depthTexture.name=I.name+".shadowMapDepth",F.map.depthTexture.format=1026,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=1003,F.map.depthTexture.magFilter=1003}else I.isPointLight?(F.map=new Oo(s.x),F.map.depthTexture=new Jc(s.x,1014)):(F.map=new Qt(s.x,s.y),F.map.depthTexture=new as(s.x,s.y,1014)),F.map.depthTexture.name=I.name+".shadowMap",F.map.depthTexture.format=1026,this.type===1?(F.map.depthTexture.compareFunction=H?518:515,F.map.depthTexture.minFilter=1006,F.map.depthTexture.magFilter=1006):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=1003,F.map.depthTexture.magFilter=1003);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);const q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();I.isPointLight!==!0&&F.updateMatrices(I,b);const ce=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let Z=0;Z<q;Z++){const J=F.getCamera(Z);if(I.isPointLight){const B=F.camera,j=F.matrix,te=I.distance||B.far;te!==B.far&&(B.far=te,B.updateProjectionMatrix()),Rs.setFromMatrixPosition(I.matrixWorld),B.position.copy(Rs),Ja.copy(B.position),Ja.add(cg[Z]),B.up.copy(ug[Z]),B.lookAt(Ja),B.updateMatrixWorld(),j.makeTranslation(-Rs.x,-Rs.y,-Rs.z),hc.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),F._frustum.setFromProjectionMatrix(hc,B.coordinateSystem,B.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,Z),n.clear();else{Z===0&&(n.setRenderTarget(F.map),n.clear());const B=F.getViewport(Z);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),L.viewport(a)}i=F.getFrustum(Z),M(_,b,J,I,ce,this.type)}F.isPointLightShadow!==!0&&this.type===3&&v(F,b),F.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(R,E,C)};function v(y,_){const b=e.update(x);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new Qt(s.x,s.y,{format:1030,type:1016}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(_,null,b,f,x,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(_,null,b,p,x,null)}function S(y,_,b,R){let E=null;const C=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)E=C;else if(E=b.isPointLight===!0?c:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const L=E.uuid,D=_.uuid;let N=u[L];N===void 0&&(N={},u[L]=N);let k=N[D];k===void 0&&(k=E.clone(),N[D]=k,_.addEventListener("dispose",A)),E=k}if(E.visible=_.visible,E.wireframe=_.wireframe,R===3?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:h[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const L=n.properties.get(E);L.light=b}return E}function M(y,_,b,R,E,C){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&C===3)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);const N=e.update(y),k=y.material;if(Array.isArray(k)){const I=N.groups;for(let F=0,W=I.length;F<W;F++){const H=I[F],q=k[H.materialIndex];if(q&&q.visible){const ce=S(y,q,R,C);y.onBeforeShadow(n,y,_,b,N,ce,H),n.renderBufferDirect(b,null,N,ce,y,H),y.onAfterShadow(n,y,_,b,N,ce,H)}}}else if(k.visible){const I=S(y,k,R,C);y.onBeforeShadow(n,y,_,b,N,I,null),n.renderBufferDirect(b,null,N,I,y,null),y.onAfterShadow(n,y,_,b,N,I,null)}}const D=y.children;for(let N=0,k=D.length;N<k;N++)M(D[N],_,b,R,E,C)}function A(y){y.target.removeEventListener("dispose",A);for(const b in u){const R=u[b],E=y.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function fg(n,e){function t(){let O=!1;const ne=new At;let de=null;const ye=new At(0,0,0,0);return{setMask:function(Ae){de!==Ae&&!O&&(n.colorMask(Ae,Ae,Ae,Ae),de=Ae)},setLocked:function(Ae){O=Ae},setClear:function(Ae,Pe,Ye,pe,nt){nt===!0&&(Ae*=pe,Pe*=pe,Ye*=pe),ne.set(Ae,Pe,Ye,pe),ye.equals(ne)===!1&&(n.clearColor(Ae,Pe,Ye,pe),ye.copy(ne))},reset:function(){O=!1,de=null,ye.set(-1,0,0,0)}}}function i(){let O=!1,ne=!1,de=null,ye=null,Ae=null;return{setReversed:function(Pe){if(ne!==Pe){const Ye=e.get("EXT_clip_control");Pe?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),ne=Pe;const pe=Ae;Ae=null,this.setClear(pe)}},getReversed:function(){return ne},setTest:function(Pe){Pe?ae(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(Pe){de!==Pe&&!O&&(n.depthMask(Pe),de=Pe)},setFunc:function(Pe){if(ne&&(Pe=qu[Pe]),ye!==Pe){switch(Pe){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=Pe}},setLocked:function(Pe){O=Pe},setClear:function(Pe){Ae!==Pe&&(Ae=Pe,ne&&(Pe=1-Pe),n.clearDepth(Pe))},reset:function(){O=!1,de=null,ye=null,Ae=null,ne=!1}}}function s(){let O=!1,ne=null,de=null,ye=null,Ae=null,Pe=null,Ye=null,pe=null,nt=null;return{setTest:function(Ge){O||(Ge?ae(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(Ge){ne!==Ge&&!O&&(n.stencilMask(Ge),ne=Ge)},setFunc:function(Ge,Re,at){(de!==Ge||ye!==Re||Ae!==at)&&(n.stencilFunc(Ge,Re,at),de=Ge,ye=Re,Ae=at)},setOp:function(Ge,Re,at){(Pe!==Ge||Ye!==Re||pe!==at)&&(n.stencilOp(Ge,Re,at),Pe=Ge,Ye=Re,pe=at)},setLocked:function(Ge){O=Ge},setClear:function(Ge){nt!==Ge&&(n.clearStencil(Ge),nt=Ge)},reset:function(){O=!1,ne=null,de=null,ye=null,Ae=null,Pe=null,Ye=null,pe=null,nt=null}}}const r=new t,a=new i,o=new s;let c={};const u=new WeakMap;let l={},h={},f={},p=new WeakMap,g=[],x=null,d=!1,m=null,v=null,S=null,M=null,A=null,y=null,_=null,b=new Ve(0,0,0),R=0,E=!1,C=null,L=null,D=null,N=null,k=null;const I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,W=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=W>=2);let q=null,ce={};const Z=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),B=new At().fromArray(Z),j=new At().fromArray(J);function te(O,ne,de,ye){const Ae=new Uint8Array(4),Pe=n.createTexture();n.bindTexture(O,Pe),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<de;Ye++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(ne+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return Pe}const re={};re[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),re[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),re[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(n.DEPTH_TEST),a.setFunc(3),he(!1),ke(1),ae(n.CULL_FACE),fe(0);function ae(O){l[O]!==!0&&(n.enable(O),l[O]=!0)}function Ce(O){l[O]!==!1&&(n.disable(O),l[O]=!1)}function Be(O,ne){return O===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===ne&&f[n.READ_FRAMEBUFFER]===ne?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ne),f[n.DRAW_FRAMEBUFFER]=ne,f[n.READ_FRAMEBUFFER]=ne,!0):f[O]===ne?!1:(n.bindFramebuffer(O,ne),f[O]=ne,!0)}function oe(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),f[O]||null}function Se(O,ne){let de=g,ye=!1;if(O){de=p.get(ne),de===void 0&&(de=[],p.set(ne,de));const Ae=O.textures;if(de.length!==Ae.length||de[0]!==n.COLOR_ATTACHMENT0){for(let Pe=0,Ye=Ae.length;Pe<Ye;Pe++)de[Pe]=n.COLOR_ATTACHMENT0+Pe;de.length=Ae.length,ye=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,ye=!0);ye&&n.drawBuffers(de)}function Ke(O){return x!==O?(n.useProgram(O),x=O,!0):!1}const ie={100:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};ie[103]=n.MIN,ie[104]=n.MAX;const xe={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,204:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,205:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function fe(O,ne,de,ye,Ae,Pe,Ye,pe,nt,Ge){if(O===0){d===!0&&(Ce(n.BLEND),d=!1);return}if(d===!1&&(ae(n.BLEND),d=!0),O!==5){if(O!==m||Ge!==E){if((v!==100||A!==100)&&(n.blendEquation(n.FUNC_ADD),v=100,A=100),Ge)switch(O){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:mt("WebGLState: Invalid blending: ",O);break}else switch(O){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case 3:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",O);break}S=null,M=null,y=null,_=null,b.set(0,0,0),R=0,m=O,E=Ge}return}Ae=Ae||ne,Pe=Pe||de,Ye=Ye||ye,(ne!==v||Ae!==A)&&(n.blendEquationSeparate(ie[ne],ie[Ae]),v=ne,A=Ae),(de!==S||ye!==M||Pe!==y||Ye!==_)&&(n.blendFuncSeparate(xe[de],xe[ye],xe[Pe],xe[Ye]),S=de,M=ye,y=Pe,_=Ye),(pe.equals(b)===!1||nt!==R)&&(n.blendColor(pe.r,pe.g,pe.b,nt),b.copy(pe),R=nt),m=O,E=!1}function _e(O,ne){O.side===2?Ce(n.CULL_FACE):ae(n.CULL_FACE);let de=O.side===1;ne&&(de=!de),he(de),O.blending===1&&O.transparent===!1?fe(0):fe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const ye=O.stencilWrite;o.setTest(ye),ye&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Qe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(O){C!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),C=O)}function ke(O){O!==0?(ae(n.CULL_FACE),O!==L&&(O===1?n.cullFace(n.BACK):O===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),L=O}function Fe(O){O!==D&&(F&&n.lineWidth(O),D=O)}function Qe(O,ne,de){O?(ae(n.POLYGON_OFFSET_FILL),(N!==ne||k!==de)&&(N=ne,k=de,a.getReversed()&&(ne=-ne,de=-de),n.polygonOffset(ne,de))):Ce(n.POLYGON_OFFSET_FILL)}function tt(O){O?ae(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function st(O){O===void 0&&(O=n.TEXTURE0+I-1),q!==O&&(n.activeTexture(O),q=O)}function z(O,ne,de){de===void 0&&(q===null?de=n.TEXTURE0+I-1:de=q);let ye=ce[de];ye===void 0&&(ye={type:void 0,texture:void 0},ce[de]=ye),(ye.type!==O||ye.texture!==ne)&&(q!==de&&(n.activeTexture(de),q=de),n.bindTexture(O,ne||re[O]),ye.type=O,ye.texture=ne)}function Le(){const O=ce[q];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ue(){try{n.compressedTexImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function ct(){try{n.compressedTexImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function Me(){try{n.texSubImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function Tt(){try{n.texSubImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function We(){try{n.compressedTexSubImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function je(){try{n.compressedTexSubImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function P(){try{n.texStorage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function T(){try{n.texStorage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function K(){try{n.texImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function me(){try{n.texImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function le(O){return h[O]!==void 0?h[O]:n.getParameter(O)}function Te(O,ne){h[O]!==ne&&(n.pixelStorei(O,ne),h[O]=ne)}function we(O){B.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),B.copy(O))}function se(O){j.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),j.copy(O))}function Q(O,ne){let de=u.get(ne);de===void 0&&(de=new WeakMap,u.set(ne,de));let ye=de.get(O);ye===void 0&&(ye=n.getUniformBlockIndex(ne,O.name),n.uniformBlockBinding(ne,ye,ye),de.set(O,ye))}function ve(O,ne,de){const Ae=u.get(ne).get(O);c[Ae]!==de&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ae,de),c[Ae]=de)}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),l={},h={},q=null,ce={},f={},c={},p=new WeakMap,g=[],x=null,d=!1,m=null,v=null,S=null,M=null,A=null,y=null,_=null,b=new Ve(0,0,0),R=0,E=!1,C=null,L=null,D=null,N=null,k=null,B.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:Ce,bindFramebuffer:Be,getBoundFramebuffer:oe,drawBuffers:Se,useProgram:Ke,setBlending:fe,setMaterial:_e,setFlipSided:he,setCullFace:ke,setLineWidth:Fe,setPolygonOffset:Qe,setScissorTest:tt,activeTexture:st,bindTexture:z,unbindTexture:Le,compressedTexImage2D:Ue,compressedTexImage3D:ct,texImage2D:K,texImage3D:me,pixelStorei:Te,getParameter:le,updateUBOMapping:Q,uniformBlockBinding:ve,texStorage2D:P,texStorage3D:T,texSubImage2D:Me,texSubImage3D:Tt,compressedTexSubImage2D:We,compressedTexSubImage3D:je,scissor:we,viewport:se,reset:Ne}}function dg(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ue,l=new WeakMap,h=new Set;let f;const p=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return d?new OffscreenCanvas(P,T):qr("canvas")}function v(P,T,K){let me=1;const le=je(P);if((le.width>K||le.height>K)&&(me=K/Math.max(le.width,le.height)),me<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Te=Math.floor(me*le.width),we=Math.floor(me*le.height);f===void 0&&(f=m(Te,we));const se=T?m(Te,we):f;return se.width=Te,se.height=we,se.getContext("2d").drawImage(P,0,0,Te,we),et("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Te+"x"+we+")."),se}else return"data"in P&&et("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function S(P){return P.type===1015&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){n.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(P,T,K,me,le,Te=!1){if(P!==null){if(n[P]!==void 0)return n[P];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let we;me&&(we=e.get("EXT_texture_norm16"),we||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=T;if(T===n.RED&&(K===n.FLOAT&&(se=n.R32F),K===n.HALF_FLOAT&&(se=n.R16F),K===n.UNSIGNED_BYTE&&(se=n.R8),K===n.UNSIGNED_SHORT&&we&&(se=we.R16_EXT),K===n.SHORT&&we&&(se=we.R16_SNORM_EXT)),T===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(se=n.R8UI),K===n.UNSIGNED_SHORT&&(se=n.R16UI),K===n.UNSIGNED_INT&&(se=n.R32UI),K===n.BYTE&&(se=n.R8I),K===n.SHORT&&(se=n.R16I),K===n.INT&&(se=n.R32I)),T===n.RG&&(K===n.FLOAT&&(se=n.RG32F),K===n.HALF_FLOAT&&(se=n.RG16F),K===n.UNSIGNED_BYTE&&(se=n.RG8),K===n.UNSIGNED_SHORT&&we&&(se=we.RG16_EXT),K===n.SHORT&&we&&(se=we.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(se=n.RG8UI),K===n.UNSIGNED_SHORT&&(se=n.RG16UI),K===n.UNSIGNED_INT&&(se=n.RG32UI),K===n.BYTE&&(se=n.RG8I),K===n.SHORT&&(se=n.RG16I),K===n.INT&&(se=n.RG32I)),T===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(se=n.RGB8UI),K===n.UNSIGNED_SHORT&&(se=n.RGB16UI),K===n.UNSIGNED_INT&&(se=n.RGB32UI),K===n.BYTE&&(se=n.RGB8I),K===n.SHORT&&(se=n.RGB16I),K===n.INT&&(se=n.RGB32I)),T===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),K===n.UNSIGNED_INT&&(se=n.RGBA32UI),K===n.BYTE&&(se=n.RGBA8I),K===n.SHORT&&(se=n.RGBA16I),K===n.INT&&(se=n.RGBA32I)),T===n.RGB&&(K===n.UNSIGNED_SHORT&&we&&(se=we.RGB16_EXT),K===n.SHORT&&we&&(se=we.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),T===n.RGBA){const Q=Te?Xr:pt.getTransfer(le);K===n.FLOAT&&(se=n.RGBA32F),K===n.HALF_FLOAT&&(se=n.RGBA16F),K===n.UNSIGNED_BYTE&&(se=Q===Mt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&we&&(se=we.RGBA16_EXT),K===n.SHORT&&we&&(se=we.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(P,T){let K;return P?T===null||T===1014||T===1020?K=n.DEPTH24_STENCIL8:T===1015?K=n.DEPTH32F_STENCIL8:T===1012&&(K=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===1014||T===1020?K=n.DEPTH_COMPONENT24:T===1015?K=n.DEPTH_COMPONENT32F:T===1012&&(K=n.DEPTH_COMPONENT16),K}function b(P,T){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==1003&&P.minFilter!==1006?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function R(P){const T=new WeakRef(P);i.get(P).__ref=T,g.add(T),x.register(P,T,T)}function E(P){const T=i.get(P).__ref;T!==void 0&&(g.delete(T),x.unregister(T))}function C(P){D(P.target)}function L(P){N(P.target)}function D(P){P.removeEventListener("dispose",C),E(P),I(P),P.isVideoTexture&&l.delete(P),P.isHTMLTexture&&h.delete(P)}function N(P){P.removeEventListener("dispose",L),E(P),W(P)}function k(){for(const P of g){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):D(T))}g.clear(),h.clear()}function I(P){const T=i.get(P);if(T.__webglInit===void 0)return;const K=P.source,me=p.get(K);if(me){const le=me[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&F(P),Object.keys(me).length===0&&p.delete(K)}i.remove(P)}function F(P){const T=i.get(P);n.deleteTexture(T.__webglTexture);const K=P.source,me=p.get(K);delete me[T.__cacheKey],a.memory.textures--}function W(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const K=P.depthTexture;if(K&&K.renderTarget===P&&D(K),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let Te=0;Te<T.__webglFramebuffer[le].length;Te++)n.deleteFramebuffer(T.__webglFramebuffer[le][Te]);else n.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)n.deleteFramebuffer(T.__webglFramebuffer[le]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const me=P.textures;for(let le=0,Te=me.length;le<Te;le++){const we=i.get(me[le]);we.__webglTexture&&(n.deleteTexture(we.__webglTexture),a.memory.textures--),i.remove(me[le])}i.remove(P)}let H=0;function q(){H=0}function ce(){return H}function Z(P){H=P}function J(){const P=H;return P>=s.maxTextures&&et("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,P}function B(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function j(P,T){const K=i.get(P);if(P.isVideoTexture&&Tt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){const me=P.image;if(me===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(K,P,T);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+T)}function te(P,T){const K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){fe(K,P,T);return}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+T)}function re(P,T){const K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){fe(K,P,T);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+T)}function ae(P,T){const K=i.get(P);if(P.version>0&&K.__version!==P.version){_e(K,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+T)}const Ce={1e3:n.REPEAT,1001:n.CLAMP_TO_EDGE,1002:n.MIRRORED_REPEAT},Be={1003:n.NEAREST,1004:n.NEAREST_MIPMAP_NEAREST,1005:n.NEAREST_MIPMAP_LINEAR,1006:n.LINEAR,1007:n.LINEAR_MIPMAP_NEAREST,1008:n.LINEAR_MIPMAP_LINEAR},oe={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function Se(P,T){let K=T.magFilter,me=T.minFilter;if(T.type===1015&&T.format!==1026&&T.format!==1027&&e.has("OES_texture_float_linear")===!1&&((K!==1003||me!==1003&&me!==1004)&&ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=1003,me=me!==1003&&me!==1006&&T.mipmaps.length>0?1004:1003),n.texParameteri(P,n.TEXTURE_WRAP_S,Ce[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Ce[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Ce[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Be[K]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Be[me]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,oe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===1003||T.minFilter!==1005&&T.minFilter!==1008||T.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const le=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ke(P,T){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",C),R(T));const me=T.source;let le=p.get(me);le===void 0&&(le={},p.set(me,le));const Te=B(T);if(Te!==P.__cacheKey){le[Te]===void 0&&(le[Te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),le[Te].usedTimes++;const we=le[P.__cacheKey];we!==void 0&&(le[P.__cacheKey].usedTimes--,we.usedTimes===0&&F(T)),P.__cacheKey=Te,P.__webglTexture=le[Te].texture}return K}function ie(P,T,K){return Math.floor(Math.floor(P/K)/T)}function xe(P,T,K,me){const Te=P.updateRanges;if(Te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,K,me,T.data);else{Te.sort((Ne,O)=>Ne.start-O.start);let we=0;for(let Ne=1;Ne<Te.length;Ne++){const O=Te[we],ne=Te[Ne],de=O.start+O.count,ye=ie(ne.start,T.width,4),Ae=ie(O.start,T.width,4);ne.start<=de+1&&ye===Ae&&ie(ne.start+ne.count-1,T.width,4)===ye?O.count=Math.max(O.count,ne.start+ne.count-O.start):(++we,Te[we]=ne)}Te.length=we+1;const se=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Ne=0,O=Te.length;Ne<O;Ne++){const ne=Te[Ne],de=Math.floor(ne.start/4),ye=Math.ceil(ne.count/4),Ae=de%T.width,Pe=Math.floor(de/T.width),Ye=ye,pe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(n.TEXTURE_2D,0,Ae,Pe,Ye,pe,K,me,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function fe(P,T,K){let me=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(me=n.TEXTURE_3D);const le=Ke(P,T),Te=T.source;t.bindTexture(me,P.__webglTexture,n.TEXTURE0+K);const we=i.get(Te);if(Te.version!==we.__version||le===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const pe=pt.getPrimaries(pt.workingColorSpace),nt=T.colorSpace===fi?null:pt.getPrimaries(T.colorSpace),Ge=T.colorSpace===fi||pe===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=v(T.image,!1,s.maxTextureSize);Q=We(T,Q);const ve=r.convert(T.format,T.colorSpace),Ne=r.convert(T.type);let O=y(T.internalFormat,ve,Ne,T.normalized,T.colorSpace,T.isVideoTexture);Se(me,T);let ne;const de=T.mipmaps,ye=T.isVideoTexture!==!0,Ae=we.__version===void 0||le===!0,Pe=Te.dataReady,Ye=b(T,Q);if(T.isDepthTexture)O=_(T.format===1027,T.type),Ae&&(ye?t.texStorage2D(n.TEXTURE_2D,1,O,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,O,Q.width,Q.height,0,ve,Ne,null));else if(T.isDataTexture)if(de.length>0){ye&&Ae&&t.texStorage2D(n.TEXTURE_2D,Ye,O,de[0].width,de[0].height);for(let pe=0,nt=de.length;pe<nt;pe++)ne=de[pe],ye?Pe&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ne.width,ne.height,ve,Ne,ne.data):t.texImage2D(n.TEXTURE_2D,pe,O,ne.width,ne.height,0,ve,Ne,ne.data);T.generateMipmaps=!1}else ye?(Ae&&t.texStorage2D(n.TEXTURE_2D,Ye,O,Q.width,Q.height),Pe&&xe(T,Q,ve,Ne)):t.texImage2D(n.TEXTURE_2D,0,O,Q.width,Q.height,0,ve,Ne,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ye&&Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,O,de[0].width,de[0].height,Q.depth);for(let pe=0,nt=de.length;pe<nt;pe++)if(ne=de[pe],T.format!==1023)if(ve!==null)if(ye){if(Pe)if(T.layerUpdates.size>0){const Ge=Wl(ne.width,ne.height,T.format,T.type);for(const Re of T.layerUpdates){const at=ne.data.subarray(Re*Ge/ne.data.BYTES_PER_ELEMENT,(Re+1)*Ge/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,Re,ne.width,ne.height,1,ve,at)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,ne.width,ne.height,Q.depth,ve,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,O,ne.width,ne.height,Q.depth,0,ne.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,ne.width,ne.height,Q.depth,ve,Ne,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,O,ne.width,ne.height,Q.depth,0,ve,Ne,ne.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ye&&Ae&&t.texStorage2D(n.TEXTURE_2D,Ye,O,de[0].width,de[0].height);for(let pe=0,nt=de.length;pe<nt;pe++)ne=de[pe],T.format!==1023?ve!==null?ye?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,ne.width,ne.height,ve,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,O,ne.width,ne.height,0,ne.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Pe&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ne.width,ne.height,ve,Ne,ne.data):t.texImage2D(n.TEXTURE_2D,pe,O,ne.width,ne.height,0,ve,Ne,ne.data)}else if(T.isDataArrayTexture)if(ye){if(Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,O,Q.width,Q.height,Q.depth),Pe)if(T.layerUpdates.size>0){const pe=Wl(Q.width,Q.height,T.format,T.type);for(const nt of T.layerUpdates){const Ge=Q.data.subarray(nt*pe/Q.data.BYTES_PER_ELEMENT,(nt+1)*pe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,Q.width,Q.height,1,ve,Ne,Ge)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ve,Ne,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,O,Q.width,Q.height,Q.depth,0,ve,Ne,Q.data);else if(T.isData3DTexture)ye?(Ae&&t.texStorage3D(n.TEXTURE_3D,Ye,O,Q.width,Q.height,Q.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ve,Ne,Q.data)):t.texImage3D(n.TEXTURE_3D,0,O,Q.width,Q.height,Q.depth,0,ve,Ne,Q.data);else if(T.isFramebufferTexture){if(Ae)if(ye)t.texStorage2D(n.TEXTURE_2D,Ye,O,Q.width,Q.height);else{let pe=Q.width,nt=Q.height;for(let Ge=0;Ge<Ye;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,O,pe,nt,0,ve,Ne,null),pe>>=1,nt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const pe=n.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==pe){pe.appendChild(Q),h.add(T),pe.onpaint=at=>{const Rt=at.changedElements;for(const qt of h)Rt.includes(qt.image)&&(qt.needsUpdate=!0)},pe.requestPaint();return}let nt;try{nt=pe.getElementImageDefaultSize(Q)}catch(at){if(at.name!=="InvalidStateError")throw at;pe.requestPaint();return}const Ge=Math.ceil(nt.width),Re=Math.ceil(nt.height);if(Ge===0||Re===0)return;(Ae||P.__width!==Ge||P.__height!==Re)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ge,Re,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Ge,P.__height=Re),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Ge,height:Re}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(ye&&Ae){const pe=je(de[0]);t.texStorage2D(n.TEXTURE_2D,Ye,O,pe.width,pe.height)}for(let pe=0,nt=de.length;pe<nt;pe++)ne=de[pe],ye?Pe&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ve,Ne,ne):t.texImage2D(n.TEXTURE_2D,pe,O,ve,Ne,ne);T.generateMipmaps=!1}else if(ye){if(Ae){const pe=je(Q);t.texStorage2D(n.TEXTURE_2D,Ye,O,pe.width,pe.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Ne,Q)}else t.texImage2D(n.TEXTURE_2D,0,O,ve,Ne,Q);S(T)&&T.mipmapsAutoUpdate===!0&&M(me),we.__version=Te.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function _e(P,T,K){if(T.image.length!==6)return;const me=Ke(P,T),le=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+K);const Te=i.get(le);if(le.version!==Te.__version||me===!0){t.activeTexture(n.TEXTURE0+K);const we=pt.getPrimaries(pt.workingColorSpace),se=T.colorSpace===fi?null:pt.getPrimaries(T.colorSpace),Q=T.colorSpace===fi||we===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const ve=T.isCompressedTexture||T.image[0].isCompressedTexture,Ne=T.image[0]&&T.image[0].isDataTexture,O=[];for(let Re=0;Re<6;Re++)!ve&&!Ne?O[Re]=v(T.image[Re],!0,s.maxCubemapSize):O[Re]=Ne?T.image[Re].image:T.image[Re],O[Re]=We(T,O[Re]);const ne=O[0],de=r.convert(T.format,T.colorSpace),ye=r.convert(T.type);let Ae=y(T.internalFormat,de,ye,T.normalized,T.colorSpace);const Pe=T.isVideoTexture!==!0,Ye=Te.__version===void 0||me===!0,pe=le.dataReady;let nt=b(T,ne);Se(n.TEXTURE_CUBE_MAP,T);let Ge;if(T.isDepthTexture){if(Ae=_(T.format===1027,T.type),Ye)if(Pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ae,ne.width,ne.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ae,ne.width,ne.height,0,de,ye,null)}else if(ve){Pe&&Ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,nt,Ae,ne.width,ne.height);for(let Re=0;Re<6;Re++){Ge=O[Re].mipmaps;for(let at=0;at<Ge.length;at++){const Rt=Ge[at];T.format!==1023?de!==null?Pe?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,at,0,0,Rt.width,Rt.height,de,Rt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,at,Ae,Rt.width,Rt.height,0,Rt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,at,0,0,Rt.width,Rt.height,de,ye,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,at,Ae,Rt.width,Rt.height,0,de,ye,Rt.data)}}}else{if(Ge=T.mipmaps,Pe&&Ye){Ge.length>0&&nt++;const Re=je(O[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,nt,Ae,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Ne){Pe?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,O[Re].width,O[Re].height,de,ye,O[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ae,O[Re].width,O[Re].height,0,de,ye,O[Re].data);for(let at=0;at<Ge.length;at++){const qt=Ge[at].image[Re].image;Pe?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,at+1,0,0,qt.width,qt.height,de,ye,qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,at+1,Ae,qt.width,qt.height,0,de,ye,qt.data)}}else{Pe?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,de,ye,O[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ae,de,ye,O[Re]);for(let at=0;at<Ge.length;at++){const Rt=Ge[at];Pe?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,at+1,0,0,de,ye,Rt.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,at+1,Ae,de,ye,Rt.image[Re])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Te.__version=le.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function he(P,T,K,me,le,Te){const we=r.convert(K.format,K.colorSpace),se=r.convert(K.type),Q=y(K.internalFormat,we,se,K.normalized,K.colorSpace),ve=i.get(T),Ne=i.get(K);if(Ne.__renderTarget=T,!ve.__hasExternalTextures){const O=Math.max(1,T.width>>Te),ne=Math.max(1,T.height>>Te);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,Te,Q,O,ne,T.depth,0,we,se,null):t.texImage2D(le,Te,Q,O,ne,0,we,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Me(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,le,Ne.__webglTexture,0,ct(T)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,le,Ne.__webglTexture,Te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(P,T,K){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){const me=T.depthTexture,le=me&&me.isDepthTexture?me.type:null,Te=_(T.stencilBuffer,le),we=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Me(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(T),Te,T.width,T.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(T),Te,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Te,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,P)}else{const me=T.textures;for(let le=0;le<me.length;le++){const Te=me[le],we=r.convert(Te.format,Te.colorSpace),se=r.convert(Te.type),Q=y(Te.internalFormat,we,se,Te.normalized,Te.colorSpace);Me(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(T),Q,T.width,T.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(T),Q,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Q,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(P,T,K){const me=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=i.get(T.depthTexture);le.__renderTarget=T;const Te=me?T.depthTexture.image[0]:T.depthTexture.image;(!le.__webglTexture||Te.width!==T.width||Te.height!==T.height)&&(Te.width=T.width,Te.height=T.height,T.depthTexture.needsUpdate=!0),me?ae(T.depthTexture,0):j(T.depthTexture,0);const we=le.__webglTexture,se=ct(T),Q=me?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,ve=T.depthTexture.format===1027?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===1026)Me(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,Q,we,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,ve,Q,we,0);else if(T.depthTexture.format===1027)Me(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,Q,we,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,ve,Q,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(P){const T=i.get(P),K=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const me=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),me){const le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,me.removeEventListener("dispose",le)};me.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=me}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let me=0;me<6;me++)Fe(T.__webglFramebuffer[me],P,me);else P.texture.mipmaps.length>0?Fe(T.__webglFramebuffer[0],P,0):Fe(T.__webglFramebuffer,P,0);else if(K){T.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[me]),T.__webglDepthbuffer[me]===void 0)T.__webglDepthbuffer[me]=n.createRenderbuffer(),ke(T.__webglDepthbuffer[me],P,!1);else{const le=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,Te)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ke(T.__webglDepthbuffer,P,!1);else{const le=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,Te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(P,T,K){const me=i.get(P);T!==void 0&&he(me.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Qe(P)}function st(P){const T=P.texture,K=i.get(P),me=i.get(T);P.addEventListener("dispose",L),R(P);const le=P.textures,Te=P.isWebGLCubeRenderTarget===!0,we=le.length>1;if(we||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=T.version,a.memory.textures++),Te){K.__webglFramebuffer=[];for(let se=0;se<6;se++)if(T.mipmaps.length>0){K.__webglFramebuffer[se]=[];for(let Q=0;Q<T.mipmaps.length;Q++)K.__webglFramebuffer[se][Q]=n.createFramebuffer()}else K.__webglFramebuffer[se]=n.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let se=0;se<T.mipmaps.length;se++)K.__webglFramebuffer[se]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(we)for(let se=0,Q=le.length;se<Q;se++){const ve=i.get(le[se]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&Me(P)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let se=0;se<le.length;se++){const Q=le[se];K.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[se]);const ve=r.convert(Q.format,Q.colorSpace),Ne=r.convert(Q.type),O=y(Q.internalFormat,ve,Ne,Q.normalized,Q.colorSpace,P.isXRRenderTarget===!0),ne=ct(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,O,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,K.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(K.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Te){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),Se(n.TEXTURE_CUBE_MAP,T);for(let se=0;se<6;se++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)he(K.__webglFramebuffer[se][Q],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Q);else he(K.__webglFramebuffer[se],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);S(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(we){for(let se=0,Q=le.length;se<Q;se++){const ve=le[se],Ne=i.get(ve);let O=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(O=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,Ne.__webglTexture),Se(O,ve),he(K.__webglFramebuffer,P,ve,n.COLOR_ATTACHMENT0+se,O,0),S(ve)&&M(O)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(se=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,me.__webglTexture),Se(se,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)he(K.__webglFramebuffer[Q],P,T,n.COLOR_ATTACHMENT0,se,Q);else he(K.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,se,0);S(T)?M(se):T.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Qe(P)}function z(P){const T=P.textures;for(let K=0,me=T.length;K<me;K++){const le=T[K];if(S(le)&&le.mipmapsAutoUpdate===!0){const Te=A(P),we=i.get(le).__webglTexture;t.bindTexture(Te,we),M(Te),t.unbindTexture()}}}const Le=[];function Ue(P){if(P.samples>0){if(Me(P)===!1){const T=P.textures,K=P.width,me=P.height;let le=n.COLOR_BUFFER_BIT;const Te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(P),se=T.length>1;if(se)for(let ve=0;ve<T.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ve=0;ve<T.length;ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);const Ne=i.get(T[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ne,0)}n.blitFramebuffer(0,0,K,me,0,0,K,me,le,n.NEAREST),c===!0&&(Le.length=0,Le.push(n.COLOR_ATTACHMENT0+ve),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Le.push(Te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let ve=0;ve<T.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);const Ne=i.get(T[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,Ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){const T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ct(P){return Math.min(s.maxSamples,P.samples)}function Me(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Tt(P){const T=a.render.frame;l.get(P)!==T&&(l.set(P,T),P.update())}function We(P,T){const K=P.colorSpace,me=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Wr&&K!==fi&&(pt.getTransfer(K)===Mt?(me!==1023||le!==1009)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",K)),T}function je(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=J,this.resetTextureUnits=q,this.getTextureUnits=ce,this.setTextureUnits=Z,this.setTexture2D=j,this.setTexture2DArray=te,this.setTexture3D=re,this.setTextureCube=ae,this.rebindTextures=tt,this.setupRenderTarget=st,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Me,this.dispose=k}function pg(n,e){function t(i,s=fi){let r;const a=pt.getTransfer(s);if(i===1009)return n.UNSIGNED_BYTE;if(i===1017)return n.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return n.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return n.BYTE;if(i===1011)return n.SHORT;if(i===1012)return n.UNSIGNED_SHORT;if(i===1013)return n.INT;if(i===1014)return n.UNSIGNED_INT;if(i===1015)return n.FLOAT;if(i===1016)return n.HALF_FLOAT;if(i===1021)return n.ALPHA;if(i===1022)return n.RGB;if(i===1023)return n.RGBA;if(i===1026)return n.DEPTH_COMPONENT;if(i===1027)return n.DEPTH_STENCIL;if(i===1028)return n.RED;if(i===1029)return n.RED_INTEGER;if(i===1030)return n.RG;if(i===1031)return n.RG_INTEGER;if(i===1033)return n.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===36196||i===37492)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===37496)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return r.COMPRESSED_R11_EAC;if(i===37489)return r.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return r.COMPRESSED_RG11_EAC;if(i===37491)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===37808)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===36492)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===36283)return r.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gg=`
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

}`;class _g{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new $c(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new sn({vertexShader:mg,fragmentShader:gg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xg extends Ci{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,u=null,l=null,h=null,f=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",d=new _g,m={},v=t.getContextAttributes();let S=null,M=null;const A=[],y=[],_=new ue;let b=null,R=null;const E=new gn;E.viewport=new At;const C=new gn;C.viewport=new At;const L=[E,C],D=new bf;let N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let j=A[B];return j===void 0&&(j=new Ra,A[B]=j),j.getTargetRaySpace()},this.getControllerGrip=function(B){let j=A[B];return j===void 0&&(j=new Ra,A[B]=j),j.getGripSpace()},this.getHand=function(B){let j=A[B];return j===void 0&&(j=new Ra,A[B]=j),j.getHandSpace()};function I(B){const j=y.indexOf(B.inputSource);if(j===-1)return;const te=A[j];te!==void 0&&(te.update(B.inputSource,B.frame,u||a),te.dispatchEvent({type:B.type,data:B.inputSource}))}function F(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",W);for(let B=0;B<A.length;B++){const j=y[B];j!==null&&(y[B]=null,A[B].disconnect(j))}N=null,k=null,d.reset();for(const B in m)delete m[B];if(e.setRenderTarget(S),p=null,f=null,h=null,s=null,M=null,J.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),R!==null){const B=R.camera;B.fov=R.fov,B.zoom=R.zoom,B.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(B){u=B},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",F),s.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,re=null,ae=null;v.depth&&(ae=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=v.stencil?1027:1026,re=v.stencil?1020:1014);const Ce={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Qt(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new as(f.textureWidth,f.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const te={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Qt(p.framebufferWidth,p.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await s.requestReferenceSpace(o),J.setContext(s),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function W(B){for(let j=0;j<B.removed.length;j++){const te=B.removed[j],re=y.indexOf(te);re>=0&&(y[re]=null,A[re].disconnect(te))}for(let j=0;j<B.added.length;j++){const te=B.added[j];let re=y.indexOf(te);if(re===-1){for(let Ce=0;Ce<A.length;Ce++)if(Ce>=y.length){y.push(te),re=Ce;break}else if(y[Ce]===null){y[Ce]=te,re=Ce;break}if(re===-1)break}const ae=A[re];ae&&ae.connect(te)}}function H(B,j){j===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(j.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let j=B.near,te=B.far;d.texture!==null&&(d.depthNear>0&&(j=d.depthNear),d.depthFar>0&&(te=d.depthFar)),D.near=C.near=E.near=j,D.far=C.far=E.far=te,(N!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,k=D.far),D.layers.mask=B.layers.mask|6,E.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;const re=B.parent,ae=D.cameras;H(D,re);for(let Ce=0;Ce<ae.length;Ce++)H(ae[Ce],re);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&B.isPerspectiveCamera&&(R={camera:B,fov:B.fov,zoom:B.zoom}),q(B,D,re)};function q(B,j,te){te===null?B.matrix.copy(j.matrixWorld):(B.matrix.copy(te.matrixWorld),B.matrix.invert(),B.matrix.multiply(j.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(j.projectionMatrix),B.projectionMatrixInverse.copy(j.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Hs*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(D)},this.getCameraTexture=function(B){return m[B]};let ce=null;function Z(B,j){if(l=j.getViewerPose(u||a),g=j,l!==null){const te=l.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let re=!1;te.length!==D.cameras.length&&(D.cameras.length=0,re=!0);for(let oe=0;oe<te.length;oe++){const Se=te[oe];let Ke=null;if(p!==null)Ke=p.getViewport(Se);else{const xe=h.getViewSubImage(f,Se);Ke=xe.viewport,oe===0&&(e.setRenderTargetTextures(M,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(M))}let ie=L[oe];ie===void 0&&(ie=new gn,ie.layers.enable(oe),ie.viewport=new At,L[oe]=ie),ie.matrix.fromArray(Se.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Se.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),oe===0&&(D.matrix.copy(ie.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),re===!0&&D.cameras.push(ie)}const ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const oe=h.getDepthInformation(te[0]);oe&&oe.isValid&&oe.texture&&d.init(oe,s.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let oe=0;oe<te.length;oe++){const Se=te[oe].camera;if(Se){let Ke=m[Se];Ke||(Ke=new $c,m[Se]=Ke);const ie=h.getCameraImage(Se);Ke.sourceTexture=ie}}}}for(let te=0;te<A.length;te++){const re=y[te],ae=A[te];re!==null&&ae!==void 0&&ae.update(re,j,u||a)}ce&&ce(B,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}const J=new fu;J.setAnimationLoop(Z),this.setAnimationLoop=function(B){ce=B},this.dispose=function(){}}}const vg=new $e,bu=new rt;bu.set(-1,0,0,0,1,0,0,0,1);function Mg(n,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,ou(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,v,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),h(d,m)):m.isMeshPhongMaterial?(r(d,m),l(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,M)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),x(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?c(d,m,v,S):m.isSpriteMaterial?u(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===1&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===1&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);const v=e.get(m),S=v.envMap,M=v.envMapRotation;S&&(d.envMap.value=S,d.envMapRotation.value.setFromMatrix4(vg.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(bu),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function c(d,m,v,S){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=S*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function l(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function h(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,v){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){const v=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Sg(n,e,t,i){let s={},r={};function a(v,S){const M=S.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,S){let M=s[v.id];M===void 0&&(g(v),M=c(v),s[v.id]=M,v.addEventListener("dispose",d));const A=S.program;i.updateUBOMapping(v,A);const y=e.render.frame;r[v.id]!==y&&(u(v),r[v.id]=y)}function c(v){const S=n.createBuffer(),M=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function u(v){const S=s[v.id],M=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let y=0,_=M.length;y<_;y++){const b=M[y];if(Array.isArray(b))for(let R=0,E=b.length;R<E;R++)l(b[R],y,R,A);else l(b,y,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function l(v,S,M,A){if(f(v,S,M,A)===!0){const y=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let R=0;R<_.length;R++){const E=_[R],C=x(E,!0);h(E,v.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function h(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function f(v,S,M,A){const y=v.value,_=S+"_"+M;if(Array.isArray(y)){A[_]===void 0&&(A[_]=[]);const b=A[_];let R=!1;for(let E=0;E<y.length;E++)p(y[E],b,E)===!0&&(R=!0);return R}return p(y,A,_)}function p(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{const A=S[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){const S=v.uniforms;let M=0;const A=16;for(let _=0,b=S.length;_<b;_++){const R=Array.isArray(S[_])?S[_]:[S[_]];for(let E=0,C=R.length;E<C;E++){const L=R[E],D=Array.isArray(L.value)?L.value:[L.value],N=Array.isArray(S[_])||Array.isArray(L.value);let k=M;for(let F=0,W=D.length;F<W;F++){const H=D[F],q=x(H,N),ce=M%A,Z=ce%q.boundary,J=ce+Z;M+=Z,J!==0&&A-J<q.storage&&(M+=A-J),F===0&&(k=M),M+=q.storage}const I=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new I((M-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}const y=M%A;return y>0&&(M+=A-y),v.__size=M,v.__cache={},this}function x(v,S){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):et("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(v){const S=v.target;S.removeEventListener("dispose",d),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(const v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}const yg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Nn=null;function bg(){return Nn===null&&(Nn=new Yc(yg,16,16,1030,1016),Nn.name="DFG_LUT",Nn.minFilter=1006,Nn.magFilter=1006,Nn.wrapS=1001,Nn.wrapT=1001,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}class Eg{constructor(e={}){const{canvas:t=Wu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=1009}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const x=p,d=new Set([1033,1031,1029]),m=new Set([1009,1014,1012,1020,1017,1018]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,y=null;const _=[],b=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let C=!1,L=null,D=null,N=null,k=null;this._outputColorSpace=Gt;let I=0,F=0,W=null,H=-1,q=null;const ce=new At,Z=new At;let J=null;const B=new Ve(0);let j=0,te=t.width,re=t.height,ae=1,Ce=null,Be=null;const oe=new At(0,0,te,re),Se=new At(0,0,te,re);let Ke=!1;const ie=new Vs,xe=new Ao;let fe=!1,_e=!1;const he=new $e,ke=new U,Fe=new At,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function st(){return W===null?ae:1}let z=i;function Le(w,G){return t.getContext(w,G)}let Ue,ct,Me,Tt,We,je,P,T,K,me,le,Te,we,se,Q,ve,Ne,O,ne,de,ye,Ae,Pe;try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mo}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Re,!1),z===null){const G="webgl2";if(z=Le(G,w),z===null)throw Le(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(w){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),mt("WebGLRenderer: "+w.message),w}function Ye(){Ue=new A0(z),Ue.init(),ye=new pg(z,Ue),ct=new g0(z,Ue,e,ye),Me=new fg(z,Ue),ct.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),D=z.createFramebuffer(),N=z.createFramebuffer(),k=z.createFramebuffer(),Tt=new P0(z),We=new Qm,je=new dg(z,Ue,Me,We,ct,ye,Tt),P=new w0(E),T=new Rf(z),Ae=new p0(z,T),K=new R0(z,T,Tt,Ae),me=new L0(z,K,T,Ae,Tt),O=new D0(z,ct,je),Q=new _0(We),le=new $m(E,P,Ue,ct,Ae,Q),Te=new Mg(E,We),we=new eg,se=new ag(Ue),Ne=new d0(E,P,Me,me,g,c),ve=new hg(E,me,ct),Pe=new Sg(z,Tt,ct,Me),ne=new m0(z,Ue,Tt),de=new C0(z,Ue,Tt),Tt.programs=le.programs,E.capabilities=ct,E.extensions=Ue,E.properties=We,E.renderLists=we,E.shadowMap=ve,E.state=Me,E.info=Tt}x!==1009&&(R=new N0(x,t.width,t.height,o,s,r));const pe=new xg(E,z);this.xr=pe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const w=Ue.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ue.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(w){w===void 0||w===ae||(ae=w,this.setSize(te,re,!1))},this.getSize=function(w){return w.set(te,re)},this.setSize=function(w,G,ee=!0){if(pe.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}te=w,re=G,t.width=Math.floor(w*ae),t.height=Math.floor(G*ae),ee===!0&&(t.style.width=w+"px",t.style.height=G+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(te*ae,re*ae).floor()},this.setDrawingBufferSize=function(w,G,ee){te=w,re=G,ae=ee,t.width=Math.floor(w*ee),t.height=Math.floor(G*ee),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,G)},this.setEffects=function(w){if(x===1009){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let G=0;G<w.length;G++)if(w[G].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ce)},this.getViewport=function(w){return w.copy(oe)},this.setViewport=function(w,G,ee,Y){w.isVector4?oe.set(w.x,w.y,w.z,w.w):oe.set(w,G,ee,Y),Me.viewport(ce.copy(oe).multiplyScalar(st()).round())},this.getScissor=function(w){return w.copy(Se)},this.setScissor=function(w,G,ee,Y){w.isVector4?Se.set(w.x,w.y,w.z,w.w):Se.set(w,G,ee,Y),Me.scissor(Z.copy(Se).multiplyScalar(st()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(w){Me.setScissorTest(Ke=w)},this.setOpaqueSort=function(w){Ce=w},this.setTransparentSort=function(w){Be=w},this.getClearColor=function(w){return w.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,ee=!0){let Y=0;if(w){let X=!1;if(W!==null){const Ee=W.texture.format;X=d.has(Ee)}if(X){const Ee=W.texture.type,Oe=m.has(Ee),be=Ne.getClearColor(),De=Ne.getClearAlpha(),He=be.r,Je=be.g,ut=be.b;Oe?(v[0]=He,v[1]=Je,v[2]=ut,v[3]=De,z.clearBufferuiv(z.COLOR,0,v)):(S[0]=He,S[1]=Je,S[2]=ut,S[3]=De,z.clearBufferiv(z.COLOR,0,S))}else Y|=z.COLOR_BUFFER_BIT}G&&(Y|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),R!==null&&R.dispose(),Ne.dispose(),we.dispose(),se.dispose(),je.dispose(),We.dispose(),P.dispose(),me.dispose(),K.dispose(),Ae.dispose(),Pe.dispose(),le.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Zs),pe.removeEventListener("sessionend",ps),Pn.stop()};function nt(w){w.preventDefault(),Yr("WebGLRenderer: Context Lost."),C=!0}function Ge(){Yr("WebGLRenderer: Context Restored."),C=!1;const w=Tt.autoReset,G=ve.enabled,ee=ve.autoUpdate,Y=ve.needsUpdate,X=ve.type;Ye(),Tt.autoReset=w,ve.enabled=G,ve.autoUpdate=ee,ve.needsUpdate=Y,ve.type=X}function Re(w){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function at(w){const G=w.target;G.removeEventListener("dispose",at),Rt(G)}function Rt(w){qt(w),We.remove(w)}function qt(w){const G=We.get(w).programs;G!==void 0&&(G.forEach(function(ee){le.releaseProgram(ee)}),(w.isShaderMaterial||w.isNodeMaterial)&&le.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,ee,Y,X,Ee){G===null&&(G=Qe);const Oe=X.isMesh&&X.matrixWorld.determinantAffine()<0,be=fa(w,G,ee,Y,X);Me.setMaterial(Y,Oe);let De=ee.index,He=1;if(Y.wireframe===!0){if(De=K.getWireframeAttribute(ee),De===void 0)return;He=2}const Je=ee.drawRange,ut=ee.attributes.position;let ze=Je.start*He,ot=(Je.start+Je.count)*He;Ee!==null&&(ze=Math.max(ze,Ee.start*He),ot=Math.min(ot,(Ee.start+Ee.count)*He)),De!==null?(ze=Math.max(ze,0),ot=Math.min(ot,De.count)):ut!=null&&(ze=Math.max(ze,0),ot=Math.min(ot,ut.count));const wt=ot-ze;if(wt<0||wt===1/0)return;Ae.setup(X,Y,be,ee,De);let vt,V=ne;if(De!==null&&(vt=T.get(De),V=de,V.setIndex(vt)),X.isMesh)Y.wireframe===!0?(Me.setLineWidth(Y.wireframeLinewidth*st()),V.setMode(z.LINES)):V.setMode(z.TRIANGLES);else if(X.isLine){let ge=Y.linewidth;ge===void 0&&(ge=1),Me.setLineWidth(ge*st()),X.isLineSegments?V.setMode(z.LINES):X.isLineLoop?V.setMode(z.LINE_LOOP):V.setMode(z.LINE_STRIP)}else X.isPoints?V.setMode(z.POINTS):X.isSprite&&V.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))V.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const ge=X._multiDrawStarts,$=X._multiDrawCounts,Xe=X._multiDrawCount,qe=De?T.get(De).bytesPerElement:1,gt=We.get(Y).currentProgram.getUniforms();for(let _t=0;_t<Xe;_t++)gt.setValue(z,"_gl_DrawID",_t),V.render(ge[_t]/qe,$[_t])}else if(X.isInstancedMesh)V.renderInstances(ze,wt,X.count);else if(ee.isInstancedBufferGeometry){const ge=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,$=Math.min(ee.instanceCount,ge);V.renderInstances(ze,wt,$)}else V.render(ze,wt)};function Li(w,G,ee,Y){L!==null&&w.isNodeMaterial&&L.setObject(Y,w),fe===!0&&Q.setState(w,ee,!1),w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=1,w.needsUpdate=!0,ri(w,G,Y),w.side=0,w.needsUpdate=!0,ri(w,G,Y),w.side=2):ri(w,G,Y)}this.compile=function(w,G,ee=null){ee===null&&(ee=w),L!==null&&L.renderStart(w,G,ee),y=se.get(ee),y.init(G),b.push(y),ee.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),w!==ee&&w.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),y.setupLights(),L!==null&&L.updateLights(y.state.lightsArray),_e=this.localClippingEnabled,fe=Q.init(this.clippingPlanes,_e),fe===!0&&Q.setGlobalState(this.clippingPlanes,G),L!==null&&ve.render(y.state.shadowsArray,ee,G);const Y=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Ee=X.material;if(Ee)if(Array.isArray(Ee))for(let Oe=0;Oe<Ee.length;Oe++){const be=Ee[Oe];Li(be,ee,G,X),Y.add(be)}else Li(Ee,ee,G,X),Y.add(Ee)}),y=b.pop(),L!==null&&L.renderEnd(),Y},this.compileAsync=function(w,G,ee=null){const Y=this.compile(w,G,ee);return new Promise(X=>{function Ee(){if(Y.forEach(function(Oe){const De=We.get(Oe).currentProgram;(De===void 0||De.isReady())&&Y.delete(Oe)}),Y.size===0){X(w);return}setTimeout(Ee,10)}Ue.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Ii=null;function Hn(w){Ii&&Ii(w)}function Zs(){Pn.stop()}function ps(){Pn.start()}const Pn=new fu;Pn.setAnimationLoop(Hn),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(w){Ii=w,pe.setAnimationLoop(w),w===null?Pn.stop():Pn.start()},pe.addEventListener("sessionstart",Zs),pe.addEventListener("sessionend",ps),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(w,G);const ee=pe.enabled===!0&&pe.isPresenting===!0,Y=R!==null&&(W===null||ee)&&R.begin(E,W);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(G),G=pe.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,G,W),y=se.get(w,b.length),y.init(G),y.state.textureUnits=je.getTextureUnits(),b.push(y),he.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?xe.setFromArrayCamera(G):ie.setFromProjectionMatrix(he,2e3,G.reversedDepth),_e=this.localClippingEnabled,fe=Q.init(this.clippingPlanes,_e),A=we.get(w,_.length),A.init(),_.push(A),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){const Oe=E.xr.getDepthSensingMesh();Oe!==null&&si(Oe,G,-1/0,E.sortObjects)}si(w,G,0,E.sortObjects),A.finish(),L!==null&&L.updateLights(y.state.lightsArray),E.sortObjects===!0&&A.sort(Ce,Be),tt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,tt&&Ne.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),fe===!0&&Q.beginShadows();const X=y.state.shadowsArray;if(ve.render(X,w,G),fe===!0&&Q.endShadows(),(Y&&R.hasRenderPass())===!1){const Oe=A.opaque,be=A.transmissive;if(y.setupLights(),G.isArrayCamera){const De=G.cameras;if(be.length>0)for(let He=0,Je=De.length;He<Je;He++){const ut=De[He];ms(Oe,be,w,ut)}tt&&Ne.render(w);for(let He=0,Je=De.length;He<Je;He++){const ut=De[He];Ni(A,w,ut,ut.viewport)}}else be.length>0&&ms(Oe,be,w,G),tt&&Ne.render(w),Ni(A,w,G)}W!==null&&F===0&&(je.updateMultisampleRenderTarget(W),je.updateRenderTargetMipmap(W)),Y&&R.end(E),w.isScene===!0&&w.onAfterRender(E,w,G),Ae.resetDefaultState(),H=-1,q=null,b.pop(),b.length>0?(y=b[b.length-1],je.setTextureUnits(y.state.textureUnits),fe===!0&&Q.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,L!==null&&L.renderEnd()};function si(w,G,ee,Y){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)ee=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){const Oe=G.isArrayCamera?xe:ie;if(!w.frustumCulled||w.intersectsFrustum(Oe)){Y&&Fe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(he);const be=me.update(w),De=w.material;De.visible&&A.push(w,be,De,ee,Fe.z,null,G)}}else if(w.isMesh||w.isLine||w.isPoints){const Oe=G.isArrayCamera?xe:ie;if(!w.frustumCulled||w.intersectsFrustum(Oe)){const be=me.update(w),De=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Fe.copy(w.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Fe.copy(be.boundingSphere.center)),Fe.applyMatrix4(w.matrixWorld).applyMatrix4(he)),Array.isArray(De)){const He=be.groups;for(let Je=0,ut=He.length;Je<ut;Je++){const ze=He[Je],ot=De[ze.materialIndex];ot&&ot.visible&&A.push(w,be,ot,ee,Fe.z,ze,G)}}else De.visible&&A.push(w,be,De,ee,Fe.z,null,G)}}}const Ee=w.children;for(let Oe=0,be=Ee.length;Oe<be;Oe++)si(Ee[Oe],G,ee,Y)}function Ni(w,G,ee,Y){const{opaque:X,transmissive:Ee,transparent:Oe}=w;y.setupLightsView(ee),fe===!0&&Q.setGlobalState(E.clippingPlanes,ee),Y&&Me.viewport(ce.copy(Y)),X.length>0&&Fi(X,G,ee),Ee.length>0&&Fi(Ee,G,ee),Oe.length>0&&Fi(Oe,G,ee),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function ms(w,G,ee,Y){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Y.id]===void 0){const ze=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Y.id]=new Qt(1,1,{generateMipmaps:!0,type:ze?1016:1009,minFilter:1008,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const Ee=y.state.transmissionRenderTarget[Y.id],Oe=Y.viewport||ce;Ee.setSize(Oe.z*E.transmissionResolutionScale,Oe.w*E.transmissionResolutionScale);const be=E.getRenderTarget(),De=E.getActiveCubeFace(),He=E.getActiveMipmapLevel();E.setRenderTarget(Ee),E.getClearColor(B),j=E.getClearAlpha(),j<1&&E.setClearColor(16777215,.5),E.clear(),tt&&Ne.render(ee);const Je=E.toneMapping;E.toneMapping=0;const ut=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),y.setupLightsView(Y),fe===!0&&Q.setGlobalState(E.clippingPlanes,Y),Fi(w,ee,Y),je.updateMultisampleRenderTarget(Ee),je.updateRenderTargetMipmap(Ee),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let ot=0,wt=G.length;ot<wt;ot++){const vt=G[ot],{object:V,geometry:ge,material:$,group:Xe}=vt;if($.side===2&&V.layers.test(Y.layers)){const qe=$.side;$.side=1,$.needsUpdate=!0,Ks(V,ee,Y,ge,$,Xe),$.side=qe,$.needsUpdate=!0,ze=!0}}ze===!0&&(je.updateMultisampleRenderTarget(Ee),je.updateRenderTargetMipmap(Ee))}E.setRenderTarget(be,De,He),E.setClearColor(B,j),ut!==void 0&&(Y.viewport=ut),E.toneMapping=Je}function Fi(w,G,ee){const Y=G.isScene===!0?G.overrideMaterial:null;for(let X=0,Ee=w.length;X<Ee;X++){const Oe=w[X],{object:be,geometry:De,group:He}=Oe;let Je=Oe.material;Je.allowOverride===!0&&Y!==null&&(Je=Y),be.layers.test(ee.layers)&&Ks(be,G,ee,De,Je,He)}}function Ks(w,G,ee,Y,X,Ee){L!==null&&X.isNodeMaterial&&L.setObject(w,X),w.onBeforeRender(E,G,ee,Y,X,Ee),w.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(E,G,ee,Y,w,Ee),X.transparent===!0&&X.side===2&&X.forceSinglePass===!1?(X.side=1,X.needsUpdate=!0,E.renderBufferDirect(ee,G,Y,X,w,Ee),X.side=0,X.needsUpdate=!0,E.renderBufferDirect(ee,G,Y,X,w,Ee),X.side=2):E.renderBufferDirect(ee,G,Y,X,w,Ee),w.onAfterRender(E,G,ee,Y,X,Ee)}function mi(w){let G=0;for(const ee of w)ee.texture!==null&&G++;return G}function ri(w,G,ee){G.isScene!==!0&&(G=Qe);const Y=We.get(w),X=y.state.lights,Ee=y.state.shadowsArray,Oe=X.state.version,be=le.getParameters(w,X.state,Ee,G,ee,y.state.lightProbeGridArray),De=le.getProgramCacheKey(be);let He=Y.programs;Y.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;const Je=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Y.envMap=P.get(w.envMap||Y.environment,Je),Y.envMapRotation=Y.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,He===void 0&&(w.addEventListener("dispose",at),He=new Map,Y.programs=He,Y.programVariants=new Map);let ut=He.get(De);if(ut!==void 0){if(Y.currentProgram===ut&&Y.lightsStateVersion===Oe)return _s(w,be),ut}else be.uniforms=le.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,ee,be),w.onBeforeCompile(be,E),ut=le.acquireProgram(be,De),He.set(De,ut),Y.uniforms=be.uniforms;const ze=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ze.clippingPlanes=Q.uniform),_s(w,be),Y.needsLights=pa(w),Y.lightsStateVersion=Oe,Y.needsLights&&(ze.ambientLightColor.value=X.state.ambient,ze.sunLights.value=X.state.sun,ze.sunLightShadows.value=X.state.sunShadow,ze.directionalLights.value=X.state.directional,ze.directionalLightShadows.value=X.state.directionalShadow,ze.spotLights.value=X.state.spot,ze.spotLightShadows.value=X.state.spotShadow,ze.rectAreaLights.value=X.state.rectArea,ze.ltc_1.value=X.state.rectAreaLTC1,ze.ltc_2.value=X.state.rectAreaLTC2,ze.pointLights.value=X.state.point,ze.pointLightShadows.value=X.state.pointShadow,ze.hemisphereLights.value=X.state.hemi,ze.sunShadowMatrix.value=X.state.sunShadowMatrix,ze.sunShadowCascade.value=X.state.sunShadowCascade,ze.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ze.spotLightMatrix.value=X.state.spotLightMatrix,ze.spotLightMap.value=X.state.spotLightMap,ze.pointShadowMatrix.value=X.state.pointShadowMatrix),Y.numLightProbeGrids=mi(y.state.lightProbeGridArray),Y.currentProgram=ut,Y.uniformsList=null,ut}function ha(w,G,ee,Y,X){const Ee=We.get(w),Oe=Ee.currentProgram.id+","+Y+","+X;let be=Ee.programVariants.get(Oe);return be===void 0?(be=ri(w,G,ee),Ee.programVariants.set(Oe,be)):(Ee.currentProgram=be,Ee.uniformsList=null,Ee.outputColorSpace=Y,Ee.toneMapping=X),be}function gs(w){if(w.uniformsList===null){const G=w.currentProgram.getUniforms();w.uniformsList=zr.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function _s(w,G){const ee=We.get(w);ee.outputColorSpace=G.outputColorSpace,ee.batching=G.batching,ee.batchingColor=G.batchingColor,ee.instancing=G.instancing,ee.instancingColor=G.instancingColor,ee.instancingMorph=G.instancingMorph,ee.skinning=G.skinning,ee.morphTargets=G.morphTargets,ee.morphNormals=G.morphNormals,ee.morphColors=G.morphColors,ee.morphTargetsCount=G.morphTargetsCount,ee.numClippingPlanes=G.numClippingPlanes,ee.numIntersection=G.numClipIntersection,ee.vertexAlphas=G.vertexAlphas,ee.vertexTangents=G.vertexTangents,ee.toneMapping=G.toneMapping}function fa(w,G,ee,Y,X){G.isScene!==!0&&(G=Qe),je.resetTextureUnits();const Ee=G.fog,Oe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,be=W===null?E.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:pt.workingColorSpace,De=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,He=P.get(Y.envMap||Oe,De),Je=Y.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ut=!!ee.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ze=!!ee.morphAttributes.position,ot=!!ee.morphAttributes.normal,wt=!!ee.morphAttributes.color;let vt=0;Y.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(vt=E.toneMapping);const V=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,ge=V!==void 0?V.length:0,$=We.get(Y),Xe=y.state.lights;if(fe===!0&&(_e===!0||w!==q)){const bt=w===q&&Y.id===H;Q.setState(Y,w,bt)}let qe=!1,gt=!1;Y.version===$.__version?$.needsLights&&$.lightsStateVersion!==Xe.state.version||X.isBatchedMesh&&$.batching===!1||!X.isBatchedMesh&&$.batching===!0||X.isBatchedMesh&&$.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&$.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&$.instancing===!1||!X.isInstancedMesh&&$.instancing===!0||X.isSkinnedMesh&&$.skinning===!1||!X.isSkinnedMesh&&$.skinning===!0||X.isInstancedMesh&&$.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&$.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&$.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&$.instancingMorph===!1&&X.morphTexture!==null||$.envMap!==He||Y.fog===!0&&$.fog!==Ee||$.numClippingPlanes!==void 0&&($.numClippingPlanes!==Q.numPlanes||$.numIntersection!==Q.numIntersection)||$.vertexAlphas!==Je||$.vertexTangents!==ut||$.morphTargets!==ze||$.morphNormals!==ot||$.morphColors!==wt||$.morphTargetsCount!==ge||$.numLightProbeGrids!==mi(y.state.lightProbeGridArray)?qe=!0:($.outputColorSpace!==be||$.toneMapping!==vt)&&(gt=!0):(qe=!0,$.__version=Y.version);let _t=$.currentProgram;(qe===!0||gt===!0)&&(_t=gt===!0?ha(Y,G,X,be,vt):ri(Y,G,X),L&&Y.isNodeMaterial&&L.onUpdateProgram(Y,_t,$));let Vn=!1,hn=!1,vn=!1;const lt=_t.getUniforms(),Ft=$.uniforms;if(Me.useProgram(_t.program)&&(Vn=!0,hn=!0,vn=!0),Y.id!==H&&(H=Y.id,hn=!0),Vn||q!==w){Me.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),lt.setValue(z,"projectionMatrix",w.projectionMatrix),lt.setValue(z,"viewMatrix",w.matrixWorldInverse);const Ut=lt.map.cameraPosition;Ut!==void 0&&Ut.setValue(z,ke.setFromMatrixPosition(w.matrixWorld)),ct.logarithmicDepthBuffer&&lt.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&lt.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),q!==w&&(q=w,hn=!0,vn=!0)}if($.needsLights&&(Xe.state.sunShadowMap.length>0&&lt.setValue(z,"sunShadowMap",Xe.state.sunShadowMap,je),Xe.state.directionalShadowMap.length>0&&lt.setValue(z,"directionalShadowMap",Xe.state.directionalShadowMap,je),Xe.state.spotShadowMap.length>0&&lt.setValue(z,"spotShadowMap",Xe.state.spotShadowMap,je),Xe.state.pointShadowMap.length>0&&lt.setValue(z,"pointShadowMap",Xe.state.pointShadowMap,je)),X.isSkinnedMesh){lt.setOptional(z,X,"bindMatrix"),lt.setOptional(z,X,"bindMatrixInverse");const bt=X.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),lt.setValue(z,"boneTexture",bt.boneTexture,je))}X.isBatchedMesh&&(lt.setOptional(z,X,"batchingTexture"),lt.setValue(z,"batchingTexture",X._matricesTexture,je),lt.setOptional(z,X,"batchingIdTexture"),lt.setValue(z,"batchingIdTexture",X._indirectTexture,je),lt.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&lt.setValue(z,"batchingColorTexture",X._colorsTexture,je));const en=ee.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&O.update(X,ee,_t),(hn||$.receiveShadow!==X.receiveShadow)&&($.receiveShadow=X.receiveShadow,lt.setValue(z,"receiveShadow",X.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(Ft.envMapIntensity.value=G.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=bg()),hn){if(lt.setValue(z,"toneMappingExposure",E.toneMappingExposure),$.needsLights&&da(Ft,vn),Ee&&Y.fog===!0&&Te.refreshFogUniforms(Ft,Ee),Te.refreshMaterialUniforms(Ft,Y,ae,re,y.state.transmissionRenderTarget[w.id]),$.needsLights&&$.numLightProbeGrids>0){const bt=M;let Ut=0;for(const Vt of y.state.lightProbeGridArray)Vt.texture!==null&&(bt.textures[Ut]=Vt.texture,bt.min[Ut]=Vt.boundingBox.min,bt.max[Ut]=Vt.boundingBox.max,bt.resolution[Ut]=Vt.resolution,bt.intensity[Ut]=Vt.intensity,Ut++);for(const Vt in bt)bt[Vt].length=Ut;Ft.probesSH.value=bt.textures,Ft.probesMin.value=bt.min,Ft.probesMax.value=bt.max,Ft.probesResolution.value=bt.resolution,Ft.probesIntensity.value=bt.intensity}zr.upload(z,gs($),Ft,je)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(zr.upload(z,gs($),Ft,je),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&lt.setValue(z,"center",X.center),lt.setValue(z,"modelViewMatrix",X.modelViewMatrix),lt.setValue(z,"normalMatrix",X.normalMatrix),lt.setValue(z,"modelMatrix",X.matrixWorld),Y.uniformsGroups!==void 0){const bt=Y.uniformsGroups;for(let Ut=0,Vt=bt.length;Ut<Vt;Ut++){const Js=bt[Ut];Pe.update(Js,_t),Pe.bind(Js,_t)}}return _t}function da(w,G){w.ambientLightColor.needsUpdate=G,w.sunLights.needsUpdate=G,w.sunLightShadows.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function pa(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(w,G,ee){const Y=We.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),We.get(w.texture).__webglTexture=G,We.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ee,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){const ee=We.get(w);ee.__webglFramebuffer=G,ee.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,ee=0){W=w,I=G,F=ee;let Y=null,X=!1,Ee=!1;if(w){const be=We.get(w);if(be.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(z.FRAMEBUFFER,be.__webglFramebuffer),ce.copy(w.viewport),Z.copy(w.scissor),J=w.scissorTest,Me.viewport(ce),Me.scissor(Z),Me.setScissorTest(J),H=-1;return}else if(be.__webglFramebuffer===void 0)je.setupRenderTarget(w);else if(be.__hasExternalTextures)je.rebindTextures(w,We.get(w.texture).__webglTexture,We.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Je=w.depthTexture;if(be.__boundDepthTexture!==Je){if(Je!==null&&We.has(Je)&&(w.width!==Je.image.width||w.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(w)}}const De=w.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ee=!0);const He=We.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(He[G])?Y=He[G][ee]:Y=He[G],X=!0):w.samples>0&&je.useMultisampledRTT(w)===!1?Y=We.get(w).__webglMultisampledFramebuffer:Array.isArray(He)?Y=He[ee]:Y=He,ce.copy(w.viewport),Z.copy(w.scissor),J=w.scissorTest}else ce.copy(oe).multiplyScalar(ae).round(),Z.copy(Se).multiplyScalar(ae).round(),J=Ke;if(ee!==0&&(Y=D),Me.bindFramebuffer(z.FRAMEBUFFER,Y)&&Me.drawBuffers(w,Y),Me.viewport(ce),Me.scissor(Z),Me.setScissorTest(J),X){const be=We.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,be.__webglTexture,ee)}else if(Ee){const be=G;for(let De=0;De<w.textures.length;De++){const He=We.get(w.textures[De]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+De,He.__webglTexture,ee,be)}}else if(w!==null&&ee!==0){const be=We.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,be.__webglTexture,ee)}H=-1};function gi(w){const G=We.get(w);return(G.__readFormat!==w.format||G.__readType!==w.type)&&(G.__readFormat=w.format,G.__readType=w.type,G.__formatReadable=ct.textureFormatReadable(w.format),G.__typeReadable=ct.textureTypeReadable(w.type)),G}this.readRenderTargetPixels=function(w,G,ee,Y,X,Ee,Oe,be=0){if(!(w&&w.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=We.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe]),Array.isArray(De)&&(De=De[0]),De){const He=Me.getBoundFramebuffer(z.READ_FRAMEBUFFER);Me.bindFramebuffer(z.READ_FRAMEBUFFER,De);try{const Je=w.textures[be],ut=Je.format,ze=Je.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);const ot=gi(Je);if(ot.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-Y&&ee>=0&&ee<=w.height-X&&z.readPixels(G,ee,Y,X,ye.convert(ut),ye.convert(ze),Ee)}finally{Me.bindFramebuffer(z.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(w,G,ee,Y,X,Ee,Oe,be=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=We.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe]),Array.isArray(De)&&(De=De[0]),De)if(G>=0&&G<=w.width-Y&&ee>=0&&ee<=w.height-X){const He=Me.getBoundFramebuffer(z.READ_FRAMEBUFFER);Me.bindFramebuffer(z.READ_FRAMEBUFFER,De);const Je=w.textures[be],ut=Je.format,ze=Je.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);const ot=gi(Je);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const wt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,wt),z.bufferData(z.PIXEL_PACK_BUFFER,Ee.byteLength,z.STREAM_READ),z.readPixels(G,ee,Y,X,ye.convert(ut),ye.convert(ze),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Me.bindFramebuffer(z.READ_FRAMEBUFFER,He);const vt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Xu(z,vt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,wt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ee),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(wt),z.deleteSync(vt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,ee=0){const Y=Math.pow(2,-ee),X=Math.floor(w.image.width*Y),Ee=Math.floor(w.image.height*Y),Oe=G!==null?G.x:0,be=G!==null?G.y:0;je.setTexture2D(w,0),Me.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ee,0,0,Oe,be,X,Ee),Me.unbindTexture()},this.copyTextureToTexture=function(w,G,ee=null,Y=null,X=0,Ee=0){let Oe,be,De,He,Je,ut,ze,ot,wt;const vt=w.isCompressedTexture?w.mipmaps[Ee]:w.image;if(ee!==null)Oe=ee.max.x-ee.min.x,be=ee.max.y-ee.min.y,De=ee.isBox3?ee.max.z-ee.min.z:1,He=ee.min.x,Je=ee.min.y,ut=ee.isBox3?ee.min.z:0;else{const lt=Math.pow(2,-X);Oe=Math.floor(w.width*lt),be=Math.floor(w.height*lt),w.isDataArrayTexture?De=vt.depth:w.isData3DTexture?De=Math.floor(vt.depth*lt):De=1,He=0,Je=0,ut=0}Y!==null?(ze=Y.x,ot=Y.y,wt=Y.z):(ze=0,ot=0,wt=0);const V=ye.convert(G.format),ge=ye.convert(G.type);let $;G.isData3DTexture?(je.setTexture3D(G,0),$=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(je.setTexture2DArray(G,0),$=z.TEXTURE_2D_ARRAY):(je.setTexture2D(G,0),$=z.TEXTURE_2D),Me.activeTexture(z.TEXTURE0),Me.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),Me.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Me.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);const Xe=Me.getParameter(z.UNPACK_ROW_LENGTH),qe=Me.getParameter(z.UNPACK_IMAGE_HEIGHT),gt=Me.getParameter(z.UNPACK_SKIP_PIXELS),_t=Me.getParameter(z.UNPACK_SKIP_ROWS),Vn=Me.getParameter(z.UNPACK_SKIP_IMAGES);Me.pixelStorei(z.UNPACK_ROW_LENGTH,vt.width),Me.pixelStorei(z.UNPACK_IMAGE_HEIGHT,vt.height),Me.pixelStorei(z.UNPACK_SKIP_PIXELS,He),Me.pixelStorei(z.UNPACK_SKIP_ROWS,Je),Me.pixelStorei(z.UNPACK_SKIP_IMAGES,ut);const hn=w.isDataArrayTexture||w.isData3DTexture,vn=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){const lt=We.get(w),Ft=We.get(G),en=We.get(lt.__renderTarget),bt=We.get(Ft.__renderTarget);Me.bindFramebuffer(z.READ_FRAMEBUFFER,en.__webglFramebuffer),Me.bindFramebuffer(z.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Ut=0;Ut<De;Ut++)hn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,We.get(w).__webglTexture,X,ut+Ut),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,We.get(G).__webglTexture,Ee,wt+Ut)),z.blitFramebuffer(He,Je,He+Oe,Je+be,ze,ot,ze+Oe,ot+be,z.DEPTH_BUFFER_BIT,z.NEAREST);Me.bindFramebuffer(z.READ_FRAMEBUFFER,null),Me.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||We.has(w)){const lt=We.get(w),Ft=We.get(G);Me.bindFramebuffer(z.READ_FRAMEBUFFER,N),Me.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let en=0;en<De;en++)hn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,lt.__webglTexture,X,ut+en):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,lt.__webglTexture,X),vn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ft.__webglTexture,Ee,wt+en):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ft.__webglTexture,Ee),X!==0?z.blitFramebuffer(He,Je,He+Oe,Je+be,ze,ot,ze+Oe,ot+be,z.COLOR_BUFFER_BIT,z.NEAREST):vn?z.copyTexSubImage3D($,Ee,ze,ot,wt+en,He,Je,Oe,be):z.copyTexSubImage2D($,Ee,ze,ot,He,Je,Oe,be);Me.bindFramebuffer(z.READ_FRAMEBUFFER,null),Me.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else vn?w.isDataTexture||w.isData3DTexture?z.texSubImage3D($,Ee,ze,ot,wt,Oe,be,De,V,ge,vt.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D($,Ee,ze,ot,wt,vt.width,vt.height,De,V,vt.data):z.texSubImage3D($,Ee,ze,ot,wt,Oe,be,De,V,ge,vt):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ee,ze,ot,Oe,be,V,ge,vt.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ee,ze,ot,vt.width,vt.height,V,vt.data):z.texSubImage2D(z.TEXTURE_2D,Ee,ze,ot,Oe,be,V,ge,vt);Me.pixelStorei(z.UNPACK_ROW_LENGTH,Xe),Me.pixelStorei(z.UNPACK_IMAGE_HEIGHT,qe),Me.pixelStorei(z.UNPACK_SKIP_PIXELS,gt),Me.pixelStorei(z.UNPACK_SKIP_ROWS,_t),Me.pixelStorei(z.UNPACK_SKIP_IMAGES,Vn),Ee===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&z.generateMipmap($),Me.unbindTexture()},this.initRenderTarget=function(w){We.get(w).__webglFramebuffer===void 0&&je.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?je.setTextureCube(w,0):w.isData3DTexture?je.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?je.setTexture2DArray(w,0):je.setTexture2D(w,0),Me.unbindTexture()},this.resetState=function(){I=0,F=0,W=null,Me.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}const Gr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ds{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Tg=new Fo(-1,1,1,-1,0,1);class wg extends Ct{constructor(){super(),this.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new dt([0,2,0,0,2,0],2))}}const Ag=new wg;class Bo{constructor(e){this._mesh=new St(Ag,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Tg)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Rg extends ds{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof sn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ys.clone(e.uniforms),this.material=new sn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Bo(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class fc extends ds{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Cg extends ds{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Pg{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ue);this._width=i.width,this._height=i.height,t=new Qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:1016}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Rg(Gr),this.copyPass.material.blending=0,this.timer=new Ef}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}fc!==void 0&&(a instanceof fc?i=!0:a instanceof Cg&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Lr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Dg extends ds{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ys.clone(Lr.uniforms),this.material=new lu({name:Lr.name,uniforms:this.uniforms,vertexShader:Lr.vertexShader,fragmentShader:Lr.fragmentShader}),this._fsQuad=new Bo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Lg extends ds{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ve}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Ig={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class cs extends ds{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new Ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Qt(r,a,{type:1016,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const h=new Qt(r,a,{type:1016,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+l,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new Qt(r,a,{type:1016,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+l,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=Ig;this.highPassUniforms=Ys.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new sn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new ue(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ys.clone(Gr.uniforms),this.blendMaterial=new sn({uniforms:this.copyUniforms,vertexShader:Gr.vertexShader,fragmentShader:Gr.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ve,this._oldClearAlpha=1,this._basic=new _n,this._fsQuad=new Bo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ue(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=cs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=cs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],c=a+1<e?t[a+1]:0,u=o+c;s.push((a*o+(a+1)*c)/u),r.push(u)}return new sn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new sn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}cs.BlurDirectionX=new ue(1,0);cs.BlurDirectionY=new ue(0,1);function ua(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new Ct;c.morphTargetsRelative=o;let u=0;for(let l=0;l<n.length;++l){const h=n[l];let f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,g,l),u+=g}}if(t){let l=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+l);l+=n[f].attributes.position.count}c.setIndex(h)}for(const l in r){const h=dc(r[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,h)}for(const l in a){const h=a[l][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let f=0;f<h;++f){const p=[];for(let x=0;x<a[l].length;++x)p.push(a[l][x][f]);const g=dc(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(g)}}}return c}function dc(n){let e,t,i,s=-1,r=0;for(let u=0;u<n.length;++u){const l=n[u];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=l.normalized),i!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const h=l.isInterleavedBufferAttribute?1015:l.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*t}const a=new e(r),o=new rn(a,t,i);let c=0;for(let u=0;u<n.length;++u){const l=n[u];if(l.isInterleavedBufferAttribute){const h=c/t;for(let f=0,p=l.count;f<p;f++)for(let g=0;g<t;g++){const x=l.getComponent(f,g);o.setComponent(f+h,g,x)}}else a.set(l.array,c);c+=l.count*t}return s!==void 0&&(o.gpuType=s),o}const Ng=new Float64Array(1);new Int32Array(Ng.buffer);function Fg(n,e=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);const i=n.index?n.toNonIndexed():n,s=i.attributes.position,r=s.count;let a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let A=0;A<r;A++)a[3*A+0]=s.getX(A),a[3*A+1]=s.getY(A),a[3*A+2]=s.getZ(A)}const o=Math.cos(e),c=(1+1e-10)/t,u=r/3,l=new Float64Array(u*3);for(let A=0;A<u;A++){const y=9*A,_=a[y+0],b=a[y+1],R=a[y+2],E=a[y+3],C=a[y+4],L=a[y+5],D=a[y+6],N=a[y+7],k=a[y+8],I=D-E,F=N-C,W=k-L,H=_-E,q=b-C,ce=R-L,Z=F*ce-W*q,J=W*H-I*ce,B=I*q-F*H,j=1/(Math.sqrt(Z*Z+J*J+B*B)||1);l[3*A+0]=Z*j,l[3*A+1]=J*j,l[3*A+2]=B*j}const h=new Int32Array(r),f=new Float64Array(r*3);let p=1;for(;p<r*2;)p<<=1;const g=p-1,x=new Int32Array(p);let d=0;for(let A=0;A<r;A++){const y=3*A,_=Math.trunc(a[y+0]*c),b=Math.trunc(a[y+1]*c),R=Math.trunc(a[y+2]*c);let E=(Math.imul(_,73856093)^Math.imul(b,19349663)^Math.imul(R,83492791))&g;for(;;){const C=x[E];if(C===0){const D=3*d;f[D+0]=_,f[D+1]=b,f[D+2]=R,x[E]=d+1,h[A]=d++;break}const L=3*(C-1);if(f[L+0]===_&&f[L+1]===b&&f[L+2]===R){h[A]=C-1;break}E=E+1&g}}const m=new Int32Array(d+1);for(let A=0;A<r;A++)m[h[A]+1]++;for(let A=0;A<d;A++)m[A+1]+=m[A];const v=new Int32Array(r),S=m.slice(0,d);for(let A=0;A<u;A++){const y=3*A;v[S[h[y+0]]++]=A,v[S[h[y+1]]++]=A,v[S[h[y+2]]++]=A}const M=new Float32Array(r*3);for(let A=0;A<u;A++){const y=3*A,_=l[y+0],b=l[y+1],R=l[y+2];for(let E=0;E<3;E++){const C=y+E,L=h[C];let D=0,N=0,k=0;for(let F=m[L],W=m[L+1];F<W;F++){const H=3*v[F],q=l[H+0],ce=l[H+1],Z=l[H+2];_*q+b*ce+R*Z>o&&(D+=q,N+=ce,k+=Z)}const I=1/(Math.sqrt(D*D+N*N+k*k)||1);M[3*C+0]=D*I,M[3*C+1]=N*I,M[3*C+2]=k*I}}return i.setAttribute("normal",new rn(M,3,!1)),i}const Ug=new U(0,1,0),pc=new U(1,1,1),jr=!window.matchMedia("(pointer: coarse)").matches,$a=(()=>{const n=[],e=(...s)=>{const[r,a,o]=s.map(([l,h,f,p])=>new U(l,h,f).multiplyScalar(.8).setComponent(p,[l,h,f][p])),c=r.clone().add(a).add(o),u=a.clone().sub(r).cross(o.clone().sub(r));n.push(...u.dot(c)>0?s:[s[0],s[2],s[1]])},t=(s,r,a,o)=>{e(s,r,a),e(s,a,o)},i=(s,r,a,o,c=s)=>{const u=[0,0,0];return[u[s],u[(s+1)%3],u[(s+2)%3]]=[r,a,o],[u[0],u[1],u[2],c]};for(let s=0;s<3;s++){const[r,a]=[(s+1)%3,(s+2)%3];for(const o of[-1,1])t(i(s,o,-1,-1),i(s,o,1,-1),i(s,o,1,1),i(s,o,-1,1));for(const o of[-1,1])for(const c of[-1,1])t(i(s,-1,o,c,r),i(s,1,o,c,r),i(s,1,o,c,a),i(s,-1,o,c,a))}for(const s of[-1,1])for(const r of[-1,1])for(const a of[-1,1])e([s,r,a,0],[s,r,a,1],[s,r,a,2]);return n})();function mc(n){const e=Math.min(...n);if(!jr||e<.05)return new An(...n);const t=Math.min(.045,e*.2),i=new Float32Array($a.length*3),s=new Float32Array($a.length*3);$a.forEach((a,o)=>{const c=a[3];for(let u=0;u<3;u++)i[o*3+u]=a[u]*(n[u]/2-(u===c?0:t));s[o*3+c]=a[c]});const r=new Ct;return r.setAttribute("position",new rn(i,3)),r.setAttribute("normal",new rn(s,3)),r}const gc=(n,e)=>jr&&n>6?Math.max(n,e>.45?36:18):n;class Ze{constructor(){Ui(this,"frame",new $e);Ui(this,"parts",new Map)}add(e,t,i){const s=t.index?t.toNonIndexed():t;s.deleteAttribute("uv"),s.applyMatrix4(i).applyMatrix4(this.frame);const r=this.parts.get(e);return r?r.push(s):this.parts.set(e,[s]),this}place(e,t,i,s=0){this.frame.makeRotationY(s).setPosition(e,t,i)}put(e,t,i=[0,0,0],s=[0,0,0]){const r=new zn().setFromEuler(new an(...s));return this.add(e,t,new $e().compose(new U(...i),r,pc))}box(e,t,i,s){return this.put(e,mc(t),i,s)}cyl(e,t,i,s,r,a=16,o){return this.put(e,new On(t,i,s,gc(a,Math.max(t,i))),r,o)}beam(e,t,i,s){const r=new U(...t),a=new U(...i),o=a.clone().sub(r),c=o.length(),u=new zn().setFromUnitVectors(Ug,o.normalize()),l=r.add(a).multiplyScalar(.5);return this.add(e,mc([s,c,s]),new $e().compose(l,u,pc))}pipe(e,t,i,s=28,r=10){const a=new aa(t.map(o=>new U(...o)),!1,"catmullrom",.35);return this.put(e,new Io(a,jr?s*2:s,i,gc(r,i),!1))}lathe(e,t,i,s=20){const r=t.map(([a,o])=>new ue(a,o));return this.put(e,Fg(new Lo(r,jr?Math.max(s,40):s),.6),i)}build(e=!0){const t=new zt;for(const[i,s]of this.parts){const r=new St(ua(s),i);r.castShadow=e,r.receiveShadow=e,t.add(r),s.forEach(a=>a.dispose())}return this.parts.clear(),t}}const xt=(n,e={})=>new wi({color:n,roughness:.82,metalness:.05,...e}),Kn=(n,e)=>new _n({color:new Ve(n).multiplyScalar(e)}),Og=()=>({rust:xt("#a63f28"),rustDark:xt("#74301f"),steel:xt("#3b6270",{metalness:.2,roughness:.6}),steelDark:xt("#213a44",{metalness:.2,roughness:.6}),yellow:xt("#eba921"),cream:xt("#efdfbd"),brick:xt("#b3563f"),roof:xt("#41505a"),concrete:xt("#a7a598"),ground:xt("#8c9b62",{roughness:1}),gravel:xt("#867d6e",{roughness:1}),leaf:xt("#5f7f45",{roughness:1}),leafDark:xt("#466a42",{roughness:1}),wood:xt("#8b5e3c"),paper:xt("#f7f2e6"),coal:xt("#1d2226",{roughness:.7}),signalRed:xt("#c9302a"),markerGlow:Kn("#ffc832",1.05),smoke:xt("#f7f3ea",{roughness:1}),denim:xt("#2f4468"),jacket:xt("#2468b8"),fur:xt("#26262c"),water:xt("#4d9dba",{roughness:.4}),asphalt:xt("#3c4348"),blossom:xt("#eda3b1",{roughness:1}),skin:xt("#e0a987"),hivis:xt("#f2701d"),gold:xt("#f0b429",{metalness:.35,roughness:.4}),teal:xt("#1f8f8a"),pink:xt("#e5007e"),blue:xt("#1450ff"),lamp:xt("#35505c",{emissive:"#ffc56b",emissiveIntensity:0}),molten:Kn("#ff6a00",1),signal:Kn("#ff3b2a",1),screen:Kn("#24465c",1),codeA:Kn("#58c7e8",1),codeB:Kn("#ffb547",1),codeC:Kn("#7fe0a8",1),heart:Kn("#ff5f7e",1.1),signalGreen:Kn("#4fe3a1",1.1)});class Lt{constructor(e,t){Ui(this,"velocity",0);Ui(this,"value");Ui(this,"time");this.value=e,this.time=t}to(e,t){const i=2/this.time,s=i*t,r=1/(1+s+.48*s*s+.235*s*s*s),a=this.value-e,o=(this.velocity+i*a)*t;return this.velocity=(this.velocity-i*o)*r,this.value=e+(a+o)*r,this.value}set(e){this.value=e,this.velocity=0}}const[Qa,Ir,_c]=[.52,.107,.012],[ja,Jn]=[768,158],go={height:1.84,depth:.45};function Bg(n){var r;const e=document.createElement("canvas");e.width=ja*2,e.height=Jn*n.en.length;const t=e.getContext("2d"),i=()=>{t.fillStyle="#fffaf0",t.fillRect(0,0,e.width,e.height),t.textBaseline="middle",["en","cs"].forEach((a,o)=>n[a].forEach((c,u)=>{const[l,h]=[o*ja,u*Jn];t.fillStyle="#10222b",t.fillRect(l+18,h+18,Jn-36,Jn-36),t.font='800 78px Archivo, "Segoe UI", Arial, sans-serif',t.textAlign="left",t.fillText(c,l+Jn+14,h+Jn*.53,ja-Jn-40),t.fillStyle="#fffaf0",t.textAlign="center",t.fillText(String(n.en.length-1-u),l+Jn/2,h+Jn*.53)}))};i();const s=new Di(e);return s.colorSpace=Gt,s.anisotropy=8,(r=document.fonts)==null||r.load("800 78px Archivo","Žk").then(()=>{i(),s.needsUpdate=!0}).catch(()=>{}),s}function zg(n,e){const t=e.en.length,i=Bg(e),s=t*Ir+(t-1)*_c,r=new Ze().box(n.yellow,[Qa+.08,s+.08,.05],[0,0,-.055]).box(n.steelDark,[Qa+.04,s+.04,.05],[0,0,-.045]).build(!1);r.position.set(0,go.height,-.45);const a=Array.from({length:t},(h,f)=>{const p=new xn(Qa,Ir),g=p.attributes.uv;for(let d=0;d<g.count;d++)g.setXY(d,g.getX(d)/2,1-(f+1-g.getY(d))/t);const x=new St(p,new _n({map:i}));return x.position.y=s/2-Ir/2-f*(Ir+_c),x.userData.floor=f,x.layers.enable(1),r.add(x),x}),[o,c,u]=[new Ve("#ddd3bb"),new Ve("#ffc21f"),new Ve("#85827a")],l=a.map(()=>0);return{group:r,find(h){var f;return((f=h.intersectObjects(a,!1)[0])==null?void 0:f.object.userData.floor)??null},press(h){l[h]=.3},update(h,f,p,g){a.forEach((x,d)=>{l[d]=Math.max(0,l[d]-h),x.position.z=l[d]>0?-.014:0,x.material.color.copy(d===f?c:d===p?u:o).multiplyScalar(1-g*.18)})},setLanguage(h){i.offset.x=h==="cs"?.5:0}}}const it=[16.4,12.4,8.4,4.4],Ri=[9.5,13.7,17.9,22.1],Rn=-20,Ot=12.5,_o=6.1,Et={left:4.3,right:6.6,back:1.5,edge:3.36,front:5,height:.8,steps:3,tread:.42},Gg={from:-17,to:24.3,near:9.7,far:7.9},bi={x:[-33,-25.5,-15,-7,7,14.5,22,29.5],z:10.1},Bn=11,It={left:-38,right:38,back:-21,front:22},Ei={left:-50,right:50,back:-21,front:44,top:40,corner:14},yi=1.6,wn=[0,-6,-12,-18,-24,-30],un=[[-1,-1],[1,-1],[1,1],[-1,1]],Eu=n=>()=>(n=n*16807%2147483647,n/2147483647),xo=()=>new _n({color:"#000000"});function Tu(n,e,t,i){for(const[s,r,a,o]of i){n.beam(e,[s,t+.95,r],[a,t+.95,o],.09);const c=Math.max(1,Math.round(Math.hypot(a-s,o-r)/1.7));for(let u=0;u<=c;u++){const l=u/c;n.beam(e,[s+(a-s)*l,t,r+(o-r)*l],[s+(a-s)*l,t+.95,r+(o-r)*l],.07)}}}function kg(n,e){const{left:t,right:i,back:s,edge:r,front:a,height:o,steps:c,tread:u}=Et,[l,h]=[(t+i)/2,i-t];n.box(e.concrete,[h,o,a-r],[l,o/2,(r+a)/2]),n.box(e.concrete,[h,o,.2],[l,o/2,s+.1]),n.box(e.concrete,[.24,o,r-s],[i-.12,o/2,(s+r)/2]),n.box(e.steelDark,[h,.1,r-s],[l,.1,(s+r)/2]),n.box(e.yellow,[h,.03,.14],[l,o+.01,r+.07]);const f=o/(c+1);for(let g=0;g<c;g++){const x=o-f*(g+1),d=a+u*(g+.5);n.box(e.concrete,[h,x,u],[l,x/2,d]),n.box(e.yellow,[h,.03,.08],[l,x+.01,d+u/2-.04])}n.box(e.yellow,[h,.03,.08],[l,o+.01,a-.04]);const p=a+u*c;for(const g of[t+.07,i-.07])n.beam(e.yellow,[g,o,a],[g,o+.95,a],.08),n.beam(e.yellow,[g,0,p],[g,1.05,p],.08),n.beam(e.yellow,[g,o+.95,a],[g,1.05,p],.09);n.beam(e.yellow,[i-.07,o+.95,r+.1],[i-.07,o+.95,a],.09),n.beam(e.yellow,[i-.07,o,r+.1],[i-.07,o+.95,r+.1],.08),n.beam(e.yellow,[i-.07,o+.5,r+.1],[i-.07,o+.5,a],.06),n.box(e.yellow,[1.5,.62,.1],[5.39,3.95,3.56]),n.put(e.steelDark,new On(.22,.22,.06,3),[5.08,3.92,3.62],[-Math.PI/2,0,0]),n.put(e.steelDark,new On(.22,.22,.06,3),[5.7,3.98,3.62],[Math.PI/2,0,0]),n.box(e.lamp,[1.5,.07,.24],[5.39,3.6,3.62])}function Hg(n){const e=new Ze,t=3.5,{left:i,back:s}=Et;e.box(n.concrete,[i+5.25,.7,10.5],[(i-5.25)/2,.35,0]),e.box(n.concrete,[5.25-i,.7,s+5.25],[(i+5.25)/2,.35,(s-5.25)/2]),kg(e,n),e.lathe(n.rust,[[0,.7],[2.35,.7],[2.35,3.2],[2.75,5],[2.65,6],[1.75,14.2],[1.45,15.2],[1.45,17.6],[0,17.9]],[0,0,0]);for(const[I,F]of[[2.5,2.8],[2.62,7],[2.3,9.8],[2,12.9]])e.cyl(n.rustDark,I,I,.32,[0,F,0],20);e.put(n.yellow,new Gn(3.15,.34,8,28),[0,2.9,0],[Math.PI/2,0,0]);for(const[I,F]of un)e.beam(n.steel,[I*t,.6,F*t],[I*t,20,F*t],.42);const r=[.7,...[...it].reverse(),20];for(let I=0;I<r.length-1;I++)un.forEach(([F,W],H)=>{const[q,ce]=un[(H+1)%4];W===1&&ce===1||I===4&&F===-1&&q===-1||(e.beam(n.steel,[F*t,r[I],W*t],[q*t,r[I+1],ce*t],.16),(F!==1||q!==1)&&e.beam(n.steel,[q*t,r[I],ce*t],[F*t,r[I+1],W*t],.16))});const a=[],o=new zt;it.forEach((I,F)=>{const H=4.35+yi;for(const[j,te,re,ae]of[[4.35*2,1.7+yi,0,H-(1.7+yi)/2],[4.35*2,1.7,0,.85-4.35],[1.7,4.35*2,4.35-.85,0],[1.7,4.35*2,.85-4.35,0]])e.box(n.steelDark,[j,.26,te],[re,I,ae]);const q=4.35-.08,ce=F===0?[[-q,H-.08,-q,1.7],[-q,-.4,-q,-q]]:[[-q,H-.08,-q,-q]];Tu(e,n.yellow,I+.1,[...ce,[-q,-q,q,-q],[q,-q,q,1.9],[q,3.35,q,H-.08],[q,H-.08,-q,H-.08]]);const Z=new Ze,J=xo();for(const[j,te,re,ae]of[[4.35*2+.2,.14,0,H+.05],[4.35*2+.2,.14,0,-4.35-.05],[.14,4.35*2+yi,4.35+.05,yi/2],[.14,4.35*2+yi,-4.35-.05,yi/2]])Z.box(J,[j,.3,te],[re,I,ae]);const B=Z.build(!1).children[0];a.push(B),o.add(B);for(const[j,te]of un)e.box(n.lamp,[.3,.3,.3],[j*(4.35-.3),I+1.1,te>0?H-.25:.3-4.35])});for(const[I,F]of un)e.pipe(n.yellow,[[I*.9,17,F*.9],[I*1.9,18.6,F*1.9],[I*1.5,20.4,F*1.5],[0,21.6,0]],.36,16,8);e.pipe(n.yellow,[[0,21.4,0],[-2.4,22,-2],[-5.4,19,-4.4],[-7.2,13,-6],[-7.2,9.6,-6]],.68,34,12),e.lathe(n.steel,[[0,1.6],[.6,1.6],[2,4.2],[2,8],[.7,9.8],[0,9.8]],[-7.2,0,-6],14);for(const[I,F]of un)e.beam(n.steelDark,[-7.2+I*1.7,0,-6+F*1.7],[-7.2+I*1.5,5,-6+F*1.5],.24);e.cyl(n.steelDark,.62,.8,7.5,[0,24,0],10);const c=[];for(let I=0;I<=40;I++){const F=I/40*Math.PI*5,W=2.5-I*.012;c.push([Math.cos(F)*W,20.4+I/40*5.6,Math.sin(F)*W])}e.pipe(n.steel,c,.2,130,6);for(let I=0;I<=40;I+=4)e.beam(n.steel,[0,c[I][1],0],c[I],.1);e.cyl(n.steel,2.9,2.3,.5,[0,26.5,0],18),e.cyl(n.lamp,2.7,2.7,1.35,[0,27.4,0],18);for(let I=0;I<9;I++){const F=I/9*Math.PI*2;e.beam(n.steelDark,[Math.cos(F)*2.72,26.7,Math.sin(F)*2.72],[Math.cos(F)*2.72,28.1,Math.sin(F)*2.72],.12)}e.cyl(n.steelDark,2.3,3,.4,[0,28.25,0],18),e.beam(n.steelDark,[0,28.3,0],[0,32.4,0],.16),e.box(n.signal,[.34,.34,.34],[0,32.5,0]);for(const I of[-.9,.9])e.beam(n.steel,[-14.5,.4,2+I],[-3.4,18.4,.4+I],.26),e.beam(n.steel,[-14.5,1.7,2+I],[-3.4,19.7,.4+I],.16);for(let I=0;I<13;I++){const F=I/13,W=(I+1)/13,H=(q,ce,Z)=>[-14.5+11.1*q,.4+18*q+ce,2-1.6*q+Z];for(const q of[-.9,.9])e.beam(n.steel,H(F,0,q),H(W,1.3,q),.1);for(const q of[-.9,.9])e.beam(n.steel,H(F,0,q),H(F,-1.25,q),.1);e.beam(n.steel,H(F,-1.25,-.9),H(F,-1.25,.9),.12)}e.beam(n.steelDark,[-9,0,.4],[-8.8,9.5,.24],.26),e.beam(n.steelDark,[-9,0,2],[-8.8,9.5,2.12],.26),e.box(n.concrete,[1.7,.7,3],[1,.75,3.7]),e.box(n.molten,[.62,.12,3.1],[1,1.12,3.7]),e.box(n.molten,[.9,.9,.2],[1,1.5,2.35]),e.cyl(n.steelDark,1.25,.95,1.5,[1,.85,_o],14),e.cyl(n.molten,1.05,1.05,.08,[1,1.58,_o],14),o.add(e.build());const u=new Ze().box(n.yellow,[1.5,.12,1.5],[0,.26,0]).box(n.yellow,[1.5,.75,.1],[0,.6,.7]).box(n.yellow,[1.5,.75,.1],[0,.6,-.7]).box(n.yellow,[.1,.75,1.5],[.7,.6,0]).box(n.yellow,[.1,.75,1.5],[-.7,.6,0]).cyl(n.steelDark,.26,.26,1.9,[-.45,.1,0],12,[Math.PI/2,0,0]).cyl(n.steelDark,.26,.26,1.9,[.45,.1,0],12,[Math.PI/2,0,0]).build();o.add(u);const l=xo(),h=new Ze().box(n.yellow,[1.5,.2,1.3],[0,0,0]).box(n.yellow,[1.5,.16,1.3],[0,2.65,0]).box(n.steelDark,[1.4,2.6,.08],[0,1.3,-.58]);for(const I of[-.7,.7])for(const F of[-.58,.58])h.beam(n.yellow,[I,0,F],[I,2.65,F],.09);h.box(l,[1.1,.06,.8],[0,2.54,0]);const f=h.build();f.position.set(5.3,it[3],2.6),o.add(f);const[p,g,x,d,m]=[4.62,6.16,1.8,3.42,20.5],v=new Ze;for(const I of[p,g])for(const F of[x,d])v.beam(n.steelDark,[I,0,F],[I,m,F],.14);const S=[.7,...[...it].reverse(),m];S.forEach((I,F)=>{if(v.beam(n.steelDark,[p,I,x],[g,I,x],.12),v.beam(n.steelDark,[g,I,x],[g,I,d],.12),F>0&&v.beam(n.steelDark,[p,S[F-1],x],[g,I,x],.08),I!==m)for(const W of[x,d])v.beam(n.steelDark,[4.2,I,W],[p,I,W],.16)}),v.beam(n.steelDark,[p,m,d],[g,m,d],.12),v.beam(n.steelDark,[p,m,x],[p,m,d],.12);for(const I of[x,d])v.beam(n.steel,[3.5,19.8,3.5],[p,m,I],.16);const[M,A,y]=[5.3,6.46,21.5],_=(A-M)/2,b=M+_;for(const I of[x,d])for(const F of[p,g])v.beam(n.yellow,[F,m,I],[b,y,I],.16);v.beam(n.steelDark,[b,y,x-.1],[b,y,d+.1],.14),o.add(v.build());const R=new Ze().put(n.yellow,new Gn(_,.09,8,24),[0,0,0]);for(let I=0;I<3;I++){const[F,W]=[Math.cos(I*Math.PI/3)*_,Math.sin(I*Math.PI/3)*_];R.beam(n.yellow,[-F,-W,0],[F,W,0],.09)}const E=R.build();E.position.set(b,y,2.6);const C=new Ze().box(n.rustDark,[.3,1.6,.8],[0,0,0]).box(n.yellow,[.32,.16,.82],[0,.5,0]).build();C.position.set(A,0,2.6);const L=I=>{const F=new Ze().box(n.steelDark,[.06,1,.06],[0,-.5,0]).build();return F.position.set(I,y,2.6),F},D=[L(M),L(A)],N=new zt().add(E,C,...D);o.add(N);const k=I=>{f.position.y=I,C.position.y=18.5-I,D[0].scale.y=y-I-2.65,D[1].scale.y=y-C.position.y-.8,E.rotation.z=I/_};return k(it[3]),{group:o,rings:a,skip:u,lift:f,hoist:N,setLift:k,liftMat:l}}function Vg(n){const e=new Ze,t=new zt,i=[];e.box(n.concrete,[17.6,.6,5.4],[15.8,.3,0]),Ri.forEach(s=>{e.lathe(n.cream,[[0,.6],[1.7,.6],[1.7,11.4],[1.6,12.1],[1.28,12.8],[.75,13.25],[0,13.4]],[s,0,0],28);for(const c of[1.1,4.4,7.7,11])e.cyl(n.rust,1.78,1.78,.3,[s,c,0],28);e.cyl(n.rust,.3,.3,.9,[s,13.7,0],10),e.box(n.steelDark,[.86,8.7,.24],[s,6.05,1.72]),e.pipe(n.yellow,[[s,1.9,1.5],[s,1.9,2.5],[s,2.9,3]],.3,10,8);const r=xo(),a=new An(.5,8.2,.14).translate(0,4.1,0),o=new St(a,r);o.position.set(s,1.95,1.84),i.push(o),t.add(o)}),e.pipe(n.yellow,[[23.4,3.1,3],[9,3.1,3],[7.2,3.1,1.7],[5.9,3.1,.2],[4.3,3,-.9],[2.9,2.9,-1.2]],.46,64,12),e.box(n.steelDark,[14.4,.16,1],[15.8,11.4,2.2]),e.beam(n.yellow,[8.6,12.4,2.66],[23,12.4,2.66],.08);for(let s=8.6;s<=23;s+=1.44)e.beam(n.yellow,[s,11.4,2.66],[s,12.4,2.66],.07);return e.cyl(n.brick,.95,1.6,25,[15.8,12.5,-7],16),e.cyl(n.paper,1.07,1.12,1.4,[15.8,21,-7],16),e.cyl(n.paper,1,1.04,1.4,[15.8,24,-7],16),t.add(e.build()),{group:t,gauges:i}}function Wg(n){const e=new Ze,t=Rn,i=12.5,s=(u,l,h)=>{const f=2.3-l/i*1.1;return[t+u*f,l,h*f]},r=[0,3.2,6.2,9.2,i];for(const[u,l]of un)e.beam(n.rust,s(u,0,l),s(u,i,l),.34);for(let u=0;u<r.length-1;u++)un.forEach(([l,h],f)=>{const[p,g]=un[(f+1)%4];e.beam(n.rust,s(l,r[u+1],h),s(p,r[u+1],g),.2),e.beam(n.rust,s(l,r[u],h),s(p,r[u+1],g),.14),e.beam(n.rust,s(p,r[u],g),s(l,r[u+1],h),.14)});for(const u of[-1.2,1.2])e.beam(n.rust,[t-1,i+.4,u],[t-9,0,u*2.1],.42),e.beam(n.rust,[t-3.1,8.9,u*1.25],[t-1.4,7.6,u],.18);e.beam(n.rust,[t-5,6.3,-1.9],[t-5,6.3,1.9],.22),e.box(n.steelDark,[4.2,.25,4.4],[t,i+.1,0]),Tu(e,n.yellow,i+.2,un.map(([u,l],h)=>[t+u*2.05,l*2.05,t+un[(h+1)%4][0]*2.05,un[(h+1)%4][1]*2.05]));for(const[u,l]of un)e.beam(n.rust,[t+u*1.9,i,l*1.7],[t+u*.4,i+4.6,l*1.5],.2);e.box(n.rustDark,[2.4,.4,3.8],[t,i+4.7,0]),e.box(n.signal,[.3,.3,.3],[t,i+5.1,0]),e.box(n.concrete,[6.4,.4,6.4],[t,.2,0]),e.box(n.brick,[6.4,4.6,6.4],[t-13,2.3,0]),e.box(n.roof,[7,.4,7],[t-13,4.8,0]),e.box(n.roof,[4,1.2,4.4],[t-13,5.5,0]);for(const u of[-2,0,2])e.box(n.lamp,[1,2.4,.12],[t-13+u,2.5,3.22]);for(const u of[-2,0,2])e.box(n.lamp,[.12,2.4,1],[t-9.78,2.5,u]);for(const u of[-.7,.7])e.beam(n.steelDark,[t-.2,i+4.1,u],[t-9.9,3.6,u],.07),e.beam(n.steelDark,[t+1.75,i+2.3,u],[t+1.75,.4,u],.07);const a=e.build(),o=new zt;o.position.set(t,i+2.35,0);const c=new Ze;for(const u of[-.7,.7]){c.put(n.yellow,new Gn(1.75,.17,8,30),[0,0,u]);for(let l=0;l<4;l++){const h=l/4*Math.PI,f=Math.cos(h)*1.7,p=Math.sin(h)*1.7;c.beam(n.yellow,[-f,-p,u],[f,p,u],.12)}}return c.cyl(n.steelDark,.22,.22,3.4,[0,0,0],10,[Math.PI/2,0,0]),o.add(c.build()),a.add(o),{group:a,wheels:o}}function xc(n,e,t,[i,s,r],a=0,o=!0){n.box(e.steelDark,[.34,.8,.26],[i,s+.4,r],[0,a,0]),n.cyl(t,.24,.3,.75,[i,s+1.12,r],7),n.put(e.skin,new Cn(.2,2),[i,s+1.66,r]),o&&n.cyl(e.yellow,.1,.24,.16,[i,s+1.82,r],8)}function wu(n,e,t,[i,s,r],a){n.cyl(e.wood,.05*a,.07*a,.5*a,[i,s+.25*a,r],5),n.put(t,new Cn(.34*a,2),[i,s+.72*a,r],[0,i*7,0])}function Xg(n,e,t,i){const s=[[0,3.15,0]];for(let h=0;h<6;h++){const f=h/6*Math.PI*2+.3;s.push([Math.cos(f)*1.05,3.15+Math.sin(f)*.85,Math.sin(h*2.1)*.5])}for(let h=0;h<11;h++){const f=h/11*Math.PI*2;s.push([Math.cos(f)*2.15,3.2+Math.sin(f)*1.42,Math.cos(h*2.7)*.75])}for(let h=1;h<=6;h++)n.beam(e.paper,s[0],s[h],.07),h%2&&n.beam(e.paper,s[h],s[h%6+1],.05);for(let h=0;h<11;h++){const f=1+Math.round(h/11*6-.3+6)%6;n.beam(e.paper,s[f],s[7+h],.05),h%3!==1&&n.beam(e.paper,s[7+h],s[7+(h+1)%11],.04)}n.box(e.steelDark,[4.5,.22,1.9],[0,1.64,0]),n.beam(e.steelDark,[0,1.6,0],[0,3.1,0],.16);for(const h of[-1.35,1.35])n.beam(e.steelDark,[h,1.7,0],[0,2.7,0],.1);const r=new ra(new Cn(1,2),new _n,s.length),a=new $e,o=s.map(([h,f])=>Math.hypot(h,(f-3.15)*1.4)/2.3),c=new Ve("#35c2a8"),u=new Ve("#ff4a0c"),l=new Ve;return r.position.x=i,r.frustumCulled=!1,t.add(r),h=>{const f=h*.42%1.7;s.forEach((p,g)=>{const x=g===0?1:Math.max(0,1-Math.abs(f-o[g]-.18)*2.6),d=(g===0?.36:g<7?.21:.16)*(1+x*.3);r.setMatrixAt(g,a.makeScale(d,d,d).setPosition(...p)),r.setColorAt(g,l.copy(c).lerp(u,x))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}}function qg(n,e,t,i){n.box(e.ground,[4.8,.22,2.4],[0,1.65,0]),n.box(e.water,[.62,.03,2.4],[-1,1.76+.01,0]),n.box(e.asphalt,[4.8,.03,.34],[0,1.76+.02,.42]),n.box(e.asphalt,[.34,.03,2.4],[.75,1.76+.02,0]),n.box(e.wood,[.86,.07,.44],[-1,1.76+.06,.42]);const r=(c,u,l,h,f,p)=>{n.box(p,[l,h,f],[c,1.76+h/2,u]),n.put(e.roof,new Wt(Math.max(l,f)*.78,.42,4),[c,1.76+h+.2,u],[0,Math.PI/4,0]);for(const g of[-l/4,l/4])n.box(e.lamp,[.13,.2,.03],[c+g,1.76+h*.55,u+f/2+.01])};r(1.55,-.45,.85,.75,.7,e.brick),r(-1.95,-.55,.6,.95,.6,e.cream),r(.15,-.65,.62,.6,.55,e.cream),r(2.05,.92,.42,.5,.36,e.rust);for(const[c,u,l]of[[-2.1,.85,.9],[-1.75,1,.7],[-.35,.95,.85],[.2,1,.7],[-.35,-.95,.8],[2.15,-.95,.7]])wu(n,e,e.leaf,[c,1.76,u],l);for(const[c,u,l]of[[1.25,.12,e.hivis],[1.5,.16,e.teal],[1.78,.1,e.yellow],[-.05,.75,e.rust]])n.cyl(l,.055,.08,.24,[c,1.76+.12,u],6),n.put(e.skin,new Cn(.06,2),[c,1.76+.3,u]);const a=[[1.5,-.4,e.hivis,1.15],[-1.95,-.5,e.teal,1.35],[-.05,.8,e.yellow,.45]].map(([c,u,l,h])=>{const f=new Ze().put(l,new yt(.36,14,10),[0,.98,0]).cyl(l,.31,.02,.8,[0,.42,0],14).put(e.paper,new yt(.17,12,8),[0,1,.25]).build();return f.position.set(i+c,1.76+h,u),t.add(f),f}),o=a.map(c=>c.position.y);return c=>a.forEach((u,l)=>{const h=(c*.13+.2+l*.31)%1,f=Math.min(1,h*9)*Math.min(1,(1-h)*9);u.scale.setScalar(Math.max(.001,f*(1+Math.max(0,.12-Math.abs(h-.12))*1.6))),u.position.y=o[l]+Math.abs(Math.sin(c*2+l))*.14,u.rotation.y=Math.sin(c*.7+l)*.4})}function Yg(n,e,t,i){const[s,r,a,o]=[1.56,3,1.2,2.1],c=new Do([new ue(-a,s),new ue(o-a,s+r),new ue(o-a+.25,s+r*.8),new ue(o-a+.3,s)]),u=new oa(c,{depth:4.7,bevelEnabled:!1});n.put(e.leafDark,u,[-2.35,0,0],[0,Math.PI/2,0]);const l=new U(0,o,r).normalize(),h=(S,M,A=.05)=>new U(S*2.1,s+M*r,a-M*o).addScaledVector(l,A),f=[[-1.05,.05],[.2,.09],[.82,.14],[.86,.25],[.2,.31],[-.72,.38],[-.86,.5],[-.2,.56],[.66,.62],[.78,.74],[.2,.8],[-.45,.88],[-.6,.97]],p=new aa(f.map(([S,M])=>h(S,M))),g=new $e,x=(S,M,A=1)=>{const y=p.getTangentAt(S).multiplyScalar(A),_=new U().crossVectors(l,y).normalize();return g.makeBasis(_,l,y).setPosition(p.getPointAt(S).addScaledVector(l,M))};for(let S=0;S<=96;S++)n.add(e.asphalt,new An(.36,.05,.2),x(S/96,0)),S%3===0&&n.add(e.yellow,new An(.03,.02,.1),x(S/96,.03));for(const[S,M]of f.slice(2,11)){if(Math.abs(S)<.7)continue;const A=h(S+Math.sign(S)*.12,M,.12);n.box(e.paper,[.05,.22,.42],[A.x,A.y,A.z],[-.6,0,0])}for(const[S,M,A,y]of[[-.95,.24,.8,1],[.05,.2,.7,0],[.98,.45,.8,1],[.1,.44,.75,1],[-.3,.7,.7,0],[.98,.88,.8,0],[-.98,.72,.85,1],[.6,.93,.7,1]]){const _=h(S,M,0);wu(n,e,y?e.blossom:e.leaf,[_.x,_.y,_.z],A)}const d=h(-.6,.97,0);for(const S of[-.3,.3])n.beam(e.rust,[d.x+S,d.y-.1,d.z],[d.x+S,d.y+.75,d.z],.07);n.box(e.rust,[.95,.09,.12],[d.x,d.y+.75,d.z]),n.box(e.rust,[.72,.06,.08],[d.x,d.y+.56,d.z]);const m=new Ze().box(e.paper,[.24,.1,.5],[0,.11,0]).box(e.steelDark,[.2,.1,.24],[0,.2,-.03]).box(e.rust,[.25,.03,.1],[0,.18,-.24]).box(e.signal,[.2,.03,.02],[0,.12,-.26]).box(e.lamp,[.2,.04,.02],[0,.12,.26]).build(),v=new zt;return v.position.x=i,v.add(m),m.matrixAutoUpdate=!1,t.add(v),S=>{const M=(S*.075+.2)%2,A=M<1,y=Nt.clamp(A?M:2-M,.005,.995);m.matrix.copy(x(y,.02,A?1:-1)),m.matrixWorldNeedsUpdate=!0}}function Zg(n,e,t,i){n.box(e.wood,[2.7,2.5,.12],[-.95,1.54+1.25,-.95]);for(const l of[-2.3,.4])n.box(e.wood,[.1,2.5,.66],[l,1.54+1.25,-.66]);for(let l=0;l<4;l++){if(n.box(e.wood,[2.7,.08,.66],[-.95,1.54+.06+l*.8,-.66]),l===3)continue;let h=-2.18;for(let f=0;h<.22;f++){const p=.13+(f*7+l*5)%4*.035,g=.46+(f*5+l*3)%4*.06;(f+l*4)%9!==7&&n.box([e.rust,e.teal,e.paper,e.yellow,e.steel][(f*3+l)%5],[p,g,.42],[h+p/2,1.54+.1+l*.8+g/2,-.62]),h+=p+.02}}n.box(e.yellow,[.42,1.25,.42],[.72,1.54+.62,.72]),n.box(e.steelDark,[.5,.1,.5],[.72,1.54+1.28,.72]),n.box(e.steelDark,[.04,.22,.16],[.94,1.54+.95,.72]),n.box(e.signal,[.14,.14,.14],[.72,1.54+1.42,.72]),n.box(e.steelDark,[.12,.85,.12],[-2.25,1.54+.42,.82]);const r=1.95;n.box(e.teal,[.62,.72,.5],[r,1.54+.92,.35]),n.box(e.paper,[.54,.44,.46],[r,1.54+1.58,.35]),n.box(e.steelDark,[.44,.22,.04],[r,1.54+1.6,.59]);for(const l of[-.11,.11])n.box(e.signalGreen,[.09,.09,.03],[r+l,1.54+1.61,.62]);n.beam(e.steelDark,[r,1.54+1.8,.35],[r,1.54+2.05,.35],.05),n.put(e.signal,new Cn(.07,2),[r,1.54+2.1,.35]);for(const l of[-.17,.17])n.box(e.steelDark,[.16,.56,.22],[r+l,1.54+.28,.35]);n.beam(e.steelDark,[r-.3,1.54+1.15,.4],[r-.62,1.54+1,.66],.13),n.beam(e.steelDark,[r+.34,1.54+1.2,.35],[r+.42,1.54+.7,.42],.13);for(const[l,h,f]of[[1.3,-.6,9],[1.72,-.75,14],[2.15,-.6,6],[1.5,-.95,5]])for(let p=0;p<f;p++)n.cyl(e.gold,.19,.19,.07,[l+Math.sin(p*5)*.02,1.54+.05+p*.085,h],14);const a=new Ze;for(let l=0;l<8;l++)a.box(l%2?e.paper:e.rust,[.37,.13,.09],[-.2-l*.36,0,0]);const o=a.build();o.position.set(i+.62,1.54+.98,.98);const c=new Ze().cyl(e.gold,.17,.17,.06,[0,0,0],16,[Math.PI/2,0,0]).build();t.add(o,c);const u=l=>Nt.smoothstep(l,0,1);return l=>{const h=(l+2.2)%6,f=Nt.clamp(h/.9,0,1);c.position.set(i+r-.66-f*.36,1.54+1.1+Math.sin(f*Math.PI)*.75-f*.12,.7),c.rotation.y=l*7,c.visible=f<1,o.rotation.z=-1.25*(u((h-.95)/.7)-u((h-4.4)/.9))}}function Kg(n,e,t,i){for(const[r,a,o,c]of[[-1.75,-.35,12,.12],[-.45,.2,17,-.08],[.85,-.3,9,.2],[1.95,.1,5,-.15]]){for(let l=0;l<o;l++){const h=Math.sin(l*7.3+r)*.09,[f,p,g]=[r+h,1.6+l*.13,a-h];n.box(l%5===3?e.yellow:e.paper,[1.02,.11,1.4],[f,p,g],[0,c+h*1.6,0])}const u=1.6+o*.13-.06;for(let l=0;l<5;l++)n.box(e.steelDark,[l%2?.5:.68,.012,.06],[r-(l%2?.09:0),u,a-.42+l*.17],[0,c,0]);n.cyl(r>0?e.rust:e.leaf,.13,.13,.02,[r+.28,u,a+.5],12)}const s=new Ze().put(e.rust,new Gn(.72,.12,8,26),[0,0,0]).cyl(e.gold,.1,.1,.24,[.6,-.6,0],10,[0,0,Math.PI/4]).beam(e.steelDark,[.66,-.66,0],[1.2,-1.2,0],.2).build();return t.add(s),r=>{s.position.set(i+.25+Math.sin(r*.6)*1.15,3.35+Math.sin(r*1.2)*.12,1.05),s.rotation.z=Math.sin(r*.6+.8)*.16}}function Jg(n,e){const t=new zt,i=new Ze,s=(l,h,f=.42)=>{i.cyl(n.steelDark,f,f,.22,[l,f+.32,h],14,[Math.PI/2,0,0]),i.cyl(n.concrete,f*.42,f*.42,.06,[l,f+.32,h+Math.sign(h)*.12],10,[Math.PI/2,0,0])},r=6.4;i.box(n.steelDark,[5.2,.4,2.3],[r,1.15,0]),i.box(n.rust,[3,1.5,1.7],[r+.9,2.1,0]),i.box(n.cream,[3.02,.2,1.73],[r+.9,2.1,0]),i.box(n.rust,[1.8,2.5,2.2],[r-1.5,2.6,0]),i.box(n.cream,[1.82,.2,2.23],[r-1.5,2.1,0]),i.box(n.steelDark,[2.1,.22,2.5],[r-1.5,3.95,0]),i.box(n.lamp,[1.2,.8,2.26],[r-1.5,3.1,0]),i.box(n.lamp,[.1,.8,1.5],[r-.56,3.15,0]),i.box(n.yellow,[.14,.5,1.74],[r+2.42,1.75,0]),i.box(n.lamp,[.2,.36,.36],[r+2.44,2.5,0]),i.cyl(n.steelDark,.2,.26,.8,[r+1.6,3.2,0],10);for(let l=0;l<5;l++)i.box(n.steelDark,[.08,.6,.04],[r+.2+l*.24,2.5,.87]);for(const l of[-1.05,1.05]){i.beam(n.yellow,[r-.4,2.35,l],[r+2.4,2.35,l],.06);for(const h of[.3,1.35,2.4])i.beam(n.yellow,[r+h,1.35,l],[r+h,2.35,l],.06)}for(const l of[-.6,.6])i.cyl(n.steelDark,.2,.14,.4,[r+2.75,1.2,l],10,[0,0,Math.PI/2]);for(const l of[-1.8,-.6,.7,1.9])for(const h of[-.95,.95])s(r+l,h,.48);const a=[[n.steelDark,n.rust],[n.steel,n.yellow],[n.rust,n.cream],[n.teal,n.yellow],[n.steel,n.rust],[n.rust,n.yellow]];wn.forEach((l,h)=>{const[f,p]=a[h];i.box(f,[5.1,.45,2.5],[l,1.2,0]),i.box(p,[5.14,.12,2.54],[l,1.48,0]),i.box(n.steelDark,[1,.2,.3],[l+3,1.05,0]),i.box(n.steelDark,[3.2,.34,1.5],[l,.86,0]);for(let g=0;g<7;g++)i.box(p,[.1,.3,.05],[l-2.2+g*.733,1.2,1.26]);for(const g of[-1.8,-.9,.9,1.8])for(const x of[-.95,.95])s(l+g,x)});const c=[Xg,qg,Yg,Zg,Kg].map((l,h)=>(i.place(wn[h],0,0),l(i,n,t,wn[h])));i.place(0,0,0),t.add(i.build());const u=new zt;for(const l of e)u.add(l.clone());return u.scale.setScalar(.08),u.position.set(wn[5]+.48,1.55,0),t.add(u),t.position.set(0,0,Ot),{group:t,animate:l=>c.forEach(h=>h(l))}}function $g(n){const e=new zt,t=new Ze;for(const d of bi.x)t.cyl(n.steelDark,.07,.11,4.6,[d,2.3,bi.z],6),t.beam(n.steelDark,[d,4.55,bi.z],[d,4.75,bi.z-.8],.09),t.box(n.lamp,[.34,.14,.6],[d,4.7,bi.z-.9]);const{from:i,to:s,near:r,far:a}=Gg;for(const d of[r,a])t.box(n.yellow,[s-i,.02,.13],[(i+s)/2,.085,d]);for(let d=i+1;d<s;d+=1.8)t.box(n.paper,[.5,.02,.1],[d,.085,(r+a)/2]);for(const[d,m,v]of[[32.3,.85,5.8],[34.1,.85,5.8],[35.9,.85,5.8],[33.2,2.35,5.8],[35,2.35,5.8]])t.put(n.concrete,new Gn(.58,.28,8,18),[d,m,v-.35]),t.put(n.concrete,new Gn(.58,.28,8,18),[d,m,v+.1]);for(let d=0;d<5;d++)t.box(d<3?n.molten:n.rustDark,[.55,.4,1.7],d<3?[-8.3+d*.95,.3,4.2]:[-7.83+(d-3)*.95,.7,4.2]);for(const[d,m,v]of[[-36,5.6,0],[-35.2,5.9,1],[-35.7,6.4,0],[-34.8,5.3,2],[-34.9,6.7,1]])t.cyl([n.teal,n.yellow,n.rust][v],.36,.36,1,[d,.55,m],12),t.cyl(n.steelDark,.38,.38,.06,[d,.75,m],12);for(const[d,m,v]of[[-27.5,7,3],[-29.6,7.3,2],[20.5,6.8,3]])for(let S=0;S<v;S++){t.box(n.wood,[1.6,.14,1.4],[d,.16+S*.95,m]);for(const M of[-.4,.4])t.box(S%2?n.cream:n.steel,[.72,.74,1.2],[d+M,.6+S*.95,m])}[[-1.7,.1,7.1,.6],[2.9,.1,6.8,-1.3],[-25.6,.1,5.6,.3],[-24.5,.1,6,-.4],[16.8,.1,5.2,.2],[24.9,.1,5,.9],[23.3,.1,19.6,-.3]].forEach(([d,m,v,S],M)=>xc(t,n,M%3===2?n.teal:n.hivis,[d,m,v],S)),xc(t,n,n.hivis,[12.4,11.45,2.1]);const c=(d,m,v,S)=>{for(const M of[-.22,.22])t.beam(n.steelDark,[d+M,v,m],[d+M,S,m],.06);for(let M=v+.3;M<S;M+=.42)t.beam(n.steelDark,[d-.22,M,m],[d+.22,M,m],.05)};c(8.9,2.2,.3,11.4),c(-3.1,6.2,.1,it[3]);const u=27;t.box(n.asphalt,[5,.1,90],[u,.04,59.6]),t.box(n.asphalt,[5,.1,17],[u,.06,2]),t.box(n.asphalt,[5,.36,4.6],[u,.2,Ot]);for(let d=16.5;d<60;d+=2.6)t.box(n.paper,[.16,.02,1.4],[u,.1,d]);for(const[d,m]of[[-3,Ot+3.1],[3,Ot-3.1]]){t.cyl(n.paper,.09,.11,3.2,[u+d,1.6,m],8);for(const v of[.6,-.6])t.box(n.rust,[1.3,.2,.06],[u+d,2.95,m+.12],[0,0,v]);t.box(n.steelDark,[.9,.42,.12],[u+d,2.25,m+.08]);for(const v of[-.22,.22])t.cyl(n.signal,.13,.13,.06,[u+d+v,2.25,m+.17],12,[Math.PI/2,0,0])}const[l,h]=[u+1.2,1];t.box(n.teal,[2,1.9,1.7],[l,1.6,h-2.6]),t.box(n.lamp,[1.7,.7,.06],[l,2,h-3.47]),t.box(n.lamp,[2.04,.6,.8],[l,2,h-2.8]),t.box(n.cream,[2.2,2.5,4.6],[l,2.05,h+.7]),t.box(n.rust,[2.24,.3,4.64],[l,1.6,h+.7]);for(const d of[-.95,.95])for(const m of[-2.5,.9,2])t.cyl(n.asphalt,.48,.48,.34,[l+d,.5,h+m],14,[0,0,Math.PI/2]);e.add(t.build());const f=Eu(29),p=(d,m,v,S)=>{const M=new ra(d,m,v),A=new $e;for(let y=0;y<v;){const _=(f()-.5)*88,b=15+f()**1.3*17;if(Math.abs(_-u)<3.4)continue;const R=S*(.6+f()*.8);M.setMatrixAt(y++,A.makeRotationY(f()*6).scale(new U(R,R,R)).setPosition(_,0,b))}e.add(M)},g=new Ze;for(const[d,m,v]of[[0,0,0],[.12,.04,-.3],[-.11,.05,.3]])g.put(n.leaf,new Wt(.07,.55,3),[d,.26,m],[0,0,v]);p(g.build().children[0].geometry,n.leaf,480,1);const x=()=>new Cn(.12,1).translate(0,.42,0);return p(x(),n.yellow,110,1),p(x(),n.paper,85,.9),p(x(),n.blossom,65,.9),e}function Qg(n,e){const t=new zt,i=new Ze,s=(x,d,m,v)=>{m.wrapS=m.wrapT=1e3,m.repeat.set(x[0]/v,x[1]/v),m.anisotropy=8;const S=new St(new xn(...x).rotateX(-Math.PI/2),new Nl({map:m,color:"#d3d6c4"}));S.position.set(...d),S.receiveShadow=!0,t.add(S)},r=It.right-It.left;s([400,400],[0,0,60],e.grass,18),s([r,10.4-It.back],[0,.07,(10.4+It.back)/2],e.yard,18);const a=Ei.right-Ei.left;for(let x=It.left+1;x<It.right;x+=2.4)Math.abs(x-27)>3&&i.box(n.wood,[.14,.8,.14],[x,.4,It.front-.25]);i.box(n.wood,[61,.1,.07],[-7,.62,It.front-.25]),i.box(n.wood,[7,.1,.07],[34,.62,It.front-.25]);for(const[x,d]of[[-8.6,5.4],[-9.3,5.4]])i.pipe(x===-8.6?n.yellow:n.concrete,[[-19.5,d,x],[0,d,x],[19.5,d,x]],.3,24,10);for(const x of[-18.5,-4.5,6,19])i.beam(n.steel,[x,0,-8.95],[x,5,-8.95],.28),i.box(n.steel,[.3,.24,1.8],[x,5,-8.95]);i.put(n.coal,new Wt(2.7,2.2,9),[.5,1.1,-10.4]),i.box(n.gravel,[a,.24,4.2],[0,.06,Ot]);for(const x of[-.95,.95])i.box(n.steelDark,[a,.16,.16],[0,.32,Ot+x]);for(let x=Ei.left+.6;x<Ei.right;x+=1.35)i.box(n.wood,[.42,.12,3],[x,.22,Ot]);i.cyl(n.steel,5.4,5.4,7.6,[-12.5,3.8,-14],30),i.lathe(n.steelDark,[[5.5,7.6],[5,8.6],[3,9.6],[0,10]],[-12.5,0,-14],30);for(let x=0;x<15;x++){const d=x/15*Math.PI*2;i.beam(n.steelDark,[-12.5+Math.cos(d)*5.5,0,-14+Math.sin(d)*5.5],[-12.5+Math.cos(d)*5.5,8,-14+Math.sin(d)*5.5],.28)}for(let x=0;x<9;x++){const d=.35+x/9*2.5;i.box(n.lamp,[.8,1.7,.2],[-12.5+Math.cos(d)*5.45,2.2,-14+Math.sin(d)*5.45],[0,Math.PI/2-d,0])}const o=(x,d,m)=>{i.box(n.brick,[m*4.2,4.6,9],[x,2.3,d]);for(let v=0;v<m;v++){const S=x-m*4.2/2+v*4.2+2.1;i.beam(n.roof,[S-2.1,4.6,d],[S-2.1,7,d],.2),i.box(n.roof,[4.9,.25,9.3],[S,5.75,d],[0,0,-.52]),i.box(n.lamp,[.14,1.9,8.4],[S-2,5.65,d]);for(const M of[-.9,.9])i.box(n.lamp,[1,2,.12],[S+M,2.4,d+4.54])}};o(28.5,-14.5,4),o(-28.5,-14.5,4);for(const[x,d,m]of[[3,-16,27],[10,-16.5,31],[17.4,-16,26],[-4,-17,24]])i.cyl(n.brick,.85,1.5,m,[x,m/2,d],14),i.cyl(n.paper,.95,1,1.4,[x,m-3,d],14);t.add(i.build());const c=Eu(11),u=new Nl({map:e.trees,color:"#b4c49c",alphaTest:.5,side:2}),l=[[],[],[],[]],h=[[-19.4,-19.4],[-7.6,-19.6],[-1,-19.8],[6.6,-19.6],[13.6,-19.7],[19.2,-19.4]];for(const x of[It.left+2.6,It.right-2.6])for(const d of[-8.4,-5.6,8.8])h.push([x,d]);h.push([It.left+3.6,15.8],[It.left+4,18.6]),h.push([It.right-1.8,3],[It.right-2.6,0],[It.right-1.6,-2.8]);for(let x=0;x<30;x++){const[d,m]=[(x%2?1:-1)*(40.5+c()*6),-17+x*1.55+c()*2];Math.abs(m-Ot)>2.6&&h.push([d,m])}h.forEach(([x,d],m)=>l[m%4].push([x+(c()-.5),d,6+c()*3.4]));const f=new zt;t.add(f);const p=[...l,...[0,1,2,3].map(x=>Array.from({length:7},(d,m)=>[-46+(m*4+x)*3.4+c()*2,34+c()*7,7+c()*4]))].map((x,d)=>{const m=d%4,v=new xn(1,1).translate(0,.485,0),S=v.attributes.uv;for(let y=0;y<4;y++)S.setX(y,(S.getX(y)+m)/4),v.attributes.normal.setXYZ(y,-.2,.75,.6);const M=new ra(v,u,x.length),A=new $e;return x.forEach(([y,_,b],R)=>M.setMatrixAt(R,A.makeScale(b,b,b).setPosition(y,0,_))),M.castShadow=d<4,M.frustumCulled=!1,(d<4?t:f).add(M),v.attributes.position});return{group:t,front:f,faceCamera:x=>{for(const d of p){for(let m=0;m<4;m++){const v=m%2?.5:-.5;d.setX(m,v*Math.cos(x)),d.setZ(m,-v*Math.sin(x))}d.needsUpdate=!0}}}}const jg={0:[[-3.95,-3.2,5,5.7],[2.65,3.4,4.95,5.7]],1:[[-3.15,-1.35,2.4,3.3],[-3.95,-3.35,5.05,5.7],[3.2,3.95,5.05,5.7]],2:[[-3.95,-1.7,4.75,5.75],[1.75,2.35,5.05,5.7]],3:[[-3.85,-2.95,4.95,5.7]]},kr=5,[vc,Mc]=[512,288];function Sc(n,e){const t=document.createElement("canvas");t.width=n*kr,t.height=e;const i=t.getContext("2d");return Au(t,()=>{const r=(u,l,h,f,p,g="left")=>{i.font=`800 ${f}px Archivo, "Segoe UI", Arial, sans-serif`,i.fillStyle=p,i.textAlign=g,i.fillText(u,l,h)},a=(u,l,h)=>{i.setTransform(1,0,0,1,u*n,0);const f=i.createLinearGradient(0,0,n,e);f.addColorStop(0,l),f.addColorStop(1,h),i.fillStyle=f,i.fillRect(0,0,n,e)};i.textBaseline="middle";const[o,c]=[n/2,e>n];a(0,"#0c2f3a","#17606c"),r("SCREENTIX",o,e*.4,42,"#ffffff","center"),i.fillStyle="#f0e500",i.fillRect(o-62,e*.4+34,124,8),r("● LIVE",o,e*.4+78,28,"#4fe3a1","center"),a(1,"#fff6df","#f6dfab"),r("MENU",26,48,50,"#7a2c1a"),[["Espresso","55"],["Latte","79"],["Svíčková","199"],["Kofola","45"]].forEach(([u,l],h)=>{const f=112+h*(c?72:44);r(u,26,f,30,"#2b2320"),r(l,n-26,f,30,"#c2412a","right")}),a(2,"#e5007e","#ff8a3c"),r("−30 %",o,e*.43,c?88:116,"#ffffff","center"),r("NEW 2026",o,e*.43+82,34,"#ffffff","center"),a(3,"#101a4a","#2b3fae"),r("HALL A",26,46,44,"#f0e500"),[["17:00","Keynote"],["18:30","Real-time UI"],["20:00","Cloud"],["21:00","Party"]].forEach(([u,l],h)=>{const f=110+h*(c?78:46);r(u,26,f,26,"#9db2ff"),r(l,108,f,26,"#ffffff")}),a(4,"#f0e500","#ffd000"),r("AHOJ!",o,e*.4,c?82:100,"#0c2f3a","center"),r("WELCOME",o,e*.4+76,36,"#0c2f3a","center"),i.setTransform(1,0,0,1,0,0)},"Š")}function e_(){const n=document.createElement("canvas");n.width=1024,n.height=600;const e=n.getContext("2d");return Au(n,()=>{e.fillStyle="#1d3a34",e.fillRect(0,0,1024,600),e.lineCap=e.lineJoin="round";const i=(l,h,f,p,g="#f2efe2")=>{e.font=`700 ${p}px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive`,e.fillStyle=g,e.fillText(l,h,f)},s=(l,...h)=>{e.strokeStyle=l,e.lineWidth=6,e.beginPath(),h.forEach(([f,p],g)=>g?e.lineTo(f,p):e.moveTo(f,p)),e.stroke()},r=(l,h,f,p,g)=>s(l,[h,f],[h+p,f+3],[h+p-2,f+g],[h+2,f+g-2],[h,f]),[a,o,c,u]=["#f2efe2","#7fc4ff","#ffe07a","#ff9fb4"];r(a,50,50,400,480),s(a,[50,120],[450,122]),i("logo",72,100,34,c);for(const l of[78,90,102])s(a,[395,l],[428,l]);r(o,80,150,340,170),s(o,[80,320],[190,215],[260,285],[320,240],[420,318]);for(const l of[80,200,320])r(u,l,355,100,90);for(const l of[475,500])s(a,[80,l],[l===475?400:310,l]);i("<template>",520,105,46,o),i('v-for="web"',560,170,40,c),i("</template>",520,232,46,o),["design","code","deploy"].forEach((l,h)=>{const f=330+h*86;r(a,530,f-42,200,60),i(l,556,f,36,h===2?u:a),h<2&&s(c,[630,f+22],[630,f+40],[618,f+30],[630,f+40],[642,f+30])}),s(a,[820,520],[815,430],[838,395],[856,425],[890,425],[908,395],[930,430],[925,520],[820,520]);for(const l of[852,892])s(a,[l,458],[l,464]);s(a,[925,510],[975,490],[965,440])})}function Au(n,e,t){var s;e();const i=new Di(n);return i.colorSpace=Gt,i.anisotropy=8,i.wrapS=1e3,t&&((s=document.fonts)==null||s.load("800 40px Archivo",t).then(()=>{e(),i.needsUpdate=!0}).catch(()=>{})),i}function t_(n){const e=new Ze().cyl(n.steelDark,.04,.05,.3,[0,.27,0],12).box(n.coal,[.54,.1,.52],[0,.45,.04]).box(n.coal,[.5,.56,.09],[0,.88,-.29],[-.08,0,0]).beam(n.steelDark,[0,.42,-.2],[0,.72,-.31],.07).build(),t=new Ze;for(let s=0;s<5;s++){const[r,a]=[Math.sin(s*1.2566)*.32,Math.cos(s*1.2566)*.32];t.beam(n.steelDark,[0,.13,0],[r,.09,a],.06).put(n.coal,new yt(.05,10,8),[r,.05,a])}e.add(t.build());const i=new Ze().box(n.rust,[.4,.5,.2],[0,.84,-.47]).box(n.yellow,[.25,.17,.06],[0,.76,-.59]).build();return e.add(i),{group:e,pack:i}}function n_(n){const e=new zt,t=new Ze,i=(E,C,L,D=0)=>{const N=it[E]+.13;return t.place(C,N,L,D),new $e().makeRotationY(D).setPosition(C,N,L)},s={map:Sc(Mc,vc),faces:[]},r={map:Sc(vc,Mc),faces:[]},a=(E,C,L,D,N,k=0,I=0,F=0)=>{const W=new xn(L,D),H=W.attributes.uv;for(let ce=0;ce<H.count;ce++)H.setX(ce,(H.getX(ce)*.998+.001+F)/kr);const q=new $e().makeRotationFromEuler(new an(k,I,0,"YXZ")).setPosition(...N);E.faces.push(W.applyMatrix4(C.clone().multiply(q)))},o=(E,C,L,D)=>{const N=i(0,E,C,L);t.box(n.steelDark,[.82,.07,.5],[0,.035,0]),t.box(n.coal,[.74,1.95,.14],[0,1.04,0]);for(const k of[1,-1])t.box(n.pink,[.62,.06,.02],[0,.5,k*.071]),a(s,N,.63,1.12,[0,1.3,k*.074],0,k>0?0:Math.PI,D)};o(-3.58,5.35,.45,0),o(-2.3,2.3,.12,2);let c=i(0,1.95,2.25,-.08);t.box(n.coal,[2.02,1.18,.12],[0,1.78,0]);for(const E of[-.75,.75])t.beam(n.steelDark,[E,0,-.02],[E,1.3,-.02],.09),t.box(n.steelDark,[.12,.06,.7],[E,.03,0]);a(r,c,1.92,1.08,[0,1.78,.066],0,0,3),c=i(0,3.02,5.32,-.4);for(const E of[1,-1]){const C=-.17*E;t.box(n.coal,[.68,1.24,.06],[0,.64,E*.14],[C,0,0]),a(s,c,.56,.995,[0,.67,E*.172],-.17,E>0?0:Math.PI,4)}c=i(0,-3.45,-1.3,.25),t.cyl(n.steelDark,.05,.05,2.1,[0,1.05,-.06],12),t.cyl(n.steelDark,.3,.34,.07,[0,.035,-.06],20),t.box(n.coal,[1.26,.74,.08],[0,2.2,0]),a(r,c,1.18,.664,[0,2.2,.046],0,0,1);const u=(E,C,L,D,N,k,I=0,F=0)=>{const W=new yt(.5,10,8).scale(C,E,.03).translate(0,E/2,0),H=new $e().makeRotationY(L).multiply(new $e().makeRotationX(D)).setPosition(I,N,F);t.add(k,W,H)},l=(E,C,L)=>{t.cyl(L,E,E*.72,C,[0,C/2,0],20),t.cyl(n.coal,E*.88,E*.88,.02,[0,C,0],20)},h=(E,C,L,D)=>{i(1,E,C,E*3),l(.24*L,.38*L,D);for(let N=0;N<14;N++)u((.75+N%4*.13)*L,.17*L,N*2.4,.18+N/14*.85,.36*L,N%3?n.leaf:n.leafDark)},f=(E,C,L,D)=>{i(1,E,C,C),l(.27,.42,D),t.beam(n.wood,[0,.4,0],[.05,L,.02],.055);for(let N=0;N<16;N++)u(.42,.27,N*2.4,.55+N%3*.32,.75+N/16*(L-.7),N%4?n.leafDark:n.leaf,.04,.01)};f(-3.62,5.38,2.05,n.paper),h(3.58,5.38,1.05,n.teal),f(2.95,2.25,1.75,n.brick),h(-1.05,2.45,.8,n.paper),h(-3.55,1.8,1.15,n.brick),i(1,.45,4.05),t.cyl(n.rust,1.45,1.45,.02,[0,.01,0],40),t.cyl(n.cream,1.25,1.25,.024,[0,.014,0],40),t.cyl(n.teal,.85,.85,.028,[0,.018,0],40),i(1,-2.25,2.8,.06),t.box(n.teal,[1.75,.3,.8],[0,.3,0]),t.box(n.teal,[1.75,.62,.22],[0,.62,-.33],[-.12,0,0]);for(const E of[-.8,.8])t.box(n.teal,[.2,.36,.8],[E,.52,0]);for(const E of[-.34,.34])t.box(n.cream,[.64,.12,.6],[E,.5,.07]);t.box(n.yellow,[.38,.38,.13],[-.48,.74,-.08],[-.25,.2,.15]),t.box(n.rust,[.36,.36,.13],[.5,.73,-.08],[-.25,-.2,-.1]),i(1,-3.42,2.75),t.cyl(n.steelDark,.2,.22,.05,[0,.025,0],20),t.cyl(n.steelDark,.025,.025,1.6,[0,.82,0],8),t.cyl(n.lamp,.17,.29,.34,[0,1.72,0],24),i(1,1.75,2.3,-.05);for(const E of[-.72,.72])t.box(n.wood,[.06,1.9,.34],[E,.95,0]);[.1,.68,1.26,1.87].forEach((E,C)=>{if(t.box(n.wood,[1.5,.05,.34],[0,E,0]),C!==3)for(let L=0;L<11-C*2;L++){const D=.28+(L*7+C*5)%5*.035;t.box([n.rust,n.jacket,n.cream,n.teal,n.yellow,n.brick][(L*5+C)%6],[.075,D,.24],[-.62+L*.086,E+.03+D/2,0])}});for(const[E,C,L]of[[.48,.71,.5],[.36,1.29,.55],[-.35,1.9,.75],[.4,1.9,.55]]){t.cyl(n.paper,.13*L,.1*L,.2*L,[E,C+.1*L,0],14);for(let D=0;D<9;D++)u(.42*L,.13*L,D*2.4,.3+D/9*1.1,C+.18*L,D%2?n.leaf:n.leafDark,E,0)}for(const E of[-2.4,-.4,1.6]){i(1,E,6.03),t.box(n.wood,[1.25,.24,.26],[0,.72,0]);for(let C=0;C<9;C++){const L=-.52+C*.13;u(.34,.11,C*1.9,.35,.8,C%2?n.leaf:n.leafDark,L,0),t.put([n.blossom,n.signalRed,n.yellow][(C+Math.round(E))%3<0?0:(C+Math.round(E+3))%3],new yt(.065,10,8),[L+.03,1.06+C%3*.05,.03*(C%3-1)])}}i(2,-2.82,5.25),t.box(n.gravel,[2.2,.06,.95],[0,.03,0]),t.put(n.gravel,new Wt(.36,.34,18),[.78,.2,.05]),t.put(n.gravel,new Wt(.24,.22,18),[.92,.15,-.22]);for(const E of[.08,.46,.84])t.box(n.concrete,[.62,.05,.56],[-.75,E,-.05]);for(const E of[-1.02,-.48])for(const C of[-.29,.19])t.box(n.concrete,[.06,yc(E,C),.06],[E,yc(E,C)/2+.08,C]);t.box(n.brick,[.5,.33,.05],[-.75,.27,-.29]),t.box(n.brick,[.05,.33,.42],[-1.02,.27,-.05]),t.box(n.brick,[.3,.2,.05],[-.86,.58,-.29]);const p=(E,C)=>{t.box(n.hivis,[.14,.02,.14],[E,.07,C]),t.put(n.hivis,new Wt(.05,.17,14),[E,.16,C]),t.cyl(n.paper,.026,.034,.035,[E,.16,C],14)};for(const[E,C]of[[-.35,.36],[.1,.38],[.55,.36]])p(E,C);const g=E=>{for(const C of[-.14,.14]){E.box(n.coal,[.46,.13,.09],[0,.07,C]);for(const L of[-.23,.23])E.cyl(n.coal,.065,.065,.09,[L,.07,C],14,[Math.PI/2,0,0])}},x=new Ze().box(n.yellow,[.42,.15,.2],[.03,.2,0]).box(n.yellow,[.18,.18,.2],[-.12,.34,0]).box(n.screen,[.13,.11,.21],[-.11,.36,0]).cyl(n.steelDark,.014,.014,.13,[.14,.33,.05],8).box(n.steelDark,[.05,.2,.42],[.36,.13,0],[0,0,.15]);for(const E of[-.17,.17])x.beam(n.steelDark,[0,.12,E],[.34,.1,E],.03);g(x);const d=x.build();e.add(d);const m=(E,C,L,D)=>{const N=new Ze;g(N);const k=N.build(),I=new Ze().box(n.yellow,[.36,.15,.28],[-.06,.24,0]).box(n.yellow,[.16,.2,.13],[.06,.38,.07]).box(n.screen,[.12,.13,.135],[.085,.4,.07]).beam(n.yellow,[.08,.27,-.06],[.42,.62,-.06],.06).beam(n.yellow,[.42,.62,-.06],[.62,.3,-.06],.05).beam(n.steelDark,[.2,.27,-.06],[.33,.5,-.06],.03).box(n.steelDark,[.13,.13,.16],[.59,.24,-.06],[0,0,.5]).build();return k.add(I),k.position.set(E,it[2]+.13,C),k.rotation.y=L,k.scale.setScalar(D),e.add(k),I},v=[m(2.05,5.38,2.5,1.1),m(-1.35,2.75,-.6,1)],S=(E,C,L,D)=>{i(2,E,C),t.box(n.concrete,[.55,.12,.55],[0,.06,0]);const N=.09;for(const[W,H]of[[-N,-N],[N,-N],[N,N],[-N,N]])t.beam(n.yellow,[W,.1,H],[W,L,H],.03);const k=Math.round(L/.26);for(let W=0;W<k;W++){const[H,q]=[.12+W/k*(L-.12),.12+(W+1)/k*(L-.12)],ce=W%2?N:-N;for(const Z of[-N,N])t.beam(n.yellow,[ce,H,Z],[-ce,q,Z],.018).beam(n.yellow,[Z,H,ce],[Z,q,-ce],.018)}const I=new Ze().box(n.steelDark,[.24,.08,.24],[0,.04,0]).box(n.paper,[.16,.2,.16],[.04,-.1,.17]).beam(n.yellow,[0,.05,0],[0,.45,0],.05);for(const W of[-.06,.06])I.beam(n.yellow,[-D*.38,.09,W],[D,.09,W],.025);I.beam(n.yellow,[-.05,.2,0],[D,.2,0],.025);for(let W=0;W<12;W++)I.beam(n.yellow,[W/12*D,W%2?.2:.09,0],[(W+1)/12*D,W%2?.09:.2,0],.016);I.beam(n.steelDark,[0,.45,0],[D*.75,.2,0],.012).beam(n.steelDark,[0,.45,0],[-D*.36,.1,0],.012),I.box(n.concrete,[.2,.26,.18],[-D*.34,-.03,0]),I.beam(n.steelDark,[D*.72,.08,0],[D*.72,-.62,0],.014).box(n.brick,[.24,.13,.16],[D*.72,-.68,0]);const F=I.build();return F.position.set(E,it[2]+.13+L,C),e.add(F),F},M=[S(2.35,2.35,2.35,1.25),S(-3.72,5.5,1.75,.95)],A=[],y=(E,C,L,D,N,k)=>{const I=D*.586,F=i(3,E,C,L);t.box(n.wood,[D+.12,I+.12,.06],[0,N,0]),t.box(n.wood,[D*.8,.04,.12],[0,N-I/2-.05,.07]);for(const[W,H]of[n.paper,n.codeA,n.yellow,n.blossom].entries())t.box(H,[.09,.025,.025],[-D*.25+W*.14,N-I/2-.02,.09]);if(k)for(const W of[-1,1]){t.beam(n.wood,[W*(D/2+.08),.08,0],[W*(D/2+.08),N+I/2+.05,0],.07),t.box(n.wood,[.08,.06,.62],[W*(D/2+.08),.09,0]);for(const H of[-.26,.26])t.put(n.coal,new yt(.045,10,8),[W*(D/2+.08),.045,H])}A.push(new xn(D,I).applyMatrix4(F.multiply(new $e().makeTranslation(0,N,.034))))};y(-2.35,2.62,.16,1.85,1.5,!0),y(2.2,2.45,-.12,1.3,1.45,!0);for(const E of[0,Math.PI])y(-3.4+Math.sin(.5+E)*.05,5.32+Math.cos(.5+E)*.05,.5+E,.82,.86,!1);i(3,-3.4,5.32,.5);for(const E of[-.36,.36])for(const C of[-.2,.2])t.beam(n.wood,[E,0,C],[E,.65,0],.05);e.add(t.build());const _=[],b=(E,C)=>{const L=new _n({map:C});return _.push(L),e.add(new St(ua(E),L)),E.forEach(D=>D.dispose()),L};b(s.faces,s.map),b(r.faces,r.map);const R=b(A,e_());return{group:e,update(E,C){const[L,D]=[Math.floor(E/4),E/4%1],N=Math.min(1,D/.13),k=(L+N*N*(3-2*N))%kr;s.map.offset.x=r.map.offset.x=k/kr;for(const F of _)F.color.setScalar(.94);R.color.setScalar(.86-C*.42);const I=Math.sin(E*.55);d.position.set(-2.75+I*.28,it[2]+.19,5.27+Math.sin(E*9)*.002),v.forEach((F,W)=>F.rotation.y=Math.sin(E*.4+W*2)*.8),M.forEach((F,W)=>F.rotation.y=W?-.3+Math.sin(E*.23)*.55:3.6+Math.sin(E*.19+1)*.6)}}}const yc=(n,e)=>n>-.6&&e<0?.95:.76,[bc,eo]=[1200,460],to="#1c2742",no="#eee6d2";function i_(){const n=document.createElement("canvas");n.width=bc,n.height=eo;const e=n.getContext("2d");e.lineCap=e.lineJoin="round";const t=l=>{e.beginPath(),e.moveTo(...l[0]);for(let h=1;h<l.length-1;h++){const[[f,p],[g,x]]=[l[h],l[h+1]];e.quadraticCurveTo(f,p,(f+g)/2,(p+x)/2)}e.lineTo(...l[l.length-1])},i=(l,...h)=>{t(h),e.closePath(),e.fillStyle=l,e.fill(),e.strokeStyle=to,e.lineWidth=4,e.stroke()},s=(l,h,...f)=>{t(f),e.strokeStyle=l,e.lineWidth=h,e.stroke()},r=(l,h)=>{for(const[f,p]of[[4,to],[0,h]]){e.fillStyle=p;for(const[g,x,d]of l)e.beginPath(),e.arc(g,x,d+f,0,Math.PI*2),e.fill()}},a=(l,h,f)=>{const p=new aa(l.map(([m,v])=>new U(m,v,0))),g=Math.round(p.getLength()/(h*.8)),x=[],d=[];for(let m=0;m<=g;m++){const[v,S]=[p.getPointAt(m/g),p.getTangentAt(m/g)],M=h*(.75+m*7%5*.1);x.push([v.x,v.y,M]),d.push([v.x-S.y*-h*.5,v.y+S.x*h*.5,M*.42]);let A=Math.atan2(S.y,S.x)-1.35+m*3%4*.2,[y,_]=[v.x,v.y];const b=f*(.75+m*5%4*.17);for(let R=0;R<14;R++)y+=Math.cos(A)*b/14,_+=Math.sin(A)*b/14,A+=.1,x.push([y,_,h*.42*(1-R/16)])}r(x,no),e.fillStyle="#9cc3cb";for(const[m,v,S]of d)e.beginPath(),e.arc(m,v,S,0,Math.PI*2),e.fill()},o=(l,h,f,p,g)=>{r(Array.from({length:g},(x,d)=>[l+d*.618%1*f,h+(d*d*.137+d*.29)%1*p,2.5+d%3]),no)},c=e.createLinearGradient(0,0,0,eo);c.addColorStop(0,"#e5a98f"),c.addColorStop(.45,"#ecc9ab"),c.addColorStop(1,"#e7dabb"),e.fillStyle=c,e.fillRect(0,0,bc,eo),e.fillStyle="#c9b8bf",e.beginPath(),e.ellipse(1010,40,210,46,0,0,Math.PI*2),e.ellipse(1130,86,150,38,0,0,Math.PI*2),e.fill(),i("#4d7693",[560,150],[610,118],[660,58],[672,46],[690,46],[702,58],[754,118],[810,150]),i(no,[642,82],[660,58],[672,46],[690,46],[702,58],[722,82],[704,74],[694,90],[681,76],[668,92],[658,76]),i("#2f5f86",[-20,480],[-20,330],[180,330],[380,230],[520,170],[700,210],[880,250],[1220,220],[1220,480]);for(let l=0;l<4;l++)s(l%2?"#9cc3cb":"#1f3f66",10,[330,300+l*42],[520,220+l*46],[720,262+l*46],[900,300+l*42]);i("#d9a03f",[880,236],[960,262],[1080,252],[1196,158],[1160,262],[1080,312],[950,306]),s(to,4,[905,250],[980,282],[1080,276],[1170,200]),r([[985,252,11],[1018,252,11],[1051,248,11]],"#e9cfae"),i("#234a73",[800,480],[860,370],[960,300],[1050,318],[1120,300],[1220,236],[1220,480]);for(let l=0;l<3;l++)s(["#9cc3cb","#3f7fa6","#9cc3cb"][l],13,[880+l*34,470],[950+l*26,366+l*34],[1070,362+l*34],[1210,300+l*46]);a([[836,420],[880,352],[956,300],[1040,316],[1120,300],[1210,240]],17,62),i("#234a73",[-20,480],[-20,130],[60,92],[180,76],[290,100],[345,170],[300,168],[240,186],[206,250],[236,350],[330,480]);for(let l=0;l<5;l++){const h=l*40;s(l%2?"#3f7fa6":"#9cc3cb",l%2?16:11,[270-h*1.25,480],[204-h,370],[168-h*.9,270],[204-h,190],[262-h*.9,146])}a([[-10,112],[90,82],[190,78],[280,102],[336,160]],21,92),a([[336,160],[286,172],[240,200]],14,74),o(330,30,180,170,26),o(850,180,330,90,16);const u=new Di(n);return u.colorSpace=Gt,u.anisotropy=8,u}const ks=.007;function s_(n){const[e,t]=[1.2,.46],i=new Ze().box(n.blossom,[e,ks,t],[0,ks/2,0]).build(),s=new St(new xn(e-.012,t-.012).rotateX(-Math.PI/2),new wi({map:i_(),roughness:.95}));return s.position.y=ks+.0012,s.receiveShadow=!0,i.add(s),i}const $n=.99,En=.062;function Ec(n){const e=document.createElement("canvas");e.width=512,e.height=320;const t=e.getContext("2d");t.fillStyle="#14161a",t.fillRect(0,0,512,320),t.textAlign="center",t.textBaseline="middle";for(const s of[128,384])t.setTransform(1,0,0,1,s,160),n(t);const i=new Di(e);return i.colorSpace=Gt,i.anisotropy=8,new wi({map:i,roughness:.35,metalness:.25})}const r_=n=>{n.fillStyle="#8be321";for(const[e,t]of[[-46,.86],[0,1],[46,.8]])n.beginPath(),n.moveTo(e-17,-118),n.lineTo(e+15,-104),n.lineTo(e+9,-30),n.lineTo(e+19,-14),n.lineTo(e+2,112*t),n.lineTo(e-7,18),n.lineTo(e-15,2),n.closePath(),n.fill();n.fillStyle="#f4f6f2",n.font='800 25px Archivo, "Segoe UI", Arial, sans-serif',n.fillText("ENERGY",0,136)},a_=n=>{n.fillStyle="#e3141e",n.fillRect(-128,-128,256,12),n.fillRect(-128,116,256,12),n.font='italic 700 104px Georgia, "Times New Roman", serif',n.fillText("cola",0,-26),n.fillStyle="#f6f4f0",n.font='800 50px Archivo, "Segoe UI", Arial, sans-serif',n.fillText("ZERO",0,66)};function o_(n,e){const t=new zt,i=new Ze,s=new wi({color:"#c3c9cd",roughness:.35,metalness:.45}),r=(d,m,v,S)=>{const[M,A,y,_]=e[d],b=new $e().makeRotationY(_).setPosition(M,A,y);i.place(0,0,0);const R=[];for(const{x:C,z:L,turn:D,empty:N}of S){const k=new $e().makeRotationFromEuler(N?new an(Math.PI/2,0,D,"YXZ"):new an(0,D-Math.PI/2,0));N&&k.premultiply(new $e().makeRotationY(D*1.7)),k.setPosition(C,N?En:$n+v/2,L).premultiply(b),R.push(new On(En,En,v*.84,28,1,!0).applyMatrix4(k));for(const I of[1,-1]){const[F,W]=[En,En*.82];i.add(s,new On(I>0?W:F,I>0?F:W,v*.08,28).translate(0,I*v*.46,0),k)}i.add(n.coal,new On(En*.3,En*.3,.003,14).scale(1,1,.75).translate(0,v*.501,En*.38),k),i.add(s,new On(En*.26,En*.26,.007,14).scale(.8,1,1.3).translate(0,v*.505,-En*.12),k)}const E=new St(ua(R),m);E.castShadow=E.receiveShadow=!0,t.add(E)};r(0,Ec(a_),.235,[{x:.77,z:0,turn:.1},{x:-.46,z:.2,turn:.2},{x:-.62,z:.06,turn:-.4},{x:-1.02,z:.3,turn:.5,empty:!0},{x:-1.12,z:.02,turn:2.1,empty:!0}]),r(3,Ec(r_),.3,[{x:.72,z:-.02,turn:.1},{x:.6,z:-.16,turn:-.4},{x:-.42,z:.16,turn:.4},{x:-.98,z:.28,turn:.4,empty:!0},{x:-1.1,z:-.04,turn:1.9,empty:!0}]);const[a,o,c,u]=e[2];i.place(a,o,c,u);const[l,h]=[.85,.1];i.lathe(n.paper,[[0,.004],[.075,.004],[.135,.022],[.135,.028],[.07,.012],[0,.012]],[l,$n,h]),i.lathe(n.paper,[[0,.012],[.05,.012],[.07,.05],[.078,.14],[.07,.14],[.062,.06],[0,.05]],[l,$n,h]),i.put(n.paper,new Gn(.038,.011,10,24),[l+.095,$n+.082,h+.02],[0,-.2,0]),i.cyl(n.wood,.071,.071,.006,[l,$n+.121,h],28);const f=(d,m,v)=>{for(let S=0;S<v;S++)i.cyl(n.paper,.066,.05,.17,[d,$n+.085+S*.032,m],24);i.cyl(n.rust,.0625,.0565,.075,[d,$n+.09,m],24),i.cyl(n.coal,.057,.057,.004,[d,$n+.171+(v-1)*.032,m],24)};f(-.56,.16,4),f(-.76,.06,1),i.place(0,0,0),t.add(i.build());const p=new U(l,$n+.15,h).applyAxisAngle(new U(0,1,0),u).add(new U(a,o,c)),g=new _n({color:"#ffffff",transparent:!0,opacity:.16,depthWrite:!1}),x=Array.from({length:7},()=>{const d=new St(new Cn(.036,2),g);return t.add(d),d});return{group:t,update(d){x.forEach((m,v)=>{const S=(d*.22+v/x.length)%1;m.position.set(p.x+Math.sin(S*7-d*.8)*.02*S,p.y+S*.3,p.z+Math.cos(S*6-d*.6)*.016*S);const M=Math.sin(Math.sqrt(S)*Math.PI);m.scale.set(M,M*1.7,M)})}}}const Cs=new U;function dn(n,e,t,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Cs.copy(e),Cs[i]=0,Cs.normalize();const u=.5*a/(a+o),l=1-Cs.angleTo(n)/c;return Math.sign(Cs[t])===1?l*u:o/(a+o)+u+u*(1-l)}class zo extends An{constructor(e=1,t=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new U,u=new U,l=new U(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=h.length/6,x=new U,d=.5/a;for(let m=0,v=0;m<h.length;m+=3,v+=2)switch(c.fromArray(h,m),u.copy(c),u.x-=Math.sign(u.x)*d,u.y-=Math.sign(u.y)*d,u.z-=Math.sign(u.z)*d,u.normalize(),h[m+0]=l.x*Math.sign(c.x)+u.x*r,h[m+1]=l.y*Math.sign(c.y)+u.y*r,h[m+2]=l.z*Math.sign(c.z)+u.z*r,f[m+0]=u.x,f[m+1]=u.y,f[m+2]=u.z,Math.floor(m/g)){case 0:x.set(1,0,0),p[v+0]=dn(x,u,"z","y",r,i),p[v+1]=1-dn(x,u,"y","z",r,t);break;case 1:x.set(-1,0,0),p[v+0]=1-dn(x,u,"z","y",r,i),p[v+1]=1-dn(x,u,"y","z",r,t);break;case 2:x.set(0,1,0),p[v+0]=1-dn(x,u,"x","z",r,e),p[v+1]=dn(x,u,"z","x",r,i);break;case 3:x.set(0,-1,0),p[v+0]=1-dn(x,u,"x","z",r,e),p[v+1]=1-dn(x,u,"z","x",r,i);break;case 4:x.set(0,0,1),p[v+0]=1-dn(x,u,"x","y",r,e),p[v+1]=1-dn(x,u,"y","x",r,t);break;case 5:x.set(0,0,-1),p[v+0]=dn(x,u,"x","y",r,e),p[v+1]=1-dn(x,u,"y","x",r,t);break}}static fromJSON(e){return new zo(e.width,e.height,e.depth,e.segments,e.radius)}}const Pt=.04,[Hr,Vr]=[16.25,6.55],io=.4,es=.034,vo=.021,Ru=.14,Cu=(()=>{const n=[],e=(t,i,s,r,a=[])=>{r.forEach((o,c)=>{const u=a[c]??1;n.push({x:t,y:i,w:u,label:o,tinted:s}),t+=u})};return e(0,0,!0,["ESC"]),e(2,0,!1,["F1","F2","F3","F4"]),e(6.5,0,!0,["F5","F6","F7","F8"]),e(11,0,!1,["F9","F10","F11","F12"]),e(15.25,0,!0,["DEL"]),e(0,1.3,!1,["~\n`",`!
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
/`]),e(12.25,4.3,!0,["SHIFT"],[1.75]),e(0,5.3,!0,["CTRL","WIN","ALT"],[1.25,1.25,1.25]),e(3.75,5.3,!1,[""],[6.25]),e(10,5.3,!0,["ALT","FN","CTRL"]),["HOME","END","PGUP","PGDN"].forEach((t,i)=>e(15.25,1.3+i,!0,[t])),e(14.25,4.55,!0,["▲"]),e(13.25,5.55,!0,["◀","▼","▶"]),n})();function l_(){var r;const e=document.createElement("canvas");e.width=Hr*88,e.height=Vr*88;const t=e.getContext("2d"),i=()=>{t.textAlign="center",t.textBaseline="middle";for(const{x:a,y:o,w:c,label:u,tinted:l}of Cu){const[h,f,p]=[a*88,o*88,c*88],g=t.createLinearGradient(0,f,0,f+88);g.addColorStop(.1,l?"#6d8fa6":"#e6e1de"),g.addColorStop(.9,l?"#86a8bd":"#f8f5f2"),t.fillStyle=g,t.fillRect(h,f,p,88),t.fillStyle=l?"#f6f8f9":"#6590bd";const x=u.split(`
`),d=x.length>1?23:u.length===1?38:u.length>3&&c<1.2?18:21;t.font=`600 ${d}px Archivo, "Segoe UI", Arial, sans-serif`,x.forEach((m,v)=>t.fillText(m,h+p/2,f+88*(.5+(v-(x.length-1)/2)*.27),p*.72))}};i();const s=new Di(e);return s.colorSpace=Gt,s.anisotropy=8,(r=document.fonts)==null||r.load("600 40px Archivo","Q").then(()=>{i(),s.needsUpdate=!0}).catch(()=>{}),s}function c_(n){const[e,t]=[(n/2-.03)*Pt,.47*Pt],i=Ru*Pt,[s,r]=[e-i,t-i],a=[[-e,-t],[e,-t],[e,t],[-e,t]],o=[[-s,-r],[s,-r],[s,r],[-s,r]],c=[];for(let l=0;l<4;l++){const h=(l+1)%4,[f,p,g,x]=[[a[l][0],0,a[l][1]],[a[h][0],0,a[h][1]],[o[h][0],vo,o[h][1]],[o[l][0],vo,o[l][1]]];c.push(...f,...g,...p,...f,...x,...g)}const u=new Ct;return u.setAttribute("position",new dt(c,3)),u.computeVertexNormals(),u}function u_(n){const e=new wi({color:"#d9d4d0",roughness:.55}),t=new wi({color:"#587a91",roughness:.55}),[i,s]=[-Hr/2*Pt,-Vr/2*Pt],r=new Ze;r.put(n.paper,new zo((Hr+io*2)*Pt,es,(Vr+io*2)*Pt,3,.01),[0,es/2,0]);for(const[f,p,g,x]of[[0,0,1,1],[2,0,4,1],[6.5,0,4,1],[11,0,4,1],[15.25,0,1,1],[0,1.3,15,3],[0,4.3,14,1],[0,5.3,13,1],[15.25,1.3,1,4],[14.25,4.55,1,1],[13.25,5.55,3,1]])r.box(n.coal,[(g+.06)*Pt,.004,(x+.06)*Pt],[i+(f+g/2)*Pt,es,s+(p+x/2)*Pt]);const a=[];for(const f of Cu){const[p,g]=[i+(f.x+f.w/2)*Pt,s+(f.y+.5)*Pt];r.put(f.tinted?t:e,c_(f.w),[p,es+.002,g]);const x=.03+Ru,d=new xn((f.w-x*2)*Pt,(1-x*2)*Pt).rotateX(-Math.PI/2),{position:m,uv:v}=d.attributes;for(let S=0;S<v.count;S++)v.setXY(S,(f.x+f.w/2+m.getX(S)/Pt)/Hr,1-(f.y+.5+m.getZ(S)/Pt)/Vr);a.push(d.translate(p,es+.002+vo,g))}for(const f of[1.55,1.95,2.35])r.box(n.signalGreen,[.09*Pt,.003,.09*Pt],[i+15.12*Pt,es+.002,s+f*Pt]);const o=r.build(),c=new St(ua(a),new wi({map:l_(),roughness:.5}));c.receiveShadow=!0,o.add(c),o.rotation.x=.08,o.position.y=.012;const u=s-io*Pt,l=i+2.6*Pt,h=new Ze().box(n.coal,[.05,.026,.02],[i+.05,.013,u+.03]).box(n.coal,[.05,.026,.02],[-i-.05,.013,u+.03]).box(n.paper,[.03,.014,.04],[l,.04,u-.015]).pipe(n.paper,[[l,.04,u-.03],[l+.01,.02,u-.1],[l-.07,.008,u-.2],[l-.04,.008,u-.33],[l-.04,-.03,u-.4],[l-.04,-.4,u-.39]],.006,24,8).build();return h.add(o),h}function h_(n,e){const[t,i,s]=[.058,.056,.098],r=a=>[0,Math.sin(a)*i,-Math.cos(a)*s];return new Ze().put(e,new yt(1,28,12,0,Math.PI*2,0,Math.PI/2).scale(t,i,s)).pipe(n.steelDark,[.15,.5,.85,1.2,1.5].map(r),.0022,12,6).cyl(n.concrete,.013,.013,.012,[0,Math.sin(.85)*i,-Math.cos(.85)*s],16,[0,0,Math.PI/2]).build()}const f_={experience:[5.45,7],projects:[2,15.5],skills:[15.8,7],contact:[-18.4,6.5]},Tc=[27,11],Nr=[-24.5,12.5],Pu=[{at:[19.7,14.9],via:{experience:Tc,skills:Tc,contact:Nr}},{at:[8.9,10.2],via:{projects:[-1,11.5],contact:[-1,9]}},{at:[-12.2,10.2],via:{projects:[-6,11.5]}},{at:[-22.3,16],via:{experience:Nr,contact:Nr,skills:Nr}},{at:[6.6,-7.4],via:{experience:[8,-3],projects:[26,-4],skills:[26,-6],contact:[-6,-10]}}],ea=["experience","projects","skills","contact"],Ps=1.9,Ds=.4,wc=.28,Ac=128;function d_(n){var r;const e=document.createElement("canvas");e.width=1024,e.height=Ac*ea.length;const t=e.getContext("2d"),i=()=>{t.fillStyle="#fbf5e2",t.fillRect(0,0,e.width,e.height),t.fillStyle="#10222b",t.textAlign="center",t.textBaseline="middle",t.font='800 66px Archivo, "Segoe UI", Arial, sans-serif',["en","cs"].forEach((a,o)=>ea.forEach((c,u)=>t.fillText(n[a][c],o*512+256,(u+.53)*Ac,370)))};i();const s=new Di(e);return s.colorSpace=Gt,s.anisotropy=8,(r=document.fonts)==null||r.load("800 66px Archivo","Žk").then(()=>{i(),s.needsUpdate=!0}).catch(()=>{}),s}function p_(n,e){const t=new Ze,i=d_(e),s=new _n({map:i}),[r,a]=[new Ve("#f4ecd8"),new Ve("#a89a7c")],o=[],c=[],u=[],l=[[0,-Ds/2],[Ps-wc,-Ds/2],[Ps,0],[Ps-wc,Ds/2],[0,Ds/2]],h=new Do(l.map(([g,x])=>new ue(g,x)));for(const{at:[g,x],via:d}of Pu)t.place(g,0,x),t.cyl(n.concrete,.24,.3,.24,[0,.12,0],8),t.cyl(n.steelDark,.075,.09,3.4,[0,1.7,0],8),t.put(n.signalRed,new yt(.13,8,6),[0,3.45,0]),ea.forEach((m,v)=>{const S=(d==null?void 0:d[m])??f_[m],M=Math.atan2(-(S[1]-x),S[0]-g),A=3.12-v*.45;t.place(g,A,x,M),t.put(n.steelDark,new oa(h,{depth:.06,bevelEnabled:!1}),[0,0,-.03]);const y=new $e().makeRotationY(M).setPosition(g,A,x);for(const _ of[1,-1]){const b=new U(0,0,_).transformDirection(y);for(let R=1;R<l.length-1;R++)for(const E of _>0?[0,R,R+1]:[0,R+1,R]){const[C,L]=l[E];o.push(...new U(C,L*.88,_*.034).applyMatrix4(y).toArray()),c.push(...b.toArray());const D=_>0?C/Ps:1-C/Ps;u.push(D/2,1-(v+.5-L/Ds*.96)/ea.length)}}});const f=t.build(),p=new Ct;return p.setAttribute("position",new dt(o,3)),p.setAttribute("normal",new dt(c,3)),p.setAttribute("uv",new dt(u,2)),f.add(new St(p,s)),{group:f,setLanguage(g){i.offset.x=g==="cs"?.5:0},setNight(g){s.color.copy(r).lerp(a,g)}}}const m_=Pu.map(({at:[n,e]})=>[n,e,.2]),Fn=4,so=n=>n===Fn?.72:it[n],pn=.36,ro=1.78,Rc={x:21.8,z:17.4},ta={x:19.4,z:16.4},ts={x:5.3,z:2.6},Fr=[4.62,5.98,2.12,3.18],Cc=2.85,Ti=[32.6,17.6],Tn=[-18.4,5.5],di=[2.9,5.25],Du=[[23.3,19.6,-.3],[-1.7,7.1,.6],[16.8,5.2,.2],[-25.6,5.6,.3]],Pc=[Bn+wn[wn.length-1]-2.7,Bn+9.3],Dc=Et.front+Et.tread*Et.steps,ao=[[.15,1.85,2.2,5.2],[-8.6,-6.1,3.3,5.1],[31.4,36.8,5,6.4],[-15.4,-12.7,.9,3.1],[7.6,24,-1.9,2.5],[-36.2,-29.8,-3.2,3.2],[-21.2,-18.8,-1.2,1.2],[-29.3,-27.4,-2.9,-2.1],[-29.3,-27.4,2.1,2.9],[20.1,36.9,-19,-10],[-36.9,-20.1,-19,-10],[-30.4,-26.7,6.3,8.1],[19.7,21.3,6.1,7.5],[27.1,29.3,-2.6,4.1],[-36.4,-34.4,5,7.1],[Pc[0],Pc[1],11.2,13.8],[Ti[0]-1.6,Ti[0]+1.6,Ti[1]-1.3,Ti[1]+1.1],[Tn[0]-.6,Tn[0]+.6,Tn[1]-.6,Tn[1]+.6],[Et.right-.1,Et.right,Et.edge,Dc],[Et.left,Et.left+.1,Et.front,Dc],[-9.1,-6.9,19.5,20.3],[4.9,7.1,19.5,20.3]],oo=[[0,0,3.55],[1,_o,1.35],[-3.5,3.5,.25],[3.5,3.5,.25],[-3.5,-3.5,.25],[3.5,-3.5,.25],[-7.2,-6,2.1],[-9,.4,.25],[-9,2,.25],[15.8,-7,1.7],[-12.5,-14,5.7],[-22.3,2.3,.35],[-17.7,2.3,.35],[-22.3,-2.3,.35],[-17.7,-2.3,.35],[3,-16,1.6],[10,-16.5,1.6],[17.4,-16,1.6],[-4,-17,1.6],[.5,-10.4,2.6],[Rn+.9,3.1,.3],[24,Ot+3.1,.15],[30,Ot-3.1,.15],[ta.x,ta.z,.01],...bi.x.map(n=>[n,bi.z,.12]),...Du.map(([n,e])=>[n,e,.32]),...m_,[-24.5,6,.32],[2.9,6.8,.32],[24.9,5,.32]],g_=[[-5.25,Et.left,-5.25,5.25,.7],[Et.left,5.25,-5.25,Et.back,.7],[Et.left,Et.right,Et.back,Et.front,Et.height],...Array.from({length:Et.steps},(n,e)=>{const t=Et.front+Et.tread*e;return[Et.left,Et.right,t,t+Et.tread,Et.height*(1-(e+1)/(Et.steps+1))]}),[7,24.6,-2.7,2.7,.6],[Rn-3.2,Rn+3.2,-3.2,3.2,.4],[24.5,29.5,10.2,14.8,.38],[It.left,It.right,10.4,14.6,.18]],jn=(n,e,[t,i,s,r],a=0)=>n>t-a&&n<i+a&&e>s-a&&e<r+a;function Ur(n,e,t){for(const[i,s,r,a]of e){if(!jn(n.x,n.z,[i,s,r,a],pn))continue;const o=[n.x-i+pn,s+pn-n.x,n.z-r+pn,a+pn-n.z],c=o.indexOf(Math.min(...o));c===0?n.x=i-pn:c===1?n.x=s+pn:c===2?n.z=r-pn:n.z=a+pn}for(const[i,s,r]of t){const a=n.x-i,o=n.z-s,c=Math.hypot(a,o);c>=r+pn||c===0||(n.x=i+a/c*(r+pn),n.z=s+o/c*(r+pn))}}function __(n,e){const[t,i]=Ti;e.place(t,0,i,-.25),e.box(n.brick,[3,2.6,2.2],[0,1.3,-.1]),e.box(n.steelDark,[1.9,1.05,.1],[0,1.65,1.02]),e.box(n.lamp,[1.7,.9,.06],[0,1.65,1.08]),e.box(n.wood,[2.3,.1,.5],[0,1.05,1.2]);for(let s=0;s<5;s++)e.box(n.paper,[.44,.02,.58],[.55,1.11+s*.024,1.2],[0,s*.09,0]);e.box(n.roof,[3.5,.22,2.9],[0,2.7,.05]),e.box(n.paper,[1.15,1.5,.12],[0,3.6,.2]),e.box(n.teal,[.36,.4,.03],[-.28,3.98,.28]);for(let s=0;s<6;s++)e.box(n.steelDark,[s<2?.42:.85,.055,.03],[s<2?.22:0,4.08-s*.15-(s>1?.08:0),.28]);e.place(Tn[0],0,Tn[1]),e.box(n.signalRed,[1.15,.24,1.15],[0,.12,0]),e.box(n.signalRed,[1.2,.34,1.2],[0,2.62,0]),e.box(n.signalRed,[.9,.16,.9],[0,2.86,0]);for(const s of[-.5,.5])for(const r of[-.5,.5])e.box(n.signalRed,[.12,2.4,.12],[s,1.3,r]);for(const[s,r,a,o]of[[.9,.04,0,-.5],[.04,.9,-.5,0],[.04,.9,.5,0]])e.box(n.lamp,[s,2,r],[a,1.4,o]);e.box(n.steelDark,[.4,.6,.2],[0,1.45,-.36]),e.beam(n.paper,[-.12,1.3,-.22],[-.12,1.65,-.22],.07),e.place(di[0],it[2]+.13,di[1]),e.cyl(n.teal,.3,.3,.8,[0,.4,0],14),e.cyl(n.steelDark,.32,.32,.05,[0,.55,0],14);for(const s of[-8,6]){e.place(s,0,19.9),e.box(n.wood,[2,.1,.55],[0,.55,0]),e.box(n.wood,[2,.45,.08],[0,.95,.3],[.15,0,0]);for(const r of[-.8,.8])e.box(n.steelDark,[.1,.55,.5],[r,.27,0])}e.place(0,0,0)}function x_(n,e){const t=new St(new Wt(.2,.34,4).rotateX(Math.PI),n.markerGlow);t.visible=!1;const i=new Ze().box(n.gold,[.13,.13,1.1],[0,0,.58]).box(n.paper,[.135,.135,.05],[0,0,.08]).box(n.skin,[.12,.06,.2],[0,-.01,-.06]).box(n.skin,[.04,.05,.1],[-.075,-.01,-.02],[0,.5,0]).build(!1);i.visible=!1;const s={x:Rc.x,z:Rc.z};let r="ground",a=.1,o=0,c=!1,u={x:0,z:0};const l={yaw:.95,pitch:0};let h=null,f=0,p=0,g=0,x={x:0,y:0,run:!1,turn:0},d=null,m=0,v=null,S=Fn,M=null;const A=new Lt(so(Fn),.55);let y=0,_=0,b=null;const R={x:ta.x,y:.1,z:ta.z,turn:.2,pace:0,stride:0,reach:0,following:!1},E=Z=>{const J=.9*Nt.smoothstep(Z,0,1);return[-14.1+10.3*J,1.2+16.7*J,2-1.5*J]},C=Z=>S===Z&&Math.abs(A.value-so(Z))<.06,L=(Z,J)=>g_.reduce((B,j)=>jn(Z,J,j)?Math.max(B,j[4]):B,.08),D={0:[[-1.9,3.2,.3]],1:[],2:[[-2.75,3.5,.3],[-1.85,3.7,.3],[di[0],di[1],.3]],3:[[-1.2,3.05,.3],[3.3,4.7,.3]]},N=(Z,J)=>{b={t:0,from:[s.x,a,s.z],to:Z,area:J},u={x:0,z:0}},k=(Z,J,B,j=s,te=a+ro)=>{const[re,ae]=[Z-j.x,B-j.z];h={yaw:Math.atan2(-re,-ae),pitch:Math.atan2(J-te,Math.hypot(re,ae))}},I=()=>{h={yaw:l.yaw,pitch:0}},F=({section:Z,index:J})=>{if(Z==="experience")return{area:J,x:1.15,z:5.6,at:[.35,it[J]+1.5,3.4]};const B=Z==="projects"?Bn+wn[J]:Z==="skills"?Ri[J]:Tn[0];return Z==="projects"?{area:"ground",x:B,z:r!=="ground"||s.z>Ot?17.6:J===1?10:7.4,at:[B,2.6,Ot]}:Z==="skills"?{area:"ground",x:B,z:8.5,at:[B,6.4,0]}:{area:"ground",x:B,z:Tn[1]+2.1,at:[B,1.6,Tn[1]]}},W=()=>{r="lift",M={to:"buttons",left:.9}},H=(Z,J)=>{let B=0,j=0,te=x.run?8.2:4.7;if(d){const Be=d.x-s.x,oe=d.z-s.z,Se=Math.hypot(Be,oe);Se>.15&&([B,j]=[Be/Se,oe/Se],te=Math.min(5,Se*5))}else{const Be=Math.max(1,Math.hypot(x.x,x.y)),[oe,Se]=[x.x/Be,x.y/Be];B=Math.cos(J)*oe-Math.sin(J)*Se,j=-Math.sin(J)*oe-Math.cos(J)*Se}(typeof r=="number"||r==="lift")&&(te=Math.min(te,4));const re=1-Math.exp(-Z*13);u.x+=(B*te-u.x)*re,u.z+=(j*te-u.z)*re;const ae={x:s.x+u.x*Z,z:s.z+u.z*Z};if(r==="ground"){ae.x=Nt.clamp(ae.x,It.left+.8,It.right-.8),ae.z=Nt.clamp(ae.z,It.back+.8,It.front-.8);const Be=C(Fn)?[]:[[4.6,6,2,3.2]];for(let oe=0;oe<2;oe++)Ur(ae,[...ao,...Be],oo);Object.assign(s,ae),C(Fn)&&jn(s.x,s.z,Fr)&&W()}else{const Be=r==="lift"?S:r,oe=C(Be),Se=(Ke,ie)=>r==="lift"&&(!oe||Be===Fn)?jn(Ke,ie,Fr)||oe&&Ke>4.4:jn(Ke,ie,[-4.02,4.02,2.75,5.7])||Be===0&&jn(Ke,ie,[-4.02,-2.75,-.4,2.8])||oe&&jn(Ke,ie,[3,5.98,2.12,3.18]);r==="lift"&&ae.z<Cc&&(ae.z=Math.min(Cc,Math.max(ae.z,s.z)+Z*1.6)),Be!==Fn&&Ur(ae,[[-1.05,.3,2.4,4.25],...jg[Be]],[[mn[0],mn[1],.4],[3.5,3.5,.2],[-3.5,3.5,.2],...D[Be]]),Se(ae.x,s.z)?s.x=ae.x:u.x=0,Se(s.x,ae.z)?s.z=ae.z:u.z=0,r==="lift"?oe&&!jn(s.x,s.z,Fr)&&(r=Be===Fn?"ground":Be):oe&&jn(s.x,s.z,Fr)&&W()}const Ce=r==="ground"?L(s.x,s.z):r==="lift"?A.value+.1:it[r]+.13;c?(o-=24*Z,a+=o*Z,a<=Ce&&o<0&&(a=Ce,c=!1)):a=r==="lift"?Ce:a+(Ce-a)*Math.min(1,Z*16)},q=Z=>{if(b||r==="trolley")return null;const J=[],B=(j,te,re,ae=0)=>{const[Ce,Be]=[te[0]-s.x,te[2]-s.z],oe=Math.hypot(Ce,Be),Se=oe<.6?1:(-Math.sin(l.yaw)*Ce-Math.cos(l.yaw)*Be)/oe;oe<re&&Se>.35&&J.push({act:j,at:te,score:oe+(1-Se)*5+ae})};if(r==="lift")return C(S)?{act:{kind:"lift",floor:S},at:[ts.x,-9,ts.z]}:null;if(B({kind:"egg",egg:"cat"},[R.x,R.y+1.75,R.z],2.6,R.following?1.5:-1),r==="ground"){if(Math.abs(s.z-Ot)<5.6){const j=Ot+Math.sign(s.z-Ot)*1.3;wn.forEach((te,re)=>B({kind:"stop",section:"projects",index:re},[Bn+te,4.9,j],4.2)),B({kind:"egg",egg:"whistle"},[Bn+5.6,4.7,j],4,.4)}Ri.forEach((j,te)=>B({kind:"stop",section:"skills",index:te},[j,3.9,2.4],6.6)),B({kind:"stop",section:"contact",index:0},[Tn[0],3.4,Tn[1]],3),B({kind:"egg",egg:"permon"},[Rn+.9,2.5,3.1],2.8),B({kind:"cv"},[Ti[0],3.2,Ti[1]+1.2],3.4),Du.forEach(([j,te],re)=>B({kind:"talk",index:re},[j,2.6,te],2.8)),y===0&&B({kind:"trolley",up:!0},[-14.1,3.1,2],3.6)}else{const j=r;B({kind:"stop",section:"experience",index:j},[mn[0],it[j]+2.7,mn[1]],3),j===2&&B({kind:"egg",egg:"duck"},[di[0],it[2]+1.9,di[1]],2.2),j===0&&(y===1&&B({kind:"trolley",up:!1},[-4.6,it[0]+2.2,.65],2.4),Z&&J.push({act:{kind:"egg",egg:"ufo"},at:[24,32.5,-9],score:9}))}return J.sort((j,te)=>j.score-te.score)[0]??null},ce=Z=>{if(R.pace=0,m>0){const he=(1.3/(Math.hypot(R.x-s.x,R.z-s.z)||1)-1)*(1-Math.exp(-Z*8));R.x+=(R.x-s.x)*he,R.z+=(R.z-s.z)*he;return}if(!R.following)return;const J=r==="lift"||r==="trolley"||b!==null,B=Math.hypot(u.x,u.z),j=B>.6,[te,re]=j?[u.x/B,u.z/B]:[-Math.sin(l.yaw),-Math.cos(l.yaw)],[ae,Ce]=[R.x-s.x,R.z-s.z],Be=Math.hypot(ae,Ce),oe={x:R.x,z:R.z};if(J)Object.assign(oe,{x:s.x-te*.35,z:s.z-re*.35});else if(j){const _e=ae*-re+Ce*te<0?-1:1,[he,ke]=ae*te+Ce*re>-.4*Be?[1.5,.8]:[.5,2];Object.assign(oe,{x:s.x-re*_e*he-te*ke,z:s.z+te*_e*he-re*ke})}else Be>2.6&&Object.assign(oe,{x:s.x+ae/Be*1.9,z:s.z+Ce/Be*1.9});r==="ground"?Ur(oe,ao,oo):typeof r=="number"&&Object.assign(oe,{x:Nt.clamp(oe.x,-3.8,3.8),z:Nt.clamp(oe.z,4.5,5.6)});const[Se,Ke]=[oe.x-R.x,oe.z-R.z],ie=Math.hypot(Se,Ke);if(J||ie>9||Math.abs(a-R.y)>2.5){Object.assign(R,{...oe,y:J?a:R.y}),Math.abs(a-R.y)>1&&(R.y=a);return}R.y+=((r==="ground"?L(R.x,R.z):it[r]+.13)-R.y)*Math.min(1,Z*14);const xe=(_e,he)=>{R.turn+=(Nt.euclideanModulo(_e-R.turn+Math.PI,Math.PI*2)-Math.PI)*(1-Math.exp(-Z*he))};if(ie<.5)return xe(Math.atan2(s.x-R.x,s.z-R.z),3);const fe=Math.min(ie,Math.max(3,B*1.35,ie*3.2)*Z);R.x+=Se/ie*fe,R.z+=Ke/ie*fe,r==="ground"&&Ur(R,ao,oo),xe(Math.atan2(Se,Ke),10),R.pace=fe/Z};return{marker:t,arm:i,look:l,at:s,cat:R,get y(){return a},get area(){return r},get action(){return(v==null?void 0:v.act)??null},get liftFloor(){return S},get lift(){return A.value},get trolley(){return E(y)},get x(){return s.x},get z(){return s.z},get talking(){return d&&typeof r=="number"?r:null},see(Z){const J=e?0:1,B=Math.sin(f*5.2)*.012;Z.position.set(s.x,a+ro+J*(Math.abs(Math.sin(p))*.075*g+B)-m*.25,s.z),Z.rotation.set(l.pitch+J*B*.5,l.yaw,J*Math.sin(p)*.007*g,"YXZ")},turn(Z,J){h&&(m>0||Math.abs(Z)+Math.abs(J)<.008)||(h=null,(M==null?void 0:M.to)==="buttons"&&(M=null),l.yaw+=Z,l.pitch=Nt.clamp(l.pitch+J,-1.2,1.25))},setInput(Z,J,B,j=0){x={x:Z,y:J,run:B,turn:j}},jump(){c||b||d||r==="trolley"||r==="lift"||(c=!0,o=7.6)},sendLift(Z){return r==="lift"&&C(S)&&Z!==S?(S=Z,M={to:"exit",left:.55},!0):!1},rideTrolley(Z){const[J,B,j]=E(Z?0:1);N([J,B+.35,j],"trolley"),_=Z?1:-1,h={yaw:Z?-Math.PI/2:Math.PI/2,pitch:Z?.12:-.2}},pet(){m=1.3,R.following=!0;const Z=Math.hypot(R.x-s.x,R.z-s.z)||1;k(s.x+(R.x-s.x)/Z*1.3,R.y+1.25,s.z+(R.z-s.z)/Z*1.3),R.turn=Math.atan2(s.x-R.x,s.z-R.z)},visit(Z,J=!1){if(!Z&&d&&I(),d=null,!Z)return;const B=F(Z);if(J&&r===B.area)return d={x:s.x,z:s.z},k(...B.at);b=null;const j=Math.hypot(B.x-s.x,B.z-s.z)>6||r==="ground"&&s.z>Ot!=B.z>Ot;(r!==B.area||j)&&(r=B.area,Object.assign(s,{x:B.x,z:B.z}),a=r==="ground"?L(s.x,s.z):it[r]+.13,c=!1,_=0,y>0&&(y=r===0?1:0),typeof r=="number"&&(S=r,A.set(it[r])),R.following&&Object.assign(R,r==="ground"?{x:s.x+.9,y:a,z:s.z+1.6}:{x:s.x+1.5,y:a,z:s.z})),d=B,k(...B.at,B,(typeof r=="number"?it[r]+.13:L(B.x,B.z))+ro)},update(Z,J){if(f+=Z,m>0&&m<=Z&&I(),m=Math.max(0,m-Z),A.to(so(S),Z),b){b.t=Math.min(1,b.t+Z/.5);const[te,re,ae]=[b.t,b.from,b.to];s.x=re[0]+(ae[0]-re[0])*te,s.z=re[2]+(ae[2]-re[2])*te,a=re[1]+(ae[1]-re[1])*te+Math.sin(te*Math.PI)*1.1,te===1&&(r=b.area,b=null)}else if(r==="trolley"){y=Nt.clamp(y+_*Z/6.5,0,1);const[te,re,ae]=E(y);Object.assign(s,{x:te,z:ae}),a=re+.35,_>0&&y===1?(N([-3.1,it[0]+.13,.7],0),h={yaw:-2.5,pitch:-.05}):_<0&&y===0&&N([-14.1,.08,4.2],"ground")}else m===0||d?H(Z,l.yaw):u={x:0,z:0};const B=r==="ground"?Fn:typeof r=="number"?r:null;if(B!==null&&Math.hypot(s.x-ts.x,s.z-ts.z)<5.5&&(S=B),r!=="trolley"&&!b&&y>0&&r!==0&&(y=Math.max(0,y-Z/5)),M&&(M.left-=Z,r!=="lift"?M=null:M.to==="buttons"?k(ts.x,A.value+go.height,ts.z-go.depth):M.left<=0&&(h={yaw:S===Fn?Math.PI:Math.PI/2,pitch:-.05}),M&&M.left<=0&&(M=null)),x.turn&&this.turn(-x.turn*Z*2.1,0),h){const te=e?1:1-Math.exp(-Z*5);l.yaw+=(Nt.euclideanModulo(h.yaw-l.yaw+Math.PI,Math.PI*2)-Math.PI)*te,l.pitch+=(h.pitch-l.pitch)*te,!d&&m===0&&r!=="trolley"&&Math.abs(h.pitch-l.pitch)<.01&&(h=null)}const j=c||b||r==="trolley"?0:Math.hypot(u.x,u.z);p+=j*Z*1.9,g+=(Math.min(1,j/4)-g)*Math.min(1,Z*9),i.visible=m>0,i.position.set(.1,-.75+Math.min(1,m*4,(1.3-m)*5)*.83,-1.02+Math.sin(f*11)*.08),i.rotation.set(.42,.34,0),ce(Z),R.reach+=(Math.min(1,R.pace/7)*.45+(R.pace>.3?.35:0)-R.reach)*Math.min(1,Z*10),R.stride+=Math.min(26,R.pace*Math.PI/(.94*Math.sin(Math.max(.35,R.reach))))*Z,v=d?null:q(J),t.visible=v!==null,v&&(t.position.set(v.at[0],v.at[1]+Math.sin(f*4)*.06,v.at[2]),t.scale.setScalar(Nt.clamp(Math.hypot(v.at[0]-s.x,v.at[2]-s.z)/5,.3,1.3))),t.rotation.y=f*1.8}}}const v_=["cat","duck","permon","whistle","ufo"],Or=[5.3,2.75],nn=[-.35,3.45],Kt=1.12,mn=[nn[0]+Math.sin(Kt)*1.06,nn[1]+Math.cos(Kt)*1.06-.2],is=[[37,19,-18.5,.05],[-17,27,-19,.2],[32,21,-18.5,.42],[24,29,-9,1]],M_=[-8,38,-19,.03],Fs=.95,na=.35,lo=(is.length-1)*(Fs+na)-na,Lc=1.4;function Us(n,e,t,i){const s=new zt,r=new Ze().cyl(e,.25,.3,.72,[0,1.16,0],10).cyl(n.paper,.293,.298,.07,[0,1.02,0],10);r.put(n.skin,new yt(.2,12,9),[0,1.7,0]).put(t,new yt(.245,14,7,0,Math.PI*2,0,Math.PI/2),[0,1.74,-.01]).box(t,[.34,.04,.2],[0,1.76,.2]).box(n.steelDark,[.04,.05,.02],[-.07,1.7,.195]).box(n.steelDark,[.04,.05,.02],[.07,1.7,.195]),s.add(r.build());const a=i&&new Ze().box(i,[.38,.5,.2],[0,1.24,-.32]).box(n.yellow,[.24,.16,.06],[0,1.16,-.44]).build();if(a&&s.add(a),i){const l=new Ze().put(n.coal,new Gn(.272,.021,10,36,Math.PI),[0,1.72,-.03]);for(const h of[-1,1])l.cyl(n.coal,.088,.088,.06,[h*.25,1.69,-.03],24,[0,0,Math.PI/2]).cyl(n.steelDark,.076,.076,.05,[h*.212,1.69,-.03],24,[0,0,Math.PI/2]).cyl(n.concrete,.05,.05,.006,[h*.282,1.69,-.03],24,[0,0,Math.PI/2]);s.add(l.build())}const o=(l,h,f,p,g)=>{const x=new Ze().box(l,[f,p,f],[0,-p/2,0]).box(h,[f*1.1,.13,f*1.5],[0,-p,f*.2]).build();return x.position.set(...g),s.add(x),x},c=[-.13,.13].map(l=>{const h=new Ze().box(n.denim,[.19,.45,.19],[0,-.195,0]).build();h.position.set(l,.84,0);const f=new Ze().box(n.denim,[.185,.43,.185],[0,-.185,0]).box(n.steelDark,[.209,.13,.285],[0,-.39,.038]).build();return f.position.y=-.39,h.add(f),s.add(h),{thigh:h,shin:f}}),u=[-.34,.34].map(l=>o(e,n.skin,.14,.58,[l,1.46,0]));return{group:s,pose(l,h,f,p=0){const g=Math.sin(l*9)*.7*h;c.forEach(({thigh:v,shin:S},M)=>{v.rotation.x=(M?-g:g)-p*Math.PI/2,S.rotation.x=p*Math.PI/2}),a&&(a.visible=p<.5);const[x,d]=[1.25+p*.25,.1-p*.05],m=p*Nt.smoothstep(Math.sin(l*.55),.35,.6);u[0].rotation.set(-g-f*(x+Math.sin(l*13)*d*(1-m)),f*p*(.28-m*(.4+Math.sin(l*2.6)*.035)),0,"YXZ"),u[1].rotation.set(g-f*(x+Math.cos(l*11)*d),f*p*-.28,0,"YXZ"),s.position.y+=Math.abs(Math.sin(l*9))*.05*h-p*.4}}}function S_(n,e){const t=a=>{e.box(n.wood,[a,.08,.7],[0,.95,0]);for(const o of[-a/2+.08,a/2-.08])e.box(n.steelDark,[.07,.92,.6],[o,.46,0])},i=(a,o,c,u,l=0)=>{e.box(n.steelDark,[c+.08,u+.08,.06],[a,o,-.15],[0,l,0]),e.box(n.screen,[c,u,.02],[a+Math.sin(l)*.04,o,-.11],[0,l,0]),e.beam(n.steelDark,[a,.98,-.18],[a,o-u/2,-.18],.07)},s=(a,o,c,u)=>{for(let l=0;l<c;l++){const h=.16+(l*7+u*3)%5*.07;e.box([n.codeA,n.codeB,n.codeC][(l+u)%3],[h,.035,.02],[a-.27+h/2+l%3*.07,o-l*.085,-.095])}},r=(a,o,c,u,l,h=n.yellow)=>{const f=Us(n,l,h);return f.group.position.set(a,it[c]+.13,o),f.group.rotation.y=u,f};e.place(nn[0],it[0]+.13,nn[1],Kt),t(1.7),i(-.4,1.45,.68,.62),i(.42,1.45,.68,.62),s(-.4,1.68,6,1),s(.42,1.68,6,2),e.place(-1.9,it[0]+.13,3.2,.5),e.box(n.teal,[.56,.56,.42],[0,.72,0]),e.box(n.paper,[.5,.38,.4],[0,1.26,0]),e.box(n.steelDark,[.4,.2,.03],[0,1.28,.2]);for(const a of[-.1,.1])e.box(n.signalGreen,[.08,.08,.02],[a,1.29,.22]);e.beam(n.steelDark,[0,1.45,0],[0,1.68,0],.04),e.box(n.signal,[.09,.09,.09],[0,1.7,0]);for(const a of[-.18,.18])e.cyl(n.steelDark,.2,.2,.12,[a,.2,0],12,[0,0,Math.PI/2]);e.box(n.steelDark,[.3,.3,.3],[0,.36,0]),e.place(nn[0],it[1]+.13,nn[1],Kt),t(1.6),i(.12,1.5,1.08,.62),e.box(n.steelDark,[.2,.58,.012],[-.3,1.5,-.1]);for(let a=0;a<6;a++)e.box(a===2?n.codeB:n.codeA,[.1+a*3%4*.015,.02,.012],[-.32+a%2*.02,1.73-a*.055,-.092]);s(.12,1.73,6,4);for(const a of[-1,1])e.beam(n.coal,[.12,1.008,-.2],[.12+a*.34,1.008,-.03],.034);e.cyl(n.rust,.07,.06,.15,[.68,1.07,-.22],10),e.cyl(n.brick,.13,.1,.24,[-.64,1.11,-.18],8);for(let a=0;a<5;a++)e.put(n.leaf,new Wt(.06,.45,4),[-.64+Math.cos(a*1.3)*.08,1.4,-.18+Math.sin(a*1.3)*.08],[Math.sin(a*1.3)*.45,0,-Math.cos(a*1.3)*.45]);e.beam(n.wood,[-.85,0,-.25],[-.85,2.75,-.25],.07);for(let a=0;a<8;a++){const o=a/8*Math.PI*2,c=new Wt(1.25,.5,3,1,!0,o,Math.PI/4);e.put(a%2?n.paper:n.rust,c,[-.85,2.75,-.25])}e.place(nn[0],it[2]+.13,nn[1],Kt),t(2),i(-.68,1.42,.6,.5,.25),i(0,1.5,.66,.62),i(.68,1.42,.6,.5,-.25);for(let a=0;a<5;a++){const o=.12+a*3%5*.075;e.box(a===3?n.codeB:n.codeA,[.08,o,.02],[-.22+a*.11,1.25+o/2,-.09])}e.place(nn[0],it[3]+.13,nn[1],Kt),t(1.6),e.box(n.paper,[.98,.7,.09],[0,1.5,-.15]),e.box(n.screen,[.88,.52,.02],[0,1.54,-.1]),e.box(n.blue,[.88,.06,.025],[0,1.77,-.098]),e.box(n.steelDark,[.1,.22,.05],[0,1.1,-.18]),e.box(n.steelDark,[.36,.03,.24],[0,1.005,-.15]),s(-.12,1.69,5,3),e.box(n.codeA,[.24,.3,.02],[.28,1.54,-.095]),e.box(n.paper,[.56,.03,.19],[0,1.005,.16]);for(let a=0;a<3;a++)e.box(n.concrete,[.5,.012,.035],[0,1.026,.11+a*.048]);return e.box(n.paper,[.22,.5,.48],[.58,.27,0]),e.box(n.blue,[.16,.03,.02],[.58,.44,.245]),e.cyl(n.blue,.06,.05,.13,[-.58,1.06,.1],14),e.place(0,0,0),[r(-2.75,3.5,2,1.4,n.teal),r(-1.85,3.7,2,2.6,n.hivis),r(-1.2,3.05,3,-1.1,n.hivis),r(3.3,4.7,3,-2.4,n.teal)]}const co=.35;function y_(n){const e=new zt,t=u=>{const l=u.build();return e.add(l),l},i=t(new Ze().add(n.fur,new yt(.26,14,10),new $e().makeScale(.92,1.25,1.05)).put(n.paper,new yt(.12,10,8),[0,.12,.21])),s=new Ze().put(n.fur,new yt(.2,14,10)).put(n.fur,new Wt(.075,.16,4),[-.11,.2,-.02],[0,0,.18]).put(n.fur,new Wt(.075,.16,4),[.11,.2,-.02],[0,0,-.18]).box(n.blossom,[.04,.03,.02],[0,-.03,.195]);for(const u of[-.08,.08])s.put(n.signalGreen,new yt(.038,8,6),[u,.03,.165]),s.box(n.steelDark,[.014,.05,.02],[u,.03,.2]);const r=t(s),a=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([u,l])=>({side:u,front:l>0,phase:u*l>0?0:Math.PI,leg:t(new Ze().cyl(n.fur,.065,.045,co,[0,-co/2,0],8).put(n.paper,new yt(.066,8,6),[0,-co,.02]))})),o=t(new Ze().pipe(n.fur,[[0,0,0],[.22,.03,-.08],[.42,.16,-.06],[.46,.38,0]],.05,12,6).put(n.fur,new yt(.05,8,6),[.46,.38,0]));e.scale.setScalar(1.35);const c=Nt.lerp;return{group:e,pose(u,l,h,f){i.position.set(0,c(.3,.46,l)+Math.abs(Math.sin(h))*f*.04,c(-.05,-.03,l)),i.rotation.x=l*1.45,i.scale.set(c(1,.78,l),c(1,1.12,l),c(1,.74,l)),r.position.set(0,c(.72,.74,l)+Math.sin(h*2)*f*.02,c(.1,.4,l));for(const{leg:p,side:g,front:x,phase:d}of a){const m=h+d;x?p.position.set(g*c(.08,.11,l),.4,c(.18,.2,l)):p.position.set(g*c(.18,.11,l),c(.08,.4,l),c(-.22,-.27,l)),p.rotation.x=(x?0:c(-1.5,0,l))-Math.sin(m)*f,p.scale.y=1-Math.max(0,Math.cos(m))*Math.min(1,f*2)*.22}o.position.set(c(.1,0,l),c(.08,.5,l),c(-.22,-.34,l)),o.rotation.y=l*Math.PI/2+Math.sin(u*1.8)*c(.5,.25,l)}}}function b_(n,e){const t=new zt,i=new Ze,s=S_(n,i);__(n,i),t.add(...s.map(J=>J.group));const r=Us(n,n.jacket,n.paper,n.rust);r.group.scale.setScalar(1.12),t.add(r.group);const a=it.map(J=>{const B=Us(n,n.jacket,n.paper,n.rust);return B.group.scale.setScalar(1.12),B.group.rotation.y=Kt-Math.PI,B.group.position.set(mn[0],J+.13,mn[1]),t.add(B.group),B}),o=it.map(J=>{const B=t_(n);return B.group.position.set(mn[0],J+.13,mn[1]),t.add(B.group),B}),c=(J,B,j,te,re=0)=>{J.position.set(nn[0]+j*Math.cos(Kt)+te*Math.sin(Kt),it[B]+.13+.99+re,nn[1]-j*Math.sin(Kt)+te*Math.cos(Kt)),J.rotation.y=Kt,t.add(J)};c(s_(n),1,.13,.112);const u=u_(n);for(const J of[1,0,2])c(J===1?u:u.clone(),J,.18,.17,J===1?ks:0);it.forEach((J,B)=>c(h_(n,B===3?n.paper:n.coal),B,.635,.19,B===1?ks:0));const l=o_(n,it.map(J=>[nn[0],J+.13,nn[1],Kt]));t.add(l.group);const h=n_(n);t.add(h.group);const f=Us(n,n.hivis,n.yellow);t.add(f.group);const p=new Ze;p.box(n.hivis,[1.7,.75,1.1],[0,.75,0]),p.box(n.steelDark,[.5,.5,1],[-.75,1.3,0]);for(const J of[-.45,.6])for(const B of[-.48,.48])p.beam(n.steelDark,[J,1,B],[J,2.5,B],.08);p.box(n.steelDark,[1.3,.1,1.15],[.08,2.55,0]);for(const J of[-.35,.35])p.beam(n.steelDark,[1,.25,J],[1,2.7,J],.12),p.box(n.steelDark,[1.1,.07,.16],[1.55,.6,J]);p.box(n.wood,[.95,.75,1.1],[1.6,1.02,0]);for(const J of[-.55,.6])for(const B of[-.55,.55])p.cyl(n.asphalt,.32,.32,.22,[J,.34,B],12,[Math.PI/2,0,0]);const g=p.build(),x=Us(n,n.teal,n.yellow);x.group.position.set(-.05,.55,0),x.group.rotation.y=Math.PI/2,x.pose(0,0,.8),g.add(x.group),t.add(g);const d=new Ze().add(n.gold,new yt(.15,12,9),new $e().makeScale(1,.8,1.2).setPosition(0,.12,0)).put(n.gold,new yt(.1,12,9),[0,.29,.09]).put(n.hivis,new Wt(.045,.1,6),[0,.28,.21],[Math.PI/2,0,0]).box(n.steelDark,[.025,.025,.02],[-.05,.32,.17]).box(n.steelDark,[.025,.025,.02],[.05,.32,.17]).build(),m=[di[0],it[2]+.93,di[1]];d.scale.setScalar(1.5),d.position.set(...m),t.add(d);const v=new Ze().cyl(n.rustDark,.16,.3,.56,[0,.36,0],10).put(n.skin,new yt(.17,12,9),[0,.76,.02]).put(n.paper,new Wt(.16,.42,8),[0,.56,.12],[Math.PI-.15,0,0]).put(n.rust,new Wt(.2,.46,10),[0,1.06,-.03],[-.18,0,0]).put(n.skin,new yt(.045,8,6),[0,.75,.2]).beam(n.rustDark,[.18,.56,.02],[.42,.5,.16],.1).beam(n.steelDark,[.42,.52,.16],[.42,.42,.16],.03).box(n.molten,[.11,.15,.11],[.42,.34,.16]).box(n.steelDark,[.15,.04,.15],[.42,.43,.16]).build(),S=[Rn+.9,.4,2.9];v.scale.setScalar(1.25),v.position.set(...S),t.add(v);const M=y_(n),A=new Lt(0,.16);let y=9;t.add(M.group);const _=Array.from({length:5},(J,B)=>{const j=new Ze().put(n.heart,new yt(.11,8,6),[-.075,.06,0]).put(n.heart,new yt(.11,8,6),[.075,.06,0]).put(n.heart,new Wt(.165,.26,8),[0,-.09,0],[Math.PI,0,0]).build(!1);return j.visible=!1,j.userData.side=Math.sin(B*2.4)*.6,t.add(j),j}),b=Array.from({length:7},()=>{const J=new St(new Cn(.5,2),n.smoke);return J.visible=!1,e.add(J),J}),R=new Ze().add(n.concrete,new yt(2.6,24,12),new $e().makeScale(1,.24,1)).put(n.screen,new yt(1.15,16,10,0,Math.PI*2,0,Math.PI/2),[0,.45,0]).build(!1),E=new Ze;for(let J=0;J<10;J++)E.put(J%2?n.signalGreen:n.signal,new yt(.2,8,6),[Math.cos(J/10*6.283)*2.3,-.16,Math.sin(J/10*6.283)*2.3]);const C=E.build(!1);R.add(C);const L=document.createElement("canvas");L.width=L.height=64;const D=L.getContext("2d");if(D){const J=D.createRadialGradient(32,32,0,32,32,32);J.addColorStop(0,"rgba(255,255,255,1)"),J.addColorStop(.16,"rgba(150,255,214,0.5)"),J.addColorStop(.45,"rgba(110,255,200,0.12)"),J.addColorStop(1,"rgba(90,255,190,0)"),D.fillStyle=J,D.fillRect(0,0,64,64)}const N=new Ch(new Xc({map:new Di(L),blending:2,depthWrite:!1,transparent:!0}));R.add(N),t.add(R),t.add(i.build());const k=matchMedia("(prefers-reduced-motion: reduce)").matches?1e-4:1,I=new Lt(0,.42*k),F=new Lt(0,.16*k),W=new Lt(it[3],.55*k),H={cat:99,duck:99,permon:99,whistle:99,ufo:99};let q=it[3];const ce={wait:1.5,flown:0,left:-1,here:!1},Z=(J,B,j)=>{const te=ce;if(te.here?(te.flown+=k<1?0:B,te.left<0&&(!j||H.ufo<9)&&(te.left=0),te.left>=0&&(te.left+=B),te.left>(k<1?0:Lc)&&Object.assign(te,{wait:.6,here:!1})):(te.wait=j&&H.ufo>9?te.wait-B:Math.max(te.wait,.6),te.wait<=0&&Object.assign(te,{flown:k<1?lo+9:0,left:-1,here:!0})),R.visible=te.here,!te.here)return;const re=Math.min(is.length-2,Math.floor(te.flown/(Fs+na))),ae=Math.min(1,te.flown/Fs-re*(Fs+na)/Fs),Ce=ae*ae*ae*(ae*(ae*6-15)+10),Be=Math.min(1,Math.max(0,te.left/Lc)),oe=Be**3,[Se,Ke,ie,xe]=is[re].map((z,Le)=>{const Ue=z+(is[re+1][Le]-z)*Ce;return Ue+(M_[Le]-Ue)*(Le===3?Be**.8:oe)}),fe=-Math.sign(is[re+1][0]-is[re][0])*Math.sin(ae*Math.PI*2)*.6+Math.min(1,oe*8)*.45,_e=Math.max(0,te.flown-lo),he=Math.sin(_e*6.5)*Math.exp(-_e*2.2),ke=Math.min(1,_e/3),Fe=1-oe;R.position.set(Se+Math.sin(_e*.21)*6*Fe,Ke+(Math.sin(_e*.9)*.8*ke-he*1.1)*Fe,ie),R.rotation.set(Math.sin(J*.6)*.09,0,fe+he*.22+(.12+Math.sin(J*.47)*.1)*ke),C.rotation.y=J*1.4+te.flown*2;const Qe=1-xe,tt=Math.max(_e>0?0:(ae*(1-ae)*4)**2,Math.min(1,oe*4));R.scale.setScalar(xe),N.material.opacity=Math.min(1,Qe*1.3+tt*.4),N.visible=N.material.opacity>.01;const st=(1.6+xe*7)/xe;N.scale.set(st*(1+tt*1.8),st*(1-tt*.45),1)};return{group:t,eggs:[{egg:"cat",parent:M.group,size:[1,1.2,1],at:[0,.5,0]},{egg:"duck",parent:d,size:[.7,.7,.7],at:[0,.2,0]},{egg:"permon",parent:v,size:[1.1,1.5,.9],at:[.1,.7,0]},{egg:"whistle",parent:e,size:[5.4,3.6,2.6],at:[6.4,2.2,0]},{egg:"ufo",parent:R,size:[6,3,6],at:[0,.2,0]}],react(J){H[J]=0},update(J,B,j,te,re){for(const z of v_)H[z]+=B;const ae=(j==null?void 0:j.section)==="experience"?it[j.index]:null;I.value<.05&&(q=ae??it[3]+(it[0]-it[3])*(.5-.5*Math.cos(J*.22)));const Ce=W.to(q,B),Be=ae!==null&&Math.abs(Ce-ae)<.1,oe=I.value,Se=I.to(Be?1:0,B),Ke=B>0?Math.min(1,Math.abs(Se-oe)/B/.5):0,ie=Be?Se>.93?Kt-Math.PI:-Math.PI/2-.2:Se>.05?Math.PI/2:0;r.group.position.set(Or[0]+(mn[0]-Or[0])*Se,Ce+.13,Or[1]+(mn[1]-Or[1])*Math.min(1,Se*1.6)),r.group.rotation.y=F.to(ie,B);const xe=Nt.smoothstep(Se,.93,1);r.pose(J,Ke,Be&&Se>.93?1:0,xe),r.group.visible=!re,a.forEach((z,Le)=>{z.group.visible=re!==null&&Math.abs(re.y-it[Le])<7;const Ue=(re==null?void 0:re.talking)===Le,ct=Ue?Math.atan2(re.x-mn[0],re.z-mn[1]):Kt-Math.PI,Me=Nt.euclideanModulo(ct-z.group.rotation.y+Math.PI,Math.PI*2)-Math.PI;z.group.rotation.y+=Me*(1-Math.exp(-B*6)),z.group.position.y=it[Le]+.13,z.pose(J+Le,0,Ue?.12:1,1),o[Le].group.rotation.y=re?z.group.rotation.y:Kt-Math.PI,o[Le].pack.visible=re!==null||xe>.5&&Math.abs(Ce-it[Le])<.5}),h.update(J,te),l.update(J),s.forEach((z,Le)=>{const Ue=it[[2,2,3,3][Le]]+.13;z.group.position.y=Ue,z.pose(J*.6+Le*1.7,0,.35+.35*Math.sin(J*.7+Le*2))});const fe=J*.045%2,_e=fe<1;f.group.position.set(9+10*(_e?fe:2-fe),.1,9.7),f.group.rotation.y=_e?Math.PI/2:-Math.PI/2,f.pose(J,B>0?.75:0,0);const he=Math.sin(J*.28);g.position.set(-9+he*3.6,.08,6.9),g.rotation.y=0;const ke=(j==null?void 0:j.index)??0;re?M.group.position.set(re.cat.x,re.cat.y,re.cat.z):j?j.section==="experience"?M.group.position.set(-3.55,it[ke]+.13,3.75):j.section==="projects"?M.group.position.set(Bn+wn[ke]-3,1.15,Ot+.35):j.section==="skills"?M.group.position.set(Ri[ke]+(ke===3?-1.9:1.9),11.48,2.2):M.group.position.set(Rn+2.4,.4,2.5):M.group.position.set(e.position.x+4.9,4.07,Ot);const Fe=H.cat<.7?Math.sin(H.cat/.7*Math.PI):0;M.group.position.y+=Fe*(re?.12:.8),M.group.rotation.y=((re==null?void 0:re.cat.turn)??.2)+(H.cat<.7&&!re?H.cat*8.98:0),y=re&&re.cat.pace>.3?0:y+B;const Qe=A.to(re&&y<1.2&&H.cat>1.3?1:0,B);M.pose(J,Qe,(re==null?void 0:re.cat.stride)??0,((re==null?void 0:re.cat.reach)??0)*Qe),_.forEach((z,Le)=>{const Ue=H.cat-Le*.16;z.visible=Ue>0&&Ue<1.7;const ct=re?.32:1;z.position.copy(M.group.position).add(new U(z.userData.side*(.6+Ue)*(re?.7:1),1.3+Ue*(re?.45:1.1),re?0:.3)),z.scale.setScalar(Math.max(.01,1.5*ct*Math.min(1,Ue*5)*(1-Ue/1.7)))});const tt=Math.max(0,1-H.duck);d.position.y=m[1]+Math.abs(Math.sin(H.duck*12))*.25*tt,d.rotation.y=.75+Math.sin(H.duck*20)*.5*tt;const st=Math.max(0,1-H.permon/1.4);return v.position.y=S[1]+Math.abs(Math.sin(H.permon*9))*.45*st,v.rotation.y=.05-.4+st*H.permon*9,b.forEach((z,Le)=>{const Ue=H.whistle-Le*.09;z.visible=Ue>0&&Ue<1.5,z.position.set(8-Ue*1.6,3.7+Ue*3.2,Math.sin(Le*2)*Ue*.5),z.scale.setScalar(Math.max(.01,(.4+Ue*1.5)*(1-(Ue/1.5)**3)))}),Z(J,B,te>.6),Ce},ufo:R,ufoHovers:()=>ce.here&&ce.left<0&&ce.flown>lo}}const E_="/assets/grass-DaHW9ndz.webp",Ic="/assets/panorama-day-CP77g5_R.webp",Nc="/assets/panorama-night-dovAZD1y.webp",T_="/assets/trees-CtC8oyIO.webp",w_="/assets/yard-CFTHLpgs.webp",Br=30,A_=new ue(0,0),Fc=new Ve("#ff6a00"),R_=new Ve("#1c2a30"),ns={zenith:"#4c9fd3",sun:"#ffe9c4",sunPower:3.1,sky:"#cfe6f7",bounce:"#8f8a5c",ambient:1.5,lamp:0,furnace:45,focus:0},Ls={zenith:"#050b1c",sun:"#9dbdf0",sunPower:1.7,sky:"#7ea3d6",bounce:"#38424f",ambient:1.5,lamp:1.2,furnace:150,focus:150},Uc={experience:[0,34.2,0],skills:[18,15.6,0],contact:[Rn,18.6,0],projects:[-9,5.6,Ot]};function Oc(n){if(!n)return{target:[0,15.4,0],azimuth:.06,elevation:.09,span:[66,42]};const e=n.index;switch(n.section){case"experience":return{target:[.3,it[e]+1.4,1.5],azimuth:[.42,.12,-.16,.3][e],elevation:[.2,.13,.12,.16][e],span:[14.5,12.5]};case"projects":return{target:[Bn+wn[e],2.8,Ot],azimuth:[.3,-.26,.2,.3,-.24,-.38][e],elevation:[.12,.34,.2,.15,.24,.17][e],span:[8.4,6.2]};case"skills":return{target:[Ri[e],6.9,.5],azimuth:[-.3,-.12,.12,.3][e],elevation:.2,span:[12,16.5]};case"contact":return{target:[Rn-1,8.4,0],azimuth:-.3,elevation:.2,span:[19,20]}}}async function Bc(n){const e=new yf;e.setOptions({imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});const t=new Xt(await e.loadAsync(n));return t.flipY=!1,t.colorSpace=Gt,t.needsUpdate=!0,t}const C_=`#include <tonemapping_fragment>
#include <colorspace_fragment>`;function P_(n){const e={day:{value:n},night:{value:n},blend:{value:0},zenith:{value:new Ve}},t=new sn({uniforms:e,vertexShader:`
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
				${C_}
			}`}),{right:i,back:s,front:r,top:a,corner:o}=Ei,c=[[0,r]];for(const[d,m,v]of[[-1,r,.5],[-1,s,1],[1,s,1.5],[1,r,2]]){const S=[d*(i-o),m-Math.sign(m)*o];for(let M=0;M<=12;M++){const A=(v+M/24)*Math.PI;c.push([S[0]+Math.cos(A)*o,S[1]+Math.sin(A)*o])}}c.push([0,r]);const u=[0];for(let d=1;d<c.length;d++)u.push(u[d-1]+Math.hypot(c[d][0]-c[d-1][0],c[d][1]-c[d-1][1]));const l=u[u.length-1],h=[],f=[],p=[];c.forEach(([d,m],v)=>{const S=.5+(u[v]/l-.5)*2;h.push(d,0,m,d,a,m),f.push(S,-.12,S,a/33-.12),v>0&&p.push(v*2-2,v*2,v*2-1,v*2,v*2+1,v*2-1)});const g=new Ct;return g.setAttribute("position",new dt(h,3)),g.setAttribute("wall",new dt(f,2)),g.setIndex(p),{mesh:new St(g,t),uniforms:e}}function zc(n){return n.generateMipmaps=!1,n.minFilter=1006,n}const Qn=()=>new Promise(n=>setTimeout(n));async function L_(n){const{canvas:e,reducedMotion:t}=n,i=window.matchMedia("(pointer: coarse)").matches||window.innerWidth<760,s=new Eg({canvas:e,antialias:i,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=1,s.toneMapping=7,s.debug.checkShaderErrors=!1;const r=new ll,a=new gn(Br,1,1,1400),{onProgress:o}=n;o(.15);const c=Promise.all([n.night?Nc:Ic,T_,E_,w_].map(Bc)),u=Bc(n.night?Ic:Nc).catch(()=>null),l=Og();await Qn();const h=Hg(l);await Qn();const f=Vg(l),p=Wg(l);await Qn();const g=Jg(l,[h.group,f.group,p.group]);await Qn();const x=b_(l,g.group);await Qn();const d=x_(l,t),m=p_(l,n.names);m.setLanguage(n.language);const v=zg(l,n.floors);v.setLanguage(n.language),h.lift.add(v.group);let S=null;await Qn(),o(.35);const[M,A,y,_]=await c;o(.45);const b=Qg(l,{trees:A,grass:y,yard:_});r.add(h.group,f.group,p.group,g.group,b.group,$g(l),x.group,d.marker,m.group,a),a.add(d.arm),b.front.visible=!1,await Qn();const R=P_(zc(M)),E=new St(new yt(600,12,8),new _n({side:1,depthWrite:!1}));E.frustumCulled=!1,E.renderOrder=-1,r.add(R.mesh,E);const C=new xf,L=new Sf;L.position.set(-38,40,46),L.castShadow=!0,L.shadow.mapSize.setScalar(i?1024:2048),L.shadow.normalBias=.12,L.shadow.bias=-4e-4,Object.assign(L.shadow.camera,{left:-48,right:42,top:38,bottom:-34,near:1,far:150});const D=new Gl("#ff7a2e",0,32,1.8);D.position.set(1,3.6,6.4);const N=new Gl("#ffc98a",0,34,1.8);N.position.set(0,20,14),r.add(C,L,D,N);const k=[[15.8,25.4,-7],[3,27.4,-16],[10,31.4,-16.5],[17.4,26.4,-16],[-4,24.4,-17]],I=12,F=new ra(new Cn(1,2),l.smoke,k.length*I);F.frustumCulled=!1,r.add(F);const W=i?90:190,H=new Float32Array(W*3).fill(-50),q=new Float32Array(W*3),ce=new Float32Array(W),Z=new Ct;Z.setAttribute("position",new rn(H,3));const J=new El(Z,new Zc({color:"#ffa030",size:.2,sizeAttenuation:!0}));J.frustumCulled=!1,r.add(J);const B=new Ct;B.setAttribute("position",new dt([0,0,.35,0,0,-.35,1.3,.35,-.1,0,0,-.35,0,0,.35,-1.3,.35,-.1],3)),B.computeVertexNormals();const j=new _n({color:"#24424c",side:2}),te=Array.from({length:7},()=>{const V=new St(B,j);return r.add(V),V}),re=[],ae=new _n({colorWrite:!1,depthWrite:!1}),Ce=(V,ge,$,Xe,qe)=>{const gt=new St(new An(...$),ae);gt.position.set(...Xe),gt.userData={section:V,index:ge},gt.layers.set(1),qe.add(gt),re.push(gt)};it.forEach((V,ge)=>Ce("experience",ge,ge===0?[9.6,16.5,9.6]:[9.6,4,9.6],[0,ge===0?V+7.8:V+1.6,0],r)),Ri.forEach((V,ge)=>Ce("skills",ge,[4.1,14,5],[V,7,.6],r)),wn.forEach((V,ge)=>Ce("projects",ge,[5.8,4.6,3],[V,2.6,0],g.group)),Ce("contact",0,[8,18,8],[Rn-1,9,0],r),Ce("contact",0,[8,6,8],[Rn-13,3,0],r);for(const{egg:V,parent:ge,size:$,at:Xe}of x.eggs)Ce("projects",0,$,Xe,ge),re[re.length-1].userData={egg:V};const Be=new wf;Be.layers.set(1);let oe=null,Se=!1,Ke=1,ie="null",xe=n.night,fe={top:0,right:0,bottom:0,left:0},_e=1,he=1,ke=0,Fe=0,Qe=!0,tt=0,st=null;const z=new ue(0,0),Le={active:!1,id:0,moved:0,x:0,y:0,azimuth:0,elevation:0},Ue=Oc(null),ct=t?1e-4:.62,Me={x:new Lt(Ue.target[0],ct),y:new Lt(Ue.target[1]+(t?0:8),ct),z:new Lt(Ue.target[2],ct),azimuth:new Lt(t?Ue.azimuth:-.5,ct*1.15),elevation:new Lt(t?Ue.elevation:.3,ct),distance:new Lt(t?90:34,ct*1.1),shiftX:new Lt(0,ct),shiftY:new Lt(0,ct)},Tt=new Lt(xe?1:0,t?1e-4:.8),We=new Lt(Bn,t?1e-4:.6),je=new Lt(0,t?1e-4:.5),P={position:new U,quaternion:new zn},T=it.map(()=>new Lt(0,.35)),K=Ri.map(()=>new Lt(.16,.55)),me=new Lt(0,.5),le=new Lt(0,.5),Te=new Lt(0,.22),we=new Lt(0,.22),se=new U(0,20,14);let Q=null,ve=null;if(!i){const V=new Qt(1,1,{type:1016,samples:4});Q=new Pg(s,V),Q.addPass(new Lg(r,a)),ve=new cs(new ue(1,1),.5,.55,1),Q.addPass(ve),Q.addPass(new Dg)}let Ne=Math.min(window.devicePixelRatio,i?1.75:1.6);const O=()=>{_e=e.clientWidth||1,he=e.clientHeight||1,s.setPixelRatio(Ne),s.setSize(_e,he,!1),Q==null||Q.setPixelRatio(Ne),Q==null||Q.setSize(_e,he),ve==null||ve.setSize(_e*Ne/2,he*Ne/2),a.aspect=_e/he},ne=new ResizeObserver(O);ne.observe(e),O();const de=(V,ge)=>{const $=e.getBoundingClientRect(),Xe=new ue((V-$.left)/$.width*2-1,1-(ge-$.top)/$.height*2);Be.setFromCamera(Xe,a);const qe=Be.intersectObjects(re,!1).filter(_t=>_t.object.userData.egg!=="ufo"||x.ufo.visible),gt=qe.find(_t=>_t.object.userData.egg)??qe[0];return gt==null?void 0:gt.object.userData},ye=(V,ge=V!==null)=>{e.style.cursor=ge?"pointer":"grab",V!==st&&(st=V,n.onHover(V))},Ae=V=>{x.react(V),V==="whistle"&&(Fe=.6),n.onEgg(V)},Pe=V=>{const ge=Se&&!oe?d.action:null;if(!(!ge||V!==void 0&&ge.kind!=="lift"))switch(ge.kind){case"lift":V??(V=S??void 0),V!==void 0&&d.sendLift(V)&&v.press(V);return;case"trolley":return d.rideTrolley(ge.up);case"egg":return ge.egg==="cat"&&d.pet(),Ae(ge.egg);case"stop":return Ye=!0,n.onPick(ge.section,ge.index);case"talk":return n.onTalk(ge.index);case"cv":return n.onCv()}};let Ye=!1;const pe=window.matchMedia("(pointer: fine)").matches,nt=()=>document.pointerLockElement===e,Ge=()=>{var V;!pe||nt()||Promise.resolve((V=e.requestPointerLock)==null?void 0:V.call(e)).catch(()=>{})},Re=()=>{nt()&&document.exitPointerLock()};let at=!1,Rt=-1/0;const qt=V=>{if(V.key!=="Escape")return;const ge=at&&V.type==="keyup";at=V.type==="keydown",ge&&performance.now()-Rt<5e3&&setTimeout(Li,60)},Li=()=>{Qe&&Se&&!oe&&!at&&Ge()};window.addEventListener("keydown",qt,!0),window.addEventListener("keyup",qt,!0);const Ii=()=>{if(Object.assign(Le,{active:!1}),Object.assign(Hn,{yaw:0,pitch:0}),nt()){(!Se||oe)&&Re();return}performance.now()-Rt<700||setTimeout(()=>{Qe&&Se&&!oe&&!nt()&&document.hasFocus()&&n.onEscape()},80)};document.addEventListener("pointerlockchange",Ii);const Hn={yaw:0,pitch:0},Zs=V=>{const ge=t?1:1-Math.exp(-V*30),[$,Xe]=[Hn.yaw*ge,Hn.pitch*ge];Hn.yaw-=$,Hn.pitch-=Xe,Math.abs($)+Math.abs(Xe)>1e-5&&d.turn($,Xe)},ps=V=>{if(V.button===0){if(nt())return Pe();Le.active&&V.pointerId!==Le.id||(Object.assign(Le,{active:!0,id:V.pointerId,moved:0,x:V.clientX,y:V.clientY}),e.setPointerCapture(V.pointerId))}},Pn=V=>{if(nt()){const[ge,$]=[V.movementX,V.movementY];if(Math.abs(ge)>400||Math.abs($)>400)return;Hn.yaw-=ge*.0023,Hn.pitch-=$*.0021;return}if(Le.active&&V.pointerId===Le.id&&V.buttons===0&&Ni(),V.pointerType==="mouse"&&z.set(V.clientX/_e*2-1,V.clientY/he*2-1),!(Le.active&&V.pointerId!==Le.id)){if(Le.active){const ge=V.clientX-Le.x,$=V.clientY-Le.y;if(Le.x=V.clientX,Le.y=V.clientY,Le.moved+=Math.abs(ge)+Math.abs($),Se)d.turn(ge*.0042,$*.0036);else{const Xe=oe?.9:.16;Le.azimuth=Nt.clamp(Le.azimuth-ge*.0045,-Xe,Xe),Le.elevation=Nt.clamp(Le.elevation+$*.003,-.12,oe?.75:.2)}Le.moved>6&&(e.style.cursor="grabbing")}else if(V.pointerType==="mouse"){const ge=de(V.clientX,V.clientY);Se?ye(null):ye((ge==null?void 0:ge.section)??null,ge!==void 0)}}},si=V=>{var ge;if(!(!Le.active||V.pointerId!==Le.id)&&(Le.active=!1,e.style.cursor=st?"pointer":"grab",V.type==="pointerup"&&Le.moved<7)){const $=de(V.clientX,V.clientY),Xe=Se&&!oe&&((ge=d.action)==null?void 0:ge.kind)==="lift"?v.find(Be):null;Xe!==null?Pe(Xe):$!=null&&$.egg?Ae($.egg):Se&&!oe?Ge():$!=null&&$.section&&!Se&&n.onPick($.section,$.index)}},Ni=()=>{Le.active=!1,e.style.cursor=st?"pointer":"grab"},ms=()=>ye(null);e.addEventListener("pointerdown",ps),e.addEventListener("pointermove",Pn),e.addEventListener("pointerup",si),e.addEventListener("pointercancel",si),e.addEventListener("lostpointercapture",Ni),e.addEventListener("pointerleave",ms),e.style.cursor="grab";const Fi=new Ve,Ks=new Ve,mi=(V,ge,$,Xe)=>V.copy(Fi.set(ge).lerp(Ks.set($),Xe)),ri=V=>{const ge=$=>ns[$]+(Ls[$]-ns[$])*V;return mi(E.material.color,ns.zenith,Ls.zenith,V),R.uniforms.zenith.value.copy(E.material.color),mi(L.color,ns.sun,Ls.sun,V),mi(C.color,ns.sky,Ls.sky,V),mi(C.groundColor,ns.bounce,Ls.bounce,V),L.intensity=ge("sunPower"),C.intensity=ge("ambient"),R.uniforms.blend.value=V,l.lamp.emissiveIntensity=ge("lamp"),m.setNight(V),ve&&(ve.strength=.2+.16*V),{furnace:ge("furnace"),focus:ge("focus")}},ha=new $e,gs=new zn,_s=new U,fa=new U,da=V=>{k.forEach(([ge,$,Xe],qe)=>{for(let gt=0;gt<I;gt++){const _t=(V*.052+gt/I+qe*.137)%1,hn=(.55+Math.sin(Math.min(_t*1.25,1)*Math.PI*.5)*(1-_t**4)*2.5)*(1-_t**3);_s.set(ge+_t*_t*17+Math.sin(gt*2.4+V*.3)*_t,$+_t*11,Xe+Math.sin(gt*1.7)*_t*2),gs.setFromEuler(new an(gt,V*.15+gt,0)),F.setMatrixAt(qe*I+gt,ha.compose(_s,gs,fa.setScalar(hn)))}}),F.instanceMatrix.needsUpdate=!0},pa=V=>{let ge=Fe>0?9:Math.random()<V*32?1:0;Fe>0&&(Fe-=V);for(let $=0;$<W;$++){const Xe=$*3;if(ce[$]<=0){if(ge--<=0){H[Xe+1]=-50;continue}const qe=Fe>0?1.7:1;ce[$]=.7+Math.random()*1.1,H.set([1+(Math.random()-.5)*.7,1.7,2.8+Math.random()*.5],Xe),q.set([(Math.random()-.5)*6.5*qe,(3+Math.random()*6.5)*qe,(1.5+Math.random()*5)*qe],Xe)}ce[$]-=V,q[Xe+1]-=11*V;for(let qe=0;qe<3;qe++)H[Xe+qe]+=q[Xe+qe]*V;H[Xe+1]<.2&&(ce[$]=0)}Z.attributes.position.needsUpdate=!0},gi=new Map,w=new ResizeObserver(V=>{for(const ge of V)gi.set(ge.target,ge.borderBoxSize[0].inlineSize)}),G=new U,ee=()=>{if(oe||Se)return;const V=n.labels();for(const ge of Object.keys(Uc)){const $=V[ge];if(!$)continue;G.set(...Uc[ge]),G.project(a),G.z>1&&G.multiplyScalar(-1),gi.has($)||(gi.set($,$.offsetWidth),w.observe($));const Xe=gi.get($)/2+10,qe=Nt.clamp((G.x*.5+.5)*_e,Xe,_e-Xe),gt=(.5-G.y*.5)*he;$.style.transform=`translate(${qe.toFixed(1)}px, ${gt.toFixed(1)}px) translate(-50%, -100%)`}};let Y=performance.now(),X=0,Ee=0,Oe=!1,be=null;const De=V=>{var Yo,Zo;if(!Qe)return;tt=requestAnimationFrame(De);const ge=(V-Y)/1e3;Y=V;const $=be?0:Math.min(ge,.05);t||(X+=$),Ee=ge>.03&&ge<.25?Ee+1:Math.max(0,Ee-.5),Ee>45&&Ne>.8&&(Ne=Math.max(.75,Ne*.78),Ee=0,O());const Xe=Tt.to(xe?1:0,$),qe=ri(Xe),gt=oe==null?void 0:oe.section,_t=(oe==null?void 0:oe.index)??0;T.forEach((tn,on)=>{const ai=gt==="experience"?_t===on?1:0:st==="experience"&&!oe?.7:.05+Xe*.12,xs=tn.to(ai,$);h.rings[on].material.color.copy(R_).lerp(Fc,xs).multiplyScalar(.8+xs*.2)}),K.forEach((tn,on)=>{const ai=gt==="skills"?_t===on?1:.1:st==="skills"&&!oe?.8:.26+.12*Math.sin(X*.8+on*1.9),xs=Math.max(.02,tn.to(ai,$));f.gauges[on].scale.y=xs,f.gauges[on].material.color.copy(Fc).multiplyScalar(.8+xs*.2)});const Vn=Se&&!oe;Vn&&Zs($),Se&&d.update($,x.ufoHovers());const hn=x.update(X,t?.05:$,oe,Xe,Se?d:null);h.setLift(Se?d.lift:hn),h.liftMat.color.set("#ffd58a").multiplyScalar(.9+Xe*.5);const vn=.5-.5*Math.cos(X*.34);Se?h.skip.position.set(...d.trolley):h.skip.position.set(-14.1+10.3*vn,1.2+16.7*vn,2-1.5*vn);const lt=Vn&&((Yo=d.action)==null?void 0:Yo.kind)==="lift"?d.action:null;if(S=null,lt&&pe){Be.setFromCamera(A_,a);const tn=v.find(Be);tn!==lt.floor&&(S=tn)}v.update($,lt?S:Se&&d.area==="lift"?d.liftFloor:null,(lt==null?void 0:lt.floor)??null,Xe);const Ft=lt?{...lt,aimed:S}:Vn?d.action:null,en=JSON.stringify(Ft);en!==ie&&(ie=en,n.onAction(Ft)),ke=Math.max(0,ke-$*.45),p.wheels.rotation.z-=t?0:$*((gt==="contact"||st==="contact"?1.7:.55)+ke*9);const bt=st==="projects"&&!oe&&!Se?Bn+1.2:Bn,Ut=We.value;g.group.position.x=We.to(bt,$),g.animate(X),g.group.position.y=Math.min(Math.abs(We.value-Ut)*.06,.03)*Math.sin(X*40),da(X+40),t||pa($),te.forEach((tn,on)=>{const ai=X*.09+on*.13+on%2*.05;tn.position.set(Math.cos(ai)*(20+on*1.6)-2,26+on*1.1+Math.sin(ai*3)*1.5,Math.sin(ai)*9-8),tn.rotation.set(0,-ai+Math.PI,0),tn.scale.set(.62,.62*(.4+Math.sin(X*7+on*2)),.62),tn.visible=Xe<.6});const Vt=Oc(Se?null:oe),Js=Math.max(_e-fe.left-fe.right,120),Lu=Math.max(he-fe.top-fe.bottom,120),Xo=2*Math.tan(Nt.degToRad(Br/2)),qo=Math.max(Vt.span[1]*he/Lu,Vt.span[0]*he/Js)/Xo,Iu=Ei.front-22+(Ei.right-7)*he/(Xo*(.5+Math.abs(fe.right-fe.left)/2/_e)*_e),Nu=oe&&!Se?qo:Math.min(qo*(_e<he?.78:1),Iu);if(!Le.active){const tn=Math.exp(-$*(oe?.9:.25));Le.azimuth*=tn,Le.elevation*=tn}const ma=t?0:1,Fu=ma*.03*Math.sin(X*.17),Uu=me.to(ma*z.x*.05,$),Ou=le.to(ma*z.y*.035,$),$s=Me.azimuth.to(Vt.azimuth,$)+Te.to(Le.azimuth,$)+Fu+Uu,ga=Math.max(.015,Me.elevation.to(Vt.elevation,$)+we.to(Le.elevation,$)+Ou),_a=Me.distance.to(Nu,$),xa=Me.x.to(Vt.target[0],$),va=Me.y.to(Vt.target[1],$),Ma=Me.z.to(Vt.target[2],$);a.position.set(xa+_a*Math.sin($s)*Math.cos(ga),Math.max(1.2,va+_a*Math.sin(ga)),Ma+_a*Math.cos($s)*Math.cos(ga)),a.lookAt(xa,va,Ma);const Dn=je.to(Se?1:0,$);Dn>5e-4&&(P.position.copy(a.position),P.quaternion.copy(a.quaternion),d.see(a),a.position.lerpVectors(P.position,a.position,Dn),a.quaternion.copy(P.quaternion.slerp(a.quaternion,Dn))),b.front.visible=Dn>.9,(Zo=d.arm).visible&&(Zo.visible=Dn>.9),a.fov=Br+((_e<he?82:64)*Ke-Br)*Dn,a.near=Dn>.5?.12:1;const Bu=Me.shiftX.to((fe.right-fe.left)/2/_e,$),zu=Me.shiftY.to((fe.bottom-fe.top)/2/he,$);a.setViewOffset(_e,he,Bu*_e,zu*he,_e,he),a.updateMatrixWorld(),E.position.copy(a.position),b.faceCamera(Dn>.5?d.look.yaw:$s);const Gu=t?1:.86+.14*Math.sin(X*9)*Math.sin(X*5.3);D.intensity=qe.furnace*Gu*(1-.72*Dn),ve&&(ve.strength*=1-.55*Dn),Se?se.set(d.x,d.y+4,d.z):se.set(xa+Math.sin($s)*9+3,va+4,Ma+9),N.position.lerp(se,1-Math.exp(-$*4)),N.intensity=Se?qe.focus*.05:oe?qe.focus:0,ee(),Oe=!Oe,s.shadowMap.needsUpdate=Oe,Q?Q.render($):s.render(r,a),be&&(be.steady=ge<.025?be.steady+1:0,(be.steady>=10||V-be.since>1200)&&(be.done(),be=null))},He=()=>{Y=performance.now(),tt=requestAnimationFrame(De)};let Je=!1;const ut=()=>{cancelAnimationFrame(tt),!document.hidden&&Qe&&!Je&&He()};if(ri(Tt.value),a.position.set(0,40,200),a.lookAt(0,10,0),a.updateProjectionMatrix(),s.setRenderTarget((Q==null?void 0:Q.readBuffer)??null),o(.5),await s.compileAsync(r,a),o(.7),ve){const V=new ll,ge=new xn(2,2);for(const $ of[ve.materialHighPassFilter,...ve.separableBlurMaterials,ve.compositeMaterial])V.add(new St(ge,$));await s.compileAsync(V,a),ge.dispose()}s.setRenderTarget(null);const ze=[];r.traverse(V=>{V.visible||ze.push(V)});for(const V of ze)V.visible=!0;const ot=[];r.traverse(V=>{V instanceof St&&V.layers.test(a.layers)&&ot.push(V)});for(const V of ot)V.visible=!1;let wt=performance.now();for(const[V,ge]of ot.entries()){ge.visible=!0;const $=ge.frustumCulled;ge.frustumCulled=!1,s.setRenderTarget((Q==null?void 0:Q.readBuffer)??null),s.render(r,a),ge.frustumCulled=$,ge.visible=!1,performance.now()-wt>8&&(o(.7+.22*V/ot.length),await Qn(),wt=performance.now())}for(const V of ot)V.visible=!0;for(const V of ze)V.visible=!1;const vt=await u;if(vt&&(s.initTexture(zc(vt)),R.uniforms[n.night?"day":"night"].value=vt),o(.95),s.setRenderTarget(null),Q==null||Q.render(0),await Qn(),s.shadowMap.autoUpdate=!1,document.addEventListener("visibilitychange",ut),!document.hidden){const V=new Promise(ge=>{be={since:performance.now(),steady:0,done:ge}});He(),await V}return o(1),{setStop(V){((V==null?void 0:V.section)!==(oe==null?void 0:oe.section)||(V==null?void 0:V.index)!==(oe==null?void 0:oe.index))&&(Le.azimuth=0,Le.elevation=0,(V==null?void 0:V.section)==="experience"&&(Fe=.35),Se&&d.visit(V,Ye),Ye=!1),oe&&!V&&(Rt=performance.now()),oe=V,oe||!Se?Re():Li()},setPlaying(V){V!==Se&&(Se=V,d.marker.visible=!1,d.arm.visible=!1,d.setInput(0,0,!1),V&&d.visit(oe),V&&!oe?Ge():Re(),Le.azimuth=0,Le.elevation=0,ye(null))},setInput(V,ge,$,Xe=0){d.setInput(V,ge,$,Xe),(V||ge)&&Li()},jump:d.jump,zoom(V){Ke=Nt.clamp(Ke*(1+V),.55,1.12)},act:Pe,setNight(V){xe=V},setLanguage(V){m.setLanguage(V),v.setLanguage(V)},setResting(V){V!==Je&&(Je=V,ut())},setInsets(V){fe=V},celebrate(){ke=1.6,Fe=1.6},stats:()=>({x:d.at.x,y:d.y,z:d.at.z,area:d.area,azimuth:d.look.yaw,calls:s.info.render.calls,triangles:s.info.render.triangles,pixelRatio:Ne}),dispose(){Qe=!1,cancelAnimationFrame(tt),ne.disconnect(),w.disconnect(),document.removeEventListener("visibilitychange",ut),document.removeEventListener("pointerlockchange",Ii),window.removeEventListener("keydown",qt,!0),window.removeEventListener("keyup",qt,!0),Re(),e.removeEventListener("pointerdown",ps),e.removeEventListener("pointermove",Pn),e.removeEventListener("pointerup",si),e.removeEventListener("pointercancel",si),e.removeEventListener("lostpointercapture",Ni),e.removeEventListener("pointerleave",ms),r.traverse(V=>{(V instanceof St||V instanceof El)&&(V.geometry.dispose(),(Array.isArray(V.material)?V.material:[V.material]).forEach(ge=>ge.dispose()))}),Q==null||Q.dispose(),s.dispose()}}}export{L_ as createWorld};
