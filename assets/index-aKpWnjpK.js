(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zl="174",gf=0,bh=1,xf=2,nd=1,id=2,Hi=3,Zi=0,Bn=1,ln=2,Xi=0,go=1,qe=2,Sh=3,Th=4,vf=5,Us=100,yf=101,_f=102,wf=103,Mf=104,bf=200,Sf=201,Tf=202,Ef=203,Oc=204,Hc=205,Af=206,Cf=207,Rf=208,Pf=209,Lf=210,If=211,Df=212,Uf=213,Nf=214,Gc=0,Vc=1,Wc=2,_o=3,Xc=4,qc=5,Yc=6,$c=7,sd=0,Bf=1,kf=2,ms=0,od=1,rd=2,ad=3,Ol=4,cd=5,ld=6,hd=7,ud=300,wo=301,Mo=302,Zc=303,jc=304,Oa=306,bo=1e3,Bs=1001,Jc=1002,si=1003,Ff=1004,Nr=1005,Ti=1006,Za=1007,ks=1008,ji=1009,dd=1010,fd=1011,dr=1012,Hl=1013,Fs=1014,Ei=1015,qi=1016,Gl=1017,Vl=1018,So=1020,pd=35902,md=1021,gd=1022,vi=1023,xd=1024,vd=1025,xo=1026,To=1027,Wl=1028,Xl=1029,yd=1030,ql=1031,Yl=1033,wa=33776,Ma=33777,ba=33778,Sa=33779,Kc=35840,Qc=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,ol=37808,rl=37809,al=37810,cl=37811,ll=37812,hl=37813,ul=37814,dl=37815,fl=37816,pl=37817,ml=37818,gl=37819,xl=37820,vl=37821,Ta=36492,yl=36494,_l=36495,_d=36283,wl=36284,Ml=36285,bl=36286,zf=3200,Of=3201,wd=0,Hf=1,us="",He="srgb",Eo="srgb-linear",Pa="linear",Xe="srgb",Vs=7680,Eh=519,Gf=512,Vf=513,Wf=514,Md=515,Xf=516,qf=517,Yf=518,$f=519,Sl=35044,Ah="300 es",Wi=2e3,La=2001;class Uo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ch=1234567;const or=Math.PI/180,fr=180/Math.PI;function Ri(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[e&63|128]+zn[e>>8&255]+"-"+zn[e>>16&255]+zn[e>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function $l(i,t){return(i%t+t)%t}function Zf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function jf(i,t,e){return i!==t?(e-i)/(t-i):0}function rr(i,t,e){return(1-e)*i+e*t}function Jf(i,t,e,n){return rr(i,t,1-Math.exp(-e*n))}function Kf(i,t=1){return t-Math.abs($l(i,t*2)-t)}function Qf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function tp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ep(i,t){return i+Math.floor(Math.random()*(t-i+1))}function np(i,t){return i+Math.random()*(t-i)}function ip(i){return i*(.5-Math.random())}function sp(i){i!==void 0&&(Ch=i);let t=Ch+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function op(i){return i*or}function rp(i){return i*fr}function ap(i){return(i&i-1)===0&&i!==0}function cp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hp(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),u=r((t+n)/2),h=o((t-n)/2),d=r((t-n)/2),f=o((n-t)/2),p=r((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const we={DEG2RAD:or,RAD2DEG:fr,generateUUID:Ri,clamp:Ae,euclideanModulo:$l,mapLinear:Zf,inverseLerp:jf,lerp:rr,damp:Jf,pingpong:Kf,smoothstep:Qf,smootherstep:tp,randInt:ep,randFloat:np,randFloatSpread:ip,seededRandom:sp,degToRad:op,radToDeg:rp,isPowerOfTwo:ap,ceilPowerOfTwo:cp,floorPowerOfTwo:lp,setQuaternionFromProperEuler:hp,normalize:Ye,denormalize:xi};class st{constructor(t=0,e=0){st.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Se{constructor(t,e,n,s,o,r,a,c,l){Se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=o,u[5]=c,u[6]=n,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],y=s[4],v=s[7],I=s[2],R=s[5],L=s[8];return o[0]=r*x+a*_+c*I,o[3]=r*g+a*y+c*R,o[6]=r*m+a*v+c*L,o[1]=l*x+u*_+h*I,o[4]=l*g+u*y+h*R,o[7]=l*m+u*v+h*L,o[2]=d*x+f*_+p*I,o[5]=d*g+f*y+p*R,o[8]=d*m+f*v+p*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*a*l-n*o*u+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*r-a*l,d=a*c-u*o,f=l*o-r*c,p=e*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=h*x,t[1]=(s*l-u*n)*x,t[2]=(a*n-s*r)*x,t[3]=d*x,t[4]=(u*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ja.makeScale(t,e)),this}rotate(t){return this.premultiply(ja.makeRotation(-t)),this}translate(t,e){return this.premultiply(ja.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ja=new Se;function bd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function up(){const i=pr("canvas");return i.style.display="block",i}const Rh={};function Ls(i){i in Rh||(Rh[i]=!0,console.warn(i))}function dp(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function fp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function pp(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ph=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mp(){const i={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Xe&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Xe&&(s.r=vo(s.r),s.g=vo(s.g),s.b=vo(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?Pa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Eo]:{primaries:t,whitePoint:n,transfer:Pa,toXYZ:Ph,fromXYZ:Lh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:Xe,toXYZ:Ph,fromXYZ:Lh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}const ze=mp();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ws;class gp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ws===void 0&&(Ws=pr("canvas")),Ws.width=t.width,Ws.height=t.height;const n=Ws.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ws}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=pr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Yi(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yi(e[n]/255)*255):e[n]=Yi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xp=0;class Zl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Ri(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Ja(s[r].image)):o.push(Ja(s[r]))}else o=Ja(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vp=0;class kn extends Uo{constructor(t=kn.DEFAULT_IMAGE,e=kn.DEFAULT_MAPPING,n=Bs,s=Bs,o=Ti,r=ks,a=vi,c=ji,l=kn.DEFAULT_ANISOTROPY,u=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Ri(),this.name="",this.source=new Zl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ud)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bo:t.x=t.x-Math.floor(t.x);break;case Bs:t.x=t.x<0?0:1;break;case Jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bo:t.y=t.y-Math.floor(t.y);break;case Bs:t.y=t.y<0?0:1;break;case Jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=ud;kn.DEFAULT_ANISOTROPY=1;class Ze{constructor(t=0,e=0,n=0,s=1){Ze.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(f+1)/2,I=(m+1)/2,R=(u+d)/4,L=(h+x)/4,U=(p+g)/4;return y>v&&y>I?y<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(y),s=R/n,o=L/n):v>I?v<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),n=R/s,o=U/s):I<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(I),n=L/o,s=U/o),this.set(n,s,o,e),this}let _=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yp extends Uo{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new kn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends yp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Sd extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _p extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Er{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const d=o[r+0],f=o[r+1],p=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(h!==x||c!==d||l!==f||u!==p){let g=1-a;const m=c*d+l*f+u*p+h*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const I=Math.sqrt(y),R=Math.atan2(I,m*_);g=Math.sin(g*R)/I,a=Math.sin(a*R)/I}const v=a*_;if(c=c*g+d*v,l=l*g+f*v,u=u*g+p*v,h=h*g+x*v,g===1-a){const I=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=I,l*=I,u*=I,h*=I}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=o[r],d=o[r+1],f=o[r+2],p=o[r+3];return t[e]=a*p+u*h+c*f-l*d,t[e+1]=c*p+u*d+l*h-a*f,t[e+2]=l*p+u*f+a*d-c*h,t[e+3]=u*p-a*h-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(o/2),d=c(n/2),f=c(s/2),p=c(o/2);switch(r){case"XYZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"YZX":this._x=d*u*h+l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h-d*f*p;break;case"XZY":this._x=d*u*h-l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+r*a+s*l-o*c,this._y=s*u+r*c+o*a-n*l,this._z=o*u+r*l+n*c-s*a,this._w=r*u-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=o*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ih.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ih.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),u=2*(a*e-o*s),h=2*(o*n-r*e);return this.x=e+c*l+r*h-a*u,this.y=n+c*u+a*l-o*h,this.z=s+c*h+o*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ka.copy(this).projectOnVector(t),this.sub(Ka)}reflect(t){return this.sub(Ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ka=new P,Ih=new Er;class Os{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,pi):pi.fromBufferAttribute(o,r),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Br.copy(n.boundingBox)),Br.applyMatrix4(t.matrixWorld),this.union(Br)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Go),kr.subVectors(this.max,Go),Xs.subVectors(t.a,Go),qs.subVectors(t.b,Go),Ys.subVectors(t.c,Go),is.subVectors(qs,Xs),ss.subVectors(Ys,qs),Ss.subVectors(Xs,Ys);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Ss.z,Ss.y,is.z,0,-is.x,ss.z,0,-ss.x,Ss.z,0,-Ss.x,-is.y,is.x,0,-ss.y,ss.x,0,-Ss.y,Ss.x,0];return!Qa(e,Xs,qs,Ys,kr)||(e=[1,0,0,0,1,0,0,0,1],!Qa(e,Xs,qs,Ys,kr))?!1:(Fr.crossVectors(is,ss),e=[Fr.x,Fr.y,Fr.z],Qa(e,Xs,qs,Ys,kr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ni=[new P,new P,new P,new P,new P,new P,new P,new P],pi=new P,Br=new Os,Xs=new P,qs=new P,Ys=new P,is=new P,ss=new P,Ss=new P,Go=new P,kr=new P,Fr=new P,Ts=new P;function Qa(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Ts.fromArray(i,o);const a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),c=t.dot(Ts),l=e.dot(Ts),u=n.dot(Ts);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const wp=new Os,Vo=new P,tc=new P;class Hs{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):wp.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vo.subVectors(t,this.center);const e=Vo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vo.copy(t.center).add(tc)),this.expandByPoint(Vo.copy(t.center).sub(tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bi=new P,ec=new P,zr=new P,os=new P,nc=new P,Or=new P,ic=new P;class jl{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ec.copy(t).add(e).multiplyScalar(.5),zr.copy(e).sub(t).normalize(),os.copy(this.origin).sub(ec);const o=t.distanceTo(e)*.5,r=-this.direction.dot(zr),a=os.dot(this.direction),c=-os.dot(zr),l=os.lengthSq(),u=Math.abs(1-r*r);let h,d,f,p;if(u>0)if(h=r*c-a,d=r*a-c,p=o*u,h>=0)if(d>=-p)if(d<=p){const x=1/u;h*=x,d*=x,f=h*(h+r*d+2*a)+d*(r*h+d+2*c)+l}else d=o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;else d=-o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-p?(h=Math.max(0,-(-r*o+a)),d=h>0?-o:Math.min(Math.max(-o,-c),o),f=-h*h+d*(d+2*c)+l):d<=p?(h=0,d=Math.min(Math.max(-o,-c),o),f=d*(d+2*c)+l):(h=Math.max(0,-(r*o+a)),d=h>0?o:Math.min(Math.max(-o,-c),o),f=-h*h+d*(d+2*c)+l);else d=r>0?-o:o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ec).addScaledVector(zr,d),f}intersectSphere(t,e){Bi.subVectors(t.center,this.origin);const n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(o=(t.min.y-d.y)*u,r=(t.max.y-d.y)*u):(o=(t.max.y-d.y)*u,r=(t.min.y-d.y)*u),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,s,o){nc.subVectors(e,t),Or.subVectors(n,t),ic.crossVectors(nc,Or);let r=this.direction.dot(ic),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;os.subVectors(this.origin,t);const c=a*this.direction.dot(Or.crossVectors(os,Or));if(c<0)return null;const l=a*this.direction.dot(nc.cross(os));if(l<0||c+l>r)return null;const u=-a*os.dot(ic);return u<0?null:this.at(u/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class We{constructor(t,e,n,s,o,r,a,c,l,u,h,d,f,p,x,g){We.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,u,h,d,f,p,x,g)}set(t,e,n,s,o,r,a,c,l,u,h,d,f,p,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/$s.setFromMatrixColumn(t,0).length(),o=1/$s.setFromMatrixColumn(t,1).length(),r=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const d=r*u,f=r*h,p=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+p*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=p+f*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*u,f=c*h,p=l*u,x=l*h;e[0]=d+x*a,e[4]=p*a-f,e[8]=r*l,e[1]=r*h,e[5]=r*u,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=r*c}else if(t.order==="ZXY"){const d=c*u,f=c*h,p=l*u,x=l*h;e[0]=d-x*a,e[4]=-r*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=r*u,e[9]=x-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const d=r*u,f=r*h,p=a*u,x=a*h;e[0]=c*u,e[4]=p*l-f,e[8]=d*l+x,e[1]=c*h,e[5]=x*l+d,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,f=r*l,p=a*c,x=a*l;e[0]=c*u,e[4]=x-d*h,e[8]=p*h+f,e[1]=h,e[5]=r*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+p,e[10]=d-x*h}else if(t.order==="XZY"){const d=r*c,f=r*l,p=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+x,e[5]=r*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mp,t,bp)}lookAt(t,e,n){const s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),rs.crossVectors(n,Kn),rs.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),rs.crossVectors(n,Kn)),rs.normalize(),Hr.crossVectors(Kn,rs),s[0]=rs.x,s[4]=Hr.x,s[8]=Kn.x,s[1]=rs.y,s[5]=Hr.y,s[9]=Kn.y,s[2]=rs.z,s[6]=Hr.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],y=n[7],v=n[11],I=n[15],R=s[0],L=s[4],U=s[8],T=s[12],w=s[1],N=s[5],V=s[9],W=s[13],j=s[2],at=s[6],Z=s[10],gt=s[14],Q=s[3],bt=s[7],Rt=s[11],St=s[15];return o[0]=r*R+a*w+c*j+l*Q,o[4]=r*L+a*N+c*at+l*bt,o[8]=r*U+a*V+c*Z+l*Rt,o[12]=r*T+a*W+c*gt+l*St,o[1]=u*R+h*w+d*j+f*Q,o[5]=u*L+h*N+d*at+f*bt,o[9]=u*U+h*V+d*Z+f*Rt,o[13]=u*T+h*W+d*gt+f*St,o[2]=p*R+x*w+g*j+m*Q,o[6]=p*L+x*N+g*at+m*bt,o[10]=p*U+x*V+g*Z+m*Rt,o[14]=p*T+x*W+g*gt+m*St,o[3]=_*R+y*w+v*j+I*Q,o[7]=_*L+y*N+v*at+I*bt,o[11]=_*U+y*V+v*Z+I*Rt,o[15]=_*T+y*W+v*gt+I*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+o*c*h-s*l*h-o*a*d+n*l*d+s*a*f-n*c*f)+x*(+e*c*f-e*l*d+o*r*d-s*r*f+s*l*u-o*c*u)+g*(+e*l*h-e*a*f-o*r*h+n*r*f+o*a*u-n*l*u)+m*(-s*a*u-e*c*h+e*a*d+s*r*h-n*r*d+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=h*g*l-x*d*l+x*c*f-a*g*f-h*c*m+a*d*m,y=p*d*l-u*g*l-p*c*f+r*g*f+u*c*m-r*d*m,v=u*x*l-p*h*l+p*a*f-r*x*f-u*a*m+r*h*m,I=p*h*c-u*x*c-p*a*d+r*x*d+u*a*g-r*h*g,R=e*_+n*y+s*v+o*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/R;return t[0]=_*L,t[1]=(x*d*o-h*g*o-x*s*f+n*g*f+h*s*m-n*d*m)*L,t[2]=(a*g*o-x*c*o+x*s*l-n*g*l-a*s*m+n*c*m)*L,t[3]=(h*c*o-a*d*o-h*s*l+n*d*l+a*s*f-n*c*f)*L,t[4]=y*L,t[5]=(u*g*o-p*d*o+p*s*f-e*g*f-u*s*m+e*d*m)*L,t[6]=(p*c*o-r*g*o-p*s*l+e*g*l+r*s*m-e*c*m)*L,t[7]=(r*d*o-u*c*o+u*s*l-e*d*l-r*s*f+e*c*f)*L,t[8]=v*L,t[9]=(p*h*o-u*x*o-p*n*f+e*x*f+u*n*m-e*h*m)*L,t[10]=(r*x*o-p*a*o+p*n*l-e*x*l-r*n*m+e*a*m)*L,t[11]=(u*a*o-r*h*o-u*n*l+e*h*l+r*n*f-e*a*f)*L,t[12]=I*L,t[13]=(u*x*s-p*h*s+p*n*d-e*x*d-u*n*g+e*h*g)*L,t[14]=(p*a*s-r*x*s-p*n*c+e*x*c+r*n*g-e*a*g)*L,t[15]=(r*h*s-u*a*s+u*n*c-e*h*c-r*n*d+e*a*d)*L,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,u=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*r,0,l*c-s*a,u*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,u=r+r,h=a+a,d=o*l,f=o*u,p=o*h,x=r*u,g=r*h,m=a*h,_=c*l,y=c*u,v=c*h,I=n.x,R=n.y,L=n.z;return s[0]=(1-(x+m))*I,s[1]=(f+v)*I,s[2]=(p-y)*I,s[3]=0,s[4]=(f-v)*R,s[5]=(1-(d+m))*R,s[6]=(g+_)*R,s[7]=0,s[8]=(p+y)*L,s[9]=(g-_)*L,s[10]=(1-(d+x))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=$s.set(s[0],s[1],s[2]).length();const r=$s.set(s[4],s[5],s[6]).length(),a=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],mi.copy(this);const l=1/o,u=1/r,h=1/a;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=h,mi.elements[9]*=h,mi.elements[10]*=h,e.setFromRotationMatrix(mi),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Wi){const c=this.elements,l=2*o/(e-t),u=2*o/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let f,p;if(a===Wi)f=-(r+o)/(r-o),p=-2*r*o/(r-o);else if(a===La)f=-r/(r-o),p=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Wi){const c=this.elements,l=1/(e-t),u=1/(n-s),h=1/(r-o),d=(e+t)*l,f=(n+s)*u;let p,x;if(a===Wi)p=(r+o)*h,x=-2*h;else if(a===La)p=o*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const $s=new P,mi=new We,Mp=new P(0,0,0),bp=new P(1,1,1),rs=new P,Hr=new P,Kn=new P,Dh=new We,Uh=new Er;class Pi{constructor(t=0,e=0,n=0,s=Pi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ae(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uh.setFromEuler(this),this.setFromQuaternion(Uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pi.DEFAULT_ORDER="XYZ";class Td{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Sp=0;const Nh=new P,Zs=new Er,ki=new We,Gr=new P,Wo=new P,Tp=new P,Ep=new Er,Bh=new P(1,0,0),kh=new P(0,1,0),Fh=new P(0,0,1),zh={type:"added"},Ap={type:"removed"},js={type:"childadded",child:null},sc={type:"childremoved",child:null};class vn extends Uo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vn.DEFAULT_UP.clone();const t=new P,e=new Pi,n=new Er,s=new P(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new Se}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=vn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Td,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(Bh,t)}rotateY(t){return this.rotateOnAxis(kh,t)}rotateZ(t){return this.rotateOnAxis(Fh,t)}translateOnAxis(t,e){return Nh.copy(t).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bh,t)}translateY(t){return this.translateOnAxis(kh,t)}translateZ(t){return this.translateOnAxis(Fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gr.copy(t):Gr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Wo,Gr,this.up):ki.lookAt(Gr,Wo,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(ki),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zh),js.child=t,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ap),sc.child=t,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zh),js.child=t,this.dispatchEvent(js),js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,t,Tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,Ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),h=r(t.shapes),d=r(t.skeletons),f=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}vn.DEFAULT_UP=new P(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gi=new P,Fi=new P,oc=new P,zi=new P,Js=new P,Ks=new P,Oh=new P,rc=new P,ac=new P,cc=new P,lc=new Ze,hc=new Ze,uc=new Ze;class hi{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gi.subVectors(t,e),s.cross(gi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){gi.subVectors(s,e),Fi.subVectors(n,e),oc.subVectors(t,e);const r=gi.dot(gi),a=gi.dot(Fi),c=gi.dot(oc),l=Fi.dot(Fi),u=Fi.dot(oc),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,p=(r*u-a*c)*d;return o.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,zi.x),c.addScaledVector(r,zi.y),c.addScaledVector(a,zi.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return lc.setScalar(0),hc.setScalar(0),uc.setScalar(0),lc.fromBufferAttribute(t,e),hc.fromBufferAttribute(t,n),uc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(lc,o.x),r.addScaledVector(hc,o.y),r.addScaledVector(uc,o.z),r}static isFrontFacing(t,e,n,s){return gi.subVectors(n,e),Fi.subVectors(t,e),gi.cross(Fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),gi.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return hi.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return hi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Js.subVectors(s,n),Ks.subVectors(o,n),rc.subVectors(t,n);const c=Js.dot(rc),l=Ks.dot(rc);if(c<=0&&l<=0)return e.copy(n);ac.subVectors(t,s);const u=Js.dot(ac),h=Ks.dot(ac);if(u>=0&&h<=u)return e.copy(s);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return r=c/(c-u),e.copy(n).addScaledVector(Js,r);cc.subVectors(t,o);const f=Js.dot(cc),p=Ks.dot(cc);if(p>=0&&f<=p)return e.copy(o);const x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Ks,a);const g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return Oh.subVectors(o,s),a=(h-u)/(h-u+(f-p)),e.copy(s).addScaledVector(Oh,a);const m=1/(g+x+d);return r=x*m,a=d*m,e.copy(n).addScaledVector(Js,r).addScaledVector(Ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,ze.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ze.workingColorSpace){if(t=$l(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=dc(r,o,t+1/3),this.g=dc(r,o,t),this.b=dc(r,o,t-1/3)}return ze.toWorkingColorSpace(this,s),this}setStyle(t,e=He){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){const n=Ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=vo(t.r),this.g=vo(t.g),this.b=vo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return ze.fromWorkingColorSpace(On.copy(this),t),Math.round(Ae(On.r*255,0,255))*65536+Math.round(Ae(On.g*255,0,255))*256+Math.round(Ae(On.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.fromWorkingColorSpace(On.copy(this),e);const n=On.r,s=On.g,o=On.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=u<=.5?h/(r+a):h/(2-r-a),r){case n:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-n)/h+2;break;case o:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ze.workingColorSpace){return ze.fromWorkingColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=He){ze.fromWorkingColorSpace(On.copy(this),t);const e=On.r,n=On.g,s=On.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(as),this.setHSL(as.h+t,as.s+e,as.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(as),t.getHSL(Vr);const n=rr(as.h,Vr.h,e),s=rr(as.s,Vr.s,e),o=rr(as.l,Vr.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new Ht;Ht.NAMES=Ed;let Cp=0;class vs extends Uo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=go,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Hc,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==go&&(n.blending=this.blending),this.side!==Zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oc&&(n.blendSrc=this.blendSrc),this.blendDst!==Hc&&(n.blendDst=this.blendDst),this.blendEquation!==Us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_o&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xt extends vs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const yn=new P,Wr=new st;let Rp=0;class Ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sl,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),o=Ye(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sl&&(t.usage=this.usage),t}}class Ad extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Cd extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Te extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Pp=0;const li=new We,fc=new vn,Qs=new P,Qn=new Os,Xo=new Os,Dn=new P;class Ne extends Uo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bd(t)?Cd:Ad)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Se().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,n){return li.makeTranslation(t,e,n),this.applyMatrix4(li),this}scale(t,e,n){return li.makeScale(t,e,n),this.applyMatrix4(li),this}lookAt(t){return fc.lookAt(t),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Te(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Qn.setFromBufferAttribute(o),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(Dn.addVectors(Qn.min,Xo.min),Qn.expandByPoint(Dn),Dn.addVectors(Qn.max,Xo.max),Qn.expandByPoint(Dn)):(Qn.expandByPoint(Xo.min),Qn.expandByPoint(Xo.max))}Qn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Dn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Dn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Dn.fromBufferAttribute(a,l),c&&(Qs.fromBufferAttribute(t,l),Dn.add(Qs)),s=Math.max(s,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new P,c[U]=new P;const l=new P,u=new P,h=new P,d=new st,f=new st,p=new st,x=new P,g=new P;function m(U,T,w){l.fromBufferAttribute(n,U),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,w),d.fromBufferAttribute(o,U),f.fromBufferAttribute(o,T),p.fromBufferAttribute(o,w),u.sub(l),h.sub(l),f.sub(d),p.sub(d);const N=1/(f.x*p.y-p.x*f.y);isFinite(N)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(N),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(N),a[U].add(x),a[T].add(x),a[w].add(x),c[U].add(g),c[T].add(g),c[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let U=0,T=_.length;U<T;++U){const w=_[U],N=w.start,V=w.count;for(let W=N,j=N+V;W<j;W+=3)m(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const y=new P,v=new P,I=new P,R=new P;function L(U){I.fromBufferAttribute(s,U),R.copy(I);const T=a[U];y.copy(T),y.sub(I.multiplyScalar(I.dot(T))).normalize(),v.crossVectors(R,T);const N=v.dot(c[U])<0?-1:1;r.setXYZW(U,y.x,y.y,y.z,N)}for(let U=0,T=_.length;U<T;++U){const w=_[U],N=w.start,V=w.count;for(let W=N,j=N+V;W<j;W+=3)L(t.getX(W+0)),L(t.getX(W+1)),L(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new P,o=new P,r=new P,a=new P,c=new P,l=new P,u=new P,h=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Dn.fromBufferAttribute(t,e),Dn.normalize(),t.setXYZ(e,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let m=0;m<u;m++)d[p++]=l[f++]}return new Ge(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const o=t.morphAttributes;for(const l in o){const u=[],h=o[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,u=r.length;l<u;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hh=new We,Es=new jl,Xr=new Hs,Gh=new P,qr=new P,Yr=new P,$r=new P,pc=new P,Zr=new P,Vh=new P,jr=new P;class E extends vn{constructor(t=new Ne,e=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Zr.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const u=a[c],h=o[c];u!==0&&(pc.fromBufferAttribute(h,t),r?Zr.addScaledVector(pc,u):Zr.addScaledVector(pc.sub(e),u))}e.add(Zr)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(o),Es.copy(t.ray).recast(t.near),!(Xr.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Xr,Gh)===null||Es.origin.distanceToSquared(Gh)>(t.far-t.near)**2))&&(Hh.copy(o).invert(),Es.copy(t.ray).applyMatrix4(Hh),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,h=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=r[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,I=y;v<I;v+=3){const R=a.getX(v),L=a.getX(v+1),U=a.getX(v+2);s=Jr(this,m,t,n,l,u,h,R,L,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=Jr(this,r,t,n,l,u,h,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=r[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,I=y;v<I;v+=3){const R=v,L=v+1,U=v+2;s=Jr(this,m,t,n,l,u,h,R,L,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const _=g,y=g+1,v=g+2;s=Jr(this,r,t,n,l,u,h,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Lp(i,t,e,n,s,o,r,a){let c;if(t.side===Bn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Zi,a),c===null)return null;jr.copy(a),jr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(jr);return l<e.near||l>e.far?null:{distance:l,point:jr.clone(),object:i}}function Jr(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,qr),i.getVertexPosition(c,Yr),i.getVertexPosition(l,$r);const u=Lp(i,t,e,n,qr,Yr,$r,Vh);if(u){const h=new P;hi.getBarycoord(Vh,qr,Yr,$r,h),s&&(u.uv=hi.getInterpolatedAttribute(s,a,c,l,h,new st)),o&&(u.uv1=hi.getInterpolatedAttribute(o,a,c,l,h,new st)),r&&(u.normal=hi.getInterpolatedAttribute(r,a,c,l,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new P,materialIndex:0};hi.getNormal(qr,Yr,$r,d.normal),u.face=d,u.barycoord=h}return u}class lt extends Ne{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],u=[],h=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,r,o,0),p("z","y","x",1,-1,n,e,-t,r,o,1),p("x","z","y",1,1,t,n,e,s,r,2),p("x","z","y",1,-1,t,n,-e,s,r,3),p("x","y","z",1,-1,t,e,n,s,o,4),p("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(h,2));function p(x,g,m,_,y,v,I,R,L,U,T){const w=v/L,N=I/U,V=v/2,W=I/2,j=R/2,at=L+1,Z=U+1;let gt=0,Q=0;const bt=new P;for(let Rt=0;Rt<Z;Rt++){const St=Rt*N-W;for(let he=0;he<at;he++){const te=he*w-V;bt[x]=te*_,bt[g]=St*y,bt[m]=j,l.push(bt.x,bt.y,bt.z),bt[x]=0,bt[g]=0,bt[m]=R>0?1:-1,u.push(bt.x,bt.y,bt.z),h.push(he/L),h.push(1-Rt/U),gt+=1}}for(let Rt=0;Rt<U;Rt++)for(let St=0;St<L;St++){const he=d+St+at*Rt,te=d+St+at*(Rt+1),ot=d+(St+1)+at*(Rt+1),wt=d+(St+1)+at*Rt;c.push(he,te,wt),c.push(te,ot,wt),Q+=6}a.addGroup(f,Q,T),f+=Q,d+=gt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ao(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Xn(i){const t={};for(let e=0;e<i.length;e++){const n=Ao(i[e]);for(const s in n)t[s]=n[s]}return t}function Ip(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}const mr={clone:Ao,merge:Xn};var Dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Un extends vs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dp,this.fragmentShader=Up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ao(t.uniforms),this.uniformsGroups=Ip(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Pd extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Wi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const cs=new P,Wh=new st,Xh=new st;class ni extends Pd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,Wh,Xh),e.subVectors(Xh,Wh)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(or*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const to=-90,eo=1;class Np extends vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ni(to,eo,t,e);s.layers=this.layers,this.add(s);const o=new ni(to,eo,t,e);o.layers=this.layers,this.add(o);const r=new ni(to,eo,t,e);r.layers=this.layers,this.add(r);const a=new ni(to,eo,t,e);a.layers=this.layers,this.add(a);const c=new ni(to,eo,t,e);c.layers=this.layers,this.add(c);const l=new ni(to,eo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===La)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Ld extends kn{constructor(t,e,n,s,o,r,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:wo,super(t,e,n,s,o,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Bp extends yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ld(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ti}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new lt(5,5,5),o=new Un({name:"CubemapFromEquirect",uniforms:Ao(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:Xi});o.uniforms.tEquirect.value=e;const r=new E(s,o),a=e.minFilter;return e.minFilter===ks&&(e.minFilter=Ti),new Np(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class Jt extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kp={type:"move"};class mc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Jl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new Jl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Fp extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class zp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sl,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Wn=new P;class Ia{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix4(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyNormalMatrix(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.transformDirection(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=xi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=xi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=xi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=xi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),o=Ye(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ia(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class wn extends vs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let no;const qo=new P,io=new P,so=new P,oo=new st,Yo=new st,Id=new We,Kr=new P,$o=new P,Qr=new P,qh=new st,gc=new st,Yh=new st;class An extends vn{constructor(t=new wn){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new Ne;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zp(e,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new Ia(n,3,0,!1)),no.setAttribute("uv",new Ia(n,2,3,!1))}this.geometry=no,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),Id.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),so.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-so.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;ta(Kr.set(-.5,-.5,0),so,r,io,s,o),ta($o.set(.5,-.5,0),so,r,io,s,o),ta(Qr.set(.5,.5,0),so,r,io,s,o),qh.set(0,0),gc.set(1,0),Yh.set(1,1);let a=t.ray.intersectTriangle(Kr,$o,Qr,!1,qo);if(a===null&&(ta($o.set(-.5,.5,0),so,r,io,s,o),gc.set(0,1),a=t.ray.intersectTriangle(Kr,Qr,$o,!1,qo),a===null))return;const c=t.ray.origin.distanceTo(qo);c<t.near||c>t.far||e.push({distance:c,point:qo.clone(),uv:hi.getInterpolation(qo,Kr,$o,Qr,qh,gc,Yh,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ta(i,t,e,n,s,o){oo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Yo.x=o*oo.x-s*oo.y,Yo.y=s*oo.x+o*oo.y):Yo.copy(oo),i.copy(t),i.x+=Yo.x,i.y+=Yo.y,i.applyMatrix4(Id)}class Op extends kn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=si,u=si,h,d){super(null,r,a,c,l,u,s,o,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $h extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ro=new We,Zh=new We,ea=[],jh=new Os,Hp=new We,Zo=new E,jo=new Hs;class Gp extends E{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $h(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Os),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ro),jh.copy(t.boundingBox).applyMatrix4(ro),this.boundingBox.union(jh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ro),jo.copy(t.boundingSphere).applyMatrix4(ro),this.boundingSphere.union(jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(n),t.ray.intersectsSphere(jo)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,ro),Zh.multiplyMatrices(n,ro),Zo.matrixWorld=Zh,Zo.raycast(t,ea);for(let r=0,a=ea.length;r<a;r++){const c=ea[r];c.instanceId=o,c.object=this,e.push(c)}ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $h(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Op(new Float32Array(s*this.count),s,this.count,Wl,Ei));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const xc=new P,Vp=new P,Wp=new Se;class Is{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=xc.subVectors(n,e).cross(Vp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(xc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Wp.getNormalMatrix(t),s=this.coplanarPoint(xc).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const As=new Hs,na=new P;class Kl{constructor(t=new Is,e=new Is,n=new Is,s=new Is,o=new Is,r=new Is){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wi){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],d=s[7],f=s[8],p=s[9],x=s[10],g=s[11],m=s[12],_=s[13],y=s[14],v=s[15];if(n[0].setComponents(c-o,d-l,g-f,v-m).normalize(),n[1].setComponents(c+o,d+l,g+f,v+m).normalize(),n[2].setComponents(c+r,d+u,g+p,v+_).normalize(),n[3].setComponents(c-r,d-u,g-p,v-_).normalize(),n[4].setComponents(c-a,d-h,g-x,v-y).normalize(),e===Wi)n[5].setComponents(c+a,d+h,g+x,v+y).normalize();else if(e===La)n[5].setComponents(a,h,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){return As.center.set(0,0,0),As.radius=.7071067811865476,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(na.x=s.normal.x>0?t.max.x:t.min.x,na.y=s.normal.y>0?t.max.y:t.min.y,na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Dd extends vs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Da=new P,Ua=new P,Jh=new We,Jo=new jl,ia=new Hs,vc=new P,Kh=new P;class Xp extends vn{constructor(t=new Ne,e=new Dd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)Da.fromBufferAttribute(e,s-1),Ua.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Da.distanceTo(Ua);t.setAttribute("lineDistance",new Te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),ia.radius+=o,t.ray.intersectsSphere(ia)===!1)return;Jh.copy(s).invert(),Jo.copy(t.ray).applyMatrix4(Jh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let x=f,g=p-1;x<g;x+=l){const m=u.getX(x),_=u.getX(x+1),y=sa(this,t,Jo,c,m,_,x);y&&e.push(y)}if(this.isLineLoop){const x=u.getX(p-1),g=u.getX(f),m=sa(this,t,Jo,c,x,g,p-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let x=f,g=p-1;x<g;x+=l){const m=sa(this,t,Jo,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=sa(this,t,Jo,c,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function sa(i,t,e,n,s,o,r){const a=i.geometry.attributes.position;if(Da.fromBufferAttribute(a,s),Ua.fromBufferAttribute(a,o),e.distanceSqToSegment(Da,Ua,vc,Kh)>n)return;vc.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(vc);if(!(l<t.near||l>t.far))return{distance:l,point:Kh.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}class Yn extends vs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Qh=new We,Tl=new jl,oa=new Hs,ra=new P;class ti extends vn{constructor(t=new Ne,e=new Yn){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(s),oa.radius+=o,t.ray.intersectsSphere(oa)===!1)return;Qh.copy(s).invert(),Tl.copy(t.ray).applyMatrix4(Qh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let p=d,x=f;p<x;p++){const g=l.getX(p);ra.fromBufferAttribute(h,g),tu(ra,g,c,s,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let p=d,x=f;p<x;p++)ra.fromBufferAttribute(h,p),tu(ra,p,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function tu(i,t,e,n,s,o,r){const a=Tl.distanceSqToPoint(i);if(a<e){const c=new P;Tl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class en extends kn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ud extends kn{constructor(t,e,n,s,o,r,a,c,l,u=xo){if(u!==xo&&u!==To)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===xo&&(n=Fs),n===void 0&&u===To&&(n=So),super(null,s,o,r,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:si,this.minFilter=c!==void 0?c:si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Li{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const u=n[s],d=n[s+1]-u,f=(r-u)/d;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new st:new P);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,s=[],o=[],r=[],a=new P,c=new We;for(let f=0;f<=t;f++){const p=f/t;s[f]=this.getTangentAt(p,new P)}o[0]=new P,r[0]=new P;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Ae(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,p))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(Ae(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let p=1;p<=t;p++)o[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),r[p].crossVectors(s[p],o[p])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ql extends Li{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new st){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class qp extends Ql{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function th(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,u,h){let d=(r-o)/l-(a-o)/(l+u)+(a-r)/u,f=(a-r)/u-(c-r)/(u+h)+(c-a)/h;d*=u,f*=u,s(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const aa=new P,yc=new th,_c=new th,wc=new th;class ds extends Li{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%o]:(aa.subVectors(s[0],s[1]).add(s[0]),l=aa);const h=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?u=s[(a+2)%o]:(aa.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=aa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),yc.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,p,x,g),_c.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,p,x,g),wc.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(yc.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),_c.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),wc.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(yc.calc(c),_c.calc(c),wc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function eu(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function Yp(i,t){const e=1-i;return e*e*t}function $p(i,t){return 2*(1-i)*i*t}function Zp(i,t){return i*i*t}function ar(i,t,e,n){return Yp(i,t)+$p(i,e)+Zp(i,n)}function jp(i,t){const e=1-i;return e*e*e*t}function Jp(i,t){const e=1-i;return 3*e*e*i*t}function Kp(i,t){return 3*(1-i)*i*i*t}function Qp(i,t){return i*i*i*t}function cr(i,t,e,n,s){return jp(i,t)+Jp(i,e)+Kp(i,n)+Qp(i,s)}class Nd extends Li{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(cr(t,s.x,o.x,r.x,a.x),cr(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class t0 extends Li{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(cr(t,s.x,o.x,r.x,a.x),cr(t,s.y,o.y,r.y,a.y),cr(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bd extends Li{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eh extends Li{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kd extends Li{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ar(t,s.x,o.x,r.x),ar(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fd extends Li{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ar(t,s.x,o.x,r.x),ar(t,s.y,o.y,r.y),ar(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zd extends Li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],u=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(eu(a,c.x,l.x,u.x,h.x),eu(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new st().fromArray(s))}return this}}var Na=Object.freeze({__proto__:null,ArcCurve:qp,CatmullRomCurve3:ds,CubicBezierCurve:Nd,CubicBezierCurve3:t0,EllipseCurve:Ql,LineCurve:Bd,LineCurve3:eh,QuadraticBezierCurve:kd,QuadraticBezierCurve3:Fd,SplineCurve:zd});class e0 extends Li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Na[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Na[s.type]().fromJSON(s))}return this}}class El extends e0{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Bd(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new kd(this.currentPoint.clone(),new st(t,e),new st(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Nd(this.currentPoint.clone(),new st(t,e),new st(n,s),new st(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new zd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new Ql(t,e,n,s,o,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ar extends Ne{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ae(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],u=1/e,h=new P,d=new st,f=new P,p=new P,x=new P;let g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=e;_++){const y=n+_*u*s,v=Math.sin(y),I=Math.cos(y);for(let R=0;R<=t.length-1;R++){h.x=t[R].x*v,h.y=t[R].y,h.z=t[R].x*I,r.push(h.x,h.y,h.z),d.x=_/e,d.y=R/(t.length-1),a.push(d.x,d.y);const L=c[3*R+0]*v,U=c[3*R+1],T=c[3*R+0]*I;l.push(L,U,T)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const v=y+_*t.length,I=v,R=v+t.length,L=v+t.length+1,U=v+1;o.push(I,R,U),o.push(L,U,R)}this.setIndex(o),this.setAttribute("position",new Te(r,3)),this.setAttribute("uv",new Te(a,2)),this.setAttribute("normal",new Te(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ar(t.points,t.segments,t.phiStart,t.phiLength)}}class Gi extends Ar{constructor(t=1,e=1,n=4,s=8){const o=new El;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Gi(t.radius,t.length,t.capSegments,t.radialSegments)}}class Co extends Ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new P,u=new st;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(r[d]/t+1)/2,u.y=(r[d+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Te(r,3)),this.setAttribute("normal",new Te(a,3)),this.setAttribute("uv",new Te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Et extends Ne{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const u=[],h=[],d=[],f=[];let p=0;const x=[],g=n/2;let m=0;_(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(f,2));function _(){const v=new P,I=new P;let R=0;const L=(e-t)/n;for(let U=0;U<=o;U++){const T=[],w=U/o,N=w*(e-t)+t;for(let V=0;V<=s;V++){const W=V/s,j=W*c+a,at=Math.sin(j),Z=Math.cos(j);I.x=N*at,I.y=-w*n+g,I.z=N*Z,h.push(I.x,I.y,I.z),v.set(at,L,Z).normalize(),d.push(v.x,v.y,v.z),f.push(W,1-w),T.push(p++)}x.push(T)}for(let U=0;U<s;U++)for(let T=0;T<o;T++){const w=x[T][U],N=x[T+1][U],V=x[T+1][U+1],W=x[T][U+1];(t>0||T!==0)&&(u.push(w,N,W),R+=3),(e>0||T!==o-1)&&(u.push(N,V,W),R+=3)}l.addGroup(m,R,0),m+=R}function y(v){const I=p,R=new st,L=new P;let U=0;const T=v===!0?t:e,w=v===!0?1:-1;for(let V=1;V<=s;V++)h.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),p++;const N=p;for(let V=0;V<=s;V++){const j=V/s*c+a,at=Math.cos(j),Z=Math.sin(j);L.x=T*Z,L.y=g*w,L.z=T*at,h.push(L.x,L.y,L.z),d.push(0,w,0),R.x=at*.5+.5,R.y=Z*.5*w+.5,f.push(R.x,R.y),p++}for(let V=0;V<s;V++){const W=I+V,j=N+V;v===!0?u.push(j,j+1,W):u.push(j+1,j,W),U+=3}l.addGroup(m,U,v===!0?1:2),m+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Et(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ai extends Et{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Ai(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ha extends Ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),u(),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(o.slice(),3)),this.setAttribute("uv",new Te(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const y=new P,v=new P,I=new P;for(let R=0;R<e.length;R+=3)f(e[R+0],y),f(e[R+1],v),f(e[R+2],I),c(y,v,I,_)}function c(_,y,v,I){const R=I+1,L=[];for(let U=0;U<=R;U++){L[U]=[];const T=_.clone().lerp(v,U/R),w=y.clone().lerp(v,U/R),N=R-U;for(let V=0;V<=N;V++)V===0&&U===R?L[U][V]=T:L[U][V]=T.clone().lerp(w,V/N)}for(let U=0;U<R;U++)for(let T=0;T<2*(R-U)-1;T++){const w=Math.floor(T/2);T%2===0?(d(L[U][w+1]),d(L[U+1][w]),d(L[U][w])):(d(L[U][w+1]),d(L[U+1][w+1]),d(L[U+1][w]))}}function l(_){const y=new P;for(let v=0;v<o.length;v+=3)y.x=o[v+0],y.y=o[v+1],y.z=o[v+2],y.normalize().multiplyScalar(_),o[v+0]=y.x,o[v+1]=y.y,o[v+2]=y.z}function u(){const _=new P;for(let y=0;y<o.length;y+=3){_.x=o[y+0],_.y=o[y+1],_.z=o[y+2];const v=g(_)/2/Math.PI+.5,I=m(_)/Math.PI+.5;r.push(v,1-I)}p(),h()}function h(){for(let _=0;_<r.length;_+=6){const y=r[_+0],v=r[_+2],I=r[_+4],R=Math.max(y,v,I),L=Math.min(y,v,I);R>.9&&L<.1&&(y<.2&&(r[_+0]+=1),v<.2&&(r[_+2]+=1),I<.2&&(r[_+4]+=1))}}function d(_){o.push(_.x,_.y,_.z)}function f(_,y){const v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function p(){const _=new P,y=new P,v=new P,I=new P,R=new st,L=new st,U=new st;for(let T=0,w=0;T<o.length;T+=9,w+=6){_.set(o[T+0],o[T+1],o[T+2]),y.set(o[T+3],o[T+4],o[T+5]),v.set(o[T+6],o[T+7],o[T+8]),R.set(r[w+0],r[w+1]),L.set(r[w+2],r[w+3]),U.set(r[w+4],r[w+5]),I.copy(_).add(y).add(v).divideScalar(3);const N=g(I);x(R,w+0,_,N),x(L,w+2,y,N),x(U,w+4,v,N)}}function x(_,y,v,I){I<0&&_.x===1&&(r[y]=_.x-1),v.x===0&&v.z===0&&(r[y]=I/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ha(t.vertices,t.indices,t.radius,t.details)}}class nh extends Ha{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new nh(t.radius,t.detail)}}class Ro extends El{constructor(t){super(t),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new El().fromJSON(s))}return this}}class n0{static triangulate(t,e,n=2){const s=e&&e.length,o=s?e[0]*n:t.length;let r=Od(t,0,o,n,!0);const a=[];if(!r||r.next===r.prev)return a;let c,l,u,h,d,f,p;if(s&&(r=a0(t,e,r,n)),t.length>80*n){c=u=t[0],l=h=t[1];for(let x=n;x<o;x+=n)d=t[x],f=t[x+1],d<c&&(c=d),f<l&&(l=f),d>u&&(u=d),f>h&&(h=f);p=Math.max(u-c,h-l),p=p!==0?32767/p:0}return gr(r,a,n,c,l,p,0),a}}function Od(i,t,e,n,s){let o,r;if(s===v0(i,t,e,n)>0)for(o=t;o<e;o+=n)r=nu(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=nu(o,i[o],i[o+1],r);return r&&Ga(r,r.next)&&(vr(r),r=r.next),r}function zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ga(e,e.next)||un(e.prev,e,e.next)===0)){if(vr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function gr(i,t,e,n,s,o,r){if(!i)return;!r&&o&&d0(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?s0(i,n,s,o):i0(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),vr(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=o0(zs(i),t,e),gr(i,t,e,n,s,o,2)):r===2&&r0(i,t,e,n,s,o):gr(zs(i),t,e,n,s,o,1);break}}}function i0(i){const t=i.prev,e=i,n=i.next;if(un(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,u=s<o?s<r?s:r:o<r?o:r,h=a<c?a<l?a:l:c<l?c:l,d=s>o?s>r?s:r:o>r?o:r,f=a>c?a>l?a:l:c>l?c:l;let p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&uo(s,a,o,c,r,l,p.x,p.y)&&un(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function s0(i,t,e,n){const s=i.prev,o=i,r=i.next;if(un(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,u=s.y,h=o.y,d=r.y,f=a<c?a<l?a:l:c<l?c:l,p=u<h?u<d?u:d:h<d?h:d,x=a>c?a>l?a:l:c>l?c:l,g=u>h?u>d?u:d:h>d?h:d,m=Al(f,p,t,e,n),_=Al(x,g,t,e,n);let y=i.prevZ,v=i.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==r&&uo(a,u,c,h,l,d,y.x,y.y)&&un(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==r&&uo(a,u,c,h,l,d,v.x,v.y)&&un(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==r&&uo(a,u,c,h,l,d,y.x,y.y)&&un(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==r&&uo(a,u,c,h,l,d,v.x,v.y)&&un(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function o0(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Ga(s,o)&&Hd(s,n,n.next,o)&&xr(s,o)&&xr(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),vr(n),vr(n.next),n=i=o),n=n.next}while(n!==i);return zs(n)}function r0(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&m0(r,a)){let c=Gd(r,a);r=zs(r,r.next),c=zs(c,c.next),gr(r,t,e,n,s,o,0),gr(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function a0(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=Od(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(p0(l));for(s.sort(c0),o=0;o<s.length;o++)e=l0(s[o],e);return e}function c0(i,t){return i.x-t.x}function l0(i,t){const e=h0(i,t);if(!e)return t;const n=Gd(e,i);return zs(n,n.next),zs(e,e.next)}function h0(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=o&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let u=1/0,h;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&uo(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(o-e.x),xr(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&u0(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function u0(i,t){return un(i.prev,i,t.prev)<0&&un(t.next,i,i.next)<0}function d0(i,t,e,n){let s=i;do s.z===0&&(s.z=Al(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,f0(s)}function f0(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function Al(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function p0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function uo(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function m0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!g0(i,t)&&(xr(i,t)&&xr(t,i)&&x0(i,t)&&(un(i.prev,i,t.prev)||un(i,t.prev,t))||Ga(i,t)&&un(i.prev,i,i.next)>0&&un(t.prev,t,t.next)>0)}function un(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ga(i,t){return i.x===t.x&&i.y===t.y}function Hd(i,t,e,n){const s=la(un(i,t,e)),o=la(un(i,t,n)),r=la(un(e,n,i)),a=la(un(e,n,t));return!!(s!==o&&r!==a||s===0&&ca(i,e,t)||o===0&&ca(i,n,t)||r===0&&ca(e,i,n)||a===0&&ca(e,t,n))}function ca(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function la(i){return i>0?1:i<0?-1:0}function g0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Hd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xr(i,t){return un(i.prev,i,i.next)<0?un(i,t,i.next)>=0&&un(i,i.prev,t)>=0:un(i,t,i.prev)<0||un(i,i.next,t)<0}function x0(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Gd(i,t){const e=new Cl(i.i,i.x,i.y),n=new Cl(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function nu(i,t,e,n){const s=new Cl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function v0(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class lr{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return lr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];iu(t),su(n,t);let r=t.length;e.forEach(iu);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,su(n,e[c]);const a=n0.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function iu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function su(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class gs extends Ne{constructor(t=new Ro([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new Te(s,3)),this.setAttribute("uv",new Te(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:y0;let y,v=!1,I,R,L,U;m&&(y=m.getSpacedPoints(u),v=!0,d=!1,I=m.computeFrenetFrames(u,!1),R=new P,L=new P,U=new P),d||(g=0,f=0,p=0,x=0);const T=a.extractPoints(l);let w=T.shape;const N=T.holes;if(!lr.isClockWise(w)){w=w.reverse();for(let ht=0,tt=N.length;ht<tt;ht++){const D=N[ht];lr.isClockWise(D)&&(N[ht]=D.reverse())}}const W=lr.triangulateShape(w,N),j=w;for(let ht=0,tt=N.length;ht<tt;ht++){const D=N[ht];w=w.concat(D)}function at(ht,tt,D){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(tt,D)}const Z=w.length,gt=W.length;function Q(ht,tt,D){let Zt,dt,Nt;const J=ht.x-tt.x,ut=ht.y-tt.y,ft=D.x-ht.x,C=D.y-ht.y,b=J*J+ut*ut,F=J*C-ut*ft;if(Math.abs(F)>Number.EPSILON){const K=Math.sqrt(b),rt=Math.sqrt(ft*ft+C*C),it=tt.x-ut/K,Gt=tt.y+J/K,Pt=D.x-C/rt,Ft=D.y+ft/rt,Kt=((Pt-it)*C-(Ft-Gt)*ft)/(J*C-ut*ft);Zt=it+J*Kt-ht.x,dt=Gt+ut*Kt-ht.y;const _t=Zt*Zt+dt*dt;if(_t<=2)return new st(Zt,dt);Nt=Math.sqrt(_t/2)}else{let K=!1;J>Number.EPSILON?ft>Number.EPSILON&&(K=!0):J<-Number.EPSILON?ft<-Number.EPSILON&&(K=!0):Math.sign(ut)===Math.sign(C)&&(K=!0),K?(Zt=-ut,dt=J,Nt=Math.sqrt(b)):(Zt=J,dt=ut,Nt=Math.sqrt(b/2))}return new st(Zt/Nt,dt/Nt)}const bt=[];for(let ht=0,tt=j.length,D=tt-1,Zt=ht+1;ht<tt;ht++,D++,Zt++)D===tt&&(D=0),Zt===tt&&(Zt=0),bt[ht]=Q(j[ht],j[D],j[Zt]);const Rt=[];let St,he=bt.concat();for(let ht=0,tt=N.length;ht<tt;ht++){const D=N[ht];St=[];for(let Zt=0,dt=D.length,Nt=dt-1,J=Zt+1;Zt<dt;Zt++,Nt++,J++)Nt===dt&&(Nt=0),J===dt&&(J=0),St[Zt]=Q(D[Zt],D[Nt],D[J]);Rt.push(St),he=he.concat(St)}for(let ht=0;ht<g;ht++){const tt=ht/g,D=f*Math.cos(tt*Math.PI/2),Zt=p*Math.sin(tt*Math.PI/2)+x;for(let dt=0,Nt=j.length;dt<Nt;dt++){const J=at(j[dt],bt[dt],Zt);xt(J.x,J.y,-D)}for(let dt=0,Nt=N.length;dt<Nt;dt++){const J=N[dt];St=Rt[dt];for(let ut=0,ft=J.length;ut<ft;ut++){const C=at(J[ut],St[ut],Zt);xt(C.x,C.y,-D)}}}const te=p+x;for(let ht=0;ht<Z;ht++){const tt=d?at(w[ht],he[ht],te):w[ht];v?(L.copy(I.normals[0]).multiplyScalar(tt.x),R.copy(I.binormals[0]).multiplyScalar(tt.y),U.copy(y[0]).add(L).add(R),xt(U.x,U.y,U.z)):xt(tt.x,tt.y,0)}for(let ht=1;ht<=u;ht++)for(let tt=0;tt<Z;tt++){const D=d?at(w[tt],he[tt],te):w[tt];v?(L.copy(I.normals[ht]).multiplyScalar(D.x),R.copy(I.binormals[ht]).multiplyScalar(D.y),U.copy(y[ht]).add(L).add(R),xt(U.x,U.y,U.z)):xt(D.x,D.y,h/u*ht)}for(let ht=g-1;ht>=0;ht--){const tt=ht/g,D=f*Math.cos(tt*Math.PI/2),Zt=p*Math.sin(tt*Math.PI/2)+x;for(let dt=0,Nt=j.length;dt<Nt;dt++){const J=at(j[dt],bt[dt],Zt);xt(J.x,J.y,h+D)}for(let dt=0,Nt=N.length;dt<Nt;dt++){const J=N[dt];St=Rt[dt];for(let ut=0,ft=J.length;ut<ft;ut++){const C=at(J[ut],St[ut],Zt);v?xt(C.x,C.y+y[u-1].y,y[u-1].x+D):xt(C.x,C.y,h+D)}}}ot(),wt();function ot(){const ht=s.length/3;if(d){let tt=0,D=Z*tt;for(let Zt=0;Zt<gt;Zt++){const dt=W[Zt];Yt(dt[2]+D,dt[1]+D,dt[0]+D)}tt=u+g*2,D=Z*tt;for(let Zt=0;Zt<gt;Zt++){const dt=W[Zt];Yt(dt[0]+D,dt[1]+D,dt[2]+D)}}else{for(let tt=0;tt<gt;tt++){const D=W[tt];Yt(D[2],D[1],D[0])}for(let tt=0;tt<gt;tt++){const D=W[tt];Yt(D[0]+Z*u,D[1]+Z*u,D[2]+Z*u)}}n.addGroup(ht,s.length/3-ht,0)}function wt(){const ht=s.length/3;let tt=0;Ut(j,tt),tt+=j.length;for(let D=0,Zt=N.length;D<Zt;D++){const dt=N[D];Ut(dt,tt),tt+=dt.length}n.addGroup(ht,s.length/3-ht,1)}function Ut(ht,tt){let D=ht.length;for(;--D>=0;){const Zt=D;let dt=D-1;dt<0&&(dt=ht.length-1);for(let Nt=0,J=u+g*2;Nt<J;Nt++){const ut=Z*Nt,ft=Z*(Nt+1),C=tt+Zt+ut,b=tt+dt+ut,F=tt+dt+ft,K=tt+Zt+ft;Me(C,b,F,K)}}}function xt(ht,tt,D){c.push(ht),c.push(tt),c.push(D)}function Yt(ht,tt,D){kt(ht),kt(tt),kt(D);const Zt=s.length/3,dt=_.generateTopUV(n,s,Zt-3,Zt-2,Zt-1);Ce(dt[0]),Ce(dt[1]),Ce(dt[2])}function Me(ht,tt,D,Zt){kt(ht),kt(tt),kt(Zt),kt(tt),kt(D),kt(Zt);const dt=s.length/3,Nt=_.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);Ce(Nt[0]),Ce(Nt[1]),Ce(Nt[3]),Ce(Nt[1]),Ce(Nt[2]),Ce(Nt[3])}function kt(ht){s.push(c[ht*3+0]),s.push(c[ht*3+1]),s.push(c[ht*3+2])}function Ce(ht){o.push(ht.x),o.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return _0(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Na[s.type]().fromJSON(s)),new gs(n,t.options)}}const y0={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new st(o,r),new st(a,c),new st(l,u)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[o*3],g=t[o*3+1],m=t[o*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new st(r,1-c),new st(l,1-h),new st(d,1-p),new st(x,1-m)]:[new st(a,1-c),new st(u,1-h),new st(f,1-p),new st(g,1-m)]}};function _0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class fs extends Ha{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fs(t.radius,t.detail)}}class Mn extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,d=e/c,f=[],p=[],x=[],g=[];for(let m=0;m<u;m++){const _=m*d-r;for(let y=0;y<l;y++){const v=y*h-o;p.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){const y=_+l*m,v=_+l*(m+1),I=_+1+l*(m+1),R=_+1+l*m;f.push(y,v,R),f.push(v,I,R)}this.setIndex(f),this.setAttribute("position",new Te(p,3)),this.setAttribute("normal",new Te(x,3)),this.setAttribute("uv",new Te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ui extends Ne{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let h=t;const d=(e-t)/s,f=new P,p=new st;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const m=o+g/n*r;f.x=h*Math.cos(m),f.y=h*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}h+=d}for(let x=0;x<s;x++){const g=x*(n+1);for(let m=0;m<n;m++){const _=m+g,y=_,v=_+n+1,I=_+n+2,R=_+1;a.push(y,v,R),a.push(v,I,R)}}this.setIndex(a),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ui(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class se extends Ne{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const u=[],h=new P,d=new P,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){const _=[],y=m/n;let v=0;m===0&&r===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let I=0;I<=e;I++){const R=I/e;h.x=-t*Math.cos(s+R*o)*Math.sin(r+y*a),h.y=t*Math.cos(r+y*a),h.z=t*Math.sin(s+R*o)*Math.sin(r+y*a),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(R+v,1-y),_.push(l++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){const y=u[m][_+1],v=u[m][_],I=u[m+1][_],R=u[m+1][_+1];(m!==0||r>0)&&f.push(y,v,R),(m!==n-1||c<Math.PI)&&f.push(v,I,R)}this.setIndex(f),this.setAttribute("position",new Te(p,3)),this.setAttribute("normal",new Te(x,3)),this.setAttribute("uv",new Te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new se(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class sn extends Ne{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],u=new P,h=new P,d=new P;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){const x=p/s*o,g=f/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(x),h.y=(t+e*Math.cos(g))*Math.sin(x),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(p/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){const x=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,_=(s+1)*f+p;r.push(x,g,_),r.push(g,m,_)}this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ci extends Ne{constructor(t=new Fd(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new P,c=new P,l=new st;let u=new P;const h=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(f,2));function x(){for(let y=0;y<e;y++)g(y);g(o===!1?e:0),_(),m()}function g(y){u=t.getPointAt(y/e,u);const v=r.normals[y],I=r.binormals[y];for(let R=0;R<=s;R++){const L=R/s*Math.PI*2,U=Math.sin(L),T=-Math.cos(L);c.x=T*v.x+U*I.x,c.y=T*v.y+U*I.y,c.z=T*v.z+U*I.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){const I=(s+1)*(y-1)+(v-1),R=(s+1)*y+(v-1),L=(s+1)*y+v,U=(s+1)*(y-1)+v;p.push(I,R,U),p.push(R,L,U)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)l.x=y/e,l.y=v/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ci(new Na[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class w0 extends Un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class X extends vs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wd,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class M0 extends vs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class b0 extends vs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ou={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class S0{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,o===!1&&s.onStart!==void 0&&s.onStart(u,r,a),o=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null}}}const T0=new S0;class ih{constructor(t){this.manager=t!==void 0?t:T0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ih.DEFAULT_MATERIAL_NAME="__DEFAULT";class E0 extends ih{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=ou.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=pr("img");function c(){u(),ou.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(h){u(),s&&s(h),o.manager.itemError(t),o.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class sh extends ih{constructor(t){super(t)}load(t,e,n,s){const o=new kn,r=new E0(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class oh extends vn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class A0 extends oh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Mc=new We,ru=new P,au=new P;class Vd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kl,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(ru),au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(au),e.updateMatrixWorld(),Mc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const cu=new We,Ko=new P,bc=new P;class C0 extends Vd{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Ko.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ko),bc.copy(n.position),bc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(bc),n.updateMatrixWorld(),s.makeTranslation(-Ko.x,-Ko.y,-Ko.z),cu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cu)}}class ps extends oh{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new C0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class rh extends Pd{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class R0 extends Vd{constructor(){super(new rh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class P0 extends oh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new R0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class L0 extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Wd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=lu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function lu(){return performance.now()}function hu(i,t,e,n){const s=I0(n);switch(e){case md:return i*t;case xd:return i*t;case vd:return i*t*2;case Wl:return i*t/s.components*s.byteLength;case Xl:return i*t/s.components*s.byteLength;case yd:return i*t*2/s.components*s.byteLength;case ql:return i*t*2/s.components*s.byteLength;case gd:return i*t*3/s.components*s.byteLength;case vi:return i*t*4/s.components*s.byteLength;case Yl:return i*t*4/s.components*s.byteLength;case wa:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ba:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qc:case el:return Math.max(i,16)*Math.max(t,8)/4;case Kc:case tl:return Math.max(i,8)*Math.max(t,8)/2;case nl:case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ta:case yl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _d:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ml:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function I0(i){switch(i){case ji:case dd:return{byteLength:1,components:1};case dr:case fd:case qi:return{byteLength:2,components:1};case Gl:case Vl:return{byteLength:2,components:4};case Fs:case Hl:case Ei:return{byteLength:4,components:1};case pd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xd(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function D0(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){const p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){const x=h[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var U0=`#ifdef USE_ALPHAHASH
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
#endif`,B0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O0=`#ifdef USE_AOMAP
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
#endif`,H0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,V0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y0=`#ifdef USE_IRIDESCENCE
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
#endif`,$0=`#ifdef USE_BUMPMAP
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,im=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,om=`vec3 transformedNormal = objectNormal;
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
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dm=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wm=`#ifdef USE_GRADIENTMAP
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
}`,Mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tm=`uniform bool receiveShadow;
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
#endif`,Em=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,Am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Im=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Dm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vm=`#if defined( USE_POINTS_UV )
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
#endif`,Wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ym=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`#ifdef USE_MORPHTARGETS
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
#endif`,jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ng=`#ifdef USE_NORMALMAP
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
#endif`,ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,vg=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ag=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ug=`uniform sampler2D t2D;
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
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
}`,Og=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hg=`#define DISTANCE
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
}`,Gg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,$g=`uniform vec3 diffuse;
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
}`,Zg=`#define LAMBERT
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
}`,jg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Jg=`#define MATCAP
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
}`,Kg=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,tx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ex=`#define PHONG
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
}`,nx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ix=`#define STANDARD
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
}`,sx=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,ox=`#define TOON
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
}`,rx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ax=`uniform float size;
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
}`,cx=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,hx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ux=`uniform float rotation;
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
}`,dx=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:U0,alphahash_pars_fragment:N0,alphamap_fragment:B0,alphamap_pars_fragment:k0,alphatest_fragment:F0,alphatest_pars_fragment:z0,aomap_fragment:O0,aomap_pars_fragment:H0,batching_pars_vertex:G0,batching_vertex:V0,begin_vertex:W0,beginnormal_vertex:X0,bsdfs:q0,iridescence_fragment:Y0,bumpmap_pars_fragment:$0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:j0,clipping_planes_pars_vertex:J0,clipping_planes_vertex:K0,color_fragment:Q0,color_pars_fragment:tm,color_pars_vertex:em,color_vertex:nm,common:im,cube_uv_reflection_fragment:sm,defaultnormal_vertex:om,displacementmap_pars_vertex:rm,displacementmap_vertex:am,emissivemap_fragment:cm,emissivemap_pars_fragment:lm,colorspace_fragment:hm,colorspace_pars_fragment:um,envmap_fragment:dm,envmap_common_pars_fragment:fm,envmap_pars_fragment:pm,envmap_pars_vertex:mm,envmap_physical_pars_fragment:Em,envmap_vertex:gm,fog_vertex:xm,fog_pars_vertex:vm,fog_fragment:ym,fog_pars_fragment:_m,gradientmap_pars_fragment:wm,lightmap_pars_fragment:Mm,lights_lambert_fragment:bm,lights_lambert_pars_fragment:Sm,lights_pars_begin:Tm,lights_toon_fragment:Am,lights_toon_pars_fragment:Cm,lights_phong_fragment:Rm,lights_phong_pars_fragment:Pm,lights_physical_fragment:Lm,lights_physical_pars_fragment:Im,lights_fragment_begin:Dm,lights_fragment_maps:Um,lights_fragment_end:Nm,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:zm,map_fragment:Om,map_pars_fragment:Hm,map_particle_fragment:Gm,map_particle_pars_fragment:Vm,metalnessmap_fragment:Wm,metalnessmap_pars_fragment:Xm,morphinstance_vertex:qm,morphcolor_vertex:Ym,morphnormal_vertex:$m,morphtarget_pars_vertex:Zm,morphtarget_vertex:jm,normal_fragment_begin:Jm,normal_fragment_maps:Km,normal_pars_fragment:Qm,normal_pars_vertex:tg,normal_vertex:eg,normalmap_pars_fragment:ng,clearcoat_normal_fragment_begin:ig,clearcoat_normal_fragment_maps:sg,clearcoat_pars_fragment:og,iridescence_pars_fragment:rg,opaque_fragment:ag,packing:cg,premultiplied_alpha_fragment:lg,project_vertex:hg,dithering_fragment:ug,dithering_pars_fragment:dg,roughnessmap_fragment:fg,roughnessmap_pars_fragment:pg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:gg,shadowmap_vertex:xg,shadowmask_pars_fragment:vg,skinbase_vertex:yg,skinning_pars_vertex:_g,skinning_vertex:wg,skinnormal_vertex:Mg,specularmap_fragment:bg,specularmap_pars_fragment:Sg,tonemapping_fragment:Tg,tonemapping_pars_fragment:Eg,transmission_fragment:Ag,transmission_pars_fragment:Cg,uv_pars_fragment:Rg,uv_pars_vertex:Pg,uv_vertex:Lg,worldpos_vertex:Ig,background_vert:Dg,background_frag:Ug,backgroundCube_vert:Ng,backgroundCube_frag:Bg,cube_vert:kg,cube_frag:Fg,depth_vert:zg,depth_frag:Og,distanceRGBA_vert:Hg,distanceRGBA_frag:Gg,equirect_vert:Vg,equirect_frag:Wg,linedashed_vert:Xg,linedashed_frag:qg,meshbasic_vert:Yg,meshbasic_frag:$g,meshlambert_vert:Zg,meshlambert_frag:jg,meshmatcap_vert:Jg,meshmatcap_frag:Kg,meshnormal_vert:Qg,meshnormal_frag:tx,meshphong_vert:ex,meshphong_frag:nx,meshphysical_vert:ix,meshphysical_frag:sx,meshtoon_vert:ox,meshtoon_frag:rx,points_vert:ax,points_frag:cx,shadow_vert:lx,shadow_frag:hx,sprite_vert:ux,sprite_frag:dx},Ot={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},bi={basic:{uniforms:Xn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:Xn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:Xn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:Xn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:Xn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:Xn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:Xn([Ot.points,Ot.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:Xn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:Xn([Ot.common,Ot.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:Xn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:Xn([Ot.sprite,Ot.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distanceRGBA:{uniforms:Xn([Ot.common,Ot.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distanceRGBA_vert,fragmentShader:Ee.distanceRGBA_frag},shadow:{uniforms:Xn([Ot.lights,Ot.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};bi.physical={uniforms:Xn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};const ha={r:0,b:0,g:0},Cs=new Pi,fx=new We;function px(i,t,e,n,s,o,r){const a=new Ht(0);let c=o===!0?0:1,l,u,h=null,d=0,f=null;function p(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1;const I=p(y);I===null?m(a,c):I&&I.isColor&&(m(I,1),v=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,v){const I=p(v);I&&(I.isCubeTexture||I.mapping===Oa)?(u===void 0&&(u=new E(new lt(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Ao(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Cs.copy(v.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),u.material.uniforms.envMap.value=I,u.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(Cs)),u.material.toneMapped=ze.getTransfer(I.colorSpace)!==Xe,(h!==I||d!==I.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=I,d=I.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new E(new Mn(2,2),new Un({name:"BackgroundMaterial",uniforms:Ao(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ze.getTransfer(I.colorSpace)!==Xe,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(h!==I||d!==I.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=I,d=I.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,v){y.getRGB(ha,Rd(i)),n.buffers.color.setClear(ha.r,ha.g,ha.b,v,r)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:x,addToRenderList:g,dispose:_}}function mx(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,r=!1;function a(w,N,V,W,j){let at=!1;const Z=h(W,V,N);o!==Z&&(o=Z,l(o.object)),at=f(w,W,V,j),at&&p(w,W,V,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(at||r)&&(r=!1,v(w,N,V,W),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,N,V){const W=V.wireframe===!0;let j=n[w.id];j===void 0&&(j={},n[w.id]=j);let at=j[N.id];at===void 0&&(at={},j[N.id]=at);let Z=at[W];return Z===void 0&&(Z=d(c()),at[W]=Z),Z}function d(w){const N=[],V=[],W=[];for(let j=0;j<e;j++)N[j]=0,V[j]=0,W[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:V,attributeDivisors:W,object:w,attributes:{},index:null}}function f(w,N,V,W){const j=o.attributes,at=N.attributes;let Z=0;const gt=V.getAttributes();for(const Q in gt)if(gt[Q].location>=0){const Rt=j[Q];let St=at[Q];if(St===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(St=w.instanceColor)),Rt===void 0||Rt.attribute!==St||St&&Rt.data!==St.data)return!0;Z++}return o.attributesNum!==Z||o.index!==W}function p(w,N,V,W){const j={},at=N.attributes;let Z=0;const gt=V.getAttributes();for(const Q in gt)if(gt[Q].location>=0){let Rt=at[Q];Rt===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(Rt=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(Rt=w.instanceColor));const St={};St.attribute=Rt,Rt&&Rt.data&&(St.data=Rt.data),j[Q]=St,Z++}o.attributes=j,o.attributesNum=Z,o.index=W}function x(){const w=o.newAttributes;for(let N=0,V=w.length;N<V;N++)w[N]=0}function g(w){m(w,0)}function m(w,N){const V=o.newAttributes,W=o.enabledAttributes,j=o.attributeDivisors;V[w]=1,W[w]===0&&(i.enableVertexAttribArray(w),W[w]=1),j[w]!==N&&(i.vertexAttribDivisor(w,N),j[w]=N)}function _(){const w=o.newAttributes,N=o.enabledAttributes;for(let V=0,W=N.length;V<W;V++)N[V]!==w[V]&&(i.disableVertexAttribArray(V),N[V]=0)}function y(w,N,V,W,j,at,Z){Z===!0?i.vertexAttribIPointer(w,N,V,j,at):i.vertexAttribPointer(w,N,V,W,j,at)}function v(w,N,V,W){x();const j=W.attributes,at=V.getAttributes(),Z=N.defaultAttributeValues;for(const gt in at){const Q=at[gt];if(Q.location>=0){let bt=j[gt];if(bt===void 0&&(gt==="instanceMatrix"&&w.instanceMatrix&&(bt=w.instanceMatrix),gt==="instanceColor"&&w.instanceColor&&(bt=w.instanceColor)),bt!==void 0){const Rt=bt.normalized,St=bt.itemSize,he=t.get(bt);if(he===void 0)continue;const te=he.buffer,ot=he.type,wt=he.bytesPerElement,Ut=ot===i.INT||ot===i.UNSIGNED_INT||bt.gpuType===Hl;if(bt.isInterleavedBufferAttribute){const xt=bt.data,Yt=xt.stride,Me=bt.offset;if(xt.isInstancedInterleavedBuffer){for(let kt=0;kt<Q.locationSize;kt++)m(Q.location+kt,xt.meshPerAttribute);w.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let kt=0;kt<Q.locationSize;kt++)g(Q.location+kt);i.bindBuffer(i.ARRAY_BUFFER,te);for(let kt=0;kt<Q.locationSize;kt++)y(Q.location+kt,St/Q.locationSize,ot,Rt,Yt*wt,(Me+St/Q.locationSize*kt)*wt,Ut)}else{if(bt.isInstancedBufferAttribute){for(let xt=0;xt<Q.locationSize;xt++)m(Q.location+xt,bt.meshPerAttribute);w.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let xt=0;xt<Q.locationSize;xt++)g(Q.location+xt);i.bindBuffer(i.ARRAY_BUFFER,te);for(let xt=0;xt<Q.locationSize;xt++)y(Q.location+xt,St/Q.locationSize,ot,Rt,St*wt,St/Q.locationSize*xt*wt,Ut)}}else if(Z!==void 0){const Rt=Z[gt];if(Rt!==void 0)switch(Rt.length){case 2:i.vertexAttrib2fv(Q.location,Rt);break;case 3:i.vertexAttrib3fv(Q.location,Rt);break;case 4:i.vertexAttrib4fv(Q.location,Rt);break;default:i.vertexAttrib1fv(Q.location,Rt)}}}}_()}function I(){U();for(const w in n){const N=n[w];for(const V in N){const W=N[V];for(const j in W)u(W[j].object),delete W[j];delete N[V]}delete n[w]}}function R(w){if(n[w.id]===void 0)return;const N=n[w.id];for(const V in N){const W=N[V];for(const j in W)u(W[j].object),delete W[j];delete N[V]}delete n[w.id]}function L(w){for(const N in n){const V=n[N];if(V[w.id]===void 0)continue;const W=V[w.id];for(const j in W)u(W[j].object),delete W[j];delete V[w.id]}}function U(){T(),r=!0,o!==s&&(o=s,l(o.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:T,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function gx(i,t,e){let n;function s(l){n=l}function o(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function r(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let p=0;p<h;p++)f+=u[p];e.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)r(l[p],u[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x]*d[x];e.update(p,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function xx(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(L){return!(L!==vi&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const U=L===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==ji&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ei&&!U)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:I,maxSamples:R}}function vx(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Is,a=new Se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||o&&!g)o?u(null):l();else{const _=o?0:n,y=_*4;let v=m.clippingState||null;c.value=v,v=u(p,d,y,f);for(let I=0;I!==y;++I)v[I]=e[I];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,p){const x=h!==null?h.length:0;let g=null;if(x!==0){if(g=c.value,p!==!0||g===null){const m=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,v=f;y!==x;++y,v+=4)r.copy(h[y]).applyMatrix4(_,a),r.normal.toArray(g,v),g[v+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function yx(i){let t=new WeakMap;function e(r,a){return a===Zc?r.mapping=wo:a===jc&&(r.mapping=Mo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Zc||a===jc)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Bp(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const fo=4,uu=[.125,.215,.35,.446,.526,.582],Ns=20,Sc=new rh,du=new Ht;let Tc=null,Ec=0,Ac=0,Cc=!1;const Ds=(1+Math.sqrt(5))/2,ao=1/Ds,fu=[new P(-Ds,ao,0),new P(Ds,ao,0),new P(-ao,0,Ds),new P(ao,0,Ds),new P(0,Ds,-ao),new P(0,Ds,ao),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],_x=new P;class pu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=_x}=o;Tc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Tc,Ec,Ac),this._renderer.xr.enabled=Cc,t.scissorTest=!1,ua(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wo||t.mapping===Mo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Tc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ti,minFilter:Ti,generateMipmaps:!1,type:qi,format:vi,colorSpace:Eo,depthBuffer:!1},s=mu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mu(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wx(o)),this._blurMaterial=Mx(o,t,e)}return s}_compileMaterial(t){const e=new E(this._lodPlanes[0],t);this._renderer.compile(e,Sc)}_sceneToCubeUV(t,e,n,s,o){const c=new ni(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(du),h.toneMapping=ms,h.autoClear=!1;const p=new Xt({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),x=new E(new lt,p);let g=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,g=!0):(p.color.copy(du),g=!0);for(let _=0;_<6;_++){const y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+u[_],o.y,o.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+u[_],o.z)):(c.up.set(0,l[_],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+u[_]));const v=this._cubeSize;ua(s,y*v,_>2?v:0,v,v),h.setRenderTarget(s),g&&h.render(x,c),h.render(t,c)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===wo||t.mapping===Mo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gu());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new E(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;ua(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Sc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=fu[(s-o-1)%fu.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new E(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Ns-1),x=o/p,g=isFinite(o)?1+Math.floor(u*x):Ns;g>Ns&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ns}`);const m=[];let _=0;for(let L=0;L<Ns;++L){const U=L/x,T=Math.exp(-U*U/2);m.push(T),L===0?_+=T:L<g&&(_+=2*T)}for(let L=0;L<m.length;L++)m[L]=m[L]/_;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-n;const v=this._sizeLods[s],I=3*v*(s>y-fo?s-y+fo:0),R=4*(this._cubeSize-v);ua(e,I,R,3*v,2*v),c.setRenderTarget(e),c.render(h,Sc)}}function wx(i){const t=[],e=[],n=[];let s=i;const o=i-fo+1+uu.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-fo?c=uu[r-i+fo-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*f),y=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let R=0;R<f;R++){const L=R%3*2/3-1,U=R>2?0:-1,T=[L,U,0,L+2/3,U,0,L+2/3,U+1,0,L,U,0,L+2/3,U+1,0,L,U+1,0];_.set(T,x*p*R),y.set(d,g*p*R);const w=[R,R,R,R,R,R];v.set(w,m*p*R)}const I=new Ne;I.setAttribute("position",new Ge(_,x)),I.setAttribute("uv",new Ge(y,g)),I.setAttribute("faceIndex",new Ge(v,m)),t.push(I),s>fo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mu(i,t,e){const n=new yi(i,t,e);return n.texture.mapping=Oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ua(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Mx(i,t,e){const n=new Float32Array(Ns),s=new P(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ah(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function gu(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ah(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function xu(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function ah(){return`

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
	`}function bx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Zc||c===jc,u=c===wo||c===Mo;if(l||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new pu(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new pu(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Sx(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ls("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tx(i,t,e,n){const s={},o=new WeakMap;function r(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,p=h.attributes.position;let x=0;if(f!==null){const _=f.array;x=f.version;for(let y=0,v=_.length;y<v;y+=3){const I=_[y+0],R=_[y+1],L=_[y+2];d.push(I,R,R,L,L,I)}}else if(p!==void 0){const _=p.array;x=p.version;for(let y=0,v=_.length/3-1;y<v;y+=3){const I=y+0,R=y+1,L=y+2;d.push(I,R,R,L,L,I)}}else return;const g=new(bd(d)?Cd:Ad)(d,1);g.version=x;const m=o.get(h);m&&t.remove(m),o.set(h,g)}function u(h){const d=o.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Ex(i,t,e){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function c(d,f){i.drawElements(n,f,o,d*r),e.update(f,n,1)}function l(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,o,d*r,p),e.update(f,n,p))}function u(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function h(d,f,p,x){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/r,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_]*x[_];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ax(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cx(i,t,e){const n=new WeakMap,s=new Ze;function o(r,a,c){const l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let T=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,I=1;v>t.maxTextureSize&&(I=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const R=new Float32Array(v*I*4*h),L=new Sd(R,v,I,h);L.type=Ei,L.needsUpdate=!0;const U=y*4;for(let w=0;w<h;w++){const N=g[w],V=m[w],W=_[w],j=v*I*4*w;for(let at=0;at<N.count;at++){const Z=at*U;f===!0&&(s.fromBufferAttribute(N,at),R[j+Z+0]=s.x,R[j+Z+1]=s.y,R[j+Z+2]=s.z,R[j+Z+3]=0),p===!0&&(s.fromBufferAttribute(V,at),R[j+Z+4]=s.x,R[j+Z+5]=s.y,R[j+Z+6]=s.z,R[j+Z+7]=0),x===!0&&(s.fromBufferAttribute(W,at),R[j+Z+8]=s.x,R[j+Z+9]=s.y,R[j+Z+10]=s.z,R[j+Z+11]=W.itemSize===4?s.w:1)}}d={count:h,texture:L,size:new st(v,I)},n.set(a,d),a.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];const p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function Rx(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const qd=new kn,vu=new Ud(1,1),Yd=new Sd,$d=new _p,Zd=new Ld,yu=[],_u=[],wu=new Float32Array(16),Mu=new Float32Array(9),bu=new Float32Array(4);function No(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=yu[s];if(o===void 0&&(o=new Float32Array(s),yu[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Va(i,t){let e=_u[t];e===void 0&&(e=new Int32Array(t),_u[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Px(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2fv(this.addr,t),Pn(e,t)}}function Ix(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Rn(e,t))return;i.uniform3fv(this.addr,t),Pn(e,t)}}function Dx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4fv(this.addr,t),Pn(e,t)}}function Ux(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pn(e,t)}else{if(Rn(e,n))return;bu.set(n),i.uniformMatrix2fv(this.addr,!1,bu),Pn(e,n)}}function Nx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pn(e,t)}else{if(Rn(e,n))return;Mu.set(n),i.uniformMatrix3fv(this.addr,!1,Mu),Pn(e,n)}}function Bx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pn(e,t)}else{if(Rn(e,n))return;wu.set(n),i.uniformMatrix4fv(this.addr,!1,wu),Pn(e,n)}}function kx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Fx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2iv(this.addr,t),Pn(e,t)}}function zx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;i.uniform3iv(this.addr,t),Pn(e,t)}}function Ox(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4iv(this.addr,t),Pn(e,t)}}function Hx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2uiv(this.addr,t),Pn(e,t)}}function Vx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;i.uniform3uiv(this.addr,t),Pn(e,t)}}function Wx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4uiv(this.addr,t),Pn(e,t)}}function Xx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(vu.compareFunction=Md,o=vu):o=qd,e.setTexture2D(t||o,s)}function qx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$d,s)}function Yx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Zd,s)}function $x(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yd,s)}function Zx(i){switch(i){case 5126:return Px;case 35664:return Lx;case 35665:return Ix;case 35666:return Dx;case 35674:return Ux;case 35675:return Nx;case 35676:return Bx;case 5124:case 35670:return kx;case 35667:case 35671:return Fx;case 35668:case 35672:return zx;case 35669:case 35673:return Ox;case 5125:return Hx;case 36294:return Gx;case 36295:return Vx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return $x}}function jx(i,t){i.uniform1fv(this.addr,t)}function Jx(i,t){const e=No(t,this.size,2);i.uniform2fv(this.addr,e)}function Kx(i,t){const e=No(t,this.size,3);i.uniform3fv(this.addr,e)}function Qx(i,t){const e=No(t,this.size,4);i.uniform4fv(this.addr,e)}function tv(i,t){const e=No(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ev(i,t){const e=No(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function nv(i,t){const e=No(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function iv(i,t){i.uniform1iv(this.addr,t)}function sv(i,t){i.uniform2iv(this.addr,t)}function ov(i,t){i.uniform3iv(this.addr,t)}function rv(i,t){i.uniform4iv(this.addr,t)}function av(i,t){i.uniform1uiv(this.addr,t)}function cv(i,t){i.uniform2uiv(this.addr,t)}function lv(i,t){i.uniform3uiv(this.addr,t)}function hv(i,t){i.uniform4uiv(this.addr,t)}function uv(i,t,e){const n=this.cache,s=t.length,o=Va(e,s);Rn(n,o)||(i.uniform1iv(this.addr,o),Pn(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||qd,o[r])}function dv(i,t,e){const n=this.cache,s=t.length,o=Va(e,s);Rn(n,o)||(i.uniform1iv(this.addr,o),Pn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||$d,o[r])}function fv(i,t,e){const n=this.cache,s=t.length,o=Va(e,s);Rn(n,o)||(i.uniform1iv(this.addr,o),Pn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Zd,o[r])}function pv(i,t,e){const n=this.cache,s=t.length,o=Va(e,s);Rn(n,o)||(i.uniform1iv(this.addr,o),Pn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Yd,o[r])}function mv(i){switch(i){case 5126:return jx;case 35664:return Jx;case 35665:return Kx;case 35666:return Qx;case 35674:return tv;case 35675:return ev;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return ov;case 35669:case 35673:return rv;case 5125:return av;case 36294:return cv;case 36295:return lv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return pv}}class gv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zx(e.type)}}class xv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mv(e.type)}}class vv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Rc=/(\w+)(\])?(\[|\.)?/g;function Su(i,t){i.seq.push(t),i.map[t.id]=t}function yv(i,t,e){const n=i.name,s=n.length;for(Rc.lastIndex=0;;){const o=Rc.exec(n),r=Rc.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Su(e,l===void 0?new gv(a,i,t):new xv(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new vv(a),Su(e,h)),e=h}}}class Ea{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);yv(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Tu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const _v=37297;let wv=0;function Mv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Eu=new Se;function bv(i){ze._getMatrix(Eu,ze.workingColorSpace,i);const t=`mat3( ${Eu.elements.map(e=>e.toFixed(4))} )`;switch(ze.getTransfer(i)){case Pa:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Au(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Mv(i.getShaderSource(t),r)}else return s}function Sv(i,t){const e=bv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tv(i,t){let e;switch(t){case od:e="Linear";break;case rd:e="Reinhard";break;case ad:e="Cineon";break;case Ol:e="ACESFilmic";break;case ld:e="AgX";break;case hd:e="Neutral";break;case cd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const da=new P;function Ev(){ze.getLuminanceCoefficients(da);const i=da.x.toFixed(4),t=da.y.toFixed(4),e=da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Av(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function Cv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function er(i){return i!==""}function Cu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ru(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rl(i){return i.replace(Pv,Iv)}const Lv=new Map;function Iv(i,t){let e=Ee[t];if(e===void 0){const n=Lv.get(t);if(n!==void 0)e=Ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rl(e)}const Dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pu(i){return i.replace(Dv,Uv)}function Uv(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Lu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Nv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===nd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===id?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hi&&(t="SHADOWMAP_TYPE_VSM"),t}function Bv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wo:case Mo:t="ENVMAP_TYPE_CUBE";break;case Oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Mo:t="ENVMAP_MODE_REFRACTION";break}return t}function Fv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sd:t="ENVMAP_BLENDING_MULTIPLY";break;case Bf:t="ENVMAP_BLENDING_MIX";break;case kf:t="ENVMAP_BLENDING_ADD";break}return t}function zv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ov(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Nv(e),l=Bv(e),u=kv(e),h=Fv(e),d=zv(e),f=Av(e),p=Cv(o),x=s.createProgram();let g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(er).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(er).join(`
`),m.length>0&&(m+=`
`)):(g=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),m=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ms?"#define TONE_MAPPING":"",e.toneMapping!==ms?Ee.tonemapping_pars_fragment:"",e.toneMapping!==ms?Tv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,Sv("linearToOutputTexel",e.outputColorSpace),Ev(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),r=Rl(r),r=Cu(r,e),r=Ru(r,e),a=Rl(a),a=Cu(a,e),a=Ru(a,e),r=Pu(r),a=Pu(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=_+g+r,v=_+m+a,I=Tu(s,s.VERTEX_SHADER,y),R=Tu(s,s.FRAGMENT_SHADER,v);s.attachShader(x,I),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function L(N){if(i.debug.checkShaderErrors){const V=s.getProgramInfoLog(x).trim(),W=s.getShaderInfoLog(I).trim(),j=s.getShaderInfoLog(R).trim();let at=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(at=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,R);else{const gt=Au(s,I,"vertex"),Q=Au(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+V+`
`+gt+`
`+Q)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(W===""||j==="")&&(Z=!1);Z&&(N.diagnostics={runnable:at,programLog:V,vertexShader:{log:W,prefix:g},fragmentShader:{log:j,prefix:m}})}s.deleteShader(I),s.deleteShader(R),U=new Ea(s,x),T=Rv(s,x)}let U;this.getUniforms=function(){return U===void 0&&L(this),U};let T;this.getAttributes=function(){return T===void 0&&L(this),T};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,_v)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=R,this}let Hv=0;class Gv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Vv(t),e.set(t,n)),n}}class Vv{constructor(t){this.id=Hv++,this.code=t,this.usedTimes=0}}function Wv(i,t,e,n,s,o,r){const a=new Td,c=new Gv,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,w,N,V,W){const j=V.fog,at=W.geometry,Z=T.isMeshStandardMaterial?V.environment:null,gt=(T.isMeshStandardMaterial?e:t).get(T.envMap||Z),Q=gt&&gt.mapping===Oa?gt.image.height:null,bt=p[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));const Rt=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,St=Rt!==void 0?Rt.length:0;let he=0;at.morphAttributes.position!==void 0&&(he=1),at.morphAttributes.normal!==void 0&&(he=2),at.morphAttributes.color!==void 0&&(he=3);let te,ot,wt,Ut;if(bt){const Be=bi[bt];te=Be.vertexShader,ot=Be.fragmentShader}else te=T.vertexShader,ot=T.fragmentShader,c.update(T),wt=c.getVertexShaderID(T),Ut=c.getFragmentShaderID(T);const xt=i.getRenderTarget(),Yt=i.state.buffers.depth.getReversed(),Me=W.isInstancedMesh===!0,kt=W.isBatchedMesh===!0,Ce=!!T.map,ht=!!T.matcap,tt=!!gt,D=!!T.aoMap,Zt=!!T.lightMap,dt=!!T.bumpMap,Nt=!!T.normalMap,J=!!T.displacementMap,ut=!!T.emissiveMap,ft=!!T.metalnessMap,C=!!T.roughnessMap,b=T.anisotropy>0,F=T.clearcoat>0,K=T.dispersion>0,rt=T.iridescence>0,it=T.sheen>0,Gt=T.transmission>0,Pt=b&&!!T.anisotropyMap,Ft=F&&!!T.clearcoatMap,Kt=F&&!!T.clearcoatNormalMap,_t=F&&!!T.clearcoatRoughnessMap,$t=rt&&!!T.iridescenceMap,oe=rt&&!!T.iridescenceThicknessMap,ce=it&&!!T.sheenColorMap,Vt=it&&!!T.sheenRoughnessMap,be=!!T.specularMap,fe=!!T.specularColorMap,Le=!!T.specularIntensityMap,z=Gt&&!!T.transmissionMap,Tt=Gt&&!!T.thicknessMap,et=!!T.gradientMap,ct=!!T.alphaMap,Bt=T.alphaTest>0,Lt=!!T.alphaHash,ue=!!T.extensions;let je=ms;T.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(je=i.toneMapping);const pn={shaderID:bt,shaderType:T.type,shaderName:T.name,vertexShader:te,fragmentShader:ot,defines:T.defines,customVertexShaderID:wt,customFragmentShaderID:Ut,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:kt,batchingColor:kt&&W._colorsTexture!==null,instancing:Me,instancingColor:Me&&W.instanceColor!==null,instancingMorph:Me&&W.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Eo,alphaToCoverage:!!T.alphaToCoverage,map:Ce,matcap:ht,envMap:tt,envMapMode:tt&&gt.mapping,envMapCubeUVHeight:Q,aoMap:D,lightMap:Zt,bumpMap:dt,normalMap:Nt,displacementMap:d&&J,emissiveMap:ut,normalMapObjectSpace:Nt&&T.normalMapType===Hf,normalMapTangentSpace:Nt&&T.normalMapType===wd,metalnessMap:ft,roughnessMap:C,anisotropy:b,anisotropyMap:Pt,clearcoat:F,clearcoatMap:Ft,clearcoatNormalMap:Kt,clearcoatRoughnessMap:_t,dispersion:K,iridescence:rt,iridescenceMap:$t,iridescenceThicknessMap:oe,sheen:it,sheenColorMap:ce,sheenRoughnessMap:Vt,specularMap:be,specularColorMap:fe,specularIntensityMap:Le,transmission:Gt,transmissionMap:z,thicknessMap:Tt,gradientMap:et,opaque:T.transparent===!1&&T.blending===go&&T.alphaToCoverage===!1,alphaMap:ct,alphaTest:Bt,alphaHash:Lt,combine:T.combine,mapUv:Ce&&x(T.map.channel),aoMapUv:D&&x(T.aoMap.channel),lightMapUv:Zt&&x(T.lightMap.channel),bumpMapUv:dt&&x(T.bumpMap.channel),normalMapUv:Nt&&x(T.normalMap.channel),displacementMapUv:J&&x(T.displacementMap.channel),emissiveMapUv:ut&&x(T.emissiveMap.channel),metalnessMapUv:ft&&x(T.metalnessMap.channel),roughnessMapUv:C&&x(T.roughnessMap.channel),anisotropyMapUv:Pt&&x(T.anisotropyMap.channel),clearcoatMapUv:Ft&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:$t&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(T.sheenRoughnessMap.channel),specularMapUv:be&&x(T.specularMap.channel),specularColorMapUv:fe&&x(T.specularColorMap.channel),specularIntensityMapUv:Le&&x(T.specularIntensityMap.channel),transmissionMapUv:z&&x(T.transmissionMap.channel),thicknessMapUv:Tt&&x(T.thicknessMap.channel),alphaMapUv:ct&&x(T.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(Nt||b),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!at.attributes.uv&&(Ce||ct),fog:!!j,useFog:T.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Yt,skinning:W.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:he,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:je,decodeVideoTexture:Ce&&T.map.isVideoTexture===!0&&ze.getTransfer(T.map.colorSpace)===Xe,decodeVideoTextureEmissive:ut&&T.emissiveMap.isVideoTexture===!0&&ze.getTransfer(T.emissiveMap.colorSpace)===Xe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ln,flipSided:T.side===Bn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ue&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&T.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return pn.vertexUv1s=l.has(1),pn.vertexUv2s=l.has(2),pn.vertexUv3s=l.has(3),l.clear(),pn}function m(T){const w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(const N in T.defines)w.push(N),w.push(T.defines[N]);return T.isRawShaderMaterial===!1&&(_(w,T),y(w,T),w.push(i.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function _(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function y(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function v(T){const w=p[T.type];let N;if(w){const V=bi[w];N=mr.clone(V.uniforms)}else N=T.uniforms;return N}function I(T,w){let N;for(let V=0,W=u.length;V<W;V++){const j=u[V];if(j.cacheKey===w){N=j,++N.usedTimes;break}}return N===void 0&&(N=new Ov(i,w,T,o),u.push(N)),N}function R(T){if(--T.usedTimes===0){const w=u.indexOf(T);u[w]=u[u.length-1],u.pop(),T.destroy()}}function L(T){c.remove(T)}function U(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:I,releaseProgram:R,releaseShaderCache:L,programs:u,dispose:U}}function Xv(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function qv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Iu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Du(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h,d,f,p,x,g){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:p,renderOrder:h.renderOrder,z:x,group:g},i[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=x,m.group=g),t++,m}function a(h,d,f,p,x,g){const m=r(h,d,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(h,d,f,p,x,g){const m=r(h,d,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,d){e.length>1&&e.sort(h||qv),n.length>1&&n.sort(d||Iu),s.length>1&&s.sort(d||Iu)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:u,sort:l}}function Yv(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Du,i.set(n,[r])):s>=o.length?(r=new Du,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function $v(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ht};break;case"SpotLight":e={position:new P,direction:new P,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Zv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let jv=0;function Jv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Kv(i){const t=new $v,e=Zv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const s=new P,o=new We,r=new We;function a(l){let u=0,h=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,_=0,y=0,v=0,I=0,R=0,L=0;l.sort(Jv);for(let T=0,w=l.length;T<w;T++){const N=l[T],V=N.color,W=N.intensity,j=N.distance,at=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=V.r*W,h+=V.g*W,d+=V.b*W;else if(N.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(N.sh.coefficients[Z],W);L++}else if(N.isDirectionalLight){const Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const gt=N.shadow,Q=e.get(N);Q.shadowIntensity=gt.intensity,Q.shadowBias=gt.bias,Q.shadowNormalBias=gt.normalBias,Q.shadowRadius=gt.radius,Q.shadowMapSize=gt.mapSize,n.directionalShadow[f]=Q,n.directionalShadowMap[f]=at,n.directionalShadowMatrix[f]=N.shadow.matrix,_++}n.directional[f]=Z,f++}else if(N.isSpotLight){const Z=t.get(N);Z.position.setFromMatrixPosition(N.matrixWorld),Z.color.copy(V).multiplyScalar(W),Z.distance=j,Z.coneCos=Math.cos(N.angle),Z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Z.decay=N.decay,n.spot[x]=Z;const gt=N.shadow;if(N.map&&(n.spotLightMap[I]=N.map,I++,gt.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[x]=gt.matrix,N.castShadow){const Q=e.get(N);Q.shadowIntensity=gt.intensity,Q.shadowBias=gt.bias,Q.shadowNormalBias=gt.normalBias,Q.shadowRadius=gt.radius,Q.shadowMapSize=gt.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=at,v++}x++}else if(N.isRectAreaLight){const Z=t.get(N);Z.color.copy(V).multiplyScalar(W),Z.halfWidth.set(N.width*.5,0,0),Z.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=Z,g++}else if(N.isPointLight){const Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),Z.distance=N.distance,Z.decay=N.decay,N.castShadow){const gt=N.shadow,Q=e.get(N);Q.shadowIntensity=gt.intensity,Q.shadowBias=gt.bias,Q.shadowNormalBias=gt.normalBias,Q.shadowRadius=gt.radius,Q.shadowMapSize=gt.mapSize,Q.shadowCameraNear=gt.camera.near,Q.shadowCameraFar=gt.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=at,n.pointShadowMatrix[p]=N.shadow.matrix,y++}n.point[p]=Z,p++}else if(N.isHemisphereLight){const Z=t.get(N);Z.skyColor.copy(N.color).multiplyScalar(W),Z.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[m]=Z,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const U=n.hash;(U.directionalLength!==f||U.pointLength!==p||U.spotLength!==x||U.rectAreaLength!==g||U.hemiLength!==m||U.numDirectionalShadows!==_||U.numPointShadows!==y||U.numSpotShadows!==v||U.numSpotMaps!==I||U.numLightProbes!==L)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+I-R,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=L,U.directionalLength=f,U.pointLength=p,U.spotLength=x,U.rectAreaLength=g,U.hemiLength=m,U.numDirectionalShadows=_,U.numPointShadows=y,U.numSpotShadows=v,U.numSpotMaps=I,U.numLightProbes=L,n.version=jv++)}function c(l,u){let h=0,d=0,f=0,p=0,x=0;const g=u.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){const y=l[m];if(y.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(y.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),r.identity(),o.copy(y.matrixWorld),o.premultiply(g),r.extractRotation(o),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),p++}else if(y.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Uu(i){const t=new Kv(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function o(u){e.push(u)}function r(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Qv(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Uu(i),t.set(s,[a])):o>=r.length?(a=new Uu(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function n1(i,t,e){let n=new Kl;const s=new st,o=new st,r=new Ze,a=new M0({depthPacking:Of}),c=new b0,l={},u=e.maxTextureSize,h={[Zi]:Bn,[Bn]:Zi,[ln]:ln},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:t1,fragmentShader:e1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Ne;p.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new E(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nd;let m=this.type;this.render=function(R,L,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;const T=i.getRenderTarget(),w=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Xi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const W=m!==Hi&&this.type===Hi,j=m===Hi&&this.type!==Hi;for(let at=0,Z=R.length;at<Z;at++){const gt=R[at],Q=gt.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",gt,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);const bt=Q.getFrameExtents();if(s.multiply(bt),o.copy(Q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/bt.x),s.x=o.x*bt.x,Q.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/bt.y),s.y=o.y*bt.y,Q.mapSize.y=o.y)),Q.map===null||W===!0||j===!0){const St=this.type!==Hi?{minFilter:si,magFilter:si}:{};Q.map!==null&&Q.map.dispose(),Q.map=new yi(s.x,s.y,St),Q.map.texture.name=gt.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();const Rt=Q.getViewportCount();for(let St=0;St<Rt;St++){const he=Q.getViewport(St);r.set(o.x*he.x,o.y*he.y,o.x*he.z,o.y*he.w),V.viewport(r),Q.updateMatrices(gt,St),n=Q.getFrustum(),v(L,U,Q.camera,gt,this.type)}Q.isPointLightShadow!==!0&&this.type===Hi&&_(Q,U),Q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(T,w,N)};function _(R,L){const U=t.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new yi(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(L,null,U,d,x,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(L,null,U,f,x,null)}function y(R,L,U,T){let w=null;const N=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(N!==void 0)w=N;else if(w=U.isPointLight===!0?c:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const V=w.uuid,W=L.uuid;let j=l[V];j===void 0&&(j={},l[V]=j);let at=j[W];at===void 0&&(at=w.clone(),j[W]=at,L.addEventListener("dispose",I)),w=at}if(w.visible=L.visible,w.wireframe=L.wireframe,T===Hi?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:h[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,U.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const V=i.properties.get(w);V.light=U}return w}function v(R,L,U,T,w){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&w===Hi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);const W=t.update(R),j=R.material;if(Array.isArray(j)){const at=W.groups;for(let Z=0,gt=at.length;Z<gt;Z++){const Q=at[Z],bt=j[Q.materialIndex];if(bt&&bt.visible){const Rt=y(R,bt,T,w);R.onBeforeShadow(i,R,L,U,W,Rt,Q),i.renderBufferDirect(U,null,W,Rt,R,Q),R.onAfterShadow(i,R,L,U,W,Rt,Q)}}}else if(j.visible){const at=y(R,j,T,w);R.onBeforeShadow(i,R,L,U,W,at,null),i.renderBufferDirect(U,null,W,at,R,null),R.onAfterShadow(i,R,L,U,W,at,null)}}const V=R.children;for(let W=0,j=V.length;W<j;W++)v(V[W],L,U,T,w)}function I(R){R.target.removeEventListener("dispose",I);for(const U in l){const T=l[U],w=R.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}const i1={[Gc]:Vc,[Wc]:Yc,[Xc]:$c,[_o]:qc,[Vc]:Gc,[Yc]:Wc,[$c]:Xc,[qc]:_o};function s1(i,t){function e(){let z=!1;const Tt=new Ze;let et=null;const ct=new Ze(0,0,0,0);return{setMask:function(Bt){et!==Bt&&!z&&(i.colorMask(Bt,Bt,Bt,Bt),et=Bt)},setLocked:function(Bt){z=Bt},setClear:function(Bt,Lt,ue,je,pn){pn===!0&&(Bt*=je,Lt*=je,ue*=je),Tt.set(Bt,Lt,ue,je),ct.equals(Tt)===!1&&(i.clearColor(Bt,Lt,ue,je),ct.copy(Tt))},reset:function(){z=!1,et=null,ct.set(-1,0,0,0)}}}function n(){let z=!1,Tt=!1,et=null,ct=null,Bt=null;return{setReversed:function(Lt){if(Tt!==Lt){const ue=t.get("EXT_clip_control");Tt?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT);const je=Bt;Bt=null,this.setClear(je)}Tt=Lt},getReversed:function(){return Tt},setTest:function(Lt){Lt?xt(i.DEPTH_TEST):Yt(i.DEPTH_TEST)},setMask:function(Lt){et!==Lt&&!z&&(i.depthMask(Lt),et=Lt)},setFunc:function(Lt){if(Tt&&(Lt=i1[Lt]),ct!==Lt){switch(Lt){case Gc:i.depthFunc(i.NEVER);break;case Vc:i.depthFunc(i.ALWAYS);break;case Wc:i.depthFunc(i.LESS);break;case _o:i.depthFunc(i.LEQUAL);break;case Xc:i.depthFunc(i.EQUAL);break;case qc:i.depthFunc(i.GEQUAL);break;case Yc:i.depthFunc(i.GREATER);break;case $c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Lt}},setLocked:function(Lt){z=Lt},setClear:function(Lt){Bt!==Lt&&(Tt&&(Lt=1-Lt),i.clearDepth(Lt),Bt=Lt)},reset:function(){z=!1,et=null,ct=null,Bt=null,Tt=!1}}}function s(){let z=!1,Tt=null,et=null,ct=null,Bt=null,Lt=null,ue=null,je=null,pn=null;return{setTest:function(Be){z||(Be?xt(i.STENCIL_TEST):Yt(i.STENCIL_TEST))},setMask:function(Be){Tt!==Be&&!z&&(i.stencilMask(Be),Tt=Be)},setFunc:function(Be,Sn,Zn){(et!==Be||ct!==Sn||Bt!==Zn)&&(i.stencilFunc(Be,Sn,Zn),et=Be,ct=Sn,Bt=Zn)},setOp:function(Be,Sn,Zn){(Lt!==Be||ue!==Sn||je!==Zn)&&(i.stencilOp(Be,Sn,Zn),Lt=Be,ue=Sn,je=Zn)},setLocked:function(Be){z=Be},setClear:function(Be){pn!==Be&&(i.clearStencil(Be),pn=Be)},reset:function(){z=!1,Tt=null,et=null,ct=null,Bt=null,Lt=null,ue=null,je=null,pn=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,I=null,R=null,L=new Ht(0,0,0),U=0,T=!1,w=null,N=null,V=null,W=null,j=null;const at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,gt=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(gt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Z=gt>=1):Q.indexOf("OpenGL ES")!==-1&&(gt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Z=gt>=2);let bt=null,Rt={};const St=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),te=new Ze().fromArray(St),ot=new Ze().fromArray(he);function wt(z,Tt,et,ct){const Bt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(z,Lt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ue=0;ue<et;ue++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(Tt+ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return Lt}const Ut={};Ut[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),xt(i.DEPTH_TEST),r.setFunc(_o),dt(!1),Nt(bh),xt(i.CULL_FACE),D(Xi);function xt(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function Yt(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function Me(z,Tt){return h[z]!==Tt?(i.bindFramebuffer(z,Tt),h[z]=Tt,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Tt),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function kt(z,Tt){let et=f,ct=!1;if(z){et=d.get(Tt),et===void 0&&(et=[],d.set(Tt,et));const Bt=z.textures;if(et.length!==Bt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,ue=Bt.length;Lt<ue;Lt++)et[Lt]=i.COLOR_ATTACHMENT0+Lt;et.length=Bt.length,ct=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,ct=!0);ct&&i.drawBuffers(et)}function Ce(z){return p!==z?(i.useProgram(z),p=z,!0):!1}const ht={[Us]:i.FUNC_ADD,[yf]:i.FUNC_SUBTRACT,[_f]:i.FUNC_REVERSE_SUBTRACT};ht[wf]=i.MIN,ht[Mf]=i.MAX;const tt={[bf]:i.ZERO,[Sf]:i.ONE,[Tf]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[Lf]:i.SRC_ALPHA_SATURATE,[Rf]:i.DST_COLOR,[Af]:i.DST_ALPHA,[Ef]:i.ONE_MINUS_SRC_COLOR,[Hc]:i.ONE_MINUS_SRC_ALPHA,[Pf]:i.ONE_MINUS_DST_COLOR,[Cf]:i.ONE_MINUS_DST_ALPHA,[If]:i.CONSTANT_COLOR,[Df]:i.ONE_MINUS_CONSTANT_COLOR,[Uf]:i.CONSTANT_ALPHA,[Nf]:i.ONE_MINUS_CONSTANT_ALPHA};function D(z,Tt,et,ct,Bt,Lt,ue,je,pn,Be){if(z===Xi){x===!0&&(Yt(i.BLEND),x=!1);return}if(x===!1&&(xt(i.BLEND),x=!0),z!==vf){if(z!==g||Be!==T){if((m!==Us||v!==Us)&&(i.blendEquation(i.FUNC_ADD),m=Us,v=Us),Be)switch(z){case go:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qe:i.blendFunc(i.ONE,i.ONE);break;case Sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case go:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qe:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,y=null,I=null,R=null,L.set(0,0,0),U=0,g=z,T=Be}return}Bt=Bt||Tt,Lt=Lt||et,ue=ue||ct,(Tt!==m||Bt!==v)&&(i.blendEquationSeparate(ht[Tt],ht[Bt]),m=Tt,v=Bt),(et!==_||ct!==y||Lt!==I||ue!==R)&&(i.blendFuncSeparate(tt[et],tt[ct],tt[Lt],tt[ue]),_=et,y=ct,I=Lt,R=ue),(je.equals(L)===!1||pn!==U)&&(i.blendColor(je.r,je.g,je.b,pn),L.copy(je),U=pn),g=z,T=!1}function Zt(z,Tt){z.side===ln?Yt(i.CULL_FACE):xt(i.CULL_FACE);let et=z.side===Bn;Tt&&(et=!et),dt(et),z.blending===go&&z.transparent===!1?D(Xi):D(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),o.setMask(z.colorWrite);const ct=z.stencilWrite;a.setTest(ct),ct&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ut(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(z){w!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),w=z)}function Nt(z){z!==gf?(xt(i.CULL_FACE),z!==N&&(z===bh?i.cullFace(i.BACK):z===xf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Yt(i.CULL_FACE),N=z}function J(z){z!==V&&(Z&&i.lineWidth(z),V=z)}function ut(z,Tt,et){z?(xt(i.POLYGON_OFFSET_FILL),(W!==Tt||j!==et)&&(i.polygonOffset(Tt,et),W=Tt,j=et)):Yt(i.POLYGON_OFFSET_FILL)}function ft(z){z?xt(i.SCISSOR_TEST):Yt(i.SCISSOR_TEST)}function C(z){z===void 0&&(z=i.TEXTURE0+at-1),bt!==z&&(i.activeTexture(z),bt=z)}function b(z,Tt,et){et===void 0&&(bt===null?et=i.TEXTURE0+at-1:et=bt);let ct=Rt[et];ct===void 0&&(ct={type:void 0,texture:void 0},Rt[et]=ct),(ct.type!==z||ct.texture!==Tt)&&(bt!==et&&(i.activeTexture(et),bt=et),i.bindTexture(z,Tt||Ut[z]),ct.type=z,ct.texture=Tt)}function F(){const z=Rt[bt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function K(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Gt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Kt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _t(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $t(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(z){te.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),te.copy(z))}function Vt(z){ot.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ot.copy(z))}function be(z,Tt){let et=l.get(Tt);et===void 0&&(et=new WeakMap,l.set(Tt,et));let ct=et.get(z);ct===void 0&&(ct=i.getUniformBlockIndex(Tt,z.name),et.set(z,ct))}function fe(z,Tt){const ct=l.get(Tt).get(z);c.get(Tt)!==ct&&(i.uniformBlockBinding(Tt,ct,z.__bindingPointIndex),c.set(Tt,ct))}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},bt=null,Rt={},h={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,I=null,R=null,L=new Ht(0,0,0),U=0,T=!1,w=null,N=null,V=null,W=null,j=null,te.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:xt,disable:Yt,bindFramebuffer:Me,drawBuffers:kt,useProgram:Ce,setBlending:D,setMaterial:Zt,setFlipSided:dt,setCullFace:Nt,setLineWidth:J,setPolygonOffset:ut,setScissorTest:ft,activeTexture:C,bindTexture:b,unbindTexture:F,compressedTexImage2D:K,compressedTexImage3D:rt,texImage2D:$t,texImage3D:oe,updateUBOMapping:be,uniformBlockBinding:fe,texStorage2D:Kt,texStorage3D:_t,texSubImage2D:it,texSubImage3D:Gt,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Ft,scissor:ce,viewport:Vt,reset:Le}}function o1(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new st,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,b){return f?new OffscreenCanvas(C,b):pr("canvas")}function x(C,b,F){let K=1;const rt=ft(C);if((rt.width>F||rt.height>F)&&(K=F/Math.max(rt.width,rt.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const it=Math.floor(K*rt.width),Gt=Math.floor(K*rt.height);h===void 0&&(h=p(it,Gt));const Pt=b?p(it,Gt):h;return Pt.width=it,Pt.height=Gt,Pt.getContext("2d").drawImage(C,0,0,it,Gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+it+"x"+Gt+")."),Pt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,b,F,K,rt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let it=b;if(b===i.RED&&(F===i.FLOAT&&(it=i.R32F),F===i.HALF_FLOAT&&(it=i.R16F),F===i.UNSIGNED_BYTE&&(it=i.R8)),b===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(it=i.R8UI),F===i.UNSIGNED_SHORT&&(it=i.R16UI),F===i.UNSIGNED_INT&&(it=i.R32UI),F===i.BYTE&&(it=i.R8I),F===i.SHORT&&(it=i.R16I),F===i.INT&&(it=i.R32I)),b===i.RG&&(F===i.FLOAT&&(it=i.RG32F),F===i.HALF_FLOAT&&(it=i.RG16F),F===i.UNSIGNED_BYTE&&(it=i.RG8)),b===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(it=i.RG8UI),F===i.UNSIGNED_SHORT&&(it=i.RG16UI),F===i.UNSIGNED_INT&&(it=i.RG32UI),F===i.BYTE&&(it=i.RG8I),F===i.SHORT&&(it=i.RG16I),F===i.INT&&(it=i.RG32I)),b===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(it=i.RGB8UI),F===i.UNSIGNED_SHORT&&(it=i.RGB16UI),F===i.UNSIGNED_INT&&(it=i.RGB32UI),F===i.BYTE&&(it=i.RGB8I),F===i.SHORT&&(it=i.RGB16I),F===i.INT&&(it=i.RGB32I)),b===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),F===i.UNSIGNED_INT&&(it=i.RGBA32UI),F===i.BYTE&&(it=i.RGBA8I),F===i.SHORT&&(it=i.RGBA16I),F===i.INT&&(it=i.RGBA32I)),b===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),b===i.RGBA){const Gt=rt?Pa:ze.getTransfer(K);F===i.FLOAT&&(it=i.RGBA32F),F===i.HALF_FLOAT&&(it=i.RGBA16F),F===i.UNSIGNED_BYTE&&(it=Gt===Xe?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function v(C,b){let F;return C?b===null||b===Fs||b===So?F=i.DEPTH24_STENCIL8:b===Ei?F=i.DEPTH32F_STENCIL8:b===dr&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Fs||b===So?F=i.DEPTH_COMPONENT24:b===Ei?F=i.DEPTH_COMPONENT32F:b===dr&&(F=i.DEPTH_COMPONENT16),F}function I(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==si&&C.minFilter!==Ti?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function R(C){const b=C.target;b.removeEventListener("dispose",R),U(b),b.isVideoTexture&&u.delete(b)}function L(C){const b=C.target;b.removeEventListener("dispose",L),w(b)}function U(C){const b=n.get(C);if(b.__webglInit===void 0)return;const F=C.source,K=d.get(F);if(K){const rt=K[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&T(C),Object.keys(K).length===0&&d.delete(F)}n.remove(C)}function T(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const F=C.source,K=d.get(F);delete K[b.__cacheKey],r.memory.textures--}function w(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let rt=0;rt<b.__webglFramebuffer[K].length;rt++)i.deleteFramebuffer(b.__webglFramebuffer[K][rt]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const F=C.textures;for(let K=0,rt=F.length;K<rt;K++){const it=n.get(F[K]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),r.memory.textures--),n.remove(F[K])}n.remove(C)}let N=0;function V(){N=0}function W(){const C=N;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),N+=1,C}function j(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function at(C,b){const F=n.get(C);if(C.isVideoTexture&&J(C),C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){const K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ot(F,C,b);return}}e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+b)}function Z(C,b){const F=n.get(C);if(C.version>0&&F.__version!==C.version){ot(F,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+b)}function gt(C,b){const F=n.get(C);if(C.version>0&&F.__version!==C.version){ot(F,C,b);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+b)}function Q(C,b){const F=n.get(C);if(C.version>0&&F.__version!==C.version){wt(F,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+b)}const bt={[bo]:i.REPEAT,[Bs]:i.CLAMP_TO_EDGE,[Jc]:i.MIRRORED_REPEAT},Rt={[si]:i.NEAREST,[Ff]:i.NEAREST_MIPMAP_NEAREST,[Nr]:i.NEAREST_MIPMAP_LINEAR,[Ti]:i.LINEAR,[Za]:i.LINEAR_MIPMAP_NEAREST,[ks]:i.LINEAR_MIPMAP_LINEAR},St={[Gf]:i.NEVER,[$f]:i.ALWAYS,[Vf]:i.LESS,[Md]:i.LEQUAL,[Wf]:i.EQUAL,[Yf]:i.GEQUAL,[Xf]:i.GREATER,[qf]:i.NOTEQUAL};function he(C,b){if(b.type===Ei&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ti||b.magFilter===Za||b.magFilter===Nr||b.magFilter===ks||b.minFilter===Ti||b.minFilter===Za||b.minFilter===Nr||b.minFilter===ks)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,bt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,bt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,bt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Rt[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Rt[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,St[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===si||b.minFilter!==Nr&&b.minFilter!==ks||b.type===Ei&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function te(C,b){let F=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",R));const K=b.source;let rt=d.get(K);rt===void 0&&(rt={},d.set(K,rt));const it=j(b);if(it!==C.__cacheKey){rt[it]===void 0&&(rt[it]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,F=!0),rt[it].usedTimes++;const Gt=rt[C.__cacheKey];Gt!==void 0&&(rt[C.__cacheKey].usedTimes--,Gt.usedTimes===0&&T(b)),C.__cacheKey=it,C.__webglTexture=rt[it].texture}return F}function ot(C,b,F){let K=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=i.TEXTURE_3D);const rt=te(C,b),it=b.source;e.bindTexture(K,C.__webglTexture,i.TEXTURE0+F);const Gt=n.get(it);if(it.version!==Gt.__version||rt===!0){e.activeTexture(i.TEXTURE0+F);const Pt=ze.getPrimaries(ze.workingColorSpace),Ft=b.colorSpace===us?null:ze.getPrimaries(b.colorSpace),Kt=b.colorSpace===us||Pt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let _t=x(b.image,!1,s.maxTextureSize);_t=ut(b,_t);const $t=o.convert(b.format,b.colorSpace),oe=o.convert(b.type);let ce=y(b.internalFormat,$t,oe,b.colorSpace,b.isVideoTexture);he(K,b);let Vt;const be=b.mipmaps,fe=b.isVideoTexture!==!0,Le=Gt.__version===void 0||rt===!0,z=it.dataReady,Tt=I(b,_t);if(b.isDepthTexture)ce=v(b.format===To,b.type),Le&&(fe?e.texStorage2D(i.TEXTURE_2D,1,ce,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,ce,_t.width,_t.height,0,$t,oe,null));else if(b.isDataTexture)if(be.length>0){fe&&Le&&e.texStorage2D(i.TEXTURE_2D,Tt,ce,be[0].width,be[0].height);for(let et=0,ct=be.length;et<ct;et++)Vt=be[et],fe?z&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Vt.width,Vt.height,$t,oe,Vt.data):e.texImage2D(i.TEXTURE_2D,et,ce,Vt.width,Vt.height,0,$t,oe,Vt.data);b.generateMipmaps=!1}else fe?(Le&&e.texStorage2D(i.TEXTURE_2D,Tt,ce,_t.width,_t.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t.width,_t.height,$t,oe,_t.data)):e.texImage2D(i.TEXTURE_2D,0,ce,_t.width,_t.height,0,$t,oe,_t.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){fe&&Le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,ce,be[0].width,be[0].height,_t.depth);for(let et=0,ct=be.length;et<ct;et++)if(Vt=be[et],b.format!==vi)if($t!==null)if(fe){if(z)if(b.layerUpdates.size>0){const Bt=hu(Vt.width,Vt.height,b.format,b.type);for(const Lt of b.layerUpdates){const ue=Vt.data.subarray(Lt*Bt/Vt.data.BYTES_PER_ELEMENT,(Lt+1)*Bt/Vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Lt,Vt.width,Vt.height,1,$t,ue)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Vt.width,Vt.height,_t.depth,$t,Vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,ce,Vt.width,Vt.height,_t.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Vt.width,Vt.height,_t.depth,$t,oe,Vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,ce,Vt.width,Vt.height,_t.depth,0,$t,oe,Vt.data)}else{fe&&Le&&e.texStorage2D(i.TEXTURE_2D,Tt,ce,be[0].width,be[0].height);for(let et=0,ct=be.length;et<ct;et++)Vt=be[et],b.format!==vi?$t!==null?fe?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,Vt.width,Vt.height,$t,Vt.data):e.compressedTexImage2D(i.TEXTURE_2D,et,ce,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?z&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Vt.width,Vt.height,$t,oe,Vt.data):e.texImage2D(i.TEXTURE_2D,et,ce,Vt.width,Vt.height,0,$t,oe,Vt.data)}else if(b.isDataArrayTexture)if(fe){if(Le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,ce,_t.width,_t.height,_t.depth),z)if(b.layerUpdates.size>0){const et=hu(_t.width,_t.height,b.format,b.type);for(const ct of b.layerUpdates){const Bt=_t.data.subarray(ct*et/_t.data.BYTES_PER_ELEMENT,(ct+1)*et/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,_t.width,_t.height,1,$t,oe,Bt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,$t,oe,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,_t.width,_t.height,_t.depth,0,$t,oe,_t.data);else if(b.isData3DTexture)fe?(Le&&e.texStorage3D(i.TEXTURE_3D,Tt,ce,_t.width,_t.height,_t.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,$t,oe,_t.data)):e.texImage3D(i.TEXTURE_3D,0,ce,_t.width,_t.height,_t.depth,0,$t,oe,_t.data);else if(b.isFramebufferTexture){if(Le)if(fe)e.texStorage2D(i.TEXTURE_2D,Tt,ce,_t.width,_t.height);else{let et=_t.width,ct=_t.height;for(let Bt=0;Bt<Tt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,ce,et,ct,0,$t,oe,null),et>>=1,ct>>=1}}else if(be.length>0){if(fe&&Le){const et=ft(be[0]);e.texStorage2D(i.TEXTURE_2D,Tt,ce,et.width,et.height)}for(let et=0,ct=be.length;et<ct;et++)Vt=be[et],fe?z&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,$t,oe,Vt):e.texImage2D(i.TEXTURE_2D,et,ce,$t,oe,Vt);b.generateMipmaps=!1}else if(fe){if(Le){const et=ft(_t);e.texStorage2D(i.TEXTURE_2D,Tt,ce,et.width,et.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,$t,oe,_t)}else e.texImage2D(i.TEXTURE_2D,0,ce,$t,oe,_t);g(b)&&m(K),Gt.__version=it.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function wt(C,b,F){if(b.image.length!==6)return;const K=te(C,b),rt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+F);const it=n.get(rt);if(rt.version!==it.__version||K===!0){e.activeTexture(i.TEXTURE0+F);const Gt=ze.getPrimaries(ze.workingColorSpace),Pt=b.colorSpace===us?null:ze.getPrimaries(b.colorSpace),Ft=b.colorSpace===us||Gt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const Kt=b.isCompressedTexture||b.image[0].isCompressedTexture,_t=b.image[0]&&b.image[0].isDataTexture,$t=[];for(let ct=0;ct<6;ct++)!Kt&&!_t?$t[ct]=x(b.image[ct],!0,s.maxCubemapSize):$t[ct]=_t?b.image[ct].image:b.image[ct],$t[ct]=ut(b,$t[ct]);const oe=$t[0],ce=o.convert(b.format,b.colorSpace),Vt=o.convert(b.type),be=y(b.internalFormat,ce,Vt,b.colorSpace),fe=b.isVideoTexture!==!0,Le=it.__version===void 0||K===!0,z=rt.dataReady;let Tt=I(b,oe);he(i.TEXTURE_CUBE_MAP,b);let et;if(Kt){fe&&Le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,be,oe.width,oe.height);for(let ct=0;ct<6;ct++){et=$t[ct].mipmaps;for(let Bt=0;Bt<et.length;Bt++){const Lt=et[Bt];b.format!==vi?ce!==null?fe?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt,0,0,Lt.width,Lt.height,ce,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt,be,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt,0,0,Lt.width,Lt.height,ce,Vt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt,be,Lt.width,Lt.height,0,ce,Vt,Lt.data)}}}else{if(et=b.mipmaps,fe&&Le){et.length>0&&Tt++;const ct=ft($t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,be,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(_t){fe?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,$t[ct].width,$t[ct].height,ce,Vt,$t[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,be,$t[ct].width,$t[ct].height,0,ce,Vt,$t[ct].data);for(let Bt=0;Bt<et.length;Bt++){const ue=et[Bt].image[ct].image;fe?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt+1,0,0,ue.width,ue.height,ce,Vt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt+1,be,ue.width,ue.height,0,ce,Vt,ue.data)}}else{fe?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,ce,Vt,$t[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,be,ce,Vt,$t[ct]);for(let Bt=0;Bt<et.length;Bt++){const Lt=et[Bt];fe?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt+1,0,0,ce,Vt,Lt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt+1,be,ce,Vt,Lt.image[ct])}}}g(b)&&m(i.TEXTURE_CUBE_MAP),it.__version=rt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ut(C,b,F,K,rt,it){const Gt=o.convert(F.format,F.colorSpace),Pt=o.convert(F.type),Ft=y(F.internalFormat,Gt,Pt,F.colorSpace),Kt=n.get(b),_t=n.get(F);if(_t.__renderTarget=b,!Kt.__hasExternalTextures){const $t=Math.max(1,b.width>>it),oe=Math.max(1,b.height>>it);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,it,Ft,$t,oe,b.depth,0,Gt,Pt,null):e.texImage2D(rt,it,Ft,$t,oe,0,Gt,Pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Nt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,rt,_t.__webglTexture,0,dt(b)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,rt,_t.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(C,b,F){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const K=b.depthTexture,rt=K&&K.isDepthTexture?K.type:null,it=v(b.stencilBuffer,rt),Gt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=dt(b);Nt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,it,b.width,b.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,it,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,it,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Gt,i.RENDERBUFFER,C)}else{const K=b.textures;for(let rt=0;rt<K.length;rt++){const it=K[rt],Gt=o.convert(it.format,it.colorSpace),Pt=o.convert(it.type),Ft=y(it.internalFormat,Gt,Pt,it.colorSpace),Kt=dt(b);F&&Nt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Ft,b.width,b.height):Nt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,Ft,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ft,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Yt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),at(b.depthTexture,0);const rt=K.__webglTexture,it=dt(b);if(b.depthTexture.format===xo)Nt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(b.depthTexture.format===To)Nt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Me(C){const b=n.get(C),F=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const K=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){const rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",rt)};K.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=K}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Yt(b.__webglFramebuffer,C)}else if(F){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=i.createRenderbuffer(),xt(b.__webglDepthbuffer[K],C,!1);else{const rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=b.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),xt(b.__webglDepthbuffer,C,!1);else{const K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(C,b,F){const K=n.get(C);b!==void 0&&Ut(K.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Me(C)}function Ce(C){const b=C.texture,F=n.get(C),K=n.get(b);C.addEventListener("dispose",L);const rt=C.textures,it=C.isWebGLCubeRenderTarget===!0,Gt=rt.length>1;if(Gt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=b.version,r.memory.textures++),it){F.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer[Pt]=[];for(let Ft=0;Ft<b.mipmaps.length;Ft++)F.__webglFramebuffer[Pt][Ft]=i.createFramebuffer()}else F.__webglFramebuffer[Pt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer=[];for(let Pt=0;Pt<b.mipmaps.length;Pt++)F.__webglFramebuffer[Pt]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Gt)for(let Pt=0,Ft=rt.length;Pt<Ft;Pt++){const Kt=n.get(rt[Pt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&Nt(C)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Pt=0;Pt<rt.length;Pt++){const Ft=rt[Pt];F.__webglColorRenderbuffer[Pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[Pt]);const Kt=o.convert(Ft.format,Ft.colorSpace),_t=o.convert(Ft.type),$t=y(Ft.internalFormat,Kt,_t,Ft.colorSpace,C.isXRRenderTarget===!0),oe=dt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,$t,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,F.__webglColorRenderbuffer[Pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(F.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),he(i.TEXTURE_CUBE_MAP,b);for(let Pt=0;Pt<6;Pt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ft=0;Ft<b.mipmaps.length;Ft++)Ut(F.__webglFramebuffer[Pt][Ft],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ft);else Ut(F.__webglFramebuffer[Pt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);g(b)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Gt){for(let Pt=0,Ft=rt.length;Pt<Ft;Pt++){const Kt=rt[Pt],_t=n.get(Kt);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture),he(i.TEXTURE_2D,Kt),Ut(F.__webglFramebuffer,C,Kt,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,0),g(Kt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Pt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Pt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,K.__webglTexture),he(Pt,b),b.mipmaps&&b.mipmaps.length>0)for(let Ft=0;Ft<b.mipmaps.length;Ft++)Ut(F.__webglFramebuffer[Ft],C,b,i.COLOR_ATTACHMENT0,Pt,Ft);else Ut(F.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,Pt,0);g(b)&&m(Pt),e.unbindTexture()}C.depthBuffer&&Me(C)}function ht(C){const b=C.textures;for(let F=0,K=b.length;F<K;F++){const rt=b[F];if(g(rt)){const it=_(C),Gt=n.get(rt).__webglTexture;e.bindTexture(it,Gt),m(it),e.unbindTexture()}}}const tt=[],D=[];function Zt(C){if(C.samples>0){if(Nt(C)===!1){const b=C.textures,F=C.width,K=C.height;let rt=i.COLOR_BUFFER_BIT;const it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=n.get(C),Pt=b.length>1;if(Pt)for(let Ft=0;Ft<b.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Ft=0;Ft<b.length;Ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),Pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Ft]);const Kt=n.get(b[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,F,K,0,0,F,K,rt,i.NEAREST),c===!0&&(tt.length=0,D.length=0,tt.push(i.COLOR_ATTACHMENT0+Ft),C.depthBuffer&&C.resolveDepthBuffer===!1&&(tt.push(it),D.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pt)for(let Ft=0;Ft<b.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Ft]);const Kt=n.get(b[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function dt(C){return Math.min(s.maxSamples,C.samples)}function Nt(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function J(C){const b=r.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function ut(C,b){const F=C.colorSpace,K=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||F!==Eo&&F!==us&&(ze.getTransfer(F)===Xe?(K!==vi||rt!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),b}function ft(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=V,this.setTexture2D=at,this.setTexture2DArray=Z,this.setTexture3D=gt,this.setTextureCube=Q,this.rebindTextures=kt,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=Nt}function r1(i,t){function e(n,s=us){let o;const r=ze.getTransfer(s);if(n===ji)return i.UNSIGNED_BYTE;if(n===Gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dd)return i.BYTE;if(n===fd)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===Hl)return i.INT;if(n===Fs)return i.UNSIGNED_INT;if(n===Ei)return i.FLOAT;if(n===qi)return i.HALF_FLOAT;if(n===md)return i.ALPHA;if(n===gd)return i.RGB;if(n===vi)return i.RGBA;if(n===xd)return i.LUMINANCE;if(n===vd)return i.LUMINANCE_ALPHA;if(n===xo)return i.DEPTH_COMPONENT;if(n===To)return i.DEPTH_STENCIL;if(n===Wl)return i.RED;if(n===Xl)return i.RED_INTEGER;if(n===yd)return i.RG;if(n===ql)return i.RG_INTEGER;if(n===Yl)return i.RGBA_INTEGER;if(n===wa||n===Ma||n===ba||n===Sa)if(r===Xe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===wa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===wa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kc||n===Qc||n===tl||n===el)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Kc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===nl||n===il)return r===Xe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===sl)return r===Xe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ol||n===rl||n===al||n===cl||n===ll||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===ol)return r===Xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return r===Xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===al)return r===Xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return r===Xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ll)return r===Xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return r===Xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return r===Xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return r===Xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fl)return r===Xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return r===Xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return r===Xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return r===Xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return r===Xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return r===Xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ta||n===yl||n===_l)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Ta)return r===Xe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_d||n===wl||n===Ml||n===bl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ta)return o.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ml)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===So?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const a1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c1=`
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

}`;class l1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new kn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Un({vertexShader:a1,fragmentShader:c1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new E(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class h1 extends Uo{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,p=null;const x=new l1,g=e.getContextAttributes();let m=null,_=null;const y=[],v=[],I=new st;let R=null;const L=new ni;L.viewport=new Ze;const U=new ni;U.viewport=new Ze;const T=[L,U],w=new L0;let N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let wt=y[ot];return wt===void 0&&(wt=new mc,y[ot]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(ot){let wt=y[ot];return wt===void 0&&(wt=new mc,y[ot]=wt),wt.getGripSpace()},this.getHand=function(ot){let wt=y[ot];return wt===void 0&&(wt=new mc,y[ot]=wt),wt.getHandSpace()};function W(ot){const wt=v.indexOf(ot.inputSource);if(wt===-1)return;const Ut=y[wt];Ut!==void 0&&(Ut.update(ot.inputSource,ot.frame,l||r),Ut.dispatchEvent({type:ot.type,data:ot.inputSource}))}function j(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",at);for(let ot=0;ot<y.length;ot++){const wt=v[ot];wt!==null&&(v[ot]=null,y[ot].disconnect(wt))}N=null,V=null,x.reset(),t.setRenderTarget(m),f=null,d=null,h=null,s=null,_=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){o=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){a=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ot){l=ot},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",j),s.addEventListener("inputsourceschange",at),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(I),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ut=null,xt=null,Yt=null;g.depth&&(Yt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ut=g.stencil?To:xo,xt=g.stencil?So:Fs);const Me={colorFormat:e.RGBA8,depthFormat:Yt,scaleFactor:o};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(Me),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new yi(d.textureWidth,d.textureHeight,{format:vi,type:ji,depthTexture:new Ud(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,Ut),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Ut={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,Ut),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new yi(f.framebufferWidth,f.framebufferHeight,{format:vi,type:ji,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function at(ot){for(let wt=0;wt<ot.removed.length;wt++){const Ut=ot.removed[wt],xt=v.indexOf(Ut);xt>=0&&(v[xt]=null,y[xt].disconnect(Ut))}for(let wt=0;wt<ot.added.length;wt++){const Ut=ot.added[wt];let xt=v.indexOf(Ut);if(xt===-1){for(let Me=0;Me<y.length;Me++)if(Me>=v.length){v.push(Ut),xt=Me;break}else if(v[Me]===null){v[Me]=Ut,xt=Me;break}if(xt===-1)break}const Yt=y[xt];Yt&&Yt.connect(Ut)}}const Z=new P,gt=new P;function Q(ot,wt,Ut){Z.setFromMatrixPosition(wt.matrixWorld),gt.setFromMatrixPosition(Ut.matrixWorld);const xt=Z.distanceTo(gt),Yt=wt.projectionMatrix.elements,Me=Ut.projectionMatrix.elements,kt=Yt[14]/(Yt[10]-1),Ce=Yt[14]/(Yt[10]+1),ht=(Yt[9]+1)/Yt[5],tt=(Yt[9]-1)/Yt[5],D=(Yt[8]-1)/Yt[0],Zt=(Me[8]+1)/Me[0],dt=kt*D,Nt=kt*Zt,J=xt/(-D+Zt),ut=J*-D;if(wt.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(ut),ot.translateZ(J),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert(),Yt[10]===-1)ot.projectionMatrix.copy(wt.projectionMatrix),ot.projectionMatrixInverse.copy(wt.projectionMatrixInverse);else{const ft=kt+J,C=Ce+J,b=dt-ut,F=Nt+(xt-ut),K=ht*Ce/C*ft,rt=tt*Ce/C*ft;ot.projectionMatrix.makePerspective(b,F,K,rt,ft,C),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}}function bt(ot,wt){wt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(wt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let wt=ot.near,Ut=ot.far;x.texture!==null&&(x.depthNear>0&&(wt=x.depthNear),x.depthFar>0&&(Ut=x.depthFar)),w.near=U.near=L.near=wt,w.far=U.far=L.far=Ut,(N!==w.near||V!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),N=w.near,V=w.far),L.layers.mask=ot.layers.mask|2,U.layers.mask=ot.layers.mask|4,w.layers.mask=L.layers.mask|U.layers.mask;const xt=ot.parent,Yt=w.cameras;bt(w,xt);for(let Me=0;Me<Yt.length;Me++)bt(Yt[Me],xt);Yt.length===2?Q(w,L,U):w.projectionMatrix.copy(L.projectionMatrix),Rt(ot,w,xt)};function Rt(ot,wt,Ut){Ut===null?ot.matrix.copy(wt.matrixWorld):(ot.matrix.copy(Ut.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(wt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(wt.projectionMatrix),ot.projectionMatrixInverse.copy(wt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=fr*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ot){c=ot,d!==null&&(d.fixedFoveation=ot),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ot)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let St=null;function he(ot,wt){if(u=wt.getViewerPose(l||r),p=wt,u!==null){const Ut=u.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let xt=!1;Ut.length!==w.cameras.length&&(w.cameras.length=0,xt=!0);for(let kt=0;kt<Ut.length;kt++){const Ce=Ut[kt];let ht=null;if(f!==null)ht=f.getViewport(Ce);else{const D=h.getViewSubImage(d,Ce);ht=D.viewport,kt===0&&(t.setRenderTargetTextures(_,D.colorTexture,d.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(_))}let tt=T[kt];tt===void 0&&(tt=new ni,tt.layers.enable(kt),tt.viewport=new Ze,T[kt]=tt),tt.matrix.fromArray(Ce.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ce.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ht.x,ht.y,ht.width,ht.height),kt===0&&(w.matrix.copy(tt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),xt===!0&&w.cameras.push(tt)}const Yt=s.enabledFeatures;if(Yt&&Yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){const kt=h.getDepthInformation(Ut[0]);kt&&kt.isValid&&kt.texture&&x.init(t,kt,s.renderState)}}for(let Ut=0;Ut<y.length;Ut++){const xt=v[Ut],Yt=y[Ut];xt!==null&&Yt!==void 0&&Yt.update(xt,wt,l||r)}St&&St(ot,wt),wt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:wt}),p=null}const te=new Xd;te.setAnimationLoop(he),this.setAnimationLoop=function(ot){St=ot},this.dispose=function(){}}}const Rs=new Pi,u1=new We;function d1(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Rd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(g,m):m.isMeshToonMaterial?(o(g,m),h(g,m)):m.isMeshPhongMaterial?(o(g,m),u(g,m)):m.isMeshStandardMaterial?(o(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(o(g,m),p(g,m)):m.isMeshDepthMaterial?o(g,m):m.isMeshDistanceMaterial?(o(g,m),x(g,m)):m.isMeshNormalMaterial?o(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,_,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Bn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Bn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const _=t.get(m),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,Rs.copy(v),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),g.envMapRotation.value.setFromMatrix4(u1.makeRotationFromEuler(Rs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Bn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f1(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){const v=y.program;n.uniformBlockBinding(_,v)}function l(_,y){let v=s[_.id];v===void 0&&(p(_),v=u(_),s[_.id]=v,_.addEventListener("dispose",g));const I=y.program;n.updateUBOMapping(_,I);const R=t.render.frame;o[_.id]!==R&&(d(_),o[_.id]=R)}function u(_){const y=h();_.__bindingPointIndex=y;const v=i.createBuffer(),I=_.__size,R=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,I,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function h(){for(let _=0;_<a;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const y=s[_.id],v=_.uniforms,I=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let R=0,L=v.length;R<L;R++){const U=Array.isArray(v[R])?v[R]:[v[R]];for(let T=0,w=U.length;T<w;T++){const N=U[T];if(f(N,R,T,I)===!0){const V=N.__offset,W=Array.isArray(N.value)?N.value:[N.value];let j=0;for(let at=0;at<W.length;at++){const Z=W[at],gt=x(Z);typeof Z=="number"||typeof Z=="boolean"?(N.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,V+j,N.__data)):Z.isMatrix3?(N.__data[0]=Z.elements[0],N.__data[1]=Z.elements[1],N.__data[2]=Z.elements[2],N.__data[3]=0,N.__data[4]=Z.elements[3],N.__data[5]=Z.elements[4],N.__data[6]=Z.elements[5],N.__data[7]=0,N.__data[8]=Z.elements[6],N.__data[9]=Z.elements[7],N.__data[10]=Z.elements[8],N.__data[11]=0):(Z.toArray(N.__data,j),j+=gt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,v,I){const R=_.value,L=y+"_"+v;if(I[L]===void 0)return typeof R=="number"||typeof R=="boolean"?I[L]=R:I[L]=R.clone(),!0;{const U=I[L];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return I[L]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function p(_){const y=_.uniforms;let v=0;const I=16;for(let L=0,U=y.length;L<U;L++){const T=Array.isArray(y[L])?y[L]:[y[L]];for(let w=0,N=T.length;w<N;w++){const V=T[w],W=Array.isArray(V.value)?V.value:[V.value];for(let j=0,at=W.length;j<at;j++){const Z=W[j],gt=x(Z),Q=v%I,bt=Q%gt.boundary,Rt=Q+bt;v+=bt,Rt!==0&&I-Rt<gt.storage&&(v+=I-Rt),V.__data=new Float32Array(gt.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=v,v+=gt.storage}}}const R=v%I;return R>0&&(v+=I-R),_.__size=v,_.__cache={},this}function x(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){const y=_.target;y.removeEventListener("dispose",g);const v=r.indexOf(y.__bindingPointIndex);r.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete o[y.id]}function m(){for(const _ in s)i.deleteBuffer(s[_]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class p1{constructor(t={}){const{canvas:e=up(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const p=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=He,this.toneMapping=ms,this.toneMappingExposure=1;const v=this;let I=!1,R=0,L=0,U=null,T=-1,w=null;const N=new Ze,V=new Ze;let W=null;const j=new Ht(0);let at=0,Z=e.width,gt=e.height,Q=1,bt=null,Rt=null;const St=new Ze(0,0,Z,gt),he=new Ze(0,0,Z,gt);let te=!1;const ot=new Kl;let wt=!1,Ut=!1;this.transmissionResolutionScale=1;const xt=new We,Yt=new We,Me=new P,kt=new Ze,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function tt(){return U===null?Q:1}let D=n;function Zt(A,H){return e.getContext(A,H)}try{const A={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zl}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),D===null){const H="webgl2";if(D=Zt(H,A),D===null)throw Zt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let dt,Nt,J,ut,ft,C,b,F,K,rt,it,Gt,Pt,Ft,Kt,_t,$t,oe,ce,Vt,be,fe,Le,z;function Tt(){dt=new Sx(D),dt.init(),fe=new r1(D,dt),Nt=new xx(D,dt,t,fe),J=new s1(D,dt),Nt.reverseDepthBuffer&&d&&J.buffers.depth.setReversed(!0),ut=new Ax(D),ft=new Xv,C=new o1(D,dt,J,ft,Nt,fe,ut),b=new yx(v),F=new bx(v),K=new D0(D),Le=new mx(D,K),rt=new Tx(D,K,ut,Le),it=new Rx(D,rt,K,ut),ce=new Cx(D,Nt,C),_t=new vx(ft),Gt=new Wv(v,b,F,dt,Nt,Le,_t),Pt=new d1(v,ft),Ft=new Yv,Kt=new Qv(dt),oe=new px(v,b,F,J,it,f,c),$t=new n1(v,it,Nt),z=new f1(D,ut,Nt,J),Vt=new gx(D,dt,ut),be=new Ex(D,dt,ut),ut.programs=Gt.programs,v.capabilities=Nt,v.extensions=dt,v.properties=ft,v.renderLists=Ft,v.shadowMap=$t,v.state=J,v.info=ut}Tt();const et=new h1(v,D);this.xr=et,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=dt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=dt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(A){A!==void 0&&(Q=A,this.setSize(Z,gt,!1))},this.getSize=function(A){return A.set(Z,gt)},this.setSize=function(A,H,G=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=A,gt=H,e.width=Math.floor(A*Q),e.height=Math.floor(H*Q),G===!0&&(e.style.width=A+"px",e.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(Z*Q,gt*Q).floor()},this.setDrawingBufferSize=function(A,H,G){Z=A,gt=H,Q=G,e.width=Math.floor(A*G),e.height=Math.floor(H*G),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(N)},this.getViewport=function(A){return A.copy(St)},this.setViewport=function(A,H,G,q){A.isVector4?St.set(A.x,A.y,A.z,A.w):St.set(A,H,G,q),J.viewport(N.copy(St).multiplyScalar(Q).round())},this.getScissor=function(A){return A.copy(he)},this.setScissor=function(A,H,G,q){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,H,G,q),J.scissor(V.copy(he).multiplyScalar(Q).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(A){J.setScissorTest(te=A)},this.setOpaqueSort=function(A){bt=A},this.setTransparentSort=function(A){Rt=A},this.getClearColor=function(A){return A.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,G=!0){let q=0;if(A){let O=!1;if(U!==null){const mt=U.texture.format;O=mt===Yl||mt===ql||mt===Xl}if(O){const mt=U.texture.type,vt=mt===ji||mt===Fs||mt===dr||mt===So||mt===Gl||mt===Vl,Wt=oe.getClearColor(),It=oe.getClearAlpha(),re=Wt.r,de=Wt.g,ee=Wt.b;vt?(p[0]=re,p[1]=de,p[2]=ee,p[3]=It,D.clearBufferuiv(D.COLOR,0,p)):(x[0]=re,x[1]=de,x[2]=ee,x[3]=It,D.clearBufferiv(D.COLOR,0,x))}else q|=D.COLOR_BUFFER_BIT}H&&(q|=D.DEPTH_BUFFER_BIT),G&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),oe.dispose(),Ft.dispose(),Kt.dispose(),ft.dispose(),b.dispose(),F.dispose(),it.dispose(),Le.dispose(),z.dispose(),Gt.dispose(),et.dispose(),et.removeEventListener("sessionstart",oi),et.removeEventListener("sessionend",Je),qn.stop()};function ct(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const A=ut.autoReset,H=$t.enabled,G=$t.autoUpdate,q=$t.needsUpdate,O=$t.type;Tt(),ut.autoReset=A,$t.enabled=H,$t.autoUpdate=G,$t.needsUpdate=q,$t.type=O}function Lt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ue(A){const H=A.target;H.removeEventListener("dispose",ue),je(H)}function je(A){pn(A),ft.remove(A)}function pn(A){const H=ft.get(A).programs;H!==void 0&&(H.forEach(function(G){Gt.releaseProgram(G)}),A.isShaderMaterial&&Gt.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,G,q,O,mt){H===null&&(H=Ce);const vt=O.isMesh&&O.matrixWorld.determinant()<0,Wt=Ki(A,H,G,q,O);J.setMaterial(q,vt);let It=G.index,re=1;if(q.wireframe===!0){if(It=rt.getWireframeAttribute(G),It===void 0)return;re=2}const de=G.drawRange,ee=G.attributes.position;let xe=de.start*re,ve=(de.start+de.count)*re;mt!==null&&(xe=Math.max(xe,mt.start*re),ve=Math.min(ve,(mt.start+mt.count)*re)),It!==null?(xe=Math.max(xe,0),ve=Math.min(ve,It.count)):ee!=null&&(xe=Math.max(xe,0),ve=Math.min(ve,ee.count));const $e=ve-xe;if($e<0||$e===1/0)return;Le.setup(O,q,Wt,G,It);let Ke,ge=Vt;if(It!==null&&(Ke=K.get(It),ge=be,ge.setIndex(Ke)),O.isMesh)q.wireframe===!0?(J.setLineWidth(q.wireframeLinewidth*tt()),ge.setMode(D.LINES)):ge.setMode(D.TRIANGLES);else if(O.isLine){let qt=q.linewidth;qt===void 0&&(qt=1),J.setLineWidth(qt*tt()),O.isLineSegments?ge.setMode(D.LINES):O.isLineLoop?ge.setMode(D.LINE_LOOP):ge.setMode(D.LINE_STRIP)}else O.isPoints?ge.setMode(D.POINTS):O.isSprite&&ge.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))ge.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const qt=O._multiDrawStarts,on=O._multiDrawCounts,Ie=O._multiDrawCount,Ln=It?K.get(It).bytesPerElement:1,jn=ft.get(q).currentProgram.getUniforms();for(let dn=0;dn<Ie;dn++)jn.setValue(D,"_gl_DrawID",dn),ge.render(qt[dn]/Ln,on[dn])}else if(O.isInstancedMesh)ge.renderInstances(xe,$e,O.count);else if(G.isInstancedBufferGeometry){const qt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,on=Math.min(G.instanceCount,qt);ge.renderInstances(xe,$e,on)}else ge.render(xe,$e)};function Be(A,H,G){A.transparent===!0&&A.side===ln&&A.forceSinglePass===!1?(A.side=Bn,A.needsUpdate=!0,nn(A,H,G),A.side=Zi,A.needsUpdate=!0,nn(A,H,G),A.side=ln):nn(A,H,G)}this.compile=function(A,H,G=null){G===null&&(G=A),m=Kt.get(G),m.init(H),y.push(m),G.traverseVisible(function(O){O.isLight&&O.layers.test(H.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),A!==G&&A.traverseVisible(function(O){O.isLight&&O.layers.test(H.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();const q=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const mt=O.material;if(mt)if(Array.isArray(mt))for(let vt=0;vt<mt.length;vt++){const Wt=mt[vt];Be(Wt,G,O),q.add(Wt)}else Be(mt,G,O),q.add(mt)}),m=y.pop(),q},this.compileAsync=function(A,H,G=null){const q=this.compile(A,H,G);return new Promise(O=>{function mt(){if(q.forEach(function(vt){ft.get(vt).currentProgram.isReady()&&q.delete(vt)}),q.size===0){O(A);return}setTimeout(mt,10)}dt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Sn=null;function Zn(A){Sn&&Sn(A)}function oi(){qn.stop()}function Je(){qn.start()}const qn=new Xd;qn.setAnimationLoop(Zn),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(A){Sn=A,et.setAnimationLoop(A),A===null?qn.stop():qn.start()},et.addEventListener("sessionstart",oi),et.addEventListener("sessionend",Je),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(H),H=et.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,H,U),m=Kt.get(A,y.length),m.init(H),y.push(m),Yt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ot.setFromProjectionMatrix(Yt),Ut=this.localClippingEnabled,wt=_t.init(this.clippingPlanes,Ut),g=Ft.get(A,_.length),g.init(),_.push(g),et.enabled===!0&&et.isPresenting===!0){const mt=v.xr.getDepthSensingMesh();mt!==null&&Ii(mt,H,-1/0,v.sortObjects)}Ii(A,H,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(bt,Rt),ht=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ht&&oe.addToRenderList(g,A),this.info.render.frame++,wt===!0&&_t.beginShadows();const G=m.state.shadowsArray;$t.render(G,A,H),wt===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,O=g.transmissive;if(m.setupLights(),H.isArrayCamera){const mt=H.cameras;if(O.length>0)for(let vt=0,Wt=mt.length;vt<Wt;vt++){const It=mt[vt];di(q,O,A,It)}ht&&oe.render(A);for(let vt=0,Wt=mt.length;vt<Wt;vt++){const It=mt[vt];ys(g,A,It,It.viewport)}}else O.length>0&&di(q,O,A,H),ht&&oe.render(A),ys(g,A,H);U!==null&&L===0&&(C.updateMultisampleRenderTarget(U),C.updateRenderTargetMipmap(U)),A.isScene===!0&&A.onAfterRender(v,A,H),Le.resetDefaultState(),T=-1,w=null,y.pop(),y.length>0?(m=y[y.length-1],wt===!0&&_t.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Ii(A,H,G,q){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)G=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ot.intersectsSprite(A)){q&&kt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Yt);const vt=it.update(A),Wt=A.material;Wt.visible&&g.push(A,vt,Wt,G,kt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ot.intersectsObject(A))){const vt=it.update(A),Wt=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),kt.copy(A.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),kt.copy(vt.boundingSphere.center)),kt.applyMatrix4(A.matrixWorld).applyMatrix4(Yt)),Array.isArray(Wt)){const It=vt.groups;for(let re=0,de=It.length;re<de;re++){const ee=It[re],xe=Wt[ee.materialIndex];xe&&xe.visible&&g.push(A,vt,xe,G,kt.z,ee)}}else Wt.visible&&g.push(A,vt,Wt,G,kt.z,null)}}const mt=A.children;for(let vt=0,Wt=mt.length;vt<Wt;vt++)Ii(mt[vt],H,G,q)}function ys(A,H,G,q){const O=A.opaque,mt=A.transmissive,vt=A.transparent;m.setupLightsView(G),wt===!0&&_t.setGlobalState(v.clippingPlanes,G),q&&J.viewport(N.copy(q)),O.length>0&&ri(O,H,G),mt.length>0&&ri(mt,H,G),vt.length>0&&ri(vt,H,G),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function di(A,H,G,q){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new yi(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?qi:ji,minFilter:ks,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));const mt=m.state.transmissionRenderTarget[q.id],vt=q.viewport||N;mt.setSize(vt.z*v.transmissionResolutionScale,vt.w*v.transmissionResolutionScale);const Wt=v.getRenderTarget();v.setRenderTarget(mt),v.getClearColor(j),at=v.getClearAlpha(),at<1&&v.setClearColor(16777215,.5),v.clear(),ht&&oe.render(G);const It=v.toneMapping;v.toneMapping=ms;const re=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),wt===!0&&_t.setGlobalState(v.clippingPlanes,q),ri(A,G,q),C.updateMultisampleRenderTarget(mt),C.updateRenderTargetMipmap(mt),dt.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let ee=0,xe=H.length;ee<xe;ee++){const ve=H[ee],$e=ve.object,Ke=ve.geometry,ge=ve.material,qt=ve.group;if(ge.side===ln&&$e.layers.test(q.layers)){const on=ge.side;ge.side=Bn,ge.needsUpdate=!0,ai($e,G,q,Ke,ge,qt),ge.side=on,ge.needsUpdate=!0,de=!0}}de===!0&&(C.updateMultisampleRenderTarget(mt),C.updateRenderTargetMipmap(mt))}v.setRenderTarget(Wt),v.setClearColor(j,at),re!==void 0&&(q.viewport=re),v.toneMapping=It}function ri(A,H,G){const q=H.isScene===!0?H.overrideMaterial:null;for(let O=0,mt=A.length;O<mt;O++){const vt=A[O],Wt=vt.object,It=vt.geometry,re=q===null?vt.material:q,de=vt.group;Wt.layers.test(G.layers)&&ai(Wt,H,G,It,re,de)}}function ai(A,H,G,q,O,mt){A.onBeforeRender(v,H,G,q,O,mt),A.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(v,H,G,q,A,mt),O.transparent===!0&&O.side===ln&&O.forceSinglePass===!1?(O.side=Bn,O.needsUpdate=!0,v.renderBufferDirect(G,H,q,O,A,mt),O.side=Zi,O.needsUpdate=!0,v.renderBufferDirect(G,H,q,O,A,mt),O.side=ln):v.renderBufferDirect(G,H,q,O,A,mt),A.onAfterRender(v,H,G,q,O,mt)}function nn(A,H,G){H.isScene!==!0&&(H=Ce);const q=ft.get(A),O=m.state.lights,mt=m.state.shadowsArray,vt=O.state.version,Wt=Gt.getParameters(A,O.state,mt,H,G),It=Gt.getProgramCacheKey(Wt);let re=q.programs;q.environment=A.isMeshStandardMaterial?H.environment:null,q.fog=H.fog,q.envMap=(A.isMeshStandardMaterial?F:b).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,re===void 0&&(A.addEventListener("dispose",ue),re=new Map,q.programs=re);let de=re.get(It);if(de!==void 0){if(q.currentProgram===de&&q.lightsStateVersion===vt)return wi(A,Wt),de}else Wt.uniforms=Gt.getUniforms(A),A.onBeforeCompile(Wt,v),de=Gt.acquireProgram(Wt,It),re.set(It,de),q.uniforms=Wt.uniforms;const ee=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ee.clippingPlanes=_t.uniform),wi(A,Wt),q.needsLights=Di(A),q.lightsStateVersion=vt,q.needsLights&&(ee.ambientLightColor.value=O.state.ambient,ee.lightProbe.value=O.state.probe,ee.directionalLights.value=O.state.directional,ee.directionalLightShadows.value=O.state.directionalShadow,ee.spotLights.value=O.state.spot,ee.spotLightShadows.value=O.state.spotShadow,ee.rectAreaLights.value=O.state.rectArea,ee.ltc_1.value=O.state.rectAreaLTC1,ee.ltc_2.value=O.state.rectAreaLTC2,ee.pointLights.value=O.state.point,ee.pointLightShadows.value=O.state.pointShadow,ee.hemisphereLights.value=O.state.hemi,ee.directionalShadowMap.value=O.state.directionalShadowMap,ee.directionalShadowMatrix.value=O.state.directionalShadowMatrix,ee.spotShadowMap.value=O.state.spotShadowMap,ee.spotLightMatrix.value=O.state.spotLightMatrix,ee.spotLightMap.value=O.state.spotLightMap,ee.pointShadowMap.value=O.state.pointShadowMap,ee.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=de,q.uniformsList=null,de}function mn(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=Ea.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function wi(A,H){const G=ft.get(A);G.outputColorSpace=H.outputColorSpace,G.batching=H.batching,G.batchingColor=H.batchingColor,G.instancing=H.instancing,G.instancingColor=H.instancingColor,G.instancingMorph=H.instancingMorph,G.skinning=H.skinning,G.morphTargets=H.morphTargets,G.morphNormals=H.morphNormals,G.morphColors=H.morphColors,G.morphTargetsCount=H.morphTargetsCount,G.numClippingPlanes=H.numClippingPlanes,G.numIntersection=H.numClipIntersection,G.vertexAlphas=H.vertexAlphas,G.vertexTangents=H.vertexTangents,G.toneMapping=H.toneMapping}function Ki(A,H,G,q,O){H.isScene!==!0&&(H=Ce),C.resetTextureUnits();const mt=H.fog,vt=q.isMeshStandardMaterial?H.environment:null,Wt=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Eo,It=(q.isMeshStandardMaterial?F:b).get(q.envMap||vt),re=q.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,de=!!G.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ee=!!G.morphAttributes.position,xe=!!G.morphAttributes.normal,ve=!!G.morphAttributes.color;let $e=ms;q.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&($e=v.toneMapping);const Ke=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ge=Ke!==void 0?Ke.length:0,qt=ft.get(q),on=m.state.lights;if(wt===!0&&(Ut===!0||A!==w)){const rn=A===w&&q.id===T;_t.setState(q,A,rn)}let Ie=!1;q.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==on.state.version||qt.outputColorSpace!==Wt||O.isBatchedMesh&&qt.batching===!1||!O.isBatchedMesh&&qt.batching===!0||O.isBatchedMesh&&qt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&qt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&qt.instancing===!1||!O.isInstancedMesh&&qt.instancing===!0||O.isSkinnedMesh&&qt.skinning===!1||!O.isSkinnedMesh&&qt.skinning===!0||O.isInstancedMesh&&qt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&qt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&qt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&qt.instancingMorph===!1&&O.morphTexture!==null||qt.envMap!==It||q.fog===!0&&qt.fog!==mt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==_t.numPlanes||qt.numIntersection!==_t.numIntersection)||qt.vertexAlphas!==re||qt.vertexTangents!==de||qt.morphTargets!==ee||qt.morphNormals!==xe||qt.morphColors!==ve||qt.toneMapping!==$e||qt.morphTargetsCount!==ge)&&(Ie=!0):(Ie=!0,qt.__version=q.version);let Ln=qt.currentProgram;Ie===!0&&(Ln=nn(q,H,O));let jn=!1,dn=!1,tn=!1;const Oe=Ln.getUniforms(),In=qt.uniforms;if(J.useProgram(Ln.program)&&(jn=!0,dn=!0,tn=!0),q.id!==T&&(T=q.id,dn=!0),jn||w!==A){J.buffers.depth.getReversed()?(xt.copy(A.projectionMatrix),fp(xt),pp(xt),Oe.setValue(D,"projectionMatrix",xt)):Oe.setValue(D,"projectionMatrix",A.projectionMatrix),Oe.setValue(D,"viewMatrix",A.matrixWorldInverse);const Qe=Oe.map.cameraPosition;Qe!==void 0&&Qe.setValue(D,Me.setFromMatrixPosition(A.matrixWorld)),Nt.logarithmicDepthBuffer&&Oe.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Oe.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,dn=!0,tn=!0)}if(O.isSkinnedMesh){Oe.setOptional(D,O,"bindMatrix"),Oe.setOptional(D,O,"bindMatrixInverse");const rn=O.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Oe.setValue(D,"boneTexture",rn.boneTexture,C))}O.isBatchedMesh&&(Oe.setOptional(D,O,"batchingTexture"),Oe.setValue(D,"batchingTexture",O._matricesTexture,C),Oe.setOptional(D,O,"batchingIdTexture"),Oe.setValue(D,"batchingIdTexture",O._indirectTexture,C),Oe.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&Oe.setValue(D,"batchingColorTexture",O._colorsTexture,C));const Nn=G.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&ce.update(O,G,Ln),(dn||qt.receiveShadow!==O.receiveShadow)&&(qt.receiveShadow=O.receiveShadow,Oe.setValue(D,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(In.envMap.value=It,In.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&H.environment!==null&&(In.envMapIntensity.value=H.environmentIntensity),dn&&(Oe.setValue(D,"toneMappingExposure",v.toneMappingExposure),qt.needsLights&&Gs(In,tn),mt&&q.fog===!0&&Pt.refreshFogUniforms(In,mt),Pt.refreshMaterialUniforms(In,q,Q,gt,m.state.transmissionRenderTarget[A.id]),Ea.upload(D,mn(qt),In,C)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ea.upload(D,mn(qt),In,C),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Oe.setValue(D,"center",O.center),Oe.setValue(D,"modelViewMatrix",O.modelViewMatrix),Oe.setValue(D,"normalMatrix",O.normalMatrix),Oe.setValue(D,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const rn=q.uniformsGroups;for(let Qe=0,fi=rn.length;Qe<fi;Qe++){const ci=rn[Qe];z.update(ci,Ln),z.bind(ci,Ln)}}return Ln}function Gs(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Di(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(A,H,G){ft.get(A.texture).__webglTexture=H,ft.get(A.depthTexture).__webglTexture=G;const q=ft.get(A);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=G===void 0,q.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,H){const G=ft.get(A);G.__webglFramebuffer=H,G.__useDefaultFramebuffer=H===void 0};const Ui=D.createFramebuffer();this.setRenderTarget=function(A,H=0,G=0){U=A,R=H,L=G;let q=!0,O=null,mt=!1,vt=!1;if(A){const It=ft.get(A);if(It.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(It.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(It.__hasExternalTextures)C.rebindTextures(A,ft.get(A.texture).__webglTexture,ft.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ee=A.depthTexture;if(It.__boundDepthTexture!==ee){if(ee!==null&&ft.has(ee)&&(A.width!==ee.image.width||A.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}const re=A.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(vt=!0);const de=ft.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(de[H])?O=de[H][G]:O=de[H],mt=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?O=ft.get(A).__webglMultisampledFramebuffer:Array.isArray(de)?O=de[G]:O=de,N.copy(A.viewport),V.copy(A.scissor),W=A.scissorTest}else N.copy(St).multiplyScalar(Q).floor(),V.copy(he).multiplyScalar(Q).floor(),W=te;if(G!==0&&(O=Ui),J.bindFramebuffer(D.FRAMEBUFFER,O)&&q&&J.drawBuffers(A,O),J.viewport(N),J.scissor(V),J.setScissorTest(W),mt){const It=ft.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,It.__webglTexture,G)}else if(vt){const It=ft.get(A.texture),re=H;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.__webglTexture,G,re)}else if(A!==null&&G!==0){const It=ft.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,It.__webglTexture,G)}T=-1},this.readRenderTargetPixels=function(A,H,G,q,O,mt,vt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&vt!==void 0&&(Wt=Wt[vt]),Wt){J.bindFramebuffer(D.FRAMEBUFFER,Wt);try{const It=A.texture,re=It.format,de=It.type;if(!Nt.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(de)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-q&&G>=0&&G<=A.height-O&&D.readPixels(H,G,q,O,fe.convert(re),fe.convert(de),mt)}finally{const It=U!==null?ft.get(U).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(A,H,G,q,O,mt,vt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&vt!==void 0&&(Wt=Wt[vt]),Wt){const It=A.texture,re=It.format,de=It.type;if(!Nt.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(de))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=A.width-q&&G>=0&&G<=A.height-O){J.bindFramebuffer(D.FRAMEBUFFER,Wt);const ee=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ee),D.bufferData(D.PIXEL_PACK_BUFFER,mt.byteLength,D.STREAM_READ),D.readPixels(H,G,q,O,fe.convert(re),fe.convert(de),0);const xe=U!==null?ft.get(U).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,xe);const ve=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await dp(D,ve,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ee),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,mt),D.deleteBuffer(ee),D.deleteSync(ve),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,H=null,G=0){A.isTexture!==!0&&(Ls("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,A=arguments[1]);const q=Math.pow(2,-G),O=Math.floor(A.image.width*q),mt=Math.floor(A.image.height*q),vt=H!==null?H.x:0,Wt=H!==null?H.y:0;C.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,vt,Wt,O,mt),J.unbindTexture()};const Qi=D.createFramebuffer(),ts=D.createFramebuffer();this.copyTextureToTexture=function(A,H,G=null,q=null,O=0,mt=null){A.isTexture!==!0&&(Ls("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,A=arguments[1],H=arguments[2],mt=arguments[3]||0,G=null),mt===null&&(O!==0?(Ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=O,O=0):mt=0);let vt,Wt,It,re,de,ee,xe,ve,$e;const Ke=A.isCompressedTexture?A.mipmaps[mt]:A.image;if(G!==null)vt=G.max.x-G.min.x,Wt=G.max.y-G.min.y,It=G.isBox3?G.max.z-G.min.z:1,re=G.min.x,de=G.min.y,ee=G.isBox3?G.min.z:0;else{const Nn=Math.pow(2,-O);vt=Math.floor(Ke.width*Nn),Wt=Math.floor(Ke.height*Nn),A.isDataArrayTexture?It=Ke.depth:A.isData3DTexture?It=Math.floor(Ke.depth*Nn):It=1,re=0,de=0,ee=0}q!==null?(xe=q.x,ve=q.y,$e=q.z):(xe=0,ve=0,$e=0);const ge=fe.convert(H.format),qt=fe.convert(H.type);let on;H.isData3DTexture?(C.setTexture3D(H,0),on=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(C.setTexture2DArray(H,0),on=D.TEXTURE_2D_ARRAY):(C.setTexture2D(H,0),on=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);const Ie=D.getParameter(D.UNPACK_ROW_LENGTH),Ln=D.getParameter(D.UNPACK_IMAGE_HEIGHT),jn=D.getParameter(D.UNPACK_SKIP_PIXELS),dn=D.getParameter(D.UNPACK_SKIP_ROWS),tn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ke.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ke.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,re),D.pixelStorei(D.UNPACK_SKIP_ROWS,de),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ee);const Oe=A.isDataArrayTexture||A.isData3DTexture,In=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){const Nn=ft.get(A),rn=ft.get(H),Qe=ft.get(Nn.__renderTarget),fi=ft.get(rn.__renderTarget);J.bindFramebuffer(D.READ_FRAMEBUFFER,Qe.__webglFramebuffer),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let ci=0;ci<It;ci++)Oe&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ft.get(A).__webglTexture,O,ee+ci),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ft.get(H).__webglTexture,mt,$e+ci)),D.blitFramebuffer(re,de,vt,Wt,xe,ve,vt,Wt,D.DEPTH_BUFFER_BIT,D.NEAREST);J.bindFramebuffer(D.READ_FRAMEBUFFER,null),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||ft.has(A)){const Nn=ft.get(A),rn=ft.get(H);J.bindFramebuffer(D.READ_FRAMEBUFFER,Qi),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,ts);for(let Qe=0;Qe<It;Qe++)Oe?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nn.__webglTexture,O,ee+Qe):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Nn.__webglTexture,O),In?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,rn.__webglTexture,mt,$e+Qe):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,rn.__webglTexture,mt),O!==0?D.blitFramebuffer(re,de,vt,Wt,xe,ve,vt,Wt,D.COLOR_BUFFER_BIT,D.NEAREST):In?D.copyTexSubImage3D(on,mt,xe,ve,$e+Qe,re,de,vt,Wt):D.copyTexSubImage2D(on,mt,xe,ve,re,de,vt,Wt);J.bindFramebuffer(D.READ_FRAMEBUFFER,null),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else In?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(on,mt,xe,ve,$e,vt,Wt,It,ge,qt,Ke.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(on,mt,xe,ve,$e,vt,Wt,It,ge,Ke.data):D.texSubImage3D(on,mt,xe,ve,$e,vt,Wt,It,ge,qt,Ke):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,mt,xe,ve,vt,Wt,ge,qt,Ke.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,mt,xe,ve,Ke.width,Ke.height,ge,Ke.data):D.texSubImage2D(D.TEXTURE_2D,mt,xe,ve,vt,Wt,ge,qt,Ke);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ie),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ln),D.pixelStorei(D.UNPACK_SKIP_PIXELS,jn),D.pixelStorei(D.UNPACK_SKIP_ROWS,dn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,tn),mt===0&&H.generateMipmaps&&D.generateMipmap(on),J.unbindTexture()},this.copyTextureToTexture3D=function(A,H,G=null,q=null,O=0){return A.isTexture!==!0&&(Ls("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,q=arguments[1]||null,A=arguments[2],H=arguments[3],O=arguments[4]||0),Ls('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,H,G,q,O)},this.initRenderTarget=function(A){ft.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),J.unbindTexture()},this.resetState=function(){R=0,L=0,U=null,J.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=ze._getUnpackColorSpace()}}const jd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Bo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const m1=new rh(-1,1,1,-1,0,1);class g1 extends Ne{constructor(){super(),this.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Te([0,2,0,0,2,0],2))}}const x1=new g1;class ch{constructor(t){this._mesh=new E(x1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,m1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class v1 extends Bo{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Un?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=mr.clone(t.uniforms),this.material=new Un({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ch(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Nu extends Bo{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class y1 extends Bo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class _1{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new st);this._width=n.width,this._height=n.height,e=new yi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new v1(jd),this.copyPass.material.blending=Xi,this.clock=new Wd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Nu!==void 0&&(r instanceof Nu?n=!0:r instanceof y1&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class w1 extends Bo{constructor(t,e,n=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ht}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const M1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ht(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Po extends Bo{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new Ht(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new yi(o,r,{type:qi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new yi(o,r,{type:qi});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new yi(o,r,{type:qi});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),r=Math.round(r/2)}const a=M1;this.highPassUniforms=mr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Un({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new st(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=jd;this.copyUniforms=mr.clone(u.uniforms),this.blendMaterial=new Un({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:qe,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ht,this.oldClearAlpha=1,this.basic=new Xt,this.fsQuad=new ch(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new st(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Po.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Po.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Un({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Un({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Po.BlurDirectionX=new st(1,0);Po.BlurDirectionY=new st(0,1);const b1={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class S1 extends Bo{constructor(){super();const t=b1;this.uniforms=mr.clone(t.uniforms),this.material=new w0({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ch(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ze.getTransfer(this._outputColorSpace)===Xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===od?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===rd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ad?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ol?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ld?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===hd?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===cd&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const lh="our-new-year-island-config-v1";function T1(i,t,e,n){const[s,o,r,a]=n,c=`
  <svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
    <defs>
      <linearGradient id="g${i}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${s}" />
        <stop offset="100%" stop-color="${o}" />
      </linearGradient>
    </defs>
    <rect width="600" height="600" fill="url(#g${i})"/>
    <circle cx="480" cy="110" r="95" fill="${r}" opacity="0.22"/>
    <circle cx="110" cy="490" r="130" fill="${r}" opacity="0.16"/>
    <circle cx="300" cy="240" r="110" fill="rgba(255,255,255,0.14)" stroke="${r}" stroke-width="3" stroke-dasharray="8 8"/>
    <text x="300" y="268" font-size="96" text-anchor="middle">${a}</text>
    <text x="300" y="405" font-family="Georgia, serif" font-size="38" font-weight="bold" fill="#fff8ec" text-anchor="middle">${Bu(t)}</text>
    <text x="300" y="458" font-family="sans-serif" font-size="22" fill="rgba(255,248,236,0.88)" text-anchor="middle">${Bu(e.slice(0,38))}</text>
    <text x="300" y="545" font-family="sans-serif" font-size="16" letter-spacing="4" fill="${r}" text-anchor="middle">MEMORY 0${i+1} · ADD YOUR PHOTO</text>
  </svg>`;return"data:image/svg+xml;utf8,"+encodeURIComponent(c)}function Bu(i){return String(i).replace(/[<>&'"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;","'":"&apos;",'"':"&quot;"})[t])}const ku=[["#1d2671","#c33764","#ffd89b","💫"],["#134e5e","#71b280","#fff0b3","🌙"],["#42275a","#734b6d","#ffc6a8","☕"],["#0f2027","#2c5364","#f7d794","🌊"],["#614385","#516395","#ffcfdf","🎆"],["#3a1c71","#d76d77","#ffaf7b","🌅"],["#232526","#414345","#f5d76e","🎶"],["#1f4037","#99f2c8","#ffeaa7","🌿"],["#4b1248","#f0c27b","#fff6dc","🏮"],["#141e30","#243b55","#f8cdda","💖"]],ei={senderName:"Shubham",recipientName:"My Love",year:2027,subtitle:"The last night of 2026, made just for you",letter:`Every laugh we shared, every late-night talk, every quiet moment where just sitting next to you felt like home — that is my favorite part of 2026.

If I could keep one thing from this year forever, it wouldn't be a place or a date. It would be us.

Thank you for being my safe harbor, my favorite adventure, and the reason midnight feels so bright. Here is to every sunrise waiting for us in 2027.`,finalMessage:`Happy New Year, my love! 🎆

No matter how fast time moves or where 2027 takes us, I promise to keep choosing you — in the loud celebrations, in the quiet chai evenings, and in every ordinary day in between.

Always yours.`,leaveSuggestions:["Our silly fights","Overthinking","The distance","Late replies"],promiseSuggestions:["See each other more","Never sleep angry","One big trip together","Always choose us"],starMemories:["The first time we talked for hours and forgot to check the clock.","That laugh of yours that instantly makes my worst day feel lighter.","Every small random text that made me smile at my phone like an idiot.","Knowing I always have someone in my corner, no matter what.","Right here, right now — stepping into a brand-new year with you."],quizQuestions:[{q:'Who said "I love you" first?',a:"A",b:"B",note:"And it was the best moment ever."},{q:"Who takes longer to get ready?",a:"A",b:"B",note:"Always worth the wait though!"},{q:"Who falls asleep first on late-night calls?",a:"A",b:"B",note:"Still stays on the line anyway."},{q:"Who gets more excited for food?",a:"A",b:"B",note:"Snacks are basically a love language."},{q:"Who misses the other one more?",a:"A",b:"B",note:"Trick question — it’s a tie! 💖"}],wishes:["Endless road trips together","More sleepy Sunday mornings","A thousand more sunsets with you","Laughing till our stomachs hurt","No distance, just warm hugs","Two cups of chai on rainy days","Always being each other’s home","Dancing in the kitchen at 1 AM"],photos:[{title:"City Lights & You",caption:"Watching the moon and fireworks side by side",url:"./photos/photo-01.jpeg"},{title:"Hand in Hand",caption:"My favorite place is holding onto you",url:"./photos/photo-02.jpeg"},{title:"Twinning in Color",caption:"Every look says I’m crazy about you",url:"./photos/photo-03.jpeg"},{title:"Festive Night Glow",caption:"All dressed up, and you still steal the show",url:"./photos/photo-04.jpeg"},{title:"Golden Smiles",caption:"Two hearts shining brighter than the lights",url:"./photos/photo-05.jpeg"},{title:"Lost in Your Arms",caption:"Time stops whenever I hold you this close",url:"./photos/photo-06.jpeg"},{title:"My Safe Place",caption:"Always leaning into you, today and forever",url:"./photos/photo-07.jpg"},{title:"Close Together",caption:"Just us, smiling like nothing else matters",url:"./photos/photo-08.jpg"},{title:"Café Date Vibes",caption:"Head on your shoulder and bag in my hand",url:"./photos/photo-09.jpg"},{title:"Happy New Year 2027",caption:"Starting the new year smiling right beside you",url:"./photos/photo-10.jpg"}],lookA:{shirt:"#1f304f",scarf:"#3b414d",inner:"#8a909b",pants:"#2c323d",boots:"#573b29",laces:"#2d3548",soles:"#2b221c",hair:"#18181c",skin:"#e6b899",glasses:"#1b1d24"},lookB:{shirt:"#6ba6d6",scarf:"#f2ebd9",inner:"#f4f1ea",pants:"#364050",boots:"#9c714c",laces:"#f2ece0",soles:"#2b221c",hair:"#261914",skin:"#f0cab0",glasses:"#ebe2d4"}};function yr(i,t){if(i.url&&i.url.trim())return i.url;const e=ku[t%ku.length];return T1(t,i.title||`Memory ${t+1}`,i.caption||"",e)}function E1(){try{const i=localStorage.getItem(lh);if(!i)return structuredClone(ei);const t=JSON.parse(i),e=new Set(["#246662","#d8bfa8"]),n={...ei.lookA,...t.lookA||{}},s={...ei.lookB,...t.lookB||{}};return e.has(String(n.shirt||"").toLowerCase())&&(n.shirt=ei.lookA.shirt),e.has(String(s.shirt||"").toLowerCase())&&(s.shirt=ei.lookB.shirt),{...structuredClone(ei),...t,lookA:n,lookB:s,photos:ei.photos.map((o,r)=>{var c;const a=(c=t.photos)==null?void 0:c[r];return a&&a.url&&a.url.trim()?{...o,...a}:{...o}}),starMemories:ei.starMemories.map((o,r)=>{var a;return((a=t.starMemories)==null?void 0:a[r])??o}),quizQuestions:Array.isArray(t.quizQuestions)&&t.quizQuestions.length?t.quizQuestions:structuredClone(ei.quizQuestions)}}catch{return structuredClone(ei)}}function A1(i){try{return localStorage.setItem(lh,JSON.stringify(i)),!0}catch{return!1}}function C1(){try{localStorage.removeItem(lh)}catch{}return structuredClone(ei)}const R1=32;function Si(i){return R1+Math.sin(i*3+.4)*1.15+Math.cos(i*5-.7)*.7}const S={start:[0,0,28.6],gate:[0,0,24.4],clock:[0,0,0],balloon:[-19.2,0,-8.4],dance:[-19.6,0,6],tea:[-5.4,0,-18.8],booth:[6.2,0,-18.8],lanterns:[-15.6,0,-21.8],bonfire:[18,0,14.2],fireworks:[-21.2,0,16.4],circles:[-10.5,0,15.5],sky:[14.2,0,-4],quiz:[20.6,0,-8.6],pierStart:[29.5,0,0],letter:[39.5,0,-1.05],sunriseBench:[42.2,0,0],boat:[26.5,0,16.5]},hh=[[-7.8,0,15.4],[-21.6,0,-1.4],[7.4,0,-12.4],[21.2,0,3.8],[-3.8,0,-22.8]],uh=[{pos:[-3.25,0,20.2],yaw:.58,zone:"Memory Lane"},{pos:[3.35,0,16],yaw:-.58,zone:"Memory Lane"},{pos:[-3.25,0,11.8],yaw:.5,zone:"Memory Lane"},{pos:[-16.4,0,-10.8],yaw:.7,zone:"Balloon Banner"},{pos:[.4,0,-19.2],yaw:0,zone:"Photo Booth"},{pos:[-19.8,0,-17.4],yaw:.92,zone:"Lantern Beach"},{pos:[31.8,0,-2.1],yaw:0,zone:"Sunrise Pier"},{pos:[15.4,0,18.2],yaw:-2.4,zone:"Bonfire Beach"},{pos:[-23.2,0,13.6],yaw:2.22,zone:"Fireworks Corner"},{pos:[-14,0,10.6],yaw:-.92,zone:"Dance Floor"}],P1=[[0,0,3.16],[-19.2,-8.4,1.85],[-5.4,-18.8,1.65],[6.2,-18.8,1.95],[18,14.2,1.55],[20.6,-8.6,1.45],[14.2,-4,1.35],[-20.32,17.51,.58],[-21.37,16.18,1.22],[-21.65,2.28,.52],[-17.55,2.28,.52],[-15.6,-21.8,1.4],[39.5,-1.05,.72]],Jd=[{id:"clock",x:0,z:0,icon:"🕛",label:"Clock Tower"},{id:"gate",x:S.gate[0],z:S.gate[2],icon:"🎀",label:"Entrance Gate"},{id:"balloon",x:S.balloon[0],z:S.balloon[2],icon:"🎈",label:"Hot-Air Balloon"},{id:"dance",x:S.dance[0],z:S.dance[2],icon:"💃",label:"Dance Floor"},{id:"tea",x:S.tea[0],z:S.tea[2],icon:"☕",label:"Chai Corner"},{id:"booth",x:S.booth[0],z:S.booth[2],icon:"📸",label:"Photo Booth"},{id:"lanterns",x:S.lanterns[0],z:S.lanterns[2],icon:"🏮",label:"Lantern Beach"},{id:"letter",x:36,z:0,icon:"💌",label:"Sunrise Pier"},{id:"bonfire",x:S.bonfire[0],z:S.bonfire[2],icon:"🔥",label:"Farewell Fire"},{id:"fireworks",x:S.fireworks[0],z:S.fireworks[2],icon:"🎆",label:"Fireworks Beach"},{id:"circles",x:S.circles[0],z:S.circles[2],icon:"✨",label:"Two Lights"},{id:"sky",x:S.sky[0],z:S.sky[2],icon:"✍️",label:"Sky Desk"},{id:"quiz",x:S.quiz[0],z:S.quiz[2],icon:"❓",label:"You or Me?"},{id:"boat",x:S.boat[0],z:S.boat[2],icon:"⛵",label:"Little Boat"}],po=[{pos:[-3.9,2.35,8.8],to:[-2.7,2.85,7.6],look:[0,5.75,0],ms:2800,title:"",mood:"tower"},{pos:[S.balloon[0]+6.4,2.55,S.balloon[2]+5.8],to:[S.balloon[0]+5.3,2.9,S.balloon[2]+5.1],look:[S.balloon[0],5.3,S.balloon[2]],ms:2400,title:"The Midnight Balloon",mood:"balloon"},{pos:[S.bonfire[0]-4.4,2.1,S.bonfire[2]-3.4],to:[S.bonfire[0]-3.8,1.9,S.bonfire[2]-2.9],look:[S.bonfire[0],1.15,S.bonfire[2]],ms:2400,title:"The Farewell Fire",mood:"fire"},{pos:[26.6,2.45,0],to:[30,2.15,0],look:[43,1.05,0],ms:2800,title:"The Sunrise Pier",mood:"pier"},{pos:[0,1.15,S.start[2]-2.45],to:[0,1.1,S.start[2]-2.05],look:[0,.72,S.start[2]],ms:2400,title:"",mood:"portrait",snap:!0},{pos:[0,2.95,S.start[2]+4.8],to:[0,2.5,S.start[2]+3.2],look:[0,1.65,22],ms:2400,title:"",mood:"entrance",snap:!0}];function Kd(i){return[{id:"gate",icon:"🎀",label:"Enter the island",target:S.gate,thought:"What’s through the gate?",dialogue:[{who:"A",text:`It’s the last night of ${i.year-1}, ${i.recipientName}. I saved it for us.`},{who:"B",text:"A whole island? Just for the two of us?"},{who:"A",text:"Just us. Come, it all begins through that gate."}]},{id:"lane",icon:"🖼️",label:"Look back at us",target:uh[0].pos,thought:"Are those our photos?",dialogue:[{who:"A",text:"Before the new year, one last look at our memories."}]},{id:"stars",icon:"⭐",label:"Find fallen stars",target:hh[0],thought:"Something is glowing over there…",dialogue:[{who:"B",text:"Wait… why has the big clock stopped?"},{who:"A",text:"Its five stars fell all over the island. No stars, no midnight."},{who:"B",text:"Then let’s find them together!"}]},{id:"clock",icon:"🕛",label:"Wake the clock",target:S.clock,thought:"The clock needs its stars!",dialogue:[{who:"B",text:"We found all five! Back to the clock tower!"}]},{id:"leave",icon:"🔥",label:"Let something go",target:S.bonfire,thought:"Is that a bonfire?",dialogue:[{who:"B",text:"It’s ticking again! What do we do until midnight?"},{who:"A",text:"There’s a fire on the beach. Let’s burn what we don’t want to carry with us."}]},{id:"letter",icon:"💌",label:"Letter on the pier",target:S.letter,thought:"Something’s waiting on the pier…",dialogue:[{who:"A",text:"I left something for you, out on the pier. Above the water."}]},{id:"wish",icon:"🏮",label:`Promise for ${i.year}`,target:S.lanterns,thought:"Look, floating lanterns!",dialogue:[{who:"B",text:"Now it’s my turn. Come to the lantern beach, let’s make a promise."}]},{id:"midnight",icon:"🎆",label:"Meet midnight",target:S.clock,thought:"It’s almost midnight!",dialogue:[{who:"A",text:"Look at the clock! It’s almost time."},{who:"B",text:"Quick, back to the tower!"}]},{id:"dawn",icon:"🌅",label:"Watch the first sunrise",target:S.sunriseBench,thought:"Shall we watch the sunrise on the pier?",dialogue:[{who:"B",text:"Come sit with me at the end of the pier…"}]}]}const Pl=[{id:"x-balloon",icon:"🎈",label:"Fly the hot-air balloon"},{id:"x-boat",icon:"⛵",label:"Sail the bay in the little boat"},{id:"x-dance",icon:"💃",label:"Dance together on the dance floor"},{id:"x-chai",icon:"☕",label:"Have two glasses of chai"},{id:"x-booth",icon:"📸",label:"Take a photo at the 2027 booth"},{id:"x-bonfire",icon:"🔥",label:"Sit together by the bonfire"},{id:"x-firework",icon:"🎆",label:"Light fireworks on the beach"},{id:"x-circles",icon:"✨",label:"Stand together in the two lights"},{id:"x-quiz",icon:"❓",label:'Play "You or Me?" quiz'},{id:"x-sky",icon:"✍️",label:"Write a message in the sky"},{id:"x-carry",icon:"🤗",label:"Carry your partner around"}];function Cr(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Qd(){const[i,t]=Cr(128,128),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(255, 252, 235, 1)"),e.addColorStop(.18,"rgba(255, 230, 170, 0.82)"),e.addColorStop(.45,"rgba(255, 196, 110, 0.28)"),e.addColorStop(1,"rgba(255, 170, 80, 0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new en(i)}function L1(){const[i,t]=Cr(1024,1024),e=512,n=512;t.fillStyle="#eadbc0",t.fillRect(0,0,1024,1024);for(let r=0;r<650;r++)t.fillStyle=r%2===0?"rgba(255,250,235,0.22)":"rgba(186,162,126,0.14)",t.beginPath(),t.ellipse(Math.random()*1024,Math.random()*1024,14+Math.random()*34,5+Math.random()*10,Math.random()*Math.PI,0,Math.PI*2),t.fill();const s=t.createRadialGradient(e,n,110,e,n,368);s.addColorStop(0,"rgba(98, 146, 82, 1.0)"),s.addColorStop(.64,"rgba(88, 134, 74, 0.96)"),s.addColorStop(.82,"rgba(124, 152, 98, 0.56)"),s.addColorStop(.94,"rgba(206, 198, 154, 0.14)"),s.addColorStop(1,"rgba(234, 219, 192, 0.0)"),t.fillStyle=s,t.fillRect(0,0,1024,1024);for(let r=0;r<480;r++){const a=Math.random()*Math.PI*2,c=Math.random()*292,l=e+Math.cos(a)*c,u=n+Math.sin(a)*c;t.fillStyle=r%3===0?"rgba(128, 174, 96, 0.22)":r%3===1?"rgba(68, 108, 60, 0.16)":"rgba(162, 186, 112, 0.14)",t.beginPath(),t.arc(l,u,16+Math.random()*44,0,Math.PI*2),t.fill()}const o=new en(i);return o.colorSpace=He,o}function I1(i=1.15,t=3.8){const[e,n]=Cr(512,512);n.fillStyle="#a89e8c",n.fillRect(0,0,512,512);const s=["#e8e0cf","#ded4c0","#f0e9da","#d4cab5","#e4dbca"],o=8,r=512/o;for(let c=0;c<o;c++){let l=c%2*-42;for(;l<512;){const u=68+(c*23+Math.floor(Math.abs(l)))%42,h=6,d=(c*13+l)%5-2;n.fillStyle="rgba(72, 66, 56, 0.24)",n.beginPath(),n.roundRect(l+h,c*r+h+2+d,u-h*2,r-h*2,18),n.fill(),n.fillStyle=s[Math.abs(Math.floor(l+c*3))%s.length],n.beginPath(),n.roundRect(l+h,c*r+h+d,u-h*2,r-h*2,18),n.fill(),l+=u}}const a=new en(e);return a.wrapS=a.wrapT=bo,a.repeat.set(i,t),a.colorSpace=He,a}function D1(i="#a57f58",t="#694d32",e=8){const[n,s]=Cr(512,512);s.fillStyle=i,s.fillRect(0,0,512,512);const o=512/e;for(let a=0;a<e;a++){const c=(a%3-1)*8;s.fillStyle=`rgba(${c>0?255:0},${c>0?235:0},${c>0?200:0},${Math.abs(c)/140})`,s.fillRect(0,a*o,512,o);for(let l=0;l<14;l++)s.fillStyle=l%2===0?"rgba(60,40,20,0.08)":"rgba(255,240,210,0.06)",s.fillRect(0,a*o+Math.random()*o,512,2+Math.random()*3);s.fillStyle=t,s.fillRect(0,a*o,512,4)}const r=new en(n);return r.wrapS=r.wrapT=bo,r.colorSpace=He,r}function tf(i="#cd6888"){const[t,e]=Cr(256,256);e.fillStyle=i,e.fillRect(0,0,256,256);for(let s=0;s<256;s+=12){e.fillStyle="rgba(255,255,255,0.14)",e.fillRect(s,0,5,256),e.fillStyle="rgba(0,0,0,0.13)",e.fillRect(s+6,0,4,256);for(let o=0;o<256;o+=14)e.strokeStyle="rgba(255,255,255,0.18)",e.lineWidth=2,e.beginPath(),e.moveTo(s+1,o),e.lineTo(s+5,o+7),e.lineTo(s+9,o),e.stroke()}const n=new en(t);return n.wrapS=n.wrapT=bo,n.repeat.set(3,2),n.colorSpace=He,n}function U1(i=.34,t){const e=new Ro;for(let s=0;s<10;s++){const o=s%2===0?i:i*.44,r=s/10*Math.PI*2+Math.PI/2;s===0?e.moveTo(Math.cos(r)*o,Math.sin(r)*o):e.lineTo(Math.cos(r)*o,Math.sin(r)*o)}e.closePath();const n=new gs(e,{depth:.08,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2});return n.center(),new E(n,t)}function N1(i,t,e){const n=new en(i);n.colorSpace=He;const s=new Xt({map:n,transparent:!0}),o=new Jt,r=new E(new Mn(t,e),s),a=new E(new Mn(t,e),s);return a.rotation.y=Math.PI,a.position.z=-.02,o.add(r,a),{group:o,tex:n}}function B1(){const i=new Mn(1.18,3.85,2,10),t=i.attributes.position;for(let e=0;e<t.count;e++){const n=t.getX(e),s=Math.max(0,t.getY(e)+1.925),o=Math.max(0,Math.min(1,s/3.85)),r=Math.sin(Math.pow(o,.58)*Math.PI)*1.15;t.setX(e,n*r),t.setZ(e,-Math.pow(o,1.18)*3.15-Math.abs(n)*.16),t.setY(e,Math.sin(o*Math.PI*.68)*.58-Math.pow(o,2.3)*.92)}return i.computeVertexNormals(),i}function k1(i,t,e=10){const n=document.createElement("canvas");n.width=256,n.height=128;const s=n.getContext("2d"),o=256/e;for(let a=0;a<e;a++)s.fillStyle=a%2===0?i:t,s.fillRect(a*o,0,o,128);const r=new en(n);return r.colorSpace=He,r}function F1(i,t,e,n,s){const o=new Jt;o.position.set(n,0,s);const r=new X({color:t,roughness:.62,transparent:!0,opacity:1}),a=new Xt({color:e,transparent:!0,opacity:1}),c=new E(new Et(.16,.24,.18,10),r);c.position.y=.09;const l=new E(new Et(.056,.09,2.38,10),r);l.position.y=1.28,l.castShadow=!0;const u=new E(new Et(.115,.072,.14,10),r);u.position.y=2.45;const h=new E(new se(.25,16,14),a);h.position.y=2.68,o.add(c,l,u,h);const d=i(o,0,2.68,0,1.65,16770218,.34);return o.userData.occluder={kind:"fade",x:n,z:s,radius:.85,topY:3.1,mats:[{mat:r,base:1},{mat:a,base:1},{mat:d.material,base:.34}]},o}function z1(i,t){const e=Qd(),n={water:null,waterMat:null,skyMat:null,stars:null,cityLights:null,moon:null,mountains:null,sun:null,ambientLight:null,moonLight:null,islandMat:null,clockHandHour:null,clockHandMin:null,clockHandHours:[],clockHandMins:[],clockBall:null,clockBallLight:null,clockStarMats:[],clockStarMeshes:[],clockStarHalos:[],clockStarLight:null,towerPole:null,towerApex:null,towerApexHalo:null,photoHeartGroup:null,photoHeartBaseY:7.8,yearSignMesh:null,yearSignTex:null,palmCrowns:[],shimmerHalos:[],occluders:[],glowTex:e,rebuildMosaic:null,spawnPhotoHeart:null,setYearSign:null,setGateYearSign:null,lightClockStars:null},s=(B,$,nt,pt,Mt=1,Ct=16769960,jt=.32)=>{const Qt=new An(new wn({map:e,color:Ct,transparent:!0,opacity:jt,depthWrite:!1,blending:qe}));return Qt.position.set($,nt,pt),Qt.scale.set(Mt,Mt,1),B.add(Qt),n.shimmerHalos.push({sprite:Qt,base:jt,phase:Math.random()*Math.PI*2}),Qt},o=new se(360,36,24),r=new Un({side:Bn,depthWrite:!1,uniforms:{uTop:{value:new Ht("#121938")},uMid:{value:new Ht("#1b2652")},uHorizon:{value:new Ht("#2a3a6d")}},vertexShader:"varying vec3 vPos; void main() { vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHorizon; varying vec3 vPos;
      void main() {
        float h = normalize(vPos).y;
        vec3 col = mix(uHorizon, uMid, smoothstep(-0.04, 0.22, h));
        col = mix(col, uTop, smoothstep(0.20, 0.72, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `});i.add(new E(o,r)),n.skyMat=r;const a=2400,c=new Float32Array(a*3);for(let B=0;B<a;B++){const $=Math.random()*Math.PI*2,nt=Math.acos(Math.random()*.88+.06),pt=215;c[B*3]=pt*Math.sin(nt)*Math.cos($),c[B*3+1]=pt*Math.cos(nt),c[B*3+2]=pt*Math.sin(nt)*Math.sin($)}const l=new Ne;l.setAttribute("position",new Ge(c,3)),n.stars=new ti(l,new Yn({color:16775920,size:.68,transparent:!0,opacity:.92,fog:!1})),i.add(n.stars);const u=new Float32Array(540);for(let B=0;B<180;B++){const $=Math.random()*Math.PI*2,nt=152+Math.random()*18;u[B*3]=Math.cos($)*nt,u[B*3+1]=.2+Math.random()*.9,u[B*3+2]=Math.sin($)*nt}const h=new Ne;h.setAttribute("position",new Ge(u,3)),n.cityLights=new ti(h,new Yn({color:16772024,size:.42,transparent:!0,opacity:.55,fog:!1})),i.add(n.cityLights);const d=96,f=new Et(180,180,1,d,1,!0),p=f.attributes.position;for(let B=0;B<p.count;B++){const $=p.getX(B),nt=p.getY(B),pt=p.getZ(B);if(nt>0){const Mt=Math.atan2(pt,$),Ct=3.2+Math.max(0,Math.sin(Mt*3+.5)*4.8+Math.cos(Mt*5-1.1)*3.1+Math.sin(Mt*8+2)*1.6);p.setY(B,Ct)}else p.setY(B,-1.5)}f.computeVertexNormals();const x=new Xt({color:1581638,side:Bn,transparent:!0,opacity:.45,fog:!0});n.mountains=new E(f,x),i.add(n.mountains);const g=new Jt;g.position.set(44,27,-98);const m=new An(new wn({map:e,color:16773848,transparent:!0,opacity:.3,depthWrite:!1,blending:qe,fog:!1}));m.scale.set(18,18,1),g.add(m);const _=document.createElement("canvas");_.width=256,_.height=256;const y=_.getContext("2d");y.fillStyle="#fff9ec",y.beginPath(),y.arc(128,128,72,0,Math.PI*2),y.fill(),y.globalCompositeOperation="destination-out",y.beginPath(),y.arc(162,106,62,0,Math.PI*2),y.fill();const v=new An(new wn({map:new en(_),transparent:!0,depthWrite:!1,fog:!1}));v.scale.set(7.8,7.8,1),g.add(v),i.add(g),n.moon=g;const I=new Jt;I.add(new E(new se(9.6,28,28),new Xt({color:16776694}))),s(I,0,0,0,36,16772048,.48),I.position.set(148,-16,0),i.add(I),n.sun=I;const R=new A0(12110064,5930570,1.58);i.add(R),n.ambientLight=R;const L=new P0(16773852,1.28);L.position.set(22,34,16),L.castShadow=!0,L.shadow.mapSize.set(2048,2048),L.shadow.camera.near=6,L.shadow.camera.far=145;const U=50;L.shadow.camera.left=-U,L.shadow.camera.right=U,L.shadow.camera.top=U,L.shadow.camera.bottom=-U,L.shadow.bias=-6e-4,L.shadow.radius=4.2,i.add(L),n.moonLight=L;const T=(B,$,nt,pt,Mt)=>{const Ct=new ps(16764808,pt,Mt,1.7);Ct.position.set(B,$,nt),i.add(Ct)};T(0,5.2,4.5,1.9,24),T(0,3.8,15,1.4,16),T(0,3.8,22.8,1.3,16),T(S.balloon[0],3.5,S.balloon[2],1.2,14),T(S.tea[0],2.5,S.tea[2]+.8,1.4,14),T(S.booth[0],2.6,S.booth[2]+.8,1.5,14),T(S.lanterns[0],2.2,S.lanterns[2],1.6,14);const w=new Mn(480,480,64,64);w.rotateX(-Math.PI/2);const N=new Un({uniforms:{uTime:{value:0},uDeep:{value:new Ht("#0c1e4a")},uShallow:{value:new Ht("#1e6a82")},uFoam:{value:new Ht("#e0f4ff")},uHorizonFade:{value:new Ht("#2a3a6d")},uLightDir:{value:new P(.55,.28,-.78).normalize()},uSunColor:{value:new Ht("#e8f1ff")}},vertexShader:`
      uniform float uTime; varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        wp.y += sin(wp.x * 0.16 + uTime * 0.85) * 0.08 + cos(wp.z * 0.15 + uTime * 0.72) * 0.07;
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime; uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uFoam;
      uniform vec3 uHorizonFade; uniform vec3 uLightDir; uniform vec3 uSunColor; varying vec3 vWorldPos;
      void main() {
        float dist = max(length(vWorldPos.xz), 0.001);
        float angW = atan(vWorldPos.z, abs(vWorldPos.x) < 0.0001 ? 0.0001 : vWorldPos.x);
        float coastR = 32.4 + sin(angW * 3.0 + 0.4) * 1.15 + cos(angW * 5.0 - 0.7) * 0.7;
        // Soft coastal turquoise-cobalt shallow band matching 0.mp4 (0:11-0:15!)
        float shore = 1.0 - smoothstep(coastR - 0.5, coastR + 7.2, dist);
        vec3 col = mix(uDeep, uShallow, shore * 0.72);

        float w1 = sin(vWorldPos.x * 0.42 + uTime * 0.95 + sin(vWorldPos.z * 0.28) * 1.4);
        float w2 = cos(vWorldPos.z * 0.48 - uTime * 0.8 + cos(vWorldPos.x * 0.34) * 1.2);
        float w3 = sin((vWorldPos.x + vWorldPos.z) * 0.75 + uTime * 1.35) * 0.5;
        vec3 N = normalize(vec3((w1 + w3) * 0.048, 1.0, (w2 - w3) * 0.048));

        // Dual crisp white animated shoreline foam bands (wet-sand edge + trailing wave crest matching 0d5da545 & e4385bc6!)
        float waveAng = angW;
        float foam1Wave = abs(dist - (coastR + 0.42 + sin(uTime * 1.15 + waveAng * 4.0) * 0.14));
        float foam1 = smoothstep(0.46, 0.08, foam1Wave);
        float foam2Wave = abs(dist - (coastR + 2.35 + sin(uTime * 0.92 + waveAng * 3.0 + 1.2) * 0.35));
        float foam2 = smoothstep(0.24, 0.04, foam2Wave) * 0.56;
        // Soft wet-sand darkening right along dry-to-surf edge
        float wetBand = smoothstep(coastR - 0.1, coastR + 0.65, dist) * (1.0 - smoothstep(coastR + 0.65, coastR + 1.5, dist));
        col = mix(col, vec3(0.48, 0.52, 0.54), wetBand * 0.26);
        col = mix(col, uFoam, max(foam1 * 0.78, foam2));

        // Animated silver-white moonlight specular shimmer patch on right side of water!
        vec3 viewDiff = cameraPosition - vWorldPos;
        vec3 V = length(viewDiff) > 0.001 ? normalize(viewDiff) : vec3(0.0, 1.0, 0.0);
        vec3 hSum = uLightDir + V;
        vec3 H = length(hSum) > 0.001 ? normalize(hSum) : vec3(0.0, 1.0, 0.0);
        float spec = pow(max(dot(N, H), 0.0001), 34.0);
        float rightPatch = smoothstep(14.0, 56.0, vWorldPos.x) * smoothstep(105.0, 34.0, length(vWorldPos.xz - vec2(50.0, -10.0)));
        float ripple = 0.65 + 0.35 * sin(vWorldPos.z * 1.8 - uTime * 2.6 + sin(vWorldPos.x * 0.9) * 2.0);
        col += uSunColor * (spec * 0.42 + rightPatch * ripple * 0.12);

        // Soft horizon mist blend (transitions smoothly to pink-peach at sunrise!)
        float fade = smoothstep(70.0, 220.0, dist);
        col = mix(col, uHorizonFade, fade * 0.72);
        gl_FragColor = vec4(clamp(col, 0.0, 3.0), 1.0);
      }
    `}),V=new E(w,N);V.position.y=-.35,i.add(V),n.water=V,n.waterMat=N;const W=new Ro,j=96,at=35.6;for(let B=0;B<=j;B++){const $=B/j*Math.PI*2,nt=Si($)*1.02;B===0?W.moveTo(Math.cos($)*nt,Math.sin($)*nt):W.lineTo(Math.cos($)*nt,Math.sin($)*nt)}const Z=new gs(W,{depth:.95,bevelEnabled:!0,bevelThickness:.24,bevelSize:.45,bevelSegments:4});Z.rotateX(Math.PI/2);const gt=Z.attributes.uv,Q=Z.attributes.position;for(let B=0;B<Q.count;B++)gt.setXY(B,Q.getX(B)/(at*2)+.5,Q.getZ(B)/(at*2)+.5);const bt=new X({map:L1(),color:16777215,roughness:.95}),Rt=new E(Z,bt);Rt.position.y=-.24,Rt.receiveShadow=!0,i.add(Rt),n.islandMat=bt;const St=new E(new Et(8.35,8.6,.08,64),new X({color:15657439,roughness:.88}));St.position.y=.025,St.receiveShadow=!0,i.add(St);const he=new X({color:14209734,roughness:.9}),te=new E(new ui(4.48,4.56,72),he);te.rotation.x=-Math.PI/2,te.position.y=.071,i.add(te);const ot=new X({color:5736096,roughness:.72}),wt=new X({color:6394026,roughness:.72}),Ut=new E(new ui(7.08,7.18,72),he);Ut.rotation.x=-Math.PI/2,Ut.position.y=.071,i.add(Ut);const xt=40;for(let B=0;B<xt;B++){const $=B/xt*Math.PI*2,nt=new E(new ui(6.28,7.08,2,1,$+.014,Math.PI*2/xt-.028),B%2===0?ot:wt);nt.rotation.x=-Math.PI/2,nt.position.y=.073,i.add(nt)}const Yt=I1(1.35,3.6),Me=new X({map:Yt,color:16051680,roughness:.88,side:ln}),kt=(B,$=2,nt=2)=>{const pt=new ds(B.map(([pe,Fe])=>new P(pe,.056,Fe))),Mt=64,Ct=[],jt=[],Qt=[],ne=pt.getLength();for(let pe=0;pe<=Mt;pe++){const Fe=pe/Mt,le=pt.getPoint(Fe),fn=pt.getTangent(Fe),Pe=new P(-fn.z,0,fn.x).normalize(),Fn=1+Math.pow(Math.abs(Fe*2-1),3)*.14,gn=we.lerp($,nt,Fe)*.5*Fn,Vn=Math.sin(Fe*Math.PI),Jn=(Math.sin(Fe*ne*1.15)*.16+Math.sin(Fe*ne*.55+1.1)*.09)*Vn,Ms=(Math.sin(Fe*ne*1.15+2.2)*.16+Math.cos(Fe*ne*.62)*.09)*Vn,bs=gn+Jn,es=gn+Ms;if(Ct.push(le.x-Pe.x*bs,le.y,le.z-Pe.z*bs),Ct.push(le.x+Pe.x*es,le.y,le.z+Pe.z*es),jt.push(0,Fe*(ne/4.2)),jt.push(1,Fe*(ne/4.2)),pe<Mt){const ns=pe*2;Qt.push(ns,ns+1,ns+2,ns+1,ns+3,ns+2)}}const ye=new Ne;ye.setAttribute("position",new Te(Ct,3)),ye.setAttribute("uv",new Te(jt,2)),ye.setIndex(Qt),ye.computeVertexNormals();const ke=new E(ye,Me);ke.receiveShadow=!0,i.add(ke)};kt([[0,6.8],[.52,12.6],[-.46,19.6],[0,26.8]],3.55,3.75),kt([[0,-6.8],[-3.2,-10.8],[-4.8,-14],[S.tea[0],S.tea[2]+2.55]],2.75,2.5),kt([[0,-6.8],[3.2,-10.8],[4.8,-14],[S.booth[0],S.booth[2]+2.55]],2.75,2.5),kt([[S.tea[0]-.8,S.tea[2]+2.55],[-1.8,-15.4],[3.2,-15.9],[S.booth[0]+.6,S.booth[2]+2.55]],2.4,2.4),kt([[-6.8,.2],[-11.8,-.8],[-15.2,-4.8],[S.balloon[0],S.balloon[2]]],2.8,2.5),kt([[-6.8,1.8],[-11.8,5.6],[-15.6,3.8],[S.dance[0],S.dance[2]]],2.85,2.6),kt([[6.8,0],[13.8,1.8],[21.6,-1.2],[S.pierStart[0],S.pierStart[2]]],3.05,2.85),kt([[6.2,3.6],[10.6,9.6],[14.2,10.2],[S.bonfire[0]-2.3,S.bonfire[2]-1.9]],2.65,2.5),kt([[-5.2,5.6],[-10.6,12.8],[-16.6,12.4],[S.fireworks[0],S.fireworks[2]]],2.55,2.45),kt([[6.2,-2.8],[10.6,-6.8],[16,-8.4],[S.quiz[0]-1.2,S.quiz[2]+1.8]],2.5,2.4),kt([[S.bonfire[0]-2.3,S.bonfire[2]-1.9],[18.8,10.2],[22.4,13],[S.boat[0]-2.6,S.boat[2]-1.6]],2.35,2.25),kt([[S.tea[0]-1.2,S.tea[2]+2.55],[-11.2,-16.8],[S.lanterns[0]+.6,S.lanterns[2]+2.4]],2.1,2);const Ce=new Xt({color:16772288}),ht=new Xt({color:16775920}),tt=new X({color:3093572,roughness:.65}),D=new Xt({color:2830398}),Zt=new se(.056,12,10),dt=new Et(.022,.028,.058,6),Nt=new Et(.008,.008,.08,4),J=(B,$,nt=.68,pt=5,Mt=.34)=>{const Ct=[];for(let Qt=0;Qt<=12;Qt++){const ne=Qt/12,ye=new P().lerpVectors(B,$,ne);ye.y-=Math.sin(ne*Math.PI)*nt,Ct.push(ye)}const jt=new ds(Ct);i.add(new E(new Ci(jt,14,.011,4,!1),D));for(let Qt=1;Qt<pt;Qt++){const ne=jt.getPoint(Qt/pt),ye=new E(Nt,D);ye.position.set(ne.x,ne.y-.04,ne.z);const ke=new E(dt,tt);ke.position.set(ne.x,ne.y-.095,ne.z);const pe=new E(Zt,Qt%2===0?Ce:ht);pe.position.set(ne.x,ne.y-.165,ne.z),pe.scale.set(.92,1.24,.92),i.add(ye,ke,pe),Mt>0&&s(i,ne.x,ne.y-.165,ne.z,Mt,16765562,.24)}},ut=new X({color:15591647,roughness:.64}),ft=new X({color:3829624,roughness:.6}),C=new X({color:14333020,roughness:.34,metalness:.56}),b=(B,$,nt=4.25)=>{const pt=new E(new Et(.06,.082,nt,10),ut);pt.position.set(B,nt/2,$),pt.castShadow=!0;const Mt=new E(new Et(.2,.26,.22,6),ft);Mt.position.set(B,.11,$);const Ct=new E(new se(.125,10,10),C);Ct.position.set(B,nt+.04,$),i.add(pt,Mt,Ct)},F=[23,15,7.2];F.forEach(B=>{b(-3.65,B,4.35),b(3.65,B,4.35),J(new P(-3.65,4.12,B),new P(3.65,4.12,B),.72,6,.38)});for(let B=0;B<F.length-1;B++)J(new P(-3.65,4.12,F[B]),new P(-3.65,4.12,F[B+1]),.48,4,.3),J(new P(3.65,4.12,F[B]),new P(3.65,4.12,F[B+1]),.48,4,.3);const K=[];[.42,1.18,2.02,2.72,3.85,5.65].forEach((B,$)=>{const nt=Math.cos(B)*8,pt=Math.sin(B)*8;b(nt,pt,4.3),K.push(new P(nt,4.1,pt)),J(new P(nt,4.1,pt),new P(Math.cos(B)*2.1,3.75,Math.sin(B)*2.1),.66,4,.34)});for(let B=0;B<K.length;B++)J(K[B],K[(B+1)%K.length],.6,5,.32);const rt=new X({color:8018238,roughness:.86}),it=new X({color:4930348,roughness:.95}),Gt=[16746664,16766566,8308991,15902463,16752494,16775402];[[-13.6,1.4],[13.2,5],[-12.2,-9.8],[16,-12.6],[0,-14.2],[9.4,-12.2],[15.2,4.4]].forEach(([B,$],nt)=>{const pt=new Jt;pt.position.set(B,0,$),pt.add(new E(new Et(.95,1.04,.24,14),rt).translateY(.12)),pt.add(new E(new Et(.84,.84,.06,14),it).translateY(.24));for(let Mt=0;Mt<9;Mt++){const Ct=Mt/9*Math.PI*2+nt*.4,jt=Mt%2===0?.52:.25;pt.add(new E(new se(.14,8,8),new X({color:5216843,roughness:.82})).translateX(Math.cos(Ct)*jt).translateY(.32).translateZ(Math.sin(Ct)*jt)),pt.add(new E(new se(.095,8,8),new Xt({color:Gt[(nt+Mt)%Gt.length]})).translateX(Math.cos(Ct)*jt).translateY(.42).translateZ(Math.sin(Ct)*jt))}i.add(pt)});const Pt=[15227504,4167828,15911262,9137860,16752322],Ft=new X({color:16774612,roughness:.4,metalness:.3});[[-2.55,2.4],[2.55,2.4]].forEach(([B,$],nt)=>{for(let pt=0;pt<2;pt++){const Mt=pt===0?.44:.32,Ct=new E(new lt(Mt,Mt,Mt),new X({color:Pt[(nt+pt*2)%Pt.length],roughness:.5}));Ct.position.set(B+pt*.36,Mt/2,$+(pt?.22:-.1)),Ct.rotation.y=(nt+pt)*.45,Ct.castShadow=!0,Ct.add(new E(new lt(Mt+.02,.06,.08),Ft).translateY(Mt/2-.02)),Ct.add(new E(new lt(.08,.06,Mt+.02),Ft).translateY(Mt/2-.02)),i.add(Ct)}}),[[-4.3,25.8],[4.3,25.8],[-4.4,17.8],[4.4,17.8],[-4.4,11.8],[4.4,11.8],[-12.2,1.4],[-11,-7.8],[9.4,-16.8],[-2.2,-19.2],[23.8,-2.5],[23.8,2.5],[13.8,8.2],[13,16.4],[-11.8,-14.6],[17.6,-11.8],[-16.6,12.8]].forEach(([B,$])=>{const nt=F1(s,3488847,16774880,B,$);i.add(nt),n.occluders.push(nt.userData.occluder)});const Kt=new Jt,_t=new X({color:15854818,roughness:.76}),$t=new X({color:14081508,roughness:.88}),oe=new X({color:2251360,roughness:.6}),ce=new E(new Et(2.96,3.16,.24,8),$t);ce.position.y=.12,ce.rotation.y=Math.PI/8,ce.receiveShadow=!0;const Vt=new E(new Et(2.6,2.76,.24,8),$t);Vt.position.y=.36,Vt.rotation.y=Math.PI/8,Vt.receiveShadow=!0;const be=new E(new lt(3.28,.42,3.28),oe);be.position.y=.68;const fe=new E(new lt(3.38,.12,3.38),C);fe.position.y=.94,Kt.add(ce,Vt,be,fe);const Le=new E(new Et(1.88,2.28,3,4),_t);Le.position.y=2.42,Le.rotation.y=Math.PI/4,Le.castShadow=!0,Le.receiveShadow=!0,Kt.add(Le);const z=Math.atan2(.4*Math.SQRT1_2,3),Tt=new Ro;Tt.moveTo(-.5,0),Tt.lineTo(.5,0),Tt.lineTo(.5,.88),Tt.absarc(0,.88,.5,0,Math.PI,!1),Tt.closePath();const et=new Jt;et.position.set(0,1,1.61),et.rotation.x=-z;const ct=new E(new gs(Tt,{depth:.05,bevelEnabled:!1}),new X({color:13222066,roughness:.86}));ct.scale.set(1.08,1.05,1),ct.position.set(0,-.02,-.02);const Bt=new E(new gs(Tt,{depth:.06,bevelEnabled:!1}),new X({color:6439466,roughness:.82}));Bt.position.set(0,0,.01);const Lt=new E(new se(.055,10,10),C);Lt.position.set(.32,.62,.09),et.add(ct,Bt,Lt),Kt.add(et);const ue=new Xt({color:16773320});for(const[B,$,nt]of[[1.47,0,Math.PI/2],[-1.47,0,-Math.PI/2],[0,-1.47,Math.PI]]){const pt=new Jt;pt.position.set(B,2.52,$),pt.rotation.y=nt;const Mt=new E(new Mn(.46,.82),ue);Mt.rotation.x=-z,pt.add(Mt),Kt.add(pt)}const je=new E(new lt(3.56,.24,3.56),oe);je.position.y=3.88;const pn=new E(new lt(3.86,.22,3.86),C);pn.position.y=4.1;const Be=new E(new lt(3.4,3.12,3.4),_t);Be.position.y=5.74,Be.castShadow=!0;const Sn=new E(new lt(3.82,.2,3.82),C);Sn.position.y=7.36;const Zn=new E(new lt(3.96,.22,3.96),oe);Zn.position.y=7.54,Kt.add(je,pn,Be,Sn,Zn);for(const B of[-1.68,1.68])for(const $ of[-1.68,1.68]){const nt=new E(new lt(.24,.16,.24),oe);nt.position.set(B,7.18,$),Kt.add(nt)}const oi=document.createElement("canvas");oi.width=512,oi.height=512;const Je=oi.getContext("2d");Je.fillStyle="#f8f2e4",Je.beginPath(),Je.arc(256,256,240,0,Math.PI*2),Je.fill(),Je.lineWidth=26,Je.strokeStyle="#c9a148",Je.stroke(),Je.lineWidth=4,Je.strokeStyle="rgba(72, 50, 18, 0.45)",Je.beginPath(),Je.arc(256,256,224,0,Math.PI*2),Je.stroke();for(let B=0;B<60;B++){const $=B/60*Math.PI*2-Math.PI/2,nt=B%5===0,pt=216,Mt=nt?198:206;Je.strokeStyle=nt?"#2d3142":"#7b7870",Je.lineWidth=nt?4:2,Je.beginPath(),Je.moveTo(256+Math.cos($)*Mt,256+Math.sin($)*Mt),Je.lineTo(256+Math.cos($)*pt,256+Math.sin($)*pt),Je.stroke()}Je.fillStyle="#2d3142",Je.font="600 44px Georgia, serif",Je.textAlign="center",Je.textBaseline="middle";for(let B=1;B<=12;B++){const $=B/12*Math.PI*2-Math.PI/2;Je.fillText(String(B),256+Math.cos($)*164,256+Math.sin($)*164)}const qn=new en(oi);qn.colorSpace=He;const Ii=new X({map:qn,emissive:16772290,emissiveMap:qn,emissiveIntensity:.14,roughness:.56});[[0,0,0,5.74,1.72],[0,Math.PI,0,5.74,-1.72],[0,Math.PI/2,1.72,5.74,0],[0,-Math.PI/2,-1.72,5.74,0]].forEach(([B,$,nt,pt,Mt])=>{const Ct=new E(new Co(1.18,48),Ii);Ct.position.set(nt,pt,Mt),Ct.rotation.set(B,$,0),Kt.add(Ct)});const ys=new Xt({color:12139327}),di=new Xt({color:2501432});[[0,5.74,1.75,0],[0,5.74,-1.75,Math.PI],[1.75,5.74,0,Math.PI/2],[-1.75,5.74,0,-Math.PI/2]].forEach(([B,$,nt,pt],Mt)=>{const Ct=new Jt;Ct.position.set(B,$,nt),Ct.rotation.y=pt;const jt=new Jt;jt.position.z=.03,jt.add(new E(new lt(.13,.56,.04),ys).translateY(.24)),jt.rotation.z=.12;const Qt=new Jt;Qt.position.z=.06,Qt.add(new E(new lt(.085,.86,.04),di).translateY(.38)),Qt.rotation.z=1.36;const ne=new E(new Et(.095,.095,.08,12),C);ne.rotation.x=Math.PI/2,ne.position.z=.07,Ct.add(jt,Qt,ne),Kt.add(Ct),n.clockHandHours.push(jt),n.clockHandMins.push(Qt),Mt===0&&(n.clockHandHour=jt,n.clockHandMin=Qt)});const ri=new ps(16770978,0,18,1.4);ri.position.set(0,7.85,3.2),Kt.add(ri),n.clockStarLight=ri;const ai=document.createElement("canvas");ai.width=256,ai.height=256;const nn=ai.getContext("2d"),mn=nn.createRadialGradient(128,128,4,128,128,124);mn.addColorStop(0,"rgba(255,255,244,1)"),mn.addColorStop(.28,"rgba(255,232,148,0.85)"),mn.addColorStop(.65,"rgba(255,204,96,0.22)"),mn.addColorStop(1,"rgba(255,190,80,0)"),nn.fillStyle=mn,nn.fillRect(0,0,256,256),nn.save(),nn.translate(128,128);for(let B=0;B<8;B++){nn.rotate(Math.PI/4);const $=nn.createLinearGradient(0,0,120,0);$.addColorStop(0,"rgba(255,252,226,0.92)"),$.addColorStop(.45,"rgba(255,222,126,0.38)"),$.addColorStop(1,"rgba(255,210,110,0)"),nn.fillStyle=$,nn.beginPath(),nn.moveTo(0,-6),nn.lineTo(122,0),nn.lineTo(0,6),nn.closePath(),nn.fill()}nn.restore();const wi=new en(ai);wi.colorSpace=He,n.clockStarRayTex=wi,n.clockStarBeams=[];for(let B=0;B<5;B++){const $=(B-2)/2,nt=new X({color:9410989,emissive:16771238,emissiveIntensity:.1,roughness:.25}),pt=U1(.34,nt);pt.position.set($*1.15,7.58,2.08);const Mt=new An(new wn({map:wi,color:16773826,transparent:!0,opacity:0,depthWrite:!1,blending:qe}));Mt.position.set($*1.15,7.58,2.34),Mt.scale.set(2.5,2.5,1),n.shimmerHalos.push({sprite:Mt,base:0,phase:B*1.1});const Ct=new Xt({color:16771236,transparent:!0,opacity:0,depthWrite:!1,side:ln,blending:qe}),jt=new E(new Ai(.65,2.6,16,1,!0),Ct);jt.position.set($*1.15,7.58,3.35),jt.rotation.x=Math.PI/2,Kt.add(pt,Mt,jt),n.clockStarMats.push(nt),n.clockStarMeshes.push(pt),n.clockStarHalos.push(Mt),n.clockStarBeams.push(jt)}n.lightClockStars=B=>{n.clockStarMats.forEach(($,nt)=>{nt<B?($.color.set(16776948),$.emissive.set(16768896),$.emissiveIntensity=2.6,n.clockStarMeshes[nt]&&n.clockStarMeshes[nt].scale.setScalar(1.18)):($.color.set(9410989),$.emissive.set(16771238),$.emissiveIntensity=.1,n.clockStarMeshes[nt]&&n.clockStarMeshes[nt].scale.setScalar(1))}),n.clockStarHalos.forEach(($,nt)=>{$.material.opacity=nt<B?.92:0;const pt=n.shimmerHalos.find(Mt=>Mt.sprite===$);pt&&(pt.base=nt<B?.88:0)}),n.clockStarBeams.forEach(($,nt)=>{$.material.opacity=nt<B?.16:0}),n.clockStarLight&&(n.clockStarLight.intensity=B*.95),Ii.emissiveIntensity=.14+B*.075};for(const[B,$]of[[-.95,-.95],[.95,-.95],[-.95,.95],[.95,.95]])Kt.add(new E(new Et(.11,.125,1.12,8),oe).translateX(B).translateY(8.16).translateZ($));const Ki=new E(new Et(.17,.48,.62,16),C);Ki.position.set(0,8.18,0);const Gs=new E(new se(.11,10,10),C);Gs.position.set(0,7.82,0);const Di=new E(new lt(3.56,.1,3.56),C);Di.position.y=8.7;const Ui=new E(new Ai(2.74,2.15,4),oe);Ui.position.y=9.76,Ui.rotation.y=Math.PI/4,Ui.castShadow=!0;const Qi=new E(new Et(.065,.1,7.1,10),C);Qi.position.y=14;const ts=new E(new se(.24,14,14),new Xt({color:16710902}));ts.position.y=17.55;const A=s(Kt,0,17.55,0,1.65,16773328,.42);n.towerPole=Qi,n.towerApex=ts,n.towerApexHalo=A,Kt.add(Ki,Gs,Di,Ui,Qi,ts);const H=document.createElement("canvas");H.width=512,H.height=256;const G=H.getContext("2d"),q=new en(H);q.colorSpace=He;const O=new E(new se(2.15,32,24),new X({map:q,emissiveMap:q,emissive:16777215,emissiveIntensity:.2,roughness:.42}));O.position.y=15.1,O.add(new E(new se(2.18,16,12),new Xt({color:16047264,wireframe:!0,transparent:!0,opacity:.52}))),s(O,0,0,0,4.8,16770218,.16);const mt=new ps(16770730,1.1,20);O.add(mt),Kt.add(O),n.clockBall=O,n.clockBallLight=mt,n.rebuildMosaic=B=>{G.fillStyle="#283458",G.fillRect(0,0,512,256);const $=8,nt=4,pt=512/$,Mt=256/nt;for(let Ct=0;Ct<$*nt;Ct++){const jt=Ct%B.photos.length,Qt=new Image;Qt.crossOrigin="anonymous",Qt.onload=()=>{G.drawImage(Qt,Ct%$*pt+2,Math.floor(Ct/$)*Mt+2,pt-4,Mt-4),q.needsUpdate=!0},Qt.src=yr(B.photos[jt],jt)}},n.rebuildMosaic(t),n.spawnPhotoHeart=B=>{n.photoHeartGroup&&Kt.remove(n.photoHeartGroup);const $=new Jt;$.position.set(0,n.photoHeartBaseY+.6,3.15);const nt=new sh,pt=.275,Mt=.245,Ct=le=>({x:16*Math.pow(Math.sin(le),3)*pt,y:(13*Math.cos(le)-5*Math.cos(2*le)-2*Math.cos(3*le)-Math.cos(4*le))*Mt}),jt=360,Qt=[],ne=[0];for(let le=0;le<=jt;le++){const fn=le/jt*Math.PI*2,Pe=Ct(fn);Qt.push({t:fn,...Pe}),le>0&&ne.push(ne[le-1]+Math.hypot(Pe.x-Qt[le-1].x,Pe.y-Qt[le-1].y))}const ye=ne[jt],ke=36,pe=[],Fe=B.photos&&B.photos.length?B.photos:[{}];for(let le=0;le<Fe.length;le++){const fn=nt.load(yr(Fe[le],le));fn.colorSpace=He,pe.push(fn)}for(let le=0;le<ke;le++){const fn=le/ke*ye;let Pe=0;for(;Pe<jt&&ne[Pe]<fn;)Pe++;const Fn=Qt[Pe],gn=Qt[(Pe+2)%jt],Vn=Math.atan2(gn.y-Fn.y,gn.x-Fn.x),Jn=new Jt,Ms=new E(new Mn(1.16,1.18),new Xt({color:16775408,side:ln})),bs=new Xt({map:pe[le%pe.length],color:16777215,side:ln}),es=new E(new Mn(1.06,1.06),bs);es.position.set(0,.015,.012),Jn.add(Ms,es),Jn.position.set(Fn.x,Fn.y,le%4*.012),Jn.rotation.z=Vn*.08+(le%2===0?1:-1)*.04,$.add(Jn)}Kt.add($),n.photoHeartGroup=$};const vt=document.createElement("canvas");vt.width=512,vt.height=128,n.yearSignTex=new en(vt);const Wt=new E(new Mn(4.2,1.05),new Xt({map:n.yearSignTex,transparent:!0}));Wt.position.set(0,7.6,2.2),Wt.visible=!1,Kt.add(Wt),n.yearSignMesh=Wt,n.setYearSign=B=>{const $=vt.getContext("2d");$.clearRect(0,0,512,128),$.font="bold 88px Georgia, serif",$.textAlign="center",$.textBaseline="middle",$.fillStyle="#fff0c4",$.fillText(String(B),256,68),n.yearSignTex.needsUpdate=!0},n.setYearSign(t.year),i.add(Kt),n.occluders.push({kind:"solid",x:0,z:0,radius:2.35,topY:10.5});const It=new Jt;It.position.set(S.gate[0],0,S.gate[2]);const re=document.createElement("canvas");re.width=64,re.height=256;const de=re.getContext("2d");for(let B=0;B<8;B++)de.fillStyle=B%2===0?"#377e83":"#f4f0e8",de.fillRect(0,B*32,64,32);const ee=new en(re),xe=[],ve=[];for(const B of[-3.3,3.3]){const $=new X({color:15591646,roughness:.78,transparent:!0,opacity:1}),nt=new X({map:ee,roughness:.58,transparent:!0,opacity:1});It.add(new E(new Et(.56,.72,.36,18),$).translateX(B).translateY(.18)),It.add(new E(new Et(.22,.24,4.1,16),nt).translateX(B).translateY(2.05)),(B<0?xe:ve).push({mat:$,base:1},{mat:nt,base:1})}const $e=new ds([new P(-3.3,3.9,0),new P(-2.1,5.25,0),new P(0,5.75,0),new P(2.1,5.25,0),new P(3.3,3.9,0)]),Ke=new X({color:15591130,roughness:.6,transparent:!0,opacity:1});It.add(new E(new Ci($e,24,.08,8,!1),Ke)),xe.push({mat:Ke,base:1});const ge=[13940316,11025228,4346520,3107944,15394268,8274534];for(const B of[-3.3,3.3]){const $=B<0?xe:ve;for(let nt=0;nt<6;nt++){const pt=new X({color:ge[nt%ge.length],roughness:.48,transparent:!0,opacity:1}),Mt=new E(new se(.27+nt%2*.05,14,12),pt);Mt.position.set(B+Math.cos(nt*1.05)*.36,.56+nt%3*.25,Math.sin(nt*1.05)*.32),Mt.castShadow=!0,It.add(Mt),$.push({mat:pt,base:1})}for(let nt=0;nt<5;nt++){const pt=new X({color:ge[(nt+1)%ge.length],roughness:.48,transparent:!0,opacity:1}),Mt=new E(new se(.28+nt%2*.07,14,12),pt);Mt.position.set(B*.96+Math.cos(nt*1.25)*.34,2.85+nt*.28,Math.sin(nt*1.25)*.32),Mt.castShadow=!0,It.add(Mt),$.push({mat:pt,base:1})}}for(let B=0;B<=16;B++){const $=B/16,nt=$e.getPoint($),pt=ge[B%ge.length],Mt=ge[(B+3)%ge.length],Ct=new X({color:pt,roughness:.46,transparent:!0,opacity:1}),jt=new E(new se(.3+B%2*.07,14,12),Ct);jt.position.set(nt.x,nt.y+.14,.16),jt.castShadow=!0,It.add(jt);const Qt=new X({color:Mt,roughness:.46,transparent:!0,opacity:1}),ne=new E(new se(.26+(B+1)%2*.06,14,12),Qt);ne.position.set(nt.x*.97,nt.y-.12,-.18),ne.castShadow=!0,It.add(ne),(nt.x<0?xe:ve).push({mat:Ct,base:1},{mat:Qt,base:1})}n.occluders.push({kind:"fade",x:S.gate[0]-3.3,z:S.gate[2],radius:1.65,topY:5.2,mats:xe},{kind:"fade",x:S.gate[0]+3.3,z:S.gate[2],radius:1.65,topY:5.2,mats:ve});const qt=document.createElement("canvas");qt.width=512,qt.height=140;const on=document.createElement("canvas");on.width=512,on.height=140;const Ie=new en(qt);Ie.colorSpace=He;const Ln=new en(on);Ln.colorSpace=He;const jn=new E(new Mn(3.45,.96),new Xt({map:Ie,transparent:!0}));jn.position.set(0,4.46,.12);const dn=new E(new Mn(3.45,.96),new Xt({map:Ln,transparent:!0}));dn.position.set(0,4.46,-.12),dn.rotation.y=Math.PI,It.add(jn,dn),n.setGateYearSign=B=>{const $=(nt,pt,Mt)=>{const Ct=nt.getContext("2d");Ct.clearRect(0,0,512,140),Ct.font="bold 104px Georgia, serif",Ct.fillStyle="#fff6de",Ct.textAlign="center",Ct.textBaseline="middle",Ct.shadowColor="rgba(255, 214, 128, 0.72)",Ct.shadowBlur=12,Ct.fillText(String(Mt),256,72),pt.needsUpdate=!0};$(qt,Ie,B-1),$(on,Ln,B)},n.setGateYearSign(t.year),i.add(It);const tn=new Jt,Oe=new X({color:11438178,roughness:.88}),In=new X({color:10253906,roughness:.9});for(let B=28;B<=41.4;B+=.44){const $=new E(new lt(.38,.22,3.85),Math.round(B*2)%2===0?Oe:In);$.position.set(B,.3,0),$.receiveShadow=!0,$.castShadow=!0,tn.add($)}for(let B=41.8;B<=44.8;B+=.44){const $=B-42.4,nt=Math.sqrt(Math.max(.5,2.75*2.75-$*$)),pt=new E(new lt(.38,.22,nt*2),Math.round(B*2)%2===0?Oe:In);pt.position.set(B,.3,0),pt.receiveShadow=!0,pt.castShadow=!0,tn.add(pt)}for(const B of[-1.45,1.45])tn.add(new E(new lt(15.2,.26,.22),new X({color:6440239})).translateX(35.2).translateY(.12).translateZ(B));const Nn=new X({color:16052198,roughness:.8}),rn=[28.5,32,35.5,39,42];rn.forEach((B,$)=>{for(const nt of[-1.72,1.72]){const pt=new X({color:6440239,roughness:.88,transparent:!0,opacity:1}),Mt=new X({color:15657439,roughness:.65,transparent:!0,opacity:1}),Ct=new Xt({color:16775398,transparent:!0,opacity:1}),jt=new E(new Et(.11,.135,1.65,10),pt);jt.position.set(B,1,nt),jt.castShadow=!0;const Qt=new E(new Et(.145,.145,.12,10),Mt);Qt.position.set(B,1.82,nt);const ne=new E(new se(.17,12,12),Ct);ne.position.set(B,2.02,nt);const ye=s(tn,B,2.02,nt,1.15,16770218,.34);if(tn.add(jt,Qt,ne),n.occluders.push({kind:"fade",x:B,z:nt,radius:.85,topY:2.4,mats:[{mat:pt,base:1},{mat:Mt,base:1},{mat:Ct,base:1},{mat:ye.material,base:.34}]}),$<rn.length-1){const ke=[];for(let pe=0;pe<=12;pe++){const Fe=pe/12;ke.push(new P(we.lerp(B,rn[$+1],Fe),1.48-Math.sin(Fe*Math.PI)*.24,nt))}tn.add(new E(new Ci(new ds(ke),14,.032,8,!1),Nn))}}});const Qe=new Jt,fi=new X({color:16052456,roughness:.68}),ci=new X({color:3896952,roughness:.72});for(const B of[-.24,0,.24])Qe.add(new E(new lt(.2,.08,2.25),fi).translateX(B).translateY(.56));Qe.add(new E(new lt(.08,.18,2.25),fi).translateX(-.34).translateY(.88),new E(new lt(.08,.18,2.25),fi).translateX(-.34).translateY(1.12));for(const B of[-.96,.96])Qe.add(new E(new lt(.7,.56,.12),ci).translateY(.28).translateZ(B)),Qe.add(new E(new lt(.1,1.24,.12),ci).translateX(-.34).translateY(.62).translateZ(B));Qe.position.set(S.sunriseBench[0],.41,0),tn.add(Qe);const Fo=new E(new lt(.54,.07,.44),new X({color:14459050,roughness:.92}));Fo.position.set(S.sunriseBench[0]+.02,1.03,-.84);const zo=new E(new lt(.54,.24,.07),new X({color:14459050,roughness:.92}));zo.position.set(S.sunriseBench[0]+.02,.92,-1.04),tn.add(Fo,zo);for(const B of[.84,1.02]){const $=new E(new Et(.065,.055,.14,10),new X({color:16774110,roughness:.6}));$.position.set(S.sunriseBench[0]+.08,1.08,B),tn.add($)}s(I,0,0,0,62,16765624,.36),i.add(tn);const Ir=new X({color:6440239,roughness:.88}),_s=Math.atan2(S.boat[2],S.boat[0]),ws=new Jt,Oo=Si(_s)-5.2;ws.position.set(Math.cos(_s)*Oo,.16,Math.sin(_s)*Oo),ws.rotation.y=-_s+Math.PI/2;for(let B=.2;B<=8.4;B+=.48){const $=new E(new lt(1.95,.16,.4),B%.96<.48?Oe:In);$.position.set(0,0,B),$.receiveShadow=!0,$.castShadow=!0,ws.add($)}for(const B of[-.88,.88])for(const $ of[2.4,7.6]){const nt=new E(new Et(.1,.11,1.05,8),Ir);nt.position.set(B,.44,$),nt.castShadow=!0,ws.add(nt)}i.add(ws);const k=B1(),Y=new X({color:8542782,roughness:.88}),zt=new X({color:5021260,roughness:.74,side:ln}),ae=new X({color:5321245,roughness:.86});[.18,.48,.78,1.08,1.36,1.66,1.94,2.24,2.52,2.82,3.12,3.42,3.72,4.02,4.32,4.62,4.92,5.22,5.52,5.82,6.08].forEach((B,$)=>{const nt=Si(B)-2.6-$%2*1.8,pt=Math.cos(B)*nt,Mt=Math.sin(B)*nt;if(Math.hypot(pt-S.pierStart[0],Mt)<4.5||Math.hypot(pt,Mt-S.gate[2])<5.2||Math.hypot(pt-S.boat[0],Mt-S.boat[2])<3.6)return;const Ct=new Jt;Ct.position.set(pt,0,Mt);const jt=5.4+$%3*.85,Qt=Math.cos(B)*1.15,ne=Math.sin(B)*1.15,ye=new ds([new P(0,0,0),new P(Qt*.25,jt*.35,ne*.25),new P(Qt*.7,jt*.72,ne*.7),new P(Qt,jt,ne)]),ke=new Ci(ye,14,.24,8,!1),pe=ke.attributes.position;for(let Pe=0;Pe<pe.count;Pe++){const gn=Math.floor(Pe/9)/14,Vn=ye.getPoint(Math.min(1,gn)),Jn=we.lerp(1.18,.56,gn);pe.setXYZ(Pe,Vn.x+(pe.getX(Pe)-Vn.x)*Jn,Vn.y+(pe.getY(Pe)-Vn.y)*Jn,Vn.z+(pe.getZ(Pe)-Vn.z)*Jn)}ke.computeVertexNormals();const Fe=new E(ke,Y);Fe.castShadow=!0,Ct.add(Fe);const le=new Jt;le.position.set(Qt,jt,ne);const fn=9;for(let Pe=0;Pe<fn;Pe++){const Fn=new Jt;Fn.rotation.y=Pe/fn*Math.PI*2+$*.25;const gn=new E(k,zt);gn.rotation.x=-.06+Pe%2*.14,gn.castShadow=!0,Fn.add(gn),le.add(Fn)}for(let Pe=0;Pe<3;Pe++)le.add(new E(new se(.15,8,8),ae).translateX(Math.cos(Pe*2.1)*.22).translateY(-.14).translateZ(Math.sin(Pe*2.1)*.22));Ct.add(le),n.palmCrowns.push(le),i.add(Ct)});const Re=[{x:-24,z:-13.6,yaw:.72,wall:10470077,stripeA:"#a63842",stripeB:"#f2ece1"},{x:10.8,z:-24.4,yaw:-.45,wall:13152950,stripeA:"#406a8a",stripeB:"#f2ece1"},{x:22.4,z:-15.6,yaw:-.92,wall:11577028,stripeA:"#3b6a7a",stripeB:"#f2ece1"},{x:25,z:8.6,yaw:-1.85,wall:13154482,stripeA:"#a63842",stripeB:"#f2ece1"},{x:-25.4,z:-2.2,yaw:1.48,wall:10666173,stripeA:"#2f6a6c",stripeB:"#f2ece1"}],Ve=[15899828,15915916,16774890];Re.forEach(B=>{const $=new Jt,nt=new X({color:7361597,roughness:.9,transparent:!0,opacity:1}),pt=new E(new lt(3.4,.24,3),nt);pt.position.y=.12,pt.receiveShadow=!0;const Mt=new X({color:B.wall,roughness:.85,transparent:!0,opacity:1}),Ct=new E(new lt(3,2.1,2.4),Mt);Ct.position.y=1.25,Ct.castShadow=!0,Ct.receiveShadow=!0;const jt=k1(B.stripeA,B.stripeB,10),Qt=new X({map:jt,roughness:.72,transparent:!0,opacity:1}),ne=new E(new lt(3.38,.14,1.85),Qt);ne.position.set(0,2.66,.65),ne.rotation.x=.56,ne.castShadow=!0;const ye=new E(new lt(3.38,.14,1.85),Qt);ye.position.set(0,2.66,-.65),ye.rotation.x=-.56,ye.castShadow=!0;const ke=new X({color:15788768,roughness:.78,transparent:!0,opacity:1}),pe=new E(new lt(3.44,.14,.18),ke);pe.position.y=3.16;const Fe=new X({color:13947082,roughness:.8,transparent:!0,opacity:1}),le=new X({color:14333020,roughness:.34,metalness:.56,transparent:!0,opacity:1}),fn=new E(new lt(.68,1.24,.08),Fe);fn.position.set(-.55,.84,1.22);const Pe=new E(new se(.045,8,8),le);Pe.position.set(-.3,.84,1.29);const Fn=new Xt({color:16773316,transparent:!0,opacity:1}),gn=new E(new Mn(.66,.62),Fn);gn.position.set(.62,1.38,1.22);const Vn=new Xt({color:15722974,transparent:!0,opacity:1}),Jn=new X({color:6440239,roughness:.88,transparent:!0,opacity:1});$.add(gn,new E(new lt(.74,.06,.05),Vn).translateX(.62).translateY(1.38).translateZ(1.24),new E(new lt(.06,.7,.05),Vn).translateX(.62).translateY(1.38).translateZ(1.24),new E(new lt(.78,.14,.22),Jn).translateX(.62).translateY(1).translateZ(1.3));const Ms=[{mat:nt,base:1},{mat:Mt,base:1},{mat:Qt,base:1},{mat:ke,base:1},{mat:Fe,base:1},{mat:le,base:1},{mat:Fn,base:1},{mat:Vn,base:1},{mat:Jn,base:1}];for(let Ur=-1;Ur<=1;Ur++){const wh=new Xt({color:Ve[Ur+1],transparent:!0,opacity:1}),Mh=new E(new se(.075,8,8),wh);Mh.position.set(.62+Ur*.22,1.12,1.3),$.add(Mh),Ms.push({mat:wh,base:1})}const bs=new Xt({color:16775398,transparent:!0,opacity:1}),es=new E(new se(.09,8,8),bs);es.position.set(-1.12,1.65,1.34);const ns=s($,-1.12,1.65,1.38,1.05,16770218,.36);Ms.push({mat:bs,base:1},{mat:ns.material,base:.36}),$.add(pt,Ct,ne,ye,pe,fn,Pe,es),$.position.set(B.x,0,B.z),$.rotation.y=B.yaw,i.add($),n.occluders.push({kind:"fade",x:B.x,z:B.z,radius:2.35,topY:3.6,mats:Ms})});const an=new Ai(.055,.42,3);an.translate(0,.21,0);const Mi=new X({color:5274698,roughness:.86}),Xa=220,qa=3,Dr=new Gp(an,Mi,Xa*qa),Ho=new vn;let Ya=0;const gh=[[0,0,9.6],[0,16,6.2],[0,27,7.6],[S.booth[0],S.booth[2],5.2],[S.sky[0],S.sky[2],4.8],[S.tea[0],S.tea[2],4.8],[S.quiz[0],S.quiz[2],5],[S.dance[0],S.dance[2],5.4],[S.balloon[0],S.balloon[2],5.2],[S.bonfire[0],S.bonfire[2],4.8],[S.fireworks[0],S.fireworks[2],4.4],[S.lanterns[0],S.lanterns[2],4.6],[S.circles[0],S.circles[2],4.8],[S.pierStart[0],S.pierStart[2],5]],mf=[[0,6.8,0,26.8,2.7],[0,-6.8,S.tea[0],S.tea[2]+2.55,2.2],[0,-6.8,S.booth[0],S.booth[2]+2.55,2.2],[S.tea[0]-.8,S.tea[2]+2.55,S.booth[0]+.6,S.booth[2]+2.55,2],[-6.8,.2,S.balloon[0],S.balloon[2],2.1],[-6.8,1.8,S.dance[0],S.dance[2],2.1],[6.8,0,S.pierStart[0],S.pierStart[2],2.2],[6.2,3.6,S.bonfire[0]-2.3,S.bonfire[2]-1.9,2],[-5.2,5.6,S.fireworks[0],S.fireworks[2],2],[6.2,-2.8,15.8,-8.2,1.9],[15.8,-8.2,S.quiz[0]-1.2,S.quiz[2]+1.8,1.9],[S.bonfire[0]-2.3,S.bonfire[2]-1.9,18.8,10.6,2],[18.8,10.6,S.boat[0]-2.6,S.boat[2]-1.6,2],[S.tea[0]-1.2,S.tea[2]+2.55,S.lanterns[0]+.6,S.lanterns[2]+2.4,2]],xh=(B,$)=>mf.some(([nt,pt,Mt,Ct,jt])=>{const Qt=Mt-nt,ne=Ct-pt,ye=Math.max(0,Math.min(1,((B-nt)*Qt+($-pt)*ne)/(Qt*Qt+ne*ne||1)));return Math.hypot(B-(nt+Qt*ye),$-(pt+ne*ye))<jt});for(let B=0;B<Xa*2&&Ya<Xa*qa;B++){const $=Math.random()*Math.PI*2,nt=9.4+Math.random()*14.5,pt=Math.cos($)*nt,Mt=Math.sin($)*nt;if(xh(pt,Mt)||!gh.every(([jt,Qt,ne])=>Math.hypot(pt-jt,Mt-Qt)>ne))continue;const Ct=Math.random()*Math.PI*2;for(let jt=0;jt<qa;jt++)Ho.position.set(pt+(jt-1)*.08,0,Mt+jt%2*.04),Ho.rotation.set((jt-1)*.16,Ct+jt*.9,(jt-1)*.24),Ho.scale.setScalar(.75+Math.random()*.45),Ho.updateMatrix(),Dr.setMatrixAt(Ya++,Ho.matrix)}Dr.count=Ya,Dr.instanceMatrix.needsUpdate=!0,i.add(Dr);const $a=new X({color:4746822,roughness:.88,flatShading:!0}),vh=new X({color:7568782,roughness:.9,flatShading:!0}),yh=new X({color:6055544,roughness:.92,flatShading:!0}),_h=[15899828,15916941,16774890];n.waterLanterns=[];for(let B=0;B<28;B++){const $=B/28*Math.PI*2+.16,nt=B%2===0,pt=Si($)+(nt?.55:-.75),Mt=Math.cos($)*pt,Ct=Math.sin($)*pt;if(Math.hypot(Mt,Ct-S.start[2])>7.2&&Math.hypot(Mt-S.pierStart[0],Ct)>4.2&&Math.hypot(Mt-S.boat[0],Ct-S.boat[2])>4.5){const ye=.56+B%3*.22,ke=new E(new fs(ye,1),nt?yh:vh);if(ke.position.set(Mt,nt?-.14:.06,Ct),ke.scale.set(1.22,.56,.92),ke.rotation.y=B*1.1,ke.castShadow=!0,ke.receiveShadow=!0,i.add(ke),B%3!==1){const pe=new E(new fs(ye*.48,1),nt?yh:vh);pe.position.set(Mt+Math.cos($+.9)*(ye*1.05),nt?-.18:.04,Ct+Math.sin($+.9)*(ye*1.05)),pe.scale.set(1.1,.62,.95),pe.castShadow=!0,pe.receiveShadow=!0,i.add(pe)}}if(B%2===1){const ye=$+.08,ke=Si(ye)+3.4+B%3*1.1,pe=Math.cos(ye)*ke,Fe=Math.sin(ye)*ke,le=Math.atan2(S.boat[2],S.boat[0]),fn=Si(le)+3.9,Pe=Math.cos(le)*fn,Fn=Math.sin(le)*fn;if(Math.hypot(pe-S.pierStart[0],Fe)>8&&Math.hypot(pe-Pe,Fe-Fn)>4.8){const gn=new Jt;gn.position.set(pe,-.22,Fe),gn.add(new E(new Et(.18,.14,.34,6),new Xt({color:16772816}))),s(gn,0,.06,0,1.35,16767112,.44),i.add(gn),n.waterLanterns.push({group:gn,baseY:-.22,phase:B*.9})}}const jt=9.6+B%4*3.8,Qt=Math.cos($+.28)*jt,ne=Math.sin($+.28)*jt;if(!xh(Qt,ne)&&gh.every(([ye,ke,pe])=>Math.hypot(Qt-ye,ne-ke)>pe)){const ye=new Jt,ke=new E(new fs(.62,1),$a);ke.position.set(0,.34,0),ke.scale.y=.78,ke.castShadow=!0;const pe=new E(new fs(.44,1),$a);pe.position.set(.42,.26,.18),pe.scale.y=.76;const Fe=new E(new fs(.38,1),$a);Fe.position.set(-.38,.24,-.1),Fe.scale.y=.72,ye.add(ke,pe,Fe);for(let le=0;le<4;le++){const fn=new E(new se(.068,7,7),new Xt({color:_h[(B+le)%_h.length]}));fn.position.set((le-1.5)*.24,.56+le%2*.1,(le%2-.5)*.34),ye.add(fn)}ye.position.set(Qt,0,ne),i.add(ye)}}return n}class O1{constructor(){this.ctx=null,this.master=null,this.delaySend=null,this.muted=!1,this.started=!1,this.musicTimer=null,this.stepIdx=0,this.oceanNode=null,this.windGain=null,this.fireGain=null,this.danceAudio=null,this.danceAudios={},this.danceFadeTimer=null,this.dancePlaying=!1}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.48,this.master.connect(this.ctx.destination);const e=this.ctx.createDelay(1);e.delayTime.value=.42;const n=this.ctx.createGain();n.gain.value=.34;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=1850,this.delaySend=this.ctx.createGain(),this.delaySend.gain.value=.36,this.delaySend.connect(e),e.connect(s),s.connect(n),n.connect(e),s.connect(this.master)}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.started||(this.started=!0,this.startOcean(),this.startWindAndFire(),this.startMusicBox())}toggleMute(){return this.muted=!this.muted,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.dancePlaying?.14:.48,this.ctx.currentTime,.08),this.danceAudio&&(this.danceAudio.muted=this.muted),this.muted}playDanceSong(t=82,e="./audio/dance-song.mp3",n=0){try{if(this.stopDanceSong(!1),!this.danceAudios[e]){const r=new Audio(e);r.preload="auto",r.loop=!n,this.danceAudios[e]=r}const s=this.danceAudios[e];this.danceAudio=s,s.loop=!n,s.muted=this.muted,s.volume=n?.08:.88,this.master&&this.ctx&&!this.muted&&this.master.gain.setTargetAtTime(.14,this.ctx.currentTime,.18),this.dancePlaying=!0;const o=()=>{try{s.currentTime=t}catch{}if(s.play().catch(()=>{}),n){const r=performance.now(),a=.9,c=900,l=2200,u=n*1e3;this.danceFadeTimer=setInterval(()=>{if(!this.dancePlaying||this.danceAudio!==s){clearInterval(this.danceFadeTimer),this.danceFadeTimer=null;return}const h=performance.now()-r;if(h>=u){this.stopDanceSong(!0);return}let d=a;h<c?d=.08+(a-.08)*(h/c):h>u-l&&(d=Math.max(.02,a*((u-h)/l))),s.volume=Math.max(0,Math.min(1,d))},80)}};s.readyState>=1?o():(s.addEventListener("loadedmetadata",o,{once:!0}),s.load())}catch{}}stopDanceSong(t=!0){if(this.danceFadeTimer&&(clearInterval(this.danceFadeTimer),this.danceFadeTimer=null),this.dancePlaying=!1,this.danceAudio)try{this.danceAudio.pause()}catch{}t&&this.master&&this.ctx&&!this.muted&&this.master.gain.setTargetAtTime(.48,this.ctx.currentTime,.25)}startOcean(){if(!this.ctx||!this.master)return;const t=this.ctx.sampleRate*4,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);let s=0;for(let h=0;h<t;h++){const d=Math.random()*2-1;s=(s+.018*d)/1.018,n[h]=s*1.45}const o=this.ctx.createBufferSource();o.buffer=e,o.loop=!0;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=340;const a=this.ctx.createGain();a.gain.value=.08;const c=this.ctx.createOscillator();c.frequency.value=.09;const l=this.ctx.createGain();l.gain.value=175;const u=this.ctx.createGain();u.gain.value=.036,c.connect(l),l.connect(r.frequency),c.connect(u),u.connect(a.gain),c.start(),o.connect(r),r.connect(a),a.connect(this.master),o.start(),this.oceanNode=o}startWindAndFire(){if(!this.ctx||!this.master)return;const t=this.ctx.sampleRate*3,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);for(let d=0;d<t;d++)n[d]=Math.random()*2-1;const s=this.ctx.createBufferSource();s.buffer=e,s.loop=!0;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=520,o.Q.value=1.6;const r=this.ctx.createGain();r.gain.value=.018,s.connect(o),o.connect(r),r.connect(this.master),s.start(),this.windGain=r;const a=this.ctx.createBuffer(1,this.ctx.sampleRate*2,this.ctx.sampleRate),c=a.getChannelData(0);for(let d=0;d<c.length;d++)c[d]=Math.random()<.0025?(Math.random()*2-1)*.9:(Math.random()*2-1)*.012;const l=this.ctx.createBufferSource();l.buffer=a,l.loop=!0;const u=this.ctx.createBiquadFilter();u.type="highpass",u.frequency.value=1400;const h=this.ctx.createGain();h.gain.value=0,l.connect(u),u.connect(h),h.connect(this.master),l.start(),this.fireGain=h}setFireProximity(t){!this.fireGain||!this.ctx||this.fireGain.gain.setTargetAtTime(Math.max(0,Math.min(1,t))*.16,this.ctx.currentTime,.25)}playPadChord(t,e=3.2){if(!this.ctx||!this.master||this.muted)return;const n=this.ctx.currentTime,s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=620;const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(.04,n+.65),o.gain.exponentialRampToValueAtTime(1e-4,n+e),s.connect(o),o.connect(this.master),this.delaySend&&o.connect(this.delaySend),t.slice(0,3).forEach((r,a)=>{const c=this.ctx.createOscillator();c.type="triangle",c.frequency.setValueAtTime(r*.5,n),c.detune.setValueAtTime((a-1)*6,n),c.connect(s),c.start(n),c.stop(n+e+.08)})}startMusicBox(){const t=[[261.63,329.63,392,493.88],[220,261.63,329.63,392],[174.61,220,261.63,329.63],[196,246.94,293.66,392]];this.musicTimer=setInterval(()=>{if(!this.ctx||this.muted||this.ctx.state!=="running")return;const e=Math.floor(this.stepIdx/4)%t.length,n=t[e],s=n[this.stepIdx%4]*(this.stepIdx%8===7?2:1);this.tone(s,"sine",1.85,.048,0,!0),this.tone(s*2,"sine",.72,.014,.005,!0),this.stepIdx%4===0&&this.playPadChord(n,3.1),this.stepIdx++},740)}tone(t,e="sine",n=.4,s=.12,o=0,r=!1){if(!this.ctx||!this.master||this.muted)return;const a=this.ctx.currentTime+o,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=e,c.frequency.setValueAtTime(t,a),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(s,a+.018),l.gain.exponentialRampToValueAtTime(1e-4,a+n),c.connect(l),l.connect(this.master),r&&this.delaySend&&l.connect(this.delaySend),c.start(a),c.stop(a+n+.05)}whoosh(){if(!this.ctx||!this.master||this.muted)return;const t=this.ctx.currentTime,e=Math.floor(this.ctx.sampleRate*.65),n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),s=n.getChannelData(0);for(let c=0;c<e;c++)s[c]=(Math.random()*2-1)*Math.sin(c/e*Math.PI);const o=this.ctx.createBufferSource();o.buffer=n;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(240,t),r.frequency.exponentialRampToValueAtTime(1400,t+.55),r.Q.value=1.4;const a=this.ctx.createGain();a.gain.value=.22,o.connect(r),r.connect(a),a.connect(this.master),o.start(t)}discover(){[440,554.37,659.25,880].forEach((t,e)=>this.tone(t,"sine",.65,.075,e*.09,!0))}promptChime(){this.tone(660,"triangle",.22,.07,0,!0)}sparkle(){[523.25,659.25,783.99,1046.5].forEach((t,e)=>this.tone(t,"sine",.6,.085,e*.06,!0))}sparkleTick(){if(!this.ctx||!this.master||this.muted)return;const t=this.ctx.currentTime,e=Math.floor(this.ctx.sampleRate*.045),n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),s=n.getChannelData(0);for(let c=0;c<e;c++)s[c]=(Math.random()*2-1)*(1-c/e);const o=this.ctx.createBufferSource();o.buffer=n;const r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.value=3600;const a=this.ctx.createGain();a.gain.setValueAtTime(.036,t),o.connect(r),r.connect(a),a.connect(this.master),o.start(t)}pickupStar(){[587.33,739.99,880,1174.66].forEach((t,e)=>this.tone(t,"triangle",.72,.12,e*.075,!0))}pop(){if(!this.ctx||!this.master||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.frequency.setValueAtTime(420,t),e.frequency.exponentialRampToValueAtTime(90,t+.09),n.gain.setValueAtTime(.22,t),n.gain.exponentialRampToValueAtTime(.001,t+.1),e.connect(n),n.connect(this.master),e.start(t),e.stop(t+.12)}clink(){this.tone(1760,"sine",.35,.09,0,!0),this.tone(2217,"sine",.28,.07,.05,!0)}shutter(){if(!this.ctx||!this.master||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.sampleRate*.08,n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),s=n.getChannelData(0);for(let a=0;a<e;a++)s[a]=(Math.random()*2-1)*(1-a/e);const o=this.ctx.createBufferSource();o.buffer=n;const r=this.ctx.createGain();r.gain.setValueAtTime(.26,t),r.gain.exponentialRampToValueAtTime(.001,t+.08),o.connect(r),r.connect(this.master),o.start(t)}firework(){if(!this.ctx||!this.master||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(38,t+.42),n.gain.setValueAtTime(.22,t),n.gain.exponentialRampToValueAtTime(.001,t+.45),e.connect(n),n.connect(this.master),e.start(t),e.stop(t+.48);const s=this.ctx.sampleRate*.65,o=this.ctx.createBuffer(1,s,this.ctx.sampleRate),r=o.getChannelData(0);for(let u=0;u<s;u++)r[u]=(Math.random()*2-1)*Math.pow(1-u/s,2.2);const a=this.ctx.createBufferSource();a.buffer=o;const c=this.ctx.createBiquadFilter();c.type="highpass",c.frequency.value=1800;const l=this.ctx.createGain();l.gain.setValueAtTime(.1,t),a.connect(c),c.connect(l),l.connect(this.master),a.start(t)}chimeTick(){this.tone(880,"triangle",.25,.14,0,!0)}step(t="stone"){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime;if(t==="sand"||t==="grass"){const n=Math.floor(this.ctx.sampleRate*.05),s=this.ctx.createBuffer(1,n,this.ctx.sampleRate),o=s.getChannelData(0);for(let l=0;l<n;l++)o[l]=(Math.random()*2-1)*(1-l/n);const r=this.ctx.createBufferSource();r.buffer=s;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=t==="sand"?950:620;const c=this.ctx.createGain();c.gain.setValueAtTime(t==="sand"?.035:.025,e),r.connect(a),a.connect(c),c.connect(this.master),r.start(e)}else t==="wood"?this.tone(135+Math.random()*24,"triangle",.06,.036):this.tone(110+Math.random()*32,"sine",.045,.026)}fanfare(){[392,523.25,659.25,783.99,1046.5].forEach((t,e)=>this.tone(t,"triangle",1.25,.13,e*.11,!0))}}const _e=new O1,Fu=.78,ef=new Set(["#246662","#d8bfa8"]);function H1(i){const t=document.createElement("canvas");t.width=256,t.height=64;const e=t.getContext("2d");e.clearRect(0,0,256,64),e.font="800 32px Nunito, sans-serif",e.textAlign="center",e.textBaseline="middle",e.lineWidth=7,e.strokeStyle="rgba(18, 22, 48, 0.88)",e.strokeText(i,128,34),e.fillStyle="#f2f4f8",e.fillText(i,128,34);const n=new en(t);n.colorSpace=He;const s=new An(new wn({map:n,transparent:!0,depthTest:!0}));return s.scale.set(.98,.245,1),s.position.y=1.6,{sp:s,canvas:t,tex:n}}function zu(i,t,e,n){const s=new ds(i.map(c=>new P(...c))),o=new Ci(s,14,t,10,!1),r=o.attributes.position;for(let c=0;c<r.count;c++){const u=Math.floor(c/11)/14,h=s.getPoint(Math.min(1,u)),d=we.lerp(1,e/t,u*u);r.setXYZ(c,h.x+(r.getX(c)-h.x)*d,h.y+(r.getY(c)-h.y)*d,h.z+(r.getZ(c)-h.z)*d)}o.computeVertexNormals();const a=new E(o,n);return a.castShadow=!0,a}function Ou(i,t=!1,e=""){const n=new Jt,s=t?Fu*.88:Fu,o=t?-.279:-.311,r=new E(new Co(.46,24),new Xt({color:461342,transparent:!0,opacity:.32,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.025,r.scale.setScalar(s),n.add(r);const a=new E(new ui(.42,.46,32),new Xt({color:16046742,side:ln,transparent:!0,opacity:.48,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.03,a.scale.setScalar(s),n.add(a);const c=new Jt;c.scale.setScalar(s),n.add(c);const l=(i==null?void 0:i.skin)||(t?"#f1ccb3":"#e6b899"),u=new X({color:l,roughness:.62,metalness:.02,emissive:new Ht(l),emissiveIntensity:.14}),h=i!=null&&i.shirt&&!ef.has(i.shirt.toLowerCase())?i.shirt:t?"#6ba6d6":"#1f304f",d=new X({color:h,roughness:.72,metalness:.04}),f=new X({color:new Ht(h).multiplyScalar(.76),roughness:.78}),p=new X({color:(i==null?void 0:i.pants)||(t?"#364050":"#2c323d"),roughness:.88}),x=new X({color:(i==null?void 0:i.boots)||(t?"#9c714c":"#573b29"),roughness:.72}),g=new X({color:(i==null?void 0:i.soles)||"#2b221c",roughness:.92}),m=new X({color:(i==null?void 0:i.laces)||(t?"#f2ece0":"#2d3548"),roughness:.86}),_=(i==null?void 0:i.hair)||(t?"#261914":"#18181c"),y=new X({color:_,roughness:.56,metalness:.06}),v=(i==null?void 0:i.scarf)||(t?"#f2ebd9":"#3b414d"),I=tf(v),R=new X({map:I,roughness:.94}),L=new X({color:(i==null?void 0:i.inner)||(t?"#f4f1ea":"#8a909b"),roughness:.91}),U=J=>{const ut=new Jt;ut.position.set(J,.56,0);const ft=new E(new Gi(.1,.24,10,14),p);ft.position.y=-.18,ft.castShadow=!0,ut.add(ft);const C=new E(new sn(.105,.024,8,16),p);C.rotation.x=Math.PI/2,C.position.y=-.29,ut.add(C);const b=new E(new Et(.102,.112,.19,14),x);b.position.y=-.37;const F=new E(new Gi(.102,.125,10,14),x);F.rotation.x=Math.PI/2,F.position.set(0,-.45,.075);const K=new E(new Gi(.108,.145,8,14),g);K.rotation.x=Math.PI/2,K.scale.set(1.03,.44,1),K.position.set(0,-.525,.075);const rt=new E(new lt(.085,.018,.02),m);rt.position.set(0,-.36,.11);const it=rt.clone();if(it.position.y=-.4,b.castShadow=F.castShadow=!0,ut.add(b,F,K,rt,it),t){const Gt=new E(new sn(.106,.032,8,16),m);Gt.rotation.x=Math.PI/2,Gt.position.y=-.278,ut.add(Gt)}else{const Gt=new E(new sn(.104,.022,8,16),m);Gt.rotation.x=Math.PI/2,Gt.position.y=-.282,ut.add(Gt)}return ut},T=U(-.145),w=U(.145);c.add(T,w);const N=t?[new st(0,0),new st(.41,.01),new st(.4,.12),new st(.35,.34),new st(.3,.56),new st(.26,.72),new st(.21,.79),new st(0,.79)]:[new st(0,0),new st(.34,.01),new st(.36,.16),new st(.365,.44),new st(.33,.65),new st(.27,.76),new st(.21,.79),new st(0,.79)],V=new E(new Ar(N,28),d);if(V.position.y=.44,V.scale.set(1,1,.84),V.castShadow=!0,V.receiveShadow=!0,c.add(V),t){const J=new E(new sn(.37,.048,10,28),L);J.rotation.x=Math.PI/2,J.scale.set(1,.85,1),J.position.y=.455,c.add(J);for(const[C,b]of[[.64,.36],[.84,.325],[1.03,.285]]){const F=new E(new sn(b,.022,8,28),f);F.rotation.x=Math.PI/2,F.scale.set(1,.85,1),F.position.y=C,c.add(F)}const ut=new E(new Gi(.18,.22,8,14),f);ut.rotation.z=Math.PI/2,ut.position.set(0,1.15,-.18),ut.scale.set(.76,.95,.62);const ft=new E(new lt(.026,.68,.03),f);ft.position.set(0,.82,.285),c.add(ut,ft)}else{const J=new E(new sn(.335,.04,10,28),f);J.rotation.x=Math.PI/2,J.scale.set(1,.84,1),J.position.y=.48;const ut=new E(new sn(.21,.036,8,22),L);ut.rotation.x=Math.PI/2,ut.position.y=1.24;for(const[K,rt]of[[.66,.35],[.87,.355],[1.06,.32]]){const it=new E(new sn(rt,.02,8,28),f);it.rotation.x=Math.PI/2,it.scale.set(1,.84,1),it.position.y=K,c.add(it)}const ft=new E(new lt(.032,.68,.03),f);ft.position.set(0,.82,.295);const C=new E(new Gi(.2,.24,10,16),f);C.rotation.z=Math.PI/2,C.position.set(0,1.15,-.2),C.scale.set(.78,.95,.66);const b=new E(new lt(.15,.13,.06),f);b.position.set(-.18,.66,.26),b.rotation.y=-.35;const F=b.clone();F.position.x=.18,F.rotation.y=.35,c.add(J,ut,ft,C,b,F)}const W=new E(new sn(.255,.095,14,28),R);W.rotation.x=Math.PI/2,W.scale.set(1.08,.94,1),W.position.y=1.2,W.castShadow=!0,c.add(W);const j=(J,ut,ft,C,b)=>{const F=new Jt,K=new E(new lt(.11,C,.05),R);return F.add(K),F.position.set(J,ut,ft),F.rotation.set(-.14,0,b),F},at=j(t?-.06:.06,1.08,.29,t?.18:.12,t?.06:-.05),Z=j(t?.05:-.04,1.1,.275,.1,t?-.06:.04);c.add(at,Z);const gt=J=>{const ut=new Jt;ut.position.set(J,1.08,0);const ft=new E(new Gi(.09,.29,10,14),d);ft.position.y=-.2,ft.castShadow=!0;const C=new E(new sn(.094,.024,8,16),f);C.rotation.x=Math.PI/2,C.position.y=-.35;const b=new E(new se(.086,14,12),u);return b.position.y=-.43,ut.add(ft,C,b),ut},Q=gt(-.34),bt=gt(.34);if(!t){const J=new E(new sn(.086,.02,8,16),new X({color:"#1b2c4e",roughness:.55}));J.rotation.x=Math.PI/2,J.position.y=-.37;const ut=new E(new lt(.072,.02,.058),new X({color:"#121c30",emissive:"#385888",emissiveIntensity:.28,roughness:.25}));ut.position.set(0,-.37,.088),bt.add(J,ut)}c.add(Q,bt);const Rt=new Jt,St=new E(new Et(.014,.014,.48,6),new X({color:14540253}));St.position.set(0,.2,.12),St.rotation.x=.72;const he=new E(new se(.065,8,8),new Xt({color:16774072}));he.position.set(0,.38,.28),Rt.add(St,he),Rt.position.set(0,-.42,.06),Rt.visible=!1,bt.add(Rt);const te=new Jt;te.position.set(0,1.62,0),te.scale.setScalar(1.07);const ot=new E(new se(.415,32,26),u);ot.scale.set(1.04,.94,.98),ot.castShadow=!0,te.add(ot);const wt=new E(new se(.044,12,10),u);wt.position.set(0,-.055,.4),wt.scale.set(1,.82,.85),te.add(wt);for(const J of[-.41,.41]){const ut=new E(new se(.088,12,10),u);ut.position.set(J,-.045,-.02),ut.scale.set(.62,.96,.72),te.add(ut)}const Ut=new Jt,xt=new Jt;xt.visible=!1;const Yt=new X({color:"#1b1412",roughness:.12,metalness:.1}),Me=new Xt({color:"#ffffff"}),kt=new X({color:_,roughness:.75}),Ce=new Xt({color:t?"#f28ca6":"#ea8e92",transparent:!0,opacity:.46});for(const J of[-1,1]){const ut=J*.145,ft=new E(new se(t?.068:.062,16,14),Yt);ft.position.set(ut,0,.355),ft.scale.set(.92,t?1.15:1.05,.6);const C=new E(new se(.022,10,10),Me);C.position.set(ut-.018,.024,.392);const b=new E(new se(.011,8,8),Me);b.position.set(ut+.018,-.02,.392),Ut.add(ft,C,b);const F=new E(new sn(.056,.014,8,16,Math.PI),kt);F.position.set(ut,-.01,.365),F.rotation.z=Math.PI,xt.add(F);const K=new E(new sn(.058,.013,6,14,Math.PI*.75),kt);K.position.set(ut,.088,.355),K.rotation.z=Math.PI*.125,te.add(K);const rt=new E(new Co(.062,16),Ce);rt.position.set(J*.225,-.088,.34),rt.rotation.y=J*.52,te.add(rt)}te.add(Ut,xt);const ht=new E(new sn(.048,.011,6,14,Math.PI*.78),new X({color:t?"#c46268":"#7a4538",roughness:.65}));if(ht.position.set(0,-.13,.375),ht.rotation.z=Math.PI+Math.PI*.11,te.add(ht),!t){const J=new E(new sn(.06,.0065,6,14,Math.PI*.68),new X({color:"#4a3c33",roughness:.88,transparent:!0,opacity:.42}));J.position.set(0,-.168,.388),J.rotation.z=Math.PI*.16,te.add(J);const ut=new E(new se(.022,10,10),new X({color:"#e2e6ef",metalness:.88,roughness:.16}));ut.position.set(.455,-.09,0),te.add(ut)}const tt=t?new X({color:(i==null?void 0:i.glasses)||"#ebe2d4",roughness:.25,metalness:.08,transparent:!0,opacity:.78}):new X({color:(i==null?void 0:i.glasses)||"#1b1d24",roughness:.32,metalness:.15}),D=t?tt:new X({color:"#c8cdd6",metalness:.75,roughness:.25});for(const J of[-1,1]){const ut=t?new E(new sn(.105,.015,8,22),tt):new E(new lt(.2,.018,.022),tt);if(t)ut.position.set(J*.145,0,.405),ut.scale.set(1.06,.94,1),te.add(ut);else{const C=new Jt;C.position.set(J*.145,0,.408),C.add(new E(new lt(.205,.02,.02),tt).translateY(.068)),C.add(new E(new lt(.205,.016,.02),tt).translateY(-.068)),C.add(new E(new lt(.018,.15,.02),tt).translateX(J*.098)),C.add(new E(new lt(.018,.15,.02),tt).translateX(-J*.098)),te.add(C)}const ft=new E(new lt(.014,.016,.34),D);ft.position.set(J*.33,0,.2),ft.rotation.y=-J*.42,te.add(ft)}const Zt=new E(new lt(.088,.016,.018),tt);Zt.position.set(0,.02,.415),te.add(Zt);const dt=new E(new se(.435,28,22,0,Math.PI*2,0,Math.PI*.56),y);if(dt.position.set(0,.055,-.055),dt.rotation.x=-.28,dt.castShadow=!0,te.add(dt),t){[[[0,.38,-.2],[0,.1,-.39],[.02,-.32,-.38],[0,-.78,-.42]],[[-.18,.36,-.16],[-.24,.05,-.37],[-.2,-.34,-.36],[-.26,-.76,-.39]],[[.18,.36,-.16],[.24,.05,-.37],[.2,-.34,-.36],[.26,-.76,-.39]],[[-.33,.26,-.06],[-.41,-.08,-.16],[-.36,-.46,-.16],[-.4,-.7,-.2]],[[.33,.26,-.06],[.41,-.08,-.16],[.36,-.46,-.16],[.4,-.7,-.2]],[[-.08,.42,.04],[-.24,.28,.26],[-.35,.02,.22],[-.32,-.36,.2]],[[.08,.42,.04],[.24,.28,.26],[.35,.02,.22],[.32,-.36,.2]]].forEach(ft=>te.add(zu(ft,.132,.068,y)));const ut=new E(new se(.455,28,22,0,Math.PI*2,0,Math.PI*.5),y);ut.position.set(0,.085,-.06),ut.rotation.x=-.24,ut.castShadow=!0,te.add(ut)}else[[[-.12,.43,0],[-.12,.34,.26],[-.04,.26,.35]],[[-.04,.45,.02],[.1,.35,.29],[.22,.24,.34]],[[.14,.41,-.02],[.26,.28,.24],[.34,.15,.25]],[[-.24,.38,-.04],[-.34,.24,.18],[-.38,.1,.18]],[[-.04,.44,-.08],[0,.32,-.34],[0,.02,-.38]],[[-.2,.38,-.14],[-.24,.22,-.34],[-.2,0,-.34]],[[.2,.38,-.14],[.24,.22,-.34],[.2,0,-.34]],[[-.3,.32,-.12],[-.38,.12,-.16],[-.34,-.1,-.18]],[[.3,.32,-.12],[.38,.12,-.16],[.34,-.1,-.18]]].forEach(ut=>te.add(zu(ut,.115,.052,y)));c.add(te);const Nt=H1(e);return Nt.sp.position.y=(t?2.44:2.42)*s,n.add(Nt.sp),n.userData={body:c,shadow:r,footRing:a,legL:T,legR:w,armL:Q,armR:bt,head:te,openEyes:Ut,closedEyes:xt,scarfTailA:at,scarfTailB:Z,sitDrop:o,sparkler:Rt,sparkTip:he,shirtMat:d,shirtDarkMat:f,scarfMat:R,scarfColorHex:v,innerMat:L,pantsMat:p,bootMat:x,laceMat:m,soleMat:g,hairMat:y,browMat:kt,skinMat:u,glassFrameMat:tt,label:Nt,blinkTimer:2.2+Math.random()*2.6,blinking:!1,handBlend:0},n}class G1{constructor(t,e){this.scene=t,this.role="A",this.charA=Ou(e.lookA,!1,e.senderName),this.charB=Ou(e.lookB,!0,e.recipientName),this.charA.position.set(S.start[0]-.41,0,S.start[2]),this.charB.position.set(S.start[0]+.41,0,S.start[2]),this.charA.rotation.y=Math.PI,this.charB.rotation.y=Math.PI,t.add(this.charA,this.charB),this.keys=new Set,this.joystick={x:0,y:0},this.clickTarget=null,this.camYaw=0,this.camPitch=.14,this.camDist=6.4,this.lockedScene=!1,this.dancing=!1,this.eyesClosed=!1,this.carrying=!1,this.seated=!1,this.leanAmount=0,this.sparklersOn=!1,this.stepTimer=0,this.sparkTimer=0,this.carryHeartTimer=0,this.moving=!1,this.partnerFollow=!0,this.remoteMode=!1,this.remoteTarget=null,this.remoteSparkler=!1,this.remoteSparkTimer=0,this.cameraOverride=null,this.romanticLean=!1,this.kissing=!1,this.danceMode="normal",this.boothPose=null}get leader(){return this.role==="A"?this.charA:this.charB}get partner(){return this.role==="A"?this.charB:this.charA}setRole(t){this.role=t}setEyesClosed(t){this.eyesClosed=t,[this.charA,this.charB].forEach(e=>{e.userData.openEyes.visible=!t,e.userData.closedEyes.visible=t})}setLabelsVisible(t){this.charA.userData.label.sp.visible=t,this.charB.userData.label.sp.visible=t}setSeated(t,e=!1){this.seated=t,this.leanAmount=e?.14:0,[[this.charA,-1],[this.charB,1]].forEach(([n,s])=>{const{body:o,shadow:r,footRing:a,legL:c,legR:l,armL:u,armR:h}=n.userData;r&&(r.visible=!t),a&&(a.visible=!t),t?(o.position.y=n.userData.sitDrop??-.195,c.rotation.x=-Math.PI*.48,l.rotation.x=-Math.PI*.48,c.rotation.z=0,l.rotation.z=0,u.rotation.x=-.35,h.rotation.x=-.35,u.rotation.z=0,h.rotation.z=0,o.rotation.z=e?s*.13:0,o.rotation.x=0):(o.position.y=0,c.rotation.x=0,l.rotation.x=0,c.rotation.z=0,l.rotation.z=0,u.rotation.x=0,h.rotation.x=0,u.rotation.z=0,h.rotation.z=0,o.rotation.z=0,o.rotation.x=0)})}applyIdentity(t){const e=(s,o)=>{const{canvas:r,tex:a}=s.userData.label,c=r.getContext("2d");c.clearRect(0,0,256,64),c.font="800 32px Nunito, sans-serif",c.textAlign="center",c.textBaseline="middle",c.lineWidth=7,c.strokeStyle="rgba(18, 22, 48, 0.88)",c.strokeText(o,128,34),c.fillStyle="#eceff5",c.fillText(o,128,34),a.needsUpdate=!0};e(this.charA,t.senderName),e(this.charB,t.recipientName);const n=(s,o,r)=>{const a=s.userData,c=d=>(o==null?void 0:o[d])||r[d],l=o!=null&&o.shirt&&!ef.has(o.shirt.toLowerCase())?o.shirt:r.shirt;a.shirtMat.color.set(l),a.shirtDarkMat&&a.shirtDarkMat.color.set(l).multiplyScalar(.76),a.pantsMat&&a.pantsMat.color.set(c("pants")),a.innerMat&&a.innerMat.color.set(c("inner")),a.bootMat&&a.bootMat.color.set(c("boots")),a.laceMat&&a.laceMat.color.set(c("laces")),a.soleMat&&a.soleMat.color.set(c("soles")),a.hairMat&&a.hairMat.color.set(c("hair")),a.browMat&&a.browMat.color.set(c("hair")),a.glassFrameMat&&a.glassFrameMat.color.set(c("glasses"));const u=c("skin");a.skinMat&&(a.skinMat.color.set(u),a.skinMat.emissive.set(u));const h=c("scarf");a.scarfMat&&a.scarfColorHex!==h&&(a.scarfMat.map&&a.scarfMat.map.dispose(),a.scarfMat.map=tf(h),a.scarfMat.needsUpdate=!0,a.scarfColorHex=h)};n(this.charA,t.lookA,{shirt:"#1f304f",scarf:"#3b414d",inner:"#8a909b",pants:"#2c323d",boots:"#573b29",laces:"#2d3548",soles:"#2b221c",hair:"#18181c",skin:"#e6b899",glasses:"#1b1d24"}),n(this.charB,t.lookB,{shirt:"#6ba6d6",scarf:"#f2ebd9",inner:"#f4f1ea",pants:"#364050",boots:"#9c714c",laces:"#f2ece0",soles:"#2b221c",hair:"#261914",skin:"#f0cab0",glasses:"#ebe2d4"})}clampToIsland(t,e){const n=t>27.5&&t<43.8&&Math.abs(e)<1.65,s=Math.atan2(S.boat[2],S.boat[0]),o=Math.cos(s),r=Math.sin(s),a=t*o+e*r,c=Math.abs(-t*r+e*o),l=a>Si(s)-5.4&&a<Si(s)+2.8&&c<.85;if(!n&&!l){const u=Math.atan2(e,t),h=Si(u)-1.3,d=Math.hypot(t,e);if(d>h){const f=h/d;t*=f,e*=f}}for(const[u,h,d]of P1){const f=t-u,p=e-h,x=Math.hypot(f,p),g=d+.36;if(x<g&&x>.001){const m=(g-x)/x;t+=f*m,e+=p*m}}return{x:t,z:e}}update(t,e,n){let s=0,o=0;if(!this.lockedScene){let h=0,d=0;if((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(d-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(d+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(h-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(h+=1),(Math.abs(this.joystick.x)>.05||Math.abs(this.joystick.y)>.05)&&(h+=this.joystick.x,d+=this.joystick.y),Math.hypot(h,d)>.05){const f=Math.hypot(h,d);h/=Math.max(1,f),d/=Math.max(1,f);const p=Math.sin(this.camYaw),x=Math.cos(this.camYaw);s=h*x+d*p,o=-h*p+d*x}}const r=this.carrying?2.6:3.1,a=Math.hypot(s,o)>.02;if(this.moving=a,a){const h=this.clampToIsland(this.leader.position.x+s*r*t,this.leader.position.z+o*r*t);if(this.leader.position.x=h.x,this.leader.position.z=h.z,this.leader.rotation.y=Pc(this.leader.rotation.y,Math.atan2(s,o),t*11),this.stepTimer-=t,this.stepTimer<=0){const d=this.leader.position.x,f=this.leader.position.z,p=Math.hypot(d,f),x=d>27.8&&Math.abs(f)<1.95?"wood":p<7.4||Math.abs(d)<2.2?"stone":p>24.4?"sand":"grass";_e.step(x),this.stepTimer=.44}}const c=this.leader.position;if(this.lockedScene||(c.y=c.x>27.8&&Math.abs(c.z)<1.95?.42:0),this.carrying&&!this.lockedScene){const h=-Math.sin(this.leader.rotation.y)*.27,d=-Math.cos(this.leader.rotation.y)*.27;this.partner.position.set(c.x+h,c.y+.57,c.z+d),this.partner.rotation.y=this.leader.rotation.y;const f=this.partner.userData;f.legL.rotation.x=-1.05,f.legR.rotation.x=-1.05,f.legL.rotation.z=-.28,f.legR.rotation.z=.28,f.armL.rotation.x=-1.1,f.armR.rotation.x=-1.1,f.body.position.y=Math.abs(Math.sin(e*10.2))*(a?.04:.014),f.head.rotation.z=Math.sin(e*2.4)*.045,this.carryHeartTimer-=t,this.carryHeartTimer<=0&&(this.carryHeartTimer=1.15,n.spawnHeart(c.x+(Math.random()-.5)*.65,c.y+1.77,c.z+(Math.random()-.5)*.42))}else if(this.remoteMode&&this.remoteTarget&&!this.lockedScene&&!this.seated){const h=this.remoteTarget,d=Math.min(1,t*12);this.partner.position.x=we.lerp(this.partner.position.x,h.x,d),this.partner.position.y=we.lerp(this.partner.position.y,h.y??0,d),this.partner.position.z=we.lerp(this.partner.position.z,h.z,d),this.partner.rotation.y=Pc(this.partner.rotation.y,h.yaw??0,d),this.animateChar(this.partner,!!h.moving,e,!!h.dancing,!1)}else if(this.partnerFollow&&!this.lockedScene&&!this.seated){const h=this.leader.rotation.y+(this.role==="A"?-Math.PI/2:Math.PI/2),d=c.x+Math.sin(h)*.82,f=c.z+Math.cos(h)*.82,p=this.clampToIsland(d,f),x=p.x-this.partner.position.x,g=p.z-this.partner.position.z,m=Math.hypot(x,g),_=Math.min(1,t*(a?10.5:6.5));this.partner.position.x=we.lerp(this.partner.position.x,p.x,_),this.partner.position.z=we.lerp(this.partner.position.z,p.z,_),this.partner.rotation.y=Pc(this.partner.rotation.y,this.leader.rotation.y,Math.min(1,t*10)),this.partner.position.y=this.partner.position.x>27.8&&Math.abs(this.partner.position.z)<1.95?.42:0;const y=a||m>.08;this.animateChar(this.partner,y,e,this.dancing,!1)}if(this.boothPose){const h=this.boothPose,d=this.charA.userData,f=this.charB.userData,p=()=>[d,f].forEach(x=>{x.body.rotation.set(0,0,0),x.head.rotation.set(0,0,0),x.armL.rotation.set(0,0,0),x.armR.rotation.set(0,0,0),x.legL.rotation.set(0,0,0),x.legR.rotation.set(0,0,0),x.shadow&&(x.shadow.visible=!0),x.footRing&&(x.footRing.visible=!0)});if(h==="sit"||h==="lean")this.seated=!0,this.romanticLean=h==="lean",this.leanAmount=h==="lean"?0:.1;else{this.seated=!1,this.romanticLean=!1,p();const x=Math.sin(e*2.4)*.02;d.body.position.y=x,f.body.position.y=x,h==="cheer"?(d.body.position.y=Math.abs(Math.sin(e*5.2))*.09,f.body.position.y=Math.abs(Math.sin(e*5.2+.35))*.09,d.armL.rotation.z=-2.45,d.armR.rotation.z=2.45,f.armL.rotation.z=-2.45,f.armR.rotation.z=2.45,d.armL.rotation.x=-.25,d.armR.rotation.x=-.25,f.armL.rotation.x=-.25,f.armR.rotation.x=-.25,d.head.rotation.z=-.06,f.head.rotation.z=.06):h==="wave"?(d.armL.rotation.z=-2.35-Math.sin(e*7.2)*.28,d.armL.rotation.x=-.22,d.armR.rotation.z=.35,f.armR.rotation.z=2.35+Math.sin(e*7.2)*.28,f.armR.rotation.x=-.22,f.armL.rotation.z=-.35,d.head.rotation.z=-.06,f.head.rotation.z=.06):h==="heart"?(d.armR.rotation.set(-.22,0,2.52),f.armL.rotation.set(-.22,0,-2.52),d.armL.rotation.set(-.35,0,-.78),f.armR.rotation.set(-.35,0,.78),d.head.rotation.set(0,0,-.14),f.head.rotation.set(0,0,.14),d.body.rotation.set(0,0,-.06),f.body.rotation.set(0,0,.06)):h==="carry"&&(f.legL.rotation.x=-1.05,f.legR.rotation.x=-1.05,f.legL.rotation.z=-.28,f.legR.rotation.z=.28,f.armL.rotation.x=-1.15,f.armR.rotation.x=-1.15,f.armL.rotation.z=-.12,f.armR.rotation.z=.12,d.armL.rotation.x=-.55,d.armR.rotation.x=-.55,d.armL.rotation.z=-.2,d.armR.rotation.z=.2,f.head.rotation.z=Math.sin(e*2.4)*.06,f.shadow&&(f.shadow.visible=!1),f.footRing&&(f.footRing.visible=!1))}}if(this.seated)[[this.charA,-1,0],[this.charB,1,1.3]].forEach(([h,d,f])=>{const p=h.userData;p.body.position.y=(p.sitDrop??-.195)+Math.sin(e*2.1+f)*.017,p.legL.rotation.x=-Math.PI*.48+Math.sin(e*1.9+f)*.05,p.legR.rotation.x=-Math.PI*.48-Math.sin(e*1.9+f)*.05,p.scarfTailA&&(p.scarfTailA.rotation.x=-.18+Math.sin(e*2.8+f)*.06),p.scarfTailB&&(p.scarfTailB.rotation.x=-.18+Math.sin(e*3.1+f+.7)*.07),this.romanticLean?d===-1?(p.body.rotation.set(0,0,-.07+Math.sin(e*1.1)*.012),p.head.rotation.set(0,.08,-.08),p.armR.rotation.set(-.25,0,.42),p.armL.rotation.set(-.35,0,0)):(p.body.rotation.set(0,0,.16+Math.sin(e*1.1)*.014),p.head.rotation.set(0,-.14,.28+Math.sin(e*1.3)*.02),p.armL.rotation.set(-.34,0,-.56),p.armR.rotation.set(-.35,0,0)):(p.head.rotation.set(0,Math.sin(e*.9+f)*.09,Math.sin(e*1.4+f)*.035),p.body.rotation.set(0,0,this.leanAmount?d*.13:0),p.armL.rotation.set(-.35,0,0),p.armR.rotation.set(-.35,0,0))});else if(this.kissing&&this.lockedScene){const h=this.charA.userData,d=this.charB.userData,f=Math.sin(e*2.2)*.014;h.body.position.y=f,d.body.position.y=f,h.body.rotation.set(.14,0,0),d.body.rotation.set(.14,0,0),h.head.rotation.set(-.08,0,.14),d.head.rotation.set(-.06,0,-.14),h.legL.rotation.set(0,0,0),h.legR.rotation.set(0,0,0),d.legL.rotation.set(0,0,0),d.legR.rotation.set(0,0,0),h.armL.rotation.set(-.92,0,-.35),h.armR.rotation.set(-.92,0,.35),d.armL.rotation.set(-1.12,0,-.25),d.armR.rotation.set(-1.12,0,.25)}else this.dancing&&this.lockedScene?this.danceMode==="couple"?(this.animateChar(this.charA,!1,e,!0,!1),this.animateChar(this.charB,!1,e+Math.PI/2.2,!0,!1)):(this.animateChar(this.charA,!1,e,!0,!1),this.animateChar(this.charB,!1,e+(this.danceMode==="circles"?.5:.28),!0,!1)):this.boothPose||this.animateChar(this.leader,a,e,this.dancing,this.carrying);[this.charA,this.charB].forEach(h=>{const d=h.userData;if(this.eyesClosed){d.openEyes.visible=!1,d.closedEyes.visible=!0;return}d.blinkTimer-=t,!d.blinking&&d.blinkTimer<=0?(d.blinking=!0,d.blinkTimer=.13,d.openEyes.visible=!1,d.closedEyes.visible=!0):d.blinking&&d.blinkTimer<=0&&(d.blinking=!1,d.blinkTimer=2.8+Math.random()*2.8,d.openEyes.visible=!0,d.closedEyes.visible=!1)});const u=!this.lockedScene&&!this.seated&&!this.dancing&&!this.carrying&&!this.kissing&&!this.boothPose&&!this.sparklersOn&&this.leader.position.distanceTo(this.partner.position)<1.15?1:0;if(this.charA.userData.handBlend=we.lerp(this.charA.userData.handBlend,u,Math.min(1,t*8)),this.charB.userData.handBlend=we.lerp(this.charB.userData.handBlend,u,Math.min(1,t*8)),!this.seated&&!this.dancing&&!this.carrying&&!this.kissing&&!this.boothPose){const h=this.charA.userData.handBlend,d=this.charB.userData.handBlend;if(this.charA.userData.armL.rotation.z=-.5*h,this.charA.userData.armR.rotation.z=0,this.charB.userData.armR.rotation.z=.5*d,this.charB.userData.armL.rotation.z=0,h>.1){const f=a?Math.sin(e*7.4)*.12:Math.sin(e*1.8)*.03;this.charA.userData.armL.rotation.x=we.lerp(this.charA.userData.armL.rotation.x,f-.14,h),this.charB.userData.armR.rotation.x=we.lerp(this.charB.userData.armR.rotation.x,f-.14,d)}}if(this.remoteMode){if(this.leader.userData.sparkler.visible=this.sparklersOn,this.partner.userData.sparkler.visible=this.remoteSparkler,this.sparklersOn&&(this.sparkTimer-=t,this.sparkTimer<=0)){this.sparkTimer=.08;const h=new P;this.leader.userData.sparkTip.getWorldPosition(h),n.spawnSparklerTrail(h.x,h.y,h.z)}if(this.remoteSparkler&&(this.remoteSparkTimer-=t,this.remoteSparkTimer<=0)){this.remoteSparkTimer=.08;const h=new P;this.partner.userData.sparkTip.getWorldPosition(h),n.spawnSparklerTrail(h.x,h.y,h.z)}}else if(this.charA.userData.sparkler.visible=this.sparklersOn,this.charB.userData.sparkler.visible=this.sparklersOn,this.sparklersOn&&(this.sparkTimer-=t,this.sparkTimer<=0)){this.sparkTimer=.08;const h=new P;this.charA.userData.sparkTip.getWorldPosition(h),n.spawnSparklerTrail(h.x,h.y,h.z),this.charB.userData.sparkTip.getWorldPosition(h),n.spawnSparklerTrail(h.x,h.y,h.z)}}animateChar(t,e,n,s,o){const{body:r,legL:a,legR:c,armL:l,armR:u,head:h,scarfTailA:d,scarfTailB:f}=t.userData;if(s){if(this.danceMode==="energetic"){const p=n*10.6;r.position.y=Math.abs(Math.sin(p))*.21,r.rotation.x=Math.sin(p*.5)*.08,r.rotation.z=Math.sin(p*.5)*.18,r.rotation.y=Math.sin(p*.5)*.34,l.rotation.x=-.95+Math.sin(p)*.95,u.rotation.x=-.95-Math.sin(p)*.95,l.rotation.z=-.75-Math.abs(Math.sin(p))*1.45,u.rotation.z=.75+Math.abs(Math.cos(p))*1.45,a.rotation.x=Math.sin(p)*.44,c.rotation.x=-Math.sin(p)*.44,h.rotation.z=Math.sin(p*.5)*.16,h.rotation.y=Math.sin(p*.25)*.18,d&&(d.rotation.x=-.45+Math.sin(p)*.32),f&&(f.rotation.x=-.4+Math.cos(p)*.28);return}if(this.danceMode==="couple"){const p=n*2.2,x=t===this.charB,g=x?-1:1;r.position.y=Math.abs(Math.sin(p))*.055,r.rotation.x=.06,r.rotation.z=Math.sin(p)*.095*g,r.rotation.y=Math.sin(p*.5)*.08*g,x?(l.rotation.set(-1.05+Math.sin(p)*.06,0,-.26),u.rotation.set(-1.05-Math.sin(p)*.06,0,.26)):(l.rotation.set(-.88+Math.sin(p)*.06,0,-.34),u.rotation.set(-.88-Math.sin(p)*.06,0,.34)),a.rotation.x=Math.sin(p)*.14*g,c.rotation.x=-Math.sin(p)*.14*g,h.rotation.x=-.04,h.rotation.z=Math.sin(p*.5)*.12*g,h.rotation.y=Math.sin(p*.35)*.08,d&&(d.rotation.x=-.2+Math.sin(p)*.12),f&&(f.rotation.x=-.18+Math.cos(p)*.1);return}if(this.danceMode==="circles"){const p=n*8.2;r.position.y=Math.abs(Math.sin(p))*.13,r.rotation.x=0,r.rotation.z=Math.sin(p*.5)*.14,r.rotation.y=Math.sin(p*.5)*.22,l.rotation.x=-.65+Math.sin(p)*.45,u.rotation.x=-.65-Math.sin(p)*.45,l.rotation.z=-.45-Math.abs(Math.sin(p))*.65,u.rotation.z=.45+Math.abs(Math.cos(p))*.65,a.rotation.x=Math.sin(p)*.24,c.rotation.x=-Math.sin(p)*.24,h.rotation.z=Math.sin(p*.5)*.12,h.rotation.y=Math.sin(p*.25)*.1,d&&(d.rotation.x=-.28+Math.sin(p)*.2),f&&(f.rotation.x=-.24+Math.cos(p)*.18);return}r.position.y=Math.abs(Math.sin(n*7.2))*.11,r.rotation.x=0,r.rotation.y=0,r.rotation.z=Math.sin(n*3.6)*.1,l.rotation.x=-.52+Math.sin(n*7.2)*.38,u.rotation.x=-.52-Math.sin(n*7.2)*.38,a.rotation.x=Math.sin(n*7.2)*.18,c.rotation.x=-Math.sin(n*7.2)*.18,h.rotation.z=Math.sin(n*3.6)*.09,h.rotation.y=Math.sin(n*1.8)*.08,d&&(d.rotation.x=-.25+Math.sin(n*7.2)*.18),f&&(f.rotation.x=-.22+Math.cos(n*7.2)*.16);return}if(r.rotation.z=0,r.rotation.y=0,h.rotation.x=0,a.rotation.z=0,c.rotation.z=0,e){const p=Math.sin(n*7.4)*.48;r.position.y=Math.abs(Math.sin(n*7.4))*.056,r.rotation.x=.04,h.rotation.z=Math.sin(n*3.7)*.032,h.rotation.y=Math.sin(n*1.85)*.04,a.rotation.x=p,c.rotation.x=-p,l.rotation.x=o?-1.1:-p*.68,u.rotation.x=this.sparklersOn?-1.9+Math.sin(n*8)*.3:o?-1.1:p*.68,d&&(d.rotation.x=-.26+Math.sin(n*7.4)*.1),f&&(f.rotation.x=-.22+Math.cos(n*7.4)*.09)}else r.position.y=Math.sin(n*2.2)*.025,r.rotation.x=0,h.rotation.z=Math.sin(n*1.1)*.025,h.rotation.y=Math.sin(n*.65)*.07,a.rotation.x*=.82,c.rotation.x*=.82,l.rotation.x=o?-1.1:Math.sin(n*1.8)*.045,u.rotation.x=this.sparklersOn?-2+Math.sin(n*5.2)*.35:o?-1.1:-Math.sin(n*1.8)*.045,d&&(d.rotation.x=-.18+Math.sin(n*2.3)*.05),f&&(f.rotation.x=-.18+Math.sin(n*2.6+.8)*.06)}updateCamera(t,e,n=[]){if(this.cameraOverride){if(this.cameraOverride.snap)t.position.copy(this.cameraOverride.pos),this.cameraOverride.snap=!1;else{const g=this.cameraOverride.lerp??3.8;t.position.lerp(this.cameraOverride.pos,Math.min(1,e*g))}t.lookAt(this.cameraOverride.look);const x=this.cameraOverride.fov??46;Math.abs(t.fov-x)>.05&&(t.fov=we.lerp(t.fov,x,Math.min(1,e*4)),t.updateProjectionMatrix());for(const g of n)if(g.kind==="fade"&&g.mats)for(const m of g.mats){const _=we.lerp(m.mat.opacity,m.base,Math.min(1,e*8));m.mat.opacity=_,m.mat.depthWrite=_>.95}return}Math.abs(t.fov-46)>.05&&(t.fov=we.lerp(t.fov,46,Math.min(1,e*4)),t.updateProjectionMatrix());const s=this.leader.position.clone().add(new P(0,1.02,0));let o=this.camDist;const r=Math.sin(this.camYaw)*Math.cos(this.camPitch),a=Math.sin(this.camPitch),c=Math.cos(this.camYaw)*Math.cos(this.camPitch),l=r*o,u=c*o,h=l*l+u*u||1e-4;for(const x of n){const g=((x.x-s.x)*l+(x.z-s.z)*u)/h,m=Math.max(0,Math.min(1,g)),_=s.x+l*m,y=s.z+u*m,v=s.y+a*o*m,I=Math.hypot(_-x.x,y-x.z),R=Math.hypot(s.x+l-x.x,s.z+u-x.z),L=m>.06&&I<x.radius&&v<x.topY+.6||R<x.radius+.4&&s.y+a*o<x.topY+.9;if(x.kind==="solid"&&L){const U=Math.max(2.4,o*m-x.radius*.55);o=Math.min(o,U)}else if(x.kind==="fade"&&x.mats){const U=L?.16:1,T=L?12:7;for(const w of x.mats){const N=w.base*U,V=we.lerp(w.mat.opacity,N,Math.min(1,e*T));w.mat.opacity=V,w.mat.depthWrite=V>.95}}}const d=new P(s.x+r*o,Math.max(.45,s.y+a*o),s.z+c*o),f=Math.hypot(d.x,d.z);if(f<3.45&&d.y<10.6){const x=f>.01?Math.atan2(d.z,d.x):0;d.x=Math.cos(x)*3.45,d.z=Math.sin(x)*3.45}const p=s.clone();this.camPitch<0&&(p.y+=-this.camPitch*8.5),t.position.lerp(d,Math.min(1,e*6)),t.lookAt(p)}}function Pc(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*Math.min(1,e)}class V1{constructor(t){this.scene=t,this.bursts=[],this.rockets=[],this.lanterns=[],this.promiseLanterns=[],this.sparkParticles=[],this.floatingHearts=[],this.skyWriteGroup=null,this.skyWriteLife=0,this.skySwarm=null,this.twoLightState={merge:0,boost:0,heart:!1};const e=document.createElement("canvas");e.width=64,e.height=64;const n=e.getContext("2d"),s=n.createRadialGradient(32,32,2,32,32,30);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.35,"rgba(255,244,210,0.85)"),s.addColorStop(1,"rgba(255,220,150,0)"),n.fillStyle=s,n.fillRect(0,0,64,64),this.glowTex=new en(e),this.heartSparkleGroup=null,this.midnightBanner=null,this.danceSpiral=null,this.burningPapers=[],this.flyingStars=[],this.twoLightParticles=null,this.twoLightMeta=[],this.initAmbientLanterns(),this.initFireflies(),this.initHeartTexture()}initHeartTexture(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,52,8,64,68,56);n.addColorStop(0,"rgba(255, 224, 236, 0.96)"),n.addColorStop(.55,"rgba(246, 172, 198, 0.86)"),n.addColorStop(1,"rgba(232, 134, 170, 0.65)"),e.fillStyle=n,e.beginPath(),e.moveTo(64,104),e.bezierCurveTo(18,74,14,30,44,26),e.bezierCurveTo(56,24,62,34,64,42),e.bezierCurveTo(66,34,72,24,84,26),e.bezierCurveTo(114,30,110,74,64,104),e.closePath(),e.fill(),this.heartTex=new en(t),this.heartTex.colorSpace=He}initTwoLightParticles(t,e){this.twoLightParticles&&this.scene.remove(this.twoLightParticles);const n=110,s=new Float32Array(n*3),o=new Float32Array(n*3);this.twoLightMeta=[],this.twoLightCenter={x:t,z:e};const r=new Ht(9161471),a=new Ht(16754386);for(let l=0;l<n;l++){const u=l%2===1,h=t+(u?.95:-.95),d=Math.random()*Math.PI*2,f=.25+Math.random()*.72,p=Math.random()*3.1;s[l*3]=h+Math.cos(d)*f,s[l*3+1]=p,s[l*3+2]=e+Math.sin(d)*f;const x=u?a:r;o[l*3]=x.r,o[l*3+1]=x.g,o[l*3+2]=x.b,this.twoLightMeta.push({isPink:u,a:d,r:f,y:p,spd:.55+Math.random()*.75,ht:l/n*Math.PI*2})}const c=new Ne;c.setAttribute("position",new Ge(s,3)),c.setAttribute("color",new Ge(o,3)),this.twoLightParticles=new ti(c,new Yn({map:this.glowTex,size:.28,vertexColors:!0,transparent:!0,opacity:.85,depthWrite:!1,blending:qe})),this.scene.add(this.twoLightParticles)}setTwoLightState(t=0,e=0,n=!1){this.twoLightState={merge:t,boost:e,heart:n}}spawnHeartSparkleRing(t,e,n){this.heartSparkleGroup&&this.scene.remove(this.heartSparkleGroup);const s=240,o=new Float32Array(s*3),r=new Float32Array(s*3),a=new Ht(16749758),c=new Ht(16770802);for(let u=0;u<s;u++){const h=u/s*Math.PI*2,d=(Math.random()-.5)*.25,f=16*Math.pow(Math.sin(h),3)*.305+d,p=(13*Math.cos(h)-5*Math.cos(2*h)-2*Math.cos(3*h)-Math.cos(4*h))*.275+d;o[u*3]=t+f,o[u*3+1]=e+p,o[u*3+2]=n-.22+(Math.random()-.5)*.18;const x=u%3===0?c:a;r[u*3]=x.r,r[u*3+1]=x.g,r[u*3+2]=x.b}const l=new Ne;l.setAttribute("position",new Ge(o,3)),l.setAttribute("color",new Ge(r,3)),this.heartSparkleGroup=new ti(l,new Yn({map:this.glowTex,size:.42,vertexColors:!0,transparent:!0,opacity:.94,depthWrite:!1,blending:qe})),this.scene.add(this.heartSparkleGroup)}showMidnightBanner(t,e,{x:n=0,y:s=14.3,z:o=4.2}={}){this.disposeMidnightBanner();const r=document.createElement("canvas");r.width=1600,r.height=300;const a=r.getContext("2d");a.clearRect(0,0,r.width,r.height);const c=a.createRadialGradient(800,150,40,800,150,680);c.addColorStop(0,"rgba(12, 18, 52, 0.72)"),c.addColorStop(.6,"rgba(12, 18, 52, 0.36)"),c.addColorStop(1,"rgba(12, 18, 52, 0)"),a.fillStyle=c,a.fillRect(0,0,1600,300);const l=String(t||"Shubham").trim(),u=String(e||"My Love").trim();let h=108;a.font=`700 ${h}px "Elsie Swash Caps", Georgia, serif`,a.textBaseline="middle";let d=148,f=a.measureText(l).width,p=a.measureText(u).width;if(f+d+p>1460){const U=1460/(f+d+p);h=Math.max(54,Math.floor(h*U)),d=Math.max(92,Math.floor(d*U)),a.font=`700 ${h}px "Elsie Swash Caps", Georgia, serif`,f=a.measureText(l).width,p=a.measureText(u).width}const g=(1600-(f+d+p))/2,m=152,_=(U,T,w)=>{a.textAlign=w,a.save(),a.lineJoin="round",a.lineWidth=18,a.strokeStyle="rgba(10, 15, 42, 0.92)",a.strokeText(U,T,m),a.shadowColor="rgba(255, 206, 128, 0.85)",a.shadowBlur=22,a.fillStyle="#fff9ec",a.fillText(U,T,m),a.restore()};_(l,g,"left"),_(u,g+f+d,"left");const y=g+f+d*.5,v=m-2;a.save(),a.translate(y,v),a.scale(1.05,1.05),a.shadowColor="rgba(255, 92, 156, 0.95)",a.shadowBlur=28,a.beginPath(),a.moveTo(0,38),a.bezierCurveTo(-56,6,-54,-46,-24,-46),a.bezierCurveTo(-9,-46,-2,-34,0,-24),a.bezierCurveTo(2,-34,9,-46,24,-46),a.bezierCurveTo(54,-46,56,6,0,38),a.closePath();const I=a.createLinearGradient(0,-44,0,38);I.addColorStop(0,"#ff9ecb"),I.addColorStop(1,"#ff4d8d"),a.fillStyle=I,a.fill(),a.lineWidth=6,a.strokeStyle="rgba(255, 240, 248, 0.9)",a.stroke(),a.restore();const R=new en(r);R.colorSpace=He;const L=new An(new wn({map:R,transparent:!0,opacity:1,depthWrite:!1,depthTest:!1}));L.position.set(n,s,o),L.scale.set(13.2,2.48,1),L.renderOrder=20,this.scene.add(L),this.midnightBanner={sprite:L,tex:R,age:0}}disposeMidnightBanner(){this.midnightBanner&&(this.scene.remove(this.midnightBanner.sprite),this.midnightBanner.tex.dispose(),this.midnightBanner.sprite.material.dispose(),this.midnightBanner=null)}startDanceSparkleSpiral(t,e,{baseY:n=.15,scale:s=1}={}){this.stopDanceSparkleSpiral();const o=220,r=new Float32Array(o*3),a=new Float32Array(o*3),c=[],l=new Ht(16770716),u=new Ht(16749762),h=new Ht(16775920);for(let x=0;x<o;x++){const g=x/o,m=x%3===0?u:x%3===1?l:h;a[x*3]=m.r,a[x*3+1]=m.g,a[x*3+2]=m.b;const _=g*Math.PI*2,y=16*Math.pow(Math.sin(_),3)*.145*s,v=(13*Math.cos(_)-5*Math.cos(2*_)-2*Math.cos(3*_)-Math.cos(4*_))*.135*s;c.push({f:g,angle0:g*Math.PI*6,radius0:(2.65-g%.5*.8)*s,y0:n+.2+g*3.1*s,hx:y,hy:n+1.95*s+v,hz:(Math.random()-.5)*.22,ph:Math.random()*Math.PI*2}),r[x*3]=t,r[x*3+1]=n+.3,r[x*3+2]=e}const d=new Ne;d.setAttribute("position",new Ge(r,3)),d.setAttribute("color",new Ge(a,3));const f=new Yn({map:this.glowTex,size:.32*s,vertexColors:!0,transparent:!0,opacity:.96,depthWrite:!1,blending:qe}),p=new ti(d,f);this.scene.add(p),this.danceSpiral={points:p,geo:d,mat:f,meta:c,cx:t,cz:e,age:0,baseY:n,scale:s}}stopDanceSparkleSpiral(){this.danceSpiral&&(this.scene.remove(this.danceSpiral.points),this.danceSpiral.geo.dispose(),this.danceSpiral.mat.dispose(),this.danceSpiral=null)}burnPaperNote(t,e=[18,0,14.2],n=null){const s=document.createElement("canvas");s.width=512,s.height=340;const o=s.getContext("2d"),r=(d=0)=>{o.clearRect(0,0,s.width,s.height),o.fillStyle=d>0?"#f0d6b0":"#fff8ea",o.fillRect(10,10,492,320),o.strokeStyle="rgba(180, 152, 120, 0.35)",o.lineWidth=2;for(let m=88;m<=290;m+=48)o.beginPath(),o.moveTo(36,m),o.lineTo(476,m),o.stroke();o.strokeStyle="rgba(160, 118, 80, 0.45)",o.lineWidth=4,o.strokeRect(12,12,488,316),o.fillStyle="#2d2320",o.font='italic 700 40px "Kalam", Georgia, serif',o.textAlign="center",o.textBaseline="middle";const f=String(t||"Letting go…").split(/\s+/),p=[];let x="";for(const m of f){const _=x?`${x} ${m}`:m;o.measureText(_).width>420&&x?(p.push(x),x=m):x=_}x&&p.push(x);const g=170-(p.length-1)*46/2;if(p.slice(0,4).forEach((m,_)=>o.fillText(m,256,g+_*46)),d>0){const m=280*(1-d*.72),_=o.createRadialGradient(256,170,Math.max(10,m*.55),256,170,Math.max(40,m*1.18));_.addColorStop(0,"rgba(0,0,0,0)"),_.addColorStop(.55,`rgba(255, 118, 24, ${Math.min(.92,d*1.3)})`),_.addColorStop(.82,`rgba(68, 26, 12, ${Math.min(.96,d*1.4)})`),_.addColorStop(1,"rgba(20, 8, 4, 0.98)"),o.fillStyle=_,o.fillRect(0,0,s.width,s.height)}};r(0);const a=new en(s);a.colorSpace=He;const c=new Xt({map:a,side:ln,transparent:!0,opacity:1}),l=new E(new Mn(1.52,1),c),u=new P(e[0]+.15,2.55,e[2]+1.55);l.position.copy(u);const h=new An(new wn({map:this.glowTex,color:16754242,transparent:!0,opacity:0,depthWrite:!1,blending:qe}));h.scale.set(2.4,2.4,1),l.add(h),this.scene.add(l),this.burningPapers.push({mesh:l,tex:a,mat:c,glow:h,drawPaper:r,startPos:u,firePos:new P(e[0],.65,e[2]),age:0,dur:5.2,sparkT:0,onComplete:n})}launchStarToTower(t,e,n=null){const s=new Ro;for(let u=0;u<10;u++){const h=u%2===0?.42:.18,d=u/10*Math.PI*2+Math.PI/2;u===0?s.moveTo(Math.cos(d)*h,Math.sin(d)*h):s.lineTo(Math.cos(d)*h,Math.sin(d)*h)}s.closePath();const o=new gs(s,{depth:.11,bevelEnabled:!0,bevelThickness:.03,bevelSize:.024,bevelSegments:2});o.center();const r=new Xt({color:16776420}),a=new Jt,c=new E(o,r),l=new An(new wn({map:this.glowTex,color:16770186,transparent:!0,opacity:.98,depthWrite:!1,blending:qe}));l.scale.set(2.9,2.9,1),a.add(c,l),a.position.copy(t),this.scene.add(a),this.flyingStars.push({grp:a,geo:o,mat:r,halo:l,from:t.clone(),to:e.clone(),age:0,dur:1.08,sparkT:0,onArrive:n})}initAmbientLanterns(){const t=[[-18,12,-16],[21,15,-22],[-26,18,6],[24,11,12],[-12,22,-28]],e=new Et(.24,.19,.48,10,1,!1);t.forEach(([n,s,o],r)=>{const a=new Xt({color:r%2===0?16766870:16772024}),c=new E(e,a);c.position.set(n,s,o);const l=new An(new wn({map:this.glowTex,color:16763768,transparent:!0,opacity:.42,depthWrite:!1,blending:qe}));l.scale.set(1.25,1.25,1),c.add(l),this.scene.add(c),this.lanterns.push({mesh:c,speed:.22+r%3*.08,phase:r*1.4,baseX:n,baseZ:o})})}initFireflies(){const e=new Float32Array(270);this.fireflyMeta=[];for(let o=0;o<90;o++){const r=Math.random()*Math.PI*2,a=3+Math.random()*20,c=Math.cos(r)*a,l=.7+Math.random()*3.8,u=Math.sin(r)*a;e[o*3]=c,e[o*3+1]=l,e[o*3+2]=u,this.fireflyMeta.push({x:c,y:l,z:u,phase:Math.random()*Math.PI*2,speed:.6+Math.random()*1.1})}const n=new Ne;n.setAttribute("position",new Ge(e,3));const s=new Yn({map:this.glowTex,color:16771235,size:.55,transparent:!0,opacity:.85,depthWrite:!1,blending:qe});this.fireflies=new ti(n,s),this.scene.add(this.fireflies)}launchRocket(t,e,n,s,o,r="heart",a=null,c=!1){const l=new P(t,.9,e),u=new An(new wn({map:this.glowTex,color:16774348,transparent:!0,opacity:.98,depthWrite:!1,blending:qe}));u.position.copy(l),u.scale.set(.92,.92,1),this.scene.add(u),this.rockets.push({head:u,sx:t,sy:.9,sz:e,tx:n,ty:s,tz:o,age:0,dur:.88+Math.random()*.24,sparkT:0,kind:r,colorHex:a,quiet:c})}launchFirework(t,e,n,s="peony",o=null,r=!1){const a=[16765286,16739211,7532509,12100095,16752488,16774087],c=new Ht(o??a[Math.floor(Math.random()*a.length)]),l=s==="heart"?96:s==="double"?112:s==="willow"?92:s==="chrysanthemum"?96:74,u=new Float32Array(l*3),h=new Float32Array(l*3),d=[],f=c.clone().offsetHSL(.45,.08,.05);for(let m=0;m<l;m++){u[m*3]=t,u[m*3+1]=e,u[m*3+2]=n;const _=s==="double"&&m>=l*.45,y=(_?f:c).clone();s!=="willow"&&y.offsetHSL((Math.random()-.5)*.06,0,(Math.random()-.5)*.12),h[m*3]=y.r,h[m*3+1]=y.g,h[m*3+2]=y.b;let v,I,R;if(s==="heart"){const L=m/l*Math.PI*2,U=16*Math.pow(Math.sin(L),3),T=13*Math.cos(L)-5*Math.cos(2*L)-2*Math.cos(3*L)-Math.cos(4*L),w=.5+Math.random()*.04;v=U*w,I=T*w,R=(Math.random()-.5)*1.1}else if(s==="ring"){const L=m/l*Math.PI*2,U=8.4+Math.random()*.8;v=Math.cos(L)*U,I=(Math.random()-.5)*1.4,R=Math.sin(L)*U}else if(s==="double")if(_){const L=(m-l*.45)/(l*.55)*Math.PI*2,U=9.2+Math.random()*.8;v=Math.cos(L)*U,I=Math.sin(L)*U*.92,R=(Math.random()-.5)*1.4}else{const L=m/(l*.45)*Math.PI*2,U=16*Math.pow(Math.sin(L),3),T=13*Math.cos(L)-5*Math.cos(2*L)-2*Math.cos(3*L)-Math.cos(4*L);v=U*.34,I=T*.34,R=(Math.random()-.5)*.6}else if(s==="chrysanthemum"){const L=Math.random()*2-1,U=Math.random()*Math.PI*2,T=Math.sqrt(1-L*L),w=9.4+m%2*1.4;v=Math.cos(U)*T*w,I=L*w,R=Math.sin(U)*T*w}else{const L=Math.random()*2-1,U=Math.random()*Math.PI*2,T=Math.sqrt(1-L*L),w=(s==="willow"?5.8:7.8)*(.45+Math.random()*.65);v=Math.cos(U)*T*w,I=L*w,R=Math.sin(U)*T*w}d.push({vx:v,vy:I,vz:R})}const p=new Ne;p.setAttribute("position",new Ge(u,3)),p.setAttribute("color",new Ge(h,3));const x=new Yn({map:this.glowTex,size:s==="willow"?.95:s==="heart"?1.25:1.15,vertexColors:!0,transparent:!0,opacity:1,depthWrite:!1,blending:qe}),g=new ti(p,x);if(this.scene.add(g),r||this.spawnSparkBurst(t,e,n,c.getHex(),14),r){const m=new Float32Array([t,Math.max(4,e-9),n,t,e,n]),_=new Ne;_.setAttribute("position",new Ge(m,3));const y=new Dd({color:16771518,transparent:!0,opacity:.36}),v=new Xp(_,y);this.scene.add(v),this.bursts.push({points:v,geo:_,mat:y,velocities:[],age:0,life:.9,gravity:0,isTrail:!0})}this.bursts.push({points:g,geo:p,mat:x,velocities:d,age:0,life:s==="willow"?3.1:s==="heart"?2.6:2.25,gravity:s==="willow"?3.8:s==="heart"?1.5:2.5}),r||_e.firework()}spawnSparkBurst(t,e,n,s=16769686,o=22){const r=new Float32Array(o*3),a=[];for(let h=0;h<o;h++)r[h*3]=t,r[h*3+1]=e,r[h*3+2]=n,a.push({vx:(Math.random()-.5)*3.8,vy:1.4+Math.random()*3.2,vz:(Math.random()-.5)*3.8});const c=new Ne;c.setAttribute("position",new Ge(r,3));const l=new Yn({map:this.glowTex,color:s,size:.55,transparent:!0,opacity:1,depthWrite:!1,blending:qe}),u=new ti(c,l);this.scene.add(u),this.sparkParticles.push({pts:u,geo:c,mat:l,vel:a,age:0,life:1.1})}spawnTwoLightsHeartArch(t,e,n=7){this.twoLightsHeart&&(this.scene.remove(this.twoLightsHeart),this.twoLightsHeart.geometry.dispose(),this.twoLightsHeart.material.dispose());const s=160,o=new Float32Array(s*3),r=new Float32Array(s*3),a=new Ht(16749250),c=new Ht(8176895);for(let u=0;u<s;u++){const h=u/s*Math.PI*2,d=16*Math.pow(Math.sin(h),3)*.14,f=(13*Math.cos(h)-5*Math.cos(2*h)-2*Math.cos(3*h)-Math.cos(4*h))*.13;o[u*3]=t+d,o[u*3+1]=2.1+f,o[u*3+2]=e+(Math.random()-.5)*.12;const p=d<0?c:a;r[u*3]=p.r,r[u*3+1]=p.g,r[u*3+2]=p.b}const l=new Ne;l.setAttribute("position",new Ge(o,3)),l.setAttribute("color",new Ge(r,3)),this.twoLightsHeart=new ti(l,new Yn({map:this.glowTex,size:.24,vertexColors:!0,transparent:!0,opacity:.92,depthWrite:!1,blending:qe})),this.twoLightsHeartLife=n,this.scene.add(this.twoLightsHeart)}disposeSkyWrite(){this.skySwarm&&(this.scene.remove(this.skySwarm.points),this.skySwarm.geo.dispose(),this.skySwarm.mat.dispose(),this.skySwarm=null),this.skyWriteGroup&&(this.scene.remove(this.skyWriteGroup),this.skyWriteGroup.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map&&t.material.map!==this.glowTex&&t.material.map.dispose(),t.material.dispose())}),this.skyWriteGroup=null)}_spawnJugnuSwarm(t,e=.36,n=19){if(this.disposeSkyWrite(),!t.length)return;const s=t.length,o=new Float32Array(s*3),r=new Float32Array(s*3),a=[];for(let h=0;h<s;h++){const d=t[h],f=Math.random()*Math.PI*2,p=9+Math.random()*14,x=d.x+Math.cos(f)*p,g=1.5+Math.random()*18,m=d.z+(Math.random()-.5)*14;o[h*3]=x,o[h*3+1]=g,o[h*3+2]=m;const _=d.color||new Ht(h%4===0?16775378:h%3===0?16765288:16771222);r[h*3]=_.r,r[h*3+1]=_.g,r[h*3+2]=_.b,a.push({sx:x,sy:g,sz:m,tx:d.x,ty:d.y,tz:d.z,delay:Math.random()*.65,dur:1.65+Math.random()*.75,ph:Math.random()*Math.PI*2,driftX:(Math.random()-.5)*6.5,driftY:4+Math.random()*9})}const c=new Ne;c.setAttribute("position",new Ge(o,3)),c.setAttribute("color",new Ge(r,3));const l=new Yn({map:this.glowTex,size:e,vertexColors:!0,transparent:!0,opacity:.98,depthWrite:!1,blending:qe}),u=new ti(c,l);this.scene.add(u),this.skySwarm={points:u,geo:c,mat:l,meta:a,age:0,life:n,baseSize:e}}writeDrawingInSky(t,e=[0,10.5,-12],n=[14,7.8],s=null){const o=[];if(s&&s.length)for(const h of s)for(let d=0;d<h.length;d++){const f=h[d],p=(f.x/520-.5)*n[0],x=(.5-f.y/290)*n[1];if(o.push({x:e[0]+p,y:e[1]+x,z:e[2]+(Math.random()-.5)*.25}),d>0){const g=h[d-1],m=Math.hypot(f.x-g.x,f.y-g.y),_=Math.min(8,Math.floor(m/7));for(let y=1;y<_;y++){const v=y/_,I=((g.x+(f.x-g.x)*v)/520-.5)*n[0],R=(.5-(g.y+(f.y-g.y)*v)/290)*n[1];o.push({x:e[0]+I,y:e[1]+R,z:e[2]+(Math.random()-.5)*.25})}}}const r=460,a=o.length>r?o.filter((h,d)=>d%Math.ceil(o.length/r)===0):o;if(a.length>=12){this._spawnJugnuSwarm(a,.36,22);return}this.disposeSkyWrite();const c=new Jt,l=new sh().load(t);l.colorSpace=He;const u=new An(new wn({map:l,transparent:!0,opacity:.98,depthWrite:!1,blending:qe}));u.position.set(e[0],e[1],e[2]),u.scale.set(n[0],n[1],1),c.add(u),this.scene.add(c),this.skyWriteGroup=c,this.skyWriteLife=22}spawnSparklerTrail(t,e,n){const o=new Float32Array(18),r=[];for(let u=0;u<6;u++)o[u*3]=t+(Math.random()-.5)*.08,o[u*3+1]=e+(Math.random()-.5)*.08,o[u*3+2]=n+(Math.random()-.5)*.08,r.push({vx:(Math.random()-.5)*1.4,vy:.4+Math.random()*1.1,vz:(Math.random()-.5)*1.4});const a=new Ne;a.setAttribute("position",new Ge(o,3));const c=new Yn({map:this.glowTex,color:Math.random()>.3?16775394:16768150,size:.19,transparent:!0,opacity:.98,depthWrite:!1,blending:qe}),l=new ti(a,c);this.scene.add(l),this.sparkParticles.push({pts:l,geo:a,mat:c,vel:r,age:0,life:.48}),Math.random()<.08&&_e.sparkleTick()}spawnHeart(t,e,n){const s=new An(new wn({map:this.heartTex,transparent:!0,opacity:.85,depthWrite:!1}));s.position.set(t,e,n);const o=.52+Math.random()*.32;s.scale.set(o,o,1),this.scene.add(s),this.floatingHearts.push({sp:s,age:0,life:2.3,vy:1.05+Math.random()*.35})}releasePromiseLantern(t,e,n=""){const s=new Jt,o=new E(new Et(.45,.34,.92,12),new Xt({color:16766340}));s.add(o);const r=new An(new wn({map:this.glowTex,color:16757591,transparent:!0,opacity:.9,depthWrite:!1,blending:qe}));if(r.scale.set(3.6,3.6,1),s.add(r),n){const a=document.createElement("canvas");a.width=512,a.height=128;const c=a.getContext("2d");c.font="bold 42px Nunito, sans-serif",c.fillStyle="#fff8e2",c.textAlign="center",c.shadowColor="#ffaa3b",c.shadowBlur=14,c.fillText(n.slice(0,30),256,76);const l=new An(new wn({map:new en(a),transparent:!0,depthWrite:!1}));l.position.set(0,1.05,0),l.scale.set(4.6,1.15,1),s.add(l)}s.position.set(t,1.5,e),this.scene.add(s),this.promiseLanterns.push({group:s,age:0})}writeInSky(t,{x:e=0,y:n=21.4,z:s=-10.5,scale:o=.026,dotSize:r=.28,instant:a=!1}={}){this.disposeSkyWrite();const c=document.createElement("canvas");c.width=1024,c.height=256;const l=c.getContext("2d");l.clearRect(0,0,c.width,c.height);const u=String(t||"").slice(0,32);let h=104;l.font=`700 ${h}px Georgia, serif`;const d=l.measureText(u).width;d>940&&(h=Math.max(46,Math.floor(h*940/d)),l.font=`700 ${h}px Georgia, serif`),l.textAlign="center",l.textBaseline="middle",l.fillStyle="#ffffff",l.fillText(u,512,128);const f=l.getImageData(0,0,c.width,c.height).data,p=u.includes("♡")||u.includes("♥"),x=h<78?6:7,g=[];for(let I=0;I<c.height;I+=x)for(let R=0;R<c.width;R+=x)if(f[(I*c.width+R)*4+3]>140){const L=p&&Math.abs(R-512)<h*.65;g.push({x:e+(R-512)*o,y:n+(128-I)*o,z:s+(Math.random()-.5)*.22,color:new Ht(L?16749246:Math.random()>.35?16773302:16765286)})}if(!a){this._spawnJugnuSwarm(g,r*1.15,22);return}const m=new Jt,_=[],y=[];for(const I of g)_.push(I.x,I.y,I.z),y.push(I.color.r,I.color.g,I.color.b);const v=new Ne;v.setAttribute("position",new Te(_,3)),v.setAttribute("color",new Te(y,3)),m.add(new ti(v,new Yn({map:this.glowTex,size:r,vertexColors:!0,transparent:!0,opacity:.98,depthWrite:!1,blending:qe}))),this.scene.add(m),this.skyWriteGroup=m,this.skyWriteLife=18}update(t,e){var s,o,r;for(const a of this.lanterns)a.mesh.position.y+=a.speed*t,a.mesh.position.x=a.baseX+Math.sin(e*.4+a.phase)*.8,a.mesh.position.z=a.baseZ+Math.cos(e*.35+a.phase)*.8,a.mesh.position.y>32&&(a.mesh.position.y=3);for(let a=this.promiseLanterns.length-1;a>=0;a--){const c=this.promiseLanterns[a];c.age+=t,c.group.position.y+=t*1.45,c.group.position.x+=Math.sin(e+a)*t*.35,c.age>34&&(this.scene.remove(c.group),this.promiseLanterns.splice(a,1))}const n=this.fireflies.geometry.getAttribute("position");for(let a=0;a<this.fireflyMeta.length;a++){const c=this.fireflyMeta[a];n.setXYZ(a,c.x+Math.sin(e*c.speed+c.phase)*.45,c.y+Math.sin(e*c.speed*1.3+c.phase)*.35,c.z+Math.cos(e*c.speed+c.phase)*.45)}n.needsUpdate=!0;for(let a=this.rockets.length-1;a>=0;a--){const c=this.rockets[a];c.age+=t;const l=Math.min(1,c.age/c.dur),u=1-Math.pow(1-l,1.8),h=we.lerp(c.sx,c.tx,l)+Math.sin(l*Math.PI*2.2)*.35,d=we.lerp(c.sy,c.ty,u),f=we.lerp(c.sz,c.tz,l);c.head.position.set(h,d,f),c.sparkT-=t,c.sparkT<=0&&(c.sparkT=.04,this.spawnSparklerTrail(h,d-.15,f)),l>=1&&(this.scene.remove(c.head),c.head.material.dispose(),this.launchFirework(c.tx,c.ty,c.tz,c.kind,c.colorHex,c.quiet),this.rockets.splice(a,1))}for(let a=this.bursts.length-1;a>=0;a--){const c=this.bursts[a];c.age+=t;const l=c.age/c.life;if(!c.isTrail){const u=c.geo.getAttribute("position");for(let h=0;h<c.velocities.length;h++){const d=c.velocities[h];d.vx*=Math.pow(.28,t),d.vz*=Math.pow(.28,t),d.vy=d.vy*Math.pow(.35,t)-c.gravity*t,u.setXYZ(h,u.getX(h)+d.vx*t,u.getY(h)+d.vy*t,u.getZ(h)+d.vz*t)}u.needsUpdate=!0}c.mat.opacity=Math.max(0,(c.isTrail?.36:1)*(1-l*l)),c.age>=c.life&&(this.scene.remove(c.points),c.geo.dispose(),c.mat.dispose(),this.bursts.splice(a,1))}for(let a=this.sparkParticles.length-1;a>=0;a--){const c=this.sparkParticles[a];c.age+=t;const l=c.geo.getAttribute("position");for(let u=0;u<c.vel.length;u++){const h=c.vel[u];h.vy-=5.2*t,l.setXYZ(u,l.getX(u)+h.vx*t,l.getY(u)+h.vy*t,l.getZ(u)+h.vz*t)}l.needsUpdate=!0,c.mat.opacity=Math.max(0,1-c.age/c.life),c.age>=c.life&&(this.scene.remove(c.pts),c.geo.dispose(),c.mat.dispose(),this.sparkParticles.splice(a,1))}for(let a=this.floatingHearts.length-1;a>=0;a--){const c=this.floatingHearts[a];c.age+=t,c.sp.position.y+=c.vy*t,c.sp.position.x+=Math.sin(c.age*4)*.008,c.sp.material.opacity=Math.max(0,1-c.age/c.life),c.age>=c.life&&(this.scene.remove(c.sp),this.floatingHearts.splice(a,1))}if(this.twoLightParticles&&this.twoLightCenter){const a=this.twoLightParticles.geometry.getAttribute("position"),c=((s=this.twoLightState)==null?void 0:s.merge)??0,l=((o=this.twoLightState)==null?void 0:o.boost)??0,u=(r=this.twoLightState)==null?void 0:r.heart,h=this.twoLightCenter.x,d=this.twoLightCenter.z;for(let f=0;f<this.twoLightMeta.length;f++){const p=this.twoLightMeta[f];if(p.y+=p.spd*(1+l*1.45)*t,p.y>3.2&&(p.y=.12),u){const x=p.ht+e*.25,g=16*Math.pow(Math.sin(x),3)*.115,m=(13*Math.cos(x)-5*Math.cos(2*x)-2*Math.cos(3*x)-Math.cos(4*x))*.11,_=Math.sin(e*2+f)*.22;a.setXYZ(f,h+g,1.85+m+Math.sin(e*1.8)*.08,d+_)}else{const x=h+(p.isPink?.95:-.95)*(1-c),g=p.r*(1+l*.18-c*.15);a.setXYZ(f,x+Math.cos(p.a+e*(.6+l*2.2))*g,p.y,d+Math.sin(p.a+e*(.6+l*2.2))*g)}}a.needsUpdate=!0,this.twoLightParticles.material.size=.26+l*.12,this.twoLightParticles.material.opacity=Math.min(1,.78+l*.22)}if(this.heartSparkleGroup&&(this.heartSparkleGroup.material.opacity=.72+Math.sin(e*3)*.2),this.midnightBanner){this.midnightBanner.age+=t;const a=1+Math.sin(e*2.2)*.025;this.midnightBanner.sprite.scale.set(13.2*a,2.48*a,1)}if(this.danceSpiral){const a=this.danceSpiral;a.age+=t;const c=a.geo.getAttribute("position"),l=Math.max(0,Math.min(1,(a.age-3.4)/3)),u=l*l*(3-2*l),h=u>=.99?1+Math.sin(e*3.6)*.05:1,d=Math.min(1,a.age/1.2);for(let f=0;f<a.meta.length;f++){const p=a.meta[f],x=f/a.meta.length,g=p.angle0+a.age*(3.1-u*2.3),m=we.lerp(p.radius0,1.85*a.scale,Math.min(1,a.age/3.2)),_=a.cx+Math.cos(g)*m,y=p.y0+Math.sin(a.age*2.5+p.ph)*.14,v=a.cz+Math.sin(g)*m,I=a.cx+p.hx*h,R=p.hy+(p.hy-(a.baseY+1.95*a.scale))*(h-1),L=a.cz+p.hz+Math.sin(e*2.2+p.ph)*.08;x<=d?c.setXYZ(f,we.lerp(_,I,u),we.lerp(y,R,u),we.lerp(v,L,u)):c.setXYZ(f,a.cx,-10,a.cz)}c.needsUpdate=!0,a.mat.size=(.3+Math.sin(e*6)*.04)*a.scale}for(let a=this.burningPapers.length-1;a>=0;a--){const c=this.burningPapers[a];c.age+=t;const l=c.age;if(l<1.55)c.mesh.position.set(c.startPos.x,c.startPos.y+Math.sin(l*2.8)*.06,c.startPos.z),c.mesh.rotation.set(.08,Math.sin(l*1.4)*.06,Math.sin(l*2.1)*.04);else if(l<3.35){const u=(l-1.55)/1.8,h=u*u*(3-2*u);c.mesh.position.lerpVectors(c.startPos,c.firePos,h),c.mesh.position.x+=Math.sin(u*Math.PI*2)*.22,c.mesh.position.y+=Math.sin(u*Math.PI)*.35,c.mesh.rotation.set(h*.65,h*.9,Math.sin(u*Math.PI*3)*.24)}else{const u=Math.min(1,(l-3.35)/1.65);c.drawPaper(u),c.tex.needsUpdate=!0,c.glow.material.opacity=Math.sin(u*Math.PI)*.92,c.mesh.position.y=c.firePos.y+u*.55,c.mesh.rotation.x=.65+u*.5;const h=Math.max(.05,1-u*.85);c.mesh.scale.set(h,h,1),c.mat.opacity=Math.max(0,1-Math.max(0,(u-.55)/.45)),c.sparkT-=t,c.sparkT<=0&&(c.sparkT=.09,this.spawnSparkBurst(c.mesh.position.x,c.mesh.position.y+.15,c.mesh.position.z,u<.5?16754242:16769686,8))}if(l>=c.dur){this.scene.remove(c.mesh),c.mesh.geometry.dispose(),c.tex.dispose(),c.mat.dispose(),c.glow.material.dispose();const u=c.onComplete;this.burningPapers.splice(a,1),u&&u()}}for(let a=this.flyingStars.length-1;a>=0;a--){const c=this.flyingStars[a];c.age+=t;const l=Math.min(1,c.age/c.dur),u=1-Math.pow(1-l,2.4);if(c.grp.position.lerpVectors(c.from,c.to,u),c.grp.position.y+=Math.sin(l*Math.PI)*1.4,c.grp.rotation.z+=t*7.5,c.sparkT-=t,c.sparkT<=0&&(c.sparkT=.045,this.spawnSparklerTrail(c.grp.position.x,c.grp.position.y,c.grp.position.z)),l>=1){this.spawnSparkBurst(c.to.x,c.to.y,c.to.z,16771228,26),this.scene.remove(c.grp),c.geo.dispose(),c.mat.dispose(),c.halo.material.dispose();const h=c.onArrive;this.flyingStars.splice(a,1),h&&h()}}if(this.twoLightsHeart&&(this.twoLightsHeartLife-=t,this.twoLightsHeart.position.y=Math.sin(e*1.6)*.08,this.twoLightsHeart.material.opacity=Math.max(0,Math.min(.92,this.twoLightsHeartLife/2)),this.twoLightsHeartLife<=0&&(this.scene.remove(this.twoLightsHeart),this.twoLightsHeart.geometry.dispose(),this.twoLightsHeart.material.dispose(),this.twoLightsHeart=null)),this.skySwarm){const a=this.skySwarm;a.age+=t;const c=a.geo.getAttribute("position"),l=a.life-a.age;for(let u=0;u<a.meta.length;u++){const h=a.meta[u],d=Math.max(0,Math.min(1,(a.age-h.delay)/h.dur)),f=1-Math.pow(1-d,3);let p=we.lerp(h.sx,h.tx,f),x=we.lerp(h.sy,h.ty,f)+Math.sin(d*Math.PI)*2.4,g=we.lerp(h.sz,h.tz,f);if(d>=.99&&(p+=Math.sin(e*2.2+h.ph)*.08,x+=Math.cos(e*1.9+h.ph)*.08),l<3){const m=1-Math.max(0,l/3);p+=h.driftX*m*m,x+=h.driftY*m*m}c.setXYZ(u,p,x,g)}c.needsUpdate=!0,a.mat.size=(a.baseSize??.34)+Math.sin(e*6.5)*(a.baseSize??.34)*.12,a.mat.opacity=l<2.6?Math.max(0,l/2.6):.98,a.age>=a.life&&this.disposeSkyWrite()}if(this.skyWriteGroup){this.skyWriteLife-=t;const a=this.skyWriteGroup.children[0];this.skyWriteLife<2.2&&(a.material.opacity=Math.max(0,this.skyWriteLife/2.2)),this.skyWriteLife<=0&&this.disposeSkyWrite()}}}function Ll(i,t,e=!0,n=12){const s=document.createElement("canvas");s.width=256,s.height=256;const o=s.getContext("2d");for(let a=0;a<n;a++)o.fillStyle=a%2===0?i:t,e?o.fillRect(a*256/n,0,256/n,256):o.fillRect(0,a*256/n,256,256/n);const r=new en(s);return r.colorSpace=He,r}function W1(i,t,e,n){const s=new Jt,o=new X({color:16052975,roughness:.82}),r=new X({color:3682884,roughness:.72}),a=new Xt({color:16774358});new X({color:14727518,roughness:.35,metalness:.5});const l=["lane","lane","lane","balloon","booth","lantern","pier","bonfire","fireworks","dance"][i]||"lane",u=(h=1.44,d=1.62,f=1.24,p=1.24,x=1.52,g=0,m=.09,_=!0)=>{const y=new Jt;y.position.set(0,x+d*.5,0),y.rotation.z=g;const v=new Jt;v.position.set(0,-d*.5,0),v.add(new E(new lt(h,d,.045),o));const I=new E(new Mn(f,p),t);if(I.position.set(0,m,.026),v.add(I),_){const R=I.clone();R.rotation.y=Math.PI,R.position.z=-.026,v.add(R)}if(y.add(v),l!=="bonfire"){const R=l==="lane";s.userData.sway={pivot:y,baseTiltZ:g,ampX:R?.055:.018,ampZ:R?.018:.006,phase:i*1.37}}return y};if(l==="lane"){const h=new X({color:9403499,roughness:.82}),d=new X({color:6112561,roughness:.84}),f=new X({color:15920352,roughness:.6}),p=new E(new Et(.056,.068,2.38,10),d);p.position.set(-.98,1.19,0),p.castShadow=!0;const x=p.clone();x.position.x=.98;const g=new E(new Et(.072,.082,.1,10),h);g.position.set(-.98,.05,0);const m=g.clone();m.position.x=.98;for(const U of[-.98,.98])s.add(new E(new se(.105,12,10),a).translateX(U).translateY(2.44)),n(s,U,2.44,0,.85,16770218,.48);const _=new E(new Et(.022,.022,1.98,8),f);_.rotation.z=Math.PI/2,_.position.set(0,2.24,0),s.add(p,x,g,m,_);const y=i%2===0?.035:-.035;s.add(u(1.38,1.72,1.2,1.2,1.38,y,.15,!1));for(const U of[-.42,.42])s.add(new E(new se(.082,10,10),a).translateX(U).translateY(2.31).translateZ(.03)),n(s,U,2.31,.03,.65,16770218,.46);const v=new X({color:12754536,roughness:.82});for(const U of[-.42,.42]){const T=new E(new lt(.088,.24,.095),v);T.position.set(U,2.18,.02),s.add(T)}const I=new E(new lt(.22,.3,.016),new X({color:11684446,roughness:.78}));I.position.set(-.8,2.08,.01),I.rotation.z=.06;const R=new E(new lt(.22,.3,.016),new X({color:14202972,roughness:.78}));R.position.set(.8,2.08,.01),R.rotation.z=-.04,s.add(I,R);const L=new E(new ui(.64,.78,36),new Xt({color:15787182,side:ln,transparent:!0,opacity:.86,depthWrite:!1}));L.rotation.x=-Math.PI/2,L.position.set(0,.068,.64),s.add(L)}else if(l==="fireworks"){const h=new X({color:2240597,roughness:.68}),d=new X({color:3885166,roughness:.72}),f=new E(new Et(.068,.078,2.02,10),h);f.position.set(-1.06,1.01,-.04),f.castShadow=!0;const p=f.clone();p.position.x=1.06;for(const I of[-1.06,1.06])s.add(new E(new Et(.11,.13,.12,10),d).translateX(I).translateY(.06).translateZ(-.04));const x=new E(new lt(2.14,.08,.06),h);x.position.set(0,1.56,-.04);const g=new X({color:14926446,roughness:.34,metalness:.45}),m=new E(new sn(1.06,.058,10,32,Math.PI),g);m.position.set(0,1.98,-.04);const _=u(1.66,1.96,1.44,1.44,1.54,.024,.14);_.position.z=.06,s.add(f,p,x,m,_);const y=new E(new ui(.68,.82,36),new Xt({color:15787182,side:ln,transparent:!0,opacity:.72,depthWrite:!1}));y.rotation.x=-Math.PI/2,y.position.set(0,.068,.68),s.add(y);const v=[16773830,16765148,12775679,16774872,16767156,15388927,14218984];for(let I=0;I<=6;I++){const R=we.degToRad(166-I/6*152),L=Math.cos(R)*1.06,U=1.98+Math.sin(R)*1.06,T=Math.cos(R)*1.62,w=1.98+Math.sin(R)*1.62,N=new eh(new P(L,U,-.04),new P(T,w,-.04));s.add(new E(new Ci(N,1,.032,8,!1),g));const V=v[I%v.length];s.add(new E(new se(.095,12,10),new Xt({color:V})).translateX(T).translateY(w).translateZ(-.04)),n(s,T,w,-.02,.46,V,.3)}}else if(l==="dance"){const h=new E(new lt(.12,2.35,.14),r);h.position.set(-.92,1.17,0);const d=h.clone();d.position.x=.92;const f=new E(new sn(.95,.068,10,28,Math.PI),new Xt({color:16748232}));f.position.set(0,2.02,.02);const p=new E(new sn(.76,.058,10,28,Math.PI),new Xt({color:9170687}));p.position.set(0,2.02,.02);const x=new E(new se(.12,10,10),new Xt({color:16759004}));x.position.set(0,3,.04);const g=new E(new lt(1.96,.12,.16),r);g.position.set(0,.06,0),n(s,0,2.75,.08,2.4,16752328,.34),s.add(h,d,g,f,p,x,u(1.38,1.66,1.2,1.2,1.48,0,.14))}else if(l==="pier"){const h=new E(new lt(.12,2.58,.12),r);h.position.set(-.96,1.29,0);const d=h.clone();d.position.x=.96;const f=new Xt({color:1907750}),p=new E(new lt(2.08,.32,.14),f);p.position.set(0,2.42,0);const x=p.clone();x.position.y=.62,s.add(h,d,p,x,u(1.76,1.64,1.52,1.38,1.52));const g=new Xt({color:16051940});for(let m=-3;m<=3;m++)s.add(new E(new lt(.12,.1,.16),g).translateX(m*.26).translateY(2.42)),s.add(new E(new lt(.12,.1,.16),g).translateX(m*.26).translateY(.62))}else if(l==="lantern"){for(const[p,x]of[[-.95,-.22],[.95,-.22]])s.add(new E(new Et(.055,.065,2.45,8),e).translateX(p).translateY(1.22).translateZ(x));const h=new E(new Ai(1.52,.65,4),new X({color:15456406,emissive:16770204,emissiveIntensity:.28,roughness:.68}));h.position.set(0,2.75,0),h.rotation.y=Math.PI/4,h.scale.set(1.15,1,.62);const d=new E(new lt(2.14,.1,.34),e);d.position.set(0,.05,-.18),s.add(h,d,u(1.38,1.66,1.2,1.2,1.48,0,.14));const f=new Xt({color:16770206});for(const p of[-.96,.96])s.add(new E(new lt(.24,.34,.24),f).translateX(p).translateY(2.05).translateZ(.14)),n(s,p,2.05,.2,1.1,16765050,.5)}else if(l==="booth"){const h=new E(new Et(.06,.07,2.4,8),r);h.position.set(-.92,1.2,0);const d=h.clone();d.position.x=.92;const f=new E(new lt(2.14,.3,.58),new X({map:Ll("#b83e4e","#f4eee4",!0,10)}));f.position.set(0,2.46,.14),f.rotation.x=.22,s.add(h,d,f,u(1.44,1.66,1.24,1.2,1.5,0,.14));for(let p=-3;p<=3;p++)s.add(new E(new se(.055,8,8),a).translateX(p*.28).translateY(2.3).translateZ(.35));for(const p of[-.92,.92])for(let x=0;x<4;x++)s.add(new E(new se(.052,8,8),a).translateX(p).translateY(.95+x*.4).translateZ(.08))}else if(l==="bonfire"){const h=new Jt;h.rotation.x=-.14;const d=new E(new lt(.1,2.45,.1),e);d.position.set(-.62,1.18,0),d.rotation.z=-.12;const f=d.clone();f.position.x=.62,f.rotation.z=.12;const p=new E(new lt(1.65,.1,.24),e);p.position.set(0,.72,.08),h.add(d,f,p,u(1.42,1.62,1.22,1.24,1.58));const x=new E(new lt(.09,2.1,.09),e);x.position.set(0,1,-.55),x.rotation.x=.42,s.add(h,x)}else{const h=new E(new Et(.06,.072,2.7,8),e);h.position.set(-.9,1.35,0);const d=h.clone();d.position.x=.9;const f=new E(new lt(2,.1,.1),e);f.position.set(0,2.55,0);const p=[15915404,13201544,6455474,5413778];for(let x=0;x<4;x++){const g=new E(new se(.24,12,10),new X({color:p[x],roughness:.48}));g.position.set(x<2?-.98:.98,2.38+x%2*.34,.1),s.add(g)}s.add(h,d,f,u(1.44,1.58,1.24,1.22,1.52))}return s}function X1(i,t){const e=Qd(),n=D1("#805c3d","#503723",6),s=new X({map:n,roughness:.84}),o=new X({color:15591647,roughness:.64}),r=new X({color:3093316,roughness:.65}),a=new X({color:14333020,roughness:.35,metalness:.5}),c=[],l=[],u={stars:[],balloon:null,boat:null,discoBall:null,danceTiles:[],flameGroup:null,flameLight:null,bonfireEmbers:null,circleA:null,circleB:null,beamA:null,beamB:null,letterEnvelope:null,boothTripod:null,photoFrames:[],photoSways:[],beaconArrow:null,beaconRing:null,beaconBeam:null,skyPencil:null},h=k=>{if(c.push(k),!k.id.startsWith("photo-")&&k.id!=="circles"){const Y=new E(new ui(.76,.82,32),new Xt({color:15651986,side:ln,transparent:!0,opacity:.42,depthWrite:!1}));Y.rotation.x=-Math.PI/2,Y.position.set(k.pos[0],k.pos[0]>28?.435:.068,k.pos[2]),i.add(Y)}},d=(k,Y,zt,ae,Re=1,Ve=16769960,an=.42)=>{const Mi=new An(new wn({map:e,color:Ve,transparent:!0,opacity:an,depthWrite:!1,blending:qe}));Mi.position.set(Y,zt,ae),Mi.scale.set(Re,Re,1),k.add(Mi)},f=new E(new Ai(.24,.48,4),new Xt({color:16770716}));f.rotation.x=Math.PI,f.position.set(S.gate[0],3.1,S.gate[2]),i.add(f),u.beaconArrow=f,u.beaconBeam=null,u.beaconRing=null,h({id:"gate",pos:S.gate,radius:2.9,icon:"ribbon",label:"Enter the island",enabled:k=>!k.completed.has("gate")}),h({id:"clock",pos:S.clock,radius:4.3,icon:"spark",label:k=>k.completed.has("clock")?k.currentBeatId()==="midnight"?"Meet midnight":"Launch heart firework":k.starsCount()>=5?"Put the stars back":`Clock (${k.starsCount()}/5 stars)`});const p=["Fairy Garland","Fairy Garland","Fairy Garland","Balloon Banner","Photo Booth","Lantern Shrine","Pier Film Frame","Bonfire Easel","Fireworks Arch","Dance Floor Neon"];uh.forEach((k,Y)=>{const zt=new X({color:16777215,roughness:.65}),ae=W1(Y,zt,s,d);ae.position.set(k.pos[0],k.pos[0]>28?.42:0,k.pos[2]),ae.rotation.y=k.yaw,i.add(ae),u.photoFrames.push({mat:zt,idx:Y}),ae.userData.sway&&u.photoSways.push(ae.userData.sway),h({id:`photo-${Y}`,pos:k.pos,radius:2.3,icon:"view",label:`View · ${p[Y]}`})});const x=k=>{const Y=new sh;u.photoFrames.forEach(({mat:zt,idx:ae})=>{Y.load(yr(k.photos[ae]||{},ae),Re=>{Re.colorSpace=He,zt.map=Re,zt.needsUpdate=!0})})};x(t);const g=new X({color:16775388,emissive:16770188,emissiveIntensity:.95,roughness:.25});hh.forEach((k,Y)=>{const zt=new Ro;for(let Ve=0;Ve<10;Ve++){const an=Ve%2===0?.42:.19,Mi=Ve/10*Math.PI*2+Math.PI/2;Ve===0?zt.moveTo(Math.cos(Mi)*an,Math.sin(Mi)*an):zt.lineTo(Math.cos(Mi)*an,Math.sin(Mi)*an)}zt.closePath();const ae=new gs(zt,{depth:.12,bevelEnabled:!0,bevelThickness:.04,bevelSize:.03,bevelSegments:2});ae.center();const Re=new Jt;Re.position.set(k[0],.95,k[2]),Re.add(new E(ae,g)),d(Re,0,0,0,2.2,16771492,.48),i.add(Re),u.stars.push(Re),h({id:`star-${Y}`,pos:k,radius:2.2,icon:"star",label:"Pick up the star",enabled:Ve=>!Ve.completed.has(`star-${Y}`)})});const m=new Jt;m.position.set(S.balloon[0],0,S.balloon[2]);const _=new E(new Et(2.55,2.7,.12,32),new X({color:14538441,roughness:.88}));_.position.y=.06,_.receiveShadow=!0;const y=new E(new ui(2.05,2.28,32),new X({color:4947333,roughness:.7}));y.rotation.x=-Math.PI/2,y.position.y=.13,m.add(_,y);for(let k=0;k<8;k++){const Y=k/8*Math.PI*2+.39,zt=new E(new lt(.16,.14,.16),new Xt({color:16775398}));zt.position.set(Math.cos(Y)*2.4,.19,Math.sin(Y)*2.4),zt.rotation.y=-Y,m.add(zt),d(m,Math.cos(Y)*2.4,.22,Math.sin(Y)*2.4,.72,16770218,.44)}i.add(m);const v=new Jt;v.position.set(S.balloon[0],.12,S.balloon[2]);const I=new E(new Et(1.12,.96,1,22,1,!0),new X({color:8544322,roughness:.9,side:ln}));I.position.y=.5,I.castShadow=!0;const R=new E(new Et(.95,.95,.08,22),new X({color:6439980,roughness:.92}));R.position.y=.08;const L=new E(new sn(1.04,.055,8,24),new X({color:13678744,roughness:.84}));L.rotation.x=Math.PI/2,L.position.y=.48;const U=new E(new sn(.99,.04,8,24),new X({color:6045736,roughness:.9}));U.rotation.x=Math.PI/2,U.position.y=.26;const T=new E(new lt(1.56,.14,.48),new X({color:14207144,roughness:.82}));T.position.set(0,.44,-.14);const w=new E(new lt(1.44,.08,.42),new X({color:13193836,roughness:.88}));w.position.set(0,.54,-.14);const N=new E(new sn(1.12,.095,10,24),new X({color:6439980,roughness:.9}));N.rotation.x=Math.PI/2,N.position.y=1,v.add(I,R,L,U,T,w,N);const V=[.38,Math.PI-.38,Math.PI+.38,-.38];for(const k of V){const Y=new eh(new P(Math.cos(k)*1.06,1,Math.sin(k)*1.06),new P(Math.cos(k)*.72,3.16,Math.sin(k)*.72));v.add(new E(new Ci(Y,1,.024,6,!1),o))}const W=new E(new sn(.74,.06,8,22),o);W.rotation.x=Math.PI/2,W.position.y=3.16,v.add(W);const j=[new st(0,0),new st(.72,.08),new st(1.38,1.05),new st(2.26,2.55),new st(2.58,3.95),new st(2.38,5.15),new st(1.62,6.08),new st(.62,6.58),new st(0,6.7)],at=document.createElement("canvas");at.width=512,at.height=256;const Z=at.getContext("2d"),gt=["#d9414e","#f5c74c","#2a9d8f","#f6f1e5"];for(let k=0;k<12;k++){Z.fillStyle=gt[k%gt.length],Z.fillRect(k*512/12,108,512/12+1,148);for(let Y=0;Y<3;Y++)Z.fillStyle=(k+Y)%2===0?"#6f3d8f":"#f7f2e8",Z.fillRect(k*512/12,Y*36,512/12+1,36)}const Q=new E(new Ar(j,32),new X({map:new en(at),roughness:.52}));Q.position.y=3.05,Q.castShadow=!0,v.add(Q);const bt=new E(new Et(.08,.19,.36,12),new Xt({color:16775398}));bt.position.y=2.45;const Rt=new ps(16769197,1.35,7);Rt.position.set(0,2.55,0),v.add(bt,Rt),d(v,0,2.45,0,2,16770218,.46),i.add(v),u.balloon=v,h({id:"balloon",pos:S.balloon,radius:3.1,icon:"balloon",label:"Fly the balloon"});const St=new Jt;St.position.set(S.dance[0],.02,S.dance[2]);const he=new X({color:2830424,roughness:.72}),te=new E(new lt(6.52,.08,6.52),he);te.position.y=.04,te.receiveShadow=!0,St.add(te);const ot=[14048388,5608134,7554090,6905016,5285019,14662744,10893906];for(let k=-3;k<=3;k++)for(let Y=-3;Y<=3;Y++){const zt=ot[(k+3+(3-Y))%7],ae=new X({color:zt,emissive:zt,emissiveIntensity:.14,roughness:.48}),Re=new E(new lt(.83,.06,.83),ae);Re.position.set(k*.88,.075,Y*.88),Re.receiveShadow=!0,St.add(Re),u.danceTiles.push(ae)}const wt=new X({color:15130580,roughness:.55}),Ut=3.95,xt=-3.65,Yt=4.65;for(const[k,Y]of[[-Ut,xt],[Ut,xt]])St.add(new E(new Et(.055,.068,Yt,8),wt).translateX(k).translateY(Yt/2).translateZ(Y)),St.add(new E(new se(.11,10,10),new Xt({color:16774616})).translateX(k).translateY(Yt+.08).translateZ(Y)),d(St,k,Yt+.08,Y,.95,16770730,.48);St.add(new E(new lt(Ut*2,.06,.06),wt).translateY(Yt).translateZ(xt));for(const k of[-1,1]){const Y=new E(new lt(.055,.055,3.65),wt);Y.position.set(k*Ut*.42,Yt,xt/2),St.add(Y)}const Me=new E(new lt(Ut*.95,.055,.055),wt);Me.position.set(0,Yt,0),St.add(Me);for(let k=-3;k<=3;k++){const Y=new E(new se(.065,8,8),new Xt({color:16774100}));Y.position.set(k*.85,Yt-.1,xt),St.add(Y)}const kt=new X({color:2764614,roughness:.68}),Ce=new X({color:7305884,roughness:.52});for(const k of[-2.05,2.05]){const Y=new Jt;Y.position.set(k,.74,-3.72);const zt=new E(new lt(.84,1.48,.62),kt);zt.castShadow=!0,zt.receiveShadow=!0;const ae=new E(new Et(.14,.14,.05,18),Ce);ae.rotation.x=Math.PI/2,ae.position.set(0,.34,.32);const Re=new E(new Et(.25,.25,.05,20),Ce);Re.rotation.x=Math.PI/2,Re.position.set(0,-.24,.32),Y.add(zt,ae,Re),St.add(Y)}St.add(new E(new Et(.015,.015,.72,6),wt).translateY(Yt-.36));const ht=new E(new fs(.44,2),new X({color:15397119,metalness:.75,roughness:.18,flatShading:!0,emissive:10269926,emissiveIntensity:.22}));ht.position.set(0,Yt-.76,0),St.add(ht),u.discoBall=ht,i.add(St),h({id:"dance",pos:S.dance,radius:3.1,icon:"dance",label:"Dance together"});const tt=new Jt;tt.position.set(S.tea[0],0,S.tea[2]);const D=new X({color:2514022,roughness:.72});tt.add(new E(new lt(2.85,1.02,1.2),D).translateY(.51)),tt.add(new E(new lt(3.02,.1,1.34),s).translateY(1.04));for(const k of[-1.34,1.34])tt.add(new E(new Et(.055,.065,2.38,8),s).translateX(k).translateY(1.2));const Zt=new E(new lt(3.32,.56,1.88),new X({map:Ll("#b64250","#f5f0e8",!0,10)}));Zt.position.set(0,2.48,.08),Zt.rotation.x=.22,Zt.castShadow=!0,tt.add(Zt);const dt=new Xt({color:16774358});for(const k of[-1.05,1.05])tt.add(new E(new se(.095,10,10),dt).translateX(k).translateY(2.14).translateZ(.76)),d(tt,k,2.14,.76,.85,16770730,.44);for(let k=-3;k<=3;k++)tt.add(new E(new se(.044,8,8),dt).translateX(k*.42).translateY(1.94).translateZ(.95));const Nt=document.createElement("canvas");Nt.width=256,Nt.height=80;const J=Nt.getContext("2d");J.fillStyle="#5c3c28",J.fillRect(0,0,256,80),J.strokeStyle="#f2d394",J.lineWidth=4,J.strokeRect(6,6,244,68),J.font='700 42px "Elsie Swash Caps", Georgia, serif',J.fillStyle="#fff5dc",J.textAlign="center",J.textBaseline="middle",J.fillText("Chai Corner",128,41);const ut=new E(new Mn(1.42,.44),new Xt({map:new en(Nt),side:ln}));ut.position.set(0,2.26,1.07),ut.rotation.x=.22,tt.add(ut),tt.add(new E(new lt(2.58,.08,.34),s).translateY(1.88).translateZ(-.42)),[7771234,14198348,12742226,11041874].forEach((k,Y)=>{tt.add(new E(new Et(.11,.11,.32,10),new X({color:k,roughness:.55})).translateX(-.9+Y*.6).translateY(2.08).translateZ(-.42)),tt.add(new E(new Et(.115,.115,.06,10),s).translateX(-.9+Y*.6).translateY(2.26).translateZ(-.42))}),tt.add(new E(new lt(1.22,.04,.52),s).translateX(.55).translateY(1.11).translateZ(.24));for(let k=0;k<4;k++)tt.add(new E(new Et(.08,.06,.22,10),new X({color:12751464})).translateX(.15+k*.26).translateY(1.23).translateZ(.24));tt.add(new E(new Et(.32,.35,.09,14),r).translateX(-.62).translateY(1.12).translateZ(.1)),tt.add(new E(new ui(.08,.2,14),new Xt({color:16747330,side:ln})).translateX(-.62).translateY(1.17).translateZ(.1).rotateX(-Math.PI/2));const ft=new X({color:12754790,metalness:.55,roughness:.34});tt.add(new E(new se(.24,12,12),ft).translateX(-.62).translateY(1.38).translateZ(.1),new E(new Et(.055,.075,.22,8),ft).translateX(-.4).translateY(1.44).translateZ(.1).rotateZ(-.78),new E(new se(.06,8,8),ft).translateX(-.62).translateY(1.64).translateZ(.1)),tt.add(new E(new Et(.14,.09,.11,12),new X({color:15591128})).translateX(-.08).translateY(1.16).translateZ(.26));const C=[];for(let k=0;k<5;k++){const Y=k>=3,zt=Y?.28+(k-3)*.42:-.62,ae=Y?.24:.1,Re=new An(new wn({map:e,color:16777215,transparent:!0,opacity:.24,depthWrite:!1}));Re.position.set(zt,(Y?1.38:1.72)+k%3*.22,ae),Re.scale.set(.42,.42,1),tt.add(Re),C.push({sp:Re,baseX:zt,baseY:Y?1.38:1.72,baseZ:ae,ph:k*1.15,spd:.36+k%2*.12})}u.chaiSteam=C;const b=new ps(16759664,.9,6);b.position.set(-.2,1.8,.5),tt.add(b);for(const k of[-1.9,1.9])tt.add(new E(new Et(.28,.28,.1,14),new X({color:k<0?11902038:10897504})).translateX(k).translateY(.56).translateZ(.35)),tt.add(new E(new Et(.06,.08,.54,8),s).translateX(k).translateY(.27).translateZ(.35));i.add(tt),h({id:"tea",pos:S.tea,radius:2.5,icon:"tea",label:"Have some chai"});const F=new Jt;F.position.set(S.booth[0],0,S.booth[2]),F.add(new E(new lt(4.1,.14,1.45),s).translateY(.07).translateZ(-.18));const K=new E(new lt(3.7,3.45,.22),new X({map:Ll("#c28a9a","#a87082",!0,18),roughness:.72}));K.position.set(0,1.78,-.58),K.castShadow=!0,F.add(K);for(const k of[-1.9,1.9])F.add(new E(new lt(.14,3.58,.26),a).translateX(k).translateY(1.82).translateZ(-.56));F.add(new E(new lt(3.94,.14,.28),a).translateY(3.56).translateZ(-.56));const rt=document.createElement("canvas");rt.width=512,rt.height=140;const it=new en(rt),Gt=k=>{const Y=rt.getContext("2d");Y.clearRect(0,0,512,140),Y.font='400 116px "Elsie Swash Caps", Georgia, serif',Y.fillStyle="#fffcf4",Y.textAlign="center",Y.textBaseline="middle",Y.fillText(String(k),256,72),it.needsUpdate=!0};Gt(t.year),F.add(new E(new Mn(2.6,.82),new Xt({map:it,transparent:!0})).translateY(2.86).translateZ(-.44));for(let k=-5;k<=5;k++)F.add(new E(new se(.06,8,8),new Xt({color:16774614})).translateX(k*.34).translateY(3.56).translateZ(-.42));const Pt=[15920353,15260038,5413778,13193836,6445723];for(const k of[-1,1])for(let Y=0;Y<6;Y++){const zt=new X({color:Pt[(Y+(k>0?2:0))%Pt.length],roughness:.48}),ae=new E(new se(.28+Y%2*.08,12,12),zt);ae.position.set(k*(1.88+Y%2*.14),.58+Y*.44,-.35+Y%2*.12),F.add(ae)}const Ft=new Jt;Ft.position.set(0,0,1.55),Ft.add(new E(new lt(.46,.36,.32),r).translateY(1.42));for(const k of[0,Math.PI*2/3,Math.PI*4/3]){const Y=new E(new Et(.032,.036,1.38,6),s);Y.position.set(Math.sin(k)*.24,.65,Math.cos(k)*.24),Y.rotation.order="YXZ",Y.rotation.y=k,Y.rotation.x=-.28,Ft.add(Y)}F.add(new E(new lt(2.1,.14,.62),o).translateY(.56).translateZ(.1),new E(new lt(.12,.56,.56),new X({color:3896952})).translateX(-.88).translateY(.28).translateZ(.1),new E(new lt(.12,.56,.56),new X({color:3896952})).translateX(.88).translateY(.28).translateZ(.1),Ft),u.boothTripod=Ft,i.add(F),h({id:"booth",pos:S.booth,radius:2.7,icon:"camera",label:"Take a photo"});const Kt=new Jt;Kt.position.set(S.bonfire[0],0,S.bonfire[2]);const _t=[9212572,8094350,10133674,7370628];for(let k=0;k<10;k++){const Y=k/10*Math.PI*2,zt=new E(new nh(.24+k%2*.04,0),new X({color:_t[k%_t.length],flatShading:!0,roughness:.9}));zt.position.set(Math.cos(Y)*.96,.13,Math.sin(Y)*.96),zt.scale.set(1.08,.68,.92),zt.rotation.y=Y+k,zt.castShadow=!0,zt.receiveShadow=!0,Kt.add(zt)}const $t=new X({color:6439983,roughness:.92}),oe=new X({color:8805692,roughness:.9});for(let k=0;k<5;k++){const Y=k/5*Math.PI*2+.3,zt=new E(new Et(.085,.11,1.18,8),oe);zt.position.set(Math.cos(Y)*.36,.47,Math.sin(Y)*.36),zt.rotation.order="YXZ",zt.rotation.y=-Y+Math.PI/2,zt.rotation.x=-.64,zt.castShadow=!0,Kt.add(zt)}const ce=new X({color:13283472,roughness:.88});for(const k of[1.2,-1.2]){const Y=new Jt;Y.add(new E(new Et(.26,.26,2.3,10),$t).rotateZ(Math.PI/2));for(const zt of[-1.15,1.15]){const ae=new E(new Co(.24,10),ce);ae.position.x=zt,ae.rotation.y=zt>0?Math.PI/2:-Math.PI/2,Y.add(ae)}Y.rotation.y=k,Y.position.set(Math.sin(k)*2.35,.24,Math.cos(k)*2.35),Y.traverse(zt=>{zt.isMesh&&(zt.castShadow=!0,zt.receiveShadow=!0)}),Kt.add(Y)}const Vt=new Jt;Vt.position.y=.2;const be=new An(new wn({map:e,color:16754770,transparent:!0,opacity:.78,depthWrite:!1,blending:qe}));be.position.y=.85,be.scale.set(2.1,2.8,1);const fe=new An(new wn({map:e,color:16768146,transparent:!0,opacity:.88,depthWrite:!1,blending:qe}));fe.position.y=.68,fe.scale.set(1.25,1.95,1);const Le=new An(new wn({map:e,color:16776690,transparent:!0,opacity:.94,depthWrite:!1,blending:qe}));Le.position.y=.52,Le.scale.set(.75,1.15,1),Vt.add(be,fe,Le);const z=34,Tt=new Float32Array(z*3),et=[];for(let k=0;k<z;k++){const Y=Math.random()*2.8,zt=Math.random()*Math.PI*2,ae=Math.random()*.42;Tt[k*3]=Math.cos(zt)*ae,Tt[k*3+1]=Y,Tt[k*3+2]=Math.sin(zt)*ae,et.push({a:zt,r:ae,spd:.65+Math.random()*.95,ph:Math.random()*Math.PI*2})}const ct=new Ne;ct.setAttribute("position",new Ge(Tt,3));const Bt=new ti(ct,new Yn({map:e,color:16770214,size:.14,transparent:!0,opacity:.92,depthWrite:!1,blending:qe}));Bt.userData.meta=et,Kt.add(Bt),u.bonfireEmbers=Bt;const Lt=new ps(16757862,2.2,13);Lt.position.y=1.2,Kt.add(Vt,Lt),u.flameGroup=Vt,u.flameLight=Lt,i.add(Kt),h({id:"bonfire",pos:S.bonfire,radius:2.8,icon:"fire",label:k=>k.completed.has("leave")?"Sit by the fire":"Leave something behind"});const ue=new Jt;ue.position.set(S.fireworks[0],0,S.fireworks[2]),ue.rotation.y=Math.atan2(15.8,-12.2);const je=new X({color:7228210,roughness:.88}),pn=new X({color:12095332,roughness:.86}),Be=new X({color:16052454,roughness:.7}),Sn=new E(new lt(2.35,.16,.64),je);Sn.position.set(.28,.08,0),Sn.castShadow=!0,Sn.receiveShadow=!0,ue.add(Sn),[13586542,3902354,15255122,5923524,15592162].forEach((k,Y)=>{const zt=-.6+Y*.44,ae=new X({color:k,roughness:.54}),Re=new E(new Et(.145,.145,.76,16),ae);Re.position.set(zt,.54,0),Re.castShadow=!0;const Ve=new E(new Et(.15,.15,.09,16),Be);Ve.position.set(zt,.72,0);const an=new E(new Et(.152,.152,.04,16),ae);an.position.set(zt,.93,0),ue.add(Re,Ve,an)});const oi=new E(new lt(.78,.56,.72),pn);oi.position.set(-1.42,.28,.02),oi.castShadow=!0,oi.receiveShadow=!0,ue.add(oi),[{x:-1.58,z:-.06,rx:-.1,rz:.14,body:15592162,tip:5923524},{x:-1.44,z:.14,rx:.1,rz:-.04,body:3902354,tip:3902354},{x:-1.32,z:-.1,rx:-.08,rz:-.12,body:15592162,tip:15255122},{x:-1.24,z:.12,rx:.06,rz:-.16,body:13586542,tip:13586542}].forEach(k=>{const Y=new Jt;Y.position.set(k.x,.68,k.z),Y.rotation.set(k.rx,0,k.rz);const zt=new E(new Et(.055,.055,.44,10),new X({color:k.body,roughness:.5})),ae=new E(new Ai(.082,.18,10),new X({color:k.tip,roughness:.48}));ae.position.y=.28,zt.castShadow=!0,ae.castShadow=!0,Y.add(zt,ae),ue.add(Y)}),i.add(ue),h({id:"fireworks",pos:S.fireworks,radius:2.8,icon:"spark",label:"Light a firework"});const qn=(k,Y,zt)=>{const ae=new E(new ui(.84,.98,36),new Xt({color:zt,side:ln,transparent:!0,opacity:.88}));ae.rotation.x=-Math.PI/2,ae.position.set(k,.085,Y);const Re=new Un({transparent:!0,depthWrite:!1,side:ln,blending:qe,uniforms:{uColor:{value:new Ht(zt)},uOpacity:{value:.34}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 uColor; uniform float uOpacity; varying vec2 vUv; void main() { float fade = pow(clamp(1.0 - vUv.y, 0.0001, 1.0), 1.8); gl_FragColor = vec4(uColor, clamp(fade * uOpacity, 0.0, 1.0)); }"}),Ve=new E(new Et(.92,.92,3,32,1,!0),Re);return Ve.position.set(k,1.55,Y),i.add(ae,Ve),{ring:ae,beam:Ve}},Ii=qn(S.circles[0]-.95,S.circles[2],7781119),ys=qn(S.circles[0]+.95,S.circles[2],16752324);u.circleA=Ii.ring,u.circleB=ys.ring,u.beamA=Ii.beam,u.beamB=ys.beam,h({id:"circles",pos:S.circles,radius:2.8,icon:"spark",label:"Dance in the light"});const di=new Jt;di.position.set(S.sky[0],0,S.sky[2]);const ri=new E(new Et(1.65,1.75,.06,28),new X({color:14538700,roughness:.9}));ri.position.y=.03,ri.receiveShadow=!0,di.add(ri);for(const[k,Y]of[[-.78,-.45],[.78,-.45],[-.78,.45],[.78,.45]])di.add(new E(new lt(.11,1.05,.11),s).translateX(k).translateY(.52).translateZ(Y));const ai=new E(new lt(1.95,.1,1.25),new X({color:8149050,roughness:.8}));ai.position.set(0,1.08,0),ai.rotation.x=.34,ai.castShadow=!0;const nn=document.createElement("canvas");nn.width=520,nn.height=290;const mn=nn.getContext("2d");mn.fillStyle="#0f1b44",mn.fillRect(0,0,520,290),mn.strokeStyle="#fff3cf",mn.lineWidth=10,mn.lineCap="round",mn.beginPath(),mn.moveTo(260,224),mn.bezierCurveTo(160,165,160,74,260,114),mn.bezierCurveTo(360,74,360,165,260,224),mn.stroke();const wi=new en(nn);wi.colorSpace=He;const Ki=new E(new Mn(1.56,.96),new Xt({map:wi}));Ki.rotation.x=-Math.PI/2+.34,Ki.position.set(0,1.16,.02),di.add(ai,Ki);const Gs=k=>{const Y=new Image;Y.onload=()=>{mn.clearRect(0,0,520,290),mn.drawImage(Y,0,0,520,290),wi.needsUpdate=!0},Y.src=k},Di=new Jt;Di.position.set(1.38,.25,-.35),u.skyPencil=Di;const Ui=new X({color:14205861,transparent:!0,opacity:1}),Qi=new X({color:3093316,roughness:.65,transparent:!0,opacity:1}),ts=new X({color:14204498,roughness:.5,transparent:!0,opacity:1}),A=new X({color:13159638,metalness:.65,roughness:.3,transparent:!0,opacity:1}),H=new X({color:14582424,roughness:.72,transparent:!0,opacity:1});Di.add(new E(new Ai(.18,.44,6),Ui).translateY(.22).rotateX(Math.PI),new E(new Ai(.06,.14,6),Qi).translateY(.07).rotateX(Math.PI),new E(new Et(.18,.18,2.05,6),ts).translateY(1.46),new E(new Et(.19,.19,.24,12),A).translateY(2.58),new E(new Gi(.18,.18,8,12),H).translateY(2.82)),di.add(Di),l.push({kind:"fade",x:S.sky[0]+1.38,z:S.sky[2]-.35,radius:.9,topY:3.1,mats:[{mat:Ui,base:1},{mat:Qi,base:1},{mat:ts,base:1},{mat:A,base:1},{mat:H,base:1}]}),i.add(di),h({id:"sky",pos:S.sky,radius:2.3,icon:"pen",label:"Write in the sky"});const G=new Jt;G.position.set(S.quiz[0],0,S.quiz[2]),G.add(new E(new Et(2.65,2.8,.2,32),new X({color:15130579,roughness:.88})).translateY(.1)),G.add(new E(new Et(.84,.88,.16,24),new X({color:6065604,roughness:.62})).translateX(-1.05).translateY(.24)),G.add(new E(new Et(.84,.88,.16,24),new X({color:14056610,roughness:.62})).translateX(1.05).translateY(.24));for(const k of[-1.62,1.62])G.add(new E(new Et(.06,.07,3.65,8),o).translateX(k).translateY(1.82).translateZ(-.55)),G.add(new E(new se(.17,12,10),new Xt({color:16775398})).translateX(k).translateY(3.72).translateZ(-.55)),d(G,k,3.72,-.55,1.15,16770218,.42);const q=document.createElement("canvas");q.width=512,q.height=176;const O=q.getContext("2d");O.fillStyle="#7b4a67",O.fillRect(0,0,512,176),O.font='400 78px "Elsie Swash Caps", Georgia, serif',O.fillStyle="#fffcf4",O.textAlign="center",O.textBaseline="middle",O.fillText("You or me?",256,86);const mt=N1(q,3.22,1.12);mt.group.position.set(0,2.98,-.52),G.add(mt.group);for(let k=-4;k<=4;k++)G.add(new E(new se(.06,8,8),new Xt({color:16774616})).translateX(k*.36).translateY(2.48).translateZ(-.48)),G.add(new E(new se(.06,8,8),new Xt({color:16774616})).translateX(k*.36).translateY(3.48).translateZ(-.48));i.add(G),h({id:"quiz",pos:S.quiz,radius:2.8,icon:"quiz",label:k=>`Play: ${k.cfg.senderName} or ${k.cfg.recipientName}?`});const vt=new Jt;vt.position.set(S.lanterns[0],0,S.lanterns[2]),vt.add(new E(new Et(2.1,2.22,.08,24),new X({color:14208440,roughness:.9})).translateY(.04)),vt.add(new E(new lt(2.55,.12,1.05),s).translateY(.84)),vt.add(new E(new lt(2.18,.025,.62),new X({color:16248800,roughness:.92})).translateY(.91));for(const[k,Y]of[[-1.12,-.4],[1.12,-.4],[-1.12,.4],[1.12,.4]])vt.add(new E(new Et(.055,.068,.84,8),s).translateX(k).translateY(.42).translateZ(Y));for(const[k,Y]of[[-1.42,-.68],[1.42,-.68],[-1.42,.68],[1.42,.68]])vt.add(new E(new Et(.065,.08,2.86,8),s).translateX(k).translateY(1.43).translateZ(Y)),vt.add(new E(new Et(.12,.14,.14,8),new X({color:9277336,roughness:.85})).translateX(k).translateY(.07).translateZ(Y));for(const k of[-.68,.68])vt.add(new E(new lt(3.2,.1,.11),s).translateY(2.86).translateZ(k));for(let k=-1.2;k<=1.2;k+=.6)vt.add(new E(new lt(.07,.07,1.56),s).translateX(k).translateY(2.94));for(let k=-3;k<=3;k++)vt.add(new E(new se(.048,8,8),new Xt({color:16774096})).translateX(k*.42).translateY(2.74).translateZ(.68));const Wt=[];for(const k of[-.76,0,.76]){vt.add(new E(new Et(.22,.16,.44,12),new Xt({color:16771240})).translateX(k).translateY(1.14)),vt.add(new E(new Et(.23,.23,.04,12),a).translateX(k).translateY(1.36)),d(vt,k,1.18,0,1,16766860,.4);const Y=new Jt;Y.position.set(k,2.86,-.32),Y.add(new E(new Et(.012,.012,.44,6),r).translateY(-.22)),Y.add(new E(new se(.29,14,10),new Xt({color:16774358})).translateY(-.56)),Y.add(new E(new Et(.11,.11,.05,10),a).translateY(-.85)),d(Y,0,-.56,0,1.35,16766340,.44),vt.add(Y),Wt.push(Y)}vt.add(new E(new lt(.46,.02,.28),new X({color:16775920,roughness:.72})).translateX(.32).translateY(.93).translateZ(.34).rotateY(-.18)),vt.add(new E(new Et(.015,.015,.28,6),a).translateX(.58).translateY(.95).translateZ(.34).rotateZ(Math.PI/2).rotateY(.45));const It=new ps(16763770,1.5,9);It.position.set(0,1.9,.2),vt.add(It),u.shrineLanterns=Wt,i.add(vt),h({id:"wish",pos:S.lanterns,radius:2.8,icon:"lantern",label:"Make a promise"});const re=new Jt;re.position.set(S.letter[0],.42,S.letter[2]),re.add(new E(new lt(.95,.72,.82),s).translateY(.36));const de=new E(new Et(.16,.14,.32,10),new Xt({color:16772016}));de.position.set(.28,.88,-.18),d(re,.28,.88,-.18,1.35,16765562,.5);const ee=new E(new lt(.56,.06,.38),new X({color:16775146,roughness:.7}));ee.position.set(-.14,.78,.08),ee.rotation.x=.08;const xe=new E(new Et(.075,.075,.035,12),new Xt({color:13187657}));xe.position.set(-.14,.82,.1),re.add(de,ee,xe),i.add(re),u.letterEnvelope=ee,h({id:"letter",pos:S.letter,radius:2.4,icon:"letter",label:"Read the letter"}),h({id:"sunrise",pos:S.sunriseBench,radius:2.6,icon:"sunrise",label:k=>k.midnightDone?"Watch the sunrise":"Sit by the sea"});const ve=Math.atan2(S.boat[2],S.boat[0]),$e=Si(ve)+3.9,Ke=Math.cos(ve)*$e,ge=Math.sin(ve)*$e,qt=new Jt;qt.position.set(Ke,-.04,ge),qt.rotation.y=-ve;const on=new X({color:4554878,roughness:.72,side:Zi,flatShading:!0}),Ie=new X({color:13152138,roughness:.86,side:Bn}),Ln=new X({color:2643546,roughness:.78,flatShading:!0}),jn=new X({color:14206630,roughness:.84}),dn=2.05,tn=[-1,-.65,-.25,.25,.65,1],Oe=[0,.72,1.04,1.04,.72,0],In=k=>{for(let Y=0;Y<tn.length-1;Y++)if(k<=tn[Y+1]){const zt=(k-tn[Y])/(tn[Y+1]-tn[Y]);return we.lerp(Oe[Y],Oe[Y+1],zt)}return 0},Nn=[],rn=[];for(let k=0;k<tn.length;k++){const Y=tn[k]*dn,zt=Oe[k],ae=.62+Math.pow(Math.abs(tn[k]),2.2)*.2,Re=zt*.62;if(Nn.push(-zt,ae,Y,-Re,.06,Y,Re,.06,Y,zt,ae,Y),k<tn.length-1){const Ve=k*4,an=(k+1)*4;rn.push(Ve,Ve+1,an,an,Ve+1,an+1),rn.push(Ve+1,Ve+2,an+1,an+1,Ve+2,an+2),rn.push(Ve+2,Ve+3,an+2,an+2,Ve+3,an+3)}}const Qe=new Ne;Qe.setAttribute("position",new Te(Nn,3)),Qe.setIndex(rn),Qe.computeVertexNormals();const fi=new E(Qe,on);fi.castShadow=!0,fi.receiveShadow=!0;const ci=new E(Qe,Ie),Fo=new E(new lt(.12,.16,dn*1.72),Ln);Fo.position.set(0,.05,0);for(const k of[-1,1]){const Y=new E(new Et(.045,.06,.78,8),Ln);Y.position.set(0,.44,k*dn*.99),qt.add(Y)}const zo=new E(new lt(.84,.06,2.2),jn);zo.position.set(0,.12,0);const Ir=new E(new lt(1.66,.1,.56),jn);Ir.position.set(0,.34,-.18);const _s=new E(new lt(1.28,.1,.42),jn);_s.position.set(0,.34,.86),qt.add(fi,ci,Fo,zo,Ir,_s);const ws=new Xt({color:16054261});for(let k=1;k<12;k++){const zt=k/12*2-1,ae=zt*dn,Re=In(zt),Ve=.64+Math.pow(Math.abs(zt),2.2)*.2;for(const an of[-1,1])qt.add(new E(new se(.064,8,8),ws).translateX(an*Re).translateY(Ve).translateZ(ae))}for(const k of[-1.68,1.68])qt.add(new E(new Et(.042,.052,2.58,8),s).translateX(0).translateY(1.35).translateZ(k)),qt.add(new E(new se(.115,10,10),new Xt({color:16774872})).translateX(0).translateY(2.64).translateZ(k)),d(qt,0,2.64,k,1.15,16770218,.52);const Oo=new ds([new P(0,2.54,-1.68),new P(0,2.04,0),new P(0,2.54,1.68)]);qt.add(new E(new Ci(Oo,12,.015,4,!1),r));for(let k=1;k<=5;k++){const Y=Oo.getPoint(k/6);qt.add(new E(new se(.095,10,10),new Xt({color:16774356})).translateX(Y.x).translateY(Y.y).translateZ(Y.z)),d(qt,Y.x,Y.y,Y.z,1.1,16769698,.58)}return i.add(qt),u.boat=qt,h({id:"boat",pos:[Math.cos(ve)*($e-2.6),0,Math.sin(ve)*($e-2.6)],radius:3.6,icon:"boat",label:"Sail the bay"}),{hotspots:c,animated:u,refreshPhotos:x,occluders:l,updateSkyDesk:Gs,refreshBoothYearSign:Gt}}class q1{constructor(){this.root=document.getElementById("modal-root"),this.card=document.getElementById("modal-card"),this.onClose=null,this.prevFocus=null,this.typeTimer=null,this.envTimer=null,this.photoCloseTimer=null,this.photoTypeTimer=null,this.photoCapDelay=null,this.quizTimer=null,this.roomTimer=null,this._customClose=null,this.root.addEventListener("click",t=>{t.target===this.root&&(this._customClose?this._customClose():this.close())})}isOpen(){return!this.root.classList.contains("hidden")}open(t,{onClose:e=null,wide:n=!1,bare:s=!1,polaroid:o=!1}={}){clearInterval(this.typeTimer),clearInterval(this.photoTypeTimer),clearTimeout(this.photoCapDelay),clearTimeout(this.envTimer),clearTimeout(this.photoCloseTimer),clearTimeout(this.quizTimer),clearTimeout(this.roomTimer),this._customClose=null,this.prevFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,this.onClose=e,this.card.classList.remove("quiz-bar"),this.root.classList.remove("quiz-docked","is-polaroid","is-closing"),this.root.classList.toggle("is-polaroid",o),this.card.style.width=n?"min(94vw, 680px)":"min(94vw, 540px)",this.card.classList.toggle("is-bare",s),s?(this.card.style.background="transparent",this.card.style.padding="0",this.card.style.boxShadow="none",this.card.style.overflow="visible",this.card.innerHTML=t):(this.card.style.background="",this.card.style.padding="",this.card.style.boxShadow="",this.card.style.overflow="",this.card.innerHTML=`<button class="close-x" type="button" aria-label="Close">✕</button>${t}`,this.card.querySelector(".close-x").addEventListener("click",()=>this.close())),this.root.classList.remove("hidden")}close(){if(!this.isOpen())return;clearInterval(this.typeTimer),clearInterval(this.photoTypeTimer),clearTimeout(this.photoCapDelay),clearTimeout(this.envTimer),clearTimeout(this.photoCloseTimer),clearTimeout(this.quizTimer),clearTimeout(this.roomTimer),this._customClose=null,this.root.classList.add("hidden"),this.root.classList.remove("quiz-docked","is-polaroid","is-closing"),this.card.classList.remove("quiz-bar");const t=this.onClose;this.onClose=null;const e=this.prevFocus;this.prevFocus=null,e&&document.contains(e)&&typeof e.focus=="function"&&e.focus(),t&&t()}showPhoto(t,e,n,s=null,o=null){const r=yr(t,e),a=t.caption||t.title||"A favourite moment",c=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;this.open(`
      ${o?'<button class="polaroid-edit-pill" type="button" data-edit-photo aria-label="Put your own photo here"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7-4.5-9-9.1C1.4 7.7 3.7 4.5 7 4.5c2 0 3.7 1.1 5 2.7 1.3-1.6 3-2.7 5-2.7 3.3 0 5.6 3.2 4 6.9-2 4.6-9 9.1-9 9.1z"/></svg><span>Put your own photo here</span></button>':""}
      <figure class="polaroid polaroid-bare${c?" is-instant":""}" style="margin:0 auto;">
        <img src="${r}" alt="${me(t.title)}" />
        <figcaption class="polaroid-foot">
          <span class="polaroid-cap-wrap"><span class="polaroid-cap" id="polaroid-cap">${c?me(a):""}</span><span class="tiny-pulse-heart" aria-hidden="true">❤️</span></span>
          <button class="polaroid-heart${c?" is-drawn":""}" type="button" data-love aria-label="Love this memory" aria-pressed="false">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path class="heart-path" pathLength="100" d="M12 20.5s7-4.5 9-9.1C22.6 7.7 20.3 4.5 17 4.5c-2 0-3.7 1.1-5 2.7-1.3-1.6-3-2.7-5-2.7-3.3 0-5.6 3.2-4 6.9 2 4.6 9 9.1 9 9.1z"/>
            </svg>
          </button>
        </figcaption>
      </figure>
      <div class="polaroid-back-hint">Tap to put it back</div>
    `,{onClose:n,bare:!0,polaroid:!0});const l=this.card.querySelector("#polaroid-cap"),u=this.card.querySelector("[data-love]"),h=this.card.querySelector(".polaroid-bare");if(!c&&l){const g=Math.max(36,Math.min(58,Math.round(980/Math.max(a.length,1))));this.photoCapDelay=setTimeout(()=>{let m=0;this.photoTypeTimer=setInterval(()=>{m+=1,l.textContent=a.slice(0,m),m>=a.length&&(clearInterval(this.photoTypeTimer),this.photoTypeTimer=null)},g)},1280)}u.addEventListener("click",x=>{x.stopPropagation(),s&&s(),u.classList.add("is-drawn","loved"),u.setAttribute("aria-pressed","true"),u.disabled=!0});const d=this.card.querySelector("[data-edit-photo]");d&&d.addEventListener("click",x=>{x.stopPropagation(),this.close(),o()});let f=!1;const p=()=>{f||(f=!0,clearInterval(this.photoTypeTimer),clearTimeout(this.photoCapDelay),h.classList.add("is-closing"),this.root.classList.add("is-closing"),this.photoCloseTimer=setTimeout(()=>this.close(),c?60:300))};this._customClose=p,h.addEventListener("click",p)}showLetter({title:t,body:e,from:n="",recipientName:s="",buttonText:o="Close letter",onClose:r,onCustomize:a=null}){const c=s||String(t||"").replace(/^Dear\s+/i,"").replace(/^Happy New Year,\s*/i,"").trim()||"You",l=String(e||"").trim(),h=new RegExp(`^${c.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")},`,"i").test(l)?l:`${c},

${l}`,d=()=>{this.open(`
        ${a?'<button class="polaroid-edit-pill" type="button" data-edit-letter aria-label="Write your own letter"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7-4.5-9-9.1C1.4 7.7 3.7 4.5 7 4.5c2 0 3.7 1.1 5 2.7 1.3-1.6 3-2.7 5-2.7 3.3 0 5.6 3.2 4 6.9-2 4.6-9 9.1-9 9.1z"/></svg><span>Write your own letter</span></button>':""}
        <div class="airmail-card airmail-trifold" id="airmail-tap" style="cursor:pointer;">
          <div class="airmail-inner airmail-trifold-inner">
            <div class="airmail-body airmail-trifold-body" id="airmail-body"></div>
            ${n?`<div class="letter-sign letter-sign-trifold" id="airmail-sign" style="opacity:0;">${me(n)}<span class="tiny-pulse-heart" aria-hidden="true">❤️</span></div>`:'<div class="letter-sign letter-sign-trifold" id="airmail-sign" style="opacity:0;"><span class="tiny-pulse-heart" aria-hidden="true">❤️</span></div>'}
          </div>
        </div>
        <div class="airmail-bottom-hint" id="airmail-hint">Tap to finish writing</div>
      `,{onClose:r,bare:!0,wide:!0});const g=this.card.querySelector("[data-edit-letter]");g&&g.addEventListener("click",U=>{U.stopPropagation(),this.close(),a()});const m=this.card.querySelector("#airmail-body"),_=this.card.querySelector("#airmail-sign"),y=this.card.querySelector("#airmail-hint");let v=0,I=!1;const R=()=>{I||(I=!0,clearInterval(this.typeTimer),m.textContent=h,_&&(_.style.opacity="1"),y.textContent="Tap to tuck it away")};this.typeTimer=setInterval(()=>{v+=3,v>=h.length?R():m.textContent=h.slice(0,v)},28);const L=()=>{I?this.close():R()};this.card.querySelector("#airmail-tap").addEventListener("click",L),y.addEventListener("click",L)};this.open(`
      <div class="env-stage" id="env-stage" role="button" tabindex="0" aria-label="Open letter for ${me(c)}">
        <div class="env-wrap" id="env-wrap">
          <div class="env-back"></div>
          <div class="env-letter-peek">
            <div class="env-letter-stripe"></div>
          </div>
          <div class="env-pocket">
            <span class="env-name">${me(c)}</span>
          </div>
          <div class="env-flap"></div>
          <div class="env-seal" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="#4f351a"><path d="M12 20.5s-7-4.5-9-9.1C1.4 7.7 3.7 4.5 7 4.5c2 0 3.7 1.1 5 2.7 1.3-1.6 3-2.7 5-2.7 3.3 0 5.6 3.2 4 6.9-2 4.6-9 9.1-9 9.1z"/></svg>
          </div>
        </div>
      </div>
    `,{onClose:r,bare:!0});let f=!1;const p=()=>{if(f)return;f=!0;const g=this.card.querySelector("#env-wrap");g&&g.classList.add("is-open"),this.envTimer=setTimeout(()=>{this.isOpen()&&d()},680)},x=this.card.querySelector("#env-stage");x.addEventListener("click",p),x.addEventListener("keydown",g=>{(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),p())})}showMessage({title:t,body:e,onClose:n}){this.open(`
      <div class="airmail-card airmail-slim" id="airmail-msg" style="cursor:pointer;">
        <div class="airmail-inner airmail-slim-inner">
          <h2 class="ay-display">${me(t)}<span class="tiny-pulse-heart" aria-hidden="true">❤️</span></h2>
          <div class="airmail-body airmail-italic" id="airmail-msg-body"></div>
        </div>
      </div>
      <div class="airmail-bottom-hint" id="airmail-msg-hint">Tap to finish writing</div>
    `,{onClose:n,bare:!0,wide:!0});const s=this.card.querySelector("#airmail-msg-body"),o=this.card.querySelector("#airmail-msg-hint"),r=String(e||"");let a=0,c=!1;const l=()=>{c||(c=!0,clearInterval(this.typeTimer),s.textContent=r,o.textContent="Tap to tuck it away")};this.typeTimer=setInterval(()=>{a+=2,a>=r.length?l():s.textContent=r.slice(0,a)},32);const u=()=>{c?this.close():l()};this.card.querySelector("#airmail-msg").addEventListener("click",u),o.addEventListener("click",u)}showPrompt({title:t,placeholder:e,buttonText:n,suggestions:s=[],maxLength:o=32,onSubmit:r}){const a=s.map(l=>`<button type="button" class="ay-chip" data-chip="${me(l)}">${me(l)}</button>`).join("");this.open(`
      <h2>${me(t)}</h2>
      <form id="prompt-form" class="prompt-row">
        <input id="prompt-input" class="prompt-input" type="text" maxlength="${o}" placeholder="${me(e)}" autofocus />
        <button class="ay-btn berry" type="submit" style="white-space:nowrap;">${me(n)}</button>
      </form>
      <div class="chips-row">${a}</div>
    `);const c=this.card.querySelector("#prompt-input");this.card.querySelectorAll("[data-chip]").forEach(l=>{l.addEventListener("click",()=>{c.value=l.dataset.chip,c.focus()})}),this.card.querySelector("#prompt-form").addEventListener("submit",l=>{l.preventDefault();const u=c.value.trim();u&&(this.close(),r(u))})}showSkyDrawModal(t,{onSubmitText:e,onSubmitDrawing:n}){let s="draw";const o=[];let r=null;const a=()=>{if(s==="draw"){this.card.innerHTML=`
          <button class="close-x" type="button" aria-label="Close">✕</button>
          <h2 class="ay-display">Write in the sky</h2>
          <div class="custom-tabs" style="margin-bottom:10px;">
            <button type="button" class="custom-tab active" data-skytab="draw">Draw</button>
            <button type="button" class="custom-tab" data-skytab="text">Text Presets</button>
          </div>
          <div class="skydraw-wrap">
            <canvas id="skydraw-canvas" width="520" height="290"></canvas>
            <span class="skydraw-hint" id="skydraw-hint">Draw a heart, your names, or a wish in gold ✨</span>
          </div>
          <div class="modal-actions" style="margin-top:14px;">
            <button class="ay-btn soft" type="button" id="sd-undo">Undo</button>
            <button class="ay-btn soft" type="button" id="sd-clear">Clear</button>
            <button class="ay-btn berry" type="button" id="sd-go">Light up the sky</button>
          </div>
        `;const c=this.card.querySelector("#skydraw-canvas"),l=c.getContext("2d"),u=this.card.querySelector("#skydraw-hint"),h=()=>{l.fillStyle="#0c163d",l.fillRect(0,0,c.width,c.height),l.fillStyle="rgba(255,248,225,0.28)";for(let p=0;p<36;p++){const x=p*97%510+5,g=p*53%280+5;l.fillRect(x,g,2,2)}l.lineCap="round",l.lineJoin="round",o.forEach(p=>{if(!(p.length<2)){l.save(),l.strokeStyle="rgba(255, 224, 138, 0.45)",l.lineWidth=12,l.shadowColor="#ffd070",l.shadowBlur=16,l.beginPath(),l.moveTo(p[0].x,p[0].y);for(let x=1;x<p.length;x++)l.lineTo(p[x].x,p[x].y);l.stroke(),l.strokeStyle="#fff5d4",l.lineWidth=4.5,l.stroke(),l.restore()}}),u.style.display=o.length?"none":""};h();const d=p=>{const x=c.getBoundingClientRect();return{x:(p.clientX-x.left)*(c.width/x.width),y:(p.clientY-x.top)*(c.height/x.height)}};c.addEventListener("pointerdown",p=>{c.setPointerCapture(p.pointerId),r=[d(p)],o.push(r),h()}),c.addEventListener("pointermove",p=>{r&&(r.push(d(p)),h())});const f=()=>{r=null};c.addEventListener("pointerup",f),c.addEventListener("pointercancel",f),this.card.querySelector("#sd-undo").addEventListener("click",()=>{o.pop(),h()}),this.card.querySelector("#sd-clear").addEventListener("click",()=>{o.length=0,h()}),this.card.querySelector("#sd-go").addEventListener("click",()=>{if(!o.length){e(`${t.senderName} ♥ ${t.recipientName}`),this.close();return}const p=c.toDataURL("image/png"),x=document.createElement("canvas");x.width=c.width,x.height=c.height;const g=x.getContext("2d");g.lineCap="round",g.lineJoin="round",o.forEach(_=>{if(!(_.length<2)){g.save(),g.strokeStyle="rgba(255, 224, 138, 0.55)",g.lineWidth=12,g.shadowColor="#ffd070",g.shadowBlur=16,g.beginPath(),g.moveTo(_[0].x,_[0].y);for(let y=1;y<_.length;y++)g.lineTo(_[y].x,_[y].y);g.stroke(),g.strokeStyle="#fff5d4",g.lineWidth=4.5,g.stroke(),g.restore()}});const m=x.toDataURL("image/png");this.close(),n(p,o,m)})}else{const l=[`${t.senderName} ♥ ${t.recipientName}`,`Happy ${t.year}!`,"Forever Us","I Love You"].map(h=>`<button type="button" class="ay-chip" data-chip="${me(h)}">${me(h)}</button>`).join("");this.card.innerHTML=`
          <button class="close-x" type="button" aria-label="Close">✕</button>
          <h2 class="ay-display">Write in the sky</h2>
          <div class="custom-tabs" style="margin-bottom:10px;">
            <button type="button" class="custom-tab" data-skytab="draw">Draw</button>
            <button type="button" class="custom-tab active" data-skytab="text">Text Presets</button>
          </div>
          <form id="sky-text-form" class="prompt-row">
            <input id="sky-text-input" class="prompt-input" type="text" maxlength="26" placeholder="${me(`${t.senderName} ♥ ${t.recipientName}`)}" />
            <button class="ay-btn berry" type="submit" style="white-space:nowrap;">Light up the sky</button>
          </form>
          <div class="chips-row">${l}</div>
        `;const u=this.card.querySelector("#sky-text-input");this.card.querySelectorAll("[data-chip]").forEach(h=>h.addEventListener("click",()=>{u.value=h.dataset.chip,u.focus()})),this.card.querySelector("#sky-text-form").addEventListener("submit",h=>{h.preventDefault();const d=u.value.trim();d&&(this.close(),e(d))})}this.card.querySelector(".close-x").addEventListener("click",()=>this.close()),this.card.querySelectorAll("[data-skytab]").forEach(c=>c.addEventListener("click",()=>{s=c.dataset.skytab,a()}))};this.card.classList.remove("is-bare","quiz-bar"),this.root.classList.remove("quiz-docked"),this.card.style.background="",this.card.style.padding="",this.card.style.boxShadow="",this.card.style.overflow="",this.card.style.width="min(95vw, 580px)",this.prevFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,this.root.classList.remove("hidden"),this.onClose=null,a()}showRoomCodeModal({initialTab:t="create",prefillCode:e="",roomState:n={},senderName:s="Shubham",recipientName:o="My Love",onCreate:r=()=>{},onJoin:a=()=>{},onLeave:c=()=>{},onStartTogether:l=()=>{}}={}){let u=n.code?n.isHost?"create":"join":t,h=n.text||"",d=n.connected?"connected":n.code?"waiting":"",f=n.code||"",p=!!n.connected;const x=()=>{const g=f?`${window.location.origin}${window.location.pathname}?room=${f}`:"",m=f&&n.isHost!==!1?`
          <div class="room-code-box">
            <div class="room-code-label">Share this code with ${me(o)}</div>
            <div class="room-code-value" id="rc-val">${me(f)}</div>
            <div class="room-role-pill">You: ${me(s)} (Partner A) · Friend: ${me(o)} (Partner B)</div>
          </div>
          <div class="modal-actions" style="margin-top:10px;">
            <button class="ay-btn" type="button" id="rc-copy">Copy Code</button>
            <button class="ay-btn soft" type="button" id="rc-copy-link">Copy Invite Link</button>
          </div>
          <div class="modal-actions" style="margin-top:8px;">
            <button class="ay-btn soft" type="button" id="rc-new">New Code</button>
            <button class="ay-later" type="button" id="rc-leave" style="color:#8b2635;">Leave Room</button>
          </div>
          <p style="text-align:center;color:#6c7490;font-size:0.78rem;margin:10px 0 0;font-weight:700;">
            ${p?"✨ Both players are live! Keep walking together.":"Works across two browser tabs locally or two phones/PCs on the same hosted link."}
          </p>
        `:`
          <p style="text-align:center;color:#5a607a;font-weight:700;margin:4px 0 14px;">
            Create a private 6-character room code. You play as <strong>${me(s)}</strong>, and your friend joins as <strong>${me(o)}</strong>!
          </p>
          <div class="modal-actions">
            <button class="ay-btn berry" type="button" id="rc-create-btn">Create Room Code</button>
          </div>
        `,_=p&&f&&n.isHost===!1?`
          <div class="room-code-box">
            <div class="room-code-label">Connected to room</div>
            <div class="room-code-value">${me(f)}</div>
            <div class="room-role-pill">Playing as ${me(o)} (Partner B)</div>
          </div>
          <div class="modal-actions" style="margin-top:10px;">
            <button class="ay-btn" type="button" id="rc-done">Start Walking Together</button>
            <button class="ay-later" type="button" id="rc-leave" style="color:#8b2635;">Leave Room</button>
          </div>
        `:`
          <p style="text-align:center;color:#5a607a;font-weight:700;margin:4px 0 10px;">
            Enter your friend’s 6-character code to join as <strong>${me(o)}</strong> (Partner B).
          </p>
          <form id="room-form" class="prompt-row">
            <input id="room-input" class="prompt-input room-code-input" type="text" maxlength="6" placeholder="AB12CD" value="${me(e||(n.isHost===!1?f:""))}" autocomplete="off" />
            <button class="ay-btn berry" type="submit">Join</button>
          </form>
        `;this.card.innerHTML=`
        <button class="close-x" type="button" aria-label="Close">✕</button>
        <h2 class="ay-display">Play Together</h2>
        <div class="custom-tabs" style="margin-bottom:10px;">
          <button type="button" class="custom-tab ${u==="create"?"active":""}" data-rtab="create">Create Room</button>
          <button type="button" class="custom-tab ${u==="join"?"active":""}" data-rtab="join">Join Room</button>
        </div>
        ${u==="create"?m:_}
        <div id="room-status" class="room-status${d==="connected"?" is-connected":d==="error"?" is-error":""}">${me(h)}</div>
      `,this.card.querySelector(".close-x").addEventListener("click",()=>this.close()),this.card.querySelectorAll("[data-rtab]").forEach(w=>{w.addEventListener("click",()=>{u=w.dataset.rtab,x()})});const y=this.card.querySelector("#rc-create-btn");y&&y.addEventListener("click",()=>r());const v=this.card.querySelector("#rc-new");v&&v.addEventListener("click",()=>r());const I=this.card.querySelector("#rc-copy");I&&I.addEventListener("click",()=>{var w;(w=navigator.clipboard)==null||w.writeText(f).catch(()=>{}),I.textContent="Copied!",setTimeout(()=>{I&&(I.textContent="Copy Code")},1400)});const R=this.card.querySelector("#rc-copy-link");R&&R.addEventListener("click",()=>{var w;(w=navigator.clipboard)==null||w.writeText(g).catch(()=>{}),R.textContent="Link Copied!",setTimeout(()=>{R&&(R.textContent="Copy Invite Link")},1400)});const L=this.card.querySelector("#rc-leave");L&&L.addEventListener("click",()=>{f="",p=!1,n={},h="Left the room.",d="",c(),x()});const U=this.card.querySelector("#rc-done");U&&U.addEventListener("click",()=>{this.close(),l()});const T=this.card.querySelector("#room-form");if(T){const w=this.card.querySelector("#room-input");w.addEventListener("input",()=>{w.value=w.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6)}),T.addEventListener("submit",N=>{N.preventDefault();const V=w.value.trim().toUpperCase();if(V.length<6){h="Please enter all 6 letters/numbers.",d="error",x();return}e=V,f=V,n={...n,code:V,isHost:!1},a(V)})}};return this.open("",{wide:!1}),x(),g=>{this.isOpen()&&(n={...n,...g},g.code!==void 0&&(f=g.code||""),g.connected!==void 0&&(p=!!g.connected),g.text!==void 0&&(h=g.text),g.state==="connected"?d="connected":g.state==="error"?d="error":d="waiting",g.isHost===!0?u="create":g.isHost===!1&&g.code&&(u="join"),this.card.querySelector("#room-status")&&x())}}showQuiz(t,e,n=null){let s=0;const o=t.quizQuestions,r=c=>me(c).replace(/(&quot;.*?&quot;|say sorry first|fall[s]? asleep first|get[s]? more excited|take[s]? longer|miss(?:es)? the other one more|cry during a movie)/i,'<span class="quiz-key">$1</span>'),a=()=>{const c=o[s];this.card.innerHTML=`
        <button class="close-x" type="button" aria-label="Close">✕</button>
        <div class="quiz-progress">${s+1} of ${o.length}</div>
        <div class="quiz-q">${r(c.q)}</div>
        <div class="quiz-choices">
          <button class="quiz-choice choice-a" type="button" data-pick="A">${me(t.senderName)}</button>
          <button class="quiz-choice choice-b" type="button" data-pick="B">${me(t.recipientName)}</button>
        </div>
        <div id="quiz-note" class="wish-pop-note"></div>
      `,this.card.querySelector(".close-x").addEventListener("click",()=>this.close()),this.card.querySelectorAll(".quiz-choice").forEach(l=>{l.addEventListener("click",()=>{this.card.querySelectorAll(".quiz-choice").forEach(h=>{h.disabled=!0});const u=this.card.querySelector("#quiz-note");u.textContent=`Waiting for ${t.recipientName}… · ${c.note||"Cute answer!"}`,clearTimeout(this.quizTimer),this.quizTimer=setTimeout(()=>{this.isOpen()&&(s++,s<o.length?a():(this.onClose=null,this.close(),e()))},950)})})};this.root.classList.add("quiz-docked"),this.card.classList.remove("is-bare"),this.card.classList.add("quiz-bar"),this.card.style.background="",this.card.style.padding="",this.card.style.boxShadow="",this.card.style.overflow="",this.root.classList.remove("hidden"),this.onClose=()=>{this.root.classList.remove("quiz-docked"),this.card.classList.remove("quiz-bar"),n&&n()},a()}showBalloonGame(t,e,n){const s=t.wishes.length?t.wishes:ei.wishes;let o=0;const r=Math.min(8,s.length),a=["#ff6b8b","#ffd166","#72efdd","#b8a1ff","#ff9f68","#f87171","#60a5fa","#fbbf24"],c=Array.from({length:r},(l,u)=>{const h=10+u*23%76,d=16+u*31%58;return`<button type="button" class="pop-balloon" data-i="${u}" style="left:${h}%;top:${d}%;background:${a[u%a.length]};">✨</button>`}).join("");this.open(`
      <h2>Pop the Wish Balloons!</h2>
      <p style="text-align:center;margin:0;color:#5a607a;font-weight:700;">Tap each balloon to reveal a New Year wish (<span id="pop-count">0</span>/${r})</p>
      <div class="balloon-arena">${c}</div>
      <div id="wish-note" class="wish-pop-note"></div>
    `),this.card.querySelectorAll(".pop-balloon").forEach(l=>{l.addEventListener("click",()=>{const u=Number(l.dataset.i);l.style.transform="scale(1.5)",l.style.opacity="0",l.disabled=!0,setTimeout(()=>l.remove(),140),o++,this.card.querySelector("#pop-count").textContent=String(o),this.card.querySelector("#wish-note").textContent=`“${s[u%s.length]}”`,e(),o>=r&&setTimeout(()=>{this.close(),n()},950)})})}showPhotoBoothPosePicker({onPose:t,onSnap:e,onCancel:n}){const s=[{id:"sit",label:"Classic Sit"},{id:"lean",label:"Warm Lean"},{id:"cheer",label:"Hands Up!"},{id:"wave",label:"Wave"},{id:"heart",label:"Heart Hands"},{id:"carry",label:"Piggyback"}];let o="sit";const r=()=>{const a=s.map(c=>`<button type="button" class="ay-chip pose-chip${c.id===o?" active":""}" data-pose="${c.id}">${me(c.label)}</button>`).join("");this.card.innerHTML=`
        <button class="close-x" type="button" aria-label="Close">✕</button>
        <div class="quiz-progress">2027 Photo Booth · Pick your pose</div>
        <div class="chips-row" style="margin-top:8px;">${a}</div>
        <div class="modal-actions" style="margin-top:12px;">
          <button class="ay-btn berry" type="button" id="pose-snap-btn">Snap Photo 📸</button>
        </div>
      `,this.card.querySelector(".close-x").addEventListener("click",()=>this.close()),this.card.querySelectorAll("[data-pose]").forEach(c=>{c.addEventListener("click",()=>{o=c.dataset.pose,this.card.querySelectorAll("[data-pose]").forEach(l=>l.classList.toggle("active",l.dataset.pose===o)),t(o)})}),this.card.querySelector("#pose-snap-btn").addEventListener("click",()=>{this.onClose=null,this.close(),e(o)})};this.root.classList.remove("is-polaroid","is-closing"),this.root.classList.add("quiz-docked"),this.card.classList.remove("is-bare"),this.card.classList.add("quiz-bar"),this.card.style.background="",this.card.style.padding="",this.card.style.boxShadow="",this.card.style.overflow="",this.card.style.width="min(94vw, 600px)",this.root.classList.remove("hidden"),this.onClose=()=>{this.root.classList.remove("quiz-docked"),this.card.classList.remove("quiz-bar"),n&&n()},r(),t(o)}showPhotoBoothSnapshot(t,e,n=null){this.open(`
      <h2>That One Goes on the Fridge!</h2>
      <div class="polaroid" style="margin:0;">
        <canvas id="snap-out" class="snapshot-canvas" width="1020" height="800"></canvas>
        <figcaption>${me(t.senderName)} &amp; ${me(t.recipientName)} · New Year’s Eve ${t.year-1} ✨</figcaption>
      </div>
      <div class="modal-actions">
        <button class="ay-btn" type="button" id="dl-snap">Download Snapshot</button>
        <button class="ay-btn soft" type="button" data-ok>Done</button>
      </div>
    `,{onClose:n,wide:!0});const s=this.card.querySelector("#snap-out"),o=s.getContext("2d");o.fillStyle="#070d2b",o.fillRect(0,0,s.width,s.height);const r=e.width/Math.max(1,e.height);let a=s.width,c=a/r;c<s.height&&(c=s.height,a=c*r);const l=(s.width-a)/2,u=(s.height-c)*.72;o.drawImage(e,l,u,a,c),o.strokeStyle="rgba(240,207,133,0.9)",o.lineWidth=14,o.strokeRect(18,18,s.width-36,s.height-36),o.fillStyle="rgba(7,13,43,0.62)",o.fillRect(18,s.height-86,s.width-36,68),o.fillStyle="#fff5d8",o.font="bold 34px Georgia, serif",o.textAlign="center",o.fillText(`${t.senderName} & ${t.recipientName}  ·  Happy New Year ${t.year} 🎆`,s.width/2,s.height-42),this.card.querySelector("#dl-snap").addEventListener("click",()=>{const h=document.createElement("a");h.download=`new-year-${t.year}-snapshot.png`,h.href=s.toDataURL("image/png"),h.click()}),this.card.querySelector("[data-ok]").addEventListener("click",()=>this.close())}showQuests(t){const e=Pl.map(n=>{const s=t.has(n.id);return`<div class="quest-row ${s?"done":""}"><span>${n.icon} ${me(n.label)}</span><span>${s?"✓":"○"}</span></div>`}).join("");this.open(`
      <h2>Explore Together</h2>
      <p style="text-align:center;color:#5a607a;margin:0 0 14px;font-weight:700;">Little moments scattered around our island</p>
      <div class="quest-group">${e}</div>
      <div class="modal-actions"><button class="ay-btn soft" type="button" data-ok>Keep playing</button></div>
    `),this.card.querySelector("[data-ok]").addEventListener("click",()=>this.close())}showMap(t,e){const n=(r,a)=>({left:50+r/39*44,top:50+a/39*44}),s=Jd.map(r=>{const a=n(r.x,r.z);return`<div class="map-pin ${e&&Math.hypot(r.x-e[0],r.z-e[2])<4?"target":""}" style="left:${a.left}%;top:${a.top}%;cursor:default;" title="${me(r.label)}" aria-label="${me(r.label)}">${r.icon}</div>`}).join(""),o=n(t.x,t.z);this.open(`
      <h2>Island Map</h2>
      <div class="island-map-wrap">
        <div class="map-island"></div>
        ${s}
        <div class="map-pin player" style="left:${o.left}%;top:${o.top}%;" title="You are here"></div>
      </div>
      <div class="map-legend">Pink dot = You · Gold glow = Next story stop</div>
    `)}showCustomizer(t,{onSave:e,onReset:n,initialTab:s="names"}){let o=structuredClone(t),r=s;const a=()=>{let c="";if(r==="names")c=`
          <div class="custom-field"><label>Your Name (Partner A)</label><input class="custom-input" id="c-sender" value="${me(o.senderName)}" /></div>
          <div class="custom-field"><label>Partner’s Name (Partner B)</label><input class="custom-input" id="c-recip" value="${me(o.recipientName)}" /></div>
          <div class="custom-field"><label>Subtitle on Landing Screen</label><input class="custom-input" id="c-sub" value="${me(o.subtitle)}" /></div>
          <div class="custom-field"><label>New Year</label><input class="custom-input" id="c-year" type="number" value="${o.year}" /></div>
        `;else if(r==="outfits"){const u=[{name:"Winter Classic",A:{shirt:"#1f304f",scarf:"#3b414d",inner:"#8a909b",pants:"#2c323d",boots:"#573b29",laces:"#2d3548",soles:"#2b221c"},B:{shirt:"#6ba6d6",scarf:"#f2ebd9",inner:"#f4f1ea",pants:"#364050",boots:"#9c714c",laces:"#f2ece0",soles:"#2b221c"}},{name:"Midnight Glam",A:{shirt:"#1a1c28",scarf:"#d4af5f",inner:"#f4efe6",pants:"#151722",boots:"#1c191a",laces:"#d4af5f",soles:"#111116"},B:{shirt:"#8f2948",scarf:"#fae4b4",inner:"#fff5e6",pants:"#231e2c",boots:"#2e1d26",laces:"#f5d288",soles:"#1c1619"}},{name:"Rose & Cream",A:{shirt:"#3f3047",scarf:"#e9c7ce",inner:"#f7ecee",pants:"#2e2b38",boots:"#5c4033",laces:"#e6d5d8",soles:"#2b211f"},B:{shirt:"#e08fa6",scarf:"#fff6f0",inner:"#fffaf5",pants:"#4d3b4d",boots:"#b88b76",laces:"#fff0e8",soles:"#47332b"}},{name:"Cozy Autumn",A:{shirt:"#7d3e2d",scarf:"#d9b27c",inner:"#efe3cf",pants:"#362f2b",boots:"#4c3222",laces:"#c9a678",soles:"#261a14"},B:{shirt:"#d48c4a",scarf:"#f6e7c8",inner:"#fff6e4",pants:"#4a3c32",boots:"#784c30",laces:"#f2dec0",soles:"#33221a"}},{name:"Forest & Mint",A:{shirt:"#21473c",scarf:"#d7e6dc",inner:"#eff5f0",pants:"#283034",boots:"#5a3d2b",laces:"#d8ccb8",soles:"#241c17"},B:{shirt:"#6ebca8",scarf:"#f4f8f4",inner:"#ffffff",pants:"#33484c",boots:"#8f725c",laces:"#f4eee6",soles:"#332a24"}},{name:"Lavender Snow",A:{shirt:"#3d3f6b",scarf:"#d6d4ec",inner:"#f0effa",pants:"#292a3d",boots:"#43384c",laces:"#e2dff4",soles:"#211c26"},B:{shirt:"#a48cd8",scarf:"#fbf6ff",inner:"#ffffff",pants:"#3d3556",boots:"#8a739c",laces:"#f6edff",soles:"#30263b"}}],h=[["shirt","Jacket / Coat"],["scarf","Scarf"],["inner","Sweater Trim"],["pants","Pants / Jeans"],["boots","Boots / Shoes"],["laces","Laces / Collar"],["soles","Shoe Soles"],["hair","Hair & Brows"],["skin","Skin Tone"],["glasses","Glasses Frame"]],d=(f,p,x)=>`
          <div class="outfit-card">
            <div class="outfit-card-title">${me(p)}</div>
            <div class="outfit-fields">
              ${h.map(([g,m])=>`
                <label class="outfit-swatch-row">
                  <span>${m}</span>
                  <input type="color" data-look="${f}" data-part="${g}" value="${x[g]||ei[f][g]}" />
                </label>
              `).join("")}
            </div>
          </div>
        `;c=`
          <div class="outfit-presets">
            <div class="outfit-preset-label">Quick Matching Sets</div>
            <div class="chips-row" style="margin-top:6px;">
              ${u.map((f,p)=>`<button type="button" class="ay-chip" data-preset="${p}">${me(f.name)}</button>`).join("")}
            </div>
          </div>
          <div class="outfit-grid">
            ${d("lookA",`${o.senderName} (A)`,o.lookA)}
            ${d("lookB",`${o.recipientName} (B)`,o.lookB)}
          </div>
          <p style="font-size:0.78rem;color:#6c7490;text-align:center;margin:10px 0 0;font-weight:700;">Pick any color — your 3D characters update immediately when you save!</p>
        `}else r==="letters"?c=`
          <div class="custom-field"><label>Love Letter on the Pier</label><textarea class="custom-textarea" id="c-letter" rows="6">${me(o.letter)}</textarea></div>
          <div class="custom-field"><label>Final Midnight Airmail Message</label><textarea class="custom-textarea" id="c-final" rows="5">${me(o.finalMessage)}</textarea></div>
        `:r==="stars"?c=o.starMemories.map((u,h)=>`<div class="custom-field"><label>⭐ Star ${h+1} Memory</label><input class="custom-input" data-star="${h}" value="${me(u)}" /></div>`).join(""):r==="photos"&&(c=`<p style="font-size:0.84rem;color:#5a607a;margin:0 0 10px;text-align:center;">Upload real photos — they appear on Memory Lane, the Clock Tower disco ball, AND the giant Midnight Photo Heart! 💖</p>
        <div class="photo-grid">
          ${o.photos.map((u,h)=>`
            <div class="photo-slot">
              <img src="${yr(u,h)}" alt="Memory ${h+1}" />
              <input class="custom-input" style="padding:6px 8px;font-size:0.82rem;" data-ptitle="${h}" value="${me(u.title)}" placeholder="Title" />
              <input class="custom-input" style="padding:6px 8px;font-size:0.8rem;" data-pcap="${h}" value="${me(u.caption)}" placeholder="Caption" />
              <input type="file" accept="image/*" data-pfile="${h}" style="font-size:0.74rem;" />
            </div>
          `).join("")}
        </div>`);this.card.innerHTML=`
        <button class="close-x" type="button" aria-label="Close">✕</button>
        <h2>Customize for Us 💖</h2>
        <div class="custom-tabs">
          <button type="button" class="custom-tab ${r==="names"?"active":""}" data-tab="names">Names</button>
          <button type="button" class="custom-tab ${r==="outfits"?"active":""}" data-tab="outfits">Outfits &amp; Colors</button>
          <button type="button" class="custom-tab ${r==="photos"?"active":""}" data-tab="photos">Photos (10)</button>
          <button type="button" class="custom-tab ${r==="letters"?"active":""}" data-tab="letters">Letters</button>
          <button type="button" class="custom-tab ${r==="stars"?"active":""}" data-tab="stars">5 Star Memories</button>
        </div>
        ${c}
        <div class="modal-actions">
          <button type="button" class="ay-btn" id="c-save">Save &amp; Apply</button>
          <button type="button" class="ay-btn soft" id="c-export">Export JSON</button>
          <button type="button" class="ay-later" id="c-reset" style="color:#8b2635;">Reset defaults</button>
        </div>
      `;const l=()=>{r==="names"?(o.senderName=this.card.querySelector("#c-sender").value.trim()||"Shubham",o.recipientName=this.card.querySelector("#c-recip").value.trim()||"My Love",o.subtitle=this.card.querySelector("#c-sub").value.trim(),o.year=Number(this.card.querySelector("#c-year").value)||2027):r==="outfits"?this.card.querySelectorAll("input[data-look][data-part]").forEach(u=>{o[u.dataset.look][u.dataset.part]=u.value}):r==="letters"?(o.letter=this.card.querySelector("#c-letter").value,o.finalMessage=this.card.querySelector("#c-final").value):r==="stars"?this.card.querySelectorAll("[data-star]").forEach(u=>{o.starMemories[Number(u.dataset.star)]=u.value}):r==="photos"&&(this.card.querySelectorAll("[data-ptitle]").forEach(u=>{o.photos[Number(u.dataset.ptitle)].title=u.value}),this.card.querySelectorAll("[data-pcap]").forEach(u=>{o.photos[Number(u.dataset.pcap)].caption=u.value}))};this.card.querySelector(".close-x").addEventListener("click",()=>this.close()),this.card.querySelectorAll("[data-tab]").forEach(u=>{u.addEventListener("click",()=>{l(),r=u.dataset.tab,a()})}),this.card.querySelectorAll("[data-preset]").forEach(u=>{u.addEventListener("click",()=>{const d=[{A:{shirt:"#1f304f",scarf:"#3b414d",inner:"#8a909b",pants:"#2c323d",boots:"#573b29",laces:"#2d3548",soles:"#2b221c"},B:{shirt:"#6ba6d6",scarf:"#f2ebd9",inner:"#f4f1ea",pants:"#364050",boots:"#9c714c",laces:"#f2ece0",soles:"#2b221c"}},{A:{shirt:"#1a1c28",scarf:"#d4af5f",inner:"#f4efe6",pants:"#151722",boots:"#1c191a",laces:"#d4af5f",soles:"#111116"},B:{shirt:"#8f2948",scarf:"#fae4b4",inner:"#fff5e6",pants:"#231e2c",boots:"#2e1d26",laces:"#f5d288",soles:"#1c1619"}},{A:{shirt:"#3f3047",scarf:"#e9c7ce",inner:"#f7ecee",pants:"#2e2b38",boots:"#5c4033",laces:"#e6d5d8",soles:"#2b211f"},B:{shirt:"#e08fa6",scarf:"#fff6f0",inner:"#fffaf5",pants:"#4d3b4d",boots:"#b88b76",laces:"#fff0e8",soles:"#47332b"}},{A:{shirt:"#7d3e2d",scarf:"#d9b27c",inner:"#efe3cf",pants:"#362f2b",boots:"#4c3222",laces:"#c9a678",soles:"#261a14"},B:{shirt:"#d48c4a",scarf:"#f6e7c8",inner:"#fff6e4",pants:"#4a3c32",boots:"#784c30",laces:"#f2dec0",soles:"#33221a"}},{A:{shirt:"#21473c",scarf:"#d7e6dc",inner:"#eff5f0",pants:"#283034",boots:"#5a3d2b",laces:"#d8ccb8",soles:"#241c17"},B:{shirt:"#6ebca8",scarf:"#f4f8f4",inner:"#ffffff",pants:"#33484c",boots:"#8f725c",laces:"#f4eee6",soles:"#332a24"}},{A:{shirt:"#3d3f6b",scarf:"#d6d4ec",inner:"#f0effa",pants:"#292a3d",boots:"#43384c",laces:"#e2dff4",soles:"#211c26"},B:{shirt:"#a48cd8",scarf:"#fbf6ff",inner:"#ffffff",pants:"#3d3556",boots:"#8a739c",laces:"#f6edff",soles:"#30263b"}}][Number(u.dataset.preset)];d&&(o.lookA={...o.lookA,...d.A},o.lookB={...o.lookB,...d.B},a())})}),this.card.querySelectorAll("[data-pfile]").forEach(u=>{u.addEventListener("change",h=>{var x;const d=(x=h.target.files)==null?void 0:x[0];if(!d)return;const f=Number(u.dataset.pfile),p=new FileReader;p.onload=()=>{const g=new Image;g.onload=()=>{const m=document.createElement("canvas"),y=Math.min(1,520/Math.max(g.width,g.height));m.width=Math.round(g.width*y),m.height=Math.round(g.height*y),m.getContext("2d").drawImage(g,0,0,m.width,m.height),o.photos[f].url=m.toDataURL("image/jpeg",.82),l(),a()},g.src=p.result},p.readAsDataURL(d)})}),this.card.querySelector("#c-save").addEventListener("click",()=>{l(),e(o),this.close()}),this.card.querySelector("#c-export").addEventListener("click",()=>{l();const u=new Blob([JSON.stringify(o,null,2)],{type:"application/json"}),h=document.createElement("a");h.download="our-new-year-island-config.json";const d=URL.createObjectURL(u);h.href=d,h.click(),setTimeout(()=>URL.revokeObjectURL(d),1e3)}),this.card.querySelector("#c-reset").addEventListener("click",()=>{n(),this.close()})};this.card.classList.remove("is-bare","quiz-bar"),this.root.classList.remove("quiz-docked"),this.card.style.background="",this.card.style.padding="",this.card.style.boxShadow="",this.card.style.overflow="",this.card.style.width="min(95vw, 650px)",this.prevFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,this.root.classList.remove("hidden"),this.onClose=null,a()}}function me(i){return String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}const Y1="modulepreload",$1=function(i,t){return new URL(i,t).href},Hu={},Z1=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let r=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));s=r(e.map(u=>{if(u=$1(u,n),u in Hu)return;Hu[u]=!0;const h=u.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!n)for(let x=a.length-1;x>=0;x--){const g=a[x];if(g.href===u&&(!h||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const p=document.createElement("link");if(p.rel=h?"stylesheet":Y1,h||(p.as="script"),p.crossOrigin="",p.href=u,l&&p.setAttribute("nonce",l),document.head.appendChild(p),h)return new Promise((x,g)=>{p.addEventListener("load",x),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${u}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},Gu="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Lc="our-ny-island-";function j1(i=6){let t="";for(let e=0;e<i;e++)t+=Gu[Math.floor(Math.random()*Gu.length)];return t}function Il(i){return String(i||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6)}let Ic=null;function Vu(){return Ic||(Ic=Z1(()=>import("https://esm.sh/peerjs@1.5.4"),[],import.meta.url).then(i=>i.Peer||i.default)),Ic}class J1{constructor({onStatus:t,onPeerJoined:e,onPeerLeft:n,onMessage:s}){this.onStatus=t||(()=>{}),this.onPeerJoined=e||(()=>{}),this.onPeerLeft=n||(()=>{}),this.onMessage=s||(()=>{}),this.code=null,this.isHost=!1,this.connected=!1,this.transport=null,this.peer=null,this.conn=null,this.bc=null,this.lastSendAt=0,this.lastSeenAt=0,this.heartbeatTimer=null,this.peerName=""}get role(){return this.code?this.isHost?"A":"B":null}_emitStatus(t,e){this.onStatus({state:t,text:e,code:this.code,isHost:this.isHost,connected:this.connected,transport:this.transport})}_startBroadcastChannel(t,e){try{this.bc&&this.bc.close();const n=new BroadcastChannel(`${Lc}bc-${t}`);this.bc=n,n.onmessage=s=>{const o=s.data;if(!(!o||typeof o!="object")&&o._from!==(e?"A":"B")){if(o.type==="hello"&&e){this.lastSeenAt=performance.now(),this.connected||(this.connected=!0,this.transport="local",this._sendBC({type:"hello-ack",_from:"A"}),this._emitStatus("connected",`Partner joined room ${t} (local tab sync)!`),this.onPeerJoined("B","local"));return}if(o.type==="hello-ack"&&!e){this.lastSeenAt=performance.now(),this.connected||(this.connected=!0,this.transport="local",this._emitStatus("connected",`Connected to room ${t} as Partner B!`),this.onPeerJoined("A","local"));return}if(o.type==="leave"){this.connected&&this.transport==="local"&&(this.connected=!1,this._emitStatus("waiting","Partner left the room."),this.onPeerLeft());return}if(o.type==="ping"){this.lastSeenAt=performance.now();return}this.lastSeenAt=performance.now(),this.onMessage(o)}},e||this._sendBC({type:"hello",_from:"B"})}catch{}}_sendBC(t){if(this.bc)try{this.bc.postMessage(t)}catch{}}_startHeartbeat(){clearInterval(this.heartbeatTimer),this.heartbeatTimer=setInterval(()=>{this.connected&&(this.send({type:"ping"},!0),this.lastSeenAt>0&&performance.now()-this.lastSeenAt>12e3&&(this.connected=!1,this._emitStatus("waiting","Partner disconnected. Waiting to reconnect…"),this.onPeerLeft()))},3500)}_attachDataConn(t){this.conn=t,t.on("open",()=>{this.connected=!0,this.transport="webrtc",this.lastSeenAt=performance.now(),this._startHeartbeat(),this._emitStatus("connected",this.isHost?`Partner joined room ${this.code}!`:`Connected to room ${this.code} as Partner B!`),this.onPeerJoined(this.isHost?"B":"A","webrtc")}),t.on("data",e=>{if(!(!e||typeof e!="object")&&(this.lastSeenAt=performance.now(),e.type!=="ping")){if(e.type==="leave"){this.connected=!1,this._emitStatus("waiting","Partner left the room."),this.onPeerLeft();return}this.onMessage(e)}}),t.on("close",()=>{this.connected&&this.transport==="webrtc"&&(this.connected=!1,this._emitStatus("waiting","Partner disconnected. Waiting to reconnect…"),this.onPeerLeft())}),t.on("error",()=>{})}async createRoom(t=null){this.leave({silent:!0});const e=Il(t)||j1(6);this.code=e,this.isHost=!0,this.connected=!1,this._emitStatus("hosting",`Room ${e} is open — waiting for your partner…`),this._startBroadcastChannel(e,!0),this._startHeartbeat();try{const n=await Vu();if(this.code!==e||!this.isHost)return e;const s=new n(`${Lc}${e}`,{debug:0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:global.stun.twilio.com:3478"}]}});this.peer=s,s.on("open",()=>{this.connected||this._emitStatus("hosting",`Room ${e} ready! Share the code so your partner can join.`)}),s.on("connection",o=>{this._attachDataConn(o)}),s.on("error",o=>{if(o&&o.type==="unavailable-id"){this._emitStatus("error",`Code ${e} is already in use. Click Create again for a new code.`);return}this.connected||this._emitStatus("hosting",`Room ${e} ready (local tab sync active; internet relay unavailable).`)})}catch{this.connected||this._emitStatus("hosting",`Room ${e} ready (local tab sync active — same browser tabs can join now).`)}return e}async joinRoom(t){const e=Il(t);if(e.length<6)return this._emitStatus("error","Please enter all 6 letters/numbers."),!1;this.leave({silent:!0}),this.code=e,this.isHost=!1,this.connected=!1,this._emitStatus("joining",`Connecting to room ${e}…`),this._startBroadcastChannel(e,!1),this._startHeartbeat();try{const n=await Vu();if(this.code!==e||this.isHost)return!0;const s=new n({debug:0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:global.stun.twilio.com:3478"}]}});this.peer=s;const o=setTimeout(()=>{!this.connected&&this.code===e&&this._emitStatus("error",`Could not find room ${e}. Ask your partner to keep the room open and try again.`)},9500);s.on("open",()=>{if(this.connected||this.code!==e){clearTimeout(o);return}const r=s.connect(`${Lc}${e}`,{reliable:!0});this._attachDataConn(r),r.on("open",()=>clearTimeout(o))}),s.on("error",()=>{!this.connected&&this.code===e&&setTimeout(()=>{!this.connected&&this.code===e&&(clearTimeout(o),this._emitStatus("error",`Room ${e} not found. Check the code and ensure host has the page open.`))},900)})}catch{setTimeout(()=>{!this.connected&&this.code===e&&this._emitStatus("error",`Room ${e} not found locally and internet relay could not load.`)},1200)}return!0}send(t,e=!1){if(!this.code||!this.connected&&!e)return;const n={...t,_from:this.isHost?"A":"B"};if(this.transport==="webrtc"&&this.conn&&this.conn.open)try{this.conn.send(n)}catch{}else this.bc&&this._sendBC(n)}sendState(t){if(!this.connected)return;const e=performance.now();e-this.lastSendAt<50||(this.lastSendAt=e,this.send({type:"state",...t}))}leave({silent:t=!1}={}){clearInterval(this.heartbeatTimer),this.heartbeatTimer=null,this.connected&&this.send({type:"leave"},!0);try{this.conn&&this.conn.close()}catch{}try{this.peer&&this.peer.destroy()}catch{}try{this.bc&&this.bc.close()}catch{}this.conn=null,this.peer=null,this.bc=null;const e=!!this.code;this.code=null,this.connected=!1,this.transport=null,!t&&e&&(this._emitStatus("idle","Left the room."),this.onPeerLeft())}}let yt=E1();const Cn=new Set;let mo=0,$i=!1,Lo=!1,ho=0,nr=0,yo=!1,Dl=null,ii=!1,ir=!1,fa=null,pa=null,ma=null,ga=null,co=0,sr=!1,Ps=0,Ue=null,ls=null,hs=null,xa=null,lo=[],Gn=null,_r=[],Wu=null,Xu=null,qu=null,Yu=null,Dc=null,Uc=null,va=0,dh=null;const Rr=document.getElementById("scene"),_i=new p1({canvas:Rr,antialias:!0,preserveDrawingBuffer:!0});_i.setPixelRatio(Math.min(window.devicePixelRatio||1,2));_i.setSize(window.innerWidth,window.innerHeight);_i.shadowMap.enabled=!0;_i.shadowMap.type=id;_i.toneMapping=Ol;_i.toneMappingExposure=1.18;const Ji=new Fp;Ji.background=new Ht("#121938");Ji.fog=new Jl("#222f5c",.0042);const Hn=new ni(46,window.innerWidth/window.innerHeight,.2,560);Hn.position.set(0,19.8,46.5);const ko=new _1(_i);ko.addPass(new w1(Ji,Hn));const K1=new Po(new st(window.innerWidth,window.innerHeight),.13,.4,.92);ko.addPass(K1);ko.addPass(new S1);const wr=new ps(16772048,0,8,1.5);wr.position.set(0,1.4,S.start[2]-2);Ji.add(wr);const Dt=z1(Ji,yt),M=new G1(Ji,yt);M.setLabelsVisible(!1);const ie=new V1(Ji);ie.initTwoLightParticles(S.circles[0],S.circles[2]);const At=X1(Ji,yt),Q1=[...Dt.occluders,...At.occluders],xn=new q1;let $n=Kd(yt);const Ba=document.getElementById("landing-gate"),t2=document.getElementById("gate-names"),e2=document.getElementById("gate-subtitle"),Io=document.getElementById("play-btn"),ka=document.getElementById("role-toggle"),fh=document.getElementById("intro-overlay"),Fa=document.getElementById("intro-title"),nf=document.getElementById("hud");document.getElementById("beat-icon");const n2=document.getElementById("beat-label"),i2=document.getElementById("beat-prog"),s2=document.getElementById("beat-fill"),o2=document.getElementById("rides-prog"),r2=document.getElementById("rides-fill"),a2=document.getElementById("party-prog"),c2=document.getElementById("party-fill"),sf=document.getElementById("love-badge"),$u=document.getElementById("quest-badge"),Nc=document.getElementById("quote-toast"),ya=document.getElementById("zone-banner"),_a=document.getElementById("hint-toast"),Oi=document.getElementById("screen-dip");document.getElementById("sky-banner");const Qo=document.getElementById("countdown-overlay"),Bc=document.getElementById("thought-bubble"),kc=document.getElementById("dist-pill"),l2=document.getElementById("dist-val"),Ul=document.getElementById("action-prompt"),h2=document.getElementById("action-icon"),u2=document.getElementById("action-label"),De=document.getElementById("scene-pill"),za=document.getElementById("dialogue-box"),Zu=document.getElementById("dialogue-who"),d2=document.getElementById("dialogue-text"),Aa=document.getElementById("btn-sparkler"),Ca=document.getElementById("btn-carry"),Fc=document.getElementById("btn-audio"),ju=document.getElementById("btn-fullscreen"),Ju=document.getElementById("gate-room-btn"),hr=document.getElementById("btn-room"),tr=document.getElementById("room-dot"),f2=document.getElementById("minimap-canvas"),p2=f2.getContext("2d"),m2=[{id:"lane",title:"Memory Lane",x:0,z:16,r:6.4},{id:"balloon",title:"The Midnight Balloon",x:S.balloon[0],z:S.balloon[2],r:5.2},{id:"dance",title:"Dance Floor",x:S.dance[0],z:S.dance[2],r:5.2},{id:"chai",title:"Chai Corner",x:S.tea[0],z:S.tea[2],r:4.4},{id:"booth",title:"Photo Booth",x:S.booth[0],z:S.booth[2],r:4.6},{id:"lanterns",title:"Lantern Beach",x:S.lanterns[0],z:S.lanterns[2],r:4.5},{id:"bonfire",title:"The Farewell Fire",x:S.bonfire[0],z:S.bonfire[2],r:4.8},{id:"fireworks",title:"Fireworks Beach",x:S.fireworks[0],z:S.fireworks[2],r:4.6},{id:"circles",title:"Two Lights",x:S.circles[0],z:S.circles[2],r:3.4},{id:"sky",title:"The Sky Desk",x:S.sky[0],z:S.sky[2],r:4.2},{id:"quiz",title:"You or me?",x:S.quiz[0],z:S.quiz[2],r:4.6},{id:"pier",title:"The Sunrise Pier",x:35.8,z:0,r:7.4},{id:"boat",title:"The Little Boat",x:S.boat[0],z:S.boat[2],r:5.2}];function Mr(){t2.textContent=`${yt.senderName} and ${yt.recipientName}`,e2.textContent=yt.subtitle||`The last night of ${yt.year-1}, made for ${yt.recipientName}`;const i=ka.querySelectorAll("button");i[0].textContent=yt.senderName,i[1].textContent=yt.recipientName,document.title=`Our New Year Island — ${yt.senderName} & ${yt.recipientName}`,$n=Kd(yt),M.applyIdentity(yt),Lr()}const Ku=Io.querySelector(".btn-label"),g2=performance.now(),x2=1050;function of(i){const t=Math.min(100,Math.round((i-g2)/x2*100));t<100?(Ku.textContent=`Lighting the lanterns ${t}%`,requestAnimationFrame(of)):(Ku.textContent="Play",Io.disabled=!1)}requestAnimationFrame(of);Mr();function xs(){let i=0;for(let t=0;t<5;t++)Cn.has(`star-${t}`)&&i++;return i}function Nl(){let i=0;for(let t=0;t<3;t++)Cn.has(`photo-${t}`)&&i++;return i}function v2(){for(let i=0;i<3;i++)if(!Cn.has(`photo-${i}`))return uh[i].pos;return null}function y2(){for(let i=0;i<5;i++)if(!Cn.has(`star-${i}`))return hh[i];return null}function Pr(){for(let i=0;i<$n.length;i++){const t=$n[i];if(t.id==="stars"&&xs()<5)return{...t,target:y2()||t.target,index:i+1,cur:xs(),max:5};if(t.id==="lane"&&Nl()<3)return{...t,target:v2()||t.target,index:i+1,cur:Nl(),max:3};if(!Cn.has(t.id)&&t.id!=="stars"&&t.id!=="lane")return{...t,index:i+1,cur:0,max:1}}return{...$n[$n.length-1],index:$n.length,cur:1,max:1,allDone:!0}}function cn(i,t=!1){mo+=i,sf.textContent=String(mo);const e=M.leader.position;ie.spawnHeart(e.x,e.y+2.4,e.z),ie.spawnHeart(M.partner.position.x,M.partner.position.y+2.3,M.partner.position.z),!t&&bn.connected&&bn.send({type:"love",amount:i})}function hn(i,t=!1){Cn.add(i),Dt.lightClockStars(xs()),Lr(),!t&&bn.connected&&bn.send({type:"markDone",id:i})}function Tn(i){if(!i||!i.length){_r=[],za.classList.add("hidden");return}_r=[...i],ph()}function ph(){if(clearTimeout(Wu),!_r.length){za.classList.add("hidden");return}const i=_r.shift(),t=i.who==="A"?yt.senderName:i.who==="B"?yt.recipientName:"";Zu.textContent=t,Zu.style.color=i.who==="A"?"#ffb3a8":i.who==="B"?"#ffd9a0":"#bfe3cf",d2.textContent=i.text,za.classList.remove("hidden"),Wu=setTimeout(ph,2100+i.text.length*44)}za.addEventListener("click",ph);function En(i,t=5200){clearTimeout(Xu),Nc.textContent=i,Nc.classList.remove("hidden"),Xu=setTimeout(()=>Nc.classList.add("hidden"),t)}function _2(i,t=3200){ya&&(clearTimeout(qu),ya.textContent=i,ya.classList.remove("hidden"),qu=setTimeout(()=>ya.classList.add("hidden"),t))}function ur(i,t=4200){_a&&(clearTimeout(Yu),_a.textContent=i,_a.classList.remove("hidden"),Yu=setTimeout(()=>_a.classList.add("hidden"),t))}function w2(){Oi&&(Oi.style.transition="opacity 0.06s ease",Oi.style.background="#fffdf6",Oi.style.opacity="0.9",setTimeout(()=>{Oi.style.transition="opacity 0.38s ease",Oi.style.opacity="0",setTimeout(()=>{Oi.style.background="",Oi.style.opacity="",Oi.style.transition=""},420)},90))}const Qu={view:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="M21 16l-5-5-6 6-2-2-5 5"/></svg>',dance:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="6"/><path d="M12 3v4M6 13h12M9.5 7.6c1 2.2 1 8.6 0 10.8M14.5 7.6c-1 2.2-1 8.6 0 10.8"/></svg>',spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/></svg>',star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12 3 14.8 9 21 9.8 16.5 14 17.6 20.5 12 17.2 6.4 20.5 7.5 14 3 9.8 9.2 9 12 3"/></svg>',balloon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0-6 6c0 4 6 8 6 8s6-4 6-8a6 6 0 0 0-6-6z"/><path d="M10 17h4l-1 4h-2l-1-4z"/></svg>',boat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16h18l-2 4H5l-2-4z"/><path d="M12 4v12M12 4l6 8h-6"/></svg>',tea:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V9z"/><path d="M16 11h2a2 2 0 1 1 0 4h-2M8 4v2M12 4v2"/></svg>',camera:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h4l2-2h4l2 2h4v11H4z"/><circle cx="12" cy="13" r="3"/></svg>',fire:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2.5 3.2 5 6 5 9.5a5 5 0 0 1-10 0C7 9 9.5 6.2 12 3z"/></svg>',pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3l5 5L8 21H3v-5L16 3z"/></svg>',quiz:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 4.2 1.8c-1 .9-1.7 1.3-1.7 2.7"/><circle cx="12" cy="17.5" r=".6" fill="currentColor"/></svg>',lantern:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="6" width="10" height="12" rx="4"/><path d="M9 6V4h6v2M9 18v2h6v-2"/></svg>',letter:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',sunrise:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17h18M7 17a5 5 0 0 1 10 0M12 6v3M5.6 10.6l2.1 2.1M18.4 10.6l-2.1 2.1"/></svg>',ribbon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c-4-4-7-6.5-7-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7 3.5C19 14.5 16 17 12 21z"/></svg>'};function Lr(){const i=Pr();n2.textContent=i.allDone?"Happy New Year!":i.label,i2.textContent=`${i.cur}/${i.max}`,s2.style.width=`${Math.round(i.cur/i.max*100)}%`;const t=["x-balloon","x-boat"].filter(s=>Cn.has(s)).length;o2.textContent=`${t}/2`,r2.style.width=`${t/2*100}%`;const e=["x-dance","x-chai","x-booth","x-bonfire","x-quiz"].filter(s=>Cn.has(s)).length;a2.textContent=`${e}/5`,c2.style.width=`${e/5*100}%`;const n=Pl.length-Pl.filter(s=>Cn.has(s.id)).length;$u.textContent=String(n),$u.classList.toggle("hidden",n===0)}function M2(){const i=p2,t=110,e=110;i.clearRect(0,0,220,220),i.fillStyle="#091330",i.beginPath(),i.arc(t,t,e,0,Math.PI*2),i.fill();const n=M.leader.position,s=2.68,o=(u,h)=>{const d=u-n.x,f=h-n.z,p=Math.cos(-M.camYaw),x=Math.sin(-M.camYaw);return{mx:t+(d*p-f*x)*s,my:t+(d*x+f*p)*s}},r=o(0,0);i.fillStyle="rgba(210, 186, 148, 0.44)",i.beginPath(),i.arc(r.mx,r.my,32.2*s,0,Math.PI*2),i.fill(),i.fillStyle="rgba(112, 148, 98, 0.6)",i.beginPath(),i.arc(r.mx,r.my,24.8*s,0,Math.PI*2),i.fill();const a=o(28.5,0),c=o(43,0);i.strokeStyle="rgba(196, 158, 114, 0.9)",i.lineWidth=9,i.beginPath(),i.moveTo(a.mx,a.my),i.lineTo(c.mx,c.my),i.stroke(),i.strokeStyle="rgba(232, 220, 200, 0.52)",i.lineWidth=4.5,[[0,29],[S.balloon[0],S.balloon[2]],[S.dance[0],S.dance[2]],[S.tea[0],S.tea[2]],[S.booth[0],S.booth[2]],[S.bonfire[0],S.bonfire[2]],[S.quiz[0],S.quiz[2]],[S.fireworks[0],S.fireworks[2]]].forEach(([u,h])=>{const d=o(u,h);i.beginPath(),i.moveTo(r.mx,r.my),i.lineTo(d.mx,d.my),i.stroke()}),i.fillStyle="rgba(228, 218, 204, 0.72)",i.beginPath(),i.arc(r.mx,r.my,8.35*s,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(84, 128, 162, 0.85)",i.lineWidth=2.8,i.stroke();const l=Pr();for(const u of Jd){const h=o(u.x,u.z);if(Math.hypot(h.mx-t,h.my-t)>99)continue;const d=l.target&&Math.hypot(u.x-l.target[0],u.z-l.target[2])<4;d&&(i.strokeStyle="rgba(255, 232, 152, 0.8)",i.lineWidth=2.4,i.beginPath(),i.arc(h.mx,h.my,9.5,0,Math.PI*2),i.stroke()),i.fillStyle=d?"#fae3a2":"rgba(255,255,255,0.88)",i.beginPath(),i.arc(h.mx,h.my,d?5.6:3.6,0,Math.PI*2),i.fill()}i.save(),i.translate(t,t),i.rotate(-(M.leader.rotation.y-M.camYaw)+Math.PI),i.fillStyle="#e04f63",i.strokeStyle="#fff",i.lineWidth=2.4,i.beginPath(),i.moveTo(0,-13),i.lineTo(9,10),i.lineTo(0,5),i.lineTo(-9,10),i.closePath(),i.fill(),i.stroke(),i.restore()}const td={get cfg(){return yt},completed:Cn,starsCount:xs,get midnightDone(){return ii},currentBeatId:()=>Pr().id};ka.querySelectorAll("button").forEach(i=>{i.addEventListener("click",()=>{ka.querySelectorAll("button").forEach(t=>t.setAttribute("aria-checked","false")),i.setAttribute("aria-checked","true"),M.setRole(i.dataset.role)})});Io.addEventListener("click",()=>{$i||Io.disabled||(_e.unlock(),_e.whoosh(),_e.sparkle(),$i=!0,Ba.classList.add("fade-out"),setTimeout(()=>Ba.classList.add("hidden"),700),b2())});function b2(){Lo=!0,ho=0,nr=0,M.setLabelsVisible(!1),M.charA.position.set(S.start[0]-.41,0,S.start[2]),M.charB.position.set(S.start[0]+.41,0,S.start[2]),M.charA.rotation.y=Math.PI,M.charB.rotation.y=Math.PI,fh.classList.remove("hidden"),Fa.textContent=po[0].title,Fa.classList.toggle("show",!!po[0].title)}function rf(){Lo&&(Lo=!1,wr.intensity=0,fh.classList.add("hidden"),nf.classList.remove("hidden"),M.setLabelsVisible(!0),M.charA.rotation.y=Math.PI,M.charB.rotation.y=Math.PI,M.charA.userData.armL.rotation.z=0,M.charB.userData.armR.rotation.z=0,M.charA.userData.armR.rotation.z=0,M.charB.userData.armL.rotation.z=0,M.charA.userData.head.rotation.y=0,M.charB.userData.head.rotation.y=0,M.cameraOverride=null,Lr(),Tn($n[0].dialogue))}fh.addEventListener("click",rf);function af(i){if(!i||M.lockedScene||Ue)return;_e.unlock();const t=i.id;if(t==="gate"){hn("gate"),_e.sparkle(),cn(8),ie.spawnSparkBurst(S.gate[0],2.5,S.gate[2],16769686,32),Tn($n[1].dialogue);return}if(t.startsWith("photo-")){const e=Number(t.split("-")[1]);_e.sparkle(),Cn.has(t)||(hn(t),cn(6)),xn.showPhoto(yt.photos[e],e,()=>{Nl()>=3&&!Cn.has("lane-said")&&(Cn.add("lane-said"),Tn($n[2].dialogue))},()=>{cn(8),_e.sparkle();for(let n=0;n<4;n++)setTimeout(()=>ie.spawnHeart(M.leader.position.x+(Math.random()-.5)*1.4,2.2,M.leader.position.z),n*160)},()=>Sr("photos"));return}if(t.startsWith("star-")){if(Cn.has(t))return;const e=Number(t.split("-")[1]),n=At.animated.stars[e];n&&(ie.spawnSparkBurst(n.position.x,n.position.y,n.position.z,16769643,38),n.visible=!1),_e.pickupStar(),hn(t),cn(10);const s=5-xs();xn.showMessage({title:"This star remembers",body:yt.starMemories[e]||"Another glowing memory we saved together.",emoji:"⭐",buttonText:s===0?"Put the stars back!":`${s} left to find`,onClose:()=>{s===0&&Tn($n[3].dialogue)}});return}if(t==="clock"){if(!yo){if(xs()<5){Tn([{who:"B",text:`It needs its stars. ${5-xs()} still out there somewhere.`}]);return}yo=!0,Dl=Tr.elapsedTime,hn("clock"),M.lockedScene=!0,M.clickTarget=null,M.setLabelsVisible(!1);const e=M.charA.position.clone(),n=M.charB.position.clone();M.charA.position.set(-.46,0,5.8),M.charB.position.set(.46,0,5.8),M.charA.rotation.y=Math.PI,M.charB.rotation.y=Math.PI,Dt.lightClockStars(0),M.cameraOverride={pos:new P(0,6.1,9.6),look:new P(0,7.55,1.6),lerp:1.9,fov:48},lo.forEach(r=>clearTimeout(r)),lo=[];let s=!1;const o=()=>{s||(s=!0,lo.forEach(r=>clearTimeout(r)),lo=[],Dt.lightClockStars(5),M.setLabelsVisible(!0),M.charA.position.copy(e),M.charB.position.copy(n),M.cameraOverride=null,M.lockedScene=!1,De.classList.add("hidden"),cn(18),En("Time only stands still until the right person walks in."),Tn($n[4].dialogue))};De.textContent="Skip",De.classList.remove("hidden"),De.onclick=o;for(let r=0;r<5;r++){const a=setTimeout(()=>{if(s)return;const c=(r-2)/2,l=new P(c*.9,2.2,5.2),u=new P(c*1.15,7.58,2.18);ie.launchStarToTower(l,u,()=>{var d;if(s)return;Dt.lightClockStars(r+1),ie.spawnSparkBurst(u.x,u.y,u.z+.35,16773290,34);const h=(d=Dt.clockStarHalos)==null?void 0:d[r];if(h&&(h.scale.set(3.8,3.8,1),setTimeout(()=>{h.scale.set(2.5,2.5,1)},340)),_e.pickupStar(),r===4){_e.fanfare(),ie.launchFirework(-6.5,14,-7.5,"heart",16748459),ie.launchFirework(6.5,15,-7.5,"willow",16765286);const f=setTimeout(o,2800);lo.push(f)}})},1050+r*1050);lo.push(a)}return}if(!ii){S2();return}ie.launchFirework((Math.random()-.5)*14,15,-8,"heart",16741775);return}if(t==="bonfire"){if(!Cn.has("leave"))xn.showPrompt({title:`What stays behind in ${yt.year-1}?`,placeholder:"Leave it here…",buttonText:"Burn it 🔥",suggestions:yt.leaveSuggestions,onSubmit:e=>{M.lockedScene=!0,M.clickTarget=null,M.setLabelsVisible(!1);const n=M.charA.position.clone(),s=M.charB.position.clone();M.charA.position.set(S.bonfire[0]-.95,0,S.bonfire[2]+2.3),M.charB.position.set(S.bonfire[0]+.95,0,S.bonfire[2]+2.3),M.charA.rotation.y=Math.PI-.35,M.charB.rotation.y=Math.PI+.35,M.cameraOverride={pos:new P(S.bonfire[0]+.2,2.25,S.bonfire[2]+5.65),look:new P(S.bonfire[0],1.42,S.bonfire[2]+.15),lerp:3.6,fov:48},_e.sparkle();const o=()=>{M.setLabelsVisible(!0),M.charA.position.copy(n),M.charB.position.copy(s),M.cameraOverride=null,M.lockedScene=!1,hn("leave"),hn("x-bonfire"),cn(12),En("You can’t hold hands with the future while your arms are full of the past."),Tn([{who:"B",text:`“${e}” — gone.`},{who:"A",text:"And we don’t need it back."},...$n[5].dialogue])};ie.burnPaperNote(e,S.bonfire,o)}});else{hn("x-bonfire"),cn(6),M.lockedScene=!0,M.clickTarget=null,M.setEyesClosed(!0),M.setLabelsVisible(!1);const e=M.charA.position.clone(),n=M.charB.position.clone(),s=1.2,o=S.bonfire[0]+Math.sin(s)*2.35,r=S.bonfire[2]+Math.cos(s)*2.35,a=Math.cos(s),c=-Math.sin(s),l=Math.atan2(-Math.sin(s),-Math.cos(s));M.setSeated(!0,!0),M.charA.position.set(o+a*.34,.358,r+c*.34),M.charB.position.set(o-a*.34,.363,r-c*.34),M.charA.rotation.y=l,M.charB.rotation.y=l;for(let h=0;h<3;h++)setTimeout(()=>ie.spawnHeart(o+(h-1)*.25,1.35+h*.08,r),h*280);M.cameraOverride={pos:new P(o-Math.sin(s)*4.4-a*1.9,2,r-Math.cos(s)*4.4-c*1.9),look:new P(S.bonfire[0]+1.1,.92,S.bonfire[2]+.45),fov:48},De.textContent="Stand up",De.classList.remove("hidden");const u=()=>{clearTimeout(ga),ga=null,M.eyesClosed&&(M.setSeated(!1),M.setLabelsVisible(!0),M.charA.position.copy(e),M.charB.position.copy(n),M.lockedScene=!1,M.setEyesClosed(!1),M.cameraOverride=null,De.classList.add("hidden"))};De.onclick=u,En("Home was never a place. It was always this.",4500),Tn([{who:"B",text:"Listen… the fire and the sea at the same time."},{who:"A",text:"And you. My three favourite sounds."}]),clearTimeout(ga),ga=setTimeout(u,5600)}return}if(t==="letter"){_e.sparkle(),xn.showLetter({title:`Dear ${yt.recipientName}`,recipientName:yt.recipientName,body:yt.letter,from:yt.senderName,buttonText:"Fold it back",onClose:()=>{Cn.has("letter")||(hn("letter"),cn(15),Tn($n[6].dialogue))},onCustomize:()=>Sr("letters")});return}if(t==="wish"){xn.showPrompt({title:`Our promise for ${yt.year}`,placeholder:"We will…",buttonText:"Let it fly 🏮",suggestions:yt.promiseSuggestions,onSubmit:e=>{_e.fanfare(),ie.spawnSparkBurst(S.lanterns[0],1.5,S.lanterns[2],16769174,26),ie.releasePromiseLantern(S.lanterns[0],S.lanterns[2],e),setTimeout(()=>ie.releasePromiseLantern(S.lanterns[0]-.8,S.lanterns[2]+.3,""),520),setTimeout(()=>ie.releasePromiseLantern(S.lanterns[0]+.8,S.lanterns[2]-.25,""),980),hn("wish"),cn(15),En("A promise is only a wish that two people hold together."),Tn([{who:"B",text:"There it goes. Now you have to keep it."},{who:"A",text:"With you? That’s the easiest promise ever."},...yo&&!ii?$n[7].dialogue:[]])}});return}if(t==="balloon"){if(Ue)return;hn("x-balloon"),cn(14),M.lockedScene=!0,M.clickTarget=null,M.setLabelsVisible(!1),M.setSeated(!0),M.romanticLean=!1;const e=M.charA.position.clone(),n=M.charB.position.clone();Ue={kind:"balloon",t:0,phase:"ascent",h:0,orbitAngle:Math.atan2(S.balloon[2],S.balloon[0]),orbitR:Math.hypot(S.balloon[0],S.balloon[2]),curX:S.balloon[0],curZ:S.balloon[2],fwCooldown:.7,savedA:e,savedB:n},De.textContent="Get off",De.classList.remove("hidden"),De.onclick=()=>{Ue&&Ue.kind==="balloon"&&Ue.phase!=="descent"&&(Ue.phase="descent",Ue.descStartH=Ue.h,Ue.descStartX=Ue.curX,Ue.descStartZ=Ue.curZ,Ue.descT=0,De.classList.add("hidden"))},M.cameraOverride={pos:new P(S.balloon[0],3.1,S.balloon[2]+8.6),look:new P(S.balloon[0],2.5,S.balloon[2]),snap:!0,fov:48},Tn([{who:"B",text:"We’re flying around our whole world!"},{who:"A",text:"Hold my hand… look at the sky."}]),En(`May ${yt.year} lift you exactly like this, holding on together.`,6500);return}if(t==="boat"){if(Ue)return;hn("x-boat"),cn(12),M.lockedScene=!0,M.clickTarget=null,M.setLabelsVisible(!1),M.setSeated(!0),M.romanticLean=!0,M.setEyesClosed(!1);const e=At.animated.boat,n=M.charA.position.clone(),s=M.charB.position.clone();Ue={kind:"boat",t:0,phase:"sail",fwCooldown:2.6,homePos:e.position.clone(),homeYaw:e.rotation.y,savedA:n,savedB:s},De.textContent="Get off",De.classList.remove("hidden"),De.onclick=()=>{Ue&&Ue.kind==="boat"&&Ue.phase==="sail"&&(Ue.phase="return",Ue.retT=0,Ue.retPos=e.position.clone(),Ue.retYaw=e.rotation.y,De.classList.add("hidden"))},Tn([{who:"B",text:"Your shoulder feels like home…"},{who:"A",text:"Just you, me, and the moonlight on the water."}]),En("Some people are the sea and the harbour at the same time.",6200);return}if(t==="dance"||t==="circles"){const e=t==="circles";hn(e?"x-circles":"x-dance"),cn(10),M.dancing=!0,M.danceMode=e?"circles":"energetic",M.setEyesClosed(!1),M.lockedScene=!0,M.clickTarget=null,M.setLabelsVisible(!1);const n=S.circles[0],s=S.circles[2];if(e){const r=M.charA.position.clone(),a=M.charB.position.clone();ls={t:0,heartSpawned:!1,coupleStarted:!1,chorusBurst:!1,kissStarted:!1,heartTimer:0,angle:0,savedA:r,savedB:a},M.kissing=!1,M.charA.position.set(n-1.15,.06,s),M.charB.position.set(n+1.15,.06,s),M.charA.rotation.y=Math.PI*.35,M.charB.rotation.y=-Math.PI*.35,At.animated.circleA.position.x=n-1.15,At.animated.circleB.position.x=n+1.15,At.animated.beamA.position.x=n-1.15,At.animated.beamB.position.x=n+1.15,ie.setTwoLightState(0,.2,!1),ie.startDanceSparkleSpiral(n,s,{baseY:.08,scale:1.12}),M.cameraOverride={pos:new P(n,2.55,s+8.6),look:new P(n,1.55,s),lerp:2.5,fov:54}}else{const r=S.dance[0],a=S.dance[2],c=M.charA.position.clone(),l=M.charB.position.clone();hs={t:0,savedA:c,savedB:l},M.kissing=!1,M.charA.position.set(r-.62,.125,a+.15),M.charB.position.set(r+.62,.125,a+.15),M.charA.rotation.y=.24,M.charB.rotation.y=-.24,M.cameraOverride={pos:new P(r,2.35,a+8.2),look:new P(r,1.55,a),lerp:2.6,fov:54}}De.textContent="Stop dancing",De.classList.remove("hidden");const o=()=>{clearTimeout(ma),ma=null,!(!M.dancing&&!M.kissing&&!hs&&!ls)&&(_e.stopDanceSong(),M.dancing=!1,M.kissing=!1,M.danceMode="normal",M.setEyesClosed(!1),M.setLabelsVisible(!0),M.lockedScene=!1,M.cameraOverride=null,ie.stopDanceSparkleSpiral(),hs&&(M.charA.position.copy(hs.savedA),M.charB.position.copy(hs.savedB),hs=null),ls&&(M.charA.position.copy(ls.savedA),M.charB.position.copy(ls.savedB),ls=null,At.animated.circleA.position.x=n-.95,At.animated.circleB.position.x=n+.95,At.animated.beamA.position.x=n-.95,At.animated.beamB.position.x=n+.95,At.animated.circleA.material.color.setHex(7781119),At.animated.circleB.material.color.setHex(16752324),At.animated.beamA.material.uniforms.uColor.value.setHex(7781119),At.animated.beamB.material.uniforms.uColor.value.setHex(16752324),ie.setTwoLightState(0,0,!1)),De.classList.add("hidden"))};De.onclick=o,e?_e.playDanceSong(22,"./audio/dance-light-song.mp3",40):_e.playDanceSong(82,"./audio/dance-song.mp3",0),En(e?"Two lights, until you stood next to me. Now I can’t tell which one is mine.":"Dance with the one who makes you forget who’s watching!",7500),clearTimeout(ma),ma=setTimeout(o,e?4e4:32e3);return}if(t==="tea"){hn("x-chai"),cn(8),_e.clink(),ie.spawnSparkBurst(S.tea[0]-.3,1.8,S.tea[2]+.1,16770232,12),ie.spawnHeart(S.tea[0]-.4,2.2,S.tea[2]+.2),ie.spawnHeart(S.tea[0]+.4,2.35,S.tea[2]+.2),En("Some conversations need nothing but two small kulhads of hot adrak chai.",5200),Tn([{who:"A",text:"Two hot kulhad chai, extra adrak."},{who:"B",text:"How do you always know exactly what I need?"}]);return}if(t==="booth"){hn("x-booth"),M.lockedScene=!0,M.clickTarget=null,M.setLabelsVisible(!1),At.animated.boothTripod&&(At.animated.boothTripod.visible=!1);const e=M.charA.position.clone(),n=M.charB.position.clone(),s=c=>{M.boothPose=c,M.romanticLean=c==="lean",c==="sit"||c==="lean"?(M.setSeated(!0,c==="sit"),M.charA.position.set(S.booth[0]-(c==="lean"?.3:.39),.49,S.booth[2]+.14),M.charB.position.set(S.booth[0]+(c==="lean"?.3:.39),.49,S.booth[2]+.14)):c==="carry"?(M.setSeated(!1),M.charA.position.set(S.booth[0],0,S.booth[2]+.85),M.charB.position.set(S.booth[0],.56,S.booth[2]+.56)):c==="heart"?(M.setSeated(!1),M.charA.position.set(S.booth[0]-.36,0,S.booth[2]+.78),M.charB.position.set(S.booth[0]+.36,0,S.booth[2]+.78)):(M.setSeated(!1),M.charA.position.set(S.booth[0]-.44,0,S.booth[2]+.78),M.charB.position.set(S.booth[0]+.44,0,S.booth[2]+.78)),M.charA.rotation.y=0,M.charB.rotation.y=0},o=()=>{M.boothPose=null,M.romanticLean=!1,M.setSeated(!1),M.setLabelsVisible(!0),At.animated.boothTripod&&(At.animated.boothTripod.visible=!0),M.charA.position.copy(e),M.charB.position.copy(n),M.cameraOverride=null,M.lockedScene=!1},r=new P(S.booth[0],1.46,S.booth[2]+6),a=new P(S.booth[0],1.38,S.booth[2]-.35);M.cameraOverride={pos:r,look:a,fov:52},s("sit"),xn.showPhotoBoothPosePicker({onPose:c=>{_e.chimeTick(),s(c),c==="heart"&&ie.spawnHeart(S.booth[0],1.9,S.booth[2]+.2)},onSnap:()=>{Tn([{who:"A",text:"Three… two… one… smile!"}]),setTimeout(()=>_e.chimeTick(),220),setTimeout(()=>_e.chimeTick(),760),setTimeout(()=>{M.update(.016,Tr.elapsedTime,ie),Hn.position.copy(r),Hn.fov=52,Hn.updateProjectionMatrix(),Hn.lookAt(a),ko.render(),w2(),_e.shutter(),xn.showPhotoBoothSnapshot(yt,Rr,()=>{o(),cn(12)})},1250)},onCancel:o});return}if(t==="fireworks"){Ps++,hn("x-firework"),cn(Ps%5===0?14:6);const e=["heart","double","willow","ring","chrysanthemum"],n=Ps%5===0?5:3,s=S.fireworks[0],o=S.fireworks[2];M.lockedScene=!0,M.clickTarget=null,M.setLabelsVisible(!1);const r=M.charA.position.clone(),a=M.charB.position.clone();M.charA.position.set(s+1.05,0,o+2.35),M.charB.position.set(s+1.85,0,o+2.15),M.charA.rotation.y=Math.atan2(-2.2,-5),M.charB.rotation.y=Math.atan2(-2.2,-5),M.cameraOverride={pos:new P(s+2.6,1.45,o+6.9),look:new P(s-1.6,3.4,o-11),lerp:3.2,fov:58};const c=()=>{clearTimeout(xa),xa=null,M.setLabelsVisible(!0),M.charA.position.copy(r),M.charB.position.copy(a),M.cameraOverride=null,M.lockedScene=!1,De.classList.add("hidden")};De.textContent="Done watching",De.classList.remove("hidden"),De.onclick=c;for(let l=0;l<n;l++){const u=l===0&&Ps===1?"heart":e[(Ps+l)%e.length],h=s-3.2+(l-(n-1)*.5)*3.6+(Math.random()-.5)*1.2,d=7.4+Math.random()*2.8,f=o-11-Math.random()*2.8,p=[16745889,16765286,7532509,13079295][l%4];setTimeout(()=>{ie.launchRocket(s,o,h,d,f,u,p),bn.connected&&bn.send({type:"firework",fx:s,fz:o,tx:h,ty:d,tz:f,kind:u,colorHex:p})},250+l*520)}Ps===1&&Tn([{who:"A",text:"Stand back… watch it burst into a heart!"}]),Ps===5&&En("Even fireworks look at the sky and wish they could stay as long as we do."),clearTimeout(xa),xa=setTimeout(c,5600);return}if(t==="quiz"){M.lockedScene=!0,M.setLabelsVisible(!1);const e=M.charA.position.clone(),n=M.charB.position.clone();M.charA.position.set(S.quiz[0]-1.05,.32,S.quiz[2]),M.charB.position.set(S.quiz[0]+1.05,.32,S.quiz[2]),M.charA.rotation.y=0,M.charB.rotation.y=0,M.cameraOverride={pos:new P(S.quiz[0],2.05,S.quiz[2]+5.95),look:new P(S.quiz[0],1.68,S.quiz[2]-.3)};const s=()=>{M.setLabelsVisible(!0),M.charA.position.copy(e),M.charB.position.copy(n),M.cameraOverride=null,M.lockedScene=!1};xn.showQuiz(yt,()=>{s(),hn("x-quiz"),cn(14),_e.fanfare(),En("Every answer leads right back to us. 💖")},s);return}if(t==="sky"){const e=()=>{M.lockedScene=!0,M.clickTarget=null,M.setLabelsVisible(!1);const n=M.charA.position.clone(),s=M.charB.position.clone();M.charA.position.set(S.sky[0]-.34,0,S.sky[2]+1.15),M.charB.position.set(S.sky[0]+.34,0,S.sky[2]+1.15),M.charA.rotation.y=Math.PI,M.charB.rotation.y=Math.PI,M.cameraOverride={pos:new P(S.sky[0],1.55,S.sky[2]+4.35),look:new P(S.sky[0],5.8,S.sky[2]-7.5),fov:50},De.textContent="Back to the island",De.classList.remove("hidden"),De.onclick=()=>{M.setLabelsVisible(!0),M.charA.position.copy(n),M.charB.position.copy(s),M.cameraOverride=null,M.lockedScene=!1,De.classList.add("hidden")}};xn.showSkyDrawModal(yt,{onSubmitText:n=>{_e.fanfare(),ie.writeInSky(n,{x:S.sky[0],y:9.8,z:S.sky[2]-9.5,scale:.017,dotSize:.22}),ie.launchFirework(S.sky[0]-5,16,S.sky[2]-12,"heart",16748459),ie.launchFirework(S.sky[0]+5,16,S.sky[2]-12,"willow",16765286),hn("x-sky"),cn(12),En("Some people write in diaries. You get the whole sky."),e()},onSubmitDrawing:(n,s,o)=>{_e.fanfare(),At.updateSkyDesk(n),ie.writeDrawingInSky(o||n,[S.sky[0],10.2,S.sky[2]-9.5],[14,8],s),ie.launchRocket(S.sky[0]-4,S.sky[2]-2,S.sky[0]-6,16,S.sky[2]-14,"heart",16748459),ie.launchRocket(S.sky[0]+4,S.sky[2]-2,S.sky[0]+6,16,S.sky[2]-14,"willow",16765286),hn("x-sky"),cn(12),En("Watch the jugnus fly together and draw your wish across the sky."),e()}});return}if(t==="sunrise"){M.lockedScene=!0,M.clickTarget=null,M.setLabelsVisible(!1);const e=M.charA.position.clone(),n=M.charB.position.clone();M.setSeated(!0,!1),M.romanticLean=!0,M.charA.position.set(S.sunriseBench[0]+.06,.88,.3),M.charB.position.set(S.sunriseBench[0]+.06,.88,-.3),M.charA.rotation.y=Math.PI/2,M.charB.rotation.y=Math.PI/2,Gn={yaw:ii?-Math.PI*.5:Math.PI*.5,pitch:.14,dist:4.9},De.textContent="Stand up",De.classList.remove("hidden"),De.onclick=()=>{Gn=null,M.romanticLean=!1,M.setSeated(!1),M.setLabelsVisible(!0),M.charA.position.copy(e),M.charB.position.copy(n),M.lockedScene=!1,M.cameraOverride=null,De.classList.add("hidden")},ur("Drag to rotate & see 360° around you ✨"),ii?(sr=!0,hn("dawn"),cn(20),Tn([{who:"B",text:"Is that… the sun?"},{who:"A",text:`The very first one of ${yt.year}. It’s ours.`}]),En("A new year is only a new year. You are what makes it worth waking up for.",7500)):(En("Somewhere between the old year and the new one, there was us.",5200),Tn([{who:"B",text:"I could sit right here with you forever."},{who:"A",text:"Just wait until the sun comes up. Drag to look around!"}]))}}function S2(){if(ir||ii)return;clearTimeout(pa),ir=!0,M.lockedScene=!0,M.clickTarget=null,M.setLabelsVisible(!1),M.charA.position.set(-.42,0,4.6),M.charB.position.set(.42,0,4.6),M.charA.rotation.y=Math.PI,M.charB.rotation.y=Math.PI,M.cameraOverride={pos:new P(0,2.35,19.6),look:new P(0,8.2,0),fov:56},Tn([{who:"A",text:`Ten seconds, ${yt.recipientName}. Whatever comes next, I want it with you.`}]);let i=10;Qo.textContent=String(i),Qo.classList.remove("hidden");const t=()=>{Dt.clockBall.visible=!1,Dt.towerPole&&(Dt.towerPole.visible=!1),Dt.towerApex&&(Dt.towerApex.visible=!1),Dt.towerApexHalo&&(Dt.towerApexHalo.visible=!1)},e=()=>{var s,o;if(clearInterval(fa),fa=null,Qo.classList.add("hidden"),!ii){ii=!0,ir=!1,hn("midnight"),t(),Dt.spawnPhotoHeart(yt),ie.spawnHeartSparkleRing(0,Dt.photoHeartBaseY+.6,3.15),(s=Dt.clockHandHours)==null||s.forEach(r=>{r.rotation.z=0}),(o=Dt.clockHandMins)==null||o.forEach(r=>{r.rotation.z=0}),_e.fanfare(),ie.showMidnightBanner(yt.senderName,yt.recipientName,{x:0,y:14.3,z:4.2}),ie.startDanceSparkleSpiral(0,4.6,{baseY:0,scale:.92}),M.dancing=!0,M.danceMode="energetic",cn(25),Tn([{who:"B",text:"Happy New Year!"},{who:"A",text:"Happy New Year, my love."}]);for(let r=0;r<14;r++)setTimeout(()=>ie.launchFirework((Math.random()-.5)*28,12+Math.random()*11,-6-Math.random()*14,["heart","willow","ring","heart"][r%4],r%2===0?16748459:16770232),r*440);pa=setTimeout(()=>{M.dancing=!1,M.danceMode="normal",M.kissing=!0,M.setEyesClosed(!0),M.charA.position.set(-.24,0,4.6),M.charB.position.set(.24,0,4.6),M.charA.rotation.y=Math.PI/2,M.charB.rotation.y=-Math.PI/2;for(let r=0;r<5;r++)setTimeout(()=>ie.spawnHeart((r-2)*.22,1.45+r*.12,4.6),r*220);pa=setTimeout(n,2800)},4500)}},n=()=>{var s,o;clearInterval(fa),clearTimeout(pa),Qo.classList.add("hidden"),ii||(ii=!0,ir=!1,hn("midnight"),t(),Dt.spawnPhotoHeart(yt),ie.spawnHeartSparkleRing(0,Dt.photoHeartBaseY+.6,3.15),(s=Dt.clockHandHours)==null||s.forEach(r=>{r.rotation.z=0}),(o=Dt.clockHandMins)==null||o.forEach(r=>{r.rotation.z=0}),ie.showMidnightBanner(yt.senderName,yt.recipientName,{x:0,y:14.3,z:4.2}),cn(25)),M.dancing=!1,M.kissing=!1,M.danceMode="normal",M.setEyesClosed(!1),ie.stopDanceSparkleSpiral(),De.classList.add("hidden"),M.setLabelsVisible(!0),M.cameraOverride=null,M.lockedScene=!1,xn.showLetter({title:`Happy New Year, ${yt.recipientName}`,recipientName:yt.recipientName,from:yt.senderName,body:yt.finalMessage,buttonText:"Go watch the sunrise 🌅",onCustomize:()=>Sr("letters")})};De.textContent="Skip",De.classList.remove("hidden"),De.onclick=n,fa=setInterval(()=>{var s;if(i--,_e.chimeTick(),i>0){Qo.textContent=String(i);const o=(10-i)/10;Dt.clockBall.position.y=15.1-o*3.8,(s=Dt.clockHandMins)==null||s.forEach(r=>{r.rotation.z=we.lerp(1.36,0,o)})}else e()},850)}Ul.addEventListener("click",()=>af(dh));document.getElementById("btn-snap").addEventListener("click",()=>{_e.shutter(),xn.showPhotoBoothSnapshot(yt,Rr)});document.getElementById("btn-love").addEventListener("click",()=>{_e.sparkle(),cn(5)});Aa.addEventListener("click",()=>{_e.unlock(),M.sparklersOn=!M.sparklersOn,Aa.classList.toggle("active",M.sparklersOn),Aa.setAttribute("aria-pressed",String(M.sparklersOn)),M.sparklersOn&&(_e.sparkle(),En("Write our names in the air, quick, before it burns out.",3600))});Ca.addEventListener("click",()=>{_e.unlock(),M.carrying=!M.carrying,Ca.classList.toggle("active",M.carrying),Ca.setAttribute("aria-pressed",String(M.carrying)),M.carrying&&(hn("x-carry"),cn(6),En("I’d carry you through every year they give us.",4200))});Fc.addEventListener("click",()=>{_e.unlock();const i=_e.toggleMute();Fc.setAttribute("aria-pressed",String(i)),Fc.querySelector(".ico").innerHTML=i?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>'});document.getElementById("btn-quests").addEventListener("click",()=>xn.showQuests(Cn));ju&&ju.addEventListener("click",()=>{var i,t,e;document.fullscreenElement?(e=document.exitFullscreen)==null||e.call(document).catch(()=>{}):(t=(i=document.documentElement).requestFullscreen)==null||t.call(i).catch(()=>{})});let Bl=null,Vi={state:"idle",text:"",code:"",isHost:!1,connected:!1};function br(i){M.setRole(i),ka.querySelectorAll("button").forEach(t=>{t.setAttribute("aria-checked",String(t.dataset.role===i))})}function Ra(){!tr||!hr||(Vi.code?(tr.classList.remove("hidden"),tr.classList.toggle("connected",!!Vi.connected),hr.title=Vi.connected?`Room ${Vi.code} · Partner connected (${bn.isHost?"You: A":"You: B"})`:`Room ${Vi.code} · Waiting for partner…`):(tr.classList.add("hidden"),tr.classList.remove("connected"),hr.title="Play Together (Room Code)"))}const bn=new J1({onStatus:i=>{Vi={...Vi,...i},Ra(),Bl&&Bl(i)},onPeerJoined:i=>{M.remoteMode=!0,M.partnerFollow=!1;const t=M.leader.position;M.remoteTarget||(M.remoteTarget={x:M.partner.position.x,y:M.partner.position.y,z:M.partner.position.z,yaw:M.partner.rotation.y,moving:!1,dancing:!1}),bn.isHost?(br("A"),ur(`Your partner joined as ${yt.recipientName}! Walk together ✨`,5200),bn.send({type:"welcome",cfg:{senderName:yt.senderName,recipientName:yt.recipientName,subtitle:yt.subtitle,year:yt.year,lookA:yt.lookA,lookB:yt.lookB,letter:yt.letter,finalMessage:yt.finalMessage,starMemories:yt.starMemories},completed:Array.from(Cn),loveScore:mo,clockAwake:yo,midnightDone:ii})):(br("B"),ur(`Joined room ${bn.code} as ${yt.recipientName}! ✨`,5200)),bn.send({type:"state",x:t.x,y:t.y,z:t.z,yaw:M.leader.rotation.y,moving:M.moving,dancing:M.dancing,sparkler:M.sparklersOn},!0),_e.sparkle(),i&&Ra()},onPeerLeft:()=>{M.remoteMode=!1,M.remoteTarget=null,M.remoteSparkler=!1,M.partnerFollow=!0,$i&&ur("Partner left the room — continuing in solo mode."),Ra()},onMessage:i=>{var t,e,n,s;if(i.type==="state"){M.remoteTarget={x:Number(i.x)||0,y:Number(i.y)||0,z:Number(i.z)||0,yaw:Number(i.yaw)||0,moving:!!i.moving,dancing:!!i.dancing},M.remoteSparkler=!!i.sparkler,M.remoteMode||(M.remoteMode=!0,M.partnerFollow=!1);return}if(i.type==="welcome"&&!bn.isHost){i.cfg&&(yt={...yt,...i.cfg},Mr(),(t=At.refreshBoothYearSign)==null||t.call(At,yt.year),Dt.setYearSign(yt.year),(e=Dt.setGateYearSign)==null||e.call(Dt,yt.year)),Array.isArray(i.completed)&&(i.completed.forEach(o=>Cn.add(o)),Dt.lightClockStars(xs()),Lr()),typeof i.loveScore=="number"&&(mo=Math.max(mo,i.loveScore),sf.textContent=String(mo)),i.clockAwake&&(yo=!0);return}if(i.type==="love"){cn(Number(i.amount)||5,!0);return}if(i.type==="markDone"&&i.id){hn(i.id,!0);return}if(i.type==="firework"){ie.launchRocket(i.fx,i.fz,i.tx,i.ty,i.tz,i.kind||"heart",i.colorHex||null);return}i.type==="cfg"&&i.cfg&&(yt={...yt,...i.cfg},Mr(),(n=At.refreshBoothYearSign)==null||n.call(At,yt.year),Dt.setYearSign(yt.year),(s=Dt.setGateYearSign)==null||s.call(Dt,yt.year))}});window.addEventListener("beforeunload",()=>bn.leave({silent:!0}));function mh(i="create",t=""){Bl=xn.showRoomCodeModal({initialTab:i,prefillCode:t,roomState:Vi,senderName:yt.senderName,recipientName:yt.recipientName,onCreate:async()=>{br("A"),await bn.createRoom()},onJoin:async e=>{br("B"),await bn.joinRoom(e),!$i&&Io.disabled},onLeave:()=>{bn.leave(),Vi={state:"idle",text:"",code:"",isHost:!1,connected:!1},Ra()},onStartTogether:()=>{!$i&&!Io.disabled&&(_e.unlock(),$i=!0,Ba.classList.add("fade-out"),setTimeout(()=>Ba.classList.add("hidden"),700),nf.classList.remove("hidden"),M.setLabelsVisible(!0),M.cameraOverride=null,Lr(),ur(`Walking together as ${yt.recipientName}!`,4500))}})}Ju&&Ju.addEventListener("click",()=>mh("create"));hr&&hr.addEventListener("click",()=>mh("create"));const ed=Il(new URLSearchParams(window.location.search).get("room"));ed.length===6&&(br("B"),setTimeout(()=>mh("join",ed),350));const cf=()=>{if(Ue)return;const i=Pr();xn.showMap(M.leader.position,i.target)};document.getElementById("minimap-btn").addEventListener("click",cf);const Sr=(i="names")=>{xn.showCustomizer(yt,{initialTab:i,onSave:t=>{var e,n;yt=t,A1(yt),At.refreshPhotos(yt),(e=At.refreshBoothYearSign)==null||e.call(At,yt.year),Dt.rebuildMosaic(yt),Dt.setYearSign(yt.year),(n=Dt.setGateYearSign)==null||n.call(Dt,yt.year),ii&&(Dt.spawnPhotoHeart(yt),ie.showMidnightBanner(yt.senderName,yt.recipientName,{x:0,y:14.3,z:4.2})),bn.connected&&bn.send({type:"cfg",cfg:{senderName:yt.senderName,recipientName:yt.recipientName,subtitle:yt.subtitle,year:yt.year,lookA:yt.lookA,lookB:yt.lookB,letter:yt.letter,finalMessage:yt.finalMessage,starMemories:yt.starMemories}}),Mr(),_e.sparkle()},onReset:()=>{var t,e;yt=C1(),At.refreshPhotos(yt),(t=At.refreshBoothYearSign)==null||t.call(At,yt.year),Dt.rebuildMosaic(yt),Dt.setYearSign(yt.year),(e=Dt.setGateYearSign)==null||e.call(Dt,yt.year),Mr()}})};document.getElementById("btn-customize").addEventListener("click",()=>Sr("names"));document.getElementById("gate-customize-btn").addEventListener("click",()=>Sr("names"));window.addEventListener("keydown",i=>{if(i.code==="Escape"&&xn.isOpen()){xn.close();return}i.target.tagName==="INPUT"||i.target.tagName==="TEXTAREA"||(M.keys.add(i.code),!(!$i||Lo||xn.isOpen())&&((i.code==="KeyE"||i.code==="Space")&&af(dh),i.code==="KeyF"&&Aa.click(),i.code==="KeyC"&&Ca.click(),i.code==="KeyM"&&cf()))});window.addEventListener("keyup",i=>M.keys.delete(i.code));let Wa=!1,kl=0,Fl=0;Rr.addEventListener("pointerdown",i=>{!$i||Lo||Do||(Wa=!0,kl=i.clientX,Fl=i.clientY)});window.addEventListener("pointermove",i=>{if(!Wa||Do)return;const t=i.clientX-kl,e=i.clientY-Fl;kl=i.clientX,Fl=i.clientY,Gn?(Gn.yaw-=t*.008,Gn.pitch=Math.max(-.08,Math.min(.68,Gn.pitch+e*.0055))):(M.camYaw-=t*.0065,M.camPitch=Math.max(-.34,Math.min(.95,M.camPitch+e*.0045)))});const lf=()=>{Wa=!1};window.addEventListener("pointerup",lf);window.addEventListener("pointercancel",lf);Rr.addEventListener("wheel",i=>{Gn?Gn.dist=Math.max(3,Math.min(11,Gn.dist+i.deltaY*.006)):M.camDist=Math.max(4,Math.min(18,M.camDist+i.deltaY*.008))},{passive:!0});const hf=document.getElementById("joystick-zone"),uf=document.getElementById("joystick-knob");let Do=!1;hf.addEventListener("pointerdown",i=>{i.preventDefault(),Do=!0,Wa=!1,i.stopPropagation()});window.addEventListener("pointermove",i=>{if(!Do)return;const t=hf.getBoundingClientRect();let e=i.clientX-(t.left+t.width/2),n=i.clientY-(t.top+t.height/2);const s=30,o=Math.hypot(e,n);o>s&&(e=e/o*s,n=n/o*s),uf.style.transform=`translate(${e}px, ${n}px)`,M.joystick.x=e/s,M.joystick.y=n/s});const df=()=>{Do&&(Do=!1,uf.style.transform="translate(0px, 0px)",M.joystick.x=0,M.joystick.y=0)};window.addEventListener("pointerup",df);window.addEventListener("pointercancel",df);window.addEventListener("resize",()=>{Hn.aspect=window.innerWidth/window.innerHeight,Hn.updateProjectionMatrix(),_i.setSize(window.innerWidth,window.innerHeight),ko.setSize(window.innerWidth,window.innerHeight)});const Tr=new Wd;let zc=4.2;const ff=window.matchMedia("(prefers-reduced-motion: reduce)");let _n=ff.matches;ff.addEventListener("change",i=>{_n=i.matches});function pf(){var n,s,o;const i=Math.min(.05,Tr.getDelta()),t=Tr.elapsedTime;if(Dt.waterMat.uniforms.uTime.value=_n?0:t,Dt.palmCrowns.forEach((r,a)=>{r.rotation.z=_n?0:Math.sin(t*1.1+a)*.032}),(n=Dt.waterLanterns)==null||n.forEach(r=>{r.group.position.y=r.baseY+(_n?0:Math.sin(t*1.4+r.phase)*.055)}),(s=At.animated.photoSways)==null||s.forEach(r=>{_n?(r.pivot.rotation.x=0,r.pivot.rotation.z=r.baseTiltZ):(r.pivot.rotation.x=Math.sin(t*1.15+r.phase)*r.ampX+Math.sin(t*2.3+r.phase*1.4)*(r.ampX*.28),r.pivot.rotation.z=r.baseTiltZ+Math.cos(t*.92+r.phase*.8)*r.ampZ)}),_n||(Dt.stars.rotation.y+=i*.004,sr||(Dt.stars.material.opacity=.78+Math.sin(t*1.6)*.14)),yo&&!ii&&!ir){const r=Dl!=null?t-Dl:0,a=Math.max(.05,1.36-r*.012);(o=Dt.clockHandMins)==null||o.forEach(c=>{c.rotation.z=a})}if(At.animated.skyPencil&&(At.animated.skyPencil.position.y=.25+(_n?0:Math.sin(t*2)*.14),At.animated.skyPencil.rotation.y=_n?0:Math.sin(t*.9)*.25),Dt.photoHeartGroup&&(Dt.photoHeartGroup.position.y=Dt.photoHeartBaseY+(_n?0:Math.sin(t*1.3)*.16)),Dt.clockStarBeams&&!_n&&Dt.clockStarBeams.forEach((r,a)=>{r.material.opacity>.01&&(r.material.opacity=.14+Math.sin(t*2.8+a*.9)*.04)}),Dt.clockStarHalos&&!_n&&Dt.clockStarHalos.forEach((r,a)=>{r.material.opacity>.05&&(r.material.opacity=.8+Math.sin(t*3.4+a*1.1)*.14)}),Ue&&Ue.kind==="balloon"){const r=Ue;if(r.t+=i,r.phase==="ascent"){const a=Math.min(1,r.t/2.8),c=1-Math.pow(1-a,3);if(r.h=c*15.2,r.curX=S.balloon[0],r.curZ=S.balloon[2],r.fwCooldown-=i,r.fwCooldown<=0){r.fwCooldown=1.05;const l=["heart","double","willow","ring","chrysanthemum"],u=[16745889,16765286,7532509,13079295,16752488],h=Math.random()*Math.PI*2,d=Math.cos(h)*(10+Math.random()*14),f=Math.sin(h)*(10+Math.random()*14);ie.launchRocket(d*1.15,f*1.15,d,r.h+2+Math.random()*8,f,l[Math.floor(Math.random()*l.length)],u[Math.floor(Math.random()*u.length)])}a>=1&&(r.phase="cruise")}else if(r.phase==="cruise"){if(r.h=15.2+(_n?0:Math.sin((r.t-2.8)*.9)*.45),r.orbitAngle+=i*.17,r.curX=Math.cos(r.orbitAngle)*r.orbitR,r.curZ=Math.sin(r.orbitAngle)*r.orbitR,r.fwCooldown-=i,r.fwCooldown<=0){r.fwCooldown=.78;const a=["heart","double","willow","ring","chrysanthemum"],c=[16741775,16765286,7532509,13079295,16752488,16774087],l=Math.random()<.4?2:1;for(let u=0;u<l;u++){const h=Math.PI+(Math.random()-.5)*1.9,d=r.orbitAngle+h,f=10+Math.random()*22,p=Math.cos(d)*f,x=Math.sin(d)*f,g=r.h-2.5+Math.random()*12.5;ie.launchRocket(p*1.1,x*1.1,p,g,x,a[Math.floor(Math.random()*a.length)],c[Math.floor(Math.random()*c.length)])}}}else if(r.phase==="descent"){r.descT+=i;const a=Math.min(1,r.descT/2.6),c=a*a*(3-2*a);r.h=r.descStartH*(1-c),r.curX=we.lerp(r.descStartX??S.balloon[0],S.balloon[0],c),r.curZ=we.lerp(r.descStartZ??S.balloon[2],S.balloon[2],c),a>=1&&(At.animated.balloon.position.set(S.balloon[0],.12,S.balloon[2]),At.animated.balloon.rotation.y=0,M.setSeated(!1),M.setLabelsVisible(!0),M.charA.position.copy(r.savedA),M.charB.position.copy(r.savedB),M.cameraOverride=null,M.lockedScene=!1,Ue=null)}if(Ue&&Ue.kind==="balloon"){const a=r.h,c=r.curX,l=r.curZ,u=Math.atan2(-c,-l);At.animated.balloon.position.set(c,a+.12,l),At.animated.balloon.rotation.y=r.phase==="cruise"?u:_n?0:Math.sin(t*.45)*.05;const h=At.animated.balloon.rotation.y,d=Math.cos(h),f=-Math.sin(h),p=Math.sin(h),x=Math.cos(h),g=c-p*.12,m=l-x*.12;if(M.charA.position.set(g-d*.31,a+.52,m-f*.31),M.charB.position.set(g+d*.31,a+.52,m+f*.31),M.charA.rotation.y=h,M.charB.rotation.y=h,r.phase==="cruise"){const _=Math.sin(r.t*.25)*3.8;M.cameraOverride={pos:new P(c-p*7.8+d*_,a+3.8,l-x*7.8+f*_),look:new P(c*.22,a*.55+2.8,l*.22),lerp:2.2,fov:52}}else M.cameraOverride={pos:new P(c,a+2.95,l+8.4),look:new P(c,a+2.35,l),lerp:5.5,fov:48}}}else if(Ue&&Ue.kind==="boat"){const r=Ue,a=At.animated.boat;r.t+=i;let c=r.homePos.x,l=r.homePos.z,u=r.homeYaw;if(r.phase==="sail"){const h=r.t*.22,d=r.homePos.x+Math.sin(h)*8.5+(1-Math.cos(h*.5))*4.5,f=r.homePos.z+(1-Math.cos(h))*6.5,p=d-a.position.x,x=f-a.position.z;c=d,l=f,Math.hypot(p,x)>.002&&(u=Math.atan2(p,x)),r.fwCooldown-=i,r.fwCooldown<=0&&(r.fwCooldown=3.8,ie.launchRocket(c+12,l-16,c+6,17,l-14,r.t%8<4?"heart":"willow",16757702),ie.spawnHeart(c-.35,2.2,l-.1),ie.spawnHeart(c+.35,2.45,l+.1))}else if(r.phase==="return"){r.retT+=i;const h=Math.min(1,r.retT/2.2),d=h*h*(3-2*h);c=we.lerp(r.retPos.x,r.homePos.x,d),l=we.lerp(r.retPos.z,r.homePos.z,d);const f=Math.atan2(r.homePos.x-r.retPos.x,r.homePos.z-r.retPos.z);u=h<.8?f:we.lerp(f,r.homeYaw,(h-.8)/.2),h>=1&&(a.position.copy(r.homePos),a.rotation.set(0,r.homeYaw,0),M.romanticLean=!1,M.setSeated(!1),M.setLabelsVisible(!0),M.charA.position.set(r.savedA.x-.38,r.savedA.y,r.savedA.z),M.charB.position.set(r.savedA.x+.38,r.savedA.y,r.savedA.z),M.cameraOverride=null,M.lockedScene=!1,Ue=null)}if(Ue&&Ue.kind==="boat"){const h=_n?0:Math.sin(t*2.1)*.032,d=_n?0:Math.sin(t*1.6)*.044;a.position.set(c,-.04+d,l),a.rotation.set(h*.55,u,h);const f=Math.cos(u),p=-Math.sin(u),x=Math.sin(u),g=Math.cos(u),m=c-x*.18,_=l-g*.18;M.charA.position.set(m-f*.26,.21+d,_-p*.26),M.charB.position.set(m+f*.26,.21+d,_+p*.26),M.charA.rotation.y=u,M.charB.rotation.y=u;const y=Math.floor(r.t/5.2)%3,v=y===0?{ang:.42,dist:3.9,y:1.72,fov:40}:y===1?{ang:1.65,dist:4.8,y:1.85,fov:42}:{ang:2.65,dist:5.2,y:2.35,fov:45},I=Math.sin(v.ang)*v.dist,R=Math.cos(v.ang)*v.dist;M.cameraOverride={pos:new P(c+f*I+x*R,v.y,l+p*I+g*R),look:new P(c+x*.08,1.04,l+g*.08),lerp:1.9,fov:v.fov}}}else _n||(At.animated.balloon.position.y=.12+Math.sin(t*1.05)*.07,At.animated.boat.position.y=-.04+Math.sin(t*1.6)*.04,At.animated.boat.rotation.z=Math.sin(t*1.3)*.032);if(hs){const r=hs;r.t+=i;const a=S.dance[0],c=S.dance[2]+.15,l=Math.sin(r.t*.42)*.55,u=8+Math.sin(r.t*.28)*.65,h=2.25+Math.sin(r.t*.5)*.42;M.cameraOverride={pos:new P(a+Math.sin(l)*u,h,c+Math.cos(l)*u),look:new P(a,1.55,c),lerp:2.8,fov:54}}if(ls){const r=ls;r.t+=i;const a=S.circles[0],c=S.circles[2],l=Math.max(0,Math.min(1,(r.t-2.2)/5.4)),u=l*l*(3-2*l),h=r.t<24?Math.min(1,r.t/10):Math.min(1.35,1+(r.t-24)/6*.35),d=we.lerp(1.15,0,u);At.animated.circleA.position.x=a-d,At.animated.circleB.position.x=a+d,At.animated.beamA.position.x=a-d,At.animated.beamB.position.x=a+d;const f=new Ht(14454504);At.animated.circleA.material.color.setHex(7781119).lerp(f,u),At.animated.circleB.material.color.setHex(16752324).lerp(f,u),At.animated.beamA.material.uniforms.uColor.value.setHex(7781119).lerp(f,u),At.animated.beamB.material.uniforms.uColor.value.setHex(16752324).lerp(f,u);const p=r.t>=8.2;if(ie.setTwoLightState(u,h,p),p&&!r.heartSpawned&&(r.heartSpawned=!0,ie.spawnTwoLightsHeartArch(a,c,33.5),ie.spawnSparkBurst(a,1.5,c,16757718,28)),r.t<8){const x=we.lerp(1.15,.44,u);M.charA.position.set(a-x,.06,c),M.charB.position.set(a+x,.06,c),M.charA.rotation.y=Math.atan2(a-M.charA.position.x,c-M.charA.position.z),M.charB.rotation.y=Math.atan2(a-M.charB.position.x,c-M.charB.position.z);const g=Math.sin(r.t*.36)*.52,m=we.lerp(8.8,6.8,u);M.cameraOverride={pos:new P(a+Math.sin(g)*m,2.48+Math.sin(r.t*.4)*.25,c+Math.cos(g)*m),look:new P(a,1.52,c),lerp:2.5,fov:54}}else if(r.t<32){r.coupleStarted||(r.coupleStarted=!0,M.danceMode="couple",En("Right here, inside our light, let’s dance like nobody else exists. ✨",6500)),r.t>=23.8&&!r.chorusBurst&&(r.chorusBurst=!0,ie.spawnSparkBurst(a,1.7,c,16765158,36),ie.spawnSparkBurst(a,2.1,c,10146303,28),En("I’m in a field of dandelions, wishing on every one that you’d be mine. 💛",7e3));const x=r.t<24?.48:.72;r.angle+=i*x;const g=r.t<24?.42+Math.sin(r.t*1.1)*.03:.39+Math.sin(r.t*1.6)*.03,m=a-Math.cos(r.angle)*g,_=c-Math.sin(r.angle)*g,y=a+Math.cos(r.angle)*g,v=c+Math.sin(r.angle)*g;M.charA.position.set(m,.06,_),M.charB.position.set(y,.06,v),M.charA.rotation.y=Math.atan2(a-m,c-_),M.charB.rotation.y=Math.atan2(a-y,c-v),r.heartTimer-=i,r.heartTimer<=0&&(r.heartTimer=r.t>=24?1.1:1.9,ie.spawnHeart(a+(Math.random()-.5)*.7,1.65+Math.random()*.3,c+(Math.random()-.5)*.5));const I=Math.sin((r.t-8)*.28)*.85,R=r.t<24?we.lerp(6.8,5.7,(r.t-8)/16):5.7+Math.sin((r.t-24)*.45)*.45;M.cameraOverride={pos:new P(a+Math.sin(I)*R,2.25+Math.sin(r.t*.38)*.28,c+Math.cos(I)*R),look:new P(a,1.48,c),lerp:2.6,fov:52}}else{if(!r.kissStarted){r.kissStarted=!0,M.dancing=!1,M.danceMode="normal",M.kissing=!0,M.setEyesClosed(!0);for(let U=0;U<8;U++)setTimeout(()=>ie.spawnHeart(a+(U-3.5)*.22,1.55+U*.09,c),U*260);En("Forever starts right here, inside our light. 🩷",7e3)}const x=Math.min(1,(r.t-32)/1.8),g=x*x*(3-2*x),m=Math.round(r.angle/Math.PI)*Math.PI,_=we.lerp(r.angle,m,g),y=we.lerp(.4,.24,g),v=a-Math.cos(_)*y,I=c-Math.sin(_)*y,R=a+Math.cos(_)*y,L=c+Math.sin(_)*y;M.charA.position.set(v,.06,I),M.charB.position.set(R,.06,L),M.charA.rotation.y=Math.atan2(a-v,c-I),M.charB.rotation.y=Math.atan2(a-R,c-L),M.cameraOverride={pos:new P(a+Math.sin((r.t-32)*.25)*.65,2.02,c+we.lerp(5.8,4.7,g)),look:new P(a,1.38,c),lerp:3,fov:50}}}if(Gn){const r=S.sunriseBench[0],a=1.48,c=0,l=Math.cos(Gn.pitch)*Gn.dist,u=r+Math.sin(Gn.yaw)*l,h=Math.max(.75,a+Math.sin(Gn.pitch)*Gn.dist+.5),d=c+Math.cos(Gn.yaw)*l;M.cameraOverride={pos:new P(u,h,d),look:new P(r,a,c),lerp:8,fov:48}}At.animated.stars.forEach((r,a)=>{r.visible&&(r.rotation.y+=i*1.6,r.position.y=.95+Math.sin(t*2.5+a)*.16)});const e=M.dancing&&M.danceMode==="energetic";if(At.animated.discoBall.rotation.y+=i*(e?2.6:.9),At.animated.danceTiles.forEach((r,a)=>{r.emissiveIntensity=e?.25+.62*Math.abs(Math.sin(t*6.8+a*.65)):.1+.22*Math.abs(Math.sin(t*2.8+a*.55))}),At.animated.chaiSteam&&!_n&&At.animated.chaiSteam.forEach(r=>{const a=(t*r.spd+r.ph)%1;r.sp.position.set(r.baseX+Math.sin(t*1.8+r.ph)*.08,r.baseY+a*.72,r.baseZ);const c=.32+a*.44;r.sp.scale.set(c,c,1),r.sp.material.opacity=(1-a)*.28}),At.animated.shrineLanterns&&!_n&&At.animated.shrineLanterns.forEach((r,a)=>{r.rotation.z=Math.sin(t*1.4+a*1.2)*.07,r.rotation.x=Math.cos(t*1.1+a)*.04}),At.animated.flameGroup.scale.set(.95+Math.sin(t*9)*.06,.92+Math.sin(t*12)*.1,1),At.animated.flameLight.intensity=2.4+Math.sin(t*11)*.45,At.animated.bonfireEmbers&&!_n){const r=At.animated.bonfireEmbers.geometry.getAttribute("position"),a=At.animated.bonfireEmbers.userData.meta;for(let c=0;c<a.length;c++){const l=a[c];let u=r.getY(c)+l.spd*i;u>3&&(u=.2),r.setXYZ(c,Math.cos(l.a+t*.9+l.ph)*l.r*(.8+u*.22),u,Math.sin(l.a+t*.9+l.ph)*l.r*(.8+u*.22))}r.needsUpdate=!0}if(At.animated.letterEnvelope.position.y=.96+Math.sin(t*2.2)*.05,At.animated.beamA.material.uniforms.uOpacity.value=.28+Math.sin(t*2.2)*.08,At.animated.beamB.material.uniforms.uOpacity.value=.28+Math.cos(t*2.2)*.08,zc-=i,zc<=0&&!sr&&(zc=5.2+Math.random()*4.8,ie.launchFirework((Math.random()-.5)*44,18+Math.random()*10,-24-Math.random()*18,"peony",null,!0)),sr&&co<1&&(co=Math.min(1,co+i*.14),Dt.skyMat.uniforms.uTop.value.lerp(new Ht("#c8b6de"),i*.35),Dt.skyMat.uniforms.uMid.value.lerp(new Ht("#f7c6be"),i*.35),Dt.skyMat.uniforms.uHorizon.value.lerp(new Ht("#ffe0a8"),i*.35),Dt.waterMat.uniforms.uDeep.value.lerp(new Ht("#7a8ec2"),i*.32),Dt.waterMat.uniforms.uShallow.value.lerp(new Ht("#e0aebe"),i*.32),Dt.waterMat.uniforms.uHorizonFade.value.lerp(new Ht("#ffd8bc"),i*.32),Dt.islandMat&&Dt.islandMat.color.lerp(new Ht("#f7d8cc"),i*.32),Dt.mountains&&Dt.mountains.material.color.lerp(new Ht("#d8c4d0"),i*.32),Dt.waterMat.uniforms.uLightDir.value.lerp(new P(1,.25,0).normalize(),i*.32),Dt.waterMat.uniforms.uSunColor.value.lerp(new Ht("#ffe0a6"),i*.32),Dt.sun.position.y=-16+co*32,Dt.ambientLight.intensity=1.15+co*.65,Ji.fog.color.lerp(new Ht("#f6d2c6"),i*.25)),sr){const r=Math.max(0,1-co*1.4);Dt.stars&&(Dt.stars.material.opacity=.9*r),Dt.cityLights&&(Dt.cityLights.material.opacity=.45*r),Dt.moon&&Dt.moon.children.forEach(a=>{a.material&&(a.material.opacity=(a===Dt.moon.children[0]?.3:1)*r)})}if(ie.update(i,t),$i)if(Lo){const r=po[ho];nr+=i*1e3;const a=Math.min(1,nr/r.ms),c=a*a*(3-2*a),l=new P().lerpVectors(new P(...r.pos),new P(...r.to),c);Hn.position.copy(l),Hn.lookAt(...r.look),r.mood==="portrait"?(wr.intensity=1.65,M.charA.position.set(S.start[0]-.41,0,S.start[2]),M.charB.position.set(S.start[0]+.41,0,S.start[2]),M.charA.rotation.y=Math.PI,M.charB.rotation.y=Math.PI,M.charA.userData.armL.rotation.z=-.5,M.charB.userData.armR.rotation.z=.5,M.charA.userData.armR.rotation.z=0,M.charB.userData.armL.rotation.z=0,M.charA.userData.head.rotation.y=-.06,M.charB.userData.head.rotation.y=.06):(wr.intensity=0,M.charA.userData.head.rotation.y=0,M.charB.userData.head.rotation.y=0,M.charA.userData.armL.rotation.z=r.mood==="entrance"?-.5:0,M.charB.userData.armR.rotation.z=r.mood==="entrance"?.5:0,M.charA.userData.armR.rotation.z=0,M.charB.userData.armL.rotation.z=0),nr>=r.ms&&(ho++,nr=0,ho>=po.length?rf():(Fa.textContent=po[ho].title,Fa.classList.toggle("show",!!po[ho].title)))}else{if(document.body.classList.toggle("scene-locked",M.lockedScene),M.update(i,t,ie),M.updateCamera(Hn,i,Q1),M2(),bn.connected&&!M.lockedScene){const h=M.leader.position;bn.sendState({x:h.x,y:h.y,z:h.z,yaw:M.leader.rotation.y,moving:M.moving,dancing:M.dancing,sparkler:M.sparklersOn})}const r=M.leader.position;if(_e.setFireProximity(1-Math.hypot(r.x-S.bonfire[0],r.z-S.bonfire[2])/12),!M.lockedScene&&!xn.isOpen()){let h=null;for(const d of m2)if(Math.hypot(r.x-d.x,r.z-d.z)<=d.r){h=d;break}h&&h.id!==Dc?(Dc=h.id,_2(h.title),_e.discover()):h||(Dc=null)}const a=Pr(),c=!!(a.target&&!a.allDone&&!M.lockedScene);if(At.animated.beaconRing&&(At.animated.beaconRing.visible=c),At.animated.beaconArrow&&(At.animated.beaconArrow.visible=c),At.animated.beaconBeam&&(At.animated.beaconBeam.visible=c),c){const h=a.target[0],d=a.target[2];At.animated.beaconRing&&At.animated.beaconRing.position.set(h,h>28?.48:.1,d),At.animated.beaconArrow&&(At.animated.beaconArrow.position.set(h,3.25+Math.sin(t*3.2)*.22,d),At.animated.beaconArrow.rotation.y+=i*1.4),At.animated.beaconBeam&&At.animated.beaconBeam.position.set(h,7,d);const f=Math.round(Math.hypot(h-r.x,d-r.z));f>3?(l2.textContent=`${f} m`,kc.classList.remove("hidden")):kc.classList.add("hidden")}else kc.classList.add("hidden");let l=null,u=1/0;for(const h of At.hotspots){if(h.enabled&&!h.enabled(td))continue;const d=Math.hypot(r.x-h.pos[0],r.z-h.pos[2]);d<=h.radius&&d<u&&(l=h,u=d)}dh=l,l&&!xn.isOpen()&&!M.lockedScene?(l.id!==Uc&&(Uc=l.id,_e.promptChime()),h2.innerHTML=Qu[l.icon]||Qu.spark,u2.textContent=typeof l.label=="function"?l.label(td):l.label,Ul.classList.remove("hidden")):(Uc=null,Ul.classList.add("hidden")),!M.moving&&!xn.isOpen()&&_r.length===0?(va+=i,va>9&&(va=-14,Bc.textContent=`${yt.recipientName}: “${a.thought}”`,Bc.classList.remove("hidden"),setTimeout(()=>Bc.classList.add("hidden"),4200))):va=0}else{const r=_n?0:Math.sin(t*.14)*.9;Hn.aspect<.9?(Hn.position.set(r*.3,22.8,63),Hn.lookAt(0,4.2,0)):(Hn.position.set(r*.6,19.8,46.5),Hn.lookAt(0,4.2,0))}ko.render()}_i.setAnimationLoop(pf);document.addEventListener("visibilitychange",()=>{document.hidden?_i.setAnimationLoop(null):(Tr.getDelta(),_i.setAnimationLoop(pf))});
