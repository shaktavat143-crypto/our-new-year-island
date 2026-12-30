(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ul="174",of=0,jl=1,af=2,ku=1,zu=2,xi=3,ei=0,gn=1,qt=2,Si=0,zs=1,mn=2,Kl=3,Zl=4,cf=5,ts=100,lf=101,hf=102,uf=103,df=104,ff=200,pf=201,mf=202,gf=203,rc=204,oc=205,xf=206,_f=207,vf=208,yf=209,Mf=210,wf=211,bf=212,Sf=213,Tf=214,ac=0,cc=1,lc=2,Ws=3,hc=4,uc=5,dc=6,fc=7,Hu=0,Ef=1,Af=2,Gi=0,Vu=1,Gu=2,Wu=3,dl=4,Xu=5,qu=6,Yu=7,Jl="attached",Rf="detached",$u=300,Xs=301,qs=302,pc=303,mc=304,ia=306,Yn=1e3,Hi=1001,Xo=1002,wn=1003,ju=1004,br=1005,Pn=1006,No=1007,Mi=1008,Ai=1009,Ku=1010,Zu=1011,Lr=1012,fl=1013,os=1014,Gn=1015,Ti=1016,pl=1017,ml=1018,Ys=1020,Ju=35902,Qu=1021,ed=1022,Nn=1023,td=1024,nd=1025,Hs=1026,$s=1027,gl=1028,xl=1029,id=1030,_l=1031,vl=1033,Uo=33776,Fo=33777,Bo=33778,Oo=33779,gc=35840,xc=35841,_c=35842,vc=35843,yc=36196,Mc=37492,wc=37496,bc=37808,Sc=37809,Tc=37810,Ec=37811,Ac=37812,Rc=37813,Cc=37814,Pc=37815,Ic=37816,Lc=37817,Dc=37818,Nc=37819,Uc=37820,Fc=37821,ko=36492,Bc=36494,Oc=36495,sd=36283,kc=36284,zc=36285,Hc=36286,Cf=2200,Pf=2201,If=2202,Dr=2300,Nr=2301,fa=2302,Ns=2400,Us=2401,qo=2402,yl=2500,Lf=2501,Df=0,rd=1,Vc=2,Nf=3200,Uf=3201,od=0,Ff=1,zi="",Lt="srgb",bn="srgb-linear",Yo="linear",Ot="srgb",fs=7680,Ql=519,Bf=512,Of=513,kf=514,ad=515,zf=516,Hf=517,Vf=518,Gf=519,Gc=35044,eh="300 es",wi=2e3,$o=2001;class ls{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let th=1234567;const Er=Math.PI/180,js=180/Math.PI;function Un(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[r&255]+hn[r>>8&255]+hn[r>>16&255]+hn[r>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function _t(r,e,t){return Math.max(e,Math.min(t,r))}function Ml(r,e){return(r%e+e)%e}function Wf(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Xf(r,e,t){return r!==e?(t-r)/(e-r):0}function Ar(r,e,t){return(1-t)*r+t*e}function qf(r,e,t,n){return Ar(r,e,1-Math.exp(-t*n))}function Yf(r,e=1){return e-Math.abs(Ml(r,e*2)-e)}function $f(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function jf(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Kf(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Zf(r,e){return r+Math.random()*(e-r)}function Jf(r){return r*(.5-Math.random())}function Qf(r){r!==void 0&&(th=r);let e=th+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ep(r){return r*Er}function tp(r){return r*js}function np(r){return(r&r-1)===0&&r!==0}function ip(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function sp(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function rp(r,e,t,n,i){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*h,c*u,c*d,a*l);break;case"YZY":r.set(c*d,a*h,c*u,a*l);break;case"ZXZ":r.set(c*u,c*d,a*h,a*l);break;case"XZX":r.set(a*h,c*g,c*f,a*l);break;case"YXY":r.set(c*f,a*h,c*g,a*l);break;case"ZYZ":r.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Hn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function kt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const an={DEG2RAD:Er,RAD2DEG:js,generateUUID:Un,clamp:_t,euclideanModulo:Ml,mapLinear:Wf,inverseLerp:Xf,lerp:Ar,damp:qf,pingpong:Yf,smoothstep:$f,smootherstep:jf,randInt:Kf,randFloat:Zf,randFloatSpread:Jf,seededRandom:Qf,degToRad:ep,radToDeg:tp,isPowerOfTwo:np,ceilPowerOfTwo:ip,floorPowerOfTwo:sp,setQuaternionFromProperEuler:rp,normalize:kt,denormalize:Hn};class Q{constructor(e=0,t=0){Q.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gt{constructor(e,t,n,i,s,o,a,c,l){gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l)}set(e,t,n,i,s,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],y=i[1],v=i[4],_=i[7],C=i[2],A=i[5],P=i[8];return s[0]=o*x+a*y+c*C,s[3]=o*m+a*v+c*A,s[6]=o*p+a*_+c*P,s[1]=l*x+h*y+u*C,s[4]=l*m+h*v+u*A,s[7]=l*p+h*_+u*P,s[2]=d*x+f*y+g*C,s[5]=d*m+f*v+g*A,s[8]=d*p+f*_+g*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*s-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pa.makeScale(e,t)),this}rotate(e){return this.premultiply(pa.makeRotation(-e)),this}translate(e,t){return this.premultiply(pa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const pa=new gt;function cd(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ur(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function op(){const r=Ur("canvas");return r.style.display="block",r}const nh={};function Qi(r){r in nh||(nh[r]=!0,console.warn(r))}function ap(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function cp(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function lp(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ih=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hp(){const r={enabled:!0,workingColorSpace:bn,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ot&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(i.r=Vs(i.r),i.g=Vs(i.g),i.b=Vs(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zi?Yo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[bn]:{primaries:e,whitePoint:n,transfer:Yo,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),r}const bt=hp();function Ei(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Vs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let ps;class up{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ps===void 0&&(ps=Ur("canvas")),ps.width=e.width,ps.height=e.height;const n=ps.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ps}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ur("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Ei(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let dp=0;class wl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Un(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ma(i[o].image)):s.push(ma(i[o]))}else s=ma(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function ma(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?up.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fp=0;class Jt extends ls{constructor(e=Jt.DEFAULT_IMAGE,t=Jt.DEFAULT_MAPPING,n=Hi,i=Hi,s=Pn,o=Mi,a=Nn,c=Ai,l=Jt.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Un(),this.name="",this.source=new wl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yn:e.x=e.x-Math.floor(e.x);break;case Hi:e.x=e.x<0?0:1;break;case Xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yn:e.y=e.y-Math.floor(e.y);break;case Hi:e.y=e.y<0?0:1;break;case Xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=$u;Jt.DEFAULT_ANISOTROPY=1;class Dt{constructor(e=0,t=0,n=0,i=1){Dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,_=(f+1)/2,C=(p+1)/2,A=(h+d)/4,P=(u+x)/4,I=(g+m)/4;return v>_&&v>C?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=A/n,s=P/n):_>C?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=A/i,s=I/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=P/s,i=I/s),this.set(n,i,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pp extends ls{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Jt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new wl(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wn extends pp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ld extends Jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class mp extends Jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-a;const p=c*d+l*f+h*g+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const C=Math.sqrt(v),A=Math.atan2(C,p*y);m=Math.sin(m*A)/C,a=Math.sin(a*A)/C}const _=a*y;if(c=c*m+d*_,l=l*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-a){const C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),d=c(n/2),f=c(i/2),g=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(e=0,t=0,n=0){E.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ga.copy(this).projectOnVector(e),this.sub(ga)}reflect(e){return this.sub(ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ga=new E,rh=new Xn;class ni{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(s,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(e.matrixWorld),this.union(Jr)}const i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hr),Qr.subVectors(this.max,hr),ms.subVectors(e.a,hr),gs.subVectors(e.b,hr),xs.subVectors(e.c,hr),Ii.subVectors(gs,ms),Li.subVectors(xs,gs),qi.subVectors(ms,xs);let t=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-qi.z,qi.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,qi.z,0,-qi.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-qi.y,qi.x,0];return!xa(t,ms,gs,xs,Qr)||(t=[1,0,0,0,1,0,0,0,1],!xa(t,ms,gs,xs,Qr))?!1:(eo.crossVectors(Ii,Li),t=[eo.x,eo.y,eo.z],xa(t,ms,gs,xs,Qr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ui=[new E,new E,new E,new E,new E,new E,new E,new E],Bn=new E,Jr=new ni,ms=new E,gs=new E,xs=new E,Ii=new E,Li=new E,qi=new E,hr=new E,Qr=new E,eo=new E,Yi=new E;function xa(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Yi.fromArray(r,s);const a=i.x*Math.abs(Yi.x)+i.y*Math.abs(Yi.y)+i.z*Math.abs(Yi.z),c=e.dot(Yi),l=t.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const gp=new ni,ur=new E,_a=new E;class ii{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):gp.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);const t=ur.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ur,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_a.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(_a)),this.expandByPoint(ur.copy(e.center).sub(_a))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const di=new E,va=new E,to=new E,Di=new E,ya=new E,no=new E,Ma=new E;class Xr{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){va.copy(e).add(t).multiplyScalar(.5),to.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(va);const s=e.distanceTo(t)*.5,o=-this.direction.dot(to),a=Di.dot(this.direction),c=-Di.dot(to),l=Di.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=s*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(va).addScaledVector(to,d),f}intersectSphere(e,t){di.subVectors(e.center,this.origin);const n=di.dot(this.direction),i=di.dot(di)-n*n,s=e.radius*e.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,i,s){ya.subVectors(t,e),no.subVectors(n,e),Ma.crossVectors(ya,no);let o=this.direction.dot(Ma),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,e);const c=a*this.direction.dot(no.crossVectors(Di,no));if(c<0)return null;const l=a*this.direction.dot(ya.cross(Di));if(l<0||c+l>o)return null;const h=-a*Di.dot(Ma);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lt{constructor(e,t,n,i,s,o,a,c,l,h,u,d,f,g,x,m){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l,h,u,d,f,g,x,m)}set(e,t,n,i,s,o,a,c,l,h,u,d,f,g,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/_s.setFromMatrixColumn(e,0).length(),s=1/_s.setFromMatrixColumn(e,1).length(),o=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){const d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xp,e,_p)}lookAt(e,t,n){const i=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ni.crossVectors(n,Rn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ni.crossVectors(n,Rn)),Ni.normalize(),io.crossVectors(Rn,Ni),i[0]=Ni.x,i[4]=io.x,i[8]=Rn.x,i[1]=Ni.y,i[5]=io.y,i[9]=Rn.y,i[2]=Ni.z,i[6]=io.z,i[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],v=n[7],_=n[11],C=n[15],A=i[0],P=i[4],I=i[8],S=i[12],w=i[1],D=i[5],X=i[9],G=i[13],J=i[2],ne=i[6],$=i[10],le=i[14],q=i[3],fe=i[7],Te=i[11],Ae=i[15];return s[0]=o*A+a*w+c*J+l*q,s[4]=o*P+a*D+c*ne+l*fe,s[8]=o*I+a*X+c*$+l*Te,s[12]=o*S+a*G+c*le+l*Ae,s[1]=h*A+u*w+d*J+f*q,s[5]=h*P+u*D+d*ne+f*fe,s[9]=h*I+u*X+d*$+f*Te,s[13]=h*S+u*G+d*le+f*Ae,s[2]=g*A+x*w+m*J+p*q,s[6]=g*P+x*D+m*ne+p*fe,s[10]=g*I+x*X+m*$+p*Te,s[14]=g*S+x*G+m*le+p*Ae,s[3]=y*A+v*w+_*J+C*q,s[7]=y*P+v*D+_*ne+C*fe,s[11]=y*I+v*X+_*$+C*Te,s[15]=y*S+v*G+_*le+C*Ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*c*u-i*l*u-s*a*d+n*l*d+i*a*f-n*c*f)+x*(+t*c*f-t*l*d+s*o*d-i*o*f+i*l*h-s*c*h)+m*(+t*l*u-t*a*f-s*o*u+n*o*f+s*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=u*m*l-x*d*l+x*c*f-a*m*f-u*c*p+a*d*p,v=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,_=h*x*l-g*u*l+g*a*f-o*x*f-h*a*p+o*u*p,C=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,A=t*y+n*v+i*_+s*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/A;return e[0]=y*P,e[1]=(x*d*s-u*m*s-x*i*f+n*m*f+u*i*p-n*d*p)*P,e[2]=(a*m*s-x*c*s+x*i*l-n*m*l-a*i*p+n*c*p)*P,e[3]=(u*c*s-a*d*s-u*i*l+n*d*l+a*i*f-n*c*f)*P,e[4]=v*P,e[5]=(h*m*s-g*d*s+g*i*f-t*m*f-h*i*p+t*d*p)*P,e[6]=(g*c*s-o*m*s-g*i*l+t*m*l+o*i*p-t*c*p)*P,e[7]=(o*d*s-h*c*s+h*i*l-t*d*l-o*i*f+t*c*f)*P,e[8]=_*P,e[9]=(g*u*s-h*x*s-g*n*f+t*x*f+h*n*p-t*u*p)*P,e[10]=(o*x*s-g*a*s+g*n*l-t*x*l-o*n*p+t*a*p)*P,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*f-t*a*f)*P,e[12]=C*P,e[13]=(h*x*i-g*u*i+g*n*d-t*x*d-h*n*m+t*u*m)*P,e[14]=(g*a*i-o*x*i-g*n*c+t*x*c+o*n*m-t*a*m)*P,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*P,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,g=s*u,x=o*h,m=o*u,p=a*u,y=c*l,v=c*h,_=c*u,C=n.x,A=n.y,P=n.z;return i[0]=(1-(x+p))*C,i[1]=(f+_)*C,i[2]=(g-v)*C,i[3]=0,i[4]=(f-_)*A,i[5]=(1-(d+p))*A,i[6]=(m+y)*A,i[7]=0,i[8]=(g+v)*P,i[9]=(m-y)*P,i[10]=(1-(d+x))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=_s.set(i[0],i[1],i[2]).length();const o=_s.set(i[4],i[5],i[6]).length(),a=_s.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],On.copy(this);const l=1/s,h=1/o,u=1/a;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,t.setFromRotationMatrix(On),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=wi){const c=this.elements,l=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(a===wi)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===$o)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=wi){const c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-s),d=(t+e)*l,f=(n+i)*h;let g,x;if(a===wi)g=(o+s)*u,x=-2*u;else if(a===$o)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const _s=new E,On=new lt,xp=new E(0,0,0),_p=new E(1,1,1),Ni=new E,io=new E,Rn=new E,oh=new lt,ah=new Xn;class ti{constructor(e=0,t=0,n=0,i=ti.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ah.setFromEuler(this),this.setFromQuaternion(ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ti.DEFAULT_ORDER="XYZ";class bl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let vp=0;const ch=new E,vs=new Xn,fi=new lt,so=new E,dr=new E,yp=new E,Mp=new Xn,lh=new E(1,0,0),hh=new E(0,1,0),uh=new E(0,0,1),dh={type:"added"},wp={type:"removed"},ys={type:"childadded",child:null},wa={type:"childremoved",child:null};class Vt extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new E,t=new ti,n=new Xn,i=new E(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lt},normalMatrix:{value:new gt}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(lh,e)}rotateY(e){return this.rotateOnAxis(hh,e)}rotateZ(e){return this.rotateOnAxis(uh,e)}translateOnAxis(e,t){return ch.copy(e).applyQuaternion(this.quaternion),this.position.add(ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lh,e)}translateY(e){return this.translateOnAxis(hh,e)}translateZ(e){return this.translateOnAxis(uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?so.copy(e):so.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(dr,so,this.up):fi.lookAt(so,dr,this.up),this.quaternion.setFromRotationMatrix(fi),i&&(fi.extractRotation(i.matrixWorld),vs.setFromRotationMatrix(fi),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dh),ys.child=e,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wp),wa.child=e,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dh),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e,yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Vt.DEFAULT_UP=new E(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const kn=new E,pi=new E,ba=new E,mi=new E,Ms=new E,ws=new E,fh=new E,Sa=new E,Ta=new E,Ea=new E,Aa=new Dt,Ra=new Dt,Ca=new Dt;class Dn{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),kn.subVectors(e,t),i.cross(kn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){kn.subVectors(i,t),pi.subVectors(n,t),ba.subVectors(e,t);const o=kn.dot(kn),a=kn.dot(pi),c=kn.dot(ba),l=pi.dot(pi),h=pi.dot(ba),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,i,s,o,a,c){return this.getBarycoord(e,t,n,i,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,mi.x),c.addScaledVector(o,mi.y),c.addScaledVector(a,mi.z),c)}static getInterpolatedAttribute(e,t,n,i,s,o){return Aa.setScalar(0),Ra.setScalar(0),Ca.setScalar(0),Aa.fromBufferAttribute(e,t),Ra.fromBufferAttribute(e,n),Ca.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Aa,s.x),o.addScaledVector(Ra,s.y),o.addScaledVector(Ca,s.z),o}static isFrontFacing(e,t,n,i){return kn.subVectors(n,t),pi.subVectors(e,t),kn.cross(pi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),kn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Dn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let o,a;Ms.subVectors(i,n),ws.subVectors(s,n),Sa.subVectors(e,n);const c=Ms.dot(Sa),l=ws.dot(Sa);if(c<=0&&l<=0)return t.copy(n);Ta.subVectors(e,i);const h=Ms.dot(Ta),u=ws.dot(Ta);if(h>=0&&u<=h)return t.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ms,o);Ea.subVectors(e,s);const f=Ms.dot(Ea),g=ws.dot(Ea);if(g>=0&&f<=g)return t.copy(s);const x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ws,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return fh.subVectors(s,i),a=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(fh,a);const p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Ms,o).addScaledVector(ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Pa(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Ue{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=bt.workingColorSpace){if(e=Ml(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Pa(o,s,e+1/3),this.g=Pa(o,s,e),this.b=Pa(o,s,e-1/3)}return bt.toWorkingColorSpace(this,i),this}setStyle(e,t=Lt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const n=hd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return bt.fromWorkingColorSpace(un.copy(this),e),Math.round(_t(un.r*255,0,255))*65536+Math.round(_t(un.g*255,0,255))*256+Math.round(_t(un.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.fromWorkingColorSpace(un.copy(this),t);const n=un.r,i=un.g,s=un.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.fromWorkingColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Lt){bt.fromWorkingColorSpace(un.copy(this),e);const t=un.r,n=un.g,i=un.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(ro);const n=Ar(Ui.h,ro.h,t),i=Ar(Ui.s,ro.s,t),s=Ar(Ui.l,ro.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new Ue;Ue.NAMES=hd;let bp=0;class qn extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=zs,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=oc,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rc&&(n.blendSrc=this.blendSrc),this.blendDst!==oc&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ge extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const jt=new E,oo=new Q;let Sp=0;class Ht{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gc,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=kt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),i=kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),i=kt(i,this.array),s=kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gc&&(e.usage=this.usage),e}}class ud extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class dd extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ft extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Tp=0;const In=new lt,Ia=new Vt,bs=new E,Cn=new ni,fr=new ni,nn=new E;class Ct extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cd(e)?dd:ud)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new gt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return Ia.lookAt(e),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Cn.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){const n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Cn.min,fr.min),Cn.expandByPoint(nn),nn.addVectors(Cn.max,fr.max),Cn.expandByPoint(nn)):(Cn.expandByPoint(fr.min),Cn.expandByPoint(fr.max))}Cn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)nn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(nn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)nn.fromBufferAttribute(a,l),c&&(bs.fromBufferAttribute(e,l),nn.add(bs)),i=Math.max(i,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new E,c[I]=new E;const l=new E,h=new E,u=new E,d=new Q,f=new Q,g=new Q,x=new E,m=new E;function p(I,S,w){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),d.fromBufferAttribute(s,I),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,w),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),a[I].add(x),a[S].add(x),a[w].add(x),c[I].add(m),c[S].add(m),c[w].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,S=y.length;I<S;++I){const w=y[I],D=w.start,X=w.count;for(let G=D,J=D+X;G<J;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const v=new E,_=new E,C=new E,A=new E;function P(I){C.fromBufferAttribute(i,I),A.copy(C);const S=a[I];v.copy(S),v.sub(C.multiplyScalar(C.dot(S))).normalize(),_.crossVectors(A,S);const D=_.dot(c[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,D)}for(let I=0,S=y.length;I<S;++I){const w=y[I],D=w.start,X=w.count;for(let G=D,J=D+X;G<J;G+=3)P(e.getX(G+0)),P(e.getX(G+1)),P(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new E,s=new E,o=new E,a=new E,c=new E,l=new E,h=new E,u=new E;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Ht(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ph=new lt,$i=new Xr,ao=new ii,mh=new E,co=new E,lo=new E,ho=new E,La=new E,uo=new E,gh=new E,fo=new E;class L extends Vt{constructor(e=new Ct,t=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(s&&a){uo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(La.fromBufferAttribute(u,e),o?uo.addScaledVector(La,h):uo.addScaledVector(La.sub(t),h))}t.add(uo)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),$i.copy(e.ray).recast(e.near),!(ao.containsPoint($i.origin)===!1&&($i.intersectSphere(ao,mh)===null||$i.origin.distanceToSquared(mh)>(e.far-e.near)**2))&&(ph.copy(s).invert(),$i.copy(e.ray).applyMatrix4(ph),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,n){let i;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,C=v;_<C;_+=3){const A=a.getX(_),P=a.getX(_+1),I=a.getX(_+2);i=po(this,p,e,n,l,h,u,A,P,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);i=po(this,o,e,n,l,h,u,y,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,C=v;_<C;_+=3){const A=_,P=_+1,I=_+2;i=po(this,p,e,n,l,h,u,A,P,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=m,v=m+1,_=m+2;i=po(this,o,e,n,l,h,u,y,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Ep(r,e,t,n,i,s,o,a){let c;if(e.side===gn?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,e.side===ei,a),c===null)return null;fo.copy(a),fo.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(fo);return l<t.near||l>t.far?null:{distance:l,point:fo.clone(),object:r}}function po(r,e,t,n,i,s,o,a,c,l){r.getVertexPosition(a,co),r.getVertexPosition(c,lo),r.getVertexPosition(l,ho);const h=Ep(r,e,t,n,co,lo,ho,gh);if(h){const u=new E;Dn.getBarycoord(gh,co,lo,ho,u),i&&(h.uv=Dn.getInterpolatedAttribute(i,a,c,l,u,new Q)),s&&(h.uv1=Dn.getInterpolatedAttribute(s,a,c,l,u,new Q)),o&&(h.normal=Dn.getInterpolatedAttribute(o,a,c,l,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new E,materialIndex:0};Dn.getNormal(co,lo,ho,d.normal),h.face=d,h.barycoord=u}return h}class Le extends Ct{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function g(x,m,p,y,v,_,C,A,P,I,S){const w=_/P,D=C/I,X=_/2,G=C/2,J=A/2,ne=P+1,$=I+1;let le=0,q=0;const fe=new E;for(let Te=0;Te<$;Te++){const Ae=Te*D-G;for(let Je=0;Je<ne;Je++){const nt=Je*w-X;fe[x]=nt*y,fe[m]=Ae*v,fe[p]=J,l.push(fe.x,fe.y,fe.z),fe[x]=0,fe[m]=0,fe[p]=A>0?1:-1,h.push(fe.x,fe.y,fe.z),u.push(Je/P),u.push(1-Te/I),le+=1}}for(let Te=0;Te<I;Te++)for(let Ae=0;Ae<P;Ae++){const Je=d+Ae+ne*Te,nt=d+Ae+ne*(Te+1),oe=d+(Ae+1)+ne*(Te+1),me=d+(Ae+1)+ne*Te;c.push(Je,nt,me),c.push(nt,oe,me),q+=6}a.addGroup(f,q,S),f+=q,d+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Le(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ks(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function vn(r){const e={};for(let t=0;t<r.length;t++){const n=Ks(r[t]);for(const i in n)e[i]=n[i]}return e}function Ap(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function fd(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}const Fr={clone:Ks,merge:vn};var Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rn extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=Ap(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class pd extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=wi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fi=new E,xh=new Q,_h=new Q;class Mn extends pd{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,xh,_h),t.subVectors(_h,xh)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Er*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ss=-90,Ts=1;class Pp extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Mn(Ss,Ts,e,t);i.layers=this.layers,this.add(i);const s=new Mn(Ss,Ts,e,t);s.layers=this.layers,this.add(s);const o=new Mn(Ss,Ts,e,t);o.layers=this.layers,this.add(o);const a=new Mn(Ss,Ts,e,t);a.layers=this.layers,this.add(a);const c=new Mn(Ss,Ts,e,t);c.layers=this.layers,this.add(c);const l=new Mn(Ss,Ts,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===wi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$o)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class md extends Jt{constructor(e,t,n,i,s,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Xs,super(e,t,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ip extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new md(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Pn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Le(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Si});s.uniforms.tEquirect.value=t;const o=new L(i,s),a=t.minFilter;return t.minFilter===Mi&&(t.minFilter=Pn),new Pp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}}class qe extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lp={type:"move"};class Da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lp)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Sl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new Sl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Dp extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class gd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gc,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const _n=new E;class Br{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=kt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),i=kt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),i=kt(i,this.array),s=kt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Br(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Qn extends qn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Es;const pr=new E,As=new E,Rs=new E,Cs=new Q,mr=new Q,xd=new lt,mo=new E,gr=new E,go=new E,vh=new Q,Na=new Q,yh=new Q;class bi extends Vt{constructor(e=new Qn){if(super(),this.isSprite=!0,this.type="Sprite",Es===void 0){Es=new Ct;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gd(t,5);Es.setIndex([0,1,2,0,2,3]),Es.setAttribute("position",new Br(n,3,0,!1)),Es.setAttribute("uv",new Br(n,2,3,!1))}this.geometry=Es,this.material=e,this.center=new Q(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),As.setFromMatrixScale(this.matrixWorld),xd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&As.multiplyScalar(-Rs.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;xo(mo.set(-.5,-.5,0),Rs,o,As,i,s),xo(gr.set(.5,-.5,0),Rs,o,As,i,s),xo(go.set(.5,.5,0),Rs,o,As,i,s),vh.set(0,0),Na.set(1,0),yh.set(1,1);let a=e.ray.intersectTriangle(mo,gr,go,!1,pr);if(a===null&&(xo(gr.set(-.5,.5,0),Rs,o,As,i,s),Na.set(0,1),a=e.ray.intersectTriangle(mo,go,gr,!1,pr),a===null))return;const c=e.ray.origin.distanceTo(pr);c<e.near||c>e.far||t.push({distance:c,point:pr.clone(),uv:Dn.getInterpolation(pr,mo,gr,go,vh,Na,yh,new Q),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function xo(r,e,t,n,i,s){Cs.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(mr.x=s*Cs.x-i*Cs.y,mr.y=i*Cs.x+s*Cs.y):mr.copy(Cs),r.copy(e),r.x+=mr.x,r.y+=mr.y,r.applyMatrix4(xd)}const Mh=new E,wh=new Dt,bh=new Dt,Np=new E,Sh=new lt,_o=new E,Ua=new ii,Th=new lt,Fa=new Xr;class Up extends L{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jl,this.bindMatrix=new lt,this.bindMatrixInverse=new lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ni),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_o),this.boundingBox.expandByPoint(_o)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_o),this.boundingSphere.expandByPoint(_o)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(i),e.ray.intersectsSphere(Ua)!==!1&&(Th.copy(i).invert(),Fa.copy(e.ray).applyMatrix4(Th),!(this.boundingBox!==null&&Fa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Fa)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Dt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Jl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;wh.fromBufferAttribute(i.attributes.skinIndex,e),bh.fromBufferAttribute(i.attributes.skinWeight,e),Mh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=bh.getComponent(s);if(o!==0){const a=wh.getComponent(s);Sh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Np.copy(Mh).applyMatrix4(Sh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class _d extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class vd extends Jt{constructor(e=null,t=1,n=1,i,s,o,a,c,l=wn,h=wn,u,d){super(null,o,a,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Eh=new lt,Fp=new lt;class Tl{constructor(e=[],t=[]){this.uuid=Un(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new lt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new lt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:Fp;Eh.multiplyMatrices(a,t[s]),Eh.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Tl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new vd(t,e,e,Nn,Gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new _d),this.bones.push(o),this.boneInverses.push(new lt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Wc extends Ht{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ps=new lt,Ah=new lt,vo=[],Rh=new ni,Bp=new lt,xr=new L,_r=new ii;class Op extends L{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Bp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),Rh.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(Rh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),_r.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(_r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),e.ray.intersectsSphere(_r)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ps),Ah.multiplyMatrices(n,Ps),xr.matrixWorld=Ah,xr.raycast(e,vo);for(let o=0,a=vo.length;o<a;o++){const c=vo[o];c.instanceId=s,c.object=this,t.push(c)}vo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vd(new Float32Array(i*this.count),i,this.count,gl,Gn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ba=new E,kp=new E,zp=new gt;class Oi{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Ba.subVectors(n,t).cross(kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ba),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||zp.getNormalMatrix(e),i=this.coplanarPoint(Ba).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ji=new ii,yo=new E;class El{constructor(e=new Oi,t=new Oi,n=new Oi,i=new Oi,s=new Oi,o=new Oi){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wi){const n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],x=i[10],m=i[11],p=i[12],y=i[13],v=i[14],_=i[15];if(n[0].setComponents(c-s,d-l,m-f,_-p).normalize(),n[1].setComponents(c+s,d+l,m+f,_+p).normalize(),n[2].setComponents(c+o,d+h,m+g,_+y).normalize(),n[3].setComponents(c-o,d-h,m-g,_-y).normalize(),n[4].setComponents(c-a,d-u,m-x,_-v).normalize(),t===wi)n[5].setComponents(c+a,d+u,m+x,_+v).normalize();else if(t===$o)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(yo.x=i.normal.x>0?e.max.x:e.min.x,yo.y=i.normal.y>0?e.max.y:e.min.y,yo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(yo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Al extends qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const jo=new E,Ko=new E,Ch=new lt,vr=new Xr,Mo=new ii,Oa=new E,Ph=new E;class sa extends Vt{constructor(e=new Ct,t=new Al){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)jo.fromBufferAttribute(t,i-1),Ko.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=jo.distanceTo(Ko);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(i),Mo.radius+=s,e.ray.intersectsSphere(Mo)===!1)return;Ch.copy(i).invert(),vr.copy(e.ray).applyMatrix4(Ch);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){const p=h.getX(x),y=h.getX(x+1),v=wo(this,e,vr,c,p,y,x);v&&t.push(v)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(f),p=wo(this,e,vr,c,x,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){const p=wo(this,e,vr,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=wo(this,e,vr,c,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function wo(r,e,t,n,i,s,o){const a=r.geometry.attributes.position;if(jo.fromBufferAttribute(a,i),Ko.fromBufferAttribute(a,s),t.distanceSqToSegment(jo,Ko,Oa,Ph)>n)return;Oa.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Oa);if(!(l<e.near||l>e.far))return{distance:l,point:Ph.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const Ih=new E,Lh=new E;class Hp extends sa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Ih.fromBufferAttribute(t,i),Lh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ih.distanceTo(Lh);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Vp extends sa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Zn extends qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Dh=new lt,Xc=new Xr,bo=new ii,So=new E;class vi extends Vt{constructor(e=new Ct,t=new Zn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(i),bo.radius+=s,e.ray.intersectsSphere(bo)===!1)return;Dh.copy(i).invert(),Xc.copy(e.ray).applyMatrix4(Dh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,x=f;g<x;g++){const m=l.getX(g);So.fromBufferAttribute(u,m),Nh(So,m,c,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)So.fromBufferAttribute(u,g),Nh(So,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Nh(r,e,t,n,i,s,o){const a=Xc.distanceSqToPoint(r);if(a<t){const c=new E;Xc.closestPointToPoint(r,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Yt extends Jt{constructor(e,t,n,i,s,o,a,c,l){super(e,t,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yd extends Jt{constructor(e,t,n,i,s,o,a,c,l,h=Hs){if(h!==Hs&&h!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Hs&&(n=os),n===void 0&&h===$s&&(n=Ys),super(null,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:wn,this.minFilter=c!==void 0?c:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),c=t||(o.isVector2?new Q:new E);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new E,i=[],s=[],o=[],a=new E,c=new lt;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new E)}s[0]=new E,o[0]=new E;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(_t(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(_t(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Rl extends si{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Q){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Gp extends Rl{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Cl(){let r=0,e=0,t=0,n=0;function i(s,o,a,c){r=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){i(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return r+e*s+t*o+n*a}}}const To=new E,ka=new Cl,za=new Cl,Ha=new Cl;class is extends si{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new E){const n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%s]:(To.subVectors(i[0],i[1]).add(i[0]),l=To);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(To.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=To),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ka.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),za.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),Ha.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ka.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),za.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ha.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(ka.calc(c),za.calc(c),Ha.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new E().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Uh(r,e,t,n,i){const s=(n-e)*.5,o=(i-t)*.5,a=r*r,c=r*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*r+t}function Wp(r,e){const t=1-r;return t*t*e}function Xp(r,e){return 2*(1-r)*r*e}function qp(r,e){return r*r*e}function Rr(r,e,t,n){return Wp(r,e)+Xp(r,t)+qp(r,n)}function Yp(r,e){const t=1-r;return t*t*t*e}function $p(r,e){const t=1-r;return 3*t*t*r*e}function jp(r,e){return 3*(1-r)*r*r*e}function Kp(r,e){return r*r*r*e}function Cr(r,e,t,n,i){return Yp(r,e)+$p(r,t)+jp(r,n)+Kp(r,i)}class Md extends si{constructor(e=new Q,t=new Q,n=new Q,i=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Q){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Cr(e,i.x,s.x,o.x,a.x),Cr(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Zp extends si{constructor(e=new E,t=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new E){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Cr(e,i.x,s.x,o.x,a.x),Cr(e,i.y,s.y,o.y,a.y),Cr(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class wd extends si{constructor(e=new Q,t=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Q){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pl extends si{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bd extends si{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Rr(e,i.x,s.x,o.x),Rr(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sd extends si{constructor(e=new E,t=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new E){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Rr(e,i.x,s.x,o.x),Rr(e,i.y,s.y,o.y),Rr(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Td extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Q){const n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Uh(a,c.x,l.x,h.x,u.x),Uh(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Q().fromArray(i))}return this}}var Zo=Object.freeze({__proto__:null,ArcCurve:Gp,CatmullRomCurve3:is,CubicBezierCurve:Md,CubicBezierCurve3:Zp,EllipseCurve:Rl,LineCurve:wd,LineCurve3:Pl,QuadraticBezierCurve:bd,QuadraticBezierCurve3:Sd,SplineCurve:Td});class Jp extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Zo[i.type]().fromJSON(i))}return this}}class qc extends Jp{constructor(e){super(),this.type="Path",this.currentPoint=new Q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new wd(this.currentPoint.clone(),new Q(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new bd(this.currentPoint.clone(),new Q(e,t),new Q(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){const a=new Md(this.currentPoint.clone(),new Q(e,t),new Q(n,i),new Q(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Td(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,o,a,c),this}absellipse(e,t,n,i,s,o,a,c){const l=new Rl(e,t,n,i,s,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class qr extends Ct{constructor(e=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=_t(i,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],h=1/t,u=new E,d=new Q,f=new E,g=new E,x=new E;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=t;y++){const v=n+y*h*i,_=Math.sin(v),C=Math.cos(v);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*_,u.y=e[A].y,u.z=e[A].x*C,o.push(u.x,u.y,u.z),d.x=y/t,d.y=A/(e.length-1),a.push(d.x,d.y);const P=c[3*A+0]*_,I=c[3*A+1],S=c[3*A+0]*C;l.push(P,I,S)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){const _=v+y*e.length,C=_,A=_+e.length,P=_+e.length+1,I=_+1;s.push(C,A,I),s.push(P,I,A)}this.setIndex(s),this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qr(e.points,e.segments,e.phiStart,e.phiLength)}}class yi extends qr{constructor(e=1,t=1,n=4,i=8){const s=new qc;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new yi(e.radius,e.length,e.capSegments,e.radialSegments)}}class Or extends Ct{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],o=[],a=[],c=[],l=new E,h=new Q;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Or(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ye extends Ct{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const x=[],m=n/2;let p=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(f,2));function y(){const _=new E,C=new E;let A=0;const P=(t-e)/n;for(let I=0;I<=s;I++){const S=[],w=I/s,D=w*(t-e)+e;for(let X=0;X<=i;X++){const G=X/i,J=G*c+a,ne=Math.sin(J),$=Math.cos(J);C.x=D*ne,C.y=-w*n+m,C.z=D*$,u.push(C.x,C.y,C.z),_.set(ne,P,$).normalize(),d.push(_.x,_.y,_.z),f.push(G,1-w),S.push(g++)}x.push(S)}for(let I=0;I<i;I++)for(let S=0;S<s;S++){const w=x[S][I],D=x[S+1][I],X=x[S+1][I+1],G=x[S][I+1];(e>0||S!==0)&&(h.push(w,D,G),A+=3),(t>0||S!==s-1)&&(h.push(D,X,G),A+=3)}l.addGroup(p,A,0),p+=A}function v(_){const C=g,A=new Q,P=new E;let I=0;const S=_===!0?e:t,w=_===!0?1:-1;for(let X=1;X<=i;X++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;const D=g;for(let X=0;X<=i;X++){const J=X/i*c+a,ne=Math.cos(J),$=Math.sin(J);P.x=S*$,P.y=m*w,P.z=S*ne,u.push(P.x,P.y,P.z),d.push(0,w,0),A.x=ne*.5+.5,A.y=$*.5*w+.5,f.push(A.x,A.y),g++}for(let X=0;X<i;X++){const G=C+X,J=D+X;_===!0?h.push(J,J+1,G):h.push(J+1,J,G),I+=3}l.addGroup(p,I,_===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ye(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vn extends Ye{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Vn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Yr extends Ct{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(s.slice(),3)),this.setAttribute("uv",new ft(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const v=new E,_=new E,C=new E;for(let A=0;A<t.length;A+=3)f(t[A+0],v),f(t[A+1],_),f(t[A+2],C),c(v,_,C,y)}function c(y,v,_,C){const A=C+1,P=[];for(let I=0;I<=A;I++){P[I]=[];const S=y.clone().lerp(_,I/A),w=v.clone().lerp(_,I/A),D=A-I;for(let X=0;X<=D;X++)X===0&&I===A?P[I][X]=S:P[I][X]=S.clone().lerp(w,X/D)}for(let I=0;I<A;I++)for(let S=0;S<2*(A-I)-1;S++){const w=Math.floor(S/2);S%2===0?(d(P[I][w+1]),d(P[I+1][w]),d(P[I][w])):(d(P[I][w+1]),d(P[I+1][w+1]),d(P[I+1][w]))}}function l(y){const v=new E;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(y),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function h(){const y=new E;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];const _=m(y)/2/Math.PI+.5,C=p(y)/Math.PI+.5;o.push(_,1-C)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const v=o[y+0],_=o[y+2],C=o[y+4],A=Math.max(v,_,C),P=Math.min(v,_,C);A>.9&&P<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,v){const _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){const y=new E,v=new E,_=new E,C=new E,A=new Q,P=new Q,I=new Q;for(let S=0,w=0;S<s.length;S+=9,w+=6){y.set(s[S+0],s[S+1],s[S+2]),v.set(s[S+3],s[S+4],s[S+5]),_.set(s[S+6],s[S+7],s[S+8]),A.set(o[w+0],o[w+1]),P.set(o[w+2],o[w+3]),I.set(o[w+4],o[w+5]),C.copy(y).add(v).add(_).divideScalar(3);const D=m(C);x(A,w+0,y,D),x(P,w+2,v,D),x(I,w+4,_,D)}}function x(y,v,_,C){C<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yr(e.vertices,e.indices,e.radius,e.details)}}class ra extends Yr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ra(e.radius,e.detail)}}class oa extends qc{constructor(e){super(e),this.uuid=Un(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new qc().fromJSON(i))}return this}}class Qp{static triangulate(e,t,n=2){const i=t&&t.length,s=i?t[0]*n:e.length;let o=Ed(e,0,s,n,!0);const a=[];if(!o||o.next===o.prev)return a;let c,l,h,u,d,f,g;if(i&&(o=sm(e,t,o,n)),e.length>80*n){c=h=e[0],l=u=e[1];for(let x=n;x<s;x+=n)d=e[x],f=e[x+1],d<c&&(c=d),f<l&&(l=f),d>h&&(h=d),f>u&&(u=f);g=Math.max(h-c,u-l),g=g!==0?32767/g:0}return kr(o,a,n,c,l,g,0),a}}function Ed(r,e,t,n,i){let s,o;if(i===mm(r,e,t,n)>0)for(s=e;s<t;s+=n)o=Fh(s,r[s],r[s+1],o);else for(s=t-n;s>=e;s-=n)o=Fh(s,r[s],r[s+1],o);return o&&aa(o,o.next)&&(Hr(o),o=o.next),o}function as(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(aa(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Hr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function kr(r,e,t,n,i,s,o){if(!r)return;!o&&s&&lm(r,n,i,s);let a=r,c,l;for(;r.prev!==r.next;){if(c=r.prev,l=r.next,s?tm(r,n,i,s):em(r)){e.push(c.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Hr(r),r=l.next,a=l.next;continue}if(r=l,r===a){o?o===1?(r=nm(as(r),e,t),kr(r,e,t,n,i,s,2)):o===2&&im(r,e,t,n,i,s):kr(as(r),e,t,n,i,s,1);break}}}function em(r){const e=r.prev,t=r,n=r.next;if(Gt(e,t,n)>=0)return!1;const i=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=i<s?i<o?i:o:s<o?s:o,u=a<c?a<l?a:l:c<l?c:l,d=i>s?i>o?i:o:s>o?s:o,f=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Fs(i,a,s,c,o,l,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tm(r,e,t,n){const i=r.prev,s=r,o=r.next;if(Gt(i,s,o)>=0)return!1;const a=i.x,c=s.x,l=o.x,h=i.y,u=s.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=Yc(f,g,e,t,n),y=Yc(x,m,e,t,n);let v=r.prevZ,_=r.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Fs(a,h,c,u,l,d,v.x,v.y)&&Gt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Fs(a,h,c,u,l,d,_.x,_.y)&&Gt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Fs(a,h,c,u,l,d,v.x,v.y)&&Gt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Fs(a,h,c,u,l,d,_.x,_.y)&&Gt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function nm(r,e,t){let n=r;do{const i=n.prev,s=n.next.next;!aa(i,s)&&Ad(i,n,n.next,s)&&zr(i,s)&&zr(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Hr(n),Hr(n.next),n=r=s),n=n.next}while(n!==r);return as(n)}function im(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dm(o,a)){let c=Rd(o,a);o=as(o,o.next),c=as(c,c.next),kr(o,e,t,n,i,s,0),kr(c,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function sm(r,e,t,n){const i=[];let s,o,a,c,l;for(s=0,o=e.length;s<o;s++)a=e[s]*n,c=s<o-1?e[s+1]*n:r.length,l=Ed(r,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(um(l));for(i.sort(rm),s=0;s<i.length;s++)t=om(i[s],t);return t}function rm(r,e){return r.x-e.x}function om(r,e){const t=am(r,e);if(!t)return e;const n=Rd(t,r);return as(n,n.next),as(t,t.next)}function am(r,e){let t=e,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=s&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===s))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,u;t=i;do s>=t.x&&t.x>=c&&s!==t.x&&Fs(o<l?s:n,o,c,l,o<l?n:s,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(s-t.x),zr(t,r)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&cm(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function cm(r,e){return Gt(r.prev,r,e.prev)<0&&Gt(e.next,r,r.next)<0}function lm(r,e,t,n){let i=r;do i.z===0&&(i.z=Yc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,hm(i)}function hm(r){let e,t,n,i,s,o,a,c,l=1;do{for(t=r,r=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;t=n}s.nextZ=null,l*=2}while(o>1);return r}function Yc(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function um(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Fs(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function dm(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!fm(r,e)&&(zr(r,e)&&zr(e,r)&&pm(r,e)&&(Gt(r.prev,r,e.prev)||Gt(r,e.prev,e))||aa(r,e)&&Gt(r.prev,r,r.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function aa(r,e){return r.x===e.x&&r.y===e.y}function Ad(r,e,t,n){const i=Ao(Gt(r,e,t)),s=Ao(Gt(r,e,n)),o=Ao(Gt(t,n,r)),a=Ao(Gt(t,n,e));return!!(i!==s&&o!==a||i===0&&Eo(r,t,e)||s===0&&Eo(r,n,e)||o===0&&Eo(t,r,n)||a===0&&Eo(t,e,n))}function Eo(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Ao(r){return r>0?1:r<0?-1:0}function fm(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Ad(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function zr(r,e){return Gt(r.prev,r,r.next)<0?Gt(r,e,r.next)>=0&&Gt(r,r.prev,e)>=0:Gt(r,e,r.prev)<0||Gt(r,r.next,e)<0}function pm(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Rd(r,e){const t=new $c(r.i,r.x,r.y),n=new $c(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Fh(r,e,t,n){const i=new $c(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Hr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function $c(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mm(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class Pr{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return Pr.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];Bh(e),Oh(n,e);let o=e.length;t.forEach(Bh);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Oh(n,t[c]);const a=Qp.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Bh(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Oh(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class $r extends Ct{constructor(e=new oa([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],s=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new ft(i,3)),this.setAttribute("uv",new ft(s,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:gm;let v,_=!1,C,A,P,I;p&&(v=p.getSpacedPoints(h),_=!0,d=!1,C=p.computeFrenetFrames(h,!1),A=new E,P=new E,I=new E),d||(m=0,f=0,g=0,x=0);const S=a.extractPoints(l);let w=S.shape;const D=S.holes;if(!Pr.isClockWise(w)){w=w.reverse();for(let W=0,K=D.length;W<K;W++){const T=D[W];Pr.isClockWise(T)&&(D[W]=T.reverse())}}const G=Pr.triangulateShape(w,D),J=w;for(let W=0,K=D.length;W<K;W++){const T=D[W];w=w.concat(T)}function ne(W,K,T){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(K,T)}const $=w.length,le=G.length;function q(W,K,T){let _e,re,Me;const de=W.x-K.x,We=W.y-K.y,be=T.x-W.x,R=T.y-W.y,b=de*de+We*We,V=de*R-We*be;if(Math.abs(V)>Number.EPSILON){const ee=Math.sqrt(b),he=Math.sqrt(be*be+R*R),se=K.x-We/ee,ke=K.y+de/ee,xe=T.x-R/he,De=T.y+be/he,pt=((xe-se)*R-(De-ke)*be)/(de*R-We*be);_e=se+de*pt-W.x,re=ke+We*pt-W.y;const pe=_e*_e+re*re;if(pe<=2)return new Q(_e,re);Me=Math.sqrt(pe/2)}else{let ee=!1;de>Number.EPSILON?be>Number.EPSILON&&(ee=!0):de<-Number.EPSILON?be<-Number.EPSILON&&(ee=!0):Math.sign(We)===Math.sign(R)&&(ee=!0),ee?(_e=-We,re=de,Me=Math.sqrt(b)):(_e=de,re=We,Me=Math.sqrt(b/2))}return new Q(_e/Me,re/Me)}const fe=[];for(let W=0,K=J.length,T=K-1,_e=W+1;W<K;W++,T++,_e++)T===K&&(T=0),_e===K&&(_e=0),fe[W]=q(J[W],J[T],J[_e]);const Te=[];let Ae,Je=fe.concat();for(let W=0,K=D.length;W<K;W++){const T=D[W];Ae=[];for(let _e=0,re=T.length,Me=re-1,de=_e+1;_e<re;_e++,Me++,de++)Me===re&&(Me=0),de===re&&(de=0),Ae[_e]=q(T[_e],T[Me],T[de]);Te.push(Ae),Je=Je.concat(Ae)}for(let W=0;W<m;W++){const K=W/m,T=f*Math.cos(K*Math.PI/2),_e=g*Math.sin(K*Math.PI/2)+x;for(let re=0,Me=J.length;re<Me;re++){const de=ne(J[re],fe[re],_e);ge(de.x,de.y,-T)}for(let re=0,Me=D.length;re<Me;re++){const de=D[re];Ae=Te[re];for(let We=0,be=de.length;We<be;We++){const R=ne(de[We],Ae[We],_e);ge(R.x,R.y,-T)}}}const nt=g+x;for(let W=0;W<$;W++){const K=d?ne(w[W],Je[W],nt):w[W];_?(P.copy(C.normals[0]).multiplyScalar(K.x),A.copy(C.binormals[0]).multiplyScalar(K.y),I.copy(v[0]).add(P).add(A),ge(I.x,I.y,I.z)):ge(K.x,K.y,0)}for(let W=1;W<=h;W++)for(let K=0;K<$;K++){const T=d?ne(w[K],Je[K],nt):w[K];_?(P.copy(C.normals[W]).multiplyScalar(T.x),A.copy(C.binormals[W]).multiplyScalar(T.y),I.copy(v[W]).add(P).add(A),ge(I.x,I.y,I.z)):ge(T.x,T.y,u/h*W)}for(let W=m-1;W>=0;W--){const K=W/m,T=f*Math.cos(K*Math.PI/2),_e=g*Math.sin(K*Math.PI/2)+x;for(let re=0,Me=J.length;re<Me;re++){const de=ne(J[re],fe[re],_e);ge(de.x,de.y,u+T)}for(let re=0,Me=D.length;re<Me;re++){const de=D[re];Ae=Te[re];for(let We=0,be=de.length;We<be;We++){const R=ne(de[We],Ae[We],_e);_?ge(R.x,R.y+v[h-1].y,v[h-1].x+T):ge(R.x,R.y,u+T)}}}oe(),me();function oe(){const W=i.length/3;if(d){let K=0,T=$*K;for(let _e=0;_e<le;_e++){const re=G[_e];Be(re[2]+T,re[1]+T,re[0]+T)}K=h+m*2,T=$*K;for(let _e=0;_e<le;_e++){const re=G[_e];Be(re[0]+T,re[1]+T,re[2]+T)}}else{for(let K=0;K<le;K++){const T=G[K];Be(T[2],T[1],T[0])}for(let K=0;K<le;K++){const T=G[K];Be(T[0]+$*h,T[1]+$*h,T[2]+$*h)}}n.addGroup(W,i.length/3-W,0)}function me(){const W=i.length/3;let K=0;Re(J,K),K+=J.length;for(let T=0,_e=D.length;T<_e;T++){const re=D[T];Re(re,K),K+=re.length}n.addGroup(W,i.length/3-W,1)}function Re(W,K){let T=W.length;for(;--T>=0;){const _e=T;let re=T-1;re<0&&(re=W.length-1);for(let Me=0,de=h+m*2;Me<de;Me++){const We=$*Me,be=$*(Me+1),R=K+_e+We,b=K+re+We,V=K+re+be,ee=K+_e+be;it(R,b,V,ee)}}}function ge(W,K,T){c.push(W),c.push(K),c.push(T)}function Be(W,K,T){Oe(W),Oe(K),Oe(T);const _e=i.length/3,re=y.generateTopUV(n,i,_e-3,_e-2,_e-1);He(re[0]),He(re[1]),He(re[2])}function it(W,K,T,_e){Oe(W),Oe(K),Oe(_e),Oe(K),Oe(T),Oe(_e);const re=i.length/3,Me=y.generateSideWallUV(n,i,re-6,re-3,re-2,re-1);He(Me[0]),He(Me[1]),He(Me[3]),He(Me[1]),He(Me[2]),He(Me[3])}function Oe(W){i.push(c[W*3+0]),i.push(c[W*3+1]),i.push(c[W*3+2])}function He(W){s.push(W.x),s.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xm(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Zo[i.type]().fromJSON(i)),new $r(n,e.options)}}const gm={generateTopUV:function(r,e,t,n,i){const s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new Q(s,o),new Q(a,c),new Q(l,h)]},generateSideWallUV:function(r,e,t,n,i,s){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],x=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Q(o,1-c),new Q(l,1-u),new Q(d,1-g),new Q(x,1-p)]:[new Q(a,1-c),new Q(h,1-u),new Q(f,1-g),new Q(m,1-p)]}};function xm(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Vr extends Yr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Vr(e.radius,e.detail)}}class Il extends Yr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Il(e.radius,e.detail)}}class cn extends Ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const y=p*d-o;for(let v=0;v<l;v++){const _=v*u-s;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const v=y+l*p,_=y+l*(p+1),C=y+1+l*(p+1),A=y+1+l*p;f.push(v,_,A),f.push(_,C,A)}this.setIndex(f),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cn(e.width,e.height,e.widthSegments,e.heightSegments)}}class ss extends Ct{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let u=e;const d=(t-e)/i,f=new E,g=new Q;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<i;x++){const m=x*(n+1);for(let p=0;p<n;p++){const y=p+m,v=y,_=y+n+1,C=y+n+2,A=y+1;a.push(v,_,A),a.push(_,C,A)}}this.setIndex(a),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ss(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ct extends Ct{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new E,d=new E,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const y=[],v=p/n;let _=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let C=0;C<=t;C++){const A=C/t;u.x=-e*Math.cos(i+A*s)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(i+A*s)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+_,1-v),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const v=h[p][y+1],_=h[p][y],C=h[p+1][y],A=h[p+1][y+1];(p!==0||o>0)&&f.push(v,_,A),(p!==n-1||c<Math.PI)&&f.push(_,C,A)}this.setIndex(f),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ct(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pn extends Ct{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new E,u=new E,d=new E;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const x=g/i*s,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const x=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,y=(i+1)*f+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ri extends Ct{constructor(e=new Sd(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new E,c=new E,l=new Q;let h=new E;const u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(f,2));function x(){for(let v=0;v<t;v++)m(v);m(s===!1?t:0),y(),p()}function m(v){h=e.getPointAt(v/t,h);const _=o.normals[v],C=o.binormals[v];for(let A=0;A<=i;A++){const P=A/i*Math.PI*2,I=Math.sin(P),S=-Math.cos(P);c.x=S*_.x+I*C.x,c.y=S*_.y+I*C.y,c.z=S*_.z+I*C.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=i;_++){const C=(i+1)*(v-1)+(_-1),A=(i+1)*v+(_-1),P=(i+1)*v+_,I=(i+1)*(v-1)+_;g.push(C,A,I),g.push(A,P,I)}}function y(){for(let v=0;v<=t;v++)for(let _=0;_<=i;_++)l.x=v/t,l.y=_/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ri(new Zo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class _m extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ae extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=od,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ri extends ae{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class vm extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ym extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ro(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Mm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function wm(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function kh(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let c=0;c!==e;++c)i[o++]=r[a+c]}return i}function Cd(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}class jr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class bm extends jr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ns,endingEnd:Ns}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,o=e+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Us:s=e,a=2*t-n;break;case qo:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Us:o=e,c=2*n-t;break;case qo:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let C=0;C!==a;++C)s[C]=p*o[h+C]+y*o[l+C]+v*o[c+C]+_*o[u+C];return s}}class Pd extends jr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*h;return s}}class Sm extends jr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class oi{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ro(t,this.TimeBufferType),this.values=Ro(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ro(e.times,Array),values:Ro(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Dr:t=this.InterpolantFactoryMethodDiscrete;break;case Nr:t=this.InterpolantFactoryMethodLinear;break;case fa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return Nr;case this.InterpolantFactoryMethodSmooth:return fa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Mm(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fa,s=e.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{const u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Nr;class nr extends oi{constructor(e,t,n){super(e,t,n)}}nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Dr;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;class Id extends oi{}Id.prototype.ValueTypeName="color";class Zs extends oi{}Zs.prototype.ValueTypeName="number";class Tm extends jr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let h=l+a;l!==h;l+=4)Xn.slerpFlat(s,0,o,l-a,o,l,c);return s}}class Js extends oi{InterpolantFactoryMethodLinear(e){return new Tm(this.times,this.values,this.getValueSize(),e)}}Js.prototype.ValueTypeName="quaternion";Js.prototype.InterpolantFactoryMethodSmooth=void 0;class ir extends oi{constructor(e,t,n){super(e,t,n)}}ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Dr;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;class Qs extends oi{}Qs.prototype.ValueTypeName="vector";class jc{constructor(e="",t=-1,n=[],i=yl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Un(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Am(n[o]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(oi.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const h=wm(c);c=kh(c,1,h),l=kh(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new Zs(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,x){if(f.length!==0){const m=[],p=[];Cd(f,m,p,g),m.length!==0&&x.push(new u(d,m,p))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(const x in f){const m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){const v=d[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new Zs(".morphTargetInfluence["+x+"]",m,p))}c=f.length*o}else{const f=".bones["+t[u].name+"]";n(Qs,f+".position",d,"pos",i),n(Js,f+".quaternion",d,"rot",i),n(Qs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Em(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zs;case"vector":case"vector2":case"vector3":case"vector4":return Qs;case"color":return Id;case"quaternion":return Js;case"bool":case"boolean":return nr;case"string":return ir}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Am(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Em(r.type);if(r.times===void 0){const t=[],n=[];Cd(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const Vi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Rm{constructor(e,t,n){const i=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const Cm=new Rm;class sr{constructor(e){this.manager=e!==void 0?e:Cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}sr.DEFAULT_MATERIAL_NAME="__DEFAULT";const gi={};class Pm extends Error{constructor(e,t){super(e),this.response=t}}class Ld extends sr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Vi.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(gi[e]!==void 0){gi[e].push({onLoad:t,onProgress:n,onError:i});return}gi[e]=[],gi[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=gi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let x=0;const m=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:_})=>{if(v)p.close();else{x+=_.byteLength;const C=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let A=0,P=h.length;A<P;A++){const I=h[A];I.onProgress&&I.onProgress(C)}p.enqueue(_),y()}},v=>{p.error(v)})}}});return new Response(m)}else throw new Pm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Vi.add(e,l);const h=gi[e];delete gi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=gi[e];if(h===void 0)throw this.manager.itemError(e),l;delete gi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Im extends sr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Vi.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=Ur("img");function c(){h(),Vi.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class Ll extends sr{constructor(e){super(e)}load(e,t,n,i){const s=new Jt,o=new Im(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class ca extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Lm extends ca{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Va=new lt,zh=new E,Hh=new E;class Dl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new El,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(zh),Hh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hh),t.updateMatrixWorld(),Va.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Va),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Va)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Dm extends Dl{constructor(){super(new Mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=js*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Nm extends ca{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Dm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Vh=new lt,yr=new E,Ga=new E;class Um extends Dl{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Q(4,2),this._viewportCount=6,this._viewports=[new Dt(2,1,1,1),new Dt(0,1,1,1),new Dt(3,1,1,1),new Dt(1,1,1,1),new Dt(3,0,1,1),new Dt(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),yr.setFromMatrixPosition(e.matrixWorld),n.position.copy(yr),Ga.copy(n.position),Ga.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ga),n.updateMatrixWorld(),i.makeTranslation(-yr.x,-yr.y,-yr.z),Vh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh)}}class Jo extends ca{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Um}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class la extends pd{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Fm extends Dl{constructor(){super(new la(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dd extends ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Fm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ir{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Bm extends sr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Vi.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Vi.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Vi.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Vi.add(e,c),s.manager.itemStart(e)}}class Om extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class Nd{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Gh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Gh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Gh(){return performance.now()}class km{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,s=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Xn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){const o=this._workIndex*s;Xn.multiplyQuaternionsFlat(e,o,e,t,e,n),Xn.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){const o=1-i;for(let a=0;a!==s;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const Nl="\\[\\]\\.:\\/",zm=new RegExp("["+Nl+"]","g"),Ul="[^"+Nl+"]",Hm="[^"+Nl.replace("\\.","")+"]",Vm=/((?:WC+[\/:])*)/.source.replace("WC",Ul),Gm=/(WCOD+)?/.source.replace("WCOD",Hm),Wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ul),Xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ul),qm=new RegExp("^"+Vm+Gm+Wm+Xm+"$"),Ym=["material","materials","bones","map"];class $m{constructor(e,t,n){const i=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Nt{constructor(e,t,n){this.path=t,this.parsedPath=n||Nt.parseTrackName(t),this.node=Nt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Nt.Composite(e,t,n):new Nt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zm,"")}static parseTrackName(e){const t=qm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Ym.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=Nt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Nt.Composite=$m;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class jm{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const s=t.tracks,o=s.length,a=new Array(o),c={endingStart:Ns,endingEnd:Ns};for(let l=0;l!==o;++l){const h=s[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Pf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,s=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=s,c[1]=s+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const c=(e-s)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Lf:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case yl:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,s=this._loopCount;const o=n===If;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===Cf){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);const c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Us,i.endingEnd=Us):(e?i.endingStart=this.zeroSlopeAtStart?Us:Ns:i.endingStart=qo,t?i.endingEnd=this.zeroSlopeAtEnd?Us:Ns:i.endingEnd=qo)}_scheduleFading(e,t,n){const i=this._mixer,s=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=s,c[0]=t,a[1]=s+e,c[1]=n,this}}const Km=new Float32Array(1);class Zm extends ls{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==s;++u){const d=i[u],f=d.name;let g=h[f];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}const x=t&&t._propertyBindings[u].binding.parsedPath;g=new km(Nt.create(n,f,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,s=this._actionsByClip;let o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,o=this._actionsByClip,a=o[s],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,s=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Pd(new Float32Array(2),new Float32Array(2),1,Km),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const i=t||this._root,s=i.uuid;let o=typeof e=="string"?jc.findByName(i,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=yl),c!==void 0){const u=c.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const h=new jm(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,s),h}existingAction(e,t){const n=t||this._root,i=n.uuid,s=typeof e=="string"?jc.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,s,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const o=s.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const Wh=new lt;class Jm{constructor(e,t,n=0,i=1/0){this.ray=new Xr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new bl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wh),this}intersectObject(e,t=!0,n=[]){return Kc(e,this,n,t),n.sort(Xh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Kc(e[i],this,n,t);return n.sort(Xh),n}}function Xh(r,e){return r.distance-e.distance}function Kc(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)Kc(s[o],e,t,!0)}}function qh(r,e,t,n){const i=Qm(n);switch(t){case Qu:return r*e;case td:return r*e;case nd:return r*e*2;case gl:return r*e/i.components*i.byteLength;case xl:return r*e/i.components*i.byteLength;case id:return r*e*2/i.components*i.byteLength;case _l:return r*e*2/i.components*i.byteLength;case ed:return r*e*3/i.components*i.byteLength;case Nn:return r*e*4/i.components*i.byteLength;case vl:return r*e*4/i.components*i.byteLength;case Uo:case Fo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Bo:case Oo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case xc:case vc:return Math.max(r,16)*Math.max(e,8)/4;case gc:case _c:return Math.max(r,8)*Math.max(e,8)/2;case yc:case Mc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case wc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ko:case Bc:case Oc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case sd:case kc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case zc:case Hc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qm(r){switch(r){case Ai:case Ku:return{byteLength:1,components:1};case Lr:case Zu:case Ti:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case os:case fl:case Gn:return{byteLength:4,components:1};case Ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ul}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ul);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ud(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function e0(r){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];r.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(r.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n0=`#ifdef USE_ALPHAHASH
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
#endif`,i0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a0=`#ifdef USE_AOMAP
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
#endif`,c0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l0=`#ifdef USE_BATCHING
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
#endif`,h0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p0=`#ifdef USE_IRIDESCENCE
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
#endif`,m0=`#ifdef USE_BUMPMAP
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,S0=`#define PI 3.141592653589793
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
} // validated`,T0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,E0=`vec3 transformedNormal = objectNormal;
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
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I0="gl_FragColor = linearToOutputTexel( gl_FragColor );",L0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V0=`#ifdef USE_GRADIENTMAP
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
}`,G0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q0=`uniform bool receiveShadow;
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
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,$0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J0=`PhysicalMaterial material;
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
#endif`,Q0=`struct PhysicalMaterial {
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
}`,eg=`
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ig=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hg=`#if defined( USE_POINTS_UV )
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
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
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
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kg=`float getShadowMask() {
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
}`,zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tx=`uniform sampler2D t2D;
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ix=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`#include <common>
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
}`,ax=`#if DEPTH_PACKING == 3200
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
}`,cx=`#define DISTANCE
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
}`,lx=`#define DISTANCE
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`uniform float scale;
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
}`,fx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#define LAMBERT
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
}`,xx=`#define LAMBERT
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
}`,_x=`#define MATCAP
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
}`,vx=`#define MATCAP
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
}`,yx=`#define NORMAL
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
}`,Mx=`#define NORMAL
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
}`,wx=`#define PHONG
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
}`,bx=`#define PHONG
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
}`,Sx=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
}`,Ex=`#define TOON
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
}`,Ax=`#define TOON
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
}`,Rx=`uniform float size;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Ix=`uniform vec3 color;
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
}`,Lx=`uniform float rotation;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:t0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:s0,alphatest_fragment:r0,alphatest_pars_fragment:o0,aomap_fragment:a0,aomap_pars_fragment:c0,batching_pars_vertex:l0,batching_vertex:h0,begin_vertex:u0,beginnormal_vertex:d0,bsdfs:f0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:_0,clipping_planes_vertex:v0,color_fragment:y0,color_pars_fragment:M0,color_pars_vertex:w0,color_vertex:b0,common:S0,cube_uv_reflection_fragment:T0,defaultnormal_vertex:E0,displacementmap_pars_vertex:A0,displacementmap_vertex:R0,emissivemap_fragment:C0,emissivemap_pars_fragment:P0,colorspace_fragment:I0,colorspace_pars_fragment:L0,envmap_fragment:D0,envmap_common_pars_fragment:N0,envmap_pars_fragment:U0,envmap_pars_vertex:F0,envmap_physical_pars_fragment:Y0,envmap_vertex:B0,fog_vertex:O0,fog_pars_vertex:k0,fog_fragment:z0,fog_pars_fragment:H0,gradientmap_pars_fragment:V0,lightmap_pars_fragment:G0,lights_lambert_fragment:W0,lights_lambert_pars_fragment:X0,lights_pars_begin:q0,lights_toon_fragment:$0,lights_toon_pars_fragment:j0,lights_phong_fragment:K0,lights_phong_pars_fragment:Z0,lights_physical_fragment:J0,lights_physical_pars_fragment:Q0,lights_fragment_begin:eg,lights_fragment_maps:tg,lights_fragment_end:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:sg,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:og,map_fragment:ag,map_pars_fragment:cg,map_particle_fragment:lg,map_particle_pars_fragment:hg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:dg,morphinstance_vertex:fg,morphcolor_vertex:pg,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:xg,normal_fragment_begin:_g,normal_fragment_maps:vg,normal_pars_fragment:yg,normal_pars_vertex:Mg,normal_vertex:wg,normalmap_pars_fragment:bg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:Eg,iridescence_pars_fragment:Ag,opaque_fragment:Rg,packing:Cg,premultiplied_alpha_fragment:Pg,project_vertex:Ig,dithering_fragment:Lg,dithering_pars_fragment:Dg,roughnessmap_fragment:Ng,roughnessmap_pars_fragment:Ug,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Bg,shadowmap_vertex:Og,shadowmask_pars_fragment:kg,skinbase_vertex:zg,skinning_pars_vertex:Hg,skinning_vertex:Vg,skinnormal_vertex:Gg,specularmap_fragment:Wg,specularmap_pars_fragment:Xg,tonemapping_fragment:qg,tonemapping_pars_fragment:Yg,transmission_fragment:$g,transmission_pars_fragment:jg,uv_pars_fragment:Kg,uv_pars_vertex:Zg,uv_vertex:Jg,worldpos_vertex:Qg,background_vert:ex,background_frag:tx,backgroundCube_vert:nx,backgroundCube_frag:ix,cube_vert:sx,cube_frag:rx,depth_vert:ox,depth_frag:ax,distanceRGBA_vert:cx,distanceRGBA_frag:lx,equirect_vert:hx,equirect_frag:ux,linedashed_vert:dx,linedashed_frag:fx,meshbasic_vert:px,meshbasic_frag:mx,meshlambert_vert:gx,meshlambert_frag:xx,meshmatcap_vert:_x,meshmatcap_frag:vx,meshnormal_vert:yx,meshnormal_frag:Mx,meshphong_vert:wx,meshphong_frag:bx,meshphysical_vert:Sx,meshphysical_frag:Tx,meshtoon_vert:Ex,meshtoon_frag:Ax,points_vert:Rx,points_frag:Cx,shadow_vert:Px,shadow_frag:Ix,sprite_vert:Lx,sprite_frag:Dx},Ie={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Jn={basic:{uniforms:vn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:vn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ue(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:vn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:vn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:vn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ue(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:vn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:vn([Ie.points,Ie.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:vn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:vn([Ie.common,Ie.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:vn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:vn([Ie.sprite,Ie.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:vn([Ie.common,Ie.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:vn([Ie.lights,Ie.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Jn.physical={uniforms:vn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const Co={r:0,b:0,g:0},Ki=new ti,Nx=new lt;function Ux(r,e,t,n,i,s,o){const a=new Ue(0);let c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1;const C=g(v);C===null?p(a,c):C&&C.isColor&&(p(C,1),_=!0);const A=r.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(v,_){const C=g(_);C&&(C.isCubeTexture||C.mapping===ia)?(h===void 0&&(h=new L(new Le(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ks(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ki.copy(_.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(Ki)),h.material.toneMapped=bt.getTransfer(C.colorSpace)!==Ot,(u!==C||d!==C.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=r.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new L(new cn(2,2),new rn({name:"BackgroundMaterial",uniforms:Ks(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=bt.getTransfer(C.colorSpace)!==Ot,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=C,d=C.version,f=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(Co,fd(r)),n.buffers.color.setClear(Co.r,Co.g,Co.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:y}}function Fx(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(w,D,X,G,J){let ne=!1;const $=u(G,X,D);s!==$&&(s=$,l(s.object)),ne=f(w,G,X,J),ne&&g(w,G,X,J),J!==null&&e.update(J,r.ELEMENT_ARRAY_BUFFER),(ne||o)&&(o=!1,_(w,D,X,G),J!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function c(){return r.createVertexArray()}function l(w){return r.bindVertexArray(w)}function h(w){return r.deleteVertexArray(w)}function u(w,D,X){const G=X.wireframe===!0;let J=n[w.id];J===void 0&&(J={},n[w.id]=J);let ne=J[D.id];ne===void 0&&(ne={},J[D.id]=ne);let $=ne[G];return $===void 0&&($=d(c()),ne[G]=$),$}function d(w){const D=[],X=[],G=[];for(let J=0;J<t;J++)D[J]=0,X[J]=0,G[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:X,attributeDivisors:G,object:w,attributes:{},index:null}}function f(w,D,X,G){const J=s.attributes,ne=D.attributes;let $=0;const le=X.getAttributes();for(const q in le)if(le[q].location>=0){const Te=J[q];let Ae=ne[q];if(Ae===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(Ae=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(Ae=w.instanceColor)),Te===void 0||Te.attribute!==Ae||Ae&&Te.data!==Ae.data)return!0;$++}return s.attributesNum!==$||s.index!==G}function g(w,D,X,G){const J={},ne=D.attributes;let $=0;const le=X.getAttributes();for(const q in le)if(le[q].location>=0){let Te=ne[q];Te===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(Te=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(Te=w.instanceColor));const Ae={};Ae.attribute=Te,Te&&Te.data&&(Ae.data=Te.data),J[q]=Ae,$++}s.attributes=J,s.attributesNum=$,s.index=G}function x(){const w=s.newAttributes;for(let D=0,X=w.length;D<X;D++)w[D]=0}function m(w){p(w,0)}function p(w,D){const X=s.newAttributes,G=s.enabledAttributes,J=s.attributeDivisors;X[w]=1,G[w]===0&&(r.enableVertexAttribArray(w),G[w]=1),J[w]!==D&&(r.vertexAttribDivisor(w,D),J[w]=D)}function y(){const w=s.newAttributes,D=s.enabledAttributes;for(let X=0,G=D.length;X<G;X++)D[X]!==w[X]&&(r.disableVertexAttribArray(X),D[X]=0)}function v(w,D,X,G,J,ne,$){$===!0?r.vertexAttribIPointer(w,D,X,J,ne):r.vertexAttribPointer(w,D,X,G,J,ne)}function _(w,D,X,G){x();const J=G.attributes,ne=X.getAttributes(),$=D.defaultAttributeValues;for(const le in ne){const q=ne[le];if(q.location>=0){let fe=J[le];if(fe===void 0&&(le==="instanceMatrix"&&w.instanceMatrix&&(fe=w.instanceMatrix),le==="instanceColor"&&w.instanceColor&&(fe=w.instanceColor)),fe!==void 0){const Te=fe.normalized,Ae=fe.itemSize,Je=e.get(fe);if(Je===void 0)continue;const nt=Je.buffer,oe=Je.type,me=Je.bytesPerElement,Re=oe===r.INT||oe===r.UNSIGNED_INT||fe.gpuType===fl;if(fe.isInterleavedBufferAttribute){const ge=fe.data,Be=ge.stride,it=fe.offset;if(ge.isInstancedInterleavedBuffer){for(let Oe=0;Oe<q.locationSize;Oe++)p(q.location+Oe,ge.meshPerAttribute);w.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Oe=0;Oe<q.locationSize;Oe++)m(q.location+Oe);r.bindBuffer(r.ARRAY_BUFFER,nt);for(let Oe=0;Oe<q.locationSize;Oe++)v(q.location+Oe,Ae/q.locationSize,oe,Te,Be*me,(it+Ae/q.locationSize*Oe)*me,Re)}else{if(fe.isInstancedBufferAttribute){for(let ge=0;ge<q.locationSize;ge++)p(q.location+ge,fe.meshPerAttribute);w.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ge=0;ge<q.locationSize;ge++)m(q.location+ge);r.bindBuffer(r.ARRAY_BUFFER,nt);for(let ge=0;ge<q.locationSize;ge++)v(q.location+ge,Ae/q.locationSize,oe,Te,Ae*me,Ae/q.locationSize*ge*me,Re)}}else if($!==void 0){const Te=$[le];if(Te!==void 0)switch(Te.length){case 2:r.vertexAttrib2fv(q.location,Te);break;case 3:r.vertexAttrib3fv(q.location,Te);break;case 4:r.vertexAttrib4fv(q.location,Te);break;default:r.vertexAttrib1fv(q.location,Te)}}}}y()}function C(){I();for(const w in n){const D=n[w];for(const X in D){const G=D[X];for(const J in G)h(G[J].object),delete G[J];delete D[X]}delete n[w]}}function A(w){if(n[w.id]===void 0)return;const D=n[w.id];for(const X in D){const G=D[X];for(const J in G)h(G[J].object),delete G[J];delete D[X]}delete n[w.id]}function P(w){for(const D in n){const X=n[D];if(X[w.id]===void 0)continue;const G=X[w.id];for(const J in G)h(G[J].object),delete G[J];delete X[w.id]}}function I(){S(),o=!0,s!==i&&(s=i,l(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Bx(r,e,t){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ox(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(P){return!(P!==Nn&&n.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const I=P===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Ai&&n.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Gn&&!I)}function c(P){if(P==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:C,maxSamples:A}}function kx(r){const e=this;let t=null,n=0,i=!1,s=!1;const o=new Oi,a=new gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):l();else{const y=s?0:n,v=y*4;let _=p.clippingState||null;c.value=_,_=h(g,d,v,f);for(let C=0;C!==v;++C)_[C]=t[C];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function zx(r){let e=new WeakMap;function t(o,a){return a===pc?o.mapping=Xs:a===mc&&(o.mapping=qs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===pc||a===mc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Ip(c.height);return l.fromEquirectangularTexture(r,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Bs=4,Yh=[.125,.215,.35,.446,.526,.582],ns=20,Wa=new la,$h=new Ue;let Xa=null,qa=0,Ya=0,$a=!1;const es=(1+Math.sqrt(5))/2,Is=1/es,jh=[new E(-es,Is,0),new E(es,Is,0),new E(-Is,0,es),new E(Is,0,es),new E(0,es,-Is),new E(0,es,Is),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],Hx=new E;class Kh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){const{size:o=256,position:a=Hx}=s;Xa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xa,qa,Ya),this._renderer.xr.enabled=$a,e.scissorTest=!1,Po(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:Ti,format:Nn,colorSpace:bn,depthBuffer:!1},i=Zh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zh(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vx(s)),this._blurMaterial=Gx(s,e,t)}return i}_compileMaterial(e){const t=new L(this._lodPlanes[0],e);this._renderer.compile(t,Wa)}_sceneToCubeUV(e,t,n,i,s){const c=new Mn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor($h),u.toneMapping=Gi,u.autoClear=!1;const g=new Ge({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),x=new L(new Le,g);let m=!1;const p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy($h),m=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));const _=this._cubeSize;Po(i,v*_,y>2?_:0,_,_),u.setRenderTarget(i),m&&u.render(x,c),u.render(e,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Xs||e.mapping===qs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jh());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new L(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Po(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Wa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=jh[(i-s-1)%jh.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new L(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ns-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):ns;m>ns&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ns}`);const p=[];let y=0;for(let P=0;P<ns;++P){const I=P/x,S=Math.exp(-I*I/2);p.push(S),P===0?y+=S:P<m&&(y+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;const _=this._sizeLods[i],C=3*_*(i>v-Bs?i-v+Bs:0),A=4*(this._cubeSize-_);Po(t,C,A,3*_,2*_),c.setRenderTarget(t),c.render(u,Wa)}}function Vx(r){const e=[],t=[],n=[];let i=r;const s=r-Bs+1+Yh.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>r-Bs?c=Yh[o-r+Bs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let A=0;A<f;A++){const P=A%3*2/3-1,I=A>2?0:-1,S=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];y.set(S,x*g*A),v.set(d,m*g*A);const w=[A,A,A,A,A,A];_.set(w,p*g*A)}const C=new Ct;C.setAttribute("position",new Ht(y,x)),C.setAttribute("uv",new Ht(v,m)),C.setAttribute("faceIndex",new Ht(_,p)),e.push(C),i>Bs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Zh(r,e,t){const n=new Wn(r,e,t);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Po(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Gx(r,e,t){const n=new Float32Array(ns),i=new E(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Jh(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Qh(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Fl(){return`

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
	`}function Wx(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===pc||c===mc,h=c===Xs||c===qs;if(l||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Kh(r)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Kh(r)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Xx(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Qi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function qx(r,e,t,n){const i={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)e.update(d[f],r.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const y=f.array;x=f.version;for(let v=0,_=y.length;v<_;v+=3){const C=y[v+0],A=y[v+1],P=y[v+2];d.push(C,A,A,P,P,C)}}else if(g!==void 0){const y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){const C=v+0,A=v+1,P=v+2;d.push(C,A,A,P,P,C)}}else return;const m=new(cd(d)?dd:ud)(d,1);m.version=x;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Yx(r,e,t){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){r.drawElements(n,f,s,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $x(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function jx(r,e,t){const n=new WeakMap,i=new Dt;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let w=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var f=w;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let C=a.attributes.position.count*_,A=1;C>e.maxTextureSize&&(A=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const P=new Float32Array(C*A*4*u),I=new ld(P,C,A,u);I.type=Gn,I.needsUpdate=!0;const S=_*4;for(let D=0;D<u;D++){const X=p[D],G=y[D],J=v[D],ne=C*A*4*D;for(let $=0;$<X.count;$++){const le=$*S;g===!0&&(i.fromBufferAttribute(X,$),P[ne+le+0]=i.x,P[ne+le+1]=i.y,P[ne+le+2]=i.z,P[ne+le+3]=0),x===!0&&(i.fromBufferAttribute(G,$),P[ne+le+4]=i.x,P[ne+le+5]=i.y,P[ne+le+6]=i.z,P[ne+le+7]=0),m===!0&&(i.fromBufferAttribute(J,$),P[ne+le+8]=i.x,P[ne+le+9]=i.y,P[ne+le+10]=i.z,P[ne+le+11]=J.itemSize===4?i.w:1)}}d={count:u,texture:I,size:new Q(C,A)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(r,"morphTargetBaseInfluence",x),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Kx(r,e,t,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const Fd=new Jt,eu=new yd(1,1),Bd=new ld,Od=new mp,kd=new md,tu=[],nu=[],iu=new Float32Array(16),su=new Float32Array(9),ru=new Float32Array(4);function rr(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=tu[i];if(s===void 0&&(s=new Float32Array(i),tu[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Qt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function en(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function ha(r,e){let t=nu[e];t===void 0&&(t=new Int32Array(e),nu[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Zx(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Jx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;r.uniform2fv(this.addr,e),en(t,e)}}function Qx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;r.uniform3fv(this.addr,e),en(t,e)}}function e_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;r.uniform4fv(this.addr,e),en(t,e)}}function t_(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;ru.set(n),r.uniformMatrix2fv(this.addr,!1,ru),en(t,n)}}function n_(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;su.set(n),r.uniformMatrix3fv(this.addr,!1,su),en(t,n)}}function i_(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;iu.set(n),r.uniformMatrix4fv(this.addr,!1,iu),en(t,n)}}function s_(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function r_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;r.uniform2iv(this.addr,e),en(t,e)}}function o_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;r.uniform3iv(this.addr,e),en(t,e)}}function a_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;r.uniform4iv(this.addr,e),en(t,e)}}function c_(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function l_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;r.uniform2uiv(this.addr,e),en(t,e)}}function h_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;r.uniform3uiv(this.addr,e),en(t,e)}}function u_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;r.uniform4uiv(this.addr,e),en(t,e)}}function d_(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(eu.compareFunction=ad,s=eu):s=Fd,t.setTexture2D(e||s,i)}function f_(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Od,i)}function p_(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||kd,i)}function m_(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Bd,i)}function g_(r){switch(r){case 5126:return Zx;case 35664:return Jx;case 35665:return Qx;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return o_;case 35669:case 35673:return a_;case 5125:return c_;case 36294:return l_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function x_(r,e){r.uniform1fv(this.addr,e)}function __(r,e){const t=rr(e,this.size,2);r.uniform2fv(this.addr,t)}function v_(r,e){const t=rr(e,this.size,3);r.uniform3fv(this.addr,t)}function y_(r,e){const t=rr(e,this.size,4);r.uniform4fv(this.addr,t)}function M_(r,e){const t=rr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function w_(r,e){const t=rr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function b_(r,e){const t=rr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function S_(r,e){r.uniform1iv(this.addr,e)}function T_(r,e){r.uniform2iv(this.addr,e)}function E_(r,e){r.uniform3iv(this.addr,e)}function A_(r,e){r.uniform4iv(this.addr,e)}function R_(r,e){r.uniform1uiv(this.addr,e)}function C_(r,e){r.uniform2uiv(this.addr,e)}function P_(r,e){r.uniform3uiv(this.addr,e)}function I_(r,e){r.uniform4uiv(this.addr,e)}function L_(r,e,t){const n=this.cache,i=e.length,s=ha(t,i);Qt(n,s)||(r.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Fd,s[o])}function D_(r,e,t){const n=this.cache,i=e.length,s=ha(t,i);Qt(n,s)||(r.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Od,s[o])}function N_(r,e,t){const n=this.cache,i=e.length,s=ha(t,i);Qt(n,s)||(r.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||kd,s[o])}function U_(r,e,t){const n=this.cache,i=e.length,s=ha(t,i);Qt(n,s)||(r.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Bd,s[o])}function F_(r){switch(r){case 5126:return x_;case 35664:return __;case 35665:return v_;case 35666:return y_;case 35674:return M_;case 35675:return w_;case 35676:return b_;case 5124:case 35670:return S_;case 35667:case 35671:return T_;case 35668:case 35672:return E_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return P_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return U_}}class B_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g_(t.type)}}class O_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F_(t.type)}}class k_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(e,t[a.id],n)}}}const ja=/(\w+)(\])?(\[|\.)?/g;function ou(r,e){r.seq.push(e),r.map[e.id]=e}function z_(r,e,t){const n=r.name,i=n.length;for(ja.lastIndex=0;;){const s=ja.exec(n),o=ja.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){ou(t,l===void 0?new B_(a,r,e):new O_(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new k_(a),ou(t,u)),t=u}}}class zo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);z_(s,o,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function au(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const H_=37297;let V_=0;function G_(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const cu=new gt;function W_(r){bt._getMatrix(cu,bt.workingColorSpace,r);const e=`mat3( ${cu.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(r)){case Yo:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function lu(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+G_(r.getShaderSource(e),o)}else return i}function X_(r,e){const t=W_(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function q_(r,e){let t;switch(e){case Vu:t="Linear";break;case Gu:t="Reinhard";break;case Wu:t="Cineon";break;case dl:t="ACESFilmic";break;case qu:t="AgX";break;case Yu:t="Neutral";break;case Xu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Io=new E;function Y_(){bt.getLuminanceCoefficients(Io);const r=Io.x.toFixed(4),e=Io.y.toFixed(4),t=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function j_(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function K_(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Sr(r){return r!==""}function hu(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uu(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(r){return r.replace(Z_,Q_)}const J_=new Map;function Q_(r,e){let t=xt[e];if(t===void 0){const n=J_.get(e);if(n!==void 0)t=xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Zc(t)}const ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function du(r){return r.replace(ev,tv)}function tv(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function fu(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function nv(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===ku?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===zu?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function iv(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Xs:case qs:e="ENVMAP_TYPE_CUBE";break;case ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sv(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case qs:e="ENVMAP_MODE_REFRACTION";break}return e}function rv(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Hu:e="ENVMAP_BLENDING_MULTIPLY";break;case Ef:e="ENVMAP_BLENDING_MIX";break;case Af:e="ENVMAP_BLENDING_ADD";break}return e}function ov(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function av(r,e,t,n){const i=r.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=nv(t),l=iv(t),h=sv(t),u=rv(t),d=ov(t),f=$_(t),g=j_(s),x=i.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Sr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Sr).join(`
`),p.length>0&&(p+=`
`)):(m=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),p=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?xt.tonemapping_pars_fragment:"",t.toneMapping!==Gi?q_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,X_("linearToOutputTexel",t.outputColorSpace),Y_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sr).join(`
`)),o=Zc(o),o=hu(o,t),o=uu(o,t),a=Zc(a),a=hu(a,t),a=uu(a,t),o=du(o),a=du(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=y+m+o,_=y+p+a,C=au(i,i.VERTEX_SHADER,v),A=au(i,i.FRAGMENT_SHADER,_);i.attachShader(x,C),i.attachShader(x,A),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function P(D){if(r.debug.checkShaderErrors){const X=i.getProgramInfoLog(x).trim(),G=i.getShaderInfoLog(C).trim(),J=i.getShaderInfoLog(A).trim();let ne=!0,$=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(ne=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,C,A);else{const le=lu(i,C,"vertex"),q=lu(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+X+`
`+le+`
`+q)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(G===""||J==="")&&($=!1);$&&(D.diagnostics={runnable:ne,programLog:X,vertexShader:{log:G,prefix:m},fragmentShader:{log:J,prefix:p}})}i.deleteShader(C),i.deleteShader(A),I=new zo(i,x),S=K_(i,x)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,H_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=A,this}let cv=0;class lv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new hv(e),t.set(e,n)),n}}class hv{constructor(e){this.id=cv++,this.code=e,this.usedTimes=0}}function uv(r,e,t,n,i,s,o){const a=new bl,c=new lv,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,w,D,X,G){const J=X.fog,ne=G.geometry,$=S.isMeshStandardMaterial?X.environment:null,le=(S.isMeshStandardMaterial?t:e).get(S.envMap||$),q=le&&le.mapping===ia?le.image.height:null,fe=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const Te=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Ae=Te!==void 0?Te.length:0;let Je=0;ne.morphAttributes.position!==void 0&&(Je=1),ne.morphAttributes.normal!==void 0&&(Je=2),ne.morphAttributes.color!==void 0&&(Je=3);let nt,oe,me,Re;if(fe){const Tt=Jn[fe];nt=Tt.vertexShader,oe=Tt.fragmentShader}else nt=S.vertexShader,oe=S.fragmentShader,c.update(S),me=c.getVertexShaderID(S),Re=c.getFragmentShaderID(S);const ge=r.getRenderTarget(),Be=r.state.buffers.depth.getReversed(),it=G.isInstancedMesh===!0,Oe=G.isBatchedMesh===!0,He=!!S.map,W=!!S.matcap,K=!!le,T=!!S.aoMap,_e=!!S.lightMap,re=!!S.bumpMap,Me=!!S.normalMap,de=!!S.displacementMap,We=!!S.emissiveMap,be=!!S.metalnessMap,R=!!S.roughnessMap,b=S.anisotropy>0,V=S.clearcoat>0,ee=S.dispersion>0,he=S.iridescence>0,se=S.sheen>0,ke=S.transmission>0,xe=b&&!!S.anisotropyMap,De=V&&!!S.clearcoatMap,pt=V&&!!S.clearcoatNormalMap,pe=V&&!!S.clearcoatRoughnessMap,Ce=he&&!!S.iridescenceMap,$e=he&&!!S.iridescenceThicknessMap,je=se&&!!S.sheenColorMap,Fe=se&&!!S.sheenRoughnessMap,dt=!!S.specularMap,rt=!!S.specularColorMap,St=!!S.specularIntensityMap,F=ke&&!!S.transmissionMap,we=ke&&!!S.thicknessMap,Y=!!S.gradientMap,ce=!!S.alphaMap,Se=S.alphaTest>0,Ee=!!S.alphaHash,Qe=!!S.extensions;let Ut=Gi;S.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Ut=r.toneMapping);const Rt={shaderID:fe,shaderType:S.type,shaderName:S.name,vertexShader:nt,fragmentShader:oe,defines:S.defines,customVertexShaderID:me,customFragmentShaderID:Re,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Oe,batchingColor:Oe&&G._colorsTexture!==null,instancing:it,instancingColor:it&&G.instanceColor!==null,instancingMorph:it&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ge===null?r.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:bn,alphaToCoverage:!!S.alphaToCoverage,map:He,matcap:W,envMap:K,envMapMode:K&&le.mapping,envMapCubeUVHeight:q,aoMap:T,lightMap:_e,bumpMap:re,normalMap:Me,displacementMap:d&&de,emissiveMap:We,normalMapObjectSpace:Me&&S.normalMapType===Ff,normalMapTangentSpace:Me&&S.normalMapType===od,metalnessMap:be,roughnessMap:R,anisotropy:b,anisotropyMap:xe,clearcoat:V,clearcoatMap:De,clearcoatNormalMap:pt,clearcoatRoughnessMap:pe,dispersion:ee,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:$e,sheen:se,sheenColorMap:je,sheenRoughnessMap:Fe,specularMap:dt,specularColorMap:rt,specularIntensityMap:St,transmission:ke,transmissionMap:F,thicknessMap:we,gradientMap:Y,opaque:S.transparent===!1&&S.blending===zs&&S.alphaToCoverage===!1,alphaMap:ce,alphaTest:Se,alphaHash:Ee,combine:S.combine,mapUv:He&&x(S.map.channel),aoMapUv:T&&x(S.aoMap.channel),lightMapUv:_e&&x(S.lightMap.channel),bumpMapUv:re&&x(S.bumpMap.channel),normalMapUv:Me&&x(S.normalMap.channel),displacementMapUv:de&&x(S.displacementMap.channel),emissiveMapUv:We&&x(S.emissiveMap.channel),metalnessMapUv:be&&x(S.metalnessMap.channel),roughnessMapUv:R&&x(S.roughnessMap.channel),anisotropyMapUv:xe&&x(S.anisotropyMap.channel),clearcoatMapUv:De&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:pt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:je&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&x(S.sheenRoughnessMap.channel),specularMapUv:dt&&x(S.specularMap.channel),specularColorMapUv:rt&&x(S.specularColorMap.channel),specularIntensityMapUv:St&&x(S.specularIntensityMap.channel),transmissionMapUv:F&&x(S.transmissionMap.channel),thicknessMapUv:we&&x(S.thicknessMap.channel),alphaMapUv:ce&&x(S.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(Me||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!ne.attributes.uv&&(He||ce),fog:!!J,useFog:S.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Be,skinning:G.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Je,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ut,decodeVideoTexture:He&&S.map.isVideoTexture===!0&&bt.getTransfer(S.map.colorSpace)===Ot,decodeVideoTextureEmissive:We&&S.emissiveMap.isVideoTexture===!0&&bt.getTransfer(S.emissiveMap.colorSpace)===Ot,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===qt,flipSided:S.side===gn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Qe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&S.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function p(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)w.push(D),w.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(y(w,S),v(w,S),w.push(r.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function y(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function v(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const w=g[S.type];let D;if(w){const X=Jn[w];D=Fr.clone(X.uniforms)}else D=S.uniforms;return D}function C(S,w){let D;for(let X=0,G=h.length;X<G;X++){const J=h[X];if(J.cacheKey===w){D=J,++D.usedTimes;break}}return D===void 0&&(D=new av(r,w,S,s),h.push(D)),D}function A(S){if(--S.usedTimes===0){const w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function P(S){c.remove(S)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:I}}function dv(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function fv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function pu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function mu(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,g,x,m){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,d,f,g,x,m){const p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,g,x,m){const p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||fv),n.length>1&&n.sort(d||pu),i.length>1&&i.sort(d||pu)}function h(){for(let u=e,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function pv(){let r=new WeakMap;function e(n,i){const s=r.get(n);let o;return s===void 0?(o=new mu,r.set(n,[o])):i>=s.length?(o=new mu,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function mv(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new Ue};break;case"SpotLight":t={position:new E,direction:new E,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new E,halfWidth:new E,halfHeight:new E};break}return r[e.id]=t,t}}}function gv(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let xv=0;function _v(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function vv(r){const e=new mv,t=gv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new E);const i=new E,s=new lt,o=new lt;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,C=0,A=0,P=0;l.sort(_v);for(let S=0,w=l.length;S<w;S++){const D=l[S],X=D.color,G=D.intensity,J=D.distance,ne=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=X.r*G,u+=X.g*G,d+=X.b*G;else if(D.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(D.sh.coefficients[$],G);P++}else if(D.isDirectionalLight){const $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const le=D.shadow,q=t.get(D);q.shadowIntensity=le.intensity,q.shadowBias=le.bias,q.shadowNormalBias=le.normalBias,q.shadowRadius=le.radius,q.shadowMapSize=le.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=ne,n.directionalShadowMatrix[f]=D.shadow.matrix,y++}n.directional[f]=$,f++}else if(D.isSpotLight){const $=e.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(X).multiplyScalar(G),$.distance=J,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,n.spot[x]=$;const le=D.shadow;if(D.map&&(n.spotLightMap[C]=D.map,C++,le.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[x]=le.matrix,D.castShadow){const q=t.get(D);q.shadowIntensity=le.intensity,q.shadowBias=le.bias,q.shadowNormalBias=le.normalBias,q.shadowRadius=le.radius,q.shadowMapSize=le.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=ne,_++}x++}else if(D.isRectAreaLight){const $=e.get(D);$.color.copy(X).multiplyScalar(G),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=$,m++}else if(D.isPointLight){const $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){const le=D.shadow,q=t.get(D);q.shadowIntensity=le.intensity,q.shadowBias=le.bias,q.shadowNormalBias=le.normalBias,q.shadowRadius=le.radius,q.shadowMapSize=le.mapSize,q.shadowCameraNear=le.camera.near,q.shadowCameraFar=le.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=ne,n.pointShadowMatrix[g]=D.shadow.matrix,v++}n.point[g]=$,g++}else if(D.isHemisphereLight){const $=e.get(D);$.skyColor.copy(D.color).multiplyScalar(G),$.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[p]=$,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==v||I.numSpotShadows!==_||I.numSpotMaps!==C||I.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,I.directionalLength=f,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=v,I.numSpotShadows=_,I.numSpotMaps=C,I.numLightProbes=P,n.version=xv++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const v=l[p];if(v.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(v.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function gu(r){const e=new vv(r),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function yv(r){let e=new WeakMap;function t(i,s=0){const o=e.get(i);let a;return o===void 0?(a=new gu(r),e.set(i,[a])):s>=o.length?(a=new gu(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wv=`uniform sampler2D shadow_pass;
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
}`;function bv(r,e,t){let n=new El;const i=new Q,s=new Q,o=new Dt,a=new vm({depthPacking:Uf}),c=new ym,l={},h=t.maxTextureSize,u={[ei]:gn,[gn]:ei,[qt]:qt},d=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:Mv,fragmentShader:wv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ct;g.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new L(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ku;let p=this.type;this.render=function(A,P,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const S=r.getRenderTarget(),w=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),X=r.state;X.setBlending(Si),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const G=p!==xi&&this.type===xi,J=p===xi&&this.type!==xi;for(let ne=0,$=A.length;ne<$;ne++){const le=A[ne],q=le.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);const fe=q.getFrameExtents();if(i.multiply(fe),s.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/fe.x),i.x=s.x*fe.x,q.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/fe.y),i.y=s.y*fe.y,q.mapSize.y=s.y)),q.map===null||G===!0||J===!0){const Ae=this.type!==xi?{minFilter:wn,magFilter:wn}:{};q.map!==null&&q.map.dispose(),q.map=new Wn(i.x,i.y,Ae),q.map.texture.name=le.name+".shadowMap",q.camera.updateProjectionMatrix()}r.setRenderTarget(q.map),r.clear();const Te=q.getViewportCount();for(let Ae=0;Ae<Te;Ae++){const Je=q.getViewport(Ae);o.set(s.x*Je.x,s.y*Je.y,s.x*Je.z,s.y*Je.w),X.viewport(o),q.updateMatrices(le,Ae),n=q.getFrustum(),_(P,I,q.camera,le,this.type)}q.isPointLightShadow!==!0&&this.type===xi&&y(q,I),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(S,w,D)};function y(A,P){const I=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Wn(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(P,null,I,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(P,null,I,f,x,null)}function v(A,P,I,S){let w=null;const D=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)w=D;else if(w=I.isPointLight===!0?c:a,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const X=w.uuid,G=P.uuid;let J=l[X];J===void 0&&(J={},l[X]=J);let ne=J[G];ne===void 0&&(ne=w.clone(),J[G]=ne,P.addEventListener("dispose",C)),w=ne}if(w.visible=P.visible,w.wireframe=P.wireframe,S===xi?w.side=P.shadowSide!==null?P.shadowSide:P.side:w.side=P.shadowSide!==null?P.shadowSide:u[P.side],w.alphaMap=P.alphaMap,w.alphaTest=P.alphaTest,w.map=P.map,w.clipShadows=P.clipShadows,w.clippingPlanes=P.clippingPlanes,w.clipIntersection=P.clipIntersection,w.displacementMap=P.displacementMap,w.displacementScale=P.displacementScale,w.displacementBias=P.displacementBias,w.wireframeLinewidth=P.wireframeLinewidth,w.linewidth=P.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const X=r.properties.get(w);X.light=I}return w}function _(A,P,I,S,w){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===xi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);const G=e.update(A),J=A.material;if(Array.isArray(J)){const ne=G.groups;for(let $=0,le=ne.length;$<le;$++){const q=ne[$],fe=J[q.materialIndex];if(fe&&fe.visible){const Te=v(A,fe,S,w);A.onBeforeShadow(r,A,P,I,G,Te,q),r.renderBufferDirect(I,null,G,Te,A,q),A.onAfterShadow(r,A,P,I,G,Te,q)}}}else if(J.visible){const ne=v(A,J,S,w);A.onBeforeShadow(r,A,P,I,G,ne,null),r.renderBufferDirect(I,null,G,ne,A,null),A.onAfterShadow(r,A,P,I,G,ne,null)}}const X=A.children;for(let G=0,J=X.length;G<J;G++)_(X[G],P,I,S,w)}function C(A){A.target.removeEventListener("dispose",C);for(const I in l){const S=l[I],w=A.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const Sv={[ac]:cc,[lc]:dc,[hc]:fc,[Ws]:uc,[cc]:ac,[dc]:lc,[fc]:hc,[uc]:Ws};function Tv(r,e){function t(){let F=!1;const we=new Dt;let Y=null;const ce=new Dt(0,0,0,0);return{setMask:function(Se){Y!==Se&&!F&&(r.colorMask(Se,Se,Se,Se),Y=Se)},setLocked:function(Se){F=Se},setClear:function(Se,Ee,Qe,Ut,Rt){Rt===!0&&(Se*=Ut,Ee*=Ut,Qe*=Ut),we.set(Se,Ee,Qe,Ut),ce.equals(we)===!1&&(r.clearColor(Se,Ee,Qe,Ut),ce.copy(we))},reset:function(){F=!1,Y=null,ce.set(-1,0,0,0)}}}function n(){let F=!1,we=!1,Y=null,ce=null,Se=null;return{setReversed:function(Ee){if(we!==Ee){const Qe=e.get("EXT_clip_control");we?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT);const Ut=Se;Se=null,this.setClear(Ut)}we=Ee},getReversed:function(){return we},setTest:function(Ee){Ee?ge(r.DEPTH_TEST):Be(r.DEPTH_TEST)},setMask:function(Ee){Y!==Ee&&!F&&(r.depthMask(Ee),Y=Ee)},setFunc:function(Ee){if(we&&(Ee=Sv[Ee]),ce!==Ee){switch(Ee){case ac:r.depthFunc(r.NEVER);break;case cc:r.depthFunc(r.ALWAYS);break;case lc:r.depthFunc(r.LESS);break;case Ws:r.depthFunc(r.LEQUAL);break;case hc:r.depthFunc(r.EQUAL);break;case uc:r.depthFunc(r.GEQUAL);break;case dc:r.depthFunc(r.GREATER);break;case fc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ce=Ee}},setLocked:function(Ee){F=Ee},setClear:function(Ee){Se!==Ee&&(we&&(Ee=1-Ee),r.clearDepth(Ee),Se=Ee)},reset:function(){F=!1,Y=null,ce=null,Se=null,we=!1}}}function i(){let F=!1,we=null,Y=null,ce=null,Se=null,Ee=null,Qe=null,Ut=null,Rt=null;return{setTest:function(Tt){F||(Tt?ge(r.STENCIL_TEST):Be(r.STENCIL_TEST))},setMask:function(Tt){we!==Tt&&!F&&(r.stencilMask(Tt),we=Tt)},setFunc:function(Tt,tn,ln){(Y!==Tt||ce!==tn||Se!==ln)&&(r.stencilFunc(Tt,tn,ln),Y=Tt,ce=tn,Se=ln)},setOp:function(Tt,tn,ln){(Ee!==Tt||Qe!==tn||Ut!==ln)&&(r.stencilOp(Tt,tn,ln),Ee=Tt,Qe=tn,Ut=ln)},setLocked:function(Tt){F=Tt},setClear:function(Tt){Rt!==Tt&&(r.clearStencil(Tt),Rt=Tt)},reset:function(){F=!1,we=null,Y=null,ce=null,Se=null,Ee=null,Qe=null,Ut=null,Rt=null}}}const s=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,C=null,A=null,P=new Ue(0,0,0),I=0,S=!1,w=null,D=null,X=null,G=null,J=null;const ne=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,le=0;const q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(q)[1]),$=le>=1):q.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),$=le>=2);let fe=null,Te={};const Ae=r.getParameter(r.SCISSOR_BOX),Je=r.getParameter(r.VIEWPORT),nt=new Dt().fromArray(Ae),oe=new Dt().fromArray(Je);function me(F,we,Y,ce){const Se=new Uint8Array(4),Ee=r.createTexture();r.bindTexture(F,Ee),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Qe=0;Qe<Y;Qe++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(we,0,r.RGBA,1,1,ce,0,r.RGBA,r.UNSIGNED_BYTE,Se):r.texImage2D(we+Qe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Se);return Ee}const Re={};Re[r.TEXTURE_2D]=me(r.TEXTURE_2D,r.TEXTURE_2D,1),Re[r.TEXTURE_CUBE_MAP]=me(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[r.TEXTURE_2D_ARRAY]=me(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Re[r.TEXTURE_3D]=me(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(r.DEPTH_TEST),o.setFunc(Ws),re(!1),Me(jl),ge(r.CULL_FACE),T(Si);function ge(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function Be(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function it(F,we){return u[F]!==we?(r.bindFramebuffer(F,we),u[F]=we,F===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=we),F===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=we),!0):!1}function Oe(F,we){let Y=f,ce=!1;if(F){Y=d.get(we),Y===void 0&&(Y=[],d.set(we,Y));const Se=F.textures;if(Y.length!==Se.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let Ee=0,Qe=Se.length;Ee<Qe;Ee++)Y[Ee]=r.COLOR_ATTACHMENT0+Ee;Y.length=Se.length,ce=!0}}else Y[0]!==r.BACK&&(Y[0]=r.BACK,ce=!0);ce&&r.drawBuffers(Y)}function He(F){return g!==F?(r.useProgram(F),g=F,!0):!1}const W={[ts]:r.FUNC_ADD,[lf]:r.FUNC_SUBTRACT,[hf]:r.FUNC_REVERSE_SUBTRACT};W[uf]=r.MIN,W[df]=r.MAX;const K={[ff]:r.ZERO,[pf]:r.ONE,[mf]:r.SRC_COLOR,[rc]:r.SRC_ALPHA,[Mf]:r.SRC_ALPHA_SATURATE,[vf]:r.DST_COLOR,[xf]:r.DST_ALPHA,[gf]:r.ONE_MINUS_SRC_COLOR,[oc]:r.ONE_MINUS_SRC_ALPHA,[yf]:r.ONE_MINUS_DST_COLOR,[_f]:r.ONE_MINUS_DST_ALPHA,[wf]:r.CONSTANT_COLOR,[bf]:r.ONE_MINUS_CONSTANT_COLOR,[Sf]:r.CONSTANT_ALPHA,[Tf]:r.ONE_MINUS_CONSTANT_ALPHA};function T(F,we,Y,ce,Se,Ee,Qe,Ut,Rt,Tt){if(F===Si){x===!0&&(Be(r.BLEND),x=!1);return}if(x===!1&&(ge(r.BLEND),x=!0),F!==cf){if(F!==m||Tt!==S){if((p!==ts||_!==ts)&&(r.blendEquation(r.FUNC_ADD),p=ts,_=ts),Tt)switch(F){case zs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case mn:r.blendFunc(r.ONE,r.ONE);break;case Kl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Zl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case zs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case mn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Kl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Zl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,v=null,C=null,A=null,P.set(0,0,0),I=0,m=F,S=Tt}return}Se=Se||we,Ee=Ee||Y,Qe=Qe||ce,(we!==p||Se!==_)&&(r.blendEquationSeparate(W[we],W[Se]),p=we,_=Se),(Y!==y||ce!==v||Ee!==C||Qe!==A)&&(r.blendFuncSeparate(K[Y],K[ce],K[Ee],K[Qe]),y=Y,v=ce,C=Ee,A=Qe),(Ut.equals(P)===!1||Rt!==I)&&(r.blendColor(Ut.r,Ut.g,Ut.b,Rt),P.copy(Ut),I=Rt),m=F,S=!1}function _e(F,we){F.side===qt?Be(r.CULL_FACE):ge(r.CULL_FACE);let Y=F.side===gn;we&&(Y=!Y),re(Y),F.blending===zs&&F.transparent===!1?T(Si):T(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const ce=F.stencilWrite;a.setTest(ce),ce&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),We(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ge(r.SAMPLE_ALPHA_TO_COVERAGE):Be(r.SAMPLE_ALPHA_TO_COVERAGE)}function re(F){w!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),w=F)}function Me(F){F!==of?(ge(r.CULL_FACE),F!==D&&(F===jl?r.cullFace(r.BACK):F===af?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Be(r.CULL_FACE),D=F}function de(F){F!==X&&($&&r.lineWidth(F),X=F)}function We(F,we,Y){F?(ge(r.POLYGON_OFFSET_FILL),(G!==we||J!==Y)&&(r.polygonOffset(we,Y),G=we,J=Y)):Be(r.POLYGON_OFFSET_FILL)}function be(F){F?ge(r.SCISSOR_TEST):Be(r.SCISSOR_TEST)}function R(F){F===void 0&&(F=r.TEXTURE0+ne-1),fe!==F&&(r.activeTexture(F),fe=F)}function b(F,we,Y){Y===void 0&&(fe===null?Y=r.TEXTURE0+ne-1:Y=fe);let ce=Te[Y];ce===void 0&&(ce={type:void 0,texture:void 0},Te[Y]=ce),(ce.type!==F||ce.texture!==we)&&(fe!==Y&&(r.activeTexture(Y),fe=Y),r.bindTexture(F,we||Re[F]),ce.type=F,ce.texture=we)}function V(){const F=Te[fe];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ee(){try{r.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function he(){try{r.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{r.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ke(){try{r.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xe(){try{r.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{r.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{r.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pe(){try{r.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ce(){try{r.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $e(){try{r.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function je(F){nt.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),nt.copy(F))}function Fe(F){oe.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),oe.copy(F))}function dt(F,we){let Y=l.get(we);Y===void 0&&(Y=new WeakMap,l.set(we,Y));let ce=Y.get(F);ce===void 0&&(ce=r.getUniformBlockIndex(we,F.name),Y.set(F,ce))}function rt(F,we){const ce=l.get(we).get(F);c.get(we)!==ce&&(r.uniformBlockBinding(we,ce,F.__bindingPointIndex),c.set(we,ce))}function St(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},fe=null,Te={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,C=null,A=null,P=new Ue(0,0,0),I=0,S=!1,w=null,D=null,X=null,G=null,J=null,nt.set(0,0,r.canvas.width,r.canvas.height),oe.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ge,disable:Be,bindFramebuffer:it,drawBuffers:Oe,useProgram:He,setBlending:T,setMaterial:_e,setFlipSided:re,setCullFace:Me,setLineWidth:de,setPolygonOffset:We,setScissorTest:be,activeTexture:R,bindTexture:b,unbindTexture:V,compressedTexImage2D:ee,compressedTexImage3D:he,texImage2D:Ce,texImage3D:$e,updateUBOMapping:dt,uniformBlockBinding:rt,texStorage2D:pt,texStorage3D:pe,texSubImage2D:se,texSubImage3D:ke,compressedTexSubImage2D:xe,compressedTexSubImage3D:De,scissor:je,viewport:Fe,reset:St}}function Ev(r,e,t,n,i,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Q,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return f?new OffscreenCanvas(R,b):Ur("canvas")}function x(R,b,V){let ee=1;const he=be(R);if((he.width>V||he.height>V)&&(ee=V/Math.max(he.width,he.height)),ee<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const se=Math.floor(ee*he.width),ke=Math.floor(ee*he.height);u===void 0&&(u=g(se,ke));const xe=b?g(se,ke):u;return xe.width=se,xe.height=ke,xe.getContext("2d").drawImage(R,0,0,se,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+se+"x"+ke+")."),xe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){r.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(R,b,V,ee,he=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let se=b;if(b===r.RED&&(V===r.FLOAT&&(se=r.R32F),V===r.HALF_FLOAT&&(se=r.R16F),V===r.UNSIGNED_BYTE&&(se=r.R8)),b===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(se=r.R8UI),V===r.UNSIGNED_SHORT&&(se=r.R16UI),V===r.UNSIGNED_INT&&(se=r.R32UI),V===r.BYTE&&(se=r.R8I),V===r.SHORT&&(se=r.R16I),V===r.INT&&(se=r.R32I)),b===r.RG&&(V===r.FLOAT&&(se=r.RG32F),V===r.HALF_FLOAT&&(se=r.RG16F),V===r.UNSIGNED_BYTE&&(se=r.RG8)),b===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(se=r.RG8UI),V===r.UNSIGNED_SHORT&&(se=r.RG16UI),V===r.UNSIGNED_INT&&(se=r.RG32UI),V===r.BYTE&&(se=r.RG8I),V===r.SHORT&&(se=r.RG16I),V===r.INT&&(se=r.RG32I)),b===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(se=r.RGB8UI),V===r.UNSIGNED_SHORT&&(se=r.RGB16UI),V===r.UNSIGNED_INT&&(se=r.RGB32UI),V===r.BYTE&&(se=r.RGB8I),V===r.SHORT&&(se=r.RGB16I),V===r.INT&&(se=r.RGB32I)),b===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(se=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(se=r.RGBA16UI),V===r.UNSIGNED_INT&&(se=r.RGBA32UI),V===r.BYTE&&(se=r.RGBA8I),V===r.SHORT&&(se=r.RGBA16I),V===r.INT&&(se=r.RGBA32I)),b===r.RGB&&V===r.UNSIGNED_INT_5_9_9_9_REV&&(se=r.RGB9_E5),b===r.RGBA){const ke=he?Yo:bt.getTransfer(ee);V===r.FLOAT&&(se=r.RGBA32F),V===r.HALF_FLOAT&&(se=r.RGBA16F),V===r.UNSIGNED_BYTE&&(se=ke===Ot?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(se=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(se=r.RGB5_A1)}return(se===r.R16F||se===r.R32F||se===r.RG16F||se===r.RG32F||se===r.RGBA16F||se===r.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(R,b){let V;return R?b===null||b===os||b===Ys?V=r.DEPTH24_STENCIL8:b===Gn?V=r.DEPTH32F_STENCIL8:b===Lr&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===os||b===Ys?V=r.DEPTH_COMPONENT24:b===Gn?V=r.DEPTH_COMPONENT32F:b===Lr&&(V=r.DEPTH_COMPONENT16),V}function C(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==wn&&R.minFilter!==Pn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function A(R){const b=R.target;b.removeEventListener("dispose",A),I(b),b.isVideoTexture&&h.delete(b)}function P(R){const b=R.target;b.removeEventListener("dispose",P),w(b)}function I(R){const b=n.get(R);if(b.__webglInit===void 0)return;const V=R.source,ee=d.get(V);if(ee){const he=ee[b.__cacheKey];he.usedTimes--,he.usedTimes===0&&S(R),Object.keys(ee).length===0&&d.delete(V)}n.remove(R)}function S(R){const b=n.get(R);r.deleteTexture(b.__webglTexture);const V=R.source,ee=d.get(V);delete ee[b.__cacheKey],o.memory.textures--}function w(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(b.__webglFramebuffer[ee]))for(let he=0;he<b.__webglFramebuffer[ee].length;he++)r.deleteFramebuffer(b.__webglFramebuffer[ee][he]);else r.deleteFramebuffer(b.__webglFramebuffer[ee]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let ee=0;ee<b.__webglFramebuffer.length;ee++)r.deleteFramebuffer(b.__webglFramebuffer[ee]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ee=0;ee<b.__webglColorRenderbuffer.length;ee++)b.__webglColorRenderbuffer[ee]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[ee]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=R.textures;for(let ee=0,he=V.length;ee<he;ee++){const se=n.get(V[ee]);se.__webglTexture&&(r.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(V[ee])}n.remove(R)}let D=0;function X(){D=0}function G(){const R=D;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),D+=1,R}function J(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function ne(R,b){const V=n.get(R);if(R.isVideoTexture&&de(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){const ee=R.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(V,R,b);return}}t.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+b)}function $(R,b){const V=n.get(R);if(R.version>0&&V.__version!==R.version){oe(V,R,b);return}t.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+b)}function le(R,b){const V=n.get(R);if(R.version>0&&V.__version!==R.version){oe(V,R,b);return}t.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+b)}function q(R,b){const V=n.get(R);if(R.version>0&&V.__version!==R.version){me(V,R,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+b)}const fe={[Yn]:r.REPEAT,[Hi]:r.CLAMP_TO_EDGE,[Xo]:r.MIRRORED_REPEAT},Te={[wn]:r.NEAREST,[ju]:r.NEAREST_MIPMAP_NEAREST,[br]:r.NEAREST_MIPMAP_LINEAR,[Pn]:r.LINEAR,[No]:r.LINEAR_MIPMAP_NEAREST,[Mi]:r.LINEAR_MIPMAP_LINEAR},Ae={[Bf]:r.NEVER,[Gf]:r.ALWAYS,[Of]:r.LESS,[ad]:r.LEQUAL,[kf]:r.EQUAL,[Vf]:r.GEQUAL,[zf]:r.GREATER,[Hf]:r.NOTEQUAL};function Je(R,b){if(b.type===Gn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Pn||b.magFilter===No||b.magFilter===br||b.magFilter===Mi||b.minFilter===Pn||b.minFilter===No||b.minFilter===br||b.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,fe[b.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,fe[b.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,fe[b.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,Te[b.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,Te[b.minFilter]),b.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===wn||b.minFilter!==br&&b.minFilter!==Mi||b.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function nt(R,b){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",A));const ee=b.source;let he=d.get(ee);he===void 0&&(he={},d.set(ee,he));const se=J(b);if(se!==R.__cacheKey){he[se]===void 0&&(he[se]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,V=!0),he[se].usedTimes++;const ke=he[R.__cacheKey];ke!==void 0&&(he[R.__cacheKey].usedTimes--,ke.usedTimes===0&&S(b)),R.__cacheKey=se,R.__webglTexture=he[se].texture}return V}function oe(R,b,V){let ee=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ee=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ee=r.TEXTURE_3D);const he=nt(R,b),se=b.source;t.bindTexture(ee,R.__webglTexture,r.TEXTURE0+V);const ke=n.get(se);if(se.version!==ke.__version||he===!0){t.activeTexture(r.TEXTURE0+V);const xe=bt.getPrimaries(bt.workingColorSpace),De=b.colorSpace===zi?null:bt.getPrimaries(b.colorSpace),pt=b.colorSpace===zi||xe===De?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let pe=x(b.image,!1,i.maxTextureSize);pe=We(b,pe);const Ce=s.convert(b.format,b.colorSpace),$e=s.convert(b.type);let je=v(b.internalFormat,Ce,$e,b.colorSpace,b.isVideoTexture);Je(ee,b);let Fe;const dt=b.mipmaps,rt=b.isVideoTexture!==!0,St=ke.__version===void 0||he===!0,F=se.dataReady,we=C(b,pe);if(b.isDepthTexture)je=_(b.format===$s,b.type),St&&(rt?t.texStorage2D(r.TEXTURE_2D,1,je,pe.width,pe.height):t.texImage2D(r.TEXTURE_2D,0,je,pe.width,pe.height,0,Ce,$e,null));else if(b.isDataTexture)if(dt.length>0){rt&&St&&t.texStorage2D(r.TEXTURE_2D,we,je,dt[0].width,dt[0].height);for(let Y=0,ce=dt.length;Y<ce;Y++)Fe=dt[Y],rt?F&&t.texSubImage2D(r.TEXTURE_2D,Y,0,0,Fe.width,Fe.height,Ce,$e,Fe.data):t.texImage2D(r.TEXTURE_2D,Y,je,Fe.width,Fe.height,0,Ce,$e,Fe.data);b.generateMipmaps=!1}else rt?(St&&t.texStorage2D(r.TEXTURE_2D,we,je,pe.width,pe.height),F&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,pe.width,pe.height,Ce,$e,pe.data)):t.texImage2D(r.TEXTURE_2D,0,je,pe.width,pe.height,0,Ce,$e,pe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){rt&&St&&t.texStorage3D(r.TEXTURE_2D_ARRAY,we,je,dt[0].width,dt[0].height,pe.depth);for(let Y=0,ce=dt.length;Y<ce;Y++)if(Fe=dt[Y],b.format!==Nn)if(Ce!==null)if(rt){if(F)if(b.layerUpdates.size>0){const Se=qh(Fe.width,Fe.height,b.format,b.type);for(const Ee of b.layerUpdates){const Qe=Fe.data.subarray(Ee*Se/Fe.data.BYTES_PER_ELEMENT,(Ee+1)*Se/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,Ee,Fe.width,Fe.height,1,Ce,Qe)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,Fe.width,Fe.height,pe.depth,Ce,Fe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Y,je,Fe.width,Fe.height,pe.depth,0,Fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?F&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,Fe.width,Fe.height,pe.depth,Ce,$e,Fe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Y,je,Fe.width,Fe.height,pe.depth,0,Ce,$e,Fe.data)}else{rt&&St&&t.texStorage2D(r.TEXTURE_2D,we,je,dt[0].width,dt[0].height);for(let Y=0,ce=dt.length;Y<ce;Y++)Fe=dt[Y],b.format!==Nn?Ce!==null?rt?F&&t.compressedTexSubImage2D(r.TEXTURE_2D,Y,0,0,Fe.width,Fe.height,Ce,Fe.data):t.compressedTexImage2D(r.TEXTURE_2D,Y,je,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?F&&t.texSubImage2D(r.TEXTURE_2D,Y,0,0,Fe.width,Fe.height,Ce,$e,Fe.data):t.texImage2D(r.TEXTURE_2D,Y,je,Fe.width,Fe.height,0,Ce,$e,Fe.data)}else if(b.isDataArrayTexture)if(rt){if(St&&t.texStorage3D(r.TEXTURE_2D_ARRAY,we,je,pe.width,pe.height,pe.depth),F)if(b.layerUpdates.size>0){const Y=qh(pe.width,pe.height,b.format,b.type);for(const ce of b.layerUpdates){const Se=pe.data.subarray(ce*Y/pe.data.BYTES_PER_ELEMENT,(ce+1)*Y/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ce,pe.width,pe.height,1,Ce,$e,Se)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ce,$e,pe.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,je,pe.width,pe.height,pe.depth,0,Ce,$e,pe.data);else if(b.isData3DTexture)rt?(St&&t.texStorage3D(r.TEXTURE_3D,we,je,pe.width,pe.height,pe.depth),F&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ce,$e,pe.data)):t.texImage3D(r.TEXTURE_3D,0,je,pe.width,pe.height,pe.depth,0,Ce,$e,pe.data);else if(b.isFramebufferTexture){if(St)if(rt)t.texStorage2D(r.TEXTURE_2D,we,je,pe.width,pe.height);else{let Y=pe.width,ce=pe.height;for(let Se=0;Se<we;Se++)t.texImage2D(r.TEXTURE_2D,Se,je,Y,ce,0,Ce,$e,null),Y>>=1,ce>>=1}}else if(dt.length>0){if(rt&&St){const Y=be(dt[0]);t.texStorage2D(r.TEXTURE_2D,we,je,Y.width,Y.height)}for(let Y=0,ce=dt.length;Y<ce;Y++)Fe=dt[Y],rt?F&&t.texSubImage2D(r.TEXTURE_2D,Y,0,0,Ce,$e,Fe):t.texImage2D(r.TEXTURE_2D,Y,je,Ce,$e,Fe);b.generateMipmaps=!1}else if(rt){if(St){const Y=be(pe);t.texStorage2D(r.TEXTURE_2D,we,je,Y.width,Y.height)}F&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ce,$e,pe)}else t.texImage2D(r.TEXTURE_2D,0,je,Ce,$e,pe);m(b)&&p(ee),ke.__version=se.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function me(R,b,V){if(b.image.length!==6)return;const ee=nt(R,b),he=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+V);const se=n.get(he);if(he.version!==se.__version||ee===!0){t.activeTexture(r.TEXTURE0+V);const ke=bt.getPrimaries(bt.workingColorSpace),xe=b.colorSpace===zi?null:bt.getPrimaries(b.colorSpace),De=b.colorSpace===zi||ke===xe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const pt=b.isCompressedTexture||b.image[0].isCompressedTexture,pe=b.image[0]&&b.image[0].isDataTexture,Ce=[];for(let ce=0;ce<6;ce++)!pt&&!pe?Ce[ce]=x(b.image[ce],!0,i.maxCubemapSize):Ce[ce]=pe?b.image[ce].image:b.image[ce],Ce[ce]=We(b,Ce[ce]);const $e=Ce[0],je=s.convert(b.format,b.colorSpace),Fe=s.convert(b.type),dt=v(b.internalFormat,je,Fe,b.colorSpace),rt=b.isVideoTexture!==!0,St=se.__version===void 0||ee===!0,F=he.dataReady;let we=C(b,$e);Je(r.TEXTURE_CUBE_MAP,b);let Y;if(pt){rt&&St&&t.texStorage2D(r.TEXTURE_CUBE_MAP,we,dt,$e.width,$e.height);for(let ce=0;ce<6;ce++){Y=Ce[ce].mipmaps;for(let Se=0;Se<Y.length;Se++){const Ee=Y[Se];b.format!==Nn?je!==null?rt?F&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se,0,0,Ee.width,Ee.height,je,Ee.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se,dt,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se,0,0,Ee.width,Ee.height,je,Fe,Ee.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se,dt,Ee.width,Ee.height,0,je,Fe,Ee.data)}}}else{if(Y=b.mipmaps,rt&&St){Y.length>0&&we++;const ce=be(Ce[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,we,dt,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(pe){rt?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ce[ce].width,Ce[ce].height,je,Fe,Ce[ce].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,dt,Ce[ce].width,Ce[ce].height,0,je,Fe,Ce[ce].data);for(let Se=0;Se<Y.length;Se++){const Qe=Y[Se].image[ce].image;rt?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se+1,0,0,Qe.width,Qe.height,je,Fe,Qe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se+1,dt,Qe.width,Qe.height,0,je,Fe,Qe.data)}}else{rt?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,je,Fe,Ce[ce]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,dt,je,Fe,Ce[ce]);for(let Se=0;Se<Y.length;Se++){const Ee=Y[Se];rt?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se+1,0,0,je,Fe,Ee.image[ce]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se+1,dt,je,Fe,Ee.image[ce])}}}m(b)&&p(r.TEXTURE_CUBE_MAP),se.__version=he.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Re(R,b,V,ee,he,se){const ke=s.convert(V.format,V.colorSpace),xe=s.convert(V.type),De=v(V.internalFormat,ke,xe,V.colorSpace),pt=n.get(b),pe=n.get(V);if(pe.__renderTarget=b,!pt.__hasExternalTextures){const Ce=Math.max(1,b.width>>se),$e=Math.max(1,b.height>>se);he===r.TEXTURE_3D||he===r.TEXTURE_2D_ARRAY?t.texImage3D(he,se,De,Ce,$e,b.depth,0,ke,xe,null):t.texImage2D(he,se,De,Ce,$e,0,ke,xe,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),Me(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ee,he,pe.__webglTexture,0,re(b)):(he===r.TEXTURE_2D||he>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ee,he,pe.__webglTexture,se),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ge(R,b,V){if(r.bindRenderbuffer(r.RENDERBUFFER,R),b.depthBuffer){const ee=b.depthTexture,he=ee&&ee.isDepthTexture?ee.type:null,se=_(b.stencilBuffer,he),ke=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xe=re(b);Me(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,xe,se,b.width,b.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,xe,se,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,se,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ke,r.RENDERBUFFER,R)}else{const ee=b.textures;for(let he=0;he<ee.length;he++){const se=ee[he],ke=s.convert(se.format,se.colorSpace),xe=s.convert(se.type),De=v(se.internalFormat,ke,xe,se.colorSpace),pt=re(b);V&&Me(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,pt,De,b.width,b.height):Me(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pt,De,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,De,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Be(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(b.depthTexture);ee.__renderTarget=b,(!ee.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ne(b.depthTexture,0);const he=ee.__webglTexture,se=re(b);if(b.depthTexture.format===Hs)Me(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,he,0,se):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,he,0);else if(b.depthTexture.format===$s)Me(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,he,0,se):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function it(R){const b=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const ee=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ee){const he=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ee.removeEventListener("dispose",he)};ee.addEventListener("dispose",he),b.__depthDisposeCallback=he}b.__boundDepthTexture=ee}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Be(b.__webglFramebuffer,R)}else if(V){b.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[ee]),b.__webglDepthbuffer[ee]===void 0)b.__webglDepthbuffer[ee]=r.createRenderbuffer(),ge(b.__webglDepthbuffer[ee],R,!1);else{const he=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer[ee];r.bindRenderbuffer(r.RENDERBUFFER,se),r.framebufferRenderbuffer(r.FRAMEBUFFER,he,r.RENDERBUFFER,se)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),ge(b.__webglDepthbuffer,R,!1);else{const ee=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,he),r.framebufferRenderbuffer(r.FRAMEBUFFER,ee,r.RENDERBUFFER,he)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Oe(R,b,V){const ee=n.get(R);b!==void 0&&Re(ee.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&it(R)}function He(R){const b=R.texture,V=n.get(R),ee=n.get(b);R.addEventListener("dispose",P);const he=R.textures,se=R.isWebGLCubeRenderTarget===!0,ke=he.length>1;if(ke||(ee.__webglTexture===void 0&&(ee.__webglTexture=r.createTexture()),ee.__version=b.version,o.memory.textures++),se){V.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[xe]=[];for(let De=0;De<b.mipmaps.length;De++)V.__webglFramebuffer[xe][De]=r.createFramebuffer()}else V.__webglFramebuffer[xe]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let xe=0;xe<b.mipmaps.length;xe++)V.__webglFramebuffer[xe]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(ke)for(let xe=0,De=he.length;xe<De;xe++){const pt=n.get(he[xe]);pt.__webglTexture===void 0&&(pt.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&Me(R)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let xe=0;xe<he.length;xe++){const De=he[xe];V.__webglColorRenderbuffer[xe]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[xe]);const pt=s.convert(De.format,De.colorSpace),pe=s.convert(De.type),Ce=v(De.internalFormat,pt,pe,De.colorSpace,R.isXRRenderTarget===!0),$e=re(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,$e,Ce,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xe,r.RENDERBUFFER,V.__webglColorRenderbuffer[xe])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),ge(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(se){t.bindTexture(r.TEXTURE_CUBE_MAP,ee.__webglTexture),Je(r.TEXTURE_CUBE_MAP,b);for(let xe=0;xe<6;xe++)if(b.mipmaps&&b.mipmaps.length>0)for(let De=0;De<b.mipmaps.length;De++)Re(V.__webglFramebuffer[xe][De],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,De);else Re(V.__webglFramebuffer[xe],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(b)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let xe=0,De=he.length;xe<De;xe++){const pt=he[xe],pe=n.get(pt);t.bindTexture(r.TEXTURE_2D,pe.__webglTexture),Je(r.TEXTURE_2D,pt),Re(V.__webglFramebuffer,R,pt,r.COLOR_ATTACHMENT0+xe,r.TEXTURE_2D,0),m(pt)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let xe=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(xe=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(xe,ee.__webglTexture),Je(xe,b),b.mipmaps&&b.mipmaps.length>0)for(let De=0;De<b.mipmaps.length;De++)Re(V.__webglFramebuffer[De],R,b,r.COLOR_ATTACHMENT0,xe,De);else Re(V.__webglFramebuffer,R,b,r.COLOR_ATTACHMENT0,xe,0);m(b)&&p(xe),t.unbindTexture()}R.depthBuffer&&it(R)}function W(R){const b=R.textures;for(let V=0,ee=b.length;V<ee;V++){const he=b[V];if(m(he)){const se=y(R),ke=n.get(he).__webglTexture;t.bindTexture(se,ke),p(se),t.unbindTexture()}}}const K=[],T=[];function _e(R){if(R.samples>0){if(Me(R)===!1){const b=R.textures,V=R.width,ee=R.height;let he=r.COLOR_BUFFER_BIT;const se=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ke=n.get(R),xe=b.length>1;if(xe)for(let De=0;De<b.length;De++)t.bindFramebuffer(r.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+De,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ke.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+De,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let De=0;De<b.length;De++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(he|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(he|=r.STENCIL_BUFFER_BIT)),xe){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ke.__webglColorRenderbuffer[De]);const pt=n.get(b[De]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,pt,0)}r.blitFramebuffer(0,0,V,ee,0,0,V,ee,he,r.NEAREST),c===!0&&(K.length=0,T.length=0,K.push(r.COLOR_ATTACHMENT0+De),R.depthBuffer&&R.resolveDepthBuffer===!1&&(K.push(se),T.push(se),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,T)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),xe)for(let De=0;De<b.length;De++){t.bindFramebuffer(r.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+De,r.RENDERBUFFER,ke.__webglColorRenderbuffer[De]);const pt=n.get(b[De]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ke.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+De,r.TEXTURE_2D,pt,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const b=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function re(R){return Math.min(i.maxSamples,R.samples)}function Me(R){const b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function de(R){const b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function We(R,b){const V=R.colorSpace,ee=R.format,he=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==bn&&V!==zi&&(bt.getTransfer(V)===Ot?(ee!==Nn||he!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function be(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=X,this.setTexture2D=ne,this.setTexture2DArray=$,this.setTexture3D=le,this.setTextureCube=q,this.rebindTextures=Oe,this.setupRenderTarget=He,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Me}function Av(r,e){function t(n,i=zi){let s;const o=bt.getTransfer(i);if(n===Ai)return r.UNSIGNED_BYTE;if(n===pl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Ju)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return r.BYTE;if(n===Zu)return r.SHORT;if(n===Lr)return r.UNSIGNED_SHORT;if(n===fl)return r.INT;if(n===os)return r.UNSIGNED_INT;if(n===Gn)return r.FLOAT;if(n===Ti)return r.HALF_FLOAT;if(n===Qu)return r.ALPHA;if(n===ed)return r.RGB;if(n===Nn)return r.RGBA;if(n===td)return r.LUMINANCE;if(n===nd)return r.LUMINANCE_ALPHA;if(n===Hs)return r.DEPTH_COMPONENT;if(n===$s)return r.DEPTH_STENCIL;if(n===gl)return r.RED;if(n===xl)return r.RED_INTEGER;if(n===id)return r.RG;if(n===_l)return r.RG_INTEGER;if(n===vl)return r.RGBA_INTEGER;if(n===Uo||n===Fo||n===Bo||n===Oo)if(o===Ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Uo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Uo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gc||n===xc||n===_c||n===vc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===gc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_c)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yc||n===Mc||n===wc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===yc||n===Mc)return o===Ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===wc)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bc||n===Sc||n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===bc)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sc)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tc)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rc)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cc)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pc)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ic)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lc)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dc)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uc)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fc)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===Bc||n===Oc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ko)return o===Ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sd||n===kc||n===zc||n===Hc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ko)return s.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const Rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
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

}`;class Pv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Jt,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new rn({vertexShader:Rv,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new L(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Iv extends ls{constructor(e,t){super();const n=this;let i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const x=new Pv,m=t.getContextAttributes();let p=null,y=null;const v=[],_=[],C=new Q;let A=null;const P=new Mn;P.viewport=new Dt;const I=new Mn;I.viewport=new Dt;const S=[P,I],w=new Om;let D=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let me=v[oe];return me===void 0&&(me=new Da,v[oe]=me),me.getTargetRaySpace()},this.getControllerGrip=function(oe){let me=v[oe];return me===void 0&&(me=new Da,v[oe]=me),me.getGripSpace()},this.getHand=function(oe){let me=v[oe];return me===void 0&&(me=new Da,v[oe]=me),me.getHandSpace()};function G(oe){const me=_.indexOf(oe.inputSource);if(me===-1)return;const Re=v[me];Re!==void 0&&(Re.update(oe.inputSource,oe.frame,l||o),Re.dispatchEvent({type:oe.type,data:oe.inputSource}))}function J(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",ne);for(let oe=0;oe<v.length;oe++){const me=_[oe];me!==null&&(_[oe]=null,v[oe].disconnect(me))}D=null,X=null,x.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,y=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){s=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){a=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(oe){l=oe},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(oe){if(i=oe,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",J),i.addEventListener("inputsourceschange",ne),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,ge=null,Be=null;m.depth&&(Be=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=m.stencil?$s:Hs,ge=m.stencil?Ys:os);const it={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(it),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Wn(d.textureWidth,d.textureHeight,{format:Nn,type:Ai,depthTexture:new yd(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,Re),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Wn(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:Ai,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),nt.setContext(i),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ne(oe){for(let me=0;me<oe.removed.length;me++){const Re=oe.removed[me],ge=_.indexOf(Re);ge>=0&&(_[ge]=null,v[ge].disconnect(Re))}for(let me=0;me<oe.added.length;me++){const Re=oe.added[me];let ge=_.indexOf(Re);if(ge===-1){for(let it=0;it<v.length;it++)if(it>=_.length){_.push(Re),ge=it;break}else if(_[it]===null){_[it]=Re,ge=it;break}if(ge===-1)break}const Be=v[ge];Be&&Be.connect(Re)}}const $=new E,le=new E;function q(oe,me,Re){$.setFromMatrixPosition(me.matrixWorld),le.setFromMatrixPosition(Re.matrixWorld);const ge=$.distanceTo(le),Be=me.projectionMatrix.elements,it=Re.projectionMatrix.elements,Oe=Be[14]/(Be[10]-1),He=Be[14]/(Be[10]+1),W=(Be[9]+1)/Be[5],K=(Be[9]-1)/Be[5],T=(Be[8]-1)/Be[0],_e=(it[8]+1)/it[0],re=Oe*T,Me=Oe*_e,de=ge/(-T+_e),We=de*-T;if(me.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(We),oe.translateZ(de),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),Be[10]===-1)oe.projectionMatrix.copy(me.projectionMatrix),oe.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{const be=Oe+de,R=He+de,b=re-We,V=Me+(ge-We),ee=W*He/R*be,he=K*He/R*be;oe.projectionMatrix.makePerspective(b,V,ee,he,be,R),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function fe(oe,me){me===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(me.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(i===null)return;let me=oe.near,Re=oe.far;x.texture!==null&&(x.depthNear>0&&(me=x.depthNear),x.depthFar>0&&(Re=x.depthFar)),w.near=I.near=P.near=me,w.far=I.far=P.far=Re,(D!==w.near||X!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),D=w.near,X=w.far),P.layers.mask=oe.layers.mask|2,I.layers.mask=oe.layers.mask|4,w.layers.mask=P.layers.mask|I.layers.mask;const ge=oe.parent,Be=w.cameras;fe(w,ge);for(let it=0;it<Be.length;it++)fe(Be[it],ge);Be.length===2?q(w,P,I):w.projectionMatrix.copy(P.projectionMatrix),Te(oe,w,ge)};function Te(oe,me,Re){Re===null?oe.matrix.copy(me.matrixWorld):(oe.matrix.copy(Re.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(me.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(me.projectionMatrix),oe.projectionMatrixInverse.copy(me.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=js*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(oe){c=oe,d!==null&&(d.fixedFoveation=oe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=oe)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let Ae=null;function Je(oe,me){if(h=me.getViewerPose(l||o),g=me,h!==null){const Re=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ge=!1;Re.length!==w.cameras.length&&(w.cameras.length=0,ge=!0);for(let Oe=0;Oe<Re.length;Oe++){const He=Re[Oe];let W=null;if(f!==null)W=f.getViewport(He);else{const T=u.getViewSubImage(d,He);W=T.viewport,Oe===0&&(e.setRenderTargetTextures(y,T.colorTexture,d.ignoreDepthValues?void 0:T.depthStencilTexture),e.setRenderTarget(y))}let K=S[Oe];K===void 0&&(K=new Mn,K.layers.enable(Oe),K.viewport=new Dt,S[Oe]=K),K.matrix.fromArray(He.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(He.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(W.x,W.y,W.width,W.height),Oe===0&&(w.matrix.copy(K.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ge===!0&&w.cameras.push(K)}const Be=i.enabledFeatures;if(Be&&Be.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const Oe=u.getDepthInformation(Re[0]);Oe&&Oe.isValid&&Oe.texture&&x.init(e,Oe,i.renderState)}}for(let Re=0;Re<v.length;Re++){const ge=_[Re],Be=v[Re];ge!==null&&Be!==void 0&&Be.update(ge,me,l||o)}Ae&&Ae(oe,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),g=null}const nt=new Ud;nt.setAnimationLoop(Je),this.setAnimationLoop=function(oe){Ae=oe},this.dispose=function(){}}}const Zi=new ti,Lv=new lt;function Dv(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,fd(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===gn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===gn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,Zi.copy(_),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),m.envMapRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(Zi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Nv(r,e,t,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){const _=v.program;n.uniformBlockBinding(y,_)}function l(y,v){let _=i[y.id];_===void 0&&(g(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",m));const C=v.program;n.updateUBOMapping(y,C);const A=e.render.frame;s[y.id]!==A&&(d(y),s[y.id]=A)}function h(y){const v=u();y.__bindingPointIndex=v;const _=r.createBuffer(),C=y.__size,A=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,C,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const v=i[y.id],_=y.uniforms,C=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let A=0,P=_.length;A<P;A++){const I=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,w=I.length;S<w;S++){const D=I[S];if(f(D,A,S,C)===!0){const X=D.__offset,G=Array.isArray(D.value)?D.value:[D.value];let J=0;for(let ne=0;ne<G.length;ne++){const $=G[ne],le=x($);typeof $=="number"||typeof $=="boolean"?(D.__data[0]=$,r.bufferSubData(r.UNIFORM_BUFFER,X+J,D.__data)):$.isMatrix3?(D.__data[0]=$.elements[0],D.__data[1]=$.elements[1],D.__data[2]=$.elements[2],D.__data[3]=0,D.__data[4]=$.elements[3],D.__data[5]=$.elements[4],D.__data[6]=$.elements[5],D.__data[7]=0,D.__data[8]=$.elements[6],D.__data[9]=$.elements[7],D.__data[10]=$.elements[8],D.__data[11]=0):($.toArray(D.__data,J),J+=le.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,X,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,v,_,C){const A=y.value,P=v+"_"+_;if(C[P]===void 0)return typeof A=="number"||typeof A=="boolean"?C[P]=A:C[P]=A.clone(),!0;{const I=C[P];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return C[P]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(y){const v=y.uniforms;let _=0;const C=16;for(let P=0,I=v.length;P<I;P++){const S=Array.isArray(v[P])?v[P]:[v[P]];for(let w=0,D=S.length;w<D;w++){const X=S[w],G=Array.isArray(X.value)?X.value:[X.value];for(let J=0,ne=G.length;J<ne;J++){const $=G[J],le=x($),q=_%C,fe=q%le.boundary,Te=q+fe;_+=fe,Te!==0&&C-Te<le.storage&&(_+=C-Te),X.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=_,_+=le.storage}}}const A=_%C;return A>0&&(_+=C-A),y.__size=_,y.__cache={},this}function x(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){const v=y.target;v.removeEventListener("dispose",m);const _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function p(){for(const y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:c,update:l,dispose:p}}class Uv{constructor(e={}){const{canvas:t=op(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this.toneMapping=Gi,this.toneMappingExposure=1;const _=this;let C=!1,A=0,P=0,I=null,S=-1,w=null;const D=new Dt,X=new Dt;let G=null;const J=new Ue(0);let ne=0,$=t.width,le=t.height,q=1,fe=null,Te=null;const Ae=new Dt(0,0,$,le),Je=new Dt(0,0,$,le);let nt=!1;const oe=new El;let me=!1,Re=!1;this.transmissionResolutionScale=1;const ge=new lt,Be=new lt,it=new E,Oe=new Dt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let W=!1;function K(){return I===null?q:1}let T=n;function _e(M,U){return t.getContext(M,U)}try{const M={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ul}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),T===null){const U="webgl2";if(T=_e(U,M),T===null)throw _e(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let re,Me,de,We,be,R,b,V,ee,he,se,ke,xe,De,pt,pe,Ce,$e,je,Fe,dt,rt,St,F;function we(){re=new Xx(T),re.init(),rt=new Av(T,re),Me=new Ox(T,re,e,rt),de=new Tv(T,re),Me.reverseDepthBuffer&&d&&de.buffers.depth.setReversed(!0),We=new $x(T),be=new dv,R=new Ev(T,re,de,be,Me,rt,We),b=new zx(_),V=new Wx(_),ee=new e0(T),St=new Fx(T,ee),he=new qx(T,ee,We,St),se=new Kx(T,he,ee,We),je=new jx(T,Me,R),pe=new kx(be),ke=new uv(_,b,V,re,Me,St,pe),xe=new Dv(_,be),De=new pv,pt=new yv(re),$e=new Ux(_,b,V,de,se,f,c),Ce=new bv(_,se,Me),F=new Nv(T,We,Me,de),Fe=new Bx(T,re,We),dt=new Yx(T,re,We),We.programs=ke.programs,_.capabilities=Me,_.extensions=re,_.properties=be,_.renderLists=De,_.shadowMap=Ce,_.state=de,_.info=We}we();const Y=new Iv(_,T);this.xr=Y,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const M=re.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=re.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(M){M!==void 0&&(q=M,this.setSize($,le,!1))},this.getSize=function(M){return M.set($,le)},this.setSize=function(M,U,O=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=M,le=U,t.width=Math.floor(M*q),t.height=Math.floor(U*q),O===!0&&(t.style.width=M+"px",t.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set($*q,le*q).floor()},this.setDrawingBufferSize=function(M,U,O){$=M,le=U,q=O,t.width=Math.floor(M*O),t.height=Math.floor(U*O),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(D)},this.getViewport=function(M){return M.copy(Ae)},this.setViewport=function(M,U,O,k){M.isVector4?Ae.set(M.x,M.y,M.z,M.w):Ae.set(M,U,O,k),de.viewport(D.copy(Ae).multiplyScalar(q).round())},this.getScissor=function(M){return M.copy(Je)},this.setScissor=function(M,U,O,k){M.isVector4?Je.set(M.x,M.y,M.z,M.w):Je.set(M,U,O,k),de.scissor(X.copy(Je).multiplyScalar(q).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(M){de.setScissorTest(nt=M)},this.setOpaqueSort=function(M){fe=M},this.setTransparentSort=function(M){Te=M},this.getClearColor=function(M){return M.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,O=!0){let k=0;if(M){let B=!1;if(I!==null){const ue=I.texture.format;B=ue===vl||ue===_l||ue===xl}if(B){const ue=I.texture.type,Pe=ue===Ai||ue===os||ue===Lr||ue===Ys||ue===pl||ue===ml,ze=$e.getClearColor(),Ve=$e.getClearAlpha(),ot=ze.r,at=ze.g,Ze=ze.b;Pe?(g[0]=ot,g[1]=at,g[2]=Ze,g[3]=Ve,T.clearBufferuiv(T.COLOR,0,g)):(x[0]=ot,x[1]=at,x[2]=Ze,x[3]=Ve,T.clearBufferiv(T.COLOR,0,x))}else k|=T.COLOR_BUFFER_BIT}U&&(k|=T.DEPTH_BUFFER_BIT),O&&(k|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),$e.dispose(),De.dispose(),pt.dispose(),be.dispose(),b.dispose(),V.dispose(),se.dispose(),St.dispose(),F.dispose(),ke.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Fn),Y.removeEventListener("sessionend",ai),on.stop()};function ce(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const M=We.autoReset,U=Ce.enabled,O=Ce.autoUpdate,k=Ce.needsUpdate,B=Ce.type;we(),We.autoReset=M,Ce.enabled=U,Ce.autoUpdate=O,Ce.needsUpdate=k,Ce.type=B}function Ee(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Qe(M){const U=M.target;U.removeEventListener("dispose",Qe),Ut(U)}function Ut(M){Rt(M),be.remove(M)}function Rt(M){const U=be.get(M).programs;U!==void 0&&(U.forEach(function(O){ke.releaseProgram(O)}),M.isShaderMaterial&&ke.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,O,k,B,ue){U===null&&(U=He);const Pe=B.isMesh&&B.matrixWorld.determinant()<0,ze=Kn(M,U,O,k,B);de.setMaterial(k,Pe);let Ve=O.index,ot=1;if(k.wireframe===!0){if(Ve=he.getWireframeAttribute(O),Ve===void 0)return;ot=2}const at=O.drawRange,Ze=O.attributes.position;let wt=at.start*ot,Et=(at.start+at.count)*ot;ue!==null&&(wt=Math.max(wt,ue.start*ot),Et=Math.min(Et,(ue.start+ue.count)*ot)),Ve!==null?(wt=Math.max(wt,0),Et=Math.min(Et,Ve.count)):Ze!=null&&(wt=Math.max(wt,0),Et=Math.min(Et,Ze.count));const z=Et-wt;if(z<0||z===1/0)return;St.setup(B,k,ze,O,Ve);let ie,te=Fe;if(Ve!==null&&(ie=ee.get(Ve),te=dt,te.setIndex(ie)),B.isMesh)k.wireframe===!0?(de.setLineWidth(k.wireframeLinewidth*K()),te.setMode(T.LINES)):te.setMode(T.TRIANGLES);else if(B.isLine){let Z=k.linewidth;Z===void 0&&(Z=1),de.setLineWidth(Z*K()),B.isLineSegments?te.setMode(T.LINES):B.isLineLoop?te.setMode(T.LINE_LOOP):te.setMode(T.LINE_STRIP)}else B.isPoints?te.setMode(T.POINTS):B.isSprite&&te.setMode(T.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Qi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),te.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))te.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Z=B._multiDrawStarts,Ne=B._multiDrawCounts,ye=B._multiDrawCount,st=Ve?ee.get(Ve).bytesPerElement:1,et=be.get(k).currentProgram.getUniforms();for(let tt=0;tt<ye;tt++)et.setValue(T,"_gl_DrawID",tt),te.render(Z[tt]/st,Ne[tt])}else if(B.isInstancedMesh)te.renderInstances(wt,z,B.count);else if(O.isInstancedBufferGeometry){const Z=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Ne=Math.min(O.instanceCount,Z);te.renderInstances(wt,z,Ne)}else te.render(wt,z)};function Tt(M,U,O){M.transparent===!0&&M.side===qt&&M.forceSinglePass===!1?(M.side=gn,M.needsUpdate=!0,jn(M,U,O),M.side=ei,M.needsUpdate=!0,jn(M,U,O),M.side=qt):jn(M,U,O)}this.compile=function(M,U,O=null){O===null&&(O=M),p=pt.get(O),p.init(U),v.push(p),O.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),M!==O&&M.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const k=new Set;return M.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ue=B.material;if(ue)if(Array.isArray(ue))for(let Pe=0;Pe<ue.length;Pe++){const ze=ue[Pe];Tt(ze,O,B),k.add(ze)}else Tt(ue,O,B),k.add(ue)}),p=v.pop(),k},this.compileAsync=function(M,U,O=null){const k=this.compile(M,U,O);return new Promise(B=>{function ue(){if(k.forEach(function(Pe){be.get(Pe).currentProgram.isReady()&&k.delete(Pe)}),k.size===0){B(M);return}setTimeout(ue,10)}re.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let tn=null;function ln(M){tn&&tn(M)}function Fn(){on.stop()}function ai(){on.start()}const on=new Ud;on.setAnimationLoop(ln),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(M){tn=M,Y.setAnimationLoop(M),M===null?on.stop():on.start()},Y.addEventListener("sessionstart",Fn),Y.addEventListener("sessionend",ai),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(U),U=Y.getCamera()),M.isScene===!0&&M.onBeforeRender(_,M,U,I),p=pt.get(M,v.length),p.init(U),v.push(p),Be.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),oe.setFromProjectionMatrix(Be),Re=this.localClippingEnabled,me=pe.init(this.clippingPlanes,Re),m=De.get(M,y.length),m.init(),y.push(m),Y.enabled===!0&&Y.isPresenting===!0){const ue=_.xr.getDepthSensingMesh();ue!==null&&En(ue,U,-1/0,_.sortObjects)}En(M,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(fe,Te),W=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,W&&$e.addToRenderList(m,M),this.info.render.frame++,me===!0&&pe.beginShadows();const O=p.state.shadowsArray;Ce.render(O,M,U),me===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=m.opaque,B=m.transmissive;if(p.setupLights(),U.isArrayCamera){const ue=U.cameras;if(B.length>0)for(let Pe=0,ze=ue.length;Pe<ze;Pe++){const Ve=ue[Pe];xn(k,B,M,Ve)}W&&$e.render(M);for(let Pe=0,ze=ue.length;Pe<ze;Pe++){const Ve=ue[Pe];Ci(m,M,Ve,Ve.viewport)}}else B.length>0&&xn(k,B,M,U),W&&$e.render(M),Ci(m,M,U);I!==null&&P===0&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),M.isScene===!0&&M.onAfterRender(_,M,U),St.resetDefaultState(),S=-1,w=null,v.pop(),v.length>0?(p=v[v.length-1],me===!0&&pe.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function En(M,U,O,k){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)O=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||oe.intersectsSprite(M)){k&&Oe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Be);const Pe=se.update(M),ze=M.material;ze.visible&&m.push(M,Pe,ze,O,Oe.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||oe.intersectsObject(M))){const Pe=se.update(M),ze=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Oe.copy(M.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Oe.copy(Pe.boundingSphere.center)),Oe.applyMatrix4(M.matrixWorld).applyMatrix4(Be)),Array.isArray(ze)){const Ve=Pe.groups;for(let ot=0,at=Ve.length;ot<at;ot++){const Ze=Ve[ot],wt=ze[Ze.materialIndex];wt&&wt.visible&&m.push(M,Pe,wt,O,Oe.z,Ze)}}else ze.visible&&m.push(M,Pe,ze,O,Oe.z,null)}}const ue=M.children;for(let Pe=0,ze=ue.length;Pe<ze;Pe++)En(ue[Pe],U,O,k)}function Ci(M,U,O,k){const B=M.opaque,ue=M.transmissive,Pe=M.transparent;p.setupLightsView(O),me===!0&&pe.setGlobalState(_.clippingPlanes,O),k&&de.viewport(D.copy(k)),B.length>0&&An(B,U,O),ue.length>0&&An(ue,U,O),Pe.length>0&&An(Pe,U,O),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function xn(M,U,O,k){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new Wn(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Ti:Ai,minFilter:Mi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace}));const ue=p.state.transmissionRenderTarget[k.id],Pe=k.viewport||D;ue.setSize(Pe.z*_.transmissionResolutionScale,Pe.w*_.transmissionResolutionScale);const ze=_.getRenderTarget();_.setRenderTarget(ue),_.getClearColor(J),ne=_.getClearAlpha(),ne<1&&_.setClearColor(16777215,.5),_.clear(),W&&$e.render(O);const Ve=_.toneMapping;_.toneMapping=Gi;const ot=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),me===!0&&pe.setGlobalState(_.clippingPlanes,k),An(M,O,k),R.updateMultisampleRenderTarget(ue),R.updateRenderTargetMipmap(ue),re.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Ze=0,wt=U.length;Ze<wt;Ze++){const Et=U[Ze],z=Et.object,ie=Et.geometry,te=Et.material,Z=Et.group;if(te.side===qt&&z.layers.test(k.layers)){const Ne=te.side;te.side=gn,te.needsUpdate=!0,ci(z,O,k,ie,te,Z),te.side=Ne,te.needsUpdate=!0,at=!0}}at===!0&&(R.updateMultisampleRenderTarget(ue),R.updateRenderTargetMipmap(ue))}_.setRenderTarget(ze),_.setClearColor(J,ne),ot!==void 0&&(k.viewport=ot),_.toneMapping=Ve}function An(M,U,O){const k=U.isScene===!0?U.overrideMaterial:null;for(let B=0,ue=M.length;B<ue;B++){const Pe=M[B],ze=Pe.object,Ve=Pe.geometry,ot=k===null?Pe.material:k,at=Pe.group;ze.layers.test(O.layers)&&ci(ze,U,O,Ve,ot,at)}}function ci(M,U,O,k,B,ue){M.onBeforeRender(_,U,O,k,B,ue),M.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),B.onBeforeRender(_,U,O,k,M,ue),B.transparent===!0&&B.side===qt&&B.forceSinglePass===!1?(B.side=gn,B.needsUpdate=!0,_.renderBufferDirect(O,U,k,B,M,ue),B.side=ei,B.needsUpdate=!0,_.renderBufferDirect(O,U,k,B,M,ue),B.side=qt):_.renderBufferDirect(O,U,k,B,M,ue),M.onAfterRender(_,U,O,k,B,ue)}function jn(M,U,O){U.isScene!==!0&&(U=He);const k=be.get(M),B=p.state.lights,ue=p.state.shadowsArray,Pe=B.state.version,ze=ke.getParameters(M,B.state,ue,U,O),Ve=ke.getProgramCacheKey(ze);let ot=k.programs;k.environment=M.isMeshStandardMaterial?U.environment:null,k.fog=U.fog,k.envMap=(M.isMeshStandardMaterial?V:b).get(M.envMap||k.environment),k.envMapRotation=k.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,ot===void 0&&(M.addEventListener("dispose",Qe),ot=new Map,k.programs=ot);let at=ot.get(Ve);if(at!==void 0){if(k.currentProgram===at&&k.lightsStateVersion===Pe)return hi(M,ze),at}else ze.uniforms=ke.getUniforms(M),M.onBeforeCompile(ze,_),at=ke.acquireProgram(ze,Ve),ot.set(Ve,at),k.uniforms=ze.uniforms;const Ze=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ze.clippingPlanes=pe.uniform),hi(M,ze),k.needsLights=hs(M),k.lightsStateVersion=Pe,k.needsLights&&(Ze.ambientLightColor.value=B.state.ambient,Ze.lightProbe.value=B.state.probe,Ze.directionalLights.value=B.state.directional,Ze.directionalLightShadows.value=B.state.directionalShadow,Ze.spotLights.value=B.state.spot,Ze.spotLightShadows.value=B.state.spotShadow,Ze.rectAreaLights.value=B.state.rectArea,Ze.ltc_1.value=B.state.rectAreaLTC1,Ze.ltc_2.value=B.state.rectAreaLTC2,Ze.pointLights.value=B.state.point,Ze.pointLightShadows.value=B.state.pointShadow,Ze.hemisphereLights.value=B.state.hemi,Ze.directionalShadowMap.value=B.state.directionalShadowMap,Ze.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ze.spotShadowMap.value=B.state.spotShadowMap,Ze.spotLightMatrix.value=B.state.spotLightMatrix,Ze.spotLightMap.value=B.state.spotLightMap,Ze.pointShadowMap.value=B.state.pointShadowMap,Ze.pointShadowMatrix.value=B.state.pointShadowMatrix),k.currentProgram=at,k.uniformsList=null,at}function li(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=zo.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function hi(M,U){const O=be.get(M);O.outputColorSpace=U.outputColorSpace,O.batching=U.batching,O.batchingColor=U.batchingColor,O.instancing=U.instancing,O.instancingColor=U.instancingColor,O.instancingMorph=U.instancingMorph,O.skinning=U.skinning,O.morphTargets=U.morphTargets,O.morphNormals=U.morphNormals,O.morphColors=U.morphColors,O.morphTargetsCount=U.morphTargetsCount,O.numClippingPlanes=U.numClippingPlanes,O.numIntersection=U.numClipIntersection,O.vertexAlphas=U.vertexAlphas,O.vertexTangents=U.vertexTangents,O.toneMapping=U.toneMapping}function Kn(M,U,O,k,B){U.isScene!==!0&&(U=He),R.resetTextureUnits();const ue=U.fog,Pe=k.isMeshStandardMaterial?U.environment:null,ze=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:bn,Ve=(k.isMeshStandardMaterial?V:b).get(k.envMap||Pe),ot=k.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,at=!!O.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ze=!!O.morphAttributes.position,wt=!!O.morphAttributes.normal,Et=!!O.morphAttributes.color;let z=Gi;k.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(z=_.toneMapping);const ie=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,te=ie!==void 0?ie.length:0,Z=be.get(k),Ne=p.state.lights;if(me===!0&&(Re===!0||M!==w)){const ut=M===w&&k.id===S;pe.setState(k,M,ut)}let ye=!1;k.version===Z.__version?(Z.needsLights&&Z.lightsStateVersion!==Ne.state.version||Z.outputColorSpace!==ze||B.isBatchedMesh&&Z.batching===!1||!B.isBatchedMesh&&Z.batching===!0||B.isBatchedMesh&&Z.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Z.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Z.instancing===!1||!B.isInstancedMesh&&Z.instancing===!0||B.isSkinnedMesh&&Z.skinning===!1||!B.isSkinnedMesh&&Z.skinning===!0||B.isInstancedMesh&&Z.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Z.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Z.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Z.instancingMorph===!1&&B.morphTexture!==null||Z.envMap!==Ve||k.fog===!0&&Z.fog!==ue||Z.numClippingPlanes!==void 0&&(Z.numClippingPlanes!==pe.numPlanes||Z.numIntersection!==pe.numIntersection)||Z.vertexAlphas!==ot||Z.vertexTangents!==at||Z.morphTargets!==Ze||Z.morphNormals!==wt||Z.morphColors!==Et||Z.toneMapping!==z||Z.morphTargetsCount!==te)&&(ye=!0):(ye=!0,Z.__version=k.version);let st=Z.currentProgram;ye===!0&&(st=jn(k,U,B));let et=!1,tt=!1,yt=!1;const Xe=st.getUniforms(),ht=Z.uniforms;if(de.useProgram(st.program)&&(et=!0,tt=!0,yt=!0),k.id!==S&&(S=k.id,tt=!0),et||w!==M){de.buffers.depth.getReversed()?(ge.copy(M.projectionMatrix),cp(ge),lp(ge),Xe.setValue(T,"projectionMatrix",ge)):Xe.setValue(T,"projectionMatrix",M.projectionMatrix),Xe.setValue(T,"viewMatrix",M.matrixWorldInverse);const vt=Xe.map.cameraPosition;vt!==void 0&&vt.setValue(T,it.setFromMatrixPosition(M.matrixWorld)),Me.logarithmicDepthBuffer&&Xe.setValue(T,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Xe.setValue(T,"isOrthographic",M.isOrthographicCamera===!0),w!==M&&(w=M,tt=!0,yt=!0)}if(B.isSkinnedMesh){Xe.setOptional(T,B,"bindMatrix"),Xe.setOptional(T,B,"bindMatrixInverse");const ut=B.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),Xe.setValue(T,"boneTexture",ut.boneTexture,R))}B.isBatchedMesh&&(Xe.setOptional(T,B,"batchingTexture"),Xe.setValue(T,"batchingTexture",B._matricesTexture,R),Xe.setOptional(T,B,"batchingIdTexture"),Xe.setValue(T,"batchingIdTexture",B._indirectTexture,R),Xe.setOptional(T,B,"batchingColorTexture"),B._colorsTexture!==null&&Xe.setValue(T,"batchingColorTexture",B._colorsTexture,R));const mt=O.morphAttributes;if((mt.position!==void 0||mt.normal!==void 0||mt.color!==void 0)&&je.update(B,O,st),(tt||Z.receiveShadow!==B.receiveShadow)&&(Z.receiveShadow=B.receiveShadow,Xe.setValue(T,"receiveShadow",B.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(ht.envMap.value=Ve,ht.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&U.environment!==null&&(ht.envMapIntensity.value=U.environmentIntensity),tt&&(Xe.setValue(T,"toneMappingExposure",_.toneMappingExposure),Z.needsLights&&Pi(ht,yt),ue&&k.fog===!0&&xe.refreshFogUniforms(ht,ue),xe.refreshMaterialUniforms(ht,k,q,le,p.state.transmissionRenderTarget[M.id]),zo.upload(T,li(Z),ht,R)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(zo.upload(T,li(Z),ht,R),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Xe.setValue(T,"center",B.center),Xe.setValue(T,"modelViewMatrix",B.modelViewMatrix),Xe.setValue(T,"normalMatrix",B.normalMatrix),Xe.setValue(T,"modelMatrix",B.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const ut=k.uniformsGroups;for(let vt=0,$t=ut.length;vt<$t;vt++){const Zt=ut[vt];F.update(Zt,st),F.bind(Zt,st)}}return st}function Pi(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function hs(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(M,U,O){be.get(M.texture).__webglTexture=U,be.get(M.depthTexture).__webglTexture=O;const k=be.get(M);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=O===void 0,k.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,U){const O=be.get(M);O.__webglFramebuffer=U,O.__useDefaultFramebuffer=U===void 0};const us=T.createFramebuffer();this.setRenderTarget=function(M,U=0,O=0){I=M,A=U,P=O;let k=!0,B=null,ue=!1,Pe=!1;if(M){const Ve=be.get(M);if(Ve.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(T.FRAMEBUFFER,null),k=!1;else if(Ve.__webglFramebuffer===void 0)R.setupRenderTarget(M);else if(Ve.__hasExternalTextures)R.rebindTextures(M,be.get(M.texture).__webglTexture,be.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Ze=M.depthTexture;if(Ve.__boundDepthTexture!==Ze){if(Ze!==null&&be.has(Ze)&&(M.width!==Ze.image.width||M.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(M)}}const ot=M.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(Pe=!0);const at=be.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(at[U])?B=at[U][O]:B=at[U],ue=!0):M.samples>0&&R.useMultisampledRTT(M)===!1?B=be.get(M).__webglMultisampledFramebuffer:Array.isArray(at)?B=at[O]:B=at,D.copy(M.viewport),X.copy(M.scissor),G=M.scissorTest}else D.copy(Ae).multiplyScalar(q).floor(),X.copy(Je).multiplyScalar(q).floor(),G=nt;if(O!==0&&(B=us),de.bindFramebuffer(T.FRAMEBUFFER,B)&&k&&de.drawBuffers(M,B),de.viewport(D),de.scissor(X),de.setScissorTest(G),ue){const Ve=be.get(M.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ve.__webglTexture,O)}else if(Pe){const Ve=be.get(M.texture),ot=U;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ve.__webglTexture,O,ot)}else if(M!==null&&O!==0){const Ve=be.get(M.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ve.__webglTexture,O)}S=-1},this.readRenderTargetPixels=function(M,U,O,k,B,ue,Pe){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Pe!==void 0&&(ze=ze[Pe]),ze){de.bindFramebuffer(T.FRAMEBUFFER,ze);try{const Ve=M.texture,ot=Ve.format,at=Ve.type;if(!Me.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-k&&O>=0&&O<=M.height-B&&T.readPixels(U,O,k,B,rt.convert(ot),rt.convert(at),ue)}finally{const Ve=I!==null?be.get(I).__webglFramebuffer:null;de.bindFramebuffer(T.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(M,U,O,k,B,ue,Pe){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Pe!==void 0&&(ze=ze[Pe]),ze){const Ve=M.texture,ot=Ve.format,at=Ve.type;if(!Me.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=M.width-k&&O>=0&&O<=M.height-B){de.bindFramebuffer(T.FRAMEBUFFER,ze);const Ze=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ze),T.bufferData(T.PIXEL_PACK_BUFFER,ue.byteLength,T.STREAM_READ),T.readPixels(U,O,k,B,rt.convert(ot),rt.convert(at),0);const wt=I!==null?be.get(I).__webglFramebuffer:null;de.bindFramebuffer(T.FRAMEBUFFER,wt);const Et=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await ap(T,Et,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ze),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ue),T.deleteBuffer(Ze),T.deleteSync(Et),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,U=null,O=0){M.isTexture!==!0&&(Qi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,M=arguments[1]);const k=Math.pow(2,-O),B=Math.floor(M.image.width*k),ue=Math.floor(M.image.height*k),Pe=U!==null?U.x:0,ze=U!==null?U.y:0;R.setTexture2D(M,0),T.copyTexSubImage2D(T.TEXTURE_2D,O,0,0,Pe,ze,B,ue),de.unbindTexture()};const j=T.createFramebuffer(),ve=T.createFramebuffer();this.copyTextureToTexture=function(M,U,O=null,k=null,B=0,ue=null){M.isTexture!==!0&&(Qi("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,M=arguments[1],U=arguments[2],ue=arguments[3]||0,O=null),ue===null&&(B!==0?(Qi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=B,B=0):ue=0);let Pe,ze,Ve,ot,at,Ze,wt,Et,z;const ie=M.isCompressedTexture?M.mipmaps[ue]:M.image;if(O!==null)Pe=O.max.x-O.min.x,ze=O.max.y-O.min.y,Ve=O.isBox3?O.max.z-O.min.z:1,ot=O.min.x,at=O.min.y,Ze=O.isBox3?O.min.z:0;else{const mt=Math.pow(2,-B);Pe=Math.floor(ie.width*mt),ze=Math.floor(ie.height*mt),M.isDataArrayTexture?Ve=ie.depth:M.isData3DTexture?Ve=Math.floor(ie.depth*mt):Ve=1,ot=0,at=0,Ze=0}k!==null?(wt=k.x,Et=k.y,z=k.z):(wt=0,Et=0,z=0);const te=rt.convert(U.format),Z=rt.convert(U.type);let Ne;U.isData3DTexture?(R.setTexture3D(U,0),Ne=T.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(R.setTexture2DArray(U,0),Ne=T.TEXTURE_2D_ARRAY):(R.setTexture2D(U,0),Ne=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,U.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,U.unpackAlignment);const ye=T.getParameter(T.UNPACK_ROW_LENGTH),st=T.getParameter(T.UNPACK_IMAGE_HEIGHT),et=T.getParameter(T.UNPACK_SKIP_PIXELS),tt=T.getParameter(T.UNPACK_SKIP_ROWS),yt=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,ie.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ie.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,ot),T.pixelStorei(T.UNPACK_SKIP_ROWS,at),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ze);const Xe=M.isDataArrayTexture||M.isData3DTexture,ht=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){const mt=be.get(M),ut=be.get(U),vt=be.get(mt.__renderTarget),$t=be.get(ut.__renderTarget);de.bindFramebuffer(T.READ_FRAMEBUFFER,vt.__webglFramebuffer),de.bindFramebuffer(T.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Zt=0;Zt<Ve;Zt++)Xe&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,be.get(M).__webglTexture,B,Ze+Zt),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,be.get(U).__webglTexture,ue,z+Zt)),T.blitFramebuffer(ot,at,Pe,ze,wt,Et,Pe,ze,T.DEPTH_BUFFER_BIT,T.NEAREST);de.bindFramebuffer(T.READ_FRAMEBUFFER,null),de.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(B!==0||M.isRenderTargetTexture||be.has(M)){const mt=be.get(M),ut=be.get(U);de.bindFramebuffer(T.READ_FRAMEBUFFER,j),de.bindFramebuffer(T.DRAW_FRAMEBUFFER,ve);for(let vt=0;vt<Ve;vt++)Xe?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,mt.__webglTexture,B,Ze+vt):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,mt.__webglTexture,B),ht?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ut.__webglTexture,ue,z+vt):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,ut.__webglTexture,ue),B!==0?T.blitFramebuffer(ot,at,Pe,ze,wt,Et,Pe,ze,T.COLOR_BUFFER_BIT,T.NEAREST):ht?T.copyTexSubImage3D(Ne,ue,wt,Et,z+vt,ot,at,Pe,ze):T.copyTexSubImage2D(Ne,ue,wt,Et,ot,at,Pe,ze);de.bindFramebuffer(T.READ_FRAMEBUFFER,null),de.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else ht?M.isDataTexture||M.isData3DTexture?T.texSubImage3D(Ne,ue,wt,Et,z,Pe,ze,Ve,te,Z,ie.data):U.isCompressedArrayTexture?T.compressedTexSubImage3D(Ne,ue,wt,Et,z,Pe,ze,Ve,te,ie.data):T.texSubImage3D(Ne,ue,wt,Et,z,Pe,ze,Ve,te,Z,ie):M.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,ue,wt,Et,Pe,ze,te,Z,ie.data):M.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,ue,wt,Et,ie.width,ie.height,te,ie.data):T.texSubImage2D(T.TEXTURE_2D,ue,wt,Et,Pe,ze,te,Z,ie);T.pixelStorei(T.UNPACK_ROW_LENGTH,ye),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,st),T.pixelStorei(T.UNPACK_SKIP_PIXELS,et),T.pixelStorei(T.UNPACK_SKIP_ROWS,tt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,yt),ue===0&&U.generateMipmaps&&T.generateMipmap(Ne),de.unbindTexture()},this.copyTextureToTexture3D=function(M,U,O=null,k=null,B=0){return M.isTexture!==!0&&(Qi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,k=arguments[1]||null,M=arguments[2],U=arguments[3],B=arguments[4]||0),Qi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,U,O,k,B)},this.initRenderTarget=function(M){be.get(M).__webglFramebuffer===void 0&&R.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?R.setTextureCube(M,0):M.isData3DTexture?R.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?R.setTexture2DArray(M,0):R.setTexture2D(M,0),de.unbindTexture()},this.resetState=function(){A=0,P=0,I=null,de.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}}const zd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class or{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Fv=new la(-1,1,1,-1,0,1);class Bv extends Ct{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}}const Ov=new Bv;class Bl{constructor(e){this._mesh=new L(Ov,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Fv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class kv extends or{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof rn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Fr.clone(e.uniforms),this.material=new rn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Bl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class xu extends or{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class zv extends or{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Hv{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Q);this._width=n.width,this._height=n.height,t=new Wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ti}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new kv(zd),this.copyPass.material.blending=Si,this.clock=new Nd}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}xu!==void 0&&(o instanceof xu?n=!0:o instanceof zv&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Vv extends or{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ue}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const Gv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class er extends or{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Q(e.x,e.y):new Q(256,256),this.clearColor=new Ue(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Wn(s,o,{type:Ti}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Wn(s,o,{type:Ti});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Wn(s,o,{type:Ti});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=Gv;this.highPassUniforms=Fr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Q(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=zd;this.copyUniforms=Fr.clone(h.uniforms),this.blendMaterial=new rn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:mn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ue,this.oldClearAlpha=1,this.basic=new Ge,this.fsQuad=new Bl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new Q(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=er.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=er.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new rn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Q(.5,.5)},direction:{value:new Q(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new rn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}er.BlurDirectionX=new Q(1,0);er.BlurDirectionY=new Q(0,1);const Wv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Xv extends or{constructor(){super();const e=Wv;this.uniforms=Fr.clone(e.uniforms),this.material=new _m({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Bl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},bt.getTransfer(this._outputColorSpace)===Ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Vu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Gu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Wu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===dl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Yu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ol="our-new-year-island-config-v1";function qv(r,e,t,n){const[i,s,o,a]=n,c=`
  <svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
    <defs>
      <linearGradient id="g${r}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${i}" />
        <stop offset="100%" stop-color="${s}" />
      </linearGradient>
    </defs>
    <rect width="600" height="600" fill="url(#g${r})"/>
    <circle cx="480" cy="110" r="95" fill="${o}" opacity="0.22"/>
    <circle cx="110" cy="490" r="130" fill="${o}" opacity="0.16"/>
    <circle cx="300" cy="240" r="110" fill="rgba(255,255,255,0.14)" stroke="${o}" stroke-width="3" stroke-dasharray="8 8"/>
    <text x="300" y="268" font-size="96" text-anchor="middle">${a}</text>
    <text x="300" y="405" font-family="Georgia, serif" font-size="38" font-weight="bold" fill="#fff8ec" text-anchor="middle">${_u(e)}</text>
    <text x="300" y="458" font-family="sans-serif" font-size="22" fill="rgba(255,248,236,0.88)" text-anchor="middle">${_u(t.slice(0,38))}</text>
    <text x="300" y="545" font-family="sans-serif" font-size="16" letter-spacing="4" fill="${o}" text-anchor="middle">MEMORY 0${r+1} · ADD YOUR PHOTO</text>
  </svg>`;return"data:image/svg+xml;utf8,"+encodeURIComponent(c)}function _u(r){return String(r).replace(/[<>&'"]/g,e=>({"<":"&lt;",">":"&gt;","&":"&amp;","'":"&apos;",'"':"&quot;"})[e])}const vu=[["#1d2671","#c33764","#ffd89b","💫"],["#134e5e","#71b280","#fff0b3","🌙"],["#42275a","#734b6d","#ffc6a8","☕"],["#0f2027","#2c5364","#f7d794","🌊"],["#614385","#516395","#ffcfdf","🎆"],["#3a1c71","#d76d77","#ffaf7b","🌅"],["#232526","#414345","#f5d76e","🎶"],["#1f4037","#99f2c8","#ffeaa7","🌿"],["#4b1248","#f0c27b","#fff6dc","🏮"],["#141e30","#243b55","#f8cdda","💖"]],ki={senderName:"Shubham",recipientName:"My Love",year:2027,subtitle:"The last night of 2026, made just for you",letter:`Every laugh we shared, every late-night talk, every quiet moment where just sitting next to you felt like home — that is my favorite part of 2026.

If I could keep one thing from this year forever, it wouldn't be a place or a date. It would be us.

Thank you for being my safe harbor, my favorite adventure, and the reason midnight feels so bright. Here is to every sunrise waiting for us in 2027.`,finalMessage:`Happy New Year, my love! 🎆

No matter how fast time moves or where 2027 takes us, I promise to keep choosing you — in the loud celebrations, in the quiet chai evenings, and in every ordinary day in between.

Always yours.`,leaveSuggestions:["Our silly fights","Overthinking","The distance","Late replies"],promiseSuggestions:["See each other more","Never sleep angry","One big trip together","Always choose us"],starMemories:["The first time we talked for hours and forgot to check the clock.","That laugh of yours that instantly makes my worst day feel lighter.","Every small random text that made me smile at my phone like an idiot.","Knowing I always have someone in my corner, no matter what.","Right here, right now — stepping into a brand-new year with you."],quizQuestions:[{q:'Who said "I love you" first?',a:"A",b:"B",note:"And it was the best moment ever."},{q:"Who takes longer to get ready?",a:"A",b:"B",note:"Always worth the wait though!"},{q:"Who falls asleep first on late-night calls?",a:"A",b:"B",note:"Still stays on the line anyway."},{q:"Who gets more excited for food?",a:"A",b:"B",note:"Snacks are basically a love language."},{q:"Who misses the other one more?",a:"A",b:"B",note:"Trick question — it’s a tie! 💖"}],wishes:["Endless road trips together","More sleepy Sunday mornings","A thousand more sunsets with you","Laughing till our stomachs hurt","No distance, just warm hugs","Two cups of chai on rainy days","Always being each other’s home","Dancing in the kitchen at 1 AM"],photos:[{title:"How It Started",caption:"The spark that changed my whole year",url:""},{title:"Favorite Evening",caption:"Time always slows down with you",url:""},{title:"Two Glasses of Chai",caption:"My favorite kind of conversation",url:""},{title:"By the Water",caption:"Calm waves and your smile",url:""},{title:"Under the Lights",caption:"You outshine every lantern here",url:""},{title:"Golden Hour",caption:"Chasing sunsets with my favorite person",url:""},{title:"Our Soundtrack",caption:"Every song reminds me of you",url:""},{title:"Little Adventures",caption:"Anywhere is better with you",url:""},{title:"Midnight Wishes",caption:"All of mine start with your name",url:""},{title:"Here’s to 2027",caption:"So many more memories to come",url:""}],lookA:{shirt:"#246662",pants:"#23385d",hair:"#261e1a",skin:"#e6b899"},lookB:{shirt:"#d8bfa8",pants:"#472534",hair:"#3b241c",skin:"#f0cab0"}};function Gr(r,e){if(r.url&&r.url.trim())return r.url;const t=vu[e%vu.length];return qv(e,r.title||`Memory ${e+1}`,r.caption||"",t)}function Yv(){try{const r=localStorage.getItem(Ol);if(!r)return structuredClone(ki);const e=JSON.parse(r);return{...structuredClone(ki),...e,photos:ki.photos.map((t,n)=>{var i;return{...t,...((i=e.photos)==null?void 0:i[n])||{}}}),starMemories:ki.starMemories.map((t,n)=>{var i;return((i=e.starMemories)==null?void 0:i[n])??t}),quizQuestions:Array.isArray(e.quizQuestions)&&e.quizQuestions.length?e.quizQuestions:structuredClone(ki.quizQuestions)}}catch{return structuredClone(ki)}}function $v(r){try{return localStorage.setItem(Ol,JSON.stringify(r)),!0}catch{return!1}}function jv(){try{localStorage.removeItem(Ol)}catch{}return structuredClone(ki)}const Kv=24;function Os(r){return Kv+Math.sin(r*3+.4)*.9+Math.cos(r*5-.7)*.55}const N={start:[0,0,21.6],gate:[0,0,17.6],clock:[0,0,0],balloon:[-14.2,0,-6.2],dance:[-14.6,0,4.4],tea:[-6.8,0,-13.6],booth:[7.6,0,-14.2],lanterns:[-11.5,0,-14.8],bonfire:[13.2,0,10.6],fireworks:[-15.8,0,12.2],circles:[-2.4,0,5.2],sky:[9.8,0,-5.6],quiz:[15.4,0,-6.4],pop:[9.4,0,15.2],pierStart:[21.5,0,0],letter:[31.5,0,0],sunriseBench:[34.2,0,0],boat:[20.5,0,12.5]},Hd=[[-5.6,0,11.4],[-15.8,0,-1],[5.4,0,-9.2],[16.2,0,4.6],[-2.8,0,-16.8]],Vd=[{pos:[-2.8,0,14.5],yaw:Math.PI/2,zone:"Memory Lane"},{pos:[2.8,0,11.6],yaw:-Math.PI/2,zone:"Memory Lane"},{pos:[-2.8,0,8.6],yaw:Math.PI/2,zone:"Memory Lane"},{pos:[-11.5,0,-8.5],yaw:.7,zone:"Balloon Banner"},{pos:[4.2,0,-16],yaw:.2,zone:"Photo Booth"},{pos:[-12,0,-11.5],yaw:.9,zone:"Lantern Beach"},{pos:[23.8,0,-2.1],yaw:0,zone:"Sunrise Pier"},{pos:[11.5,0,13.8],yaw:-2.4,zone:"Bonfire Beach"},{pos:[14.8,0,8.8],yaw:-1.02,zone:"Fireworks Corner"},{pos:[-10.8,0,6.2],yaw:1.5,zone:"Dance Floor"}],Zv=[[0,0,2.55],[-14.2,-6.2,1.85],[-6.8,-13.6,1.65],[7.6,-14.2,1.95],[13.2,10.6,1.55],[15.4,-6.4,1.45],[9.8,-5.6,1.35],[-15.8,12.2,1.25],[-11.5,-14.8,1.4],[9.4,15.2,1.15]],Gd=[{id:"clock",x:0,z:0,icon:"🕛",label:"Clock Tower"},{id:"gate",x:N.gate[0],z:N.gate[2],icon:"🎀",label:"Entrance Gate"},{id:"balloon",x:N.balloon[0],z:N.balloon[2],icon:"🎈",label:"Hot-Air Balloon"},{id:"dance",x:N.dance[0],z:N.dance[2],icon:"💃",label:"Dance Floor"},{id:"tea",x:N.tea[0],z:N.tea[2],icon:"☕",label:"Chai Corner"},{id:"booth",x:N.booth[0],z:N.booth[2],icon:"📸",label:"Photo Booth"},{id:"lanterns",x:N.lanterns[0],z:N.lanterns[2],icon:"🏮",label:"Lantern Beach"},{id:"letter",x:28,z:0,icon:"💌",label:"Sunrise Pier"},{id:"bonfire",x:N.bonfire[0],z:N.bonfire[2],icon:"🔥",label:"Farewell Fire"},{id:"fireworks",x:N.fireworks[0],z:N.fireworks[2],icon:"🎆",label:"Fireworks Beach"},{id:"circles",x:N.circles[0],z:N.circles[2],icon:"✨",label:"Two Lights"},{id:"sky",x:N.sky[0],z:N.sky[2],icon:"✍️",label:"Sky Desk"},{id:"quiz",x:N.quiz[0],z:N.quiz[2],icon:"❓",label:"You or Me?"},{id:"pop",x:N.pop[0],z:N.pop[2],icon:"🎯",label:"Wish Balloons"},{id:"boat",x:N.boat[0],z:N.boat[2],icon:"⛵",label:"Little Boat"}],ks=[{pos:[0,18,42],to:[0,12,30],look:[0,3.5,0],ms:2600,title:"Our New Year Island"},{pos:[-22,6,4],to:[-18,8,-2],look:[N.balloon[0],4.8,N.balloon[2]],ms:2300,title:"The Midnight Balloon"},{pos:[14,4.5,19],to:[12,3.5,16],look:[N.bonfire[0],1.2,N.bonfire[2]],ms:2200,title:"The Farewell Fire"},{pos:[20,4.5,10],to:[25,3.2,6],look:[33,1,0],ms:2300,title:"The Sunrise Pier"},{pos:[0,3.8,28],to:[0,3.4,26],look:[0,1.4,18],ms:2e3,title:""}];function Wd(r){return[{id:"gate",icon:"🎀",label:"Enter the island",target:N.gate,thought:"What’s through the gate?",dialogue:[{who:"A",text:`It’s the last night of ${r.year-1}, ${r.recipientName}. I saved it for us.`},{who:"B",text:"A whole island? Just for the two of us?"},{who:"A",text:"Just us. Come, it all begins through that gate."}]},{id:"lane",icon:"🖼️",label:"Look back at us",target:Vd[0].pos,thought:"Are those our photos?",dialogue:[{who:"A",text:"Before the new year, one last look at our memories."}]},{id:"stars",icon:"⭐",label:"Find fallen stars",target:Hd[0],thought:"Something is glowing over there…",dialogue:[{who:"B",text:"Wait… why has the big clock stopped?"},{who:"A",text:"Its five stars fell all over the island. No stars, no midnight."},{who:"B",text:"Then let’s find them together!"}]},{id:"clock",icon:"🕛",label:"Wake the clock",target:N.clock,thought:"The clock needs its stars!",dialogue:[{who:"B",text:"We found all five! Back to the clock tower!"}]},{id:"leave",icon:"🔥",label:"Let something go",target:N.bonfire,thought:"Is that a bonfire?",dialogue:[{who:"B",text:"It’s ticking again! What do we do until midnight?"},{who:"A",text:"There’s a fire on the beach. Let’s burn what we don’t want to carry with us."}]},{id:"letter",icon:"💌",label:"Letter on the pier",target:N.letter,thought:"Something’s waiting on the pier…",dialogue:[{who:"A",text:"I left something for you, out on the pier. Above the water."}]},{id:"wish",icon:"🏮",label:`Promise for ${r.year}`,target:N.lanterns,thought:"Look, floating lanterns!",dialogue:[{who:"B",text:"Now it’s my turn. Come to the lantern beach, let’s make a promise."}]},{id:"midnight",icon:"🎆",label:"Meet midnight",target:N.clock,thought:"It’s almost midnight!",dialogue:[{who:"A",text:"Look at the clock! It’s almost time."},{who:"B",text:"Quick, back to the tower!"}]},{id:"dawn",icon:"🌅",label:"Watch the first sunrise",target:N.sunriseBench,thought:"Shall we watch the sunrise on the pier?",dialogue:[{who:"B",text:"Come sit with me at the end of the pier…"}]}]}const Jc=[{id:"x-balloon",icon:"🎈",label:"Fly the hot-air balloon"},{id:"x-boat",icon:"⛵",label:"Sail the bay in the little boat"},{id:"x-dance",icon:"💃",label:"Dance together on the dance floor"},{id:"x-chai",icon:"☕",label:"Have two glasses of chai"},{id:"x-booth",icon:"📸",label:"Take a photo at the 2027 booth"},{id:"x-bonfire",icon:"🔥",label:"Sit together by the bonfire"},{id:"x-firework",icon:"🎆",label:"Light fireworks on the beach"},{id:"x-circles",icon:"✨",label:"Stand together in the two lights"},{id:"x-quiz",icon:"❓",label:'Play "You or Me?" quiz'},{id:"x-pop",icon:"🎯",label:"Pop the wish balloons"},{id:"x-sky",icon:"✍️",label:"Write a message in the sky"},{id:"x-carry",icon:"🤗",label:"Carry your partner around"}];function ar(r,e){const t=document.createElement("canvas");return t.width=r,t.height=e,[t,t.getContext("2d")]}function Xd(){const[r,e]=ar(128,128),t=e.createRadialGradient(64,64,2,64,64,62);return t.addColorStop(0,"rgba(255, 252, 235, 1)"),t.addColorStop(.18,"rgba(255, 230, 170, 0.82)"),t.addColorStop(.45,"rgba(255, 196, 110, 0.28)"),t.addColorStop(1,"rgba(255, 170, 80, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new Yt(r)}function Jv(){const[r,e]=ar(512,512);e.fillStyle="#84a572",e.fillRect(0,0,512,512);for(let n=0;n<320;n++){const i=Math.random()*512,s=Math.random()*512,o=14+Math.random()*38;e.fillStyle=n%3===0?"rgba(154, 186, 126, 0.22)":n%3===1?"rgba(104, 138, 90, 0.16)":"rgba(176, 198, 138, 0.14)",e.beginPath(),e.arc(i,s,o,0,Math.PI*2),e.fill()}const t=new Yt(r);return t.wrapS=t.wrapT=Yn,t.repeat.set(3,3),t.colorSpace=Lt,t}function Qv(){const[r,e]=ar(512,512);e.fillStyle="#ddd4be",e.fillRect(0,0,512,512);for(let n=0;n<420;n++)e.fillStyle=n%2===0?"rgba(255,250,236,0.22)":"rgba(182,168,142,0.14)",e.beginPath(),e.ellipse(Math.random()*512,Math.random()*512,10+Math.random()*26,3+Math.random()*6,.15,0,Math.PI*2),e.fill();const t=new Yt(r);return t.wrapS=t.wrapT=Yn,t.repeat.set(3,3),t.colorSpace=Lt,t}function ey(r=1.4,e=4.6){const[t,n]=ar(512,512);n.fillStyle="#ada799",n.fillRect(0,0,512,512);const i=["#e4ddd0","#dcd4c5","#ece5d9","#d4ccbd","#e2dacb"],s=9,o=512/s;for(let c=0;c<s;c++){let l=c%2*-36;for(;l<512;){const h=60+(c*19+Math.floor(Math.abs(l)))%28,u=5;n.fillStyle="rgba(92, 86, 76, 0.22)",n.beginPath(),n.roundRect(l+u,c*o+u+2,h-u*2,o-u*2,14),n.fill(),n.fillStyle=i[Math.abs(Math.floor(l+c*3))%i.length],n.beginPath(),n.roundRect(l+u,c*o+u,h-u*2,o-u*2,14),n.fill(),n.fillStyle="rgba(255,255,255,0.22)",n.beginPath(),n.roundRect(l+u+5,c*o+u+3,h-u*2-14,(o-u*2)*.34,8),n.fill(),l+=h}}const a=new Yt(t);return a.wrapS=a.wrapT=Yn,a.repeat.set(r,e),a.colorSpace=Lt,a}function Qc(r="#a57f58",e="#694d32",t=8){const[n,i]=ar(512,512);i.fillStyle=r,i.fillRect(0,0,512,512);const s=512/t;for(let a=0;a<t;a++){const c=(a%3-1)*8;i.fillStyle=`rgba(${c>0?255:0},${c>0?235:0},${c>0?200:0},${Math.abs(c)/140})`,i.fillRect(0,a*s,512,s);for(let l=0;l<14;l++)i.fillStyle=l%2===0?"rgba(60,40,20,0.08)":"rgba(255,240,210,0.06)",i.fillRect(0,a*s+Math.random()*s,512,2+Math.random()*3);i.fillStyle=e,i.fillRect(0,a*s,512,4)}const o=new Yt(n);return o.wrapS=o.wrapT=Yn,o.colorSpace=Lt,o}function yu(r="#cd6888"){const[e,t]=ar(256,256);t.fillStyle=r,t.fillRect(0,0,256,256);for(let i=0;i<256;i+=12){t.fillStyle="rgba(255,255,255,0.14)",t.fillRect(i,0,5,256),t.fillStyle="rgba(0,0,0,0.13)",t.fillRect(i+6,0,4,256);for(let s=0;s<256;s+=14)t.strokeStyle="rgba(255,255,255,0.18)",t.lineWidth=2,t.beginPath(),t.moveTo(i+1,s),t.lineTo(i+5,s+7),t.lineTo(i+9,s),t.stroke()}const n=new Yt(e);return n.wrapS=n.wrapT=Yn,n.repeat.set(3,2),n.colorSpace=Lt,n}function ty(r=.34,e){const t=new oa;for(let i=0;i<10;i++){const s=i%2===0?r:r*.44,o=i/10*Math.PI*2+Math.PI/2;i===0?t.moveTo(Math.cos(o)*s,Math.sin(o)*s):t.lineTo(Math.cos(o)*s,Math.sin(o)*s)}t.closePath();const n=new $r(t,{depth:.08,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2});return n.center(),new L(n,e)}function qd(r,e,t){const n=new Yt(r);n.colorSpace=Lt;const i=new Ge({map:n,transparent:!0}),s=new qe,o=new L(new cn(e,t),i),a=new L(new cn(e,t),i);return a.rotation.y=Math.PI,a.position.z=-.02,s.add(o,a),{group:s,tex:n}}function ny(){const r=new cn(1.12,3.35,2,7),e=r.attributes.position;for(let t=0;t<e.count;t++){const n=e.getX(t),i=Math.max(0,e.getY(t)+1.675),s=Math.max(0,Math.min(1,i/3.35)),o=Math.sin(Math.pow(s,.65)*Math.PI)*1.15;e.setX(t,n*o),e.setZ(t,-Math.pow(s,1.78)*1.38-Math.abs(n)*.22),e.setY(t,i)}return r.computeVertexNormals(),r}function iy(r,e,t=10){const n=document.createElement("canvas");n.width=256,n.height=128;const i=n.getContext("2d"),s=256/t;for(let a=0;a<t;a++)i.fillStyle=a%2===0?r:e,i.fillRect(a*s,0,s,128);const o=new Yt(n);return o.colorSpace=Lt,o}function Mu(r){const e=new qe,t=[{x:0,rz:0,rx:.08,h:.56,r:.075},{x:-.09,rz:.34,rx:.05,h:.44,r:.065},{x:.09,rz:-.32,rx:-.05,h:.46,r:.065},{x:.02,rz:.14,rx:-.22,h:.38,r:.06}];for(const n of t){const i=new L(new Vn(n.r,n.h,3),r);i.position.set(n.x,n.h*.44,0),i.rotation.set(n.rx,n.x*4,n.rz),e.add(i)}return e}function sy(r,e,t,n,i){const s=new qe;s.position.set(n,0,i);const o=new ae({color:e,roughness:.6,transparent:!0,opacity:1}),a=new Ge({color:t,transparent:!0,opacity:1}),c=new L(new Ye(.16,.24,.18,10),o);c.position.y=.09;const l=new L(new Ye(.058,.092,2.38,10),o);l.position.y=1.28,l.castShadow=!0;const h=new L(new Ye(.12,.075,.14,10),o);h.position.y=2.45;const u=new L(new ct(.28,18,14),a);u.position.y=2.7,s.add(c,l,h,u);const d=r(s,0,2.7,0,1.9,16771258,.42);return s.userData.occluder={kind:"fade",x:n,z:i,radius:.85,topY:3.1,mats:[{mat:o,base:1},{mat:a,base:1},{mat:d.material,base:.42}]},s}function ry(r,e){const t=Xd(),n={water:null,waterMat:null,skyMat:null,stars:null,moon:null,sun:null,ambientLight:null,moonLight:null,clockHandHour:null,clockHandMin:null,clockBall:null,clockBallLight:null,clockStarMats:[],photoHeartGroup:null,photoHeartBaseY:7.8,yearSignMesh:null,yearSignTex:null,palmCrowns:[],shimmerHalos:[],occluders:[],glowTex:t,rebuildMosaic:null,spawnPhotoHeart:null,setYearSign:null,lightClockStars:null},i=(z,ie,te,Z,Ne=1,ye=16769960,st=.4)=>{const et=new bi(new Qn({map:t,color:ye,transparent:!0,opacity:st,depthWrite:!1,blending:mn}));return et.position.set(ie,te,Z),et.scale.set(Ne,Ne,1),z.add(et),n.shimmerHalos.push({sprite:et,base:st,phase:Math.random()*Math.PI*2}),et},s=(z,ie,te=3.8,Z=16765578,Ne=.12)=>{const ye=new L(new cn(te*2,te*2),new Ge({map:t,color:Z,transparent:!0,opacity:Ne,depthWrite:!1,blending:mn}));ye.rotation.x=-Math.PI/2,ye.position.set(z,.08,ie),r.add(ye)},o=new ct(180,36,22),a=new rn({side:gn,depthWrite:!1,uniforms:{uTop:{value:new Ue("#131b4a")},uMid:{value:new Ue("#222e66")},uHorizon:{value:new Ue("#39467a")}},vertexShader:"varying vec3 vPos; void main() { vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHorizon; varying vec3 vPos;
      void main() {
        float h = normalize(vPos).y;
        vec3 col = mix(uHorizon, uMid, smoothstep(-0.06, 0.24, h));
        col = mix(col, uTop, smoothstep(0.22, 0.78, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `});r.add(new L(o,a)),n.skyMat=a;const c=1350,l=new Float32Array(c*3);for(let z=0;z<c;z++){const ie=Math.random()*Math.PI*2,te=Math.acos(Math.random()*.84+.08),Z=148;l[z*3]=Z*Math.sin(te)*Math.cos(ie),l[z*3+1]=Z*Math.cos(te),l[z*3+2]=Z*Math.sin(te)*Math.sin(ie)}const h=new Ct;h.setAttribute("position",new Ht(l,3)),n.stars=new vi(h,new Zn({color:16775404,size:.56,transparent:!0,opacity:.88})),r.add(n.stars);const u=new qe;u.position.set(24,22,-68);const d=new bi(new Qn({map:t,color:16773842,transparent:!0,opacity:.36,depthWrite:!1,blending:mn}));d.scale.set(20,20,1),u.add(d);const f=document.createElement("canvas");f.width=256,f.height=256;const g=f.getContext("2d");g.fillStyle="#fff9eb",g.beginPath(),g.arc(128,128,72,0,Math.PI*2),g.fill(),g.globalCompositeOperation="destination-out",g.beginPath(),g.arc(162,106,62,0,Math.PI*2),g.fill();const x=new bi(new Qn({map:new Yt(f),transparent:!0,depthWrite:!1}));x.scale.set(8.6,8.6,1),u.add(x),r.add(u),n.moon=u;const m=new qe,p=new L(new ct(9.6,28,28),new Ge({color:16776694}));m.add(p),i(m,0,0,0,36,16773332,.52),m.position.set(112,-16,0),r.add(m),n.sun=m;const y=new Ge({color:"#1b2654",transparent:!0,opacity:.72});for(let z=0;z<16;z++){const ie=z/16*Math.PI*2,te=122+z%3*14,Z=new L(new ct(30+z%3*11,20,14),y);Z.position.set(Math.cos(ie)*te,-12+z%2*2.5,Math.sin(ie)*te),Z.scale.set(2.1,.48+z%3*.1,.75),Z.lookAt(0,Z.position.y,0),r.add(Z)}const v=new Float32Array(540);for(let z=0;z<180;z++){const ie=Math.random()*Math.PI*2,te=104+Math.random()*14;v[z*3]=Math.cos(ie)*te,v[z*3+1]=.4+Math.random()*1.4,v[z*3+2]=Math.sin(ie)*te}const _=new Ct;_.setAttribute("position",new Ht(v,3)),r.add(new vi(_,new Zn({color:16772024,size:.48,transparent:!0,opacity:.65})));const C=new Lm(12110069,7307876,1.42);r.add(C),n.ambientLight=C;const A=new Dd(16773596,1.18);A.position.set(18,36,18),A.castShadow=!0,A.shadow.mapSize.set(2048,2048),A.shadow.camera.near=6,A.shadow.camera.far=115;const P=38;A.shadow.camera.left=-P,A.shadow.camera.right=P,A.shadow.camera.top=P,A.shadow.camera.bottom=-P,A.shadow.bias=-5e-4,A.shadow.radius=2.2,r.add(A),n.moonLight=A;const I=(z,ie,te,Z,Ne,ye=0)=>{const st=new Jo(16765582,Z,Ne,1.6);st.position.set(z,ie,te),r.add(st),ye>0&&s(z,te,ye,16766354,.11)};I(0,5.2,4.5,2,22,6.2),I(0,3.8,12.2,1.6,14,3.8),I(0,3.8,17.5,1.6,14,3.8),I(N.balloon[0],3.5,N.balloon[2],1.3,12,3.2),I(N.tea[0],2.5,N.tea[2]+.8,1.5,12,3),I(N.booth[0],2.6,N.booth[2]+.8,1.5,12,3),I(N.lanterns[0],2.2,N.lanterns[2],1.8,12,3.5);const S=new cn(340,340,64,64);S.rotateX(-Math.PI/2);const w=new rn({uniforms:{uTime:{value:0},uDeep:{value:new Ue("#1a3366")},uShallow:{value:new Ue("#428ea8")},uFoam:{value:new Ue("#e8f4fa")},uLightDir:{value:new E(.38,.34,-.86).normalize()},uSunColor:{value:new Ue("#fff2d4")}},vertexShader:`
      uniform float uTime; varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        wp.y += sin(wp.x * 0.16 + uTime * 0.85) * 0.08 + cos(wp.z * 0.15 + uTime * 0.72) * 0.07;
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime; uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uFoam;
      uniform vec3 uLightDir; uniform vec3 uSunColor; varying vec3 vWorldPos;
      void main() {
        float dist = length(vWorldPos.xz);
        float coastR = 24.4 + sin(atan(vWorldPos.z, vWorldPos.x) * 3.0 + 0.4) * 0.9 + cos(atan(vWorldPos.z, vWorldPos.x) * 5.0 - 0.7) * 0.55;
        float shore = 1.0 - smoothstep(coastR - 0.5, coastR + 6.5, dist);
        vec3 col = mix(uDeep, uShallow, shore * 0.92);

        float w1 = sin(vWorldPos.x * 0.42 + uTime * 0.9 + sin(vWorldPos.z * 0.28) * 1.3);
        float w2 = cos(vWorldPos.z * 0.48 - uTime * 0.75 + cos(vWorldPos.x * 0.32) * 1.1);
        float w3 = sin((vWorldPos.x + vWorldPos.z) * 0.65 + uTime * 1.1) * 0.5;
        vec3 N = normalize(vec3((w1 + w3) * 0.038, 1.0, (w2 - w3) * 0.038));

        float foamWave = abs(dist - (coastR + 0.35 + sin(uTime * 1.3 + atan(vWorldPos.z, vWorldPos.x) * 4.0) * 0.22));
        float foam = smoothstep(0.68, 0.08, foamWave);
        col = mix(col, uFoam, foam * 0.72);

        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 H = normalize(uLightDir + V);
        float spec = pow(max(dot(N, H), 0.0), 48.0);
        col += uSunColor * spec * 0.18;

        float fade = smoothstep(48.0, 155.0, dist);
        col = mix(col, vec3(0.18, 0.24, 0.46), fade * 0.55);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),D=new L(S,w);D.position.y=-.35,r.add(D),n.water=D,n.waterMat=w;const X=(z,ie,te)=>{const Z=new oa,Ne=80;for(let et=0;et<=Ne;et++){const tt=et/Ne*Math.PI*2,yt=Os(tt)*z;et===0?Z.moveTo(Math.cos(tt)*yt,Math.sin(tt)*yt):Z.lineTo(Math.cos(tt)*yt,Math.sin(tt)*yt)}const ye=new $r(Z,{depth:.9,bevelEnabled:!0,bevelThickness:.22,bevelSize:.4,bevelSegments:4});ye.rotateX(Math.PI/2);const st=new L(ye,te);return st.position.y=ie,st.receiveShadow=!0,st},G=new ae({map:Qv(),color:15130576,roughness:.94}),J=new ae({map:Jv(),color:9022328,roughness:.95});r.add(X(1.02,-.27,G)),r.add(X(.77,-.21,J));const ne=new L(new Ye(7.35,7.55,.08,64),new ae({color:15065044,roughness:.88}));ne.position.y=.025,ne.receiveShadow=!0,r.add(ne);const $=new ae({color:6065054,roughness:.72}),le=40;for(let z=0;z<le;z++){const ie=z/le*Math.PI*2,te=new L(new Le(.62,.025,.56),$);te.position.set(Math.cos(ie)*5.85,.072,Math.sin(ie)*5.85),te.rotation.y=-ie+Math.PI/2,te.receiveShadow=!0,r.add(te)}const q=new L(new ss(4.15,4.32,64),new Ge({color:15193760,side:qt}));q.rotation.x=-Math.PI/2,q.position.y=.072,r.add(q);const fe=ey(1.3,4.5),Te=new ae({map:fe,color:15130579,roughness:.9,side:qt}),Ae=(z,ie=2)=>{const te=new is(z.map(([Xe,ht])=>new E(Xe,.055,ht))),Z=30,Ne=[],ye=[],st=[],et=te.getLength();for(let Xe=0;Xe<=Z;Xe++){const ht=Xe/Z,mt=te.getPoint(ht),ut=te.getTangent(ht),vt=new E(-ut.z,0,ut.x).normalize(),$t=ie/2;if(Ne.push(mt.x-vt.x*$t,mt.y,mt.z-vt.z*$t),Ne.push(mt.x+vt.x*$t,mt.y,mt.z+vt.z*$t),ye.push(0,ht*(et/4.2)),ye.push(1,ht*(et/4.2)),Xe<Z){const Zt=Xe*2;st.push(Zt,Zt+2,Zt+1,Zt+1,Zt+2,Zt+3)}}const tt=new Ct;tt.setAttribute("position",new ft(Ne,3)),tt.setAttribute("uv",new ft(ye,2)),tt.setIndex(st),tt.computeVertexNormals();const yt=new L(tt,Te);yt.receiveShadow=!0,r.add(yt)};Ae([[0,6.2],[0,14.5],[0,21.8]],3.6),Ae([[0,-6.2],[-4,-10.5],[N.tea[0],N.tea[2]+.8]],1.85),Ae([[0,-6.2],[3.5,-10.5],[N.booth[0],N.booth[2]+1]],1.85),Ae([[-6.2,0],[-10.5,-3.5],[N.balloon[0],N.balloon[2]]],1.85),Ae([[-6.2,2],[-10.5,3.8],[N.dance[0],N.dance[2]]],1.9),Ae([[6.2,0],[13.5,0],[N.pierStart[0],N.pierStart[2]]],2.2),Ae([[5.8,3.2],[9.5,7.2],[N.bonfire[0],N.bonfire[2]]],1.75),Ae([[-4.8,5.2],[-10.2,8.8],[N.fireworks[0],N.fireworks[2]]],1.65),Ae([[5.8,-2.5],[10.5,-4.5],[N.quiz[0],N.quiz[2]]],1.65),Ae([[12.8,9.2],[16.2,11.2],[N.boat[0]-2.6,N.boat[2]-1.6]],1.55);const Je=new ae({map:fe,color:14867407,roughness:.92});[[-1.15,22.15,.72,.48],[.05,22.25,.85,.52],[1.22,22.1,.68,.46],[-.65,22.8,.62,.42],[.65,22.9,.7,.45]].forEach(([z,ie,te,Z])=>{const Ne=new L(new Ye(te,te*1.06,.06,12),Je);Ne.position.set(z,.045,ie),Ne.scale.set(1,1,Z/te),Ne.receiveShadow=!0,r.add(Ne)});const nt=new Ge({color:16774360}),oe=new Ge({color:6054517}),me=(z,ie,te=.68,Z=7,Ne=!1,ye=.72)=>{const st=[];for(let tt=0;tt<=10;tt++){const yt=tt/10,Xe=new E().lerpVectors(z,ie,yt);Xe.y-=Math.sin(yt*Math.PI)*te,st.push(Xe)}const et=new is(st);r.add(new L(new Ri(et,12,.015,4,!1),oe));for(let tt=1;tt<Z;tt++){const yt=et.getPoint(tt/Z),Xe=new L(new ct(.075,8,8),nt);if(Xe.position.copy(yt),r.add(Xe),ye>0&&i(r,yt.x,yt.y,yt.z,ye,16769180,.42),Ne){const ht=[13193058,4550300,15256952,3903362,15130576],mt=new L(new Vn(.14,.28,3),new Ge({color:ht[tt%ht.length],side:qt}));mt.position.set(yt.x,yt.y-.28,yt.z),mt.rotation.x=Math.PI,r.add(mt)}}},Re=new ae({color:15591647,roughness:.64}),ge=new ae({color:3829624,roughness:.6}),Be=new ae({color:14333020,roughness:.34,metalness:.56}),it=(z,ie,te=4.25)=>{const Z=new L(new Ye(.06,.082,te,10),Re);Z.position.set(z,te/2,ie),Z.castShadow=!0;const Ne=new L(new Ye(.2,.26,.22,6),ge);Ne.position.set(z,.11,ie);const ye=new L(new ct(.125,10,10),Be);ye.position.set(z,te+.04,ie),r.add(Z,Ne,ye)},Oe=[16.5,13,9.5,6];Oe.forEach(z=>{it(-3.35,z,4.2),it(3.35,z,4.2),me(new E(-3.35,3.98,z),new E(3.35,3.98,z),.72,8,!0,.72)});for(let z=0;z<Oe.length-1;z++)me(new E(-3.35,3.98,Oe[z]),new E(-3.35,3.98,Oe[z+1]),.4,5,!1,.62),me(new E(3.35,3.98,Oe[z]),new E(3.35,3.98,Oe[z+1]),.4,5,!1,.62);const He=[];for(let z=0;z<6;z++){const ie=z/6*Math.PI*2+.52,te=Math.cos(ie)*6.95,Z=Math.sin(ie)*6.95;it(te,Z,4.1),He.push(new E(te,3.92,Z)),me(new E(te,3.92,Z),new E(Math.cos(ie)*2.1,3.65,Math.sin(ie)*2.1),.62,6,z%2===0,.66)}for(let z=0;z<He.length;z++)me(He[z],He[(z+1)%He.length],.56,7,!0,.6);new Ge({color:16775398}),[[-4.3,18.8],[4.3,18.8],[-4.4,11.4],[4.4,11.4],[-8.6,5.2],[8.8,4.8],[-8.2,-5.8],[5.8,-11.6],[-3.4,-12.8],[16.5,-2.5],[16.5,2.5],[10.2,6.2],[9.6,12.2]].forEach(([z,ie])=>{const te=sy(i,3488847,16775398,z,ie);r.add(te),n.occluders.push(te.userData.occluder)});const W=new qe,K=new ae({color:15788768,roughness:.78}),T=new ae({color:2384486,roughness:.62}),_e=new L(new Ye(2.75,2.95,.24,4),K);_e.position.y=.12,_e.rotation.y=Math.PI/4,_e.receiveShadow=!0;const re=new L(new Ye(2.38,2.58,.24,4),K);re.position.y=.36,re.rotation.y=Math.PI/4,re.receiveShadow=!0;const Me=new L(new Le(3.26,.42,3.26),T);Me.position.y=.68;const de=new L(new Le(3.32,.1,3.32),Be);de.position.y=.92,W.add(_e,re,Me,de);const We=new L(new Ye(1.88,2.28,3,4),K);We.position.y=2.42,We.rotation.y=Math.PI/4,We.castShadow=!0,We.receiveShadow=!0,W.add(We);const be=new L(new yi(.56,.95,6,14),new ae({color:7029032,roughness:.78}));be.position.set(0,1.56,1.48),be.scale.z=.24;const R=new L(new ct(.06,10,10),Be);R.position.set(.36,1.52,1.62),W.add(be,R);const b=new Ge({color:16773320});for(const[z,ie,te]of[[1.48,0,Math.PI/2],[-1.48,0,-Math.PI/2],[0,-1.48,Math.PI]]){const Z=new L(new cn(.46,.85),b);Z.position.set(z,2.55,ie),Z.rotation.y=te,W.add(Z)}const V=new L(new Le(3.52,.22,3.52),T);V.position.y=3.88;const ee=new L(new Le(3.82,.22,3.82),Be);ee.position.y=4.08;const he=new L(new Le(3.38,3.1,3.38),K);he.position.y=5.72,he.castShadow=!0;const se=new L(new Le(3.78,.22,3.78),Be);se.position.y=7.34,W.add(V,ee,he,se);const ke=document.createElement("canvas");ke.width=512,ke.height=512;const xe=ke.getContext("2d");xe.fillStyle="#f8f2e4",xe.beginPath(),xe.arc(256,256,240,0,Math.PI*2),xe.fill(),xe.lineWidth=20,xe.strokeStyle="#c9a148",xe.stroke(),xe.fillStyle="#2d3142",xe.font="bold 46px Georgia, serif",xe.textAlign="center",xe.textBaseline="middle";for(let z=1;z<=12;z++){const ie=z/12*Math.PI*2-Math.PI/2;xe.fillText(String(z),256+Math.cos(ie)*168,256+Math.sin(ie)*168)}const De=new Yt(ke);De.colorSpace=Lt;const pt=new ae({map:De,emissive:16772806,emissiveMap:De,emissiveIntensity:.22,roughness:.55});[[0,0,0,5.74,1.72],[0,Math.PI,0,5.74,-1.72],[0,Math.PI/2,1.72,5.74,0],[0,-Math.PI/2,-1.72,5.74,0]].forEach(([z,ie,te,Z,Ne])=>{const ye=new L(new Or(1.18,48),pt);ye.position.set(te,Z,Ne),ye.rotation.set(z,ie,0),W.add(ye)});const pe=new qe;pe.position.set(0,5.74,1.78),pe.add(new L(new Le(.13,.56,.05),new Ge({color:2366744})).translateY(.24));const Ce=new qe;Ce.position.set(0,5.74,1.81),Ce.add(new L(new Le(.085,.84,.05),new Ge({color:13187657})).translateY(.37));const $e=new L(new Ye(.09,.09,.08,12),Be);$e.rotation.x=Math.PI/2,$e.position.set(0,5.74,1.82),W.add(pe,Ce,$e),n.clockHandHour=pe,n.clockHandMin=Ce;for(let z=0;z<5;z++){const ie=(z-2)/2,te=new ae({color:10134194,emissive:16771238,emissiveIntensity:.14,roughness:.35}),Z=ty(.34,te);Z.position.set(ie*1.56,7.12-Math.abs(ie)*.48,1.8),W.add(Z),n.clockStarMats.push(te)}n.lightClockStars=z=>{n.clockStarMats.forEach((ie,te)=>{te<z&&(ie.color.set(16776690),ie.emissive.set(16770716),ie.emissiveIntensity=1.4)})};const je=new L(new Le(2.3,.7,2.3),K);je.position.y=7.78;const Fe=new L(new Vn(2.68,2.15,4),T);Fe.position.y=9.15,Fe.rotation.y=Math.PI/4,Fe.castShadow=!0;const dt=new L(new Ye(.08,.12,7.2,10),Be);dt.position.y=13.4;const rt=new L(new ct(.26,12,12),new Ge({color:16775654}));rt.position.y=17,i(W,0,17,0,2.2,16772282,.65),W.add(je,Fe,dt,rt);const St=document.createElement("canvas");St.width=512,St.height=256;const F=St.getContext("2d"),we=new Yt(St);we.colorSpace=Lt;const Y=new L(new ct(2.2,32,24),new ae({map:we,emissiveMap:we,emissive:16777215,emissiveIntensity:.36,roughness:.38}));Y.position.y=14.8,Y.add(new L(new ct(2.22,14,10),new Ge({color:16773320,wireframe:!0,transparent:!0,opacity:.3}))),i(Y,0,0,0,6.2,16770218,.28);const ce=new Jo(16770730,1.5,24);Y.add(ce),W.add(Y),n.clockBall=Y,n.clockBallLight=ce,n.rebuildMosaic=z=>{F.fillStyle="#36446b",F.fillRect(0,0,512,256);const ie=8,te=4,Z=512/ie,Ne=256/te;for(let ye=0;ye<ie*te;ye++){const st=ye%z.photos.length,et=new Image;et.crossOrigin="anonymous",et.onload=()=>{F.drawImage(et,ye%ie*Z+2,Math.floor(ye/ie)*Ne+2,Z-4,Ne-4),we.needsUpdate=!0},et.src=Gr(z.photos[st],st)}},n.rebuildMosaic(e),n.spawnPhotoHeart=z=>{n.photoHeartGroup&&W.remove(n.photoHeartGroup);const ie=new qe;ie.position.set(0,n.photoHeartBaseY,2.85);const te=new Ll;for(let Z=0;Z<18;Z++){const Ne=Z/18*Math.PI*2,ye=16*Math.pow(Math.sin(Ne),3)*.29,st=(13*Math.cos(Ne)-5*Math.cos(2*Ne)-2*Math.cos(3*Ne)-Math.cos(4*Ne))*.25,et=new qe,tt=new L(new cn(1.12,1.26),new Ge({color:16249576,side:qt})),yt=new Ge({color:16777215,side:qt}),Xe=Z%z.photos.length;te.load(Gr(z.photos[Xe],Xe),ht=>{ht.colorSpace=Lt,yt.map=ht,yt.needsUpdate=!0}),et.add(tt,new L(new cn(.98,.98),yt).translateY(.08).translateZ(.02)),et.position.set(ye,st,Z%2*.14),et.rotation.z=(Math.random()-.5)*.18,ie.add(et)}W.add(ie),n.photoHeartGroup=ie};const Se=document.createElement("canvas");Se.width=512,Se.height=128,n.yearSignTex=new Yt(Se);const Ee=new L(new cn(4.2,1.05),new Ge({map:n.yearSignTex,transparent:!0}));Ee.position.set(0,7.6,2.2),Ee.visible=!1,W.add(Ee),n.yearSignMesh=Ee,n.setYearSign=z=>{const ie=Se.getContext("2d");ie.clearRect(0,0,512,128),ie.font="bold 88px Georgia, serif",ie.textAlign="center",ie.textBaseline="middle",ie.fillStyle="#fff0c4",ie.fillText(String(z),256,68),n.yearSignTex.needsUpdate=!0},n.setYearSign(e.year),r.add(W),n.occluders.push({kind:"solid",x:0,z:0,radius:2.35,topY:10.5});const Qe=new qe;Qe.position.set(N.gate[0],0,N.gate[2]);const Ut=document.createElement("canvas");Ut.width=64,Ut.height=256;const Rt=Ut.getContext("2d");for(let z=0;z<8;z++)Rt.fillStyle=z%2===0?"#2f6a74":"#efe9de",Rt.fillRect(0,z*32,64,32);const Tt=new Yt(Ut),tn=[],ln=[];for(const z of[-3.15,3.15]){const ie=new ae({color:15788768,roughness:.78,transparent:!0,opacity:1}),te=new ae({map:Tt,roughness:.62,transparent:!0,opacity:1});Qe.add(new L(new Ye(.68,.78,.42,18),ie).translateX(z).translateY(.21)),Qe.add(new L(new Ye(.22,.24,3.2,14),te).translateX(z).translateY(1.6)),(z<0?tn:ln).push({mat:ie,base:1},{mat:te,base:1})}const Fn=[15260045,13527676,6453941,4559501,15920353,10181244,14198876],ai=26;for(let z=0;z<=ai;z++){const ie=z/ai,te=Math.PI-ie*Math.PI,Z=Math.cos(te)*3.15,Ne=1.65+Math.sin(te)*3.25;for(let ye=0;ye<2;ye++){const st=new ae({color:Fn[(z+ye*3)%Fn.length],roughness:.52,transparent:!0,opacity:1}),et=.34+(z+ye)%3*.085,tt=new L(new ct(et,14,12),st);tt.position.set(Z+Math.sin(z*2.1+ye*3.1)*.26,Ne+Math.cos(z*1.7+ye*2.5)*.22,(ye===0?-.22:.22)+Math.sin(z*1.3)*.14),tt.castShadow=!0,Qe.add(tt),Z<=0?tn.push({mat:st,base:1}):ln.push({mat:st,base:1})}}for(const z of[-3.15,3.15]){const ie=z<0?tn:ln;for(let te=0;te<6;te++){const Z=new ae({color:Fn[te%Fn.length],roughness:.5,transparent:!0,opacity:1}),Ne=new L(new ct(.32+te%2*.08,12,12),Z);Ne.position.set(z+Math.cos(te*1.1)*.45,.72+te%3*.36,Math.sin(te*1.1)*.45),Ne.castShadow=!0,Qe.add(Ne),ie.push({mat:Z,base:1})}}n.occluders.push({kind:"fade",x:N.gate[0]-3.15,z:N.gate[2],radius:1.9,topY:5.2,mats:tn},{kind:"fade",x:N.gate[0]+3.15,z:N.gate[2],radius:1.9,topY:5.2,mats:ln});const on=document.createElement("canvas");on.width=512,on.height=140;const En=on.getContext("2d");En.font="bold 108px Georgia, serif",En.fillStyle="#fffcf2",En.textAlign="center",En.textBaseline="middle",En.shadowColor="#f5d282",En.shadowBlur=14,En.fillText(String(e.year-1),256,72);const Ci=qd(on,3.7,1);Ci.group.position.set(0,3.35,0),Qe.add(Ci.group),r.add(Qe);const xn=new qe,An=Qc("#b6926c","#745438",16);An.repeat.set(4,1);const ci=new ae({map:An,roughness:.86}),jn=new L(new Le(15.5,.28,3.8),ci);jn.position.set(27.2,.3,0),jn.receiveShadow=!0,xn.add(jn);const li=new L(new Ye(2.65,2.65,.28,24),ci);li.position.set(34.5,.3,0),li.receiveShadow=!0,xn.add(li);const hi=[20.5,24,27.5,31,34];hi.forEach((z,ie)=>{for(const te of[-1.72,1.72]){const Z=new ae({color:6440239,roughness:.88,transparent:!0,opacity:1}),Ne=new ae({color:15657439,roughness:.65,transparent:!0,opacity:1}),ye=new Ge({color:16775398,transparent:!0,opacity:1}),st=new L(new Ye(.11,.135,1.65,10),Z);st.position.set(z,1,te),st.castShadow=!0;const et=new L(new Ye(.145,.145,.12,10),Ne);et.position.set(z,1.82,te);const tt=new L(new ct(.18,12,12),ye);tt.position.set(z,2.02,te);const yt=i(xn,z,2.02,te,1.35,16770218,.42);if(xn.add(st,et,tt),n.occluders.push({kind:"fade",x:z,z:te,radius:.85,topY:2.4,mats:[{mat:Z,base:1},{mat:Ne,base:1},{mat:ye,base:1},{mat:yt.material,base:.42}]}),ie<hi.length-1){const Xe=[];for(let ht=0;ht<=8;ht++){const mt=ht/8;Xe.push(new E(an.lerp(z,hi[ie+1],mt),1.48-Math.sin(mt*Math.PI)*.26,te))}xn.add(new L(new Ri(new is(Xe),10,.032,6,!1),Re))}}});const Kn=new qe,Pi=new ae({color:16052456,roughness:.68}),hs=new ae({color:3896952,roughness:.72});Kn.add(new L(new Le(.78,.12,2.25),Pi).translateY(.54),new L(new Le(.08,.18,2.25),Pi).translateX(-.34).translateY(.86),new L(new Le(.08,.18,2.25),Pi).translateX(-.34).translateY(1.1));for(const z of[-.96,.96])Kn.add(new L(new Le(.7,.56,.12),hs).translateY(.28).translateZ(z)),Kn.add(new L(new Le(.1,1.2,.12),hs).translateX(-.34).translateY(.6).translateZ(z));Kn.position.set(N.sunriseBench[0],.42,0),xn.add(Kn),r.add(xn);const us=new ae({color:6440239,roughness:.88}),j=Math.atan2(N.boat[2],N.boat[0]),ve=new qe,M=Os(j)-5.2;ve.position.set(Math.cos(j)*M,.16,Math.sin(j)*M),ve.rotation.y=-j+Math.PI/2;const U=new ae({map:Qc("#9b734e","#593d26",14),roughness:.88}),O=new L(new Le(1.95,.18,8.6),U);O.position.set(0,0,4.3),O.receiveShadow=!0,O.castShadow=!0,ve.add(O);for(const z of[-.88,.88])for(const ie of[2.4,7.6]){const te=new L(new Ye(.1,.11,1.05,8),us);te.position.set(z,.44,ie),te.castShadow=!0,ve.add(te)}r.add(ve);const k=ny(),B=new ae({color:8083004,roughness:.9,flatShading:!0}),ue=new ae({color:6768176,roughness:.92,flatShading:!0}),Pe=new ae({color:6069074,roughness:.78,side:qt,flatShading:!0}),ze=new ae({color:5912866,roughness:.86});[.24,.62,.98,1.34,1.72,2.08,2.46,2.84,3.22,3.64,4.08,4.46,4.9,5.36,5.76].forEach((z,ie)=>{const te=Os(z)-2.3-ie%2*1.4,Z=Math.cos(z)*te,Ne=Math.sin(z)*te;if(Math.hypot(Z-N.pierStart[0],Ne)<4||Math.hypot(Z,Ne-N.gate[2])<4.6||Math.hypot(Z-N.boat[0],Ne-N.boat[2])<2.2)return;const ye=new qe;ye.position.set(Z,0,Ne);const st=6+ie%2,et=.84,tt=Math.cos(z)*.12,yt=Math.sin(z)*.12,Xe=new E(-yt,0,tt).normalize();let ht=ye;for(let ut=0;ut<st;ut++){const vt=new qe;vt.position.y=ut===0?0:et-.04,vt.rotateOnWorldAxis(Xe,.055+ut*.008);const $t=.33-ut*.03,Zt=.255-ut*.026,ds=new L(new Ye(Zt,$t,et,9),ut%2===0?B:ue);ds.position.y=et*.5,ds.castShadow=!0,vt.add(ds),ht.add(vt),ht=vt}const mt=new qe;mt.position.y=et;for(let ut=0;ut<8;ut++){const vt=new qe;vt.rotation.y=ut/8*Math.PI*2+ie*.2;const $t=new L(k,Pe);$t.rotation.x=Math.PI*.54+ut%2*.1,$t.castShadow=!0,vt.add($t),mt.add(vt)}for(let ut=0;ut<3;ut++)mt.add(new L(new ct(.16,8,8),ze).translateX(Math.cos(ut*2.1)*.22).translateY(-.18).translateZ(Math.sin(ut*2.1)*.22));ht.add(mt),n.palmCrowns.push(mt),r.add(ye)});const Ve=[{x:-11.4,z:-13,yaw:.55,wall:10470077,stripeA:"#a63842",stripeB:"#f2ece1"},{x:1.6,z:-17.6,yaw:0,wall:13152950,stripeA:"#406a8a",stripeB:"#f2ece1"},{x:13.8,z:-12.6,yaw:-.68,wall:11577028,stripeA:"#3b6a7a",stripeB:"#f2ece1"},{x:18.2,z:5.8,yaw:-1.85,wall:13154482,stripeA:"#a63842",stripeB:"#f2ece1"},{x:-19,z:4,yaw:1.45,wall:10666173,stripeA:"#2f6a6c",stripeB:"#f2ece1"}],ot=[15899828,15915916,16774890];Ve.forEach(z=>{const ie=new qe,te=new ae({color:7361597,roughness:.9,transparent:!0,opacity:1}),Z=new L(new Le(3.4,.24,3),te);Z.position.y=.12,Z.receiveShadow=!0;const Ne=new ae({color:z.wall,roughness:.85,transparent:!0,opacity:1}),ye=new L(new Le(3,2.1,2.4),Ne);ye.position.y=1.25,ye.castShadow=!0,ye.receiveShadow=!0;const st=iy(z.stripeA,z.stripeB,10),et=new ae({map:st,roughness:.72,transparent:!0,opacity:1}),tt=new L(new Le(3.38,.14,1.85),et);tt.position.set(0,2.66,.65),tt.rotation.x=.56,tt.castShadow=!0;const yt=new L(new Le(3.38,.14,1.85),et);yt.position.set(0,2.66,-.65),yt.rotation.x=-.56,yt.castShadow=!0;const Xe=new ae({color:15788768,roughness:.78,transparent:!0,opacity:1}),ht=new L(new Le(3.44,.14,.18),Xe);ht.position.y=3.16;const mt=new ae({color:13947082,roughness:.8,transparent:!0,opacity:1}),ut=new ae({color:14333020,roughness:.34,metalness:.56,transparent:!0,opacity:1}),vt=new L(new Le(.68,1.24,.08),mt);vt.position.set(-.55,.84,1.22);const $t=new L(new ct(.045,8,8),ut);$t.position.set(-.3,.84,1.29);const Zt=new Ge({color:16773316,transparent:!0,opacity:1}),ds=new L(new cn(.66,.62),Zt);ds.position.set(.62,1.38,1.22);const ua=new Ge({color:15722974,transparent:!0,opacity:1}),Wl=new ae({color:6440239,roughness:.88,transparent:!0,opacity:1});ie.add(ds,new L(new Le(.74,.06,.05),ua).translateX(.62).translateY(1.38).translateZ(1.24),new L(new Le(.06,.7,.05),ua).translateX(.62).translateY(1.38).translateZ(1.24),new L(new Le(.78,.14,.22),Wl).translateX(.62).translateY(1).translateZ(1.3));const da=[{mat:te,base:1},{mat:Ne,base:1},{mat:et,base:1},{mat:Xe,base:1},{mat:mt,base:1},{mat:ut,base:1},{mat:Zt,base:1},{mat:ua,base:1},{mat:Wl,base:1}];for(let Zr=-1;Zr<=1;Zr++){const Yl=new Ge({color:ot[Zr+1],transparent:!0,opacity:1}),$l=new L(new ct(.075,8,8),Yl);$l.position.set(.62+Zr*.22,1.12,1.3),ie.add($l),da.push({mat:Yl,base:1})}const Xl=new Ge({color:16775398,transparent:!0,opacity:1}),ql=new L(new ct(.09,8,8),Xl);ql.position.set(-1.12,1.65,1.34);const rf=i(ie,-1.12,1.65,1.38,1.2,16770218,.48);da.push({mat:Xl,base:1},{mat:rf.material,base:.48}),ie.add(Z,ye,tt,yt,ht,vt,$t,ql),ie.position.set(z.x,0,z.z),ie.rotation.y=z.yaw,r.add(ie),n.occluders.push({kind:"fade",x:z.x,z:z.z,radius:2.35,topY:3.6,mats:da})});const at=new ae({color:6063186,roughness:.9,flatShading:!0}),Ze=new ae({color:5602892,roughness:.88,flatShading:!0}),wt=new ae({color:7766158,roughness:.92,flatShading:!0}),Et=[15244980,15917212,16249576];for(let z=0;z<20;z++){const ie=z/20*Math.PI*2+.16,te=Os(ie)-.6,Z=Math.cos(ie)*te,Ne=Math.sin(ie)*te;if(Math.hypot(Z,Ne-N.start[2])>7.2&&Math.hypot(Z-N.pierStart[0],Ne)>4.2){const Xe=new L(new ra(.75+z%3*.25,0),wt);Xe.position.set(Z,.12,Ne),Xe.scale.set(1.25,.62,.95),Xe.rotation.set(.1*z,z*1.1,0),Xe.castShadow=!0,Xe.receiveShadow=!0,r.add(Xe)}const ye=8.4+z%4*2.5,st=Math.cos(ie+.28)*ye,et=Math.sin(ie+.28)*ye;if([[0,14,5.2],[0,21,6.8],[N.booth[0],N.booth[2],4.5],[N.sky[0],N.sky[2],4.2],[N.tea[0],N.tea[2],4.2],[N.quiz[0],N.quiz[2],4.4],[N.dance[0],N.dance[2],4.8],[N.balloon[0],N.balloon[2],4.5],[N.bonfire[0],N.bonfire[2],4.2],[N.fireworks[0],N.fireworks[2],3.8],[N.lanterns[0],N.lanterns[2],4],[N.pop[0],N.pop[2],3.6],[N.pierStart[0],N.pierStart[2],4.5]].every(([Xe,ht,mt])=>Math.hypot(st-Xe,et-ht)>mt)){const Xe=new qe,ht=new L(new Vr(.62,0),at);ht.position.set(0,.34,0),ht.scale.y=.78,ht.castShadow=!0;const mt=new L(new Vr(.42,0),at);mt.position.set(.42,.26,.18),mt.scale.y=.76,Xe.add(ht,mt);for(let vt=0;vt<4;vt++){const $t=new L(new ct(.068,7,7),new Ge({color:Et[(z+vt)%Et.length]}));$t.position.set((vt-1.5)*.24,.56+vt%2*.1,(vt%2-.5)*.34),Xe.add($t)}Xe.position.set(st,0,et),r.add(Xe);const ut=Mu(Ze);ut.position.set(st+1.15*Math.cos(z),0,et+1.15*Math.sin(z)),ut.rotation.y=z*1.4,r.add(ut)}}return[[-4.2,13.8],[4.2,12.2],[-4.8,9.2],[4.8,8.8],[-5.2,5.2],[5.8,4.4],[-9.2,7.6],[8.5,-2.5]].forEach(([z,ie],te)=>{const Z=Mu(Ze);Z.position.set(z,0,ie),Z.rotation.y=te*1.3,r.add(Z)}),n}function wu(r,e){if(e===Df)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Vc||e===rd){let t=r.getIndex();if(t===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===Vc)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class oy extends sr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new uy(t)}),this.register(function(t){return new dy(t)}),this.register(function(t){return new My(t)}),this.register(function(t){return new wy(t)}),this.register(function(t){return new by(t)}),this.register(function(t){return new py(t)}),this.register(function(t){return new my(t)}),this.register(function(t){return new gy(t)}),this.register(function(t){return new xy(t)}),this.register(function(t){return new hy(t)}),this.register(function(t){return new _y(t)}),this.register(function(t){return new fy(t)}),this.register(function(t){return new yy(t)}),this.register(function(t){return new vy(t)}),this.register(function(t){return new cy(t)}),this.register(function(t){return new Sy(t)}),this.register(function(t){return new Ty(t)})}load(e,t,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Ir.extractUrlBase(e);o=Ir.resolveURL(l,this.path)}else o=Ir.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Ld(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Yd){try{o[Mt.KHR_BINARY_GLTF]=new Ey(e)}catch(u){i&&i(u);return}s=JSON.parse(o[Mt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new ky(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Mt.KHR_MATERIALS_UNLIT:o[u]=new ly;break;case Mt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ay(s,this.dracoLoader);break;case Mt.KHR_TEXTURE_TRANSFORM:o[u]=new Ry;break;case Mt.KHR_MESH_QUANTIZATION:o[u]=new Cy;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function ay(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const Mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class cy{constructor(e){this.parser=e,this.name=Mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const h=new Ue(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],bn);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Dd(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Jo(h),l.distance=u;break;case"spot":l=new Nm(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),_i(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class ly{constructor(){this.name=Mt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ge}extendParams(e,t,n){const i=[];e.color=new Ue(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],bn),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Lt))}return Promise.all(i)}}class hy{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class uy{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Q(a,a)}return Promise.all(s)}}class dy{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class fy{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class py{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],bn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Lt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class my{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class gy{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],bn),Promise.all(s)}}class xy{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class _y{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],bn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Lt)),Promise.all(s)}}class vy{constructor(e){this.parser=e,this.name=Mt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}}class yy{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class My{constructor(e){this.parser=e,this.name=Mt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class wy{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class by{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Sy{constructor(e){this.name=Mt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class Ty{constructor(e){this.name=Mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Ln.TRIANGLES&&l.mode!==Ln.TRIANGLE_STRIP&&l.mode!==Ln.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(const g of u){const x=new lt,m=new E,p=new Xn,y=new E(1,1,1),v=new Op(g.geometry,g.material,d);for(let _=0;_<d;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,x.compose(m,p,y));for(const _ in c)if(_==="_COLOR_0"){const C=c[_];v.instanceColor=new Wc(C.array,C.itemSize,C.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);Vt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Yd="glTF",Mr=12,bu={JSON:1313821514,BIN:5130562};class Ey{constructor(e){this.name=Mt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Mr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Yd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Mr,s=new DataView(e,Mr);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const c=s.getUint32(o,!0);if(o+=4,c===bu.JSON){const l=new Uint8Array(e,Mr+o,a);this.content=n.decode(l)}else if(c===bu.BIN){const l=Mr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ay{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=el[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=el[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Gs[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const x=f.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(f)},a,l,bn,d)})})}}class Ry{constructor(){this.name=Mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Cy{constructor(){this.name=Mt.KHR_MESH_QUANTIZATION}}class $d extends jr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,x=g-l,m=-2*f+3*d,p=f-d,y=1-m,v=p-d+u;for(let _=0;_!==a;_++){const C=o[x+_+a],A=o[x+_+c]*h,P=o[g+_+a],I=o[g+_]*h;s[_]=y*C+v*A+m*P+p*I}return s}}const Py=new Xn;class Iy extends $d{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return Py.fromArray(s).normalize().toArray(s),s}}const Ln={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Gs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Su={9728:wn,9729:Pn,9984:ju,9985:No,9986:br,9987:Mi},Tu={33071:Hi,33648:Xo,10497:Yn},Ka={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},el={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ly={CUBICSPLINE:void 0,LINEAR:Nr,STEP:Dr},Za={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Dy(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ae({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),r.DefaultMaterial}function Ji(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function _i(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ny(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],d=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function Uy(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Fy(r){let e;const t=r.extensions&&r.extensions[Mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ja(t.attributes):e=r.indices+":"+Ja(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Ja(r.targets[n]);return e}function Ja(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function tl(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function By(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Oy=new lt;class ky{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ay,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Ll(this.options.manager):this.textureLoader=new Bm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ld(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ji(s,a,i),_i(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Mt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(Ir.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Ka[i.type],a=Gs[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Ht(l,o,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],c=Ka[i.type],l=Gs[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let x,m;if(f&&f!==u){const p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let v=t.cache.get(y);v||(x=new l(a,p*f,i.count*f/h),v=new gd(x,f/h),t.cache.add(y,v)),m=new Br(v,c,d%f/h,g)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),m=new Ht(x,c,g);if(i.sparse!==void 0){const p=Ka.SCALAR,y=Gs[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,C=new y(o[1],v,i.sparse.count*p),A=new l(o[2],_,i.sparse.count*c);a!==null&&(m=new Ht(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let P=0,I=C.length;P<I;P++){const S=C[P];if(m.setX(S,A[P*c]),c>=2&&m.setY(S,A[P*c+1]),c>=3&&m.setZ(S,A[P*c+2]),c>=4&&m.setW(S,A[P*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const i=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(s.samplers||{})[o.sampler]||{};return h.magFilter=Su[d.magFilter]||Pn,h.minFilter=Su[d.minFilter]||Mi,h.wrapS=Tu[d.wrapS]||Yn,h.wrapT=Tu[d.wrapT]||Yn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==wn&&h.minFilter!==Pn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){const m=new Jt(x);m.needsUpdate=!0,d(m)}),t.load(Ir.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),_i(u,o),u.userData.mimeType=o.mimeType||By(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Mt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=s.associations.get(o);o=s.extensions[Mt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Zn,qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Al,qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ae}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let o;const a={},c=s.extensions||{},l=[];if(c[Mt.KHR_MATERIALS_UNLIT]){const u=i[Mt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,s,t))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],bn),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Lt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=qt);const h=s.alphaMode||Za.OPAQUE;if(h===Za.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Za.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ge&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Q(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Ge&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ge){const u=s.emissiveFactor;a.emissive=new Ue().setRGB(u[0],u[1],u[2],bn)}return s.emissiveTexture!==void 0&&o!==Ge&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Lt)),Promise.all(l).then(function(){const u=new o(a);return s.name&&(u.name=s.name),_i(u,s),t.associations.set(u,{materials:e}),s.extensions&&Ji(i,u,s),u})}createUniqueName(e){const t=Nt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Eu(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=Fy(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[Mt.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=Eu(new Ct,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?Dy(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const x=h[f],m=o[f];let p;const y=l[f];if(m.mode===Ln.TRIANGLES||m.mode===Ln.TRIANGLE_STRIP||m.mode===Ln.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Up(x,y):new L(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Ln.TRIANGLE_STRIP?p.geometry=wu(p.geometry,rd):m.mode===Ln.TRIANGLE_FAN&&(p.geometry=wu(p.geometry,Vc));else if(m.mode===Ln.LINES)p=new Hp(x,y);else if(m.mode===Ln.LINE_STRIP)p=new sa(x,y);else if(m.mode===Ln.LINE_LOOP)p=new Vp(x,y);else if(m.mode===Ln.POINTS)p=new vi(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Uy(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),_i(p,s),m.extensions&&Ji(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Ji(i,u[0],s),u[0];const d=new qe;s.extensions&&Ji(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Mn(an.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new la(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),_i(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const d=new lt;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Tl(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],x=f.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let y=0,v=d.length;y<v;y++){const _=d[y],C=f[y],A=g[y],P=x[y],I=m[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const S=n._createAnimationTracks(_,C,A,P,I);if(S)for(let w=0;w<S.length;w++)p.push(S[w])}return new jc(s,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Oy)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new _d:l.length>1?h=new qe:l.length===1?h=l[0]:h=new Vt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=o),_i(h,s),s.extensions&&Ji(n,h,s),s.matrix!==void 0){const u=new lt;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new qe;n.name&&(s.name=i.createUniqueName(n.name)),_i(s,n),n.extensions&&Ji(t,s,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);const l=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof qn||d instanceof Jt)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){const o=[],a=e.name?e.name:e.uuid,c=[];Bi[s.path]===Bi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Bi[s.path]){case Bi.weights:l=Zs;break;case Bi.rotation:l=Js;break;case Bi.position:case Bi.scale:l=Qs;break;default:switch(n.itemSize){case 1:l=Zs;break;case 2:case 3:default:l=Qs;break}break}const h=i.interpolation!==void 0?Ly[i.interpolation]:Nr,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const g=new l(c[d]+"."+Bi[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=tl(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Js?Iy:$d;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function zy(r,e,t){const n=e.attributes,i=new ni;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new E(c[0],c[1],c[2]),new E(l[0],l[1],l[2])),a.normalized){const h=tl(Gs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new E,c=new E;for(let l=0,h=s.length;l<h;l++){const u=s[l];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const x=tl(Gs[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new ii;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Eu(r,e,t){const n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(const o in n){const a=el[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){const o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return bt.workingColorSpace!==bn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`),_i(r,e),zy(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Ny(r,e.targets,t):r})}class Hy{constructor(){this.ctx=null,this.master=null,this.delaySend=null,this.muted=!1,this.started=!1,this.musicTimer=null,this.stepIdx=0,this.oceanNode=null,this.bgAudio=null,this.usingCustomMusic=!1}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.48,this.master.connect(this.ctx.destination);const t=this.ctx.createDelay(1);t.delayTime.value=.42;const n=this.ctx.createGain();n.gain.value=.34;const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=1850,this.delaySend=this.ctx.createGain(),this.delaySend.gain.value=.36,this.delaySend.connect(t),t.connect(i),i.connect(n),n.connect(t),i.connect(this.master)}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.started||(this.started=!0,this.startOcean(),this.tryCustomMusic())}tryCustomMusic(){const e=new Audio("./audio/music.mp3");e.loop=!0,e.volume=this.muted?0:.52,e.play().then(()=>{this.bgAudio=e,this.usingCustomMusic=!0}).catch(()=>{this.startMusicBox()})}toggleMute(){return this.muted=!this.muted,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.48,this.ctx.currentTime,.08),this.bgAudio&&(this.bgAudio.volume=this.muted?0:.52),this.muted}startOcean(){if(!this.ctx||!this.master)return;const e=this.ctx.sampleRate*4,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=t.getChannelData(0);let i=0;for(let u=0;u<e;u++){const d=Math.random()*2-1;i=(i+.018*d)/1.018,n[u]=i*1.45}const s=this.ctx.createBufferSource();s.buffer=t,s.loop=!0;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=340;const a=this.ctx.createGain();a.gain.value=.085;const c=this.ctx.createOscillator();c.frequency.value=.09;const l=this.ctx.createGain();l.gain.value=175;const h=this.ctx.createGain();h.gain.value=.038,c.connect(l),l.connect(o.frequency),c.connect(h),h.connect(a.gain),c.start(),s.connect(o),o.connect(a),a.connect(this.master),s.start(),this.oceanNode=s}playPadChord(e,t=3.2){if(!this.ctx||!this.master||this.muted)return;const n=this.ctx.currentTime,i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=620;const s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,n),s.gain.linearRampToValueAtTime(.042,n+.65),s.gain.exponentialRampToValueAtTime(1e-4,n+t),i.connect(s),s.connect(this.master),this.delaySend&&s.connect(this.delaySend),e.slice(0,3).forEach((o,a)=>{const c=this.ctx.createOscillator();c.type="triangle",c.frequency.setValueAtTime(o*.5,n),c.detune.setValueAtTime((a-1)*6,n),c.connect(i),c.start(n),c.stop(n+t+.08)})}startMusicBox(){const e=[[261.63,329.63,392,493.88],[220,261.63,329.63,392],[174.61,220,261.63,329.63],[196,246.94,293.66,392]];this.musicTimer=setInterval(()=>{if(!this.ctx||this.muted||this.ctx.state!=="running")return;const t=Math.floor(this.stepIdx/4)%e.length,n=e[t],i=n[this.stepIdx%4]*(this.stepIdx%8===7?2:1);this.tone(i,"sine",1.85,.052,0,!0),this.tone(i*2,"sine",.72,.015,.005,!0),this.stepIdx%4===0&&this.playPadChord(n,3.1),this.stepIdx++},720)}tone(e,t="sine",n=.4,i=.12,s=0,o=!1){if(!this.ctx||!this.master||this.muted)return;const a=this.ctx.currentTime+s,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=t,c.frequency.setValueAtTime(e,a),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(i,a+.018),l.gain.exponentialRampToValueAtTime(1e-4,a+n),c.connect(l),l.connect(this.master),o&&this.delaySend&&l.connect(this.delaySend),c.start(a),c.stop(a+n+.05)}sparkle(){[523.25,659.25,783.99,1046.5].forEach((e,t)=>{this.tone(e,"sine",.6,.085,t*.06,!0)})}sparkleTick(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime,t=Math.floor(this.ctx.sampleRate*.045),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);for(let c=0;c<t;c++)i[c]=(Math.random()*2-1)*(1-c/t);const s=this.ctx.createBufferSource();s.buffer=n;const o=this.ctx.createBiquadFilter();o.type="highpass",o.frequency.value=3400;const a=this.ctx.createGain();a.gain.setValueAtTime(.042,e),s.connect(o),o.connect(a),a.connect(this.master),s.start(e)}pickupStar(){[587.33,739.99,880,1174.66].forEach((e,t)=>{this.tone(e,"triangle",.72,.12,t*.075,!0)})}pop(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.frequency.setValueAtTime(420,e),t.frequency.exponentialRampToValueAtTime(90,e+.09),n.gain.setValueAtTime(.22,e),n.gain.exponentialRampToValueAtTime(.001,e+.1),t.connect(n),n.connect(this.master),t.start(e),t.stop(e+.12)}clink(){this.tone(1760,"sine",.35,.09,0,!0),this.tone(2217,"sine",.28,.07,.05,!0)}shutter(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.sampleRate*.08,n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);for(let a=0;a<t;a++)i[a]=(Math.random()*2-1)*(1-a/t);const s=this.ctx.createBufferSource();s.buffer=n;const o=this.ctx.createGain();o.gain.setValueAtTime(.26,e),o.gain.exponentialRampToValueAtTime(.001,e+.08),s.connect(o),o.connect(this.master),s.start(e)}firework(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(140,e),t.frequency.exponentialRampToValueAtTime(38,e+.42),n.gain.setValueAtTime(.22,e),n.gain.exponentialRampToValueAtTime(.001,e+.45),t.connect(n),n.connect(this.master),t.start(e),t.stop(e+.48);const i=this.ctx.sampleRate*.65,s=this.ctx.createBuffer(1,i,this.ctx.sampleRate),o=s.getChannelData(0);for(let h=0;h<i;h++)o[h]=(Math.random()*2-1)*Math.pow(1-h/i,2.2);const a=this.ctx.createBufferSource();a.buffer=s;const c=this.ctx.createBiquadFilter();c.type="highpass",c.frequency.value=1800;const l=this.ctx.createGain();l.gain.setValueAtTime(.1,e),a.connect(c),c.connect(l),l.connect(this.master),a.start(e)}chimeTick(){this.tone(880,"triangle",.25,.14,0,!0)}step(){!this.ctx||!this.master||this.muted||this.tone(95+Math.random()*28,"sine",.05,.026)}fanfare(){[392,523.25,659.25,783.99,1046.5].forEach((e,t)=>{this.tone(e,"triangle",1.25,.13,t*.11,!0)})}}const At=new Hy,Ho=.66;function Vy(r){const e=document.createElement("canvas");e.width=256,e.height=64;const t=e.getContext("2d");t.clearRect(0,0,256,64),t.font="800 32px Nunito, sans-serif",t.textAlign="center",t.textBaseline="middle",t.lineWidth=7,t.strokeStyle="rgba(18, 22, 48, 0.88)",t.strokeText(r,128,34),t.fillStyle="#f2f4f8",t.fillText(r,128,34);const n=new Yt(e);n.colorSpace=Lt;const i=new bi(new Qn({map:n,transparent:!0,depthTest:!0}));return i.scale.set(1.22,.305,1),i.position.y=1.6,{sp:i,canvas:e,tex:n}}function Au(r,e,t,n){const i=new is(r.map(c=>new E(...c))),s=new Ri(i,14,e,10,!1),o=s.attributes.position;for(let c=0;c<o.count;c++){const h=Math.floor(c/11)/14,u=i.getPoint(Math.min(1,h)),d=an.lerp(1,t/e,h*h);o.setXYZ(c,u.x+(o.getX(c)-u.x)*d,u.y+(o.getY(c)-u.y)*d,u.z+(o.getZ(c)-u.z)*d)}s.computeVertexNormals();const a=new L(s,n);return a.castShadow=!0,a}function Ru(r,e=!1,t=""){const n=new qe,i=new L(new Or(.46,24),new Ge({color:461342,transparent:!0,opacity:.32,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.025,i.scale.setScalar(Ho),n.add(i);const s=new qe;s.scale.setScalar(Ho),n.add(s);const o=e?"#f1ccb3":"#e6b899",a=new ae({color:o,roughness:.62,metalness:.02,emissive:new Ue(o),emissiveIntensity:.14}),c=(r==null?void 0:r.shirt)||(e?"#d8bfa8":"#2a6f6a"),l=new ae({color:c,roughness:.84,metalness:.02}),h=new ae({color:new Ue(c).multiplyScalar(.76),roughness:.88}),u=new ae({color:e?"#4f2737":"#273b5e",roughness:.88}),d=new ae({color:e?"#843647":"#5b3524",roughness:.72}),f=new ae({color:"#332018",roughness:.92}),g=new ae({color:"#efe2ce",roughness:.85}),x=e?"#3d251b":"#2a1f1a",m=new ae({color:x,roughness:.66,metalness:.04}),y=yu(e?"#d67892":"#e8dac4"),v=new ae({map:y,roughness:.94}),_=He=>{const W=new qe;W.position.set(He,.56,0);const K=new L(new yi(.1,.24,10,14),u);K.position.y=-.18,K.castShadow=!0,W.add(K);const T=new L(new pn(.105,.024,8,16),u);T.rotation.x=Math.PI/2,T.position.y=-.29,W.add(T);const _e=new L(new Ye(.102,.112,.19,14),d);_e.position.y=-.37;const re=new L(new yi(.102,.125,10,14),d);re.rotation.x=Math.PI/2,re.position.set(0,-.45,.075);const Me=new L(new yi(.108,.145,8,14),f);Me.rotation.x=Math.PI/2,Me.scale.set(1.03,.44,1),Me.position.set(0,-.525,.075);const de=new L(new Le(.085,.018,.02),g);de.position.set(0,-.36,.11);const We=de.clone();return We.position.y=-.4,_e.castShadow=re.castShadow=!0,W.add(_e,re,Me,de,We),W},C=_(-.145),A=_(.145);s.add(C,A);const P=e?[new Q(0,0),new Q(.41,.01),new Q(.4,.12),new Q(.35,.34),new Q(.3,.56),new Q(.26,.72),new Q(.21,.79),new Q(0,.79)]:[new Q(0,0),new Q(.34,.01),new Q(.36,.16),new Q(.365,.44),new Q(.33,.65),new Q(.27,.76),new Q(.21,.79),new Q(0,.79)],I=new L(new qr(P,28),l);if(I.position.y=.44,I.scale.set(1,1,.84),I.castShadow=!0,I.receiveShadow=!0,s.add(I),e){const He=new L(new pn(.312,.036,10,28),h);He.rotation.x=Math.PI/2,He.scale.set(1.02,.85,1),He.position.y=.82;const W=new L(new Le(.11,.08,.04),new ae({color:13213780,metalness:.6,roughness:.35}));W.position.set(0,.82,.275),s.add(He,W);const K=new ae({color:"#4c3024",roughness:.55});for(const _e of[-.085,.085])for(const re of[.64,.92,1.04]){const Me=new L(new ct(.025,10,10),K);Me.position.set(_e,re,.275),s.add(Me)}const T=new L(new Le(.02,.64,.03),h);T.position.set(0,.76,.285),s.add(T)}else{const He=new L(new pn(.335,.04,10,28),h);He.rotation.x=Math.PI/2,He.scale.set(1,.84,1),He.position.y=.48;const W=new L(new Le(.032,.64,.03),h);W.position.set(0,.82,.295);const K=new L(new yi(.22,.25,10,16),h);K.rotation.z=Math.PI/2,K.position.set(0,1.14,-.2),K.scale.set(.82,1,.7);const T=new L(new Le(.15,.14,.07),h);T.position.set(-.18,.66,.26),T.rotation.y=-.35;const _e=T.clone();_e.position.x=.18,_e.rotation.y=.35,s.add(He,W,K,T,_e)}const S=new L(new pn(.255,.092,14,28),v);S.rotation.x=Math.PI/2,S.scale.set(1.06,.92,1),S.position.y=1.2,S.castShadow=!0,s.add(S);const w=(He,W,K,T,_e)=>{const re=new qe,Me=new L(new Le(.13,T,.06),v);re.add(Me);for(let de=-1;de<=1;de++){const We=new L(new Ye(.012,.01,.07,6),v);We.position.set(de*.038,-T/2-.025,0),re.add(We)}return re.position.set(He,W,K),re.rotation.set(-.18,0,_e),re},D=w(e?-.1:.1,1,.325,.32,e?.12:-.1),X=w(e?.05:-.04,1.04,.305,.24,e?-.1:.08);s.add(D,X);const G=He=>{const W=new qe;W.position.set(He,1.08,0);const K=new L(new yi(.09,.29,10,14),l);K.position.y=-.2,K.castShadow=!0;const T=new L(new pn(.094,.024,8,16),h);T.rotation.x=Math.PI/2,T.position.y=-.35;const _e=new L(new ct(.086,14,12),a);return _e.position.y=-.43,W.add(K,T,_e),W},J=G(-.34),ne=G(.34);s.add(J,ne);const $=new qe,le=new L(new Ye(.014,.014,.48,6),new ae({color:14540253}));le.position.set(0,.2,.12),le.rotation.x=.72;const q=new L(new ct(.065,8,8),new Ge({color:16774072}));q.position.set(0,.38,.28),$.add(le,q),$.position.set(0,-.42,.06),$.visible=!1,ne.add($);const fe=new qe;fe.position.set(0,1.62,0),fe.scale.setScalar(1.07);const Te=new L(new ct(.415,32,26),a);Te.scale.set(1.04,.94,.98),Te.castShadow=!0,fe.add(Te);const Ae=new L(new ct(.044,12,10),a);Ae.position.set(0,-.055,.4),Ae.scale.set(1,.82,.85),fe.add(Ae);for(const He of[-.41,.41]){const W=new L(new ct(.088,12,10),a);W.position.set(He,-.045,-.02),W.scale.set(.62,.96,.72),fe.add(W)}const Je=new qe,nt=new qe;nt.visible=!1;const oe=new ae({color:"#1b1412",roughness:.12,metalness:.1}),me=new Ge({color:"#ffffff"}),Re=new ae({color:x,roughness:.75}),ge=new Ge({color:e?"#f28ca6":"#ea8e92",transparent:!0,opacity:.46});for(const He of[-1,1]){const W=He*.145,K=new L(new ct(e?.068:.062,16,14),oe);K.position.set(W,0,.355),K.scale.set(.92,e?1.15:1.05,.6);const T=new L(new ct(.022,10,10),me);T.position.set(W-.018,.024,.392);const _e=new L(new ct(.011,8,8),me);_e.position.set(W+.018,-.02,.392),Je.add(K,T,_e);const re=new L(new pn(.056,.014,8,16,Math.PI),Re);re.position.set(W,-.01,.365),re.rotation.z=Math.PI,nt.add(re);const Me=new L(new pn(.058,.013,6,14,Math.PI*.75),Re);Me.position.set(W,.088,.355),Me.rotation.z=Math.PI*.125,fe.add(Me);const de=new L(new Or(.062,16),ge);de.position.set(He*.225,-.088,.34),de.rotation.y=He*.52,fe.add(de)}fe.add(Je,nt);const Be=new L(new pn(.048,.011,6,14,Math.PI*.78),new ae({color:"#7a4538",roughness:.7}));Be.position.set(0,-.13,.375),Be.rotation.z=Math.PI+Math.PI*.11,fe.add(Be);const it=new L(new ct(.435,28,22,0,Math.PI*2,0,Math.PI*.56),m);if(it.position.set(0,.055,-.055),it.rotation.x=-.28,it.castShadow=!0,fe.add(it),e){[[[0,.12,-.34],[0,-.18,-.39],[.02,-.46,-.34],[0,-.7,-.4]],[[-.18,.1,-.31],[-.22,-.18,-.37],[-.18,-.46,-.31],[-.24,-.68,-.37]],[[.18,.1,-.31],[.22,-.18,-.37],[.18,-.46,-.31],[.24,-.68,-.37]],[[-.33,.08,-.16],[-.39,-.18,-.18],[-.34,-.44,-.12],[-.38,-.62,-.16]],[[.33,.08,-.16],[.39,-.18,-.18],[.34,-.44,-.12],[.38,-.62,-.16]],[[-.36,.12,.1],[-.38,-.08,.16],[-.32,-.3,.18]],[[.36,.12,.1],[.38,-.08,.16],[.32,-.3,.18]]].forEach(re=>fe.add(Au(re,.12,.065,m)));const W=new ae({map:yu("#cf6a8a"),roughness:.92}),K=new L(new ct(.468,28,20,0,Math.PI*2,0,Math.PI*.56),W);K.position.set(0,.135,-.05),K.rotation.x=-.2,K.castShadow=!0;const T=new L(new pn(.432,.105,14,32),W);T.rotation.x=Math.PI/2-.2,T.position.set(0,.13,-.015),T.castShadow=!0;const _e=new L(new ct(.165,18,16),W);_e.position.set(0,.62,-.18),_e.castShadow=!0,fe.add(K,T,_e)}else[[[-.08,.42,0],[-.14,.3,.28],[-.22,.18,.34]],[[.04,.44,.02],[.06,.32,.3],[.16,.19,.35]],[[.18,.4,-.02],[.28,.28,.24],[.34,.14,.26]],[[-.22,.38,-.04],[-.32,.26,.2],[-.36,.12,.22]],[[-.04,.44,-.08],[0,.32,-.34],[0,.02,-.38]],[[-.2,.38,-.14],[-.24,.22,-.34],[-.2,0,-.34]],[[.2,.38,-.14],[.24,.22,-.34],[.2,0,-.34]],[[-.3,.32,-.12],[-.38,.12,-.16],[-.34,-.1,-.18]],[[.3,.32,-.12],[.38,.12,-.16],[.34,-.1,-.18]]].forEach(W=>fe.add(Au(W,.115,.05,m)));s.add(fe);const Oe=Vy(t);return Oe.sp.position.y=(e?2.74:2.42)*Ho,n.add(Oe.sp),n.userData={body:s,shadow:i,legL:C,legR:A,armL:J,armR:ne,head:fe,openEyes:Je,closedEyes:nt,scarfTailA:D,scarfTailB:X,sparkler:$,sparkTip:q,shirtMat:l,hairMat:m,skinMat:a,pantsMat:u,label:Oe,blinkTimer:2.2+Math.random()*2.6,blinking:!1,handBlend:0},n}class Gy{constructor(e,t){this.scene=e,this.role="A",this.charA=Ru(t.lookA,!1,t.senderName),this.charB=Ru(t.lookB,!0,t.recipientName),this.charA.position.set(N.start[0]-.38,0,N.start[2]),this.charB.position.set(N.start[0]+.38,0,N.start[2]),this.charA.rotation.y=Math.PI,this.charB.rotation.y=Math.PI,e.add(this.charA,this.charB),this.keys=new Set,this.joystick={x:0,y:0},this.clickTarget=null,this.camYaw=0,this.camPitch=.22,this.camDist=5.9,this.lockedScene=!1,this.dancing=!1,this.eyesClosed=!1,this.carrying=!1,this.seated=!1,this.leanAmount=0,this.sparklersOn=!1,this.stepTimer=0,this.sparkTimer=0,this.carryHeartTimer=0,this.moving=!1,this.partnerFollow=!0,this.cameraOverride=null,this.mixers={A:null,B:null},this.actions={A:{},B:{}},this.currentAnim={A:null,B:null},this.usingGlb={A:!1,B:!1},this.tryLoadGlb("A","./models/char-a.glb"),this.tryLoadGlb("B","./models/char-b.glb")}tryLoadGlb(e,t){new oy().load(t,i=>{var h;const s=i.scene,o=new ni().setFromObject(s),a=new E;o.getSize(a),s.scale.setScalar(a.y>.001?(e==="A"?1.38:1.3)/a.y:Ho),o.setFromObject(s);const c=new E;o.getCenter(c),s.position.x-=c.x,s.position.z-=c.z,s.position.y-=o.min.y,s.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)});const l=e==="A"?this.charA:this.charB;if(l.userData.body.visible=!1,l.add(s),this.usingGlb[e]=!0,(h=i.animations)!=null&&h.length){const u=new Zm(s);this.mixers[e]=u,i.animations.forEach(d=>{const f=d.name.toLowerCase();f.includes("idle")||f.includes("stand")?this.actions[e].idle=u.clipAction(d):f.includes("walk")||f.includes("run")?this.actions[e].walk=u.clipAction(d):f.includes("dance")&&(this.actions[e].dance=u.clipAction(d))}),this.actions[e].idle||(this.actions[e].idle=u.clipAction(i.animations[0])),!this.actions[e].walk&&i.animations.length>1&&(this.actions[e].walk=u.clipAction(i.animations[1])),this.playGlbAnim(e,"idle")}},void 0,()=>{})}playGlbAnim(e,t){if(!this.mixers[e])return;const n=this.actions[e][t]||this.actions[e].idle;!n||this.currentAnim[e]===n||(this.currentAnim[e]&&this.currentAnim[e].fadeOut(.22),n.reset().fadeIn(.22).play(),this.currentAnim[e]=n)}get leader(){return this.role==="A"?this.charA:this.charB}get partner(){return this.role==="A"?this.charB:this.charA}setRole(e){this.role=e}setEyesClosed(e){this.eyesClosed=e,[this.charA,this.charB].forEach(t=>{t.userData.openEyes.visible=!e,t.userData.closedEyes.visible=e})}setLabelsVisible(e){this.charA.userData.label.sp.visible=e,this.charB.userData.label.sp.visible=e}setSeated(e,t=!1){this.seated=e,this.leanAmount=t?.14:0,[[this.charA,-1],[this.charB,1]].forEach(([n,i])=>{const{body:s,shadow:o,legL:a,legR:c,armL:l,armR:h}=n.userData;o&&(o.visible=!e),e?(s.position.y=-.22,a.rotation.x=-Math.PI*.48,c.rotation.x=-Math.PI*.48,a.rotation.z=0,c.rotation.z=0,l.rotation.x=-.35,h.rotation.x=-.35,l.rotation.z=0,h.rotation.z=0,s.rotation.z=t?i*.13:0,s.rotation.x=0):(s.position.y=0,a.rotation.x=0,c.rotation.x=0,a.rotation.z=0,c.rotation.z=0,l.rotation.x=0,h.rotation.x=0,l.rotation.z=0,h.rotation.z=0,s.rotation.z=0,s.rotation.x=0)})}applyIdentity(e){var n,i;const t=(s,o)=>{const{canvas:a,tex:c}=s.userData.label,l=a.getContext("2d");l.clearRect(0,0,256,64),l.font="800 32px Nunito, sans-serif",l.textAlign="center",l.textBaseline="middle",l.lineWidth=7,l.strokeStyle="rgba(18, 22, 48, 0.88)",l.strokeText(o,128,34),l.fillStyle="#eceff5",l.fillText(o,128,34),c.needsUpdate=!0};t(this.charA,e.senderName),t(this.charB,e.recipientName),(n=e.lookA)!=null&&n.shirt&&this.charA.userData.shirtMat.color.set(e.lookA.shirt),(i=e.lookB)!=null&&i.shirt&&this.charB.userData.shirtMat.color.set(e.lookB.shirt)}clampToIsland(e,t){if(e>19.5&&e<35.8&&Math.abs(t)<1.65)return{x:e,z:t};const n=Math.atan2(t,e),i=Os(n)-1.3,s=Math.hypot(e,t);if(s>i){const o=i/s;e*=o,t*=o}for(const[o,a,c]of Zv){const l=e-o,h=t-a,u=Math.hypot(l,h),d=c+.36;if(u<d&&u>.001){const f=(d-u)/u;e+=l*f,t+=h*f}}return{x:e,z:t}}update(e,t,n){let i=0,s=0;if(!this.lockedScene){let f=0,g=0;if((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(g-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(g+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(f-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(f+=1),(Math.abs(this.joystick.x)>.05||Math.abs(this.joystick.y)>.05)&&(f+=this.joystick.x,g+=this.joystick.y),Math.hypot(f,g)>.05){this.clickTarget=null;const x=Math.hypot(f,g);f/=Math.max(1,x),g/=Math.max(1,x);const m=Math.sin(this.camYaw),p=Math.cos(this.camYaw);i=f*p+g*m,s=-f*m+g*p}else if(this.clickTarget){const x=this.clickTarget.x-this.leader.position.x,m=this.clickTarget.z-this.leader.position.z,p=Math.hypot(x,m);p>.35?(i=x/p,s=m/p):this.clickTarget=null}}const o=this.carrying?4.4:5.4,a=Math.hypot(i,s)>.02;if(this.moving=a,a){const f=this.clampToIsland(this.leader.position.x+i*o*e,this.leader.position.z+s*o*e);this.leader.position.x=f.x,this.leader.position.z=f.z,this.leader.rotation.y=Qa(this.leader.rotation.y,Math.atan2(i,s),e*11),this.stepTimer-=e,this.stepTimer<=0&&(At.step(),this.stepTimer=.32)}const c=this.leader.position;if(this.lockedScene||(c.y=c.x>21.3?.42:0),this.carrying&&!this.lockedScene){const f=-Math.sin(this.leader.rotation.y)*.24,g=-Math.cos(this.leader.rotation.y)*.24;this.partner.position.set(c.x+f,c.y+.48,c.z+g),this.partner.rotation.y=this.leader.rotation.y;const x=this.partner.userData;x.legL.rotation.x=-1.05,x.legR.rotation.x=-1.05,x.legL.rotation.z=-.28,x.legR.rotation.z=.28,x.armL.rotation.x=-1.1,x.armR.rotation.x=-1.1,x.body.position.y=Math.abs(Math.sin(t*10.2))*(a?.045:.015),x.head.rotation.z=Math.sin(t*2.4)*.045,this.carryHeartTimer-=e,this.carryHeartTimer<=0&&(this.carryHeartTimer=1.15,n.spawnHeart(c.x+(Math.random()-.5)*.7,c.y+1.68,c.z+(Math.random()-.5)*.45))}else if(this.partnerFollow&&!this.lockedScene&&!this.seated){const f=this.leader.rotation.y+(this.role==="A"?-Math.PI/2:Math.PI/2),g=c.x+Math.sin(f)*.74,x=c.z+Math.cos(f)*.74,m=g-this.partner.position.x,p=x-this.partner.position.z,y=Math.hypot(m,p);let v=!1;if(y>.1){const _=Math.min(o*1.06,y*5),C=this.clampToIsland(this.partner.position.x+m/y*_*e,this.partner.position.z+p/y*_*e);this.partner.position.x=C.x,this.partner.position.z=C.z,this.partner.rotation.y=Qa(this.partner.rotation.y,Math.atan2(m,p),e*9),v=y>.26}else this.partner.rotation.y=Qa(this.partner.rotation.y,this.leader.rotation.y,e*4);this.partner.position.y=this.partner.position.x>21.3?.42:0,this.animateChar(this.partner,v,t+.35,this.dancing,!1)}this.seated?[[this.charA,-1,0],[this.charB,1,1.3]].forEach(([f,g,x])=>{const m=f.userData;m.body.position.y=-.22+Math.sin(t*2.1+x)*.018,m.head.rotation.y=Math.sin(t*.9+x)*.09,m.head.rotation.z=Math.sin(t*1.4+x)*.035,m.legL.rotation.x=-Math.PI*.48+Math.sin(t*1.9+x)*.06,m.legR.rotation.x=-Math.PI*.48-Math.sin(t*1.9+x)*.06,m.scarfTailA&&(m.scarfTailA.rotation.x=-.18+Math.sin(t*2.8+x)*.06),m.scarfTailB&&(m.scarfTailB.rotation.x=-.18+Math.sin(t*3.1+x+.7)*.07),m.body.rotation.z=this.leanAmount?g*.13:0}):this.animateChar(this.leader,a,t,this.dancing,this.carrying),[this.charA,this.charB].forEach(f=>{const g=f.userData;if(this.eyesClosed){g.openEyes.visible=!1,g.closedEyes.visible=!0;return}g.blinkTimer-=e,!g.blinking&&g.blinkTimer<=0?(g.blinking=!0,g.blinkTimer=.13,g.openEyes.visible=!1,g.closedEyes.visible=!0):g.blinking&&g.blinkTimer<=0&&(g.blinking=!1,g.blinkTimer=2.8+Math.random()*2.8,g.openEyes.visible=!0,g.closedEyes.visible=!1)});const h=!this.lockedScene&&!this.seated&&!this.dancing&&!this.carrying&&!this.sparklersOn&&this.leader.position.distanceTo(this.partner.position)<.98?1:0;this.charA.userData.handBlend=an.lerp(this.charA.userData.handBlend,h,Math.min(1,e*8)),this.charB.userData.handBlend=an.lerp(this.charB.userData.handBlend,h,Math.min(1,e*8)),this.seated||(this.charA.userData.armR.rotation.z=.28*this.charA.userData.handBlend,this.charB.userData.armL.rotation.z=-.28*this.charB.userData.handBlend);const u=this.role,d=this.role==="A"?"B":"A";if(this.mixers[u]&&(this.playGlbAnim(u,this.dancing?"dance":a?"walk":"idle"),this.mixers[u].update(e)),this.mixers[d]){const f=this.partner.position.distanceTo(this.leader.position)>.9;this.playGlbAnim(d,this.dancing?"dance":f?"walk":"idle"),this.mixers[d].update(e)}if(this.charA.userData.sparkler.visible=this.sparklersOn,this.charB.userData.sparkler.visible=this.sparklersOn,this.sparklersOn&&(this.sparkTimer-=e,this.sparkTimer<=0)){this.sparkTimer=.08;const f=new E;this.charA.userData.sparkTip.getWorldPosition(f),n.spawnSparklerTrail(f.x,f.y,f.z),this.charB.userData.sparkTip.getWorldPosition(f),n.spawnSparklerTrail(f.x,f.y,f.z)}}animateChar(e,t,n,i,s){const{body:o,legL:a,legR:c,armL:l,armR:h,head:u,scarfTailA:d,scarfTailB:f}=e.userData;if(i){o.position.y=Math.abs(Math.sin(n*7.2))*.11,o.rotation.x=0,o.rotation.z=Math.sin(n*3.6)*.1,l.rotation.x=-.52+Math.sin(n*7.2)*.38,h.rotation.x=-.52-Math.sin(n*7.2)*.38,a.rotation.x=Math.sin(n*7.2)*.18,c.rotation.x=-Math.sin(n*7.2)*.18,u.rotation.z=Math.sin(n*3.6)*.09,u.rotation.y=Math.sin(n*1.8)*.08,d&&(d.rotation.x=-.25+Math.sin(n*7.2)*.18),f&&(f.rotation.x=-.22+Math.cos(n*7.2)*.16);return}if(o.rotation.z=0,a.rotation.z=0,c.rotation.z=0,t){const g=Math.sin(n*10.6)*.54;o.position.y=Math.abs(Math.sin(n*10.6))*.072,o.rotation.x=.06,u.rotation.z=Math.sin(n*5.3)*.04,u.rotation.y=Math.sin(n*2.65)*.05,a.rotation.x=g,c.rotation.x=-g,l.rotation.x=s?-1.1:-g*.72,h.rotation.x=this.sparklersOn?-1.9+Math.sin(n*8)*.3:s?-1.1:g*.72,d&&(d.rotation.x=-.34+Math.sin(n*10.6)*.14),f&&(f.rotation.x=-.3+Math.cos(n*10.6)*.12)}else o.position.y=Math.sin(n*2.2)*.025,o.rotation.x=0,u.rotation.z=Math.sin(n*1.1)*.025,u.rotation.y=Math.sin(n*.65)*.07,a.rotation.x*=.82,c.rotation.x*=.82,l.rotation.x=s?-1.1:Math.sin(n*1.8)*.045,h.rotation.x=this.sparklersOn?-2+Math.sin(n*5.2)*.35:s?-1.1:-Math.sin(n*1.8)*.045,d&&(d.rotation.x=-.18+Math.sin(n*2.3)*.05),f&&(f.rotation.x=-.18+Math.sin(n*2.6+.8)*.06)}updateCamera(e,t,n=[]){if(this.cameraOverride){if(this.cameraOverride.snap)e.position.copy(this.cameraOverride.pos),this.cameraOverride.snap=!1;else{const g=this.cameraOverride.lerp??3.8;e.position.lerp(this.cameraOverride.pos,Math.min(1,t*g))}e.lookAt(this.cameraOverride.look);const f=this.cameraOverride.fov??46;Math.abs(e.fov-f)>.05&&(e.fov=an.lerp(e.fov,f,Math.min(1,t*4)),e.updateProjectionMatrix());for(const g of n)if(g.kind==="fade"&&g.mats)for(const x of g.mats){const m=an.lerp(x.mat.opacity,x.base,Math.min(1,t*8));x.mat.opacity=m,x.mat.depthWrite=m>.95}return}Math.abs(e.fov-46)>.05&&(e.fov=an.lerp(e.fov,46,Math.min(1,t*4)),e.updateProjectionMatrix());const i=this.leader.position.clone().add(new E(0,1.02,0));let s=this.camDist;const o=Math.sin(this.camYaw)*Math.cos(this.camPitch),a=Math.sin(this.camPitch),c=Math.cos(this.camYaw)*Math.cos(this.camPitch),l=o*s,h=c*s,u=l*l+h*h||1e-4;for(const f of n){const g=((f.x-i.x)*l+(f.z-i.z)*h)/u,x=Math.max(0,Math.min(1,g)),m=i.x+l*x,p=i.z+h*x,y=i.y+a*s*x,v=Math.hypot(m-f.x,p-f.z),_=Math.hypot(i.x+l-f.x,i.z+h-f.z),C=x>.06&&v<f.radius&&y<f.topY+.6||_<f.radius+.4&&i.y+a*s<f.topY+.9;if(f.kind==="solid"&&C){const A=Math.max(2.4,s*x-f.radius*.55);s=Math.min(s,A)}else if(f.kind==="fade"&&f.mats){const A=C?.16:1,P=C?12:7;for(const I of f.mats){const S=I.base*A,w=an.lerp(I.mat.opacity,S,Math.min(1,t*P));I.mat.opacity=w,I.mat.depthWrite=w>.95}}}const d=new E(i.x+o*s,i.y+a*s,i.z+c*s);e.position.lerp(d,Math.min(1,t*6)),e.lookAt(i)}}function Qa(r,e,t){let n=(e-r+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),r+n*Math.min(1,t)}class Wy{constructor(e){this.scene=e,this.bursts=[],this.lanterns=[],this.promiseLanterns=[],this.sparkParticles=[],this.floatingHearts=[],this.skyWriteGroup=null,this.skyWriteLife=0;const t=document.createElement("canvas");t.width=64,t.height=64;const n=t.getContext("2d"),i=n.createRadialGradient(32,32,2,32,32,30);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.35,"rgba(255,244,210,0.85)"),i.addColorStop(1,"rgba(255,220,150,0)"),n.fillStyle=i,n.fillRect(0,0,64,64),this.glowTex=new Yt(t),this.heartSparkleGroup=null,this.twoLightParticles=null,this.twoLightMeta=[],this.initAmbientLanterns(),this.initFireflies(),this.initHeartTexture()}initHeartTexture(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,52,8,64,68,56);n.addColorStop(0,"rgba(255, 224, 236, 0.96)"),n.addColorStop(.55,"rgba(246, 172, 198, 0.86)"),n.addColorStop(1,"rgba(232, 134, 170, 0.65)"),t.fillStyle=n,t.beginPath(),t.moveTo(64,104),t.bezierCurveTo(18,74,14,30,44,26),t.bezierCurveTo(56,24,62,34,64,42),t.bezierCurveTo(66,34,72,24,84,26),t.bezierCurveTo(114,30,110,74,64,104),t.closePath(),t.fill(),this.heartTex=new Yt(e),this.heartTex.colorSpace=Lt}initTwoLightParticles(e,t){this.twoLightParticles&&this.scene.remove(this.twoLightParticles);const n=88,i=new Float32Array(n*3),s=new Float32Array(n*3);this.twoLightMeta=[];const o=new Ue(9161471),a=new Ue(16754386);for(let l=0;l<n;l++){const h=l%2===1,u=e+(h?.95:-.95),d=Math.random()*Math.PI*2,f=.25+Math.random()*.72,g=Math.random()*3.1;i[l*3]=u+Math.cos(d)*f,i[l*3+1]=g,i[l*3+2]=t+Math.sin(d)*f;const x=h?a:o;s[l*3]=x.r,s[l*3+1]=x.g,s[l*3+2]=x.b,this.twoLightMeta.push({cx:u,cz:t,a:d,r:f,y:g,spd:.55+Math.random()*.75})}const c=new Ct;c.setAttribute("position",new Ht(i,3)),c.setAttribute("color",new Ht(s,3)),this.twoLightParticles=new vi(c,new Zn({map:this.glowTex,size:.28,vertexColors:!0,transparent:!0,opacity:.85,depthWrite:!1,blending:mn})),this.scene.add(this.twoLightParticles)}spawnHeartSparkleRing(e,t,n){this.heartSparkleGroup&&this.scene.remove(this.heartSparkleGroup);const i=180,s=new Float32Array(i*3),o=new Float32Array(i*3),a=new Ue(16749758),c=new Ue(16770802);for(let h=0;h<i;h++){const u=h/i*Math.PI*2,d=(Math.random()-.5)*.4,f=16*Math.pow(Math.sin(u),3)*.33+d,g=(13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u))*.3+d;s[h*3]=e+f,s[h*3+1]=t+g,s[h*3+2]=n-.45+(Math.random()-.5)*.35;const x=h%3===0?c:a;o[h*3]=x.r,o[h*3+1]=x.g,o[h*3+2]=x.b}const l=new Ct;l.setAttribute("position",new Ht(s,3)),l.setAttribute("color",new Ht(o,3)),this.heartSparkleGroup=new vi(l,new Zn({map:this.glowTex,size:.44,vertexColors:!0,transparent:!0,opacity:.92,depthWrite:!1,blending:mn})),this.scene.add(this.heartSparkleGroup)}initAmbientLanterns(){const e=new Ye(.36,.28,.72,10,1,!1);for(let t=0;t<24;t++){const n=new Ge({color:t%3===0?16765578:t%3===1?16760432:16770221}),i=new L(e,n),s=Math.random()*Math.PI*2,o=10+Math.random()*44;i.position.set(Math.cos(s)*o,4+Math.random()*26,Math.sin(s)*o);const a=new bi(new Qn({map:this.glowTex,color:16762476,transparent:!0,opacity:.65,depthWrite:!1,blending:mn}));a.scale.set(2.5,2.5,1),i.add(a),this.scene.add(i),this.lanterns.push({mesh:i,speed:.28+Math.random()*.42,phase:Math.random()*Math.PI*2,baseX:i.position.x,baseZ:i.position.z})}}initFireflies(){const t=new Float32Array(270);this.fireflyMeta=[];for(let s=0;s<90;s++){const o=Math.random()*Math.PI*2,a=3+Math.random()*20,c=Math.cos(o)*a,l=.7+Math.random()*3.8,h=Math.sin(o)*a;t[s*3]=c,t[s*3+1]=l,t[s*3+2]=h,this.fireflyMeta.push({x:c,y:l,z:h,phase:Math.random()*Math.PI*2,speed:.6+Math.random()*1.1})}const n=new Ct;n.setAttribute("position",new Ht(t,3));const i=new Zn({map:this.glowTex,color:16771235,size:.55,transparent:!0,opacity:.85,depthWrite:!1,blending:mn});this.fireflies=new vi(n,i),this.scene.add(this.fireflies)}launchFirework(e,t,n,i="peony",s=null,o=!1){const a=[16765286,16739211,7532509,12100095,16752488,16774087],c=new Ue(s??a[Math.floor(Math.random()*a.length)]),l=i==="heart"?76:i==="willow"?85:70,h=new Float32Array(l*3),u=new Float32Array(l*3),d=[];for(let m=0;m<l;m++){h[m*3]=e,h[m*3+1]=t,h[m*3+2]=n;const p=c.clone();i!=="willow"&&p.offsetHSL((Math.random()-.5)*.08,0,(Math.random()-.5)*.12),u[m*3]=p.r,u[m*3+1]=p.g,u[m*3+2]=p.b;let y,v,_;if(i==="heart"){const C=m/l*Math.PI*2,A=16*Math.pow(Math.sin(C),3),P=13*Math.cos(C)-5*Math.cos(2*C)-2*Math.cos(3*C)-Math.cos(4*C),I=.42+Math.random()*.05;y=A*I,v=P*I,_=(Math.random()-.5)*1.4}else if(i==="ring"){const C=m/l*Math.PI*2,A=7.5+Math.random()*.8;y=Math.cos(C)*A,v=(Math.random()-.5)*1.5,_=Math.sin(C)*A}else{const C=Math.random()*2-1,A=Math.random()*Math.PI*2,P=Math.sqrt(1-C*C),I=(i==="willow"?5.5:7.5)*(.45+Math.random()*.65);y=Math.cos(A)*P*I,v=C*I,_=Math.sin(A)*P*I}d.push({vx:y,vy:v,vz:_})}const f=new Ct;f.setAttribute("position",new Ht(h,3)),f.setAttribute("color",new Ht(u,3));const g=new Zn({map:this.glowTex,size:i==="willow"?.95:1.15,vertexColors:!0,transparent:!0,opacity:1,depthWrite:!1,blending:mn}),x=new vi(f,g);this.scene.add(x),this.bursts.push({points:x,geo:f,mat:g,velocities:d,age:0,life:i==="willow"?2.8:2.1,gravity:i==="willow"?3.8:2.6}),o||At.firework()}spawnSparkBurst(e,t,n,i=16769686,s=22){const o=new Float32Array(s*3),a=[];for(let u=0;u<s;u++)o[u*3]=e,o[u*3+1]=t,o[u*3+2]=n,a.push({vx:(Math.random()-.5)*3.8,vy:1.4+Math.random()*3.2,vz:(Math.random()-.5)*3.8});const c=new Ct;c.setAttribute("position",new Ht(o,3));const l=new Zn({map:this.glowTex,color:i,size:.55,transparent:!0,opacity:1,depthWrite:!1,blending:mn}),h=new vi(c,l);this.scene.add(h),this.sparkParticles.push({pts:h,geo:c,mat:l,vel:a,age:0,life:1.1})}spawnSparklerTrail(e,t,n){this.spawnSparkBurst(e,t,n,Math.random()>.35?16775388:16769172,4),Math.random()<.08&&At.sparkleTick()}spawnHeart(e,t,n){const i=new bi(new Qn({map:this.heartTex,transparent:!0,opacity:.85,depthWrite:!1}));i.position.set(e,t,n);const s=.52+Math.random()*.32;i.scale.set(s,s,1),this.scene.add(i),this.floatingHearts.push({sp:i,age:0,life:2.3,vy:1.05+Math.random()*.35})}releasePromiseLantern(e,t,n=""){const i=new qe,s=new L(new Ye(.45,.34,.92,12),new Ge({color:16766340}));i.add(s);const o=new bi(new Qn({map:this.glowTex,color:16757591,transparent:!0,opacity:.9,depthWrite:!1,blending:mn}));if(o.scale.set(3.6,3.6,1),i.add(o),n){const a=document.createElement("canvas");a.width=512,a.height=128;const c=a.getContext("2d");c.font="bold 42px Nunito, sans-serif",c.fillStyle="#fff8e2",c.textAlign="center",c.shadowColor="#ffaa3b",c.shadowBlur=14,c.fillText(n.slice(0,30),256,76);const l=new bi(new Qn({map:new Yt(a),transparent:!0,depthWrite:!1}));l.position.set(0,1.05,0),l.scale.set(4.6,1.15,1),i.add(l)}i.position.set(e,1.5,t),this.scene.add(i),this.promiseLanterns.push({group:i,age:0})}writeInSky(e,{y:t=21.4,z:n=-10.5,scale:i=.026,dotSize:s=.24}={}){this.skyWriteGroup&&(this.scene.remove(this.skyWriteGroup),this.skyWriteGroup=null);const o=new qe,a=document.createElement("canvas");a.width=1024,a.height=256;const c=a.getContext("2d");c.clearRect(0,0,a.width,a.height);const l=String(e||"").slice(0,32);let h=104;c.font=`700 ${h}px Georgia, serif`;const u=c.measureText(l).width;u>940&&(h=Math.max(46,Math.floor(h*940/u)),c.font=`700 ${h}px Georgia, serif`),c.textAlign="center",c.textBaseline="middle",c.fillStyle="#ffffff",c.fillText(l,512,128);const d=c.getImageData(0,0,a.width,a.height).data,f=[],g=[],x=l.includes("♡")||l.includes("♥"),m=h<78?4:5;for(let v=0;v<a.height;v+=m)for(let _=0;_<a.width;_+=m)if(d[(v*a.width+_)*4+3]>140){const C=(_-512)*i,A=t+(128-v)*i,P=n+(Math.random()-.5)*.25;f.push(C,A,P);const I=x&&Math.abs(_-512)<h*.65;g.push(1,I?.58:.96,I?.78:.98)}const p=new Ct;p.setAttribute("position",new ft(f,3)),p.setAttribute("color",new ft(g,3));const y=new vi(p,new Zn({map:this.glowTex,size:s,vertexColors:!0,transparent:!0,opacity:.98,depthWrite:!1,blending:mn}));o.add(y),this.scene.add(o),this.skyWriteGroup=o,this.skyWriteLife=18}update(e,t){for(const i of this.lanterns)i.mesh.position.y+=i.speed*e,i.mesh.position.x=i.baseX+Math.sin(t*.4+i.phase)*.8,i.mesh.position.z=i.baseZ+Math.cos(t*.35+i.phase)*.8,i.mesh.position.y>32&&(i.mesh.position.y=3);for(let i=this.promiseLanterns.length-1;i>=0;i--){const s=this.promiseLanterns[i];s.age+=e,s.group.position.y+=e*1.45,s.group.position.x+=Math.sin(t+i)*e*.35,s.age>34&&(this.scene.remove(s.group),this.promiseLanterns.splice(i,1))}const n=this.fireflies.geometry.getAttribute("position");for(let i=0;i<this.fireflyMeta.length;i++){const s=this.fireflyMeta[i];n.setXYZ(i,s.x+Math.sin(t*s.speed+s.phase)*.45,s.y+Math.sin(t*s.speed*1.3+s.phase)*.35,s.z+Math.cos(t*s.speed+s.phase)*.45)}n.needsUpdate=!0;for(let i=this.bursts.length-1;i>=0;i--){const s=this.bursts[i];s.age+=e;const o=s.age/s.life,a=s.geo.getAttribute("position");for(let c=0;c<s.velocities.length;c++){const l=s.velocities[c];l.vx*=Math.pow(.28,e),l.vz*=Math.pow(.28,e),l.vy=l.vy*Math.pow(.35,e)-s.gravity*e,a.setXYZ(c,a.getX(c)+l.vx*e,a.getY(c)+l.vy*e,a.getZ(c)+l.vz*e)}a.needsUpdate=!0,s.mat.opacity=Math.max(0,1-o*o),s.age>=s.life&&(this.scene.remove(s.points),s.geo.dispose(),s.mat.dispose(),this.bursts.splice(i,1))}for(let i=this.sparkParticles.length-1;i>=0;i--){const s=this.sparkParticles[i];s.age+=e;const o=s.geo.getAttribute("position");for(let a=0;a<s.vel.length;a++){const c=s.vel[a];c.vy-=5.2*e,o.setXYZ(a,o.getX(a)+c.vx*e,o.getY(a)+c.vy*e,o.getZ(a)+c.vz*e)}o.needsUpdate=!0,s.mat.opacity=Math.max(0,1-s.age/s.life),s.age>=s.life&&(this.scene.remove(s.pts),s.geo.dispose(),s.mat.dispose(),this.sparkParticles.splice(i,1))}for(let i=this.floatingHearts.length-1;i>=0;i--){const s=this.floatingHearts[i];s.age+=e,s.sp.position.y+=s.vy*e,s.sp.position.x+=Math.sin(s.age*4)*.008,s.sp.material.opacity=Math.max(0,1-s.age/s.life),s.age>=s.life&&(this.scene.remove(s.sp),this.floatingHearts.splice(i,1))}if(this.twoLightParticles){const i=this.twoLightParticles.geometry.getAttribute("position");for(let s=0;s<this.twoLightMeta.length;s++){const o=this.twoLightMeta[s];o.y+=o.spd*e,o.y>3.1&&(o.y=.1),i.setXYZ(s,o.cx+Math.cos(o.a+t*.6)*o.r,o.y,o.cz+Math.sin(o.a+t*.6)*o.r)}i.needsUpdate=!0}if(this.heartSparkleGroup&&(this.heartSparkleGroup.material.opacity=.72+Math.sin(t*3)*.2),this.skyWriteGroup){this.skyWriteLife-=e;const i=this.skyWriteGroup.children[0];this.skyWriteLife<2.2&&(i.material.opacity=Math.max(0,this.skyWriteLife/2.2)),this.skyWriteLife<=0&&(this.scene.remove(this.skyWriteGroup),this.skyWriteGroup=null)}}}function nl(r,e,t=!0,n=12){const i=document.createElement("canvas");i.width=256,i.height=256;const s=i.getContext("2d");for(let a=0;a<n;a++)s.fillStyle=a%2===0?r:e,t?s.fillRect(a*256/n,0,256/n,256):s.fillRect(0,a*256/n,256,256/n);const o=new Yt(i);return o.colorSpace=Lt,o}function Xy(r,e,t,n){const i=new qe,s=new ae({color:15789283,roughness:.85}),o=new ae({color:3682884,roughness:.72}),a=new Ge({color:16774358}),c=new ae({color:14727518,roughness:.35,metalness:.5}),h=["lane","lane","lane","balloon","booth","lantern","pier","bonfire","fireworks","dance"][r]||"lane",u=(d=1.44,f=1.62,g=1.24,x=1.24,m=1.52,p=0)=>{const y=new qe;y.position.set(0,m,0),y.rotation.z=p,y.add(new L(new Le(d,f,.045),s));const v=new L(new cn(g,x),e);v.position.set(0,.09,.026);const _=v.clone();return _.rotation.y=Math.PI,_.position.z=-.026,y.add(v,_),y};if(h==="lane"){const d=new L(new Ye(.06,.072,2.45,8),t);d.position.set(-.92,1.22,0),d.castShadow=!0;const f=d.clone();f.position.x=.92,i.add(d,f,u(1.44,1.62,1.24,1.24,1.5,r%2===0?-.03:.03));const g=[];for(let p=0;p<=8;p++){const y=p/8;g.push(new E(-.92+y*1.84,2.38-Math.sin(y*Math.PI)*.18,.03))}i.add(new L(new Ri(new is(g),10,.015,4,!1),o));const x=[15915404,15244976,9353430,8173730];for(let p=1;p<=5;p++){const y=-.92+p/6*1.84,v=2.38-Math.sin(p/6*Math.PI)*.18;if(i.add(new L(new ct(.055,8,8),a).translateX(y).translateY(v).translateZ(.04)),p%2===1){const _=new L(new Le(.16,.24,.02),new Ge({color:x[p%x.length]}));_.position.set(y,v-.16,.02),i.add(_)}}const m=new L(new ss(.88,.98,32),new Ge({color:15918248,side:qt,transparent:!0,opacity:.72}));m.rotation.x=-Math.PI/2,m.position.set(0,.075,.45),i.add(m)}else if(h==="fireworks"){const d=new L(new Ye(.055,.068,2.25,8),o);d.position.set(-.98,1.12,0);const f=d.clone();f.position.x=.98;const g=new L(new pn(.98,.06,8,24,Math.PI),c);g.position.set(0,2.02,0),i.add(d,f,g,u(1.42,1.56,1.24,1.22,1.56));const x=[16762068,16773304,12119295,16769192,15251711];for(let m=0;m<=8;m++){const p=Math.PI-m/8*Math.PI,y=Math.cos(p)*.98,v=2.02+Math.sin(p)*.98,_=Math.cos(p)*1.48,C=2.02+Math.sin(p)*1.48,A=new Pl(new E(y,v,0),new E(_,C,0));i.add(new L(new Ri(A,1,.025,6,!1),c));const P=x[m%x.length];i.add(new L(new ct(.11,10,10),new Ge({color:P})).translateX(_).translateY(C)),n(i,_,C,.04,.95,P,.58)}}else if(h==="dance"){const d=new L(new Le(.12,2.35,.14),o);d.position.set(-.92,1.17,0);const f=d.clone();f.position.x=.92;const g=new L(new pn(.95,.068,10,28,Math.PI),new Ge({color:16748232}));g.position.set(0,2.02,.02);const x=new L(new pn(.76,.058,10,28,Math.PI),new Ge({color:9170687}));x.position.set(0,2.02,.02);const m=new L(new ct(.12,10,10),new Ge({color:16759004}));m.position.set(0,3,.04),n(i,0,2.75,.08,2.4,16752328,.34),i.add(d,f,g,x,m,u(1.36,1.54,1.18,1.18,1.48))}else if(h==="pier"){const d=new L(new Le(.12,2.58,.12),o);d.position.set(-.96,1.29,0);const f=d.clone();f.position.x=.96;const g=new Ge({color:1907750}),x=new L(new Le(2.08,.32,.14),g);x.position.set(0,2.42,0);const m=x.clone();m.position.y=.62,i.add(d,f,x,m,u(1.76,1.64,1.52,1.38,1.52));const p=new Ge({color:16051940});for(let y=-3;y<=3;y++)i.add(new L(new Le(.12,.1,.16),p).translateX(y*.26).translateY(2.42)),i.add(new L(new Le(.12,.1,.16),p).translateX(y*.26).translateY(.62))}else if(h==="lantern"){for(const[g,x]of[[-.95,-.22],[.95,-.22]])i.add(new L(new Ye(.055,.065,2.45,8),t).translateX(g).translateY(1.22).translateZ(x));const d=new L(new Vn(1.52,.65,4),new ae({color:15127180,roughness:.7}));d.position.set(0,2.75,0),d.rotation.y=Math.PI/4,d.scale.set(1.15,1,.62),i.add(d,u(1.36,1.52,1.18,1.16,1.48));const f=new Ge({color:16770206});for(const g of[-.96,.96])i.add(new L(new Le(.24,.34,.24),f).translateX(g).translateY(2.05).translateZ(.14)),n(i,g,2.05,.2,1.1,16765050,.5)}else if(h==="booth"){const d=new L(new Ye(.06,.07,2.4,8),o);d.position.set(-.92,1.2,0);const f=d.clone();f.position.x=.92;const g=new L(new Le(2.12,.28,.55),new ae({map:nl("#b83e4e","#f4eee4",!0,10)}));g.position.set(0,2.46,.14),g.rotation.x=.22,i.add(d,f,g,u(1.44,1.58,1.24,1.22,1.5));for(let x=-3;x<=3;x++)i.add(new L(new ct(.055,8,8),a).translateX(x*.28).translateY(2.3).translateZ(.35))}else if(h==="bonfire"){const d=new qe;d.rotation.x=-.14;const f=new L(new Le(.1,2.45,.1),t);f.position.set(-.62,1.18,0),f.rotation.z=-.12;const g=f.clone();g.position.x=.62,g.rotation.z=.12;const x=new L(new Le(1.65,.1,.24),t);x.position.set(0,.72,.08),d.add(f,g,x,u(1.42,1.62,1.22,1.24,1.58));const m=new L(new Le(.09,2.1,.09),t);m.position.set(0,1,-.55),m.rotation.x=.42,i.add(d,m)}else{const d=new L(new Ye(.06,.072,2.7,8),t);d.position.set(-.9,1.35,0);const f=d.clone();f.position.x=.9;const g=new L(new Le(2,.1,.1),t);g.position.set(0,2.55,0);const x=[15915404,13201544,6455474,5413778];for(let m=0;m<4;m++){const p=new L(new ct(.24,12,10),new ae({color:x[m],roughness:.48}));p.position.set(m<2?-.98:.98,2.38+m%2*.34,.1),i.add(p)}i.add(d,f,g,u(1.44,1.58,1.24,1.22,1.52))}return i}function qy(r,e){const t=Xd(),n=Qc("#805c3d","#503723",6),i=new ae({map:n,roughness:.84}),s=new ae({color:15591647,roughness:.64}),o=new ae({color:3093316,roughness:.65}),a=new ae({color:14333020,roughness:.35,metalness:.5}),c=[],l=[],h={stars:[],balloon:null,boat:null,discoBall:null,danceTiles:[],flameGroup:null,flameLight:null,circleA:null,circleB:null,beamA:null,beamB:null,letterEnvelope:null,boothTripod:null,photoFrames:[],popBalloons:[],beaconArrow:null,beaconRing:null},u=j=>c.push(j),d=(j,ve,M,U,O=1,k=16769960,B=.42)=>{const ue=new bi(new Qn({map:t,color:k,transparent:!0,opacity:B,depthWrite:!1,blending:mn}));ue.position.set(ve,M,U),ue.scale.set(O,O,1),j.add(ue)},f=new L(new Il(.24,0),new Ge({color:16771240}));f.position.set(N.gate[0],2.75,N.gate[2]),r.add(f),h.beaconArrow=f;const g=new L(new ss(.92,1.12,32),new Ge({color:16048030,side:qt,transparent:!0,opacity:.72}));g.rotation.x=-Math.PI/2,g.position.set(N.gate[0],.085,N.gate[2]),r.add(g),h.beaconRing=g,u({id:"gate",pos:N.gate,radius:2.9,icon:"ribbon",label:"Enter the island",enabled:j=>!j.completed.has("gate")}),u({id:"clock",pos:N.clock,radius:4.3,icon:"spark",label:j=>j.completed.has("clock")?j.currentBeatId()==="midnight"?"Meet midnight":"Launch heart firework":j.starsCount()>=5?"Put the stars back":`Clock (${j.starsCount()}/5 stars)`});const x=["Fairy Garland","Fairy Garland","Fairy Garland","Balloon Banner","Photo Booth","Lantern Shrine","Pier Film Frame","Bonfire Easel","Fireworks Arch","Dance Floor Neon"];Vd.forEach((j,ve)=>{const M=new ae({color:16777215,roughness:.65}),U=Xy(ve,M,i,d);U.position.set(j.pos[0],j.pos[0]>21?.42:0,j.pos[2]),U.rotation.y=j.yaw,r.add(U),h.photoFrames.push({mat:M,idx:ve}),u({id:`photo-${ve}`,pos:j.pos,radius:2.3,icon:"view",label:`View · ${x[ve]}`})});const m=j=>{const ve=new Ll;h.photoFrames.forEach(({mat:M,idx:U})=>{ve.load(Gr(j.photos[U]||{},U),O=>{O.colorSpace=Lt,M.map=O,M.needsUpdate=!0})})};m(e);const p=new ae({color:16775388,emissive:16770188,emissiveIntensity:.95,roughness:.25});Hd.forEach((j,ve)=>{const M=new oa;for(let k=0;k<10;k++){const B=k%2===0?.42:.19,ue=k/10*Math.PI*2+Math.PI/2;k===0?M.moveTo(Math.cos(ue)*B,Math.sin(ue)*B):M.lineTo(Math.cos(ue)*B,Math.sin(ue)*B)}M.closePath();const U=new $r(M,{depth:.12,bevelEnabled:!0,bevelThickness:.04,bevelSize:.03,bevelSegments:2});U.center();const O=new qe;O.position.set(j[0],.95,j[2]),O.add(new L(U,p)),d(O,0,0,0,2.2,16771492,.48),r.add(O),h.stars.push(O),u({id:`star-${ve}`,pos:j,radius:2.2,icon:"star",label:"Pick up the star",enabled:k=>!k.completed.has(`star-${ve}`)})});const y=new qe;y.position.set(N.balloon[0],0,N.balloon[2]);const v=new L(new Ye(2.55,2.7,.12,32),new ae({color:14538441,roughness:.88}));v.position.y=.06,v.receiveShadow=!0;const _=new L(new ss(2.05,2.28,32),new ae({color:4947333,roughness:.7}));_.rotation.x=-Math.PI/2,_.position.y=.13,y.add(v,_);for(let j=0;j<10;j++){const ve=j/10*Math.PI*2,M=new L(new ct(.085,8,8),new Ge({color:16774356}));M.position.set(Math.cos(ve)*2.42,.2,Math.sin(ve)*2.42),y.add(M)}r.add(y);const C=new qe;C.position.set(N.balloon[0],.12,N.balloon[2]);const A=new L(new Ye(1.12,.96,1,22,1,!0),new ae({color:8544322,roughness:.9,side:qt}));A.position.y=.5,A.castShadow=!0;const P=new L(new Ye(.95,.95,.08,22),new ae({color:6439980,roughness:.92}));P.position.y=.08;const I=new L(new pn(1.04,.055,8,24),new ae({color:12757128,roughness:.85}));I.rotation.x=Math.PI/2,I.position.y=.48;const S=new L(new Le(1.56,.14,.48),new ae({color:14207144,roughness:.82}));S.position.set(0,.44,-.14);const w=new L(new pn(1.12,.095,10,24),new ae({color:6439980,roughness:.9}));w.rotation.x=Math.PI/2,w.position.y=1,C.add(A,P,I,S,w);const D=[.38,Math.PI-.38,Math.PI+.38,-.38];for(const j of D){const ve=new Pl(new E(Math.cos(j)*1.06,1,Math.sin(j)*1.06),new E(Math.cos(j)*1.42,3.85,Math.sin(j)*1.42));C.add(new L(new Ri(ve,1,.024,6,!1),s))}const X=[new Q(0,0),new Q(.75,.08),new Q(1.45,.95),new Q(2.35,2.35),new Q(2.68,3.65),new Q(2.45,4.95),new Q(1.68,5.88),new Q(.65,6.4),new Q(0,6.5)],G=document.createElement("canvas");G.width=256,G.height=128;const J=G.getContext("2d"),ne=["#d9666e","#f2e89c","#5ca695","#f5f0e6","#6e72a8"];for(let j=0;j<4;j++)for(let ve=0;ve<10;ve++)J.fillStyle=ne[(ve+j*2)%ne.length],J.fillRect(ve*256/10,j*32,256/10+1,32);const $=new L(new qr(X,32),new ae({map:new Yt(G),roughness:.56}));$.position.y=3.05,$.castShadow=!0,C.add($);const le=new L(new Ye(.16,.2,.34,8),new Ge({color:16774358}));le.position.y=2.45,C.add(le),d(C,0,2.45,0,1.8,16770218,.42),r.add(C),h.balloon=C,u({id:"balloon",pos:N.balloon,radius:3.1,icon:"balloon",label:"Fly the balloon"});const q=new qe;q.position.set(N.dance[0],.06,N.dance[2]);const fe=[13204322,13936210,4950440,7102092,9349228,7493760,14061674];for(let j=-2;j<=2;j++)for(let ve=-2;ve<=2;ve++){const M=fe[(j+2+(ve+2)*3)%fe.length],U=new ae({color:M,emissive:M,emissiveIntensity:.14,roughness:.42}),O=new L(new Le(1.06,.08,1.06),U);O.position.set(j*1.1,0,ve*1.1),O.receiveShadow=!0,q.add(O),h.danceTiles.push(U)}const Te=new qe;Te.position.set(-2.45,.72,-1.95),Te.rotation.y=.7,Te.add(new L(new Le(.84,1.44,.62),o));const Ae=new ae({color:7369864,roughness:.5});for(const j of[-.32,.28]){const ve=new L(new Ye(.24,.24,.06,18),Ae);ve.rotation.x=Math.PI/2,ve.position.set(0,j,.32),Te.add(ve)}q.add(Te);const Je=new L(new Vr(.38,2),new ae({color:15397119,metalness:.9,roughness:.12,emissive:10007784,emissiveIntensity:.28}));Je.position.set(0,3.35,0),q.add(Je),h.discoBall=Je,r.add(q),u({id:"dance",pos:N.dance,radius:3.1,icon:"dance",label:"Dance together"});const nt=new qe;nt.position.set(N.tea[0],0,N.tea[2]);const oe=new ae({color:2514022,roughness:.72});nt.add(new L(new Le(2.85,1.02,1.2),oe).translateY(.51)),nt.add(new L(new Le(3,.1,1.32),i).translateY(1.04));for(const j of[-1.34,1.34])nt.add(new L(new Ye(.055,.065,2.38,8),i).translateX(j).translateY(1.2));const me=new L(new Le(3.25,.56,1.85),new ae({map:nl("#b64250","#f5f0e8",!0,10)}));me.position.set(0,2.48,.08),me.rotation.x=.22,me.castShadow=!0,nt.add(me);for(let j=0;j<4;j++)nt.add(new L(new Ye(.08,.06,.22,10),new ae({color:12751464})).translateX(.15+j*.26).translateY(1.2).translateZ(.24));nt.add(new L(new ct(.24,12,12),new ae({color:10258022,metalness:.45,roughness:.4})).translateX(-.62).translateY(1.3).translateZ(.1));for(const j of[-1.9,1.9])nt.add(new L(new Ye(.28,.28,.1,14),new ae({color:j<0?11902038:10897504})).translateX(j).translateY(.56).translateZ(.35)),nt.add(new L(new Ye(.06,.08,.54,8),i).translateX(j).translateY(.27).translateZ(.35));r.add(nt),u({id:"tea",pos:N.tea,radius:2.5,icon:"tea",label:"Have some chai"});const Re=new qe;Re.position.set(N.booth[0],0,N.booth[2]);const ge=new L(new Le(3.7,3.45,.22),new ae({map:nl("#d9a8b2","#be8a98",!0,16),roughness:.72}));ge.position.set(0,1.725,-.58),ge.castShadow=!0,Re.add(ge);for(const j of[-1.9,1.9])Re.add(new L(new Le(.14,3.54,.26),a).translateX(j).translateY(1.77).translateZ(-.56));const Be=document.createElement("canvas");Be.width=512,Be.height=140;const it=Be.getContext("2d");it.font="bold 116px Georgia, serif",it.fillStyle="#fffcf4",it.textAlign="center",it.textBaseline="middle",it.fillText(String(e.year),256,72),Re.add(new L(new cn(2.6,.82),new Ge({map:new Yt(Be),transparent:!0})).translateY(2.86).translateZ(-.44));for(let j=-5;j<=5;j++)Re.add(new L(new ct(.055,8,8),new Ge({color:16774614})).translateX(j*.34).translateY(3.5).translateZ(-.45));const Oe=[15920353,15260038,5413778,13193836,6445723];for(const j of[-1,1])for(let ve=0;ve<6;ve++){const M=new ae({color:Oe[(ve+(j>0?2:0))%Oe.length],roughness:.48}),U=new L(new ct(.28+ve%2*.08,12,12),M);U.position.set(j*(1.88+ve%2*.14),.58+ve*.44,-.35+ve%2*.12),Re.add(U)}const He=new qe;He.add(new L(new Le(.46,.34,.32),o).translateX(1.38).translateY(1.38).translateZ(1.55),new L(new Ye(.04,.28,1.32,3),o).translateX(1.38).translateY(.66).translateZ(1.55)),Re.add(new L(new Le(2.1,.14,.62),s).translateY(.56).translateZ(.1),new L(new Le(.12,.56,.56),new ae({color:3896952})).translateX(-.88).translateY(.28).translateZ(.1),new L(new Le(.12,.56,.56),new ae({color:3896952})).translateX(.88).translateY(.28).translateZ(.1),He),h.boothTripod=He,r.add(Re),u({id:"booth",pos:N.booth,radius:2.7,icon:"camera",label:"Take a photo"});const W=new qe;W.position.set(N.bonfire[0],0,N.bonfire[2]);for(let j=0;j<8;j++){const ve=j/8*Math.PI*2,M=new L(new ra(.25,0),new ae({color:8817814,flatShading:!0}));M.position.set(Math.cos(ve)*.96,.14,Math.sin(ve)*.96),M.scale.y=.65,W.add(M)}const K=new ae({color:6046256,roughness:.92});for(let j=0;j<4;j++){const ve=new L(new Ye(.11,.13,1.35,8),K);ve.position.y=.16,ve.rotation.z=Math.PI/2,ve.rotation.y=j/4*Math.PI,W.add(ve)}for(const j of[1.2,-1.2]){const ve=new L(new Ye(.26,.26,2.3,10),K);ve.rotation.z=Math.PI/2,ve.rotation.y=j,ve.position.set(Math.sin(j)*2.35,.24,Math.cos(j)*2.35),ve.castShadow=!0,ve.receiveShadow=!0,W.add(ve)}const T=new qe;T.position.y=.22,T.add(new L(new Vn(.48,1.24,7),new Ge({color:16747064})).translateY(.48),new L(new Vn(.28,.92,7),new Ge({color:16771200})).translateY(.36)),d(W,0,.95,0,3,16755277,.4);const _e=new Jo(16756056,1.8,12);_e.position.y=1.3,W.add(T,_e),h.flameGroup=T,h.flameLight=_e,r.add(W),u({id:"bonfire",pos:N.bonfire,radius:2.8,icon:"fire",label:j=>j.completed.has("leave")?"Sit by the fire":"Leave something behind"});const re=new qe;re.position.set(N.fireworks[0],0,N.fireworks[2]),re.add(new L(new Le(1.9,.5,.7),i).translateY(.25));for(let j=-2;j<=2;j++)re.add(new L(new Ye(.08,.08,.65,8),new ae({color:j%2===0?14239839:15780207})).translateX(j*.34).translateY(.72));r.add(re),u({id:"fireworks",pos:N.fireworks,radius:2.6,icon:"spark",label:"Light a firework"});const Me=(j,ve,M)=>{const U=new L(new ss(.84,.98,36),new Ge({color:M,side:qt,transparent:!0,opacity:.88}));U.rotation.x=-Math.PI/2,U.position.set(j,.085,ve);const O=new rn({transparent:!0,depthWrite:!1,side:qt,blending:mn,uniforms:{uColor:{value:new Ue(M)},uOpacity:{value:.34}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 uColor; uniform float uOpacity; varying vec2 vUv; void main() { float fade = pow(1.0 - vUv.y, 1.8); gl_FragColor = vec4(uColor, fade * uOpacity); }"}),k=new L(new Ye(.92,.92,3,32,1,!0),O);return k.position.set(j,1.55,ve),r.add(U,k),{ring:U,beam:k}},de=Me(N.circles[0]-.95,N.circles[2],7781119),We=Me(N.circles[0]+.95,N.circles[2],16752324);h.circleA=de.ring,h.circleB=We.ring,h.beamA=de.beam,h.beamB=We.beam,u({id:"circles",pos:N.circles,radius:2.8,icon:"spark",label:"Dance in the light"});const be=new qe;be.position.set(N.sky[0],0,N.sky[2]);const R=new L(new Ye(1.65,1.75,.06,28),new ae({color:14538700,roughness:.9}));R.position.y=.03,R.receiveShadow=!0,be.add(R);for(const[j,ve]of[[-.78,-.45],[.78,-.45],[-.78,.45],[.78,.45]])be.add(new L(new Le(.11,1.05,.11),i).translateX(j).translateY(.52).translateZ(ve));const b=new L(new Le(1.95,.1,1.25),new ae({color:8149050,roughness:.8}));b.position.set(0,1.08,0),b.rotation.x=.34,b.castShadow=!0;const V=document.createElement("canvas");V.width=256,V.height=192;const ee=V.getContext("2d");ee.fillStyle="#2d406b",ee.fillRect(0,0,256,192),ee.strokeStyle="#ffffff",ee.lineWidth=8,ee.beginPath(),ee.moveTo(128,138),ee.bezierCurveTo(72,102,72,48,128,72),ee.bezierCurveTo(184,48,184,102,128,138),ee.stroke();const he=new L(new cn(1.56,.96),new Ge({map:new Yt(V)}));he.rotation.x=-Math.PI/2+.34,he.position.set(0,1.16,.02),be.add(b,he);const se=new qe;se.position.set(1.38,0,-.35);const ke=new ae({color:14205861,transparent:!0,opacity:1}),xe=new ae({color:3093316,roughness:.65,transparent:!0,opacity:1}),De=new ae({color:14204498,roughness:.5,transparent:!0,opacity:1}),pt=new ae({color:13159638,metalness:.65,roughness:.3,transparent:!0,opacity:1}),pe=new ae({color:14582424,roughness:.72,transparent:!0,opacity:1});se.add(new L(new Vn(.18,.44,6),ke).translateY(.22).rotateX(Math.PI),new L(new Vn(.06,.14,6),xe).translateY(.07).rotateX(Math.PI),new L(new Ye(.18,.18,2.05,6),De).translateY(1.46),new L(new Ye(.19,.19,.24,12),pt).translateY(2.58),new L(new yi(.18,.18,8,12),pe).translateY(2.82)),be.add(se),l.push({kind:"fade",x:N.sky[0]+1.38,z:N.sky[2]-.35,radius:.9,topY:3.1,mats:[{mat:ke,base:1},{mat:xe,base:1},{mat:De,base:1},{mat:pt,base:1},{mat:pe,base:1}]}),r.add(be),u({id:"sky",pos:N.sky,radius:2.3,icon:"pen",label:"Write in the sky"});const Ce=new qe;Ce.position.set(N.quiz[0],0,N.quiz[2]),Ce.add(new L(new Ye(2.65,2.8,.2,32),new ae({color:15130579,roughness:.88})).translateY(.1)),Ce.add(new L(new Ye(.82,.86,.16,24),new ae({color:6065604,roughness:.65})).translateX(-1.05).translateY(.24)),Ce.add(new L(new Ye(.82,.86,.16,24),new ae({color:14056610,roughness:.65})).translateX(1.05).translateY(.24));for(const j of[-1.42,1.42])Ce.add(new L(new Ye(.06,.068,3.4,8),s).translateX(j).translateY(1.7).translateZ(-.55));const $e=document.createElement("canvas");$e.width=512,$e.height=140;const je=$e.getContext("2d");je.fillStyle="#8b5272",je.fillRect(0,0,512,140),je.font="bold 72px Georgia, serif",je.fillStyle="#fffcf4",je.textAlign="center",je.textBaseline="middle",je.fillText("You or me?",256,62);const Fe=qd($e,2.95,.88);Fe.group.position.set(0,3.05,-.52),Ce.add(Fe.group);for(let j=-4;j<=4;j++)Ce.add(new L(new ct(.055,8,8),new Ge({color:16774616})).translateX(j*.34).translateY(2.64).translateZ(-.48));r.add(Ce),u({id:"quiz",pos:N.quiz,radius:2.8,icon:"quiz",label:j=>`Play: ${j.cfg.senderName} or ${j.cfg.recipientName}?`});const dt=new qe;dt.position.set(N.pop[0],0,N.pop[2]);const rt=new L(new Le(1.45,.68,1.35),i);rt.position.y=.34,rt.castShadow=!0,dt.add(rt);const St=new Al({color:16051940});[10124994,15260038,5677978,14582424,6455474].forEach((j,ve)=>{const M=Math.cos(ve/5*Math.PI*2)*.72,U=Math.sin(ve/5*Math.PI*2)*.72,O=1.85+ve%2*.42,k=new qe,B=new L(new ct(.36,16,14),new ae({color:j,roughness:.44}));B.position.set(M,O,U),B.scale.y=1.1,B.castShadow=!0;const ue=new L(new Vn(.06,.1,6),new ae({color:j}));ue.position.set(M,O-.39,U);const Pe=new Ct().setFromPoints([new E(M*.25,.64,U*.25),new E(M,O-.38,U)]);k.add(B,ue),dt.add(k,new sa(Pe,St)),h.popBalloons.push(k)}),r.add(dt),u({id:"pop",pos:N.pop,radius:2.5,icon:"balloon",label:"Pop the wish balloons"});const F=new qe;F.position.set(N.lanterns[0],0,N.lanterns[2]),F.add(new L(new Le(2.3,.12,.95),i).translateY(.84));for(const[j,ve]of[[-1,-.35],[1,-.35],[-1,.35],[1,.35]])F.add(new L(new Ye(.055,.065,.84,8),i).translateX(j).translateY(.42).translateZ(ve));for(const j of[-1.25,1.25])F.add(new L(new Ye(.055,.065,2.75,8),i).translateX(j).translateY(1.37).translateZ(-.45));F.add(new L(new Le(2.7,.1,.1),i).translateY(2.72).translateZ(-.45));for(const j of[-.68,0,.68])F.add(new L(new Ye(.22,.16,.44,12),new Ge({color:16771240})).translateX(j).translateY(1.12)),F.add(new L(new ct(.28,12,10),new Ge({color:16774358})).translateX(j).translateY(2.22).translateZ(-.45)),d(F,j,2.22,-.45,1.2,16766340,.42);r.add(F),u({id:"wish",pos:N.lanterns,radius:2.6,icon:"lantern",label:"Make a promise"});const we=new qe;we.position.set(N.letter[0],.42,N.letter[2]),we.add(new L(new Le(.75,.85,.75),new ae({color:15394010})).translateY(.42));const Y=new L(new Le(.68,.08,.46),new ae({color:16775146,roughness:.7}));Y.position.y=.94,Y.rotation.x=.12;const ce=new L(new Ye(.09,.09,.04,12),new Ge({color:13187657}));ce.position.set(0,.99,.02),we.add(Y,ce),r.add(we),h.letterEnvelope=Y,u({id:"letter",pos:N.letter,radius:2.4,icon:"letter",label:"Read the letter"}),u({id:"sunrise",pos:N.sunriseBench,radius:2.6,icon:"sunrise",label:j=>j.midnightDone?"Watch the sunrise":"Sit by the sea"});const Se=Math.atan2(N.boat[2],N.boat[0]),Ee=Os(Se)+3.9,Qe=Math.cos(Se)*Ee,Ut=Math.sin(Se)*Ee,Rt=new qe;Rt.position.set(Qe,-.04,Ut),Rt.rotation.y=-Se+Math.PI/2;const Tt=new ae({color:4554878,roughness:.72,side:ei,flatShading:!0}),tn=new ae({color:13152138,roughness:.86,side:gn}),ln=new ae({color:2643546,roughness:.78,flatShading:!0}),Fn=new ae({color:14206630,roughness:.84}),ai=2.05,on=[-1,-.65,-.25,.25,.65,1],En=[.04,.72,1.04,1.04,.72,.04],Ci=[],xn=[];for(let j=0;j<on.length;j++){const ve=on[j]*ai,M=En[j],U=.62+(Math.abs(on[j])>.8?.14:0),O=M*.62;if(Ci.push(-M,U,ve,-O,.06,ve,O,.06,ve,M,U,ve),j<on.length-1){const k=j*4,B=(j+1)*4;xn.push(k,k+1,B,B,k+1,B+1),xn.push(k+1,k+2,B+1,B+1,k+2,B+2),xn.push(k+2,k+3,B+2,B+2,k+3,B+3)}}const An=new Ct;An.setAttribute("position",new ft(Ci,3)),An.setIndex(xn),An.computeVertexNormals();const ci=new L(An,Tt);ci.castShadow=!0,ci.receiveShadow=!0;const jn=new L(An,tn),li=new L(new Le(.12,.18,ai*1.9),ln);li.position.set(0,.05,0);const hi=new L(new Le(1.18,.06,2.55),Fn);hi.position.set(0,.12,0);const Kn=new L(new Le(1.78,.1,.56),Fn);Kn.position.set(0,.34,-.58);const Pi=new L(new Le(1.76,.1,.44),Fn);Pi.position.set(0,.34,.65),Rt.add(ci,jn,li,hi,Kn,Pi);const hs=new Ge({color:16054261});for(let j=0;j<=12;j++){const ve=j/12,M=(ve*2-1)*ai*.92,U=Math.sin(ve*Math.PI)*1.02+.05,O=.64+Math.pow(Math.abs(ve*2-1),2.5)*.12;for(const k of[-1,1])Rt.add(new L(new ct(.062,8,8),hs).translateX(k*U).translateY(O).translateZ(M))}for(const j of[-.94,.94])Rt.add(new L(new Ye(.04,.05,2.18,8),i).translateX(j).translateY(1.48).translateZ(-.22)),Rt.add(new L(new ct(.11,10,10),new Ge({color:16774872})).translateX(j).translateY(2.6).translateZ(-.22)),d(Rt,j,2.6,-.22,1.15,16770218,.52);const us=new is([new E(-.94,2.5,-.22),new E(0,2.02,-.22),new E(.94,2.5,-.22)]);Rt.add(new L(new Ri(us,10,.015,4,!1),o));for(let j=1;j<=5;j++){const ve=us.getPoint(j/6);Rt.add(new L(new ct(.088,10,10),new Ge({color:16774356})).translateX(ve.x).translateY(ve.y).translateZ(ve.z)),d(Rt,ve.x,ve.y,ve.z,1.05,16769698,.58)}return r.add(Rt),h.boat=Rt,u({id:"boat",pos:[Math.cos(Se)*(Ee-2.6),0,Math.sin(Se)*(Ee-2.6)],radius:3.6,icon:"boat",label:"Sail the bay"}),{hotspots:c,animated:h,refreshPhotos:m,occluders:l}}class Yy{constructor(){this.root=document.getElementById("modal-root"),this.card=document.getElementById("modal-card"),this.onClose=null,this.prevFocus=null,this.typeTimer=null,this.quizTimer=null,this.root.addEventListener("click",e=>{e.target===this.root&&this.close()})}isOpen(){return!this.root.classList.contains("hidden")}open(e,{onClose:t=null,wide:n=!1,bare:i=!1}={}){clearInterval(this.typeTimer),clearTimeout(this.quizTimer),this.prevFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,this.onClose=t,this.card.style.width=n?"min(94vw, 680px)":"min(94vw, 540px)",this.card.classList.toggle("is-bare",i),i?(this.card.style.background="transparent",this.card.style.padding="0",this.card.style.boxShadow="none",this.card.style.overflow="visible",this.card.innerHTML=e):(this.card.style.background="",this.card.style.padding="",this.card.style.boxShadow="",this.card.style.overflow="",this.card.innerHTML=`<button class="close-x" type="button" aria-label="Close">✕</button>${e}`,this.card.querySelector(".close-x").addEventListener("click",()=>this.close())),this.root.classList.remove("hidden"),document.body.classList.add("modal-open")}close(){if(!this.isOpen())return;clearInterval(this.typeTimer),clearTimeout(this.quizTimer),this.root.classList.add("hidden"),this.root.classList.remove("quiz-docked"),document.body.classList.remove("modal-open"),this.card.classList.remove("quiz-bar");const e=this.onClose;this.onClose=null;const t=this.prevFocus;this.prevFocus=null,t&&typeof t.focus=="function"&&t.focus(),e&&e()}showPhoto(e,t,n,i=null){const s=Gr(e,t);this.open(`
      <figure class="polaroid polaroid-bare" style="margin:0 auto;">
        <img src="${s}" alt="${Ft(e.title)}" />
        <figcaption class="polaroid-foot">
          <span class="polaroid-cap">${Ft(e.title)}${e.caption?` — ${Ft(e.caption)}`:""}</span>
          <button class="polaroid-heart" type="button" data-love aria-label="Love this memory" aria-pressed="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7-4.5-9-9.1C1.4 7.7 3.7 4.5 7 4.5c2 0 3.7 1.1 5 2.7 1.3-1.6 3-2.7 5-2.7 3.3 0 5.6 3.2 4 6.9-2 4.6-9 9.1-9 9.1z"/></svg>
          </button>
        </figcaption>
      </figure>
    `,{onClose:n,bare:!0});const o=this.card.querySelector("[data-love]");o.addEventListener("click",a=>{a.stopPropagation(),i&&i(),o.classList.add("loved"),o.setAttribute("aria-pressed","true"),o.disabled=!0}),this.card.querySelector(".polaroid-bare").addEventListener("click",()=>this.close())}showLetter({title:e,body:t,from:n="",buttonText:i="Close letter",onClose:s}){this.open(`
      <div class="airmail-card" id="airmail-tap" style="cursor:pointer;">
        <div class="airmail-inner">
          <h2 class="ay-display">${Ft(e)}</h2>
          <div class="airmail-body" id="airmail-body"></div>
          ${n?`<div class="letter-sign" id="airmail-sign" style="opacity:0;transition:opacity 0.4s;">— ${Ft(n)}</div>`:""}
        </div>
      </div>
      <div class="modal-actions">
        <span id="airmail-hint" style="color:rgba(255,248,230,0.88);font-weight:800;font-size:0.9rem;">Tap to finish writing</span>
        <button class="ay-btn hidden" type="button" data-ok>${Ft(i)}</button>
      </div>
    `,{onClose:s,bare:!0});const o=this.card.querySelector("#airmail-body"),a=this.card.querySelector("#airmail-sign"),c=this.card.querySelector("#airmail-hint"),l=this.card.querySelector("[data-ok]"),h=String(t);let u=0,d=!1;const f=()=>{d||(d=!0,clearInterval(this.typeTimer),o.textContent=h,a&&(a.style.opacity="1"),c.classList.add("hidden"),l.classList.remove("hidden"))};this.typeTimer=setInterval(()=>{u+=2,u>=h.length?f():o.textContent=h.slice(0,u)},34),this.card.querySelector("#airmail-tap").addEventListener("click",()=>{d?this.close():f()}),l.addEventListener("click",()=>this.close())}showMessage({title:e,body:t,buttonText:n="Lovely",onClose:i}){this.open(`
      <div class="airmail-card airmail-slim" id="airmail-msg" style="cursor:pointer;">
        <div class="airmail-inner">
          <h2 class="ay-display">${Ft(e)}</h2>
          <div class="airmail-body" style="min-height:40px;">${Ft(t)}</div>
          <div class="modal-actions" style="margin-top:10px;">
            <button class="ay-btn" type="button" data-ok>${Ft(n)}</button>
          </div>
        </div>
      </div>
    `,{onClose:i,bare:!0}),this.card.querySelector("[data-ok]").addEventListener("click",()=>this.close())}showPrompt({title:e,placeholder:t,buttonText:n,suggestions:i=[],maxLength:s=32,onSubmit:o}){const a=i.map(l=>`<button type="button" class="ay-chip" data-chip="${Ft(l)}">${Ft(l)}</button>`).join("");this.open(`
      <h2>${Ft(e)}</h2>
      <form id="prompt-form" class="prompt-row">
        <input id="prompt-input" class="prompt-input" type="text" maxlength="${s}" placeholder="${Ft(t)}" autofocus />
        <button class="ay-btn berry" type="submit" style="white-space:nowrap;">${Ft(n)}</button>
      </form>
      <div class="chips-row">${a}</div>
    `);const c=this.card.querySelector("#prompt-input");this.card.querySelectorAll("[data-chip]").forEach(l=>{l.addEventListener("click",()=>{c.value=l.dataset.chip,c.focus()})}),this.card.querySelector("#prompt-form").addEventListener("submit",l=>{l.preventDefault();const h=c.value.trim();h&&(this.close(),o(h))})}showQuiz(e,t,n=null){let i=0;const s=e.quizQuestions,o=()=>{const a=s[i];this.card.innerHTML=`
        <button class="close-x" type="button" aria-label="Close">✕</button>
        <div class="quiz-progress">${i+1} of ${s.length}</div>
        <div class="quiz-q">${Ft(a.q)}</div>
        <div class="quiz-choices">
          <button class="quiz-choice choice-a" type="button" data-pick="A">${Ft(e.senderName)}</button>
          <button class="quiz-choice choice-b" type="button" data-pick="B">${Ft(e.recipientName)}</button>
        </div>
        <div id="quiz-note" class="wish-pop-note"></div>
      `,this.card.querySelector(".close-x").addEventListener("click",()=>this.close()),this.card.querySelectorAll(".quiz-choice").forEach(c=>{c.addEventListener("click",()=>{clearTimeout(this.quizTimer),this.card.querySelector("#quiz-note").textContent=`💖 ${a.note||"Cute answer!"}`,this.quizTimer=setTimeout(()=>{this.isOpen()&&(i++,i<s.length?o():(this.onClose=null,this.close(),t()))},950)})})};this.root.classList.add("quiz-docked"),this.card.classList.remove("is-bare"),this.card.classList.add("quiz-bar"),this.card.style.background="",this.card.style.padding="",this.card.style.boxShadow="",this.card.style.overflow="",this.root.classList.remove("hidden"),document.body.classList.add("modal-open"),this.onClose=()=>{this.root.classList.remove("quiz-docked"),document.body.classList.remove("modal-open"),this.card.classList.remove("quiz-bar"),n&&n()},o()}showBalloonGame(e,t,n){const i=e.wishes.length?e.wishes:ki.wishes;let s=0;const o=Math.min(8,i.length),a=["#ff6b8b","#ffd166","#72efdd","#b8a1ff","#ff9f68","#f87171","#60a5fa","#fbbf24"],c=Array.from({length:o},(l,h)=>{const u=10+h*23%76,d=16+h*31%58;return`<button type="button" class="pop-balloon" data-i="${h}" style="left:${u}%;top:${d}%;background:${a[h%a.length]};">✨</button>`}).join("");this.open(`
      <h2>Pop the Wish Balloons!</h2>
      <p style="text-align:center;margin:0;color:#5a607a;font-weight:700;">Tap each balloon to reveal a New Year wish (<span id="pop-count">0</span>/${o})</p>
      <div class="balloon-arena">${c}</div>
      <div id="wish-note" class="wish-pop-note"></div>
    `),this.card.querySelectorAll(".pop-balloon").forEach(l=>{l.addEventListener("click",()=>{const h=Number(l.dataset.i);l.style.transform="scale(1.5)",l.style.opacity="0",l.disabled=!0,setTimeout(()=>l.remove(),140),s++,this.card.querySelector("#pop-count").textContent=String(s),this.card.querySelector("#wish-note").textContent=`“${i[h%i.length]}”`,t(),s>=o&&setTimeout(()=>{this.close(),n()},950)})})}showPhotoBoothSnapshot(e,t,n=null){this.open(`
      <h2 style="font-size:clamp(1.25rem,3vw,1.62rem);white-space:nowrap;">That One Goes on the Fridge!</h2>
      <div class="polaroid" style="margin:0;">
        <canvas id="snap-out" class="snapshot-canvas" width="900" height="620"></canvas>
        <figcaption>${Ft(e.senderName)} &amp; ${Ft(e.recipientName)} · New Year’s Eve ${e.year-1} ✨</figcaption>
      </div>
      <div class="modal-actions">
        <button class="ay-btn" type="button" id="dl-snap">Download Snapshot</button>
        <button class="ay-btn soft" type="button" data-ok>Done</button>
      </div>
    `,{onClose:n});const i=this.card.querySelector("#snap-out"),s=i.getContext("2d");s.fillStyle="#070d2b",s.fillRect(0,0,i.width,i.height);const o=t.width/Math.max(1,t.height);let a=i.width,c=a/o;c<i.height&&(c=i.height,a=c*o),s.drawImage(t,(i.width-a)/2,(i.height-c)/2,a,c),s.strokeStyle="rgba(240,207,133,0.9)",s.lineWidth=14,s.strokeRect(18,18,i.width-36,i.height-36),s.fillStyle="rgba(7,13,43,0.62)",s.fillRect(18,i.height-96,i.width-36,78),s.fillStyle="#fff5d8",s.font="bold 34px Georgia, serif",s.textAlign="center",s.fillText(`${e.senderName} & ${e.recipientName}  ·  Happy New Year ${e.year} 🎆`,i.width/2,i.height-46),this.card.querySelector("#dl-snap").addEventListener("click",()=>{const l=document.createElement("a");l.download=`new-year-${e.year}-snapshot.png`,l.href=i.toDataURL("image/png"),l.click()}),this.card.querySelector("[data-ok]").addEventListener("click",()=>this.close())}showQuests(e){const t=Jc.map(n=>{const i=e.has(n.id);return`<div class="quest-row ${i?"done":""}"><span>${n.icon} ${Ft(n.label)}</span><span>${i?"✓":"○"}</span></div>`}).join("");this.open(`
      <h2>Explore Together</h2>
      <p style="text-align:center;color:#5a607a;margin:0 0 14px;font-weight:700;">Little moments scattered around our island</p>
      <div class="quest-group">${t}</div>
      <div class="modal-actions"><button class="ay-btn soft" type="button" data-ok>Keep playing</button></div>
    `),this.card.querySelector("[data-ok]").addEventListener("click",()=>this.close())}showMap(e,t,n){const i=(a,c)=>({left:50+a/39*44,top:50+c/39*44}),s=Gd.map(a=>{const c=i(a.x,a.z);return`<button type="button" class="map-pin ${t&&Math.hypot(a.x-t[0],a.z-t[2])<4?"target":""}" data-x="${a.x}" data-z="${a.z}" style="left:${c.left}%;top:${c.top}%;" title="${Ft(a.label)}">${a.icon}</button>`}).join(""),o=i(e.x,e.z);this.open(`
      <h2>Island Map</h2>
      <div class="island-map-wrap">
        <div class="map-island"></div>
        ${s}
        <div class="map-pin player" style="left:${o.left}%;top:${o.top}%;" title="You are here"></div>
      </div>
      <div class="map-legend">Tap any landmark icon to stroll right over! Pink dot = You · Gold glow = Next story stop</div>
    `),this.card.querySelectorAll("[data-x]").forEach(a=>{a.addEventListener("click",()=>{const c=Number(a.dataset.x),l=Number(a.dataset.z);this.close(),n(c,l)})})}showCustomizer(e,{onSave:t,onReset:n}){let i=structuredClone(e),s="names";const o=()=>{let a="";s==="names"?a=`
          <div class="custom-field"><label>Your Name (Partner A)</label><input class="custom-input" id="c-sender" value="${Ft(i.senderName)}" /></div>
          <div class="custom-field"><label>Girlfriend’s Name (Partner B)</label><input class="custom-input" id="c-recip" value="${Ft(i.recipientName)}" /></div>
          <div class="custom-field"><label>Subtitle on Landing Screen</label><input class="custom-input" id="c-sub" value="${Ft(i.subtitle)}" /></div>
          <div class="custom-field"><label>New Year</label><input class="custom-input" id="c-year" type="number" value="${i.year}" /></div>
          <div class="photo-grid">
            <div class="custom-field"><label>Your Hoodie Color</label><input type="color" id="c-colA" value="${i.lookA.shirt}" style="width:100%;height:38px;border:0;border-radius:10px;cursor:pointer;" /></div>
            <div class="custom-field"><label>Her Coat Color</label><input type="color" id="c-colB" value="${i.lookB.shirt}" style="width:100%;height:38px;border:0;border-radius:10px;cursor:pointer;" /></div>
          </div>
        `:s==="letters"?a=`
          <div class="custom-field"><label>Love Letter on the Pier</label><textarea class="custom-textarea" id="c-letter" rows="6">${Ft(i.letter)}</textarea></div>
          <div class="custom-field"><label>Final Midnight Airmail Message</label><textarea class="custom-textarea" id="c-final" rows="5">${Ft(i.finalMessage)}</textarea></div>
        `:s==="stars"?a=i.starMemories.map((l,h)=>`<div class="custom-field"><label>⭐ Star ${h+1} Memory</label><input class="custom-input" data-star="${h}" value="${Ft(l)}" /></div>`).join(""):s==="photos"&&(a=`<p style="font-size:0.84rem;color:#5a607a;margin:0 0 10px;text-align:center;">Upload real photos — they appear on Memory Lane, the Clock Tower disco ball, AND the giant Midnight Photo Heart! 💖</p>
        <div class="photo-grid">
          ${i.photos.map((l,h)=>`
            <div class="photo-slot">
              <img src="${Gr(l,h)}" alt="Memory ${h+1}" />
              <input class="custom-input" style="padding:6px 8px;font-size:0.82rem;" data-ptitle="${h}" value="${Ft(l.title)}" placeholder="Title" />
              <input class="custom-input" style="padding:6px 8px;font-size:0.8rem;" data-pcap="${h}" value="${Ft(l.caption)}" placeholder="Caption" />
              <input type="file" accept="image/*" data-pfile="${h}" style="font-size:0.74rem;" />
            </div>
          `).join("")}
        </div>`),this.card.innerHTML=`
        <button class="close-x" type="button" aria-label="Close">✕</button>
        <h2>Customize for Us 💖</h2>
        <div class="custom-tabs">
          <button type="button" class="custom-tab ${s==="names"?"active":""}" data-tab="names">Names &amp; Outfits</button>
          <button type="button" class="custom-tab ${s==="photos"?"active":""}" data-tab="photos">Photos (10)</button>
          <button type="button" class="custom-tab ${s==="letters"?"active":""}" data-tab="letters">Letters</button>
          <button type="button" class="custom-tab ${s==="stars"?"active":""}" data-tab="stars">5 Star Memories</button>
        </div>
        ${a}
        <div class="modal-actions">
          <button type="button" class="ay-btn" id="c-save">Save &amp; Apply</button>
          <button type="button" class="ay-btn soft" id="c-export">Export JSON</button>
          <button type="button" class="ay-later" id="c-reset" style="color:#8b2635;">Reset defaults</button>
        </div>
      `;const c=()=>{s==="names"?(i.senderName=this.card.querySelector("#c-sender").value.trim()||"Shubham",i.recipientName=this.card.querySelector("#c-recip").value.trim()||"My Love",i.subtitle=this.card.querySelector("#c-sub").value.trim(),i.year=Number(this.card.querySelector("#c-year").value)||2027,i.lookA.shirt=this.card.querySelector("#c-colA").value,i.lookB.shirt=this.card.querySelector("#c-colB").value):s==="letters"?(i.letter=this.card.querySelector("#c-letter").value,i.finalMessage=this.card.querySelector("#c-final").value):s==="stars"?this.card.querySelectorAll("[data-star]").forEach(l=>{i.starMemories[Number(l.dataset.star)]=l.value}):s==="photos"&&(this.card.querySelectorAll("[data-ptitle]").forEach(l=>{i.photos[Number(l.dataset.ptitle)].title=l.value}),this.card.querySelectorAll("[data-pcap]").forEach(l=>{i.photos[Number(l.dataset.pcap)].caption=l.value}))};this.card.querySelector(".close-x").addEventListener("click",()=>this.close()),this.card.querySelectorAll("[data-tab]").forEach(l=>{l.addEventListener("click",()=>{c(),s=l.dataset.tab,o()})}),this.card.querySelectorAll("[data-pfile]").forEach(l=>{l.addEventListener("change",h=>{var g;const u=(g=h.target.files)==null?void 0:g[0];if(!u)return;const d=Number(l.dataset.pfile),f=new FileReader;f.onload=()=>{const x=new Image;x.onload=()=>{const m=document.createElement("canvas"),y=Math.min(1,520/Math.max(x.width,x.height));m.width=Math.round(x.width*y),m.height=Math.round(x.height*y),m.getContext("2d").drawImage(x,0,0,m.width,m.height),i.photos[d].url=m.toDataURL("image/jpeg",.82),c(),o()},x.src=f.result},f.readAsDataURL(u)})}),this.card.querySelector("#c-save").addEventListener("click",()=>{c(),t(i),this.close()}),this.card.querySelector("#c-export").addEventListener("click",()=>{c();const l=new Blob([JSON.stringify(i,null,2)],{type:"application/json"}),h=document.createElement("a");h.download="our-new-year-island-config.json",h.href=URL.createObjectURL(l),h.click()}),this.card.querySelector("#c-reset").addEventListener("click",()=>{n(),this.close()})};this.card.classList.remove("is-bare"),this.card.style.background="",this.card.style.padding="",this.card.style.boxShadow="",this.card.style.overflow="",this.card.style.width="min(95vw, 650px)",this.root.classList.remove("hidden"),document.body.classList.add("modal-open"),this.onClose=null,o()}}function Ft(r){return String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}let Ke=Yv();const Tn=new Set;let Cu=0,tr=!1,cs=!1,Ds=0,Tr=0,Vo=!1,Wi=!1,ec=!1,wr=0,il=!1,Ls=0,Pt=null,Wr=[],Pu=null,Iu=null,Lo=0,kl=null;const cr=document.getElementById("scene"),$n=new Uv({canvas:cr,antialias:!0,preserveDrawingBuffer:!0});$n.setPixelRatio(Math.min(window.devicePixelRatio||1,2));$n.setSize(window.innerWidth,window.innerHeight);$n.shadowMap.enabled=!0;$n.shadowMap.type=zu;$n.toneMapping=dl;$n.toneMappingExposure=1.12;const Xi=new Dp;Xi.background=new Ue("#131b4a");Xi.fog=new Sl("#263262",.0068);const yn=new Mn(46,window.innerWidth/window.innerHeight,.2,260);yn.position.set(0,14,34);const lr=new Hv($n);lr.addPass(new Vv(Xi,yn));const $y=new er(new Q(window.innerWidth,window.innerHeight),.16,.54,.93);lr.addPass($y);lr.addPass(new Xv);const It=ry(Xi,Ke),H=new Gy(Xi,Ke);H.setLabelsVisible(!1);const zt=new Wy(Xi);zt.initTwoLightParticles(N.circles[0],N.circles[2]);const Bt=qy(Xi,Ke),jy=[...It.occluders,...Bt.occluders],Kt=new Yy;let Sn=Wd(Ke);const Lu=document.getElementById("landing-gate"),Ky=document.getElementById("gate-names"),Zy=document.getElementById("gate-subtitle"),jd=document.getElementById("play-btn"),sl=document.getElementById("role-toggle"),zl=document.getElementById("intro-overlay"),Qo=document.getElementById("intro-title"),Jy=document.getElementById("hud");document.getElementById("beat-icon");const Qy=document.getElementById("beat-label"),eM=document.getElementById("beat-prog"),tM=document.getElementById("beat-fill"),nM=document.getElementById("rides-prog"),iM=document.getElementById("rides-fill"),sM=document.getElementById("party-prog"),rM=document.getElementById("party-fill"),oM=document.getElementById("love-badge"),Du=document.getElementById("quest-badge"),tc=document.getElementById("quote-toast");document.getElementById("sky-banner");const Do=document.getElementById("countdown-overlay"),nc=document.getElementById("thought-bubble"),Nu=document.getElementById("dist-pill"),aM=document.getElementById("dist-val"),rl=document.getElementById("action-prompt"),cM=document.getElementById("action-icon"),lM=document.getElementById("action-label"),dn=document.getElementById("scene-pill"),ea=document.getElementById("dialogue-box"),Uu=document.getElementById("dialogue-who"),hM=document.getElementById("dialogue-text"),Go=document.getElementById("btn-sparkler"),Wo=document.getElementById("btn-carry"),ic=document.getElementById("btn-audio"),uM=document.getElementById("minimap-canvas"),dM=uM.getContext("2d");function ol(){Ky.textContent=`${Ke.senderName} and ${Ke.recipientName}`,Zy.textContent=Ke.subtitle||`The last night of ${Ke.year-1}, made for ${Ke.recipientName}`;const r=sl.querySelectorAll("button");r[0].textContent=Ke.senderName,r[1].textContent=Ke.recipientName,document.title=`Our New Year Island — ${Ke.senderName} & ${Ke.recipientName}`,Sn=Wd(Ke),H.applyIdentity(Ke),Vl()}setTimeout(()=>{jd.querySelector(".btn-label").textContent="Play"},240);ol();function rs(){let r=0;for(let e=0;e<5;e++)Tn.has(`star-${e}`)&&r++;return r}function al(){let r=0;for(let e=0;e<3;e++)Tn.has(`photo-${e}`)&&r++;return r}function Kr(){for(let r=0;r<Sn.length;r++){const e=Sn[r];if(e.id==="stars"&&rs()<5)return{...e,index:r+1,cur:rs(),max:5};if(e.id==="lane"&&al()<3)return{...e,index:r+1,cur:al(),max:3};if(!Tn.has(e.id)&&e.id!=="stars"&&e.id!=="lane")return{...e,index:r+1,cur:0,max:1}}return{...Sn[Sn.length-1],index:Sn.length,cur:1,max:1,allDone:!0}}function Wt(r){Cu+=r,oM.textContent=String(Cu);const e=H.leader.position;zt.spawnHeart(e.x,e.y+2.4,e.z),zt.spawnHeart(H.partner.position.x,H.partner.position.y+2.3,H.partner.position.z)}function Xt(r){Tn.add(r),It.lightClockStars(rs()),Vl()}function sn(r){if(!r||!r.length){Wr=[],ea.classList.add("hidden");return}Wr=[...r],Hl()}function Hl(){if(clearTimeout(Pu),!Wr.length){ea.classList.add("hidden");return}const r=Wr.shift(),e=r.who==="A"?Ke.senderName:r.who==="B"?Ke.recipientName:"";Uu.textContent=e,Uu.style.color=r.who==="A"?"#ffb3a8":r.who==="B"?"#ffd9a0":"#bfe3cf",hM.textContent=r.text,ea.classList.remove("hidden"),Pu=setTimeout(Hl,2100+r.text.length*44)}ea.addEventListener("click",Hl);function fn(r,e=5200){clearTimeout(Iu),tc.textContent=r,tc.classList.remove("hidden"),Iu=setTimeout(()=>tc.classList.add("hidden"),e)}const Fu={view:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="M21 16l-5-5-6 6-2-2-5 5"/></svg>',dance:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="6"/><path d="M12 3v4M6 13h12M9.5 7.6c1 2.2 1 8.6 0 10.8M14.5 7.6c-1 2.2-1 8.6 0 10.8"/></svg>',spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/></svg>',star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12 3 14.8 9 21 9.8 16.5 14 17.6 20.5 12 17.2 6.4 20.5 7.5 14 3 9.8 9.2 9 12 3"/></svg>',balloon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0-6 6c0 4 6 8 6 8s6-4 6-8a6 6 0 0 0-6-6z"/><path d="M10 17h4l-1 4h-2l-1-4z"/></svg>',boat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16h18l-2 4H5l-2-4z"/><path d="M12 4v12M12 4l6 8h-6"/></svg>',tea:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V9z"/><path d="M16 11h2a2 2 0 1 1 0 4h-2M8 4v2M12 4v2"/></svg>',camera:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h4l2-2h4l2 2h4v11H4z"/><circle cx="12" cy="13" r="3"/></svg>',fire:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2.5 3.2 5 6 5 9.5a5 5 0 0 1-10 0C7 9 9.5 6.2 12 3z"/></svg>',pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3l5 5L8 21H3v-5L16 3z"/></svg>',quiz:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 4.2 1.8c-1 .9-1.7 1.3-1.7 2.7"/><circle cx="12" cy="17.5" r=".6" fill="currentColor"/></svg>',lantern:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="6" width="10" height="12" rx="4"/><path d="M9 6V4h6v2M9 18v2h6v-2"/></svg>',letter:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',sunrise:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17h18M7 17a5 5 0 0 1 10 0M12 6v3M5.6 10.6l2.1 2.1M18.4 10.6l-2.1 2.1"/></svg>',ribbon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c-4-4-7-6.5-7-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7 3.5C19 14.5 16 17 12 21z"/></svg>'};function Vl(){const r=Kr();Qy.textContent=r.allDone?"Happy New Year!":r.label,eM.textContent=`${r.cur}/${r.max}`,tM.style.width=`${Math.round(r.cur/r.max*100)}%`;const e=["x-balloon","x-boat"].filter(i=>Tn.has(i)).length;nM.textContent=`${e}/2`,iM.style.width=`${e/2*100}%`;const t=["x-dance","x-chai","x-booth","x-bonfire"].filter(i=>Tn.has(i)).length;sM.textContent=`${t}/4`,rM.style.width=`${t/4*100}%`;const n=Jc.length-Jc.filter(i=>Tn.has(i.id)).length;Du.textContent=String(n),Du.classList.toggle("hidden",n===0)}function fM(){const r=dM;r.clearRect(0,0,160,160),r.fillStyle="#0e1b3d",r.beginPath(),r.arc(80,80,80,0,Math.PI*2),r.fill();const e=H.leader.position,t=2.6,n=(c,l)=>{const h=c-e.x,u=l-e.z,d=Math.cos(-H.camYaw),f=Math.sin(-H.camYaw);return{mx:80+(h*d-u*f)*t,my:80+(h*f+u*d)*t}},i=n(0,0);r.fillStyle="rgba(210, 186, 148, 0.42)",r.beginPath(),r.arc(i.mx,i.my,24.2*t,0,Math.PI*2),r.fill(),r.fillStyle="rgba(112, 148, 98, 0.56)",r.beginPath(),r.arc(i.mx,i.my,18.6*t,0,Math.PI*2),r.fill();const s=n(20.5,0),o=n(35,0);r.strokeStyle="rgba(190, 152, 108, 0.85)",r.lineWidth=7,r.beginPath(),r.moveTo(s.mx,s.my),r.lineTo(o.mx,o.my),r.stroke(),r.strokeStyle="rgba(226, 214, 198, 0.55)",r.lineWidth=3.5,[[0,22],[N.balloon[0],N.balloon[2]],[N.dance[0],N.dance[2]],[N.tea[0],N.tea[2]],[N.booth[0],N.booth[2]],[N.bonfire[0],N.bonfire[2]],[N.quiz[0],N.quiz[2]],[N.fireworks[0],N.fireworks[2]]].forEach(([c,l])=>{const h=n(c,l);r.beginPath(),r.moveTo(i.mx,i.my),r.lineTo(h.mx,h.my),r.stroke()}),r.fillStyle="rgba(228, 218, 204, 0.65)",r.beginPath(),r.arc(i.mx,i.my,7.2*t,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(72, 130, 168, 0.8)",r.lineWidth=2,r.stroke();const a=Kr();for(const c of Gd){const l=n(c.x,c.z);if(Math.hypot(l.mx-80,l.my-80)>74)continue;const h=a.target&&Math.hypot(c.x-a.target[0],c.z-a.target[2])<4;r.fillStyle=h?"#fae3a2":"rgba(255,255,255,0.78)",r.beginPath(),r.arc(l.mx,l.my,h?5.5:3.2,0,Math.PI*2),r.fill()}r.save(),r.translate(80,80),r.rotate(-(H.leader.rotation.y-H.camYaw)+Math.PI),r.fillStyle="#e04f63",r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.moveTo(0,-10),r.lineTo(7,8),r.lineTo(0,4),r.lineTo(-7,8),r.closePath(),r.fill(),r.stroke(),r.restore()}const Bu={get cfg(){return Ke},completed:Tn,starsCount:rs,get midnightDone(){return Wi},currentBeatId:()=>Kr().id};sl.querySelectorAll("button").forEach(r=>{r.addEventListener("click",()=>{sl.querySelectorAll("button").forEach(e=>e.setAttribute("aria-checked","false")),r.setAttribute("aria-checked","true"),H.setRole(r.dataset.role)})});jd.addEventListener("click",()=>{tr||(At.unlock(),At.sparkle(),tr=!0,Lu.classList.add("fade-out"),setTimeout(()=>Lu.classList.add("hidden"),700),pM())});function pM(){cs=!0,Ds=0,Tr=0,zl.classList.remove("hidden"),Qo.textContent=ks[0].title,Qo.classList.toggle("show",!!ks[0].title)}function Kd(){cs&&(cs=!1,zl.classList.add("hidden"),Jy.classList.remove("hidden"),H.setLabelsVisible(!0),H.cameraOverride=null,Vl(),sn(Sn[0].dialogue))}zl.addEventListener("click",Kd);function Zd(r){if(!r)return;At.unlock();const e=r.id;if(e==="gate"){Xt("gate"),At.sparkle(),Wt(8),zt.spawnSparkBurst(N.gate[0],2.5,N.gate[2],16769686,32),sn(Sn[1].dialogue);return}if(e.startsWith("photo-")){const t=Number(e.split("-")[1]);At.sparkle(),Kt.showPhoto(Ke.photos[t],t,()=>{Tn.has(e)||(Xt(e),Wt(6)),al()>=3&&!Tn.has("lane-said")&&(Tn.add("lane-said"),sn(Sn[2].dialogue))},()=>{Wt(8),At.sparkle();for(let n=0;n<4;n++)setTimeout(()=>zt.spawnHeart(H.leader.position.x+(Math.random()-.5)*1.4,2.2,H.leader.position.z),n*160)});return}if(e.startsWith("star-")){const t=Number(e.split("-")[1]),n=Bt.animated.stars[t];n&&(zt.spawnSparkBurst(n.position.x,n.position.y,n.position.z,16769643,38),n.visible=!1),At.pickupStar(),Xt(e),Wt(10);const i=5-rs();Kt.showMessage({title:"This star remembers",body:Ke.starMemories[t]||"Another glowing memory we saved together.",emoji:"⭐",buttonText:i===0?"Put the stars back!":`${i} left to find`,onClose:()=>{i===0&&sn(Sn[3].dialogue)}});return}if(e==="clock"){if(!Vo){if(rs()<5){sn([{who:"B",text:`It needs its stars. ${5-rs()} still out there somewhere.`}]);return}Vo=!0,Xt("clock"),It.lightClockStars(5),At.fanfare(),Wt(18),zt.launchFirework(-6,18,-10,"heart",16748459),zt.launchFirework(6,19,-8,"willow",16765286),fn("Time only stands still until the right person walks in."),sn(Sn[4].dialogue);return}if(!Wi){mM();return}zt.launchFirework((Math.random()-.5)*14,18,-10,"heart",16741775);return}if(e==="bonfire"){Tn.has("leave")?(Xt("x-bonfire"),Wt(6),H.lockedScene=!0,H.setEyesClosed(!0),H.cameraOverride={pos:new E(N.bonfire[0]+5.5,3.2,N.bonfire[2]+5.8),look:new E(N.bonfire[0],.9,N.bonfire[2])},fn("Home was never a place. It was always this.",4500),sn([{who:"B",text:"Listen… the fire and the sea at the same time."},{who:"A",text:"And you. My three favourite sounds."}]),setTimeout(()=>{H.lockedScene=!1,H.setEyesClosed(!1),H.cameraOverride=null},5200)):Kt.showPrompt({title:`What stays behind in ${Ke.year-1}?`,placeholder:"Leave it here…",buttonText:"Burn it 🔥",suggestions:Ke.leaveSuggestions,onSubmit:t=>{At.sparkle(),zt.spawnSparkBurst(N.bonfire[0],1.1,N.bonfire[2],16754253,44),Xt("leave"),Xt("x-bonfire"),Wt(12),fn("You can’t hold hands with the future while your arms are full of the past."),sn([{who:"B",text:`“${t}” — gone.`},{who:"A",text:"And we don’t need it back."},...Sn[5].dialogue])}});return}if(e==="letter"){At.sparkle(),Kt.showLetter({title:`Dear ${Ke.recipientName}`,body:Ke.letter,from:Ke.senderName,buttonText:"Fold it back",onClose:()=>{Tn.has("letter")||(Xt("letter"),Wt(15),sn(Sn[6].dialogue))}});return}if(e==="wish"){Kt.showPrompt({title:`Our promise for ${Ke.year}`,placeholder:"We will…",buttonText:"Let it fly 🏮",suggestions:Ke.promiseSuggestions,onSubmit:t=>{At.fanfare(),zt.releasePromiseLantern(N.lanterns[0],N.lanterns[2],t),Xt("wish"),Wt(15),fn("A promise is only a wish that two people hold together."),sn([{who:"B",text:"There it goes. Now you have to keep it."},{who:"A",text:"With you? That’s the easiest promise ever."},...Vo&&!Wi?Sn[7].dialogue:[]])}});return}if(e==="balloon"){if(Pt)return;Xt("x-balloon"),Wt(14),H.lockedScene=!0,H.setLabelsVisible(!1),H.setSeated(!0);const t=H.charA.position.clone(),n=H.charB.position.clone();Pt={kind:"balloon",t:0,phase:"ascent",h:0,fwCooldown:2.8,savedA:t,savedB:n},dn.textContent="Get off",dn.classList.remove("hidden"),dn.onclick=()=>{Pt&&Pt.kind==="balloon"&&Pt.phase!=="descent"&&(Pt.phase="descent",Pt.descStartH=Pt.h,Pt.descT=0,dn.classList.add("hidden"))},H.cameraOverride={pos:new E(N.balloon[0],3.1,N.balloon[2]+8.6),look:new E(N.balloon[0],2.5,N.balloon[2]),snap:!0,fov:48},sn([{who:"B",text:"We’re flying! Don’t let go of my hand."},{who:"A",text:"I wasn’t planning to. Ever."}]),fn(`May ${Ke.year} lift you exactly like this, holding on together.`,6500);return}if(e==="boat"){if(Pt)return;Xt("x-boat"),Wt(12),H.lockedScene=!0,H.setLabelsVisible(!1),H.setSeated(!0);const t=Bt.animated.boat,n=H.charA.position.clone(),i=H.charB.position.clone();Pt={kind:"boat",t:0,phase:"sail",fwCooldown:3,homePos:t.position.clone(),homeYaw:t.rotation.y,savedA:n,savedB:i},dn.textContent="Get off",dn.classList.remove("hidden"),dn.onclick=()=>{Pt&&Pt.kind==="boat"&&Pt.phase==="sail"&&(Pt.phase="return",Pt.retT=0,Pt.retPos=t.position.clone(),Pt.retYaw=t.rotation.y,dn.classList.add("hidden"))},sn([{who:"B",text:"It’s so quiet out here…"},{who:"A",text:"Just you, me, and the last hours of the year."}]),fn("Some people are the sea and the harbour at the same time.",6200);return}if(e==="dance"||e==="circles"){const t=e==="circles";if(Xt(t?"x-circles":"x-dance"),Wt(10),H.dancing=!0,H.setEyesClosed(t),t){H.lockedScene=!0,H.setLabelsVisible(!1);const i=N.circles[0]+.95,s=N.circles[2];H.charA.position.set(i-.34,.06,s),H.charB.position.set(i+.34,.06,s),H.charA.rotation.y=Math.PI/2,H.charB.rotation.y=-Math.PI/2,H.cameraOverride={pos:new E(i+.15,1.55,s+3.45),look:new E(i,.92,s),fov:44}}dn.textContent="Stop dancing",dn.classList.remove("hidden");const n=()=>{H.dancing=!1,H.setEyesClosed(!1),H.setLabelsVisible(!0),H.lockedScene=!1,H.cameraOverride=null,dn.classList.add("hidden")};dn.onclick=n,At.fanfare(),fn(t?"Two lights, until you stood next to me. Now I can’t tell which one is mine.":"Dance with the one who makes you forget who’s watching.",6e3),setTimeout(n,6500);return}if(e==="tea"){Xt("x-chai"),Wt(8),At.clink(),fn("Some conversations need nothing but two small glasses of chai.",4800),sn([{who:"A",text:"Two hot kulhad chai, extra adrak."},{who:"B",text:"How do you always know exactly what I need?"}]);return}if(e==="booth"){Xt("x-booth"),H.lockedScene=!0,H.setLabelsVisible(!1),Bt.animated.boothTripod&&(Bt.animated.boothTripod.visible=!1);const t=H.charA.position.clone(),n=H.charB.position.clone();H.setSeated(!0,!0),H.charA.position.set(N.booth[0]-.44,.48,N.booth[2]+.14),H.charB.position.set(N.booth[0]+.44,.48,N.booth[2]+.14),H.charA.rotation.y=0,H.charB.rotation.y=0;const i=new E(N.booth[0],1.72,N.booth[2]+3.65),s=new E(N.booth[0],1.56,N.booth[2]-.45);H.cameraOverride={pos:i,look:s},sn([{who:"A",text:"Three… two… one…"}]),setTimeout(()=>At.chimeTick(),300),setTimeout(()=>At.chimeTick(),900),setTimeout(()=>{yn.position.copy(i),yn.lookAt(s),lr.render(),At.shutter(),Kt.showPhotoBoothSnapshot(Ke,cr,()=>{H.setSeated(!1),H.setLabelsVisible(!0),Bt.animated.boothTripod&&(Bt.animated.boothTripod.visible=!0),H.charA.position.copy(t),H.charB.position.copy(n),H.cameraOverride=null,H.lockedScene=!1,Wt(12)})},1500);return}if(e==="fireworks"){Ls++,Xt("x-firework"),Wt(Ls%5===0?14:6);const t=["heart","willow","ring","peony"],n=Ls%5===0?4:1;for(let i=0;i<n;i++)setTimeout(()=>zt.launchFirework((Math.random()-.5)*20,15+Math.random()*8,-6-Math.random()*14,t[(Ls+i)%t.length]),i*320);Ls===1&&sn([{who:"A",text:"Stand back… here it goes!"}]),Ls===5&&fn("Even fireworks look at the sky and wish they could stay as long as we do.");return}if(e==="quiz"){H.lockedScene=!0,H.setLabelsVisible(!1);const t=H.charA.position.clone(),n=H.charB.position.clone();H.charA.position.set(N.quiz[0]-1.05,.32,N.quiz[2]),H.charB.position.set(N.quiz[0]+1.05,.32,N.quiz[2]),H.charA.rotation.y=0,H.charB.rotation.y=0,H.cameraOverride={pos:new E(N.quiz[0],1.85,N.quiz[2]+5.15),look:new E(N.quiz[0],1.38,N.quiz[2]-.3)};const i=()=>{H.setLabelsVisible(!0),H.charA.position.copy(t),H.charB.position.copy(n),H.cameraOverride=null,H.lockedScene=!1};Kt.showQuiz(Ke,()=>{i(),Xt("x-quiz"),Wt(14),At.fanfare(),fn("Every answer leads right back to us. 💖")},i);return}if(e==="pop"){Kt.showBalloonGame(Ke,()=>{At.pop(),zt.spawnSparkBurst(N.pop[0],2.2,N.pop[2],16752322,16)},()=>{Xt("x-pop"),Wt(12),At.sparkle(),fn("May every single wish we popped come true this year.")});return}if(e==="sky"){Kt.showPrompt({title:"Write in the night sky",placeholder:`${Ke.senderName} ♥ ${Ke.recipientName}`,buttonText:"Light it up ✨",suggestions:[`${Ke.senderName} ♥ ${Ke.recipientName}`,`Happy ${Ke.year}!`,"Forever Us","I Love You"],maxLength:26,onSubmit:t=>{At.fanfare(),zt.writeInSky(t),zt.launchFirework(-8,22,-16,"heart",16748459),zt.launchFirework(8,22,-16,"willow",16765286),Xt("x-sky"),Wt(12),fn("Some people write in diaries. You get the whole sky.")}});return}if(e==="sunrise"){if(!Wi){fn("Somewhere between the old year and the new one, there was us.",4600);return}il=!0,Xt("dawn"),Wt(20),H.lockedScene=!0,H.setLabelsVisible(!1),H.setSeated(!0,!0),H.charA.position.set(N.sunriseBench[0]+.06,.875,-.34),H.charB.position.set(N.sunriseBench[0]+.06,.875,.34),H.charA.rotation.y=Math.PI/2,H.charB.rotation.y=Math.PI/2,H.cameraOverride={pos:new E(N.sunriseBench[0]-4.2,2.25,0),look:new E(90,4.6,0)},dn.textContent="Stand up",dn.classList.remove("hidden"),dn.onclick=()=>{H.setSeated(!1),H.setLabelsVisible(!0),H.lockedScene=!1,H.cameraOverride=null,dn.classList.add("hidden")},sn([{who:"B",text:"Is that… the sun?"},{who:"A",text:`The very first one of ${Ke.year}. It’s ours.`}]),fn("A new year is only a new year. You are what makes it worth waking up for.",7500)}}function mM(){if(ec||Wi)return;ec=!0,H.lockedScene=!0,H.setLabelsVisible(!1),H.charA.position.set(-.42,0,4.6),H.charB.position.set(.42,0,4.6),H.charA.rotation.y=Math.PI,H.charB.rotation.y=Math.PI,H.cameraOverride={pos:new E(0,2.2,16.2),look:new E(0,7.2,0),fov:56},sn([{who:"A",text:`Ten seconds, ${Ke.recipientName}. Whatever comes next, I want it with you.`}]);let r=10;Do.textContent=String(r),Do.classList.remove("hidden");const e=setInterval(()=>{if(r--,At.chimeTick(),r>0){Do.textContent=String(r);const t=(10-r)/10;It.clockBall.position.y=14.5-t*5.2,It.clockHandMin.rotation.z=-(t*Math.PI*.25)}else{clearInterval(e),Do.classList.add("hidden"),Wi=!0,ec=!1,Xt("midnight"),It.clockBall.visible=!1,It.spawnPhotoHeart(Ke),zt.spawnHeartSparkleRing(0,It.photoHeartBaseY,2.85),It.clockHandHour.rotation.z=0,It.clockHandMin.rotation.z=0,At.fanfare(),zt.writeInSky(`${Ke.senderName} ♡ ${Ke.recipientName}`,{y:13.4,z:2.85,scale:.0155,dotSize:.16}),Wt(25),sn([{who:"B",text:"Happy New Year!"},{who:"A",text:"Happy New Year, my love."}]);for(let t=0;t<12;t++)setTimeout(()=>zt.launchFirework((Math.random()-.5)*26,14+Math.random()*10,-8-Math.random()*14,["heart","willow","ring","heart"][t%4],t%2===0?16748459:16770232),t*480);setTimeout(()=>{H.setLabelsVisible(!0),H.cameraOverride=null,H.lockedScene=!1,Kt.showLetter({title:`Happy New Year, ${Ke.recipientName}`,body:Ke.finalMessage,buttonText:"Go watch the sunrise 🌅"})},6500)}},850)}rl.addEventListener("click",()=>Zd(kl));document.getElementById("btn-snap").addEventListener("click",()=>{At.shutter(),Kt.showPhotoBoothSnapshot(Ke,cr)});document.getElementById("btn-love").addEventListener("click",()=>{At.sparkle(),Wt(5)});Go.addEventListener("click",()=>{At.unlock(),H.sparklersOn=!H.sparklersOn,Go.classList.toggle("active",H.sparklersOn),Go.setAttribute("aria-pressed",String(H.sparklersOn)),H.sparklersOn&&(At.sparkle(),fn("Write our names in the air, quick, before it burns out.",3600))});Wo.addEventListener("click",()=>{At.unlock(),H.carrying=!H.carrying,Wo.classList.toggle("active",H.carrying),Wo.setAttribute("aria-pressed",String(H.carrying)),H.carrying&&(Xt("x-carry"),Wt(6),fn("I’d carry you through every year they give us.",4200))});ic.addEventListener("click",()=>{At.unlock();const r=At.toggleMute();ic.setAttribute("aria-pressed",String(r)),ic.querySelector(".ico").innerHTML=r?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>'});document.getElementById("btn-quests").addEventListener("click",()=>Kt.showQuests(Tn));const Jd=()=>{if(Pt)return;const r=Kr();Kt.showMap(H.leader.position,r.target,(e,t)=>{const n=e===0&&t===0?4.4:e>20&&Math.abs(t)<2?0:2.15,i=H.clampToIsland(e,t+n);H.leader.position.set(i.x,i.x>21.3?.42:0,i.z),H.partner.position.set(i.x+.74,i.x>21.3?.42:0,i.z),H.leader.rotation.y=Math.PI,H.partner.rotation.y=Math.PI,H.clickTarget=null})};document.getElementById("minimap-btn").addEventListener("click",Jd);const Qd=()=>{Kt.showCustomizer(Ke,{onSave:r=>{Ke=r,$v(Ke),Bt.refreshPhotos(Ke),It.rebuildMosaic(Ke),It.setYearSign(Ke.year),Wi&&It.spawnPhotoHeart(Ke),ol(),At.sparkle()},onReset:()=>{Ke=jv(),Bt.refreshPhotos(Ke),It.rebuildMosaic(Ke),It.setYearSign(Ke.year),ol()}})};document.getElementById("btn-customize").addEventListener("click",Qd);document.getElementById("gate-customize-btn").addEventListener("click",Qd);window.addEventListener("keydown",r=>{if(r.code==="Escape"&&Kt.isOpen()){Kt.close();return}r.target.tagName==="INPUT"||r.target.tagName==="TEXTAREA"||(H.keys.add(r.code),!(!tr||cs||Kt.isOpen())&&((r.code==="KeyE"||r.code==="Space")&&Zd(kl),r.code==="KeyF"&&Go.click(),r.code==="KeyC"&&Wo.click(),r.code==="KeyM"&&Jd()))});window.addEventListener("keyup",r=>H.keys.delete(r.code));let ta=!1,Gl=!1,cl=0,ll=0;const Ou=new Jm,gM=new Oi(new E(0,1,0),0);cr.addEventListener("pointerdown",r=>{!tr||cs||(ta=!0,Gl=!1,cl=r.clientX,ll=r.clientY)});window.addEventListener("pointermove",r=>{if(!ta)return;const e=r.clientX-cl,t=r.clientY-ll;Math.hypot(e,t)>4&&(Gl=!0),cl=r.clientX,ll=r.clientY,H.camYaw-=e*.0065,H.camPitch=Math.max(.18,Math.min(.95,H.camPitch+t*.0045))});window.addEventListener("pointerup",r=>{if(ta&&(ta=!1,!Gl&&tr&&!cs&&!Kt.isOpen()&&!H.lockedScene)){const e=cr.getBoundingClientRect(),t=new Q((r.clientX-e.left)/e.width*2-1,-((r.clientY-e.top)/e.height)*2+1);Ou.setFromCamera(t,yn);const n=new E;if(Ou.ray.intersectPlane(gM,n)){const i=H.clampToIsland(n.x,n.z);H.clickTarget=i,zt.spawnSparkBurst(i.x,.15,i.z,16770206,5)}}});cr.addEventListener("wheel",r=>{H.camDist=Math.max(4,Math.min(18,H.camDist+r.deltaY*.008))},{passive:!0});const ef=document.getElementById("joystick-zone"),tf=document.getElementById("joystick-knob");let na=!1;ef.addEventListener("pointerdown",r=>{na=!0,r.stopPropagation()});window.addEventListener("pointermove",r=>{if(!na)return;const e=ef.getBoundingClientRect();let t=r.clientX-(e.left+e.width/2),n=r.clientY-(e.top+e.height/2);const i=38,s=Math.hypot(t,n);s>i&&(t=t/s*i,n=n/s*i),tf.style.transform=`translate(${t}px, ${n}px)`,H.joystick.x=t/i,H.joystick.y=n/i});window.addEventListener("pointerup",()=>{na&&(na=!1,tf.style.transform="translate(0px, 0px)",H.joystick.x=0,H.joystick.y=0)});window.addEventListener("resize",()=>{yn.aspect=window.innerWidth/window.innerHeight,yn.updateProjectionMatrix(),$n.setSize(window.innerWidth,window.innerHeight),lr.setSize(window.innerWidth,window.innerHeight)});const hl=new Nd;let sc=4.2;const nf=window.matchMedia("(prefers-reduced-motion: reduce)");let zn=nf.matches;nf.addEventListener("change",r=>{zn=r.matches});function sf(){const r=Math.min(.05,hl.getDelta()),e=hl.elapsedTime;if(It.waterMat.uniforms.uTime.value=zn?0:e,It.palmCrowns.forEach((t,n)=>{t.rotation.z=zn?0:Math.sin(e*1.1+n)*.032}),zn||(It.stars.rotation.y+=r*.004,It.stars.material.opacity=.78+Math.sin(e*1.6)*.14),Vo&&!Wi&&(It.clockHandMin.rotation.z=-e*.08),It.photoHeartGroup&&(It.photoHeartGroup.position.y=It.photoHeartBaseY+(zn?0:Math.sin(e*1.3)*.16)),Pt&&Pt.kind==="balloon"){const t=Pt;if(t.t+=r,t.phase==="ascent"){const n=Math.min(1,t.t/3.2),i=1-Math.pow(1-n,3);t.h=i*14.5,n>=1&&(t.phase="cruise")}else if(t.phase==="cruise")t.h=14.5+(zn?0:Math.sin((t.t-3.2)*.9)*.42),t.fwCooldown-=r,t.fwCooldown<=0&&(t.fwCooldown=4.2,zt.launchFirework(N.balloon[0]-8+Math.random()*4,21,-18,"heart",16745889),zt.launchFirework(N.balloon[0]+8-Math.random()*3,20,-16,"willow",16765286));else if(t.phase==="descent"){t.descT+=r;const n=Math.min(1,t.descT/2.2),i=n*n*(3-2*n);t.h=t.descStartH*(1-i),n>=1&&(Bt.animated.balloon.position.y=.12,H.setSeated(!1),H.setLabelsVisible(!0),H.charA.position.copy(t.savedA),H.charB.position.copy(t.savedB),H.cameraOverride=null,H.lockedScene=!1,Pt=null)}if(Pt&&Pt.kind==="balloon"){const n=t.h;Bt.animated.balloon.position.y=n+.12,Bt.animated.balloon.rotation.y=zn?0:Math.sin(e*.45)*.05,H.charA.position.set(N.balloon[0]-.34,n+.46,N.balloon[2]-.1),H.charB.position.set(N.balloon[0]+.34,n+.46,N.balloon[2]-.1),t.phase==="cruise"&&t.t>5.2?(H.charA.rotation.y=Math.PI*.52,H.charB.rotation.y=Math.PI*.52,H.cameraOverride={pos:new E(N.balloon[0]-3.6,n+2.8,N.balloon[2]+2.8),look:new E(2,2.2,0),lerp:1.4,fov:50}):(H.charA.rotation.y=0,H.charB.rotation.y=0,H.cameraOverride={pos:new E(N.balloon[0],n+2.95,N.balloon[2]+8.4),look:new E(N.balloon[0],n+2.35,N.balloon[2]),lerp:6,fov:48})}}else if(Pt&&Pt.kind==="boat"){const t=Pt,n=Bt.animated.boat;t.t+=r;let i=t.homePos.x,s=t.homePos.z,o=t.homeYaw;if(t.phase==="sail"){const a=t.t*.24,c=t.homePos.x+Math.sin(a)*8.5+(1-Math.cos(a*.5))*4.5,l=t.homePos.z+(1-Math.cos(a))*6.5,h=c-n.position.x,u=l-n.position.z;i=c,s=l,Math.hypot(h,u)>.002&&(o=Math.atan2(h,u)),t.fwCooldown-=r,t.fwCooldown<=0&&(t.fwCooldown=4.6,zt.launchFirework(i+4,15,s-12,"willow",16769172),zt.spawnHeart(i-.5,2.3,s-.2),zt.spawnHeart(i+.5,2.5,s+.2))}else if(t.phase==="return"){t.retT+=r;const a=Math.min(1,t.retT/2.2),c=a*a*(3-2*a);i=an.lerp(t.retPos.x,t.homePos.x,c),s=an.lerp(t.retPos.z,t.homePos.z,c);const l=Math.atan2(t.homePos.x-t.retPos.x,t.homePos.z-t.retPos.z);o=a<.8?l:an.lerp(l,t.homeYaw,(a-.8)/.2),a>=1&&(n.position.copy(t.homePos),n.rotation.set(0,t.homeYaw,0),H.setSeated(!1),H.setLabelsVisible(!0),H.charA.position.set(t.savedA.x-.38,t.savedA.y,t.savedA.z),H.charB.position.set(t.savedA.x+.38,t.savedA.y,t.savedA.z),H.cameraOverride=null,H.lockedScene=!1,Pt=null)}if(Pt&&Pt.kind==="boat"){const a=zn?0:Math.sin(e*2.1)*.036,c=zn?0:Math.sin(e*1.6)*.048;n.position.set(i,-.04+c,s),n.rotation.set(a*.6,o,a);const l=Math.cos(o),h=-Math.sin(o),u=Math.sin(o),d=Math.cos(o),f=i-u*.56,g=s-d*.56;H.charA.position.set(f-l*.34,.27+c,g-h*.34),H.charB.position.set(f+l*.34,.27+c,g+h*.34),H.charA.rotation.y=o,H.charB.rotation.y=o;const x=t.phase==="sail"&&t.t>5?.5+.5*Math.sin((t.t-5)*.45):0,m=an.lerp(5.2,.6,x),p=an.lerp(1.4,5.4,x),y=an.lerp(2.75,1.95,x);H.cameraOverride={pos:new E(i-u*m+l*p,y,s-d*m+h*p),look:new E(i+u*an.lerp(2.4,.1,x),.95,s+d*an.lerp(2.4,.1,x)),lerp:2.6}}}else zn||(Bt.animated.balloon.position.y=.12+Math.sin(e*1.05)*.07,Bt.animated.boat.position.y=-.04+Math.sin(e*1.6)*.04,Bt.animated.boat.rotation.z=Math.sin(e*1.3)*.032);if(Bt.animated.stars.forEach((t,n)=>{t.visible&&(t.rotation.y+=r*1.6,t.position.y=.95+Math.sin(e*2.5+n)*.16)}),Bt.animated.discoBall.rotation.y+=r*.9,Bt.animated.danceTiles.forEach((t,n)=>{t.emissiveIntensity=.3+.4*Math.abs(Math.sin(e*3+n*.7))}),Bt.animated.flameGroup.scale.y=.88+Math.sin(e*14)*.16,Bt.animated.flameLight.intensity=2.4+Math.sin(e*11)*.5,Bt.animated.popBalloons.forEach((t,n)=>{t.position.y=Math.sin(e*2+n)*.08}),Bt.animated.letterEnvelope.position.y=.96+Math.sin(e*2.2)*.05,Bt.animated.beamA.material.uniforms.uOpacity.value=.28+Math.sin(e*2.2)*.08,Bt.animated.beamB.material.uniforms.uOpacity.value=.28+Math.cos(e*2.2)*.08,sc-=r,sc<=0&&!il&&(sc=5.2+Math.random()*4.8,zt.launchFirework((Math.random()-.5)*44,18+Math.random()*10,-24-Math.random()*18,"peony",null,!0)),il&&wr<1&&(wr=Math.min(1,wr+r*.14),It.skyMat.uniforms.uTop.value.lerp(new Ue("#c8c2d6"),r*.35),It.skyMat.uniforms.uMid.value.lerp(new Ue("#e8d2cd"),r*.35),It.skyMat.uniforms.uHorizon.value.lerp(new Ue("#f7e8d8"),r*.35),It.waterMat.uniforms.uDeep.value.lerp(new Ue("#8ea8cb"),r*.32),It.waterMat.uniforms.uShallow.value.lerp(new Ue("#d2c0cc"),r*.32),It.waterMat.uniforms.uLightDir.value.lerp(new E(1,.25,0).normalize(),r*.32),It.sun.position.y=-16+wr*30,It.ambientLight.intensity=1.15+wr*.6,Xi.fog.color.lerp(new Ue("#e8dad6"),r*.25)),zt.update(r,e),tr)if(cs){const t=ks[Ds];Tr+=r*1e3;const n=Math.min(1,Tr/t.ms),i=n*n*(3-2*n);yn.position.lerpVectors(new E(...t.pos),new E(...t.to),i),yn.lookAt(...t.look),Tr>=t.ms&&(Ds++,Tr=0,Ds>=ks.length?Kd():(Qo.textContent=ks[Ds].title,Qo.classList.toggle("show",!!ks[Ds].title)))}else{document.body.classList.toggle("scene-locked",H.lockedScene),H.update(r,e,zt),H.updateCamera(yn,r,jy),fM();const t=Kr();if(t.target){const s=t.target[0],o=t.target[2];Bt.animated.beaconRing.position.set(s,s>21?.48:.1,o),Bt.animated.beaconArrow.position.set(s,2.75+Math.sin(e*3.5)*.18,o),Bt.animated.beaconArrow.rotation.y+=r*1.4;const a=Math.round(Math.hypot(s-H.leader.position.x,o-H.leader.position.z));a>3&&!t.allDone?(aM.textContent=`${a} m`,Nu.classList.remove("hidden")):Nu.classList.add("hidden")}let n=null,i=1/0;for(const s of Bt.hotspots){if(s.enabled&&!s.enabled(Bu))continue;const o=Math.hypot(H.leader.position.x-s.pos[0],H.leader.position.z-s.pos[2]);o<=s.radius&&o<i&&(n=s,i=o)}kl=n,n&&!Kt.isOpen()&&!H.lockedScene?(cM.innerHTML=Fu[n.icon]||Fu.spark,lM.textContent=typeof n.label=="function"?n.label(Bu):n.label,rl.classList.remove("hidden")):rl.classList.add("hidden"),!H.moving&&!Kt.isOpen()&&Wr.length===0?(Lo+=r,Lo>9&&(Lo=-14,nc.textContent=`${Ke.recipientName}: “${t.thought}”`,nc.classList.remove("hidden"),setTimeout(()=>nc.classList.add("hidden"),4200))):Lo=0}else{const t=zn?0:Math.sin(e*.14)*1.6;yn.aspect<.9?(yn.position.set(t*.4,15,59),yn.lookAt(0,3.6,0)):(yn.position.set(t,14.2,52),yn.lookAt(0,6.4,0))}lr.render()}$n.setAnimationLoop(sf);document.addEventListener("visibilitychange",()=>{document.hidden?$n.setAnimationLoop(null):(hl.getDelta(),$n.setAnimationLoop(sf))});
