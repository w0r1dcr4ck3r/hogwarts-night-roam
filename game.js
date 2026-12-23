/*The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
if(location.protocol==='file:'&&!window.WORLD)location.replace('霍格沃茨·月夜漫游.html');else {/*The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var wt=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var lu=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function is(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tt[i&255]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]).toLowerCase()}function ze(i,e,t){return Math.max(e,Math.min(t,i))}function Ja(i,e){return(i%e+e)%e}function cu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function hu(i,e,t){return i!==e?(t-i)/(e-i):0}function Ms(i,e,t){return(1-t)*i+t*e}function uu(i,e,t,n){return Ms(i,e,1-Math.exp(-t*n))}function du(i,e=1){return e-Math.abs(Ja(i,e*2)-e)}function fu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function pu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function mu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function gu(i,e){return i+Math.random()*(e-i)}function _u(i){return i*(.5-Math.random())}function xu(i){i!==void 0&&(Dl=i);let e=Dl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vu(i){return i*ys}function yu(i){return i*Xi}function Mu(i){return(i&i-1)===0&&i!==0}function Su(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function bu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wu(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*d,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*d,a*l);break;case"ZXZ":i.set(c*d,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function $a(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hc(){let i=qi("canvas");return i.style.display="block",i}function Yi(i){i in Ul||(Ul[i]=!0,console.warn(i))}function Gc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Tu(){let i={enabled:!0,workingColorSpace:di,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Je&&(s.r=En(s.r),s.g=En(s.g),s.b=En(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Je&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?bs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[di]:{primaries:e,whitePoint:n,transfer:bs,toXYZ:Nl,fromXYZ:Fl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:Je,toXYZ:Nl,fromXYZ:Fl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}function En(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function la(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function ha(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){si.fromArray(i,r);let a=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),c=e.dot(si),l=t.dot(si),u=n.dot(si);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}function ba(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Bu(i,e,t,n,s,r,o,a){let c;if(e.side===St?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===An,a),c===null)return null;vr.copy(a),vr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(vr);return l<t.near||l>t.far?null:{distance:l,point:vr.clone(),object:i}}function yr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,mr),i.getVertexPosition(c,gr),i.getVertexPosition(l,_r);let u=Bu(i,e,t,n,mr,gr,_r,Yl);if(u){let d=new F;hn.getBarycoord(Yl,mr,gr,_r,d),s&&(u.uv=hn.getInterpolatedAttribute(s,a,c,l,d,new Fe)),r&&(u.uv1=hn.getInterpolatedAttribute(r,a,c,l,d,new Fe)),o&&(u.normal=hn.getInterpolatedAttribute(o,a,c,l,d,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new F,materialIndex:0};hn.getNormal(mr,gr,_r,f.normal),u.face=f,u.barycoord=d}return u}function vi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Rt(i){let e={};for(let t=0;t<i.length;t++){let n=vi(i[t]);for(let s in n)e[s]=n[s]}return e}function zu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ka(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}function jl(i,e,t,n,s,r,o){let a=Da.distanceSqToPoint(i);if(a<t){let c=new F;Da.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Tr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Yu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function el(i,e,t,n){let s=n0(n);switch(t){case Wa:return i*e;case xi:return i*e/s.components*s.byteLength;case ns:return i*e/s.components*s.byteLength;case qa:return i*e*2/s.components*s.byteLength;case ho:return i*e*2/s.components*s.byteLength;case Xa:return i*e*3/s.components*s.byteLength;case Kt:return i*e*4/s.components*s.byteLength;case uo:return i*e*4/s.components*s.byteLength;case qs:case Ys:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zs:case Js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case po:case go:return Math.max(i,16)*Math.max(e,8)/4;case fo:case mo:return Math.max(i,8)*Math.max(e,8)/2;case _o:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case So:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Do:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Uo:case No:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Oo:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zo:case ko:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function n0(i){switch(i){case pn:case ka:return{byteLength:1,components:1};case $n:case Va:case ji:return{byteLength:2,components:1};case lo:case co:return{byteLength:2,components:4};case Kn:case ao:case on:return{byteLength:4,components:1};case Ha:case Ga:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var ec,Ua,tc,Na,nc,fn,An,St,gt,Pn,ci,Gs,Fa,Oa,ic,Xn,sc,rc,oc,ac,lc,cc,hc,uc,Cr,Rr,dc,fc,pc,mc,gc,_c,xc,vc,yc,Kr,Qr,jr,hi,eo,to,no,io,Ba,Mc,Sc,Dn,bc,wc,Tc,Ec,Ac,Cc,Rc,za,gi,_i,so,ro,Ws,ui,Wn,Ir,Nt,Ic,Xs,Wt,oo,Jn,pn,ka,Va,$n,ao,Kn,on,ji,lo,co,es,Ha,Ga,Wa,Xa,Kt,Wi,ts,xi,ns,qa,ho,uo,qs,Ys,Zs,Js,fo,po,mo,go,_o,xo,vo,yo,Mo,So,bo,wo,To,Eo,Ao,Co,Ro,Io,Po,Do,Lo,Uo,No,Fo,Oo,Bo,zo,ko,Ss,Pr,Er,Aa,Ca,Ra,Pc,Dc,Lc,Uc,Ln,Gt,di,bs,Je,ai,Ia,Nc,Fc,Oc,Ya,Bc,zc,kc,Vc,Pa,Za,nn,ws,Cn,Tt,Dl,ys,Xi,mn,Fe,Rn,F,oa,Ll,Ue,aa,Ul,Nl,Fl,We,Ci,Dr,Eu,Zi,Au,ca,Ct,at,Lr,Ft,Ts,Ur,$t,Mn,jt,rr,Ri,Ii,Pi,Bn,zn,ii,ps,or,ar,si,Cu,ms,ua,In,Sn,da,lr,kn,fa,cr,pa,Es,$e,Di,en,Ru,Iu,Vn,hr,Vt,Ol,Bl,un,As,Pu,zl,Li,bn,ur,gs,Du,Lu,kl,Vl,Hl,Gl,Uu,Ui,ma,Mt,tn,wn,ga,Tn,Ni,Fi,Wl,_a,xa,va,ya,Ma,Sa,hn,Wc,Hn,dr,Ge,Et,Nu,qn,Cs,mt,fr,Fu,qe,Rs,Is,st,Ou,Jt,wa,Oi,Ht,_s,yt,ht,Xl,ri,pr,ql,mr,gr,_r,Ta,xr,Yl,vr,ut,Ji,Xc,ku,Vu,Ke,Ps,Gn,Zl,Jl,At,Bi,zi,Nr,Ds,Fr,li,Hu,$i,Ls,sn,Us,ki,$l,Mr,Kl,Gu,xs,vs,dn,Ea,Wu,Xu,cn,oi,qu,Sr,Ns,Or,Ql,Da,br,wr,fi,Fs,pi,Os,Br,Bs,zs,rn,ks,zr,kr,mi,Vr,Hr,Gr,Xt,Yn,Wr,Xr,qr,Vs,Zn,Yr,Ar,Zr,qc,Ki,Vi,Jr,Hs,Qi,$r,Qa,Zu,ja,Ju,$u,Ku,Qu,ju,e0,t0,La,it,t5,tl=wt(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */ec=0,Ua=1,tc=2,Na=1,nc=2,fn=3,An=0,St=1,gt=2,Pn=0,ci=1,Gs=2,Fa=3,Oa=4,ic=5,Xn=100,sc=101,rc=102,oc=103,ac=104,lc=200,cc=201,hc=202,uc=203,Cr=204,Rr=205,dc=206,fc=207,pc=208,mc=209,gc=210,_c=211,xc=212,vc=213,yc=214,Kr=0,Qr=1,jr=2,hi=3,eo=4,to=5,no=6,io=7,Ba=0,Mc=1,Sc=2,Dn=0,bc=1,wc=2,Tc=3,Ec=4,Ac=5,Cc=6,Rc=7,za=300,gi=301,_i=302,so=303,ro=304,Ws=306,ui=1e3,Wn=1001,Ir=1002,Nt=1003,Ic=1004,Xs=1005,Wt=1006,oo=1007,Jn=1008,pn=1009,ka=1010,Va=1011,$n=1012,ao=1013,Kn=1014,on=1015,ji=1016,lo=1017,co=1018,es=1020,Ha=35902,Ga=35899,Wa=1021,Xa=1022,Kt=1023,Wi=1026,ts=1027,xi=1028,ns=1029,qa=1030,ho=1031,uo=1033,qs=33776,Ys=33777,Zs=33778,Js=33779,fo=35840,po=35841,mo=35842,go=35843,_o=36196,xo=37492,vo=37496,yo=37808,Mo=37809,So=37810,bo=37811,wo=37812,To=37813,Eo=37814,Ao=37815,Co=37816,Ro=37817,Io=37818,Po=37819,Do=37820,Lo=37821,Uo=36492,No=36494,Fo=36495,Oo=36283,Bo=36284,zo=36285,ko=36286,Ss=2300,Pr=2301,Er=2302,Aa=2400,Ca=2401,Ra=2402,Pc=3200,Dc=3201,Lc=0,Uc=1,Ln="",Gt="srgb",di="srgb-linear",bs="linear",Je="srgb",ai=7680,Ia=519,Nc=512,Fc=513,Oc=514,Ya=515,Bc=516,zc=517,kc=518,Vc=519,Pa=35044,Za="300 es",nn=2e3,ws=2001,Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dl=1234567,ys=Math.PI/180,Xi=180/Math.PI;mn={DEG2RAD:ys,RAD2DEG:Xi,generateUUID:is,clamp:ze,euclideanModulo:Ja,mapLinear:cu,inverseLerp:hu,lerp:Ms,damp:uu,pingpong:du,smoothstep:fu,smootherstep:pu,randInt:mu,randFloat:gu,randFloatSpread:_u,seededRandom:xu,degToRad:vu,radToDeg:yu,isPowerOfTwo:Mu,ceilPowerOfTwo:Su,floorPowerOfTwo:bu,setQuaternionFromProperEuler:wu,normalize:Lt,denormalize:Hi},Fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(d!==_||c!==f||l!==p||u!==g){let m=1-a,h=c*f+l*p+u*g+d*_,b=h>=0?1:-1,w=1-h*h;if(w>Number.EPSILON){let A=Math.sqrt(w),T=Math.atan2(A,h*b);m=Math.sin(m*T)/A,a=Math.sin(a*T)/A}let v=a*b;if(c=c*m+f*v,l=l*m+p*v,u=u*m+g*v,d=d*m+_*v,m===1-a){let A=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=A,l*=A,u*=A,d*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*d+c*p-l*f,e[t+1]=c*g+u*f+l*d-a*p,e[t+2]=l*g+u*p+a*f-c*d,e[t+3]=u*g-a*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*d+l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d+f*p*g;break;case"YZX":this._x=f*u*d+l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d-f*p*g;break;case"XZY":this._x=f*u*d-l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ll.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ll.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oa.copy(this).projectOnVector(e),this.sub(oa)}reflect(e){return this.sub(oa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oa=new F,Ll=new Rn,Ue=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],p=n[5],g=n[8],_=s[0],m=s[3],h=s[6],b=s[1],w=s[4],v=s[7],A=s[2],T=s[5],C=s[8];return r[0]=o*_+a*b+c*A,r[3]=o*m+a*w+c*T,r[6]=o*h+a*v+c*C,r[1]=l*_+u*b+d*A,r[4]=l*m+u*w+d*T,r[7]=l*h+u*v+d*C,r[2]=f*_+p*b+g*A,r[5]=f*m+p*w+g*T,r[8]=f*h+p*v+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,f=a*c-u*r,p=l*r-o*c,g=t*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*l-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(aa.makeScale(e,t)),this}rotate(e){return this.premultiply(aa.makeRotation(-e)),this}translate(e,t){return this.premultiply(aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},aa=new Ue;Ul={};Nl=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fl=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);We=Tu();Dr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ci===void 0&&(Ci=qi("canvas")),Ci.width=e.width,Ci.height=e.height;let s=Ci.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ci}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=En(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(En(t[n]/255)*255):t[n]=En(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Eu=0,Zi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(la(s[o].image)):r.push(la(s[o]))}else r=la(s);n.url=r}return t||(e.images[this.uuid]=n),n}};Au=0,ca=new F,Ct=class i extends Cn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=Wt,o=Jn,a=Kt,c=pn,l=i.DEFAULT_ANISOTROPY,u=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=is(),this.name="",this.source=new Zi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ca).x}get height(){return this.source.getSize(ca).y}get depth(){return this.source.getSize(ca).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==za)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ui:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case Ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ui:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case Ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=za;Ct.DEFAULT_ANISOTROPY=1;at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,v=(p+1)/2,A=(h+1)/2,T=(u+f)/4,C=(d+_)/4,P=(g+m)/4;return w>v&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=C/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=P/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=C/r,s=P/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-_)/b,this.z=(f-u)/b,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lr=class extends Cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Ct(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zi(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ft=class extends Lr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ts=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ur=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$t=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jt):jt.fromBufferAttribute(r,o),jt.applyMatrix4(e.matrixWorld),this.expandByPoint(jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)),rr.applyMatrix4(e.matrixWorld),this.union(rr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jt),jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ps),or.subVectors(this.max,ps),Ri.subVectors(e.a,ps),Ii.subVectors(e.b,ps),Pi.subVectors(e.c,ps),Bn.subVectors(Ii,Ri),zn.subVectors(Pi,Ii),ii.subVectors(Ri,Pi);let t=[0,-Bn.z,Bn.y,0,-zn.z,zn.y,0,-ii.z,ii.y,Bn.z,0,-Bn.x,zn.z,0,-zn.x,ii.z,0,-ii.x,-Bn.y,Bn.x,0,-zn.y,zn.x,0,-ii.y,ii.x,0];return!ha(t,Ri,Ii,Pi,or)||(t=[1,0,0,0,1,0,0,0,1],!ha(t,Ri,Ii,Pi,or))?!1:(ar.crossVectors(Bn,zn),t=[ar.x,ar.y,ar.z],ha(t,Ri,Ii,Pi,or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mn=[new F,new F,new F,new F,new F,new F,new F,new F],jt=new F,rr=new $t,Ri=new F,Ii=new F,Pi=new F,Bn=new F,zn=new F,ii=new F,ps=new F,or=new F,ar=new F,si=new F;Cu=new $t,ms=new F,ua=new F,In=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ms.subVectors(e,this.center);let t=ms.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ms,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ua.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ms.copy(e.center).add(ua)),this.expandByPoint(ms.copy(e.center).sub(ua))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sn=new F,da=new F,lr=new F,kn=new F,fa=new F,cr=new F,pa=new F,Es=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){da.copy(e).add(t).multiplyScalar(.5),lr.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(da);let r=e.distanceTo(t)*.5,o=-this.direction.dot(lr),a=kn.dot(this.direction),c=-kn.dot(lr),l=kn.lengthSq(),u=Math.abs(1-o*o),d,f,p,g;if(u>0)if(d=o*c-a,f=o*a-c,g=r*u,d>=0)if(f>=-g)if(f<=g){let _=1/u;d*=_,f*=_,p=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(da).addScaledVector(lr,f),p}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);let n=Sn.dot(this.direction),s=Sn.dot(Sn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,n,s,r){fa.subVectors(t,e),cr.subVectors(n,e),pa.crossVectors(fa,cr);let o=this.direction.dot(pa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kn.subVectors(this.origin,e);let c=a*this.direction.dot(cr.crossVectors(kn,cr));if(c<0)return null;let l=a*this.direction.dot(fa.cross(kn));if(l<0||c+l>o)return null;let u=-a*kn.dot(pa);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class i{constructor(e,t,n,s,r,o,a,c,l,u,d,f,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,d,f,p,g,_,m)}set(e,t,n,s,r,o,a,c,l,u,d,f,p,g,_,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Di.setFromMatrixColumn(e,0).length(),r=1/Di.setFromMatrixColumn(e,1).length(),o=1/Di.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*u,p=o*d,g=a*u,_=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,p=c*d,g=l*u,_=l*d;t[0]=f+_*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,p=c*d,g=l*u,_=l*d;t[0]=f-_*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,p=o*d,g=a*u,_=a*d;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+_,t[1]=c*d,t[5]=_*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-f*d,t[8]=g*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*d+g,t[10]=f-_*d}else if(e.order==="XZY"){let f=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+_,t[5]=o*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ru,e,Iu)}lookAt(e,t,n){let s=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Vn.crossVectors(n,Vt),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Vn.crossVectors(n,Vt)),Vn.normalize(),hr.crossVectors(Vt,Vn),s[0]=Vn.x,s[4]=hr.x,s[8]=Vt.x,s[1]=Vn.y,s[5]=hr.y,s[9]=Vt.y,s[2]=Vn.z,s[6]=hr.z,s[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],h=n[14],b=n[3],w=n[7],v=n[11],A=n[15],T=s[0],C=s[4],P=s[8],S=s[12],M=s[1],I=s[5],N=s[9],z=s[13],B=s[2],q=s[6],G=s[10],K=s[14],k=s[3],se=s[7],he=s[11],fe=s[15];return r[0]=o*T+a*M+c*B+l*k,r[4]=o*C+a*I+c*q+l*se,r[8]=o*P+a*N+c*G+l*he,r[12]=o*S+a*z+c*K+l*fe,r[1]=u*T+d*M+f*B+p*k,r[5]=u*C+d*I+f*q+p*se,r[9]=u*P+d*N+f*G+p*he,r[13]=u*S+d*z+f*K+p*fe,r[2]=g*T+_*M+m*B+h*k,r[6]=g*C+_*I+m*q+h*se,r[10]=g*P+_*N+m*G+h*he,r[14]=g*S+_*z+m*K+h*fe,r[3]=b*T+w*M+v*B+A*k,r[7]=b*C+w*I+v*q+A*se,r[11]=b*P+w*N+v*G+A*he,r[15]=b*S+w*z+v*K+A*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],h=e[15];return g*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*p-n*c*p)+_*(+t*c*p-t*l*f+r*o*f-s*o*p+s*l*u-r*c*u)+m*(+t*l*d-t*a*p-r*o*d+n*o*p+r*a*u-n*l*u)+h*(-s*a*u-t*c*d+t*a*f+s*o*d-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],h=e[15],b=d*m*l-_*f*l+_*c*p-a*m*p-d*c*h+a*f*h,w=g*f*l-u*m*l-g*c*p+o*m*p+u*c*h-o*f*h,v=u*_*l-g*d*l+g*a*p-o*_*p-u*a*h+o*d*h,A=g*d*c-u*_*c-g*a*f+o*_*f+u*a*m-o*d*m,T=t*b+n*w+s*v+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=b*C,e[1]=(_*f*r-d*m*r-_*s*p+n*m*p+d*s*h-n*f*h)*C,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*h+n*c*h)*C,e[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*p-n*c*p)*C,e[4]=w*C,e[5]=(u*m*r-g*f*r+g*s*p-t*m*p-u*s*h+t*f*h)*C,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*h-t*c*h)*C,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*p+t*c*p)*C,e[8]=v*C,e[9]=(g*d*r-u*_*r-g*n*p+t*_*p+u*n*h-t*d*h)*C,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*h+t*a*h)*C,e[11]=(u*a*r-o*d*r-u*n*l+t*d*l+o*n*p-t*a*p)*C,e[12]=A*C,e[13]=(u*_*s-g*d*s+g*n*f-t*_*f-u*n*m+t*d*m)*C,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*m-t*a*m)*C,e[15]=(o*d*s-u*a*s+u*n*c-t*d*c-o*n*f+t*a*f)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,f=r*l,p=r*u,g=r*d,_=o*u,m=o*d,h=a*d,b=c*l,w=c*u,v=c*d,A=n.x,T=n.y,C=n.z;return s[0]=(1-(_+h))*A,s[1]=(p+v)*A,s[2]=(g-w)*A,s[3]=0,s[4]=(p-v)*T,s[5]=(1-(f+h))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(g+w)*C,s[9]=(m-b)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Di.set(s[0],s[1],s[2]).length(),o=Di.set(s[4],s[5],s[6]).length(),a=Di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],en.copy(this);let l=1/r,u=1/o,d=1/a;return en.elements[0]*=l,en.elements[1]*=l,en.elements[2]*=l,en.elements[4]*=u,en.elements[5]*=u,en.elements[6]*=u,en.elements[8]*=d,en.elements[9]*=d,en.elements[10]*=d,t.setFromRotationMatrix(en),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=nn,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===nn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ws)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=nn,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===nn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===ws)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Di=new F,en=new $e,Ru=new F(0,0,0),Iu=new F(1,1,1),Vn=new F,hr=new F,Vt=new F,Ol=new $e,Bl=new Rn,un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ol.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ol,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";As=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pu=0,zl=new F,Li=new Rn,bn=new $e,ur=new F,gs=new F,Du=new F,Lu=new Rn,kl=new F(1,0,0),Vl=new F(0,1,0),Hl=new F(0,0,1),Gl={type:"added"},Uu={type:"removed"},Ui={type:"childadded",child:null},ma={type:"childremoved",child:null},Mt=class i extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new un,n=new Rn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new Ue}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(kl,e)}rotateY(e){return this.rotateOnAxis(Vl,e)}rotateZ(e){return this.rotateOnAxis(Hl,e)}translateOnAxis(e,t){return zl.copy(e).applyQuaternion(this.quaternion),this.position.add(zl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kl,e)}translateY(e){return this.translateOnAxis(Vl,e)}translateZ(e){return this.translateOnAxis(Hl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ur.copy(e):ur.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(gs,ur,this.up):bn.lookAt(ur,gs,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(bn),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gl),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Uu),ma.child=e,this.dispatchEvent(ma),ma.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gl),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,Du),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,Lu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Mt.DEFAULT_UP=new F(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;tn=new F,wn=new F,ga=new F,Tn=new F,Ni=new F,Fi=new F,Wl=new F,_a=new F,xa=new F,va=new F,ya=new at,Ma=new at,Sa=new at,hn=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),tn.subVectors(e,t),s.cross(tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){tn.subVectors(s,t),wn.subVectors(n,t),ga.subVectors(e,t);let o=tn.dot(tn),a=tn.dot(wn),c=tn.dot(ga),l=wn.dot(wn),u=wn.dot(ga),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Tn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Tn.x),c.addScaledVector(o,Tn.y),c.addScaledVector(a,Tn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ya.setScalar(0),Ma.setScalar(0),Sa.setScalar(0),ya.fromBufferAttribute(e,t),Ma.fromBufferAttribute(e,n),Sa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ya,r.x),o.addScaledVector(Ma,r.y),o.addScaledVector(Sa,r.z),o}static isFrontFacing(e,t,n,s){return tn.subVectors(n,t),wn.subVectors(e,t),tn.cross(wn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),tn.cross(wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ni.subVectors(s,n),Fi.subVectors(r,n),_a.subVectors(e,n);let c=Ni.dot(_a),l=Fi.dot(_a);if(c<=0&&l<=0)return t.copy(n);xa.subVectors(e,s);let u=Ni.dot(xa),d=Fi.dot(xa);if(u>=0&&d<=u)return t.copy(s);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Ni,o);va.subVectors(e,r);let p=Ni.dot(va),g=Fi.dot(va);if(g>=0&&p<=g)return t.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Fi,a);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Wl.subVectors(r,s),a=(d-u)/(d-u+(p-g)),t.copy(s).addScaledVector(Wl,a);let h=1/(m+_+f);return o=_*h,a=f*h,t.copy(n).addScaledVector(Ni,o).addScaledVector(Fi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},dr={h:0,s:0,l:0};Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=We.workingColorSpace){if(e=Ja(e,1),t=ze(t,0,1),n=ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ba(o,r,e+1/3),this.g=ba(o,r,e),this.b=ba(o,r,e-1/3)}return We.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=Wc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}copyLinearToSRGB(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return We.workingToColorSpace(Et.copy(this),e),Math.round(ze(Et.r*255,0,255))*65536+Math.round(ze(Et.g*255,0,255))*256+Math.round(ze(Et.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.workingToColorSpace(Et.copy(this),t);let n=Et.r,s=Et.g,r=Et.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=We.workingColorSpace){return We.workingToColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=Gt){We.workingToColorSpace(Et.copy(this),e);let t=Et.r,n=Et.g,s=Et.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+t,Hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hn),e.getHSL(dr);let n=Ms(Hn.h,dr.h,t),s=Ms(Hn.s,dr.s,t),r=Ms(Hn.l,dr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Et=new Ge;Ge.NAMES=Wc;Nu=0,qn=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=is(),this.name="",this.type="Material",this.blending=ci,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cr,this.blendDst=Rr,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ia,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ai,this.stencilZFail=ai,this.stencilZPass=ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ci&&(n.blending=this.blending),this.side!==An&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cr&&(n.blendSrc=this.blendSrc),this.blendDst!==Rr&&(n.blendDst=this.blendDst),this.blendEquation!==Xn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ia&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Cs=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mt=new F,fr=new Fe,Fu=0,qe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pa,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pa&&(e.usage=this.usage),e}},Rs=class extends qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Is=class extends qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}},st=class extends qe{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ou=0,Jt=new $e,wa=new Mt,Oi=new F,Ht=new $t,_s=new $t,yt=new F,ht=class i extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($a(e)?Is:Rs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ue().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return wa.lookAt(e),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ht.setFromBufferAttribute(r),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,Ht.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,Ht.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(Ht.min),this.boundingBox.expandByPoint(Ht.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Ht.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];_s.setFromBufferAttribute(a),this.morphTargetsRelative?(yt.addVectors(Ht.min,_s.min),Ht.expandByPoint(yt),yt.addVectors(Ht.max,_s.max),Ht.expandByPoint(yt)):(Ht.expandByPoint(_s.min),Ht.expandByPoint(_s.max))}Ht.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(yt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)yt.fromBufferAttribute(a,l),c&&(Oi.fromBufferAttribute(e,l),yt.add(Oi)),s=Math.max(s,n.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new F,c[P]=new F;let l=new F,u=new F,d=new F,f=new Fe,p=new Fe,g=new Fe,_=new F,m=new F;function h(P,S,M){l.fromBufferAttribute(n,P),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,M),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),u.sub(l),d.sub(l),p.sub(f),g.sub(f);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(I),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(I),a[P].add(_),a[S].add(_),a[M].add(_),c[P].add(m),c[S].add(m),c[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,S=b.length;P<S;++P){let M=b[P],I=M.start,N=M.count;for(let z=I,B=I+N;z<B;z+=3)h(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let w=new F,v=new F,A=new F,T=new F;function C(P){A.fromBufferAttribute(s,P),T.copy(A);let S=a[P];w.copy(S),w.sub(A.multiplyScalar(A.dot(S))).normalize(),v.crossVectors(T,S);let I=v.dot(c[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,I)}for(let P=0,S=b.length;P<S;++P){let M=b[P],I=M.start,N=M.count;for(let z=I,B=I+N;z<B;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,u=new F,d=new F;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u),p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*u;for(let h=0;h<u;h++)f[g++]=l[p++]}return new qe(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xl=new $e,ri=new Es,pr=new In,ql=new F,mr=new F,gr=new F,_r=new F,Ta=new F,xr=new F,Yl=new F,vr=new F,ut=class extends Mt{constructor(e=new ht,t=new Cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){xr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Ta.fromBufferAttribute(d,e),o?xr.addScaledVector(Ta,u):xr.addScaledVector(Ta.sub(t),u))}t.add(xr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(r),ri.copy(e.ray).recast(e.near),!(pr.containsPoint(ri.origin)===!1&&(ri.intersectSphere(pr,ql)===null||ri.origin.distanceToSquared(ql)>(e.far-e.near)**2))&&(Xl.copy(r).invert(),ri.copy(e.ray).applyMatrix4(Xl),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],h=o[m.materialIndex],b=Math.max(m.start,p.start),w=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,A=w;v<A;v+=3){let T=a.getX(v),C=a.getX(v+1),P=a.getX(v+2);s=yr(this,h,e,n,l,u,d,T,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){let b=a.getX(m),w=a.getX(m+1),v=a.getX(m+2);s=yr(this,o,e,n,l,u,d,b,w,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],h=o[m.materialIndex],b=Math.max(m.start,p.start),w=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,A=w;v<A;v+=3){let T=v,C=v+1,P=v+2;s=yr(this,h,e,n,l,u,d,T,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){let b=m,w=m+1,v=m+2;s=yr(this,o,e,n,l,u,d,b,w,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};Ji=class i extends ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(d,2));function g(_,m,h,b,w,v,A,T,C,P,S){let M=v/C,I=A/P,N=v/2,z=A/2,B=T/2,q=C+1,G=P+1,K=0,k=0,se=new F;for(let he=0;he<G;he++){let fe=he*I-z;for(let Ie=0;Ie<q;Ie++){let Ze=Ie*M-N;se[_]=Ze*b,se[m]=fe*w,se[h]=B,l.push(se.x,se.y,se.z),se[_]=0,se[m]=0,se[h]=T>0?1:-1,u.push(se.x,se.y,se.z),d.push(Ie/C),d.push(1-he/P),K+=1}}for(let he=0;he<P;he++)for(let fe=0;fe<C;fe++){let Ie=f+fe+q*he,Ze=f+fe+q*(he+1),Qe=f+(fe+1)+q*(he+1),Ve=f+(fe+1)+q*he;c.push(Ie,Ze,Ve),c.push(Ze,Qe,Ve),k+=6}a.addGroup(p,k,S),p+=k,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Xc={clone:vi,merge:Rt},ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ku,this.fragmentShader=Vu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vi(e.uniforms),this.uniformsGroups=zu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ps=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gn=new F,Zl=new Fe,Jl=new Fe,At=class extends Ps{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ys*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xi*2*Math.atan(Math.tan(ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,Zl,Jl),t.subVectors(Jl,Zl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ys*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bi=-90,zi=1,Nr=class extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new At(Bi,zi,e,t);s.layers=this.layers,this.add(s);let r=new At(Bi,zi,e,t);r.layers=this.layers,this.add(r);let o=new At(Bi,zi,e,t);o.layers=this.layers,this.add(o);let a=new At(Bi,zi,e,t);a.layers=this.layers,this.add(a);let c=new At(Bi,zi,e,t);c.layers=this.layers,this.add(c);let l=new At(Bi,zi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ds=class extends Ct{constructor(e=[],t=gi,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fr=class extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ds(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ji(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:St,blending:Pn});r.uniforms.tEquirect.value=t;let o=new ut(s,r),a=t.minFilter;return t.minFilter===Jn&&(t.minFilter=Wt),new Nr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},li=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hu={type:"move"},$i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),h=this._getHandJoint(l,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hu)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new li;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ls=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},sn=class extends Ct{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Nt,u=Nt,d,f){super(null,o,a,c,l,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Us=class extends qe{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ki=new $e,$l=new $e,Mr=[],Kl=new $t,Gu=new $e,xs=new ut,vs=new In,dn=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $t),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ki),Kl.copy(e.boundingBox).applyMatrix4(ki),this.boundingBox.union(Kl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ki),vs.copy(e.boundingSphere).applyMatrix4(ki),this.boundingSphere.union(vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(n),e.ray.intersectsSphere(vs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ki),$l.multiplyMatrices(n,ki),xs.matrixWorld=$l,xs.raycast(e,Mr);for(let o=0,a=Mr.length;o<a;o++){let c=Mr[o];c.instanceId=r,c.object=this,t.push(c)}Mr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sn(new Float32Array(s*this.count),s,this.count,xi,on));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ea=new F,Wu=new F,Xu=new Ue,cn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ea.subVectors(n,t).cross(Wu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ea),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xu.getNormalMatrix(e),s=this.coplanarPoint(Ea).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},oi=new In,qu=new Fe(.5,.5),Sr=new F,Ns=class{constructor(e=new cn,t=new cn,n=new cn,s=new cn,r=new cn,o=new cn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=nn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],p=r[7],g=r[8],_=r[9],m=r[10],h=r[11],b=r[12],w=r[13],v=r[14],A=r[15];if(s[0].setComponents(l-o,p-u,h-g,A-b).normalize(),s[1].setComponents(l+o,p+u,h+g,A+b).normalize(),s[2].setComponents(l+a,p+d,h+_,A+w).normalize(),s[3].setComponents(l-a,p-d,h-_,A-w).normalize(),n)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,p-f,h-m,A-v).normalize();else if(s[4].setComponents(l-c,p-f,h-m,A-v).normalize(),t===nn)s[5].setComponents(l+c,p+f,h+m,A+v).normalize();else if(t===ws)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(e){oi.center.set(0,0,0);let t=qu.distanceTo(e.center);return oi.radius=.7071067811865476+t,oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Sr.x=s.normal.x>0?e.max.x:e.min.x,Sr.y=s.normal.y>0?e.max.y:e.min.y,Sr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Or=class extends qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ql=new $e,Da=new Es,br=new In,wr=new F,fi=class extends Mt{constructor(e=new ht,t=new Or){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(s),br.radius+=r,e.ray.intersectsSphere(br)===!1)return;Ql.copy(s).invert(),Da.copy(e.ray).applyMatrix4(Ql);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=f,_=p;g<_;g++){let m=l.getX(g);wr.fromBufferAttribute(d,m),jl(wr,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=f,_=p;g<_;g++)wr.fromBufferAttribute(d,g),jl(wr,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Fs=class extends Ct{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},pi=class extends Ct{constructor(e,t,n=Kn,s,r,o,a=Nt,c=Nt,l,u=Wi,d=1){if(u!==Wi&&u!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Os=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Br=class i extends ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],p=[],g=0,_=[],m=n/2,h=0;b(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(p,2));function b(){let v=new F,A=new F,T=0,C=(t-e)/n;for(let P=0;P<=r;P++){let S=[],M=P/r,I=M*(t-e)+e;for(let N=0;N<=s;N++){let z=N/s,B=z*c+a,q=Math.sin(B),G=Math.cos(B);A.x=I*q,A.y=-M*n+m,A.z=I*G,d.push(A.x,A.y,A.z),v.set(q,C,G).normalize(),f.push(v.x,v.y,v.z),p.push(z,1-M),S.push(g++)}_.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let M=_[S][P],I=_[S+1][P],N=_[S+1][P+1],z=_[S][P+1];(e>0||S!==0)&&(u.push(M,I,z),T+=3),(t>0||S!==r-1)&&(u.push(I,N,z),T+=3)}l.addGroup(h,T,0),h+=T}function w(v){let A=g,T=new Fe,C=new F,P=0,S=v===!0?e:t,M=v===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;let I=g;for(let N=0;N<=s;N++){let B=N/s*c+a,q=Math.cos(B),G=Math.sin(B);C.x=S*G,C.y=m*M,C.z=S*q,d.push(C.x,C.y,C.z),f.push(0,M,0),T.x=q*.5+.5,T.y=G*.5*M+.5,p.push(T.x,T.y),g++}for(let N=0;N<s;N++){let z=A+N,B=I+N;v===!0?u.push(B,B+1,z):u.push(B+1,B,z),P+=3}l.addGroup(h,P,v===!0?1:2),h+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bs=class i extends Br{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zs=class i extends ht{constructor(e=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ze(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,d=new F,f=new Fe,p=new F,g=new F,_=new F,m=0,h=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,h=e[b+1].y-e[b].y,p.x=h*1,p.y=-m,p.z=h*0,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[b+1].x-e[b].x,h=e[b+1].y-e[b].y,p.x=h*1,p.y=-m,p.z=h*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(g)}for(let b=0;b<=t;b++){let w=n+b*u*s,v=Math.sin(w),A=Math.cos(w);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*v,d.y=e[T].y,d.z=e[T].x*A,o.push(d.x,d.y,d.z),f.x=b/t,f.y=T/(e.length-1),a.push(f.x,f.y);let C=c[3*T+0]*v,P=c[3*T+1],S=c[3*T+0]*A;l.push(C,P,S)}}for(let b=0;b<t;b++)for(let w=0;w<e.length-1;w++){let v=w+b*e.length,A=v,T=v+e.length,C=v+e.length+1,P=v+1;r.push(A,T,P),r.push(C,P,T)}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},rn=class i extends ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=e/a,f=t/c,p=[],g=[],_=[],m=[];for(let h=0;h<u;h++){let b=h*f-o;for(let w=0;w<l;w++){let v=w*d-r;g.push(v,-b,0),_.push(0,0,1),m.push(w/a),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let b=0;b<a;b++){let w=b+l*h,v=b+l*(h+1),A=b+1+l*(h+1),T=b+1+l*h;p.push(w,v,T),p.push(v,A,T)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ks=class i extends ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new F,f=new F,p=[],g=[],_=[],m=[];for(let h=0;h<=n;h++){let b=[],w=h/n,v=0;h===0&&o===0?v=.5/t:h===n&&c===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let T=A/t;d.x=-e*Math.cos(s+T*r)*Math.sin(o+w*a),d.y=e*Math.cos(o+w*a),d.z=e*Math.sin(s+T*r)*Math.sin(o+w*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(T+v,1-w),b.push(l++)}u.push(b)}for(let h=0;h<n;h++)for(let b=0;b<t;b++){let w=u[h][b+1],v=u[h][b],A=u[h+1][b],T=u[h+1][b+1];(h!==0||o>0)&&p.push(w,v,T),(h!==n-1||c<Math.PI)&&p.push(v,A,T)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},zr=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kr=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};mi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vr=class extends mi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Aa,endingEnd:Aa}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ca:r=e,a=2*t-n;break;case Ra:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ca:o=e,c=2*n-t;break;case Ra:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,h=-f*m+2*f*_-f*g,b=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,w=(-1-p)*m+(1.5+p)*_+.5*g,v=p*m-p*_;for(let A=0;A!==a;++A)r[A]=h*o[u+A]+b*o[l+A]+w*o[c+A]+v*o[d+A];return r}},Hr=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),d=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*u;return r}},Gr=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tr(t,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tr(e.times,Array),values:Tr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ss:t=this.InterpolantFactoryMethodDiscrete;break;case Pr:t=this.InterpolantFactoryMethodLinear;break;case Er:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ss;case this.InterpolantFactoryMethodLinear:return Pr;case this.InterpolantFactoryMethodSmooth:return Er}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Yu(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Er,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[f+g]||_!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Xt.prototype.ValueTypeName="";Xt.prototype.TimeBufferType=Float32Array;Xt.prototype.ValueBufferType=Float32Array;Xt.prototype.DefaultInterpolation=Pr;Yn=class extends Xt{constructor(e,t,n){super(e,t,n)}};Yn.prototype.ValueTypeName="bool";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=Ss;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;Wr=class extends Xt{constructor(e,t,n,s){super(e,t,n,s)}};Wr.prototype.ValueTypeName="color";Xr=class extends Xt{constructor(e,t,n,s){super(e,t,n,s)}};Xr.prototype.ValueTypeName="number";qr=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Rn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Vs=class extends Xt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new qr(this.times,this.values,this.getValueSize(),e)}};Vs.prototype.ValueTypeName="quaternion";Vs.prototype.InterpolantFactoryMethodSmooth=void 0;Zn=class extends Xt{constructor(e,t,n){super(e,t,n)}};Zn.prototype.ValueTypeName="string";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=Ss;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;Yr=class extends Xt{constructor(e,t,n,s){super(e,t,n,s)}};Yr.prototype.ValueTypeName="vector";Ar={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Zr=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qc=new Zr,Ki=class{constructor(e){this.manager=e!==void 0?e:qc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ki.DEFAULT_MATERIAL_NAME="__DEFAULT";Vi=new WeakMap,Jr=class extends Ki{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ar.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Vi.get(o);d===void 0&&(d=[],Vi.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=qi("img");function c(){u(),t&&t(this);let d=Vi.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onLoad&&p.onLoad(this)}Vi.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),Ar.remove(`image:${e}`);let f=Vi.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(d)}Vi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ar.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},Hs=class extends Ki{constructor(e){super(e)}load(e,t,n,s){let r=new Ct,o=new Jr(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Qi=class extends Ps{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$r=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Qa="\\[\\]\\.:\\/",Zu=new RegExp("["+Qa+"]","g"),ja="[^"+Qa+"]",Ju="[^"+Qa.replace("\\.","")+"]",$u=/((?:WC+[\/:])*)/.source.replace("WC",ja),Ku=/(WCOD+)?/.source.replace("WCOD",Ju),Qu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ja),ju=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ja),e0=new RegExp("^"+$u+Ku+Qu+ju+"$"),t0=["material","materials","bones","map"],La=class{constructor(e,t,n){let s=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},it=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zu,"")}static parseTrackName(e){let t=e0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);t0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};it.Composite=La;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];t5=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function gh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function s0(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let _=d[p];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}function kf(i,e,t,n,s,r,o){let a=new Ge(0),c=r===!0?0:1,l,u,d=null,f=0,p=null;function g(w){let v=w.isScene===!0?w.background:null;return v&&v.isTexture&&(v=(w.backgroundBlurriness>0?t:e).get(v)),v}function _(w){let v=!1,A=g(w);A===null?h(a,c):A&&A.isColor&&(h(A,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,v){let A=g(v);A&&(A.isCubeTexture||A.mapping===Ws)?(u===void 0&&(u=new ut(new Ji(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:vi(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:St,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),yi.copy(v.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(zf.makeRotationFromEuler(yi)),u.material.toneMapped=We.getTransfer(A.colorSpace)!==Je,(d!==A||f!==A.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=A,f=A.version,p=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new ut(new rn(2,2),new Ke({name:"BackgroundMaterial",uniforms:vi(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=We.getTransfer(A.colorSpace)!==Je,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||f!==A.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=A,f=A.version,p=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function h(w,v){w.getRGB(Vo,Ka(i)),n.buffers.color.setClear(Vo.r,Vo.g,Vo.b,v,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,v=1){a.set(w),c=v,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,h(a,c)},render:_,addToRenderList:m,dispose:b}}function Vf(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,I,N,z,B){let q=!1,G=d(z,N,I);r!==G&&(r=G,l(r.object)),q=p(M,z,N,B),q&&g(M,z,N,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(M,I,N,z),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function d(M,I,N){let z=N.wireframe===!0,B=n[M.id];B===void 0&&(B={},n[M.id]=B);let q=B[I.id];q===void 0&&(q={},B[I.id]=q);let G=q[z];return G===void 0&&(G=f(c()),q[z]=G),G}function f(M){let I=[],N=[],z=[];for(let B=0;B<t;B++)I[B]=0,N[B]=0,z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:z,object:M,attributes:{},index:null}}function p(M,I,N,z){let B=r.attributes,q=I.attributes,G=0,K=N.getAttributes();for(let k in K)if(K[k].location>=0){let he=B[k],fe=q[k];if(fe===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor)),he===void 0||he.attribute!==fe||fe&&he.data!==fe.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function g(M,I,N,z){let B={},q=I.attributes,G=0,K=N.getAttributes();for(let k in K)if(K[k].location>=0){let he=q[k];he===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(he=M.instanceColor));let fe={};fe.attribute=he,he&&he.data&&(fe.data=he.data),B[k]=fe,G++}r.attributes=B,r.attributesNum=G,r.index=z}function _(){let M=r.newAttributes;for(let I=0,N=M.length;I<N;I++)M[I]=0}function m(M){h(M,0)}function h(M,I){let N=r.newAttributes,z=r.enabledAttributes,B=r.attributeDivisors;N[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),B[M]!==I&&(i.vertexAttribDivisor(M,I),B[M]=I)}function b(){let M=r.newAttributes,I=r.enabledAttributes;for(let N=0,z=I.length;N<z;N++)I[N]!==M[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function w(M,I,N,z,B,q,G){G===!0?i.vertexAttribIPointer(M,I,N,B,q):i.vertexAttribPointer(M,I,N,z,B,q)}function v(M,I,N,z){_();let B=z.attributes,q=N.getAttributes(),G=I.defaultAttributeValues;for(let K in q){let k=q[K];if(k.location>=0){let se=B[K];if(se===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),se!==void 0){let he=se.normalized,fe=se.itemSize,Ie=e.get(se);if(Ie===void 0)continue;let Ze=Ie.buffer,Qe=Ie.type,Ve=Ie.bytesPerElement,Y=Qe===i.INT||Qe===i.UNSIGNED_INT||se.gpuType===ao;if(se.isInterleavedBufferAttribute){let $=se.data,pe=$.stride,Pe=se.offset;if($.isInstancedInterleavedBuffer){for(let be=0;be<k.locationSize;be++)h(k.location+be,$.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let be=0;be<k.locationSize;be++)m(k.location+be);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let be=0;be<k.locationSize;be++)w(k.location+be,fe/k.locationSize,Qe,he,pe*Ve,(Pe+fe/k.locationSize*be)*Ve,Y)}else{if(se.isInstancedBufferAttribute){for(let $=0;$<k.locationSize;$++)h(k.location+$,se.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let $=0;$<k.locationSize;$++)m(k.location+$);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let $=0;$<k.locationSize;$++)w(k.location+$,fe/k.locationSize,Qe,he,fe*Ve,fe/k.locationSize*$*Ve,Y)}}else if(G!==void 0){let he=G[K];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(k.location,he);break;case 3:i.vertexAttrib3fv(k.location,he);break;case 4:i.vertexAttrib4fv(k.location,he);break;default:i.vertexAttrib1fv(k.location,he)}}}}b()}function A(){P();for(let M in n){let I=n[M];for(let N in I){let z=I[N];for(let B in z)u(z[B].object),delete z[B];delete I[N]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let N in I){let z=I[N];for(let B in z)u(z[B].object),delete z[B];delete I[N]}delete n[M.id]}function C(M){for(let I in n){let N=n[I];if(N[M.id]===void 0)continue;let z=N[M.id];for(let B in z)u(z[B].object),delete z[B];delete N[M.id]}}function P(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function Hf(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),t.update(u,n,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,n,1)}function c(l,u,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Gf(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Kt&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let P=C===ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==pn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==on&&!P)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:A,maxSamples:T}}function Wf(i){let e=this,t=null,n=0,s=!1,r=!1,o=new cn,a=new Ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,h=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let b=r?0:n,w=b*4,v=h.clippingState||null;c.value=v,v=u(g,f,w,p);for(let A=0;A!==w;++A)v[A]=t[A];h.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,p,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let h=p+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<h)&&(m=new Float32Array(h));for(let w=0,v=p;w!==_;++w,v+=4)o.copy(d[w]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Xf(i){let e=new WeakMap;function t(o,a){return a===so?o.mapping=gi:a===ro&&(o.mapping=_i),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===so||a===ro)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Fr(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function Yf(i){let e=[],t=[],n=[],s=i,r=i-rs+1+Yc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-rs?c=Yc[o-i+rs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,_=3,m=2,h=1,b=new Float32Array(_*g*p),w=new Float32Array(m*g*p),v=new Float32Array(h*g*p);for(let T=0;T<p;T++){let C=T%3*2/3-1,P=T>2?0:-1,S=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];b.set(S,_*g*T),w.set(f,m*g*T);let M=[T,T,T,T,T,T];v.set(M,h*g*T)}let A=new ht;A.setAttribute("position",new qe(b,_)),A.setAttribute("uv",new qe(w,m)),A.setAttribute("faceIndex",new qe(v,h)),e.push(A),s>rs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $c(i,e,t){let n=new Ft(i,e,t);return n.texture.mapping=Ws,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ho(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Zf(i,e,t){let n=new Float32Array(bi),s=new F(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gl(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Kc(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Qc(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function gl(){return`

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
	`}function Jf(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===so||c===ro,u=c===gi||c===_i;if(l||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Wo(i)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Wo(i)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function $f(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Yi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Kf(i,e,t,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(d){let f=[],p=d.index,g=d.attributes.position,_=0;if(p!==null){let b=p.array;_=p.version;for(let w=0,v=b.length;w<v;w+=3){let A=b[w+0],T=b[w+1],C=b[w+2];f.push(A,T,T,C,C,A)}}else if(g!==void 0){let b=g.array;_=g.version;for(let w=0,v=b.length/3-1;w<v;w+=3){let A=w+0,T=w+1,C=w+2;f.push(A,T,T,C,C,A)}}else return;let m=new($a(f)?Is:Rs)(f,1);m.version=_;let h=r.get(d);h&&e.remove(h),r.set(d,m)}function u(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function Qf(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,n,1)}function d(f,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)l(f[h]/o,p[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let h=0;for(let b=0;b<g;b++)h+=p[b]*_[b];t.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function jf(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ep(i,e,t){let n=new WeakMap,s=new at;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let v=a.attributes.position.count*w,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*A*4*d),C=new Ts(T,v,A,d);C.type=on,C.needsUpdate=!0;let P=w*4;for(let M=0;M<d;M++){let I=m[M],N=h[M],z=b[M],B=v*A*4*M;for(let q=0;q<I.count;q++){let G=q*P;p===!0&&(s.fromBufferAttribute(I,q),T[B+G+0]=s.x,T[B+G+1]=s.y,T[B+G+2]=s.z,T[B+G+3]=0),g===!0&&(s.fromBufferAttribute(N,q),T[B+G+4]=s.x,T[B+G+5]=s.y,T[B+G+6]=s.z,T[B+G+7]=0),_===!0&&(s.fromBufferAttribute(z,q),T[B+G+8]=s.x,T[B+G+9]=s.y,T[B+G+10]=s.z,T[B+G+11]=z.itemSize===4?s.w:1)}}f={count:d,texture:C,size:new Fe(v,A)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function tp(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}function as(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=eh[s];if(r===void 0&&(r=new Float32Array(s),eh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qo(i,e){let t=th[e];t===void 0&&(t=new Int32Array(e),th[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function np(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ip(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),xt(t,e)}}function sp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),xt(t,e)}}function rp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),xt(t,e)}}function op(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;sh.set(n),i.uniformMatrix2fv(this.addr,!1,sh),xt(t,n)}}function ap(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;ih.set(n),i.uniformMatrix3fv(this.addr,!1,ih),xt(t,n)}}function lp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;nh.set(n),i.uniformMatrix4fv(this.addr,!1,nh),xt(t,n)}}function cp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),xt(t,e)}}function up(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),xt(t,e)}}function dp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),xt(t,e)}}function fp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function pp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),xt(t,e)}}function mp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),xt(t,e)}}function gp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),xt(t,e)}}function _p(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(jc.compareFunction=Ya,r=jc):r=_h,t.setTexture2D(e||r,s)}function xp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vh,s)}function vp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||yh,s)}function yp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xh,s)}function Mp(i){switch(i){case 5126:return np;case 35664:return ip;case 35665:return sp;case 35666:return rp;case 35674:return op;case 35675:return ap;case 35676:return lp;case 5124:case 35670:return cp;case 35667:case 35671:return hp;case 35668:case 35672:return up;case 35669:case 35673:return dp;case 5125:return fp;case 36294:return pp;case 36295:return mp;case 36296:return gp;case 35678:case 36198:case 36298:case 36306:case 35682:return _p;case 35679:case 36299:case 36307:return xp;case 35680:case 36300:case 36308:case 36293:return vp;case 36289:case 36303:case 36311:case 36292:return yp}}function Sp(i,e){i.uniform1fv(this.addr,e)}function bp(i,e){let t=as(e,this.size,2);i.uniform2fv(this.addr,t)}function wp(i,e){let t=as(e,this.size,3);i.uniform3fv(this.addr,t)}function Tp(i,e){let t=as(e,this.size,4);i.uniform4fv(this.addr,t)}function Ep(i,e){let t=as(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ap(i,e){let t=as(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Cp(i,e){let t=as(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Rp(i,e){i.uniform1iv(this.addr,e)}function Ip(i,e){i.uniform2iv(this.addr,e)}function Pp(i,e){i.uniform3iv(this.addr,e)}function Dp(i,e){i.uniform4iv(this.addr,e)}function Lp(i,e){i.uniform1uiv(this.addr,e)}function Up(i,e){i.uniform2uiv(this.addr,e)}function Np(i,e){i.uniform3uiv(this.addr,e)}function Fp(i,e){i.uniform4uiv(this.addr,e)}function Op(i,e,t){let n=this.cache,s=e.length,r=qo(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||_h,r[o])}function Bp(i,e,t){let n=this.cache,s=e.length,r=qo(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||vh,r[o])}function zp(i,e,t){let n=this.cache,s=e.length,r=qo(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||yh,r[o])}function kp(i,e,t){let n=this.cache,s=e.length,r=qo(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||xh,r[o])}function Vp(i){switch(i){case 5126:return Sp;case 35664:return bp;case 35665:return wp;case 35666:return Tp;case 35674:return Ep;case 35675:return Ap;case 35676:return Cp;case 5124:case 35670:return Rp;case 35667:case 35671:return Ip;case 35668:case 35672:return Pp;case 35669:case 35673:return Dp;case 5125:return Lp;case 36294:return Up;case 36295:return Np;case 36296:return Fp;case 35678:case 36198:case 36298:case 36306:case 35682:return Op;case 35679:case 36299:case 36307:return Bp;case 35680:case 36300:case 36308:case 36293:return zp;case 36289:case 36303:case 36311:case 36292:return kp}}function rh(i,e){i.seq.push(e),i.map[e.id]=e}function Hp(i,e,t){let n=i.name,s=n.length;for(al.lastIndex=0;;){let r=al.exec(n),o=al.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){rh(t,l===void 0?new ll(a,i,e):new cl(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new hl(a),rh(t,d)),t=d}}}function oh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Xp(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function qp(i){We._getMatrix(ah,We.workingColorSpace,i);let e=`mat3( ${ah.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(i)){case bs:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Xp(i.getShaderSource(e),a)}else return r}function Yp(i,e){let t=qp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zp(i,e){let t;switch(e){case bc:t="Linear";break;case wc:t="Reinhard";break;case Tc:t="Cineon";break;case Ec:t="ACESFilmic";break;case Cc:t="AgX";break;case Rc:t="Neutral";break;case Ac:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Jp(){We.getLuminanceCoefficients(Go);let i=Go.x.toFixed(4),e=Go.y.toFixed(4),t=Go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $p(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function Kp(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qp(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $s(i){return i!==""}function ch(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function ul(i){return i.replace(jp,t1)}function t1(i,e){let t=Be[e];if(t===void 0){let n=e1.get(e);if(n!==void 0)t=Be[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ul(t)}function uh(i){return i.replace(n1,i1)}function i1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function s1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Na?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===nc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fn&&(e="SHADOWMAP_TYPE_VSM"),e}function r1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gi:case _i:e="ENVMAP_TYPE_CUBE";break;case Ws:e="ENVMAP_TYPE_CUBE_UV";break}return e}function o1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===_i&&(e="ENVMAP_MODE_REFRACTION"),e}function a1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ba:e="ENVMAP_BLENDING_MULTIPLY";break;case Mc:e="ENVMAP_BLENDING_MIX";break;case Sc:e="ENVMAP_BLENDING_ADD";break}return e}function l1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function c1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=s1(t),l=r1(t),u=o1(t),d=a1(t),f=l1(t),p=$p(t),g=Kp(r),_=s.createProgram(),m,h,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($s).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($s).join(`
`),h.length>0&&(h+=`
`)):(m=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),h=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dn?"#define TONE_MAPPING":"",t.toneMapping!==Dn?Be.tonemapping_pars_fragment:"",t.toneMapping!==Dn?Zp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,Yp("linearToOutputTexel",t.outputColorSpace),Jp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($s).join(`
`)),o=ul(o),o=ch(o,t),o=hh(o,t),a=ul(a),a=ch(a,t),a=hh(a,t),o=uh(o),a=uh(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===Za?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Za?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let w=b+m+o,v=b+h+a,A=oh(s,s.VERTEX_SHADER,w),T=oh(s,s.FRAGMENT_SHADER,v);s.attachShader(_,A),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(I){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(A)||"",B=s.getShaderInfoLog(T)||"",q=N.trim(),G=z.trim(),K=B.trim(),k=!0,se=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,T);else{let he=lh(s,A,"vertex"),fe=lh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+he+`
`+fe)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(G===""||K==="")&&(se=!1);se&&(I.diagnostics={runnable:k,programLog:q,vertexShader:{log:G,prefix:m},fragmentShader:{log:K,prefix:h}})}s.deleteShader(A),s.deleteShader(T),P=new os(s,_),S=Qp(s,_)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Gp)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wp++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=T,this}function u1(i,e,t,n,s,r,o){let a=new As,c=new dl,l=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,I,N,z){let B=N.fog,q=z.geometry,G=S.isMeshStandardMaterial?N.environment:null,K=(S.isMeshStandardMaterial?t:e).get(S.envMap||G),k=K&&K.mapping===Ws?K.image.height:null,se=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let he=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,fe=he!==void 0?he.length:0,Ie=0;q.morphAttributes.position!==void 0&&(Ie=1),q.morphAttributes.normal!==void 0&&(Ie=2),q.morphAttributes.color!==void 0&&(Ie=3);let Ze,Qe,Ve,Y;if(se){let Ye=gn[se];Ze=Ye.vertexShader,Qe=Ye.fragmentShader}else Ze=S.vertexShader,Qe=S.fragmentShader,c.update(S),Ve=c.getVertexShaderID(S),Y=c.getFragmentShaderID(S);let $=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Pe=z.isInstancedMesh===!0,be=z.isBatchedMesh===!0,He=!!S.map,bt=!!S.matcap,R=!!K,rt=!!S.aoMap,Le=!!S.lightMap,Ce=!!S.bumpMap,_e=!!S.normalMap,ot=!!S.displacementMap,xe=!!S.emissiveMap,Oe=!!S.metalnessMap,vt=!!S.roughnessMap,ft=S.anisotropy>0,E=S.clearcoat>0,x=S.dispersion>0,O=S.iridescence>0,X=S.sheen>0,J=S.transmission>0,W=ft&&!!S.anisotropyMap,Se=E&&!!S.clearcoatMap,ne=E&&!!S.clearcoatNormalMap,ve=E&&!!S.clearcoatRoughnessMap,ye=O&&!!S.iridescenceMap,ee=O&&!!S.iridescenceThicknessMap,ce=X&&!!S.sheenColorMap,Ae=X&&!!S.sheenRoughnessMap,Me=!!S.specularMap,ae=!!S.specularColorMap,Ne=!!S.specularIntensityMap,D=J&&!!S.transmissionMap,te=J&&!!S.thicknessMap,ie=!!S.gradientMap,de=!!S.alphaMap,Q=S.alphaTest>0,Z=!!S.alphaHash,ge=!!S.extensions,De=Dn;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(De=i.toneMapping);let tt={shaderID:se,shaderType:S.type,shaderName:S.name,vertexShader:Ze,fragmentShader:Qe,defines:S.defines,customVertexShaderID:Ve,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:be,batchingColor:be&&z._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&z.instanceColor!==null,instancingMorph:Pe&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:di,alphaToCoverage:!!S.alphaToCoverage,map:He,matcap:bt,envMap:R,envMapMode:R&&K.mapping,envMapCubeUVHeight:k,aoMap:rt,lightMap:Le,bumpMap:Ce,normalMap:_e,displacementMap:f&&ot,emissiveMap:xe,normalMapObjectSpace:_e&&S.normalMapType===Uc,normalMapTangentSpace:_e&&S.normalMapType===Lc,metalnessMap:Oe,roughnessMap:vt,anisotropy:ft,anisotropyMap:W,clearcoat:E,clearcoatMap:Se,clearcoatNormalMap:ne,clearcoatRoughnessMap:ve,dispersion:x,iridescence:O,iridescenceMap:ye,iridescenceThicknessMap:ee,sheen:X,sheenColorMap:ce,sheenRoughnessMap:Ae,specularMap:Me,specularColorMap:ae,specularIntensityMap:Ne,transmission:J,transmissionMap:D,thicknessMap:te,gradientMap:ie,opaque:S.transparent===!1&&S.blending===ci&&S.alphaToCoverage===!1,alphaMap:de,alphaTest:Q,alphaHash:Z,combine:S.combine,mapUv:He&&_(S.map.channel),aoMapUv:rt&&_(S.aoMap.channel),lightMapUv:Le&&_(S.lightMap.channel),bumpMapUv:Ce&&_(S.bumpMap.channel),normalMapUv:_e&&_(S.normalMap.channel),displacementMapUv:ot&&_(S.displacementMap.channel),emissiveMapUv:xe&&_(S.emissiveMap.channel),metalnessMapUv:Oe&&_(S.metalnessMap.channel),roughnessMapUv:vt&&_(S.roughnessMap.channel),anisotropyMapUv:W&&_(S.anisotropyMap.channel),clearcoatMapUv:Se&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ne&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&_(S.sheenRoughnessMap.channel),specularMapUv:Me&&_(S.specularMap.channel),specularColorMapUv:ae&&_(S.specularColorMap.channel),specularIntensityMapUv:Ne&&_(S.specularIntensityMap.channel),transmissionMapUv:D&&_(S.transmissionMap.channel),thicknessMapUv:te&&_(S.thicknessMap.channel),alphaMapUv:de&&_(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(_e||ft),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!q.attributes.uv&&(He||de),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:z.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Ie,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:He&&S.map.isVideoTexture===!0&&We.getTransfer(S.map.colorSpace)===Je,decodeVideoTextureEmissive:xe&&S.emissiveMap.isVideoTexture===!0&&We.getTransfer(S.emissiveMap.colorSpace)===Je,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===gt,flipSided:S.side===St,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ge&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&S.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function h(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(b(M,S),w(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function w(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let M=g[S.type],I;if(M){let N=gn[M];I=Xc.clone(N.uniforms)}else I=S.uniforms;return I}function A(S,M){let I;for(let N=0,z=u.length;N<z;N++){let B=u[N];if(B.cacheKey===M){I=B,++I.usedTimes;break}}return I===void 0&&(I=new c1(i,M,S,r),u.push(I)),I}function T(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function C(S){c.remove(S)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:A,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:P}}function d1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function f1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function fh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ph(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,f,p,g,_,m){let h=i[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=_,h.group=m),e++,h}function a(d,f,p,g,_,m){let h=o(d,f,p,g,_,m);p.transmission>0?n.push(h):p.transparent===!0?s.push(h):t.push(h)}function c(d,f,p,g,_,m){let h=o(d,f,p,g,_,m);p.transmission>0?n.unshift(h):p.transparent===!0?s.unshift(h):t.unshift(h)}function l(d,f){t.length>1&&t.sort(d||f1),n.length>1&&n.sort(f||fh),s.length>1&&s.sort(f||fh)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function p1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ph,i.set(n,[o])):s>=r.length?(o=new ph,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function m1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ge};break;case"SpotLight":t={position:new F,direction:new F,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function g1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function x1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function v1(i){let e=new m1,t=g1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new $e,o=new $e;function a(l){let u=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,h=0,b=0,w=0,v=0,A=0,T=0,C=0;l.sort(x1);for(let S=0,M=l.length;S<M;S++){let I=l[S],N=I.color,z=I.intensity,B=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=N.r*z,d+=N.g*z,f+=N.b*z;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],z);C++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,k=t.get(I);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=I.shadow.matrix,b++}n.directional[p]=G,p++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(N).multiplyScalar(z),G.distance=B,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[_]=G;let K=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,K.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[_]=K.matrix,I.castShadow){let k=t.get(I);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=q,v++}_++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(N).multiplyScalar(z),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=G,m++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let K=I.shadow,k=t.get(I);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,k.shadowCameraNear=K.camera.near,k.shadowCameraFar=K.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=G,g++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(z),G.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[h]=G,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==h||P.numDirectionalShadows!==b||P.numPointShadows!==w||P.numSpotShadows!==v||P.numSpotMaps!==A||P.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=v+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=h,P.numDirectionalShadows=b,P.numPointShadows=w,P.numSpotShadows=v,P.numSpotMaps=A,P.numLightProbes=C,n.version=_1++)}function c(l,u){let d=0,f=0,p=0,g=0,_=0,m=u.matrixWorldInverse;for(let h=0,b=l.length;h<b;h++){let w=l[h];if(w.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(w.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function mh(i){let e=new v1(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function y1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new mh(i),e.set(s,[a])):r>=o.length?(a=new mh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function b1(i,e,t){let n=new Ns,s=new Fe,r=new Fe,o=new at,a=new zr({depthPacking:Dc}),c=new kr,l={},u=t.maxTextureSize,d={[An]:St,[St]:An,[gt]:gt},f=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:M1,fragmentShader:S1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new ht;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ut(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Na;let h=this.type;this.render=function(T,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Pn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=h!==fn&&this.type===fn,B=h===fn&&this.type!==fn;for(let q=0,G=T.length;q<G;q++){let K=T[q],k=K.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let se=k.getFrameExtents();if(s.multiply(se),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/se.x),s.x=r.x*se.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/se.y),s.y=r.y*se.y,k.mapSize.y=r.y)),k.map===null||z===!0||B===!0){let fe=this.type!==fn?{minFilter:Nt,magFilter:Nt}:{};k.map!==null&&k.map.dispose(),k.map=new Ft(s.x,s.y,fe),k.map.texture.name=K.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let he=k.getViewportCount();for(let fe=0;fe<he;fe++){let Ie=k.getViewport(fe);o.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),N.viewport(o),k.updateMatrices(K,fe),n=k.getFrustum(),v(C,P,k.camera,K,this.type)}k.isPointLightShadow!==!0&&this.type===fn&&b(k,P),k.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,I)};function b(T,C){let P=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ft(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,P,f,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,P,p,_,null)}function w(T,C,P,S){let M=null,I=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)M=I;else if(M=P.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=M.uuid,z=C.uuid,B=l[N];B===void 0&&(B={},l[N]=B);let q=B[z];q===void 0&&(q=M.clone(),B[z]=q,C.addEventListener("dispose",A)),M=q}if(M.visible=C.visible,M.wireframe=C.wireframe,S===fn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:d[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=i.properties.get(M);N.light=P}return M}function v(T,C,P,S,M){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===fn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let z=e.update(T),B=T.material;if(Array.isArray(B)){let q=z.groups;for(let G=0,K=q.length;G<K;G++){let k=q[G],se=B[k.materialIndex];if(se&&se.visible){let he=w(T,se,S,M);T.onBeforeShadow(i,T,C,P,z,he,k),i.renderBufferDirect(P,null,z,he,T,k),T.onAfterShadow(i,T,C,P,z,he,k)}}}else if(B.visible){let q=w(T,B,S,M);T.onBeforeShadow(i,T,C,P,z,q,null),i.renderBufferDirect(P,null,z,q,T,null),T.onAfterShadow(i,T,C,P,z,q,null)}}let N=T.children;for(let z=0,B=N.length;z<B;z++)v(N[z],C,P,S,M)}function A(T){T.target.removeEventListener("dispose",A);for(let P in l){let S=l[P],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}function T1(i,e){function t(){let D=!1,te=new at,ie=null,de=new at(0,0,0,0);return{setMask:function(Q){ie!==Q&&!D&&(i.colorMask(Q,Q,Q,Q),ie=Q)},setLocked:function(Q){D=Q},setClear:function(Q,Z,ge,De,tt){tt===!0&&(Q*=De,Z*=De,ge*=De),te.set(Q,Z,ge,De),de.equals(te)===!1&&(i.clearColor(Q,Z,ge,De),de.copy(te))},reset:function(){D=!1,ie=null,de.set(-1,0,0,0)}}}function n(){let D=!1,te=!1,ie=null,de=null,Q=null;return{setReversed:function(Z){if(te!==Z){let ge=e.get("EXT_clip_control");Z?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),te=Z;let De=Q;Q=null,this.setClear(De)}},getReversed:function(){return te},setTest:function(Z){Z?$(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(Z){ie!==Z&&!D&&(i.depthMask(Z),ie=Z)},setFunc:function(Z){if(te&&(Z=w1[Z]),de!==Z){switch(Z){case Kr:i.depthFunc(i.NEVER);break;case Qr:i.depthFunc(i.ALWAYS);break;case jr:i.depthFunc(i.LESS);break;case hi:i.depthFunc(i.LEQUAL);break;case eo:i.depthFunc(i.EQUAL);break;case to:i.depthFunc(i.GEQUAL);break;case no:i.depthFunc(i.GREATER);break;case io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=Z}},setLocked:function(Z){D=Z},setClear:function(Z){Q!==Z&&(te&&(Z=1-Z),i.clearDepth(Z),Q=Z)},reset:function(){D=!1,ie=null,de=null,Q=null,te=!1}}}function s(){let D=!1,te=null,ie=null,de=null,Q=null,Z=null,ge=null,De=null,tt=null;return{setTest:function(Ye){D||(Ye?$(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(Ye){te!==Ye&&!D&&(i.stencilMask(Ye),te=Ye)},setFunc:function(Ye,yn,ln){(ie!==Ye||de!==yn||Q!==ln)&&(i.stencilFunc(Ye,yn,ln),ie=Ye,de=yn,Q=ln)},setOp:function(Ye,yn,ln){(Z!==Ye||ge!==yn||De!==ln)&&(i.stencilOp(Ye,yn,ln),Z=Ye,ge=yn,De=ln)},setLocked:function(Ye){D=Ye},setClear:function(Ye){tt!==Ye&&(i.clearStencil(Ye),tt=Ye)},reset:function(){D=!1,te=null,ie=null,de=null,Q=null,Z=null,ge=null,De=null,tt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,h=null,b=null,w=null,v=null,A=null,T=null,C=new Ge(0,0,0),P=0,S=!1,M=null,I=null,N=null,z=null,B=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=K>=1):k.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=K>=2);let se=null,he={},fe=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),Ze=new at().fromArray(fe),Qe=new at().fromArray(Ie);function Ve(D,te,ie,de){let Q=new Uint8Array(4),Z=i.createTexture();i.bindTexture(D,Z),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<ie;ge++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(te+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return Z}let Y={};Y[i.TEXTURE_2D]=Ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(hi),Ce(!1),_e(Ua),$(i.CULL_FACE),rt(Pn);function $(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function pe(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Pe(D,te){return d[D]!==te?(i.bindFramebuffer(D,te),d[D]=te,D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=te),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=te),!0):!1}function be(D,te){let ie=p,de=!1;if(D){ie=f.get(te),ie===void 0&&(ie=[],f.set(te,ie));let Q=D.textures;if(ie.length!==Q.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,ge=Q.length;Z<ge;Z++)ie[Z]=i.COLOR_ATTACHMENT0+Z;ie.length=Q.length,de=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,de=!0);de&&i.drawBuffers(ie)}function He(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let bt={[Xn]:i.FUNC_ADD,[sc]:i.FUNC_SUBTRACT,[rc]:i.FUNC_REVERSE_SUBTRACT};bt[oc]=i.MIN,bt[ac]=i.MAX;let R={[lc]:i.ZERO,[cc]:i.ONE,[hc]:i.SRC_COLOR,[Cr]:i.SRC_ALPHA,[gc]:i.SRC_ALPHA_SATURATE,[pc]:i.DST_COLOR,[dc]:i.DST_ALPHA,[uc]:i.ONE_MINUS_SRC_COLOR,[Rr]:i.ONE_MINUS_SRC_ALPHA,[mc]:i.ONE_MINUS_DST_COLOR,[fc]:i.ONE_MINUS_DST_ALPHA,[_c]:i.CONSTANT_COLOR,[xc]:i.ONE_MINUS_CONSTANT_COLOR,[vc]:i.CONSTANT_ALPHA,[yc]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(D,te,ie,de,Q,Z,ge,De,tt,Ye){if(D===Pn){_===!0&&(pe(i.BLEND),_=!1);return}if(_===!1&&($(i.BLEND),_=!0),D!==ic){if(D!==m||Ye!==S){if((h!==Xn||v!==Xn)&&(i.blendEquation(i.FUNC_ADD),h=Xn,v=Xn),Ye)switch(D){case ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gs:i.blendFunc(i.ONE,i.ONE);break;case Fa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oa:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,w=null,A=null,T=null,C.set(0,0,0),P=0,m=D,S=Ye}return}Q=Q||te,Z=Z||ie,ge=ge||de,(te!==h||Q!==v)&&(i.blendEquationSeparate(bt[te],bt[Q]),h=te,v=Q),(ie!==b||de!==w||Z!==A||ge!==T)&&(i.blendFuncSeparate(R[ie],R[de],R[Z],R[ge]),b=ie,w=de,A=Z,T=ge),(De.equals(C)===!1||tt!==P)&&(i.blendColor(De.r,De.g,De.b,tt),C.copy(De),P=tt),m=D,S=!1}function Le(D,te){D.side===gt?pe(i.CULL_FACE):$(i.CULL_FACE);let ie=D.side===St;te&&(ie=!ie),Ce(ie),D.blending===ci&&D.transparent===!1?rt(Pn):rt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let de=D.stencilWrite;a.setTest(de),de&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),xe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function _e(D){D!==ec?($(i.CULL_FACE),D!==I&&(D===Ua?i.cullFace(i.BACK):D===tc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),I=D}function ot(D){D!==N&&(G&&i.lineWidth(D),N=D)}function xe(D,te,ie){D?($(i.POLYGON_OFFSET_FILL),(z!==te||B!==ie)&&(i.polygonOffset(te,ie),z=te,B=ie)):pe(i.POLYGON_OFFSET_FILL)}function Oe(D){D?$(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function vt(D){D===void 0&&(D=i.TEXTURE0+q-1),se!==D&&(i.activeTexture(D),se=D)}function ft(D,te,ie){ie===void 0&&(se===null?ie=i.TEXTURE0+q-1:ie=se);let de=he[ie];de===void 0&&(de={type:void 0,texture:void 0},he[ie]=de),(de.type!==D||de.texture!==te)&&(se!==ie&&(i.activeTexture(ie),se=ie),i.bindTexture(D,te||Y[D]),de.type=D,de.texture=te)}function E(){let D=he[se];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(D){Ze.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Ze.copy(D))}function Ae(D){Qe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Qe.copy(D))}function Me(D,te){let ie=l.get(te);ie===void 0&&(ie=new WeakMap,l.set(te,ie));let de=ie.get(D);de===void 0&&(de=i.getUniformBlockIndex(te,D.name),ie.set(D,de))}function ae(D,te){let de=l.get(te).get(D);c.get(te)!==de&&(i.uniformBlockBinding(te,de,D.__bindingPointIndex),c.set(te,de))}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},se=null,he={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,h=null,b=null,w=null,v=null,A=null,T=null,C=new Ge(0,0,0),P=0,S=!1,M=null,I=null,N=null,z=null,B=null,Ze.set(0,0,i.canvas.width,i.canvas.height),Qe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:pe,bindFramebuffer:Pe,drawBuffers:be,useProgram:He,setBlending:rt,setMaterial:Le,setFlipSided:Ce,setCullFace:_e,setLineWidth:ot,setPolygonOffset:xe,setScissorTest:Oe,activeTexture:vt,bindTexture:ft,unbindTexture:E,compressedTexImage2D:x,compressedTexImage3D:O,texImage2D:ye,texImage3D:ee,updateUBOMapping:Me,uniformBlockBinding:ae,texStorage2D:ne,texStorage3D:ve,texSubImage2D:X,texSubImage3D:J,compressedTexSubImage2D:W,compressedTexSubImage3D:Se,scissor:ce,viewport:Ae,reset:Ne}}function E1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return p?new OffscreenCanvas(E,x):qi("canvas")}function _(E,x,O){let X=1,J=ft(E);if((J.width>O||J.height>O)&&(X=O/Math.max(J.width,J.height)),X<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let W=Math.floor(X*J.width),Se=Math.floor(X*J.height);d===void 0&&(d=g(W,Se));let ne=x?g(W,Se):d;return ne.width=W,ne.height=Se,ne.getContext("2d").drawImage(E,0,0,W,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+W+"x"+Se+")."),ne}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function m(E){return E.generateMipmaps}function h(E){i.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(E,x,O,X,J=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let W=x;if(x===i.RED&&(O===i.FLOAT&&(W=i.R32F),O===i.HALF_FLOAT&&(W=i.R16F),O===i.UNSIGNED_BYTE&&(W=i.R8)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.R8UI),O===i.UNSIGNED_SHORT&&(W=i.R16UI),O===i.UNSIGNED_INT&&(W=i.R32UI),O===i.BYTE&&(W=i.R8I),O===i.SHORT&&(W=i.R16I),O===i.INT&&(W=i.R32I)),x===i.RG&&(O===i.FLOAT&&(W=i.RG32F),O===i.HALF_FLOAT&&(W=i.RG16F),O===i.UNSIGNED_BYTE&&(W=i.RG8)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RG8UI),O===i.UNSIGNED_SHORT&&(W=i.RG16UI),O===i.UNSIGNED_INT&&(W=i.RG32UI),O===i.BYTE&&(W=i.RG8I),O===i.SHORT&&(W=i.RG16I),O===i.INT&&(W=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RGB8UI),O===i.UNSIGNED_SHORT&&(W=i.RGB16UI),O===i.UNSIGNED_INT&&(W=i.RGB32UI),O===i.BYTE&&(W=i.RGB8I),O===i.SHORT&&(W=i.RGB16I),O===i.INT&&(W=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),O===i.UNSIGNED_INT&&(W=i.RGBA32UI),O===i.BYTE&&(W=i.RGBA8I),O===i.SHORT&&(W=i.RGBA16I),O===i.INT&&(W=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),x===i.RGBA){let Se=J?bs:We.getTransfer(X);O===i.FLOAT&&(W=i.RGBA32F),O===i.HALF_FLOAT&&(W=i.RGBA16F),O===i.UNSIGNED_BYTE&&(W=Se===Je?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function v(E,x){let O;return E?x===null||x===Kn||x===es?O=i.DEPTH24_STENCIL8:x===on?O=i.DEPTH32F_STENCIL8:x===$n&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Kn||x===es?O=i.DEPTH_COMPONENT24:x===on?O=i.DEPTH_COMPONENT32F:x===$n&&(O=i.DEPTH_COMPONENT16),O}function A(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Nt&&E.minFilter!==Wt?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function T(E){let x=E.target;x.removeEventListener("dispose",T),P(x),x.isVideoTexture&&u.delete(x)}function C(E){let x=E.target;x.removeEventListener("dispose",C),M(x)}function P(E){let x=n.get(E);if(x.__webglInit===void 0)return;let O=E.source,X=f.get(O);if(X){let J=X[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(E),Object.keys(X).length===0&&f.delete(O)}n.remove(E)}function S(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let O=E.source,X=f.get(O);delete X[x.__cacheKey],o.memory.textures--}function M(E){let x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(x.__webglFramebuffer[X]))for(let J=0;J<x.__webglFramebuffer[X].length;J++)i.deleteFramebuffer(x.__webglFramebuffer[X][J]);else i.deleteFramebuffer(x.__webglFramebuffer[X]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[X])}else{if(Array.isArray(x.__webglFramebuffer))for(let X=0;X<x.__webglFramebuffer.length;X++)i.deleteFramebuffer(x.__webglFramebuffer[X]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let X=0;X<x.__webglColorRenderbuffer.length;X++)x.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[X]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let O=E.textures;for(let X=0,J=O.length;X<J;X++){let W=n.get(O[X]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(O[X])}n.remove(E)}let I=0;function N(){I=0}function z(){let E=I;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),I+=1,E}function B(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function q(E,x){let O=n.get(E);if(E.isVideoTexture&&Oe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let X=E.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,E,x);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function G(E,x){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){Y(O,E,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function K(E,x){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){Y(O,E,x);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function k(E,x){let O=n.get(E);if(E.version>0&&O.__version!==E.version){$(O,E,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let se={[ui]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Ir]:i.MIRRORED_REPEAT},he={[Nt]:i.NEAREST,[Ic]:i.NEAREST_MIPMAP_NEAREST,[Xs]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[oo]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},fe={[Nc]:i.NEVER,[Vc]:i.ALWAYS,[Fc]:i.LESS,[Ya]:i.LEQUAL,[Oc]:i.EQUAL,[kc]:i.GEQUAL,[Bc]:i.GREATER,[zc]:i.NOTEQUAL};function Ie(E,x){if(x.type===on&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Wt||x.magFilter===oo||x.magFilter===Xs||x.magFilter===Jn||x.minFilter===Wt||x.minFilter===oo||x.minFilter===Xs||x.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,se[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,se[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,se[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,he[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,he[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,fe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Nt||x.minFilter!==Xs&&x.minFilter!==Jn||x.type===on&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ze(E,x){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",T));let X=x.source,J=f.get(X);J===void 0&&(J={},f.set(X,J));let W=B(x);if(W!==E.__cacheKey){J[W]===void 0&&(J[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),J[W].usedTimes++;let Se=J[E.__cacheKey];Se!==void 0&&(J[E.__cacheKey].usedTimes--,Se.usedTimes===0&&S(x)),E.__cacheKey=W,E.__webglTexture=J[W].texture}return O}function Qe(E,x,O){return Math.floor(Math.floor(E/O)/x)}function Ve(E,x,O,X){let W=E.updateRanges;if(W.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,X,x.data);else{W.sort((ee,ce)=>ee.start-ce.start);let Se=0;for(let ee=1;ee<W.length;ee++){let ce=W[Se],Ae=W[ee],Me=ce.start+ce.count,ae=Qe(Ae.start,x.width,4),Ne=Qe(ce.start,x.width,4);Ae.start<=Me+1&&ae===Ne&&Qe(Ae.start+Ae.count-1,x.width,4)===ae?ce.count=Math.max(ce.count,Ae.start+Ae.count-ce.start):(++Se,W[Se]=Ae)}W.length=Se+1;let ne=i.getParameter(i.UNPACK_ROW_LENGTH),ve=i.getParameter(i.UNPACK_SKIP_PIXELS),ye=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ee=0,ce=W.length;ee<ce;ee++){let Ae=W[ee],Me=Math.floor(Ae.start/4),ae=Math.ceil(Ae.count/4),Ne=Me%x.width,D=Math.floor(Me/x.width),te=ae,ie=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,Ne,D,te,ie,O,X,x.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ne),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function Y(E,x,O){let X=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(X=i.TEXTURE_3D);let J=Ze(E,x),W=x.source;t.bindTexture(X,E.__webglTexture,i.TEXTURE0+O);let Se=n.get(W);if(W.version!==Se.__version||J===!0){t.activeTexture(i.TEXTURE0+O);let ne=We.getPrimaries(We.workingColorSpace),ve=x.colorSpace===Ln?null:We.getPrimaries(x.colorSpace),ye=x.colorSpace===Ln||ne===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let ee=_(x.image,!1,s.maxTextureSize);ee=vt(x,ee);let ce=r.convert(x.format,x.colorSpace),Ae=r.convert(x.type),Me=w(x.internalFormat,ce,Ae,x.colorSpace,x.isVideoTexture);Ie(X,x);let ae,Ne=x.mipmaps,D=x.isVideoTexture!==!0,te=Se.__version===void 0||J===!0,ie=W.dataReady,de=A(x,ee);if(x.isDepthTexture)Me=v(x.format===ts,x.type),te&&(D?t.texStorage2D(i.TEXTURE_2D,1,Me,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,Me,ee.width,ee.height,0,ce,Ae,null));else if(x.isDataTexture)if(Ne.length>0){D&&te&&t.texStorage2D(i.TEXTURE_2D,de,Me,Ne[0].width,Ne[0].height);for(let Q=0,Z=Ne.length;Q<Z;Q++)ae=Ne[Q],D?ie&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,ae.width,ae.height,ce,Ae,ae.data):t.texImage2D(i.TEXTURE_2D,Q,Me,ae.width,ae.height,0,ce,Ae,ae.data);x.generateMipmaps=!1}else D?(te&&t.texStorage2D(i.TEXTURE_2D,de,Me,ee.width,ee.height),ie&&Ve(x,ee,ce,Ae)):t.texImage2D(i.TEXTURE_2D,0,Me,ee.width,ee.height,0,ce,Ae,ee.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){D&&te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,Me,Ne[0].width,Ne[0].height,ee.depth);for(let Q=0,Z=Ne.length;Q<Z;Q++)if(ae=Ne[Q],x.format!==Kt)if(ce!==null)if(D){if(ie)if(x.layerUpdates.size>0){let ge=el(ae.width,ae.height,x.format,x.type);for(let De of x.layerUpdates){let tt=ae.data.subarray(De*ge/ae.data.BYTES_PER_ELEMENT,(De+1)*ge/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,De,ae.width,ae.height,1,ce,tt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ae.width,ae.height,ee.depth,ce,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Me,ae.width,ae.height,ee.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ae.width,ae.height,ee.depth,ce,Ae,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,Me,ae.width,ae.height,ee.depth,0,ce,Ae,ae.data)}else{D&&te&&t.texStorage2D(i.TEXTURE_2D,de,Me,Ne[0].width,Ne[0].height);for(let Q=0,Z=Ne.length;Q<Z;Q++)ae=Ne[Q],x.format!==Kt?ce!==null?D?ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,ae.width,ae.height,ce,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,Me,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ie&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,ae.width,ae.height,ce,Ae,ae.data):t.texImage2D(i.TEXTURE_2D,Q,Me,ae.width,ae.height,0,ce,Ae,ae.data)}else if(x.isDataArrayTexture)if(D){if(te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,Me,ee.width,ee.height,ee.depth),ie)if(x.layerUpdates.size>0){let Q=el(ee.width,ee.height,x.format,x.type);for(let Z of x.layerUpdates){let ge=ee.data.subarray(Z*Q/ee.data.BYTES_PER_ELEMENT,(Z+1)*Q/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,ee.width,ee.height,1,ce,Ae,ge)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ce,Ae,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Me,ee.width,ee.height,ee.depth,0,ce,Ae,ee.data);else if(x.isData3DTexture)D?(te&&t.texStorage3D(i.TEXTURE_3D,de,Me,ee.width,ee.height,ee.depth),ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ce,Ae,ee.data)):t.texImage3D(i.TEXTURE_3D,0,Me,ee.width,ee.height,ee.depth,0,ce,Ae,ee.data);else if(x.isFramebufferTexture){if(te)if(D)t.texStorage2D(i.TEXTURE_2D,de,Me,ee.width,ee.height);else{let Q=ee.width,Z=ee.height;for(let ge=0;ge<de;ge++)t.texImage2D(i.TEXTURE_2D,ge,Me,Q,Z,0,ce,Ae,null),Q>>=1,Z>>=1}}else if(Ne.length>0){if(D&&te){let Q=ft(Ne[0]);t.texStorage2D(i.TEXTURE_2D,de,Me,Q.width,Q.height)}for(let Q=0,Z=Ne.length;Q<Z;Q++)ae=Ne[Q],D?ie&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,ce,Ae,ae):t.texImage2D(i.TEXTURE_2D,Q,Me,ce,Ae,ae);x.generateMipmaps=!1}else if(D){if(te){let Q=ft(ee);t.texStorage2D(i.TEXTURE_2D,de,Me,Q.width,Q.height)}ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Ae,ee)}else t.texImage2D(i.TEXTURE_2D,0,Me,ce,Ae,ee);m(x)&&h(X),Se.__version=W.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function $(E,x,O){if(x.image.length!==6)return;let X=Ze(E,x),J=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+O);let W=n.get(J);if(J.version!==W.__version||X===!0){t.activeTexture(i.TEXTURE0+O);let Se=We.getPrimaries(We.workingColorSpace),ne=x.colorSpace===Ln?null:We.getPrimaries(x.colorSpace),ve=x.colorSpace===Ln||Se===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let ye=x.isCompressedTexture||x.image[0].isCompressedTexture,ee=x.image[0]&&x.image[0].isDataTexture,ce=[];for(let Z=0;Z<6;Z++)!ye&&!ee?ce[Z]=_(x.image[Z],!0,s.maxCubemapSize):ce[Z]=ee?x.image[Z].image:x.image[Z],ce[Z]=vt(x,ce[Z]);let Ae=ce[0],Me=r.convert(x.format,x.colorSpace),ae=r.convert(x.type),Ne=w(x.internalFormat,Me,ae,x.colorSpace),D=x.isVideoTexture!==!0,te=W.__version===void 0||X===!0,ie=J.dataReady,de=A(x,Ae);Ie(i.TEXTURE_CUBE_MAP,x);let Q;if(ye){D&&te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,de,Ne,Ae.width,Ae.height);for(let Z=0;Z<6;Z++){Q=ce[Z].mipmaps;for(let ge=0;ge<Q.length;ge++){let De=Q[ge];x.format!==Kt?Me!==null?D?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,0,0,De.width,De.height,Me,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,Ne,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,0,0,De.width,De.height,Me,ae,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,Ne,De.width,De.height,0,Me,ae,De.data)}}}else{if(Q=x.mipmaps,D&&te){Q.length>0&&de++;let Z=ft(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,de,Ne,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ee){D?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ce[Z].width,ce[Z].height,Me,ae,ce[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ne,ce[Z].width,ce[Z].height,0,Me,ae,ce[Z].data);for(let ge=0;ge<Q.length;ge++){let tt=Q[ge].image[Z].image;D?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,0,0,tt.width,tt.height,Me,ae,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,Ne,tt.width,tt.height,0,Me,ae,tt.data)}}else{D?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Me,ae,ce[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ne,Me,ae,ce[Z]);for(let ge=0;ge<Q.length;ge++){let De=Q[ge];D?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,0,0,Me,ae,De.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,Ne,Me,ae,De.image[Z])}}}m(x)&&h(i.TEXTURE_CUBE_MAP),W.__version=J.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function pe(E,x,O,X,J,W){let Se=r.convert(O.format,O.colorSpace),ne=r.convert(O.type),ve=w(O.internalFormat,Se,ne,O.colorSpace),ye=n.get(x),ee=n.get(O);if(ee.__renderTarget=x,!ye.__hasExternalTextures){let ce=Math.max(1,x.width>>W),Ae=Math.max(1,x.height>>W);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,W,ve,ce,Ae,x.depth,0,Se,ne,null):t.texImage2D(J,W,ve,ce,Ae,0,Se,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),xe(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,J,ee.__webglTexture,0,ot(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,J,ee.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(E,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let X=x.depthTexture,J=X&&X.isDepthTexture?X.type:null,W=v(x.stencilBuffer,J),Se=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=ot(x);xe(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,W,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,W,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,W,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,E)}else{let X=x.textures;for(let J=0;J<X.length;J++){let W=X[J],Se=r.convert(W.format,W.colorSpace),ne=r.convert(W.type),ve=w(W.internalFormat,Se,ne,W.colorSpace),ye=ot(x);O&&xe(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,ve,x.width,x.height):xe(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,ve,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ve,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(x.depthTexture);X.__renderTarget=x,(!X.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),q(x.depthTexture,0);let J=X.__webglTexture,W=ot(x);if(x.depthTexture.format===Wi)xe(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(x.depthTexture.format===ts)xe(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function He(E){let x=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let X=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),X){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,X.removeEventListener("dispose",J)};X.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=X}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let X=E.texture.mipmaps;X&&X.length>0?be(x.__webglFramebuffer[0],E):be(x.__webglFramebuffer,E)}else if(O){x.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[X]),x.__webglDepthbuffer[X]===void 0)x.__webglDepthbuffer[X]=i.createRenderbuffer(),Pe(x.__webglDepthbuffer[X],E,!1);else{let J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,W)}}else{let X=E.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Pe(x.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,W)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(E,x,O){let X=n.get(E);x!==void 0&&pe(X.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&He(E)}function R(E){let x=E.texture,O=n.get(E),X=n.get(x);E.addEventListener("dispose",C);let J=E.textures,W=E.isWebGLCubeRenderTarget===!0,Se=J.length>1;if(Se||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=x.version,o.memory.textures++),W){O.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[ne]=[];for(let ve=0;ve<x.mipmaps.length;ve++)O.__webglFramebuffer[ne][ve]=i.createFramebuffer()}else O.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let ne=0;ne<x.mipmaps.length;ne++)O.__webglFramebuffer[ne]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ne=0,ve=J.length;ne<ve;ne++){let ye=n.get(J[ne]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&xe(E)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ne=0;ne<J.length;ne++){let ve=J[ne];O.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ne]);let ye=r.convert(ve.format,ve.colorSpace),ee=r.convert(ve.type),ce=w(ve.internalFormat,ye,ee,ve.colorSpace,E.isXRRenderTarget===!0),Ae=ot(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,ce,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,O.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,x);for(let ne=0;ne<6;ne++)if(x.mipmaps&&x.mipmaps.length>0)for(let ve=0;ve<x.mipmaps.length;ve++)pe(O.__webglFramebuffer[ne][ve],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ve);else pe(O.__webglFramebuffer[ne],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);m(x)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ne=0,ve=J.length;ne<ve;ne++){let ye=J[ne],ee=n.get(ye),ce=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ce=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,ee.__webglTexture),Ie(ce,ye),pe(O.__webglFramebuffer,E,ye,i.COLOR_ATTACHMENT0+ne,ce,0),m(ye)&&h(ce)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ne=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,X.__webglTexture),Ie(ne,x),x.mipmaps&&x.mipmaps.length>0)for(let ve=0;ve<x.mipmaps.length;ve++)pe(O.__webglFramebuffer[ve],E,x,i.COLOR_ATTACHMENT0,ne,ve);else pe(O.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,ne,0);m(x)&&h(ne),t.unbindTexture()}E.depthBuffer&&He(E)}function rt(E){let x=E.textures;for(let O=0,X=x.length;O<X;O++){let J=x[O];if(m(J)){let W=b(E),Se=n.get(J).__webglTexture;t.bindTexture(W,Se),h(W),t.unbindTexture()}}}let Le=[],Ce=[];function _e(E){if(E.samples>0){if(xe(E)===!1){let x=E.textures,O=E.width,X=E.height,J=i.COLOR_BUFFER_BIT,W=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(E),ne=x.length>1;if(ne)for(let ye=0;ye<x.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let ve=E.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ye=0;ye<x.length;ye++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[ye]);let ee=n.get(x[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,O,X,0,0,O,X,J,i.NEAREST),c===!0&&(Le.length=0,Ce.length=0,Le.push(i.COLOR_ATTACHMENT0+ye),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Le.push(W),Ce.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ce)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let ye=0;ye<x.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Se.__webglColorRenderbuffer[ye]);let ee=n.get(x[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ot(E){return Math.min(s.maxSamples,E.samples)}function xe(E){let x=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Oe(E){let x=o.render.frame;u.get(E)!==x&&(u.set(E,x),E.update())}function vt(E,x){let O=E.colorSpace,X=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==di&&O!==Ln&&(We.getTransfer(O)===Je?(X!==Kt||J!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function ft(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=k,this.rebindTextures=bt,this.setupRenderTarget=R,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=xe}function A1(i,e){function t(n,s=Ln){let r,o=We.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===co)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ha)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ga)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ka)return i.BYTE;if(n===Va)return i.SHORT;if(n===$n)return i.UNSIGNED_SHORT;if(n===ao)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===ji)return i.HALF_FLOAT;if(n===Wa)return i.ALPHA;if(n===Xa)return i.RGB;if(n===Kt)return i.RGBA;if(n===Wi)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===xi)return i.RED;if(n===ns)return i.RED_INTEGER;if(n===qa)return i.RG;if(n===ho)return i.RG_INTEGER;if(n===uo)return i.RGBA_INTEGER;if(n===qs||n===Ys||n===Zs||n===Js)if(o===Je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ys)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fo||n===po||n===mo||n===go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_o||n===xo||n===vo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_o||n===xo)return o===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yo||n===Mo||n===So||n===bo||n===wo||n===To||n===Eo||n===Ao||n===Co||n===Ro||n===Io||n===Po||n===Do||n===Lo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===So)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===To)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Eo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ao)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Co)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ro)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Io)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Po)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Do)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===No||n===Fo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Uo)return o===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oo||n===Bo||n===zo||n===ko)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function P1(i,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Ka(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,b,w,v){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),d(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h)):h.isMeshStandardMaterial?(r(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,v)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),_(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?c(m,h,b,w):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===St&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===St&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let b=e.get(h),w=b.envMap,v=b.envMapRotation;w&&(m.envMap.value=w,Mi.copy(v),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),m.envMapRotation.value.setFromMatrix4(I1.makeRotationFromEuler(Mi)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,b,w){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*b,m.scale.value=w*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,b){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===St&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){let b=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D1(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,w){let v=w.program;n.uniformBlockBinding(b,v)}function l(b,w){let v=s[b.id];v===void 0&&(g(b),v=u(b),s[b.id]=v,b.addEventListener("dispose",m));let A=w.program;n.updateUBOMapping(b,A);let T=e.render.frame;r[b.id]!==T&&(f(b),r[b.id]=T)}function u(b){let w=d();b.__bindingPointIndex=w;let v=i.createBuffer(),A=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,v),v}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let w=s[b.id],v=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,C=v.length;T<C;T++){let P=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,M=P.length;S<M;S++){let I=P[S];if(p(I,T,S,A)===!0){let N=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],B=0;for(let q=0;q<z.length;q++){let G=z[q],K=_(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,N+B,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,B),B+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,w,v,A){let T=b.value,C=w+"_"+v;if(A[C]===void 0)return typeof T=="number"||typeof T=="boolean"?A[C]=T:A[C]=T.clone(),!0;{let P=A[C];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return A[C]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(b){let w=b.uniforms,v=0,A=16;for(let C=0,P=w.length;C<P;C++){let S=Array.isArray(w[C])?w[C]:[w[C]];for(let M=0,I=S.length;M<I;M++){let N=S[M],z=Array.isArray(N.value)?N.value:[N.value];for(let B=0,q=z.length;B<q;B++){let G=z[B],K=_(G),k=v%A,se=k%K.boundary,he=k+se;v+=se,he!==0&&A-he<K.storage&&(v+=A-he),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=K.storage}}}let T=v%A;return T>0&&(v+=A-T),b.__size=v,b.__cache={},this}function _(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function m(b){let w=b.target;w.removeEventListener("dispose",m);let v=o.indexOf(w.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function h(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:h}}var r0,o0,a0,l0,c0,h0,u0,d0,f0,p0,m0,g0,_0,x0,v0,y0,M0,S0,b0,w0,T0,E0,A0,C0,R0,I0,P0,D0,L0,U0,N0,F0,O0,B0,z0,k0,V0,H0,G0,W0,X0,q0,Y0,Z0,J0,$0,K0,Q0,j0,ed,td,nd,id,sd,rd,od,ad,ld,cd,hd,ud,dd,fd,pd,md,gd,_d,xd,vd,yd,Md,Sd,bd,wd,Td,Ed,Ad,Cd,Rd,Id,Pd,Dd,Ld,Ud,Nd,Fd,Od,Bd,zd,kd,Vd,Hd,Gd,Wd,Xd,qd,Yd,Zd,Jd,$d,Kd,Qd,jd,ef,tf,nf,sf,rf,of,af,lf,cf,hf,uf,df,ff,pf,mf,gf,_f,xf,vf,yf,Mf,Sf,bf,wf,Tf,Ef,Af,Cf,Rf,If,Pf,Df,Lf,Uf,Nf,Ff,Of,Bf,Be,oe,gn,Vo,yi,zf,rs,Yc,bi,nl,Zc,il,sl,rl,ol,Si,ss,Jc,qf,Wo,_h,jc,xh,vh,yh,eh,th,nh,ih,sh,ll,cl,hl,al,os,Gp,Wp,ah,Go,jp,e1,n1,h1,dl,fl,_1,M1,S1,w1,C1,R1,pl,ml,Mi,I1,Xo,Un=wt(()=>{tl();tl();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */r0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o0=`#ifdef USE_ALPHAHASH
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
#endif`,a0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f0=`#ifdef USE_BATCHING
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
#endif`,p0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x0=`#ifdef USE_IRIDESCENCE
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
#endif`,v0=`#ifdef USE_BUMPMAP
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,C0=`#define PI 3.141592653589793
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
} // validated`,R0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,I0=`vec3 transformedNormal = objectNormal;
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
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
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
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ed=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nd=`PhysicalMaterial material;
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
#endif`,id=`struct PhysicalMaterial {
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
}`,sd=`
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
#endif`,rd=`#if defined( RE_IndirectDiffuse )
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
#endif`,od=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ad=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ld=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ud=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pd=`#if defined( USE_POINTS_UV )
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
#endif`,md=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_d=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yd=`#ifdef USE_MORPHTARGETS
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
#endif`,Md=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Td=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ed=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ad=`#ifdef USE_NORMALMAP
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
#endif`,Cd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Id=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ld=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ud=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Od=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Vd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gd=`float getShadowMask() {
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
}`,Wd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xd=`#ifdef USE_SKINNING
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
#endif`,qd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yd=`#ifdef USE_SKINNING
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
#endif`,Zd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$d=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qd=`#ifdef USE_TRANSMISSION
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
#endif`,jd=`#ifdef USE_TRANSMISSION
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
#endif`,ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,of=`uniform sampler2D t2D;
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
}`,af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uf=`#include <common>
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
}`,df=`#if DEPTH_PACKING == 3200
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
}`,ff=`#define DISTANCE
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
}`,pf=`#define DISTANCE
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
}`,mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_f=`uniform float scale;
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
}`,xf=`uniform vec3 diffuse;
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
}`,vf=`#include <common>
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
}`,yf=`uniform vec3 diffuse;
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
}`,Mf=`#define LAMBERT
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
}`,Sf=`#define LAMBERT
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
}`,bf=`#define MATCAP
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
}`,wf=`#define MATCAP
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
}`,Tf=`#define NORMAL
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
}`,Ef=`#define NORMAL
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
}`,Af=`#define PHONG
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
}`,Cf=`#define PHONG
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
}`,Rf=`#define STANDARD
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
}`,If=`#define STANDARD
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
}`,Pf=`#define TOON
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
}`,Df=`#define TOON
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
}`,Lf=`uniform float size;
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
}`,Uf=`uniform vec3 diffuse;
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
}`,Nf=`#include <common>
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
}`,Ff=`uniform vec3 color;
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
}`,Of=`uniform float rotation;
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
}`,Bf=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:r0,alphahash_pars_fragment:o0,alphamap_fragment:a0,alphamap_pars_fragment:l0,alphatest_fragment:c0,alphatest_pars_fragment:h0,aomap_fragment:u0,aomap_pars_fragment:d0,batching_pars_vertex:f0,batching_vertex:p0,begin_vertex:m0,beginnormal_vertex:g0,bsdfs:_0,iridescence_fragment:x0,bumpmap_pars_fragment:v0,clipping_planes_fragment:y0,clipping_planes_pars_fragment:M0,clipping_planes_pars_vertex:S0,clipping_planes_vertex:b0,color_fragment:w0,color_pars_fragment:T0,color_pars_vertex:E0,color_vertex:A0,common:C0,cube_uv_reflection_fragment:R0,defaultnormal_vertex:I0,displacementmap_pars_vertex:P0,displacementmap_vertex:D0,emissivemap_fragment:L0,emissivemap_pars_fragment:U0,colorspace_fragment:N0,colorspace_pars_fragment:F0,envmap_fragment:O0,envmap_common_pars_fragment:B0,envmap_pars_fragment:z0,envmap_pars_vertex:k0,envmap_physical_pars_fragment:K0,envmap_vertex:V0,fog_vertex:H0,fog_pars_vertex:G0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:J0,lights_pars_begin:$0,lights_toon_fragment:Q0,lights_toon_pars_fragment:j0,lights_phong_fragment:ed,lights_phong_pars_fragment:td,lights_physical_fragment:nd,lights_physical_pars_fragment:id,lights_fragment_begin:sd,lights_fragment_maps:rd,lights_fragment_end:od,logdepthbuf_fragment:ad,logdepthbuf_pars_fragment:ld,logdepthbuf_pars_vertex:cd,logdepthbuf_vertex:hd,map_fragment:ud,map_pars_fragment:dd,map_particle_fragment:fd,map_particle_pars_fragment:pd,metalnessmap_fragment:md,metalnessmap_pars_fragment:gd,morphinstance_vertex:_d,morphcolor_vertex:xd,morphnormal_vertex:vd,morphtarget_pars_vertex:yd,morphtarget_vertex:Md,normal_fragment_begin:Sd,normal_fragment_maps:bd,normal_pars_fragment:wd,normal_pars_vertex:Td,normal_vertex:Ed,normalmap_pars_fragment:Ad,clearcoat_normal_fragment_begin:Cd,clearcoat_normal_fragment_maps:Rd,clearcoat_pars_fragment:Id,iridescence_pars_fragment:Pd,opaque_fragment:Dd,packing:Ld,premultiplied_alpha_fragment:Ud,project_vertex:Nd,dithering_fragment:Fd,dithering_pars_fragment:Od,roughnessmap_fragment:Bd,roughnessmap_pars_fragment:zd,shadowmap_pars_fragment:kd,shadowmap_pars_vertex:Vd,shadowmap_vertex:Hd,shadowmask_pars_fragment:Gd,skinbase_vertex:Wd,skinning_pars_vertex:Xd,skinning_vertex:qd,skinnormal_vertex:Yd,specularmap_fragment:Zd,specularmap_pars_fragment:Jd,tonemapping_fragment:$d,tonemapping_pars_fragment:Kd,transmission_fragment:Qd,transmission_pars_fragment:jd,uv_pars_fragment:ef,uv_pars_vertex:tf,uv_vertex:nf,worldpos_vertex:sf,background_vert:rf,background_frag:of,backgroundCube_vert:af,backgroundCube_frag:lf,cube_vert:cf,cube_frag:hf,depth_vert:uf,depth_frag:df,distanceRGBA_vert:ff,distanceRGBA_frag:pf,equirect_vert:mf,equirect_frag:gf,linedashed_vert:_f,linedashed_frag:xf,meshbasic_vert:vf,meshbasic_frag:yf,meshlambert_vert:Mf,meshlambert_frag:Sf,meshmatcap_vert:bf,meshmatcap_frag:wf,meshnormal_vert:Tf,meshnormal_frag:Ef,meshphong_vert:Af,meshphong_frag:Cf,meshphysical_vert:Rf,meshphysical_frag:If,meshtoon_vert:Pf,meshtoon_frag:Df,points_vert:Lf,points_frag:Uf,shadow_vert:Nf,shadow_frag:Ff,sprite_vert:Of,sprite_frag:Bf},oe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},gn={basic:{uniforms:Rt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Rt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Rt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Rt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Rt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Rt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Rt([oe.points,oe.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Rt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Rt([oe.common,oe.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Rt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Rt([oe.sprite,oe.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:Rt([oe.common,oe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:Rt([oe.lights,oe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};gn.physical={uniforms:Rt([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};Vo={r:0,b:0,g:0},yi=new un,zf=new $e;rs=4,Yc=[.125,.215,.35,.446,.526,.582],bi=20,nl=new Qi,Zc=new Ge,il=null,sl=0,rl=0,ol=!1,Si=(1+Math.sqrt(5))/2,ss=1/Si,Jc=[new F(-Si,ss,0),new F(Si,ss,0),new F(-ss,0,Si),new F(ss,0,Si),new F(0,Si,-ss),new F(0,Si,ss),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],qf=new F,Wo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=qf}=r;il=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(il,sl,rl),this._renderer.xr.enabled=ol,e.scissorTest=!1,Ho(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gi||e.mapping===_i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),il=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:ji,format:Kt,colorSpace:di,depthBuffer:!1},s=$c(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$c(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yf(r)),this._blurMaterial=Zf(r,e,t)}return s}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,nl)}_sceneToCubeUV(e,t,n,s,r){let c=new At(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(Zc),d.toneMapping=Dn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let _=new Cs({name:"PMREM.Background",side:St,depthWrite:!1,depthTest:!1}),m=new ut(new Ji,_),h=!1,b=e.background;b?b.isColor&&(_.color.copy(b),e.background=null,h=!0):(_.color.copy(Zc),h=!0);for(let w=0;w<6;w++){let v=w%3;v===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[w],r.y,r.z)):v===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[w]));let A=this._cubeSize;Ho(s,v*A,w>2?A:0,A,A),d.setRenderTarget(s),h&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===gi||e.mapping===_i;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ho(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,nl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jc[(s-r-1)%Jc.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new ut(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*bi-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):bi;m>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);let h=[],b=0;for(let C=0;C<bi;++C){let P=C/_,S=Math.exp(-P*P/2);h.push(S),C===0?b+=S:C<m&&(b+=2*S)}for(let C=0;C<h.length;C++)h[C]=h[C]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;let v=this._sizeLods[s],A=3*v*(s>w-rs?s-w+rs:0),T=4*(this._cubeSize-v);Ho(t,A,T,3*v,2*v),c.setRenderTarget(t),c.render(d,nl)}};_h=new Ct,jc=new pi(1,1),xh=new Ts,vh=new Ur,yh=new Ds,eh=[],th=[],nh=new Float32Array(16),ih=new Float32Array(9),sh=new Float32Array(4);ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mp(t.type)}},cl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vp(t.type)}},hl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},al=/(\w+)(\])?(\[|\.)?/g;os=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Hp(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};Gp=37297,Wp=0;ah=new Ue;Go=new F;jp=/^[ \t]*#include +<([\w\d./]+)>/gm;e1=new Map;n1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;h1=0,dl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fl(e),t.set(e,n)),n}},fl=class{constructor(e){this.id=h1++,this.code=e,this.usedTimes=0}};_1=0;M1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S1=`uniform sampler2D shadow_pass;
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
}`;w1={[Kr]:Qr,[jr]:no,[eo]:io,[hi]:to,[Qr]:Kr,[no]:jr,[io]:eo,[to]:hi};C1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R1=`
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

}`,pl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Os(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ke({vertexShader:C1,fragmentShader:R1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ml=class extends Cn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new pl,h={},b=t.getContextAttributes(),w=null,v=null,A=[],T=[],C=new Fe,P=null,S=new At;S.viewport=new at;let M=new At;M.viewport=new at;let I=[S,M],N=new $r,z=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let $=A[Y];return $===void 0&&($=new $i,A[Y]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Y){let $=A[Y];return $===void 0&&($=new $i,A[Y]=$),$.getGripSpace()},this.getHand=function(Y){let $=A[Y];return $===void 0&&($=new $i,A[Y]=$),$.getHandSpace()};function q(Y){let $=T.indexOf(Y.inputSource);if($===-1)return;let pe=A[$];pe!==void 0&&(pe.update(Y.inputSource,Y.frame,l||o),pe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let Y=0;Y<A.length;Y++){let $=T[Y];$!==null&&(T[Y]=null,A[Y].disconnect($))}z=null,B=null,m.reset();for(let Y in h)delete h[Y];e.setRenderTarget(w),p=null,f=null,d=null,s=null,v=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),b.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Pe=null,be=null;b.depth&&(be=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=b.stencil?ts:Wi,Pe=b.stencil?es:Kn);let He={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(He),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Ft(f.textureWidth,f.textureHeight,{format:Kt,type:pn,depthTexture:new pi(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ft(p.framebufferWidth,p.framebufferHeight,{format:Kt,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Y){for(let $=0;$<Y.removed.length;$++){let pe=Y.removed[$],Pe=T.indexOf(pe);Pe>=0&&(T[Pe]=null,A[Pe].disconnect(pe))}for(let $=0;$<Y.added.length;$++){let pe=Y.added[$],Pe=T.indexOf(pe);if(Pe===-1){for(let He=0;He<A.length;He++)if(He>=T.length){T.push(pe),Pe=He;break}else if(T[He]===null){T[He]=pe,Pe=He;break}if(Pe===-1)break}let be=A[Pe];be&&be.connect(pe)}}let k=new F,se=new F;function he(Y,$,pe){k.setFromMatrixPosition($.matrixWorld),se.setFromMatrixPosition(pe.matrixWorld);let Pe=k.distanceTo(se),be=$.projectionMatrix.elements,He=pe.projectionMatrix.elements,bt=be[14]/(be[10]-1),R=be[14]/(be[10]+1),rt=(be[9]+1)/be[5],Le=(be[9]-1)/be[5],Ce=(be[8]-1)/be[0],_e=(He[8]+1)/He[0],ot=bt*Ce,xe=bt*_e,Oe=Pe/(-Ce+_e),vt=Oe*-Ce;if($.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(vt),Y.translateZ(Oe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),be[10]===-1)Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let ft=bt+Oe,E=R+Oe,x=ot-vt,O=xe+(Pe-vt),X=rt*R/E*ft,J=Le*R/E*ft;Y.projectionMatrix.makePerspective(x,O,X,J,ft,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function fe(Y,$){$===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices($.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let $=Y.near,pe=Y.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),N.near=M.near=S.near=$,N.far=M.far=S.far=pe,(z!==N.near||B!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,B=N.far),N.layers.mask=Y.layers.mask|6,S.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let Pe=Y.parent,be=N.cameras;fe(N,Pe);for(let He=0;He<be.length;He++)fe(be[He],Pe);be.length===2?he(N,S,M):N.projectionMatrix.copy(S.projectionMatrix),Ie(Y,N,Pe)};function Ie(Y,$,pe){pe===null?Y.matrix.copy($.matrixWorld):(Y.matrix.copy(pe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply($.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Xi*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Y){return h[Y]};let Ze=null;function Qe(Y,$){if(u=$.getViewerPose(l||o),g=$,u!==null){let pe=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Pe=!1;pe.length!==N.cameras.length&&(N.cameras.length=0,Pe=!0);for(let R=0;R<pe.length;R++){let rt=pe[R],Le=null;if(p!==null)Le=p.getViewport(rt);else{let _e=d.getViewSubImage(f,rt);Le=_e.viewport,R===0&&(e.setRenderTargetTextures(v,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(v))}let Ce=I[R];Ce===void 0&&(Ce=new At,Ce.layers.enable(R),Ce.viewport=new at,I[R]=Ce),Ce.matrix.fromArray(rt.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(rt.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Le.x,Le.y,Le.width,Le.height),R===0&&(N.matrix.copy(Ce.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Pe===!0&&N.cameras.push(Ce)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let R=d.getDepthInformation(pe[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let R=0;R<pe.length;R++){let rt=pe[R].camera;if(rt){let Le=h[rt];Le||(Le=new Os,h[rt]=Le);let Ce=d.getCameraImage(rt);Le.sourceTexture=Ce}}}}for(let pe=0;pe<A.length;pe++){let Pe=T[pe],be=A[pe];Pe!==null&&be!==void 0&&be.update(Pe,$,l||o)}Ze&&Ze(Y,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let Ve=new gh;Ve.setAnimationLoop(Qe),this.setAnimationLoop=function(Y){Ze=Y},this.dispose=function(){}}},Mi=new un,I1=new $e;Xo=class{constructor(e={}){let{canvas:t=Hc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,h=null,b=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,A=!1;this._outputColorSpace=Gt;let T=0,C=0,P=null,S=-1,M=null,I=new at,N=new at,z=null,B=new Ge(0),q=0,G=t.width,K=t.height,k=1,se=null,he=null,fe=new at(0,0,G,K),Ie=new at(0,0,G,K),Ze=!1,Qe=new Ns,Ve=!1,Y=!1,$=new $e,pe=new F,Pe=new at,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function bt(){return P===null?k:1}let R=n;function rt(y,L){return t.getContext(y,L)}try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",Q,!1),R===null){let L="webgl2";if(R=rt(L,y),R===null)throw rt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Le,Ce,_e,ot,xe,Oe,vt,ft,E,x,O,X,J,W,Se,ne,ve,ye,ee,ce,Ae,Me,ae,Ne;function D(){Le=new $f(R),Le.init(),Me=new A1(R,Le),Ce=new Gf(R,Le,e,Me),_e=new T1(R,Le),Ce.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),ot=new jf(R),xe=new d1,Oe=new E1(R,Le,_e,xe,Ce,Me,ot),vt=new Xf(v),ft=new Jf(v),E=new s0(R),ae=new Vf(R,E),x=new Kf(R,E,ot,ae),O=new tp(R,x,E,ot),ee=new ep(R,Ce,Oe),ne=new Wf(xe),X=new u1(v,vt,ft,Le,Ce,ae,ne),J=new P1(v,xe),W=new p1,Se=new y1(Le),ye=new kf(v,vt,ft,_e,O,p,c),ve=new b1(v,O,Ce),Ne=new D1(R,ot,Ce,_e),ce=new Hf(R,Le,ot),Ae=new Qf(R,Le,ot),ot.programs=X.programs,v.capabilities=Ce,v.extensions=Le,v.properties=xe,v.renderLists=W,v.shadowMap=ve,v.state=_e,v.info=ot}D();let te=new ml(v,R);this.xr=te,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let y=Le.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Le.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(y){y!==void 0&&(k=y,this.setSize(G,K,!1))},this.getSize=function(y){return y.set(G,K)},this.setSize=function(y,L,V=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=y,K=L,t.width=Math.floor(y*k),t.height=Math.floor(L*k),V===!0&&(t.style.width=y+"px",t.style.height=L+"px"),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(G*k,K*k).floor()},this.setDrawingBufferSize=function(y,L,V){G=y,K=L,k=V,t.width=Math.floor(y*V),t.height=Math.floor(L*V),this.setViewport(0,0,y,L)},this.getCurrentViewport=function(y){return y.copy(I)},this.getViewport=function(y){return y.copy(fe)},this.setViewport=function(y,L,V,H){y.isVector4?fe.set(y.x,y.y,y.z,y.w):fe.set(y,L,V,H),_e.viewport(I.copy(fe).multiplyScalar(k).round())},this.getScissor=function(y){return y.copy(Ie)},this.setScissor=function(y,L,V,H){y.isVector4?Ie.set(y.x,y.y,y.z,y.w):Ie.set(y,L,V,H),_e.scissor(N.copy(Ie).multiplyScalar(k).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(y){_e.setScissorTest(Ze=y)},this.setOpaqueSort=function(y){se=y},this.setTransparentSort=function(y){he=y},this.getClearColor=function(y){return y.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(y=!0,L=!0,V=!0){let H=0;if(y){let U=!1;if(P!==null){let j=P.texture.format;U=j===uo||j===ho||j===ns}if(U){let j=P.texture.type,le=j===pn||j===Kn||j===$n||j===es||j===lo||j===co,me=ye.getClearColor(),ue=ye.getClearAlpha(),Ee=me.r,Re=me.g,we=me.b;le?(g[0]=Ee,g[1]=Re,g[2]=we,g[3]=ue,R.clearBufferuiv(R.COLOR,0,g)):(_[0]=Ee,_[1]=Re,_[2]=we,_[3]=ue,R.clearBufferiv(R.COLOR,0,_))}else H|=R.COLOR_BUFFER_BIT}L&&(H|=R.DEPTH_BUFFER_BIT),V&&(H|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),ye.dispose(),W.dispose(),Se.dispose(),xe.dispose(),vt.dispose(),ft.dispose(),O.dispose(),ae.dispose(),Ne.dispose(),X.dispose(),te.dispose(),te.removeEventListener("sessionstart",ln),te.removeEventListener("sessionend",El),ti.stop()};function ie(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let y=ot.autoReset,L=ve.enabled,V=ve.autoUpdate,H=ve.needsUpdate,U=ve.type;D(),ot.autoReset=y,ve.enabled=L,ve.autoUpdate=V,ve.needsUpdate=H,ve.type=U}function Q(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Z(y){let L=y.target;L.removeEventListener("dispose",Z),ge(L)}function ge(y){De(y),xe.remove(y)}function De(y){let L=xe.get(y).programs;L!==void 0&&(L.forEach(function(V){X.releaseProgram(V)}),y.isShaderMaterial&&X.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,V,H,U,j){L===null&&(L=be);let le=U.isMesh&&U.matrixWorld.determinant()<0,me=nu(y,L,V,H,U);_e.setMaterial(H,le);let ue=V.index,Ee=1;if(H.wireframe===!0){if(ue=x.getWireframeAttribute(V),ue===void 0)return;Ee=2}let Re=V.drawRange,we=V.attributes.position,ke=Re.start*Ee,je=(Re.start+Re.count)*Ee;j!==null&&(ke=Math.max(ke,j.start*Ee),je=Math.min(je,(j.start+j.count)*Ee)),ue!==null?(ke=Math.max(ke,0),je=Math.min(je,ue.count)):we!=null&&(ke=Math.max(ke,0),je=Math.min(je,we.count));let dt=je-ke;if(dt<0||dt===1/0)return;ae.setup(U,H,me,V,ue);let nt,et=ce;if(ue!==null&&(nt=E.get(ue),et=Ae,et.setIndex(nt)),U.isMesh)H.wireframe===!0?(_e.setLineWidth(H.wireframeLinewidth*bt()),et.setMode(R.LINES)):et.setMode(R.TRIANGLES);else if(U.isLine){let Te=H.linewidth;Te===void 0&&(Te=1),_e.setLineWidth(Te*bt()),U.isLineSegments?et.setMode(R.LINES):U.isLineLoop?et.setMode(R.LINE_LOOP):et.setMode(R.LINE_STRIP)}else U.isPoints?et.setMode(R.POINTS):U.isSprite&&et.setMode(R.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Yi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),et.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))et.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Te=U._multiDrawStarts,lt=U._multiDrawCounts,Xe=U._multiDrawCount,zt=ue?E.get(ue).bytesPerElement:1,Ai=xe.get(H).currentProgram.getUniforms();for(let kt=0;kt<Xe;kt++)Ai.setValue(R,"_gl_DrawID",kt),et.render(Te[kt]/zt,lt[kt])}else if(U.isInstancedMesh)et.renderInstances(ke,dt,U.count);else if(V.isInstancedBufferGeometry){let Te=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,lt=Math.min(V.instanceCount,Te);et.renderInstances(ke,dt,lt)}else et.render(ke,dt)};function tt(y,L,V){y.transparent===!0&&y.side===gt&&y.forceSinglePass===!1?(y.side=St,y.needsUpdate=!0,sr(y,L,V),y.side=An,y.needsUpdate=!0,sr(y,L,V),y.side=gt):sr(y,L,V)}this.compile=function(y,L,V=null){V===null&&(V=y),h=Se.get(V),h.init(L),w.push(h),V.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(h.pushLight(U),U.castShadow&&h.pushShadow(U))}),y!==V&&y.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(h.pushLight(U),U.castShadow&&h.pushShadow(U))}),h.setupLights();let H=new Set;return y.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let j=U.material;if(j)if(Array.isArray(j))for(let le=0;le<j.length;le++){let me=j[le];tt(me,V,U),H.add(me)}else tt(j,V,U),H.add(j)}),h=w.pop(),H},this.compileAsync=function(y,L,V=null){let H=this.compile(y,L,V);return new Promise(U=>{function j(){if(H.forEach(function(le){xe.get(le).currentProgram.isReady()&&H.delete(le)}),H.size===0){U(y);return}setTimeout(j,10)}Le.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let Ye=null;function yn(y){Ye&&Ye(y)}function ln(){ti.stop()}function El(){ti.start()}let ti=new gh;ti.setAnimationLoop(yn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(y){Ye=y,te.setAnimationLoop(y),y===null?ti.stop():ti.start()},te.addEventListener("sessionstart",ln),te.addEventListener("sessionend",El),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(L),L=te.getCamera()),y.isScene===!0&&y.onBeforeRender(v,y,L,P),h=Se.get(y,w.length),h.init(L),w.push(h),$.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Qe.setFromProjectionMatrix($,nn,L.reversedDepth),Y=this.localClippingEnabled,Ve=ne.init(this.clippingPlanes,Y),m=W.get(y,b.length),m.init(),b.push(m),te.enabled===!0&&te.isPresenting===!0){let j=v.xr.getDepthSensingMesh();j!==null&&sa(j,L,-1/0,v.sortObjects)}sa(y,L,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(se,he),He=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,He&&ye.addToRenderList(m,y),this.info.render.frame++,Ve===!0&&ne.beginShadows();let V=h.state.shadowsArray;ve.render(V,y,L),Ve===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,U=m.transmissive;if(h.setupLights(),L.isArrayCamera){let j=L.cameras;if(U.length>0)for(let le=0,me=j.length;le<me;le++){let ue=j[le];Cl(H,U,y,ue)}He&&ye.render(y);for(let le=0,me=j.length;le<me;le++){let ue=j[le];Al(m,y,ue,ue.viewport)}}else U.length>0&&Cl(H,U,y,L),He&&ye.render(y),Al(m,y,L);P!==null&&C===0&&(Oe.updateMultisampleRenderTarget(P),Oe.updateRenderTargetMipmap(P)),y.isScene===!0&&y.onAfterRender(v,y,L),ae.resetDefaultState(),S=-1,M=null,w.pop(),w.length>0?(h=w[w.length-1],Ve===!0&&ne.setGlobalState(v.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function sa(y,L,V,H){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)h.pushLight(y),y.castShadow&&h.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Qe.intersectsSprite(y)){H&&Pe.setFromMatrixPosition(y.matrixWorld).applyMatrix4($);let le=O.update(y),me=y.material;me.visible&&m.push(y,le,me,V,Pe.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Qe.intersectsObject(y))){let le=O.update(y),me=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Pe.copy(y.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Pe.copy(le.boundingSphere.center)),Pe.applyMatrix4(y.matrixWorld).applyMatrix4($)),Array.isArray(me)){let ue=le.groups;for(let Ee=0,Re=ue.length;Ee<Re;Ee++){let we=ue[Ee],ke=me[we.materialIndex];ke&&ke.visible&&m.push(y,le,ke,V,Pe.z,we)}}else me.visible&&m.push(y,le,me,V,Pe.z,null)}}let j=y.children;for(let le=0,me=j.length;le<me;le++)sa(j[le],L,V,H)}function Al(y,L,V,H){let U=y.opaque,j=y.transmissive,le=y.transparent;h.setupLightsView(V),Ve===!0&&ne.setGlobalState(v.clippingPlanes,V),H&&_e.viewport(I.copy(H)),U.length>0&&ir(U,L,V),j.length>0&&ir(j,L,V),le.length>0&&ir(le,L,V),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Cl(y,L,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[H.id]===void 0&&(h.state.transmissionRenderTarget[H.id]=new Ft(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?ji:pn,minFilter:Jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));let j=h.state.transmissionRenderTarget[H.id],le=H.viewport||I;j.setSize(le.z*v.transmissionResolutionScale,le.w*v.transmissionResolutionScale);let me=v.getRenderTarget(),ue=v.getActiveCubeFace(),Ee=v.getActiveMipmapLevel();v.setRenderTarget(j),v.getClearColor(B),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),He&&ye.render(V);let Re=v.toneMapping;v.toneMapping=Dn;let we=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),h.setupLightsView(H),Ve===!0&&ne.setGlobalState(v.clippingPlanes,H),ir(y,V,H),Oe.updateMultisampleRenderTarget(j),Oe.updateRenderTargetMipmap(j),Le.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let je=0,dt=L.length;je<dt;je++){let nt=L[je],et=nt.object,Te=nt.geometry,lt=nt.material,Xe=nt.group;if(lt.side===gt&&et.layers.test(H.layers)){let zt=lt.side;lt.side=St,lt.needsUpdate=!0,Rl(et,V,H,Te,lt,Xe),lt.side=zt,lt.needsUpdate=!0,ke=!0}}ke===!0&&(Oe.updateMultisampleRenderTarget(j),Oe.updateRenderTargetMipmap(j))}v.setRenderTarget(me,ue,Ee),v.setClearColor(B,q),we!==void 0&&(H.viewport=we),v.toneMapping=Re}function ir(y,L,V){let H=L.isScene===!0?L.overrideMaterial:null;for(let U=0,j=y.length;U<j;U++){let le=y[U],me=le.object,ue=le.geometry,Ee=le.group,Re=le.material;Re.allowOverride===!0&&H!==null&&(Re=H),me.layers.test(V.layers)&&Rl(me,L,V,ue,Re,Ee)}}function Rl(y,L,V,H,U,j){y.onBeforeRender(v,L,V,H,U,j),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),U.onBeforeRender(v,L,V,H,y,j),U.transparent===!0&&U.side===gt&&U.forceSinglePass===!1?(U.side=St,U.needsUpdate=!0,v.renderBufferDirect(V,L,H,U,y,j),U.side=An,U.needsUpdate=!0,v.renderBufferDirect(V,L,H,U,y,j),U.side=gt):v.renderBufferDirect(V,L,H,U,y,j),y.onAfterRender(v,L,V,H,U,j)}function sr(y,L,V){L.isScene!==!0&&(L=be);let H=xe.get(y),U=h.state.lights,j=h.state.shadowsArray,le=U.state.version,me=X.getParameters(y,U.state,j,L,V),ue=X.getProgramCacheKey(me),Ee=H.programs;H.environment=y.isMeshStandardMaterial?L.environment:null,H.fog=L.fog,H.envMap=(y.isMeshStandardMaterial?ft:vt).get(y.envMap||H.environment),H.envMapRotation=H.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Ee===void 0&&(y.addEventListener("dispose",Z),Ee=new Map,H.programs=Ee);let Re=Ee.get(ue);if(Re!==void 0){if(H.currentProgram===Re&&H.lightsStateVersion===le)return Pl(y,me),Re}else me.uniforms=X.getUniforms(y),y.onBeforeCompile(me,v),Re=X.acquireProgram(me,ue),Ee.set(ue,Re),H.uniforms=me.uniforms;let we=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(we.clippingPlanes=ne.uniform),Pl(y,me),H.needsLights=su(y),H.lightsStateVersion=le,H.needsLights&&(we.ambientLightColor.value=U.state.ambient,we.lightProbe.value=U.state.probe,we.directionalLights.value=U.state.directional,we.directionalLightShadows.value=U.state.directionalShadow,we.spotLights.value=U.state.spot,we.spotLightShadows.value=U.state.spotShadow,we.rectAreaLights.value=U.state.rectArea,we.ltc_1.value=U.state.rectAreaLTC1,we.ltc_2.value=U.state.rectAreaLTC2,we.pointLights.value=U.state.point,we.pointLightShadows.value=U.state.pointShadow,we.hemisphereLights.value=U.state.hemi,we.directionalShadowMap.value=U.state.directionalShadowMap,we.directionalShadowMatrix.value=U.state.directionalShadowMatrix,we.spotShadowMap.value=U.state.spotShadowMap,we.spotLightMatrix.value=U.state.spotLightMatrix,we.spotLightMap.value=U.state.spotLightMap,we.pointShadowMap.value=U.state.pointShadowMap,we.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=Re,H.uniformsList=null,Re}function Il(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=os.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function Pl(y,L){let V=xe.get(y);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function nu(y,L,V,H,U){L.isScene!==!0&&(L=be),Oe.resetTextureUnits();let j=L.fog,le=H.isMeshStandardMaterial?L.environment:null,me=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:di,ue=(H.isMeshStandardMaterial?ft:vt).get(H.envMap||le),Ee=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Re=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),we=!!V.morphAttributes.position,ke=!!V.morphAttributes.normal,je=!!V.morphAttributes.color,dt=Dn;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(dt=v.toneMapping);let nt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,et=nt!==void 0?nt.length:0,Te=xe.get(H),lt=h.state.lights;if(Ve===!0&&(Y===!0||y!==M)){let Dt=y===M&&H.id===S;ne.setState(H,y,Dt)}let Xe=!1;H.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==lt.state.version||Te.outputColorSpace!==me||U.isBatchedMesh&&Te.batching===!1||!U.isBatchedMesh&&Te.batching===!0||U.isBatchedMesh&&Te.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Te.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Te.instancing===!1||!U.isInstancedMesh&&Te.instancing===!0||U.isSkinnedMesh&&Te.skinning===!1||!U.isSkinnedMesh&&Te.skinning===!0||U.isInstancedMesh&&Te.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Te.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Te.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Te.instancingMorph===!1&&U.morphTexture!==null||Te.envMap!==ue||H.fog===!0&&Te.fog!==j||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ne.numPlanes||Te.numIntersection!==ne.numIntersection)||Te.vertexAlphas!==Ee||Te.vertexTangents!==Re||Te.morphTargets!==we||Te.morphNormals!==ke||Te.morphColors!==je||Te.toneMapping!==dt||Te.morphTargetsCount!==et)&&(Xe=!0):(Xe=!0,Te.__version=H.version);let zt=Te.currentProgram;Xe===!0&&(zt=sr(H,L,U));let Ai=!1,kt=!1,fs=!1,ct=zt.getUniforms(),Yt=Te.uniforms;if(_e.useProgram(zt.program)&&(Ai=!0,kt=!0,fs=!0),H.id!==S&&(S=H.id,kt=!0),Ai||M!==y){_e.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ct.setValue(R,"projectionMatrix",y.projectionMatrix),ct.setValue(R,"viewMatrix",y.matrixWorldInverse);let Ut=ct.map.cameraPosition;Ut!==void 0&&Ut.setValue(R,pe.setFromMatrixPosition(y.matrixWorld)),Ce.logarithmicDepthBuffer&&ct.setValue(R,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ct.setValue(R,"isOrthographic",y.isOrthographicCamera===!0),M!==y&&(M=y,kt=!0,fs=!0)}if(U.isSkinnedMesh){ct.setOptional(R,U,"bindMatrix"),ct.setOptional(R,U,"bindMatrixInverse");let Dt=U.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),ct.setValue(R,"boneTexture",Dt.boneTexture,Oe))}U.isBatchedMesh&&(ct.setOptional(R,U,"batchingTexture"),ct.setValue(R,"batchingTexture",U._matricesTexture,Oe),ct.setOptional(R,U,"batchingIdTexture"),ct.setValue(R,"batchingIdTexture",U._indirectTexture,Oe),ct.setOptional(R,U,"batchingColorTexture"),U._colorsTexture!==null&&ct.setValue(R,"batchingColorTexture",U._colorsTexture,Oe));let Zt=V.morphAttributes;if((Zt.position!==void 0||Zt.normal!==void 0||Zt.color!==void 0)&&ee.update(U,V,zt),(kt||Te.receiveShadow!==U.receiveShadow)&&(Te.receiveShadow=U.receiveShadow,ct.setValue(R,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Yt.envMap.value=ue,Yt.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&L.environment!==null&&(Yt.envMapIntensity.value=L.environmentIntensity),kt&&(ct.setValue(R,"toneMappingExposure",v.toneMappingExposure),Te.needsLights&&iu(Yt,fs),j&&H.fog===!0&&J.refreshFogUniforms(Yt,j),J.refreshMaterialUniforms(Yt,H,k,K,h.state.transmissionRenderTarget[y.id]),os.upload(R,Il(Te),Yt,Oe)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(os.upload(R,Il(Te),Yt,Oe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ct.setValue(R,"center",U.center),ct.setValue(R,"modelViewMatrix",U.modelViewMatrix),ct.setValue(R,"normalMatrix",U.normalMatrix),ct.setValue(R,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Dt=H.uniformsGroups;for(let Ut=0,ra=Dt.length;Ut<ra;Ut++){let ni=Dt[Ut];Ne.update(ni,zt),Ne.bind(ni,zt)}}return zt}function iu(y,L){y.ambientLightColor.needsUpdate=L,y.lightProbe.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function su(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(y,L,V){let H=xe.get(y);H.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),xe.get(y.texture).__webglTexture=L,xe.get(y.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,L){let V=xe.get(y);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0};let ru=R.createFramebuffer();this.setRenderTarget=function(y,L=0,V=0){P=y,T=L,C=V;let H=!0,U=null,j=!1,le=!1;if(y){let ue=xe.get(y);if(ue.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(R.FRAMEBUFFER,null),H=!1;else if(ue.__webglFramebuffer===void 0)Oe.setupRenderTarget(y);else if(ue.__hasExternalTextures)Oe.rebindTextures(y,xe.get(y.texture).__webglTexture,xe.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let we=y.depthTexture;if(ue.__boundDepthTexture!==we){if(we!==null&&xe.has(we)&&(y.width!==we.image.width||y.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(y)}}let Ee=y.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(le=!0);let Re=xe.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Re[L])?U=Re[L][V]:U=Re[L],j=!0):y.samples>0&&Oe.useMultisampledRTT(y)===!1?U=xe.get(y).__webglMultisampledFramebuffer:Array.isArray(Re)?U=Re[V]:U=Re,I.copy(y.viewport),N.copy(y.scissor),z=y.scissorTest}else I.copy(fe).multiplyScalar(k).floor(),N.copy(Ie).multiplyScalar(k).floor(),z=Ze;if(V!==0&&(U=ru),_e.bindFramebuffer(R.FRAMEBUFFER,U)&&H&&_e.drawBuffers(y,U),_e.viewport(I),_e.scissor(N),_e.setScissorTest(z),j){let ue=xe.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+L,ue.__webglTexture,V)}else if(le){let ue=L;for(let Ee=0;Ee<y.textures.length;Ee++){let Re=xe.get(y.textures[Ee]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ee,Re.__webglTexture,V,ue)}}else if(y!==null&&V!==0){let ue=xe.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ue.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(y,L,V,H,U,j,le,me=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=xe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&le!==void 0&&(ue=ue[le]),ue){_e.bindFramebuffer(R.FRAMEBUFFER,ue);try{let Ee=y.textures[me],Re=Ee.format,we=Ee.type;if(!Ce.textureFormatReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-H&&V>=0&&V<=y.height-U&&(y.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+me),R.readPixels(L,V,H,U,Me.convert(Re),Me.convert(we),j))}finally{let Ee=P!==null?xe.get(P).__webglFramebuffer:null;_e.bindFramebuffer(R.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(y,L,V,H,U,j,le,me=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=xe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&le!==void 0&&(ue=ue[le]),ue)if(L>=0&&L<=y.width-H&&V>=0&&V<=y.height-U){_e.bindFramebuffer(R.FRAMEBUFFER,ue);let Ee=y.textures[me],Re=Ee.format,we=Ee.type;if(!Ce.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ke),R.bufferData(R.PIXEL_PACK_BUFFER,j.byteLength,R.STREAM_READ),y.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+me),R.readPixels(L,V,H,U,Me.convert(Re),Me.convert(we),0);let je=P!==null?xe.get(P).__webglFramebuffer:null;_e.bindFramebuffer(R.FRAMEBUFFER,je);let dt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Gc(R,dt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ke),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,j),R.deleteBuffer(ke),R.deleteSync(dt),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,L=null,V=0){let H=Math.pow(2,-V),U=Math.floor(y.image.width*H),j=Math.floor(y.image.height*H),le=L!==null?L.x:0,me=L!==null?L.y:0;Oe.setTexture2D(y,0),R.copyTexSubImage2D(R.TEXTURE_2D,V,0,0,le,me,U,j),_e.unbindTexture()};let ou=R.createFramebuffer(),au=R.createFramebuffer();this.copyTextureToTexture=function(y,L,V=null,H=null,U=0,j=null){j===null&&(U!==0?(Yi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=U,U=0):j=0);let le,me,ue,Ee,Re,we,ke,je,dt,nt=y.isCompressedTexture?y.mipmaps[j]:y.image;if(V!==null)le=V.max.x-V.min.x,me=V.max.y-V.min.y,ue=V.isBox3?V.max.z-V.min.z:1,Ee=V.min.x,Re=V.min.y,we=V.isBox3?V.min.z:0;else{let Zt=Math.pow(2,-U);le=Math.floor(nt.width*Zt),me=Math.floor(nt.height*Zt),y.isDataArrayTexture?ue=nt.depth:y.isData3DTexture?ue=Math.floor(nt.depth*Zt):ue=1,Ee=0,Re=0,we=0}H!==null?(ke=H.x,je=H.y,dt=H.z):(ke=0,je=0,dt=0);let et=Me.convert(L.format),Te=Me.convert(L.type),lt;L.isData3DTexture?(Oe.setTexture3D(L,0),lt=R.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Oe.setTexture2DArray(L,0),lt=R.TEXTURE_2D_ARRAY):(Oe.setTexture2D(L,0),lt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,L.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,L.unpackAlignment);let Xe=R.getParameter(R.UNPACK_ROW_LENGTH),zt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ai=R.getParameter(R.UNPACK_SKIP_PIXELS),kt=R.getParameter(R.UNPACK_SKIP_ROWS),fs=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,nt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,nt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ee),R.pixelStorei(R.UNPACK_SKIP_ROWS,Re),R.pixelStorei(R.UNPACK_SKIP_IMAGES,we);let ct=y.isDataArrayTexture||y.isData3DTexture,Yt=L.isDataArrayTexture||L.isData3DTexture;if(y.isDepthTexture){let Zt=xe.get(y),Dt=xe.get(L),Ut=xe.get(Zt.__renderTarget),ra=xe.get(Dt.__renderTarget);_e.bindFramebuffer(R.READ_FRAMEBUFFER,Ut.__webglFramebuffer),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,ra.__webglFramebuffer);for(let ni=0;ni<ue;ni++)ct&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,xe.get(y).__webglTexture,U,we+ni),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,xe.get(L).__webglTexture,j,dt+ni)),R.blitFramebuffer(Ee,Re,le,me,ke,je,le,me,R.DEPTH_BUFFER_BIT,R.NEAREST);_e.bindFramebuffer(R.READ_FRAMEBUFFER,null),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(U!==0||y.isRenderTargetTexture||xe.has(y)){let Zt=xe.get(y),Dt=xe.get(L);_e.bindFramebuffer(R.READ_FRAMEBUFFER,ou),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,au);for(let Ut=0;Ut<ue;Ut++)ct?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Zt.__webglTexture,U,we+Ut):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Zt.__webglTexture,U),Yt?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Dt.__webglTexture,j,dt+Ut):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Dt.__webglTexture,j),U!==0?R.blitFramebuffer(Ee,Re,le,me,ke,je,le,me,R.COLOR_BUFFER_BIT,R.NEAREST):Yt?R.copyTexSubImage3D(lt,j,ke,je,dt+Ut,Ee,Re,le,me):R.copyTexSubImage2D(lt,j,ke,je,Ee,Re,le,me);_e.bindFramebuffer(R.READ_FRAMEBUFFER,null),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Yt?y.isDataTexture||y.isData3DTexture?R.texSubImage3D(lt,j,ke,je,dt,le,me,ue,et,Te,nt.data):L.isCompressedArrayTexture?R.compressedTexSubImage3D(lt,j,ke,je,dt,le,me,ue,et,nt.data):R.texSubImage3D(lt,j,ke,je,dt,le,me,ue,et,Te,nt):y.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,j,ke,je,le,me,et,Te,nt.data):y.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,j,ke,je,nt.width,nt.height,et,nt.data):R.texSubImage2D(R.TEXTURE_2D,j,ke,je,le,me,et,Te,nt);R.pixelStorei(R.UNPACK_ROW_LENGTH,Xe),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,zt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ai),R.pixelStorei(R.UNPACK_SKIP_ROWS,kt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,fs),j===0&&L.generateMipmaps&&R.generateMipmap(lt),_e.unbindTexture()},this.initRenderTarget=function(y){xe.get(y).__webglFramebuffer===void 0&&Oe.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Oe.setTextureCube(y,0):y.isData3DTexture?Oe.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Oe.setTexture2DArray(y,0):Oe.setTexture2D(y,0),_e.unbindTexture()},this.resetState=function(){T=0,C=0,P=null,_e.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}}});var Yo,Mh=wt(()=>{Yo={shades:[[-73.5303,90.7136,57.6765],[-71.2093,89.3736,57.6765],[-69.369,88.3111,57.6765],[-67.0481,86.9711,57.6765],[-65.2078,85.9086,57.6765],[-62.8868,84.5686,57.6765],[-61.0465,83.5061,57.6765],[-58.7256,82.1661,57.6765],[-56.8853,81.1036,57.6765],[-54.5643,79.7636,57.6765],[-68.2193,94.5524,57.6765],[-70.5403,95.8924,57.6765],[-66.379,93.4899,57.6765],[-64.0581,92.1499,57.6765],[-59.8968,89.7474,57.6765],[-62.2178,91.0874,57.6765],[-58.0565,88.6849,57.6765],[-55.7356,87.3449,57.6765],[-51.5743,84.9424,57.6765],[-53.8953,86.2824,57.6765]],flames:[[82.21,-132.41,56.9197],[83.878,-132.41,56.9197],[85.546,-132.41,56.9197],[87.214,-132.41,56.9197],[88.882,-132.41,56.9197],[90.55,-132.41,56.9197],[92.218,-132.41,56.9197],[93.886,-132.41,56.9197],[95.554,-132.41,56.9197],[97.222,-132.41,56.9197],[98.89,-132.41,56.9197],[95.1653,-103.4151,62.6858],[95.0116,-80.6968,67.8867],[99.7015,-92.0984,63.5361],[91.4538,-101.2009,70.2256],[97.1715,-129.6402,70.6106],[98.6026,-116.924,67.9624],[85.2763,-104.3276,69.0892],[80.7288,-114.1694,67.5104],[94.2725,-88.1368,68.2777],[83.8578,-124.3725,65.0916],[79.5879,-120.059,67.0815],[81.9508,-82.2941,61.6347],[79.9034,-110.412,65.6203],[91.1279,-107.4872,67.519],[97.0403,-89.1387,65.1358],[88.1149,-80.0209,67.4989],[96.7479,-114.1223,69.4422],[79.8174,-117.5156,63.8425],[83.2963,-123.7538,65.2706],[93.6251,-121.499,62.4986],[80.6808,-80.1857,65.3897],[91.5367,-113.9108,64.1834],[98.6638,-85.1962,61.746],[82.2908,-103.2454,66.7452],[95.153,-109.9829,66.5721],[85.5711,-86.3629,67.8422],[99.0735,-80.5514,61.999],[84.5521,-85.3882,63.9208],[94.2006,-111.4429,65.0763],[84.9801,-91.7886,65.9861],[84.7499,-113.2895,68.9029],[99.7653,-114.5378,63.285],[84.0815,-113.9982,63.3352],[91.6502,-114.2387,69.8474],[81.3189,-102.3088,65.1197],[85.4976,-79.5967,65.4382],[94.879,-86.1172,70.1665],[83.419,-80.6651,66.1704],[97.1869,-123.4818,67.6322],[98.0749,-92.6338,62.5145],[95.3705,-102.0779,66.8652],[81.733,-118.0669,63.8546],[85.3599,-117.3661,63.614],[95.7793,-106.7181,66.7676],[84.4715,-104.0232,67.4714],[99.8309,-130.0448,61.8403],[86.0695,-105.1438,69.1567],[93.0609,-103.6624,64.738],[98.841,-78.5619,68.5363],[79.6932,-86.7127,66.5334],[87.0674,-100.9876,68.4422],[87.056,-116.2456,63.2396],[90.32,-93.5288,65.4871],[88.422,-129.6943,70.1517],[89.8511,-126.1552,64.4502],[86.6049,-98.0833,62.7281],[88.8499,-107.7759,68.5326],[91.658,-110.0273,68.547],[84.0728,-99.0817,62.015],[83.4371,-117.6631,68.2425],[99.9962,-88.6617,66.2221],[94.5223,-77.9505,64.0939],[81.7754,-118.7193,66.0234],[97.4266,-109.6021,62.5329],[88.8538,-92.9944,68.0444],[95.3396,-113.5949,63.363],[88.6711,-122.3639,63.4985],[87.5448,-129.7697,65.0772],[83.465,-109.4877,66.2057],[84.3721,-119.778,62.7072],[89.2233,-90.0338,62.0938],[94.6401,-109.322,67.876],[90.7999,-106.424,66.1584],[90.8575,-96.5437,63.2003],[84.9485,-87.3971,68.6361],[83.1237,-111.0282,62.6405],[95.0111,-100.161,62.3185],[87.4833,-94.1084,69.2743],[87.9859,-83.9979,67.1891],[82.775,-122.0257,68.1368],[97.1687,-91.7484,68.0877],[86.3358,-106.0381,64.8428],[94.8711,-114.0054,66.6645],[93.6299,-95.9761,66.4919],[98.8535,-113.0468,65.5151],[91.5166,-77.901,63.369],[100.1363,-123.4395,64.0211],[83.2202,-126.1379,64.1149],[89.5491,-82.6341,63.9101],[86.1918,-129.77,63.6836],[98.5982,-122.6033,63.7461],[96.6494,-122.4493,65.2504],[88.0073,-120.9194,69.0478],[80.7656,-77.6267,63.9207],[82.2915,-118.4331,62.4201],[97.4392,-115.8502,67.3077],[97.2895,-86.9926,67.8169],[96.5366,-120.3834,61.5916],[81.6281,-129.1891,66.4801],[95.2483,-92.2952,69.0252],[87.3665,-93.4935,69.583],[87.6728,-82.4889,63.8629],[96.7884,-102.435,63.3265],[96.369,-85.2905,68.8798],[100.0227,-117.4013,61.6441],[92.3413,-104.417,64.5825],[82.7696,-103.4479,68.5217],[94.7616,-78.4212,67.7623],[93.8182,-98.463,66.2081],[99.0005,-121.2993,64.6497],[82.5771,-96.3969,62.7541],[95.1855,-122.045,64.8171],[98.4466,-85.4673,66.0257],[90.0925,-82.5049,70.6855],[88.0311,-111.4385,63.8778],[80.5736,-125.0597,63.0915],[95.6722,-116.2295,68.3555],[90.4302,-77.4159,69.5123],[93.523,-95.9098,61.8951],[94.6696,-111.941,65.5175],[81.0579,-95.7681,66.6479],[85.0485,-87.8552,67.8005],[86.8316,-79.8731,65.2226],[93.6465,-93.8279,68.4741],[81.7,-114.0162,64.5985],[94.2922,-94.5679,67.1758],[95.2649,-117.0255,70.3762],[92.4098,-126.7192,61.6992],[97.1729,-91.9396,68.7771],[83.2407,-104.0957,63.9598],[89.8432,-86.3454,68.9028],[91.7346,-92.0925,66.9545],[93.3608,-86.9918,66.802],[99.94,-114.6727,67.6528],[89.367,-106.4952,62.5604],[98.71,-102.5425,66.0493],[92.2517,-98.3409,70.535],[84.6346,-124.0233,64.9187],[86.0608,-78.3597,65.7394],[82.531,-113.8533,67.1974],[80.7943,-99.3489,65.7764],[85.2577,-92.2039,66.5494],[96.6072,-104.9694,63.9154],[83.2343,-78.0303,61.7657],[93.6746,-83.4802,70.5206],[83.0369,-125.9215,65.6566],[87.6619,-124.7842,63.709],[95.6502,-83.8824,69.1658],[98.9232,-118.9466,66.9792],[93.5704,-126.2755,67.9337],[97.0941,-109.9027,64.4486],[95.1051,-95.6366,69.398],[86.8008,-85.3595,64.8858],[84.7271,-123.3581,70.5362],[80.3869,-122.2178,66.2969],[84.5675,-90.4184,65.8832],[82.3642,-110.1479,69.3471],[97.4661,-119.2263,70.4856],[81.8795,-111.8573,66.7538],[98.6906,-85.7353,62.8481],[86.1908,-125.5475,69.7027],[80.3584,-121.8461,67.8102],[98.0727,-103.791,63.6243],[95.6211,-92.2724,64.0966],[95.4029,-100.7841,68.6798],[94.627,-108.5023,67.1375],[98.5067,-119.0594,64.6304],[90.8679,-84.2596,65.3442],[92.6639,-86.0259,65.1536],[85.0374,-116.9146,64.4094],[90.2518,-77.7259,67.4626],[84.6243,-119.4048,68.3081],[86.4175,-83.3185,69.5608],[94.9891,-102.669,70.7812],[98.0082,-78.7817,66.4225],[91.7453,-93.6174,63.3507],[93.6053,-109.9658,68.1459],[96.1995,-93.172,66.0022],[95.4041,-89.8797,70.7897],[100.1974,-115.4788,63.8045],[85.7039,-79.2123,65.2788],[82.3121,-86.449,63.1947],[98.3574,-116.3921,65.0035],[88.4257,-122.3381,62.5268],[88.5244,-84.6018,62.4525],[80.1813,-95.4879,65.2378],[95.7575,-107.3761,66.4213],[82.2045,-90.0932,62.5166],[83.425,-117.2819,67.846],[91.0962,-80.4226,70.3816],[96.8399,-98.2145,67.0243],[84.5108,-102.8304,68.1605],[84.0089,-97.4821,62.7853],[85.2466,-107.1204,68.9337],[98.2156,-113.8487,63.731],[90.4821,-110.7735,63.632],[92.9255,-106.7358,62.1368],[80.0403,-109.1336,65.7957],[84.6215,-108.5237,69.8788],[86.5385,-110.6942,64.7318],[90.9887,-111.7877,69.7747],[88.5051,-108.4425,68.2778],[93.7674,-121.21,70.6063],[99.3701,-124.25,67.6845],[93.2055,-121.5326,64.0272],[90.2487,-119.4757,68.0067],[83.074,-94.5218,64.5288],[82.4287,-93.0532,69.7069],[94.6346,-92.1124,69.6272],[89.5086,-118.9019,62.8233],[94.4337,-129.2964,69.016],[99.6011,-123.7172,64.493],[82.4991,-89.8043,64.9671],[79.8824,-118.5262,66.9478],[92.0735,-115.3725,62.4548],[81.8542,-78.7366,63.8184],[92.6958,-119.0914,63.4402],[82.6149,-111.5742,66.8555],[96.8462,-102.8901,63.9551],[82.8574,-120.83,66.7792],[97.5786,-87.4646,67.0182],[92.1175,-110.2645,70.4843],[86.2112,-97.4777,63.9617],[95.5026,-116.632,62.5909],[95.0157,-82.0009,70.5547],[79.5984,-86.5874,64.7297],[83.7299,-101.5616,69.2338],[85.107,-125.0756,69.071],[99.3344,-84.8169,66.8497],[86.1776,-108.8728,63.7752],[93.7202,-89.4915,68.9716],[93.1334,-85.1519,69.0524],[91.406,-80.3921,69.8724],[88.8081,-108.1013,70.6083],[91.3124,-95.7103,63.6225],[81.5722,-84.6109,66.7113],[99.82,-123.2871,63.8312],[88.7063,-125.3387,61.5729],[85.0191,-91.3055,64.6542],[93.8711,-110.5701,70.3072],[89.8845,-118.7909,70.0627],[91.2689,-107.9647,61.6071],[83.992,-86.7731,63.241],[90.354,-78.364,61.9706],[81.0113,-85.73,63.1246],[84.9985,-116.1621,69.8985],[96.2324,-105.1148,68.395],[84.2562,-85.1148,70.2956],[87.3838,-94.3844,68.2978],[86.1981,-99.2961,69.1602],[94.5929,-117.3086,68.5534],[99.0537,-105.8932,65.2194],[94.2494,-105.9201,67.1687],[95.6107,-118.1844,67.2013],[88.572,-86.145,69.052],[84.8895,-107.5329,62.8773],[83.7508,-124.6891,65.5597],[93.815,-96.1197,61.7597],[86.3924,-124.6685,68.133],[99.9651,-126.1564,64.8471],[95.2249,-77.4822,64.5727],[83.984,-92.2384,62.029],[94.6462,-110.3919,63.2638],[82.2503,-119.0556,62.3833],[85.7117,-110.5375,67.4125],[85.6253,-117.527,65.9797],[89.045,-103.6888,63.4475],[83.3435,-121.8807,64.0675],[94.8457,-129.2753,62.8734],[84.2644,-89.2438,65.7993],[95.0442,-116.3546,68.6059],[99.0294,-114.9996,65.0322],[100.3282,-98.3808,65.3775],[88.8902,-88.0507,68.9202],[96.7129,-81.0051,62.9463],[83.9794,-123.1481,65.7687],[83.2521,-119.584,70.7375],[91.1232,-99.2343,61.6475],[80.3111,-106.3681,63.2677],[99.0771,-77.8569,65.4557],[97.8389,-118.7086,62.3227],[79.7208,-80.6194,66.6128],[86.425,-112.4495,68.6156],[93.1785,-84.5267,67.6332],[88.8271,-118.7957,63.8907],[88.4489,-110.7172,68.2143],[96.6946,-122.5239,65.8944],[92.4276,-118.6999,69.2599],[90.6315,-116.3553,64.2474],[97.4948,-82.2395,69.0109],[83.5108,-114.0575,62.188],[84.866,-118.2716,61.7164],[94.9776,-128.5706,62.5604],[97.3809,-113.359,65.7447],[79.8573,-123.251,62.7745],[82.493,-79.1877,67.4355],[92.4842,-119.088,62.0891],[96.6935,-88.8141,69.4117],[95.506,-120.7252,67.8221],[79.9859,-80.3227,65.3348],[88.5073,-115.6994,70.6482],[82.4548,-108.0528,63.5556],[89.2643,-107.9307,69.5982],[98.7291,-101.1185,66.7196],[96.557,-79.7256,66.6536],[97.7977,-81.5863,68.497],[80.5805,-107.5838,62.7726],[81.6978,-97.2987,62.4232],[82.2688,-117.2133,69.7211],[83.609,-100.2432,62.0337],[79.6357,-117.5464,64.9633],[96.6216,-115.7405,62.2921],[86.6195,-88.9694,69.1698],[92.2451,-118.2273,70.6733],[85.825,-114.5826,68.3274],[95.4339,-109.8514,69.4163],[81.1585,-82.583,66.1066],[99.3116,-121.4142,61.9181],[84.0436,-104.1168,65.318],[81.3215,-123.77,55.7387],[81.3215,-113.54,55.7387],[81.3215,-103.31,55.7387],[81.3215,-93.08,55.7387],[81.3215,-82.85,55.7387],[81.3217,-120.36,55.8427],[81.3217,-110.13,55.8427],[81.3217,-99.9,55.8427],[81.3217,-89.67,55.8427],[81.3217,-116.95,55.6695],[81.3217,-106.72,55.6695],[81.3217,-96.49,55.6695],[81.3217,-86.26,55.6695],[87.1115,-123.77,55.6302],[87.1115,-113.54,55.6302],[87.1115,-103.31,55.6302],[87.1115,-93.08,55.6302],[87.1115,-82.85,55.6302],[87.1116,-120.36,55.7838],[87.1116,-110.13,55.7838],[87.1116,-99.9,55.7838],[87.1116,-89.67,55.7838],[87.112,-116.95,55.6603],[87.112,-106.72,55.6603],[87.112,-96.49,55.6603],[87.112,-86.26,55.6603],[92.8917,-123.77,55.5503],[92.8917,-113.54,55.5503],[92.8917,-103.31,55.5503],[92.8917,-93.08,55.5503],[92.8917,-82.85,55.5503],[92.8918,-120.36,55.5497],[92.8918,-110.13,55.5497],[92.8918,-99.9,55.5497],[92.8918,-89.67,55.5497],[92.8924,-116.95,55.6493],[92.8924,-106.72,55.6493],[92.8924,-96.49,55.6493],[92.8924,-86.26,55.6493],[98.6822,-123.77,55.5933],[98.6822,-113.54,55.5933],[98.6822,-103.31,55.5933],[98.6822,-93.08,55.5933],[98.6822,-82.85,55.5933],[98.6818,-120.36,55.5957],[98.6818,-110.13,55.5957],[98.6818,-99.9,55.5957],[98.6818,-89.67,55.5957],[98.6824,-116.95,55.8365],[98.6824,-106.72,55.8365],[98.6824,-96.49,55.8365],[98.6824,-86.26,55.8365],[44.6121,-65.6641,59.8758],[44.6121,-65.8891,60.0258],[44.6121,-66.1141,59.8758],[39.8522,-58.8444,59.8758],[40.0113,-59.0035,60.0258],[40.1704,-59.1626,59.8758],[31.6641,-57.3879,59.8758],[31.8891,-57.3879,60.0258],[32.1141,-57.3879,59.8758],[24.8444,-62.1478,59.8758],[25.0035,-61.9887,60.0258],[25.1626,-61.8296,59.8758],[23.3879,-70.3359,59.8758],[23.3879,-70.1109,60.0258],[23.3879,-69.8859,59.8758],[28.1478,-77.1556,59.8758],[27.9887,-76.9965,60.0258],[27.8296,-76.8374,59.8758],[36.3359,-78.6121,59.8758],[36.1109,-78.6121,60.0258],[35.8859,-78.6121,59.8758],[43.1556,-73.8522,59.8758],[42.9965,-74.0113,60.0258],[42.8374,-74.1704,59.8758],[44.6121,-65.6641,66.1358],[44.6121,-65.8891,66.2857],[44.6121,-66.1141,66.1358],[39.8522,-58.8444,66.1358],[40.0113,-59.0035,66.2857],[40.1704,-59.1626,66.1358],[31.6641,-57.3879,66.1358],[31.8891,-57.3879,66.2857],[32.1141,-57.3879,66.1358],[24.8444,-62.1478,66.1358],[25.0035,-61.9887,66.2857],[25.1626,-61.8296,66.1358],[23.3879,-70.3359,66.1358],[23.3879,-70.1109,66.2857],[23.3879,-69.8859,66.1358],[28.1478,-77.1556,66.1358],[27.9887,-76.9965,66.2857],[27.8296,-76.8374,66.1358],[36.3359,-78.6121,66.1358],[36.1109,-78.6121,66.2857],[35.8859,-78.6121,66.1358],[43.1556,-73.8522,66.1358],[42.9965,-74.0113,66.2857],[42.8374,-74.1704,66.1358],[44.6121,-65.6641,72.3958],[44.6121,-65.8891,72.5457],[44.6121,-66.1141,72.3958],[39.8522,-58.8444,72.3958],[40.0113,-59.0035,72.5457],[40.1704,-59.1626,72.3958],[31.6641,-57.3879,72.3958],[31.8891,-57.3879,72.5457],[32.1141,-57.3879,72.3958],[24.8444,-62.1478,72.3958],[25.0035,-61.9887,72.5457],[25.1626,-61.8296,72.3958],[23.3879,-70.3359,72.3958],[23.3879,-70.1109,72.5457],[23.3879,-69.8859,72.3958],[28.1478,-77.1556,72.3958],[27.9887,-76.9965,72.5457],[27.8296,-76.8374,72.3958],[36.3359,-78.6121,72.3958],[36.1109,-78.6121,72.5457],[35.8859,-78.6121,72.3958],[43.1556,-73.8522,72.3958],[42.9965,-74.0113,72.5457],[42.8374,-74.1704,72.3958],[44.6121,-65.6641,78.6557],[44.6121,-65.8891,78.8057],[44.6121,-66.1141,78.6557],[39.8522,-58.8444,78.6557],[40.0113,-59.0035,78.8057],[40.1704,-59.1626,78.6557],[31.6641,-57.3879,78.6557],[31.8891,-57.3879,78.8057],[32.1141,-57.3879,78.6557],[24.8444,-62.1478,78.6557],[25.0035,-61.9887,78.8057],[25.1626,-61.8296,78.6557],[23.3879,-70.3359,78.6557],[23.3879,-70.1109,78.8057],[23.3879,-69.8859,78.6557],[28.1478,-77.1556,78.6557],[27.9887,-76.9965,78.8057],[27.8296,-76.8374,78.6557],[36.3359,-78.6121,78.6557],[36.1109,-78.6121,78.8057],[35.8859,-78.6121,78.6557],[43.1556,-73.8522,78.6557],[42.9965,-74.0113,78.8057],[42.8374,-74.1704,78.6557],[44.6121,-65.6641,84.9157],[44.6121,-65.8891,85.0658],[44.6121,-66.1141,84.9157],[39.8522,-58.8444,84.9157],[40.0113,-59.0035,85.0658],[40.1704,-59.1626,84.9157],[31.6641,-57.3879,84.9157],[31.8891,-57.3879,85.0658],[32.1141,-57.3879,84.9157],[24.8444,-62.1478,84.9157],[25.0035,-61.9887,85.0658],[25.1626,-61.8296,84.9157],[23.3879,-70.3359,84.9157],[23.3879,-70.1109,85.0658],[23.3879,-69.8859,84.9157],[28.1478,-77.1556,84.9157],[27.9887,-76.9965,85.0658],[27.8296,-76.8374,84.9157],[36.3359,-78.6121,84.9157],[36.1109,-78.6121,85.0658],[35.8859,-78.6121,84.9157],[43.1556,-73.8522,84.9157],[42.9965,-74.0113,85.0658],[42.8374,-74.1704,84.9157],[44.6121,-65.6641,91.1757],[44.6121,-65.8891,91.3258],[44.6121,-66.1141,91.1757],[39.8522,-58.8444,91.1757],[40.0113,-59.0035,91.3258],[40.1704,-59.1626,91.1757],[31.6641,-57.3879,91.1757],[31.8891,-57.3879,91.3258],[32.1141,-57.3879,91.1757],[24.8444,-62.1478,91.1757],[25.0035,-61.9887,91.3258],[25.1626,-61.8296,91.1757],[23.3879,-70.3359,91.1757],[23.3879,-70.1109,91.3258],[23.3879,-69.8859,91.1757],[28.1478,-77.1556,91.1757],[27.9887,-76.9965,91.3258],[27.8296,-76.8374,91.1757],[36.3359,-78.6121,91.1757],[36.1109,-78.6121,91.3258],[35.8859,-78.6121,91.1757],[43.1556,-73.8522,91.1757],[42.9965,-74.0113,91.3258],[42.8374,-74.1704,91.1757],[44.6121,-65.6641,97.4357],[44.6121,-65.8891,97.5857],[44.6121,-66.1141,97.4357],[39.8522,-58.8444,97.4357],[40.0113,-59.0035,97.5857],[40.1704,-59.1626,97.4357],[31.6641,-57.3879,97.4357],[31.8891,-57.3879,97.5857],[32.1141,-57.3879,97.4357],[24.8444,-62.1478,97.4357],[25.0035,-61.9887,97.5857],[25.1626,-61.8296,97.4357],[23.3879,-70.3359,97.4357],[23.3879,-70.1109,97.5857],[23.3879,-69.8859,97.4357],[28.1478,-77.1556,97.4357],[27.9887,-76.9965,97.5857],[27.8296,-76.8374,97.4357],[36.3359,-78.6121,97.4357],[36.1109,-78.6121,97.5857],[35.8859,-78.6121,97.4357],[43.1556,-73.8522,97.4357],[42.9965,-74.0113,97.5857],[42.8374,-74.1704,97.4357],[44.6121,-65.6641,103.6957],[44.6121,-65.8891,103.8458],[44.6121,-66.1141,103.6957],[39.8522,-58.8444,103.6957],[40.0113,-59.0035,103.8458],[40.1704,-59.1626,103.6957],[31.6641,-57.3879,103.6957],[31.8891,-57.3879,103.8458],[32.1141,-57.3879,103.6957],[24.8444,-62.1478,103.6957],[25.0035,-61.9887,103.8458],[25.1626,-61.8296,103.6957],[23.3879,-70.3359,103.6957],[23.3879,-70.1109,103.8458],[23.3879,-69.8859,103.6957],[28.1478,-77.1556,103.6957],[27.9887,-76.9965,103.8458],[27.8296,-76.8374,103.6957],[36.3359,-78.6121,103.6957],[36.1109,-78.6121,103.8458],[35.8859,-78.6121,103.6957],[43.1556,-73.8522,103.6957],[42.9965,-74.0113,103.8458],[42.8374,-74.1704,103.6957],[-70.6765,92.5185,64.3637],[-70.4707,93.1857,64.4137],[-70.5748,93.8762,64.4638],[-70.9681,94.4531,64.3637],[-71.5728,94.8023,64.4137],[-72.2691,94.8545,64.4638],[-72.9191,94.5994,64.3637],[-73.3941,94.0875,64.4137],[-73.5999,93.4202,64.4638],[-73.4958,92.7298,64.3637],[-73.1025,92.1528,64.4137],[-72.4977,91.8037,64.4638],[-71.8014,91.7515,64.3637],[-71.1514,92.0066,64.4137],[-71.3,92.8785,65.4207],[-71.1992,93.4504,65.4707],[-71.4896,93.9534,65.5208],[-72.0353,94.152,65.4207],[-72.581,93.9534,65.4707],[-72.8714,93.4504,65.5208],[-72.7705,92.8785,65.4207],[-72.3257,92.5052,65.4707],[-71.7449,92.5052,65.5208],[-61.1935,88.6125,64.3637],[-61.6685,89.1244,64.4137],[-62.3185,89.3795,64.4638],[-63.0148,89.3273,64.3637],[-63.6195,88.9781,64.4137],[-64.0129,88.4012,64.4638],[-64.1169,87.7107,64.3637],[-63.9111,87.0435,64.4137],[-63.4362,86.5316,64.4638],[-62.7862,86.2765,64.3637],[-62.0898,86.3287,64.4137],[-61.4851,86.6778,64.4638],[-61.0918,87.2548,64.3637],[-60.9877,87.9453,64.4137],[-61.8171,88.2525,65.4207],[-62.2619,88.6258,65.4707],[-62.8427,88.6258,65.5208],[-63.2876,88.2525,65.4207],[-63.3884,87.6806,65.4707],[-63.098,87.1776,65.5208],[-62.5523,86.979,65.4207],[-62.0066,87.1776,65.4707],[-61.7162,87.6806,65.5208],[-53.0693,83.922,64.3637],[-53.7501,83.7666,64.4137],[-54.296,83.3313,64.4638],[-54.599,82.7021,64.3637],[-54.599,82.0039,64.4137],[-54.296,81.3747,64.4638],[-53.7501,80.9394,64.3637],[-53.0693,80.784,64.4137],[-52.3886,80.9394,64.4638],[-51.8426,81.3747,64.3637],[-51.5397,82.0039,64.4137],[-51.5397,82.7021,64.4638],[-51.8426,83.3313,64.3637],[-52.3886,83.7666,64.4137],[-53.0693,83.202,65.4207],[-53.6151,83.0034,65.4707],[-53.9054,82.5004,65.5208],[-53.8046,81.9285,65.4207],[-53.3597,81.5552,65.4707],[-52.7789,81.5552,65.5208],[-52.3341,81.9285,65.4207],[-52.2332,82.5004,65.4707],[-52.5236,83.0034,65.5208]]}});function U1(){let i=document.createElement("canvas");i.width=512,i.height=1024;let e=i.getContext("2d"),t=753;function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}function s(a,c,l,u,d,f){e.strokeStyle="rgb("+f+","+f+","+f+")",e.lineWidth=d,e.beginPath(),e.moveTo(a,c),e.lineTo(l,u),e.stroke()}function r(a,c,l,u,d,f,p){if(s(a,c,a+l,c+u,d,p),!!f)for(let g=1;g<12;g++){let _=g/12,m=g%2?1:-1,h=(1-_*.66)*(.14+n()*.37);r(a+_*l,c+_*u,h*(l*.68+m*u),h*(u*.69-m*l)*.78-3,d*.56,f-1,Math.round(p*(.69+.48*n())))}}s(256,1024,256,155,13,60),s(256,230,256,10,5,90);for(let a=0;a<173;a++){let c=a/173,l=(222-203*c)*(.45+.55*n()),u=830-c*820;r(256,u,l*(a%2?1:-1),l*(.25+n()*.36-.46*c),6-3*c,2,Math.round(60+95*n()+c*47))}let o=new Fs(i);return o.anisotropy=4,o}function Sh(i,e){let t=new dn(new rn(1,1),new Ke({side:gt,uniforms:{needles:{value:U1()},snowfall:e},vertexShader:`varying vec2 st;varying vec3 p;void main(){
   st=uv;p=(instanceMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 st;varying vec3 p;uniform sampler2D needles;uniform float snowfall;
  void main(){
   vec4 ink=texture2D(needles,st);if(ink.a<.34)discard;
   float h=st.y;
   vec3 c=vec3(.056,.129,.143)*(.33+ink.r*.95)*(.65+.56*h);
   float snow=smoothstep(.28,.64,ink.r+.095*sin(p.z*3.1))*(.18+.82*h);
   c=mix(c,vec3(.36,.48,.59),snow*min(.74,snowfall*.44));
   gl_FragColor=vec4(mix(c,vec3(.2,.34,.47),1.-exp(-length(p-cameraPosition)*.00088)),1.);
  }`}),2e4),n=new Mt;return t.count=0,i.add(t),(s,r,o,a,c)=>{for(let l=0;l<4;l++)n.position.set(s,r,o+c*.425),n.rotation.set(Math.PI/2,0,s+l*Math.PI/4,"ZXY"),n.scale.set(a*.57,c*1.15,1),n.updateMatrix(),t.setMatrixAt(t.count++,n.matrix)}}function bh(i,e){let t=[[.488,.109],[.51,.159],[.539,.178],[.566,.176],[.693,.155],[.738,.141],[.789,.107],[.829,.069],[.855,.042]],n=new zs(t.map(([a,c])=>new Fe(c+.004,a-.6715)),48);n.rotateX(Math.PI/2);let s=new dn(n,new Ke({side:gt,vertexShader:"varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;void main(){
   float seam=smoothstep(.009,.026,abs(fract(8.*st.x+.5)-.5));
   vec3 c=vec3(1.,.89,.66)*(.77+.28*sin(st.y*3.14));
   gl_FragColor=vec4(mix(vec3(.32,.18,.065),c,seam),1.);
  }`}),Yo.shades.length);Yo.shades.forEach((a,c)=>s.setMatrixAt(c,new $e().makeTranslation(...a))),i.add(s);let r=new ht;r.setAttribute("position",new st(Yo.flames.flat(),3));let o=new fi(r,new Ke({transparent:!0,depthWrite:!1,blending:Gs,uniforms:e,vertexShader:`uniform float clock;uniform float pixels;varying float brightness;
   void main(){
    vec4 eye=viewMatrix*vec4(position,1.);float d=-eye.z;
    brightness=(.88+.12*sin(clock*3.7+position.y*43.+position.z*28.))*(1.-smoothstep(38.,69.,d));
    eye.z+=.048;gl_Position=projectionMatrix*eye;
    gl_PointSize=clamp(.88*pixels/max(1.,d),6.,146.);
   }`,fragmentShader:`varying float brightness;void main(){
    vec2 q=gl_PointCoord-.5;float r=length(q);
    float flame=exp(-length(q*vec2(1.5,.69))*32.);
    gl_FragColor=vec4(vec3(1.,.56,.18)*(.59*exp(-9.*r)+flame*1.6)*brightness,1.);
   }`}));i.add(o)}var _l=wt(()=>{Un();Mh()});var Th,wh=wt(()=>{Th=[[90,-130,63.13,511.697],[90,-130,65.84,221],[76.83,-130,66,245.395],[77.87,-130,58.41,103.68],[103.17,-130,66,245.395],[102.13,-130,58.41,103.68],[90,-119,63.13,489.026],[90,-119,65.84,221],[76.83,-119,66,245.395],[77.87,-119,58.41,103.68],[103.17,-119,66,245.395],[102.13,-119,58.41,103.68],[90,-108,63.13,500.272],[90,-108,65.84,221],[76.83,-108,66,245.395],[77.87,-108,58.41,103.68],[103.17,-108,66,245.395],[102.13,-108,58.41,103.68],[90,-97,63.13,505.036],[90,-97,65.84,221],[76.83,-97,66,245.395],[77.87,-97,58.41,103.68],[103.17,-97,66,245.395],[102.13,-97,58.41,103.68],[90,-86,63.13,513.102],[90,-86,65.84,221],[76.83,-86,66,245.395],[77.87,-86,58.41,103.68],[103.17,-86,66,245.395],[102.13,-86,58.41,103.68],[90,-78,63.13,505.339],[90,-78,65.84,221],[76.83,-78,66,245.395],[77.87,-78,58.41,103.68],[103.17,-78,66,245.395],[102.13,-78,58.41,103.68],[90,-124.86,61.86,685.72],[84.29,-44.34,56.98,423.774],[81.69,-36.11,63.84,314.71],[95.71,-44.34,56.98,423.774],[98.31,-36.11,63.84,314.71],[59.406,-6.538,59.18,124.304],[54.254,-13.722,59.18,124.304],[48.241,1.47,59.18,124.304],[43.089,-5.714,59.18,124.304],[37.076,9.478,59.18,124.304],[31.923,2.294,59.18,124.304],[25.91,17.486,59.18,124.304],[20.758,10.303,59.18,124.304],[14.745,25.494,59.18,124.304],[9.593,18.311,59.18,124.304],[3.58,33.502,59.18,124.304],[-1.572,26.319,59.18,124.304],[43.671,-66.076,59.99,187.285],[32.076,-58.329,59.99,187.285],[24.329,-69.924,59.99,187.285],[35.924,-77.671,59.99,187.285],[34,-68,61.79,382.454],[39.478,-59.802,66.25,187.285],[25.802,-62.522,66.25,187.285],[28.522,-76.198,66.25,187.285],[42.198,-73.478,66.25,187.285],[34,-68,68.05,382.454],[43.671,-66.076,72.51,187.285],[32.076,-58.329,72.51,187.285],[24.329,-69.924,72.51,187.285],[35.924,-77.671,72.51,187.285],[34,-68,74.31,382.454],[39.478,-59.802,78.77,187.285],[25.802,-62.522,78.77,187.285],[28.522,-76.198,78.77,187.285],[42.198,-73.478,78.77,187.285],[34,-68,80.57,382.454],[43.671,-66.076,85.03,187.285],[32.076,-58.329,85.03,187.285],[24.329,-69.924,85.03,187.285],[35.924,-77.671,85.03,187.285],[34,-68,86.83,382.454],[39.478,-59.802,91.29,187.285],[25.802,-62.522,91.29,187.285],[28.522,-76.198,91.29,187.285],[42.198,-73.478,91.29,187.285],[34,-68,93.09,382.454],[43.671,-66.076,97.55,187.285],[32.076,-58.329,97.55,187.285],[24.329,-69.924,97.55,187.285],[35.924,-77.671,97.55,187.285],[34,-68,99.35,382.454],[39.478,-59.802,103.81,187.285],[25.802,-62.522,103.81,187.285],[28.522,-76.198,103.81,187.285],[42.198,-73.478,103.81,187.285],[34,-68,105.61,382.454],[34,-68,109.41,828.267],[-72.498,-181.399,57.31,65.85],[-72.707,-182.6,55.787,65.85],[-73.064,-183.716,54.021,65.85],[-74.353,-184.293,53.538,65.85],[-75.536,-184.932,54.181,65.85],[-75.729,-186.142,54.914,65.85],[-75.887,-187.373,56.541,65.85],[-124.498,-271.465,58.54,169.02],[-82.323,50.284,62.39,927.331],[-73.816,40.718,66.92,417.269],[-75.056,44.737,55.31,87.384],[-78.122,47.22,55.31,87.384],[-80.605,44.153,55.31,87.384],[-77.539,41.67,55.31,87.384],[-85.697,43.721,57.21,130.313],[-81.137,51.619,57.21,130.313],[-74.525,37.271,57.21,130.313],[-69.965,45.169,57.21,130.313],[-73.53,90.714,57.679,13.145],[-71.209,89.374,57.679,13.145],[-69.369,88.311,57.679,13.145],[-67.048,86.971,57.679,13.145],[-65.208,85.909,57.679,13.145],[-62.887,84.569,57.679,13.145],[-61.047,83.506,57.679,13.145],[-58.726,82.166,57.679,13.145],[-56.885,81.104,57.679,13.145],[-54.564,79.764,57.679,13.145],[-70.54,95.892,57.679,13.145],[-68.219,94.552,57.679,13.145],[-66.379,93.49,57.679,13.145],[-64.058,92.15,57.679,13.145],[-62.218,91.087,57.679,13.145],[-59.897,89.747,57.679,13.145],[-58.057,88.685,57.679,13.145],[-55.736,87.345,57.679,13.145],[-53.895,86.282,57.679,13.145],[-51.574,84.942,57.679,13.145],[-72.035,93.303,64.55,780.888],[-62.552,87.828,64.55,780.888],[-53.069,82.353,64.55,780.888],[-80.611,92.55,66.83,193.494],[-81.181,91.563,59.27,75.327],[-81.181,91.563,63.69,75.327],[-75.671,101.106,66.83,193.494],[-75.101,102.093,59.27,75.327],[-75.101,102.093,63.69,75.327],[-78.141,96.828,67.43,375],[-72.817,88.05,66.83,193.494],[-73.387,87.063,59.27,75.327],[-73.387,87.063,63.69,75.327],[-67.877,96.606,66.83,193.494],[-67.307,97.593,59.27,75.327],[-67.307,97.593,63.69,75.327],[-70.347,92.328,67.43,375],[-65.022,83.55,66.83,193.494],[-65.592,82.563,59.27,75.327],[-65.592,82.563,63.69,75.327],[-60.082,92.106,66.83,193.494],[-59.512,93.093,59.27,75.327],[-59.512,93.093,63.69,75.327],[-62.552,87.828,67.43,375],[-57.228,79.05,66.83,193.494],[-57.798,78.063,59.27,75.327],[-57.798,78.063,63.69,75.327],[-52.288,87.606,66.83,193.494],[-51.718,88.593,59.27,75.327],[-51.718,88.593,63.69,75.327],[-54.758,83.328,67.43,375],[-49.434,74.55,66.83,193.494],[-50.004,73.563,59.27,75.327],[-50.004,73.563,63.69,75.327],[-44.494,83.106,66.83,193.494],[-43.924,84.093,59.27,75.327],[-43.924,84.093,63.69,75.327],[-46.964,78.828,67.43,375],[-80.618,98.258,64.49,463.69],[-77.509,96.463,59.56,224.208],[-44.487,77.398,64.49,463.69],[-47.596,79.193,59.56,224.208],[10.335,130.213,52.55,240.416],[8.103,129.615,64.17,396.614],[1.97,135.042,52.55,240.416],[2.567,132.811,64.17,396.614],[-2.86,126.677,52.55,240.416],[-.629,127.275,64.17,396.614],[5.505,121.848,52.55,240.416],[4.907,124.079,64.17,396.614],[-.263,121.517,56.67,395.434],[-30.791,148.38,54.84,247.625],[-25.201,145.152,54.84,247.625],[-19.611,141.925,54.84,247.625],[-14.021,138.697,54.84,247.625],[-8.43,135.47,54.84,247.625],[-28.271,146.925,59.56,210.401],[-19.611,141.925,59.56,210.401],[-10.951,136.925,59.56,210.401],[15.905,121.42,54.84,247.625],[21.495,118.192,54.84,247.625],[27.085,114.965,54.84,247.625],[32.675,111.737,54.84,247.625],[38.266,108.51,54.84,247.625],[18.425,119.965,59.56,210.401],[27.085,114.965,59.56,210.401],[35.746,109.965,59.56,210.401],[-5.068,113.194,56.84,278.412],[12.842,144.215,56.84,278.412],[90.67,32.51,51.96,110.16],[115.23,32.51,41.64,110.16],[115.23,49.57,34.87,110.16],[135.71,49.57,26.43,110.16],[145.14,35.28,20.38,110.16],[162.54,35.28,13.18,110.16],[162.54,60,4.61,110.16],[193.67,60,5.41,227.39],[183.22,60,5.41,227.39],[174.83,60,5.41,227.39],[200.01,54.69,3.81,90.057],[200.01,65.31,3.81,90.057],[194.72,60,5.498,147.845],[184.4,60,6.296,147.669],[174.08,60,5.498,144.082],[188.01,52.208,5.719,225.395],[173.819,56.544,4.237,103.453],[188.01,67.792,5.719,218.471],[173.819,63.456,4.237,106.004],[147.64,-22.09,3.42,154.362],[147.64,-15.13,3.42,154.362],[136.98,-22.09,3.42,154.362],[136.98,-15.13,3.42,154.362],[126.32,-22.09,3.42,154.362],[126.32,-15.13,3.42,154.362],[125.74,-16.64,6.83,294.329],[124.859,-21.344,4.859,54.606],[124.859,-15.876,4.859,54.354],[130.754,-18.61,4.119,225.788],[-246.561,-139.724,99.66,147.647],[-242.81,-143.587,102.03,257.95],[-235.526,-141.372,100.9,231],[-185.137,-276.315,55.21,109.542],[-187.069,-269.542,55.11,68.278],[-179.387,-275.757,55.045,27.173],[-175.775,-269.503,55.045,26.974],[-185.641,-272.146,55.045,27.297],[-189.194,-265.294,54.865,18.918],[-218.143,61.748,69.87,242.053],[90,-69.937,64.33,763.139],[90,-69.937,64.64,308],[90,-64.013,64.503,763.139],[90,-64.013,64.813,308],[90,-57.987,64.33,763.139],[90,-57.987,64.64,308],[90,-52.739,64.503,763.139],[90,-52.739,64.813,308],[75.31,-67.11,64.04,391.196],[83.63,-67.11,57.62,160.296],[75.31,-61,64.04,391.196],[83.63,-61,57.62,160.296],[75.31,-54.89,64.04,391.196],[83.63,-54.89,57.62,160.296],[104.69,-67.11,64.04,391.196],[96.37,-67.11,57.62,160.296],[104.69,-61,64.04,391.196],[96.37,-61,57.62,160.296],[104.69,-54.89,64.04,391.196],[96.37,-54.89,57.62,160.296],[90,-50.68,66.22,323.221],[90,-69,58.69,409.921],[-122.606,-268.246,56.157,139],[-116.941,-258.208,54.681,139],[-111.275,-247.346,53.794,139],[-103.429,-233.384,53.106,139],[-92.954,-217.407,52.63,139],[-84.352,-203.293,53.863,139],[-76.996,-189.52,55.603,139],[-124.345,-271.129,58.008,258],[-117.618,-259.466,56.193,205],[-108.443,-242.032,54.892,205],[-99.978,-227.956,54.182,205],[-89.315,-211.734,54.292,205],[-79.811,-194.843,56.338,205],[-60.821,-147.934,89.28,257],[-49.355,-154.554,89.28,157],[-58.812,-154.094,102.3,286],[-100.056,-14.291,144.67,153],[-88.45,-13.831,147.12,123],[-179.46,-276.04,55.024,52],[-182.25,-276.38,55.34,27],[-178.03,-283.68,63.12,486],[-201.674,238.347,76.78,104],[-202.942,238.892,74.22,97],[-193.74,265.598,76.78,115.646],[-195.105,265.8,74.22,97],[-193.986,289.772,76.78,109.617],[-195.338,289.496,74.22,97],[-201.981,306.993,76.78,95.063],[-203.016,306.08,74.22,97],[-216.129,315.162,79.48,94.073],[-216.403,313.809,76.92,97],[-235.041,313.475,79.48,108.15],[-234.604,312.166,76.92,97],[-256.099,301.602,79.48,115.928],[-255.242,300.52,76.92,97],[-275.732,281.104,79.48,105.603],[-274.626,280.279,76.92,97],[-290.704,255.172,77.58,92.845],[-289.437,254.626,75.02,97],[-298.639,227.92,77.58,97.017],[-297.274,227.718,75.02,97],[-298.393,203.746,77.58,111.788],[-297.041,204.022,75.02,97],[-290.398,186.525,77.58,114.738],[-289.363,187.438,75.02,97],[-276.249,178.357,75.28,101.391],[-275.976,179.71,72.72,97],[-257.338,180.043,75.28,92.004],[-257.775,181.352,72.72,97],[-236.279,191.917,75.28,100.823],[-237.137,192.998,72.72,97],[-216.646,212.415,75.28,114.464],[-217.753,213.24,72.72,97],[-92.855,77.711,58.94,102],[-87.779,74.78,58.94,102],[-82.704,71.85,58.94,102],[-77.628,68.919,58.94,102],[-87.412,87.139,58.94,66],[-82.336,84.208,58.94,66],[-77.261,81.278,58.94,66],[-72.185,78.347,58.94,66],[-67.109,75.417,58.94,66],[-62.033,72.486,58.94,66],[-95.633,83.51,58.83,121],[-73.012,69.355,58.683,22.028],[-70.688,73.38,58.683,22.028],[-71.915,65.922,58.48,23.001],[-67.827,63.562,58.48,22.655],[-69.834,70.705,59.811,169.307],[-69.834,70.705,59.035,23.52],[-64.759,67.774,59.973,144.247],[-64.759,67.774,59.197,20.02],[-69.569,65.956,60.063,51],[-70.103,71.01,60.56,47],[-82.801,74.072,60.336,41],[-81.478,73.542,59.202,26],[-80.151,73.728,57.375,7.7],[-75.511,77.571,57.541,7.7],[-76.523,71.634,57.685,7.7],[-75.004,69.232,58.592,16.152],[-82.355,76.575,58.501,14.731],[-71.059,76.065,58.592,16.152],[-80.239,80.24,58.501,14.731],[-77.364,75.236,59.951,180.516],[-77.364,75.236,59.175,25.62],[-81.528,73.983,60.75,37],[-78.234,79.688,60.75,37],[-76.419,71.033,60.75,37],[-73.125,76.739,60.75,37],[-87.243,80.29,60.388,67],[-86.829,84.385,57.612,8.34],[-84.035,82.772,57.612,8.34],[-92.224,82.444,59.028,22.68],[-89.976,86.338,59.028,22.68],[-87.634,81.224,60.082,123.411],[-87.634,81.224,59.306,17.36],[-85.336,77.967,60.446,76],[-86.367,84.279,60.562,58],[-96.235,84.9,58.599,24.123],[-94.572,87.78,58.846,24.123],[-92.299,91.717,58.629,24.123],[-91,88.162,58.703,18.045],[-91.167,90.227,60.743,63],[-93.706,85.432,60.386,42],[-92.501,88.277,56.598,13],[-84.165,104.043,57.678,8.25],[-81.832,102.696,57.678,8.25],[-86.156,99.073,60.367,142.235],[-86.156,99.073,59.591,20.02],[-88.653,95.002,60.812,79.6],[-83.808,103.394,60.812,79.6],[-83.789,97.594,58.395,21.165],[-81.603,101.379,58.395,21.165],[-83.086,99.638,60.225,54],[-89.191,95.368,61.051,48],[-84.3,102.038,59.235,62],[-87.057,97.871,60.029,57],[-78.632,91.496,66.351,189],[-73.769,99.919,66.351,189],[49.68,-68,59.12,45],[48.48643106977698,-61.99952378051539,59.12,45],[45.08743432900506,-56.91256567099494,59.12,45],[40.00047621948461,-53.51356893022302,59.12,45],[34,-52.32,59.12,45],[27.999523780515393,-53.51356893022302,59.12,45],[22.912565670994937,-56.91256567099494,59.12,45],[19.513568930223023,-61.99952378051539,59.12,45],[18.32,-68,59.12,45],[19.513568930223023,-74.00047621948461,59.12,45],[22.912565670994933,-79.08743432900506,59.12,45],[27.999523780515382,-82.48643106977697,59.12,45],[34,-83.68,59.12,45],[40.00047621948461,-82.48643106977697,59.12,45],[45.08743432900506,-79.08743432900506,59.12,45],[48.48643106977697,-74.00047621948461,59.12,45],[49.68,-68,65.38,45],[48.48643106977698,-61.99952378051539,65.38,45],[45.08743432900506,-56.91256567099494,65.38,45],[40.00047621948461,-53.51356893022302,65.38,45],[34,-52.32,65.38,45],[27.999523780515393,-53.51356893022302,65.38,45],[22.912565670994937,-56.91256567099494,65.38,45],[19.513568930223023,-61.99952378051539,65.38,45],[18.32,-68,65.38,45],[19.513568930223023,-74.00047621948461,65.38,45],[22.912565670994933,-79.08743432900506,65.38,45],[27.999523780515382,-82.48643106977697,65.38,45],[34,-83.68,65.38,45],[40.00047621948461,-82.48643106977697,65.38,45],[45.08743432900506,-79.08743432900506,65.38,45],[48.48643106977697,-74.00047621948461,65.38,45],[49.68,-68,71.64,45],[48.48643106977698,-61.99952378051539,71.64,45],[45.08743432900506,-56.91256567099494,71.64,45],[40.00047621948461,-53.51356893022302,71.64,45],[34,-52.32,71.64,45],[27.999523780515393,-53.51356893022302,71.64,45],[22.912565670994937,-56.91256567099494,71.64,45],[19.513568930223023,-61.99952378051539,71.64,45],[18.32,-68,71.64,45],[19.513568930223023,-74.00047621948461,71.64,45],[22.912565670994933,-79.08743432900506,71.64,45],[27.999523780515382,-82.48643106977697,71.64,45],[34,-83.68,71.64,45],[40.00047621948461,-82.48643106977697,71.64,45],[45.08743432900506,-79.08743432900506,71.64,45],[48.48643106977697,-74.00047621948461,71.64,45],[49.68,-68,77.9,45],[48.48643106977698,-61.99952378051539,77.9,45],[45.08743432900506,-56.91256567099494,77.9,45],[40.00047621948461,-53.51356893022302,77.9,45],[34,-52.32,77.9,45],[27.999523780515393,-53.51356893022302,77.9,45],[22.912565670994937,-56.91256567099494,77.9,45],[19.513568930223023,-61.99952378051539,77.9,45],[18.32,-68,77.9,45],[19.513568930223023,-74.00047621948461,77.9,45],[22.912565670994933,-79.08743432900506,77.9,45],[27.999523780515382,-82.48643106977697,77.9,45],[34,-83.68,77.9,45],[40.00047621948461,-82.48643106977697,77.9,45],[45.08743432900506,-79.08743432900506,77.9,45],[48.48643106977697,-74.00047621948461,77.9,45],[49.68,-68,84.16,45],[48.48643106977698,-61.99952378051539,84.16,45],[45.08743432900506,-56.91256567099494,84.16,45],[40.00047621948461,-53.51356893022302,84.16,45],[34,-52.32,84.16,45],[27.999523780515393,-53.51356893022302,84.16,45],[22.912565670994937,-56.91256567099494,84.16,45],[19.513568930223023,-61.99952378051539,84.16,45],[18.32,-68,84.16,45],[19.513568930223023,-74.00047621948461,84.16,45],[22.912565670994933,-79.08743432900506,84.16,45],[27.999523780515382,-82.48643106977697,84.16,45],[34,-83.68,84.16,45],[40.00047621948461,-82.48643106977697,84.16,45],[45.08743432900506,-79.08743432900506,84.16,45],[48.48643106977697,-74.00047621948461,84.16,45],[49.68,-68,90.42,45],[48.48643106977698,-61.99952378051539,90.42,45],[45.08743432900506,-56.91256567099494,90.42,45],[40.00047621948461,-53.51356893022302,90.42,45],[34,-52.32,90.42,45],[27.999523780515393,-53.51356893022302,90.42,45],[22.912565670994937,-56.91256567099494,90.42,45],[19.513568930223023,-61.99952378051539,90.42,45],[18.32,-68,90.42,45],[19.513568930223023,-74.00047621948461,90.42,45],[22.912565670994933,-79.08743432900506,90.42,45],[27.999523780515382,-82.48643106977697,90.42,45],[34,-83.68,90.42,45],[40.00047621948461,-82.48643106977697,90.42,45],[45.08743432900506,-79.08743432900506,90.42,45],[48.48643106977697,-74.00047621948461,90.42,45],[49.68,-68,96.68,45],[48.48643106977698,-61.99952378051539,96.68,45],[45.08743432900506,-56.91256567099494,96.68,45],[40.00047621948461,-53.51356893022302,96.68,45],[34,-52.32,96.68,45],[27.999523780515393,-53.51356893022302,96.68,45],[22.912565670994937,-56.91256567099494,96.68,45],[19.513568930223023,-61.99952378051539,96.68,45],[18.32,-68,96.68,45],[19.513568930223023,-74.00047621948461,96.68,45],[22.912565670994933,-79.08743432900506,96.68,45],[27.999523780515382,-82.48643106977697,96.68,45],[34,-83.68,96.68,45],[40.00047621948461,-82.48643106977697,96.68,45],[45.08743432900506,-79.08743432900506,96.68,45],[48.48643106977697,-74.00047621948461,96.68,45],[49.68,-68,102.94,45],[48.48643106977698,-61.99952378051539,102.94,45],[45.08743432900506,-56.91256567099494,102.94,45],[40.00047621948461,-53.51356893022302,102.94,45],[34,-52.32,102.94,45],[27.999523780515393,-53.51356893022302,102.94,45],[22.912565670994937,-56.91256567099494,102.94,45],[19.513568930223023,-61.99952378051539,102.94,45],[18.32,-68,102.94,45],[19.513568930223023,-74.00047621948461,102.94,45],[22.912565670994933,-79.08743432900506,102.94,45],[27.999523780515382,-82.48643106977697,102.94,45],[34,-83.68,102.94,45],[40.00047621948461,-82.48643106977697,102.94,45],[45.08743432900506,-79.08743432900506,102.94,45],[48.48643106977697,-74.00047621948461,102.94,45]]});var Ah,Eh=wt(()=>{Ah=[[.73,.56,.36],[.55,.44,.3],[.37,.32,.24],[.22,.18,.14],[.08,.13,.18],[.15,.18,.23],[.64,.57,.44],[.34,.28,.22],[.59,.44,.28],[.85,.7,.47],[.94,.79,.57],[.49,.39,.27],[.19,.16,.15],[.13,.16,.18],[.17,.35,.32],[.19,.06,.03],[.11,.06,.04],[.42,.23,.12],[.85,.56,.16],[1,.62,.18],[.06,.06,.05],[.05,.04,.04],[.02,.02,.04],[.02,.05,.07],[.06,.12,.18],[.49,.18,.06],[.93,.42,.09],[.11,.08,.09],[1,.87,.3],[1,1,.68],[.95,.83,.61],[.17,.38,.38],[.07,.16,.33],[.03,.2,.14],[.57,.07,.07],[.92,.54,.09],[1,.65,.14],[1,1,.51],[.1,.35,.46],[.39,.07,.06],[.03,.11,.24],[1,.95,.61],[.12,.42,.27],[.02,.04,.09],[.23,.46,.42],[.22,.27,.11],[.44,.32,.2],[.14,.07,.04],[.04,.06,.03],[.05,.09,.05],[.09,.14,.05],[.17,.21,.05],[.25,.17,.04],[.23,.08,.03],[.37,.16,.04],[.4,.28,.07],[.04,.05,.02],[.1,.13,.04],[.24,.22,.11],[.18,.15,.13],[.03,.18,.25],[.32,.43,.51],[.19,.31,.08],[.18,.14,.1],[.08,.16,.14],[.29,.04,.04],[.07,.03,.04],[.37,.11,.05],[.02,.03,.05],[.13,.07,.04],[.1,.2,.15],[.35,.18,.07],[.26,.13,.08],[.26,.23,.27],[.08,.07,.04],[.04,.08,.08],[.54,.35,.14],[.82,.61,.34],[.07,.14,.09],[.13,.05,.03],[.27,.11,.05],[.93,.56,.26],[.2,.35,.43],[.77,.67,.51],[.05,.11,.12],[.37,.21,.12],[.56,.21,.12],[.21,.35,.09],[.09,.23,.08],[1,.59,.04],[.22,.27,.56],[1,.19,.13],[.19,.13,.09],[.15,.38,.37],[.63,.87,.97],[.8,.8,.8],[.16,.25,.27],[.01,.01,.01],[.18,.13,.07],[.08,.15,.03],[.61,.34,.11],[.06,.04,.02],[.61,.34,.11],[.01,.04,.02],[.12,.17,.05],[.2,.24,.04],[.74,.27,.18],[.24,.16,.11],[.24,.16,.11],[.24,.16,.11],[.42,.23,.12],[.19,.06,.03],[.24,.16,.11],[.8,.8,.8],[.33,.32,.07],[.03,.05,.04],[.37,.09,.03],[.24,.1,.03],[.28,.22,.09],[.54,.29,.1],[1,.52,.06],[.45,.08,.01],[.36,.14,.03],[.06,.09,.03],[.22,.17,.04],[.33,.33,.3],[.84,.43,.15],[.17,.13,.04],[.47,.34,.12],[.75,.93,.93],[.91,.98,.99],[.49,.39,.27],[.08,.13,.18],[.08,.14,.03],[.12,.17,.06],[.05,.08,.05],[.33,.2,.06],[.19,.21,.04],[.12,.11,.03],[.29,.1,.17],[.46,.33,.12],[.24,.28,.06],[.01,.01,0],[.05,.01,.01],[.03,.01,.01],[.74,.65,.47],[.74,.65,.47],[.15,.01,.01],[0,.01,.01],[.45,.23,.05],[.07,.01,.01],[.17,.14,.09],[.04,.02,.01],[.04,.01,.01],[.02,.03,.01],[.01,.01,.01],[.15,.05,.02],[1,.53,.15],[.02,.01,.01],[.07,.03,.02],[.01,.02,.01],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.6,.38,.21],[.09,.02,0],[.51,.33,.12],[.01,0,0],[1,.61,.16],[1,.61,.16],[1,.61,.16],[1,.61,.16],[1,.61,.16],[1,.61,.16],[.12,.04,.01],[.31,.17,.07],[.08,.02,.02],[.08,.02,.02],[.08,.02,.02],[.01,.01,.02],[.41,.34,.23],[.22,.08,.02],[.05,.02,.01],[.02,.04,.03],[0,.01,.01],[.3,.08,.02],[.12,.06,.04],[.26,.16,.07],[.55,.38,.22],[.47,.23,.07],[.16,.13,.02],[.02,0,.01],[.8,.8,.8],[.01,.03,.02],[.02,.03,.02],[.02,.04,.02],[.02,.03,.02],[.04,.06,.02],[.02,.02,.02],[.67,.61,.49],[.02,.03,.08],[.01,.04,.03],[.24,.02,.02],[.5,.22,.02],[.67,.61,.46],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8]]});async function ls(i){let e;if(window[i]){let t=window[i];if(window[i]=null,Uint8Array.fromBase64)e=new Response(Uint8Array.fromBase64(t));else{let n=atob(t),s=new Uint8Array(n.length);for(let r=0;r<n.length;r++)s[r]=n.charCodeAt(r);e=new Response(s)}}else e=await fetch("assets/"+i.toLowerCase()+".gz");if(!e.ok)throw new Error(i+" "+e.status);return new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}async function Ch(i,e){let t=await ls("WORLD"),n=0,s=new DataView(t.buffer),r=()=>(n+=4,s.getUint32(n-4,!0)),o=()=>(n+=4,s.getFloat32(n-4,!0)),a=[];function c(m,h){m.computeBoundingBox(),m.computeBoundingSphere();let b=new ut(m,e);b.level=h,b.matrixAutoUpdate=!1,i.add(b),a.push(b)}function l(m,h,b,w){let v=new ht;return v.setAttribute("position",new qe(m,3)),v.setAttribute("kind",new qe(h,1)),v.setAttribute("heat",new qe(b,1,!0)),w&&(v.setAttribute("visibility",new qe(new Uint8Array(h.length).fill(160),1,!0)),v.setAttribute("outdoors",new qe(new Uint8Array(h.length),1,!0))),w&&v.setAttribute("uv",new qe(w,2)),v}for(;;){let m=r();if(m===10)break;let h=r(),b=r(),w=[o(),o(),o()],v=[o(),o(),o()],A=new Float32Array(h*3);for(let P=0;P<3;P++,n+=h*2)for(let S=0;S<h;S++)A[S*3+P]=w[P]+(t[n+S]+256*t[n+h+S])*v[P];let T=l(A,t.slice(n,n+h),t.slice(n+h,n+2*h));n+=2*h,T.setAttribute("visibility",new qe(t.slice(n,n+h),1,!0)),T.setAttribute("outdoors",new qe(t.slice(n+h,n+2*h),1,!0)),n+=2*h;let C=new Uint16Array(b);for(let P=0,S=0;P<b;P++)C[P]=S=S+t[n+P]+256*t[n+b+P]&65535;n+=b*2,T.setIndex(new qe(C,1)),c(T,m)}let u=r();for(let m=0;m<u;m+=12e3){let h=Math.min(12e3,u-m),b=new Float32Array(h*3),w=new Float32Array(h*2),v=new Uint8Array(h),A=new Uint8Array(h);for(let T=0;T<h;T++)b[3*T]=o(),b[3*T+1]=o(),b[3*T+2]=o(),w[T*2]=o(),w[T*2+1]=o(),v[T]=o(),A[T]=o()*255;c(l(b,v,A,w),1)}let d=e?.uniforms?.snowfall||{value:0},f=typeof document>"u"?()=>{}:Sh(i,d),p=new dn(new Bs(1,1,7,1),new Ke({uniforms:{snowfall:d},vertexShader:`varying vec3 p;varying float h; void main(){
   h=position.y+.5; p=(instanceMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 p;varying float h;uniform float snowfall;void main(){
    vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    float bark=fract(sin(dot(floor(p*5.),vec3(.48,15.3,3.2)))*1524.);
    if(h<.07+bark*.09) discard;
    vec3 c=vec3(.045,.103,.118)*(.87+.28*bark)*(.55+max(dot(n,vec3(-.6,-.4,.6)),0.)+.45*h);
    c+=vec3(.112,.157,.205)*smoothstep(.23,.92,h)*(.41+.59*bark)*min(1.55,snowfall);
    gl_FragColor=vec4(mix(c,vec3(.2,.32,.46),1.-exp(-length(p-cameraPosition)*.00094)),1.);
  }`}),4e4),g=0,_=new Mt;for(;n<t.length;){let m=o(),h=o(),b=o(),w=o(),v=o(),A=o(),T=o();T===1&&f(m,h,b,w,A);for(let C=0;C<(T===1?1:2);C++)_.position.set(m,h,b+A*(T===1?.47:.39+.2*C)),_.scale.set(w*(T===1?.108:.48-.14*C),A*(T===1?.72:.87),v*(T===1?.108:.48-.14*C)),_.rotation.set(Math.PI/2,m+C,.086*Math.sin(m+C*8)),_.updateMatrix(),p.setMatrixAt(g++,_.matrix)}return p.count=g,i.add(p),a}function Rh(){let i=new Uint8Array(1024);for(let[t,n]of Ah.entries()){let s=n.map(o=>Math.pow(o,.55));[0,1,9,10,11].includes(t)&&(s[2]*=1.12),[4,5,13].includes(t)&&s.splice(0,3,.21,.32,.44),(t===58||t===59)&&s.splice(0,3,.27,.32,.34);let r=0;[28,81,100,102,122,126,149,157,170,174,175,176,177,178,179].includes(t)&&(r=255),t===25&&(r=180),t===26&&(r=239),t===27&&(r=75),t===24&&(r=36),(t===31||t===44)&&(r=95),i.set([...s.map(o=>Math.min(255,255*o)),r],t*4)}let e=new sn(i,256,1);return e.needsUpdate=!0,e}function Ih(i){let e=new hn,t=new Zo,n=new Zo(999,999,999),s=new $t,r=new Zo,o=new Zo,a=[];function c(l){if(!(n.distanceToSquared(l)<2.25)){n.copy(l),s.min.copy(l),s.max.copy(l),s.expandByScalar(2.2),a=[];for(let u of i){let d=u.geometry;if(!d.index||!s.intersectsBox(d.boundingBox))continue;let f=d.attributes.position,p=d.solid||d.index.array;for(let g=0;g<p.length;g+=3)e.a.fromBufferAttribute(f,p[g]),e.b.fromBufferAttribute(f,p[g+1]),e.c.fromBufferAttribute(f,p[g+2]),s.intersectsTriangle(e)&&a.push(e.clone())}}}return(l,u,d)=>{let f=d?1:Math.max(1,Math.ceil(u.length()/.105));o.copy(u).divideScalar(f);for(let p=0;p<f;p++){if(l.add(o),!d){c(l);for(let g of a){g.closestPointToPoint(l,t),r.subVectors(l,t);let _=r.lengthSq();_<.04&&_>1e-11&&l.addScaledVector(r,.2/Math.sqrt(_)-1)}}l.x=mn.clamp(l.x,-595,760),l.y=mn.clamp(l.y,-595,595)}}}var Zo,Ks=wt(()=>{_l();Un();Eh();Zo=F});async function Ph(i){let e=Th.map(c=>new at(...c)),t={lamps:{value:e.slice(0,24)},clock:{value:0},palette:{value:Rh()},reflecting:{value:!1},waterTex:{value:null}};await Promise.all(["wall","rock","roof","wood","floor","sky","atlas","medieval_blocks_02","monastery_stone_floor","dark_wood","rock_surface","roof_slates_03"].map(async c=>{let l=await new Hs().loadAsync(window.PICS?.[c]||"assets/"+c+".jpg");l.wrapS=ui,c!=="sky"&&(l.wrapT=ui),l.anisotropy=4,t[c+"Map"]={value:l}}));let n=new Ke({uniforms:t,side:gt,vertexShader:`attribute float kind,heat,visibility,outdoors;
 varying float warm,access,daylight;varying vec2 st;varying vec3 p;flat varying float id;
 void main(){p=position;st=uv;id=kind;warm=heat;access=visibility;daylight=outdoors;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:xl+`
 uniform sampler2D wallMap,rockMap,roofMap,woodMap,floorMap,palette,atlasMap;
 uniform bool reflecting;
 uniform sampler2D medieval_blocks_02Map,monastery_stone_floorMap,dark_woodMap,rock_surfaceMap,roof_slates_03Map;
 uniform vec4 lamps[24];
 varying float warm,access,daylight;varying vec2 st;flat varying float id;
 void main(){
 if(reflecting&&p.z<0.)discard;
 vec3 n=normalize(cross(dFdx(p),dFdy(p)));
 vec3 a=abs(n);
 vec2 q=(a.z>max(a.x,a.y))?p.xy:(a.x>a.y?p.yz:p.xz);
 vec4 pal=texture2D(palette,vec2((id+.5)/256.,.5));
 vec3 base=pal.rgb;
 float dist=length(cameraPosition-p);
 vec3 v=normalize(cameraPosition-p);
 float tex=1.;
 bool art=(id>=161.&&id<=169.)||id==145.||id==146.||(id>=182.&&id<=184.);
 bool stone=(id<=12.&&id!=4.&&id!=5.)||id==131.||id==211.||id==212.;
 bool roof=id==4.||id==5.||id==13.||id==63.;
 bool rock=id==58.||id==59.||id==61.||id==64.;
 bool metal=id==18.||id==19.||id==156.||id==187.||id==188.;

 vec2 slope=vec2(0.);
 if(stone){
  vec2 uv=q*(a.z>.7?.165:.135);
  tex=a.z>.7?texture2D(floorMap,uv).r:texture2D(wallMap,uv).r;
  slope=((a.z>.7?texture2D(monastery_stone_floorMap,uv):texture2D(medieval_blocks_02Map,uv)).rg-.5)*1.12;
 }else if(roof){
  vec2 uv=vec2(dot(p.xy,normalize(vec2(-n.y,n.x)+.00001)),p.z)*.26;
  tex=texture2D(roofMap,uv).r;
  slope=(texture2D(roof_slates_03Map,uv).rg-.5)*1.6;
 }else if(rock){
  tex=texture2D(rockMap,q*.037).r*.48+texture2D(rockMap,q*.145).r*.52;
  slope=(texture2D(rock_surfaceMap,q*.088).rg-.5)*2.;
  if(id==58.)base=mix(vec3(.305,.307,.31),vec3(.20,.32,.245),smoothstep(.55,.93,a.z));
 }else if(art){
  base=texture2D(atlasMap,st).rgb;
 }else if(!metal){
  vec2 uv=q*vec2(.44,.28);
  tex=texture2D(woodMap,uv).r;
  slope=(texture2D(dark_woodMap,uv).rg-.5)*.84;
 }
 vec3 detail=(a.z>max(a.x,a.y))?vec3(slope,0.):(a.x>a.y?vec3(0.,slope):vec3(slope.x,0.,slope.y));
 n=normalize(n+detail);
 if(tex!=1.)base*=clamp(1.+(tex-.55)*(rock?1.65:stone?.9:1.07),.34,1.65);
 float sky=.5+.5*n.z;
 float rim=max(dot(n,moon),0.);
 float front=max(0.,dot(n,vec3(.62,.5,.60)));
 float side=max(0.,dot(n,vec3(.66,-.69,.3)));
 float fill=exp(-dist*.06);
 float occ=smoothstep(.06,.86,access);
 float exterior=smoothstep(.015,.54,daylight);
 float lampDiffuse=0.,spec=0.;
 if(dist<48.&&!reflecting){
  for(int i=0;i<24;i++){
   vec3 L=lamps[i].xyz-p;
   float d2=dot(L,L);
   vec3 lightDirection=L*inversesqrt(d2+.0001);
   float energy=lamps[i].w;
   float intensity=min(1.45,.023*energy/(.48+energy*.011+d2))*(1.-smoothstep(65.,345.,d2));
   lampDiffuse+=max(dot(n,lightDirection),0.)*intensity;
   spec+=pow(max(0.,dot(n,normalize(v+lightDirection))),metal?58.:33.)*intensity;
  }
 }
 float prox=1.-smoothstep(19.,48.,dist);
 lampDiffuse=1.-exp(-lampDiffuse*1.17*prox);
 vec3 cold=vec3(.086,.135,.219)*(.57+sky)+vec3(.27,.411,.56)*rim+vec3(.23,.282,.34)*front+vec3(.119,.132,.156)*side;
 float warmth=warm*(.68+.32*sky);
 vec3 lamp=vec3(.60,.395,.205)*warmth+vec3(.72,.54,.336)*lampDiffuse;
 lamp+=vec3(.184,.134,.085)*fill;
 vec3 ambient=cold*(1.-.68*warmth)*(.75+.29*exterior);
 vec3 col=base*(ambient+lamp)*(.59+.53*occ);
 if(roof)col+=vec3(.22,.33,.52)*pow(1.-abs(dot(n,v)),3.)*(.18+sky)*(.36+.64*occ);
 float fresnel=pow(1.-max(dot(n,v),0.),4.);
 col+=vec3(.99,.79,.49)*spec*(metal?1.65:stone?.099:.22)*prox;
 if(metal){
  col*=.63;
  col+=vec3(.82,.58,.29)*(.06+.17*warmth+.17*fresnel+.47*pow(max(0.,dot(n,normalize(v+moon))),18.));
 }
 if(art)col=base*(vec3(.46,.42,.36)+vec3(.57,.4,.29)*(warmth+.5*lampDiffuse));
 if(id==82.)col+=vec3(.62,.66,.72)*(.83+.23*sky);
  if(id==61.||id==64.)col*=.48;
 if(id==58.||id==59.)col*=.86;
 if(p.x>75.&&p.x<105.&&p.y< -75.&&p.y> -143.&&p.z>53.9&&p.z<87.){
  float candelabra=exp(-.045*abs(p.y+109.));
  col+=base*vec3(.31,.183,.069)*(.32+.68*candelabra)*(.63+.44*sky);
 }
 if(id==83.||id==85.)col*=vec3(1.08,1.08,1.16);
 if(pal.a>.0){
  float power=pal.a;
  if(id==24.)power=mix(.055,.57,step(.52,rand(floor(p.xy*.16)+floor(p.z*.2))));
  if(id==31.||id==44.)power*=.56+warmth*.37;
  if(id==28.||(id>=174.&&id<=179.))power+=.12*sin(clock*4.+p.x*52.);
  if(id==149.||id==81.)col=vec3(1.02,.9,.68)*(.84+.16*sky);
  else if(id==170.)col=vec3(.95,.82,.57)*(.52+.46*warm);
  else col+=vec3(1.73,.96,.41)*power*vec3(1.,.85+.12*power,.81+.82*power);
 }
 if(id>=36.&&id<=42.)col+=pal.rgb*vec3(.57,.55,.5)+vec3(.14,.13,.12);
 if(id==43.)col=vec3(.06,.12,.24)+.8*step(.998,rand(floor(p.xy*7.)));
 if(dist>85.&&stone)col+=vec3(.082,.043,.019)*smoothstep(85.,210.,dist)*(.6+.4*sin(p.z*.66));float fog=1.-exp(-dist*(.00041+.00049*exp(-max(0.,p.z)*.033)));
 if(id==61.)fog=.46+.47*smoothstep(450.,4200.,dist)-.14*smoothstep(20.,380.,p.z);
 vec3 fogColor=haze+vec3(.074,.06,.066)*max(0.,-v.y);
 col=mix(col,fogColor,fog);
 gl_FragColor=vec4(col,1.);
 }`}),s=new ut(new ks(6100,48,26),new Ke({uniforms:t,side:St,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*p,1.);gl_Position.z=gl_Position.w;}",fragmentShader:xl+`
 uniform sampler2D skyMap,rockMap;
 float stars(vec2 uv,float density,float scale){
  vec2 ip=floor(uv);float r=rand(ip),b=rand(ip+133.);
  vec2 d=fract(uv)-vec2(.2+.6*b,.2+.6*rand(ip+.86));
  return step(density,r)*exp(-dot(d,d)*scale)*(.5+.45*b+.15*sin(clock*1.7+r*531.));
 }
 void main(){
 vec3 dir=normalize(p);
 float h=max(0.,dir.z);
 vec2 uv=vec2(atan(dir.y,dir.x)/6.283185+.83,min(.998,asin(h)*1.02));
 float clouds=texture2D(skyMap,uv).r;
 float m=distance(dir,normalize(moon));
 vec3 col=mix(vec3(.026,.055,.139),vec3(.35,.531,.691),exp(-h*5.));
 col+=vec3(.24,.29,.335)*exp(-h*1.9)*(clouds-.44)*1.8;
 col+=vec3(.19,.27,.43)*exp(-m*4.5)+vec3(.27,.28,.26)*exp(-abs(m-.034)*43.);
 vec2 starUV=vec2(uv.x*4.,uv.y);
 col+=vec3(.79,.86,1.)*smoothstep(.02,.26,h)*(stars(starUV*166.,.954,115.)+stars(starUV*83.,.956,179.)+stars(starUV*37.,.975,288.));
 float maria=texture2D(rockMap,dir.xz*3.5).r;
 col=mix(col,vec3(1.,1.,1.)*(.53+.47*maria),1.-smoothstep(.036,.037,m));
 gl_FragColor=vec4(col,1.);
 }`}));s.frustumCulled=!1,s.renderOrder=100,i.add(s);let r=new ut(new rn(11e3,11e3),new Ke({uniforms:t,vertexShader:"varying vec3 p;varying vec4 screen;void main(){p=position;screen=gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:xl+`
 uniform sampler2D waterTex,rockMap;varying vec4 screen;
 void main(){
 vec3 d=normalize(p-cameraPosition);
 float f=length(p-cameraPosition);
 vec2 uv=screen.xy/screen.w*.5+.5;
 float t=clock*.021;
 vec2 a=vec2(dot(p.xy,normalize(d.xy)),dot(p.xy,vec2(d.y,-d.x)));
 float wave=texture2D(rockMap,p.xy*.022+vec2(t*.32,t)).r-.53;
 float small=texture2D(rockMap,p.xy*.079-vec2(t*.28,t)).r-.5;
 float noise=(wave+small*.67);
 vec2 r=vec2(1.-uv.x,uv.y)+vec2(noise*.014,noise*.052+small*.023);
 vec3 reflected=texture2D(waterTex,clamp(r,.001,.999)).rgb;
 float shine=pow(max(0.,dot(normalize(moon.xy),normalize(d.xy+vec2(noise*.15,0.)))),440.);
 vec3 col=mix(vec3(.014,.061,.096),reflected,.48+.36*pow(1.-abs(d.z),3.));
 col+=vec3(.43,.61,.79)*shine*max(0.,.25+2.3*noise)*exp(-abs(d.z+.3)*4.);
 col+=vec3(.022,.046,.061)*noise;
 gl_FragColor=vec4(col,1.);
 }`}));i.add(r);let o=new F(1e3,1e3,1e3);function a(c){if(!(o.distanceToSquared(c)<.16)){o.copy(c);for(let l of e)l.priority=c.distanceToSquared(l)/(1+Math.sqrt(l.w)*.052);e.sort((l,u)=>l.priority-u.priority);for(let l=0;l<24;l++)t.lamps.value[l]=e[l]}}return{shader:n,water:r,u:t,updateLights:a}}var xl,Dh=wt(()=>{wh();Un();Ks();xl=`
uniform float clock;
varying vec3 p;
const vec3 moon=vec3(-.612,-.758,.226);
const vec3 haze=vec3(.193,.351,.525);
float rand(vec2 a){vec3 q=fract(vec3(a.xyx)*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
`});var Jo,vl=wt(()=>{Jo=[[13.431,118.545,52.221,.777],[15.245,117.497,52.455,1.11],[17.059,116.45,52.253,.824],[18.873,115.403,52.384,1.009],[20.687,114.355,52.371,.99],[22.501,113.308,52.246,.813],[24.315,112.261,52.343,.951],[26.129,111.213,52.471,1.133],[27.943,110.166,52.533,1.221],[29.757,109.119,52.544,1.237],[31.571,108.072,52.575,1.281],[33.385,107.024,52.37,.989],[35.199,105.977,52.177,.715],[37.013,104.93,52.206,.756],[17.158,125,52.18,.719],[18.972,123.953,52.237,.8],[20.786,122.905,52.324,.924],[22.6,121.858,52.449,1.101],[24.414,120.811,52.495,1.167],[26.228,119.764,52.3,.89],[28.042,118.716,52.509,1.186],[29.856,117.669,52.258,.83],[31.67,116.622,52.203,.752],[33.484,115.574,52.426,1.069],[35.298,114.527,52.551,1.247],[37.112,113.48,52.413,1.05],[38.926,112.432,52.382,1.007],[40.74,111.385,52.364,.981],[-33.265,145.505,52.413,1.05],[-31.451,144.457,52.399,1.03],[-29.637,143.41,52.276,.856],[-27.823,142.363,52.264,.84],[-26.009,141.315,52.422,1.063],[-24.195,140.268,52.363,.98],[-22.381,139.221,52.335,.94],[-20.567,138.173,52.191,.736],[-18.753,137.126,52.289,.875],[-16.939,136.079,52.511,1.19],[-15.125,135.031,52.426,1.069],[-13.311,133.984,52.385,1.011],[-11.497,132.937,52.168,.703],[-9.683,131.89,52.479,1.144],[-29.538,151.96,52.529,1.215],[-27.724,150.913,52.42,1.06],[-25.91,149.865,52.218,.774],[-24.096,148.818,52.219,.775],[-22.282,147.771,52.556,1.254],[-20.468,146.724,52.531,1.218],[-18.654,145.676,52.279,.86],[-16.84,144.629,52.158,.688],[-15.026,143.582,52.37,.989],[-13.212,142.534,52.338,.945],[-11.398,141.487,52.556,1.254],[-9.584,140.44,52.16,.691],[-7.77,139.392,52.192,.737],[-5.956,138.345,52.468,1.129],[13.387,137.631,52.462,1.12],[14.327,139.259,52.294,.882],[15.267,140.887,52.413,1.051],[16.207,142.515,52.268,.845],[17.147,144.143,52.396,1.026],[18.087,145.771,52.253,.824],[19.027,147.4,52.368,.986],[19.967,149.028,52.368,.986],[6.868,141.395,52.407,1.042],[7.808,143.023,52.283,.866],[8.748,144.651,52.335,.94],[9.688,146.279,52.467,1.127],[10.628,147.907,52.283,.866],[11.568,149.535,52.522,1.206],[12.508,151.163,52.357,.972],[13.448,152.791,52.337,.943],[-4.585,107.673,52.348,.958],[-3.635,109.319,52.339,.945],[-2.685,110.964,52.217,.773],[-1.735,112.61,52.283,.866],[-.785,114.255,52.225,.784],[.165,115.901,52.514,1.193],[-10.09,110.851,52.348,.958],[-9.14,112.497,52.321,.92],[-8.19,114.142,52.178,.717],[-7.24,115.788,52.528,1.214],[-6.29,117.433,52.198,.745],[-5.34,119.079,52.281,.864],[-19.638,158.408,52.558,1.257],[-17.785,157.339,52.446,1.098],[-15.933,156.269,52.542,1.234],[-14.08,155.2,52.238,.802],[-12.228,154.13,52.262,.837],[-10.375,153.061,52.542,1.234],[-8.523,151.991,52.333,.937],[-6.671,150.922,52.301,.892],[-4.818,149.852,52.583,1.292],[-2.966,148.783,52.267,.843],[-1.113,147.713,52.17,.705],[-16.819,163.29,52.466,1.125],[-14.967,162.22,52.26,.833],[-13.115,161.151,52.509,1.186],[-11.262,160.081,52.196,.743],[-9.41,159.012,52.469,1.13],[-7.557,157.942,52.324,.924],[-5.705,156.873,52.415,1.053],[-3.852,155.803,52.224,.783],[-2,154.734,52.325,.925],[-.148,153.664,52.558,1.257],[1.705,152.595,52.426,1.069],[22.85,133.878,52.229,.79],[24.702,132.809,52.3,.89],[26.554,131.739,52.185,.727],[28.407,130.67,52.211,.763],[30.259,129.6,52.476,1.14],[32.112,128.531,52.448,1.1],[33.964,127.461,52.315,.911],[35.817,126.392,52.426,1.069],[37.669,125.322,52.524,1.208],[39.521,124.253,52.437,1.084],[41.374,123.183,52.439,1.087],[25.668,138.76,52.535,1.223],[27.52,137.69,52.357,.97],[29.373,136.621,52.406,1.041],[31.225,135.551,52.329,.932],[33.078,134.482,52.312,.908],[34.93,133.412,52.433,1.079],[36.782,132.343,52.268,.845],[38.635,131.273,52.413,1.05],[40.487,130.204,52.569,1.272],[42.34,129.134,52.271,.849],[44.192,128.065,52.514,1.193]]});function k1(i){let e=[],t=[],n=[],s=[],r=[],o=F,a=Math.PI,c=4603+i;function l(){return c=1664525*c+1013904223>>>0,c/4294967296}function u(b,w,v,A,T,C){e.push(...b.toArray()),t.push(w,v),n.push(A[0]*T,A[1]*T,A[2]*T),s.push(C)}function d(b,w,v,A){r.push(b,w,v,v,A,b)}function f(b,w,v,A){let T=s.length;for(let C=0;C<6;C++){let P=C/5,S=b.clone().lerp(w,P).addScaledVector(v,-.083*Math.sin(P*a));for(let M=0;M<7;M++){let I=M*a/3,N=A*(1-.55*P);u(S.clone().add(new o(N*Math.cos(I),N*Math.sin(I),0)),M/6,P,[.38,.48,.17],.71+.29*P,105);let z=T+7*C+M;C&&M&&d(z-8,z-7,z,z-1)}}}let p=i%4,g=[17,14,12,25][p],_=[99,107,108,99][p],m=[[.31,.55,.22],[.115,.37,.24],[.095,.36,.245],[.32,.6,.175]][p];for(let b=0;b<g;b++){let w=(b+.4)/g,v=2.399963*b+l()*.43,A=new o(Math.cos(v),Math.sin(v),0),T=new o(-A.y,A.x,0),C=A.clone().multiplyScalar(.05+.12*l());C.z=-.038;let P=A.clone().multiplyScalar(.12+.31*(1-w));P.z=(.31+.98*w+.16*l())*[1.03,.61,1.13,.36][p],f(C,P,A,p===3?.014:.024);let S=s.length,M=(.06+w*.93)*(.84+.3*l()),I=(1-.68*w)*(.62+.29*l()),N=[.16,.206,.235,.096][p]*(.81+.34*l()),z=(1-w)*(.36+l()*.23),B=l()*.95-.475,q=m.map(K=>K*(.85+.28*l())),G=p===2?.36:.75;for(let K=0;K<=16;K++){let k=K/16,se=N*(.01+.99*Math.pow(Math.sin(k*a),G))*(p===2?1.34-.81*k:1),he=.24*Math.sin(a*k)-z*k*k;for(let fe=0;fe<=8;fe++){let Ie=(fe-4)/4,Ze=Math.abs(Ie),Qe=P.clone().addScaledVector(A,k*I).addScaledVector(T,se*Ie+B*.21*Math.sin(k*a));p===2&&Qe.addScaledVector(A,-.72*se*Ze*(1-k)),Qe.z+=M*k+he+se*(.37*Ze-.24*Ie*Ie+B*Ie*k+.089*Math.sin(39*k+b)*Ie*Ie),u(Qe,fe/8,k,q,(.61+.39*w)*(.78+.36*k),_);let Ve=S+K*9+fe;K&&fe&&d(Ve-10,Ve-1,Ve,Ve-9)}}}let h=new ht;for(let[b,w,v]of[["position",e,3],["uv",t,2],["pigment",n,3],["tissue",s,1]])h.setAttribute(b,new st(w,v));return h.setIndex(r),h.computeVertexNormals(),h}function V1(i,e,[t,n,s,r,o]){let a=new ht,c=new Float32Array(n*3);for(let u=0;u<3;u++,e+=2*n)for(let d=0;d<n;d++)c[3*d+u]=r[u]+o[u]*(i[e+d]+256*i[e+n+d]);a.setAttribute("position",new qe(c,3));for(let[u,d]of[["normal",3],["uv",2],["pigment",3],["tissue",1]]){let f=u==="normal"?new Int8Array(n*d):new Uint8Array(n*d);for(let p=0;p<d;p++,e+=n)for(let g=0;g<n;g++)f[d*g+p]=i[e+g];a.setAttribute(u,new qe(f,d,d!==1))}let l=new Uint16Array(s);for(let u=0,d=0;u<s;u++)l[u]=d=d+i[e+u]+256*i[e+s+u]&65535;return a.setIndex(new qe(l,1)),a.name=t,[a,e+s*2]}async function Lh(i,e,t=!0){let n=await ls("BOTANY"),s=new DataView(n.buffer).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(n.subarray(4,4+s))),o=s+4,a=new Ke({side:gt,uniforms:e,vertexShader:B1,fragmentShader:z1}),c=[],l=0;function u(_,m,h){if(!m.length)return;let b=new dn(_,a,m.length);m.forEach((w,v)=>{b.setMatrixAt(v,w),b.setColorAt(v,new Ge(l,0,0)),l+=_.attributes.position.count}),b.computeBoundingSphere(),b.range=h,c.push(b),i.add(b)}let d=[];for(let _ of r){let[m,h]=V1(n,o,_);o=h;let b=_[0].includes("\u53F6\u75D5"),w=new Map,v=_[1]>=5e3&&_[0].startsWith("E6f")&&!_[0].includes("\u8150\u6B96");v&&d.push(m);for(let A of _[5]){let T=Math.floor(A[3]/12)*100+Math.floor(A[7]/12);w.has(T)||w.set(T,[]),w.get(T).push(new $e().set(...A,0,0,0,1))}for(let A of w.values())u(m,A,b?115:v?19:32)}let f=d.map(()=>[]),p=Array.from({length:8},()=>[]);for(let[_,[m,h,b,w]]of Jo.entries()){let v=.46+w*.56,A=_*2.399,T=new $e().makeRotationZ(A).scale(new F(v,v,v*(1+.1*Math.sin(_))));if(T.setPosition(m,h,b),p[(_*3+Math.floor(_/4))%8].push(T),_%3!==1&&d.length){let C=.47+.22*w,P=new $e().makeRotationZ(4*A).scale(new F(C,C,C));P.setPosition(m+.2*w*Math.cos(A),h+.2*w*Math.sin(A),b-.015),f[(_*5+2)%d.length].push(P)}}function g(_,m,h){let b=new Map;for(let w of m){let v=Math.floor(w.elements[12]/16)*50+Math.floor(w.elements[13]/15);b.has(v)||b.set(v,[]),b.get(v).push(w)}for(let w of b.values())u(_,w,h)}if(p.forEach((_,m)=>g(k1(m),_,63)),f.forEach((_,m)=>g(d[m],_,13)),t){let _=await ls("CANOPY");if(new DataView(_.buffer).getUint32(0,!0)!==l)throw Error("Botanical lightmap is out of date");let m=Math.ceil(l/2048),h=new Uint8Array(m*2048);h.set(_.subarray(4,l+4));let b=new sn(h,2048,m,xi);b.needsUpdate=!0,e.tissueLight={value:b};let w=new sn(_.subarray(4+l),1536,1536,xi);w.minFilter=w.magFilter=Wt,w.needsUpdate=!0,e.plantShade={value:w}}return(_,m)=>{for(let h of c)h.visible=!m&&h.boundingSphere.distanceToPoint(_)<h.range}}var B1,z1,Uh=wt(()=>{Un();vl();Ks();B1=`
 attribute vec3 pigment;
 attribute float tissue;
 varying vec3 p,norm,tint;
 varying vec2 st;
 flat varying float species;
 varying float shelter;
 uniform sampler2D tissueLight;
 uniform float clock;
 void main(){
  st=uv;species=tissue;tint=pigment;
  int index=int(instanceColor.r)+gl_VertexID;
  shelter=texelFetch(tissueLight,ivec2(index%2048,index/2048),0).r;
  vec4 world=instanceMatrix*vec4(position,1.);
  p=world.xyz;
  norm=normalize(mat3(instanceMatrix)*normal);
  float flutter=uv.y*uv.y*sin(clock*1.02+world.y*1.14+cos(world.x*2.));
  if(tissue==104.)p.xy+=vec2(.024,-.011)*flutter;
  if(tissue==99.||tissue==106.||tissue>106.)p.xy+=vec2(.004,.002)*flutter;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }
`,z1=`
 varying vec3 p,norm,tint;
 varying vec2 st;
 flat varying float species;
 varying float shelter;
 uniform vec4 lamps[24];
 uniform sampler2D rockMap,woodMap;
 float stripe(float phase,float width){
  float smoothness=min(.9,fwidth(phase));
  return (1.-smoothstep(width,width+.08+smoothness,abs(sin(phase))))*(1.-smoothstep(.25,1.5,smoothness));
 }
 void main(){
  vec3 v=cameraPosition-p;
  float dist=length(v);v/=max(.001,dist);
  vec3 n=normalize(norm);
  if(dot(n,v)<0.)n=-n;
  vec2 uv=p.xy+vec2(.47,.78)*p.z;
  float tissue=species;
  float mottling=texture2D(rockMap,uv*.39).r-.52;
  float grain=texture2D(rockMap,uv*2.2).r-.52;
  float x=2.*st.x-1.,u=abs(x),t=st.y;
  float mid=(1.-smoothstep(.009,.043+fwidth(x),u))*(1.-smoothstep(.09,.52,fwidth(x)));
  float arc=t-.21*u-.052*u*u+.012*grain;
  float veins=stripe(arc*38.+.4,.09)*(1.-u*.81);
  float fine=stripe(arc*226.+1.4*grain,.13);
  float strength=0.;
  vec3 base=tint;
  bool blossom=tissue==106.;
  bool leaf=tissue==99.||tissue==104.||tissue>=107.;
  if(leaf){
   if(tissue==104.){veins=stripe(x*28.+grain,.16);fine=stripe(x*92.,.13);}
   if(tissue==107.){
    // Pale pinstripes following the lateral veins of the prayer plant.
    float streak=smoothstep(.38,.91,sin(arc*45.+.55*grain));
    base=mix(base,vec3(.54,.68,.39),streak*.38*(1.-smoothstep(.68,.96,u)));
   }
   if(tissue==108.){
    float stripe2=smoothstep(.961,1.,cos(28.*arc+grain*.33))*(1.-smoothstep(.66,.95,u));
    base=mix(base,vec3(.69,.83,.59),.49*max(mid,stripe2));
   }
   strength=tissue==109.?0.:.63*mid+.38*veins+.12*fine;
   base*=vec3(.94,1.,.96)*(1.+mottling*.68+grain*.19);
   base+=vec3(.21,.22,.09)*strength;
   base+=vec3(.11,.06,.016)*smoothstep(.952,1.,u);
  }else if(blossom){
   float silk=stripe(x*(12.+10.*t)+grain*.8,.18);
   base*=1.0+.14*grain-.13*silk;
   strength=.18*silk;
  }else if(tissue==98.){
   float bark=texture2D(woodMap,vec2(p.z*.88,(p.x+p.y)*.14)).r;
   float rings=sin(41.*p.z+1.9*sin(p.x*4.+p.y*5.));
   base*=.54+bark*.79+grain*.35+.17*rings;
   strength=.39*rings;
  }
  // Tangential bump from the cuticle and the ridges on both sides.
  vec3 dx=dFdx(p),dy=dFdy(p),ax=cross(dy,n),ay=cross(n,dx);
  float height=grain*.00058+strength*.0011;
  float det=dot(dx,ax);
  vec3 slope=(ax*dFdx(height)+ay*dFdy(height))*sign(det)/max(.0000001,abs(det));
  n=normalize(n-slope/(1.+length(slope)*1.2));
  float hemi=.5+.5*n.z;
  vec3 cool=vec3(.28,.44,.60)*(.68+.54*hemi);
  float back=0.,lambert=0.,spec=0.;
  for(int i=0;i<16;i++){
   vec3 l=lamps[i].xyz-p;
   float d2=dot(l,l);
   l*=inversesqrt(d2+.00001);
   float e=lamps[i].w;
   float flux=e*.028/(1.3+.008*e+d2)*(1.-smoothstep(56.,206.,d2));
   float ndl=dot(n,l);
   lambert+=flux*max(ndl,0.);
   back+=flux*max(-ndl,0.);
   spec+=flux*pow(max(0.,dot(n,normalize(v+l))),leaf?42.:19.);
  }
  float sss=leaf?.49:blossom?.65:.12;
  float diffuse=1.-exp(-1.16*(lambert+sss*back));
  float edge=pow(1.-max(0.,dot(n,v)),3.);
  float light=smoothstep(.05,.84,shelter);
  vec3 col=base*(cool*(.54+.58*light)+vec3(1.04,.82,.54)*(.14+diffuse*(.47+.79*light)));
  col+=vec3(.91,.71,.41)*(1.-exp(-spec))*(leaf?.40:.13);
  if(leaf||blossom){
   col+=vec3(.36,.58,.66)*edge*(.08+.14*hemi);
   col+=base*vec3(.33,.35,.14)*min(1.,back)*(.6+.38*t)*(.4+.6*light);
   col*=.83+.17*smoothstep(0.,.48,t);
  }
  col*=.69+.37*sqrt(shelter);
  if(tissue==104.)col*=vec3(.85,.96,1.13);
  gl_FragColor=vec4(mix(col,vec3(.18,.30,.44),1.-exp(-.00081*dist)),1.);
 }
`});function Nh(i,e,t,n){let s=new Float32Array(e*3),r=n?45613:1582;for(let l=0;l<s.length;l++)r=Math.imul(r,1664525)+1013904223>>>0,s[l]=r/4294967296;let o=new ht;o.setAttribute("position",new qe(s,3));let a=new Ke({uniforms:i,transparent:!0,depthWrite:!1,defines:{SPAN:t+".0",DISTANT:n?"1":"0"},vertexShader:Qs+`
  uniform float pixels,clock;
  varying vec4 flake;
  void main(){
   float s=fract(position.x*535.3+position.y*71.7);
   float angle=position.z*93.17;
   float t=clock*(.58+.62*s);
   vec3 p=position*SPAN;
   p.z-=t*(.67+position.y*.78);
   p.xy+=vec2(.27,.14)*t+vec2(.57*sin(t*.86+angle)+.09*cos(2.3*t+angle),.55*sin(t*.67+position.x*70.));
   p.x+=.55*sin(p.y*.18+clock*.45);
   vec3 rel=mod(p-cameraPosition+SPAN*.5,SPAN)-SPAN*.5;
   p=rel+cameraPosition;
   float d=length(rel);
   float coverage=1.-smoothstep(SPAN*.35,SPAN*.49,d);
   #if DISTANT
    coverage*=smoothstep(6.,13.,d);
   #else
    coverage*=smoothstep(.31,1.,d);
   #endif
   if(coverage<.002||p.z<coverHeight(p.xy)+.10){
    gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;
   }
   vec4 eye=viewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*eye;
   float blur=1.-smoothstep(.45,3.5,d);
   float r=projectionMatrix[1][1]*pixels*(.006+.013*s*s)/max(1.,d);
   gl_PointSize=clamp(r+2.05+blur*8.,1.7,21.);
   float twinkle=.84+.16*sin(angle+t*2.);
   flake=vec4(coverage*twinkle*(.39+.53*s)*(1.-.77*blur),blur,position.x,angle+t);
  }`,fragmentShader:`
  varying vec4 flake;
  void main(){
   vec2 q=gl_PointCoord-.5;
   float r=length(q);
   float v=.46+.05*cos(6.*atan(q.y,q.x)+flake.w);
   float m=mix(1.-smoothstep(.10,v,r),exp(-r*r*12.),flake.y);
   vec3 c=mix(vec3(.72,.83,1.),vec3(1.,.95,.83),flake.z*.6);
   gl_FragColor=vec4(c,m*flake.x);
  }`}),c=new fi(o,a);return c.frustumCulled=!1,c.renderOrder=1,{points:c,g:o,count:e}}async function Fh(i,e){let t=await ls("SHELTER"),n=3456*3456,s=new Uint16Array(n);for(let a=0,c=0;a<n;a++)s[a]=c=c+t[a]+(t[a+n]<<8)&65535;let r=new sn(s,3456,3456,ns,$n);r.internalFormat="R16UI",r.needsUpdate=!0,e.coverMap={value:r};let o=[Nh(e,6300,26,!1),Nh(e,24e3,104,!0)];for(let a of o)i.add(a.points);return(a,c)=>{e.snowfall.value=a;for(let l of o)l.points.visible=a>0&&!c,l.g.setDrawRange(0,Math.min(l.count,Math.round(l.count*a*.52)))}}var Qs,$o=wt(()=>{Un();Ks();Qs=`
uniform highp usampler2D coverMap;
uniform float snowfall;
float coverHeight(vec2 p){
 vec2 st=(p+vec2(432.,416.))/864.;
 if(any(lessThan(st,vec2(0.)))||any(greaterThanEqual(st,vec2(1.))))return 0.;
 return float(texture(coverMap,st).r)*.03125;
}
`});function H1(i,e,t,n){if(n<51||n>71||e<-40||e>51||t<99||t>170)return!1;if(i===98||i===99||i===104||i===105||i===106)return!0;if(i===50||i===51||i===52||i===87||i===88){let s=e*.8660254-t*.5,r=e*.5+t*.8660254;if(Math.abs(r-113.1)<5.7&&Math.abs(s+34)<15.5||Math.abs(r-113.1)<5.7&&Math.abs(s+88)<15.5)return!0}if(n>55.1||!(i===47||i===50||i===51||i===52||i===56||i===57))return!1;for(let[s,r,o]of Jo)if(n>o-.12&&Math.abs(e-s)<1.55&&(e-s)**2+(t-r)**2<2.36)return!0;return!1}function Oh(i,e,t){let n=[];for(let a of e){let c=a.geometry;if(!c.index)continue;let{min:l,max:u}=c.boundingBox;if(l.z>80||u.z<51||l.x>54||u.x<-42||l.y>174||u.y<94)continue;let{position:d,kind:f}=c.attributes,p=c.index.array,g=[],_=[];for(let m=0;m<p.length;m+=3){let h=p[m],b=p[m+1],w=p[m+2],v=f.getX(h);if(v===44)for(let A of[h,b,w])n.push(d.getX(A),d.getY(A),d.getZ(A));else{if(H1(v,d.getX(h),d.getY(h),d.getZ(h)))continue;g.push(h,b,w)}_.push(h,b,w)}g.length!==p.length&&(c.setIndex(new qe(new Uint16Array(g),1)),c.solid=new Uint16Array(_))}let s=new ht;s.setAttribute("position",new st(n,3));let r=new Ke({side:gt,forceSinglePass:!0,transparent:!0,depthWrite:!1,uniforms:t,vertexShader:`varying vec3 p;
  void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Qs+`
   varying vec3 p;
   uniform sampler2D rockMap,skyMap;
   uniform vec4 lamps[24];
   vec2 hash22(vec2 x){
    vec3 p3=fract(x.xyx*vec3(.1031,.103,.0973));
    p3+=dot(p3,p3.yzx+33.33);
    return fract((p3.xx+p3.yz)*p3.zy);
   }
   void main(){
    vec3 N=normalize(cross(dFdx(p),dFdy(p)));
    vec3 eye=cameraPosition-p;float d=length(eye);eye/=d;
    vec3 tangent=normalize(cross(N,abs(N.z)>.85?vec3(0.,1.,0.):vec3(0.,0.,1.)));
    vec3 bitangent=cross(N,tangent);
    vec2 q=vec2(dot(tangent,p),dot(bitangent,p));
    float cloud=texture2D(rockMap,q*.153).r;
    float fleck=texture2D(rockMap,q*1.45).r;
    vec2 wet=q*29.;
    vec2 offsets=hash22(floor(wet));
    vec2 drop=(fract(wet)-.21-.58*offsets)*vec2(1.,.81);
    float dew=(1.-smoothstep(.024,.039,dot(drop,drop)))*step(.68,offsets.y)*(1.-smoothstep(1.8,5.,d));
    N=normalize(N+tangent*((cloud-.54)*.11+dew*drop.x*1.5)+bitangent*((fleck-.5)*.059+dew*drop.y));
    float fresnel=pow(1.-clamp(dot(N,eye),0.,1.),4.);
    vec3 R=reflect(-eye,N);
    float sky=texture2D(skyMap,vec2(atan(R.y,R.x)/6.283+.83,abs(R.z))).r;
    float sparkle=0.;
    for(int i=0;i<12;i++){
     vec3 l=lamps[i].xyz-p;
     float r=dot(l,l);
     sparkle+=pow(max(0.,dot(normalize(l),R)),120.)*min(1.,lamps[i].w*.54/(1.+r));
    }
    float outside=smoothstep(.12,1.8,cameraPosition.z-coverHeight(cameraPosition.xy));
    float frost=snowfall*smoothstep(.56,.87,.82*cloud+.23*fleck)*smoothstep(.18,.62,abs(N.z));
    vec3 sheen=mix(vec3(.17,.33,.42),vec3(.48,.68,.84),.67*sky+fresnel*.3);
    sheen=mix(sheen,vec3(.81,.59,.31),outside*.53);
    float falloff=smoothstep(35.,295.,d);
    vec3 tint=mix(sheen,vec3(.85,.57,.33),falloff*.71);
    tint+=vec3(.99,.73,.44)*min(1.,sparkle)+vec3(.32,.38,.45)*frost;
    float alpha=.14+.09*cloud+.057*dew+.43*fresnel+.22*outside+.12*falloff+.23*sparkle+.32*frost;
    gl_FragColor=vec4(tint,clamp(alpha,0.,.89));
   }`}),o=new ut(s,r);o.renderOrder=2,i.add(o)}var Bh=wt(()=>{Un();$o();vl()});function zh(i){i.fragmentShader=Qs+i.fragmentShader.replace("uniform bool reflecting;","uniform bool reflecting; uniform sampler2D plantShade;").replace("if(stone){",`
   bool pot=id==86.||id==14.||id==46.||id==101.;
   bool frond=(id>=48.&&id<=57.)||id==87.||id==88.;
   if(pot||frond){
    float f=texture2D(rockMap,q*.28).r;
    float gr=texture2D(rockMap,q*1.4).r;
    tex=.53+.52*(f-.5)+.43*(gr-.54);
    if(id==14.)base=mix(vec3(.125,.24,.22),vec3(.19,.44,.37),smoothstep(.27,.8,f));
    if(id==86.)base*=vec3(1.18,.98,.94);
    if(id==46.||id==101.){
     float moss=smoothstep(.54,.73,f*.63+.37*gr);
     base=mix(vec3(.27,.19,.126),vec3(.34,.38,.147),moss)*(.33+1.28*gr);
    }
    if(frond)base*=vec3(.91,1.35,1.04);
    slope=(texture2D(rock_surfaceMap,q*.58).rg-.5)*.45;
   }else if(stone){`).replace("if(id==82.)",`
   bool nursery=p.x<48.&&p.x> -38.&&p.y>99.&&p.y<169.&&p.z>50.7&&p.z<72.5;
   if(nursery){
    if(id==14.||id==86.)col+=vec3(.76,.63,.37)*(.105*spec+.11*fresnel);
    if(id==11.||id==14.||id==16.)col*=.85;
    if(stone&&n.z>.91&&p.z<51.6)col*=vec3(.79,.81,.84);
    if(p.z<52.74){
     float shade=texture2D(plantShade,(p.xy-vec2(-44.,86.))/96.).r;
     col*=.39+.75*smoothstep(.03,.88,shade);
    }
    if(id==102.)col=vec3(.84,.63,.32)*(.88+.12*cos(p.z*25.));
    if(frond)col+=base*vec3(.12,.22,.078);
    if(id==77.)col*=.77;
   }
   if(id==82.)`).replace("if(dist>85.&&stone)",`
   if(p.x< -32.&&p.x> -92.&&p.y>65.&&p.y<113.&&p.z>55.&&p.z<78.){
    float upper=smoothstep(58.,67.,p.z);
    float reach=smoothstep(0.,6.,p.y-65.)*smoothstep(0.,6.,113.-p.y);
    col+=base*vec3(.45,.285,.138)*upper*reach*(.48+.52*occ);
    if(id==218.||id==82.)col=mix(col,vec3(.78,.82,.87),.25);
   }
   if(id>=36.&&id<=42.){
    vec2 lattice=vec2(q.x*.91+q.y,q.y-q.x*.91)*4.3;
    vec2 penumbra=max(.022*vec2(1.),fwidth(lattice)*.74);
    vec2 bars=smoothstep(vec2(.022)-penumbra,vec2(.022)+penumbra,abs(fract(lattice)-.5));
    float lead=mix(.86,bars.x*bars.y,1.-smoothstep(.12,.75,penumbra.y));
    float glass=texture2D(rockMap,q*.31).r;
    col=mix(col*.72,pal.rgb*vec3(.85,.93,1.12),.35)*(.94+.17*glass)*(.4+.6*lead);
   }
   if(id==43.)col+=vec3(.07,.16,.27)*texture2D(skyMap,p.xy*.016).r;
   if(snowfall>.0&&n.z>.17&&p.z>1.&&pal.a==0.&&!art&&p.z<280.){
    float upper=coverHeight(p.xy);
    float top=1.-smoothstep(.13,.39,upper-p.z);
    float noise=texture2D(rockMap,p.xy*.053).r*.62+texture2D(rockMap,p.xy*.24).r*.38;
    float snow=smoothstep(.64,1.04,n.z+.57*(noise-.47)+.105*snowfall)*top;
    snow*=min(1.,.14+snowfall*.62);
    if(roof)snow=max(snow,.65*smoothstep(.33,.8,n.z+noise*.43+.13*snowfall)*top*min(snowfall,1.));
    if(rock)snow*=.67;
    vec3 frost=vec3(.68,.83,1.)*(.265+.28*rim+.28*front+.135*sky)*(.63+.38*occ);
    frost+=vec3(.47,.29,.103)*(lampDiffuse+.6*warmth);
    col=mix(col,frost*(.76+.46*noise),snow);
   }
   if(dist>85.&&stone)`).replace("uniform sampler2D plantShade;","uniform sampler2D plantShade,skyMap;").replace("col=mix(col,fogColor,fog);",`
    fog+=.067*min(snowfall,1.7)*smoothstep(45.,520.,dist);
    col=mix(col,fogColor,min(.94,fog));`)}var kh=wt(()=>{$o()});async function Vh(i){let e=new Xo({canvas:i,powerPreference:"high-performance",preserveDrawingBuffer:!0}),t=new At(50,1,.085,7200),n=new Ls,s=t.clone();t.up.set(0,0,1),s.up.set(0,0,-1);let{shader:r,water:o,u:a,updateLights:c}=await Ph(n);a.pixels={value:1e3},a.snowfall={value:1};let[l,u,d]=await Promise.all([Ch(n,r),Fh(n,a),Lh(n,a)]);Oh(n,l,a),zh(r),bh(n,a);let f=new Ft(1,1,{samples:4,depthTexture:new pi(1,1)}),p=new Ft(1,1),g=new Ft(1,1,{depthBuffer:!1}),_=g.clone();a.waterTex.value=p.texture;let m=new Qi(-1,1,1,-1,0,1),h={image:{value:f.texture},depth:{value:f.depthTexture},glow:{value:_.texture},source:{value:null},stepSize:{value:new Fe},size:{value:new Fe},cut:{value:!1},exposure:{value:1}},b=new ut(new rn(2,2)),w=S=>new Ke({uniforms:h,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 q;uniform sampler2D image,depth,glow,source;uniform bool cut;uniform float exposure;uniform vec2 stepSize,size;"+S}),v=w(`
 void main(){
 vec3 sum=vec3(0.);
 for(int i=-6;i<=6;i++){
  vec3 p=texture2D(source,q+float(i)*stepSize).rgb;
  if(cut)p*=smoothstep(.69,.99,max(p.r,p.g));
  sum+=p*exp(-float(i*i)*.06);
 }
 gl_FragColor=vec4(sum*.144,1.);
 }`),A=w(`
 float z(vec2 x){return .085/(1.-texture2D(depth,x).r+.0000118);}
 void main(){
 vec3 rgb=texture2D(image,q).rgb;
 float d=z(q);
 float ao=0.;
 vec2 a=vec2(1.,0.);
 for(int i=0;i<10;i++){
  a=mat2(.362,.932,-.932,.362)*a;
  float r=(.004+.0019*float(i))*min(1.,22./d);
  vec2 delta=a*size.y/size*r;
  float dz=d-z(q+delta),dz2=d-z(q-delta);
  float e=max(.005,r*d);
  vec2 val=vec2(dz,dz2)/e;
  ao+=clamp(dot(clamp(val,vec2(-1.),vec2(1.))*(1.-smoothstep(vec2(2.),vec2(6.),abs(val))),vec2(1.)),0.,1.);
 }
 rgb*=1.-.046*ao*(1.-smoothstep(100.,370.,d));
 rgb+=texture2D(glow,q).rgb*vec3(.68,.54,.39);
 rgb=rgb*exposure;
 // Gentle roll-off in practical lights, cool shadow fill and warm midtones.
 rgb=min(rgb,vec3(.78))+.22*(1.-exp(-max(rgb-.78,vec3(0.))/.22));
 float lum=dot(rgb,vec3(.2126,.7152,.0722));
 rgb=mix(vec3(lum),rgb,.94);
 rgb*=mix(vec3(.948,1.012,1.08),vec3(1.06,1.005,.953),smoothstep(.09,.58,lum));
 rgb=rgb*1.084-.017;
 rgb*=1.-.36*dot(q-.5,q-.5);
 rgb+=.011*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5);
 gl_FragColor=vec4(rgb,1.);
 }`);function T(S=1){let M=Math.min(Math.max(1.26,devicePixelRatio),Math.sqrt(32e5/(innerWidth*innerHeight)))*S,I=Math.floor(innerWidth*M),N=Math.floor(innerHeight*M);a.pixels.value=N,e.setSize(I,N,!1),f.setSize(I,N),p.setSize(Math.floor(I*.55),Math.floor(N*.55)),g.setSize(Math.ceil(I/4),Math.ceil(N/4)),_.setSize(g.width,g.height),h.size.value.set(I,N),t.aspect=I/N,t.updateProjectionMatrix()}function C(S,M){b.material=S,e.setRenderTarget(M),e.render(b,m)}function P(S,M,I,N,z=1){a.clock.value=S;let B=t.position;c(B);let q=B.z>48&&B.z<108&&(B.x>73&&B.x<107&&B.y<-50&&B.y>-150||B.x>-105&&B.x<-26&&B.y>56&&B.y<118||Math.hypot(B.x-34,B.y+68)<17);if(h.exposure.value=N*(q?1.03:1),I&&(!q||Math.hypot(B.x-34,B.y+68)>11)&&M.z<.65){s.copy(t),s.position.z*=-1,s.up.set(0,0,-1),s.lookAt(s.position.clone().add(new F(M.x,M.y,-M.z)));for(let G of l)G.visible=G.level>=2;o.visible=!1,a.reflecting.value=!0,u(z,!0),d(B,!0),e.setRenderTarget(p),e.render(n,s),o.visible=!0,a.reflecting.value=!1}u(z,!1),d(B,!1);for(let G of l){let K=G.geometry.boundingBox;G.visible=K.distanceToPoint(B)<(q?[20,55,180,6800]:[17,73,690,6800])[G.level]}e.setRenderTarget(f),e.render(n,t),h.source.value=f.texture,h.cut.value=!0,h.stepSize.value.set(.77/g.width,0),C(v,g),h.source.value=g.texture,h.cut.value=!1,h.stepSize.value.set(0,.77/g.height),C(v,_),C(A,null)}return T(),{camera:t,draw:P,resize:T,move:Ih(l)}}var Hh=wt(()=>{_l();Un();Dh();Ks();Uh();$o();Bh();kh()});var Qt,Gh=wt(()=>{Qt=[["\u9ED1\u6E56","The Black Lake",379,192,73,240,-1,46],["\u5927\u793C\u5802","The Great Hall",90,-81.85,56.57,180,11,68],["\u56FE\u4E66\u9986","The Library",-74.28,94.6,57.71,120,10,66],["\u5927\u9636\u68AF","Grand Staircase",34,-78.32,65.08,0,24,73],["\u5929\u6587\u5854","Astronomy Tower",-102.17,-10.495,143.53,121,7,60],["\u9B41\u5730\u5947\u7403\u573A","Quidditch Pitch",-287.85,459.6,156,169,-17,54],["\u9AD8\u67B6\u6865\u5EAD\u9662","Viaduct Courtyard",90,9,56.91,180,10,64],["\u9B54\u6CD5\u53F2\u524D\u5385","History Vestibule",-63.89,66.19,57.56,312,6,61],["\u897F\u7FFC\u77F3\u5ECA","West Wing",-89.64,93.95,57.8,30,5,61],["\u9B54\u6CD5\u53F2\u8BB2\u5802","History Classroom",-80.59,76.47,57.75,118,2,61],["\u8349\u836F\u6E29\u5BA4","Greenhouses",37.59,109.28,52.75,299,3,66],["\u68D5\u6988\u5385","Palm House",6.47,117.95,52.95,345,14,69],["\u53D8\u5F62\u5EAD\u9662","Transfiguration",-98.4,55.3,57.91,117,6,61],["\u949F\u697C\u5ECA\u6865","Clock Tower",-251,-406,125,35.52,-5.35,43],["\u6797\u8FB9\u5C0F\u5C4B","Forest Hut",-180.55,-290.55,55.92,357,3,59],["\u732B\u5934\u9E70\u68DA","The Owlery",-242.604,-145.61,100.07,57.59,-3,64],["\u6E56\u7554\u8239\u5C4B","Boathouse",276,141,36,230.56,0,51],["\u5730\u4E0B\u6E2F\u53E3","Underground Harbour",179,-15.36,2.38,265.72,6,53],["\u5854\u5185\u73AF\u5ECA","Tower Gallery",42,-68,71.1,90,0,62],["\u53CC\u949F\u697C\u95E8\u5385","Bell Tower Passage",-125,75.64,55.8,120,0,65]]});var Xh,Wh=wt(()=>{Xh=[[[90,8.5995,56.82,180,13.0718,47.5197],[90,8.3812,56.8162,180,13.0541,47.4934],[90,8.1614,56.8125,180,13.0354,47.4667],[90,7.9416,56.8087,180,13.0167,47.4401],[90,7.7219,56.8049,180,12.998,47.4134],[90,7.5007,56.8011,180,12.9784,47.3864],[90,7.2796,56.7972,180,12.9587,47.3594],[90,7.0585,56.7934,180,12.9391,47.3324],[90,6.8361,56.7895,180,12.9186,47.3051],[90,6.6137,56.7857,180,12.898,47.2778],[90,6.3913,56.7818,180,12.8774,47.2505],[90,6.1677,56.7779,180,12.856,47.2229],[90,5.9442,56.774,180,12.8345,47.1953],[90,5.7206,56.7701,180,12.8131,47.1678],[90,5.4959,56.7662,180,12.7907,47.14],[90,5.2713,56.7623,180,12.7684,47.1122],[90,5.0466,56.7584,180,12.746,47.0845],[90,4.8209,56.7544,180,12.7228,47.0565],[90,4.5952,56.7504,180,12.6996,47.0285],[90,4.3696,56.7465,180,12.6764,47.0006],[90,4.143,56.7425,180,12.6524,46.9725],[90,3.9164,56.7385,180,12.6283,46.9444],[90,3.6898,56.7346,180,12.6043,46.9164],[90,3.4624,56.7306,180,12.5794,46.8882],[90,3.235,56.7266,180,12.5546,46.86],[90,3.0076,56.7226,180,12.5298,46.8319],[90,2.7795,56.7186,180,12.5042,46.8037],[90,2.5514,56.7146,180,12.4786,46.7755],[90,2.3233,56.7106,180,12.453,46.7473],[90,2.0945,56.7065,180,12.4266,46.719],[90,1.8658,56.7025,180,12.4003,46.6908],[90,1.637,56.6985,180,12.3739,46.6627],[90,1.4077,56.6945,180,12.3469,46.6345],[90,1.1784,56.6904,180,12.3199,46.6063],[90,.9492,56.6864,180,12.2928,46.5782],[90,.7194,56.6824,180,12.2651,46.5501],[90,.4897,56.6783,180,12.2374,46.522],[90,.26,56.6743,180,12.2097,46.494],[90,.03,56.6703,180,12.1814,46.466],[90,-.2001,56.6662,180,12.1531,46.438],[90,-.4301,56.6622,180,12.1248,46.4101],[90,-.6604,56.6582,180,12.096,46.3823],[90,-.8907,56.6541,180,12.0671,46.3546],[90,-1.1209,56.6501,180,12.0382,46.3268],[90,-1.3514,56.6461,180,12.0088,46.2992],[90,-1.5818,56.642,180,11.9794,46.2717],[90,-1.8122,56.638,180,11.9501,46.2441],[90,-2.0426,56.634,180,11.9202,46.2168],[90,-2.273,56.63,180,11.8904,46.1895],[90,-2.5035,56.626,180,11.8605,46.1623],[90,-2.7338,56.622,180,11.8303,46.1352],[90,-2.9642,56.618,180,11.8,46.1082],[90,-3.1945,56.6139,180,11.7698,46.0813],[90,-3.4247,56.61,180,11.7392,46.0546],[90,-3.6548,56.606,180,11.7086,46.0279],[90,-3.885,56.602,180,11.678,46.0013],[90,-4.1149,56.598,180,11.6472,45.975],[90,-4.3448,56.5941,180,11.6163,45.9488],[90,-4.5746,56.5901,180,11.5855,45.9225],[90,-4.8041,56.5862,180,11.5545,45.8967],[90,-5.0336,56.5822,180,11.5234,45.8709],[90,-5.263,56.5783,180,11.4924,45.8451],[90,-5.492,56.5744,180,11.4612,45.8197],[90,-5.721,56.5705,180,11.43,45.7943],[90,-5.9499,56.5666,180,11.3989,45.769],[90,-6.1783,56.5627,180,11.3677,45.7441],[90,-6.4066,56.5589,180,11.3365,45.7193],[90,-6.635,56.555,180,11.3053,45.6945],[90,-6.8626,56.5512,180,11.2742,45.6702],[90,-7.0902,56.5473,180,11.243,45.6459],[90,-7.3178,56.5435,180,11.2119,45.6217],[90,-7.5445,56.5397,180,11.181,45.598],[90,-7.7713,56.5359,180,11.15,45.5743],[90,-7.9981,56.5322,180,11.119,45.5507],[90,-8.2239,56.5284,180,11.0883,45.5276],[90,-8.4497,56.5247,180,11.0576,45.5046],[90,-8.6755,56.5209,180,11.0269,45.4816],[90,-8.9002,56.5173,180,10.9965,45.4592],[90,-9.1249,56.5136,180,10.9662,45.4369],[90,-9.3497,56.5099,180,10.9359,45.4146],[90,-9.5732,56.5063,180,10.906,45.393],[90,-9.7967,56.5026,180,10.8762,45.3714],[90,-10.0203,56.499,180,10.8464,45.3498],[90,-10.2425,56.4954,180,10.8171,45.3289],[90,-10.4648,56.4919,180,10.7879,45.3081],[90,-10.687,56.4883,180,10.7587,45.2873],[90,-10.9078,56.4848,180,10.7303,45.2673],[90,-11.1287,56.4813,180,10.7018,45.2472],[90,-11.3495,56.4778,180,10.6734,45.2272],[90,-11.5694,56.4743,180,10.6457,45.2077],[90,-11.7892,56.4709,180,10.618,45.1882],[90,-12.0091,56.4674,180,10.5903,45.1687],[90,-12.2283,56.464,180,10.5632,45.1496],[90,-12.4475,56.4606,180,10.5361,45.1305],[90,-12.6666,56.4572,180,10.5091,45.1114],[90,-12.8851,56.4538,180,10.4825,45.0926],[90,-13.1036,56.4504,180,10.456,45.0738],[90,-13.322,56.447,180,10.4295,45.0551],[90,-13.5398,56.4437,180,10.4035,45.0367],[90,-13.7575,56.4403,180,10.3775,45.0184],[90,-13.9753,56.437,180,10.3514,45],[90,-14.1924,56.4336,180,10.3258,44.982],[90,-14.4094,56.4303,180,10.3002,44.9641],[90,-14.6265,56.427,180,10.2746,44.9461],[90,-14.8428,56.4237,180,10.2494,44.9286],[90,-15.0592,56.4204,180,10.2241,44.911],[90,-15.2756,56.4172,180,10.1989,44.8934],[90,-15.4913,56.4139,180,10.1739,44.8763],[90,-15.7069,56.4107,180,10.1489,44.8591],[90,-15.9226,56.4074,180,10.1239,44.842],[90,-16.1376,56.4042,180,10.0991,44.8252],[90,-16.3526,56.401,180,10.0743,44.8085],[90,-16.5676,56.3978,180,10.0495,44.7918],[90,-16.7819,56.3946,180,10.0248,44.7755],[90,-16.9962,56.3914,180,10.0002,44.7591],[90,-17.2105,56.3883,180,9.9755,44.7428],[90,-17.4242,56.3851,180,9.9508,44.727],[90,-17.6378,56.382,180,9.9262,44.7111],[90,-17.8515,56.3788,180,9.9016,44.6952],[90,-18.0644,56.3757,180,9.8769,44.6798],[90,-18.2774,56.3726,180,9.8522,44.6643],[90,-18.4904,56.3695,180,9.8275,44.6489],[90,-18.7027,56.3664,180,9.8027,44.6339],[90,-18.915,56.3634,180,9.7779,44.6189],[90,-19.1273,56.3603,180,9.7532,44.6039],[90,-19.339,56.3572,180,9.7281,44.5894],[90,-19.5506,56.3542,180,9.7031,44.5748],[90,-19.7623,56.3512,180,9.6781,44.5603],[90,-19.9733,56.3481,180,9.6528,44.5462],[90,-20.1843,56.3451,180,9.6275,44.5321],[90,-20.3953,56.3421,180,9.6022,44.5181],[90,-20.6057,56.3392,180,9.5765,44.5045],[90,-20.8161,56.3362,180,9.5508,44.4909],[90,-21.0264,56.3332,180,9.5251,44.4773],[90,-21.2362,56.3303,180,9.4989,44.4641],[90,-21.4459,56.3273,180,9.4727,44.451],[90,-21.6556,56.3244,180,9.4466,44.4379],[90,-21.8647,56.3215,180,9.4198,44.4252],[90,-22.0738,56.3186,180,9.3931,44.4126],[90,-22.2829,56.3157,180,9.3663,44.3999],[90,-22.4914,56.3128,180,9.3389,44.3878],[90,-22.6999,56.3099,180,9.3115,44.3756],[90,-22.9084,56.307,180,9.2841,44.3635],[90,-23.1162,56.3042,180,9.256,44.3518],[90,-23.3241,56.3013,180,9.2278,44.3402],[90,-23.532,56.2985,180,9.1996,44.3285],[90,-23.7392,56.2957,180,9.1706,44.3174],[90,-23.9465,56.2929,180,9.1416,44.3062],[90,-24.1538,56.2901,180,9.1126,44.2951],[90,-24.3604,56.2873,180,9.0827,44.2845],[90,-24.5671,56.2845,180,9.0527,44.2738],[90,-24.7738,56.2817,180,9.0228,44.2632],[90,-24.9798,56.279,180,8.9918,44.2531],[90,-25.1859,56.2762,180,8.9609,44.243],[90,-25.392,56.2735,180,8.9299,44.2329],[90,-25.5975,56.2707,180,8.8979,44.2233],[90,-25.803,56.268,180,8.8658,44.2137],[90,-26.0085,56.2653,180,8.8338,44.2041],[90,-26.2134,56.2626,180,8.8006,44.1951],[90,-26.4184,56.2599,180,8.7674,44.1861],[90,-26.6233,56.2572,180,8.7342,44.177],[90,-26.8276,56.2546,180,8.6998,44.1685],[90,-27.032,56.2519,180,8.6655,44.16],[90,-27.2364,56.2493,180,8.6311,44.1515],[90,-27.4402,56.2466,180,8.5955,44.1436],[90,-27.644,56.244,180,8.5598,44.1357],[90,-27.8478,56.2414,180,8.5242,44.1277],[90,-28.0511,56.2388,180,8.4874,44.1203],[90,-28.2544,56.2362,180,8.4506,44.113],[90,-28.4576,56.2336,180,8.4137,44.1056],[90,-28.6602,56.231,180,8.3757,44.0988],[90,-28.8628,56.2284,180,8.3376,44.0921],[90,-29.0653,56.2258,180,8.2996,44.0853],[90,-29.2664,56.2232,180,8.2604,44.0795],[90,-29.4675,56.2206,180,8.2212,44.0737],[90,-29.6686,56.218,180,8.1821,44.0679],[90,-29.8681,56.2153,180,8.142,44.063],[90,-30.0677,56.2127,180,8.102,44.0581],[90,-30.2672,56.21,180,8.062,44.0532],[90,-30.4653,56.2073,180,8.0213,44.0491],[90,-30.6635,56.2046,180,7.9806,44.0451],[90,-30.8616,56.2019,180,7.94,44.041],[90,-31.0584,56.1992,180,7.8989,44.0378],[90,-31.2552,56.1965,180,7.8579,44.0346],[90,-31.452,56.1938,180,7.8169,44.0313],[90,-31.6475,56.191,180,7.7757,44.0289],[90,-31.8431,56.1883,180,7.7346,44.0264],[90,-32.0387,56.1856,180,7.6934,44.0239],[90,-32.2331,56.1829,180,7.6524,44.0221],[90,-32.4276,56.1801,180,7.6114,44.0204],[90,-32.622,56.1774,180,7.5704,44.0186],[90,-32.8155,56.1747,180,7.5298,44.0174],[90,-33.0089,56.172,180,7.4892,44.0163],[90,-33.2023,56.1693,180,7.4485,44.0152],[90,-33.3948,56.1666,180,7.4085,44.0146],[90,-33.5873,56.1639,180,7.3686,44.0141],[90,-33.7798,56.1612,180,7.3286,44.0136],[90,-33.9715,56.1585,180,7.2894,44.0135],[90,-34.1632,56.1558,180,7.2503,44.0135],[90,-34.3549,56.1532,180,7.2111,44.0135],[90,-34.5458,56.1505,180,7.173,44.014],[90,-34.7368,56.1479,180,7.1349,44.0145],[90,-34.9277,56.1453,180,7.0969,44.0149],[90,-35.1181,56.1427,180,7.06,44.0158],[90,-35.3085,56.1401,180,7.0232,44.0167],[90,-35.4988,56.1375,180,6.9864,44.0176],[90,-35.6886,56.135,180,6.951,44.0189],[90,-35.8785,56.1325,180,6.9156,44.0201],[90,-36.0683,56.13,180,6.8802,44.0214],[90,-36.2578,56.1275,180,6.8464,44.023],[90,-36.4472,56.1251,180,6.8127,44.0245],[90,-36.6367,56.1226,180,6.7789,44.0261],[90,-36.8258,56.1203,180,6.7468,44.028],[90,-37.0149,56.1179,180,6.7147,44.0298],[90,-37.2041,56.1155,180,6.6827,44.0316],[90,-37.393,56.1133,180,6.6525,44.0336],[90,-37.582,56.111,180,6.6223,44.0357],[90,-37.7709,56.1087,180,6.5921,44.0377],[90,-37.9598,56.1066,180,6.5638,44.0399],[90,-38.1486,56.1044,180,6.5356,44.0421],[90,-38.3375,56.1022,180,6.5073,44.0442],[90,-38.5263,56.1001,180,6.4812,44.0465],[90,-38.7152,56.0981,180,6.455,44.0488],[90,-38.9041,56.096,180,6.4288,44.051],[90,-39.0931,56.0941,180,6.4047,44.0533],[90,-39.2821,56.0921,180,6.3807,44.0556],[90,-39.471,56.0902,180,6.3566,44.0579],[90,-39.6603,56.0884,180,6.3348,44.0602],[90,-39.8495,56.0866,180,6.3129,44.0624],[90,-40.0387,56.0848,180,6.291,44.0647],[90,-40.2283,56.0831,180,6.2714,44.0669],[90,-40.4178,56.0815,180,6.2518,44.0691],[90,-40.6074,56.0798,180,6.2322,44.0713],[90,-40.7973,56.0783,180,6.2148,44.0733],[90,-40.9873,56.0768,180,6.1975,44.0753],[90,-41.1773,56.0753,180,6.1802,44.0774],[90,-41.3679,56.0739,180,6.1652,44.0792],[90,-41.5584,56.0726,180,6.1502,44.0811],[90,-41.7489,56.0712,180,6.1352,44.0829],[90,-41.9401,56.0701,180,6.1225,44.0845],[90,-42.1313,56.0689,180,6.1099,44.0861],[90,-42.3225,56.0677,180,6.0973,44.0877],[90,-42.5145,56.0667,180,6.087,44.089],[90,-42.7064,56.0658,180,6.0768,44.0903],[90,-42.8983,56.0648,180,6.0666,44.0915],[90,-43.0912,56.064,180,6.0588,44.0924],[90,-43.284,56.0632,180,6.051,44.0934],[90,-43.4768,56.0624,180,6.0432,44.0943],[90,-43.6706,56.0618,180,6.0379,44.0947],[90,-43.8643,56.0612,180,6.0326,44.0952],[90,-44.0581,56.0606,180,6.0273,44.0957],[90,-44.2529,56.0603,180,6.0251,44.0958],[90,-44.4478,56.0599,180,6.0228,44.0958],[90,-44.6426,56.0595,180,6.0206,44.0959],[90,-44.8382,56.0594,180,6.0242,44.0959],[90,-45.0339,56.0593,180,6.0278,44.0959],[90,-45.2295,56.0591,180,6.0314,44.0959],[90,-45.4258,56.0592,180,6.0411,44.0959],[90,-45.6221,56.0593,180,6.0508,44.0959],[90,-45.8185,56.0594,180,6.0605,44.0959],[90,-46.0154,56.0597,180,6.0758,44.0959],[90,-46.2124,56.06,180,6.0912,44.0959],[90,-46.4093,56.0603,180,6.1066,44.0959],[90,-46.6068,56.0608,180,6.1273,44.0959],[90,-46.8042,56.0613,180,6.1481,44.0959],[90,-47.0017,56.0618,180,6.1688,44.0959],[90,-47.1996,56.0625,180,6.1947,44.0959],[90,-47.3975,56.0632,180,6.2205,44.0959],[90,-47.5955,56.0639,180,6.2462,44.0959],[90,-47.7937,56.0647,180,6.2768,44.0959],[90,-47.992,56.0656,180,6.3073,44.0959],[90,-48.1903,56.0664,180,6.3378,44.0959],[90,-48.3888,56.0675,180,6.3727,44.0959],[90,-48.5874,56.0685,180,6.4075,44.0959],[90,-48.786,56.0695,180,6.4424,44.0959],[90,-48.9847,56.0707,180,6.4812,44.0959],[90,-49.1834,56.0718,180,6.52,44.0959],[90,-49.3822,56.073,180,6.5589,44.0959],[90,-49.5811,56.0743,180,6.6013,44.0959],[90,-49.7799,56.0756,180,6.6436,44.0959],[90,-49.9788,56.0769,180,6.686,44.0959],[90,-50.1776,56.0783,180,6.7315,44.0959],[90,-50.3765,56.0797,180,6.777,44.0959],[90,-50.5754,56.0811,180,6.8225,44.0959],[90,-50.7742,56.0827,180,6.8706,44.0959],[90,-50.973,56.0842,180,6.9186,44.0959],[90,-51.1719,56.0857,180,6.9667,44.0959],[90,-51.3705,56.0874,180,7.0169,44.0959],[90,-51.5692,56.089,180,7.0671,44.0959],[90,-51.7679,56.0906,180,7.1172,44.0959],[90,-51.9664,56.0923,180,7.1688,44.0959],[90,-52.1648,56.094,180,7.2204,44.0959],[90,-52.3633,56.0957,180,7.2721,44.0959],[90,-52.5614,56.0975,180,7.3245,44.0959],[90,-52.7596,56.0993,180,7.377,44.0959],[90,-52.9577,56.1011,180,7.4294,44.0959],[90,-53.1555,56.1029,180,7.482,44.0959],[90,-53.3532,56.1047,180,7.5346,44.0959],[90,-53.551,56.1066,180,7.5872,44.0959],[90,-53.7483,56.1084,180,7.6391,44.0959],[90,-53.9455,56.1103,180,7.6911,44.0959],[90,-54.1428,56.1122,180,7.7431,44.0959],[90,-54.3395,56.1141,180,7.7937,44.0959],[90,-54.5363,56.116,180,7.8442,44.0959],[90,-54.733,56.1179,180,7.8948,44.0959],[90,-54.9291,56.1199,180,7.9431,44.0959],[90,-55.1252,56.1218,180,7.9914,44.0959],[90,-55.3213,56.1237,180,8.0397,44.0959],[90,-55.5166,56.1257,180,8.085,44.0959],[90,-55.712,56.1276,180,8.1303,44.0959],[90,-55.9074,56.1295,180,8.1755,44.0959],[90,-56.1019,56.1315,180,8.2168,44.0959],[90,-56.2965,56.1334,180,8.2582,44.0959],[90,-56.4911,56.1353,180,8.2995,44.0959],[90,-56.6847,56.1372,180,8.336,44.0959],[90,-56.8784,56.1391,180,8.3726,44.0959],[90,-57.0721,56.141,180,8.4091,44.0959],[90,-57.2648,56.1429,180,8.44,44.0959],[90,-57.4575,56.1448,180,8.4709,44.0959],[90,-57.6503,56.1467,180,8.5019,44.0959],[90,-57.8419,56.1485,180,8.5264,44.0959],[90,-58.0336,56.1503,180,8.5509,44.0959],[90,-58.2253,56.1522,180,8.5755,44.0959],[90,-58.4159,56.1539,180,8.5929,44.0959],[90,-58.6064,56.1557,180,8.6104,44.0959],[90,-58.797,56.1575,180,8.6278,44.0959],[90,-58.9863,56.1592,180,8.6375,44.0959],[90,-59.1757,56.1609,180,8.6473,44.0959],[90,-59.365,56.1626,180,8.657,44.0959],[90,-59.5531,56.1642,180,8.6585,44.0959],[90,-59.7412,56.1659,180,8.66,44.0959],[90,-59.9292,56.1675,180,8.6615,44.0959],[90,-60.1159,56.169,180,8.6537,44.0959],[90,-60.3026,56.1705,180,8.6458,44.0959],[90,-60.4893,56.1721,180,8.638,44.0959],[90,-60.6745,56.1734,180,8.6163,44.0959],[90,-60.8596,56.1748,180,8.5947,44.0959],[90,-61.0448,56.1761,180,8.573,44.0959],[90,-61.2285,56.1773,180,8.5387,44.0959],[90,-61.4122,56.1785,180,8.5045,44.0959],[90,-61.5959,56.1796,180,8.4702,44.0959],[90,-61.7783,56.1807,180,8.4256,44.0959],[90,-61.9606,56.1817,180,8.381,44.0959],[90,-62.143,56.1827,180,8.3364,44.0959],[90,-62.324,56.1836,180,8.2838,44.0959],[90,-62.5051,56.1846,180,8.2311,44.0959],[90,-62.6862,56.1855,180,8.1785,44.0959],[90,-62.8661,56.1863,180,8.12,44.0959],[90,-63.0459,56.1871,180,8.0614,44.0959],[90,-63.2258,56.1879,180,8.0029,44.0959],[90,-63.4046,56.1887,180,7.9404,44.0959],[90,-63.5834,56.1894,180,7.8779,44.0959],[90,-63.7622,56.1902,180,7.8154,44.0959],[90,-63.94,56.1909,180,7.7508,44.0959],[90,-64.1178,56.1915,180,7.6861,44.0959],[90,-64.2956,56.1922,180,7.6215,44.0959],[90,-64.4725,56.1929,180,7.5562,44.0959],[90,-64.6495,56.1936,180,7.491,44.0959],[90,-64.8264,56.1942,180,7.4257,44.0959],[90,-65.0025,56.1949,180,7.3612,44.0959],[90,-65.1785,56.1956,180,7.2966,44.0959],[90,-65.3546,56.1962,180,7.2321,44.0959],[90,-65.53,56.1969,180,7.1694,44.0959],[90,-65.7054,56.1976,180,7.1067,44.0959],[90,-65.8808,56.1983,180,7.044,44.0959],[90,-66.0555,56.199,180,6.984,44.0959],[90,-66.2302,56.1998,180,6.9241,44.0959],[90,-66.405,56.2005,180,6.8642,44.0959],[90,-66.5792,56.2013,180,6.8079,44.0959],[90,-66.7534,56.2021,180,6.7515,44.0959],[90,-66.9276,56.2029,180,6.6952,44.0959],[90,-67.1013,56.2038,180,6.643,44.0959],[90,-67.2751,56.2047,180,6.5909,44.0959],[90,-67.4488,56.2055,180,6.5387,44.0959],[90,-67.6222,56.2065,180,6.4913,44.0959],[90,-67.7956,56.2075,180,6.4439,44.0959],[90,-67.969,56.2085,180,6.3964,44.0959],[90,-68.1421,56.2097,180,6.3541,44.0959],[90,-68.3152,56.2108,180,6.3119,44.0959],[90,-68.4883,56.2119,180,6.2696,44.0959],[90,-68.6612,56.2132,180,6.2328,44.0959],[90,-68.8341,56.2145,180,6.1959,44.0959],[90,-69.0071,56.2158,180,6.1592,44.0959],[90,-69.1799,56.2172,180,6.1281,44.0959],[90,-69.3527,56.2187,180,6.0971,44.0959],[90,-69.5255,56.2201,180,6.0661,44.0959],[90,-69.6983,56.2218,180,6.0412,44.0959],[90,-69.8711,56.2235,180,6.0162,44.0959],[90,-70.0439,56.2251,180,5.9912,44.0959],[90,-70.2168,56.227,180,5.9726,44.0959],[90,-70.3896,56.2289,180,5.9539,44.0959],[90,-70.5625,56.2308,180,5.9352,44.0959],[90,-70.7355,56.2329,180,5.923,44.0959],[90,-70.9085,56.235,180,5.9108,44.0959],[90,-71.0816,56.2371,180,5.8986,44.0959],[90,-71.2548,56.2395,180,5.8932,44.0959],[90,-71.4281,56.2419,180,5.8877,44.0959],[90,-71.6013,56.2443,180,5.8822,44.0959],[90,-71.7749,56.2469,180,5.8837,44.0959],[90,-71.9484,56.2496,180,5.8853,44.0959],[90,-72.122,56.2523,180,5.8868,44.0959],[90,-72.296,56.2552,180,5.8956,44.0959],[90,-72.4699,56.2582,180,5.9043,44.0959],[90,-72.6439,56.2612,180,5.9131,44.0959],[90,-72.8183,56.2645,180,5.9294,44.0959],[90,-72.9928,56.2677,180,5.9457,44.0959],[90,-73.1672,56.271,180,5.9621,44.0959],[90,-73.3422,56.2747,180,5.9863,44.0959],[90,-73.5172,56.2783,180,6.0105,44.0959],[90,-73.6922,56.2819,180,6.0348,44.0959],[90,-73.8678,56.2859,180,6.0674,44.0959],[90,-74.0434,56.2899,180,6.1,44.0959],[90,-74.219,56.2939,180,6.1325,44.0959],[90,-74.3954,56.2983,180,6.1739,44.0959],[90,-74.5717,56.3027,180,6.2154,44.0959],[90,-74.7481,56.3071,180,6.2568,44.0959],[90,-74.925,56.3119,180,6.3072,44.0959],[90,-75.102,56.3166,180,6.3575,44.0959],[90,-75.2789,56.3214,180,6.4079,44.0959],[90,-75.4561,56.3266,180,6.4664,44.0959],[90,-75.6333,56.3318,180,6.5248,44.0959],[90,-75.8106,56.337,180,6.5832,44.0959],[90,-75.988,56.3425,180,6.6493,44.0959],[90,-76.1654,56.3481,180,6.7153,44.0959],[90,-76.3428,56.3536,180,6.7813,44.0959],[90,-76.5204,56.3595,180,6.8546,44.0959],[90,-76.698,56.3654,180,6.9279,44.0959],[90,-76.8756,56.3713,180,7.0012,44.0959],[90,-77.0533,56.3776,180,7.0814,44.0959],[90,-77.231,56.3838,180,7.1616,44.0959],[90,-77.4087,56.39,180,7.2418,44.0959],[90,-77.5866,56.3965,180,7.3286,44.0959],[90,-77.7644,56.4031,180,7.4154,44.0959],[90,-77.9422,56.4096,180,7.5022,44.0959],[90,-78.12,56.4164,180,7.5953,44.0959],[90,-78.2979,56.4232,180,7.6885,44.0959],[90,-78.4758,56.43,180,7.7816,44.0959],[90,-78.6536,56.4371,180,7.8808,44.0959],[90,-78.8315,56.4441,180,7.98,44.0959],[90,-79.0094,56.4512,180,8.0791,44.0959],[90,-79.1872,56.4585,180,8.1841,44.0959],[90,-79.3651,56.4657,180,8.2891,44.0959],[90,-79.5429,56.473,180,8.394,44.0959],[90,-79.7207,56.4805,180,8.5045,44.0959],[90,-79.8985,56.488,180,8.615,44.0959],[90,-80.0763,56.4955,180,8.7254,44.0959],[90,-80.254,56.5032,180,8.8411,44.0959],[90,-80.4316,56.5109,180,8.9568,44.0959],[90,-80.6093,56.5185,180,9.0725,44.0959],[90,-80.7869,56.5264,180,9.1931,44.0959],[90,-80.9644,56.5342,180,9.3137,44.0959],[90,-81.142,56.542,180,9.4343,44.0959],[90,-81.3193,56.55,180,9.5596,44.0959],[90,-81.4967,56.558,180,9.6848,44.0959],[90,-81.6741,56.5659,180,9.81,44.0959],[90,-81.8512,56.574,180,9.9395,44.0959],[90,-82.0284,56.5821,180,10.069,44.0959],[90,-82.2056,56.5902,180,10.1986,44.0959],[90,-82.3825,56.5984,180,10.332,44.0959],[90,-82.5594,56.6066,180,10.4654,44.0959],[90,-82.7363,56.6147,180,10.5989,44.0959],[90,-82.9129,56.623,180,10.7359,44.0959],[90,-83.0895,56.6313,180,10.8728,44.0959],[90,-83.2662,56.6395,180,11.0098,44.0959],[90,-83.4425,56.6478,180,11.1499,44.0959],[90,-83.6188,56.6561,180,11.2899,44.0959],[90,-83.7951,56.6644,180,11.43,44.0959],[90,-83.971,56.6727,180,11.5727,44.0959],[90,-84.147,56.6811,180,11.7155,44.0959],[90,-84.323,56.6894,180,11.8582,44.0959],[90,-84.4985,56.6977,180,12.0031,44.0959],[90,-84.6741,56.7061,180,12.1479,44.0959],[90,-84.8497,56.7144,180,12.2928,44.0959],[90,-85.0248,56.7228,180,12.4393,44.0959],[90,-85.1999,56.7311,180,12.5857,44.0959],[90,-85.3751,56.7394,180,12.7322,44.0959],[90,-85.5498,56.7477,180,12.8797,44.0959],[90,-85.7245,56.756,180,13.0272,44.0959],[90,-85.8991,56.7643,180,13.1747,44.0959],[90,-86.0733,56.7725,180,13.3226,44.0959],[90,-86.2475,56.7808,180,13.4705,44.0959],[90,-86.4217,56.789,180,13.6183,44.0959],[90,-86.5954,56.7972,180,13.7659,44.0959],[90,-86.7691,56.8053,180,13.9135,44.0959],[90,-86.9428,56.8135,180,14.0611,44.0959],[90,-87.1159,56.8216,180,14.2077,44.0959],[90,-87.289,56.8297,180,14.3544,44.0959],[90,-87.4621,56.8377,180,14.501,44.0959],[90,-87.6347,56.8457,180,14.6458,44.0959],[90,-87.8072,56.8537,180,14.7907,44.0959],[90,-87.9797,56.8616,180,14.9356,44.0959],[90,-88.1516,56.8695,180,15.0779,44.0959],[90,-88.3235,56.8773,180,15.2202,44.0959],[90,-88.4955,56.8852,180,15.3626,44.0959],[90,-88.6667,56.8928,180,15.5016,44.0959],[90,-88.838,56.9005,180,15.6406,44.0959],[90,-89.0092,56.9082,180,15.7796,44.0959],[90,-89.1798,56.9157,180,15.9144,44.0959],[90,-89.3504,56.9233,180,16.0492,44.0959],[90,-89.521,56.9308,180,16.184,44.0959],[90,-89.6909,56.9381,180,16.3138,44.0959],[90,-89.8607,56.9455,180,16.4435,44.0959],[90,-90.0306,56.9528,180,16.5733,44.0959],[90,-90.1997,56.9599,180,16.6972,44.0959]],[[-63.8915,66.1884,57.56,312,7.3,46.4411],[-63.9558,66.2404,57.5632,311.8805,7.2364,46.4612],[-64.0196,66.2922,57.5664,311.762,7.1715,46.4812],[-64.083,66.3438,57.5697,311.6443,7.1054,46.5012],[-64.146,66.3952,57.573,311.5274,7.0381,46.5211],[-64.2086,66.4464,57.5764,311.4112,6.9699,46.541],[-64.2709,66.4975,57.5797,311.2956,6.9009,46.5609],[-64.333,66.5485,57.5832,311.1805,6.8312,46.5807],[-64.3948,66.5994,57.5866,311.0658,6.7608,46.6005],[-64.4565,66.6502,57.5901,310.9514,6.69,46.6203],[-64.518,66.7009,57.5936,310.8373,6.6189,46.6401],[-64.5795,66.7516,57.597,310.7234,6.5475,46.6599],[-64.6409,66.8023,57.6005,310.6095,6.4761,46.6797],[-64.7023,66.853,57.604,310.4955,6.4047,46.6996],[-64.7638,66.9037,57.6075,310.3815,6.3335,46.7194],[-64.8255,66.9545,57.611,310.2672,6.2625,46.7393],[-64.8872,67.0053,57.6144,310.1526,6.192,46.7593],[-64.9492,67.0562,57.6178,310.0377,6.1221,46.7792],[-65.0114,67.1073,57.6213,309.9222,6.0528,46.7993],[-65.0739,67.1585,57.6246,309.8062,5.9843,46.8194],[-65.1368,67.2098,57.628,309.6896,5.9167,46.8395],[-65.2,67.2613,57.6312,309.5722,5.8502,46.8598],[-65.2637,67.313,57.6345,309.454,5.7848,46.8801],[-65.3278,67.365,57.6377,309.3348,5.7208,46.9005],[-65.3925,67.4172,57.6408,309.2146,5.6582,46.921],[-65.4578,67.4696,57.6439,309.0933,5.5972,46.9416],[-65.5236,67.5223,57.6469,308.9708,5.5378,46.9623],[-65.5902,67.5753,57.6498,308.8471,5.4802,46.9832],[-65.6574,67.6287,57.6527,308.7219,5.4246,47.0041],[-65.7254,67.6824,57.6554,308.5953,5.371,47.0252],[-65.7942,67.7365,57.6581,308.4672,5.3197,47.0465],[-65.8639,67.7909,57.6607,308.3374,5.2706,47.0679],[-65.9345,67.8458,57.6632,308.2059,5.224,47.0894],[-66.006,67.9011,57.6656,308.0725,5.1799,47.1111],[-66.0785,67.9569,57.6678,307.9373,5.1386,47.133],[-66.152,68.0131,57.67,307.8,5.1,47.1551],[-66.2265,68.0701,57.6721,307.6592,5.0628,47.1772],[-66.3019,68.1278,57.6741,307.5136,5.0254,47.1994],[-66.3782,68.1863,57.6761,307.3635,4.9879,47.2215],[-66.4553,68.2455,57.678,307.2092,4.9503,47.2437],[-66.5332,68.3055,57.6799,307.051,4.9127,47.2659],[-66.612,68.366,57.6818,306.8892,4.8752,47.2881],[-66.6915,68.4272,57.6836,306.7241,4.8379,47.3104],[-66.7718,68.4889,57.6854,306.556,4.8007,47.3327],[-66.8528,68.5512,57.6872,306.3852,4.7638,47.3551],[-66.9345,68.6139,57.6889,306.212,4.7273,47.3776],[-67.0169,68.6771,57.6906,306.0367,4.6911,47.4002],[-67.1,68.7406,57.6922,305.8596,4.6554,47.4228],[-67.1838,68.8045,57.6939,305.6809,4.6202,47.4456],[-67.2681,68.8687,57.6955,305.5011,4.5856,47.4685],[-67.3531,68.9331,57.697,305.3203,4.5517,47.4915],[-67.4386,68.9978,57.6986,305.1389,4.5185,47.5146],[-67.5247,69.0626,57.7001,304.9573,4.486,47.5379],[-67.6114,69.1275,57.7016,304.7756,4.4545,47.5613],[-67.6985,69.1926,57.7031,304.5942,4.4238,47.5849],[-67.7862,69.2577,57.7046,304.4133,4.3941,47.6086],[-67.8743,69.3227,57.706,304.2334,4.3654,47.6325],[-67.9629,69.3878,57.7075,304.0547,4.3379,47.6567],[-68.0519,69.4527,57.7089,303.8774,4.3115,47.681],[-68.1413,69.5175,57.7103,303.7019,4.2863,47.7055],[-68.2311,69.5822,57.7118,303.5285,4.2625,47.7303],[-68.3212,69.6466,57.7132,303.3575,4.24,47.7553],[-68.4117,69.7107,57.7146,303.1892,4.2189,47.7805],[-68.5025,69.7746,57.7159,303.0238,4.1994,47.806],[-68.5936,69.8381,57.7173,302.8617,4.1814,47.8318],[-68.685,69.9012,57.7187,302.7032,4.165,47.8578],[-68.7767,69.9639,57.7201,302.5486,4.1503,47.8841],[-68.8685,70.0261,57.7215,302.3982,4.1373,47.9107],[-68.9606,70.0878,57.7229,302.2522,4.1262,47.9376],[-69.0529,70.1489,57.7243,302.111,4.1169,47.9649],[-69.1453,70.2094,57.7257,301.9749,4.1096,47.9924],[-69.2379,70.2693,57.7271,301.8442,4.1043,48.0203],[-69.3306,70.3284,57.7286,301.7191,4.1011,48.0485],[-69.4234,70.3869,57.73,301.6,4.1,48.0771],[-69.5166,70.4451,57.7314,301.4861,4.1005,48.1065],[-69.6103,70.5036,57.7328,301.3764,4.1019,48.137],[-69.7046,70.5623,57.7341,301.2704,4.1042,48.1686],[-69.7994,70.6213,57.7354,301.168,4.1073,48.2011],[-69.8947,70.6804,57.7367,301.069,4.1111,48.2346],[-69.9905,70.7398,57.738,300.973,4.1156,48.2689],[-70.0866,70.7992,57.7392,300.8797,4.1207,48.304],[-70.1832,70.8589,57.7404,300.789,4.1263,48.3397],[-70.2801,70.9186,57.7416,300.7006,4.1324,48.3761],[-70.3773,70.9783,57.7428,300.6141,4.1389,48.4129],[-70.4748,71.0381,57.7439,300.5294,4.1457,48.4502],[-70.5725,71.098,57.7451,300.4462,4.1528,48.4879],[-70.6704,71.1578,57.7463,300.3641,4.1601,48.5258],[-70.7685,71.2176,57.7474,300.283,4.1675,48.5639],[-70.8668,71.2773,57.7486,300.2026,4.175,48.6021],[-70.9651,71.3369,57.7498,300.1226,4.1825,48.6403],[-71.0635,71.3964,57.751,300.0428,4.1899,48.6785],[-71.1619,71.4558,57.7522,299.9629,4.1972,48.7166],[-71.2604,71.515,57.7535,299.8826,4.2043,48.7544],[-71.3588,71.574,57.7548,299.8017,4.2111,48.7919],[-71.4571,71.6328,57.7561,299.7198,4.2176,48.8291],[-71.5553,71.6913,57.7574,299.6369,4.2237,48.8657],[-71.6534,71.7496,57.7588,299.5525,4.2293,48.9018],[-71.7513,71.8076,57.7602,299.4664,4.2344,48.9372],[-71.8489,71.8652,57.7617,299.3784,4.2389,48.9719],[-71.9464,71.9225,57.7633,299.2882,4.2427,49.0058],[-72.0435,71.9794,57.7649,299.1955,4.2458,49.0388],[-72.1403,72.0359,57.7665,299.1001,4.2481,49.0707],[-72.2368,72.0919,57.7682,299.0017,4.2495,49.1016],[-72.3329,72.1475,57.77,298.9,4.25,49.1313],[-72.4289,72.2028,57.7719,298.7912,4.2453,49.1609],[-72.5249,72.2579,57.7741,298.6722,4.2315,49.1915],[-72.6211,72.3128,57.7765,298.544,4.2092,49.2229],[-72.7173,72.3675,57.779,298.4078,4.179,49.255],[-72.8136,72.4221,57.7818,298.2647,4.1414,49.2875],[-72.9099,72.4765,57.7846,298.1156,4.0969,49.3205],[-73.0061,72.5308,57.7877,297.9617,4.0462,49.3537],[-73.1023,72.5849,57.7908,297.804,3.9897,49.3869],[-73.1985,72.6388,57.794,297.6436,3.928,49.4201],[-73.2945,72.6926,57.7974,297.4815,3.8618,49.453],[-73.3904,72.7462,57.8007,297.3189,3.7914,49.4855],[-73.4861,72.7997,57.8041,297.1567,3.7175,49.5175],[-73.5816,72.853,57.8076,296.9961,3.6407,49.5488],[-73.6769,72.9062,57.811,296.8382,3.5615,49.5792],[-73.772,72.9592,57.8145,296.6839,3.4804,49.6085],[-73.8668,73.0121,57.8179,296.5344,3.398,49.6367],[-73.9613,73.0648,57.8213,296.3907,3.3149,49.6636],[-74.0554,73.1174,57.8246,296.2539,3.2316,49.6889],[-74.1492,73.1699,57.8278,296.1251,3.1486,49.7126],[-74.2425,73.2223,57.8309,296.0053,3.0666,49.7345],[-74.3355,73.2745,57.8339,295.8956,2.986,49.7544],[-74.428,73.3266,57.8368,295.797,2.9075,49.7722],[-74.52,73.3785,57.8395,295.7107,2.8316,49.7877],[-74.6115,73.4304,57.842,295.6377,2.7588,49.8007],[-74.7025,73.4821,57.8443,295.5791,2.6896,49.8111],[-74.7929,73.5337,57.8465,295.5359,2.6248,49.8187],[-74.8828,73.5852,57.8484,295.5091,2.5647,49.8234],[-74.972,73.6365,57.85,295.5,2.51,49.825],[-75.0603,73.6876,57.8515,295.51,2.4572,49.825],[-75.1478,73.7384,57.853,295.5394,2.4025,49.825],[-75.2343,73.7889,57.8546,295.5874,2.3464,49.825],[-75.3201,73.8391,57.8561,295.653,2.289,49.825],[-75.4051,73.889,57.8576,295.7353,2.2306,49.825],[-75.4894,73.9388,57.8591,295.8334,2.1715,49.825],[-75.5731,73.9883,57.8605,295.9465,2.1119,49.825],[-75.6563,74.0377,57.862,296.0737,2.0521,49.825],[-75.7389,74.0871,57.8634,296.2139,1.9924,49.825],[-75.8212,74.1363,57.8648,296.3665,1.933,49.825],[-75.9031,74.1855,57.8661,296.5304,1.8743,49.825],[-75.9847,74.2347,57.8674,296.7047,1.8163,49.825],[-76.0661,74.2839,57.8687,296.8886,1.7595,49.825],[-76.1474,74.3332,57.8699,297.0812,1.7041,49.825],[-76.2286,74.3826,57.8711,297.2815,1.6504,49.825],[-76.3097,74.4321,57.8722,297.4887,1.5986,49.825],[-76.3909,74.4818,57.8733,297.7019,1.5489,49.825],[-76.4722,74.5317,57.8743,297.9202,1.5017,49.825],[-76.5537,74.5818,57.8752,298.1426,1.4572,49.825],[-76.6354,74.6322,57.8761,298.3684,1.4157,49.825],[-76.7174,74.6829,57.8768,298.5965,1.3775,49.825],[-76.7999,74.7339,57.8775,298.8261,1.3427,49.825],[-76.8827,74.7853,57.8782,299.0563,1.3118,49.825],[-76.9661,74.8371,57.8787,299.2862,1.2848,49.825],[-77.05,74.8894,57.8792,299.515,1.2622,49.825],[-77.1346,74.9421,57.8795,299.7416,1.2441,49.825],[-77.2199,74.9953,57.8798,299.9652,1.2309,49.825],[-77.3059,75.0491,57.8799,300.185,1.2228,49.825],[-77.3928,75.1035,57.88,300.4,1.22,49.825],[-77.4801,75.159,57.8796,300.6268,1.2241,49.8253],[-77.5672,75.2163,57.8784,300.8808,1.236,49.8263],[-77.6541,75.2752,57.8764,301.1594,1.2553,49.828],[-77.7409,75.3357,57.8738,301.4602,1.2818,49.8303],[-77.8276,75.3977,57.8705,301.7805,1.3149,49.8332],[-77.9142,75.461,57.8666,302.1179,1.3543,49.8366],[-78.0006,75.5256,57.8621,302.4696,1.3997,49.8406],[-78.087,75.5913,57.8572,302.8333,1.4505,49.8452],[-78.1732,75.6582,57.8517,303.2062,1.5065,49.8503],[-78.2594,75.7261,57.8459,303.5859,1.5671,49.8559],[-78.3455,75.795,57.8397,303.9698,1.6322,49.8619],[-78.4316,75.8646,57.8332,304.3554,1.7011,49.8684],[-78.5176,75.9351,57.8264,304.74,1.7737,49.8753],[-78.6035,76.0061,57.8194,305.1211,1.8494,49.8827],[-78.6895,76.0778,57.8122,305.4962,1.9279,49.8904],[-78.7754,76.1499,57.8049,305.8627,2.0088,49.8984],[-78.8613,76.2224,57.7975,306.218,2.0917,49.9069],[-78.9472,76.2952,57.7901,306.5597,2.1761,49.9156],[-79.0331,76.3682,57.7827,306.885,2.2618,49.9246],[-79.119,76.4414,57.7753,307.1915,2.3484,49.934],[-79.2049,76.5146,57.7681,307.4766,2.4353,49.9435],[-79.2909,76.5877,57.761,307.7377,2.5224,49.9533],[-79.3769,76.6607,57.7542,307.9724,2.609,49.9633],[-79.463,76.7334,57.7476,308.1779,2.695,49.9735],[-79.5491,76.8059,57.7412,308.3518,2.7798,49.9839],[-79.6353,76.8779,57.7353,308.4916,2.8631,49.9944],[-79.7216,76.9494,57.7297,308.5946,2.9445,50.005],[-79.808,77.0203,57.7246,308.6582,3.0236,50.0157],[-79.8944,77.0905,57.72,308.68,3.1,50.0266],[-79.9805,77.161,57.7156,308.6684,3.1786,50.0384],[-80.0658,77.2328,57.711,308.6345,3.2641,50.0521],[-80.1504,77.3057,57.7063,308.5792,3.3556,50.0676],[-80.2345,77.3794,57.7015,308.5037,3.4525,50.0848],[-80.318,77.454,57.6967,308.4091,3.5538,50.1036],[-80.4012,77.5292,57.6918,308.2965,3.6588,50.1238],[-80.4842,77.6048,57.687,308.167,3.7668,50.1454],[-80.567,77.6808,57.6821,308.0217,3.8769,50.1682],[-80.6498,77.7569,57.6773,307.8617,3.9884,50.1922],[-80.7327,77.8331,57.6726,307.6881,4.1005,50.2172],[-80.8158,77.9091,57.668,307.502,4.2124,50.2431],[-80.8992,77.9848,57.6636,307.3045,4.3233,50.2698],[-80.983,78.0601,57.6593,307.0967,4.4324,50.2973],[-81.0674,78.1348,57.6551,306.8797,4.539,50.3253],[-81.1524,78.2088,57.6512,306.6546,4.6423,50.3538],[-81.2382,78.2818,57.6476,306.4225,4.7415,50.3827],[-81.3249,78.3538,57.6442,306.1845,4.8358,50.4118],[-81.4126,78.4246,57.6411,305.9417,4.9244,50.4411],[-81.5014,78.4941,57.6383,305.6952,5.0065,50.4704],[-81.5913,78.562,57.6359,305.4461,5.0814,50.4996],[-81.6826,78.6283,57.6338,305.1954,5.1483,50.5286],[-81.7754,78.6928,57.6322,304.9444,5.2064,50.5574],[-81.8697,78.7553,57.631,304.6941,5.2549,50.5857],[-81.9656,78.8157,57.6303,304.4456,5.293,50.6134],[-82.0633,78.8739,57.63,304.2,5.32,50.6406],[-82.1625,78.9309,57.6301,303.943,5.3409,50.6679],[-82.2628,78.988,57.6304,303.6607,5.3612,50.6965],[-82.364,79.0451,57.631,303.3552,5.381,50.7261],[-82.4661,79.1023,57.6317,303.0283,5.4003,50.7567],[-82.569,79.1595,57.6327,302.6821,5.4189,50.788],[-82.6726,79.2166,57.6338,302.3184,5.4368,50.82],[-82.7767,79.2737,57.6351,301.9391,5.4541,50.8525],[-82.8814,79.3306,57.6366,301.5463,5.4707,50.8854],[-82.9865,79.3874,57.6383,301.1419,5.4866,50.9186],[-83.0919,79.4441,57.6401,300.7277,5.5017,50.9519],[-83.1976,79.5005,57.642,300.3058,5.5161,50.9853],[-83.3034,79.5568,57.6441,299.8781,5.5296,51.0184],[-83.4092,79.6127,57.6463,299.4465,5.5423,51.0513],[-83.515,79.6684,57.6487,299.013,5.5542,51.0838],[-83.6207,79.7237,57.6511,298.5794,5.5652,51.1158],[-83.7262,79.7787,57.6537,298.1478,5.5752,51.147],[-83.8314,79.8333,57.6563,297.72,5.5843,51.1775],[-83.9362,79.8875,57.6591,297.2981,5.5924,51.207],[-84.0404,79.9412,57.6619,296.8839,5.5996,51.2354],[-84.1441,79.9945,57.6648,296.4794,5.6057,51.2625],[-84.2472,80.0472,57.6677,296.0865,5.6108,51.2883],[-84.3494,80.0994,57.6707,295.7072,5.6148,51.3126],[-84.4509,80.151,57.6738,295.3434,5.6177,51.3352],[-84.5513,80.2019,57.6769,294.997,5.6194,51.356],[-84.6508,80.2523,57.68,294.67,5.62,51.3749],[-84.7499,80.3012,57.6837,294.3465,5.6108,51.3921],[-84.8495,80.3481,57.6886,294.0109,5.584,51.4081],[-84.9493,80.393,57.6944,293.6653,5.5413,51.423],[-85.0495,80.4363,57.7012,293.3118,5.4842,51.4368],[-85.1498,80.4781,57.7087,292.9526,5.4141,51.4498],[-85.2503,80.5185,57.717,292.5899,5.3326,51.462],[-85.3508,80.5578,57.7258,292.2259,5.2412,51.4735],[-85.4513,80.5961,57.7351,291.8626,5.1415,51.4845],[-85.5517,80.6337,57.7447,291.5022,5.0349,51.495],[-85.6519,80.6706,57.7546,291.147,4.923,51.5052],[-85.7518,80.7071,57.7647,290.7991,4.8073,51.5152],[-85.8515,80.7434,57.7748,290.4605,4.6894,51.525],[-85.9507,80.7796,57.7848,290.1336,4.5706,51.5349],[-86.0495,80.816,57.7946,289.8204,4.4527,51.5449],[-86.1478,80.8526,57.8042,289.5231,4.337,51.5551],[-86.2454,80.8898,57.8133,289.2438,4.2251,51.5657],[-86.3424,80.9276,57.8219,288.9848,4.1185,51.5768],[-86.4386,80.9663,57.83,288.7482,4.0188,51.5884],[-86.534,81.006,57.8373,288.5361,3.9274,51.6007],[-86.6285,81.047,57.8438,288.3508,3.8459,51.6139],[-86.722,81.0894,57.8493,288.1942,3.7758,51.6279],[-86.8144,81.1333,57.8538,288.0688,3.7187,51.643],[-86.9058,81.179,57.8572,287.9764,3.676,51.6593],[-86.9959,81.2267,57.8593,287.9195,3.6492,51.6768],[-87.0848,81.2765,57.86,287.9,3.64,51.6957],[-87.1727,81.3273,57.8597,287.9272,3.642,51.7171],[-87.2599,81.3779,57.8588,288.0067,3.6479,51.7418],[-87.3465,81.4283,57.8574,288.1354,3.6574,51.7695],[-87.4325,81.4786,57.8555,288.3101,3.6701,51.8002],[-87.5181,81.5287,57.8532,288.5279,3.6859,51.8336],[-87.6033,81.5788,57.8504,288.7856,3.7045,51.8695],[-87.6881,81.6287,57.8473,289.08,3.7255,51.9076],[-87.7726,81.6787,57.8438,289.4081,3.7487,51.9479],[-87.8569,81.7286,57.84,289.7668,3.7739,51.99],[-87.941,81.7786,57.8359,290.153,3.8007,52.0339],[-88.025,81.8287,57.8316,290.5635,3.8288,52.0792],[-88.1089,81.8788,57.8271,290.9953,3.8581,52.1257],[-88.1928,81.9291,57.8224,291.4453,3.8882,52.1733],[-88.2768,81.9795,57.8177,291.9103,3.9188,52.2218],[-88.3608,82.0302,57.8128,292.3873,3.9497,52.2709],[-88.4451,82.081,57.808,292.8731,3.9806,52.3204],[-88.5296,82.1321,57.8031,293.3647,4.0111,52.3701],[-88.6144,82.1835,57.7982,293.8589,4.0411,52.4198],[-88.6995,82.2352,57.7935,294.3526,4.0703,52.4693],[-88.7851,82.2872,57.7888,294.8428,4.0984,52.5183],[-88.8711,82.3396,57.7843,295.3263,4.125,52.5667],[-88.9577,82.3925,57.78,295.8,4.15,52.6142],[-89.0444,82.4467,57.7757,296.2838,4.1741,52.6612],[-89.1308,82.5031,57.7711,296.7983,4.1983,52.7086],[-89.2168,82.5615,57.7664,297.3416,4.2226,52.7562],[-89.3025,82.6218,57.7615,297.9118,4.247,52.8042],[-89.3879,82.6839,57.7565,298.5068,4.2715,52.8526],[-89.4729,82.7474,57.7513,299.1248,4.296,52.9015],[-89.5575,82.8123,57.7461,299.7639,4.3207,52.9509],[-89.6418,82.8785,57.7407,300.4221,4.3455,53.0009],[-89.7257,82.9456,57.7353,301.0974,4.3703,53.0516],[-89.8092,83.0136,57.7299,301.788,4.3952,53.1029],[-89.8924,83.0824,57.7244,302.4919,4.4202,53.155],[-89.9751,83.1516,57.719,303.2072,4.4453,53.2079],[-90.0575,83.2213,57.7136,303.9319,4.4704,53.2616],[-90.1394,83.2911,57.7082,304.6641,4.4956,53.3163],[-90.2209,83.361,57.7029,305.4019,4.5209,53.372],[-90.3021,83.4307,57.6978,306.1434,4.5463,53.4287],[-90.3827,83.5001,57.6927,306.8865,4.5718,53.4865],[-90.463,83.5691,57.6878,307.6294,4.5973,53.5455],[-90.5428,83.6374,57.683,308.3701,4.6229,53.6056],[-90.6222,83.7049,57.6785,309.1068,4.6485,53.6671],[-90.7011,83.7715,57.6741,309.8374,4.6742,53.7299],[-90.7796,83.8369,57.67,310.56,4.7,53.7941],[-90.8579,83.9017,57.6661,311.272,4.7268,53.8629],[-90.9363,83.9664,57.6624,311.9742,4.7555,53.9388],[-91.0147,84.031,57.6588,312.6697,4.7856,54.0208],[-91.0929,84.0955,57.6554,313.3617,4.8168,54.1079],[-91.1708,84.16,57.6521,314.0533,4.8488,54.199],[-91.2484,84.2244,57.6489,314.7478,4.8813,54.2932],[-91.3255,84.2888,57.6458,315.4484,4.9139,54.3893],[-91.402,84.3532,57.6427,316.1581,4.9462,54.4864],[-91.4777,84.4175,57.6397,316.8802,4.9779,54.5833],[-91.5527,84.4818,57.6367,317.6179,5.0087,54.679],[-91.6266,84.5461,57.6336,318.3743,5.0382,54.7724],[-91.6995,84.6104,57.6305,319.1525,5.0661,54.8624],[-91.7712,84.6747,57.6274,319.9559,5.092,54.9478],[-91.8416,84.739,57.6242,320.7875,5.1156,55.0275],[-91.9106,84.8033,57.6208,321.6506,5.1365,55.1003],[-91.978,84.8676,57.6174,322.5482,5.1545,55.1652],[-92.0438,84.932,57.6138,323.4836,5.1691,55.221],[-92.1078,84.9964,57.61,324.46,5.18,55.2665],[-92.1702,85.0611,57.6057,325.5089,5.1881,55.3063],[-92.2311,85.1264,57.6006,326.6535,5.1948,55.3455],[-92.2904,85.1922,57.595,327.884,5.2003,55.3837],[-92.3481,85.2588,57.589,329.1907,5.2048,55.4204],[-92.4041,85.326,57.5829,330.5641,5.2087,55.4552],[-92.4583,85.3939,57.5767,331.9944,5.2123,55.4876],[-92.5105,85.4626,57.5708,333.4721,5.2157,55.5171],[-92.5608,85.532,57.5652,334.9874,5.2194,55.5434],[-92.6091,85.6023,57.5602,336.5306,5.2235,55.5659],[-92.6552,85.6735,57.556,338.0921,5.2283,55.5842],[-92.699,85.7455,57.5528,339.6623,5.2341,55.5978],[-92.7406,85.8185,57.5507,341.2315,5.2413,55.6063],[-92.7798,85.8924,57.55,342.79,5.25,55.6093],[-92.8171,85.9694,57.5501,344.3922,5.2639,55.6076],[-92.8527,86.051,57.5502,346.0867,5.2857,55.6026],[-92.8865,86.1367,57.5505,347.855,5.3147,55.5946],[-92.9182,86.2258,57.5509,349.6785,5.3499,55.5838],[-92.9474,86.3178,57.5515,351.5387,5.3906,55.5702],[-92.9739,86.4119,57.5521,353.4172,5.4359,55.5543],[-92.9975,86.5077,57.5528,355.2953,5.4848,55.5361],[-93.0179,86.6045,57.5536,357.1547,5.5367,55.516],[-93.0347,86.7017,57.5545,358.9768,5.5905,55.494],[-93.0478,86.7987,57.5554,.7431,5.6455,55.4704],[-93.0568,86.8949,57.5565,2.435,5.7008,55.4454],[-93.0615,86.9897,57.5576,4.0342,5.7555,55.4192],[-93.0616,87.0824,57.5588,5.522,5.8089,55.392],[-93.0569,87.1725,57.56,6.88,5.86,55.364],[-93.0489,87.2621,57.5618,8.1687,5.9136,55.3318],[-93.0394,87.3538,57.5647,9.4572,5.9742,55.292],[-93.0283,87.4473,57.5685,10.7398,6.0405,55.2452],[-93.0155,87.5424,57.5731,12.0108,6.1115,55.1919],[-93.0009,87.6388,57.5784,13.2644,6.1857,55.1326],[-92.9846,87.7363,57.5844,14.495,6.2621,55.0678],[-92.9664,87.8346,57.5908,15.6968,6.3394,54.9981],[-92.9462,87.9336,57.5975,16.864,6.4164,54.924],[-92.924,88.033,57.6045,17.9911,6.4918,54.8459],[-92.8997,88.1326,57.6117,19.0721,6.5644,54.7644],[-92.8732,88.2321,57.6188,20.1015,6.6331,54.6801],[-92.8445,88.3313,57.6259,21.0735,6.6966,54.5933],[-92.8135,88.4299,57.6327,21.9824,6.7537,54.5047],[-92.7801,88.5278,57.6393,22.8225,6.8031,54.4146],[-92.7443,88.6247,57.6454,23.588,6.8437,54.3236],[-92.7059,88.7204,57.651,24.2732,6.8742,54.2322],[-92.6649,88.8146,57.6559,24.8725,6.8933,54.1409],[-92.6213,88.907,57.66,25.38,6.9,54.05],[-92.5758,88.9992,57.6636,25.8357,6.8953,53.955],[-92.5294,89.0924,57.667,26.2819,6.8817,53.8515],[-92.4822,89.1867,57.6702,26.717,6.8601,53.7408],[-92.4341,89.2818,57.6732,27.1392,6.8315,53.6238],[-92.3853,89.3777,57.6761,27.5468,6.7967,53.5016],[-92.3357,89.4742,57.6789,27.9379,6.7568,53.3754],[-92.2855,89.5712,57.6816,28.3109,6.7125,53.2462],[-92.2346,89.6687,57.6841,28.6639,6.6648,53.115],[-92.1832,89.7664,57.6867,28.9952,6.6145,52.9829],[-92.1312,89.8643,57.6891,29.303,6.5627,52.8509],[-92.0788,89.9623,57.6916,29.5856,6.5102,52.7199],[-92.0259,90.0601,57.6941,29.8412,6.458,52.5909],[-91.9726,90.1578,57.6965,30.0681,6.4068,52.4649],[-91.9189,90.2552,57.6991,30.2645,6.3578,52.3428],[-91.865,90.3522,57.7017,30.4287,6.3116,52.2255],[-91.8108,90.4486,57.7043,30.5588,6.2693,52.114],[-91.7564,90.5444,57.7071,30.6532,6.2318,52.0091],[-91.7019,90.6394,57.71,30.71,6.2,51.9117],[-91.647,90.734,57.713,30.7468,6.1708,51.8164],[-91.5915,90.8285,57.7162,30.7822,6.1409,51.7177],[-91.5355,90.9229,57.7195,30.8162,6.1105,51.6164],[-91.479,91.0173,57.7229,30.8487,6.0796,51.5134],[-91.4221,91.1115,57.7264,30.8797,6.0486,51.4095],[-91.3648,91.2057,57.73,30.9092,6.0177,51.3054],[-91.3072,91.2997,57.7336,30.9372,5.987,51.202],[-91.2493,91.3936,57.7372,30.9636,5.9568,51.1],[-91.1912,91.4874,57.7409,30.9884,5.9273,51.0002],[-91.1329,91.5811,57.7445,31.0116,5.8986,50.9032],[-91.0744,91.6747,57.7481,31.033,5.8711,50.81],[-91.0159,91.768,57.7517,31.0528,5.8449,50.7211],[-90.9573,91.8613,57.7551,31.0709,5.8202,50.6373],[-90.8988,91.9543,57.7585,31.0871,5.7972,50.5593],[-90.8402,92.0472,57.7618,31.1016,5.7761,50.4879],[-90.7818,92.1399,57.7649,31.1143,5.7571,50.4237],[-90.7236,92.2324,57.7679,31.125,5.7405,50.3674],[-90.6655,92.3246,57.7707,31.1339,5.7265,50.3197],[-90.6077,92.4167,57.7734,31.1409,5.7152,50.2814],[-90.5502,92.5086,57.7758,31.1459,5.7069,50.2532],[-90.493,92.6002,57.778,31.149,5.7018,50.2357],[-90.4363,92.6916,57.78,31.15,5.7,50.2297],[-90.3796,92.7827,57.7818,31.1442,5.7037,50.2313],[-90.3228,92.8736,57.7836,31.1273,5.7147,50.2362],[-90.2659,92.9644,57.7853,31.1001,5.7325,50.2441],[-90.2089,93.0549,57.787,31.0633,5.7567,50.2551],[-90.1518,93.1453,57.7886,31.0177,5.787,50.2689],[-90.0947,93.2355,57.7902,30.964,5.8229,50.2855],[-90.0375,93.3255,57.7918,30.9031,5.864,50.3047],[-89.9803,93.4154,57.7933,30.8357,5.91,50.3265],[-89.9231,93.5051,57.7948,30.7626,5.9604,50.3507],[-89.866,93.5947,57.7962,30.6844,6.015,50.3772],[-89.8089,93.6841,57.7976,30.6021,6.0732,50.4059],[-89.7518,93.7734,57.799,30.5163,6.1346,50.4367],[-89.6949,93.8626,57.8003,30.4278,6.199,50.4695],[-89.6381,93.9518,57.8016,30.3375,6.2658,50.5041],[-89.5814,94.0408,57.8029,30.246,6.3347,50.5405],[-89.5248,94.1297,57.8042,30.1541,6.4053,50.5785],[-89.4685,94.2186,57.8054,30.0625,6.4772,50.6181],[-89.4124,94.3074,57.8066,29.9722,6.5501,50.6591],[-89.3564,94.3961,57.8077,29.8837,6.6234,50.7014],[-89.3008,94.4848,57.8089,29.7979,6.6969,50.7449],[-89.2454,94.5735,57.81,29.7156,6.77,50.7894],[-89.1903,94.6621,57.8111,29.6374,6.8426,50.8349],[-89.1355,94.7507,57.8121,29.5643,6.914,50.8813],[-89.081,94.8393,57.8132,29.4969,6.984,50.9284],[-89.0269,94.9279,57.8142,29.436,7.0522,50.9762],[-88.9732,95.0165,57.8152,29.3823,7.1181,51.0244],[-88.9199,95.1051,57.8162,29.3367,7.1813,51.073],[-88.867,95.1937,57.8172,29.2999,7.2415,51.1218],[-88.8145,95.2823,57.8181,29.2727,7.2983,51.1708],[-88.7625,95.3711,57.8191,29.2558,7.3513,51.2199],[-88.711,95.4598,57.82,29.25,7.4,51.2688],[-88.6597,95.5486,57.8209,29.2769,7.4475,51.3213],[-88.6085,95.6373,57.8217,29.3563,7.4967,51.3809],[-88.5573,95.726,57.8225,29.486,7.5473,51.447],[-88.5062,95.8146,57.8232,29.6639,7.5992,51.5193],[-88.4551,95.9031,57.8238,29.8879,7.6521,51.5973],[-88.404,95.9915,57.8244,30.1559,7.7057,51.6804],[-88.353,96.0798,57.825,30.4659,7.7596,51.7681],[-88.3021,96.168,57.8256,30.8157,7.8138,51.8601],[-88.2513,96.2561,57.8261,31.2031,7.8679,51.9557],[-88.2005,96.344,57.8266,31.6262,7.9216,52.0546],[-88.1498,96.4318,57.8271,32.0828,7.9747,52.1561],[-88.0993,96.5193,57.8276,32.5707,8.0269,52.2599],[-88.0488,96.6067,57.8281,33.088,8.078,52.3653],[-87.9985,96.6939,57.8286,33.6324,8.1277,52.4719],[-87.9483,96.7808,57.8291,34.2019,8.1758,52.579],[-87.8983,96.8675,57.8297,34.7944,8.2219,52.6863],[-87.8483,96.954,57.8302,35.4077,8.2658,52.793],[-87.7986,97.0402,57.8308,36.0398,8.3073,52.8987],[-87.749,97.1261,57.8315,36.6886,8.3461,53.0029],[-87.6995,97.2117,57.8321,37.3519,8.3819,53.1048],[-87.6503,97.2971,57.8329,38.0277,8.4145,53.204],[-87.6012,97.3821,57.8337,38.7138,8.4435,53.2998],[-87.5523,97.4667,57.8345,39.4082,8.4689,53.3917],[-87.5036,97.5511,57.8355,40.1087,8.4902,53.4791],[-87.4551,97.6351,57.8365,40.8132,8.5072,53.5613],[-87.4069,97.7187,57.8376,41.5197,8.5197,53.6378],[-87.3588,97.8019,57.8387,42.226,8.5274,53.7079],[-87.311,97.8847,57.84,42.93,8.53,53.771],[-87.2622,97.9668,57.8423,43.6847,8.5226,53.8311],[-87.2115,98.0479,57.8462,44.5392,8.501,53.8921],[-87.1589,98.1281,57.8518,45.486,8.4664,53.9535],[-87.1047,98.2071,57.8587,46.5173,8.4196,54.0147],[-87.0491,98.285,57.8668,47.6256,8.3618,54.0751],[-86.9923,98.3618,57.876,48.8032,8.294,54.1341],[-86.9346,98.4373,57.8859,50.0423,8.2172,54.1912],[-86.876,98.5117,57.8965,51.3355,8.1323,54.2457],[-86.8168,98.5847,57.9075,52.6749,8.0406,54.2971],[-86.7572,98.6563,57.9188,54.0531,7.9429,54.3446],[-86.6973,98.7266,57.9302,55.4622,7.8404,54.3878],[-86.6375,98.7955,57.9415,56.8947,7.734,54.426],[-86.5779,98.8629,57.9525,58.3429,7.6247,54.4587],[-86.5187,98.9288,57.963,59.7992,7.5137,54.4851],[-86.4601,98.9932,57.9729,61.256,7.4019,54.5047],[-86.4023,99.0559,57.982,62.7054,7.2903,54.5169],[-86.3455,99.117,57.99,64.14,7.18,54.5211],[-86.2881,99.1768,57.9974,65.6071,7.0551,54.5197],[-86.2287,99.2356,58.0047,67.152,6.9018,54.5155],[-86.1674,99.2931,58.0119,68.764,6.7246,54.5088],[-86.1045,99.3494,58.0189,70.4324,6.528,54.4997],[-86.0402,99.4042,58.0259,72.1464,6.3162,54.4885],[-85.9748,99.4573,58.0327,73.8953,6.0937,54.4754],[-85.9086,99.5087,58.0394,75.6682,5.8649,54.4605],[-85.8417,99.5582,58.046,77.4545,5.6343,54.4441],[-85.7744,99.6056,58.0525,79.2435,5.4061,54.4264],[-85.707,99.6508,58.0589,81.0243,5.1849,54.4076],[-85.6396,99.6937,58.0651,82.7863,4.975,54.3878],[-85.5725,99.7341,58.0712,84.5186,4.7808,54.3673],[-85.506,99.7718,58.0772,86.2106,4.6068,54.3463],[-85.4404,99.8068,58.0831,87.8515,4.4573,54.325],[-85.3757,99.8388,58.0889,89.4305,4.3367,54.3035],[-85.3123,99.8678,58.0945,90.9369,4.2495,54.2822],[-85.2505,99.8936,58.1,92.36,4.2,54.2611],[-85.1887,99.9174,58.1056,93.757,4.1715,54.2391],[-85.1254,99.9406,58.1113,95.1846,4.1443,54.215],[-85.0607,99.9628,58.1171,96.6311,4.1185,54.1889],[-84.995,99.9838,58.1231,98.085,4.0941,54.1609],[-84.9283,100.0034,58.129,99.5347,4.0711,54.1313],[-84.8608,100.0212,58.1348,100.9686,4.0497,54.1002],[-84.7928,100.037,58.1406,102.3751,4.0298,54.0678],[-84.7244,100.0506,58.1462,103.7426,4.0116,54.0341],[-84.6557,100.0616,58.1516,105.0594,3.9951,53.9994],[-84.5871,100.0699,58.1567,106.3141,3.9803,53.9637],[-84.5187,100.0751,58.1615,107.4949,3.9673,53.9273],[-84.4507,100.0769,58.1659,108.5903,3.9561,53.8903],[-84.3831,100.0753,58.1698,109.5886,3.9469,53.8529],[-84.3164,100.0697,58.1733,110.4784,3.9396,53.8152],[-84.2505,100.0601,58.1761,111.248,3.9343,53.7773],[-84.1858,100.0461,58.1784,111.8857,3.9311,53.7394],[-84.1224,100.0275,58.18,112.38,3.93,53.7016],[-84.0589,100.0057,58.1812,112.7936,3.9342,53.6633],[-83.9937,99.9825,58.1823,113.1969,3.9465,53.6238],[-83.9271,99.9579,58.1832,113.5898,3.9665,53.5831],[-83.8589,99.932,58.1841,113.9719,3.9937,53.5414],[-83.7895,99.9049,58.1849,114.3432,4.0277,53.4987],[-83.7188,99.8765,58.1856,114.7036,4.0682,53.4552],[-83.6469,99.847,58.1863,115.0527,4.1145,53.4109],[-83.5739,99.8164,58.1869,115.3906,4.1664,53.366],[-83.4999,99.7848,58.1874,115.7169,4.2234,53.3206],[-83.425,99.7523,58.1879,116.0316,4.285,53.2747],[-83.3493,99.7188,58.1884,116.3344,4.3509,53.2284],[-83.2728,99.6845,58.1888,116.6253,4.4206,53.1819],[-83.1957,99.6494,58.1893,116.904,4.4936,53.1353],[-83.1181,99.6135,58.1897,117.1703,4.5696,53.0886],[-83.0399,99.577,58.1901,117.4241,4.6481,53.0419],[-82.9614,99.5399,58.1906,117.6653,4.7286,52.9954],[-82.8826,99.5022,58.1911,117.8936,4.8108,52.9491],[-82.8035,99.4641,58.1915,118.1089,4.8942,52.9031],[-82.7243,99.4254,58.1921,118.3111,4.9784,52.8575],[-82.6451,99.3865,58.1927,118.4999,5.0629,52.8125],[-82.566,99.3471,58.1933,118.6752,5.1474,52.768],[-82.4869,99.3076,58.194,118.8368,5.2313,52.7242],[-82.4081,99.2678,58.1948,118.9846,5.3143,52.6813],[-82.3297,99.2279,58.1956,119.1184,5.3959,52.6391],[-82.2516,99.1879,58.1965,119.238,5.4757,52.598],[-82.174,99.1479,58.1976,119.3432,5.5533,52.5578],[-82.0969,99.1079,58.1987,119.4339,5.6282,52.5189],[-82.0206,99.068,58.2,119.51,5.7,52.4811],[-81.9442,99.0278,58.202,119.577,5.7711,52.4445],[-81.8671,98.987,58.2052,119.6409,5.844,52.4089],[-81.7894,98.9456,58.2096,119.7018,5.9185,52.3741],[-81.7111,98.9036,58.2151,119.7598,5.9947,52.3402],[-81.6323,98.8612,58.2216,119.8151,6.0722,52.307],[-81.553,98.8182,58.229,119.8678,6.151,52.2744],[-81.4733,98.7749,58.2373,119.918,6.231,52.2425],[-81.3932,98.7313,58.2464,119.9659,6.312,52.2111],[-81.3128,98.6873,58.2561,120.0116,6.3938,52.1802],[-81.2321,98.643,58.2665,120.0553,6.4764,52.1497],[-81.1513,98.5986,58.2773,120.097,6.5595,52.1195],[-81.0703,98.5539,58.2886,120.137,6.6432,52.0895],[-80.9892,98.5092,58.3003,120.1753,6.7271,52.0598],[-80.9081,98.4644,58.3122,120.2121,6.8113,52.0302],[-80.8271,98.4196,58.3244,120.2476,6.8955,52.0006],[-80.7461,98.3748,58.3367,120.2818,6.9797,51.971],[-80.6652,98.33,58.349,120.3149,7.0636,51.9414],[-80.5845,98.2854,58.3613,120.3471,7.1472,51.9116],[-80.5041,98.241,58.3734,120.3784,7.2302,51.8816],[-80.4239,98.1968,58.3853,120.4091,7.3127,51.8513],[-80.3442,98.1528,58.397,120.4392,7.3944,51.8207],[-80.2648,98.1092,58.4083,120.4689,7.4752,51.7897],[-80.1859,98.0659,58.4191,120.4983,7.555,51.7581],[-80.1075,98.0231,58.4294,120.5276,7.6336,51.7261],[-80.0297,97.9807,58.4391,120.5568,7.711,51.6935],[-79.9525,97.9388,58.4481,120.5862,7.7868,51.6602],[-79.876,97.8975,58.4564,120.6159,7.8612,51.6261],[-79.8003,97.8567,58.4638,120.646,7.9338,51.5913],[-79.7253,97.8166,58.4702,120.6766,8.0045,51.5556],[-79.6512,97.7773,58.4757,120.7079,8.0733,51.519],[-79.578,97.7386,58.48,120.74,8.14,51.4814],[-79.5054,97.7009,58.4837,120.7734,8.2039,51.4418],[-79.4332,97.6643,58.4874,120.8081,8.2648,51.3995],[-79.3613,97.6286,58.4911,120.8439,8.3229,51.3546],[-79.2898,97.5938,58.4946,120.8805,8.3787,51.3077],[-79.2186,97.5597,58.4981,120.9175,8.4325,51.259],[-79.1478,97.5264,58.5014,120.9547,8.4848,51.2089],[-79.0774,97.4936,58.5047,120.9917,8.5357,51.1576],[-79.0074,97.4614,58.5078,121.0282,8.5858,51.1054],[-78.9379,97.4296,58.5108,121.064,8.6353,51.0528],[-78.8688,97.3981,58.5136,121.0987,8.6847,51],[-78.8001,97.3668,58.5162,121.1319,8.7342,50.9474],[-78.7319,97.3357,58.5186,121.1635,8.7843,50.8952],[-78.6641,97.3047,58.5209,121.1931,8.8354,50.8438],[-78.5969,97.2736,58.5229,121.2203,8.8877,50.7934],[-78.5301,97.2424,58.5247,121.2449,8.9416,50.7444],[-78.4639,97.211,58.5263,121.2666,8.9976,50.697],[-78.3982,97.1793,58.5276,121.285,9.0559,50.6517],[-78.3331,97.1471,58.5286,121.2998,9.1169,50.6086],[-78.2685,97.1145,58.5294,121.3108,9.181,50.5681],[-78.2045,97.0814,58.5298,121.3177,9.2486,50.5305],[-78.141,97.0475,58.53,121.32,9.32,50.496],[-78.0777,97.0132,58.5284,121.3173,9.3967,50.4634],[-78.0139,96.9786,58.5238,121.3096,9.4794,50.4313],[-77.95,96.9438,58.5165,121.2973,9.5679,50.3997],[-77.8861,96.9089,58.5066,121.2809,9.6615,50.3687],[-77.8223,96.874,58.4945,121.2608,9.7597,50.3385],[-77.7589,96.8391,58.4803,121.2376,9.8621,50.3091],[-77.6958,96.8045,58.4644,121.2117,9.9681,50.2806],[-77.6334,96.77,58.4469,121.1837,10.0773,50.2531],[-77.5718,96.7359,58.4281,121.1539,10.1891,50.2267],[-77.5111,96.7023,58.4082,121.1228,10.3032,50.2016],[-77.4516,96.6691,58.3875,121.091,10.4188,50.1777],[-77.3933,96.6364,58.3663,121.0588,10.5357,50.1553],[-77.3364,96.6045,58.3447,121.0268,10.6532,50.1343],[-77.2811,96.5732,58.3231,120.9955,10.7709,50.1149],[-77.2276,96.5428,58.3016,120.9652,10.8882,50.0971],[-77.176,96.5134,58.2805,120.9366,11.0048,50.0812],[-77.1264,96.4849,58.26,120.91,11.12,50.0671],[-77.0786,96.4571,58.2388,120.8838,11.2378,50.054],[-77.0319,96.4297,58.2155,120.856,11.3621,50.0411],[-76.9862,96.4027,58.1902,120.8268,11.4919,50.0283],[-76.9416,96.376,58.1632,120.7964,11.6266,50.0158],[-76.8979,96.3496,58.1347,120.7651,11.7654,50.0036],[-76.855,96.3236,58.1049,120.733,11.9076,49.9915],[-76.813,96.2978,58.074,120.7004,12.0523,49.9798],[-76.7717,96.2723,58.0423,120.6673,12.1989,49.9684],[-76.7311,96.247,58.0099,120.6341,12.3465,49.9573],[-76.6911,96.2219,57.9771,120.6009,12.4944,49.9466],[-76.6517,96.1971,57.9441,120.5679,12.6418,49.9362],[-76.6127,96.1724,57.9111,120.5353,12.788,49.9263],[-76.5742,96.1478,57.8783,120.5034,12.9322,49.9168],[-76.536,96.1234,57.8459,120.4722,13.0736,49.9077],[-76.4981,96.0991,57.8142,120.4421,13.2116,49.8992],[-76.4604,96.0749,57.7834,120.4132,13.3452,49.8911],[-76.4228,96.0508,57.7536,120.3856,13.4738,49.8835],[-76.3854,96.0267,57.7251,120.3597,13.5966,49.8765],[-76.348,96.0026,57.6981,120.3356,13.7129,49.8701],[-76.3105,95.9786,57.6729,120.3135,13.8218,49.8643],[-76.2729,95.9545,57.6496,120.2936,13.9227,49.8591],[-76.2352,95.9304,57.6284,120.2761,14.0147,49.8546],[-76.1972,95.9063,57.6096,120.2612,14.0971,49.8507],[-76.1589,95.882,57.5934,120.2491,14.1691,49.8475],[-76.1202,95.8577,57.58,120.24,14.23,49.8451],[-76.0811,95.8332,57.5679,120.2326,14.2856,49.843],[-76.0418,95.8085,57.5558,120.2257,14.3419,49.8411],[-76.0023,95.7836,57.5436,120.2191,14.3982,49.8392],[-75.9626,95.7586,57.5315,120.2129,14.4539,49.8374],[-75.923,95.7336,57.5197,120.207,14.5084,49.8357],[-75.8834,95.7086,57.5084,120.2016,14.5609,49.8341],[-75.8441,95.6837,57.4976,120.1965,14.611,49.8326],[-75.805,95.659,57.4874,120.1917,14.6578,49.8312],[-75.7663,95.6345,57.4781,120.1874,14.7009,49.83],[-75.728,95.6103,57.4698,120.1834,14.7395,49.8289],[-75.6903,95.5864,57.4626,120.1797,14.773,49.8279],[-75.6533,95.563,57.4566,120.1765,14.8007,49.827],[-75.617,95.54,57.452,120.1735,14.8221,49.8263],[-75.5816,95.5176,57.4489,120.171,14.8365,49.8257],[-75.5471,95.4958,57.4474,120.1687,14.8433,49.8253],[-75.5137,95.4746,57.4477,120.1668,14.8417,49.8251],[-75.4809,95.4539,57.45,120.1653,14.8312,49.825],[-75.4441,95.431,57.4533,120.164,14.8161,49.825],[-75.406,95.4072,57.4567,120.162,14.7994,49.825],[-75.3678,95.3833,57.46,120.16,14.7828,49.825],[-75.3296,95.3595,57.4634,120.158,14.7661,49.825],[-75.2901,95.3348,57.4669,120.1554,14.7479,49.825],[-75.2506,95.3101,57.4703,120.1528,14.7298,49.825],[-75.2111,95.2854,57.4738,120.1502,14.7116,49.825],[-75.1703,95.2598,57.4773,120.1469,14.6919,49.825],[-75.1295,95.2342,57.4809,120.1437,14.6723,49.825],[-75.0886,95.2087,57.4844,120.1404,14.6526,49.825],[-75.0466,95.1823,57.488,120.1366,14.6315,49.825],[-75.0046,95.156,57.4916,120.1328,14.6103,49.825],[-74.9625,95.1296,57.4953,120.1289,14.5891,49.825],[-74.9193,95.1025,57.499,120.1245,14.5666,49.825],[-74.8761,95.0754,57.5027,120.1201,14.544,49.825],[-74.8329,95.0482,57.5064,120.1156,14.5214,49.825],[-74.7886,95.0204,57.5102,120.1107,14.4974,49.825],[-74.7442,94.9925,57.5139,120.1057,14.4734,49.825],[-74.6999,94.9647,57.5177,120.1007,14.4495,49.825],[-74.6545,94.9361,57.5216,120.0953,14.4242,49.825],[-74.6091,94.9076,57.5254,120.0899,14.3989,49.825],[-74.5637,94.8791,57.5293,120.0845,14.3737,49.825],[-74.5173,94.8499,57.5332,120.0787,14.3472,49.825],[-74.4709,94.8207,57.5372,120.0728,14.3207,49.825],[-74.4245,94.7915,57.5411,120.067,14.2943,49.825],[-74.3772,94.7618,57.5451,120.0609,14.2668,49.825],[-74.3298,94.732,57.5491,120.0548,14.2393,49.825],[-74.2825,94.7022,57.5531,120.0487,14.2117,49.825],[-74.2342,94.6719,57.5572,120.0425,14.1833,49.825],[-74.186,94.6415,57.5613,120.0362,14.1549,49.825],[-74.1377,94.6112,57.5654,120.0299,14.1265,49.825],[-74.0886,94.5803,57.5696,120.0236,14.0973,49.825],[-74.0395,94.5494,57.5737,120.0173,14.0681,49.825],[-73.9904,94.5185,57.5779,120.011,14.039,49.825],[-73.9405,94.4872,57.5821,120.0048,14.0093,49.825],[-73.8906,94.4558,57.5864,119.9986,13.9796,49.825],[-73.8407,94.4245,57.5906,119.9924,13.9499,49.825],[-73.7901,94.3927,57.595,119.9865,13.9199,49.825],[-73.7394,94.3609,57.5993,119.9806,13.8899,49.825],[-73.6888,94.3291,57.6037,119.9747,13.8599,49.825],[-73.6374,94.2969,57.6081,119.9692,13.8298,49.825],[-73.5861,94.2647,57.6125,119.9638,13.7997,49.825],[-73.5347,94.2325,57.617,119.9583,13.7696,49.825],[-73.4827,94.1999,57.6215,119.9535,13.7397,49.825],[-73.4307,94.1674,57.626,119.9487,13.7098,49.825],[-73.3786,94.1348,57.6305,119.9439,13.6799,49.825],[-73.326,94.1019,57.6352,119.94,13.6505,49.825],[-73.2734,94.069,57.6398,119.936,13.6211,49.825],[-73.2208,94.0362,57.6444,119.9321,13.5917,49.825],[-73.1676,94.003,57.6492,119.9292,13.563,49.825],[-73.1144,93.9698,57.6539,119.9264,13.5344,49.825],[-73.0612,93.9367,57.6586,119.9236,13.5057,49.825],[-73.0075,93.9033,57.6635,119.9221,13.4782,49.825],[-72.9537,93.8699,57.6683,119.9206,13.4506,49.825],[-72.9,93.8365,57.6732,119.919,13.4231,49.825],[-72.8458,93.8029,57.6781,119.9191,13.397,49.825],[-72.7917,93.7693,57.6831,119.9192,13.3709,49.825],[-72.7375,93.7357,57.6881,119.9192,13.3448,49.825],[-72.6828,93.7019,57.6932,119.9212,13.3204,49.825],[-72.6282,93.6681,57.6983,119.9231,13.2961,49.825],[-72.5736,93.6344,57.7034,119.925,13.2717,49.825],[-72.5186,93.6005,57.7086,119.929,13.2496,49.825],[-72.4636,93.5666,57.7138,119.933,13.2274,49.825],[-72.4086,93.5328,57.719,119.937,13.2052,49.825],[-72.3533,93.4988,57.7244,119.9434,13.1855,49.825],[-72.2979,93.4649,57.7297,119.9497,13.1659,49.825],[-72.2426,93.4309,57.7351,119.9561,13.1462,49.825],[-72.187,93.3969,57.7406,119.9652,13.1294,49.825],[-72.1313,93.3629,57.7461,119.9742,13.1127,49.825],[-72.0757,93.329,57.7516,119.9832,13.0959,49.825],[-72.0198,93.295,57.7572,119.9952,13.0824,49.825],[-71.964,93.261,57.7629,120.0071,13.0689,49.825],[-71.9081,93.227,57.7685,120.0191,13.0554,49.825],[-71.852,93.1931,57.7743,120.034,13.0452,49.825],[-71.796,93.1592,57.7801,120.0489,13.0351,49.825],[-71.7399,93.1252,57.7859,120.0638,13.0249,49.825],[-71.6838,93.0914,57.7918,120.0816,13.018,49.825],[-71.6276,93.0575,57.7977,120.0994,13.0111,49.825],[-71.5715,93.0237,57.8036,120.1171,13.0042,49.825],[-71.5153,92.99,57.8096,120.1376,13.0003,49.825],[-71.4591,92.9562,57.8156,120.158,12.9964,49.825],[-71.403,92.9225,57.8216,120.1785,12.9925,49.825],[-71.3469,92.8889,57.8277,120.2015,12.9914,49.825],[-71.2908,92.8553,57.8338,120.2244,12.9903,49.825],[-71.2346,92.8217,57.8399,120.2474,12.9892,49.825],[-71.1787,92.7884,57.846,120.2727,12.9908,49.825],[-71.1227,92.755,57.8522,120.298,12.9923,49.825],[-71.0668,92.7216,57.8584,120.3233,12.9938,49.825],[-71.011,92.6884,57.8646,120.3507,12.9976,49.825],[-70.9553,92.6553,57.8708,120.3782,13.0015,49.825],[-70.8996,92.6221,57.877,120.4056,13.0054,49.825],[-70.8441,92.5892,57.8832,120.4349,13.0114,49.825],[-70.7887,92.5563,57.8895,120.4642,13.0173,49.825],[-70.7333,92.5234,57.8957,120.4936,13.0233,49.825],[-70.6782,92.4908,57.9019,120.5246,13.0311,49.825],[-70.6232,92.4583,57.9082,120.5557,13.039,49.825],[-70.5681,92.4257,57.9144,120.5867,13.0468,49.825],[-70.5136,92.3934,57.9207,120.6192,13.0562,49.825],[-70.459,92.3611,57.9269,120.6517,13.0656,49.825],[-70.4044,92.3289,57.9332,120.6842,13.075,49.825],[-70.3504,92.297,57.9394,120.7179,13.0858,49.825],[-70.2964,92.2651,57.9456,120.7517,13.0965,49.825],[-70.2424,92.2332,57.9518,120.7854,13.1073,49.825],[-70.189,92.2018,57.958,120.8202,13.119,49.825],[-70.1356,92.1703,57.9641,120.8549,13.1308,49.825],[-70.0823,92.1388,57.9703,120.8896,13.1426,49.825],[-70.0296,92.1078,57.9764,120.9251,13.1552,49.825],[-69.9769,92.0768,57.9825,120.9607,13.1678,49.825],[-69.9242,92.0458,57.9886,120.9962,13.1804,49.825],[-69.8724,92.0152,57.9947,121.0322,13.1935,49.825],[-69.8205,91.9847,58.0007,121.0682,13.2067,49.825],[-69.7686,91.9542,58.0067,121.1043,13.2198,49.825],[-69.7176,91.9242,58.0127,121.1406,13.2332,49.825],[-69.6666,91.8941,58.0186,121.1769,13.2466,49.825],[-69.6156,91.8641,58.0245,121.2133,13.2601,49.825],[-69.5655,91.8347,58.0304,121.2497,13.2735,49.825],[-69.5155,91.8052,58.0362,121.2861,13.287,49.825],[-69.4654,91.7758,58.042,121.3225,13.3004,49.825],[-69.4164,91.7469,58.0477,121.3587,13.3137,49.825],[-69.3673,91.718,58.0535,121.395,13.327,49.825],[-69.3183,91.6892,58.0592,121.4312,13.3403,49.825],[-69.2703,91.6609,58.0647,121.4671,13.3532,49.825],[-69.2224,91.6327,58.0703,121.503,13.3661,49.825],[-69.1745,91.6045,58.0759,121.5389,13.379,49.825],[-69.1277,91.5769,58.0813,121.5742,13.3913,49.825],[-69.0809,91.5494,58.0867,121.6095,13.4037,49.825],[-69.0341,91.5218,58.0921,121.6448,13.416,49.825],[-68.9886,91.495,58.0974,121.6793,13.4276,49.825],[-68.9431,91.4681,58.1027,121.7139,13.4392,49.825],[-68.8975,91.4413,58.1079,121.7485,13.4508,49.825],[-68.8533,91.4152,58.113,121.7821,13.4615,49.825],[-68.8091,91.3891,58.1181,121.8157,13.4722,49.825],[-68.7649,91.363,58.1232,121.8493,13.4829,49.825],[-68.722,91.3377,58.1281,121.8818,13.4925,49.825],[-68.6792,91.3124,58.133,121.9144,13.5022,49.825],[-68.6364,91.2871,58.1379,121.9469,13.5119,49.825],[-68.595,91.2626,58.1426,121.9782,13.5205,49.825],[-68.5536,91.2381,58.1474,122.0095,13.5291,49.825],[-68.5122,91.2136,58.1521,122.0408,13.5377,49.825],[-68.4723,91.19,58.1566,122.0707,13.5451,49.825],[-68.4324,91.1664,58.1611,122.1006,13.5525,49.825],[-68.3925,91.1427,58.1656,122.1305,13.5599,49.825],[-68.3542,91.12,58.1699,122.159,13.5661,49.825]]]});var j1=lu(()=>{Un();Hh();Gh();Wh();var re=i=>document.getElementById(i),W1={music:'<path d="M9 18V5l12-3v13M9 9l12-3"/><ellipse cx="5.5" cy="18.5" rx="3.5" ry="2.5"/><ellipse cx="17.5" cy="15.5" rx="3.5" ry="2.5"/>',eye:'<path d="M1.5 12Q12 -4 22.5 12Q12 28 1.5 12Z"/><circle cx="12" cy="12" r="3.7"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',help:'<circle cx="12" cy="12" r="9.7"/><path d="M9 9a3.1 3.1 0 1 1 5 2.4c-1.3 1-2 1.3-2 2.9m0 3v.1"/>',mouse:'<rect x="5" y="1.5" width="14" height="21" rx="7"/><path d="M12 6v4"/>',book:'<path d="M12 6C9 3 5 3 1.5 4v15q6-2 10.5 1.5Q17 17 22.5 19V4Q16 2 12 6v14.5M4.6 8l4.1.6M4.6 11l4.1.6m6.6-3 4.1-.6m-4.1 3.6 4.1-.6"/>',play:'<path d="M6 3v18l14-9Z"/>',pause:'<path d="M8 3v18M16 3v18" stroke-width="3"/>',close:'<path d="M4 4l16 16M4 20 20 4"/>'};function wl(i){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">'+W1[i]+"</svg>"}document.querySelectorAll("[data-icon]").forEach(i=>{i.innerHTML=wl(i.dataset.icon),i.title&&i.setAttribute("aria-label",i.title)});var jn=re("audio"),er=re("music"),yl;function Tl(){re("player").replaceChildren(),jn.pause(),jn.hidden=!0,er.classList.remove("active")}re("spotify").onclick=()=>{Tl();let i=document.createElement("iframe");i.title="Hedwig\u2019s Theme \xB7 Spotify",i.height=85,i.allow="autoplay; encrypted-media; fullscreen; picture-in-picture",i.src="https://open.spotify.com/embed/track/1n8NKQRg8LVHy7oUhUgbFF?theme=0",re("player").append(i),er.classList.add("active")};function $h(i){Tl(),jn.hidden=!1,jn.src=i,jn.volume=.5,jn.play().catch(()=>{re("file").textContent="\u65E0\u6CD5\u64AD\u653E\uFF0C\u8BF7\u9009\u62E9\u5176\u4ED6\u97F3\u4E50"})}jn.onplay=()=>er.classList.add("active");jn.onpause=()=>{re("player").children.length||er.classList.remove("active")};re("score").onclick=()=>$h(window.MUSIC||"assets/night.mp3");re("quiet").onclick=Tl;re("file").onclick=()=>re("upload").click();re("upload").onchange=i=>{let e=i.target.files[0];e&&(yl&&URL.revokeObjectURL(yl),$h(yl=URL.createObjectURL(e)),i.target.value="")};var qh;function jo(i){re("toast").textContent=i,re("toast").style.opacity=1,clearTimeout(qh),qh=setTimeout(()=>re("toast").style.opacity=0,2200)}var Ei=re("world"),an=Math.PI/180,ea=mn.clamp,ds=F,hs=new Set,Ti=new Fe,Ko=new ds,Ml=new ds,Yh=new ds,Sl=new ds,ei=new Set;try{JSON.parse(localStorage.getItem("night.visit")||"[]").forEach(i=>ei.add(i))}catch{}var us=!0,On=0,Bt,qt,_n,vn,Pt,Nn=-1,ta=!1,bl=!0,pt=!0,wi=null,It=null,cs=!1,Kh=matchMedia("(pointer: coarse)").matches&&innerWidth<1150;document.body.classList.toggle("tactile",Kh);function tr(){hs.clear(),Ti.set(0,0),Ko.setScalar(0),wi=null,re("pad").firstChild.style.transform=""}function js(i,e=!0){if(!(i===Nn&&(!e||ei.has(i)))&&(Nn=i,re("current").textContent=Qt[i][0],re("english").textContent=Qt[i][1],e&&!ei.has(i))){ei.add(i);try{localStorage.setItem("night.visit",JSON.stringify([...ei]))}catch{}}}function X1(i){if(i.x>73&&i.x<108&&i.y<-52&&i.y>-150&&i.z>53&&i.z<90)return 1;if(Math.hypot(i.x-34,i.y+68)<17&&i.z>50&&i.z<110)return Math.hypot(i.x-34,i.y+68)>11.28?18:3;let e=0,t=1/0;return Qt.forEach(([,n,s,r,o],a)=>{let c=Math.hypot(i.x-s,i.y-r,(i.z-o)*1.35);c<t&&(t=c,e=a)}),i.x>274&&i.z<130&&t>80||i.z<1.2?0:e}function ia(){document.querySelectorAll("dialog[open]").forEach(i=>i.close())}function nr(i){if(tr(),re(i).open){re(i).close();return}ia(),i==="gallery"&&(re("visited").textContent="\u5DF2\u5230\u8BBF "+ei.size+" / "+Qt.length,Array.from(re("tiles").children).forEach((e,t)=>{e.classList.toggle("here",Nn===t),e.querySelector("b").hidden=!ei.has(t)})),re(i).showModal()}document.querySelectorAll(".close").forEach(i=>i.onclick=ia);document.querySelectorAll("dialog").forEach(i=>i.onclick=e=>{if(e.target!==i)return;let t=i.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&i.close()});re("guide").onclick=()=>nr("gallery");re("help").onclick=()=>nr("settings");er.onclick=()=>nr("sound");re("hide").onclick=re("restore").onclick=()=>{document.body.classList.toggle("hidden"),document.body.classList.contains("hidden")&&jo(Kh?"\u8F7B\u89E6\u53F3\u4E0A\u65B9\u773C\u775B\u56FE\u6807\u6062\u590D\u754C\u9762":"\u6309 H \u6062\u590D\u754C\u9762")};re("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{jo("\u5F53\u524D\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u5168\u5C4F")}};re("ghost").onclick=()=>{re("ghost").textContent=(ta=!ta)?"\u5F00\u542F":"\u5173\u95ED"};re("pins").onclick=()=>{re("pins").textContent=(bl=!bl)?"\u5F00\u542F":"\u5173\u95ED",pt=!0};re("quality").onchange=()=>{vn.resize(+re("quality").value),pt=!0};re("brightness").oninput=()=>pt=!0;re("snow").onchange=()=>pt=!0;function xn(){It&&(It=null,re("tour").hidden=!0,pt=!0)}function na(i){On=0,xn(),tr(),ia();let[,,e,t,n,s,r,o]=Qt[i];Pt.position.set(e,t,n),Bt=s,qt=r,_n=o,js(i),pt=!0,Ei.animate([{opacity:.23},{opacity:1}],{duration:490,easing:"ease-out"})}function q1(i){On=0,tr(),ia(),It={k:i,t:0,points:Xh[i]},cs=!1,re("route").textContent=i?"\u897F\u7FFC\u81F3\u56FE\u4E66\u9986":"\u5EAD\u9662\u81F3\u793C\u5802",re("tour").hidden=!1,re("pause").innerHTML=wl("pause"),re("pause").title="\u6682\u505C",pt=!0}re("stop").onclick=xn;re("pause").onclick=()=>{cs=!cs,re("pause").innerHTML=wl(cs?"play":"pause"),re("pause").title=cs?"\u7EE7\u7EED":"\u6682\u505C"};document.querySelectorAll("[data-tour]").forEach(i=>i.onclick=()=>q1(+i.dataset.tour));var Qh=i=>mn.euclideanModulo(i+180,360)-180;function Y1(i){cs||(It.t=Math.min(It.points.length-1,It.t+i*24));let e=Math.floor(It.t),t=It.points[e],n=It.points[e+1]||t,s=It.t-e,[r,o,a,c,l,u]=t.map((d,f)=>d+(f===3?Qh(n[f]-d):n[f]-d)*s);Pt.position.set(r,o,a),Bt=c,qt=l,_n=u+5,re("progress").style.width=100*It.t/(It.points.length-1)+"%",It.k?js(e<104?7:e<315?9:e<552?8:2):js(o<-75?1:6),It.points[e+1]||xn()}re("tiles").style.setProperty("--views",'url("'+(window.PICS?.views||"assets/views.jpg")+'")');Qt.forEach(([i],e)=>{let t=document.createElement("button");t.innerHTML="<span>"+i+"</span><b>\u2726</b>",t.style.setProperty("--x",e%4*100/3+"%"),t.style.setProperty("--y",Math.floor(e/4)*25+"%"),t.onclick=()=>na(e),re("tiles").append(t)});var Z1=[[1,90,-106,96],[4,-102,-10,175],[10,19,109,81],[3,34,-68,154],[2,-62,88,114],[5,-266,268,99],[6,90,-10,59],[14,-181,-266,64],[16,222,101,22],[13,-77,-148,117],[15,-242,-146,115]].map(([i,...e])=>{let t=document.createElement("button");return t.title="\u524D\u5F80"+Qt[i][0],t.innerHTML="<b>"+Qt[i][0]+'</b><svg viewBox="0 0 32 36" fill="none"><path d="M16 1 30 18 16 35 2 18Z" fill="#101b2bd9" stroke="#edcb80"/><path d="M16 6 26 18 16 30 6 18Z" stroke="#ffe2a2" stroke-width=".8"/><path d="M16 8 18 16 24 18 18 20 16 28 14 20 8 18 14 16Z" fill="#ffda7f"/></svg>',t.onclick=()=>na(i),re("points").append(t),{button:t,id:i,p:new ds(...e)}}),J1=Array.from({length:72},(i,e)=>{let t=document.createElement("span");return e%9===0&&(t.className="major",t.textContent=["N","NE","E","SE","S","SW","W","NW"][e/9]),re("scale").append(t),t});function $1(){re("needle").style.transform="rotate("+-Bt+"deg)",J1.forEach((e,t)=>{e.style.transform="translateX("+Qh(t*5-Bt)*3.2+"px)"});let i=[];for(let{button:e,id:t,p:n}of Z1){let s=Pt.position.distanceTo(n),r=n.clone().project(Pt),o=(r.x+1)*innerWidth/2,a=(1-r.y)*innerHeight/2;e.hidden=!0,!(!bl||It||Nn===t||s<70||s>640||i.length===3||r.z>=1||r.z<=0||o<60||a<132||o>innerWidth-60||a>innerHeight*.78)&&(Pt.position.z<100&&Math.abs(Pt.position.x)<163&&Math.abs(Pt.position.y)<162||i.some(([c,l])=>Math.abs(o-c)<134&&Math.abs(a-l)<135)||a<166&&(o<235||o>innerWidth-235||Math.abs(o-innerWidth*.5)<170)||(e.hidden=!1,i.push([o,a]),e.style.left=o+"px",e.style.top=a+"px"))}}function jh(i,e){On=0,xn(),Bt+=i,qt=ea(qt+e,-89,89),pt=!0}Ei.onpointerdown=i=>{Ei.setPointerCapture(i.pointerId),wi=[i.pointerId,i.clientX,i.clientY]};Ei.onpointermove=i=>{if(wi?.[0]!==i.pointerId)return;let e=_n/innerHeight*1.5;jh((wi[1]-i.clientX)*e,(i.clientY-wi[2])*e),wi=[i.pointerId,i.clientX,i.clientY]};Ei.onlostpointercapture=()=>wi=null;Ei.onwheel=i=>{vn&&(On=0,xn(),_n=ea(_n+Math.sign(i.deltaY)*3,21,88),pt=!0)};var Fn=re("pad");Fn.onpointerdown=i=>{xn(),Fn.setPointerCapture(i.pointerId),Fn.onpointermove(i)};Fn.onpointermove=i=>{if(!Fn.hasPointerCapture(i.pointerId))return;let e=Fn.getBoundingClientRect();Ti.set((i.clientX-e.left-52)/34,(i.clientY-e.top-52)/34).clampLength(0,1),Fn.firstChild.style.transform="translate("+Ti.x*34+"px,"+Ti.y*34+"px)"};Fn.onlostpointercapture=()=>{Ti.set(0,0),Fn.firstChild.style.transform=""};for(let[i,e]of[["up","KeyE"],["down","KeyQ"]])re(i).onpointerdown=t=>{xn(),re(i).setPointerCapture(t.pointerId),hs.add(e)},re(i).onlostpointercapture=()=>hs.delete(e);var K1=["KeyW","KeyA","KeyS","KeyD","KeyE","KeyQ","Space","KeyC","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];onkeydown=i=>{if(us){i.code==="Enter"&&vn&&!document.querySelector("dialog[open]")&&document.activeElement!==re("openingMusic")&&(i.preventDefault(),re("enter").click());return}if(!vn||i.altKey||i.metaKey||i.ctrlKey)return;let e=i.code;if(e==="KeyM"&&!i.repeat){nr("gallery");return}if(!document.querySelector("dialog[open]")){if(K1.includes(e)){i.preventDefault(),On=0,xn(),hs.add(e);return}if(!i.repeat){if(e==="KeyG"&&(re("ghost").click(),jo(ta?"\u5DF2\u5F00\u542F\u7A7F\u5899\u6F2B\u6E38":"\u5DF2\u6062\u590D\u78B0\u649E\u68C0\u6D4B")),e==="KeyX"&&(xn(),qt=0,pt=!0),e==="KeyH"&&re("hide").click(),e==="KeyN"){let t=re("snow");t.selectedIndex=(t.selectedIndex+1)%t.options.length,pt=!0,jo(t.selectedOptions[0].textContent)}e==="KeyF"&&re("full").click(),e==="KeyR"&&na(0),e==="Escape"&&(xn(),document.body.classList.remove("hidden")),e==="Slash"&&re("help").click(),e.startsWith("Digit")&&+e[5]&&na(+e[5]-1)}}};onkeyup=i=>hs.delete(i.code);onblur=tr;onresize=()=>{vn&&(us&&tu(),vn.resize(+re("quality").value),pt=!0)};var Ot=i=>+hs.has(i);function Q1(i){let e=Ot("ArrowRight")-Ot("ArrowLeft"),t=Ot("ArrowUp")-Ot("ArrowDown");(e||t)&&jh(e*i*92,t*i*79);let n=Ot("KeyW")-Ot("KeyS")-Ti.y,s=Ot("KeyD")-Ot("KeyA")+Ti.x,r=Math.max(Ot("KeyE"),Ot("Space"))-Ot("KeyQ"),o=Pt.position,a=o.z<120&&o.z>42&&o.x>-162&&o.x<156&&o.y>-184&&o.y<165||Math.hypot(o.x+184,o.y+272,o.z-55)<18||o.x>114&&o.x<165&&Math.abs(o.y+17)<14&&o.z<18||(Nn===4||Nn===15||Nn===17)&&o.distanceTo(new ds(...Qt[Nn].slice(2,5)))<16,c=(a?3.9:23)*(Ot("KeyC")?.18:Ot("ShiftLeft")||Ot("ShiftRight")?3.1:1);Yh.set(Math.cos(Bt*an),-Math.sin(Bt*an),0);let l=n*Math.cos(qt*an);if(Sl.set(Math.sin(Bt*an)*l,Math.cos(Bt*an)*l,r+n*Math.sin(qt*an)).addScaledVector(Yh,s).clampLength(0,1).multiplyScalar(c),Ko.lerp(Sl,1-Math.exp(-i*(a?16:10))),Ko.lengthSq()>1e-4){vn.move(o,Sl.copy(Ko).multiplyScalar(i),ta),pt=!0;let u=X1(o),[,,d,f,p]=Qt[u],g=u===0||Math.hypot(d-o.x,f-o.y,p-o.z)<([1,2,3,4,7,8,9,10,11,15].includes(u)?13:45);(u!==Nn||g&&!ei.has(u))&&js(u,g)}}var Zh=0,Jh=0;function eu(i){let e=ea((i-Zh)/1e3,0,.07);if(Zh=i,!document.querySelector("dialog[open]")&&!us)if(On){let t=ea((i-On)/1240,0,1),n=t*t*(3-2*t);Bt=mn.lerp(Qo[0],240,n),qt=mn.lerp(Qo[1],-1,n),_n=mn.lerp(Qo[2],46,n),pt=!0,t===1&&(On=0)}else It?(Y1(e),pt=!0):Q1(e);(pt||i-Jh>(+re("snow").value?31:48))&&(Ml.set(Math.sin(Bt*an)*Math.cos(qt*an),Math.cos(Bt*an)*Math.cos(qt*an),Math.sin(qt*an)),Pt.fov=Math.max(_n,Math.min(95,_n/Math.sqrt(Pt.aspect))),Pt.updateProjectionMatrix(),Pt.lookAt(Pt.position.clone().add(Ml)),Pt.updateMatrixWorld(),vn.draw(i/1e3,Ml,pt,re("brightness").value/100,+re("snow").value),pt&&!us&&$1(),pt=!1,Jh=i),requestAnimationFrame(eu)}var Qo=[];function tu(){let i=innerWidth/innerHeight,e=i<.94;Bt=e?240:240-Math.min(23,9.3*i),qt=e?7.3:.7,_n=e?58:Math.max(41,Math.min(56,62/i+10)),Qo.splice(0,3,Bt,qt,_n),pt=!0}for(let i=0;i<54;i++){let e=document.createElement("i");e.style.cssText="left:"+Math.random()*100+"%;bottom:"+Math.random()*52+"%;animation-delay:-"+Math.random()*15+"s;animation-duration:"+(7+Math.random()*9)+"s",re("welcome").firstElementChild.append(e)}re("openingMusic").onclick=()=>nr("sound");re("enter").onclick=()=>{!vn||!us||(tr(),us=!1,On=performance.now(),js(0),re("welcome").inert=!0,re("hud").inert=!1,document.body.classList.remove("arrival"),pt=!0,setTimeout(()=>re("welcome").remove(),1100))};Vh(Ei).then(i=>{vn=i,Pt=i.camera,Pt.position.set(...Qt[0].slice(2,5)),tu(),eu(performance.now()),re("enter").disabled=!1,re("status").textContent="",document.body.classList.add("ready")}).catch(i=>{console.error(i),re("status").textContent="\u573A\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u65B0\u7248\u6D4F\u89C8\u5668\u5E76\u542F\u7528\u786C\u4EF6\u52A0\u901F\u3002"})});j1();})();
}