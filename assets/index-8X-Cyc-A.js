(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,M=33777,N=33778,te=33779,P=35840,ne=35841,re=35842,ie=35843,ae=36196,oe=37492,se=37496,ce=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,et=36494,tt=36495,nt=36283,rt=36284,it=36285,at=36286,ot=2300,st=2301,F=2302,ct=2303,lt=2400,ut=2401,I=2402,dt=3200,ft=`srgb`,L=`srgb-linear`,pt=`linear`,mt=`srgb`,ht=7680,gt=35044,_t=35048,vt=2e3;function yt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function bt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function St(){let e=xt(`canvas`);return e.style.display=`block`,e}var Ct={};function wt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Et(...e){let t=e.join(` `);t in Ct||(Ct[t]=!0,R(...e))}function en(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),an=1234567,on=Math.PI/180,sn=180/Math.PI;function cn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rn[e&255]+rn[e>>8&255]+rn[e>>16&255]+rn[e>>24&255]+`-`+rn[t&255]+rn[t>>8&255]+`-`+rn[t>>16&15|64]+rn[t>>24&255]+`-`+rn[n&63|128]+rn[n>>8&255]+`-`+rn[n>>16&255]+rn[n>>24&255]+rn[r&255]+rn[r>>8&255]+rn[r>>16&255]+rn[r>>24&255]).toLowerCase()}function ln(e,t,n){return Math.max(t,Math.min(n,e))}function un(e,t){return(e%t+t)%t}function dn(e,t,n){return(1-n)*e+n*t}function fn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function pn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function mn(e,t){if(t.constructor===Float32Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function hn(e,t){if(t.constructor===Float32Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var gn={DEG2RAD:on,RAD2DEG:sn,generateUUID:cn,clamp:ln,euclideanModulo:un,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:dn,damp:function(e,t,n,r){return dn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(un(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(an=e);let t=an+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*on},radToDeg:function(e){return e*sn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:fn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:hn,denormalize:mn},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this.z=ln(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this.z=ln(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vn.copy(this).projectOnVector(e),this.sub(vn)}reflect(e){return this.sub(vn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vn=new V,yn=new _n,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(bn.makeScale(e,t)),this}rotate(e){return Et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(bn.makeRotation(-e)),this}translate(e,t){return Et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(bn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bn=new H,xn=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sn=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Cn=function(){let e={enabled:!0,workingColorSpace:L,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Tn(e.r),e.g=Tn(e.g),e.b=Tn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[L]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),e}();function wn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Tn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var En,er=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{En===void 0&&(En=xt(`canvas`)),En.width=e.width,En.height=e.height;let t=En.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=En}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=wn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(wn(t[e]/255)*255):t[e]=wn(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},tr=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(rr(r[t].image)):e.push(rr(r[t]))}else e=rr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function rr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?er.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var ir=0,ar=new V,or=class r extends nn{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=cn(),this.name=``,this.source=new nr(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};or.DEFAULT_IMAGE=null,or.DEFAULT_MAPPING=300,or.DEFAULT_ANISOTROPY=1;var sr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this.z=ln(this.z,e.z,t.z),this.w=ln(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this.z=ln(this.z,e,t),this.w=ln(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cr=class extends nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sr(0,0,e,t),this.scissorTest=!1,this.viewport=new sr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new or({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},lr=class extends cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends or{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dr=class extends or{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},fr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),i=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hr,e,gr)}lookAt(e,t,n){let r=this.elements;return yr.subVectors(e,t),yr.lengthSq()===0&&(yr.z=1),yr.normalize(),_r.crossVectors(n,yr),_r.lengthSq()===0&&(Math.abs(n.z)===1?yr.x+=1e-4:yr.z+=1e-4,yr.normalize(),_r.crossVectors(n,yr)),_r.normalize(),vr.crossVectors(yr,_r),r[0]=_r.x,r[4]=vr.x,r[8]=yr.x,r[1]=_r.y,r[5]=vr.y,r[9]=yr.y,r[2]=_r.z,r[6]=vr.z,r[10]=yr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],N=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*ee+c*te,i[12]=a*w+o*O+s*j+c*P,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*ee+f*te,i[13]=l*w+u*O+d*j+f*P,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*ee+g*te,i[14]=p*w+m*O+h*j+g*P,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*ee+b*te,i[15]=_*w+v*O+y*j+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(r[0],r[1],r[2]).length(),o=pr.set(r[4],r[5],r[6]).length(),s=pr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mr.copy(this);let c=1/a,l=1/o,u=1/s;return mr.elements[0]*=c,mr.elements[1]*=c,mr.elements[2]*=c,mr.elements[4]*=l,mr.elements[5]*=l,mr.elements[6]*=l,mr.elements[8]*=u,mr.elements[9]*=u,mr.elements[10]*=u,t.setFromRotationMatrix(mr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new V,mr=new fr,hr=new V(0,0,0),gr=new V(1,1,1),_r=new V,vr=new V,yr=new V,br=new fr,xr=new _n,Sr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ln(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ln(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return br.makeRotationFromQuaternion(e),this.setFromRotationMatrix(br,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xr.setFromEuler(this),this.setFromQuaternion(xr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sr.DEFAULT_ORDER=`XYZ`;var Cr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wr=0,Tr=new V,Er=new _n,ei=new fr,ti=new V,ni=new V,ri=new V,ii=new _n,ai=new V(1,0,0),oi=new V(0,1,0),si=new V(0,0,1),ci={type:`added`},li={type:`removed`},ui={type:`childadded`,child:null},di={type:`childremoved`,child:null},fi=class e extends nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=cn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new Sr,r=new _n,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fr},normalMatrix:{value:new H}}),this.matrix=new fr,this.matrixWorld=new fr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(ai,e)}rotateY(e){return this.rotateOnAxis(oi,e)}rotateZ(e){return this.rotateOnAxis(si,e)}translateOnAxis(e,t){return Tr.copy(e).applyQuaternion(this.quaternion),this.position.add(Tr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ai,e)}translateY(e){return this.translateOnAxis(oi,e)}translateZ(e){return this.translateOnAxis(si,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ti.copy(e):ti.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(ni,ti,this.up):ei.lookAt(ti,ni,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),Er.setFromRotationMatrix(ei),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,e,ri),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,ii,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};fi.DEFAULT_UP=new V(0,1,0),fi.DEFAULT_MATRIX_AUTO_UPDATE=!0,fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var U=class extends fi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pi={type:`move`},mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new U,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new U,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new U,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new U;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gi={h:0,s:0,l:0},_i={h:0,s:0,l:0};function vi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Cn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Cn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Cn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Cn.workingColorSpace){if(e=un(e,1),t=ln(t,0,1),n=ln(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vi(i,r,e+1/3),this.g=vi(i,r,e),this.b=vi(i,r,e-1/3)}return Cn.colorSpaceToWorking(this,r),this}setStyle(e,t=ft){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=hi[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}copyLinearToSRGB(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return Cn.workingToColorSpace(yi.copy(this),e),Math.round(ln(yi.r*255,0,255))*65536+Math.round(ln(yi.g*255,0,255))*256+Math.round(ln(yi.b*255,0,255))}getHexString(e=ft){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Cn.workingColorSpace){Cn.workingToColorSpace(yi.copy(this),t);let n=yi.r,r=yi.g,i=yi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Cn.workingColorSpace){return Cn.workingToColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=ft){Cn.workingToColorSpace(yi.copy(this),e);let t=yi.r,n=yi.g,r=yi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(_i);let n=dn(gi.h,_i.h,t),r=dn(gi.s,_i.s,t),i=dn(gi.l,_i.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new W;W.NAMES=hi;var bi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new W(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},xi=class extends fi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sr,this.environmentIntensity=1,this.environmentRotation=new Sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new V,Ci=new V,wi=new V,Ti=new V,Ei=new V,ea=new V,ta=new V,na=new V,ra=new V,ia=new V,aa=new sr,oa=new sr,sa=new sr,ca=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Si.subVectors(e,t),r.cross(Si);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Si.subVectors(r,t),Ci.subVectors(n,t),wi.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(Ci),s=Si.dot(wi),c=Ci.dot(Ci),l=Ci.dot(wi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ti)!==null&&Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ti)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ti.x),s.addScaledVector(a,Ti.y),s.addScaledVector(o,Ti.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return aa.setScalar(0),oa.setScalar(0),sa.setScalar(0),aa.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(aa,i.x),a.addScaledVector(oa,i.y),a.addScaledVector(sa,i.z),a}static isFrontFacing(e,t,n,r){return Si.subVectors(n,t),Ci.subVectors(e,t),Si.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Si.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ei.subVectors(r,n),ea.subVectors(i,n),na.subVectors(e,n);let s=Ei.dot(na),c=ea.dot(na);if(s<=0&&c<=0)return t.copy(n);ra.subVectors(e,r);let l=Ei.dot(ra),u=ea.dot(ra);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ei,a);ia.subVectors(e,i);let f=Ei.dot(ia),p=ea.dot(ia);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ea,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ta.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ta,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ei,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},la=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(da.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(da.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=da.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,da):da.fromBufferAttribute(r,t),da.applyMatrix4(e.matrixWorld),this.expandByPoint(da);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,da),da.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ya),ba.subVectors(this.max,ya),pa.subVectors(e.a,ya),ma.subVectors(e.b,ya),ha.subVectors(e.c,ya),ga.subVectors(ma,pa),_a.subVectors(ha,ma),va.subVectors(pa,ha);let t=[0,-ga.z,ga.y,0,-_a.z,_a.y,0,-va.z,va.y,ga.z,0,-ga.x,_a.z,0,-_a.x,va.z,0,-va.x,-ga.y,ga.x,0,-_a.y,_a.x,0,-va.y,va.x,0];return!Ca(t,pa,ma,ha,ba)||(t=[1,0,0,0,1,0,0,0,1],!Ca(t,pa,ma,ha,ba))?!1:(xa.crossVectors(ga,_a),t=[xa.x,xa.y,xa.z],Ca(t,pa,ma,ha,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,da).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(da).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ua)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ua=[new V,new V,new V,new V,new V,new V,new V,new V],da=new V,fa=new la,pa=new V,ma=new V,ha=new V,ga=new V,_a=new V,va=new V,ya=new V,ba=new V,xa=new V,Sa=new V;function Ca(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sa.fromArray(e,a);let o=i.x*Math.abs(Sa.x)+i.y*Math.abs(Sa.y)+i.z*Math.abs(Sa.z),s=t.dot(Sa),c=n.dot(Sa),l=r.dot(Sa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wa=new V,Ta=new B,Ea=0,eo=class extends nn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ea++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:pn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix4(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyNormalMatrix(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.transformDirection(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.array):Math.round(e*t)}},to=class extends eo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},no=class extends eo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ro=class extends eo{constructor(e,t,n){super(new Float32Array(e),t,n)}},io=new la,ao=new V,oo=new V,so=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?io.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ao,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(oo)),this.expandByPoint(ao.copy(e.center).sub(oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},co=0,lo=new fr,uo=new fi,fo=new V,po=new la,mo=new la,ho=new V,go=class e extends nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=cn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(yt(e)?no:to)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return lo.makeRotationFromQuaternion(e),this.applyMatrix4(lo),this}rotateX(e){return lo.makeRotationX(e),this.applyMatrix4(lo),this}rotateY(e){return lo.makeRotationY(e),this.applyMatrix4(lo),this}rotateZ(e){return lo.makeRotationZ(e),this.applyMatrix4(lo),this}translate(e,t,n){return lo.makeTranslation(e,t,n),this.applyMatrix4(lo),this}scale(e,t,n){return lo.makeScale(e,t,n),this.applyMatrix4(lo),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ro(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new la);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,po.min),this.boundingBox.expandByPoint(ho),ho.addVectors(this.boundingBox.max,po.max),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(po.min),this.boundingBox.expandByPoint(po.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(po.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(po.min,mo.min),po.expandByPoint(ho),ho.addVectors(po.max,mo.max),po.expandByPoint(ho)):(po.expandByPoint(mo.min),po.expandByPoint(mo.max))}po.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ho.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ho));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ho.fromBufferAttribute(a,t),o&&(fo.fromBufferAttribute(e,t),ho.add(fo)),r=Math.max(r,n.distanceToSquared(ho))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new eo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new eo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ho.fromBufferAttribute(e,t),ho.normalize(),e.setXYZ(t,ho.x,ho.y,ho.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new eo(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_o=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=gt,this.updateRanges=[],this.version=0,this.uuid=cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=cn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var yo=new V,bo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:pn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix4(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyNormalMatrix(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.transformDirection(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){wt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new eo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.data.array):Math.round(e*t)}},xo=new V,So=new V,Co=new H,wo=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xo.subVectors(n,t).cross(So.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Co.getNormalMatrix(e),r=this.coplanarPoint(xo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},To=0,Eo=class extends nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=cn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ht,this.stencilZFail=ht,this.stencilZPass=ht,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},es=class extends Eo{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ts,ns=new V,rs=new V,is=new V,as=new B,os=new B,ss=new fr,cs=new V,ls=new V,us=new V,ds=new B,fs=new B,ps=new B,ms=class extends fi{constructor(e=new es){if(super(),this.isSprite=!0,this.type=`Sprite`,ts===void 0){ts=new go;let e=new _o(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute(`position`,new bo(e,3,0,!1)),ts.setAttribute(`uv`,new bo(e,2,3,!1))}this.geometry=ts,this.material=e,this.center=new B(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),rs.setFromMatrixScale(this.matrixWorld),ss.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),is.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-is.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;hs(cs.set(-.5,-.5,0),is,a,rs,r,i),hs(ls.set(.5,-.5,0),is,a,rs,r,i),hs(us.set(.5,.5,0),is,a,rs,r,i),ds.set(0,0),fs.set(1,0),ps.set(1,1);let o=e.ray.intersectTriangle(cs,ls,us,!1,ns);if(o===null&&(hs(ls.set(-.5,.5,0),is,a,rs,r,i),fs.set(0,1),(o=e.ray.intersectTriangle(cs,us,ls,!1,ns))===null))return;let s=e.ray.origin.distanceTo(ns);s<e.near||s>e.far||t.push({distance:s,point:ns.clone(),uv:ca.getInterpolation(ns,cs,ls,us,ds,fs,ps,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function hs(e,t,n,r,i,a){as.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?os.copy(as):(os.x=a*as.x-i*as.y,os.y=i*as.x+a*as.y),e.copy(t),e.x+=os.x,e.y+=os.y,e.applyMatrix4(ss)}var gs=new V,_s=new V,vs=new V,ys=new V,bs=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_s.copy(e).add(t).multiplyScalar(.5),vs.copy(t).sub(e).normalize(),ys.copy(this.origin).sub(_s);let i=e.distanceTo(t)*.5,a=-this.direction.dot(vs),o=ys.dot(this.direction),s=-ys.dot(vs),c=ys.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_s).addScaledVector(vs,d),f}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let n=gs.dot(this.direction),r=gs.dot(gs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let N=S/w,te=C/w,P=1/w,ne=T-N*D,re=E-te*D,ie=O-N*A,ae=k-te*A,oe=ee-N*M,se=j-te*M,ce=oe*ae-se*ie,le=ne*se-re*oe,ue=ie*re-ae*ne;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=P*(ce*D+le*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xs=class extends Eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ss=new fr,Cs=new bs,ws=new so,Ts=new V,Es=new V,ec=new V,tc=new V,nc=new V,rc=new V,ic=new V,ac=new V,oc=class extends fi{constructor(e=new go,t=new xs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){rc.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(nc.fromBufferAttribute(s,e),a?rc.addScaledVector(nc,r):rc.addScaledVector(nc.sub(t),r))}t.add(rc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(i),Cs.copy(e.ray).recast(e.near),ws.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(ws,Ts)===null||Cs.origin.distanceToSquared(Ts)>(e.far-e.near)**2)||(Ss.copy(i).invert(),Cs.copy(e.ray).applyMatrix4(Ss),(n.boundingBox===null||Cs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=cc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=cc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=cc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=cc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function sc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ac.copy(s),ac.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ac);return c<n.near||c>n.far?null:{distance:c,point:ac.clone(),object:e}}function cc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Es),e.getVertexPosition(c,ec),e.getVertexPosition(l,tc);let u=sc(e,t,n,r,Es,ec,tc,ic);if(u){let e=new V;ca.getBarycoord(ic,Es,ec,tc,e),i&&(u.uv=ca.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=ca.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=ca.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};ca.getNormal(Es,ec,tc,t.normal),u.face=t,u.barycoord=e}return u}var lc=class extends or{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},uc=class extends eo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},dc=new fr,fc=new fr,pc=[],mc=new la,hc=new fr,gc=new oc,_c=new so,vc=class extends oc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new uc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,hc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new la),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dc),mc.copy(e.boundingBox).applyMatrix4(dc),this.boundingBox.union(mc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new so),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dc),_c.copy(e.boundingSphere).applyMatrix4(dc),this.boundingSphere.union(_c)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(gc.geometry=this.geometry,gc.material=this.material,gc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_c.copy(this.boundingSphere),_c.applyMatrix4(n),e.ray.intersectsSphere(_c)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,dc),fc.multiplyMatrices(n,dc),gc.matrixWorld=fc,gc.raycast(e,pc);for(let e=0,n=pc.length;e<n;e++){let n=pc[e];n.instanceId=i,n.object=this,t.push(n)}pc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new uc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new lc(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yc=new so,bc=new B(.5,.5),xc=new V,Sc=class{constructor(e=new wo,t=new wo,n=new wo,r=new wo,i=new wo,a=new wo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yc)}intersectsSprite(e){return yc.center.set(0,0,0),yc.radius=.7071067811865476+bc.distanceTo(e.center),yc.applyMatrix4(e.matrixWorld),this.intersectsSphere(yc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(xc.x=r.normal.x>0?e.max.x:e.min.x,xc.y=r.normal.y>0?e.max.y:e.min.y,xc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cc=new fr,wc=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Sc),n[e].setFromProjectionMatrix(Cc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Sc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Tc=class extends Eo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ec=new V,el=new V,tl=new fr,nl=new bs,rl=new so,il=new V,al=new V,ol=class extends fi{constructor(e=new go,t=new Tc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ec.fromBufferAttribute(t,e-1),el.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ec.distanceTo(el);e.setAttribute(`lineDistance`,new ro(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(r),rl.radius+=i,e.ray.intersectsSphere(rl)===!1)return;tl.copy(r).invert(),nl.copy(e.ray).applyMatrix4(tl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=sl(this,e,nl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=sl(this,e,nl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=sl(this,e,nl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=sl(this,e,nl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function sl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ec.fromBufferAttribute(s,i),el.fromBufferAttribute(s,a),n.distanceSqToSegment(Ec,el,il,al)>r)return;il.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(il);if(!(c<t.near||c>t.far))return{distance:c,point:al.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var cl=new V,ll=new V,ul=class extends ol{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)cl.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+cl.distanceTo(ll);e.setAttribute(`lineDistance`,new ro(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},dl=class extends Eo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fl=new fr,pl=new bs,ml=new so,hl=new V,gl=class extends fi{constructor(e=new go,t=new dl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(r),ml.radius+=i,e.ray.intersectsSphere(ml)===!1)return;fl.copy(r).invert(),pl.copy(e.ray).applyMatrix4(fl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);hl.fromBufferAttribute(l,n),_l(hl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)hl.fromBufferAttribute(l,a),_l(hl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function _l(e,t,n,r,i,a,o){let s=pl.distanceSqToPoint(e);if(s<n){let n=new V;pl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var vl=class extends or{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yl=class extends or{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bl=class extends or{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xl=class extends bl{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sl=class extends or{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cl=class e extends go{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ro(c,3)),this.setAttribute(`normal`,new ro(l,3)),this.setAttribute(`uv`,new ro(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wl=class e extends go{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ro(a,3)),this.setAttribute(`normal`,new ro(o,3)),this.setAttribute(`uv`,new ro(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},G=class e extends go{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ro(u,3)),this.setAttribute(`normal`,new ro(d,3)),this.setAttribute(`uv`,new ro(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tl=class e extends G{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},El=class e extends go{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new ro(i,3)),this.setAttribute(`normal`,new ro(i.slice(),3)),this.setAttribute(`uv`,new ro(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},eu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new B:new V);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new fr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ln(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ln(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},tu=class extends eu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nu=class extends tu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ru(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var iu=new V,au=new V,ou=new ru,su=new ru,cu=new ru,lu=class extends eu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(au.subVectors(r[0],r[1]).add(r[0]),c=au);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(iu.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=iu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ou.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),su.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),cu.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ou.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),su.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),cu.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ou.calc(s),su.calc(s),cu.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function uu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function du(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function fu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var pu=class extends eu{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(fu(e,r.x,i.x,a.x,o.x),fu(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mu=class extends eu{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(fu(e,r.x,i.x,a.x,o.x),fu(e,r.y,i.y,a.y,o.y),fu(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hu=class extends eu{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gu=class extends eu{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_u=class extends eu{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(du(e,r.x,i.x,a.x),du(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vu=class extends eu{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(du(e,r.x,i.x,a.x),du(e,r.y,i.y,a.y),du(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yu=class extends eu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(uu(o,s.x,c.x,l.x,u.x),uu(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},bu=Object.freeze({__proto__:null,ArcCurve:nu,CatmullRomCurve3:lu,CubicBezierCurve:pu,CubicBezierCurve3:mu,EllipseCurve:tu,LineCurve:hu,LineCurve3:gu,QuadraticBezierCurve:_u,QuadraticBezierCurve3:vu,SplineCurve:yu}),xu=class extends eu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new bu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new bu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Su=class extends xu{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new hu(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new _u(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new pu(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new yu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new tu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Cu=class extends Su{constructor(e){super(e),this.uuid=cn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Su().fromJSON(n))}return this}};function wu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Tu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=ad(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ed(a,o,n,s,c,l,0),o}function Tu(e,t,n,r,i){let a;if(i===nf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Ed(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Ed(i/r|0,e[i],e[i+1],a);return a&&vd(a,a.next)&&(ef(a),a=a.next),a}function Eu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(vd(n,n.next)||_d(n.prev,n,n.next)===0)){if(ef(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ed(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ud(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?nd(e,r,i,a):td(e))t.push(c.i,e.i,l.i),ef(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=rd(Eu(e),t),ed(e,t,n,r,i,a,2)):o===2&&id(e,t,n,r,i,a):ed(Eu(e),t,n,r,i,a,1);break}}}function td(e){let t=e.prev,n=e,r=e.next;if(_d(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&hd(i,s,a,c,o,l,m.x,m.y)&&_d(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function nd(e,t,n,r){let i=e.prev,a=e,o=e.next;if(_d(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=fd(p,m,t,n,r),v=fd(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&hd(s,u,c,d,l,f,y.x,y.y)&&_d(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&hd(s,u,c,d,l,f,b.x,b.y)&&_d(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&hd(s,u,c,d,l,f,y.x,y.y)&&_d(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&hd(s,u,c,d,l,f,b.x,b.y)&&_d(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function rd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!vd(r,i)&&yd(r,n,n.next,i)&&Cd(r,i)&&Cd(i,r)&&(t.push(r.i,n.i,i.i),ef(n),ef(n.next),n=e=i),n=n.next}while(n!==e);return Eu(n)}function id(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&gd(o,e)){let s=Td(o,e);o=Eu(o,o.next),s=Eu(s,s.next),ed(o,t,n,r,i,a,0),ed(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ad(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Tu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(pd(o))}i.sort(od);for(let e=0;e<i.length;e++)n=sd(i[e],n);return n}function od(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function sd(e,t){let n=cd(e,t);if(!n)return t;let r=Td(n,e);return Eu(r,r.next),Eu(n,n.next)}function cd(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(vd(e,n))return n;do{if(vd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&md(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Cd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ld(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ld(e,t){return _d(e.prev,e,t.prev)<0&&_d(t.next,e,e.next)<0}function ud(e,t,n,r){let i=e;do i.z===0&&(i.z=fd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,dd(i)}function dd(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function fd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function pd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function md(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function hd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&md(e,t,n,r,i,a,o,s)}function gd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Sd(e,t)&&(Cd(e,t)&&Cd(t,e)&&wd(e,t)&&(_d(e.prev,e,t.prev)||_d(e,t.prev,t))||vd(e,t)&&_d(e.prev,e,e.next)>0&&_d(t.prev,t,t.next)>0)}function _d(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function vd(e,t){return e.x===t.x&&e.y===t.y}function yd(e,t,n,r){let i=xd(_d(e,t,n)),a=xd(_d(e,t,r)),o=xd(_d(n,r,e)),s=xd(_d(n,r,t));return!!(i!==a&&o!==s||i===0&&bd(e,n,t)||a===0&&bd(e,r,t)||o===0&&bd(n,e,r)||s===0&&bd(n,t,r))}function bd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function xd(e){return e>0?1:e<0?-1:0}function Sd(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&yd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Cd(e,t){return _d(e.prev,e,e.next)<0?_d(e,t,e.next)>=0&&_d(e,e.prev,t)>=0:_d(e,t,e.prev)<0||_d(e,e.next,t)<0}function wd(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Td(e,t){let n=tf(e.i,e.x,e.y),r=tf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Ed(e,t,n,r){let i=tf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ef(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function tf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var rf=class{static triangulate(e,t,n=2){return wu(e,t,n)}},af=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];of(e),sf(n,e);let a=e.length;t.forEach(of);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,sf(n,t[e]);let o=rf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function of(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function sf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var cf=class e extends go{constructor(e=new Cu([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new ro(r,3)),this.setAttribute(`uv`,new ro(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?lf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!af.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];af.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],M,N=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);j.push(M),N=N.concat(M)}let te;if(p===0)te=af.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);ie(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);ie(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=af.triangulateShape(e,t)}let P=te.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ie(x.x,x.y,x.z)):ie(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ie(x.x,x.y,x.z)):ie(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);ie(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?ie(i.x,i.y+g[s-1].y,g[s-1].x+n):ie(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<P;e++){let n=te[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<P;e++){let n=te[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<P;e++){let t=te[e];ae(t[2],t[1],t[0])}for(let e=0;e<P;e++){let t=te[e];ae(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;re(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];re(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function re(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);oe(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ie(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){se(e),se(t),se(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ce(o[0]),ce(o[1]),ce(o[2])}function oe(e,t,i,a){se(e),se(t),se(a),se(t),se(i),se(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ce(s[0]),ce(s[1]),ce(s[3]),ce(s[1]),ce(s[2]),ce(s[3])}function se(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ce(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return uf(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new bu[i.type]().fromJSON(i)),new e(r,t.options)}},lf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}};function uf(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var df=class e extends El{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ff=class e extends go{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ln(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new ro(a,3)),this.setAttribute(`uv`,new ro(o,2)),this.setAttribute(`normal`,new ro(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},K=class e extends go{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ro(p,3)),this.setAttribute(`normal`,new ro(m,3)),this.setAttribute(`uv`,new ro(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},pf=class e extends go{constructor(e=new Cu([new B(0,.5),new B(-.5,-.5),new B(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new ro(r,3)),this.setAttribute(`normal`,new ro(i,3)),this.setAttribute(`uv`,new ro(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;af.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];af.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=af.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return mf(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function mf(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var hf=class e extends go{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ro(p,3)),this.setAttribute(`normal`,new ro(m,3)),this.setAttribute(`uv`,new ro(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},gf=class e extends go{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ro(c,3)),this.setAttribute(`normal`,new ro(l,3)),this.setAttribute(`uv`,new ro(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},_f=class e extends go{constructor(e=new vu(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,s=new V,c=new B,l=new V,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new ro(u,3)),this.setAttribute(`normal`,new ro(d,3)),this.setAttribute(`uv`,new ro(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new bu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function vf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(bf(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(bf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function yf(e){let t={};for(let n=0;n<e.length;n++){let r=vf(e[n]);for(let e in r)t[e]=r[e]}return t}function bf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Sf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Cn.workingColorSpace}var Cf={clone:vf,merge:yf},wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ef=class extends Eo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wf,this.fragmentShader=Tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vf(e.uniforms),this.uniformsGroups=xf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new fr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ep=class extends Ef{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},tp=class extends Eo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},np=class extends Eo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rp=class extends Eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=dt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ip=class extends Eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ap(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function op(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cp=class extends sp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lt,endingEnd:lt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ut:i=e,o=2*t-n;break;case I:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ut:a=e,s=2*n-t;break;case I:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},lp=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},up=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dp=class extends sp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=mp(n,t,g,y,r);i[p]=fp(x,o,_,b,m)}return i}};function fp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function mp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ap(t,this.TimeBufferType),this.values=ap(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ap(e.times,Array),values:ap(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),op(e.settings)&&(n.settings={inTangents:ap(e.settings.inTangents,Array),outTangents:ap(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new up(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ot:t=this.InterpolantFactoryMethodDiscrete;break;case st:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth;break;case ct:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ot;case this.InterpolantFactoryMethodLinear:return st;case this.InterpolantFactoryMethodSmooth:return F;case this.InterpolantFactoryMethodBezier:return ct}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;op(this.settings)&&(gp(this.settings.inTangents,e),gp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;op(this.settings)&&(_p(this.settings.inTangents,e),_p(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&bt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,op(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _p(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hp.prototype.ValueTypeName=``,hp.prototype.TimeBufferType=Float32Array,hp.prototype.ValueBufferType=Float32Array,hp.prototype.DefaultInterpolation=st;var vp=class extends hp{constructor(e,t,n){super(e,t,n)}};vp.prototype.ValueTypeName=`bool`,vp.prototype.ValueBufferType=Array,vp.prototype.DefaultInterpolation=ot,vp.prototype.InterpolantFactoryMethodLinear=void 0,vp.prototype.InterpolantFactoryMethodSmooth=void 0;var yp=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}};yp.prototype.ValueTypeName=`color`;var bp=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}};bp.prototype.ValueTypeName=`number`;var xp=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)_n.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sp=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xp(this.times,this.values,this.getValueSize(),e)}};Sp.prototype.ValueTypeName=`quaternion`,Sp.prototype.InterpolantFactoryMethodSmooth=void 0;var Cp=class extends hp{constructor(e,t,n){super(e,t,n)}};Cp.prototype.ValueTypeName=`string`,Cp.prototype.ValueBufferType=Array,Cp.prototype.DefaultInterpolation=ot,Cp.prototype.InterpolantFactoryMethodLinear=void 0,Cp.prototype.InterpolantFactoryMethodSmooth=void 0;var wp=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}};wp.prototype.ValueTypeName=`vector`;var Tp=class extends fi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ep=class extends Tp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},em=new fr,tm=new V,nm=new V,rm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new fr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sc,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new sr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tm.setFromMatrixPosition(e.matrixWorld),t.position.copy(tm),nm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){em.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(em,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(em)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},im=new V,am=new _n,om=new V,sm=class extends fi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new fr,this.projectionMatrix=new fr,this.projectionMatrixInverse=new fr,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(im,am,om),om.x===1&&om.y===1&&om.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(im,am,om.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(im,am,om),om.x===1&&om.y===1&&om.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(im,am,om.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cm=new V,lm=new B,um=new B,dm=class extends sm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(on*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sn*2*Math.atan(Math.tan(on*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cm.x,cm.y).multiplyScalar(-e/cm.z),cm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cm.x,cm.y).multiplyScalar(-e/cm.z)}getViewSize(e,t){return this.getViewBounds(e,lm,um),t.subVectors(um,lm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(on*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fm=class extends rm{constructor(){super(new dm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=sn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},pm=class extends Tp{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new fm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},mm=class extends rm{constructor(){super(new dm(90,1,.5,500)),this.isPointLightShadow=!0}},hm=class extends Tp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new mm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gm=class extends sm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_m=class extends rm{constructor(){super(new gm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vm=class extends Tp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new _m}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ym=class extends Tp{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},bm=-90,xm=1,Sm=class extends fi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dm(bm,xm,e,t);r.layers=this.layers,this.add(r);let i=new dm(bm,xm,e,t);i.layers=this.layers,this.add(i);let a=new dm(bm,xm,e,t);a.layers=this.layers,this.add(a);let o=new dm(bm,xm,e,t);o.layers=this.layers,this.add(o);let s=new dm(bm,xm,e,t);s.layers=this.layers,this.add(s);let c=new dm(bm,xm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Cm=class extends dm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},wm=RegExp(`[\\[\\]\\.:\\/]`,`g`),Tm=`[^\\[\\]\\.:\\/]`,Em=`((?:WC+[\\/:])*)`.replace(`WC`,Tm),eh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Tm),th=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Tm),nh=RegExp(`^`+Em+`([^\\[\\]:\\/]+)?`+eh+th+`$`),rh=[`material`,`materials`,`bones`,`map`],ih=class{constructor(e,t,n){let r=n||ah.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ah=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(wm,``)}static parseTrackName(e){let t=nh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);rh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ah.Composite=ih,ah.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ah.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ah.prototype.GetterByBindingType=[ah.prototype._getValue_direct,ah.prototype._getValue_array,ah.prototype._getValue_arrayElement,ah.prototype._getValue_toArray],ah.prototype.SetterByBindingTypeAndVersioning=[[ah.prototype._setValue_direct,ah.prototype._setValue_direct_setNeedsUpdate,ah.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ah.prototype._setValue_array,ah.prototype._setValue_array_setNeedsUpdate,ah.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ah.prototype._setValue_arrayElement,ah.prototype._setValue_arrayElement_setNeedsUpdate,ah.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ah.prototype._setValue_fromArray,ah.prototype._setValue_fromArray_setNeedsUpdate,ah.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oh=new fr,sh=class{constructor(e,t,n=0,r=1/0){this.ray=new bs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return oh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(oh),this}intersectObject(e,t=!0,n=[]){return lh(e,this,n,t),n.sort(ch),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)lh(e[r],this,n,t);return n.sort(ch),n}};function ch(e,t){return e.distance-t.distance}function lh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)lh(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function uh(e,t,n,r){let i=dh(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ne:case ie:return Math.max(e,16)*Math.max(t,8)/4;case P:case re:return Math.max(e,8)*Math.max(t,8)/2;case ae:case oe:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function dh(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function fh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ph(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var mh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,lights_fragment_begin:`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},q={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},hh={basic:{uniforms:yf([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:mh.meshbasic_vert,fragmentShader:mh.meshbasic_frag},lambert:{uniforms:yf([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:mh.meshlambert_vert,fragmentShader:mh.meshlambert_frag},phong:{uniforms:yf([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mh.meshphong_vert,fragmentShader:mh.meshphong_frag},standard:{uniforms:yf([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mh.meshphysical_vert,fragmentShader:mh.meshphysical_frag},toon:{uniforms:yf([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new W(0)}}]),vertexShader:mh.meshtoon_vert,fragmentShader:mh.meshtoon_frag},matcap:{uniforms:yf([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:mh.meshmatcap_vert,fragmentShader:mh.meshmatcap_frag},points:{uniforms:yf([q.points,q.fog]),vertexShader:mh.points_vert,fragmentShader:mh.points_frag},dashed:{uniforms:yf([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mh.linedashed_vert,fragmentShader:mh.linedashed_frag},depth:{uniforms:yf([q.common,q.displacementmap]),vertexShader:mh.depth_vert,fragmentShader:mh.depth_frag},normal:{uniforms:yf([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:mh.meshnormal_vert,fragmentShader:mh.meshnormal_frag},sprite:{uniforms:yf([q.sprite,q.fog]),vertexShader:mh.sprite_vert,fragmentShader:mh.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mh.background_vert,fragmentShader:mh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:mh.backgroundCube_vert,fragmentShader:mh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mh.cube_vert,fragmentShader:mh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mh.equirect_vert,fragmentShader:mh.equirect_frag},distance:{uniforms:yf([q.common,q.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mh.distance_vert,fragmentShader:mh.distance_frag},shadow:{uniforms:yf([q.lights,q.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:mh.shadow_vert,fragmentShader:mh.shadow_frag}};hh.physical={uniforms:yf([hh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:mh.meshphysical_vert,fragmentShader:mh.meshphysical_frag};var gh={r:0,b:0,g:0},_h=new fr,vh=new H;vh.set(-1,0,0,0,1,0,0,0,1);function yh(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(gh,Sf(e)),n.buffers.color.setClear(gh.r,gh.g,gh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new oc(new Cl(1,1,1),new Ef({name:`BackgroundCubeMaterial`,uniforms:vf(hh.backgroundCube.uniforms),vertexShader:hh.backgroundCube.vertexShader,fragmentShader:hh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_h.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(vh),l.material.toneMapped=Cn.getTransfer(i.colorSpace)!==mt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new oc(new K(2,2),new Ef({name:`BackgroundMaterial`,uniforms:vf(hh.background.uniforms),vertexShader:hh.background.vertexShader,fragmentShader:hh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Cn.getTransfer(i.colorSpace)!==mt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function bh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function xh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Sh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Ch(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wo,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var wh=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new vl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Cl(5,5,5),i=new Ef({name:`CubemapFromEquirect`,uniforms:vf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new oc(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Sm(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Th=256,Eh=3,eg=20,tg=256,ng=16,rg=3,ig=new V,ag=new W,og=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Sm(1,10,null),this._boxMesh=new oc(new Cl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ig}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ag));let h=new Sm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Th,fn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Th:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sg(e,!1,!1),n=Math.log2(e)-Eh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lg(),this._integrationMaterial=ug());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ng);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-rg)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(tg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dg());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function sg(e,t,n){return new wh(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:L,depthBuffer:n})}function cg(e,t,n){return new Ef({name:e,uniforms:t,vertexShader:mh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function lg(){return cg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tg}u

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
	`)}function ug(){return cg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ng}},`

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
	`)}function dg(){return cg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eg}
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
	`)}function fg(){return cg(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function pg(){return cg(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new wh(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new og(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new og(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function hg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?no:to)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function _g(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function vg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function yg(e,t,n){let r=new WeakMap,i=new sr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new ur(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new B(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function bg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var xg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Sg(e,t,n,r,i,a){let o=new lr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new go;u.setAttribute(`position`,new ro([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ro([0,2,0,0,2,0],2));let d=new ep({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new oc(u,d),p=new gm(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new lr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new lr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new bl(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Cn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=xg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Cg=new or,wg=new bl(1,1),Tg=new xl(1),Eg=new ur,e_=new dr,t_=new vl,n_=[],r_=[],i_=new Float32Array(16),a_=new Float32Array(9),o_=new Float32Array(4);function s_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=n_[i];if(a===void 0&&(a=new Float32Array(i),n_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function c_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function l_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function u_(e,t){let n=r_[t];n===void 0&&(n=new Int32Array(t),r_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function d_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c_(n,t))return;e.uniform2fv(this.addr,t),l_(n,t)}}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(c_(n,t))return;e.uniform3fv(this.addr,t),l_(n,t)}}function m_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c_(n,t))return;e.uniform4fv(this.addr,t),l_(n,t)}}function h_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),l_(n,t)}else{if(c_(n,r))return;o_.set(r),e.uniformMatrix2fv(this.addr,!1,o_),l_(n,r)}}function g_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),l_(n,t)}else{if(c_(n,r))return;a_.set(r),e.uniformMatrix3fv(this.addr,!1,a_),l_(n,r)}}function __(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),l_(n,t)}else{if(c_(n,r))return;i_.set(r),e.uniformMatrix4fv(this.addr,!1,i_),l_(n,r)}}function v_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c_(n,t))return;e.uniform2iv(this.addr,t),l_(n,t)}}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c_(n,t))return;e.uniform3iv(this.addr,t),l_(n,t)}}function x_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c_(n,t))return;e.uniform4iv(this.addr,t),l_(n,t)}}function S_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c_(n,t))return;e.uniform2uiv(this.addr,t),l_(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c_(n,t))return;e.uniform3uiv(this.addr,t),l_(n,t)}}function T_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c_(n,t))return;e.uniform4uiv(this.addr,t),l_(n,t)}}function E_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function e1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?E_(wg):Cg,n.setTexture2D(t||a,i)}function t1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||e_,i)}function n1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?E_(Tg):t_,n.setTextureCube(t||a,i)}function r1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Eg,i)}function i1(e){switch(e){case 5126:return d_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return h_;case 35675:return g_;case 35676:return __;case 5124:case 35670:return v_;case 35667:case 35671:return y_;case 35668:case 35672:return b_;case 35669:case 35673:return x_;case 5125:return S_;case 36294:return C_;case 36295:return w_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return r1}}function a1(e,t){e.uniform1fv(this.addr,t)}function o1(e,t){let n=s_(t,this.size,2);e.uniform2fv(this.addr,n)}function s1(e,t){let n=s_(t,this.size,3);e.uniform3fv(this.addr,n)}function c1(e,t){let n=s_(t,this.size,4);e.uniform4fv(this.addr,n)}function l1(e,t){let n=s_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function u1(e,t){let n=s_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function d1(e,t){let n=s_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function f1(e,t){e.uniform1iv(this.addr,t)}function p1(e,t){e.uniform2iv(this.addr,t)}function m1(e,t){e.uniform3iv(this.addr,t)}function h1(e,t){e.uniform4iv(this.addr,t)}function g1(e,t){e.uniform1uiv(this.addr,t)}function _1(e,t){e.uniform2uiv(this.addr,t)}function v1(e,t){e.uniform3uiv(this.addr,t)}function y1(e,t){e.uniform4uiv(this.addr,t)}function b1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i),o;c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?E_(wg):Cg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function x1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i);c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||e_,a[e])}function S1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i),o;c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?E_(Tg):t_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function C1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i);c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Eg,a[e])}function w1(e){switch(e){case 5126:return a1;case 35664:return o1;case 35665:return s1;case 35666:return c1;case 35674:return l1;case 35675:return u1;case 35676:return d1;case 5124:case 35670:return f1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return h1;case 5125:return g1;case 36294:return _1;case 36295:return v1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return C1}}var T1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=i1(t.type)}},E1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=w1(t.type)}},e0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},t0=/(\w+)(\])?(\[|\.)?/g;function n0(e,t){e.seq.push(t),e.map[t.id]=t}function r0(e,t,n){let r=e.name,i=r.length;for(t0.lastIndex=0;;){let a=t0.exec(r),o=t0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){n0(n,l===void 0?new T1(s,e,t):new E1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new e0(s),n0(n,e)),n=e}}}var i0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);r0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function a0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var o0=37297,s0=0;function c0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var l0=new H;function u0(e){Cn._getMatrix(l0,Cn.workingColorSpace,e);let t=`mat3( ${l0.elements.map(e=>e.toFixed(4))} )`;switch(Cn.getTransfer(e)){case pt:return[t,`LinearTransferOETF`];case mt:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function d0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+c0(e.getShaderSource(t),r)}return i}var f0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},p0=new V;function m0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function h0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function g0(e){return e!==``}function _0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function v0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function b0(e){return e.replace(y0,x0)}function x0(e,t){let n=mh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return b0(n)}var S0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C0(e){return e.replace(S0,w0)}function w0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function T0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var E0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ev={302:`ENVMAP_MODE_REFRACTION`},tv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function nv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return E0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ev[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:tv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(g0).join(`
`),p=m0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(g0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(g0).join(`
`)).length>0&&(g+=`
`)):(h=[T0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(g0).join(`
`),g=[T0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:mh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=f0[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,mh.colorspace_pars_fragment,function(e,t){let n=u0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Cn.getLuminanceCoefficients(p0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${p0.x.toFixed(4)}, ${p0.y.toFixed(4)}, ${p0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(g0).join(`
`)),o=b0(o),o=_0(o,n),o=v0(o,n),s=b0(s),s=_0(s,n),s=v0(s,n),o=C0(o),s=C0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=a0(i,i.VERTEX_SHADER,v),x=a0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=d0(i,b,`vertex`),n=d0(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new i0(i,m),w=h0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,o0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=s0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var rv=0,iv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new av(e),t.set(e,n)),n}},av=class{constructor(e){this.id=rv++,this.code=e,this.usedTimes=0}};function ov(e,t,n,r,i,a){let o=new Cr,s=new iv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=hh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,P=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,F=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,ut=!!i.extensions,I=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(I=e.toneMapping);let dt=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Cn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:P,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?dt.length-1:null,envMapSize:re?dt[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:F,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:F&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||F),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:I,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Cn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Cn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=hh[t];n=Cf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new nv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function sv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function cv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function uv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||cv),r.length>1&&r.sort(t||lv),i.length>1&&i.sort(t||lv)}}}function dv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new uv,e.set(t,[i])):n>=r.length?(i=new uv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function fv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new W};break;case`SpotLight`:n={position:new V,direction:new V,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function pv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var mv=0;function hv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function gv(e){let t=new fv,n=pv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new fr,o=new fr;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(hv);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=mv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function _v(e){let t=new gv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function vv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _v(e),t.set(n,[a])):r>=i.length?(a=new _v(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bv=`uniform sampler2D shadow_pass;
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
}`,xv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Sv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Cv=new fr,wv=new V,Tv=new V;function Ev(e,t,n){let i=new Sc,a=new B,s=new B,c=new sr,l=new rp,u=new ip,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Ef({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:yv,fragmentShader:bv}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new go;y.setAttribute(`position`,new eo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new oc(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new lr(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new bl(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new wh(a.x),p.map.depthTexture=new xl(a.x,m)):(p.map=new lr(a.x,a.y),p.map.depthTexture=new bl(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),wv.setFromMatrixPosition(d.matrixWorld),e.position.copy(wv),Tv.copy(e.position),Tv.add(xv[t]),e.up.copy(Sv[t]),e.lookAt(Tv),e.updateMatrixWorld(),n.makeTranslation(-wv.x,-wv.y,-wv.z),Cv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Cv,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new lr(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ey(e,t){let n=new function(){let t=!1,n=new sr,r=null,i=new sr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),P=e.getParameter(e.VIEWPORT),ne=new sr().fromArray(te),re=new sr().fromArray(P);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ty(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new B,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):xt(`canvas`)}function O(e,t,n){let r=1,i=rt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?pt:Cn.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function M(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function N(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),P(e),oe(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(e){e.removeEventListener(`dispose`,re),P(e),ce(e)}function oe(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&se(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function se(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ce(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ie(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let le=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function fe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let pe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},me={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},he={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function ge(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,pe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,pe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,pe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,me[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,me[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,he[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function _e(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ne),te(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ue(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&se(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ve(r.start,t.width,4),c=ve(n.start,t.width,4);r.start<=o+1&&s===c&&ve(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function be(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=_e(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Cn.getPrimaries(Cn.workingColorSpace),n=t.colorSpace===``?null:Cn.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=nt(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);ge(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=N(t,e);if(t.isDepthTexture)u=M(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ye(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=uh(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=uh(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=rt(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=rt(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n){if(t.image.length!==6)return;let r=_e(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Cn.getPrimaries(Cn.workingColorSpace),o=t.colorSpace===``?null:Cn.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=nt(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=N(t,h),C;if(ge(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=M(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=rt(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),tt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,et(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ce(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=M(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;tt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,et(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,et(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);tt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,et(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,et(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function we(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?fe(t.depthTexture,0):de(t.depthTexture,0);let o=i.__webglTexture,s=et(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)tt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)tt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)we(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?we(t.__webglFramebuffer[0],e,0):we(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Ce(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Ce(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Ee=[];function et(e){return Math.min(p.maxSamples,e.samples)}function tt(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function nt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Cn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function rt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=le;return e>=p.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),le+=1,e},this.resetTextureUnits=function(){le=0},this.getTextureUnits=function(){return le},this.setTextureUnits=function(e){le=e},this.setTexture2D=de,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=fe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Se(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Te(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,re),te(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&tt(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=et(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Ce(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),ge(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Se(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),ge(o,r),Se(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),ge(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Se(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Te(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(tt(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ee.length=0,Ee.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ee.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ee))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=tt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}}function ny(e,t){return{convert:function(n,r=``){let i,a=Cn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iy=`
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

}`,ay=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ef({vertexShader:ry,fragmentShader:iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oc(new K(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oy=class extends nn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new ay,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new B,k=null,A=null,ee=new dm;ee.viewport=new sr;let j=new dm;j.viewport=new sr;let M=[ee,j],N=new Cm,te=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getHandSpace()};function ne(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}te=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new lr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new bl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new lr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=ee.near=t,N.far=j.far=ee.far=n,(te!==N.near||P!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,P=N.far),N.layers.mask=e.layers.mask|6,ee.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ae(N,i);for(let e=0;e<a.length;e++)ae(a[e],i);N.projectionMatrix.copy(ee.projectionMatrix),N.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,N,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=sn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new fh;ce.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new dm,o.layers.enable(n),o.viewport=new sr,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Sl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},sy=new fr,cy=new H;cy.set(-1,0,0,0,1,0,0,0,1);function ly(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(sy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(cy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Sf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function uy(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var dy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fy=null;function py(){return fy===null&&(fy=new lc(dy,16,16,k,g),fy.name=`DFG_LUT`,fy.minFilter=o,fy.magFilter=o,fy.wrapS=t,fy.wrapT=t,fy.generateMipmaps=!1,fy.needsUpdate=!0),fy}var my=class{constructor(e={}){let{canvas:t=St(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,M=[],N=[],te=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ne=!1,re=null,ie=null,ae=null,oe=null;this._outputColorSpace=ft;let se=0,ce=0,le=null,ue=-1,de=null,fe=new sr,pe=new sr,me=null,he=new W(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new sr(0,0,_e,ve),Ce=new sr(0,0,_e,ve),we=!1,Te=new Sc,Ee=new wc,et=!1,tt=!1,nt=new fr,rt=new V,it=new sr,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function st(){return le===null?ye:1}let F=n;function ct(e,n){return t.getContext(e,n)}let lt,ut,I,dt,L,pt,mt,ht,gt,_t,yt,bt,xt,Ct,Tt,Et,tn,nn,rn,an,on,sn,cn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,dn,!1),t.addEventListener(`webglcontextrestored`,fn,!1),t.addEventListener(`webglcontextcreationerror`,pn,!1),F===null){let t=`webgl2`;if((F=ct(t,e))===null)throw ct(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ln()}catch(e){throw t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),z(`WebGLRenderer: `+e.message),e}function ln(){lt=new hg(F),lt.init(),on=new ny(F,lt),ut=new Sh(F,lt,e,on),I=new ey(F,lt),ut.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),ie=F.createFramebuffer(),ae=F.createFramebuffer(),oe=F.createFramebuffer(),dt=new vg(F),L=new sv,pt=new ty(F,lt,I,L,ut,on,dt),mt=new mg(P),ht=new ph(F),sn=new bh(F,ht),gt=new gg(F,ht,dt,sn),_t=new bg(F,gt,ht,sn,dt),nn=new yg(F,ut,pt),Tt=new Ch(L),yt=new ov(P,mt,lt,ut,sn,Tt),bt=new ly(P,L),xt=new dv,Ct=new vv(lt),tn=new yh(P,mt,I,_t,x,s),Et=new Ev(P,_t,ut),cn=new uy(F,dt,ut,I),rn=new xh(F,lt,dt),an=new _g(F,lt,dt),dt.programs=yt.programs,P.capabilities=ut,P.extensions=lt,P.properties=L,P.renderLists=xt,P.shadowMap=Et,P.state=I,P.info=dt}S!==1009&&(te=new Sg(S,t.width,t.height,o,r,i));let un=new oy(P,F);this.xr=un,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){un.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(st()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(st()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(tn.getClearColor())},this.setClearColor=function(){tn.setClearColor(...arguments)},this.getClearAlpha=function(){return tn.getClearAlpha()},this.setClearAlpha=function(){tn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=C.has(t)}if(e){let e=le.texture.type,t=w.has(e),n=tn.getClearColor(),r=tn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),tn.dispose(),xt.dispose(),Ct.dispose(),pt.dispose(),L.dispose(),mt.dispose(),_t.dispose(),gt.dispose(),sn.dispose(),cn.dispose(),yt.dispose(),un.dispose(),un.removeEventListener(`sessionstart`,B),un.removeEventListener(`sessionend`,_n),vn.stop()};function dn(e){e.preventDefault(),wt(`WebGLRenderer: Context Lost.`),ne=!0}function fn(){wt(`WebGLRenderer: Context Restored.`),ne=!1;let e=dt.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;ln(),dt.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function pn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial&&yt.releaseShaderCache(e))})(e),L.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=at);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=nr(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=gt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;sn.setup(i,r,s,n,c);let h,g=rn;if(c!==null&&(h=ht.get(c),(g=an).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*st()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*st()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(lt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ht.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function hn(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),et===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),j=Ct.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),re!==null&&re.updateLights(j.state.lightsArray),tt=this.localClippingEnabled,(et=Tt.init(this.clippingPlanes,tt))===!0&&Tt.setGlobalState(this.clippingPlanes,t),re!==null&&Et.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),j=N.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}lt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gn=null;function B(){vn.stop()}function _n(){vn.start()}let vn=new fh;vn.setAnimationLoop(function(e){gn&&gn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){gn=e,un.setAnimationLoop(e),e===null?vn.stop():vn.start()},un.addEventListener(`sessionstart`,B),un.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;re!==null&&re.renderStart(e,t);let n=un.enabled===!0&&un.isPresenting===!0,r=te!==null&&(le===null||n)&&te.begin(P,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),un.enabled===!0&&un.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(un.cameraAutoUpdate===!0&&un.updateCamera(t),t=un.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,le),j=Ct.get(e,N.length),j.init(t),j.state.textureUnits=pt.getTextureUnits(),N.push(j),nt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(nt,vt,t.reversedDepth),tt=this.localClippingEnabled,et=Tt.init(this.clippingPlanes,tt),k=xt.get(e,M.length),k.init(),M.push(k),this.info.render.frame++,un.enabled===!0&&un.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&yn(e,t,-1/0,P.sortObjects)}yn(e,t,0,P.sortObjects),k.finish(),re!==null&&re.updateLights(j.state.lightsArray),P.sortObjects===!0&&k.sort(be,xe),(ot=un.enabled===!1||un.isPresenting===!1||un.hasDepthSensing()===!1)&&tn.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),et===!0&&Tt.beginShadows();let i=j.state.shadowsArray;if(Et.render(i,e,t),et===!0&&Tt.endShadows(),(r&&te.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);ot&&tn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];H(k,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),ot&&tn.render(e),H(k,e,t)}le!==null&&ce===0&&(pt.updateMultisampleRenderTarget(le),pt.updateRenderTargetMipmap(le)),r&&te.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),sn.resetDefaultState(),ue=-1,de=null,N.pop(),N.length>0?(j=N[N.length-1],pt.setTextureUnits(j.state.textureUnits),et===!0&&Tt.setGlobalState(P.clippingPlanes,j.state.camera)):j=null,M.pop(),k=M.length>0?M[M.length-1]:null,re!==null&&re.renderEnd()};function yn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&it.setFromMatrixPosition(e.matrixWorld).applyMatrix4(nt);let i=_t.update(e),a=e.material;a.visible&&k.push(e,i,a,n,it.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),it.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),it.copy(e.boundingSphere.center)),it.applyMatrix4(e.matrixWorld).applyMatrix4(nt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,it.z,s,t)}}else a.visible&&k.push(e,i,a,n,it.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yn(i[e],t,n,r)}function H(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),et===!0&&Tt.setGlobalState(P.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=lt.has(`EXT_color_buffer_half_float`)||lt.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new lr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ut.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Cn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(he),(ge=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),ot&&tn.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),et===!0&&Tt.setGlobalState(P.clippingPlanes,r),xn(e,n,r),pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a),lt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a))}P.setRenderTarget(s,u,d),P.setClearColor(he,ge),p!==void 0&&(r.viewport=p),P.toneMapping=f}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=at);let r=L.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=mt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=yt.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,P),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=i0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e,t,n,r,i){t.isScene!==!0&&(t=at),pt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=le===null?P.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Cn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=mt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=j.state.lights;if(et===!0&&(tt===!0||e!==de)){let t=e===de&&r.id===ue;Tt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Tt.numPlanes||v.numIntersection!==Tt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wn(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?En(r,t,i,s,h):Tn(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(T=w=C=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,rt.setFromMatrixPosition(e.matrixWorld)),ut.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(F,`sunShadowMap`,y.state.sunShadowMap,pt),y.state.directionalShadowMap.length>0&&E.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,pt),y.state.spotShadowMap.length>0&&E.setValue(F,`spotShadowMap`,y.state.spotShadowMap,pt),y.state.pointShadowMap.length>0&&E.setValue(F,`pointShadowMap`,y.state.pointShadowMap,pt)),i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,pt))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,pt),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,pt),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,pt));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&nn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=py()),w){if(E.setValue(F,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&rr(O,T),a&&r.fog===!0&&bt.refreshFogUniforms(O,a),bt.refreshMaterialUniforms(O,r,ye,ve,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}i0.upload(F,er(v),O,pt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(i0.upload(F,er(v),O,pt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];cn.update(n,S),cn.bind(n,S)}}return S}function rr(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)pt.setupRenderTarget(e);else if(o.__hasExternalTextures)pt.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);pt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&pt.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ie),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function ir(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ut.textureFormatReadable(e.format),t.__typeReadable=ut.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,on.convert(c),on.convert(l),a)}finally{let e=le===null?null:L.get(le).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=ir(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,on.convert(l),on.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=le===null?null:L.get(le).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await en(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;pt.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=on.convert(t.format),_=on.convert(t.type),v;t.isData3DTexture?(pt.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(pt.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(pt.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,ae),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&pt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?pt.setTextureCube(e,0):e.isData3DTexture?pt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?pt.setTexture2DArray(e,0):pt.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){se=0,ce=0,le=null,I.reset(),sn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Cn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Cn._getUnpackColorSpace()}},hy=[{theme:`witch`,adult:`Die Hexenküche`,kids:`Die Zauberküche`,actor:`witch`,scare:`witch-cauldron`,lines:[`Hier wird Zaubertrank gekocht!`,`Die Hexen brauen Kürbissuppe.`]},{theme:`web`,adult:`Spinnenhöhle`,kids:`Spinnenhöhle`,actor:`spider`,scare:`spider-drop`,lines:[`Acht Beine und keine Tanzschuhe!`,`Ich kitzle nur!`]},{theme:`nursery`,adult:`Das verlassene Kinderzimmer`,kids:`Geisterkinderzimmer`,actor:`doll`,scare:`rocking-doll`,lines:[`Psst … der Teddy ist noch wach.`,`Die Puppen spielen Verstecken!`]},{theme:`basement`,adult:`Der Kuscheltier-Keller`,kids:`Kuscheltierkeller`,actor:`bear`,scare:`moving-plush-wall`,lines:[`Die Kuscheltiere winken dir zu!`,`Hier schläft heute niemand.`]},{theme:`circus`,adult:`Der Horror-Zirkus`,kids:`Spukzirkus`,actor:`clown`,scare:`clown-reveal`,lines:[`Manege frei für dich!`,`Buh! Zugabe, Zugabe!`]},{theme:`living`,adult:`Das verlassene Wohnzimmer`,kids:`Geisterwohnzimmer`,actor:`ghost`,scare:`television-visitor`,lines:[`Auf dem Sofa sitzt schon ein Geist.`,`Der Fernseher hat Spukprogramm!`]},{theme:`bathroom`,adult:`Das Badezimmer`,kids:`Geisterschaumbad`,actor:`ghost`,scare:`shower-reveal`,lines:[`Wer singt denn unter der Dusche?`,`Ein Schaumbad für Geister!`]},{theme:`clinic`,adult:`Das Arztzimmer`,kids:`Geisterpraxis`,actor:`doctor`,scare:`clinic-visitor`,lines:[`Einmal lachen, bitte!`,`Sprechstunde für kichernde Geister!`]},{theme:`contaminated`,adult:`Der kontaminierte Raum`,kids:`Das Schleimlabor`,actor:`hazmat`,scare:`containment-breach`,lines:[`Der grüne Schleim blubbert wieder!`,`Ein Experiment mit Wackelpudding!`]},{theme:`corn`,adult:`Das Maisfeld`,kids:`Kürbis-Maisfeld`,actor:`scarecrow`,scare:`corn-rustle`,lines:[`Die Vogelscheuche möchte mittanzen.`,`Wer raschelt denn da im Mais?`]},{theme:`church`,adult:`Die verlassene Kirche`,kids:`Die alte Geisterkapelle`,actor:`skeleton`,scare:`chapel-bell`,lines:[`Die Glocke läutet zur Geisterstunde.`,`Hier spielt jemand auf der Orgel!`]},{theme:`cemetery`,adult:`Der Friedhof`,kids:`Geisterfriedhof`,actor:`zombie`,scare:`grave-visitor`,lines:[`Die Geister winken zum Abschied!`,`Du bist mutiger, als du denkst!`]}],gy=Object.fromEntries(hy.map(e=>[e.theme,e])),J=2.3,_y=1.58,vy=`1.20.0`,yy=0x47525553,by=-4.5,xy=3.1,Sy=Object.freeze({kids:2.15,adult:2.35}),Cy=1.12,wy=.98,Ty=Object.freeze({kids:Object.freeze({scares:!1,animation:!1,flashlight:!0}),adult:Object.freeze({scares:!0,animation:!0,flashlight:!1})});function Ey(e){let t=e>>>0;return()=>{t+=0x6d2b79f5;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function e2(e,t,n){let r=[t],i=new Map([[t.x+`,`+t.z,null]]);for(let t=0;t<r.length;t++){let a=r[t];if(a.x===n.x&&a.z===n.z){let e=[],t=a;for(;t;)e.push(t),t=i.get(t.x+`,`+t.z);return e.reverse()}for(let[t,n]of[[1,0],[-1,0],[0,1],[0,-1]]){let o={x:a.x+t,z:a.z+n},s=o.x+`,`+o.z;o.x<0||o.z<0||o.x>=e.cols||o.z>=e.rows||e.grid[o.z][o.x]||i.has(s)||(i.set(s,a),r.push(o))}}return[]}function t2(e,t){let n=Ey(e),r=n()>.5,i=Array.from({length:39},()=>Array(31).fill(1)),a=([e,t])=>({x:r?30-e:e,z:t}),o=[[3,35],[15,35],[27,35],[27,25],[15,25],[3,25],[3,15],[15,15],[27,15],[27,3],[15,3],[3,3]].map(a),s=hy.map(e=>e.theme);for(let e=9;e>2;e--){let t=2+Math.floor(n()*(e-1));[s[e],s[t]]=[s[t],s[e]]}let c={x:o[0].x,z:37},l={x:o.at(-1).x,z:1},u={cols:31,rows:39,grid:i,start:c,end:l,mode:t,seed:e,stations:[],corridors:[],encounters:[]},d=(e,t)=>{e>0&&t>0&&e<30&&t<38&&(i[t][e]=0)},f=e=>o.some(t=>Math.abs(e.x-t.x)<=2&&Math.abs(e.z-t.z)<=2),p=o.slice(0,-1).map((e,t)=>t===0?[e,a([3,30]),a([15,30]),o[t+1]]:[e,o[t+1]]);for(let e=0;e<o.length;e++){let n=o[e],r=hy.find(t=>t.theme===s[e]),i=[];if(e){let t=p[e-1].at(-2);i.push({dx:Math.sign(t.x-n.x),dz:Math.sign(t.z-n.z)})}if(e<p.length){let t=p[e][1];i.push({dx:Math.sign(t.x-n.x),dz:Math.sign(t.z-n.z)})}e===0&&i.push({dx:0,dz:1}),e===o.length-1&&i.push({dx:0,dz:-1});for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++)d(n.x+t,n.z+e);u.stations.push({...n,id:t+`-`+r.theme,kind:`room`,theme:r.theme,label:r[t===`kids`?`kids`:`adult`],scare:r.scare,doors:i,entryDoor:i[+(e===0)],exitDoor:i[e===0?0:1],halfSize:2.5*J,modes:[t],radius:5,triggerRadius:1.45,cooldown:30,duration:2.6,intensity:2})}for(let e=0;e<p.length;e++){let r=p[e],i=[r[0]];for(let e=1;e<r.length;e++){let t=r[e-1],n=r[e],a=Math.sign(n.x-t.x),o=Math.sign(n.z-t.z);for(let e=1;e<=Math.abs(n.x-t.x)+Math.abs(n.z-t.z);e++)i.push({x:t.x+a*e,z:t.z+o*e})}for(let e of i)d(e.x,e.z);let a=i.filter(e=>!f(e)),o=a[Math.floor(a.length/2)],s=i[i.findIndex(e=>e.x===o.x&&e.z===o.z)+1],c=Math.sign(s.x-o.x),l=Math.sign(s.z-o.z),m=e=>{let t=i.findIndex(t=>t.x===e.x&&t.z===e.z),n=i[t+1];return{...e,dx:Math.sign(n.x-e.x),dz:Math.sign(n.z-e.z)}};if(u.corridors.push({...o,dx:c,dz:l,id:`passage-`+e,index:e,from:e,to:e+1,cells:a,waypoints:r,barriers:[m(a[0]),m(a.at(-1))],bent:r.length>2}),e===1||e===2){let e=n()>.5?1:-1;for(let t=1;t<=2;t++)d(o.x+l*t*e,o.z-c*t*e)}Ty[t].scares&&[1,5,8].includes(e)&&u.encounters.push({...o,dx:c,dz:l,id:t+`-hall-`+e,kind:`corridor`,theme:`hallway`,label:`Ein Gast im Gang`,modes:[t],radius:1.05,triggerRadius:1.45,cooldown:45,duration:2.6,intensity:2})}for(let e=o[0].z;e<39;e++)i[e][c.x]=0;for(let e=0;e<=o.at(-1).z;e++)i[e][l.x]=0;return u}function n2(e,t){let n=Math.round(t.x/J),r=Math.round(t.z/J);return e.corridors.find(e=>e.cells.some(e=>e.x===n&&e.z===r))||null}function r2(e,t){let n=e.triggerPosition||{x:e.x*2.3,z:e.z*2.3};return t?Math.hypot(t.x-n.x,t.z-n.z):1/0}var i2=Object.freeze({interval:2,faceFlash:5,flashHold:.18,flashSeconds:.32,faceSeconds:1.5}),a2=class{elapsed=0;count=0;faceCount=0;inside=!1;brightness=0;constructor(e){this.enabled=Ty[e].scares}update(e,t){if(this.inside=this.enabled&&t,!this.inside){this.brightness=0;return}let n=i2.faceFlash*i2.interval+i2.flashSeconds;this.elapsed+=Math.max(0,e),this.count=Math.floor((this.elapsed+1e-8)/i2.interval);let r=this.elapsed-this.count*i2.interval;this.brightness=this.count>0&&r<i2.flashSeconds?r<=i2.flashHold?1:Math.max(0,1-(r-i2.flashHold)/(i2.flashSeconds-i2.flashHold)):0,this.elapsed>=n&&(this.faceCount=1)}},o2=class{elapsed=0;count=0;brightness=0;next=11;last=-100;constructor(e=171226){this.rng=Ey(e)}update(e,t=!0){if(!t)return this.brightness=0,!1;this.elapsed+=Math.max(0,e);let n=!1;this.elapsed>=this.next&&(this.count++,this.last=this.elapsed,this.next=this.elapsed+13+this.rng()*12,n=!0);let r=this.elapsed-this.last;return this.brightness=r<.18?Math.max(0,1-r/.18):0,n}};function s2(e,t,n){let r=Math.floor(t/J+.5),i=Math.floor(n/J+.5);return i>=e.rows?t>=e.start.x*2.3-16&&t<=e.start.x*2.3+6&&n<=(e.rows+21)*2.3:i<0?Math.abs(t-e.end.x*2.3)<xy&&n>=-8:r>=0&&r<e.cols&&!e.grid[i][r]}function c2(e,t,n,r=[],i=.24){for(let[r,a]of[[0,0],[i,0],[-i,0],[0,i],[0,-i],[i*.71,i*.71],[-i*.71,i*.71],[i*.71,-i*.71],[-i*.71,-i*.71]])if(!s2(e,t+r,n+a))return!1;for(let r=Math.floor((n-i)/J+.5);r<=Math.floor((n+i)/J+.5);r++)for(let a=Math.floor((t-i)/J+.5);a<=Math.floor((t+i)/J+.5);a++){if(a<0||r<0||a>=e.cols||r>=e.rows||!e.grid[r][a])continue;let o=Math.max(Math.abs(t-a*J)-J/2,0),s=Math.max(Math.abs(n-r*J)-J/2,0);if(o*o+s*s<i*i-1e-10)return!1}return!r.some(e=>!e.disabled&&Math.max(Math.abs(t-e.x)-e.hx,0)**2+Math.max(Math.abs(n-e.z)-e.hz,0)**2<i*i)}function l2(e,t,n,r,i=[]){let a=Math.max(1,Math.ceil(Math.hypot(n,r)/.09)),{x:o,z:s}=t;for(let t=0;t<a;t++)c2(e,o+n/a,s,i)&&(o+=n/a),c2(e,o,s+r/a,i)&&(s+=r/a);return{x:o,z:s}}var u2={music:.22,ambient:.35,effects:.45,sensitivity:1,intensity:3,reducedMotion:!1,quality:`auto`};function d2(e){let t=e&&typeof e==`object`?e:{},n=(e,n,r)=>typeof t[e]==`number`&&Number.isFinite(t[e])?Math.min(r,Math.max(n,t[e])):u2[e];return{music:n(`music`,0,1),ambient:n(`ambient`,0,1),effects:n(`effects`,0,1),sensitivity:n(`sensitivity`,.3,2),intensity:Math.round(n(`intensity`,1,3)),reducedMotion:typeof t.reducedMotion==`boolean`&&t.reducedMotion,quality:[`auto`,`low`,`high`].includes(t.quality)?t.quality:`auto`}}var f2=class{time=0;visited=new Set;last=-1/0;constructor(e,t,n,r=()=>!0){this.mode=e,this.stations=t,this.rng=Ey(n^51966),this.canTrigger=r}update(e,t,n){if(this.time+=Math.max(0,Math.min(e,.1)),!(!Ty[this.mode].scares||this.time-this.last<1.6)){for(let e of this.stations)if(this.trigger(e,n,t))break}}trigger(e,t,n){return!Ty[this.mode].scares||this.time-this.last<1.6||this.visited.has(e.id)||!e.modes.includes(this.mode)||r2(e,n)>(e.triggerRadius??e.radius)||!this.canTrigger(e,n)||t(e,Math.floor(this.rng()*3))===!1?!1:(this.last=this.time,this.visited.add(e.id),!0)}reset(){this.time=0,this.visited.clear(),this.last=-1/0}};function p2(e,t){let n=e.details.queue.route[0],r={position:{x:n.x,z:n.z+3},yaw:-.1,pitch:.1,room:null};if(e.mode!==`adult`||!t)return r;if(t===`cinema`||t===`bend`){let n=t===`cinema`,i=e.maze.corridors[0].cells[1],a=n?{x:e.maze.end.x*J,z:-2.42}:{x:i.x*J,z:i.z*J};return c2(e.maze,a.x,a.z,e.boxes,.3)?{position:a,yaw:0,pitch:n?.06:0,room:{theme:t,label:n?`Candybar`:`Gang zur Spinnenhöhle`}}:r}let i=e.details.roomRoutes.find(e=>e.theme===t),a=e.maze.stations.find(e=>e.id===i?.id);if(!a)return r;let[o,s]=i.points;if(!c2(e.maze,o.x,o.z,e.boxes,.3))throw Error(`Versperrter Raumeingang `+t);return{position:{...o},yaw:Math.atan2(o.x-s.x,o.z-s.z),pitch:0,room:a}}var m2=new URL(`brick-n-ksNkvmxA.webp`,import.meta.url).href,h2=new URL(`brick-BPBN9fMU.webp`,import.meta.url).href,g2=new URL(`cement-AwYnqa2K.webp`,import.meta.url).href,_2=new URL(`cobbles-arm-_hv7fCd0.webp`,import.meta.url).href,v2=new URL(`cobbles-n-CAxzIZUQ.webp`,import.meta.url).href,y2=new URL(`cobbles-BQJUjaOj.webp`,import.meta.url).href,b2=new URL(`grass-beGasIV_.webp`,import.meta.url).href,x2=new URL(`iron-BofFV7a8.webp`,import.meta.url).href,S2=new URL(`leaves-_iyUmtZH.webp`,import.meta.url).href,C2=new URL(`oak-n-DAMhzIQD.webp`,import.meta.url).href,w2=new URL(`oak-BKQgZPQ6.webp`,import.meta.url).href,T2=new URL(`pines-DE4BcKbY.webp`,import.meta.url).href,E2=new URL(`plaster-DiDIZbDl.webp`,import.meta.url).href,e4=new URL(`stone-n-CQMXFjgJ.webp`,import.meta.url).href,t4=new URL(`stone-DrsONcss.webp`,import.meta.url).href,n4=new URL(`storm-DNMnsT5O.webp`,import.meta.url).href,r4=new URL(`tiles-Pn8TXS6B.webp`,import.meta.url).href,i4=Object.assign({"./surfaces/brick-n.webp":m2,"./surfaces/brick.webp":h2,"./surfaces/cement-n.webp":`data:image/webp;base64,UklGRgYFAABXRUJQVlA4IPoEAADwNQCdASqAAYABPqFOoE4mI6ajIXC5kNAUCWdLyc7vL3pL0sYssat2NdaI5Yp4FMmxABuSk06dUEbz0/LGIBTPmJZcxOH++WMQBc4fMpmDiTpwgU89Pvxd56fm8sfAjUmyp40U2LGB6QDFFE7lLos5j4xAJ2X5qxfb2oglg4TFmdiF7rhOJecjITtXUU0CdURLx9uPNbmbEF1hwtdKMa/opw/fRMo9M9xf0x47h+KghuSBlFjwhzDxaqX89OyWly+TvpmtTPUaWgAeMnY4ElwsJ5jYf+tYQuYX6APxk6U2M7x0PrzQ2hPpFSo0Hr9RAvfxaDLg753+ih0aLX6DQSUA3jxRXY2nHxBVYnbnnYkkCBnolPrfSzgPOQKxUj2EvORilQwJY+Gq/MRL2uIwLzUMHdOZKUWZ6I5Qd/kSU9sGOY6XHjA+noBwovayiPlhM9VZKbzinu43nrFX8qAPlGcIQnRl2sFK1etDXEm5xphNChj6BPiAgVAHYGqDZutMJSbK0agTGkp40I3agvQjr987WVJnWnhHTli7Gk+LZUQ2IAz5gt3t1xSv4I2ir2gfNuO89axM4xmJUAD+2TD//jeP+lb/gVwXdbQEGqrNy5hXlUi4SJDlW6+QVJOP1cqumDAVESQmfAUXhfXtMpccpZyjICF8lBPnJauABhTuLjF0yTJ1ZUeGvWaX+WO4h3GVxSKl4jSUxkdoa3lZg6CGhR+JHC2+9r4xhAB4yxJfhnO9wCeIs6PLLongWmqgZQcYMFYkk/g3ST1z6y9JBmDIpMjxk6rXYAfnHd+oIKJDE0JkWrqyFEZkQcaPxq1zO1bGhf4GFKpWn1/6P2ymnFoi1tVEgf/W2jyD4vOeBORVijKYMtQM7tDlOMUkzICAztFMMwcIQ5OPkjGdJJxJRJx0GY9zGanun4Glsm038toE+/vgxkX2kZCv3Ovheo3QLnMi9fRmKSwnUsCQMo7KwW3Vk58xUMkwkSg9mFuVakGYr0ChS++941Ra9GrWWzLcKDa22NOkMw9AlW5YxLxhv+3feK1sf2VNpPF0tw1NTouhgFFRranB9xKuFFDCP0VY5/zoRBKkAeH9K/MirT9A4IaW4h+v5GqQcnfM5HCg9cLsypgZ2vgP6QqaWBPaCn3IpvgRNyl5CmdAeFSD6jHf03Nhj1zATsy5uULpv2PCJmH2de2sZYZpg9Yr6gv9w2woodtdTHgHVZW5XM2j2MUZZu8LMGcp4pdEfjMZ8yCEUZhBJhkrFpSj9wmP4AjMA0zdUHeb4VHXARxj6XiLKQejpF7wC+WhOULOsQmQ1bAym+YT7tKvsS7uiT8hBuJrK9J/dJZDkwcW9TLQMDW7xyyADG//rWLsLOS6incK6KrM20FQjxI5QFp7Dw6reZ895egZC19vUsreC2e2XLYAynZQsr4yFJdKZv4BIZ7c7w0iOHl/Z2NwjfE5QZ0SuuClFHPLwzuaWA+cFV+CNRoIWI2gY8sZF6JnQLM0qPYlMfjyyHJ5goG/DQDBjXKSRfgs6uir9547FSkfr1BoL6LFw2FCtKPDFfNH1CExYzEUzGJQu0VEfpcuGQEommzyYBl9nIOtAWINZ9yyNqX66fVEbfkfryCKBOAFEHFpUwXNHjTAmx0VMKmCQb2sAOJxb2+wPhCDlwpKqiZGqODAAGZ1ylBFDSD6YKQc75s2oqfTL50AAA==`,"./surfaces/cement.webp":g2,"./surfaces/cobbles-arm.webp":_2,"./surfaces/cobbles-n.webp":v2,"./surfaces/cobbles.webp":y2,"./surfaces/grass.webp":b2,"./surfaces/iron.webp":x2,"./surfaces/leaves.webp":S2,"./surfaces/oak-n.webp":C2,"./surfaces/oak.webp":w2,"./surfaces/pines.webp":T2,"./surfaces/plaster.webp":E2,"./surfaces/stone-n.webp":e4,"./surfaces/stone.webp":t4,"./surfaces/storm.webp":n4,"./surfaces/tiles-n.webp":`data:image/webp;base64,UklGRtoGAABXRUJQVlA4IM4GAADQRACdASqAAYABPp1In02lo6apIRLZQSATiWlLe7nfYQhDSA0/RtwIq/EX3bues71hOgPlnSyBe7Z33QDe/77hp2gCdSZXE8U3+3btR8m/mhLFcAAdS8Tkvnng5JNUFghIv2L8pUJGHYzpHre6w6lFkt3ZhvvUEgB8grKDxZMtJ3+N5YZNG/x4LiMMbVZ9b044vILXsXB4M/wYPoZV9E7gfQ6sTm0VwX5oINRdvotzmOkW9Nw+nSoOw8qCdhuJSAwhfuKvlWJ5J3t4H/cDJvadh1p80QLqzeCSZwZTOho/1HtynNs549wXDCllV1Ej+/DJ+wIrS5h8+4bt7Y5osztPFyFcnEnE9D/EvH/ggrwgNtJDEwcs+QBgpr2uA+1CjfiVBC84Vn+XDnWIJVa5Bs5lhyT67q3/YaGUdMFUu+U+hXX03T9ogbrm5SkAGqSPe5JlhZR1DSFqO70oxOImNiayWEiuGf8hSmEAciS2OB4JD6+wIN3sreb2pf31Jv5wMhSzaOMs+B/LQ39pe3gRoAmjz/Fl6srWqPVUsRzQCuO8kOplEbX21WZ+uEV0jHCx2eQQSceIyr9V30R0gXBDt5vJ4FhHwd4obr0j1ifMtPo78uOtAJRlPtbGVLybupLTBZs/wk/uN7HGOxzdPSgF1thGy/lGgl86L8h5QM+WgND369PCwT7bGDq5vyCInsXMVsMhvFVKupozIQixbXe86jZkfI16Cp+ro1W5Y/TRmEXAAP7Az//43j/ku/0rdbm5mQfhtSzDwXFIJbGOBScrgEjZw+3vFD/4ssy6LMkHyMCtZZ2dZ+wLm74GoUdE3o4EAeL2MqYlsEYb5QR0K3fBG49eTZ4Qo5n8yTQLrWyahxSu6a5Om2C8nrMQZgKZHJd4o6614TxW1xL3i3Esg03iXI7S5y8rQi0niw/1jLXkmX1+7nfJlVIDfG1w0YkUIBTWmKGDnXV9kYGyp9s3Xhts1hKASaPaUpm/jfzaS9II2TmeHw1d6di257ZgDyqyviDnB1PVnXw6AjmEwU+BA3NizrOtbWGCEvL9xiXXFA8WYFGf3iDXKkuCgsdvXwpojh8/wW0NFnIB4WoccR/x7hWcvnOLZhX1jsFdLBBag5V5ozyQQHJ2IciZl2yjdqgUMaVFtHz14+Fiqszuz1C7rBZrKsmNXcNf0PpmgM/ipqaxIimyLZaTRlS5ID65cGG9aMgeIUUrPjs9zKOOy33op+OJFDwS4J/IGVCA52hU1fsn3ZtUn/UqvFCRAp/DI13p4lhIgHaW25OQInMcThVwJvrh9TndVip+4HzQSEvqqDCvBLMUzhNdEjbKnzToeUBMhLvewTwE4qjQK76Enx3HdKQFosDF2M7u89gMEaqGeTA9UXX37mn+BwARR1h8k8lTcRXrXbPeXUV0yVMSppt0cANfA4S2IcQfWn9l9ftg14rqvcfL6ss1sCBrYxavZJ8VCNwx3I5xyfk7BgObHonv5AiGPSf0p8eH6PXQggIl7+FEtDabwJSDZ9x7PHbfQmMwYxsQZ9tXN24HBgJKk54VPxtse4sN0Gq6/dIeKuqp6RLrGjEOqVb2ZU79fPcBbBxqbYXCBrX/PluStx8MBP7O3w2LdamkNh6Z8nBBE4Ykjw9G9dRoG9LKz8AnoykeKMmauzYrS6SCPQVwcv9cXII/ssc+FXZRmJZOJo31+oagk4za8ZNetn2b6RuZvKZu6XH9Hrxf7nudfNOsNAaFoVi4vmrhsPZL/5UIoS/p2Sot+GnDr6w673yA3gId5OuNKlplUd7U62l0NIht+k9pKES6F8mUVI1H46OTsjVCJ/oKG/LEyJrPQ0foFoUa+R4ATykqPkmXAY3Ue0Xa1urTir+PeLQPO8VB36oXq040g/8I1gJWMyMHCcKvPSU1swJpHMpnkzzHU6db1zBWY5RrVHFJakYMhcgXGLDqr4PvF+d94OoP8LN3WmY+oQKKXwXsRVOw8p0cj1BEFTJtB8s80coZ+f+L7FNHoCK0s8Q5q1gXr2nkhgcwG4LPB8xCo0ICHOc/ItdA7McF6tl2fVZoqrCm6GM5JtoKrNv4Zt5Fk4DEFsWxbvgCbDVjS64E3Jdc7SGv0UUH4BF7a9vhIpcQsKtFX8hQWxmo9yWBoo6n6oRkJ+rbufAb0cIJ19l4vwbD4pUdFJezQkIIBFbZKSYuWj70ge6fmayAxQ8+nd/Rv5HxQp1rvHbPqmC89spybY0VblTET9ymCmuRdNArp0+Qh7mm/8uzYxb7VHHSZOwOGxkqlhy6xBYH9pXfgxr1yk1Tn7/JIr63exjdna/xXcVW6YnZ9/AAAA==`,"./surfaces/tiles.webp":r4});function a4(e,t,n){let r=new Image;e.pendingAssets.push(new Promise((i,a)=>{let o=!0,s,c=t=>{if(o){o=!1,clearTimeout(s),r.onload=r.onerror=null;try{t&&!e.disposed&&n(r),i()}catch(e){a(e)}}};r.onload=()=>c(!0),r.onerror=()=>c(!1),r.src=t,queueMicrotask(()=>{o&&(s=setTimeout(()=>c(r.complete&&r.naturalWidth>0),12e3))})}))}function o4(t,n){let r=t.maps??=new Map;if(r.has(n))return r.get(n);let i=n.endsWith(`-n`),a=i||n.endsWith(`-arm`),o=n===`roof`?`./assets/house-front.webp`:i4[`./surfaces/`+n+`.webp`];if(!o)throw Error(`Unbekannte Textur `+n);let s=document.createElement(`canvas`);s.width=s.height=1;let c=s.getContext(`2d`);c.fillStyle=i?`#8080ff`:a?`#ffbf00`:n===`brick`?`#bbbcb9`:`#776e62`,c.fillRect(0,0,1,1);let l=new or(s);return a||(l.colorSpace=ft),l.name=n,l.anisotropy=i?2:4,l.wrapS=l.wrapT=e,l.needsUpdate=!0,r.set(n,l),t.textures.add(l),a4(t,o,e=>{l.image=e,l.needsUpdate=!0}),l}function s4(e,t,n=0){let r={map:o4(e,t)};return n>0&&(r.normalMap=o4(e,t+`-n`),r.normalScale=new B(n,n)),r}function c4(e){return Object.fromEntries([...e.maps??[]].map(([e,t])=>[e,t.image.width]))}function l4(e,t,n,r=0,i=0){let a=e.attributes.uv;for(let e=0;e<a.count;e++)a.setXY(e,r+a.getX(e)*t,i+a.getY(e)*n);return e}function u4(e,t,n=!1){let{width:r,height:i,depth:a}=e.parameters,o=e.attributes.uv;for(let e=0;e<o.count;e++){let s=e>>2,c=s<2?a:r,l=s===2||s===3?a:i,u=o.getX(e),d=o.getY(e);n&&l>c?o.setXY(e,d*l/t,u*c/t):o.setXY(e,u*c/t,d*l/t)}return e}function d4(e,t,n){let r=(e.canvas??e.texture).call(e,t,t,n);return r.channel=1,r.anisotropy=1,r}function f4(e,t,n,r,i,a,o=1){e.save(),e.translate(t,n),e.scale(r,i);let s=e.createRadialGradient(0,0,0,0,0,1);for(let[e,t]of[[0,1],[.22,.72],[.53,.28],[1,0]])s.addColorStop(e,`rgba(`+a+`,`+o*t+`)`);e.fillStyle=s,e.fillRect(-1,-1,2,2),e.restore()}var p4=()=>new Promise(e=>requestAnimationFrame(e));async function m4(e,t,n,r){if(await p4(),await Promise.all(t.pendingAssets),!n())return;let i=new Set([...t.textures,...t.exterior?.textures||[]]);for(let t of i)e.initTexture(t);let a=[];try{if(t.scene.traverse(e=>{e.isLight||(a.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1)}),await e.compileAsync(t.scene,t.camera),!n())return;await p4(),e.setPixelRatio(1),e.setSize(1,1,!1),e.render(t.scene,t.camera)}finally{for(let[e,t,n]of a)e.visible=t,e.frustumCulled=n;r()}t.prepared={programs:e.info.programs.length,textures:i.size},await p4()}var h4=384,g4={wood:[`oak`,.68,0xffeee0,2.26,.74],stone:[`stone`,.84,0xebefe7,2.3,.91],tile:[`tiles`,.56,0xceefec,1.48,.46],earth:[`leaves`,0,0xa9a999,2.93,1],plaster:[`plaster`,0,0xafbabd,2.3,.95],iron:[`iron`,0,0xb6b8ae,.9,.61]};function _4(e,t){for(let t=0;t<h4;t+=2){let n=Math.sin(t*.076)*.055+Math.sin(t*.029+1)*.067;e.fillStyle=n>0?`rgba(216,223,204,${n})`:`rgba(11,15,17,${-n})`,e.fillRect(t,0,2,h4)}if(t===`stripes`||t===`circus`)for(let n=0;n<h4;n+=48)e.fillStyle=t===`circus`?`#d4ba8760`:`#b7b28d1c`,e.fillRect(n,0,22,h4),e.fillStyle=`#2a25152e`,e.fillRect(n+22,0,1.4,h4);if(t===`stars`)for(let t=36;t<h4;t+=96)for(let n=36;n<h4;n+=96){e.fillStyle=`#c8bf8660`,e.beginPath();for(let r=0;r<10;r++){let i=r/10*Math.PI*2-Math.PI/2,a=r%2?5:12;e.lineTo(n+Math.cos(i)*a,t+Math.sin(i)*a)}e.fill()}}function v4(e,t,n,r=`plain`){let i=`room-`+t;if(e.materials.has(i))return e.materials.get(i);if(g4[r]){let[t,a,o,s,c]=g4[r],l=new tp({color:new W(o).lerp(new W(n),.22),roughness:c,...s4(e,t,a)});return l.userData.metres=s,e.materials.set(i,l),l}let a=[...t].reduce((e,t)=>Math.imul(e,31)+t.charCodeAt(0),179),o=e.canvas(h4,h4,e=>{let t=Ey(a);e.fillStyle=n,e.fillRect(0,0,h4,h4),_4(e,r);for(let n=0;n<1350;n++)e.fillStyle=n%3?`#1e251a1c`:`#ebd9b21c`,e.fillRect(t()*h4,t()*h4,.8+t()*2.2,.7+t()*(r===`wood`?2:4))}),s=new tp({color:0xffffff,map:o,bumpMap:o,bumpScale:r===`weave`?.018:.011,roughness:r===`tile`?.68:.91});return e.materials.set(i,s),s}var y4=Math.PI*2,b4=(e,t,n)=>e+(t-e)*n;function x4(e){if(e.silkAtlas)return e.silkAtlas;let t=Ey(385425);function n(n,r){let i=new xs({map:e.canvas(768,768,e=>{e.lineCap=`round`;function n(n,r,i,a,o,s,c){let l=(n+i)/2,u=(r+a)/2+o;if(e.lineWidth=s,e.strokeStyle=`rgba(204,231,236,`+c+`)`,e.beginPath(),e.moveTo(n,r),e.quadraticCurveTo(l,u,i,a),e.stroke(),t()<.21){let s=.18+t()*.64,l=b4(n,i,s),u=b4(r,a,s)+2*s*(1-s)*o;e.fillStyle=`rgba(235,253,255,`+Math.min(1,c*1.65)+`)`,e.beginPath(),e.ellipse(l,u+1,.6+t()*1.7,1+t()*2.2,0,0,y4),e.fill()}}if(r){for(let e of[0,1])for(let r=0;r<164;r++){let r=t(),i=r*r;n(768*e,45+612*i,768*(1-e),t()*160,60+t()*200,1+t()*.9,.05+t()*.19)}for(let e=0;e<110;e++){let e=t()*768;n(e,0,e+(t()-.5)*230,150+t()*535,40,1.1,.12+t()*.23)}}else{let e=[];for(let r=0;r<24;r++){let i=y4*(r+t()*.47)/24,a=Math.cos(i),o=Math.sin(i),s=Math.min((a>0?420:-320)/a,(o>0?426:-314)/o);e.push([a*s,o*s]),n(334,328,334+a*s,328+o*s,t()*8,1.3+t(),.84)}for(let r=1;r<23;r++)for(let i=0;i<24;i++){if(r>18&&i<6||r>12&&t()<.052)continue;let a=e[i],o=e[(i+1)%24],s=(r+i/24)/24,c=334+a[0]*s,l=328+a[1]*s,u=334+o[0]*(s+.002),d=328+o[1]*(s+.002);n(c,l,u,d,(328-(l+d)/2)*.054+3,1.05+t()*.87,.48+t()*.47)}}e.globalCompositeOperation=`destination-in`;for(let t of[0,1]){let n=e.createLinearGradient(0,0,t?0:768,t?768:0);for(let[e,t]of[[0,0],[.09,1],[.89,1],[1,0]])n.addColorStop(e,`rgba(255,255,255,`+t+`)`);e.fillStyle=n,e.fillRect(0,0,768,768)}}),transparent:!0,opacity:r?.57:.83,depthWrite:!1,side:2});return i.forceSinglePass=!0,e.materials.set(`spun-`+n,i),i}let r=n(`radial`,!1),i=n(`sheet`,!0),a=e.canvas(384,384,e=>{e.fillStyle=`#b8c2b9`,e.fillRect(0,0,384,384);for(let n=0;n<980;n++){e.strokeStyle=n%3?`#fbf8de49`:`#2f424746`,e.lineWidth=.25+t()*1.9;let r=t()*544-80;e.beginPath(),e.moveTo(0,r),e.bezierCurveTo(100,r+t()*110-55,250,r+t()*180-90,384,r+190*(t()-.5)),e.stroke()}}),o=new tp({map:a,bumpMap:a,color:0xd9ded4,bumpScale:.036,emissive:2309446,emissiveMap:a,emissiveIntensity:.71,roughness:.71});e.materials.set(`spun-cocoon`,o);let s=e.canvas(128,128,e=>f4(e,64,64,64,64,`255,255,255`,1)),c=[0xffae51,7459583].map((t,n)=>{let r=new xs({map:s,color:t,depthWrite:!1,transparent:!0,opacity:.72,blending:2,side:2});return r.forceSinglePass=!0,e.materials.set(`silk-lamp-`+n,r),r});return e.silkAtlas={spread:(t,n,a,o,s,c,l=0,u=!1,d=.17)=>{let f=new K(n,a,9,7),p=f.attributes.position;for(let e=0;e<p.count;e++){let t=p.getX(e)/n,r=p.getY(e)/a,i=1-4*t*t;p.setY(e,p.getY(e)-d*i*(.78+r*.34)),p.setZ(e,i*(.5-r)*.18+Math.sin(11*t+r)*.022)}f.computeVertexNormals();let m=e.mesh(f,u?i:r,o,s,c,t);return m.rotation.y=l,e.details.webs++,m},glow:(t,n,r,i,a,o,s)=>e.mesh(new K(a,o),c[+s],n,r,i,t),cocoon:o,orb:r,sheet:i}}function S4(e,t,n,r,i,a,o){let s=new lu([r,i,a]),c=new _f(s,6,1,5,!1),l=c.attributes.position;for(let e=0;e<l.count;e++){let t=Math.floor(e/6)/6,n=s.getPointAt(t),r=new V().fromBufferAttribute(l,e).sub(n).multiplyScalar(o*(1-.89*t)).add(n);l.setXYZ(e,r.x,r.y,r.z)}return c.computeVertexNormals(),e.mesh(c,n,0,0,0,t)}var C4=(...e)=>new V(...e),w4=`255,139,52`,T4=`97,187,218`,E4=[[1,0],[-1,0],[0,1],[0,-1]];function e3(e,t){let n=d4(e,512,e=>{for(let n=0;n<4;n++){e.save(),e.translate(n%2*256,(n>>1)*256),e.beginPath(),e.rect(0,0,256,256),e.clip(),e.fillStyle=`#192425`,e.fillRect(0,0,256,256);let r=n<2?w4:T4;e.globalCompositeOperation=`lighter`,t?(f4(e,128,112,192,244,T4,.32),f4(e,n%2?247:9,128,182,147,r,.66)):(f4(e,117,6,195,142,T4,.36),f4(e,128,202,240,110,T4,.26),n%2||(f4(e,128,112,145,151,r,.82),f4(e,128,107,79,64,r,.68))),e.globalCompositeOperation=`source-over`;for(let t=0;t<4;t++){let n=e.createLinearGradient(0,0,0,t%2?23:43);n.addColorStop(0,`#000000b5`),n.addColorStop(1,`#00000000`),e.fillStyle=n,e.fillRect(0,0,256,52),e.translate(256,0),e.rotate(Math.PI/2)}e.restore()}}),r=new tp({...s4(e,t?`cobbles`:`brick`,t?.72:.9),roughness:t?.46:.81,color:t?9478561:8816775,lightMap:n,lightMapIntensity:e.rules.scares?11.7:2.4});return e.materials.set(t?`passage-cobbles`:`passage-vault`,r),(n,i)=>{let a=new K(J+.008,t?J+.008:3.34),o=a.attributes.uv.clone();for(let e=0;e<o.count;e++)o.setXY(e,(n%2+.01+o.getX(e)*.98)/2,(1-(n>>1)+.01+o.getY(e)*.98)/2);return a.setAttribute(`uv1`,o),l4(a,1,t?1:1.45,i,0),e.mesh(a,r)}}function t3(e){let t=e.maze.corridors[0],n=e.maze.grid,r=Ey(23013),i=new U;i.userData.roomStation=t,e.staticRoot.add(i);let a=e3(e,!1),o=e3(e,!0),s=v4(e,`mine-post`,`#62402f`,`wood`),c=v4(e,`mine-steel`,`#39444c`,`iron`),l=e.mat(8870716),u=e.mat(0xc89351),d=e.mat(9167597,null,!0),{spread:f,glow:p}=x4(e),m={walls:0,lanterns:0,arches:0,webs:0,flagstones:0};for(let h=0;h<t.cells.length;h++){let g=t.cells[h],_=g.x*J,v=g.z*J,y=h>2&&h<t.cells.length-3,b=h>=t.cells.length*.47,x=o((b?2:0)+h%2,h%3*.33);i.add(x),x.position.set(_,-.008,v),x.rotation.x=-Math.PI/2,m.flagstones++;let S=new U;if(i.add(S),S.position.set(_,0,v),S.rotation.y=y?Math.PI/2:0,h!==2&&h!==14){m.arches++;let t=h%2?.38:-.28;e.box(2.31,.17,.19,s,0,3.015,t,S);for(let n of[-1,1]){e.box(.118,3.01,.17,s,n*1.042,1.505,t,S);let i=e.box(.12,.79,.16,s,n*.82,2.7,t,S);i.rotation.z=n*.76;for(let r of[.22,2.39,2.87])e.box(.134,.107,.194,c,n*1.04,r,t,S),e.mesh(new G(.026,.026,.032,6),u,n*.969,r,t,S).rotation.z=Math.PI/2;if(h>6||n===(h%2?1:-1)){let e=f(S,1.22+r()*.49,.94+r()*.45,n*.7,2.67,t+.11,n*.18,h%3!=0);e.rotation.z=n*.39,m.webs++}}if(h>8)for(let n=0;n<4;n++){let n=(r()-.5)*1.8;S4(e,S,s,C4(n,3.27,t),C4(n+.08,2.91,t+.06),C4(n-.12,2.35+r()*.48,t-.1),.023+r()*.026)}}for(let[t,o]of E4){if(!n[g.z+o][g.x+t])continue;let y=new U;i.add(y),y.position.set(_+t*1.119,0,v+o*1.119),y.rotation.y=Math.atan2(-t,-o);let x=(h+(t+o>0?2:0))%4==0||h===2||h===14,S=a((b?2:0)+ +!x,h%2*.5);y.add(S),S.position.y=1.664,m.walls++;for(let t of[.116,3.13])e.box(2.305,.21,.091,s,0,t,.051,y);if(t+o>0){for(let t of[.54,.72]){e.mesh(new G(.043,.043,J,10),l,0,t,.074,y).rotation.z=Math.PI/2;for(let n of[-.78,.76])e.mesh(new G(.066,.066,.059,10),c,n,t,.074,y).rotation.z=Math.PI/2}if(h%5==1){e.mesh(new gf(.128,.018,6,16),u,-.59,.66,.177,y);for(let t of[0,1.05,2.1])e.box(.26,.018,.02,l,-.59,.66,.176,y).rotation.z=t}}if(x){m.lanterns++,e.box(.24,.5,.067,c,0,1.96,.052,y),e.mesh(new G(.071,.07,.29,10),b?d:e.glow,0,1.93,.148,y);for(let t of[1.73,2.13])e.mesh(new G(.112,.13,.115,10),c,0,t,.143,y);for(let t of[-1,1])e.box(.014,.33,.021,u,t*.062,1.94,.214,y);p(y,0,1.94,.26,1.24,1.3,b)}if(h>2){let e=f(y,1.28+r()*1.08,1.78,-.31+r()*.53,2.45,.16,.029,h%3!=1);e.rotation.z=r()*.52-.31,m.webs++}}}e.details.spiderPassage=m}var n3={witch:0x9a8b61,web:6064017,nursery:9994360,basement:9340252,circus:9924735,living:9146736,bathroom:6985368,clinic:7903368,contaminated:8690017,corn:0x9d8b63,church:9666711,cemetery:7704214};function r3(e){e.glimmerMarkers=[];let t=0,n=e.canvas(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`#ffffff95`),t.addColorStop(.3,`#ffffff50`),t.addColorStop(1,`#ffffff00`),e.fillStyle=t,e.fillRect(0,0,128,128)}),r=(t,r,i,a=2.2,o=1)=>{let s=`glimmer-`+i+`-`+o,c=e.materials.get(s);c||(c=new xs({color:i,map:n,transparent:!0,opacity:(e.mode===`kids`?.16:.38)*o,depthWrite:!1,blending:2}),e.materials.set(s,c));let l=e.mesh(new K(a,a),c,t,.025,r);l.rotation.x=-Math.PI/2};for(let n of e.maze.stations){let i=n.x*J,a=n.z*J,o=n3[n.theme];for(let t of[{dx:1,dz:0},{dx:-1,dz:0},{dx:0,dz:1},{dx:0,dz:-1}]){if(n.doors.some(e=>e.dx===t.dx&&e.dz===t.dz))continue;let s=i+t.dx*4.9,c=a+t.dz*4.9;e.box(.22,.15,.22,e.dark,s,.11,c),e.box(.13,.035,.13,e.mat(o,null,!0),s,.2,c),r(s-t.dx*.9,c-t.dz*.9,o,3.8),e.glimmerMarkers.push({room:n.id,x:s,y:.22,z:c,tx:i+t.dx*5.65,ty:2.3,tz:a+t.dz*5.65,color:o,power:n.theme===`web`?16:30,priority:1})}for(let e of n.doors)r(i+e.dx*4.55,a+e.dz*4.55,o,2.4);let s=e.details.roomRoutes.find(e=>e.id===n.id),c=s.actor;for(let e of s.points.slice(1,-1))r(e.x,e.z,o,2.1,.7),t++;e.glimmerMarkers.push({room:n.id,x:c.x-.4,y:2.65,z:c.z+.7,tx:c.x,ty:.8,tz:c.z,color:o,power:n.theme===`web`?18:30,priority:-1})}for(let t of e.maze.corridors)for(let e=0;e<t.cells.length;e+=2){let n=t.cells[e];r(n.x*J,n.z*J,6913914,1.9)}for(let t of e.spiderAccentTargets||[])e.glimmerMarkers.push(t);for(let t of e.witchAccentTargets||[])e.glimmerMarkers.push({priority:0,...t});let i=e.maze.corridors[0],a=e.maze.stations[0],o=i.cells[0],s=Math.sign(o.x-a.x),c=Math.sign(o.z-a.z),l={x:a.x*J+s*5.4,z:a.z*J+c*5.4};e.guideMarkers=[];let u=(t,n,i=.42)=>{e.box(.055,i-.12,.055,e.dark,t,(i-.12)/2,n),e.box(.22,.07,.22,e.dark,t,.035,n),e.box(.16,.29,.16,e.dark,t,i,n),e.box(.1,.14,.18,e.mat(0xa99d79,null,!0),t,i,n);for(let r of[-.06,.06])e.box(.015,.23,.015,e.dark,t+r,i,n+.1);r(t,n,0x9d9877,2.7,1.45),e.guideMarkers.push({x:t,y:i+.08,z:n})};for(let e of[-1,1])u(l.x+c*.86*e,l.z-s*.86*e,.88);for(let e=0;e<i.cells.length;e++){let t=i.cells[e],n=i.cells[Math.min(e+1,i.cells.length-1)],a=i.cells[Math.max(0,e-1)],o=Math.sign(n.x-a.x),s=Math.sign(n.z-a.z);r(t.x*J,t.z*J,7835014,2.1,1.35),e%3==0&&u(t.x*J+s*.86,t.z*J-o*.86)}for(let t of e.entryGuideMarkers||[])e.guideMarkers.push(t),r(t.x,t.z,0xa99d79,2.5,.9);e.guideLights=Array.from({length:2},()=>{let t=new hm(0xc5ac7c,0,6.2,1.8);return e.scene.add(t),t}),e.details.passageGuide={entrance:l,lamps:e.guideMarkers.length,pathPools:i.cells.length+2},e.glimmerLights=Array.from({length:4},()=>{let t=new pm(0xffffff,0,8.5,.95,1,1.6);return e.scene.add(t,t.target),t}),e.details.glimmers={rooms:e.maze.stations.length,routePools:t,pathPools:e.maze.corridors.reduce((e,t)=>e+Math.ceil(t.cells.length/2),0),markers:e.glimmerMarkers.length}}function i3(e,t,n,r){let i=[...e.guideMarkers].sort((e,n)=>Math.hypot(e.x-t.x,e.z-t.z)-Math.hypot(n.x-t.x,n.z-t.z));for(let n=0;n<e.guideLights.length;n++){let r=i[n],a=e.guideLights[n];a.visible=!0,a.intensity=r&&Math.hypot(r.x-t.x,r.z-t.z)<7?e.mode===`kids`?2.8:5.8:0,r&&a.position.set(r.x,r.y,r.z)}let a=t.z>e.garage.backZ+.2,o=e.maze.stations.map(e=>({s:e,d:Math.hypot(e.x*J-t.x,e.z*J-t.z)})).sort((e,t)=>e.d-t.d),s=a?e.exteriorMarkers.filter(e=>e.primary):t.z<1.6?e.finishMarkers:e.glimmerMarkers.filter(e=>o.slice(0,2).some(t=>t.s.id===e.room)&&(!e.range||Math.hypot(e.x-t.x,e.z-t.z)<e.range)).sort((e,n)=>{let r=e=>(o.find(t=>t.s.id===e.room)?.d||0)*2+(e.priority||0)+Math.hypot(e.x-t.x,e.z-t.z)*.05;return r(e)-r(n)});for(let i=0;i<e.glimmerLights.length;i++){let c=s[i],l=e.glimmerLights[i];if(l.visible=!0,l.intensity=0,!c||!a&&Math.hypot(c.x-t.x,c.z-t.z)>=15)continue;l.position.set(c.x,c.y,c.z),l.target.position.set(c.tx,c.ty,c.tz);let u=o.find(e=>e.s.id===c.room),d=c3(e.mode,n,r.reducedMotion,u?.s.theme,!c.steady&&!a&&!!u&&u.d<5.4&&!e.passage.inside);l.color.setHex(d.color??c.color),l.intensity=c.power*(e.mode===`kids`?.45:1)*d.gain}}function a3(e){e.flashFill=new ym(0xe6f2ff,0),e.flashFill.visible=e.rules.scares,e.scene.add(e.flashFill);let t=new xs({color:e.mode===`kids`?6648941:1055006});e.materials.set(`corridor-flash-fixtures`,t),e.flashFixtureMaterial=t;let n=e.maze.corridors[0],r=0;for(let i=0;i<n.cells.length;i+=2){let a=n.cells[i],o=n.cells[Math.min(i+1,n.cells.length-1)].x!==a.x;e.box(o?1:.24,.025,o?.24:1,e.dark,a.x*J,3.23,a.z*J),e.box(o?.82:.13,.012,o?.13:.82,t,a.x*J,3.208,a.z*J),r++}e.details.passageFlash={fixtures:r,uniformFill:!0}}function o3(e){let t=e.rules.scares&&e.passage.inside?e.passage.brightness:0;e.flashFill.intensity=t*48,e.flashFill.visible=e.rules.scares,e.flashFixtureMaterial.color.setHex(e.mode===`kids`?6648941:1055006).lerp(new W(0xe5f3ff),t),e.scene.fog.density=(e.exteriorViewing?.014:e.baseFogDensity)*(1-t*.9)}var s3=Object.freeze({witch:[9189816,5615735],web:[3169210,7573440],nursery:[0xb44f9d,6972849],basement:[0x9b742d,5667688],circus:[0xbc3049,5782716],living:[4102254,9860158],bathroom:[2725300,6651301],clinic:[2992269,7379631],contaminated:[8631849,2919032],corn:[0xc1852d,6716981],church:[8668333,0x997639],cemetery:[3696290,3767672]});function c3(e,t,n,r,i=!0){if(e!==`adult`||n||!i||!s3[r])return{gain:1,color:null};let a=t*6,o=Math.floor(a);return{gain:a-o<.28?1.85:.48,color:s3[r][o%2]}}function l3(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new go;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=u3(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=u3(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function u3(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new eo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var d3=(e,t,n)=>new V(e,t,n);function Y(e,t,n,r,i){return e.mesh(new _f(new lu(t.map(e=>d3(...e))),14,n,6,!1),r,0,0,0,i)}function f3(e,t,n,r=.75,i=0){let a=`figure-`+t;if(e.materials.has(a))return e.materials.get(a);let o=new tp({color:n,map:e.canvas(256,256,n=>{n.fillStyle=`#dedbd0`,n.fillRect(0,0,256,256);for(let t=0;t<3800;t++)n.fillStyle=t%2?`#ffffff16`:`#29251d12`,n.fillRect(e.rng()*256,e.rng()*256,1,1+e.rng()*3);if(t.includes(`cloth`))for(let e=0;e<256;e+=2)n.strokeStyle=`#4b453711`,n.beginPath(),n.moveTo(e,0),n.lineTo(e,256),n.stroke()}),roughness:r,metalness:i});return e.materials.set(a,o),o}function p3(e,t,n,r,i=14){let a=new ff(r.map(e=>new B(...e)),40),o=a.getAttribute(`position`);for(let e=0;e<o.count;e++){let t=o.getX(e),n=o.getZ(e),r=o.getY(e),a=Math.atan2(n,t),s=1+Math.sin(a*i)*.055*(1-Math.min(1,r/1.7));o.setXYZ(e,t*s,r+Math.sin(a*i*.5)*.035*(1-Math.min(1,r)),n*s)}return a.computeVertexNormals(),e.mesh(a,n,0,0,0,t)}function m3(e,t,n,r,i,a,o=1){e.sphere(.06,.085,.035,n,r,i,a,t);for(let s=0;s<4;s++)Y(e,[[r+o*(s-1.5)*.022,i-.035,a],[r+o*(s-1.5)*.027,i-.11-(s===0||s===3?-.02:0),a+.012],[r+o*(s-1.5)*.023,i-.13,a+.035]],.009,n,t);Y(e,[[r+o*.04,i+.015,a],[r+o*.09,i-.025,a+.02]],.018,n,t)}function h3(e,t,n,r=[]){t.name=`draped-ghost`;let i=f3(e,`ghost-cloth`,n?0xf0eee0:0xa9b8b2,.95),a=e.mat(n?2571331:1582116);p3(e,t,i,[[.43,.12],[.48,.2],[.4,.42],[.34,.9],[.29,1.42],[.3,1.67],[.25,1.91],[.12,2.02],[0,2.045]],16);for(let n of[-1,1]){e.sphere(.065,.092,.032,a,n*.112,1.73,.272,t),e.sphere(.018,.022,.012,e.glow,n*.1,1.755,.304,t);let o=new U;o.position.set(n*.29,1.36,0),t.add(o);let s=p3(e,o,i,[[.15,0],[.17,.12],[.11,.38],[.08,.56],[0,.6]],8);s.rotation.z=n*1.02,s.position.set(n*.25,-.28,0),m3(e,o,i,n*.37,-.31,.035,n),r.push(o)}n?Y(e,[[-.09,1.56,.31],[0,1.51,.325],[.09,1.56,.31]],.014,a,t):e.sphere(.065,.13,.025,a,0,1.49,.34,t),e.mergeParts(t)}function g3(e,t,n,r=[]){t.name=`articulated-skeleton`;let i=f3(e,`bone`,0xe8dfc7,.8),a=e.mat(1647911),o=f3(e,`hat-cloth`,8739732,.85);e.sphere(.205,.235,.174,i,0,1.86,0,t),e.sphere(.15,.102,.127,i,0,1.67,.029,t);for(let n of[-1,1])e.sphere(.069,.065,.044,a,n*.085,1.875,.15,t),e.sphere(.041,.032,.024,i,n*.153,1.76,.112,t),Y(e,[[n*.018,1.935,.16],[n*.075,1.954,.17],[n*.146,1.925,.13]],.022,i,t),e.link(d3(n*.15,1.5,0),d3(n*.035,1.53,.1),.027,i,t);let s=new Cu;s.moveTo(0,.045),s.lineTo(-.033,-.027),s.quadraticCurveTo(0,-.013,.033,-.027),s.closePath(),e.mesh(new pf(s),a,0,1.775,.177,t);for(let n=0;n<8;n++){let r=(n-3.5)*.028;e.box(.021,.044,.035,i,r,1.697,.147,t),e.box(.021,.026,.032,i,r,1.653,.145,t)}for(let n=0;n<9;n++)e.sphere(.043,.029,.045,i,0,.92+n*.067,-.05,t);for(let n=0;n<6;n++)for(let r of[-1,1]){let a=1.42-n*.073,o=.225-n*.013;Y(e,[[r*.035,a+.018,-.06],[r*o,a,-.015],[r*(o+.015),a-.025,.1],[r*.055,a-.03,.165]],.018,i,t)}e.link(d3(0,1.13,.16),d3(0,1.45,.16),.025,i,t);for(let n of[-1,1]){e.sphere(.108,.105,.085,i,n*.1,.85,0,t);let a=new U;a.position.set(n*.12,.81,0),t.add(a),e.link(d3(0,0,0),d3(n*.045,-.36,0),.035,i,a),e.sphere(.049,.05,.048,i,n*.045,-.36,.018,a),e.link(d3(n*.045,-.4,0),d3(n*.06,-.68,.005),.026,i,a),e.link(d3(n*.085,-.4,0),d3(n*.09,-.68,.005),.014,i,a),e.sphere(.055,.035,.108,i,n*.065,-.735,.06,a);for(let t=0;t<5;t++)e.link(d3(n*.065+(t-2)*.021,-.745,.1),d3(n*.065+(t-2)*.025,-.75,.175-t*.008),.01,i,a);a.userData.isLeg=!0,r.push(a);let o=new U;o.position.set(n*.21,1.46,0),t.add(o),e.sphere(.047,.048,.045,i,0,0,0,o),e.link(d3(0,0,0),d3(n*.095,-.31,.015),.026,i,o),e.sphere(.039,.039,.037,i,n*.095,-.32,.015,o),e.link(d3(n*.085,-.35,.025),d3(n*.07,-.58,.08),.018,i,o),e.link(d3(n*.12,-.35,.02),d3(n*.11,-.58,.075),.014,i,o),m3(e,o,i,n*.09,-.63,.085,n),r.push(o)}if(n){e.mesh(new Tl(.22,.35,24),o,0,2.22,0,t).rotation.z=.15,e.mesh(new G(.3,.3,.035,32),o,0,2.055,0,t);for(let n of[-1,1])e.sphere(.075,.04,.035,o,n*.06,1.51,.13,t)}e.mergeParts(t)}function _3(e,t,n,r=[]){t.name=`porcelain-doll`;let i=f3(e,`porcelain`,n?0xeac3a2:0xd9d3c4,.34),a=f3(e,`dress-cloth`,n?0xa38bb8:6912891,.9),o=f3(e,`hair`,4733489,.68),s=f3(e,`lace-cloth`,0xe1ddce,.94),c=f3(e,`shoe`,2699571,.42);p3(e,t,a,[[.32,.36],[.35,.4],[.29,.62],[.2,.88],[.18,1.04],[.13,1.12],[0,1.13]],18),e.sphere(.225,.247,.205,i,0,1.34,.015,t),e.sphere(.23,.2,.207,o,0,1.43,-.035,t),e.sphere(.188,.19,.07,i,0,1.333,.16,t);for(let l of[-1,1]){e.sphere(.039,.065,.04,i,l*.218,1.34,.01,t),e.sphere(.047,.041,.018,e.mat(0xdcded5),l*.081,1.369,.222,t),e.sphere(.024,.03,.013,e.mat(n?5272426:5988958),l*.081,1.367,.239,t),e.sphere(.012,.02,.008,e.dark,l*.081,1.368,.25,t),e.sphere(.006,.008,.004,e.mat(0xffffff,null,!0),l*.087,1.378,.256,t),Y(e,[[l*.045,1.43,.225],[l*.086,1.441,.225],[l*.121,1.425,.21]],.01,o,t);for(let n=0;n<4;n++)Y(e,[[l*(.14+n*.025),1.52,-.03],[l*(.23+n*.014),1.33,-.01],[l*(.22+n*.02),1.08,.01]],.027,o,t);e.sphere(.065,.045,.02,a,l*.24,1.48,.1,t);let u=new U;u.position.set(l*.17,1.02,0),t.add(u),e.sphere(.075,.095,.08,a,l*.025,-.01,0,u),e.link(d3(l*.03,-.05,0),d3(l*.105,-.24,.015),.045,a,u),e.sphere(.038,.037,.039,i,l*.105,-.25,.02,u),e.link(d3(l*.105,-.26,.025),d3(l*.13,-.39,.065),.031,i,u),m3(e,u,i,l*.13,-.43,.065,l),r.push(u);let d=new U;d.position.set(l*.115,.4,0),t.add(d),e.link(d3(0,0,0),d3(0,-.24,0),.045,s,d),e.sphere(.06,.05,.1,c,0,-.3,.04,d),e.box(.075,.018,.13,c,0,-.337,.045,d),d.userData.isLeg=!0,r.push(d)}e.sphere(.028,.04,.045,i,0,1.31,.224,t),Y(e,[[-.038,1.237,.221],[0,1.228,.231],[.038,1.237,.221]],.007,e.mat(9920097),t);for(let n=0;n<5;n++)e.sphere(.014,.014,.013,s,0,1.01-n*.09,.185+n*.011,t);for(let n=0;n<12;n++){let r=n/12*Math.PI*2;e.sphere(.028,.018,.025,s,Math.sin(r)*.15,1.055,Math.cos(r)*.11,t)}n||Y(e,[[.13,1.48,.16],[.09,1.414,.219],[.125,1.38,.22],[.1,1.33,.23]],.0028,e.mat(6055007),t),e.mergeParts(t)}function v3(e,t,n,r=!1){function i(t,n,i,a,o,s,c,l){if(!r)return e.sphere(t,n,i,a,o,s,c,l);let u=e.mesh(new hf(1,t>.2?12:7,t>.2?8:5),a,o,s,c,l);return u.scale.set(t,n,i),u}t.name=`articulated-spider`;let a=f3(e,`spider`,n?7758220:3619894,.5),o=f3(e,`spider-mark`,n?0xb995bd:8218961,.66),s=e.mat(n?0xebe0c2:0xc49165,null,!0);i(.31,.22,.405,a,0,.29,-.15,t),i(.22,.17,.22,a,0,.28,.24,t);for(let n of[-1,1]){i(.065,.025,.24,o,n*.095,.49,-.13,t);for(let e=0;e<3;e++)i(.018,.023,.014,s,n*(.055+e*.046),.3+(e===1?.035:0),.43-e*.025,t);i(.025,.037,.022,s,n*.057,.28,.456,t),Y(e,[[n*.075,.21,.4],[n*.07,.12,.47],[n*.045,.1,.48]],.018,a,t)}let c=[];for(let n=0;n<2;n++){let r=new U;t.add(r);for(let t of[-1,1])for(let s=0;s<4;s++){if((s+ +(t<0))%2!==n)continue;let c=d3(t*.15,.28,.28-s*.16),l=d3(t*(.48+s*.025),.36,.32-s*.2),u=d3(t*(.66+s*.03),.025,.5-s*.29);e.link(c,l,.025,a,r),i(.032,.032,.031,o,l.x,l.y,l.z,r),e.link(l,u,.017,a,r)}c.push(r)}return e.mergeParts(t),c}function y3(e,t,n=!0){t.name=`stitched-teddy`;let r=f3(e,`teddy-fur`,n?0xa58058:7693391,.98),i=f3(e,`teddy-patch`,0xc1a77c,.95),a=e.mat(2371628);e.sphere(.25,.32,.18,r,0,.4,0,t),e.sphere(.225,.205,.18,r,0,.77,.012,t),e.sphere(.13,.11,.08,i,0,.71,.16,t);for(let n of[-1,1])e.sphere(.085,.085,.065,r,n*.18,.91,.01,t),e.sphere(.045,.048,.025,i,n*.18,.91,.065,t),e.sphere(.095,.2,.1,r,n*.27,.42,.015,t),e.sphere(.13,.105,.15,r,n*.15,.12,.065,t),e.sphere(.035,.035,.02,a,n*.082,.79,.18,t);e.sphere(.045,.03,.025,a,0,.745,.235,t),Y(e,[[0,.725,.23],[0,.67,.23],[-.045,.65,.225]],.007,a,t),Y(e,[[0,.67,.23],[.045,.65,.225]],.007,a,t),Y(e,[[0,.19,.175],[0,.36,.19],[0,.57,.17]],.006,a,t);for(let n=.22;n<.58;n+=.06)e.link(d3(-.02,n,.18),d3(.02,n+.012,.18),.004,i,t);e.mergeParts(t)}function b3(e,t,n,r=[]){t.name=`witch-visitor`;let i=f3(e,`witch-embroidered-cloth`,n?4536400:3155257,.95),a=f3(e,`witch-collar-cloth`,5783891,.9),o=f3(e,`witch-skin`,n?0xacba87:9475448,.78),s=f3(e,`witch-face-shadow`,5327684),c=f3(e,`witch-gray-hair`,7827546,.96),l=f3(e,`witch-hat-cloth`,2237228,.93),u=f3(e,`witch-leather`,4339238,.7),d=f3(e,`witch-brass`,0xa18b55,.44,.28),f=e.mat(n?9205841:0xddc18a,null,!n);p3(e,t,i,[[.43,.04],[.44,.15],[.36,.52],[.26,.9],[.26,1.26],[.29,1.39],[.16,1.52]],18),p3(e,t,a,[[.15,1.19],[.31,1.25],[.3,1.42],[.13,1.54]],12),p3(e,t,u,[[.268,.96],[.276,1],[.27,1.045]],0);let p=e.mesh(new gf(.049,.01,6,16),d,0,1.012,.269,t);p.scale.x=1.3;for(let n=0;n<5;n++){let r=1.09+n*.07;e.sphere(.018,.021,.011,d,0,r,.27,t)}for(let n of[-1,1]){Y(e,[[n*.06,1.39,.24],[n*.14,1.19,.222],[n*.11,.97,.258],[n*.27,.42,.23]],.011,a,t),e.sphere(.085,.061,.14,u,n*.13,.09,.16,t);let s=new U;s.position.set(n*.261,1.37,0),t.add(s),e.sphere(.099,.127,.097,a,0,-.038,.017,s),e.link(d3(n*.028,-.078,.015),d3(n*.077,-.44,.028),.068,i,s),e.sphere(.08,.069,.083,a,n*.077,-.445,.029,s),m3(e,s,o,n*.081,-.52,.045,n),r.push(s)}let m=new U;m.name=`witch-head`,m.position.y=1.62,t.add(m),e.sphere(.178,.222,.151,o,0,.151,0,m),e.sphere(.145,.119,.13,o,0,.014,.032,m),e.sphere(.078,.056,.076,o,0,-.055,.084,m),Y(e,[[0,.163,.136],[0,.126,.211],[0,.067,.261],[0,.055,.218]],.039,o,m),e.sphere(.012,.014,.014,s,.027,.087,.237,m),Y(e,[[-.091,.028,.147],[-.045,.013,.169],[.025,.004,.166],[.087,.025,.146]],.012,s,m),n||e.box(.028,.021,.012,e.bone,.035,.017,.171,m);for(let t of[-1,1]){if(e.sphere(.065,.049,.034,o,t*.097,.085,.118,m),e.sphere(.05,.024,.021,s,t*.074,.154,.135,m),e.sphere(.027,.014,.015,f,t*.073,.157,.157,m),e.sphere(.007,.009,.006,s,t*.072,.157,.169,m),Y(e,[[t*.025,.195,.133],[t*.076,.211,.142],[t*.124,.184,.128]],.015,s,m),!n)for(let n of[.05,.071])Y(e,[[t*.058,n,.154],[t*.093,n+.014,.143],[t*.127,n+.026,.12]],.004,s,m);for(let n=0;n<4;n++){let r=.03*n;Y(e,[[t*(.138+r*.3),.232,-.035],[t*(.181+r*.3),.091,-.064],[t*(.151+r*.6),-.079,-.027],[t*(.13+r*.5),-.18-r,.028]],.023,n%2?c:s,m)}}let h=new ff([new B(.143,.283),new B(.28,.281),new B(.393,.255),new B(.415,.276)],44),g=h.attributes.position;for(let e=0;e<g.count;e++){let t=g.getX(e),n=g.getZ(e),r=Math.atan2(n,t);g.setY(e,g.getY(e)+.026*Math.sin(r*3))}h.computeVertexNormals(),e.mesh(h,l,0,0,0,m);let _=new ff([new B(.208,.276),new B(.187,.384),new B(.144,.493),new B(.085,.62),new B(.029,.716),new B(0,.745)],32),v=_.attributes.position;for(let e=0;e<v.count;e++){let t=gn.clamp((v.getY(e)-.276)/.469,0,1);v.setX(e,v.getX(e)-.275*t**1.7)}return _.computeVertexNormals(),e.mesh(_,l,0,0,0,m),p3(e,m,u,[[.207,.285],[.203,.313],[.198,.348]],0),e.box(.079,.067,.02,d,-.035,.318,.188,m),e.box(.051,.042,.022,u,-.035,.318,.198,m),e.mergeParts(t),m}function x3(e,t,n,r=`zombie`,i=[]){if(r===`witch`)return b3(e,t,n,i);t.name=r+`-visitor`;let a=r===`hazmat`,o=r===`clown`,s=r===`doctor`,c=r===`scarecrow`,l=f3(e,r+`-cloth`,a?0xa3a35b:o?9264515:s?0xc2cec3:c?7889222:4545363,.92),u=f3(e,r+`-skin`,a?0x9a9b50:o?0xe2ddd1:c?0xa08c68:n?0xb7bfa2:8491130,.88),d=f3(e,`visitor-boots`,2437422,.5),f=e.mat(n?2375234:0xc2bd79,null,!n),p=e.mat(0xa34b44),m=f3(e,`scarecrow-straw`,0xbba56c,.97);p3(e,t,l,[[.21,.77],[.23,.84],[.23,1.12],[.28,1.4],[.2,1.51],[.12,1.54],[0,1.54]],12),e.sphere(.13,.08,.105,l,0,.82,0,t),e.sphere(.18,.22,.16,u,0,1.76,0,t),e.link(d3(0,1.48,0),d3(0,1.6,0),.067,u,t);for(let n of[-1,1]){let r=new U;r.position.set(n*.13,.82,0),r.userData.isLeg=!0,r.userData.phase=n<0?0:Math.PI,t.add(r),e.link(d3(0,-.02,0),d3(n*.015,-.36,0),.076,l,r),e.sphere(.071,.07,.07,l,n*.015,-.36,.015,r),e.link(d3(n*.015,-.4,0),d3(n*.025,-.67,0),.055,l,r),e.sphere(.075,.075,.14,d,n*.025,-.74,.06,r),i.push(r);let s=new U;if(s.position.set(n*.255,1.4,0),s.userData.phase=n<0?Math.PI:0,t.add(s),e.sphere(.085,.09,.08,l,0,0,0,s),e.link(d3(0,-.04,0),d3(n*.055,-.29,.01),.059,l,s),e.sphere(.058,.055,.054,l,n*.055,-.3,.01,s),e.link(d3(n*.055,-.34,.01),d3(n*.07,-.56,.055),.043,l,s),m3(e,s,a?d:u,n*.07,-.61,.055,n),i.push(s),a||(e.sphere(.037,.045,.02,f,n*.069,1.79,.15,t),Y(e,[[n*.035,1.855,.14],[n*.085,1.85,.14],[n*.12,1.825,.11]],.013,c?d:l,t),e.sphere(.036,.054,.03,u,n*.18,1.75,0,t)),o){for(let r=0;r<4;r++)e.sphere(.063,.075,.06,p,n*(.18+r*.01),1.81+r*.035,-.025,t);e.sphere(.04,.05,.023,p,n*.1,1.7,.14,t)}if(c)for(let r=0;r<5;r++)e.link(d3(n*.35,1.1,.02),d3(n*(.4+r*.025),1.05+r*.025,.02),.007,m,t)}if(a){e.sphere(.215,.255,.19,l,0,1.78,-.025,t),e.sphere(.155,.1,.05,e.mat(1848377),0,1.82,.16,t),e.sphere(.07,.06,.045,d,0,1.68,.17,t);for(let n of[-1,1])e.mesh(new G(.044,.045,.06,16),d,n*.1,1.68,.18,t).rotation.x=Math.PI/2}else{if(e.sphere(o?.05:.028,.04,o?.05:.038,o?p:u,0,1.745,.165,t),c)for(let n of[-1,1])Y(e,[[n*.045,1.805,.16],[n*.095,1.765,.16]],.009,d,t),Y(e,[[n*.045,1.765,.16],[n*.095,1.805,.16]],.009,d,t);Y(e,[[-.075,1.66,.14],[0,n?1.635:1.62,.17],[.075,1.66,.14]],.011,o?p:d,t)}if(s&&(e.box(.19,.08,.02,e.mat(8560285),0,1.68,.176,t),e.mesh(new G(.18,.18,.07,24),l,0,1.975,0,t),e.box(.09,.13,.015,e.mat(0xb4bdaf),-.13,1.32,.22,t)),o){for(let n=0;n<12;n++){let r=n/12*Math.PI*2;e.sphere(.05,.035,.045,e.bone,Math.sin(r)*.2,1.5,Math.cos(r)*.14,t)}for(let n=0;n<3;n++)e.sphere(.038,.038,.035,e.glow,0,1.32-n*.19,.22,t);e.mesh(new Tl(.15,.27,20),l,0,2.1,0,t).rotation.z=.15}if(c&&(e.mesh(new Tl(.29,.28,20),d,0,2,0,t),e.mesh(new G(.35,.34,.035,28),d,0,1.9,0,t)),n&&r===`zombie`)for(let n=0;n<5;n++){let r=e.mesh(new gf(.21,.024,5,20),e.bone,0,.93+n*.105,0,t);r.rotation.x=Math.PI/2}e.mergeParts(t)}var S3=(...e)=>new V(...e),C3=2*Math.PI,w3=`89,182,208`;function T3(e,t,n){return e.materials.set(`den-`+t,n),n}function E3(e){let t=d4(e,512,e=>{e.fillStyle=`#21333c`,e.fillRect(0,0,512,512),f4(e,268,306,400,267,w3,.53),f4(e,196,74,249,210,`91,139,145`,.49);let t=e.createLinearGradient(0,0,0,512);t.addColorStop(0,`#000000bb`),t.addColorStop(.21,`#00000000`),t.addColorStop(.79,`#00000000`),t.addColorStop(1,`#000000b5`),e.fillStyle=t,e.fillRect(0,0,512,512)});return T3(e,`wet-rock`,new tp({color:0xb1ccc1,roughness:.65,...s4(e,`stone`,1.2),lightMap:t,lightMapIntensity:e.rules.scares?8.2:2.1}))}function e6(e,t){return e.setAttribute(`uv1`,e.attributes.uv.clone()),l4(e,1.12,1.62,t*.319,t*.131),e}function t6(e,t){let n=!e.rules.scares,r=T3(e,`shell`,new tp({color:n?8739211:2631722,roughness:.37,metalness:.18,emissive:n?2562091:526345,bumpMap:s4(e,`iron`).map,bumpScale:.036})),i=e.mat(n?0xdcac84:0xac6a39),a=e.mat(n?0xffefb4:0xff974b,null,!0),o=new U;t.add(o),o.position.set(0,1.71,.34),o.rotation.z=-.25,e.sphere(.41,.488,.259,r,0,.316,.04,o),e.sphere(.292,.248,.197,r,0,-.238,.08,o);let s=(t,n,r,i,a)=>{let s=e.mesh(new G(i,r,t.distanceTo(n),9),a,0,0,0,o);s.position.addVectors(t,n).multiplyScalar(.5),s.quaternion.setFromUnitVectors(S3(0,1,0),n.clone().sub(t).normalize())};for(let t of[-1,1]){for(let n=0;n<4;n++){let c=S3(t*(.78+.22*Math.sin(1.13*n)),.7-n*.511,.32),l=S3(t*(1.09+.37*Math.sin(1.1*n)),1.02-n*.74,.194),u=S3(t*(1.35+.59*Math.sin(1.1*n)),1.245-n*.83,-.11);s(S3(t*.165,.023-n*.096,.104),c,.085,.044,r),s(c,l,.046,.026,r),s(l,u,.037,.005,r),s(c,c.clone().lerp(l,.23),.049,.045,i),e.sphere(.054,.057,.055,r,c.x,c.y,c.z,o);let d=e.sphere(.115,.023,.018,i,t*.112,.169+n*.113,.286-Math.abs(n-1)*.018,o);d.rotation.z=t*.49,e.sphere(n===0?.049:.022,n===0?.055:.023,.022,a,t*(.064+n*.046),-.298+n*.029,.277-n*.017,o)}S4(e,o,r,S3(t*.14,-.38,.13),S3(t*.178,-.51,.21),S3(t*.072,-.65,.23),.059)}}function n6(e,t,n,r){let{spread:i,cocoon:a,glow:o}=x4(e),s=Ey(3868),c=v4(e,`rotted-bough`,`#434133`,`wood`),l=T3(e,`opal`,new tp({color:0xbcc9c1,roughness:.4,emissive:2123124,emissiveIntensity:.83,bumpMap:a.map,bumpScale:.025}));e.box(1.96,.29,1.29,n,0,.148,.1,t);for(let n=0;n<15;n++){let r=n/15*C3,i=.79*Math.cos(r),a=.5*Math.sin(r),o=.39+.36*s();S4(e,t,c,S3(i,.22,a+.1),S3(i*1.14,o,a*1.23+.1),S3(i*.88,o+.21,a*.86+.1),.115)}for(let n=0;n<19;n++){let r=n*2.39,i=Math.sqrt(n/19),o=.127+.072*s(),c=e.mesh(new hf(1,14,10),n%4?a:l,.69*i*Math.cos(r),.92-.43*i*i,.1+.42*i*Math.sin(r),t);c.scale.set(o,o*1.26,o),c.rotation.z=s()*.91-.45}for(let n of[-1,1])e.box(.08,.72,.08,r,n*.87,.52,.52,t),i(t,1.85,.64,0,.86,n*.51+.1,0,!0,.09);let u=i(t,1.58,1.06,0,.96,.1,0,!1,.12);u.rotation.x=-1.05;for(let n=0;n<9;n++){let r=n*2.4;S4(e,t,a,S3(.62*Math.cos(r),.82,.48*Math.sin(r)),S3(.46*Math.cos(r),1.69,.34*Math.sin(r)),S3(.69*Math.cos(r),3.29,.21*Math.sin(r)),.009)}o(t,0,.86,.54,1.53,.81,!0)}function r6(e,t){let{spread:n,glow:r,cocoon:i}=x4(e),a=Ey(203548),o=t.x*J,s=t.z*J,c=v4(e,`den-lattice`,`#454c47`,`iron`),l=v4(e,`den-keystones`,`#686c61`,`stone`),u=v4(e,`den-roots`,`#543a21`,`wood`),d=e.mat(0xffcf84,null,!0),f=e.details.webs,p=new U;p.position.set(o,0,s+4.99),p.rotation.y=Math.PI,e.staticRoot.add(p);let m=e.canvas(512,512,e=>{e.fillStyle=`#0a1c24`,e.fillRect(0,0,512,512),f4(e,237,196,321,312,`127,210,220`,1),f4(e,311,148,174,177,`224,245,219`,.86);for(let t=0;t<115;t++){let t=a()*78+5;f4(e,a()*512,a()*512,t*1.7,t,`23,64,78`,.06+a()*.28)}});e.mesh(new wl(1.43,52),e.mat(0xffffff,m,!0),0,1.69,.012,p);for(let t=0;t<24;t++){let n=t*C3/24,r=e.box(.387,.29+a()*.122,.27,l,Math.sin(n)*1.541,1.69+Math.cos(n)*1.541,.019,p);r.rotation.z=-n}for(let t=-4;t<=4;t++){let n=t*.303;e.box(.036,2*Math.sqrt(1.44**2-n*n),.046,c,n,1.69,.068,p)}e.mesh(new gf(1.395,.044,6,56),c,0,1.69,.112,p),n(p,4.52,3.37,0,1.84,.186,0,!1,.13),t6(e,p);for(let t of[-1,1]){let n=t*1.97;e.box(.22,.38,.16,c,n,1.55,.18,p),e.mesh(new G(.076,.085,.27,12),d,n,1.55,.28,p);for(let t of[-.072,0,.072])e.box(.012,.28,.012,c,n+t,1.55,.35,p);r(p,n,1.56,.39,1.1,1.42,!1);for(let n=0;n<6;n++){let r=t*(1.6+n*.57);S4(e,p,u,S3(r,3.42,-.19),S3(r-.4*t,2.7,.32),S3(r-.32,1.47+a(),.24),.076)}}let h=0;for(let t=0;t<4;t++){let r=new U;r.position.set(o,0,s),r.rotation.y=t*Math.PI/2,e.staticRoot.add(r);for(let t of[-1,1]){let o=t*(2.44+a()*.91),s=n(r,3.56,1.66,o,2.93,4.24,-t*.36,!0,.37);s.rotation.z=t*.19;let c=n(r,2.36,2.12,t*4.12,2.18,4.1,t*.64,!1,.31);c.rotation.z=t*.41;for(let n=0;n<4;n++){let n=o+(a()-.5)*2;S4(e,r,u,S3(n,3.41,4.1),S3(n+.4*t,2.96,4.36),S3(n+.6*t,2.34+a()*.52,4.7),.045+a()*.092)}for(let n=0;n<3;n++){let o=t*(1.82+n*1.39),s=4.4-a()*.83,c=2.24+a()*.51,l=.08+a()*.123;e.link(S3(o,3.3,s),S3(o,c,s),.006,i,r);let u=e.mesh(new hf(1,12,10),i,o,c,s,r);u.scale.set(l,l*1.64,l),u.rotation.z=(a()-.5)*.51,h++}}let c=n(r,5.94,1.59,0,3.11,2.25,0,!0,.32);c.rotation.x=.4;for(let t=0;t<10;t++){let t=(a()-.5)*9.4,n=4.6-.81*a(),i=new df(.27+a()*.37,0);i.setIndex(Array.from({length:i.attributes.position.count},(e,t)=>t));let o=e.mesh(i,l,t,3.35,n,r);o.scale.y=.74+a()*.54}}return{anchorWebs:e.details.webs-f,silkPods:h,guardian:!0}}var i6=new V(0,1,0);function a6(e,t,n,r=0,i=.85,a=null){let o=`scenery-`+t;if(e.materials.has(o))return e.materials.get(o);let s=new tp({color:n,map:a,metalness:r,roughness:i});return e.materials.set(o,s),s}function o6(e,t,n,r){let i=new go().setFromPoints(t);e.geometries.add(i);let a=new Tc({color:n,transparent:!0,opacity:.6});e.materials.set(`lines-`+i.uuid,a);let o=new ul(i,a);return r.add(o),o}function s6(e,t){let n=[],r=e.maze,i=t.x*J,a=t.z*J;for(let e=Math.max(0,t.z-3);e<=Math.min(r.rows-1,t.z+3);e++)for(let o=Math.max(0,t.x-3);o<=Math.min(r.cols-1,t.x+3);o++)if(r.grid[e][o])for(let[t,s]of[[1,0],[-1,0],[0,1],[0,-1]]){if(!r.grid[e+s]||r.grid[e+s][o+t]!==0)continue;let c=o*J+t*(J/2+.025),l=e*J+s*(J/2+.025),u=Math.hypot(c-i,l-a);Math.abs(c-i)>5.85||Math.abs(l-a)>5.85||(i-c)*t+(a-l)*s<0||n.push({x:c,z:l,nx:t,nz:s,yaw:Math.atan2(t,s),d:u})}return n.sort((e,t)=>e.d-t.d)}function c6(e,t,n=0){let r=new U;return r.position.set(t.x+t.nx*n,0,t.z+t.nz*n),r.rotation.y=t.yaw,e.staticRoot.add(r),r}function l6(e,t,n,r){e.boxes.push({x:t.position.x,z:t.position.z,hx:Math.abs(Math.cos(t.rotation.y))*n+Math.abs(Math.sin(t.rotation.y))*r,hz:Math.abs(Math.cos(t.rotation.y))*r+Math.abs(Math.sin(t.rotation.y))*n})}function u6(e,t){let n=s6(e,t).slice(0,20),r=e.mode===`kids`,i=t.x*J,a=t.z*J,o=Ey(1717+t.x*31+t.z*109),s=(e,t,n)=>new V(e,t,n),c=E3(e),{spread:l,cocoon:u}=x4(e),d=a6(e,`spider-rotten-wood`,6639162,0,.91),f=a6(e,`spider-eggs`,r?0xf8eaca:0xb8c9bc,0,.69,u.map);f.emissive.setHex(1453106);let p=a6(e,`spider-rust`,5858395,.18,.84),m=a6(e,`rock-nodules`,9021851,0,.75,c.map);e.spiderAccentTargets=[];let h=0;for(let t=0;t<n.length;t++){let r=c6(e,n[t],.06),i=new K(J-.015,3.3,7,10),a=i.attributes.position;for(let e=0;e<a.count;e++){let n=a.getX(e),r=a.getY(e);a.setXYZ(e,n,r,.025+o()*.13+Math.sin(n*5+t)*Math.sin(r*3+t)*.04)}i.computeVertexNormals(),e.mesh(e6(i,t),c,0,1.66,0,r);let s=l(r,1.8+o()*1.21,1.9+o()*1.36,(o()-.5)*.24,1.64+o()*.46,.26,0,t%3==0);if(s.rotation.z=(o()-.5)*.85,h++,t%3==0){let t=e.box(.12,1.9+o(),.16,d,(o()-.5)*1.3,1.6,.24,r);t.rotation.z=(o()-.5)*.28}for(let t=0;t<2;t++){let t=e.mesh(new df(.21,0),m,(o()-.5)*1.65,.5+o()*2.2,.15,r);t.scale.set(.7+o(),1+o(),.65),t.rotation.z=o()*3}}for(let t=0;t<8;t++){let n=l(e.staticRoot,2.38+o()*1.42,2.3+o(),i+(t%3-1)*2.65,3.18-o()*.2,a+(Math.floor(t/3)-1)*2.6,0,t%3==1);n.rotation.x=-Math.PI/2,n.rotation.z=o()*Math.PI,h++}let g=[];for(let e of n)if(g.every(t=>Math.hypot(t.x-e.x,t.z-e.z)>3)&&g.push(e),g.length===4)break;let _=0;for(let n=0;n<g.length;n++){let r=g[n],i=c6(e,r,.32),a=n%2?7441539:6849428;for(let t=0;t<7;t++){let n=(t%3-1)*.19,r=.14+Math.floor(t/3)*.17;e.sphere(.15,.16,.12,f,n,r,.16,i),_++}e.box(.2,.3,.14,e.dark,.65,.6,.16,i),e.box(.12,.2,.16,e.mat(a,null,!0),.65,.6,.18,i);for(let t of[-.075,.075])e.box(.018,.26,.02,p,.65+t,.6,.28,i);let o={x:r.x+r.nx*.8+r.nz*.65,z:r.z+r.nz*.8-r.nx*.65};if(e.spiderAccentTargets.push({room:t.id,...o,y:.62,tx:r.x,ty:2.1,tz:r.z,color:a,power:19,priority:0}),n<2){let t=c6(e,r,.58);e.box(1,.62,.65,d,0,.31,0,t);for(let n of[-.46,.46])e.box(.055,.68,.71,p,n,.35,0,t);let i=e.box(.95,.055,.7,d,.05,.69,-.02,t);i.rotation.z=n?.17:-.13,l6(e,t,.54,.39),l(t,1.2,.9,0,.87,.42,0,!0),h++}if(n===2){let t=c6(e,r,.56);e.box(1.65,.09,.6,d,0,.54,0,t);for(let n of[-.65,.65])e.box(.09,.5,.09,p,n,.25,-.2,t),e.box(.09,.5,.09,p,n,.25,.2,t);e.box(1.65,.45,.07,d,0,.87,-.25,t),l6(e,t,.85,.34)}}let v=n.filter((e,t)=>t%3==1).slice(0,6);for(let t=0;t<v.length;t++){let n=c6(e,v[t],.4),r=2.1+t%2*.3;e.link(s(0,3.3,0),s(0,r+.42,0),.011,u,n),e.sphere(.22,.52,.2,u,0,r,0,n);for(let t=0;t<5;t++){let i=e.mesh(new gf(.23,.012,5,14),f,0,r-.31+t*.15,0,n);i.rotation.x=Math.PI/2,i.scale.z=.8}let i=l(n,1.03,1.52,0,r+.23,.23,0,!0);i.rotation.z=t*.3,h++}for(let t=0;t<34&&n.length;t++){let i=n[t%n.length],a=new U,c=.09+o()*.34;a.scale.setScalar(c),a.position.set(i.x+i.nx*.24,1.45,i.z+i.nz*.24),a.quaternion.setFromUnitVectors(i6,s(i.nx,0,i.nz)),e.scene.add(a);let l=v3(e,a,r,!0);e.crawlers.push({root:a,legs:l,wall:i,scale:c,phase:o()*Math.PI*2,speed:.12+o()*.24}),e.details.wallSpiders++}for(let t=0;t<4;t++){let n=new U,o=i+(t-1.5),c=a-1.1-t%2*1.2,l=2.4+t%2*.25;n.position.set(o,l,c),n.rotation.x=Math.PI,n.scale.setScalar(.15+t%2*.08),e.scene.add(n);let u=v3(e,n,r,!0);e.crawlers.push({root:n,legs:u,ceiling:!0,phase:t*1.7}),o6(e,[s(o,3.3,c),s(o,l,c)],0xa5b5ab,e.staticRoot)}let y=r6(e,t);e.details.spiderDetails={...y,irregularWallPanels:n.length,extraWebs:h+y.anchorWebs,wallSpiders:34,ceilingSpiders:4,cocoons:v.length,eggSacs:_,crates:2,bench:1,indirectLamps:g.length}}function d6(e,t,n,r=null){e.mode===`kids`&&(n={...n,reducedMotion:!0});for(let i of e.crawlers){if(i.root.visible=!r||Math.hypot(i.root.position.x-r.x,i.root.position.z-r.z)<19,i.ceiling){i.root.rotation.z=n.reducedMotion?0:Math.sin(t*.6+i.phase)*.055;for(let e=0;e<i.legs.length;e++)i.legs[e].rotation.y=n.reducedMotion?0:Math.sin(t*5+i.phase+e*Math.PI)*.1;continue}let e=n.reducedMotion?0:t,a=e*i.speed+i.phase,o=Math.sin(a)*.56,s=1.55+Math.sin(a*.77+i.phase)*.86,c=i.wall;i.root.position.set(c.x+c.nz*o+c.nx*.24,s,c.z-c.nx*o+c.nz*.24),i.root.quaternion.setFromUnitVectors(i6,new V(c.nx,0,c.nz)),i.root.rotateY(Math.atan2(Math.cos(a),Math.cos(a*.77+i.phase))*.7);for(let t=0;t<i.legs.length;t++)i.legs[t].rotation.y=n.reducedMotion?0:Math.sin(e*8+i.phase+t*Math.PI)*.13}}function f6(e,t){let n=e.mode===`kids`,r=t.x*J,i=t.z*J,a=s6(e,t).slice(0,12),o=a6(e,`clinic-tile`,0xd1d4c6,0,.82,e.canvas(256,256,t=>{t.fillStyle=n?`#c3d4c7`:`#9baea6`,t.fillRect(0,0,256,256),t.strokeStyle=`#53695b88`,t.lineWidth=3;for(let e=0;e<=256;e+=64)t.beginPath(),t.moveTo(0,e),t.lineTo(256,e),t.moveTo(e,0),t.lineTo(e,256),t.stroke();for(let n=0;n<1200;n++)t.fillStyle=`#374d3210`,t.fillRect(e.rng()*256,e.rng()*256,2,2+e.rng()*8)})),s=a6(e,`clinic-steel`,9083800,.68,.34),c=a6(e,`clinic-enamel`,n?0xd9e4d7:0xc2c9b9,.12,.7),l=a6(e,`clinic-rubber`,2569265,0,.9),u=a6(e,`clinic-mattress`,n?0x9abdb9:7375750,0,.98),d=a6(e,`clinic-mirror`,0xe1e7df,.38,.28,e.canvas(256,384,t=>{let n=t.createLinearGradient(0,0,256,384);n.addColorStop(0,`#a8b7b2`),n.addColorStop(.3,`#596f70`),n.addColorStop(.6,`#bed1c9`),n.addColorStop(1,`#344a4b`),t.fillStyle=n,t.fillRect(0,0,256,384),t.fillStyle=`#20332e88`,t.fillRect(0,230,256,154),t.fillStyle=`#d4dfd833`,t.fillRect(35,0,35,384),t.strokeStyle=`#e5e9d66b`,t.lineWidth=2,t.beginPath(),t.moveTo(220,0),t.lineTo(173,125),t.lineTo(213,190),t.lineTo(142,384),t.moveTo(173,125),t.lineTo(114,84),t.stroke();for(let n=0;n<200;n++)t.fillStyle=`#e9e9cf13`,t.fillRect(e.rng()*256,e.rng()*384,1,3+e.rng()*20)}));for(let t of a){let n=c6(e,t);e.box(J-.045,2.25,.025,o,0,1.125,0,n),e.box(J-.02,.055,.04,s,0,2.27,.015,n)}for(let n=t.z-2;n<=t.z+2;n++)for(let r=t.x-2;r<=t.x+2;r++)e.maze.grid[n]?.[r]===0&&e.box(J-.03,.025,J-.03,o,r*J,-.003,n*J);let f=[];for(let e of a)if(f.every(t=>Math.hypot(t.x-e.x,t.z-e.z)>2)&&f.push(e),f.length===4)break;for(let t=0;t<f.length;t++){let n=c6(e,f[t],.06);if(t<2)e.box(.95,1.24,.055,s,0,1.91,.03,n),e.mesh(new K(.84,1.12),d,0,1.91,.062,n),e.details.clinicProps++;else{e.box(.78,1.05,.04,c,0,2.03,.04,n);let t=e.canvas(256,320,e=>{e.fillStyle=`#d2dacb`,e.fillRect(0,0,256,320),e.strokeStyle=`#4b685b`,e.lineWidth=4,e.beginPath(),e.arc(128,70,26,0,Math.PI*2),e.moveTo(128,96),e.lineTo(128,220),e.moveTo(70,130),e.lineTo(186,130),e.moveTo(128,220),e.lineTo(85,290),e.moveTo(128,220),e.lineTo(172,290),e.stroke()});e.mesh(new K(.68,.95),e.mat(0xffffff,t),0,2.03,.068,n),e.details.clinicProps++}}if(f[0]){let t=c6(e,f[0],.66);e.box(1.68,.17,.96,s,0,.63,0,t),e.box(1.61,.14,.89,u,0,.79,0,t),e.sphere(.23,.075,.34,c,-.52,.9,0,t);for(let n of[-1,1])for(let r of[-1,1])e.box(.045,.61,.045,s,n*.73,.33,r*.37,t),e.mesh(new gf(.055,.016,6,12),l,n*.73,.065,r*.37,t);for(let n of[-1,1]){e.box(.035,.48,.96,s,n*.81,.93,0,t),e.box(.035,.035,.96,s,n*.81,1.18,0,t);for(let r=0;r<5;r++)e.box(.025,.35,.025,s,n*.81,.99,-.35+r*.175,t)}l6(e,t,.84,.48),e.details.clinicProps++}if(f[1]){let t=c6(e,f[1],.35);e.box(1.55,.07,.63,s,0,1,0,t),e.box(1.48,.76,.52,c,0,.59,0,t);for(let n=0;n<3;n++)e.box(.68,.18,.025,c,-.37,.43+n*.21,.277,t),e.box(.24,.018,.025,s,-.37,.43+n*.21,.299,t);e.mesh(new gf(.17,.018,8,24),s,.4,1.04,0,t).rotation.x=Math.PI/2,e.sphere(.16,.045,.16,l,.4,1.025,0,t),e.link(new V(.58,1.04,-.2),new V(.58,1.31,-.2),.016,s,t),e.link(new V(.58,1.31,-.2),new V(.4,1.31,-.2),.016,s,t);for(let n=0;n<3;n++)e.mesh(new G(.035,.035,.14,16),a6(e,`clinic-jar`,0xa3bab0,.1,.2),-.55+n*.16,1.105,0,t),e.mesh(new G(.04,.04,.025,16),s,-.55+n*.16,1.19,0,t);e.box(.31,.015,.22,s,-.1,1.05,.17,t);for(let n=0;n<3;n++)e.box(.19,.012,.014,s,-.1,1.068+n*.007,.1+n*.05,t);l6(e,t,.775,.315),e.details.clinicProps++}if(f[2]){let t=c6(e,f[2],.24);e.box(.88,1.75,.4,c,0,.92,0,t);for(let n of[-1,1])e.box(.37,1.5,.025,u,n*.205,.96,.216,t),e.box(.018,.18,.028,s,n*.04,.99,.245,t);l6(e,t,.44,.2),e.details.clinicProps++}if(f[3]){let t=c6(e,f[3],.38);e.link(new V(0,.1,0),new V(0,2.05,0),.018,s,t);for(let n=0;n<4;n++){let r=n*Math.PI/2;e.link(new V(0,.12,0),new V(Math.sin(r)*.24,.055,Math.cos(r)*.24),.018,s,t)}e.link(new V(-.2,2,0),new V(.2,2,0),.015,s,t),e.box(.13,.25,.07,c,-.16,1.79,0,t);let n=[];for(let e=0;e<18;e++)n.push(new V(-.16+Math.sin(e*.22)*.07,1.65-e*.068,.06));let r=new go().setFromPoints(n);e.geometries.add(r);let i=new Tc({color:0xb8c9b9});e.materials.set(`iv-`+r.uuid,i),t.add(new ol(r,i)),l6(e,t,.25,.25),e.details.clinicProps++}for(let t of[-1,1])e.box(1.65,.045,.11,c,r,3.12,i+t*.8),e.box(1.4,.03,.075,e.mat(n?0xe9f3d6:0xb9cabb,null,!0),r,3.08,i+t*.8)}var p6=1.72,m6=J*2.5,h6=.56,g6={N:{x:0,z:-1},E:{x:1,z:0},S:{x:0,z:1},W:{x:-1,z:0}},_6=Object.values(g6),v6=e=>e.x+`,`+e.z,y6={witch:{opposite:`NENNWWNNEN`,corner:`NNWNNEEESE`},web:{opposite:`NNENNWNN`,corner:`NNWNNNEESESE`},nursery:{opposite:`NNNENNWN`,corner:`NNEENE`,bays:1},basement:{opposite:`NEENNNNWWN`,corner:`NWNNNEEESE`},circus:{opposite:`NENNWWWNNEEN`,corner:`NWWNNEEEEE`,bays:1},living:{opposite:`NENNWNNN`,corner:`NNNNEESE`,bays:1},bathroom:{opposite:`NENENNNWWN`,corner:`NNWNNENEESSE`},clinic:{opposite:`NNNEENNWWN`,corner:`NWNNENEESE`,bays:1},contaminated:{opposite:`NNEENNWNWN`,corner:`NNWWNNEEEESE`},corn:{opposite:`NEENNWWWWNNEEN`,corner:`NNWWNNNEEEESSE`},church:{opposite:`NNNNNN`,corner:`NENNEE`,bays:2},cemetery:{opposite:`NENENNWNWN`,corner:`NNNWNNEESESE`}};function b6(e){let t=e.entryDoor??e.doors[+(e.theme===`witch`)],n=e.exitDoor??e.doors[e.theme===`witch`?0:1],r=t.dx===-n.dx&&t.dz===-n.dz,i={x:t.dz,z:-t.dx},a=r?(e.x+e.z)%4<2?1:-1:n.dx*i.x+n.dz*i.z,o=y6[e.theme][r?`opposite`:`corner`],s=0,c=3,l=()=>({x:t.dx*c+i.x*s*a,z:t.dz*c+i.z*s*a}),u=[l()];for(let e of o)s+=g6[e].x,c+=g6[e].z,u.push(l());let d=u.at(-1);if(d.x!==3*n.dx||d.z!==3*n.dz)throw Error(`Room route misses an exit: `+e.theme);return{cells:u,entry:t,exit:n}}function x6(e){let t=[];for(let n=0;n<e.length-1;){let r=e[n],i=e[n+1],a={x:i.x-r.x,z:i.z-r.z},o=n+1;for(;o<e.length-1&&e[o+1].x-e[o].x===a.x&&e[o+1].z-e[o].z===a.z;)o++;let s=(o-n)*p6;if(s>=3.44){let i=Math.min(s-.28,Math.max(2.63,s*.58)),o=r.x*p6+a.x*i,c=r.z*p6+a.z*i;Math.max(Math.abs(o),Math.abs(c))<4.2&&t.push({x:o,z:c,direction:a,score:Math.abs(n+i/p6-(e.length-1)*.52)-s*.12})}n=o}if(t.sort((e,t)=>e.score-t.score),!t.length)throw Error(`Room needs a visible straight approach`);return t[0]}function S6(e,t,n,r,i){let a=[];for(let i of e)for(let e of _6){let o={x:i.x+e.x,z:i.z+e.z};if(t.has(v6(o))||[n,r].some(t=>i.x===3*t.dx&&i.z===3*t.dz&&e.x===t.dx&&e.z===t.dz))continue;let s=e.z!==0,c=s?e.z:e.x,l=(s?i.z:i.x)*p6+c*1.1400000000000001;if(Math.abs(l)>m6)continue;let u=(s?i.x:i.z)*p6,d=Math.max(u-p6/2,-m6+.06),f=Math.min(u+p6/2,m6-.06);f-d>.25&&a.push({alongX:s,offset:l,sign:c,lo:d,hi:f})}a.sort((e,t)=>Number(e.alongX)-Number(t.alongX)||e.offset-t.offset||e.sign-t.sign||e.lo-t.lo);let o=[];for(let e of a){let t=o.at(-1);t&&t.alongX===e.alongX&&t.sign===e.sign&&Math.abs(t.offset-e.offset)<1e-6&&Math.abs(t.hi-e.lo)<1e-6?t.hi=e.hi:o.push({...e})}return o.map(e=>{let t=(e.lo+e.hi)/2,n=e.hi-e.lo+.014;return{...e,length:n,x:i.x+(e.alongX?t:e.offset),z:i.z+(e.alongX?e.offset:t),hx:e.alongX?n/2:h6/2,hz:e.alongX?h6/2:n/2}})}function C6(e){let{cells:t,entry:n,exit:r}=b6(e),i=x6(t),a={x:e.x*J,z:e.z*J},o=e=>({x:a.x+e.x*p6,z:a.z+e.z*p6}),s=new Set(t.map(v6)),c=[],l=[];for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++)if(!s.has(v6({x:t,z:e}))){let n=_6.map(n=>({x:t+n.x,z:e+n.z})).filter(e=>s.has(v6(e)));n.length&&l.push({x:t,z:e,neighbors:n})}let u=e=>Math.hypot(e.x*p6-i.x,e.z*p6-i.z)+Math.hypot(e.x,e.z)*.36,d=l.sort((e,t)=>u(e)-u(t))[0];for(let t of l){if(c.length>=(y6[e.theme].bays??0))break;t===d||t.neighbors.length!==1||t.neighbors.some(e=>Math.max(Math.abs(e.x),Math.abs(e.z))>1)||_6.some(e=>c.some(n=>n.x===t.x+e.x&&n.z===t.z+e.z))||(c.push(t),s.add(v6(t)))}let f=S6([...t,...c],s,n,r,a),p={x:a.x+i.x,z:a.z+i.z},{direction:m}=i,h=Math.atan2(-m.x,-m.z);return{cells:t,points:t.map(o),pockets:c.map(o),panels:f,actor:p,direction:m,yaw:h,feature:o(d),featureView:o(d.neighbors[0]),approach:{x:p.x-m.x*.78,z:p.z-m.z*.78},entry:o(t[0]),exit:o(t.at(-1)),clearWidth:p6}}var w6=(e,t,n)=>new V(e,t,n),T6=Math.PI*2,E6=`255,145,61`,eb=`101,184,215`;function tb(e,t){let n=e.canvas(1024,512,e=>{for(let t=0;t<4;t++){e.save(),e.translate(t%2*512,(t>>1)*256),e.beginPath(),e.rect(0,0,512,256),e.clip(),e.fillStyle=`#252728`,e.fillRect(0,0,512,256),e.translate(256,256),e.scale(512/(5*J),-256/3.32),e.globalCompositeOperation=`lighter`;for(let n of[-1,1])t===0||t===2?(f4(e,n*3.49,2.1,2.52,2.85,eb,.95),f4(e,n*1.63,1.87,1.47,1.96,E6,1),f4(e,n*3.51,.91,1.96,1.13,E6,.67)):(f4(e,n*3.14,2.27,3.8,2.64,E6,.76),f4(e,n*4.4,1.01,2.11,1.52,E6,.77));t%2&&f4(e,0,1.92,3.65,2.35,`141,177,142`,.72),e.globalCompositeOperation=`source-over`;for(let t of[0,3.32]){let n=e.createLinearGradient(0,t,0,t?2.67:.48);n.addColorStop(0,`#000000da`),n.addColorStop(1,`#00000000`),e.fillStyle=n,e.fillRect(-6,0,12,3.32)}e.restore()}});n.channel=1,n.anisotropy=1,t.lightMap=n,t.lightMapIntensity=e.mode===`adult`?6.9:2.4}function nb(e,t,n){let r=e.getAttribute(`uv`).clone();for(let e=0;e<r.count;e++){let i=(2-n+r.getX(e))/5;r.setXY(e,(t%2+.005+.99*i)/2,1-((t>>1)+.01+.98*(1-r.getY(e)))/2)}e.setAttribute(`uv1`,r)}function rb(e,t){let n=Ey(t===1?992:622),r=new xs({map:e.canvas(384,576,e=>{let r=e.createLinearGradient(0,0,0,576);r.addColorStop(0,`#173549`),r.addColorStop(.4,`#6497a8`),r.addColorStop(.76,`#82b2b6`),r.addColorStop(1,`#183136`),e.fillStyle=r,e.fillRect(0,0,384,576),f4(e,206,171,203,176,`174,218,230`,.66);for(let t=0;t<36;t++){let r=n()*400,i=216+n()*193;e.fillStyle=t<20?`#2039416f`:`#152832a3`;for(let t=0;t<20;t++){let n=(t+1)*1.61,a=i+t*13;e.beginPath(),e.moveTo(r-n,a+17),e.lineTo(r,a-37),e.lineTo(r+n,a+15),e.fill()}}function i(t,r,a,o,s,c){e.beginPath(),e.moveTo(t,r);let l=t+Math.cos(a)*o,u=r+Math.sin(a)*o;if(e.quadraticCurveTo(t+(l-t)*.55+5,r+(u-r)*.48-4,l,u),e.lineWidth=s,e.strokeStyle=`#11232bea`,e.stroke(),c>0)for(let e of[-1,1])i(l,u,a+e*(.18+n()*.52),o*(.51+n()*.37),s*.59,c-1)}i(t>0?379:5,474,t>0?-1.98:-1.22,141,13,6);for(let t=0;t<3800;t++)e.fillStyle=t%2?`#e7fff625`:`#15323d2b`,e.fillRect(n()*384,n()*576,.5+n()*2,n()*8);for(let t of[-1,1])for(let n=-16;n<=16;n++)e.beginPath(),e.moveTo(n*48,0),e.lineTo(n*48+t*384,576),e.lineWidth=3.2,e.strokeStyle=`#152a30cf`,e.stroke();let a=e.createRadialGradient(192,250,37,192,270,321);a.addColorStop(0,`#00000000`),a.addColorStop(.75,`#04121a30`),a.addColorStop(1,`#051320e0`),e.fillStyle=a,e.fillRect(0,0,384,576)}),color:0xbbecff});return e.materials.set(`kitchen-glass-`+t,r),r}function ib(e,t,n){let r=new U;r.position.set(t.x*J,0,t.z*J),e.staticRoot.add(r);let i=Ey(14113);function a(t,n,r={}){let i=new tp({color:n,...r});return e.materials.set(`kitchen-`+t,i),i}let o=a(`limestone`,0xada692,{...s4(e,`cement`,.95),roughness:.98,emissive:3615516,emissiveIntensity:.42});o.userData.metres=1.84;let s=a(`brass`,0xc59251,{roughness:.41,metalness:.62,emissive:6697491,emissiveIntensity:.39}),c=a(`wrought-iron`,3420210,{...s4(e,`iron`),roughness:.72,metalness:.3}),l=a(`wax`,0xf3cb8b,{emissive:0xb25520,emissiveIntensity:.66}),u=a(`flame`,0xffca59,{emissive:0xffae44,emissiveIntensity:5}),d=a(`sage`,7835747,{...s4(e,`grass`),emissive:2700563,emissiveIntensity:.5,side:2}),f=e.canvas(128,128,e=>{f4(e,64,64,64,64,`255,255,255`,.24),f4(e,64,64,26,26,`255,255,255`,.35),f4(e,64,64,10,10,`255,255,255`,.58)});function p(t,n,r){let i=new xs({map:f,color:n,transparent:!0,opacity:r,depthWrite:!1,side:2,blending:2});return e.materials.set(`kitchen-`+t,i),i}let m=p(`flame-halo`,0xff982e,1.15),h=p(`cold-halo`,7724799,.48),g=[rb(e,-1),rb(e,1)],_={archedWindows:0,stonePortals:0,waxCandles:0};function v(t,n,r,i,a,o,s){e.mesh(new K(a,o),s,n,r,i,t)}function y(t,n,r,a,o){_.waxCandles++;let s=.041+i()*.025;e.mesh(new G(s*.94,s,o,10),l,n,r+o*.5,a,t);for(let c=0;c<3;c++){let u=T6*c/3+.4,d=o*(.18+i()*.38);e.mesh(new G(.013,.006,d,5),l,n+Math.sin(u)*s,r+o-d/2,a+Math.cos(u)*s,t)}e.mesh(new G(.006,.006,.042,6),c,n,r+o+.02,a,t);let d=e.mesh(new hf(1,8,6),u,n,r+o+.068,a,t);d.scale.set(.026,.066,.029),d.rotation.z=i()*.25-.125,v(t,n,r+o+.055,a+.02,.78,.96,m)}function b(t,n,r,a,c,l){for(let l of[-1,1]){let u=Math.ceil((r-a)/.33),d=(r-a)/u;for(let r=0;r<u;r++){let s=c*(.96+i()*.12);e.box(s,d-.008,.21+i()*.045,o,l*(n+s/2),a+(r+.5)*d,.05,t)}e.box(c+.085,.076,.29,s,l*(n+c/2),r,.048,t)}for(let a=0;a<l;a++){let s=Math.PI*(a+.5)/l,u=a===(l-1)/2,d=c*(u?1.32:.98+i()*.07),f=n+d/2,p=e.box(2*f*Math.tan(Math.PI/(2*l))-.01,d,u?.32:.245,o,Math.cos(s)*f,r+Math.sin(s)*f,.052,t),m=p.geometry.attributes.position;for(let e=0;e<m.count;e++)m.setX(e,m.getX(e)*(1+m.getY(e)/f));p.geometry.computeVertexNormals(),p.rotation.z=s-Math.PI/2}}for(let t of[-1,1]){let a=new U;a.position.z=t*5.702,a.rotation.y=t===-1?0:Math.PI,r.add(a),b(a,1.16,1.92,0,.225,15),_.stonePortals++;for(let t of[-1,1]){let r=t*1.64;e.box(.12,.68,.09,c,r,1.63,.092,a),e.link(w6(r,1.41,.08),w6(r,1.72,.34),.043,s,a),e.mesh(new G(.16,.095,.075,12),s,r,1.7,.32,a),y(a,r,1.74,.32,.27);let l=new U;l.position.set(t*3.48,0,0),a.add(l),_.archedWindows++,b(l,.675,2.2,.91,.17,11);let u=new Cu;u.moveTo(-.685,.91),u.lineTo(.685,.91),u.lineTo(.685,2.2),u.absarc(0,2.2,.685,0,Math.PI,!1),u.closePath();let f=new pf(u,24);l4(f,1/1.37,1/1.975,.5,-.91/1.975),e.mesh(f,g[t===1?0:1],0,0,.016,l);for(let t of[-.35,0,.35]){let n=1.29+Math.sqrt(.685**2-t*t);e.box(t===0?.049:.025,n,.058,c,t,.91+n*.5,.062,l)}for(let t of[1.32,1.78,2.2])e.box(1.37,.029,.056,c,0,t,.06,l);e.box(1.89,.12,.43,o,0,.887,.112,l),e.box(1.64,.073,.28,c,0,.795,.05,l),v(l,0,1.97,.21,3.55,3.67,h);for(let e of[-1,1])for(let t=0;t<3;t++)y(l,e*(.39+t*.126),.95,.206,.11+i()*.28);for(let t of[-1,1]){let n=t*.7;for(let t=0;t<13;t++){let r=n+Math.sin(t*.88)*.1,a=2.52-t*.074,o=e.mesh(new K(.136,.214),d,r,a,.191,l),s=o.geometry.attributes.position;s.setX(2,0),s.setX(3,.002),s.setZ(0,.026),o.rotation.z=(t%2?1:-1)*(.49+i()*.89)}}for(let r of[2.28,4.76]){e.box(.209,3.42,.19,n,t*r,1.71,.072,a);for(let n of[.22,2.88])e.box(.224,.105,.25,c,t*r,n,.102,a);e.box(.91,.17,.19,n,t*(r+.28),3.03,.074,a).rotation.z=t*.79}}}return _}function ab(e,t){let n=Ey(53335),r=e.materials.get(`kitchen-brass`),i=e.materials.get(`kitchen-flame-halo`),a=e.materials.get(`kitchen-flame`),o=e.materials.get(`kitchen-wax`),s=e.materials.get(`hearth-stone`),c=e.materials.get(`witch-cast-iron`);function l(t,n){let r=new tp(n);return e.materials.set(`apothecary-`+t,r),r}let u=[4040857,0xd58432,9855658].map((e,t)=>l(`glass-`+t,{color:e,roughness:.22,metalness:.26,emissive:e,emissiveIntensity:.2})),d=e.canvas(128,96,e=>{e.fillStyle=`#dbc298`,e.fillRect(0,0,128,96),e.strokeStyle=`#432724`,e.lineWidth=4,e.strokeRect(4,4,120,88),e.beginPath(),e.arc(64,39,22,0,T6),e.stroke(),e.beginPath(),e.moveTo(64,13),e.lineTo(48,52),e.lineTo(81,52),e.closePath(),e.stroke(),e.fillStyle=`#452e20`;for(let t=0;t<2;t++)e.fillRect(28+t*8,68+t*8,72-t*16,3);for(let t=0;t<1e3;t++)e.fillStyle=`#77481422`,e.fillRect(n()*128,n()*96,2,2)}),f=l(`paper`,{color:0xd9b786,map:d,emissive:8743235,emissiveMap:d,emissiveIntensity:.46}),p=l(`leather`,{color:8467739,...s4(e,`plaster`),roughness:.81,emissive:4462596,emissiveIntensity:.46}),m=l(`book`,{color:0xd6ac60,...s4(e,`plaster`),emissive:5319957,emissiveIntensity:.42}),h=new ff([[0,.001],[.076,.001],[.094,.04],[.093,.165],[.081,.2],[.037,.237],[.036,.282],[.046,.29],[.046,.319],[.023,.319]].map(e=>new B(...e)),14);function g(i,a,o,s){let c=new U;c.position.set(a,o,(n()-.5)*.09),i.add(c),c.scale.y=.7+n()*.49,c.rotation.y=(n()-.5)*.55,e.mesh(h,u[s%3],0,0,0,c),e.mesh(new G(.032,.024,.054,8),t,0,.331,0,c),e.mesh(new G(.041,.041,.018,10),r,0,.266,0,c);for(let t of[-1,1]){let n=e.mesh(new G(.095,.095,.096,9,1,!0,-.784,1.568),f,0,.117,0,c);t===-1&&(n.rotation.y=Math.PI)}}function _(t,n,r,s,c){e.mesh(new G(.048,.057,c,12),o,n,r+c*.5,s,t);let l=e.mesh(new hf(.023,7,5),a,n,r+c+.063,s,t);l.scale.y=2.35,l.rotation.z=.16,e.mesh(new K(.76,.86),i,n,r+c+.06,s+.02,t)}function v(t,n,i,a){let o=new U;o.position.set(n,i,0),o.rotation.y=a,t.add(o),e.box(.56,.104,.38,m,0,.067,0,o);for(let t of[.008,.128])e.box(.61,.021,.42,p,0,t,0,o);e.box(.04,.137,.42,p,-.285,.069,0,o);for(let t of[-.22,.22])e.box(.014,.15,.43,r,t,.069,0,o)}function y(t,n){e.mesh(new hf(.217,18,8,0,T6,Math.PI/2,Math.PI/2),c,n,.485,0,t),e.mesh(new gf(.221,.022,6,24),r,n,.485,0,t).rotation.x=Math.PI/2,e.mesh(new wl(.21,24),u[0],n,.477,0,t).rotation.x=-Math.PI/2;for(let r=0;r<4;r++)e.mesh(new hf(.04,6,5),e.materials.get(`embers`),n+(r-1.5)*.09,.254,.05,t)}return(i,a,o)=>{if(o===0){e.box(2.31,.155,.54,s,0,.12,0,i),e.box(2.32,.049,.56,c,0,.204,0,i);let t=a%2?1:-1;y(i,t*.64);for(let e=0;e<2;e++)y(i,-t*(.66*e));for(let e of[-1,1])_(i,e,.227,0,.103+n()*.2)}else if(o===1){for(let n of[-.95,.95])for(let a of[-.205,.205]){e.mesh(new G(.071,.044,.84,8),t,n,.42,a,i);for(let t of[.09,.68])e.mesh(new G(.077,.076,.08,9),r,n,t,a,i)}e.box(2.31,.104,.56,t,0,.797,0,i),e.box(2,.167,.41,t,0,.687,0,i),e.box(2,.062,.105,t,0,.24,0,i);let n=a%2?1:-1;v(i,n*.61,.852,.04),v(i,n*.69,.998,-.16);for(let e=0;e<4;e++)g(i,n*(.033-e*.272),.854,e+a);_(i,n*1.013,.85,0,.195)}else{e.box(2.298,.46,.54,t,0,.261,0,i),e.box(2.31,.092,.56,t,0,.55,0,i);for(let t of[-.265,.265])for(let n of[.085,.481])e.box(2.317,.036,.038,r,0,n,t,i);for(let t of[-.945,.945])e.box(.117,.58,.558,c,t,.303,0,i),e.box(.127,.045,.58,r,t,.606,0,i);for(let t of[-.293,.293])e.box(.24,.24,.046,r,0,.392,t,i),e.mesh(new gf(.066,.017,6,16),c,0,.344,t*1.13,i);let n=a%2?1:-1;g(i,n*.622,.599,a),g(i,n*.323,.599,a+1),v(i,-n*.555,.6,.078),_(i,-n*.671,.75,.028,.25),_(i,-n*.443,.75,.062,.127)}}}var ob=(e,t,n)=>new V(e,t,n),sb={witch:[`cauldron-hearth`,`alchemy-table`,`potion-chest`],web:[`cocoon-logs`,`egg-nest`,`broken-bench`],nursery:[`toy-chest`,`play-table`,`rocking-horse`],basement:[`stacked-trunks`,`repair-bench`,`toy-baskets`],circus:[`circus-drums`,`hoop-stand`,`circus-trunk`],living:[`settee`,`coffee-table`,`radio-console`],bathroom:[`washbasins`,`linen-baskets`,`towel-rail`],clinic:[`stretcher`,`instrument-cart`,`medical-bench`],contaminated:[`containment-drums`,`pipe-manifold`,`laboratory-table`],corn:[`hay-bales`,`field-fence`,`pumpkin-trough`],church:[`church-pew`,`kneeling-bench`,`candle-table`],cemetery:[`closed-coffin`,`grave-stones`,`iron-grave-fence`]};function cb(e,t,n,r,i){let a=e.mode===`kids`,o=e.mat(a?9213824:5858907),s=e.mat(4344384),c=e.mat(0x9caea3),l=e.mat(8414020),u=e.mat(7618871),d=e.mat(8418375),f=e.mat(2437938),p=t.theme===`witch`?ab(e,r):null,m=[],h=0;function g(t,n=.25,i=r){e.box(J+.02,n,.56,i,0,n/2,0,t)}function _(t,n=.82,i=r){e.box(J+.02,.11,.56,i,0,n,0,t);for(let r of[-.98,.98])for(let a of[-.22,.22])e.box(.09,n,.09,i,r,n/2,a,t);e.box(J,.08,.08,i,0,.24,0,t)}function v(t,n,r,i){e.mesh(new G(.055,.085,.23,10),e.mat(i),n,r+.115,0,t),e.mesh(new G(.025,.025,.08,8),l,n,r+.27,0,t)}function y(t,n,r){e.mesh(new G(.035,.045,.18,8),e.bone,n,r+.09,0,t),e.sphere(.02,.045,.02,e.glow,n,r+.215,0,t)}function b(t,n,i,a=r){e.box(.07,.43,.045,a,n,i,0,t),e.box(.28,.055,.05,a,n,i+.08,0,t)}function x(t,n,r){let i=new U;i.position.set(n,r,0),i.scale.setScalar(.24),t.add(i),y3(e,i,a)}for(let a of n.panels){let S=new U;S.position.set(a.x,0,a.z),S.rotation.y=a.alongX?0:Math.PI/2,e.staticRoot.add(S);let C=Math.max(1,Math.round(a.length/p6)),w=a.length/C,T=-a.length/2;for(let E=0;E<C;E++){let D=w*(E%2?1.17:C-E>=2?.83:1),O=T+D/2,k=a.x+(a.alongX?O:0),A=a.z+(a.alongX?0:-O);T+=D;let ee=Math.hypot(k-n.feature.x,A-n.feature.z)<1.2,j=h++%3,M=new U;if(M.position.set(O,0,0),M.scale.x=D/(J+.02),S.add(M),M.userData.routeProp={room:t.id,type:ee?t.theme+`-low-edge`:sb[t.theme][j]},ee){if([`clinic`,`bathroom`,`contaminated`].includes(t.theme)){for(let t of[-.21,.21])e.link(ob(-J/2,.22,t),ob(J/2,.22,t),.045,i,M);for(let t of[-1,1])e.box(.08,.27,.54,i,t,.135,0,M)}else g(M,.18,t.theme===`corn`?d:[`witch`,`church`,`cemetery`].includes(t.theme)?s:r);if([`witch`,`church`,`cemetery`].includes(t.theme))for(let e of[-.88,.88])y(M,e,.18);m.push({type:t.theme+`-low-edge`,opaqueHeight:.43})}else if(m.push({type:sb[t.theme][j],opaqueHeight:1.15}),p)p(M,h-1,j);else if(t.theme===`web`){let{spread:t,cocoon:n}=x4(e);g(M,.22);for(let t of[-.92,.92])e.box(.08,.255,.584,i,t,.134,0,M);if(j===0)for(let t of[-.65,0,.65])e.mesh(new G(.16,.18,.52,10),r,t,.4,0,M).rotation.x=Math.PI/2,e.sphere(.17,.305,.15,n,t,.65,.02,M),e.mesh(new gf(.164,.008,4,16),e.bone,t,.66,0,M).rotation.x=1.44;if(j===1){for(let t=0;t<13;t++){let r=e.mesh(new hf(1,10,7),n,(t%5-2)*.24,.33+Math.floor(t/5)*.163,(t%2-.5)*.15,M);r.scale.set(.109,.13,.115),r.rotation.z=Math.sin(t)*.24}for(let t of[-.85,.85])e.box(.09,.58,.1,r,t,.4,0,M)}if(j===2){e.box(J,.1,.56,r,0,.58,0,M);for(let t of[-.95,.95])e.box(.09,.58,.12,i,t,.29,0,M);e.box(.9,.2,.4,r,-.5,.73,0,M),e.sphere(.23,.24,.18,n,.55,.79,0,M)}for(let e of[-1,1]){let n=t(M,1.8,.78,e*.07,.69,e*.234,0,j!==1,.125);n.rotation.z=e*.16}}else if(t.theme===`nursery`){if(j===0&&(g(M,.48),e.box(J,.07,.56,o,0,.52,0,M),x(M,-.6,.56),e.box(.35,.22,.32,u,.55,.67,0,M)),j===1){_(M,.56);for(let t=0;t<7;t++)e.box(.13,.13,.15,e.mat([9008730,6982523,8483215][t%3]),-.78+t*.25,.68,0,M)}if(j===2){g(M,.18);for(let t of[-.18,.18])e.box(1.35,.1,.07,r,0,.27,t,M);e.sphere(.45,.17,.17,r,0,.72,0,M),e.link(ob(.3,.72,0),ob(.42,1.12,0),.09,r,M),e.sphere(.18,.12,.1,r,.52,1.1,0,M);for(let t of[-.3,.28])for(let n of[-.13,.13])e.box(.055,.4,.055,r,t,.47,n,M)}}else if(t.theme===`basement`){if(j===0){g(M,.36);for(let t of[-.55,.55]){e.box(.93,.34,.5,r,t,.55,0,M);for(let n of[-.32,.32])e.box(.05,.35,.52,i,t+n,.55,0,M)}}if(j===1&&(_(M,.75),e.box(.32,.08,.16,i,-.6,.85,0,M),e.box(.1,.26,.1,r,-.6,.96,0,M),x(M,.55,.82)),j===2){g(M,.2);for(let t of[-.7,0,.7])e.mesh(new G(.25,.2,.4,12),o,t,.42,0,M),x(M,t,.62)}}else if(t.theme===`circus`){if(g(M,.18),j===0)for(let t of[-.7,0,.7]){e.mesh(new G(.26,.26,.62,20),u,t,.5,0,M);for(let n of[.21,.8])e.mesh(new G(.28,.28,.045,20),e.bone,t,n,0,M)}if(j===1){for(let t of[-.68,.68])e.box(.045,1.15,.06,i,t,.76,0,M);e.mesh(new gf(.55,.035,8,36),l,0,1.29,0,M);for(let t of[-.86,.86])e.sphere(.09,.09,.09,u,t,.33,0,M)}if(j===2){e.box(J,.42,.55,u,0,.42,0,M),e.box(J,.07,.56,r,0,.65,0,M);for(let t of[-.85,.85])e.box(.08,.47,.56,l,t,.43,0,M);e.mesh(new Tl(.15,.32,16),o,.2,.85,0,M)}}else if(t.theme===`living`){if(j===0){g(M,.42,o),e.box(J,.13,.56,o,0,.5,0,M),e.box(J,.44,.11,o,0,.71,.22,M);for(let t of[-1.02,1.02])e.box(.15,.4,.54,o,t,.64,0,M)}if(j===1){_(M,.52),e.box(.45,.05,.32,e.bone,-.5,.61,0,M);for(let t of[.12,.52])e.mesh(new G(.055,.045,.09,12),c,t,.63,0,M)}if(j===2){g(M,.65),e.box(.9,.33,.41,r,0,.84,0,M);for(let t=0;t<7;t++)e.box(.018,.2,.02,i,-.32+t*.08,.85,.218,M);for(let t of[-.63,.65])e.sphere(.085,.085,.085,l,t,.76,.19,M)}}else if(t.theme===`bathroom`){if(j===0){_(M,.78,c);for(let t of[-.62,.62])e.sphere(.34,.08,.23,c,t,.89,0,M),e.link(ob(t,.88,-.17),ob(t,1.08,-.17),.018,i,M)}if(j===1){g(M,.17);for(let t of[-.72,0,.72])e.mesh(new G(.26,.2,.45,14),o,t,.42,0,M),e.box(.36,.09,.25,e.bone,t,.69,0,M)}if(j===2){g(M,.2);for(let t of[-.9,.9])e.box(.04,.9,.09,i,t,.65,0,M);for(let t of[.5,.85,1.03])e.box(1.8,.025,.025,i,0,t,0,M),e.box(.55,.27,.055,o,t-.7,t-.12,.04,M)}}else if(t.theme===`clinic`){if(j===0){_(M,.7,i),e.box(J-.08,.15,.5,o,0,.82,0,M),e.box(.35,.09,.42,e.bone,-.87,.94,0,M);for(let t of[-1,1])for(let n of[-.21,.21])e.sphere(.07,.07,.045,f,t,.08,n,M)}if(j===1){_(M,.83,i),e.box(J-.15,.05,.48,i,0,.38,0,M);for(let t=0;t<4;t++)e.box(.3,.012,.02,i,-.7+t*.42,.92,0,M);v(M,.8,.9,7114114)}j===2&&(_(M,.75,c),e.box(.42,.27,.28,i,-.6,.94,0,M),e.box(.3,.17,.025,e.mat(7248512,null,!0),-.6,.96,.15,M),e.link(ob(.7,.82,0),ob(.7,1.85,0),.016,i,M),e.box(.14,.24,.06,c,.7,1.63,0,M))}else if(t.theme===`contaminated`){if(g(M,.15,i),j===0)for(let t of[-.72,0,.72]){e.mesh(new G(.26,.27,.83,16),e.mat(7109955),t,.58,0,M);for(let n of[.25,.9])e.mesh(new gf(.27,.025,6,20),i,t,n,0,M).rotation.x=Math.PI/2}if(j===1){for(let t of[.4,.72])e.link(ob(-1.1,t,0),ob(1.1,t,0),.09,i,M);for(let t of[-.78,.78])e.link(ob(t,.2,0),ob(t,1.05,0),.065,i,M),e.mesh(new gf(.15,.022,6,20),u,t,.72,.15,M)}if(j===2){_(M,.78,i);for(let e=0;e<5;e++)v(M,-.75+e*.36,.86,[7377989,6719087][e%2]);e.box(.35,.2,.3,f,.65,.94,0,M)}}else if(t.theme===`corn`){if(j===0){g(M,.48,d);for(let t of[-.75,0,.75])e.box(.04,.5,.56,r,t,.25,0,M)}if(j===1){g(M,.16);for(let t of[-1,0,1])e.box(.075,.9,.08,r,t,.56,0,M);for(let t of[.45,.81])e.box(J,.09,.11,r,0,t,0,M)}if(j===2){g(M,.32);for(let t of[-.66,0,.66])e.sphere(.23,.19,.22,e.mat(0xb26b2b),t,.52,0,M),e.box(.035,.1,.035,r,t,.75,0,M)}}else if(t.theme===`church`){if(j===0&&(_(M,.43),e.box(J,.42,.08,r,0,.68,.23,M)),j===1){g(M,.25),e.box(J,.13,.53,o,0,.38,0,M);for(let t of[-.94,.94])e.box(.06,.68,.07,r,t,.57,.2,M);e.box(J,.06,.07,r,0,.93,.2,M)}if(j===2){_(M,.72);for(let e of[-.8,-.4,.4,.8])y(M,e,.8);e.box(.45,.05,.35,e.bone,0,.81,0,M)}}else if(t.theme===`cemetery`){if(g(M,.12,s),j===0&&(e.box(J-.08,.38,.53,r,0,.36,0,M),e.box(J,.08,.56,r,0,.59,0,M),b(M,0,.65,e.bone)),j===1)for(let t of[-.72,0,.72])e.box(.42,.65,.18,s,t,.48,0,M),e.sphere(.21,.17,.09,s,t,.81,0,M),b(M,t,.58,e.bone);if(j===2){for(let t=0;t<9;t++){let n=-1.05+t*.26;e.box(.023,.87,.023,i,n,.58,0,M),e.mesh(new Tl(.045,.1,6),i,n,1.06,0,M)}for(let t of[.4,.83])e.box(J,.025,.03,i,0,t,0,M)}}}e.boxes.push({x:a.x,z:a.z,hx:a.hx,hz:a.hz,room:t.id,furniture:!0})}e.details.roomRoutes??=[],e.details.roomRoutes.push({id:t.id,theme:t.theme,points:n.points,entry:n.entry,exit:n.exit,actor:n.actor,feature:n.feature,featureView:n.featureView,pockets:n.pockets,panels:n.panels.length,modules:h,clearWidth:n.clearWidth,types:[...new Set(m.map(e=>e.type))],inventory:m})}var lb=J*5,ub=`255,133,38`,db=`117,195,103`;function fb(e,t,n,r){var i;let a=e.maze.stations.indexOf(t),o=a%4,s=Math.floor(a/4),c=t.x*J,l=t.z*J,u=(i=e).floorMaps?i.floorMaps:i.floorMaps={ao:d4(i,1024,e=>{e.fillStyle=`white`,e.fillRect(0,0,1024,1024)}),light:d4(i,1024,e=>{e.fillStyle=`#070706`,e.fillRect(0,0,1024,1024)})};e.details.bakedRooms=(e.details.bakedRooms??0)+1;let d=e=>{let t=e.image.getContext(`2d`);return t.save(),t.translate(o*256,s*256),t.beginPath(),t.rect(0,0,256,256),t.clip(),t.translate(128,128),t.scale(248/lb,248/lb),t},f=d(u.ao),p=d(u.light);for(let e=0;e<4;e++){let e=f.createLinearGradient(0,-lb/2,0,-lb/2+1.23);e.addColorStop(0,`#000000cb`),e.addColorStop(.28,`#0000005b`),e.addColorStop(1,`#00000000`),f.fillStyle=e,f.fillRect(-6,-6,12,1.5),f.rotate(Math.PI/2)}for(let e of n.panels){let t=e.x-c,n=e.z-l;for(let r=5;r>=0;r--){let i=r*.063;f.fillStyle=`rgba(0,0,0,`+(.033+(5-r)*.032)+`)`,f.fillRect(t-e.hx-i,n-e.hz-i,2*(e.hx+i),2*(e.hz+i))}}let m=n.feature.x-c,h=n.feature.z-l;f4(f,m,h,1.87,1.54,`0,0,0`,.85);for(let e of t.doors)f4(p,e.dx*5,e.dz*5,2.1,2.1,ub,.29);for(let e of n.points)f4(p,e.x-c,e.z-l,1.4,1.4,`138,166,171`,.23);if(t.theme===`web`){p.globalCompositeOperation=`lighter`,f4(p,m,h,3.14,3.04,`86,180,185`,.91),f4(p,0,4.35,2.97,4.95,`119,196,226`,.97);for(let e=-4;e<=4;e++)p.fillStyle=`#73b9d354`,p.fillRect(e*.34,1.7,.255,3.24);for(let e of[-1,1])f4(p,e*3.1,-3.45,3.7,2.8,`224,157,72`,.57),f4(p,e*4.86,.19,1.84,3.97,`101,187,190`,.54)}if(t.theme===`witch`){p.globalCompositeOperation=`lighter`;for(let e of[-1,1])for(let t of[-1,1]){p.save(),p.translate(t*3.48,e*4.03),p.transform(1,0,.33,1,0,0),f4(p,0,0,1.77,3.19,`75,146,209`,.69);for(let e=0;e<4;e++)for(let t=0;t<3;t++)p.fillStyle=`rgba(103,173,211,`+(.42-.076*t)+`)`,p.fillRect(-.68+e*.35,-.84+t*.67,.306,.56);p.restore()}f4(p,m,h,3.8,3.8,ub,.86),f4(p,m+.65,h,2.4,2.4,db,.48);for(let e of n.panels)f4(p,e.x-c,e.z-l,1.15,1.15,ub,.22)}f.restore(),p.restore(),r.aoMap=u.ao,r.aoMapIntensity=.94,r.lightMap=u.light,r.lightMapIntensity=e.rules.scares?4.7:2.6;let g=new K(lb-.02,lb-.02),_=g.attributes.uv.clone();for(let e=0;e<4;e++)_.setXY(e,(o*256+4+_.getX(e)*248)/1024,1-((s+1)*256-4-_.getY(e)*248)/1024);g.setAttribute(`uv1`,_);let v=lb/r.userData.metres;l4(g,v,v);let y=e.mesh(g,r,c,-.012,l);y.rotation.x=-Math.PI/2}function pb(e,t,n,r){let i=t.local(n.feature.x,n.feature.z),a=new U;a.position.set(i.x,0,i.z),t.root.add(a);let o=Ey(47895),s=new xs({color:0xff7c28}),c=new tp({color:5722699,...s4(e,`cement`,.76),roughness:.96}),l=new tp({color:0xbf825c,roughness:.56,metalness:.43,...s4(e,`iron`)});e.materials.set(`embers`,s),e.materials.set(`hearth-stone`,c),e.materials.set(`blackened-copper`,l);for(let t=0;t<16;t++){let n=t/16*Math.PI*2,r=e.box(.25,.095+o()*.062,.174,c,Math.cos(n)*.69,.062,Math.sin(n)*.69,a);r.rotation.y=-n+Math.PI/2}for(let t=0;t<19;t++){let n=t*.97,r=.13+o()*.43,i=e.mesh(new hf(.043+o()*.074,6,4),t%3?s:c,Math.cos(n)*r,.083,Math.sin(n)*r,a);i.scale.y=.61,i.rotation.y=n}let u=new xs({map:e.canvas(96,96,e=>{f4(e,48,48,48,48,`255,255,255`,.24),f4(e,48,48,19,19,`255,255,255`,.56)}),color:0xff7926,side:2,transparent:!0,depthWrite:!1,blending:2}),d=u.clone();d.color.setHex(8711574),d.opacity=.59,e.materials.set(`simmer`,d),e.materials.set(`hearth-light`,u);for(let t of[0,Math.PI/2])e.mesh(new K(2.1,.64),u,0,.2,0,a).rotation.y=t,e.mesh(new K(2.6,1.09),d,0,1.23,0,a).rotation.y=t;for(let n=0;n<6;n++){let r=n*Math.PI/3;e.mesh(new K(.61,.72),u,Math.sin(r)*.8,2.94,Math.cos(r)*.8,t.root).rotation.y=r}for(let t=0;t<18;t++){let n=2*Math.PI*t/18,r=.61+o()*.16,i=.085+o()*.138,c=e.mesh(new Tl(.041+o()*.044,i,7),s,Math.cos(n)*r,.14+i/2,Math.sin(n)*r,a);c.rotation.z=-Math.cos(n)*.32,c.rotation.x=Math.sin(n)*.32}for(let n of[-4.02,-1.34,1.34,4.02]){e.box(11.45,.21,.17,r,0,3.21,n,t.root);for(let i of[-1,1])e.box(.12,.225,.21,l,i*4.92,3.21,n,t.root),e.box(.95,.12,.17,r,i*5.31,2.85,n,t.root).rotation.z=-i*.57}}var mb=(e,t,n)=>new V(e,t,n),hb=[[-1.51,1.12,-5.18],[-.65,1.68,-5.13],[.38,2.2,-5.18],[1.44,2.67,-5.21]],gb=[0,1,2,3,2,1];function _b(e,t,n,r,i){let a=t.root,o=e.canvas(256,256,t=>{t.fillStyle=`#b8a47a`,t.fillRect(0,0,256,256);for(let n=0;n<900;n++)t.fillStyle=n%2?`#88634c3b`:`#dac59a44`,t.fillRect(e.rng()*256,e.rng()*256,2+e.rng()*5,1+e.rng()*7);t.strokeStyle=`#4b3b33`,t.lineWidth=3,t.strokeRect(16,16,224,224);for(let e of[37,78])t.beginPath(),t.arc(128,113,e,0,Math.PI*2),t.stroke();for(let e=0;e<8;e++){let n=e/8*Math.PI*2;t.beginPath(),t.moveTo(128+Math.cos(n)*38,113+Math.sin(n)*38),t.lineTo(128+Math.cos(n)*78,113+Math.sin(n)*78),t.stroke()}t.fillStyle=`#594332`;for(let e=0;e<3;e++)t.fillRect(52,204+e*9,88+e*12,2)}),s=e.mat(0xe4c49e,o);for(let[t,n,i]of[[-1.04,2.46,.13],[.94,1.74,-.08],[1.55,2.91,.1]]){let o=e.mesh(new K(.53,.61),s,t,n,-5.712,a);o.rotation.z=i,e.sphere(.02,.02,.018,r,t,n+.287,-5.7,a)}let c=e.mat(7503204),l=e.mat(0xad8a4c),u=e.mat(4802366);e.sphere(.17,.18,.17,c,2.36,1.18,-4.58,a),e.mesh(new G(.062,.075,.22,14),c,2.36,1.39,-4.58,a),e.sphere(.112,.13,.112,c,2.87,1.13,-4.57,a),e.link(mb(2.36,1.5,-4.58),mb(2.55,1.55,-4.58),.022,r,a),e.link(mb(2.55,1.55,-4.58),mb(2.87,1.36,-4.57),.022,r,a),e.link(mb(2.87,1.36,-4.57),mb(2.87,1.23,-4.57),.022,r,a),e.mesh(new hf(.19,18,12,0,Math.PI*2,Math.PI/2,Math.PI/2),u,-2.61,1.14,-4.46,a),e.link(mb(-2.61,1.12,-4.46),mb(-2.42,1.32,-4.39),.035,n,a);for(let[t,n]of[[-3.85,-.95],[-2.65,.5],[2.2,-1.16],[3.25,.78],[4.12,-2.54]]){e.link(mb(t,3.34,n),mb(t,2.96,n),.012,u,a);let o=e.mesh(new gf(.11,.014,7,18),r,t,2.87,n,a);o.rotation.y=t;for(let r of[-1,1]){let o=mb(t+r*.12,2.62,n+.034);e.link(mb(t,2.85,n),o,.008,u,a),e.sphere(.035,.078,.032,r<0?l:i,o.x,o.y,o.z,a)}}for(let[t,i,o]of hb)e.box(.72,.1,.76,n,t,i-.05,o-.15,a),e.link(mb(t,i-.08,o+.13),mb(t,i-.33,o-.43),.031,r,a);return{wallCharts:3,ceilingCharms:5,distillery:1,catLedges:hb.length}}function vb(e,t){let n=new U;n.name=`witch-black-cat`,n.position.set(...hb[0]),t.add(n);let r=e.mat(2106657),i=e.mat(4995901),a=e.mat(3158830),o=e.mat(0xd5ac51,null,!0),s=e.mat(1382160);e.sphere(.112,.123,.241,r,0,.207,-.038,n),e.sphere(.104,.126,.113,r,0,.25,.115,n),e.sphere(.096,.096,.101,r,0,.317,.187,n),e.sphere(.07,.043,.039,a,0,.285,.253,n),e.sphere(.025,.016,.018,i,0,.3,.28,n);for(let t of[-1,1])e.mesh(new Tl(.049,.113,8),r,t*.074,.402,.175,n).rotation.z=-t*.19,e.mesh(new Tl(.025,.069,5),i,t*.076,.398,.202,n).rotation.z=-t*.19,e.sphere(.03,.018,.012,o,t*.049,.335,.264,n),e.sphere(.008,.015,.007,s,t*.049,.335,.275,n);let c=[];for(let t of[-.18,.098])for(let i of[-.076,.076]){let a=new U;a.position.set(i,.16,t),n.add(a),e.link(mb(0,.01,0),mb(0,-.121,.02),.026,r,a),e.sphere(.033,.023,.048,r,0,-.137,.034,a),c.push(a)}let l=new U;l.position.set(0,.24,-.25),n.add(l);let u=new lu([mb(0,0,0),mb(.008,.12,-.09),mb(.026,.23,-.145),mb(.093,.27,-.203)]);e.mesh(new _f(u,18,.024,7,!1),r,0,0,0,l),e.mergeParts(n);let d=0;return e=>{d+=e;let t=Math.floor(d/1.85)%gb.length,r=hb[gb[t]],i=hb[gb[(t+1)%gb.length]],a=gn.clamp((d%1.85-.92)/.7,0,1),o=Math.sin(Math.PI*a);n.position.set(gn.lerp(r[0],i[0],a),gn.lerp(r[1],i[1],a)+.25*o,gn.lerp(r[2],i[2],a));let s=Math.atan2(i[0]-r[0],i[2]-r[2]);n.rotation.y=s*Math.min(1,o*3),n.rotation.x=-.19*Math.sin(Math.PI*2*a),l.rotation.y=Math.sin(d*2.7)*.29;for(let e=0;e<c.length;e++)c[e].rotation.x=o*(e<2?.53:-.57)}}function yb(e,t,n,r){let i=e.mat(3156523),a=e.mat(9003078),o=e.mat(4732200),s=e.mat(e.rules.scares?5723703:7898968),c=e.mat(0xab9668),l=e.mat(0xb8a673,null,!0),u=[5663305,7824258,9333075].map(t=>e.mat(t));for(let n of[-1,1]){let r=new U;r.position.set(n*2.83,0,5.61),r.rotation.y=Math.PI,t.root.add(r);for(let t of[1.23,1.98]){e.box(1.65,.085,.38,o,0,t,.1,r);for(let n of[-.67,.67])e.link(mb(n,t-.04,.24),mb(n,t-.28,.008),.024,a,r);for(let i=0;i<5;i++){let a=(i-2)*.28,s=.17+i%3*.06,l=u[(i+ +(n>0))%3];e.sphere(.078,s*.48,.069,l,a,t+.05+s*.48,.14,r),e.mesh(new G(.032,.042,.076,8),l,a,t+s+.037,.14,r),e.box(.068,.036,.068,o,a,t+s+.085,.14,r),e.box(.086,.042,.011,c,a,t+.12,.2,r).rotation.z=(i-2)*.1}}e.box(1.44,.062,.1,i,0,2.52,.045,r);for(let t of[-.55,-.16,.22,.52])e.mesh(new gf(.049,.011,5,13,Math.PI*1.65),a,t,2.43,.13,r).rotation.z=-.42,e.link(mb(t,2.44,.13),mb(t+.07,2.25,.18),.018,s,r),e.sphere(.046,.1,.043,s,t+.08,2.215,.175,r).rotation.z=-.32;let l=n*.58;e.box(.16,.31,.05,i,l,2.8,.008,r),e.link(mb(l,2.7,.05),mb(l,2.76,.29),.032,i,r),e.mesh(new G(.045,.054,.21,10),c,l,2.86,.28,r),e.sphere(.019,.051,.023,e.glow,l,3.015,.28,r)}let d=[];for(let[t,r,o,s]of[[-3.7,-1.34,.235,.2],[3.58,-.64,.188,2.8],[-1.78,-3.7,.166,4]]){let u=new U;u.name=`witch-ceiling-pendulum`,u.position.set(t,3.31,r),n.add(u);for(let t=0;t<5;t++)e.mesh(new gf(.042,.01,5,12),a,0,-.074-t*.085,0,u).rotation.y=t%2*Math.PI/2;for(let t of[-.52,-.95])e.mesh(new gf(o,.015,5,20),i,0,t,0,u).rotation.x=Math.PI/2;for(let t=0;t<8;t++){let n=t/8*Math.PI*2,r=Math.cos(n)*o,s=Math.sin(n)*o;e.link(mb(0,-.42,0),mb(r,-.52,s),.012,i,u),e.link(mb(r,-.52,s),mb(r,-.95,s),.012,a,u)}e.mesh(new G(o,o*.92,.038,16),i,0,-.96,0,u);for(let t of[-1,0,1]){let n=e.sphere(.048,.108,.042,t===0?l:c,t*.077,-.82,t*.041,u);n.rotation.z=t*.22}d.push({pivot:u,phase:s})}let f=e.canvas(128,128,e=>{let t=e.createRadialGradient(64,64,5,64,64,61);t.addColorStop(0,`#ceffcfce`),t.addColorStop(.42,`#809a8270`),t.addColorStop(1,`#78917f00`),e.fillStyle=t,e.fillRect(0,0,128,128)}),p=new U;p.position.set(r.x,0,r.z),n.add(p);let m=new Ef({uniforms:{streaks:{value:e.canvas(384,384,e=>{let t=917,n=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296;e.fillStyle=`#192124`,e.fillRect(0,0,384,384),e.lineCap=`round`;for(let t=0;t<1450;t++){let t=7+n()*184,r=n()*Math.PI*2;e.beginPath(),e.arc(192+7*Math.sin(t*.077),192+9*Math.cos(t*.059),t,r,r+.045+n()*.72),e.lineWidth=.5+n()*4,e.strokeStyle=`rgba(182,251,181,`+(.03+n()*.18)+`)`,e.stroke()}for(let t=0;t<490;t++){let t=n()*Math.PI*2,r=191*Math.sqrt(n());e.beginPath(),e.arc(192+Math.cos(t)*r,192+Math.sin(t)*r,.47+n()*2.2,0,Math.PI*2),e.strokeStyle=`#c8ffe9a8`,e.lineWidth=.81,e.stroke()}})},phase:{value:0}},vertexShader:`
      varying vec2 coord;
      void main(){
       coord=uv-.5;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D streaks;
      uniform float phase;
      varying vec2 coord;
      vec2 turn(float a,vec2 p){float c=cos(a),s=sin(a);return mat2(c,s,-s,c)*p;}
      void main(){
       float d=length(coord)*2.;
       float swirl=sin(d*16.-phase*1.35)*.083;
       vec2 p=turn(d*3.-phase*.53+swirl,coord);
       float a=texture2D(streaks,p+.5).g;
       float b=texture2D(streaks,.5+turn(sin(d*7.)+phase*.21,coord)*.92).g;
       float rim=smoothstep(.87,1.,d);
       float l=.18+pow(1.-d,2.)*.73+a*1.4+b*.88+swirl*.52;
       vec3 liquid=mix(vec3(.002,.026,.008),vec3(.11,.87,.38),smoothstep(.22,1.26,l));
       liquid+=vec3(.98,1.,.51)*smoothstep(.79,1.55,l);
       liquid*=1.-rim*.77;
       gl_FragColor=vec4(liquid,1.);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
      }`});e.materials.set(`witch-spinning-potion`,m);let h=e.mesh(new wl(.869,64),m,0,1.129,0,p);h.rotation.x=-Math.PI/2;let g=new tp({color:4294234,emissive:3448416,emissiveIntensity:.65,metalness:.18,roughness:.14});e.materials.set(`witch-bubble-film`,g);let _=new U;_.name=`witch-cauldron-stirrer`,_.position.y=1.09,p.add(_),e.link(mb(.48,0,.14),mb(.75,.7,.38),.029,o,_),e.sphere(.13,.041,.092,a,.49,.032,.17,_);let v=Array.from({length:8},(t,n)=>{let r=new U;return p.add(r),r.position.set(Math.cos(n*2.6)*.52,1.115,Math.sin(n*2.6)*.52),e.mesh(new hf(.052,12,8),g,0,0,0,r),e.mesh(new hf(.009,6,4),l,-.021,.038,.024,r),r}),y=Array.from({length:5},(t,n)=>{let r=new es({map:f,color:0xb1c3ba,transparent:!0,opacity:.12,depthWrite:!1});e.materials.set(`witch-steam-`+n,r);let i=new ms(r);return i.name=`witch-cauldron-steam`,i.scale.set(.51,.68,1),i.position.set(Math.sin(n*2)*.28,1.42+n*.18,Math.cos(n*2)*.24),p.add(i),i});return{details:{sideShelves:4,sideVials:20,hangingCages:d.length,cauldronBubbles:v.length,steamPlumes:y.length},tick(e,t){for(let{pivot:n,phase:r}of d){let i=Math.sin(e*1.43+r)*Math.sin(e*.63+r);n.rotation.z=Math.sin(e*.88+r)*.115+i*(t?.2:.075),n.rotation.x=Math.sin(e*1.12+r)*.081}_.rotation.y=e*.67+Math.sin(e*1.19)*.18,_.rotation.z=Math.sin(e*1.4)*.11,m.uniforms.phase.value=e;for(let[t,n]of v.entries()){let r=(e*.77+t*.317)%1,i=t*2.6+e*.39,a=.19+t%7*.074;n.position.set(Math.cos(i)*a,1.082+Math.sin(r*Math.PI)*.065,Math.sin(i)*a),n.scale.setScalar(.32+t%3*.29+Math.sin(r*Math.PI)*.43)}for(let[n,r]of y.entries()){let i=(e*.38+n*.2)%1;r.position.set(Math.sin(e*.8+n*2)*i*.45,1.26+i*1.31,Math.cos(e+n)*i*.34),r.scale.set(.47+i*.47,.55+i*.54,1),r.material.opacity=Math.sin(i*Math.PI)*(t?.48:.35)}}}}function bb(e,t,n,r){let i=e.mat(3683892),a=e.mat(9203786),o=e.mat(5518893),s=e.mat(0xb7a27a),c=new U;c.position.set(-4.85,.803,2.38),c.rotation.y=Math.PI*.48,n.add(c),e.box(.78,.045,.58,o,0,0,0,c);for(let t of[-1,1]){let n=e.box(.365,.046,.532,s,t*.194,.04,0,c);n.rotation.z=-t*.071,e.box(.041,.02,.494,a,t*.369,.028,0,c)}let l=e.canvas(384,288,e=>{e.fillStyle=`#beac7d`,e.fillRect(0,0,384,288);let t=e.createLinearGradient(177,0,207,0);t.addColorStop(0,`#3b2b1c00`),t.addColorStop(.5,`#4d381d85`),t.addColorStop(1,`#3b2b1c00`),e.fillStyle=t,e.fillRect(177,0,30,288);for(let t of[18,208]){e.strokeStyle=`#65472b9a`,e.lineWidth=2,e.strokeRect(t,15,155,255),e.fillStyle=`#573f30`,e.font=`bold 19px Georgia, serif`,e.fillText(t===18?`TRÄNKE`:`BANNKREIS`,t+11,53);for(let n=0;n<8;n++)e.fillRect(t+14,154+n*11,71+n*19%53,2);e.beginPath(),e.ellipse(t+78,106,38,33,0,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(t+78,80),e.lineTo(t+59,123),e.lineTo(t+99,124),e.closePath(),e.stroke()}}),u=e.mat(0xffffff,l);u.emissive.setHex(5785650),u.emissiveIntensity=.46;let d=e.mesh(new K(.728,.53,12,1),u,0,.065,0,c),f=d.geometry.getAttribute(`position`);for(let e=0;e<f.count;e++)f.setZ(e,Math.sin(Math.abs(f.getX(e))/.364*Math.PI)*.024);d.geometry.computeVertexNormals(),d.rotation.x=-Math.PI/2,e.box(.021,.012,.22,e.mat(8204341),.125,.085,.19,c).rotation.y=-.13,e.mergeParts(c);let p=new U;p.position.set(4.85,.782,2.4),p.rotation.y=-Math.PI*.48,n.add(p),e.box(.48,.067,.37,i,0,.033,0,p),e.link(mb(0,.064,0),mb(0,.447,0),.038,a,p),e.sphere(.05,.05,.05,a,0,.468,0,p);let m=new U;m.name=`witch-balance-arm`,m.position.y=.414,p.add(m),e.link(mb(-.3,0,0),mb(.3,0,0),.021,i,m);for(let t of[-1,1]){for(let n of[-.084,.084])e.link(mb(t*.26,0,0),mb(t*.26+n,-.219,n*.58),.006,a,m);e.mesh(new hf(.111,16,11,0,Math.PI*2,Math.PI/2,Math.PI/2),a,t*.26,-.218,0,m),e.mesh(new gf(.111,.011,5,20),a,t*.26,-.218,0,m).rotation.x=Math.PI/2}e.mergeParts(p);for(let n of[-4.12,-1.62,1.78,4.27]){e.box(11.27,.13,.22,r,0,3.257,n,t.root);for(let r of[-4.98,4.98])e.box(.16,.19,.28,i,r,3.245,n,t.root)}for(let n of[-1,1]){let r=n*4.85,o=n*4.48;e.mesh(new G(.062,.065,.028,12),a,o,.785,2.65,t.root),e.mesh(new G(.034,.042,.149,10),s,o,.867,2.65,t.root),e.sphere(.02,.037,.021,e.glow,o,.964,2.65,t.root),e.box(.8,.061,.018,a,r,.51,2.706,t.root),e.box(.8,.061,.018,a,r,.18,2.706,t.root),e.box(.16,.14,.037,i,r,.402,2.721,t.root);for(let n of[-.34,0,.34])for(let a of[.51,.18])e.sphere(.017,.017,.012,i,r+n,a,2.724,t.root)}return{details:{openGrimoire:1,alchemyBalance:1,ceilingBeams:4,workshopCandles:2},tick(e){m.rotation.z=Math.sin(e*1.03)*.113+Math.sin(e*2.35)*.021}}}var xb=[{dx:0,dz:-1},{dx:1,dz:0},{dx:0,dz:1},{dx:-1,dz:0}];function Sb(e,t){let n=Ey(e.maze.seed^t.x*127^t.z*8191),r=xb.filter(e=>!t.doors.some(t=>t.dx===e.dx&&t.dz===e.dz)),i=r[Math.floor(n()*r.length)],a=Math.atan2(-i.dx,-i.dz),o=Math.cos(a),s=Math.sin(a),c=new U;return c.position.set(t.x*J,0,t.z*J),c.rotation.y=a,e.staticRoot.add(c),{root:c,yaw:a,point:(e,n)=>({x:t.x*J+o*e+s*n,z:t.z*J-s*e+o*n}),local(e,t){let n=e-c.position.x,r=t-c.position.z;return{x:o*n-s*r,z:s*n+o*r}},block(n,r,i,a){let c=this.point(n,r);e.boxes.push({...c,room:t.id,hx:Math.abs(o)*i+Math.abs(s)*a,hz:Math.abs(o)*a+Math.abs(s)*i})},dynamic(){let t=new U;return t.position.copy(c.position),t.rotation.copy(c.rotation),e.scene.add(t),t}}}function Cb(e,t,n){t.theme===`witch`&&tb(e,n);let r=2.5*J;for(let i of xb)for(let a=-2;a<=2;a++){let o=t.x+i.dx*3+i.dz*a,s=t.z+i.dz*3-i.dx*a;if(e.maze.grid[s]?.[o]!==1)continue;let c=e.mesh(new K(J-.015,3.32),n,t.x*J+i.dx*(r-.012)+i.dz*a*J,1.66,t.z*J+i.dz*(r-.012)-i.dx*a*J);if(t.theme===`witch`&&nb(c.geometry,xb.indexOf(i),a),n.userData.metres){let e=J/n.userData.metres;l4(c.geometry,e,3.32/n.userData.metres,-a*e)}c.rotation.y=Math.atan2(-i.dx,-i.dz)}}function wb(e,t,n,r){e.roomEffects.push({id:t.id,root:n,tick:r})}function Tb(e,t,n,r,i,a=`drawing`){let o=e.canvas(256,256,e=>{e.fillStyle=`#c6c0a3`,e.fillRect(0,0,256,256),e.strokeStyle=a===`drawing`?`#6c7776`:`#2a3a37`,e.lineWidth=6,e.beginPath(),e.arc(128,83,34,0,Math.PI*2),e.moveTo(128,117),e.lineTo(128,205),e.moveTo(74,146),e.lineTo(183,146),e.moveTo(128,205),e.lineTo(85,250),e.moveTo(128,205),e.lineTo(170,250),e.stroke()});e.box(.82,.92,.07,e.wood,n,r,i,t),e.mesh(new K(.72,.82),e.mat(0xffffff,o),n,r,i+.04,t)}function Eb(e,t,n,r,i){e.box(.68,.1,.68,i,n,.54,r,t),e.box(.68,.9,.09,i,n,1.03,r-.3,t);for(let i of[-.26,.26])for(let a of[-.25,.25])e.box(.065,.52,.065,e.wood,n+i,.26,r+a,t)}function e8(e,t,n,r,i,a){let{x:o,z:s}=n.local(r.feature.x,r.feature.z),c=new U;c.name=`hero-`+t.theme,c.position.set(o,0,s),n.root.add(c);let l=e.mat(6449497),u=e.mat(7567197),d=1.05,f=.8;if(t.theme===`witch`){let t=new tp({color:0xa8c1ba,metalness:.53,roughness:.38,...s4(e,`iron`),emissive:6112557,emissiveMap:e.maps.get(`iron`),emissiveIntensity:.81});e.materials.set(`witch-cast-iron`,t);let n=new ff([[.001,.205],[.31,.205],[.49,.239],[.68,.342],[.837,.532],[.91,.735],[.889,.943],[.845,1.042],[.911,1.084],[.926,1.12],[.896,1.142],[.857,1.136],[.839,1.092]].map(e=>new B(...e)),64);l4(n,3.8,1.19),e.mesh(n,t,0,0,0,c);for(let[t,n]of[[.897,.71],[.902,.824],[.897,.855],[.865,1.045]])e.mesh(new gf(t,.013,6,56),a,0,n,0,c).rotation.x=Math.PI/2;e.mesh(new gf(.92,.073,8,40),a,0,1.12,0,c).rotation.x=Math.PI/2,e.mesh(new gf(.858,.023,7,40),t,0,.79,0,c).rotation.x=Math.PI/2;for(let n of[-1,1])e.mesh(new gf(.139,.033,7,20),t,n*.95,.94,0,c).rotation.y=Math.PI/2;for(let t=0;t<16;t++){let n=t/16*Math.PI*2;e.sphere(.034,.034,.034,a,Math.sin(n)*.89,.96,Math.cos(n)*.89,c)}for(let t of[-.7,.7])for(let n of[-.6,.6])e.link(new V(t,.18,n),new V(t*.85,.68,n*.85),.055,a,c)}else if(t.theme===`cemetery`)e.box(1.7,.75,1.5,l,0,.38,.1,c),e.box(1.9,.13,1.65,l,0,.8,.1,c);else if(t.theme===`web`)n6(e,c,i,a);else if([`basement`,`corn`].includes(t.theme)){e.box(2,.85,1.4,i,0,.43,.1,c);for(let t of[-.8,.8])e.box(.1,.94,1.5,a,t,.48,.1,c)}else if(t.theme===`bathroom`){e.box(1.65,.8,1.25,u,0,.45,.1,c);for(let t of[-.65,.65])for(let n of[-.4,.6])e.sphere(.1,.1,.1,a,t,.1,n,c)}else{let n=[`clinic`,`contaminated`].includes(t.theme)?a:i;e.box(2.1,.13,1.5,n,0,.95,.1,c);for(let t of[-.87,.87])for(let r of[-.5,.7])e.box(.1,.9,.1,n,t,.45,r,c);if(t.theme===`clinic`&&e.box(1.7,.14,1.2,u,0,1.08,.1,c),t.theme===`living`)for(let t=0;t<4;t++)e.box(.35,.035,.28,e.bone,-.6+t*.4,1.04,.1,c);if(t.theme===`nursery`)for(let t=0;t<7;t++)e.box(.17,.17,.17,e.mat([7902075,9598047,8680343][t%3]),-.6+t*.19,1.1,.1,c)}n.block(o,s+.1,d,f),e.details.roomObstacles??=[],e.details.roomObstacles.push({theme:t.theme,position:n.point(o,s+.1),hx:d,hz:f})}function t8(e,t){let n=e.mode===`kids`,r=Sb(e,t),i=r.root,a=v4(e,`planks`,`#5e4d38`,`wood`),o=v4(e,`fittings`,`#697f79`,`iron`),s=e.mat(n?0x9a8b8e:5988957);2.5*J;let[c,l]={witch:[`#50583e`,`stone`],web:[`#343e38`,`plaster`],nursery:[`#69746c`,`stars`],basement:[`#57564b`,`stone`],circus:[`#783b45`,`circus`],living:[`#546658`,`stripes`],bathroom:[`#839d92`,`tile`],clinic:[`#8caaa0`,`tile`],contaminated:[`#52694c`,`stone`],corn:[`#555e39`,`plaster`],church:[`#717263`,`stone`],cemetery:[`#444e47`,`stone`]}[t.theme];Cb(e,t,v4(e,t.theme+`-walls`,c,l));let u=t.theme===`web`?v4(e,`den-floor`,`#586864`,`stone`):[`bathroom`,`clinic`].includes(t.theme)?v4(e,`old-tiles`,`#7f958b`,`tile`):t.theme===`cemetery`||t.theme===`corn`?v4(e,`earth`,`#494c34`,`earth`):v4(e,`floor-planks`,`#62513c`,`wood`),d=C6(t);fb(e,t,d,u),e8(e,t,r,d,a,o);let f={theme:t.theme,scare:n?null:t.scare,props:0};e.details.rooms.push(f);let p=1;if(t.theme===`witch`){for(let t of[-1,1]){e.box(2.5,.12,.8,a,t*2.7,.95,-4.8,i),r.block(t*2.7,-4.8,1.3,.45);for(let n=0;n<5;n++)e.mesh(new G(.08,.11,.25+n*.035,12),e.mat([7639143,6975883,9601370][n%3]),t*2.7-.85+n*.42,1.16,-4.8,i)}pb(e,r,d,a);let s=e.mat(n?7440472:4611906),c=e.mat(8218960),l=e.mat(0xb9a67c);for(let t of[-1,1]){for(let n of[1.65,2.3]){e.box(2.6,.09,.38,a,t*3.1,n,-5.43,i);for(let r=0;r<6;r++){let o=t*3.1-1.05+r*.4;e.mesh(new G(.09,.12,.26+r%3*.06,12),e.mat([6651235,8219270,9535572][r%3]),o,n+.2,-5.38,i),e.mesh(new G(.07,.07,.07,10),a,o,n+.38,-5.38,i)}}e.box(1.05,.14,.72,a,t*4.85,.7,2.4,i),e.box(.9,.65,.6,e.mat(8549979),t*4.85,.32,2.4,i),r.block(t*4.85,2.4,.57,.42);for(let n=0;n<5;n++){let r=t*3.1-.85+n*.4;e.box(.12,.45,.25,e.mat([8350286,6256741,6708085][n%3]),r,1.24,-4.8,i)}for(let n=0;n<3;n++){let r=t*(2.5+n*.62),o=-2.3;e.link(new V(r,3.3,o),new V(r,2.65,o),.012,a,i);for(let t=0;t<5;t++)e.link(new V(r,2.7,o),new V(r+(t-2)*.07,2.2-t%2*.1,-2.23),.022,s,i)}}let u=new xs({map:e.canvas(256,256,e=>{e.clearRect(0,0,256,256),e.strokeStyle=n?`#b3b58a`:`#93a788`,e.lineWidth=4,e.beginPath(),e.arc(128,128,95,0,Math.PI*2),e.stroke(),e.beginPath();for(let t=0;t<6;t++){let n=t*2%5/5*Math.PI*2-Math.PI/2;e.lineTo(128+Math.cos(n)*76,128+Math.sin(n)*76)}e.stroke()}),transparent:!0,opacity:.45,depthWrite:!1});e.materials.set(`witch-wall-glyph`,u),e.mesh(new K(1.5,1.5),u,0,2.25,-5.62,i);for(let t of[-1.4,0,1.4])e.link(new V(t,3.32,1.7),new V(t,2.8,1.7),.018,o,i),e.mesh(new hf(.22,16,12,0,Math.PI*2,Math.PI/2,Math.PI/2),c,t,2.75,1.7,i),e.mesh(new gf(.23,.025,6,20),c,t,2.75,1.7,i).rotation.x=Math.PI/2;e.box(2.1,.08,.08,a,0,3.18,1.7,i);for(let t=0;t<5;t++){let n=-.6+t*.3;e.mesh(new G(.055,.055,.34,12),l,n,1.13,-4.8,i).rotation.z=Math.PI/2}let p=e.mesh(new gf(.8,.045,8,32),o,0,2.7,0,i);p.rotation.x=Math.PI/2;for(let t=0;t<6;t++){let n=t/6*Math.PI*2,r=Math.sin(n)*.8,a=Math.cos(n)*.8;e.link(new V(r,2.7,a),new V(0,3.3,0),.014,o,i),e.mesh(new G(.035,.045,.18,10),e.bone,r,2.78,a,i),e.sphere(.025,.055,.025,e.glow,r,2.93,a,i)}let m=_b(e,r,a,c,l);e.details.witchDetails={...ib(e,t,a),shelfJars:24,books:10,herbBundles:6,hangingPots:3,scrolls:5,chandelierCandles:6,wallSymbols:1,crates:2,cat:!0,...m},e.witchAccentTargets=[];for(let n of[-1,1]){let i=r.point(n*4.1,-3.8),a=r.point(n*4.65,-4.85);e.witchAccentTargets.push({room:t.id,x:i.x,y:1.75,z:i.z,tx:a.x,ty:1.2,tz:a.z,color:0xb1a17f,power:34})}let h=r.point(.2,-2.62),g=r.point(.04,-5.22);e.witchAccentTargets.push({room:t.id,x:h.x,y:2.86,z:h.z,tx:g.x,ty:2.04,tz:g.z,color:0xc2a47d,power:26,priority:-.3});for(let n of[-1,1]){let i=r.point(n*4.35,2.76),a=r.point(n*4.85,2.4);e.witchAccentTargets.push({room:t.id,x:i.x,y:1.55,z:i.z,tx:a.x,ty:.88,tz:a.z,color:0xffcb8b,power:10,priority:-1.45,range:2.8,steady:!0})}let _=r.dynamic(),v=[];for(let t of[-1,1]){let o=new U;o.position.set(t*4.65,0,-4.85),o.rotation.y=-t*.65,o.scale.setScalar(.85),_.add(o);let s=[],l=b3(e,o,n,s);v.push({witch:o,arms:s,head:l,side:t}),e.box(.8,.12,.6,a,t*4.5,.68,-3.85,i);for(let n of[-.3,.3])e.box(.07,.62,.48,a,t*4.5+n,.31,-3.85,i);r.block(t*4.5,-3.85,.4,.3),e.mesh(new hf(.27,16,12,0,Math.PI*2,Math.PI/2,Math.PI/2),c,t*4.5,.98,-3.85,i),e.link(new V(t*4.5,.85,-3.85),new V(t*4.55,1.25,-4.55),.022,a,i)}let y=vb(e,_),b=Math.cos(r.yaw),x=Math.sin(r.yaw),S=yb(e,r,_,r.local(d.feature.x,d.feature.z)),C=bb(e,r,_,a);Object.assign(e.details.witchDetails,S.details,C.details),wb(e,t,_,(e,t,n,r,i,a)=>{if(r.reducedMotion)return;let o=i.x-_.position.x,s=i.z-_.position.z,c=b*o-x*s,l=x*o+b*s;for(let{witch:t,arms:r,head:i,side:o}of v){let s=c-t.position.x,u=l-t.position.z,d=Math.hypot(s,u),f=Math.atan2(s,u)-t.rotation.y,p=d<9.5?gn.clamp(Math.atan2(Math.sin(f),Math.cos(f)),-1,1):0;i.rotation.y+=(p-i.rotation.y)*(1-Math.exp(-a*5));let m=Math.sin(n*1.32+o);t.position.y=m*.017,t.rotation.z=Math.sin(n*.83+o)*.022,i.rotation.x=m*.052+Math.sin(n*3.1+o)*.019,i.rotation.z=Math.sin(n*.97+o)*.09;for(let[t,i]of r.entries())i.rotation.x=-.55+Math.sin(n*1.6+o+t*.92)*(e?.33:.2),i.rotation.z=o*(.04+Math.sin(n*1.03+t)*.08)}S.tick(n,e),C.tick(n),y(a)}),e.details.witches=3,f.props=95}if(t.theme===`web`&&(u6(e,t),n||e.photo(`webs`,t.x*J-3.5,t.z*J-5.66),f.props=80+e.details.spiderDetails.silkPods+e.details.spiderDetails.anchorWebs),t.theme===`clinic`&&(f6(e,t),n||e.photo(`clinic`,t.x*J+3.5,t.z*J-5.66),f.props=8),t.theme===`nursery`){e.box(1.65,.32,2.7,a,-4.65,.4,-3.1,i),e.box(1.55,.18,2.5,s,-4.65,.67,-3.1,i),e.box(1.75,1.25,.13,a,-4.65,.85,-4.43,i),e.sphere(.52,.1,.38,e.bone,-4.65,.83,-3.85,i),r.block(-4.65,-3.1,.88,1.38),e.box(1.5,.65,.6,a,3.6,.33,-4.7,i);for(let t=0;t<4;t++){let r=new U;r.position.set(3.05+t*.36,.68,-4.7),r.scale.setScalar(.32),i.add(r),y3(e,r,n)}r.block(3.6,-4.7,.75,.3),Tb(e,i,-1.8,2.35,-5.62),Tb(e,i,1.6,2.5,-5.62);let o=r.dynamic(),c=new U;c.position.set(.1,0,-4.7),o.add(c),Eb(e,c,0,0,a);for(let t of[-1,1])e.mesh(new gf(.7,.035,6,24,Math.PI*.6),a,t*.3,.1,0,c).rotation.set(0,Math.PI/2,Math.PI*.2);r.block(.1,-4.7,.43,.65),e.mergeParts(c),wb(e,t,o,(e,t,n,r)=>{c.rotation.x=r.reducedMotion?0:Math.sin(n*(e?3:1.1))*(e?.13:.025)}),f.props=9}if(t.theme===`basement`){e.box(5.1,3,.13,a,0,1.5,-5.55,i);for(let t of[-1,1])e.box(1.5,.8,1.3,a,t*3.8,.4,-4.2,i),e.box(1.1,.62,1,a,t*3.8,1.1,-4.2,i),r.block(t*3.8,-4.2,.75,.65),e.link(new V(t*4.8,2.7,-5.45),new V(t*4.8,2.7,4.6),.055,o,i);let s=r.dynamic(),c=new U;y3(e,c,n);let l=[];for(let e of c.children){if(!(e instanceof oc))continue;let t=new vc(e.geometry,e.material,24);t.instanceMatrix.setUsage(_t),s.add(t),l.push(t)}e.toyWall=l[0];let u=new fr,d=new _n,m=new V(.61,.61,.61),h=new V,g=(e,t,n,r)=>{for(let t=0;t<24;t++){let i=r.reducedMotion?0:Math.sin(n*(e?3.5:1.1)+t*.8),a=e?.19:.035;h.set((t%6-2.5)*.68,.22+Math.floor(t/6)*.68,-5.3+i*a),d.setFromEuler(new Sr(i*(e?.09:.025),i*.07,0)),u.compose(h,d,m);for(let e of l)e.setMatrixAt(t,u)}for(let e of l)e.instanceMatrix.needsUpdate=!0};g(!1,0,0,{reducedMotion:!0}),wb(e,t,s,g),e.details.movingToys=24,p=1.5,f.props=30}if(t.theme===`circus`){let t=v4(e,`circus-curtain`,`#6e263b`,`circus`);for(let n of[-1,1])e.box(1.9,3.2,.08,t,n*1.6,1.6,-4.8,i);e.box(5.9,.2,.3,a,0,3.13,-4.75,i);for(let t=0;t<13;t++)e.sphere(.047,.047,.047,e.mat([0xe5a25e,8560268,0xa27da6][t%3],null,!0),-2.7+t*.45,3.05,-4.5,i);for(let n of[-1,1])e.mesh(new G(.65,.6,.75,24),t,n*3.7,.38,-4.75,i),e.mesh(new G(.7,.7,.08,24),a,n*3.7,.8,-4.75,i),r.block(n*3.7,-4.75,.7,.7);f.props=18}if(t.theme===`living`){let o=e.mat(n?9993829:6708301);e.box(3.5,.6,1.22,o,-2.5,.4,-4.9,i),e.box(3.5,.8,.25,o,-2.5,.98,-5.42,i);for(let t of[-1,1])e.box(.25,.55,1.2,o,-2.5+t*1.6,.75,-4.9,i);for(let t=0;t<3;t++)e.box(.95,.12,.92,o,-3.5+t,.77,-4.85,i);r.block(-2.5,-4.9,1.8,.65),e.box(1.6,.65,.55,a,2.2,.33,-4.85,i),e.box(1.45,1.04,.45,e.dark,2.2,1.2,-4.85,i),r.block(2.2,-4.85,.82,.4);let s=r.dynamic(),c=e.canvas(256,180,t=>{t.fillStyle=`#465650`,t.fillRect(0,0,256,180);for(let n=0;n<2500;n++)t.fillStyle=n%2?`#82928724`:`#142a2733`,t.fillRect(e.rng()*256,e.rng()*180,4,1)}),l=e.canvas(256,180,e=>{e.fillStyle=`#354a43`,e.fillRect(0,0,256,180),e.fillStyle=`#a5baa6`,e.beginPath(),e.ellipse(128,106,38,61,0,0,Math.PI*2),e.fill(),e.fillStyle=`#1c302c`;for(let t of[114,142])e.beginPath(),e.ellipse(t,90,7,10,0,0,Math.PI*2),e.fill();e.beginPath(),e.ellipse(128,122,10,19,0,0,Math.PI*2),e.fill()}),u=new xs({map:c,color:0xb8c7ae});e.materials.set(`television-`+t.id,u),e.mesh(new K(1.23,.85),u,2.2,1.2,-4.61,s),wb(e,t,s,e=>{u.map=e?l:c}),e.box(1.2,2.35,.4,a,4.7,1.18,-2.6,i);for(let t=.4;t<2.2;t+=.55){e.box(1.14,.055,.42,a,4.7,t,-2.6,i);for(let n=0;n<6;n++)e.box(.09,.35,.2,e.mat([7174241,8414292,5659756][n%3]),4.27+n*.15,t+.2,-2.5,i)}r.block(4.7,-2.6,.62,.22),Tb(e,i,-2.3,2.3,-5.6),f.props=12}if(t.theme===`bathroom`){let n=e.mat(0xbcc7bd);e.mat(9349792);let a=e.mesh(new ff([[.42,0],[.7,.08],[.85,.36],[.87,.57],[.8,.6],[.73,.46],[.58,.2],[0,.18]].map(e=>new B(...e)),36),n,-3.4,.15,-4.8,i);a.scale.x=1.5,r.block(-3.4,-4.8,1.35,.9),e.box(.55,.65,.42,n,3.7,.4,-4.8,i),e.sphere(.4,.13,.36,n,3.7,.8,-4.7,i),e.link(new V(3.7,.82,-4.9),new V(3.7,1.12,-4.9),.022,o,i),r.block(3.7,-4.8,.42,.4),e.box(1.3,1.4,.06,o,3.7,1.96,-5.58,i);let s=e.canvas(256,320,t=>{let n=t.createLinearGradient(0,0,256,320);n.addColorStop(0,`#a4b9ae`),n.addColorStop(.4,`#405e5a`),n.addColorStop(1,`#93b7a9`),t.fillStyle=n,t.fillRect(0,0,256,320),t.fillStyle=`#d9e5d21c`;for(let n=0;n<170;n++)t.fillRect(e.rng()*256,0,1,320)});e.mesh(new K(1.18,1.28),e.mat(0xffffff,s),3.7,1.96,-5.54,i);let c=r.dynamic(),l=e.box(2.1,2.6,.025,v4(e,`shower-cloth`,`#819a91`,`stripes`),-.1,1.4,-4.2,c);e.link(new V(-1.5,2.8,-4.2),new V(1.3,2.8,-4.2),.027,o,i),wb(e,t,c,(e,t,n,r)=>{l.position.x=e&&!r.reducedMotion?-.85:-.1,l.rotation.y=e?.13:0}),f.props=9}if(t.theme===`contaminated`){let n=v4(e,`quarantine-drum`,`#63784c`,`stripes`);for(let t=0;t<6;t++){let a=t%2?4.9:-4.9,s=-4.5+Math.floor(t/2)*1.3;e.mesh(new G(.47,.48,1.03,20),n,a,.53,s,i);for(let t of[.1,1])e.mesh(new gf(.48,.025,6,24),o,a,t,s,i).rotation.x=Math.PI/2;r.block(a,s,.49,.49)}let a=new tp({color:9614942,transparent:!0,opacity:.22,roughness:.25,depthWrite:!1});e.materials.set(`quarantine-glass`,a),e.mesh(new G(.55,.55,2.2,24,1,!0),a,0,1.3,-4.9,i);for(let t of[.18,2.45])e.mesh(new G(.62,.62,.16,24),o,0,t,-4.9,i);r.block(0,-4.9,.62,.62);let s=r.dynamic(),c=[];for(let t=0;t<8;t++)c.push(e.sphere(.06,.06,.06,e.mat(0xa6c573,null,!0),(e.rng()-.5)*.7,.3+t*.24,-4.9+(e.rng()-.5)*.5,s));wb(e,t,s,(e,t,n,r)=>{if(!r.reducedMotion)for(let t=0;t<c.length;t++)c[t].position.y=.3+(n*(e?.65:.19)+t*.24)%1.95}),f.props=10}if(t.theme===`corn`){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)Math.max(Math.abs(r),Math.abs(n))===2&&!d.cells.some(e=>e.x===r&&e.z===n)&&(e.corn(t.x*J+r*J-.55,t.z*J+n*J-.55),(r+n)%2==0&&e.pumpkin(t.x*J+r*J,t.z*J+n*J,.25));n||e.photo(`corn`,t.x*J+3.5,t.z*J-5.66),f.props=81}if(t.theme===`church`){for(let t of[-1,1])for(let n of[-2.8,2.9]){e.box(1.9,.12,.62,a,t*4.6,.54,n,i),e.box(1.9,.74,.1,a,t*4.6,.96,n-.3,i);for(let r of[-.7,.7])e.box(.09,.51,.5,a,t*4.6+r,.25,n,i);r.block(t*4.6,n,1,.36)}e.box(2.4,1.1,.85,a,0,.56,-4.65,i),r.block(0,-4.65,1.25,.45),e.box(.15,1.65,.12,a,0,2.24,-5.5,i),e.box(.9,.15,.12,a,0,2.55,-5.5,i);for(let t of[-.8,-.4,.4,.8])e.mesh(new G(.035,.045,.22,10),e.bone,t,1.24,-4.6,i),e.sphere(.025,.055,.025,e.glow,t,1.4,-4.6,i);e.box(1.3,.85,.7,a,4.3,.45,-4.8,i);for(let t=0;t<7;t++)e.mesh(new G(.052,.052,.85+Math.abs(t-3)*.17,12),o,3.82+t*.16,1.4,-5.1,i);r.block(4.3,-4.8,.7,.4),f.props=15}if(t.theme===`cemetery`){let o=v4(e,`grave-stone`,`#757e70`,`stone`);for(let t of[-1,1])for(let n=0;n<3;n++){let a=t*4.9,s=[-4.2,-2.5,2.5][n],c=new Cu;c.moveTo(-.43,0),c.lineTo(-.43,.95),c.quadraticCurveTo(-.43,1.32,0,1.32),c.quadraticCurveTo(.43,1.32,.43,.95),c.lineTo(.43,0),c.closePath(),e.mesh(new cf(c,{depth:.13,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:2,steps:1}),o,a,.02,s,i),r.block(a,s,.48,.12),e.box(.75,.018,1.1,e.mat(4276781),a,0,s+.7,i)}let s=r.dynamic(),c=new U;c.position.set(-.6,.5,-4.8),s.add(c),e.box(1.25,.12,1.65,a,.6,0,0,c),e.box(1.3,.48,1.7,a,0,.25,-4.8,i),r.block(0,-4.8,.69,.86),wb(e,t,s,(e,t,n,r)=>{c.rotation.z=e&&!r.reducedMotion?-.52:0}),f.props=13,n||e.photo(`yard`,t.x*J+4.4,t.z*J-5.66)}return cb(e,t,d,a,o),{position:d.actor,direction:d.direction,approach:d.approach,scale:p,yaw:d.yaw,info:f}}function n8(e){for(let t of e.maze.corridors)for(let n of t.barriers){let r=new U;r.position.set(n.x*J,0,n.z*J),r.rotation.y=Math.atan2(n.dx,n.dz),e.scene.add(r);let i=t.index%3==1,a=v4(e,i?`foam`:`passage-cloth`,e.mode===`kids`?i?`#7d9991`:`#77718b`:`#3c4943`,i?`plain`:`stripes`),o=[];e.box(J+.12,.07,.07,e.wood,0,3.15,0,r);for(let t=0;t<11;t++){let n=new U,s;n.position.set((t-5)*.23,3.12,0),r.add(n),i?s=e.mesh(new G(.074,.074,2.65,8),a,0,-1.325,0,n):(a.side=2,s=e.mesh(new K(.255,2.8,1,6),a,0,-1.4,0,n)),s.userData.sightCurtain=!0,o.push(n)}e.hangings.push({root:r,strips:o,phase:e.rng()*Math.PI*2,noodles:i})}e.details.hangingBarriers=e.hangings.length}function r8(e,t,n,r,i){e.mode===`kids`&&(r={...r,reducedMotion:!0});for(let a of e.roomEffects){let o=e.actors.find(e=>e.station.id===a.id),s=!!o&&t<o.until;a.root.visible=Math.hypot(n.x-a.root.position.x,n.z-a.root.position.z)<19,a.root.visible&&a.tick(s,o?t-o.started:0,t,r,n,i)}for(let i of e.hangings){let e=Math.hypot(n.x-i.root.position.x,n.z-i.root.position.z);if(i.root.visible=e<17,!i.root.visible)continue;let a=Math.max(0,1-e/1.1);for(let e=0;e<i.strips.length;e++)i.strips[e].rotation.x=r.reducedMotion?0:Math.sin(t*1.2+i.phase+e*.5)*.035+a*(e%2?.6:-.6),i.strips[e].rotation.z=r.reducedMotion?0:Math.sin(t*.8+e)*.025}}function i8(e){let t={woods:{value:o4(e,`pines`)},clouds:{value:o4(e,`storm`)},moon:{value:new V(-.25,.25,-1).normalize()},flash:{value:0}},n=new Ef({uniforms:t,side:1,depthWrite:!1,vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;
      }`,fragmentShader:`
      uniform sampler2D woods,clouds;
      uniform vec3 moon;
      uniform float flash;
      varying vec3 direction;
      void main(){
        vec3 ray=normalize(direction);
        float a=atan(ray.x,-ray.z)/6.2831853;
        float h=asin(clamp(ray.y,-1.,1.))/3.141593;
        float d=distance(ray,moon);
        float bank=texture2D(clouds,vec2(.78+a*2.,.651+max(h,-.05)*1.05)).r;
        float veil=smoothstep(.085,.67,bank);
        float halo=exp(-d*6.);
        vec3 night=mix(vec3(.002,.006,.014),vec3(.047,.105,.148),veil);
        night*=1.-.72*smoothstep(.04,.19,h);
        night+=vec3(.26,.39,.45)*halo*(.28+veil);
        night+=vec3(.92,.93,.8)*(1.-smoothstep(.030,.032,d))*(.39+.28*bank);
        night+=vec3(.33,.56,.8)*flash*(.24+veil);
        float height=clamp(.511+(h+.061)*4.65,.32,.998);
        float pine=texture2D(woods,vec2(a*4.+.375,height)).g;
        float grove=mix(smoothstep(.001,.93,pine),1.,smoothstep(.68,.982,height));
        grove=max(grove,1.-smoothstep(.024,.093,d));
        vec3 haze=mix(vec3(.004,.012,.014),night,grove);
        haze+=vec3(.018,.034,.033)*exp(-abs(h+.034)*47.)*(.25+.75*pine);
        haze=mix(vec3(.001,.0035,.005),haze,smoothstep(-.028,.012,h));
        gl_FragColor=vec4(haze,1.);
        #include <colorspace_fragment>
      }`}),r=e.mesh(new hf(1,32,20),n,0,0,0,e.scene);return r.name=`albersdorf-sky`,r.castShadow=r.receiveShadow=!1,r.frustumCulled=!1,r.renderOrder=10,e.materials.set(`dusk`,n),t}function a8(e){let t=Ey(53669),n=[],r=[],i=[],a=(e,t,n)=>new V(e,t,n);function o(e,s,c,l,u){let d=u>3?6:3,f=u>2?6:3,p=e.clone(),m=0;for(let e=0;e<=d;e++){let h=e/d;if(e){let e=u>3?.21:.35;s.add(a((t()-.48)*e,(t()-.28)*e,(t()-.5)*e)).normalize(),p.addScaledVector(s,c/d)}let g=l*(1-(u?.67:.98)*h)*(1+t()*.13),_=s.clone().cross(a(0,0,1)).normalize(),v=s.clone().cross(_),y=n.length/3;for(let a=0;a<f;a++){let o=Math.PI*2*a/f,s=p.clone().addScaledVector(_,Math.sin(o)*g).addScaledVector(v,Math.cos(o)*g);n.push(...s.toArray());let c=.42+t()*.42;if(i.push(c,c,c),e){let e=(a+1)%f;r.push(m+a,y+a,m+e,y+a,y+e,m+e)}}if(m=y,u&&e>1&&(e===d||e===d-1||u>3&&e>=3)){let n=e*2.39+u*1.25+t()*.7;o(p,s.clone().multiplyScalar(e===d?1.6:.68).add(a(Math.sin(n),t()*.7-.32,Math.cos(n))).normalize(),c*(.55+t()*.24),g*(e===d?.98:.61),u-1)}}}for(let[e,t,n,r]of[[-11,-1,4.8,.12],[14,-4,5.2,-.08],[-17,-8,6,-.07],[19,-13,6.6,.12]])o(a(e,-.3,t),a(r,1,0).normalize(),n,.34,5);let s=new go;s.setAttribute(`position`,new ro(n,3)),s.setAttribute(`color`,new ro(i,3)),s.setIndex(r),s.computeVertexNormals();let c=new np({color:2306358,vertexColors:!0,side:2});e.materials.set(`winter-oaks`,c);let l=e.mesh(s,c,0,0,0,e.scene);l.castShadow=l.receiveShadow=!1}function o8(e,t,n){let r=new Float32Array(n*2),i=Ey(18010);for(let e=0;e<n;e++){let t=Math.floor(i()*12),n=Math.floor(i()*4);r[e*2]=555+t*48,r[e*2+1]=24+n*49}t.setAttribute(`roofPatch`,new uc(r,2));let a=o4(e,`roof`),o=e.material(`weathered-tiles`,0xffffff,{side:2,map:a,roughness:.72,emissive:0x9dcbee,emissiveIntensity:.25,emissiveMap:a});return o.color.multiplyScalar(1.28),o.onBeforeCompile=e=>{e.vertexShader=`attribute vec2 roofPatch;
`+e.vertexShader.replace(`#include <uv_vertex>`,`
      #include <uv_vertex>
      float px=roofPatch.x+uv.x*48.;
      float py=roofPatch.y+(px-555.)*.079+(1.-uv.y)*49.;
      vMapUv=vec2(px/1920.,1.-py/838.);
      vEmissiveMapUv=vMapUv;
    `)},o}function s8(e){let t=e.playable?40:64,n=new K(84,t),r=n.attributes.uv.clone(),i=n.attributes.position;for(let t=0;t<i.count;t++){let n=i.getX(t),a=(e.playable?20:0)-i.getY(t);r.setXY(t,(n+16)/36,1-(a+4)/36)}n.setAttribute(`uv1`,r),l4(n,33.6,t/2.5,0,e.playable?0:-12.8);let a=d4(e,768,e=>{e.fillStyle=`#37495b`,e.fillRect(0,0,768,768),e.scale(768/36,768/36),e.translate(16,4),e.globalCompositeOperation=`lighter`;let t=Ey(56026),n=(n,r,i,a,o)=>{f4(e,n,r,a,a*1.6,i,o);for(let s=0;s<70;s++){let s=t(),c=1-s,l=(.125+t()*.46)*a;e.fillStyle=`rgba(`+i+`,`+c*c*o*.62+`)`,e.fillRect(n+(t()-.5)*a*(1+s)-l/2,r+s*a*3.1,l,.025+t()*.06)}};n(-2.2,2,`254,141,52`,2.2,.72),n(.57,2,`255,164,50`,2.1,.7),n(8.7,1,`255,141,51`,3.3,.73),n(-6.34,6.45,`255,142,38`,2,.76),n(3.6,4,`96,173,199`,3.4,.42),n(-1.3,9,`86,157,179`,5.7,.45);for(let[e,t,r]of[[-6.96,2.16,`162,88,189`],[-6.7,4.88,`85,199,176`],[1.85,6.35,`252,154,65`],[4,9.33,`56,175,186`],[11.84,2.83,`255,153,43`],[8.4,9.69,`172,91,178`]])n(e,t,r,1.26,.68)}),o=d4(e,512,t=>{t.fillStyle=`white`,t.fillRect(0,0,512,512),t.scale(512/36,512/36),t.translate(16,4);for(let[e,n,r,i]of[[0,0,8,2],[-.9,.8,2.5,1.15],[3.6,1.6,2.25,1.15],[-6.4,5,4,3.8],[-5,1.9,1.2,.6],[10.8,2.6,.6,.48],[7.2,1.5,.65,.52],[1.7,2.2,.62,.44],[1.75,1.2,.92,.6],[11.7,1.2,1,.6]])f4(t,e,n,r,i,`0,0,0`,.87);for(let n of e.queue.barriers)t.fillStyle=`#11111188`,t.fillRect(n.x-n.hx-.025,n.z-n.hz,2*n.hx+.05,2*n.hz+.07)}),s=e.material(`damp-pavers`,9545647,{...s4(e,`cobbles`,.75),roughness:.43,metalness:.09,roughnessMap:o4(e,`cobbles-arm`),aoMap:o,lightMap:a,lightMapIntensity:6.4});s.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      float edge=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);
      vec2 pos=vAoMapUv*vec2(36.,-36.)+vec2(-16.,32.);
      float sheen=edge*(1.-roughnessFactor)*ambientOcclusion;
      float away=max(abs(pos.x-2.)-.8,max(-pos.y*1.9,pos.y*.67));
      float taper=smoothstep(9.,17.,away);
      outgoingLight+=vec3(.029,.063,.085)*sheen;
      outgoingLight=mix(outgoingLight,vec3(.003,.009,.012),taper);
      #include <opaque_fragment>
    `)};let c=e.mesh(n,s,0,e.playable?-.015:-.045,e.playable?20:0);c.name=`forecourt-pavers`,c.rotation.x=-Math.PI/2,c.castShadow=!1}function c8(e,t,n){let r=Ey(2301+Math.round(n*31)),i=t!==`glass-2.42`,a=e.texture(384,384,e=>{e.fillStyle=`#0f2026`,e.fillRect(0,0,384,384),f4(e,180,227,292,260,i?`247,154,59`:`69,140,159`,.94);for(let t=0;t<33;t++){let n=t*12,r=e.createLinearGradient(n,0,n+12,0);r.addColorStop(0,`#1d151380`),r.addColorStop(.4,`#0e111220`),r.addColorStop(1,`#0c090580`),e.fillStyle=r,e.fillRect(n,0,12,384)}for(let t of[-1,1])e.save(),t===1&&(e.translate(384,0),e.scale(-1,1)),e.fillStyle=`#07141add`,e.beginPath(),e.moveTo(0,0),e.lineTo(163,0),e.bezierCurveTo(143,84,66,231,53,260),e.lineTo(104,384),e.lineTo(0,384),e.fill(),e.restore();for(let t of[84,286])e.fillStyle=`#211a18aa`,e.fillRect(0,t,384,5);for(let t=0;t<230;t++)e.fillStyle=`#badfe51a`,e.fillRect(r()*384,r()*384,1+r()*2,r()*19);let t=e.createLinearGradient(0,0,0,384);t.addColorStop(0,`#050b13f0`),t.addColorStop(.4,`#1c344322`),t.addColorStop(.85,`#00000000`),t.addColorStop(1,`#060e16cf`),e.fillStyle=t,e.fillRect(0,0,384,384)});return e.material(t,6911610,{map:a,roughness:.24,metalness:.3,emissiveMap:a,emissive:0xffffff,emissiveIntensity:1.04})}function l8(e){let t=Ey(19104),n=e.material(`rainwater-zinc`,9212819,{metalness:.39,roughness:.58}),r=e.material(`lamp-metal`,1451818),i=e.material(`ridge-ceramic`,6444107,{roughness:.82}),a=e.material(`sodium-glass`,0xffb051,{emissive:0xff9a32,emissiveIntensity:3}),o=e.material(`blue-glass`,7980734,{emissive:8834260,emissiveIntensity:1.05}),s=e.texture(96,96,e=>{f4(e,48,48,48,48,`255,255,255`,.24),f4(e,48,48,22,22,`255,255,255`,.49),f4(e,48,48,8,8,`255,255,255`,1)}),c=(t,n,r)=>{let i=new xs({map:s,color:n,opacity:r,transparent:!0,blending:2,depthWrite:!1,fog:!1});return e.materials.set(t,i),i},l=c(`amber-halo`,0xff933d,.69),u=c(`cold-halo`,9100249,.48);function d(t,n,r,i,a=l){e.mesh(e.geometry(`gleam`,()=>new K(1,1)),a,t,n,r).scale.setScalar(i)}for(let[e,t]of[[-2.28,.43],[.57,.43],[6.72,.8],[10.78,.8]])d(e,2.08,t,1.86);for(let[e,t,n]of[[-5,1.8,.32],[-5.7,2.1,.22],[1.7,2.2,.28],[7.2,1.5,.32],[10.8,2.6,.25],[-7,6,.22]])d(e,n*.69,t+1.09*n,2.9*n);for(let t=-6.55;t<6.65;t+=.32){let n=e.mesh(e.geometry(`ridge`,()=>new G(.13,.13,.34,12,1,!0,0,Math.PI)),i,t,7.57,-4.1);n.rotation.z=Math.PI/2}for(let t=-6.36;t<6.5;t+=1.1)e.box(.047,.19,.16,n,t,3.52,.34);for(let t of[-6.53,6.53])for(let r of[.5,1.75,3.07])e.box(.18,.04,.17,n,t,r,.43);let f=Math.atan2(4,4.35);for(let t of[-3.34,2.74]){let i=new U;i.position.set(t,5.91,-2.14),i.rotation.x=f-Math.PI/2,e.root.add(i),e.box(.61,.71,.075,n,0,0,0,i),e.box(.55,.65,.082,r,0,0,.01,i);for(let t of[-1,1])e.box(.236,.596,.026,e.material(`roof-glass`,5532025,{emissive:2374473}),t*.13,0,.059,i)}for(let[t,i]of[[-4.28,2.69],[2.42,1.11],[4.37,1.19]])e.box(i,.15,.25,r,t,2.91,.158),e.box(i,.036,.28,n,t,2.99,.16);let p=e.geometry(`small-bulb`,()=>new hf(.041,7,5));function m(n,i,s,c,f=!1){let m=e=>{let t=e/s;return[n[0]+(i[0]-n[0])*t,n[1]+(i[1]-n[1])*t-c*4*t*(1-t),n[2]+(i[2]-n[2])*t]};e.tube(Array.from({length:6},(e,t)=>m(t*s/5)),.014,r);for(let n=0;n<=s;n++){let[i,s,c]=m(n),h=.053+t()*.074;e.box(.026,h,.026,r,i,s-h/2,c),e.mesh(p,f?o:a,i,s-h,c),d(i,s-h,c+.065,.76,f?u:l)}}m([-6.43,3.4,.5],[-2.35,3.4,.5],12,.27),m([.56,3.4,.5],[6.48,3.4,.5],15,.41),m([6.6,2.92,.7],[10.91,2.92,.7],11,.27),m([-8.1,2.1,6.8],[-4.7,2.1,6.8],10,.24),m([4.34,2.25,7.48],[7.17,2.25,7.48],8,.13,!0);for(let t of[-1,1]){let i=8.75+t*2.08;e.box(.055,.18,6.35,r,i,.09,-2.85);for(let t of[-5.62,-3.18,-.84])e.box(.075,.24,.085,n,i,2.75,t);e.box(.07,.08,6.26,n,i,2.84,-2.8)}for(let t of[-.85,-3.95])e.box(4.21,.13,.095,r,8.75,2.81,t),e.box(1.24,.12,.23,n,8.75,2.71,t),e.box(1.14,.055,.17,a,8.75,2.63,t),d(8.75,2.57,t+.125,1.7);let h=new xs({map:e.texture(96,96,e=>f4(e,48,48,47,47,`0,0,0`,1)),transparent:!0,opacity:.91,depthWrite:!1});e.materials.set(`foot-contact`,h);for(let t of e.actors){let n=e.mesh(new K(1.52,1.16),h,0,.006,0,t.root);n.rotation.x=-Math.PI/2,n.castShadow=n.receiveShadow=!1}}function u8(e){let t=Ey(53596),n=e.material(`hedge`,7374726,{...s4(e,`grass`),roughness:1}),r=e.material(`fence`,5922137,{...s4(e,`plaster`),roughness:.88}),i=e.geometry(`bush`,()=>{let e=new hf(1,14,9),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=1+.088*Math.sin(t.getX(e)*19+t.getY(e)*23+t.getZ(e)*9);t.setXYZ(e,t.getX(e)*n,t.getY(e)*n,t.getZ(e)*n)}return e.computeVertexNormals(),e});for(let[a,o,s,c,l]of[[-11.3,-4,.05,1,18],[15,-4,.06,1,19],[-21,-7.2,1,0,26],[13,-7.2,1,0,11]]){let u=l-1;for(let u=0;u<l;u++){let l=a+s*u,d=o+c*u,f=e.mesh(i,n,l+t()*.49,.14,d+t()*.43);f.scale.set(.73+t()*.95,.74+t()*.94,.88+t()),f.rotation.y=6*t(),u%2==0&&e.box(.13,1.3,.14,r,l-c*.54,.64,d+s*.53)}for(let t of[.35,.96])e.box(s===1?u:.11,.11,c?u:.11,r,a+u*s*.5-c*.54,t,o+u*c*.5+s*.53).rotation.y=c?s:0}}function d8(e,t,n=1){let r=(r,i,a,o)=>({x:e+r*n,z:t+i*n,hx:a*n,hz:o*n,queue:!0});return{barriers:[r(.9,9,3.6,.055),r(-4.5,4.675,.055,4.325),r(4.5,4.675,.055,4.325),r(-3.1,.35,1.4,.055),r(3.1,.35,1.4,.055),r(.9,6.4,3.6,.055),r(-.9,4.2,3.6,.055),r(.9,2,3.6,.055)],route:[[-3.6,10.4],[-3.6,7.5],[-3.6,5.3],[3.6,5.3],[3.6,3.1],[-3.6,3.1],[-3.6,.95],[0,.95],[0,-.4]].map(([r,i])=>({x:e+r*n,z:t+i*n})),bounds:{minX:e-4.6*n,maxX:e+4.6*n,minZ:t+.25*n,maxZ:t+9.1*n},scale:n}}function f8(e,t,{rail:n,cap:r}){let i=t.scale,a=new Set;for(let o of t.barriers){let t=o.hx>o.hz,s=2*(t?o.hx:o.hz),c=Math.max(1,Math.ceil(s/(1.8*i)));for(let r of[.48,.93])e.box(t?s:.055*i,.055*i,t?.055*i:s,n,o.x,r*i,o.z);for(let l=0;l<=c;l++){let u=o.x+(t?-o.hx+s*l/c:0),d=o.z+(t?0:-o.hz+s*l/c),f=u.toFixed(3)+`,`+d.toFixed(3);a.has(f)||(a.add(f),e.mesh(new G(.038*i,.048*i,1.05*i,8),n,u,.525*i,d),e.box(.15*i,.035*i,.15*i,n,u,.02*i,d),e.box(.072*i,.035*i,.072*i,r,u,1.065*i,d))}}}function p8(e,t,n){let r=new U;r.position.set(t,0,n),r.rotation.y=.35,e.scene.add(r);let i=e.material(`television-wood`,4995886),a=e.material(`television-plastic`,2633259),o=e.material(`television-metal`,8226176);e.box(1.3,.09,.78,i,0,.8,0,r);for(let t of[-.5,.5])for(let n of[-.27,.27])e.box(.065,.68,.065,o,t,.42,n,r),e.sphere(.06,.06,.04,a,t,.07,n,r);e.box(1.25,.94,.65,i,0,1.31,0,r),e.box(1.09,.83,.035,a,-.04,1.34,.34,r);for(let t of[1.19,1.49])e.mesh(new G(.065,.065,.045,12),o,.55,t,.37,r).rotation.x=Math.PI/2;for(let t=0;t<6;t++)e.box(.08,.014,.025,a,.55,1.06+t*.035,.35,r);for(let t of[-1,1])e.link(new V(t*.1,1.8,0),new V(t*.43,2.24,0),.009,o,r);let s=new xs({map:e.texture(256,192,e=>{e.fillStyle=`#132927`,e.fillRect(0,0,256,192),e.strokeStyle=`#97ae96`,e.lineWidth=3,e.beginPath(),e.arc(128,87,46,.2,Math.PI*1.8),e.stroke(),e.fillStyle=`#d5bc83`;for(let t of[111,145])e.beginPath(),e.arc(t,81,4,0,Math.PI*2),e.fill();e.strokeStyle=`#d5bc83`,e.beginPath(),e.arc(128,91,19,.15,Math.PI-.15),e.stroke(),e.fillStyle=`#88a092`,e.font=`15px Georgia`,e.textAlign=`center`,e.fillText(`GRUSELHAUS`,128,163)})});return e.materials.set(`television-poster`,s),{root:r,poster:e.mesh(new K(1,.75),s,-.04,1.34,.363,r)}}function m8(e,t,n){let r=e.material(`pennywise-satin`,0xc3c1b6,{roughness:.78,map:e.texture(192,192,t=>{t.fillStyle=`#d5d0c3`,t.fillRect(0,0,192,192);for(let n=0;n<1800;n++)t.fillStyle=n%2?`#f5ead61b`:`#38342f21`,t.fillRect(e.rng()*192,e.rng()*192,1,1+e.rng()*4)})}),i=e.material(`pennywise-ruff`,0xd5ccba,{roughness:.95}),a=e.material(`pennywise-face-paint`,0xe7ded4,{roughness:.67}),o=e.material(`pennywise-eye-shadow`,3615020),s=e.material(`pennywise-mouth`,2562589),c=e.material(`pennywise-makeup`,0xa62b36),l=e.material(`pennywise-trim`,6893106),u=e.material(`pennywise-hair`,0xa43f20),d=e.material(`pennywise-hair-tips`,0xd5652f),f=e.material(`pennywise-iris`,0xd8a24d,{emissive:3678729,emissiveIntensity:.28}),p=e.material(`pennywise-boots`,4670280,{roughness:.59});e.cloth([[.3,.72],[.34,.82],[.275,.95],[.2,1.03],[.22,1.27],[.3,1.43],[.225,1.52],[.1,1.55]],r,n,15),e.cloth([[.202,.98],[.211,1],[.21,1.055],[.201,1.06]],l,n,0);for(let t of[1.5,1.555,1.604])e.cloth([[.085,t+.055],[.148,t+.027],[.239,t-.008],[.229,t-.033]],i,n,19),e.cloth([[.232,t-.014],[.242,t-.018],[.236,t-.027]],r,n,19);for(let t of[1.38,1.2,1.015])e.sphere(.044,.045,.039,c,0,t,t===1.015?.217:.255,n);e.sphere(.188,.238,.16,a,0,1.832,.027,n),e.sphere(.173,.15,.142,a,0,1.972,.014,n),e.sphere(.133,.088,.115,a,0,1.7,.049,n),e.sphere(.039,.042,.044,c,0,1.791,.18,n),e.sphere(.078,.024,.016,s,0,1.703,.158,n),e.tube([[-.128,1.728,.151],[-.059,1.693,.172],[0,1.688,.18],[.059,1.693,.172],[.128,1.728,.151]],.013,c,n);for(let t=0;t<6;t++)e.box(.015,.014,.009,i,(t-2.5)*.019,1.71,.175,n);let m=[];for(let h of[-1,1]){e.sphere(.07,.072,.062,a,h*.1,1.765,.114,n),e.sphere(.061,.035,.017,o,h*.075,1.865,.174,n),e.sphere(.028,.017,.013,a,h*.073,1.862,.188,n),e.sphere(.013,.014,.009,f,h*.071,1.861,.2,n),e.sphere(.005,.009,.006,s,h*.071,1.861,.207,n),e.tube([[h*.035,1.91,.179],[h*.071,1.925,.18],[h*.126,1.924,.152]],.012,o,n),e.tube([[h*.125,1.721,.157],[h*.134,1.789,.165],[h*.109,1.84,.182],[h*.091,1.89,.183],[h*.119,1.966,.148],[h*.129,2.025,.105]],.016,c,n),e.sphere(.115,.153,.127,u,h*.193,1.948,-.035,n);for(let t=0;t<6;t++){let r=t/5,i=1.844+r*.19,a=-.02-r*.092;e.branch([[h*.144,i,a],[h*.235,i+.055,a],[h*(.35-r*.04),i+.1,a-.03],[h*(.386-r*.07),i+.06,a-.064]],.058,t%2?d:u,n)}let g=new U;g.position.set(h*.262,1.435,0),n.add(g),e.cloth([[.086,-.27],[.101,-.231],[.145,-.12],[.142,-.037],[.1,.045],[.04,.082]],r,g,14),e.cloth([[.089,-.278],[.103,-.261],[.107,-.23],[.095,-.224]],l,g,0),e.cloth([[.059,-.514],[.092,-.46],[.071,-.41],[.089,-.372],[.065,-.336],[.087,-.29]],r,g,12),e.cloth([[.059,-.49],[.104,-.523],[.086,-.552],[.05,-.554]],i,g,15),e.sphere(.05,.074,.035,a,0,-.584,.019,g);for(let t=0;t<4;t++)e.sphere(.011,.042,.016,a,(t-1.5)*.02,-.64,.025,g);m.push({root:g,phase:h<0?Math.PI:0,leg:!1});let _=new U;_.position.set(h*.131,.81,0),t.add(_),e.cloth([[.077,-.355],[.096,-.31],[.129,-.188],[.116,-.053],[.103,.025]],r,_,14);let v=new U;v.position.y=-.354,_.add(v),e.cloth([[.054,-.288],[.082,-.236],[.067,-.183],[.088,-.131],[.072,-.075],[.079,.023]],r,v,12),e.cloth([[.062,-.25],[.102,-.285],[.085,-.308]],i,v,15),e.sphere(.079,.067,.144,p,0,-.383,.053,v),e.sphere(.037,.038,.033,c,0,-.345,.161,v),m.push({root:_,knee:v,phase:h<0?0:Math.PI,leg:!0})}return m}var h8=(e,t,n)=>new V(e,t,n);function g8(e){let t=e.material(`garden-wrought-iron`,1911082,{roughness:.65,metalness:.45}),n=e.material(`garden-pavilion-cloth`,0xb9c7bc,{side:2,roughness:.96}),r=e.material(`garden-pavilion-hem`,5467489,{roughness:.94}),i=e.material(`pavilion-lawn`,2966577,{roughness:1}),a=e.material(`pavilion-straw`,0xa48a58,{side:2,roughness:1}),o=e.material(`pumpkin-tablecloth`,0x9ca9a2,{roughness:.98}),s=e.material(`pumpkin-table-orange`,0xad622e,{roughness:.91}),c=e.material(`front-skeleton-bone`,0xa3a99a,{roughness:.95}),l=e.material(`front-skeleton-eye`,2699306,{roughness:.95}),u=e.material(`front-webbed-shrub`,4413755,{roughness:.96}),d=new K(1,1,26,12),f=d.attributes.position,p=-6.38,m=4.8,h=(e,t)=>h8(p+e*2.64,.4+2.42*Math.cos(e*Math.PI/2)+.18*(1-t*t),m+t*1.95);for(let e=0;e<f.count;e++){let t=h(f.getX(e)*2,f.getY(e)*2);f.setXYZ(e,t.x,t.y,t.z)}d.computeVertexNormals(),e.mesh(d,n),e.box(6.7,.07,6.15,i,p,.027,m);let g=[];for(let n of[-1,1]){let i=Array.from({length:11},(e,t)=>h(t/5-1,n).toArray());e.tube(i,.044,r);for(let i of[-1,1]){let a=h(i,n);e.link(h8(a.x,0,a.z),a,.035,t),e.link(a,h8(a.x+i*.36,.028,a.z+n*.35),.011,r),g.push({x:a.x,z:a.z,hx:.045,hz:.045})}}let _=-6.56,v=5.22;e.box(3.28,.095,.85,o,_,.85,v);for(let t of[-.42,.42])e.box(3.28,.23,.043,o,_,.76,v+t);for(let n of[-1.34,1.34])for(let r of[-.26,.26])e.link(h8(_+n*1.05,.05,v+r),h8(_+n,.83,v+r),.029,t);g.push({x:_,z:v,hx:1.64,hz:.43});for(let[t,n,r]of[[-1.24,.05,.18],[-.83,-.17,.145],[.49,.12,.17],[.91,-.06,.22],[1.28,.1,.132]]){for(let i=0;i<7;i++){let a=i/7*Math.PI*2;e.sphere(r*.57,r*.74,r*.57,s,_+t+Math.cos(a)*r*.35,.898+r*.72,v+n+Math.sin(a)*r*.35)}e.link(h8(_+t,.898+r*1.33,v+n),h8(_+t+.016,.898+r*1.65,v+n),r*.12,u)}for(let t=0;t<140;t++){let t=p+(e.rng()-.5)*5.3,n=m+(e.rng()-.5)*4.7;e.mesh(new K(.035,.22+e.rng()*.13),a,t,.069,n).rotation.set(-Math.PI/2,0,e.rng()*Math.PI)}let y=7.76,b=-9.2,x=-4.05;for(let n=0;n<=12;n++){let r=gn.lerp(b,x,n/12),i=n%3?.98:1.15;e.tube([[r,.08,y],[r+.024,.62,y],[r-.03,i,y]],.024,t),n%3==0&&e.mesh(new Tl(.043,.16,7),t,r-.03,i+.045,y)}for(let n of[.22,.91])e.link(h8(b,n,y),h8(x,n-.06,y),.028,t);g.push({x:-6.625,z:y,hx:2.5749999999999997,hz:.055}),e.tattered([b,.93,y],[-7.1499999999999995,.82,y],[-8.799999999999999,.19,7.92],[-6.829999999999999,.46,7.8],12),e.tattered([-6.08,.88,y],[x,.89,y],[-6.23,.33,7.87],[-4.34,.12,7.8999999999999995],14);for(let[t,n]of[[-8.37,7.27],[-4.33,7.21],[-2.2,3.27]])e.sphere(.48,.75,.41,u,t,.62,n),e.sphere(.35,.68,.34,u,t-.2,.59,n+.12),e.web(t-.1,.85,n+.47,.62),g.push({x:t,z:n,hx:.49,hz:.4});for(let[t,n,r]of[[-3.78,4.35,.2],[-1.95,6.1,-.38],[-7.62,6.86,.28]]){let i=new U;i.position.set(t,.04,n),i.rotation.y=r,e.root.add(i),e.sphere(.145,.146,.131,c,0,.16,0,i),e.sphere(.104,.068,.084,c,0,.071,.047,i);for(let t of[-1,1])e.sphere(.046,.037,.019,l,t*.057,.158,.121,i);e.sphere(.024,.031,.011,l,0,.106,.133,i)}let S=[{x:5.76,z:7.47},{x:9.77,z:4.9}];for(let{x:n,z:r}of S){e.tube([[n-1.43,0,r],[n-1.43,2.21,r],[n-1.13,2.57,r],[n,2.92,r],[n+1.14,2.57,r],[n+1.44,2.21,r],[n+1.44,0,r]],.032,t);for(let e of[-1.43,1.44])g.push({x:n+e,z:r,hx:.055,hz:.055});e.tattered([n-1.38,2.3,r],[n+.15,2.87,r],[n-1.27,2.04,r+.74],[n+.58,2.62,r+.62],15)}let C=e.texture(160,20,e=>{e.fillStyle=`#cecac0`,e.fillRect(0,0,160,20),e.fillStyle=`#a54443`;for(let t=-20;t<160;t+=32)e.beginPath(),e.moveTo(t,20),e.lineTo(t+14,0),e.lineTo(t+29,0),e.lineTo(t+15,20),e.fill()},[3,1]),w=e.material(`garden-striping`,0xffffff,{map:C,side:2,roughness:.93});return e.mesh(new K(3.6,.083),w,13.28,.85,6.43).rotation.y=Math.PI/2,{blockers:g,framing:[h8(b,0,y),h8(-9.02,2.86,6.75),h8(x,1.18,y)],details:{pavilion:1,pumpkinTable:1,webArches:S.length,webbedFence:1,decorativeSkulls:3}}}var X=(e,t,n)=>new V(e,t,n),_8=class{scene=new xi;camera=new dm(42,1,.1,180);pendingAssets=[];root=new U;materials=new Map;geometries=new Set;textures=new Set;cache=new Map;actors=[];time=0;storm=new o2;disposed=!1;constructor({playable:e=!1}={}){this.playable=e,this.lightMarkers=[],this.rng=Ey(8152026),this.scene.add(this.root),this.scene.background=new W(596773),this.scene.fog=new bi(1123116,.008),this.ambient=new Ep(0xb1d1e5,2633767,.48),e||this.scene.add(this.ambient);let t=this.moon=new vm(0xb7d8ed,.72);t.position.set(-11,18,8),t.castShadow=!0,t.shadow.autoUpdate=!1,t.shadow.needsUpdate=!0,t.shadow.mapSize.set(1024,1024),Object.assign(t.shadow.camera,{left:-17,right:17,top:15,bottom:-14,near:1,far:65}),t.shadow.bias=-5e-4,t.shadow.normalBias=.035,t.target.position.set(0,0,2),e||this.scene.add(t,t.target);let n=new vm(0xffce96,.39);n.position.set(9,8,15),e||this.scene.add(n);let r=new pm(0x9fcddd,104,24,1.16,.85,1.6);r.position.set(1,7,15),r.target.position.set(0,1,9),e||this.scene.add(r,r.target),this.lightning=new vm(0xc8e6ff,0),this.lightning.position.set(-7,16,10),e||this.scene.add(this.lightning),this.house(),this.queue=d8(8.75,.4,1),f8(this,this.queue,{rail:this.material(`queue-rail`,1977392,{metalness:.45}),cap:this.material(`queue-cap`,0xa8804a,{emissive:4797213,emissiveIntensity:.35})}),this.garden(),this.frontDisplay=g8(this),this.houseDetails.frontDisplay=this.frontDisplay.details,this.indirect(),this.visitor(`nun`),this.visitor(`clown`),l8(this),u8(this),this.sky=i8(this),a8(this),this.merge(this.root,!0);for(let e of this.actors)e.root.traverse(e=>e.castShadow=!1);for(let e of this.root.children)(e.material?.transparent||e.material===this.materials.get(`damp-pavers`))&&(e.castShadow=!1);this.houseDetails.finish=`Albersdorf-1.18`,this.modelSignature=this.signature(),this.tick(0,{reducedMotion:e}),this.scene.updateMatrixWorld(!0),this.framing=[];for(let e of[-6.8,6.8]){this.framing.push(X(e,7.8,-4.1));for(let t of[-8.5,.4])this.framing.push(X(e,0,t),X(e,3.7,t))}for(let e of[6.4,11.5])for(let t of[-6.3,.7])this.framing.push(X(e,0,t),X(e,3.3,t));for(let e of[this.queue.bounds.minX,this.queue.bounds.maxX])for(let t of[this.queue.bounds.minZ,this.queue.bounds.maxZ])this.framing.push(X(e,0,t),X(e,.6,t));for(let e of this.actors)for(let t=0;t<32;t++){let n=e.path.getPointAt(t/32);for(let e of[-.4,.4])for(let t of[0,2.3])this.framing.push(n.clone().add(X(e,t,.35)))}this.framing.push(...this.frontDisplay.framing)}material(e,t,n={}){if(this.materials.has(e))return this.materials.get(e);let r=new tp({color:t,roughness:.82,...n});return this.materials.set(e,r),r}texture(t,n,r,i=null){let a=document.createElement(`canvas`);a.width=t,a.height=n,r(a.getContext(`2d`));let o=new yl(a);return o.colorSpace=ft,o.anisotropy=4,i&&(o.wrapS=o.wrapT=e,o.repeat.set(...i)),this.textures.add(o),o}geometry(e,t){if(!this.cache.has(e)){let n=t();this.geometries.add(n),this.cache.set(e,n)}return this.cache.get(e)}mesh(e,t,n=0,r=0,i=0,a=this.root){this.geometries.add(e);let o=new oc(e,t);return o.position.set(n,r,i),o.castShadow=!0,o.receiveShadow=!0,a.add(o),o}box(e,t,n,r,i,a,o,s){let c=r.userData.metres,l=this.geometry(`box`+[e,t,n,c||0],()=>{let r=new Cl(e,t,n);return c?u4(r,c):r});return this.mesh(l,r,i,a,o,s)}sphere(e,t,n,r,i,a,o,s){let c=this.mesh(this.geometry(`sphere`+(e<.12?`s`:e<.3?`m`:`l`),()=>new hf(1,e<.12?12:e<.3?18:24,e<.12?9:e<.3?12:16)),r,i,a,o,s);return c.scale.set(e,t,n),c}link(e,t,n,r,i=this.root){let a=this.mesh(this.geometry(`cylinder`+n+`:`+e.distanceTo(t).toFixed(4),()=>new G(n*.88,n,e.distanceTo(t),10)),r,0,0,0,i);return a.position.copy(e).add(t).multiplyScalar(.5),a.quaternion.setFromUnitVectors(X(0,1,0),t.clone().sub(e).normalize()),a}tube(e,t,n,r=this.root){return this.mesh(new _f(new lu(e.map(e=>X(...e))),Math.max(12,e.length*5),t,6,!1),n,0,0,0,r)}branch(e,t,n,r){let i=new lu(e.map(e=>X(...e))),a=new _f(i,30,t,7,!1),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=Math.floor(e/8)/30,n=i.getPointAt(t),r=X(o.getX(e),o.getY(e),o.getZ(e)).sub(n).multiplyScalar(Math.max(.06,1-t*.96)).add(n);o.setXYZ(e,r.x,r.y,r.z)}return a.computeVertexNormals(),this.mesh(a,n,0,0,0,r)}cloth(e,t,n,r=22){let i=new ff(e.map(e=>new B(...e)),48),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=a.getX(e),n=a.getZ(e),i=a.getY(e),o=1+.047*Math.sin(Math.atan2(n,t)*r);a.setXYZ(e,t*o,i,n*o)}return i.computeVertexNormals(),this.mesh(i,t,0,0,0,n)}merge(e,t=!1){if(!t)for(let t of[...e.children])t instanceof U&&this.merge(t);e.updateMatrixWorld(!0);let n=new Map,r=[],i=e=>{if(!(e instanceof oc)||e.isInstancedMesh||Array.isArray(e.material))return;let i=t?e.matrixWorld:e.matrix,a=e.geometry.clone().applyMatrix4(i),o=n.get(e.material)||[];o.push(a),n.set(e.material,o),r.push(e)};if(t)e.traverse(i);else for(let t of e.children)t.updateMatrix(),i(t);for(let e of r)e.removeFromParent();for(let[t,r]of n){let n=l3(r,!1);for(let e of r)e.dispose();n&&this.mesh(n,t,0,0,0,e)}}house(){let e=this.material(`white-brick`,0xfffdf7,{...s4(this,`brick`,.66),roughness:.88});e.userData.metres=2.36;let t=this.material(`painted-eaves`,0xb7c0b9),n=this.material(`window-frames`,1055261,{roughness:.47,metalness:.18}),r=this.material(`steps`,0xbdcbc9,{...s4(this,`cement`,.55),roughness:.75}),i=this.material(`roof-base`,2698283);r.userData.metres=2.6,this.box(12.6,3.55,8.2,e,0,1.775,-4.1),this.box(12.7,.28,8.3,this.material(`foundation`,3423806),0,.14,-4.1);let a=new Cu;a.moveTo(-4.1,3.55),a.lineTo(4.1,3.55),a.lineTo(0,7.55),a.closePath();for(let t of[-6.3,6.3]){let n=new pf(a),r=this.mesh(n,e,t,0,-4.1);r.rotation.y=Math.PI/2,e.side=2}let o=Math.atan2(4,4.35),s=Math.hypot(4,4.35);for(let e of[!1,!0]){let t=this.box(13.45,.09,s+.2,i,0,5.38,e?-6.275:-1.925);t.rotation.x=e?-o:o}let c=[],l=[],u=[];for(let e=0;e<3;e++)for(let t=0;t<9;t++){let n=(t/8-.5)*.37,r=[0,-.045,-.42][e];c.push(n,.053*Math.cos(t/8*Math.PI*2)+[.026,0,-.004][e],r),l.push(t/8,-r/.42)}for(let e=0;e<2;e++)for(let t=0;t<8;t++){let n=e*9+t;u.push(n,n+1,n+9,n+1,n+9+1,n+9)}let d=new go;d.setAttribute(`position`,new ro(c,3)),d.setAttribute(`uv`,new ro(l,2)),d.setIndex(u),d.computeVertexNormals(),this.geometries.add(d);let f=new vc(d,o8(this,d,1184),1184),p=new fi,m=0;for(let e of[!1,!0])for(let t=0;t<16;t++)for(let n=0;n<37;n++){let r=s/15.9*t;p.position.set((n-18)*.36,3.55+r*Math.sin(o)+(this.rng()-.5)*.013,e?-8.45+r*Math.cos(o):.25-r*Math.cos(o)),p.rotation.set(o,e?Math.PI:0,0,`YXZ`),p.updateMatrix(),f.setMatrixAt(m,p.matrix),f.setColorAt(m++,new W().setRGB(.72+this.rng()*.24,.69+this.rng()*.24,.63+this.rng()*.23))}f.castShadow=f.receiveShadow=!0,f.name=`individual-weathered-roof-tiles`,this.scene.add(f),this.box(13.5,.16,.13,t,0,3.53,.32),this.box(13.5,.12,.13,t,0,3.53,-8.5);for(let e of[-6.46,6.46])this.link(X(e,3.52,.32),X(e,7.64,-4.1),.065,t),this.link(X(e,7.64,-4.1),X(e,3.52,-8.5),.065,t),this.tube([[e,3.47,.36],[e+.07,3.29,.43],[e+.07,.28,.43]],.065,t);let h=this.material(`chimney`,4540743,{roughness:.94});this.box(.75,1.4,.78,h,-3.6,7.15,-5.1),this.box(.93,.15,.96,n,-3.6,7.87,-5.1),this.window(-4.28,1.93,2.42,1.72,n,t),this.window(2.42,1.98,.83,1.57,n,t),this.window(4.37,1.98,.92,1.57,n,t),this.box(2.48,2.76,.11,n,-.9,1.4,.08),this.box(1.02,2.53,.08,this.material(`door`,1910825,{roughness:.46}),-.52,1.27,.17),this.box(.8,1.28,.025,this.material(`door-glass`,1518386,{roughness:.23,metalness:.2}),-.52,1.72,.22),this.box(.035,.22,.07,this.material(`handle`,0xb2b4a1,{metalness:.8,roughness:.26}),-.15,1.2,.27);for(let e=0;e<3;e++)this.box(2.55,.14,1.25-e*.18,r,-.9,.07+e*.14,.55-e*.12);for(let e of[-2.28,.57])this.lantern(e,2.08,.24);this.box(.55,.65,.16,n,1.28,1.2,.14),this.box(.37,.02,.2,t,1.28,1.43,.22),this.tattered([-2.2,2.85,.35],[.4,2.85,.35],[-2.8,2.12,3.2],[1,2.12,3.2],27),this.tattered([-2.2,2.8,.33],[-2.8,2.12,3.2],[-1.85,.55,.55],[-2.8,.4,3.2],14),this.tattered([.4,2.8,.33],[1,2.12,3.2],[.6,.5,.5],[1,.4,3.2],14);for(let e of[-2.8,1])this.link(X(e,0,3.2),X(e,2.12,3.2),.027,n);this.web(-4.2,2.05,.17,1.05),this.web(4.37,2.35,.17,.62);let g=this.texture(256,512,e=>{e.fillStyle=`#182021`,e.fillRect(0,0,256,512),e.strokeStyle=`#9f785c`,e.lineWidth=7,e.strokeRect(10,10,236,492),e.textAlign=`center`,e.fillStyle=`#e5c4a0`,e.font=`bold 30px Georgia`,e.fillText(`GRUSEL`,128,125),e.fillText(`HAUS`,128,164),e.font=`20px Georgia`,e.fillText(`ALBERSDORF`,128,220),e.strokeStyle=`#9f785c`,e.beginPath(),e.arc(128,345,62,0,Math.PI*2),e.stroke(),e.fillStyle=`#b57342`,e.font=`72px Georgia`,e.fillText(`☾`,128,370)}),_=this.material(`front-sign`,0xffffff,{map:g});this.box(.96,2.1,.08,_,-5.73,1.1,.45),this.bench(3.55,1.55,t,n);let v=8.75;this.box(.24,2.95,6.5,e,6.5,1.475,-2.9),this.box(.24,2.95,6.5,e,11,1.475,-2.9),this.box(4.75,.2,6.8,n,v,3.02,-2.8);for(let t of[-1,1])this.box(1.1,2.9,.15,e,v+t*1.7,1.45,-6.1);this.box(2.3,.4,.15,e,v,2.7,-6.1),this.box(4.45,.38,.28,e,v,2.69,.36),this.box(.38,2.5,.3,n,6.73,1.25,.4),this.box(.38,2.5,.3,n,10.77,1.25,.4);let y=this.garageDoor=new U;y.name=`garage-shutter`,y.position.set(v,2.42,.42),y.scale.y=.001,this.scene.add(y);let b=this.material(`garage-shutter`,6714737,{roughness:.6,metalness:.25});this.box(3.7,2.42,.07,b,0,1.21,0,y);for(let e=0;e<16;e++)this.box(3.68,.016,.018,n,0,.075+e*.15,.045,y);this.merge(y);let x=this.material(`garage-slab`,0xb3b4a9,{...s4(this,`cement`,.9),roughness:.59});x.userData.metres=2.45,this.box(4.4,.04,6.4,x,v,.025,-2.8),this.lantern(6.720000000000001,2.08,.6),this.lantern(10.78,2.08,.6);let S=new hm(0xd38c56,22,9,1.7);S.position.set(v,2.35,-1.7),this.playable||this.scene.add(S),this.television=p8(this,7.4,-2.2),this.houseDetails={television:!0,model:`albersdorf-shared-3d`,whiteBrick:!0,pitchedRoof:!0,roofTiles:m,windows:3,webCanopies:3,garageSide:`right`}}window(e,t,n,r,i,a){this.box(n+.22,r+.22,.15,i,e,t,.13);let o=c8(this,`glass-`+e,n);this.box(n,r,.035,o,e,t,.225),this.box(.065,r,.06,i,e,t,.265),this.box(n+.3,.09,.35,a,e,t-r/2-.14,.18)}lantern(e,t,n){let r=this.material(`lamp-metal`,1451818,{roughness:.43,metalness:.55}),i=this.material(`lamp-glass`,0xd6ac6c,{emissive:0xffbd70,emissiveIntensity:1.9,roughness:.25});this.box(.18,.45,.17,r,e,t,n),this.box(.13,.3,.2,i,e,t,n+.03),this.box(.22,.045,.23,r,e,t+.23,n+.02),this.box(.21,.045,.22,r,e,t-.23,n+.02);let a=new hm(0xffc28a,8,4,1.7);a.position.set(e,t,n+.28),this.playable||this.scene.add(a),this.lightMarkers.push({x:e,y:t,z:n+.28,tx:e,ty:1.9,tz:n-.2,color:0xffc28a,power:28,exterior:!0})}bench(e,t,n,r){for(let r=0;r<5;r++)this.box(2.3,.085,.09,n,e,.52,t+r*.105),this.box(2.3,.09,.075,n,e,.83+r*.115,t-.07);for(let n of[-1,1])this.link(X(e+n*.87,.05,t+.36),X(e+n*.87,.5,t+.18),.045,r),this.link(X(e+n*.87,.05,t-.07),X(e+n*.87,1.3,t-.07),.045,r),this.box(.1,.07,.63,r,e+n*1.03,.82,t+.12)}tattered(e,t,n,r,i){let a=new Cu;a.moveTo(0,0),a.lineTo(1,0),a.lineTo(1,1),a.lineTo(0,1),a.closePath();for(let e=0;e<i;e++){let t=Math.ceil(i/6),n=(e%6+.5)/6,r=(Math.floor(e/6)+.5)/t,o=new Su;o.absellipse(n,r,.035+this.rng()*.025,.045+this.rng()*.025,0,Math.PI*2,!0,this.rng()*Math.PI),a.holes.push(o)}let o=new pf(a,12),s=o.attributes.position,c=X(...e),l=X(...t),u=X(...n),d=X(...r);for(let e=0;e<s.count;e++){let t=s.getX(e),n=s.getY(e),r=c.clone().lerp(l,t).lerp(u.clone().lerp(d,t),n);r.y-=Math.sin(t*Math.PI)*Math.sin(n*Math.PI)*.17,s.setXYZ(e,r.x,r.y,r.z)}o.computeVertexNormals(),this.mesh(o,this.material(`stretched-cobweb-fabric`,0xe8ece6,{...s4(this,`plaster`),side:2,transparent:!0,opacity:.73,depthWrite:!1,roughness:.98}))}web(e,t,n,r){let i=[];for(let a=0;a<10;a++){let o=a/10*Math.PI*2;i.push(X(e,t,n),X(e+Math.cos(o)*r,t+Math.sin(o)*r,n));for(let s=1;s<=5;s++){let c=(a+1)/10*Math.PI*2,l=r*s/5;i.push(X(e+Math.cos(o)*l,t+Math.sin(o)*l,n),X(e+Math.cos(c)*l,t+Math.sin(c)*l,n))}}let a=new go().setFromPoints(i);this.geometries.add(a);let o=this.materials.get(`web-lines`);o||(o=new Tc({color:0xb6ccc5,transparent:!0,opacity:.33}),this.materials.set(`web-lines`,o)),this.scene.add(new ul(a,o))}garden(){s8(this);let e=this.material(`garden-grass`,6982761,{...s4(this,`grass`),roughness:1}),t=this.material(`garden-soil`,3358258);for(let n of[-1,1])this.box(3,.09,10,e,n===-1?-8.9:14,.01,4.1),this.box(.16,.18,12,t,n===-1?-7.3:12.4,.06,4.1);e.userData.metres=2.8;let n=this.material(`pumpkin-stems`,6120259),r=this.material(`pumpkin-ribs`,0xcd6921,{roughness:.67,emissive:0x9e3608,emissiveIntensity:.23}),i=this.material(`pumpkin-cuts`,0xe8a04f,{emissive:0xf38f26,emissiveIntensity:.75});for(let[e,t,a]of[[-5,1.8,.32],[-5.7,2.1,.22],[1.7,2.2,.28],[7.2,1.5,.32],[10.8,2.6,.25],[-7,6,.22]]){let o=new U;o.position.set(e,0,t),this.root.add(o);for(let e=0;e<9;e++){let t=e/9*Math.PI*2;this.sphere(a*.45,a*.74,a*.45,r,Math.sin(t)*a*.58,a*.72,Math.cos(t)*a*.58,o)}this.link(X(0,a*1.3,0),X(.04,a*1.72,0),a*.09,n,o);for(let e of[-1,1]){let t=this.box(a*.17,a*.12,.02,i,e*a*.3,a*.87,a*1.013,o);t.rotation.z=e*.3}this.box(a*.6,a*.085,.025,i,0,a*.5,a*1.01,o)}let a=this.material(`planter-stone`,4543315),o=this.material(`dry-leaves`,7559992,{side:2});for(let[t,n]of[[-6.8,1.1],[1.75,1.2],[11.7,1.2]]){this.box(.7,.47,.7,a,t,.23,n);for(let r=0;r<10;r++){let i=r/10*Math.PI*2;this.link(X(t,.4,n),X(t+Math.sin(i)*.36,.63+this.rng()*.25,n+Math.cos(i)*.36),.022,e)}}for(let e=0;e<80;e++){let e=this.rng()*21-8,t=this.rng()*14+1;Math.abs(e)<4&&t>5||this.mesh(new K(.09,.15),o,e,.005,t).rotation.set(-Math.PI/2,0,this.rng()*6)}let s=new xs({map:this.texture(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`#83aab83b`),t.addColorStop(.45,`#83aab81b`),t.addColorStop(1,`#83aab800`),e.fillStyle=t,e.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1,opacity:.24});this.materials.set(`low-mist`,s);for(let e=0;e<4;e++){let t=this.mesh(new K(13,2.5),s,-7+e*5,1,3+e*2);t.castShadow=t.receiveShadow=!1}}indirect(){let e=this.material(`hidden-lamp-housings`,1780785),t=this.material(`glimmer-lenses`,8231573,{emissive:8231573,emissiveIntensity:.75});for(let[n,r,i,a,o,s]of[[-4.5,1.1,9271716,-4.5,2.35,.2],[3.3,2.3,9149326,3.3,1.85,.1],[7.2,1.8,8099496,8.5,2.7,.3],[-1.2,2.4,8235420,-1.2,2.6,.6],[4.4,1.3,0xac967d,4.4,2.3,.17]]){this.box(.2,.13,.2,e,n,.065,r),this.box(.13,.035,.13,t,n,.15,r);let c=new pm(i,42,8,1,1,1.6);c.position.set(n,.17,r),c.target.position.set(a,o,s),this.playable||this.scene.add(c,c.target),this.lightMarkers.push({x:n,y:.17,z:r,tx:a,ty:o,tz:s,color:i,power:42,exterior:!0,primary:[-4.5,7.2,-1.2,4.4].includes(n)})}let n=this.texture(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`#ffffff8a`),t.addColorStop(.4,`#ffffff32`),t.addColorStop(1,`#ffffff00`),e.fillStyle=t,e.fillRect(0,0,128,128)}),r=(e,t,r)=>{let i=new xs({color:t,map:n,transparent:!0,opacity:r,depthWrite:!1,blending:2});return this.materials.set(e,i),i},i=(e,t,n,r)=>{let i=this.mesh(new K(r,r),e,t,.005,n);i.rotation.x=-Math.PI/2,i.castShadow=i.receiveShadow=!1},a=r(`forecourt-floor-glimmers`,0x9cc0bc,.16);for(let e of[-5.7,5.7])for(let t of[4,8,12])i(a,e,t,3.2);let o=[0xbb87cd,8244416,0xe7ac71].map(e=>({color:e,light:this.material(`garden-lens-`+e,e,{emissive:e,emissiveIntensity:.9,roughness:.36}),reflection:r(`garden-glow-`+e,e,.62)})),s=[[-6.96,2.16,0],[-6.7,4.88,1],[1.85,6.35,2],[4,9.33,1],[11.84,2.83,2],[8.4,9.69,0]];this.houseDetails.gardenLights=s.map(([t,n,r])=>{let{color:a,light:s,reflection:c}=o[r];return this.box(.18,.085,.18,e,t,.043,n),this.box(.126,.021,.126,s,t,.091,n),i(c,t,n,2.35),{x:t,z:n,color:a}})}visitor(e){let t=new U,n=new U;t.name=e===`nun`?`forecourt-nun`:`forecourt-pennywise`,t.add(n),this.scene.add(t);let r=e===`nun`?this.buildNun(t,n):m8(this,t,n);this.merge(t);let i=new lu((e===`nun`?[[-3.4,7],[-.8,10.8],[3.1,9.3],[3.2,6.8],[1.3,5.8],[-2.6,5.8]]:[[3,11],[1.7,7.5],[-4.7,9.2],[-5.4,12.1],[-.5,13],[2.7,12.5]]).map(([e,t])=>X(e,0,t)),!0,`catmullrom`,.2);this.actors.push({kind:e,root:t,body:n,rig:r,path:i,length:i.getLength(),speed:e===`nun`?.43:.57,phase:e===`nun`?.08:.9})}buildNun(e,t){let n=[],r=this.material(`habit-cloth`,1383200,{roughness:.96}),i=this.material(`aged-cotton`,0xb6b9ad,{roughness:.97}),a=this.material(`nun-skin`,0xb3baac,{roughness:.6}),o=this.material(`deep-face-shadows`,1778470),s=this.material(`worn-shoes`,2042155,{roughness:.52}),c=this.material(`dull-amber-eyes`,0xafa77a,{roughness:.3});this.cloth([[.36,.1],[.39,.16],[.34,.53],[.26,1.08],[.27,1.42],[.17,1.58],[0,1.6]],r,t,24),this.cloth([[.28,1.31],[.32,1.42],[.23,1.61],[.12,1.71],[0,1.72]],i,t,18),this.sphere(.255,.32,.23,r,0,1.88,-.055,t),this.sphere(.205,.265,.124,i,0,1.865,.092,t),this.sphere(.155,.218,.11,a,0,1.85,.17,t);let l=this.cloth([[.35,1.2],[.32,1.49],[.25,1.93],[.15,2.16],[0,2.18]],r,t,18);l.scale.z=.58,l.position.z=-.2,this.tube([[-.16,1.99,.16],[-.08,2.055,.16],[.08,2.055,.16],[.16,1.99,.16]],.024,i,t);for(let e=0;e<17;e++){let n=e/16*Math.PI;this.sphere(.015,.018,.015,this.material(`rosary-beads`,6973010),Math.cos(n)*.13,1.45-Math.sin(n)*.32,.245,t)}this.box(.025,.19,.025,i,0,1.04,.26,t),this.box(.11,.025,.025,i,0,1.09,.26,t);for(let i of[-1,1]){this.sphere(.048,.028,.018,o,i*.064,1.874,.265,t),this.sphere(.016,.017,.009,c,i*.062,1.872,.283,t),this.sphere(.006,.011,.006,o,i*.062,1.872,.291,t),this.tube([[i*.025,1.94,.24],[i*.07,1.926,.252],[i*.12,1.95,.212]],.012,r,t);let l=new U;l.position.set(i*.265,1.41,0),t.add(l),this.link(X(0,0,0),X(i*.06,-.31,.01),.083,r,l),this.link(X(i*.06,-.3,.01),X(i*.065,-.57,.065),.055,r,l),this.sphere(.052,.084,.032,a,i*.065,-.61,.07,l);for(let e=0;e<4;e++)this.link(X(i*.065+(e-1.5)*.02,-.64,.075),X(i*.065+(e-1.5)*.02,-.715+Math.abs(e-1.5)*.012,.085),.009,a,l);n.push({root:l,phase:i<0?Math.PI:0,leg:!1});let u=new U;u.position.set(i*.13,.81,0),e.add(u),this.link(X(0,0,0),X(0,-.36,0),.065,r,u);let d=new U;d.position.set(0,-.36,0),u.add(d),this.link(X(0,0,0),X(0,-.36,0),.05,r,d),this.sphere(.08,.07,.14,s,0,-.38,.06,d),n.push({root:u,knee:d,phase:i<0?0:Math.PI,leg:!0})}this.sphere(.024,.043,.039,a,0,1.81,.275,t);let u=.267;this.sphere(.068,.025,.012,o,0,1.712,u,t),this.tube([[-.082,1.748,u],[0,1.683,.279],[.082,1.748,u]],.013,this.material(`nun-lips`,6974307),t);for(let e=0;e<6;e++)this.box(.014,.014,.013,i,(e-2.5)*.017,1.721,.28200000000000003,t);return n}signature(){let e=0x811c9dc5,t=0,n=t=>{e=Math.imul(e^(Math.round(t*1e4)|0),16777619)>>>0};return this.root.traverse(e=>{if(!e.isMesh||e.material===this.materials.get(`damp-pavers`))return;t++;let r=e.geometry.attributes.position.array;n(r.length);for(let e=0;e<r.length;e+=Math.max(1,Math.floor(r.length/97)))n(r[e]);for(let t of e.matrix.elements)n(t);n(e.material.color.getHex())}),{hash:e.toString(16),batches:t,roofTiles:this.houseDetails.roofTiles}}resize(e,t){let n=this.camera;n.aspect=e/t,n.clearViewOffset(),n.updateProjectionMatrix();let r=t<540&&e>t,i=t>e,a=X(2,2.7,2.1),o=X(i?.08:.135,.122,1).normalize(),s=i?.79:.81,c=r?-.68:Math.max(-.49,Math.min(-.1,465/t-1)),l=r?1.12:1.9,u=r?-.413:0,d=15,f=0,p=0;n.fov=i?54:39,n.updateProjectionMatrix();let m=X(0,0,0);for(;d<112;d+=.2){n.position.copy(a).addScaledVector(o,d),n.lookAt(a),n.updateMatrixWorld();let e=2,t=-2,r=2,i=-2;for(let a of this.framing)m.copy(a).project(n),e=Math.min(m.x,e),t=Math.max(m.x,t),r=Math.min(m.y,r),i=Math.max(m.y,i);if(!(t-e>l||i-r>s-c)){f=((e+t)/2-u)/2,p=((s+c)/2-(i+r)/2)/2;break}}n.setViewOffset(e,t,e*f,t*p,e,t),this.sky.moon.value.set(r?-.73:i?.4:.49,i?.599:.726,.5).unproject(n).sub(n.position).normalize(),this.frame={width:e,height:t,distance:d,portrait:i,compact:r,offset:p}}tick(e,t){let n=this.storm.update(e,!this.playable&&!t.reducedMotion);this.lightning.intensity=this.storm.brightness*4.5,this.sky.flash.value=this.storm.brightness,this.scene.background.setHex(596773).lerp(new W(6522773),this.storm.brightness*.6),this.scene.fog.color.copy(this.scene.background),t.reducedMotion||(this.time+=e);for(let e of this.actors){let n=(e.phase+this.time*e.speed/e.length)%1,r=e.path.getPointAt(n),i=e.path.getTangentAt(n);e.root.position.copy(r),e.root.rotation.y=Math.atan2(i.x,i.z);let a=this.time*e.speed*7.5;if(!t.reducedMotion){e.body.position.y=Math.cos(a*2)*.012;for(let t of e.rig){let e=Math.sin(a+t.phase);t.root.rotation.x=e*(t.leg?.25:.19),t.knee&&(t.knee.rotation.x=Math.max(0,-e)*.27)}}}return n}snapshot(e=this.camera,t=null){let n=n=>{let r=n.clone();t&&(r.x+=t.x,r.z+=t.z);let i=r.project(e);return{x:i.x,y:i.y,z:i.z}};return{ready:this.ready!==!1,surfaceMaps:c4(this),modelSignature:this.modelSignature,time:this.time,storm:{elapsed:this.storm.elapsed,next:this.storm.next,count:this.storm.count,brightness:this.storm.brightness},lighting:{ambient:this.ambient.intensity,moon:this.moon.intensity,lightning:this.lightning.intensity},house:this.houseDetails,houseCorners:[X(-6.7,7.8,-4.1),X(6.7,7.8,-4.1),X(-6.4,0,.3),X(11.25,3.15,.4)].map(n),queue:this.queue.bounds,frame:this.frame,actors:this.actors.map(e=>({kind:e.kind,model:e.root.name,position:e.root.position.toArray(),yaw:e.root.rotation.y,limbs:e.rig.map(e=>e.root.rotation.x)})),roof:[X(-6.7,7.7,-4.1),X(6.7,7.7,-4.1)].map(n),garage:n(X(11.5,3.15,.4)),entrance:n(X(8.75,1.55,.4)),framing:this.framing.map(n),foreground:this.actors.flatMap(e=>[e.root.position.clone(),e.root.position.clone().add(X(0,2.3,0))]).map(n),resources:{geometries:this.geometries.size,materials:this.materials.size,textures:this.textures.size},disposed:this.disposed}}dispose(){if(!this.disposed){this.disposed=!0,this.scene.traverse(e=>{e.isInstancedMesh&&e.dispose()});for(let e of this.scene.children)e.shadow&&e.shadow.dispose();for(let e of this.geometries)e.dispose();for(let e of this.materials.values())e.dispose();for(let e of this.textures)e.dispose();this.scene.clear(),this.maps?.clear(),this.geometries.clear(),this.materials.clear(),this.textures.clear(),this.cache.clear(),this.actors.length=0}}},v8=12e3,y8=8e3,b8=3800,x8=class{video=null;ready=!1;failed=!1;active=!1;blocked=!1;loading=!1;suspended=!0;disposed=!1;entries=0;recoveries=0;retries=0;lastTime=0;lastProgress=0;frame=-1;objectURL=null;playRequest=null;constructor(e,t,n){if(this.mode=e.mode,this.display=t,this.clip=n,this.poster=t.poster,this.mode===`adult`){let n=this.video=document.createElement(`video`);this.lifetime=new AbortController;let r=[[this.clip.video,`video/mp4; codecs="avc1.4D401E"`],[this.clip.webm,`video/webm; codecs="vp9"`]];this.paths=r.filter(([e,t])=>e&&n.canPlayType(t)).map(([e])=>e),this.paths.length||(this.paths=r.map(([e])=>e).filter(Boolean)),n.muted=!0,n.defaultMuted=!0,n.playsInline=!0,n.setAttribute(`webkit-playsinline`,``),n.preload=`auto`,n.loop=!0,n.disablePictureInPicture=!0,n.setAttribute(`disableRemotePlayback`,``),Object.assign(n.style,{position:`fixed`,width:`2px`,height:`2px`,left:`0`,bottom:`0`,opacity:`.01`,pointerEvents:`none`}),n.setAttribute(`aria-hidden`,`true`),document.body.append(n);let i=document.createElement(`canvas`);i.width=this.clip.width,i.height=this.clip.height,this.frameContext=i.getContext(`2d`,{alpha:!1});let a=this.texture=new yl(i);a.generateMipmaps=!1,a.minFilter=o,a.colorSpace=ft,e.textures.add(a);let s=new xs({map:a,toneMapped:!1});e.materials.set(t.name+`-film`,s),this.screen=e.mesh(new K(t.width,t.height),s,0,0,0,t.root),this.screen.position.copy(this.poster.position),this.screen.position.z+=.004,this.screen.visible=!1,e.pendingAssets.push(Promise.resolve().then(()=>this.prepare()))}}async prepare(){for(let e of this.paths)if(await this.open(e)||this.disposed)return;this.failed=!0}async buffer(e){let t=new AbortController,n=setTimeout(()=>t.abort(),v8),r=this.lifetime.signal,i=()=>t.abort();r.addEventListener(`abort`,i,{once:!0});try{let n=await fetch(e,{signal:t.signal});if(n.status!==200||!n.headers.get(`Content-Type`)?.startsWith(`video/`))return null;let r=await n.blob();return!this.disposed&&r.size?URL.createObjectURL(r):null}catch{return null}finally{clearTimeout(n),r.removeEventListener(`abort`,i)}}async open(e,t=0){if(this.disposed||(this.loading=!0,this.ready=!1,this.failed=!1,this.playRequest=null,this.video.pause(),this.showScreen(!1),this.selectedPath!==e&&this.objectURL&&(URL.revokeObjectURL(this.objectURL),this.objectURL=null),this.selectedPath=e,this.objectURL??=await this.buffer(e),this.disposed))return!1;let n=this.video,r=this.lifetime.signal;return this.ready=await new Promise(t=>{let i=()=>s(!0),a=()=>s(!1),o=setTimeout(a,y8),s=e=>{clearTimeout(o),r.removeEventListener(`abort`,a),n.removeEventListener(`loadeddata`,i),n.removeEventListener(`error`,a),t(e)};r.addEventListener(`abort`,a,{once:!0}),n.addEventListener(`loadeddata`,i,{once:!0}),n.addEventListener(`error`,a,{once:!0}),n.src=this.objectURL??e,n.load()}),!this.disposed&&(this.ready&&(n.playbackRate=1,t>0&&(n.currentTime=Math.min(t,Math.max(0,n.duration-.05))),this.lastTime=this.time,this.lastProgress=performance.now(),this.frame=-1,this.captureFrame()),this.loading=!1,this.ready)}inside(e){return this.display.contains(e)}get time(){return this.video?.currentTime||0}get playing(){let e=this.video;return this.active&&this.ready&&!e.paused&&!e.seeking&&e.readyState>=e.HAVE_FUTURE_DATA&&(this.time!==this.lastTime||performance.now()-this.lastProgress<650)}showScreen(e){this.screen&&(this.screen.visible=e),this.poster.visible=!e}captureFrame(){let e=this.video;if(e.seeking||e.readyState<e.HAVE_CURRENT_DATA||!e.videoWidth||!e.videoHeight)return;let t=Math.floor(this.time*20);if(t!==this.frame){try{this.frameContext.drawImage(e,0,0,this.clip.width,this.clip.height)}catch(e){if(e.name===`InvalidStateError`)return;throw e}this.frame=t,this.texture.needsUpdate=!0}}requestPlay(){if(!this.ready||!this.video.paused||this.playRequest||this.blocked)return;let e=this.playRequest=this.video.play();e.then(()=>{this.playRequest===e&&(this.playRequest=null)},t=>{this.playRequest===e&&(this.playRequest=null,t.name===`NotAllowedError`&&(this.blocked=!0))})}async recover(){this.recoveries++,this.retries++;let e=this.lastTime;this.resumeTime=e;let t=this.paths.find(e=>e!==this.selectedPath),n=this.retries===1?this.selectedPath:t??this.selectedPath,r=await this.open(n,e);this.disposed||r||(this.active&&this.retries===1&&t?await this.recover():(this.failed=!0,this.blocked=this.active))}update(e){if(this.mode!==`adult`||this.suspended||this.disposed||!this.inside(e)){this.pause();return}let t=performance.now();if(this.active||(this.active=!0,this.entries++,this.lastProgress=t,this.lastTime=this.time),this.loading||this.blocked)return;let n=this.video;this.ready&&!n.seeking&&this.time!==this.lastTime&&(this.lastProgress=t,this.lastTime=this.time,this.retries&&(this.time>this.resumeTime+1||this.time<this.resumeTime-.5)&&(this.retries=0)),!this.ready||n.error||t-this.lastProgress>b8?this.retries>=2?(this.failed=!0,this.blocked=!0,n.pause()):this.recover():(this.captureFrame(),this.showScreen(this.frame>=0),this.requestPlay())}pause(){this.active&&(this.active=!1,this.blocked=!1,this.retries=0,this.playRequest=null,this.video.pause(),this.showScreen(!1))}suspend(e){this.suspended=e,e&&this.pause()}retry(){this.blocked=!1,this.failed=!1,this.retries=0,this.lastProgress=performance.now(),this.ready&&!this.video.error?this.requestPlay():this.recover()}snapshot(){return{location:this.display.name,mode:this.mode,format:this.selectedPath?.split(`.`).at(-1)??null,ready:this.ready,failed:this.failed,active:this.active,playing:this.playing,time:this.time,duration:this.video?.duration||0,entries:this.entries,blocked:this.blocked,poster:this.poster.visible,hasVideo:!!this.video,buffered:!!this.objectURL,recoveries:this.recoveries,frame:this.frame}}dispose(){this.disposed||(this.disposed=!0,this.lifetime?.abort(),this.pause(),this.video&&(this.video.removeAttribute(`src`),this.video.load(),this.video.remove()),this.objectURL&&URL.revokeObjectURL(this.objectURL),this.screen?.removeFromParent())}},S8=Object.freeze({video:`./assets/adult/aftermovie-2026-d695af03bd.mp4`,webm:`./assets/adult/aftermovie-2026-224dfbda7b.webm`,audio:`./assets/adult/aftermovie-2026-a3f12d43de.mp3`,duration:172.56,width:480,height:360,audioGain:1.6});function C8(e){let{root:t,poster:n}=e.exterior.television,r=Math.abs(Math.cos(t.rotation.y)),i=Math.abs(Math.sin(t.rotation.y));e.boxes.push({x:t.position.x+e.exteriorOffset.x,z:t.position.z+e.exteriorOffset.z,hx:r*.65+i*.39,hz:r*.39+i*.65,television:!0}),e.details.garageTV={connected:!1,prepared:!0}}var w8=new Intl.DateTimeFormat(`de-DE`,{timeZone:`Europe/Berlin`,year:`numeric`,month:`numeric`,day:`numeric`}),T8=864e5;function E8(e=new Date){let t=Object.fromEntries(w8.formatToParts(e).map(({type:e,value:t})=>[e,Number(t)])),n=Date.UTC(t.year,t.month-1,t.day),r=n>Date.UTC(t.year,9,31)?t.year+1:t.year;return{days:(Date.UTC(r,9,31)-n)/T8,year:r}}var ex=Object.assign({}),tx=[`Halloween`,`31. Oktober`,`Albersdorf`,`ab 15 Uhr`];function nx(e,t,n){let r=e.rules.scares,i=e.canvas(1152,768,e=>{let t=Ey(3252670);e.textAlign=`center`,e.textBaseline=`alphabetic`;for(let[n,i]of tx.entries()){let a=[178,343,507,663][n],o=[138,110,105,98][n];e.font=`900 `+o+`px `+(r?`Georgia, serif`:`Arial, sans-serif`);let s=Array.from(i),c=s.map(t=>e.measureText(t).width+8),l=576-c.reduce((e,t)=>e+t,0)/2;for(let[n,i]of s.entries()){let s=l+(c[n]-8)/2,u=r?(t()-.5)*o*.23:Math.sin(n*1.5)*3;if(e.save(),e.translate(s,a+u),e.rotate(r?(t()-.5)*.24:Math.sin(n)*.035),e.fillStyle=r?[`#6d2023`,`#85282b`,`#982b30`][n%3]:`#c3712e`,e.strokeStyle=r?`#491d20`:`#a35c2c`,e.lineJoin=`round`,e.lineWidth=r?7:2,e.strokeText(i,0,0),e.fillText(i,0,0),r&&i!==` `&&i!==`.`&&n%3!=0){let r=(t()-.5)*c[n]*.42,i=16+t()*52;e.fillStyle=`#752427`,e.beginPath(),e.moveTo(r-6,-o*.19),e.bezierCurveTo(r+4,0,r-4,i*.7,r+2,i),e.bezierCurveTo(r+11,i*.83,r+6,i*.17,r+10,-o*.19),e.fill()}e.restore(),l+=c[n]}}if(r){for(let n=0;n<80;n++){let r=576+(n%2?1:-1)*(265+t()*220),i=75+t()*648;e.fillStyle=n%4?`#7e202789`:`#8c252ac9`,e.beginPath(),e.ellipse(r,i,1+t()*5,2+t()*9,t()*Math.PI,0,Math.PI*2),e.fill()}e.globalCompositeOperation=`destination-out`,e.fillStyle=`#ffffff45`;for(let n=0;n<1350;n++)e.fillRect(t()*1152,t()*768,2+t()*8,1+t()*3)}}),a=e.mat(0xffffff,i);a.alphaTest=r?.08:.2,r&&(a.transparent=!0,a.depthWrite=!1);let o={x:t+2.122,y:1.55,z:n-2.86},s=e.mesh(new K(3.21,2.14),a,o.x,o.y,o.z);s.rotation.y=-Math.PI/2,s.name=`garage-halloween-writing`;let c=e.details.garageWriting={lines:tx,bloody:r,position:o,faces:`into-garage`,realistic:!1};r&&e.loadImage(`./assets/adult/garage-blutschrift.webp`,e=>{i.image=e,i.needsUpdate=!0,c.realistic=!0})}function rx(e,t,n,r=e.staticRoot){let i=e.canvas(512,724,e=>{let t=Ey(41046);e.fillStyle=`#cbb697`,e.fillRect(0,0,512,724);for(let n=0;n<1500;n++)e.fillStyle=n%2?`#ffffff18`:`#53372016`,e.fillRect(t()*512,t()*724,1+t()*4,1+t()*6);e.strokeStyle=`#786048`,e.lineWidth=4,e.strokeRect(25,28,462,668),e.textAlign=`center`,e.fillStyle=`#513b2c`,e.font=`bold 51px Georgia`,e.fillText(`AUSHANG`,256,335),e.fillStyle=`#795038`,e.fillRect(201,384,110,3)}),a=ex[`./flyers/`+t+`.webp`];a&&e.loadImage(a,e=>{let t=i.image.getContext(`2d`),n=Math.min(512/e.naturalWidth,724/e.naturalHeight),r=e.naturalWidth*n,a=e.naturalHeight*n;t.fillStyle=`#cbb697`,t.fillRect(0,0,512,724),t.drawImage(e,(512-r)/2,(724-a)/2,r,a),i.needsUpdate=!0});let o=e.mat(0xffffff,i);o.emissive.setHex(0xffddbe),o.emissiveMap=i,o.emissiveIntensity=.33;let s=ox(e,`flyer-`+t,n,o,r);return s.blocker.flyer=t,{slot:t,...s}}function ix(e,t,n){let r=e.canvas(512,724,()=>{}),i=e.mat(0xffffff,r);i.emissive.setHex(0xffedd7),i.emissiveMap=r,i.emissiveIntensity=.8;let a=ox(e,`halloween-countdown`,t,i,n),o=-1/0;function s(){let e=Date.now();if(e>=o&&e-o<1e3)return;o=e;let t=E8(new Date(e));(t.days!==a.days||t.year!==a.year)&&(Object.assign(a,t),ax(r.image.getContext(`2d`),t),r.needsUpdate=!0)}return s(),{details:a,update:s}}function ax(e,{days:t,year:n}){let r=e.createLinearGradient(0,0,512,724);r.addColorStop(0,`#1c2a2a`),r.addColorStop(1,`#111819`),e.fillStyle=r,e.fillRect(0,0,512,724);let i=Ey(12704);for(let t=0;t<800;t++)e.fillStyle=t%2?`#ead9b018`:`#070a0a38`,e.fillRect(i()*512,i()*724,2+i()*14,1+i()*2);e.strokeStyle=`#8c6b46`,e.lineWidth=4,e.strokeRect(22,22,468,680),e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#eddfc5`,e.font=`bold 46px Arial, sans-serif`,e.fillText(t?`NOCH`:`HEUTE IST`,256,122),e.fillStyle=`#ffc175`,t?(e.font=`bold 238px Arial, sans-serif`,e.fillText(String(t),256,295,434),e.fillStyle=`#eddfc5`,e.font=`bold 60px Arial, sans-serif`,e.fillText(t===1?`TAG`:`TAGE`,256,445),e.font=`bold 49px Arial, sans-serif`,e.fillText(`BIS HALLOWEEN`,256,522,416)):(e.font=`bold 92px Georgia, serif`,e.fillText(`HALLOWEEN`,256,343,423)),e.fillStyle=`#8c6b46`,e.fillRect(130,582,252,3),e.fillStyle=`#e3c9a5`,e.font=`bold 39px Arial, sans-serif`,e.fillText(`31. Oktober ${n}`,256,635,422)}function ox(e,t,{x:n,z:r,width:i,y:a,yaw:o},s,c){let l=i*Math.SQRT2,u=new U;u.position.set(n,0,r),u.rotation.y=o,u.name=t,c.add(u);let d=e.mat(5455919),f=e.mat(9529158),p=e.mat(0xcfaa68);e.box(i+.13,l+.14,.086,d,0,a,0,u);for(let t of[-1,1])e.box(.051,l+.14,.103,f,t*(i/2+.033),a,.006,u),e.box(i+.02,.05,.1,f,0,a+t*(l/2+.034),.007,u),e.link(new V(t*i*.43,.045,.089),new V(t*i*.4,a-.08,-.053),.035,d,u),e.box(.12,.068,.2,d,t*i*.43,.037,.09,u),e.sphere(.012,.012,.008,p,t*i*.455,a+l*.46,.055,u);e.link(new V(0,.045,-.36),new V(0,a,-.066),.037,d,u),e.mesh(new K(i,l),s,0,a,.048,u),e.box(i+.16,.044,.16,f,0,a-l/2-.052,.013,u);let m={x:n,z:r-.13,hx:i/2+.16,hz:.32};return e.boxes.push(m),c!==e.staticRoot&&e.mergeParts(u),{x:n,y:a,z:r,width:i,height:l,blocker:m}}function sx(e){let t=e.maze.start.x*J,n=(e.maze.rows+1)*J,r=n+6.5,i=e.exterior=new _8({playable:!0}),a={x:t-8.75,z:r-.4};e.pendingAssets.push(...i.pendingAssets),i.scene.position.set(a.x,0,a.z),e.scene.add(i.scene),e.exteriorOffset=a,e.exteriorMarkers=i.lightMarkers.map(e=>({...e,x:e.x+a.x,z:e.z+a.z,tx:e.tx+a.x,tz:e.tz+a.z}));let o={...i.queue,barriers:i.queue.barriers.map(e=>({...e,x:e.x+a.x,z:e.z+a.z})),route:i.queue.route.map(e=>({x:e.x+a.x,z:e.z+a.z})),bounds:{minX:i.queue.bounds.minX+a.x,maxX:i.queue.bounds.maxX+a.x,minZ:i.queue.bounds.minZ+a.z,maxZ:i.queue.bounds.maxZ+a.z}};e.boxes.push(...o.barriers),e.details.queue=o;let s=o.route[0];e.countdown=ix(e,{x:s.x+1.5,z:s.z-2.33,width:.56,y:1.28,yaw:-.23},e.scene),e.details.forecourtCountdown=e.countdown.details;for(let t of i.frontDisplay.blockers)e.boxes.push({...t,x:t.x+a.x,z:t.z+a.z,frontDisplay:!0});e.boxes.push({x:t-8.75,z:r-4.5,hx:6.3,hz:4.1,house:!0});for(let i of[-1,1])e.boxes.push({x:t+i*2.25,z:r-3.3,hx:.12,hz:3.25},{x:t+i*2.02,z:r,hx:.19,hz:.15},{x:t+i*1.7,z:n,hx:.55,hz:.075});let c=+(e.mode===`kids`),l=i.garageDoor,u={x:t,z:r,hx:1.85,hz:.09,disabled:!!c};l.position.y=c*2.42,l.scale.y=c?.001:1,e.boxes.push(u),e.garage={root:l,blocker:u,frontZ:r,backZ:n,open:c,entered:!1};let d=new hm(0xffcb8b,19,12,1.55);d.position.set(t,2.7,r-1.6),e.scene.add(d),nx(e,t,r);let f=e.mat(6123627);for(let r=0;r<3;r++)e.mesh(new gf(.23,.06,8,20),f,t+1.78,.31+r*.28,n+1.7).rotation.y=Math.PI/2;for(let n of[-1,1])e.web(t+n*1.65,2.5,r-.2,.55);let p=v4(e,`garage-brick`,`#958c73`,`stone`),m=(e.maze.rows-.5)*J,h=n-m;for(let r of[-1,1])e.box(.16,2.95,h,p,t+r*1.23,1.475,(n+m)/2),e.boxes.push({x:t+r*1.23,z:(n+m)/2,hx:.08,hz:h/2});e.box(2.62,.12,h,e.dark,t,3.02,(n+m)/2),e.box(2.3,.03,h,e.wood,t,-.005,(n+m)/2),e.entryGuideMarkers=[{x:t-.85,y:.85,z:(n+m)/2},{x:t+.85,y:.85,z:(n+m)/2}];for(let t of e.entryGuideMarkers)e.lantern(t.x,t.y,t.z);C8(e),e.details.entry=`garage`,e.details.exterior={house:i.houseDetails,modelSignature:i.modelSignature,offset:a}}function cx(e,t,n,r,i){let a=e.garage;a&&(Math.abs(n.x-e.maze.start.x*2.3)<4&&n.z<a.frontZ+9.5&&(a.open=Math.min(1,a.open+r*.75)),a.root.position.y=a.open*2.42,a.root.scale.y=Math.max(.001,1-a.open),a.blocker.disabled=a.open>.94,n.z<a.frontZ-.35&&(a.entered=!0),e.exteriorViewing=n.z>a.backZ+.2,e.exterior.scene.visible=n.z>a.backZ-11,e.exterior.scene.visible&&(e.exterior.tick(r,{reducedMotion:!e.rules.animation||i.reducedMotion}),e.countdown.update()),e.tvMovie?.update(n))}var lx=Object.freeze([`flower-hat`,`denim-vest`,`blond-apron`,`striped-harlequin`,`copper-pajamas`,`grey-cardigan`]);function ux(e,t,n=Math.random){let r=[...e],i={};for(let e of lx){let a=r.filter(n=>n!==t?.[e]),o=a[Math.floor(n()*a.length)];i[e]=o,r.splice(r.indexOf(o),1)}return i}var dx=(e,t,n)=>new V(e,t,n),fx=[-1,1];function px(e,t,n){let r=e.canvas(128,128,e=>{e.fillStyle=t,e.fillRect(0,0,128,128),n(e),e.fillStyle=`#e7e1d91e`;for(let t=1;t<128;t+=4)e.fillRect(t,0,1,128)});return e.mat(0xffffff,r)}function mx(e,t,n,r){return px(e,t,e=>{for(let t=0;t<128;t+=32)e.fillStyle=n,e.fillRect(t,0,14,128),e.fillRect(0,t,128,14),e.fillStyle=r,e.fillRect(t+16,0,2,128),e.fillRect(0,t+16,128,2)})}function hx(e,t,n,r,i){let a=new Cu;a.moveTo(...r[0]);for(let e of r.slice(1))a.lineTo(...e);a.closePath();let o=new pf(a),s=o.attributes.uv;for(let e=0;e<s.count;e++)s.setXY(e,s.getX(e)+.5,s.getY(e)-.6);return e.mesh(o,n,0,0,i,t)}function gx(e,t,n,r=1,i=.68){let a=p3(e,t,n,[[.202,.72],[.23,.8],[.19,1.02],[.224,1.26],[.27,1.4],[.211,1.48],[.09,1.54]],12);return a.scale.set(r,1,i),a}function _x(e,t,n,r,i,a,o,s){for(let c of fx){let l=new U;l.position.set(c*.122,.762,0),l.userData.isLeg=!0,l.userData.phase=c<0?0:Math.PI,t.add(l),e.link(dx(0,.01,0),dx(c*.014,-.33,0),.079,a,l),e.sphere(.076,.079,.075,a,c*.014,-.32,.006,l),e.link(dx(c*.014,-.34,0),dx(c*.024,-.64,.01),.059,a,l),e.sphere(.077,.061,.142,o,c*.024,-.7,.052,l),e.box(.14,.022,.23,o,c*.024,-.743,.052,l),s.push(l);let u=new U;u.position.set(c*n.shoulder,1.395,0),u.userData.phase=c<0?Math.PI:0,t.add(u);let d=n.sleeveWidth;e.sphere(d,d*1.17,d*.94,i,0,-.021,0,u),e.link(dx(c*.036,-.067,0),dx(c*.064,-.292,.017),d*.77,i,u),e.sphere(d*.72,d*.66,d*.69,i,c*.064,-.283,.017,u),e.link(dx(c*.064,-.31,.016),dx(c*.075,-.524,.043),d*.6,i,u),e.sphere(d*.65,.033,d*.62,i,c*.075,-.513,.043,u),m3(e,u,r,c*.074,-.57,.052,c),s.push(u)}}function vx(e,t,n,r,i=.61){e.sphere(.184,.202,.139,n,0,.187,-.065,t);for(let a of fx)for(let o=0;o<6;o++){let s=o*.019;Y(e,[[a*(.064+s),.366,-.018],[a*(.178+s*.43),.221,-.018+s],[a*(.143+s*.57),-.052,.094-s*.34],[a*(.179+s*.7),.12-i-o*.013,.087-s*.4]],.026+o*.001,o%3==0?r:n,t)}}function yx(e,t,n,r,i,a,o=.059){for(let s of fx){let c=e.sphere(o,.045,.031,n,r+s*o*.8,i+.017,a,t);c.rotation.z=s*.34}e.sphere(.027,.033,.024,n,r,i+.012,a+.013,t)}function bx(e,t,n,r){let i=e.mat(n===`striped-harlequin`?2301473:5653322),a=e.mat(n===`striped-harlequin`?2629670:6632757),o=e.mat(0xdcd6bd),s=e.mat(1514008),c=e.mat(8531765);e.sphere(.176,.205,.135,r,0,.188,0,t),e.sphere(.134,.116,.118,r,0,.092,.008,t),e.sphere(.075,.067,.088,r,0,.036,.049,t),e.sphere(.031,.052,.044,r,0,.167,.136,t),e.sphere(.034,.024,.026,r,0,.146,.164,t);for(let n of fx){e.sphere(.039,.059,.03,r,n*.163,.169,-.005,t);let a=e.sphere(.067,.041,.039,r,n*.091,.137,.088,t);a.rotation.z=n*.22,e.sphere(.05,.023,.019,i,n*.071,.221,.127,t),e.sphere(.028,.013,.012,o,n*.069,.22,.144,t),e.sphere(.012,.012,.008,s,n*.068,.221,.153,t),Y(e,[[n*.024,.258,.128],[n*.071,.269,.132],[n*.123,.247,.111]],.008,i,t)}e.sphere(.066,.027,.014,i,0,.096,.135,t),Y(e,[[-.079,.106,.133],[-.027,.082,.149],[.032,.078,.147],[.08,.111,.135]],.009,a,t);for(let n=0;n<5;n++)e.box(.011,.013,.007,o,(n-2)*.018,.106,.151,t);if(n===`striped-harlequin`)for(let n of fx)e.sphere(.052,.026,.011,i,n*.071,.219,.146,t),e.sphere(.008,.009,.006,o,n*.067,.219,.157,t),Y(e,[[n*.071,.303,.107],[n*.079,.217,.151],[n*.078,.148,.135]],.008,i,t),Y(e,[[n*.079,.104,.139],[n*.112,.1,.123],[n*.129,.141,.111]],.012,a,t),Y(e,[[n*.098,.115,.126],[n*.096,.067,.123],[n*.084,.047,.127]],.005,i,t);else if(n===`grey-cardigan`){let n=e.mat(6641999);for(let r of fx){for(let i of[.288,.305])Y(e,[[r*.012,i,.123],[r*.077,i+.009,.116],[r*.119,i-.002,.102]],.004,n,t);Y(e,[[r*.047,.141,.152],[r*.093,.099,.132],[r*.115,.082,.123]],.005,n,t)}}else n!==`flower-hat`&&(Y(e,n===`denim-vest`?[[.107,.327,.105],[.113,.267,.133],[.116,.201,.132],[.092,.157,.146]]:n===`blond-apron`?[[-.158,.218,.09],[-.116,.189,.135],[-.063,.163,.157],[-.009,.187,.178]]:[[-.06,.338,.095],[-.093,.261,.137],[-.083,.183,.148],[-.117,.12,.128]],.016,c,t),n===`blond-apron`&&Y(e,[[.053,.098,.151],[.089,.065,.132],[.073,.047,.135]],.012,c,t))}var xx={"flower-hat":{build:function(e,t,n){let r=e.mat(3746103),i=e.mat(6705499),a=e.mat(0xb9306a),o=e.mat(0xd25327),s=e.mat(2367012),c=e.mat(5515812),l=e.mat(8995893);gx(e,t,r,1.06),hx(e,t,i,[[-.132,1.45],[.135,1.44],[.12,.81],[-.103,.8]],.171);for(let n of fx)hx(e,t,r,[[n*.12,1.36],[n*.233,1.31],[n*.222,.56],[n*.08,.61]],.167),Y(e,[[n*.176,1.42,.156],[n*.156,1.17,.179],[n*.134,.83,.174],[n*.136,.62,.149]],.011,a,t),hx(e,t,s,[[n*.077,1.49],[n*.213,1.414],[n*.133,1.255],[n*.103,1.377]],.174);let u=px(e,`#26322c`,e=>{for(let t=0;t<21;t++){let n=9+t*47%112,r=8+t*31%114;e.fillStyle=`#5e7650`,e.beginPath(),e.ellipse(n-4,r+1,6,3,.56,0,Math.PI*2),e.fill(),e.fillStyle=[`#a23652`,`#c76972`,`#ce4f46`][t%3],e.beginPath(),e.ellipse(n,r,4+t%5,5,.3,0,Math.PI*2),e.fill(),e.fillStyle=`#e39a8b`,e.fillRect(n-1,r-2,2,3)}});hx(e,t,u,[[-.123,1.45],[.12,1.45],[.11,1.31],[.072,1.11],[-.042,1.085],[-.109,1.28]],.204),yx(e,t,u,0,1.414,.198,.064),vx(e,n,c,l,.38);let d=new U;d.rotation.z=-.13,n.add(d),e.mesh(new G(.299,.305,.04,32),s,0,.365,0,d).scale.z=.82,e.mesh(new G(.231,.184,.307,28),s,0,.528,0,d),e.mesh(new G(.207,.192,.091,28),o,0,.424,0,d),Y(e,[[.164,.415,-.071],[.252,.306,-.051],[.276,.091,-.019],[.204,-.117,.057]],.042,o,n);let f=e.mat(0xd5dc36),p=e.mat(0xb5b93b),m=e.mat(2177586);Y(e,[[-.043,.219,.173],[0,.24,.188],[.045,.22,.174]],.013,p,n);for(let t of fx){let r=t*.086;for(let t=0;t<13;t++){let i=t/13*Math.PI*2;e.sphere(.021,.012,.008,f,r+Math.cos(i)*.057,.221+Math.sin(i)*.056,.161,n).rotation.z=i}e.mesh(new gf(.041,.009,7,24),p,r,.221,.169,n),e.sphere(.042,.044,.022,m,r,.221,.167,n),e.sphere(.009,.013,.006,f,r-.016,.237,.188,n)}return[r,s]},skin:0x9a7261,shoulder:.269,sleeveWidth:.089,scale:1.04,lean:-.13,reach:.87},"denim-vest":{build:function(e,t,n){let r=mx(e,`#253c3c`,`#49726da8`,`#688681b9`),i=e.mat(8236206),a=e.mat(4549488),o=e.mat(0xaaa99a);gx(e,t,r,1.09);for(let n of fx)hx(e,t,i,[[n*.061,1.48],[n*.256,1.457],[n*.236,1.123],[n*.21,.827],[n*.065,.797]],.176),hx(e,t,a,[[n*.056,1.5],[n*.161,1.471],[n*.103,1.302],[n*.067,1.397]],.183),Y(e,[[n*.201,1.428,.178],[n*.212,1.269,.183],[n*.205,1.071,.184],[n*.173,.847,.175]],.006,o,t),e.box(.087,.072,.02,a,n*.148,1.24,.185,t),e.box(.103,.018,.024,i,n*.148,1.276,.198,t);for(let n=0;n<5;n++)e.sphere(.013,.013,.009,o,-.064,1.31-n*.111,.194,t);let s=e.mat(2433569),c=e.mat(4536113);e.sphere(.173,.113,.132,s,0,.306,-.022,n);for(let t of fx)e.sphere(.037,.116,.09,s,t*.144,.251,-.031,n),Y(e,[[t*.151,.144,.069],[t*.126,.092,.099],[t*.1,.043,.115],[t*.023,.028,.126]],.026,c,n);return[r,e.mat(3952726)]},skin:0xb6a290,shoulder:.274,sleeveWidth:.094,scale:1.07,lean:.04,reach:.77},"blond-apron":{build:function(e,t,n){let r=mx(e,`#4e5472`,`#93828e96`,`#dbcecbc7`),i=e.mat(8550739),a=e.mat(6772798),o=e.mat(0xb39872);gx(e,t,r,.94);let s=p3(e,t,i,[[.255,.32],[.277,.52],[.249,.72],[.208,.97],[.199,1.042]],13);s.scale.z=.66,hx(e,t,i,[[-.159,1.36],[.16,1.366],[.171,1.046],[.232,.784],[-.226,.784],[-.166,1.052]],.172);for(let n of fx)Y(e,[[n*.157,1.468,.099],[n*.135,1.385,.145],[n*.126,1.328,.177]],.028,a,t),e.sphere(.018,.018,.009,o,n*.128,1.334,.191,t);return hx(e,t,a,[[-.1,1.168],[.117,1.162],[.086,1.008],[-.093,1.008]],.186),e.box(.224,.018,.018,o,.008,1.169,.186,t),Y(e,[[-.15,.823,.183],[-.04,.81,.192],[.17,.838,.183]],.009,a,t),vx(e,n,e.mat(8941640),e.mat(0xc69b63),.64),[r,e.mat(4540756)]},skin:0xa48679,shoulder:.238,sleeveWidth:.085,scale:1,lean:.12,reach:.91},"striped-harlequin":{build:function(e,t,n){let r=px(e,`#dcd5c7`,e=>{e.fillStyle=`#24252b`;for(let t=0;t<128;t+=16)e.fillRect(0,t,128,8)}),i=e.mat(2367011),a=e.mat(7152179),o=e.mat(0xa7344f),s=e.mat(0xa3a59b);gx(e,t,i,.98);let c=p3(e,t,a,[[.39,.38],[.377,.48],[.317,.58],[.244,.73],[.185,.915]],16);c.scale.z=.77;let l=p3(e,t,o,[[.366,.52],[.31,.637],[.207,.806],[.176,.915]],17);l.scale.z=.76;for(let n of fx)Y(e,[[n*.075,1.423,.182],[n*.161,1.397,.189],[n*.204,1.34,.174]],.019,o,t),yx(e,t,a,n*.148,1.396,.192,.041),Y(e,[[n*.12,1.326,.148],[n*.086,1.12,.17],[n*.112,.943,.146]],.006,a,t);for(let n of[1.32,1.222,1.122,1.03,.944])e.sphere(.011,.014,.009,s,0,n,.181,t);let u=e.mat(3488830),d=e.mat(7041648);e.sphere(.188,.211,.144,u,0,.18,-.079,n);for(let t of fx)for(let r=0;r<4;r++)Y(e,[[t*(.05+r*.025),.363,-.032],[t*(.13+r*.023),.268,.038],[t*(.143+r*.022),.139,.021],[t*(.164+r*.016),.058,-.014],[t*(.138+r*.012),-.035,.013]],.023,r===0?d:u,n);return[r,i]},skin:0xd9c8b6,shoulder:.244,sleeveWidth:.079,scale:1,lean:-.19,reach:1.01},"copper-pajamas":{build:function(e,t,n){let r=px(e,`#dacbc0`,e=>{e.strokeStyle=`#665353`,e.lineWidth=1.6;for(let t=0;t<17;t++){let n=9+t*41%111,r=9+t*29%111;e.beginPath(),e.arc(n,r,3.8,0,Math.PI*1.7),e.moveTo(n+2,r-2),e.lineTo(n+5,r+5),e.stroke()}e.fillStyle=`#a7475075`;for(let t=0;t<11;t++)e.beginPath(),e.ellipse(17+t*61%103,9+t*49%111,3+t%5,5+t%7,t*.4,0,Math.PI*2),e.fill()}),i=e.mat(0xead6cb),a=e.mat(0xa94e30),o=e.mat(0xcd693e),s=e.mat(6563127);gx(e,t,r,1.04,.76);let c=p3(e,t,r,[[.294,.628],[.283,.718],[.236,.882],[.216,1.072]],14);c.scale.z=.8;for(let n of fx)hx(e,t,i,[[n*.037,1.475],[n*.141,1.51],[n*.114,1.357],[0,1.316]],.169);for(let n=0;n<6;n++)e.sphere(.009,.013,.009,s,.014,1.27-n*.086,.182,t);e.sphere(.167,.178,.13,a,0,.211,-.074,n);for(let t of fx)for(let r=0;r<4;r++)Y(e,[[t*(.052+r*.021),.346,.038],[t*(.148+r*.018),.263,.059],[t*(.119+r*.022),.118,.086],[t*(.147+r*.019),.015,.057]],.024,r===1?o:a,n);let l=e.sphere(.105,.18,.102,a,-.211,.325,-.057,n);l.rotation.z=-.46,Y(e,[[-.228,.485,-.051],[-.272,.348,-.051],[-.253,.184,-.031],[-.228,.09,.019]],.033,o,n);for(let t of fx)e.mesh(new gf(.059,.011,7,22),s,t*.075,.357,.06,n).rotation.x=.4;return Y(e,[[-.023,.354,.08],[0,.357,.087],[.023,.354,.08]],.01,s,n),[r,r]},skin:0xb99483,shoulder:.254,sleeveWidth:.088,scale:.98,lean:.16,reach:.82},"grey-cardigan":{build:function(e,t,n){let r=px(e,`#7f9baa`,e=>{e.strokeStyle=`#48677748`,e.lineWidth=1;for(let t=0;t<128;t+=6)for(let n=0;n<128;n+=10)e.beginPath(),e.moveTo(t,n),e.lineTo(t+2,n+5),e.lineTo(t,n+9),e.stroke()}),i=e.mat(0xd0cec1),a=e.mat(0xa6a7a4),o=e.mat(0xc2c0b7),s=e.mat(7895422);gx(e,t,r,1.07,.77);let c=p3(e,t,e.mat(5001306),[[.256,.43],[.273,.554],[.23,.742],[.213,.889]],12);c.scale.z=.72;for(let n of fx)Y(e,[[n*.117,1.508,.039],[n*.154,1.394,.167],[n*.094,1.187,.18],[n*.041,.936,.18]],.044,i,t),e.box(.115,.104,.033,r,n*.124,.927,.175,t),e.box(.132,.017,.024,i,n*.124,.986,.191,t);for(let n of[1.242,1.11,.978])e.sphere(.015,.016,.009,o,0,n,.188,t);e.sphere(.177,.163,.142,a,0,.263,-.057,n);for(let t=0;t<21;t++){let r=(t-10)*.22,i=Math.sin(r)*.141,c=-.016+Math.cos(r)*.092,l=.272+t%3*.035;e.mesh(new gf(.037+t%3*.006,.013,6,13),t%3==0?s:t%2?a:o,i,l,c,n).rotation.set(t%4*.25,r*.36,r*.82)}return e.sphere(.071,.067,.075,a,0,.351,-.084,n),[r,e.mat(5592157)]},skin:0xb6a196,shoulder:.259,sleeveWidth:.093,scale:.91,lean:-.08,reach:.72}};function Sx(e,t,n,r){let i=xx[n],a=e.mat(i.skin),o=new U,s=new U;o.position.y=1.6,o.rotation.z=i.lean*.38,o.name=`guest-head`,t.name=`guest-`+n,t.add(s,o),e.link(dx(0,1.473,0),dx(0,1.649,0),.068,a,s),bx(e,o,n,a);let[c,l]=i.build(e,s,o);return _x(e,t,i,a,c,l,e.mat(3156267),r),e.mergeParts(t),{head:o,scale:i.scale,lean:i.lean,reach:i.reach}}function Cx(e,t){e.exitSky=e.exterior.scene.getObjectByName(`albersdorf-sky`).clone(),e.exitSky.name=`exit-sky`,e.exitSky.visible=!1,e.scene.add(e.exitSky);let n=4.32,r=n*S8.height/S8.width,i=2.06,a=-9.56,o=new U;o.name=`candybar-projection`,o.position.set(t,i,a),e.scene.add(o);let s=v4(e,`stage-oak`,`#482d20`,`wood`),c=v4(e,`stage-brass`,`#b39561`,`iron`),l=e.mat(1645341),u=e.mat(0xffcd83,null,!0),d=new U;d.position.copy(o.position),e.staticRoot.add(d);let f=Ey(2499),p=(...e)=>new V(...e),m=new xs({map:e.canvas(768,576,t=>{let n=t.createLinearGradient(0,0,0,576);n.addColorStop(0,`#07212a`),n.addColorStop(1,`#30555b`),t.fillStyle=n,t.fillRect(0,0,768,576),f4(t,384,215,335,315,`244,199,124`,.3);for(let e=0;e<130;e++)t.fillStyle=`rgba(236,215,165,`+(.2+f()*.7)+`)`,t.fillRect(f()*768,f()*476,1.3,1.3);t.strokeStyle=`#c9a264`,t.lineWidth=2,t.strokeRect(17,17,734,542),t.strokeRect(24,24,720,528),t.fillStyle=`#ffde9e`,t.beginPath(),t.arc(384,209,111,0,2*Math.PI),t.fill(),t.fillStyle=`#152a2c`,t.beginPath();for(let[e,n]of[[262,301],[282,263],[301,264],[301,214],[288,216],[333,166],[355,192],[401,188],[402,165],[414,165],[415,188],[446,134],[471,198],[457,198],[461,269],[503,299]])t.lineTo(e,n);t.closePath(),t.fill(),t.fillStyle=`#ffcf79`;for(let e of[315,334,432,442])for(let n of[219,232])t.fillRect(e,n,7,10);t.textAlign=`center`,t.font=`bold 54px Georgia`,t.fillStyle=`#f6d5a0`,t.fillText(e.rules.scares?`Aftermovie 2026`:`Naschis verdient!`,384,400),t.font=`21px Georgia`,t.fillText(`G R U S E L H A U S    ·    A L B E R S D O R F`,384,461)}),toneMapped:!1});e.materials.set(`cinema-poster`,m);let h=e.mesh(new K(n,r),m,0,0,0,o);e.box(4.53,r+.21,.06,l,0,0,-.045,d);let g=new xs({map:e.canvas(256,512,e=>{for(let t=0;t<256;t++){let n=.48+.4*Math.sin(t/256*8*Math.PI)+.11*Math.cos(t/256*16*Math.PI);e.fillStyle=`rgb(`+Math.round(54+n*106)+`,`+Math.round(10+n*15)+`,`+Math.round(16+n*15)+`)`,e.fillRect(t,0,1,512)}for(let t=0;t<3400;t++)e.fillStyle=`#f5b5a016`,e.fillRect(f()*256,f()*512,1,f()*12)}),side:2});e.materials.set(`cinema-curtains`,g);for(let t of[-1,1]){let n=e.mesh(new G(.055,.055,4.78,14),c,0,t*(r/2+.088),.014,d);n.rotation.z=Math.PI/2;let i=t*2.52;e.box(.2,4.23,.22,s,i,.05,-.13,d),e.link(p(i,-1.72,-.16),p(t*1.52,-2,-.38),.06,s,d);let o=new K(.86,4.13,32,12),l=o.attributes.position;for(let e=0;e<l.count;e++){let n=l.getX(e),r=l.getY(e),i=1-.56*Math.exp(-((r+.46)**2)*1.13);l.setX(e,n*i+t*(1-i)*.26),l.setZ(e,.065*Math.sin(n/.86*8*Math.PI)+.07*(1-i))}o.computeVertexNormals(),e.mesh(o,g,t*2.68,.016,.13,d),e.box(.49,.075,.22,c,t*2.82,-.46,.17,d);for(let t=0;t<8;t++){let n=t*.52-1.82;e.sphere(.034,.034,.029,u,i,n,.29,d)}for(let n=0;n<9;n++){let r=n/8,i=t*(2.5+.55*r),o=a+7.6*r;e.box(.14,1.14,.135,s,i,.57,o),n!==0&&e.link(p(i,1,o),p(i-t*.069,1,o-.95),.038,s)}}let _=new xs({map:e.canvas(256,256,e=>{f4(e,128,128,128,128,`244,175,89`,.73)}),transparent:!0,opacity:.46,depthWrite:!1,blending:2});e.materials.set(`proscenium-glow`,_);for(let t of[-1,1])for(let n=0;n<8;n++)e.mesh(new K(.4,.4),_,t*2.52,n*.52-1.82,.33,d);for(let n of[-1,1]){let r=t+n*2.52;for(let t of[1.32,2.77]){e.box(.21,.33,.15,c,r,t,-6.34),e.box(.14,.21,.17,u,r,t,-6.3);for(let n of[-.04,.04])e.box(.011,.22,.02,s,r+n,t,-6.2);e.mesh(new K(1.6,1.8),_,r,t,-6.16)}for(let r of[.27,.65])e.box(.046,.055,7.36,s,t+n*2.95,r,-5.7)}let v={name:`candybar`,poster:h,root:o,width:n,height:r,contains:e=>e.z<-1.15&&Math.abs(e.x-t)<3.1};e.details.treatStation.screen={x:t,y:i,z:a,width:n,height:r},e.movie=new x8(e,v,S8)}var wx=(e,t,n)=>new V(e,t,n);function Tx(e){let t=e.maze.end.x*J,n=by-1.02,r=t+1.84,i=e.mat(2699306),a=e.mat(0xf5a543,null,!0),o=e.mat(0xf4ca81,null,!0),s=e.mat(7227697),c=e.mat(9857348),l=e.mat(4995117),u=e.canvas(256,512,e=>{let t=Ey(21534);for(let t=0;t<8;t++)e.fillStyle=[`#74634c`,`#6a5945`,`#80664c`,`#6d614b`][t%4],e.fillRect(t*32,0,32,512),e.fillStyle=`#292219`,e.fillRect(t*32,0,2,512);for(let n=0;n<1e3;n++)e.fillStyle=n%2?`#c9ac7a25`:`#35251b2c`,e.fillRect(t()*256,t()*512,1,6+t()*65)}),d=e.mesh(new K(6.34,9.52),e.mat(0xffffff,u),t,.021,-5.9);d.rotation.x=-Math.PI/2;for(let r of[-1,1]){let i=t+r*2.52;e.box(.17,4.55,.17,l,i,2.275,n-.97),e.box(.24,.09,.24,c,i,4.55,n-.97),e.boxes.push({x:i,z:n-.97,hx:.12,hz:.12,treatStation:!0})}let f=[];for(let r=0;r<=12;r++){let s=r/12,c=t-2.52+s*5.04,l=4.5-Math.sin(s*Math.PI)*.42;if(f.push(wx(c,l,n-.89)),r===0)continue;e.link(f[r-1],f[r],.015,i);let u=f[r-1].clone().lerp(f[r],.5);e.box(.046,.074,.046,i,u.x,u.y-.028,u.z),e.sphere(.035,.047,.032,r%3==0?o:a,u.x,u.y-.084,u.z)}let p=rx(e,`ziel`,{x:t-1.88,z:n+.14,y:1.37,width:.82,yaw:.22}),m=new U;m.position.set(r,0,n),e.staticRoot.add(m),e.box(1.61,.12,1.03,c,0,.79,0,m),e.box(1.52,.07,.87,l,0,.19,0,m);for(let t of[-.7,.7])for(let n of[-.39,.39])e.box(.11,.76,.11,s,t,.38,n,m);let h=e.canvas(288,80,e=>{e.fillStyle=`#63422d`,e.fillRect(0,0,288,80),e.strokeStyle=`#c49763`,e.lineWidth=3,e.strokeRect(6,6,276,68),e.font=`bold 41px Georgia`,e.fillStyle=`#efcf8e`,e.textAlign=`center`,e.fillText(`NASCHIS`,144,55)});e.box(.79,.24,.048,l,0,.66,.47,m),e.mesh(new K(.76,.211),e.mat(0xffffff,h),0,.66,.499,m),e.boxes.push({x:r,z:n,hx:.825,hz:.53,treatStation:!0});let g={x:.12,z:-.05};e.box(1.15,.048,.59,l,g.x,.86,g.z,m),e.box(1.16,.22,.052,s,g.x,.991,g.z-.28,m),e.box(1.16,.092,.057,c,g.x,.927,g.z+.28,m);for(let t of[-1,1])e.box(.057,.14,.56,c,g.x+t*.56,.945,g.z,m),e.box(.047,.16,.045,l,g.x+t*.519,.942,g.z+.3,m);let _=[0xba5b3e,9593494,0xd78b3e,6132082].map(t=>e.mat(t)),v=e.mat(0xe4c89e),y=Ey(370113);for(let t=0;t<17;t++){let n=new U;n.position.set(g.x+(t%6-2.5)*.158+(y()-.5)*.055,.928+Math.floor(t/6)*.035,g.z-.19+Math.floor(t/6)*.18),n.rotation.y=y()*Math.PI,m.add(n);let r=_[t%_.length];e.sphere(.055,.041,.045,r,0,0,0,n);for(let t of[-1,1])e.mesh(new G(.038,.013,.043,5),r,t*.063,0,0,n).rotation.z=t*-Math.PI/2;e.box(.018,.075,.075,v,0,0,0,n)}for(let t of[0,1,2]){let n=.09+t*.16,r=g.z-.22;e.link(wx(n,.9,r),wx(n+.045,1.24+t%2*.07,r-.04),.009,v,m);let i=1.255+t%2*.07;e.sphere(.066,.066,.023,_[(t+1)%_.length],n+.047,i,r-.036,m),e.mesh(new gf(.032,.009,6,22),v,n+.047,i,r-.012,m)}let b=new U;b.position.set(r-.49,.85,n+.2),b.rotation.y=-.12,b.name=`treat-bag`,e.scene.add(b);let x=e.mat(0xca9a64),S=e.mat(0xae7849);e.box(.28,.29,.198,x,0,.145,0,b),e.box(.276,.05,.045,S,0,.282,.088,b),e.box(.276,.031,.2,S,0,.292,0,b);for(let t of[-.065,.065])e.mesh(new gf(.073,.01,6,18,Math.PI),l,0,.3,t,b);e.sphere(.072,.059,.006,a,0,.149,.103,b),e.box(.02,.022,.01,l,0,.209,.106,b),e.mergeParts(b),e.treatBag=b;for(let[r,i,a]of[[-2.47,-.28,.25],[-1.28,-.45,.21],[2.46,.86,.27],[2.32,1.39,.17]]){let o=e.pumpkin(t+r,n+i,a);o.rotation.y=r<0?.16:-.18,e.boxes.push({x:t+r,z:n+i,hx:a,hz:a,treatStation:!0})}e.finishMarkers=[{x:t+1.2,y:2.55,z:n+1.32,tx:r,ty:.75,tz:n,color:0xffb76b,power:33},{x:t-1.56,y:2.35,z:n+.93,tx:p.x,ty:1.24,tz:p.z,color:0xe9c690,power:27},{x:t,y:2.24,z:n-.76,tx:t,ty:0,tz:n+1.18,color:0xffca8b,power:24}],e.details.treatStation={lineZ:by,table:{x:r,z:n},flyer:p,bagCollected:!1},Cx(e,t)}var Ex=new W(0xffae5c),e5=new W(8832470),t5=class{pendingAssets=[];scene=new xi;camera=new dm(67,1,.08,150);boxes=[];actors=[];staticRoot=new U;materials=new Map;textures=new Set;geometries=new Set;lamps=[];crawlers=[];roomEffects=[];hangings=[];previousTime=0;details={webs:0,wallSpiders:0,clinicProps:0,entry:null,rooms:[],movingToys:0,hallEncounters:0};disposed=!1;constructor(t,n,r){this.mode=t,this.rules=Ty[t],this.passage=new a2(t),this.maze=t2(n,t),this.rng=Ey(n+14),this.guestRooms=this.rules.scares?ux(this.maze.stations.map(e=>e.theme),r):{},this.scene.background=new W(t===`kids`?729899:529691),this.scene.fog=new bi(t===`kids`?1387052:792605,t===`kids`?.019:.045),this.baseFogDensity=this.scene.fog.density,this.scene.add(this.staticRoot),this.hemisphere=new Ep(0xc2ded4,4468768,t===`kids`?1.85:.16),this.scene.add(this.hemisphere);let i=this.moonlight=new vm(0xb7d8df,t===`kids`?1.5:.18);i.position.set(12,24,-15),this.scene.add(i),this.wood=v4(this,`old-beams`,`#372a1f`,`wood`),this.dark=this.mat(1120796),this.bone=this.mat(0xd9cfaf),this.glow=this.mat(0xf6b064,null,!0),this.wall=v4(this,`maze-fabric`,`#36423d`,`weave`);let a=this.straw();a.wrapS=a.wrapT=e,a.repeat.set(28,28);let o=this.mesh(new K(200,200),this.mat(0xb0a38b,a),20,-.025,30);o.rotation.x=-Math.PI/2,this.camera.rotation.order=`YXZ`,this.scene.add(this.camera),this.torch=new pm(0xffe6bc,18,22,.65,.65,1.4),this.torch.visible=this.rules.flashlight,this.torch.position.set(.13,-.1,.05),this.torch.target.position.set(0,-.08,-1),this.camera.add(this.torch,this.torch.target);for(let e=0;e<3;e++){let e=new hm(0xffa758,t===`kids`?10:3.2,10,1.7);this.scene.add(e),this.lamps.push(e)}this.revealLight=new hm(0xc69d86,0,9,1.5),this.revealLight.visible=this.rules.scares,this.scene.add(this.revealLight),this.walls(),this.outside();for(let e of this.maze.stations)this.station(e);for(let e of this.maze.encounters)this.hall(e);n8(this),t3(this),Tx(this),r3(this),a3(this),this.mergeStatic();let s=new Float32Array(450);for(let e=0;e<150;e++)s[e*3]=this.rng()*this.maze.cols*J,s[e*3+1]=.3+this.rng()*3.5,s[e*3+2]=this.rng()*(this.maze.rows+3)*J;let c=new go;c.setAttribute(`position`,new eo(s,3)),this.geometries.add(c);let l=new dl({color:0xe4c997,size:.025,transparent:!0,opacity:.32,depthWrite:!1});this.materials.set(`dust`,l),this.dust=new gl(c,l),this.scene.add(this.dust)}mat(e,t=null,n=!1){let r=e+`/`+(t?.uuid||``)+`/`+n;if(this.materials.has(r))return this.materials.get(r);let i=n?new xs({color:e,map:t}):new np({color:e,map:t});return this.materials.set(r,i),i}canvas(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new yl(r);return i.colorSpace=ft,i.anisotropy=4,this.textures.add(i),i}straw(){return this.canvas(512,512,e=>{e.fillStyle=`#4b4534`,e.fillRect(0,0,512,512);for(let t=0;t<11e3;t++){let n=this.rng()*512,r=this.rng()*512,i=this.rng()*Math.PI,a=3+this.rng()*29;e.strokeStyle=[`#a08d62`,`#82734f`,`#675e43`,`#d0b882`,`#3b3d2c`][t%5],e.globalAlpha=.35+this.rng()*.3,e.lineWidth=.5+this.rng(),e.beginPath(),e.moveTo(n,r),e.lineTo(n+Math.cos(i)*a,r+Math.sin(i)*a),e.stroke()}e.globalAlpha=1})}mesh(e,t,n=0,r=0,i=0,a=this.staticRoot){this.geometries.add(e);let o=new oc(e,t);return o.position.set(n,r,i),a.add(o),o}box(e,t,n,r,i,a,o,s){let c=new Cl(e,t,n);return r.userData.metres&&u4(c,r.userData.metres,r.map.name===`oak`),this.mesh(c,r,i,a,o,s)}sphere(e,t,n,r,i,a,o,s){let c=this.mesh(new hf(1,24,16),r,i,a,o,s);return c.scale.set(e,t,n),c}link(e,t,n,r,i=this.staticRoot){let a=this.mesh(new G(n*.9,n,e.distanceTo(t),12),r,0,0,0,i);return a.position.copy(e).add(t).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new V(0,1,0),t.clone().sub(e).normalize()),a}sign(e,t,n,r,i,a,o=``){let s=this.canvas(1024,256,t=>{t.fillStyle=`#161e1c`,t.fillRect(0,0,1024,256),t.strokeStyle=`#9e774f`,t.lineWidth=7,t.strokeRect(12,12,1e3,232),t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#f0dcb4`,t.font=`bold `+(o?90:108)+`px Georgia`,t.fillText(e,512,o?103:137,950),o&&(t.font=`23px sans-serif`,t.fillStyle=`#bb9f7e`,t.fillText(o,512,194,900))}),c=new U;return c.position.set(r,i,a),this.staticRoot.add(c),this.box(t+.12,n+.12,.14,this.wood,0,0,0,c),this.mesh(new K(t,n),this.mat(0xffffff,s),0,0,.08,c),c}walls(){let{cols:e,rows:t,grid:n}=this.maze;this.box(e*J,.12,t*J,v4(this,`rafters`,`#303b32`,`wood`),(e-1)*J/2,3.48,(t-1)*J/2);for(let r=0;r<t;r++)for(let t=0;t<e;t++)n[r][t]&&(this.box(J,3.35,J,this.wall,t*J,1.675,r*J),(t+r)%4==0&&this.box(.09,3.48,.09,this.wood,t*J+J*.49,1.74,r*J+J*.49));for(let n=3;n<t-3;n+=4)this.box((e-2)*J,.05,J*.8,this.wall,(e-1)*J/2,3.45,n*J),this.box((e-2)*J,.12,.12,this.wood,(e-1)*J/2,3.33,n*J);let r=this.maze.end.x*J;this.sign(`AUSGANG`,1.8,.46,r,2.4,-J*.51).rotation.y=Math.PI;for(let e of[-1.04,1.04])this.box(.1,2.7,.1,this.wood,r+e,1.35,-J*.47)}pumpkin(e,t,n=.4,r=this.staticRoot){let i=new U;i.position.set(e,0,t),i.rotation.y=this.rng()*1.4-.7,r.add(i);let a=new hf(n,24,16),o=a.getAttribute(`position`);for(let e=0;e<o.count;e++){let t=o.getX(e),n=o.getZ(e),r=1+.09*Math.cos(Math.atan2(n,t)*9);o.setXYZ(e,t*r,o.getY(e)*.78,n*r)}a.computeVertexNormals(),this.mesh(a,this.mat(0xc76621),0,n*.76,0,i),this.mesh(new G(n*.07,n*.09,n*.45,6),this.wood,0,n*1.6,0,i).rotation.z=.28;let s=this.mat(0xffc15b,null,!0);for(let e of[-.29,.29]){let t=new Cu;t.moveTo(-n*.13,0),t.lineTo(n*.13,0),t.lineTo(0,n*.2),t.closePath(),this.mesh(new pf(t),s,e*n,n*.83,n*.92,i)}return this.mesh(new gf(n*.27,n*.045,4,12,Math.PI),s,0,n*.65,n*.94,i).rotation.z=Math.PI,i}lantern(e,t,n){this.box(.26,.39,.24,this.dark,e,t,n),this.box(.18,.27,.25,this.glow,e,t,n),this.box(.33,.06,.32,this.dark,e,t+.22,n),this.box(.3,.06,.3,this.dark,e,t-.22,n);for(let r of[-.12,.12])this.box(.028,.4,.028,this.dark,e+r,t,n+.13);this.mesh(new gf(.09,.015,4,12),this.wood,e,t+.32,n)}outside(){sx(this)}ghost(e,t,n=[]){h3(this,e,t,n)}skeleton(e,t,n){g3(this,e,t,n)}spider(e,t){return v3(this,e,t)}doll(e,t,n=[]){_3(this,e,t,n)}web(e,t,n,r=1){let i=[];for(let e=0;e<9;e++){let t=e/9*Math.PI*2;i.push(new V,new V(Math.cos(t)*r,Math.sin(t)*r,0))}for(let e=1;e<5;e++)for(let t=0;t<9;t++){let n=t/9*Math.PI*2,a=(t+1)/9*Math.PI*2;i.push(new V(Math.cos(n)*e*r/4,Math.sin(n)*e*r/4,0),new V(Math.cos(a)*e*r/4,Math.sin(a)*e*r/4,0))}let a=new go().setFromPoints(i);this.geometries.add(a);let o=new Tc({color:0xb4b3a5,transparent:!0,opacity:.55});this.materials.set(`web`+e+n,o);let s=new ul(a,o);s.position.set(e,t,n),this.scene.add(s)}corn(e,t){let n=this.mat(6647363);n.side=2;for(let r=0;r<15;r++){let r=e+this.rng()*1.35,i=t+this.rng()*1.25,a=1.6+this.rng()*.9;this.mesh(new G(.014,.025,a,5),this.mat(9144395),r,a/2,i);for(let e=0;e<3;e++)this.mesh(new K(.2,.8),n,r+Math.sin(e*2.8)*.18,.5+e*.45,i+.05).rotation.set(.35,e*2.8,.4);this.sphere(.06,.18,.06,this.mat(9144395),r+.04,a*.65,i)}}loadImage(e,t){a4(this,e,t)}photo(e,t,n){let r=document.createElement(`canvas`);r.width=r.height=2;let i=new or(r);i.colorSpace=ft,i.needsUpdate=!0,this.textures.add(i),this.loadImage(`./assets/adult/`+e+`.webp`,e=>{i.image=e,i.needsUpdate=!0}),this.box(1.12,1.54,.08,this.wood,t,1.4,n),this.mesh(new K(.99,1.39),this.mat(0xffffff,i),t,1.4,n+.047)}station(e){let t=this.staticRoot.children.length,n=t8(this,e),r=new U,i=[],a=this.mode===`kids`,o=new U;o.userData.roomStation=e;for(let e of this.staticRoot.children.slice(t))o.add(e);this.staticRoot.add(o);let s=Object.keys(this.guestRooms).find(t=>this.guestRooms[t]===e.theme),c=s?`guest`:gy[e.theme].actor,l=n.position;if(e.actorPosition=l,e.triggerPosition={x:l.x-n.direction.x*Cy,z:l.z-n.direction.z*Cy},e.approachPosition=n.approach,!c2(this.maze,l.x,l.z,this.boxes,.3)||!c2(this.maze,e.approachPosition.x,e.approachPosition.z,this.boxes,.3))throw Error(`Room route is obstructed: `+e.theme);r.position.set(l.x,0,l.z),r.rotation.y=n.yaw,this.scene.add(r);let u=null;s?u=Sx(this,r,s,i):c===`spider`?this.spider(r,a):c===`ghost`?this.ghost(r,a,i):c===`skeleton`?this.skeleton(r,a,i):c===`doll`?this.doll(r,a,i):c===`bear`?y3(this,r,a):x3(this,r,a,c,i);let d=u?.scale??n.scale;r.scale.setScalar(d);let f={root:r,station:e,base:r.position.clone(),baseYaw:n.yaw,baseScale:d,until:0,started:0,variant:0,arms:i,kind:c,guest:s,costume:u};c===`spider`&&(f.base.y=2.2),r.position.copy(f.base),r.visible=a,this.actors.push(f)}hall(e){let t=e.actorPosition={x:e.x*J,z:e.z*J};e.triggerPosition={x:t.x-e.dx*Cy,z:t.z-e.dz*Cy},e.approachPosition={x:t.x-e.dx*.78,z:t.z-e.dz*.78};let n=new U,r=[];n.position.set(t.x,0,t.z),n.visible=!1,this.scene.add(n),x3(this,n,this.mode===`kids`,`zombie`,r),this.actors.push({root:n,station:e,base:n.position.clone(),baseYaw:0,baseScale:1,until:0,started:0,variant:0,arms:r,kind:`zombie`})}canScare(e,t){if(!this.rules.scares||r2(e,t)>(e.triggerRadius??e.radius))return!1;let n=e.actorPosition,r=n.x-t.x,i=n.z-t.z,a=Math.max(1,Math.ceil(Math.hypot(r,i)/.21));for(let e=0;e<=a;e++)if(!c2(this.maze,t.x+r*e/a,t.z+i*e/a,this.boxes,.18))return!1;return!0}activate(e,t,n,r,i){if(!this.canScare(e,r))return!1;let a=this.actors.find(t=>t.station.id===e.id);if(!a)return!1;let o=Math.hypot(r.x-a.base.x,r.z-a.base.z),s=o>.01?r:e.triggerPosition,c=s.x-a.base.x,l=s.z-a.base.z,u=Math.min(i.reducedMotion?0:.58,o-wy)/Math.max(.01,Math.hypot(c,l)),d=l2(this.maze,a.base,c*u,l*u,this.boxes);return a.until=n+e.duration,a.started=n,a.variant=t,a.walked=Math.hypot(d.x-a.base.x,d.z-a.base.z),a.root.visible=!0,a.root.position.set(d.x,a.base.y,d.z),a.root.rotation.y=Math.atan2(c,l),this.revealedActor=a,this.details.jumps??=[],this.details.jumps.push({id:e.id,distance:r2(e,r),actorDistance:o,walked:a.walked,guest:a.guest}),e.kind===`corridor`&&this.details.hallEncounters++,!0}tick(e,t,n,r){let i=Math.max(0,Math.min(.1,e-this.previousTime));this.previousTime=e;let a=n2(this.maze,t);this.passage.update(i,!!a?.bent),this.torch.visible=this.rules.flashlight,this.rules.animation||(r={...r,reducedMotion:!0}),cx(this,e,t,i,r),this.movie.update(t),this.exitSky.visible=t.z<1.6,this.staticRoot.visible=t.z<this.garage.frontZ+2,d6(this,e,r,t),r8(this,e,t,r,i),i3(this,t,e,r),o3(this);for(let n of this.actors){let a=e-n.started,o=this.rules.scares&&e<n.until&&a<1,s=n.station.kind,c=Math.hypot(t.x-n.root.position.x,t.z-n.root.position.z);if(o){n.root.visible=c<20,n.root.rotation.y=Math.atan2(t.x-n.root.position.x,t.z-n.root.position.z);let o=a>.7&&!r.reducedMotion,l=o?n.base:t,u=l.x-n.root.position.x,d=l.z-n.root.position.z,f=Math.hypot(u,d),p=o?3.5:r.reducedMotion?1.6:5.7,m=Math.min(p*i,Math.max(0,f-(o?0:wy)));if(m>0){let e=l2(this.maze,n.root.position,u/f*m,d/f*m,this.boxes);n.walked+=Math.hypot(e.x-n.root.position.x,e.z-n.root.position.z),n.root.position.x=e.x,n.root.position.z=e.z}let h={spider:.2,bear:1.04,ghost:1.89,skeleton:1.74,doll:1.69}[n.kind]||1.76,g=n.costume?0:_y-h*n.baseScale,_=r.reducedMotion?0:.46;if(n.root.position.y=n.base.y+(g-n.base.y)*Math.min(1,_+(1-_)*a/.18),n.costume){let{head:e,lean:t}=n.costume;e.rotation.z=r.reducedMotion?t*.38:t+Math.sin(a*5.7)*.043,e.rotation.x=r.reducedMotion?0:.09+Math.sin(a*4.4)*.06}let v=n.costume?.reach??(n.kind===`zombie`?.8:0);for(let t=0;t<n.arms.length;t++){let i=n.arms[t],a=e*5+(i.userData.phase??t),o=r.reducedMotion?0:Math.sin(a);i.userData.isLeg?i.rotation.x=o*(s===`corridor`?.32:.12):(i.rotation.z=o*.12,i.rotation.x=-v+o*(v?.12:.2))}}else{n.root.position.copy(n.base),n.root.rotation.set(0,n.baseYaw,0),n.root.scale.setScalar(n.baseScale),n.root.visible=s!==`corridor`&&c<19&&this.mode===`kids`;for(let e of n.arms)e.rotation.set(0,0,0)}}let o=this.revealedActor;o?.root.visible&&this.rules.scares?(this.revealLight.position.copy(o.root.position),this.revealLight.position.y+=1.3,this.revealLight.intensity=10*Math.min(1,Math.max(0,(1-(e-o.started))/.2))):this.revealLight.intensity=0;for(let{root:e,x:n,z:r}of this.sections)e.visible=Math.abs(t.x-n)<37&&Math.abs(t.z-r)<37;let s=t.z>this.garage.backZ+.2;this.exteriorViewing=s;let c=this.maze.stations.map(e=>({s:e,d:Math.hypot(e.x*J-t.x,e.z*J-t.z)})).sort((e,t)=>e.d-t.d);for(let t=0;t<3;t++)if(this.lamps[t].visible=!0,this.lamps[t].intensity=0,s){let e=[[-1,2.7,7],[3,2.5,9],[-4,2.5,10]][t];this.lamps[t].position.set(this.exteriorOffset.x+e[0],e[1],this.exteriorOffset.z+e[2]),this.lamps[t].intensity=this.mode===`kids`?10:9,this.lamps[t].color.setHex([8625565,9600101,7442334][t])}else if(c[t]){let n=c3(this.mode,e,r.reducedMotion,c[t].s.theme,c[t].d<5.4&&!this.passage.inside);this.lamps[t].intensity=(this.mode===`kids`?10:3.2)*n.gain,this.lamps[t].position.set(c[t].s.x*J,2.65,c[t].s.z*J),this.lamps[t].color.setHex(n.color??(this.mode===`kids`?[0xffab5d,0xc1b0e1,0x9ed3bc][t]:{witch:7492763,web:4089208,nursery:8080232,basement:7627585,circus:8801114,living:5007962,bathroom:4878971,clinic:4881253,contaminated:6651975,corn:7956803,church:6904707,cemetery:4877173}[c[t].s.theme]))}if(!s&&c[0].s.theme===`web`&&c[0].d<10){let e=c[0].s,t=1-gn.smoothstep(c[0].d,6,10);for(let n=0;n<3;n++){let r=this.lamps[n];n>0?(r.position.set(e.x*J+(n===1?-3.3:3.3),2.56,e.z*J+(n===1?2.45:-2.42)),r.color.setHex(n===1?9559284:0xffc477),r.intensity=(this.mode===`kids`?4.5:13)*t):(r.color.lerp(e5,.66),r.intensity+=(this.mode===`kids`?4:12.5)*t)}}if(!s&&c[0].s.theme===`witch`&&c[0].d<10){let e=this.lamps[0],t=c[0].d,n=1-gn.smoothstep(t,6,10);e.color.lerp(Ex,n*.92),e.intensity+=n*(this.mode===`kids`?3.5:14.5),e.position.y=2.42}if(this.exitSky.visible)for(let[e,t]of this.lamps.entries())t.color.setHex(e===0?7508879:0xffae68),t.position.set(this.maze.end.x*J+(e===0?0:e===1?2.45:-2.45),e===0?3.7:2.5,e===0?-8:-5.84),t.intensity=this.mode===`kids`?3.4:7;this.hemisphere.intensity=this.mode===`kids`?1.85:.16,this.moonlight.intensity=this.mode===`kids`?1.5:.18,r.reducedMotion||(this.dust.position.y=Math.sin(e*.2)*.07)}spiderRoom(e){u6(this,e)}mergeParts(e){for(let t of[...e.children])t instanceof U&&this.mergeParts(t);let t=new Map;for(let n of[...e.children]){if(!(n instanceof oc)||Array.isArray(n.material))continue;n.updateMatrix();let r=n.geometry.clone().applyMatrix4(n.matrix),i=t.get(n.material)||[];i.push(r),t.set(n.material,i),e.remove(n)}for(let[n,r]of t){let t=l3(r,!1);for(let e of r)e.dispose();t&&(this.geometries.add(t),e.add(new oc(t,n)))}}mergeStatic(){this.staticRoot.updateMatrixWorld(!0),this.sections=[];let e=new Map,t=(t,n)=>{let r=new Map;e.set(n,r),t.traverse(e=>{if(e instanceof ol){let t=e.geometry.clone().applyMatrix4(e.matrixWorld);this.geometries.add(t),n.add(e instanceof ul?new ul(t,e.material):new ol(t,e.material));return}if(!e.isMesh||Array.isArray(e.material))return;let t=e.geometry.clone().applyMatrix4(e.matrixWorld),i=r.get(e.material)||[];i.push(t),r.set(e.material,i)})},n=new U;for(let e of[...this.staticRoot.children]){let n=e.userData.roomStation;if(!n)continue;let r=new U;this.sections.push({root:r,x:n.x*J,z:n.z*J}),t(e,r),e.removeFromParent()}t(this.staticRoot,n),this.staticRoot.clear();for(let[t,n]of e){for(let[e,r]of n){let n=l3(r,!1);for(let e of r)e.dispose();n&&(this.geometries.add(n),t.add(new oc(n,e)))}this.staticRoot.add(t)}}dispose(){if(!this.disposed){this.disposed=!0,this.movie?.dispose(),this.tvMovie?.dispose(),this.exterior?.dispose(),this.maps?.clear(),this.scene.traverse(e=>{e instanceof vc&&e.dispose()});for(let e of this.materials.values())e.dispose();for(let e of this.textures)e.dispose();for(let e of this.geometries)e.dispose();this.scene.clear()}}},n5=class{keys=new Set;stick={x:0,y:0};lookX=0;lookY=0;enabled=!1;stickPointer=null;lookPointer=null;locked=!1;constructor(e,t,n,r,i){this.canvas=e,this.pad=t,this.thumb=n,addEventListener(`keydown`,e=>{if(!this.enabled||e.target?.matches(`input,select`))return;let t=e.key.toLowerCase();[`w`,`a`,`s`,`d`,`arrowup`,`arrowdown`,`arrowleft`,`arrowright`,`e`,`escape`,` `].includes(t)&&e.preventDefault(),this.keys.add(t),t===`escape`&&r(),!e.repeat&&t===`e`&&i()}),addEventListener(`keyup`,e=>this.keys.delete(e.key.toLowerCase())),addEventListener(`blur`,()=>this.clear());let a=e=>{let r=t.getBoundingClientRect(),i=r.width*.32,a=(e.clientX-r.left-r.width/2)/i,o=(e.clientY-r.top-r.height/2)/i,s=Math.hypot(a,o);s>1&&(a/=s,o/=s),this.stick={x:Math.abs(a)<.1?0:a,y:Math.abs(o)<.1?0:o},n.style.transform=`translate(`+a*i+`px,`+o*i+`px)`};t.addEventListener(`pointerdown`,e=>{this.enabled&&(e.preventDefault(),this.stickPointer=e.pointerId,t.setPointerCapture(e.pointerId),a(e))}),t.addEventListener(`pointermove`,e=>{e.pointerId===this.stickPointer&&a(e)});let o=e=>{e.pointerId===this.stickPointer&&(this.stickPointer=null,this.stick={x:0,y:0},n.style.transform=``)};for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(e,o);e.addEventListener(`pointerdown`,t=>{this.enabled&&(this.lookPointer=t.pointerId,this.oldLook={x:t.clientX,y:t.clientY},e.setPointerCapture(t.pointerId))}),e.addEventListener(`pointermove`,t=>{this.enabled&&(document.pointerLockElement===e?(this.lookX+=t.movementX,this.lookY+=t.movementY):t.pointerId===this.lookPointer&&(this.lookX+=t.clientX-this.oldLook.x,this.lookY+=t.clientY-this.oldLook.y,this.oldLook={x:t.clientX,y:t.clientY}))});let s=e=>{e.pointerId===this.lookPointer&&(this.lookPointer=null)};for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,s);e.addEventListener(`dblclick`,()=>{this.enabled&&matchMedia(`(pointer:fine)`).matches&&e.requestPointerLock?.()}),document.addEventListener(`pointerlockchange`,()=>{let t=document.pointerLockElement===e;this.locked&&!t&&this.enabled&&r(),this.locked=t})}clear(){this.keys.clear(),this.stick={x:0,y:0},this.lookX=0,this.lookY=0,this.stickPointer=null,this.lookPointer=null,this.thumb.style.transform=``}motion(){let e=(this.keys.has(`w`)||this.keys.has(`arrowup`)?1:0)-(this.keys.has(`s`)||this.keys.has(`arrowdown`)?1:0)-this.stick.y,t=+!!this.keys.has(`d`)-!!this.keys.has(`a`),n=+!!this.keys.has(`arrowright`)-!!this.keys.has(`arrowleft`)+this.stick.x,r=Math.max(1,Math.hypot(e,t));e/=r,t/=r;let i={x:this.lookX,y:this.lookY};return this.lookX=0,this.lookY=0,{forward:e,strafe:t,turn:n,look:i}}},r5=`./assets/adult/schreckstimmen-7d25073270.mp3`,i5=Object.freeze({witch:[0,1.38],web:[1.54,1.42],nursery:[3.12,1.27],basement:[4.55,1.62],circus:[6.33,1.75],living:[8.24,1.42],bathroom:[9.82,1.31],clinic:[11.29,1.49],contaminated:[12.94,1.86],corn:[14.96,1.22],church:[16.34,1.89],cemetery:[18.39,1.58],hallway0:[20.13,1.28],hallway1:[21.57,1.48],hallway2:[23.21,1.27],shock:[24.64,1.52]}),a5=Object.freeze({url:`./assets/adult/op-zimmer-loop-2adf815357.mp3`,gain:1.25,duckLevel:.16,attack:.015,release:.85}),o5=class{context=null;buses={};nodes=new Set;muted=!0;mode=`kids`;scene=`home`;scareCount=0;screamCount=0;thunderCount=0;menuThunderCount=0;shockCount=0;lastShock=null;rumbleBuffer=null;voiceBuffers=new Map;noiseBuffers=new Map;duckBus=null;duckStart=null;duckUntil=0;duckFrom=1;backgroundBuffer=null;backgroundLoading=null;backgroundFailed=!1;backgroundSource=null;backgroundGain=null;backgroundOffset=0;backgroundStartedAt=0;movieBuffer=null;movieLoading=null;movieFailed=!1;movieSource=null;movieGain=null;movieEpoch=0;scareBuffer=null;scareLoading=null;lastScream=null;constructor(e,{fetchAudio:t=(...e)=>globalThis.fetch(...e)}={}){this.settings=e,this.fetchAudio=t}connectContext(e){this.context=e;let t=e.createGain(),n=e.createDynamicsCompressor();t.gain.value=.5,n.threshold.value=-16,n.knee.value=16,n.ratio.value=8,n.attack.value=.005,n.release.value=.15,t.connect(n),n.connect(e.destination),this.buses.master=t,this.duckBus=e.createGain(),this.duckBus.gain.value=1,this.duckBus.connect(t);for(let n of[`music`,`ambient`,`effects`])this.buses[n]=e.createGain(),this.buses[n].connect(n===`effects`?t:this.duckBus);this.apply(this.settings)}duckValue(e){return this.duckStart===null||e<this.duckStart?this.duckFrom:e<this.duckStart+a5.attack?this.duckFrom+(a5.duckLevel-this.duckFrom)*(e-this.duckStart)/a5.attack:e<=this.duckUntil?a5.duckLevel:Math.min(1,a5.duckLevel+(1-a5.duckLevel)*(e-this.duckUntil)/a5.release)}duck(e=null,t=1.1){if(this.mode!==`adult`||this.scene!==`game`||!this.context||!this.duckBus)return;let n=this.context.currentTime,r=e??n,i=this.duckValue(n),a=this.duckStart!==null&&n<this.duckUntil+a5.release,o=a?Math.max(n,Math.min(this.duckStart,r-a5.attack)):Math.max(n,r-a5.attack),s=Math.max(a?this.duckUntil:0,r+t),c=this.duckBus.gain;c.cancelScheduledValues(n),c.setValueAtTime(i,n),o>n&&c.setValueAtTime(i,o),c.linearRampToValueAtTime(a5.duckLevel,o+a5.attack),c.setValueAtTime(a5.duckLevel,s),c.linearRampToValueAtTime(1,s+a5.release),this.duckFrom=i,this.duckStart=o,this.duckUntil=s}resetDuck(){if(this.duckStart=null,this.duckUntil=0,this.duckFrom=1,this.duckBus&&this.context){let e=this.duckBus.gain;e.cancelScheduledValues(this.context.currentTime),e.setValueAtTime(1,this.context.currentTime)}}async prepareBackground(e){if(e!==`adult`||!this.context)return null;if(this.backgroundBuffer)return this.backgroundBuffer;if(this.backgroundLoading)return this.backgroundLoading;let t=new AbortController,n=setTimeout(()=>t.abort(),8e3);return this.backgroundLoading=(async()=>{try{let e=await this.fetchAudio(a5.url,{signal:t.signal});if(!e.ok)throw Error(`Background audio unavailable`);let n=await e.arrayBuffer(),r=await this.context.decodeAudioData(n);if(!r||!Number.isFinite(r.duration)||r.duration<=0)throw Error(`Invalid background audio`);return this.backgroundBuffer=r,this.backgroundFailed=!1,r}catch{return this.backgroundFailed=!0,null}finally{clearTimeout(n),this.backgroundLoading=null}})(),this.backgroundLoading}playBackground(){let e=this.context;if(this.mode!==`adult`||this.scene!==`game`||!e||!this.backgroundBuffer)return!1;let t=this.backgroundSource=e.createBufferSource(),n=this.backgroundGain=e.createGain();return t.buffer=this.backgroundBuffer,t.loop=!0,t.loopStart=0,t.loopEnd=t.buffer.duration,this.backgroundOffset%=t.buffer.duration,this.backgroundStartedAt=e.currentTime,n.gain.setValueAtTime(0,e.currentTime),n.gain.linearRampToValueAtTime(a5.gain,e.currentTime+.35),t.connect(n),n.connect(this.buses.music),t.start(0,this.backgroundOffset),this.keep(t),!0}backgroundState(){return{ready:!!this.backgroundBuffer,playing:!!this.backgroundSource,duration:this.backgroundBuffer?.duration||0,offset:this.backgroundOffset,duckUntil:this.duckUntil,level:this.duckBus?.gain.value??1,failed:this.backgroundFailed}}async prepareMovie(e){if(e!==`adult`||!this.context)return null;if(this.movieBuffer)return this.movieBuffer;if(this.movieLoading)return this.movieLoading;let t=new AbortController,n=setTimeout(()=>t.abort(),8e3);return this.movieLoading=(async()=>{try{let e=await this.fetchAudio(S8.audio,{signal:t.signal});if(!e.ok)throw Error(`Movie audio unavailable`);let n=await this.context.decodeAudioData(await e.arrayBuffer());if(!n||!Number.isFinite(n.duration)||n.duration<=0)throw Error(`Invalid movie audio`);return this.movieBuffer=n,this.movieFailed=!1,n}catch{return this.movieFailed=!0,null}finally{clearTimeout(n),this.movieLoading=null}})(),this.movieLoading}syncMovie(e,t=0){let n=this.context;if(this.mode===`adult`&&this.scene===`game`&&n&&this.movieBuffer||(e=!1),!e){this.stopMovie();return}let r=this.movieBuffer.duration,i=Math.max(0,t)%r,a=(n.currentTime-this.movieEpoch)%r,o=Math.abs(a-i);if(this.movieSource&&Math.min(o,r-o)>.3&&this.stopMovie(),!this.movieSource){let e=this.movieSource=n.createBufferSource(),t=this.movieGain=n.createGain();if(e.buffer=this.movieBuffer,e.loop=!0,t.gain.value=S8.audioGain,e.connect(t),t.connect(this.buses.music),this.movieEpoch=n.currentTime-i,e.start(0,i),this.keep(e),this.backgroundGain){let e=this.backgroundGain.gain;e.cancelScheduledValues(n.currentTime),e.setTargetAtTime(a5.gain*.2,n.currentTime,.12)}}}stopMovie(){if(!this.movieSource)return;let e=this.movieSource;this.movieSource=null;try{e.stop(),e.disconnect()}catch{}if(this.nodes.delete(e),this.movieGain?.disconnect(),this.movieGain=null,this.backgroundGain&&this.context){let e=this.backgroundGain.gain;e.cancelScheduledValues(this.context.currentTime),e.setTargetAtTime(a5.gain,this.context.currentTime,.18)}}movieState(){return{ready:!!this.movieBuffer,playing:!!this.movieSource,duration:this.movieBuffer?.duration||0,failed:this.movieFailed}}async prepareScares(e){if(e!==`adult`||!this.context)return null;if(this.scareBuffer)return this.scareBuffer;if(this.scareLoading)return this.scareLoading;let t=new AbortController,n=setTimeout(()=>t.abort(),6e3);return this.scareLoading=(async()=>{try{let e=await this.fetchAudio(r5,{signal:t.signal});if(!e.ok)return null;let n=await this.context.decodeAudioData(await e.arrayBuffer());return n.duration<i5.shock[0]+i5.shock[1]?null:(this.scareBuffer=n,n)}catch{return null}finally{clearTimeout(n),this.scareLoading=null}})(),this.scareLoading}scareState(){return{ready:!!this.scareBuffer,cues:this.scareBuffer?Object.keys(i5).length:0,last:this.lastScream}}async unlock(){try{if(!this.context){let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;this.connectContext(new e)}return await this.context.resume(),this.context.state===`running`}catch{return!1}}apply(e){this.settings=e;for(let t of[`music`,`ambient`,`effects`])this.buses[t]&&(this.buses[t].gain.value=this.muted?0:e[t])}keep(e){this.nodes.add(e),e.onended=()=>this.nodes.delete(e)}tone(e,t,n,r=`effects`,i=0,a=e,o=0){let s=this.context;if(!s)return;let c=s.currentTime+i;r===`effects`&&this.duck(c,t+.15);let l=s.createOscillator(),u=s.createGain(),d=s.createStereoPanner();l.type=this.mode===`kids`?`sine`:`triangle`,l.frequency.setValueAtTime(e,c),l.frequency.exponentialRampToValueAtTime(Math.max(20,a),c+t),u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(Math.min(.3,n),c+.035),u.gain.exponentialRampToValueAtTime(1e-4,c+t),d.pan.value=Math.min(1,Math.max(-1,o)),l.connect(u),u.connect(d),d.connect(this.buses[r]),l.start(c),l.stop(c+t+.01),this.keep(l)}noise(e,t,n,r,i=0){let a=this.context;if(!a)return;n===`effects`&&this.duck(null,e+.15);let o=this.noiseBuffer(e),s=a.createBufferSource(),c=a.createBiquadFilter(),l=a.createGain(),u=a.createStereoPanner();s.buffer=o,c.type=`lowpass`,c.frequency.value=r,l.gain.value=t,u.pan.value=Math.max(-1,Math.min(1,i)),s.connect(c),c.connect(l),l.connect(u),u.connect(this.buses[n]),s.start(),this.keep(s)}begin(e,t=!1){this.stop(),t&&(this.backgroundOffset=0),(t||e===`kids`)&&(this.lastScream=null),this.scene=`game`,this.mode!==e&&(this.scareCount=0),this.mode=e;let n=this.context;if(!n)return;if(!this.playBackground())for(let t of e===`kids`?[174.61,261.63]:[55,82.41]){let r=n.createOscillator(),i=n.createGain();r.type=`sine`,r.frequency.value=t,i.gain.value=e===`kids`?.035:.055,r.connect(i),i.connect(this.buses.music),r.start(),this.keep(r)}let r=n.createBuffer(1,n.sampleRate*4,n.sampleRate),i=r.getChannelData(0),a=0;for(let e=0;e<i.length;e++)a=(a+Math.random()*.04-.02)/1.01,i[e]=a;let o=n.createBufferSource(),s=n.createBiquadFilter(),c=n.createGain();o.buffer=r,o.loop=!0,s.type=`lowpass`,s.frequency.value=500,c.gain.value=.25,o.connect(s),s.connect(c),c.connect(this.buses.ambient),o.start(),this.keep(o)}step(){this.noise(.11,.09,`ambient`,this.mode===`kids`?750:450)}scare(e,t,n,r){if(this.mode===`kids`)return;this.duck(null,2.6),this.scareCount++;let i=.075+n*.015;if(e===`church`)for(let e=0;e<4;e++)this.tone(146.83*(e+1),1.6,.057/(e+1),`effects`,e*.018,146.83*(e+1),r);if(e===`circus`)for(let e=0;e<4;e++)this.tone([329,311,294,220][e],.28,.048,`effects`,e*.14,110,r);if(e===`bathroom`)for(let e=0;e<3;e++)this.tone(650-e*90,.12,.048,`effects`,e*.22,210,r);this.noise(e===`web`?1.1:.7,i,`effects`,e===`clinic`?1700:850,r),this.tone(80+t*24,1.3,i,`effects`,.02,36,r),[`nursery`,`circus`,`basement`].includes(e)&&this.tone(340,.65,.053,`effects`,.15,105,r)}noiseBuffer(e){let t=this.context;if(!t)return null;if(this.noiseBuffers.has(e))return this.noiseBuffers.get(e);let n=t.createBuffer(1,Math.ceil(t.sampleRate*e),t.sampleRate),r=n.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=(Math.random()*2-1)*Math.sin(Math.PI*e/r.length);return this.noiseBuffers.set(e,n),n}voiceBuffer(e=0){let t=this.context;if(!t)return null;if(e=(e%3+3)%3,this.voiceBuffers.has(e))return this.voiceBuffers.get(e);let n=.85,r=t.createBuffer(1,Math.ceil(t.sampleRate*n),t.sampleRate),i=r.getChannelData(0),a=0;for(let r=0;r<i.length;r++){let o=r/t.sampleRate,s=e===0?620-260*o+45*Math.sin(o*37):e===1?73+18*Math.sin(o*21):230+140*Math.sin(o*3.1)+28*Math.sin(o*43);a+=2*Math.PI*s/t.sampleRate;let c=e===1?Math.tanh(2.4*(Math.sin(a)+.6*Math.sin(a*2))):Math.sin(a)+.5*Math.sin(a*3)+.2*Math.sin(a*7),l=(Math.random()*2-1)*(e===1?.28:.15),u=Math.min(1,o/.009)*Math.max(0,1-o/n)**(e===1?.35:.65);i[r]=Math.max(-1,Math.min(1,(c*.38+l)*u))}return this.voiceBuffers.set(e,r),r}prepare(e){if(this.context&&(this.noiseBuffer(.11),e===`adult`)){for(let e=0;e<3;e++)this.voiceBuffer(e);for(let e of[.7,1.1])this.noiseBuffer(e);this.prepareRumble()}}scream(e=`shock`,t=null,n=0,r=0){if(this.mode===`kids`)return;this.screamCount++;let i=this.context;if(!i)return;let a=e===`hallway`?`hallway`+r:e;a===this.lastScream&&e===`hallway`&&(a=`hallway`+(r+1)%3),Object.hasOwn(i5,a)||(a=`shock`),this.lastScream=a;let o=i.createBufferSource(),s=i.createGain(),[c,l]=i5[a],u=!!this.scareBuffer;o.buffer=this.scareBuffer??this.voiceBuffer(typeof e==`number`?e:r);let d=a===`shock`?1:[1,.945,1.065][r]??1;if(d!==1&&(o.playbackRate.value=d),s.gain.value=u?.72:.5,o.connect(s),n){let e=i.createStereoPanner();e.pan.value=Math.min(.85,Math.max(-.85,n)),s.connect(e),e.connect(this.buses.effects)}else s.connect(this.buses.effects);this.duck(t,u?l/d:1.1),u?o.start(t??i.currentTime,c,l):o.start(t??i.currentTime),this.keep(o)}menu(){this.stop(),this.scene=`home`}thunder(e=null){this.scene===`game`&&this.mode!==`kids`&&(this.duck(e,2.4),this.thunderCount++,this.rumble(e,.46))}menuThunder(){this.scene!==`home`||this.muted||this.context?.state!==`running`||(this.menuThunderCount++,this.rumble(null,.28))}shock(){if(this.scene!==`game`||this.mode===`kids`)return;this.shockCount++;let e=this.context?this.context.currentTime+.035:null;this.lastShock={at:e,duration:1.5},this.thunder(e),this.scream(0,e)}rumble(e=null,t=.4){let n=this.context;if(!n||this.muted)return;this.prepareRumble();let r=n.createBufferSource(),i=n.createBiquadFilter(),a=n.createGain();r.buffer=this.rumbleBuffer,i.type=`lowpass`,i.frequency.value=1150,a.gain.value=t,r.connect(i),i.connect(a),a.connect(this.buses.effects),r.start(e??n.currentTime),this.keep(r)}prepareRumble(){let e=this.context;if(!e||this.rumbleBuffer)return;let t=(this.rumbleBuffer=e.createBuffer(1,Math.ceil(e.sampleRate*2.2),e.sampleRate)).getChannelData(0),n=0;for(let r=0;r<t.length;r++){let i=r/e.sampleRate,a=Math.random()*2-1;n=(n+a*.06)/1.025;let o=Math.min(1,i/.008),s=a*.52*Math.exp(-i*12),c=n*2.2*Math.exp(-i*1.6)*(1+.22*Math.sin(i*23));t[r]=(s+c)*o}}finish(){for(let e=0;e<4;e++)this.tone([261.63,329.63,392,523.25][e],.8,.12,`effects`,e*.18)}stop(){this.stopMovie(),this.backgroundSource&&this.backgroundBuffer&&this.context&&(this.backgroundOffset=(this.backgroundOffset+Math.max(0,this.context.currentTime-this.backgroundStartedAt))%this.backgroundBuffer.duration),this.backgroundSource=null,this.backgroundGain?.disconnect(),this.backgroundGain=null,this.resetDuck();for(let e of this.nodes)try{e.stop(),e.disconnect()}catch{}this.nodes.clear()}async pause(){this.stop();try{await this.context?.suspend()}catch{}}},s5=class{registration=null;install=null;reload=!1;checking=null;lastCheck=0;timer=null;constructor(e,t){this.onUpdate=e,this.onOffline=t,addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),this.install=e}),navigator.serviceWorker?.addEventListener(`controllerchange`,()=>{this.reload&&location.reload()}),navigator.serviceWorker?.addEventListener(`message`,e=>{e.data?.type===`MODE_CACHED`&&t(`Auch die Erwachsenen-Edition ist offline bereit.`)}),addEventListener(`online`,()=>void this.check(!0)),addEventListener(`focus`,()=>void this.check()),document.addEventListener(`visibilitychange`,()=>{document.hidden||this.check(!0)})}async register(){if(`serviceWorker`in navigator)try{let e=await navigator.serviceWorker.register(new URL(`./sw.js`,document.baseURI),{updateViaCache:`none`});this.registration=e,e.addEventListener(`updatefound`,()=>{let t=e.installing;t?.addEventListener(`statechange`,()=>{t.state===`installed`&&this.notifyUpdate()})}),this.notifyUpdate(),await this.check(!0),this.timer=setInterval(()=>{document.hidden||this.check()},6e4),navigator.serviceWorker.ready.then(()=>this.onOffline(`Kinder-Edition offline bereit.`))}catch{}}notifyUpdate(){let e=this.registration;return!e?.active||!e.waiting||e.active===e.waiting?!1:(this.onUpdate(),!0)}async check(e=!1){return!this.registration||navigator.onLine===!1?!1:this.notifyUpdate()?!0:this.checking?this.checking:!e&&Date.now()-this.lastCheck<15e3?!1:(this.lastCheck=Date.now(),this.checking=this.registration.update().then(()=>(this.notifyUpdate(),!0)).catch(()=>!1).finally(()=>{this.checking=null}),this.checking)}update(){return this.registration?.waiting?(this.reload=!0,this.registration.waiting.postMessage({type:`INSTALL_UPDATE`}),!0):!1}cacheAdult(e){navigator.serviceWorker?.ready.then(t=>t.active?.postMessage({type:`CACHE_ADULT`,movie:e})).catch(()=>{})}async installApp(){if(!this.install)return!1;let e=this.install;return await e.prompt(),await e.userChoice,this.install=null,!0}},Z=e=>document.getElementById(e),c5=`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>`;Z(`app`).innerHTML=[`<div id="house-view" class="house-view" data-render="photo" aria-hidden="true"><img src="./assets/house-front.webp" alt="Das echte Gruselhaus Albersdorf von vorne" fetchpriority="high"><div class="house-vignette"></div></div><main id="landing"><header class="topbar"><a class="brand" href="./spiel.html" aria-label="Gruselhaus Albersdorf – Startseite"><img src="./assets/logo.svg" alt="Gruselhaus Albersdorf" width="82" height="82"></a><nav aria-label="Spieloptionen"><button id="sound-toggle" class="quiet" aria-pressed="false" aria-label="Ton einschalten">♫ <span>Ton aus</span></button><button id="settings-home" class="quiet" aria-label="Einstellungen">⚙</button></nav></header>`,`<section class="hero"><h1>Komm <em>herein.</em></h1></section>`,`<section class="edition-picker" aria-label="Edition auswählen"><div class="edition-grid"><button id="choose-kids" class="edition kids"><span class="edition-icon"><svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M7 25V13a9 9 0 0 1 18 0v12l-4-3-5 4-5-4-4 3Z"/><path d="M12 12v3m8-3v3m-7 4q3 3 6 0"/></svg></span><span class="edition-copy"><strong>Kinder</strong><small>Ruhig · Licht an</small></span><span class="edition-arrow">`+c5+`</span></button><button id="choose-adult" class="edition adult"><span class="edition-icon"><svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M25 21A12 12 0 0 1 11 5a12 12 0 1 0 14 16Z"/><path d="m24 4 1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3Z"/></svg></span><span class="edition-copy"><strong>Erwachsene</strong><small>18+ · Licht aus</small></span><span class="edition-arrow">`+c5+`</span></button></div></section>`,`<footer class="footer"><div><button id="about-open" aria-label="Über das Spiel">ⓘ</button><button id="install-open">Als App nutzen</button><span>v`+vy+`</span></div></footer></main>`,`<div id="loading-house" class="loading-house" role="status" hidden>Das Haus öffnet sich …</div>`,`<section id="intro" class="veil" hidden aria-label="Erwachsenen-Edition bestätigen"><div class="panel age-panel"><button id="intro-back" class="close" aria-label="Zurück zur Auswahl">×</button><button id="adult-confirm" class="primary wide">Ja, ich bin 18</button></div></section>`,`<div id="hall-darkness" hidden aria-hidden="true"></div><div id="face-scare" hidden aria-hidden="true"></div><section id="hud" hidden aria-label="Spielsteuerung"><div class="hud-top"><div class="hud-brand"><span id="mode-label"></span><strong id="area-label">Vor dem Gruselhaus</strong></div><div class="hud-actions"><button id="game-sound" class="hud-button" aria-pressed="false">♫ Ton an</button><button id="fullscreen" class="hud-button" aria-label="Vollbild umschalten">⛶</button><button id="leave-game" class="hud-button">Verlassen</button><button id="pause-game" class="hud-button">Ⅱ <span>Pause</span></button></div></div><div id="reticle" aria-hidden="true"></div><p id="caption" class="caption" role="status" aria-live="polite" hidden></p><div class="hud-bottom"><div class="joystick-wrap"><div id="joystick" role="group" aria-label="Steuerknüppel: vor und zurück laufen, links und rechts drehen"><span class="stick-ring"></span><span class="stick-north" aria-hidden="true">⌃</span><span class="stick-south" aria-hidden="true">⌄</span><span id="thumb"></span></div><small>LAUFEN & DREHEN</small></div><div class="game-help"><span class="desktop-help">WASD laufen · Maus ziehen · Esc Pause</span><span class="touch-help">Rechts wischen zum Umsehen</span></div><div class="game-buttons"><button id="watch-film" class="hud-button" hidden>Film ansehen</button><button id="complete-tour" class="hud-button" hidden>Rundgang beenden</button><button id="interact" class="hud-button" hidden>Hallo sagen</button></div></div></section>`,`<section id="pause" class="veil" hidden aria-labelledby="pause-title"><div class="panel compact"><h2 id="pause-title">Pause</h2><button id="resume-game" class="primary wide">Weiter `+c5+`</button><button id="settings-pause" class="secondary wide">Einstellungen</button><button id="restart-game" class="secondary wide">Neu starten</button><button id="home-game" class="text-button">Zur Auswahl</button></div></section>`,`<section id="finish" class="veil" hidden aria-labelledby="finish-title"><div class="panel compact"><h2 id="finish-title">Naschis verdient!</h2><p class="body-copy">Du hast es durchs Gruselhaus geschafft und eine Naschitüte mitgenommen.</p><button id="again-game" class="primary wide">Noch einen Rundgang `+c5+`</button><button id="finish-home" class="secondary wide">Zurück zur Auswahl</button></div></section>`,`<dialog id="settings-dialog" class="panel"><div class="dialog-head"><div><p class="eyebrow">DEIN RUNDGANG</p><h2>Einstellungen</h2></div><button id="settings-close" class="close" aria-label="Einstellungen schließen">×</button></div><p class="body-copy">So, wie es sich für dich gut anfühlt.</p>`,...[`music`,`ambient`,`effects`].map((e,t)=>`<div class="setting-row"><label for="`+e+`">`+[`Hintergrund`,`Umgebung`,`Geräusche`][t]+`</label><input id="`+e+`" type="range" min="0" max="100"><output id="`+e+`-value"></output></div>`),`<div class="setting-select"><label for="intensity">Schreckintensität<small>Wirkt in der Erwachsenen-Edition.</small></label><select id="intensity"><option value="1">Sanfter</option><option value="2">Normal</option><option value="3">Intensiver</option></select></div><div class="setting-row"><label for="sensitivity">Blicktempo</label><input id="sensitivity" type="range" min="30" max="200"><output id="sensitivity-value"></output></div><div class="setting-select"><label for="quality">Grafik</label><select id="quality"><option value="auto">Automatisch</option><option value="low">Akkuschonend</option><option value="high">Hohe Auflösung</option></select></div><label class="checkline"><input id="reducedMotion" type="checkbox"><span>Ruhige Kamera & reduzierte Bewegungen</span></label><button id="settings-done" class="primary wide">Fertig</button></dialog>`,`<dialog id="about-dialog" class="panel"><div class="dialog-head"><h2>Ein Stück Albersdorf.</h2><button id="about-close" class="close" aria-label="Schließen">×</button></div><p class="body-copy">Dieser Rundgang ist vom echten Gruselhaus Albersdorf inspiriert. Planengänge, Mais, Spinnweben und die Klinik-Kulisse greifen die bereitgestellten Veranstaltungsfotos auf.</p><p class="body-copy">Der Spielparcours ist eine eigene Interpretation. Beide Editionen führen durch dieselben zwölf Räume. Finde selbst den Ausgang – ohne Karte, Aufgaben oder Zeitdruck.</p><p class="small-note">Version `+vy+` · Keine Anmeldung · Kein Tracking · Einstellungen bleiben auf deinem Gerät, soweit dein Browser sie speichert.</p></dialog>`,`<dialog id="install-dialog" class="panel"><div class="dialog-head"><h2>Das Gruselhaus bleibt.</h2><button id="install-close" class="close" aria-label="Schließen">×</button></div><p class="body-copy">Lege das Spiel auf deinen Startbildschirm. Nach dem vollständigen Laden kannst du die Kinder-Edition auch ohne Internet spielen. Die Bilder der Erwachsenen-Edition werden nach deren Start gespeichert.</p><p class="body-copy">Im Browsermenü „App installieren“ oder „Zum Startbildschirm hinzufügen“ wählen. Auf iPhone und iPad findest du diese Option im Teilen-Menü.</p><button id="install-now" class="primary wide" hidden>App installieren</button><p id="offline-state" class="small-note">Der Offline-Status wird nach dem Laden geprüft.</p></dialog>`,`<section id="graphics-error" class="veil" hidden><div class="panel compact"><p class="eyebrow">DIE TÜR KLEMMT GERADE</p><h2>Die 3D-Ansicht braucht einen Neustart.</h2><p id="error-text" class="body-copy"></p><button id="retry-graphics" class="primary wide">Erneut versuchen</button></div></section><button id="update-button" hidden>Update installieren</button><div id="toast" role="status" aria-live="polite" hidden></div>`].join(``);var l5=!1,u5=`gruselhaus-guest-rooms`,d5={};function f5(){try{return JSON.parse(localStorage.getItem(u5))??d5}catch{return d5}}function p5(e){d5=e;try{localStorage.setItem(u5,JSON.stringify(e))}catch{}}var m5=Z(`face-scare`),h5=null,g5=0,_5=0,v5=null,y5=`home`,b5=`kids`,x5=0,S5=0,C5=0,w5=0,T5=0,E5={x:0,z:0},e7=0,t7=0,n7={...u2};try{let e=localStorage.getItem(`gruselhaus-settings`);n7=d2(JSON.parse(e||`null`)),e||(n7.reducedMotion=matchMedia(`(prefers-reduced-motion: reduce)`).matches)}catch{n7.reducedMotion=matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Q=new o5(n7),r7=Z(`scene`),i7,a7=null,o7=null,$=null,s7=null,c7=0,l7=0,u7=0,d7=1,f7=!1,p7=0,m7=null,h7=new n5(r7,Z(`joystick`),Z(`thumb`),()=>f9(),()=>d9()),g7=new s5(()=>{f7=!0,C7()},e=>{Z(`offline-state`).textContent=e});function _7(e,t){Z(e).hidden=!t}function v7(e){Z(`toast`).textContent=e,_7(`toast`,!0),clearTimeout(p7),p7=setTimeout(()=>_7(`toast`,!1),4200)}var y7=null,b7=!1,x7=function(e,t,n){let r=document.createElement(`section`);r.className=`veil`,r.id=`room-picker`,r.hidden=!0,r.setAttribute(`aria-labelledby`,`room-heading`),r.innerHTML=`
    <div class="panel test-panel">
      <header><div><p class="eyebrow">Entwicklungsmodus</p>
        <h2 id="room-heading">Startpunkt wählen</h2></div>
        <button id="room-back" class="close" aria-label="Zurück zur Spielauswahl">×</button></header>
      <button id="normal-start" class="primary wide">Normal starten</button>
      <ol aria-label="Direkt in einen Raum springen"></ol>
    </div>`,r.querySelector(`#room-back`).onclick=n,r.querySelector(`#normal-start`).onclick=()=>t(null);let i=r.querySelector(`ol`);for(let[e,n]of t2(yy,`adult`).stations.entries()){let r=document.createElement(`li`),a=document.createElement(`button`),o=document.createElement(`span`);o.textContent=String(e+1).padStart(2,`0`),a.dataset.room=n.theme,a.append(o,n.label),a.onclick=()=>t(n.theme),r.append(a),i.append(r)}for(let[e,n]of[[`bend`,`Gang zur Spinnenhöhle`],[`cinema`,`Candybar & Leinwand`]]){let r=document.createElement(`li`),a=document.createElement(`button`);a.dataset.stop=e,a.textContent=n,a.onclick=()=>t(e),r.append(a),i.append(r)}return r.onkeydown=e=>{e.key===`Escape`&&(e.preventDefault(),n())},e.append(r),r}(Z(`app`),e=>{y5===`rooms`&&b5===`adult`&&i9(`adult`,yy,e)},()=>{y5===`rooms`&&m9()});function S7(e){e!==`playing`&&document.body.classList.remove(`at-exit`),x7&&(x7.hidden=e!==`rooms`),y5=e,$?.movie?.suspend(e!==`playing`),$?.tvMovie?.suspend(e!==`playing`),document.body.dataset.state=e;for(let[t,n]of[[`landing`,`home`],[`intro`,`intro`],[`hud`,`playing`],[`pause`,`paused`],[`finish`,`finished`],[`graphics-error`,`error`],[`loading-house`,`loading`]])_7(t,e===n);_7(`house-view`,[`home`,`intro`,`rooms`,`loading`].includes(e)),r7.hidden=!a7||e===`loading`,r7.setAttribute(`aria-label`,[`home`,`intro`,`rooms`].includes(e)?`3D-Modell des Gruselhauses mit Nonne und Clown auf dem Vorplatz`:`Begehbares Gruselhaus in 3D`),e!==`playing`&&(_7(`hall-darkness`,!1),m5.hidden=!0),h7.enabled=e===`playing`,h7.enabled||h7.clear(),C7()}function C7(){_7(`update-button`,f7&&y5!==`loading`)}function w7(){if(!i7||!a7)return;let e=innerWidth,t=innerHeight,n=n7.quality===`low`?1:n7.quality===`high`?Math.min(devicePixelRatio,2):Math.min(devicePixelRatio,matchMedia(`(pointer:coarse)`).matches?1.35:1.75)*d7;i7.setPixelRatio(n),i7.setSize(e,t,!1),a7===o7?o7.resize(e,t):(a7.camera.aspect=e/t,b7&&a9(),a7.camera.updateProjectionMatrix()),i7.shadowMap.enabled=a7===o7&&n7.quality!==`low`,(y5===`paused`||y5===`finished`||a7===o7&&n7.reducedMotion)&&T7()}function T7(){i7&&a7&&a7.ready!==!1&&i7.render(a7.scene,a7.camera)}function E7(e){x5++,h7.enabled=!1,Q.stop(),document.pointerLockElement&&document.exitPointerLock(),Z(`error-text`).textContent=e,S7(`error`)}function e9(){if(!o7)return;let e=o7;o7=null,a7===e&&(a7=null),e.dispose(),i7?.renderLists.dispose(),Z(`house-view`).dataset.render=`photo`}function t9(){try{n9(),Q.menu(),a7=o7=new _8,i7.toneMappingExposure=1.05,d7=1,c7=0;let e=o7;e.ready=!1,w7(),Z(`house-view`).dataset.render=`loading`,r7.hidden=!1,Promise.all(e.pendingAssets).then(()=>{a7!==e||e.disposed||(e.ready=!0,T7(),Z(`house-view`).dataset.render=`3d`)}).catch(t=>{a7===e&&(console.warn(t),e9(),r7.hidden=!0)})}catch(e){e9(),a7=null,r7.hidden=!0,Z(`house-view`).dataset.render=`photo`,console.warn(`Die Hausansicht verwendet die Fotovorlage.`,e)}}function n9(){i7||(i7=new my({canvas:r7,antialias:!0,powerPreference:`high-performance`}),i7.outputColorSpace=ft,i7.toneMapping=4,i7.toneMappingExposure=1.2,i7.shadowMap.type=1)}function r9(e){b5=e,e===`kids`?i9(`kids`):(S7(`intro`),Z(`adult-confirm`).focus())}async function i9(e,t=yy,n=null){if(y5===`loading`)return;let r=++x5;b5=e,l5=!1,S7(`loading`),h5===null&&(Q.muted=!1,Q.apply(n7),C9());let i=Q.unlock();try{n9(),e9(),i7.shadowMap.enabled=!1,i7.toneMappingExposure=e===`kids`?1.25:.9,$?.dispose(),a7=$=new t5(e,t,e===`adult`?f5():null),s7=new f2(e,[...$.maze.stations,...$.maze.encounters],t,(e,t)=>$.canScare(e,t)),b7=!1,document.body.classList.remove(`cinema`,`at-exit`),_7(`watch-film`,!1),_7(`complete-tour`,!1);let a=p2($,n);y7=a.room?.theme??null,{position:E5,yaw:e7,pitch:t7}=a,m7=null,T5=w5=C5=S5=0,Q.scareCount=0,Q.screamCount=0,Q.thunderCount=0,Q.shockCount=0,Q.lastShock=null,_5=g5=0,v5=null,m5.replaceChildren(),$.rules.scares&&$.loadImage(`./assets/adult/blitzgang-portraet.webp`,e=>{e.alt=``,m5.replaceChildren(e)}),Z(`mode-label`).textContent=e===`kids`?`KINDER-EDITION`:`ERWACHSENEN-EDITION`,Z(`area-label`).textContent=a.room?.label??`Vor dem Gruselhaus`,Z(`interact`).textContent=`Anklopfen`,_7(`interact`,!1),_7(`caption`,!1),document.body.classList.toggle(`adult-playing`,e===`adult`),d7=1,u7=l7=0;let o=await i;if(r!==x5)return;Q.prepare(e);let s=Q.prepareBackground(e),c=Q.prepareMovie(e),l=Q.prepareScares(e);if(a7.camera.fov=67,a9(),w7(),$.tick(0,E5,e7,n7),await Promise.all([m4(i7,$,()=>r===x5,w7),s,c,l]),r!==x5)return;o?Q.begin(e,!0):v7(`Du kannst den Rundgang auch ohne Ton spielen.`),T7(),S7(`playing`),e===`adult`&&p5($.guestRooms),r7.focus({preventScroll:!0}),l9(),g9()}catch(e){console.error(e),r===x5&&E7(`Der Rundgang konnte nicht vollständig geladen werden. Bitte versuche es erneut.`)}}function a9(){if(a7){if(b7){let e=a7.camera,t=$.details.treatStation.screen,n=5.8;e.position.set(t.x,t.y,t.z+n),e.rotation.set(0,0,0);let r=Math.max(t.height/.81,t.width/(e.aspect*.92));e.fov=2*Math.atan(r/(2*n))*180/Math.PI,e.updateProjectionMatrix()}else a7.camera.position.set(E5.x,_y+(b5===`kids`||n7.reducedMotion?0:Math.sin(w5*7)*.018),E5.z),a7.camera.rotation.set(t7,e7,0,`YXZ`)}}function o9(e){if(_5=Math.max(_5,S5+1),n7.reducedMotion)return;let t=E5.x-e.x,n=E5.z-e.z,r=Math.atan2(t,n)-e7;v5={started:S5,yaw:e7,pitch:t7,turn:Math.atan2(Math.sin(r),Math.cos(r)),tilt:Math.atan2(e.y-_y,Math.max(.01,Math.hypot(t,n)))-t7}}function s9(){if(!v5)return;if(n7.reducedMotion){v5=null;return}let e=Math.min(1,(S5-v5.started)/.18),t=1-(1-e)**3;e7=v5.yaw+v5.turn*t,t7=v5.pitch+v5.tilt*t,e===1&&(v5=null)}function c9(e,t){if(!$||!s7||b5===`kids`||y5!==`playing`||!$.activate(e,t,S5,E5,n7))return!1;let n=$.revealedActor,r=n.root.position,i=r.x-E5.x,a=r.z-E5.z,o=(i*Math.cos(e7)-a*Math.sin(e7))/Math.max(.01,Math.hypot(i,a));o9({x:r.x,y:n.costume?n.baseScale*1.81:_y,z:r.z}),Q.scream(e.theme,null,o,t),Q.scare(e.theme,t,n7.intensity,o);let s=[e.label+` …`,`Hast du das gehört?`,``][t];return Z(`caption`).textContent=s,C5=s?S5+3.3:0,_7(`caption`,!!s),!0}function l9(){let e=$.movie;Q.syncMovie(e.playing,e.time),e.ready&&e.selectedPath!==m7&&(m7=e.selectedPath,g7.cacheAdult(m7))}function u9(){return $?.maze.stations.map(e=>({s:e,d:Math.hypot(e.x*J-E5.x,e.z*J-E5.z)})).sort((e,t)=>e.d-t.d)[0]}function d9(){if(y5!==`playing`||!s7||b5===`kids`)return;if($.movie?.active&&$.movie.blocked){$.movie.retry();return}let e=u9();e&&e.d<3.8&&s7.trigger(e.s,c9,E5)}function f9(){y5===`playing`&&(b7&&(h9(!1),g9()),S7(`paused`),Q.pause(),document.pointerLockElement&&document.exitPointerLock(),Z(`resume-game`).focus())}async function p9(){if(y5!==`paused`)return;let e=x5;S7(`playing`),r7.focus();let t=await Q.unlock();e===x5&&y5===`playing`&&t&&Q.begin(b5)}function m9(){b7=!1,document.body.classList.remove(`cinema`,`at-exit`),y7=null,x5++,h7.clear(),Q.menu(),Q.muted||Q.unlock(),document.pointerLockElement&&document.exitPointerLock(),$?.dispose(),a7=s7=$=null,m5.replaceChildren(),document.body.classList.remove(`adult-playing`),S7(`home`),o7?(a7=o7,w7(),T7(),r7.hidden=!1):t9(),Z(`choose-kids`).focus()}addEventListener(`keydown`,e=>{b7&&e.key===`Escape`&&(e.preventDefault(),h9(!1),g9())});function h9(e){b7=e,h7.clear(),h7.enabled=y5===`playing`&&!b7,document.body.classList.toggle(`cinema`,b7),Z(`watch-film`).textContent=b7?`Zurück zur Candybar`:`Film ansehen`,e||($.camera.fov=67,$.camera.updateProjectionMatrix()),a9(),T7()}function g9(){if(y5!==`playing`)return;let e=$.details.treatStation;if(function(e,t){return t.z<-4.5&&s2(e,t.x,t.z)}($.maze,E5)&&!e.bagCollected){if(e.bagCollected=!0,$.treatBag.visible=!1,b5===`kids`){_9();return}v7(`Naschis verdient!`)}let t=b5===`adult`&&$.movie.inside(E5);document.body.classList.toggle(`at-exit`,t),_7(`watch-film`,t&&$.movie.ready&&!$.movie.blocked),_7(`complete-tour`,t&&e.bagCollected&&!b7)}Z(`watch-film`).onclick=()=>{y5===`playing`&&b5===`adult`&&$.movie.active&&(h9(!b7),g9())},Z(`complete-tour`).onclick=()=>{$?.details.treatStation.bagCollected&&_9()};function _9(){y5===`playing`&&($.treatBag.visible=!1,$.details.treatStation.bagCollected=!0,Q.stop(),Q.finish(),h7.clear(),document.pointerLockElement&&document.exitPointerLock(),S7(`finished`),T7(),Z(`again-game`).focus())}function v9(e,t,n){let r=Math.min(1,Math.max(0,(S5+e-_5)/Math.max(1e-5,e))),i=r===0?E5:l2($.maze,E5,t*r,n*r,$.boxes),a=Math.hypot(i.x-E5.x,i.z-E5.z);return E5=i,w5+=a,T5+=a,S5+=e,T5>.85&&(Q.step(),T5=0),s7.update(e,E5,c9),$.tick(S5,E5,e7,n7),l9(),b9(),s9(),a9(),a}function y9(e){if(y5!==`playing`||!$||!s7)return;if(b7){$.movie.update(E5),l9(),($.movie.failed||$.movie.blocked)&&h9(!1);return}let t=h7.motion();e7-=t.turn*e*1.65*n7.sensitivity+t.look.x*.003*n7.sensitivity,t7=Math.max(-1.05,Math.min(1.05,t7-t.look.y*.0027*n7.sensitivity));let n=t.forward*e*Sy[b5],r=t.strafe*e*Sy[b5];v9(e,-Math.sin(e7)*n+Math.cos(e7)*r,-Math.cos(e7)*n-Math.sin(e7)*r);let i=u9();_7(`interact`,!!$.movie?.blocked&&$.movie.active),Z(`interact`).textContent=`Film starten`,Z(`area-label`).textContent=E5.z>($.maze.rows-1)*2.3?$.garage&&E5.z<$.garage.frontZ?`Die Garage`:`Vor der Garage`:E5.z<-1.15?$.details.treatStation.bagCollected?`Naschis verdient!`:`Candybar`:$.passage.inside?`Gang zur Spinnenhöhle`:i&&Math.max(Math.abs(E5.x-i.s.x*2.3),Math.abs(E5.z-i.s.z*2.3))<i.s.halfSize?i.s.label:`Im Labyrinth`,S5>C5&&_7(`caption`,!1),g9()}function b9(){_7(`hall-darkness`,y5===`playing`&&$.passage.inside),Z(`hall-darkness`).style.opacity=String(.55*(1-$.passage.brightness)),y5===`playing`&&$.passage.faceCount>0&&g5===0&&m5.firstElementChild&&(g5=S5+i2.faceSeconds,m5.classList.toggle(`still-face`,n7.reducedMotion),Q.shock()),m5.hidden=y5!==`playing`||S5>=g5}function x9(){try{localStorage.setItem(`gruselhaus-settings`,JSON.stringify(n7))}catch{v7(`Dein Browser speichert die Einstellungen nur für diese Sitzung.`)}}function S9(){y5===`playing`&&f9();for(let e of[`music`,`ambient`,`effects`,`sensitivity`])Z(e).value=Math.round(n7[e]*100),Z(e+`-value`).textContent=e===`sensitivity`?n7[e].toFixed(1)+`×`:Math.round(n7[e]*100)+` %`;Z(`intensity`).value=n7.intensity,Z(`quality`).value=n7.quality,Z(`reducedMotion`).checked=n7.reducedMotion,Z(`settings-dialog`).showModal()}for(let e of[`music`,`ambient`,`effects`,`sensitivity`])Z(e).oninput=()=>{n7[e]=Number(Z(e).value)/100,Z(e+`-value`).textContent=e===`sensitivity`?n7[e].toFixed(1)+`×`:Math.round(n7[e]*100)+` %`,Q.apply(n7),x9()};Z(`intensity`).onchange=()=>{n7.intensity=Number(Z(`intensity`).value),x9()},Z(`quality`).onchange=()=>{n7.quality=Z(`quality`).value,d7=1,w7(),x9()},Z(`reducedMotion`).onchange=()=>{n7.reducedMotion=Z(`reducedMotion`).checked,o7&&(E9(0),T7()),x9()};for(let e of[`settings-close`,`settings-done`])Z(e).onclick=()=>{Z(`settings-dialog`).close(),y5===`paused`&&Z(`resume-game`).focus()};Z(`settings-home`).onclick=S9,Z(`settings-pause`).onclick=S9,Z(`choose-kids`).onclick=()=>r9(`kids`),Z(`choose-adult`).onclick=()=>r9(`adult`),Z(`intro-back`).onclick=m9,Z(`adult-confirm`).onclick=()=>{y5===`intro`&&b5===`adult`&&(x7?(S7(`rooms`),x7.querySelector(`ol`).scrollTop=0,Z(`normal-start`).focus({preventScroll:!0})):i9(`adult`))},Z(`pause-game`).onclick=f9,Z(`resume-game`).onclick=()=>void p9();for(let e of[`home-game`,`leave-game`,`finish-home`])Z(e).onclick=m9;for(let e of[`restart-game`,`again-game`])Z(e).onclick=()=>void i9(b5,yy,y7);Z(`interact`).onclick=d9;function C9(){Z(`sound-toggle`).innerHTML=`♫ <span>`+(Q.muted?`Ton aus`:`Ton an`)+`</span>`,Z(`sound-toggle`).setAttribute(`aria-pressed`,String(!Q.muted)),Z(`sound-toggle`).setAttribute(`aria-label`,Q.muted?`Ton einschalten`:`Ton ausschalten`),Z(`game-sound`).textContent=Q.muted?`♫ Ton an`:`♫ Ton aus`,Z(`game-sound`).setAttribute(`aria-pressed`,String(!Q.muted))}async function w9(){Q.muted=!Q.muted,h5=Q.muted,Q.apply(n7),C9(),Q.muted||(await Q.unlock(),y5===`playing`?Q.begin(b5):[`home`,`intro`,`rooms`].includes(y5)&&Q.menu())}Z(`sound-toggle`).onclick=w9,Z(`game-sound`).onclick=w9,Z(`fullscreen`).onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():v7(`Nutze „Zum Startbildschirm hinzufügen“ für eine größere Spielansicht.`)}catch{v7(`Vollbild ist hier nicht verfügbar. Du kannst normal weiterspielen.`)}};for(let e of[`about`,`install`])Z(e+`-open`).onclick=()=>{e===`install`&&_7(`install-now`,!!g7.install),Z(e+`-dialog`).showModal()},Z(e+`-close`).onclick=()=>Z(e+`-dialog`).close();Z(`install-now`).onclick=async()=>{await g7.installApp(),_7(`install-now`,!1)},Z(`update-button`).onclick=()=>{y5===`playing`&&f9(),g7.update()||v7(`Beim nächsten Online-Start wird erneut nach Updates gesucht.`)},Z(`retry-graphics`).onclick=()=>location.reload(),addEventListener(`resize`,w7),document.addEventListener(`visibilitychange`,()=>{document.hidden?(f9(),[`home`,`intro`,`rooms`].includes(y5)&&Q.pause()):[`home`,`intro`,`rooms`].includes(y5)&&!Q.muted&&Q.unlock()}),addEventListener(`blur`,()=>f9()),r7.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),[`home`,`intro`,`rooms`].includes(y5)?(e9(),r7.hidden=!0):E7(`Die Grafikverbindung wurde unterbrochen. Lade das Spiel neu, um den Rundgang erneut zu starten.`)}),S7(`home`),t9(),g7.register();var T9=performance.now();function E9(e){o7?.tick(e,n7)&&Q.menuThunder()}function eS(e){let t=Math.max(0,Math.min((e-T9)/1e3,.06));if(T9=e,i7&&a7&&!document.hidden)try{if(a7===o7)o7.ready&&E9(t),(c7+=t)>=1/30&&!n7.reducedMotion&&(c7=0,T7());else if(y5===`playing`&&!l5&&y9(t),y5===`playing`&&!l5){let e=performance.now();T7(),y5===`playing`&&!l5&&n7.quality===`auto`&&(u7+=performance.now()-e,++l7>=180&&(u7/l7>23&&d7>.65&&(d7=Math.max(.65,d7-.15),w7()),l7=u7=0))}}catch(e){console.error(e),E7(`Die Grafik wurde unterbrochen. Bitte starte das Spiel erneut.`)}requestAnimationFrame(eS)}requestAnimationFrame(eS),[`localhost`,`127.0.0.1`].includes(location.hostname)&&(window.__gruselhaus={snapshot:()=>({state:y5,watching:b7,mode:b5,forecourt:o7?.snapshot()||null,surfaceMaps:$?c4($):{},homeRender:Z(`house-view`).dataset.render,exposure:i7?.toneMappingExposure,position:{...E5},yaw:e7,playTime:S5,visited:[...s7?.visited||[]],maze:$?.maze,guestRooms:$?.guestRooms,boxes:$?.boxes,settings:{...n7},drawCalls:i7?.info.render.calls,triangles:i7?.info.render.triangles,sounds:Q.nodes.size,background:Q.backgroundState(),movie:$?.movie?.snapshot(),movieAudio:Q.movieState(),exterior:$?.exterior?.snapshot($.camera,$.exteriorOffset),camera:a7?.camera.position.toArray(),cameraChildren:a7?.camera.children.map(e=>e.type),details:$?.details,prepared:$?.prepared,scareAudio:Q.scareState(),passage:$?{inside:$.passage.inside,elapsed:$.passage.elapsed,count:$.passage.count,faceCount:$.passage.faceCount,brightness:$.passage.brightness}:null,faceDisplays:Number(g5>0),faceVisible:!m5.hidden,portrait:$?.rules.scares?{ready:!!m5.firstElementChild?.naturalWidth}:null,scareHoldUntil:_5,screams:Q.screamCount,thunders:Q.thunderCount,menuThunders:Q.menuThunderCount,shocks:Q.shockCount,lastShock:Q.lastShock,faceUntil:g5,darkness:{visible:!Z(`hall-darkness`).hidden,opacity:Z(`hall-darkness`).style.opacity},lamp:$?.torch.visible,scareSounds:Q.scareCount,lighting:$?{flashFill:$.flashFill.intensity,fog:$.scene.fog.density,guides:$.guideLights.map(e=>({visible:e.visible,intensity:e.intensity,position:e.position.toArray()})),glimmers:$.glimmerLights.map(e=>({visible:e.visible,intensity:e.intensity,color:e.color.getHex()})),ambient:$.hemisphere.intensity,moon:$.moonlight.intensity,reveal:$.revealLight.intensity}:null,decor:$?{effects:$.roomEffects.map(e=>{let t=[];return e.root.traverse(e=>t.push([...e.position.toArray(),...e.rotation.toArray().slice(0,3)])),t}),hangings:$.hangings.map(e=>e.strips.map(e=>e.rotation.toArray().slice(0,3)))}:null,crawlers:$?.crawlers.map(e=>e.root.position.toArray()),actors:$?.actors.map(e=>({id:e.station.id,kind:e.station.kind,theme:e.station.theme,guest:e.guest,model:e.root.name,position:e.root.position.toArray(),visible:e.root.visible,active:S5<e.until,walked:e.walked||0})),hangings:$?.hangings.map(e=>({position:e.root.position.toArray(),count:e.strips.length,noodles:e.noodles})),toySample:$?.toyWall?Array.from($.toyWall.instanceMatrix.array.slice(12,15)):[],garage:$?.garage?{open:$.garage.open,frontZ:$.garage.frontZ,entered:$.garage.entered}:null}),freezeClock:e=>{l5=!!e,T7()},homeAdvance:e=>(o7&&(E9(e),T7()),o7?.snapshot()),seedStart:(e,t)=>i9(e,t),lookAt:(e,t)=>{e7=Math.atan2(E5.x-e,E5.z-t),t7=0,a9(),T7()},sightProbe:()=>{let e=$?.hangings[0];if(!e)return 0;let t=new V(0,0,1).applyQuaternion(e.root.quaternion),n=e.root.position.clone().addScaledVector(t,1);return n.y=1.6,$.scene.updateMatrixWorld(!0),new sh(n,t.clone().negate(),0,3).intersectObject(e.root,!0).length},dwell:(e,t=!1)=>{t||h7.clear();for(let t=e;t>1e-8;){let e=Math.min(t,.05);y9(e),t-=e}return T7(),{visited:[...s7.visited],state:y5}},solve:()=>$?e2($.maze,{x:$.maze.start.x,z:$.maze.rows-1},{x:$.maze.end.x,z:0}):[],travel:(e,t=!1)=>{if(!$||!s7)return{ok:!1};e:for(let n of e){let e={x:n.x*J,z:n.z*J},r=0;for(;Math.hypot(e.x-E5.x,e.z-E5.z)>.06&&r++<350;){let n=e.x-E5.x,r=e.z-E5.z,i=Math.hypot(n,r),a=S5<_5,o=v9(.035,n/i*.075,r/i*.075);if(t&&!a&&S5<_5)break e;if(!a&&o<.001)return{ok:!1,at:{...E5},target:e}}}return g9(),{ok:!0,state:y5,visited:[...s7.visited]}},movieSeek:e=>{$?.movie?.video&&($.movie.video.currentTime=e)},witchMotion:()=>{let e=$?.roomEffects.find(e=>e.id===$.maze.stations[0].id),t=e?.root.getObjectByName(`witch-black-cat`);if(!t)return null;let n=e.root.children.map(e=>e.getObjectByName(`witch-head`)).filter(Boolean);return{cat:t.position.toArray(),heads:n.map(e=>e.rotation.y),cage:e.root.getObjectByName(`witch-ceiling-pendulum`).rotation.z,steam:e.root.getObjectByName(`witch-cauldron-steam`).position.y,balance:e.root.getObjectByName(`witch-balance-arm`).rotation.z}},canOccupy:(e,t)=>$&&c2($.maze,e,t,$.boxes)});